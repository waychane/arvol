"""Home Assistant services for House Control floor plan validation and draft management."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse
from homeassistant.exceptions import ServiceValidationError, Unauthorized

from .const import DOMAIN
from .storage import HouseControlStore, RevisionConflict
from .validation import validate_plan


def _store(hass: HomeAssistant) -> HouseControlStore:
    return hass.data[DOMAIN]["store"]


async def async_register_services(hass: HomeAssistant) -> None:
    async def handle_validate(call: ServiceCall) -> ServiceResponse:
        plan_id = call.data.get("plan_id")
        plan = call.data.get("plan")
        if plan_id and not plan:
            found = _store(hass).get_plan(plan_id)
            if not found:
                return {"valid": False, "error": f"Plan '{plan_id}' not found."}
            plan = found["plan"]
        return validate_plan(plan)

    async def handle_discard_draft(call: ServiceCall) -> ServiceResponse:
        # Older HA admin service helpers discard the optional response.
        # Match HA's admin check while preserving system automation calls.
        if user_id := call.context.user_id:
            user = await hass.auth.async_get_user(user_id)
            if user is None or not user.is_admin:
                raise Unauthorized(context=call.context)
        try:
            return await _store(hass).async_discard_draft(
                call.data["plan_id"], expected_revision=call.data.get("expected_revision")
            )
        except RevisionConflict as err:
            raise ServiceValidationError(f"REVISION_CONFLICT: {err}") from err
        except ValueError as err:
            raise ServiceValidationError(str(err)) from err

    hass.services.async_register(
        DOMAIN,
        "validate_plan",
        handle_validate,
        schema=vol.Schema({vol.Optional("plan_id"): str, vol.Optional("plan"): dict}),
        supports_response=SupportsResponse.ONLY,
    )
    hass.services.async_register(
        DOMAIN,
        "discard_draft",
        handle_discard_draft,
        schema=vol.Schema({vol.Required("plan_id"): str, vol.Optional("expected_revision"): int}),
        supports_response=SupportsResponse.OPTIONAL,
    )
