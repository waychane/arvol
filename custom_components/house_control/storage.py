"""Persistent Home Assistant storage for Arvol floor plans, drafts, revisions, and entity bindings.

Broadcasts `house_control_plan_updated` on `hass.bus` whenever any draft, published plan,
or binding changes so both the HA Sidebar Studio and `<ha-house-control>` cards auto-refresh live.
"""

from __future__ import annotations

import asyncio
from copy import deepcopy
from datetime import datetime, timezone
import re
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    EVENT_PLAN_UPDATED,
    MAX_REVISIONS_PER_PLAN,
    MAX_UNDO_PER_PLAN,
    SCHEMA_VERSION,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .matching import read_ha_context
from .validation import plan_area, sanitize_plan, validate_plan

SAFE_ID_RE = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$")


def _assert_safe_id(value: str, label: str = "plan_id") -> None:
    if not isinstance(value, str) or not SAFE_ID_RE.fullmatch(value) or ".." in value:
        raise ValueError(f"Invalid {label}: {value!r}")


def _plan_name(value: str) -> str:
    if not isinstance(value, str) or not 1 <= len(value.strip()) <= 120:
        raise ValueError("Plan name must contain 1 to 120 characters.")
    return value.strip()


class RevisionConflict(ValueError):
    """A newer edit exists than the caller reviewed."""


def _revision(plan: dict[str, Any] | None) -> int:
    value = ((plan or {}).get("metadata") or {}).get("revision")
    return value if type(value) is int and value > 0 else 0


def _binding_ids(plan: dict[str, Any]) -> tuple[set[str], set[str]]:
    rooms, lights = set(), set()
    for floor in plan.get("floors", []):
        rooms.update(r["id"] for r in floor.get("rooms", []) if isinstance(r.get("id"), str))
        lights.update(a["id"] for a in floor.get("deviceAnchors", []) if a.get("kind") == "light" and isinstance(a.get("id"), str))
    return rooms, lights


class HouseControlStore:
    """Separates published plans, drafts, revision snapshots, undo history, and entity bindings."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._lock = asyncio.Lock()
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._data: dict[str, Any] = {
            "published": {},
            "drafts": {},
            "revisions": {},
            "undo": {},
            "bindings": {},
            # Keep only a version counter so stale writes cannot match a recreated ID.
            "deletedRevisions": {},
        }

    async def async_load(self) -> None:
        loaded = await self._store.async_load()
        if isinstance(loaded, dict):
            for key in self._data:
                if isinstance(loaded.get(key), dict):
                    self._data[key] = loaded[key]

            # Older versions reused rev_0031 once the bounded history filled.
            # Preserve the first occurrence and give later snapshots distinct IDs.
            for history in self._data["revisions"].values():
                last = 0
                for rec in history:
                    match = re.fullmatch(r"rev_([0-9]{1,16})", str(rec.get("revisionId", "")))
                    number = int(match[1]) if match else 0
                    last = max(last + 1, number)
                    rec["revisionId"] = f"rev_{last:04d}"

    def _begin(self, plan_id: str, expected_revision: int | None = None) -> dict[str, Any]:
        """Copy the affected collections under the write lock. Plans are immutable snapshots."""
        _assert_safe_id(plan_id)
        current = self._data["drafts"].get(plan_id) or self._data["published"].get(plan_id)
        if expected_revision is not None and (
            type(expected_revision) is not int or expected_revision != _revision(current)
            or (expected_revision == 0 and current is not None)
        ):
            raise RevisionConflict(f"Expected revision {expected_revision}, current revision {_revision(current)}. Reload the current plan and pass its revision before saving.")
        data = {key: records.copy() for key, records in self._data.items()}
        for key in ("revisions", "undo"):
            if plan_id in data[key]:
                data[key][plan_id] = data[key][plan_id].copy()
        return data

    def _checked_plan(self, plan_id: str, expected_revision: int) -> dict[str, Any]:
        """Resolve the exact library snapshot being acted on, inside the write lock."""
        _assert_safe_id(plan_id)
        current = self._data["drafts"].get(plan_id) or self._data["published"].get(plan_id)
        if (
            not current
            or type(expected_revision) is not int
            or expected_revision < 1
            or expected_revision != _revision(current)
        ):
            raise RevisionConflict("The plan changed or was removed. Reload the library and try again.")
        return current

    async def _async_persist(self, data: dict[str, Any], plan_id: str, action: str) -> None:
        # Failed writes must not be visible to readers or announced as updates.
        await self._store.async_save(data)
        self._data = data
        bus = getattr(self._hass, "bus", None)
        if bus is not None and hasattr(bus, "async_fire"):
            bus.async_fire(
                EVENT_PLAN_UPDATED,
                {"plan_id": plan_id, "action": action, "timestamp": datetime.now(timezone.utc).isoformat()},
            )

    def list_plans(self) -> list[dict[str, Any]]:
        ids = sorted(set(self._data["published"].keys()) | set(self._data["drafts"].keys()))
        result = []
        for pid in ids:
            pub = self._data["published"].get(pid)
            draft = self._data["drafts"].get(pid)
            active = draft or pub or {}
            metadata = active.get("metadata") or {}
            _, lights = _binding_ids(active)
            bound = self._data["bindings"].get(pid, {}).get("entityBindings", {})
            result.append(
                {
                    "id": pid,
                    "name": active.get("name", pid),
                    "publishedName": pub.get("name", pid) if pub else None,
                    "hasPublished": pub is not None,
                    "hasDraft": draft is not None,
                    "publishedRevision": (pub.get("metadata") or {}).get("revision") if pub else None,
                    "draftRevision": (draft.get("metadata") or {}).get("revision") if draft else None,
                    "floorCount": len(active.get("floors") or []),
                    "roomCount": sum(len(f.get("rooms", [])) for f in active.get("floors", [])),
                    "totalAreaM2": plan_area(active),
                    "estimatedDimensions": bool(metadata.get("estimatedDimensions")),
                    "lightCount": len(lights),
                    "boundLightCount": len(lights.intersection(bound)),
                    "updatedAt": metadata.get("updatedAt"),
                }
            )
        return result

    def get_plan(self, plan_id: str, target: str = "auto") -> dict[str, Any] | None:
        _assert_safe_id(plan_id)
        draft = self._data["drafts"].get(plan_id)
        pub = self._data["published"].get(plan_id)
        if target == "draft":
            return {"plan": deepcopy(draft), "source": "draft", "hasDraft": True, "hasPublished": pub is not None} if draft else None
        if target == "published":
            return {"plan": deepcopy(pub), "source": "published", "hasDraft": draft is not None, "hasPublished": True} if pub else None
        if draft:
            return {"plan": deepcopy(draft), "source": "draft", "hasDraft": True, "hasPublished": pub is not None}
        if pub:
            return {"plan": deepcopy(pub), "source": "published", "hasDraft": False, "hasPublished": True}
        return None

    async def async_create_plan(
        self,
        plan_id: str,
        name: str,
        *,
        height: float = 2.8,
        floor_name: str = "一层",
        theme: str = "natural",
    ) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        if plan_id in self._data["published"] or plan_id in self._data["drafts"]:
            raise ValueError(f"Plan '{plan_id}' already exists.")
        now = datetime.now(timezone.utc).isoformat()
        plan = {
            "schemaVersion": SCHEMA_VERSION,
            "id": plan_id,
            "name": name or plan_id,
            "units": "m",
            "coordinateSystem": {
                "origin": "north_west",
                "xAxis": "east",
                "zAxis": "south",
                "yAxis": "up",
                "rotationDirection": "ccw_from_south",
            },
            "theme": theme,
            "camera": {"azimuth": 32, "elevation": 48, "mode": "isometric"},
            "floors": [
                {
                    "id": "floor_1",
                    "name": floor_name,
                    "levelIndex": 0,
                    "height": height,
                    "rooms": [],
                    "walls": [],
                    "openings": [],
                    "furniture": [],
                    "deviceAnchors": [],
                }
            ],
            "metadata": {
                "source": "ha_mcp",
                "scaleCalibrated": False,
                "estimatedDimensions": True,
                "uncertainItems": [],
                "assumptions": [],
                "revision": 1,
                "createdAt": now,
                "updatedAt": now,
            },
        }
        return await self.async_save_draft(plan_id, plan, reason="create_plan", expected_revision=0)

    async def async_save_draft(
        self, plan_id: str, raw_plan: dict[str, Any], reason: str = "save_draft", *, expected_revision: int | None = None,
    ) -> dict[str, Any]:
        async with self._lock:
            data = self._begin(plan_id, expected_revision)
            # A discarded draft can leave restorable history. Never attach a
            # freshly imported model to that draft's existing HA devices.
            if expected_revision == 0:
                previous = data["bindings"].get(plan_id, {})
                if previous.get("areaBindings") or previous.get("entityBindings"):
                    raise RevisionConflict("That ID still has saved bindings. Choose a different ID.")
            plan = sanitize_plan(raw_plan)
            if not isinstance(plan, dict) or not isinstance(plan.get("metadata", {}), dict):
                raise ValueError("Floor plan and metadata must be objects.")
            plan["id"] = plan_id
            plan.setdefault("schemaVersion", SCHEMA_VERSION)
            plan.setdefault("units", "m")
            # Geometric errors are editable. Malformed collections cannot be loaded by Studio.
            invalid = next((i for i in validate_plan(plan)["errors"] if i["code"] in {
                "MISSING_FLOORS", "INVALID_FLOOR", "INVALID_COLLECTION", "INVALID_OBJECT", "INVALID_ROOM",
            }), None)
            if invalid:
                raise ValueError(f"{invalid['path']}: {invalid['message']}")
            return await self._save_edit(data, plan_id, plan, reason)

    async def _save_edit(
        self, data: dict[str, Any], plan_id: str, plan: dict[str, Any], reason: str,
    ) -> dict[str, Any]:
        prev = data["drafts"].get(plan_id) or data["published"].get(plan_id)
        if prev is not None:
            stack = data["undo"].setdefault(plan_id, [])
            stack.append(prev)
            del stack[:-MAX_UNDO_PER_PLAN]
        return await self._save_snapshot(data, plan_id, plan, reason, "draft_saved")

    async def async_rename_plan(
        self, plan_id: str, name: str, *, expected_revision: int,
    ) -> dict[str, Any]:
        """Stage a new name without changing the ID or the published snapshot."""
        async with self._lock:
            plan = deepcopy(self._checked_plan(plan_id, expected_revision))
            plan["name"] = _plan_name(name)
            return await self._save_edit(self._begin(plan_id), plan_id, plan, "rename")

    async def async_duplicate_plan(
        self, plan_id: str, new_plan_id: str, name: str, *, expected_revision: int,
    ) -> dict[str, Any]:
        """Make an independent draft from the visible revision, without HA links."""
        async with self._lock:
            current = self._checked_plan(plan_id, expected_revision)
            data = self._begin(new_plan_id, expected_revision=0)
            # Discarded drafts can still own restorable history or live bindings.
            if any(new_plan_id in data[key] for key in ("revisions", "undo", "bindings")):
                raise RevisionConflict("The destination ID has existing history. Choose a different ID.")
            plan = deepcopy(current)
            plan["id"] = new_plan_id
            plan["name"] = _plan_name(name)
            plan["metadata"]["createdAt"] = datetime.now(timezone.utc).isoformat()
            for floor in plan["floors"]:
                floor.pop("haFloorId", None)
                for room in floor.get("rooms", []):
                    room.pop("haAreaId", None)
            return await self._save_edit(data, new_plan_id, plan, "duplicate")

    async def async_delete_plan(
        self, plan_id: str, *, expected_revision: int, confirm: bool = False,
    ) -> dict[str, Any]:
        """Remove all snapshots and mappings in one persisted commit."""
        if confirm is not True:
            raise ValueError("Deleting a plan requires explicit confirmation (confirm=true).")
        async with self._lock:
            self._checked_plan(plan_id, expected_revision)
            data = self._begin(plan_id)
            # A discarded draft may have had a higher revision than the published plan.
            data["deletedRevisions"][plan_id] = max(
                expected_revision,
                max((_revision(r["plan"]) for r in data["revisions"].get(plan_id, [])), default=0),
            )
            for key in ("drafts", "published", "revisions", "undo", "bindings"):
                data[key].pop(plan_id, None)
            await self._async_persist(data, plan_id, "deleted")
            return {"deleted": True, "planId": plan_id}

    async def _save_snapshot(
        self, data: dict[str, Any], plan_id: str, plan: dict[str, Any], reason: str, action: str,
    ) -> dict[str, Any]:
        history = data["revisions"].get(plan_id, [])
        prev = data["drafts"].get(plan_id) or data["published"].get(plan_id)
        latest = max((_revision(r["plan"]) for r in history), default=0)
        meta = plan.setdefault("metadata", {})
        # Imported metadata belongs to its source, never to this store's sequence.
        meta["revision"] = max(latest, _revision(prev), data["deletedRevisions"].pop(plan_id, 0)) + 1
        meta["updatedAt"] = datetime.now(timezone.utc).isoformat()
        data["drafts"][plan_id] = plan
        rev_id = self._record_revision(data, plan_id, plan, reason)
        await self._async_persist(data, plan_id, action)
        return {"plan": deepcopy(plan), "revision": meta["revision"], "revisionId": rev_id}

    async def async_publish_plan(
        self, plan_id: str, *, confirm: bool = False, expected_revision: int | None = None,
    ) -> dict[str, Any]:
        if confirm is not True:
            return {
                "published": False,
                "error": {
                    "code": "CONFIRMATION_REQUIRED",
                    "message": "Publishing requires explicit user confirmation (confirm=true).",
                },
            }
        async with self._lock:
            try:
                data = self._begin(plan_id, expected_revision)
            except RevisionConflict as err:
                return {"published": False, "error": {"code": "REVISION_CONFLICT", "message": str(err)}}
            draft = data["drafts"].get(plan_id)
            if not draft:
                return {"published": False, "error": {"code": "NO_DRAFT", "message": f"No draft exists for '{plan_id}'."}}
            validation = validate_plan(draft)
            if not validation["valid"]:
                return {"published": False, "error": {"code": "VALIDATION_FAILED", "message": "Fix validation errors before publishing."}, "validation": validation}

            pub = deepcopy(draft)
            meta = pub.setdefault("metadata", {})
            history = data["revisions"].get(plan_id, [])
            latest = max((_revision(r["plan"]) for r in history), default=0)
            meta["revision"] = max(latest, _revision(draft)) + 1
            meta["updatedAt"] = datetime.now(timezone.utc).isoformat()
            data["published"][plan_id] = pub
            data["drafts"].pop(plan_id, None)
            data["undo"].pop(plan_id, None)
            rev_id = self._record_revision(data, plan_id, pub, "publish")
            await self._async_persist(data, plan_id, "published")
            return {"published": True, "planId": plan_id, "revision": meta["revision"], "revisionId": rev_id}

    async def async_discard_draft(self, plan_id: str, *, expected_revision: int | None = None) -> dict[str, Any]:
        async with self._lock:
            data = self._begin(plan_id, expected_revision)
            existed = data["drafts"].pop(plan_id, None) is not None
            data["undo"].pop(plan_id, None)
            if existed:
                await self._async_persist(data, plan_id, "draft_discarded")
            return {"discarded": existed, "planId": plan_id}

    async def async_undo_draft(self, plan_id: str, *, expected_revision: int | None = None) -> dict[str, Any]:
        async with self._lock:
            data = self._begin(plan_id, expected_revision)
            stack = data["undo"].get(plan_id) or []
            if not stack:
                raise ValueError(f"No undo history for draft '{plan_id}'.")
            saved = await self._save_snapshot(data, plan_id, deepcopy(stack.pop()), "undo", "draft_undone")
            return {**saved, "remainingUndo": len(stack)}

    def list_revisions(self, plan_id: str) -> list[dict[str, Any]]:
        _assert_safe_id(plan_id)
        revs = self._data["revisions"].get(plan_id) or []
        return [
            {
                "revisionId": r["revisionId"],
                "planRevision": r["planRevision"],
                "reason": r["reason"],
                "createdAt": r["createdAt"],
            }
            for r in reversed(revs)
        ]

    async def async_restore_revision(self, plan_id: str, revision_id: str, *, expected_revision: int | None = None) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        for rec in self._data["revisions"].get(plan_id) or []:
            if rec["revisionId"] == revision_id:
                return await self.async_save_draft(plan_id, rec["plan"], reason=f"restore:{revision_id}", expected_revision=expected_revision)
        raise ValueError(f"Revision '{revision_id}' not found for plan '{plan_id}'.")

    def get_bindings(self, plan_id: str) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        return deepcopy(
            self._data["bindings"].get(
                plan_id,
                {"planId": plan_id, "areaBindings": {}, "entityBindings": {}, "updatedAt": None},
            )
        )

    def bindings_for_plan(self, plan_id: str, plan: dict[str, Any]) -> dict[str, Any]:
        """A draft and the published plan can refer to different light anchors."""
        bindings = self.get_bindings(plan_id)
        rooms, lights = _binding_ids(plan)
        # Distinguish a plan with no bindings from one whose mappings all
        # belong to other revisions. Do not expose their anchor or entity IDs.
        had_lights = bool(bindings["entityBindings"])
        for key, keys in (("areaBindings", rooms), ("entityBindings", lights)):
            bindings[key] = {k: v for k, v in bindings[key].items() if k in keys}
        bindings["hasStaleBindings"] = had_lights and not bindings["entityBindings"]
        return bindings

    def _check_binding_targets(
        self, current: dict[str, Any], area_bindings: dict[str, str], entity_bindings: dict[str, str]
    ) -> None:
        """Recheck new assignments, leaving existing offline or removed devices alone."""
        areas = {v for k, v in area_bindings.items() if current["areaBindings"].get(k) != v}
        entities = {v for k, v in entity_bindings.items() if current["entityBindings"].get(k) != v}
        if not areas and not entities:
            return
        context = read_ha_context(self._hass)
        if areas - {a["area_id"] for a in context["areas"]}:
            raise ValueError("A selected area no longer exists. Refresh the list and try again.")
        available = {
            e["entity_id"] for e in context["entities"]
            if e["domain"] in ("light", "switch") and e["available"]
        }
        if entities - available:
            raise ValueError("A selected light or switch is no longer available. Refresh the list and try again.")

    async def async_save_bindings(
        self,
        plan_id: str,
        area_bindings: dict[str, str],
        entity_bindings: dict[str, str],
        *,
        expected_revision: int | None = None,
        expected_area_bindings: dict[str, str] | None = None,
        expected_entity_bindings: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        async with self._lock:
            data = self._begin(plan_id, expected_revision)
            plan = data["drafts"].get(plan_id) or data["published"].get(plan_id)
            if not plan:
                raise ValueError(f"Plan '{plan_id}' not found.")
            # Binding-only saves do not advance the plan revision. Compare exactly
            # what the client reviewed, excluding anchors unique to other revisions.
            current = self.bindings_for_plan(plan_id, plan)
            if (
                (expected_area_bindings is not None and current["areaBindings"] != expected_area_bindings)
                or (expected_entity_bindings is not None and current["entityBindings"] != expected_entity_bindings)
            ):
                raise RevisionConflict("Bindings changed. Reload the plan and review the changes before saving.")
            rooms, lights = _binding_ids(plan)
            if not rooms.issuperset(area_bindings) or not lights.issuperset(entity_bindings):
                raise ValueError("Unknown room or light anchor. Save the draft before binding devices.")
            if not all(isinstance(v, str) and v for v in area_bindings.values()):
                raise ValueError("Area IDs must be non-empty strings.")
            if not all(isinstance(v, str) and re.fullmatch(r"(?:light|switch)\.[a-z0-9_]+", v) for v in entity_bindings.values()):
                raise ValueError("Only light and switch entity IDs can be bound to light anchors.")
            if any(x is not None for x in (expected_revision, expected_area_bindings, expected_entity_bindings)):
                self._check_binding_targets(current, area_bindings, entity_bindings)
            record = self.get_bindings(plan_id)
            for key, keys, values in (("areaBindings", rooms, area_bindings), ("entityBindings", lights, entity_bindings)):
                # Keep mappings for anchors missing from this draft (e.g. still live on a dashboard).
                record[key] = {k: v for k, v in record[key].items() if k not in keys} | values
            record["updatedAt"] = datetime.now(timezone.utc).isoformat()
            data["bindings"][plan_id] = record
            await self._async_persist(data, plan_id, "bindings_saved")
            return self.bindings_for_plan(plan_id, plan)

    @staticmethod
    def _record_revision(data: dict[str, Any], plan_id: str, plan: dict[str, Any], reason: str) -> str:
        revs = data["revisions"].setdefault(plan_id, [])
        sequence = int(revs[-1]["revisionId"].removeprefix("rev_")) + 1 if revs else 1
        rev_id = f"rev_{sequence:04d}"
        revs.append(
            {
                "revisionId": rev_id,
                "planRevision": (plan.get("metadata") or {}).get("revision", len(revs) + 1),
                "reason": reason,
                "createdAt": datetime.now(timezone.utc).isoformat(),
                "plan": deepcopy(plan),
            }
        )
        if len(revs) > MAX_REVISIONS_PER_PLAN:
            del revs[:-MAX_REVISIONS_PER_PLAN]
        return rev_id
