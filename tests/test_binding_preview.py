"""Offline tests for previewing and committing light bindings in Studio."""

import asyncio
from copy import copy
import json
from types import SimpleNamespace
import unittest
from unittest.mock import Mock, patch

if __package__:
    from .test_ha_integration import MockHass, REPO_ROOT, const, storage, websocket
else:
    from test_ha_integration import MockHass, REPO_ROOT, const, storage, websocket


class TestBindingPreview(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.hass = MockHass()
        self.store = storage.HouseControlStore(self.hass)
        self.hass.data[const.DOMAIN] = {"store": self.store}
        self.plan = json.loads((REPO_ROOT / "examples/plans/southlight.json").read_text())
        await self.store.async_save_draft("home", self.plan)
        self.baseline = {
            "expected_revision": 1,
            "expected_area_bindings": {},
            "expected_entity_bindings": {},
        }
        self.areas = {"sleep": "master_area"}
        self.lights = {"sleep.cove": "light.master_main"}

    async def test_competing_saves_at_same_revision_only_one_wins(self):
        persist = self.store._store.async_save

        async def delayed_save(data):
            # Let the second writer run before the first snapshot becomes visible.
            await asyncio.sleep(0)
            await persist(data)

        self.store._store.async_save = delayed_save
        for field, areas, lights in (
            ("areas", self.areas, {}),
            ("entities", {}, self.lights),
        ):
            with self.subTest(field=field):
                events = len(self.hass.events)
                winner, stale = await asyncio.gather(
                    self.store.async_save_bindings("home", areas, lights, **self.baseline),
                    self.store.async_save_bindings("home", {}, {}, **self.baseline),
                    return_exceptions=True,
                )
                self.assertIsInstance(stale, storage.RevisionConflict)
                self.assertEqual(winner["entityBindings"], lights)
                self.assertEqual(winner["areaBindings"], areas)
                self.assertEqual(len(self.hass.events), events + 1)
                persisted = self.store._store.data["bindings"]["home"]
                self.assertEqual(persisted["entityBindings"], lights)
                self.assertEqual(persisted["areaBindings"], areas)
                await self.store.async_save_bindings("home", {}, {})

    async def test_websocket_rejects_stale_plan_and_bindings(self):
        client = Mock()
        message = {
            "id": 1, "plan_id": "home", "area_bindings": self.areas,
            "entity_bindings": self.lights, **self.baseline,
        }
        await self.store.async_save_draft("home", self.plan)
        await websocket.ws_save_bindings(self.hass, client, message)
        self.assertEqual(client.send_error.call_args.args[:2], (1, "REVISION_CONFLICT"))
        client.send_result.assert_not_called()
        message["expected_revision"] = 2
        await websocket.ws_save_bindings(self.hass, client, message)
        client.send_result.assert_called_once()
        for key, expected in (("expected_area_bindings", self.areas), ("expected_entity_bindings", self.lights)):
            client.reset_mock()
            await websocket.ws_save_bindings(self.hass, client, {**message, key: expected})
            self.assertEqual(client.send_error.call_args.args[:2], (1, "REVISION_CONFLICT"))
            client.send_result.assert_not_called()

    async def test_new_assignments_rechecked_against_live_registry(self):
        client = Mock()
        entity = self.hass._entities.entities["light.master_main"]
        events = len(self.hass.events)
        for case in ("hidden", "disabled", "unknown", "unavailable", "removed", "missing_area", "missing_state"):
            with self.subTest(case=case):
                entity.hidden_by = "user" if case == "hidden" else None
                entity.disabled_by = "user" if case == "disabled" else None
                status = case if case in ("unknown", "unavailable") else "on"
                state = None if case == "missing_state" else SimpleNamespace(name="Light", state=status)
                self.hass.states.get = Mock(return_value=state)
                await websocket.ws_save_bindings(self.hass, client, {
                    "id": 1, "plan_id": "home", **self.baseline,
                    "area_bindings": {"sleep": "removed"} if case == "missing_area" else self.areas,
                    "entity_bindings": {"sleep.cove": "light.removed"} if case == "removed" else self.lights,
                })
                self.assertEqual(client.send_error.call_args.args[:2], (1, "invalid_input"))
                client.send_result.assert_not_called()
                client.reset_mock()
        self.assertEqual(len(self.hass.events), events)
        self.assertEqual(self.store._store.data["bindings"], {})

    async def test_preserves_old_targets_and_allows_shared_switch(self):
        old_areas = {"lounge": "deleted_area"}
        old_lights = {"lounge.glow": "light.removed"}
        await self.store.async_save_bindings("home", old_areas, old_lights)
        baseline = {
            "expected_revision": 1,
            "expected_area_bindings": old_areas,
            "expected_entity_bindings": old_lights,
        }
        with self.assertRaises(ValueError):
            await self.store.async_save_bindings(
                "home", old_areas, {**old_lights, "office.glow": "light.removed"}, **baseline
            )
        switch = copy(self.hass._entities.entities["light.master_main"])
        switch.entity_id, switch.domain = "switch.lamp", "switch"
        self.hass._entities.entities[switch.entity_id] = switch
        self.hass.states.get = Mock(return_value=SimpleNamespace(name="Lamp", state="off"))
        lights = {**old_lights, "office.glow": switch.entity_id, "dining.glow": switch.entity_id}
        saved = await self.store.async_save_bindings("home", old_areas, lights, **baseline)
        self.assertEqual(saved["areaBindings"], old_areas)
        self.assertEqual(saved["entityBindings"], lights)
        cleared = await self.store.async_save_bindings(
            "home", {}, {}, expected_revision=1, expected_area_bindings=old_areas, expected_entity_bindings=lights
        )
        self.assertEqual(cleared["entityBindings"], {})
        self.assertEqual(cleared["areaBindings"], {})

    async def test_published_only_anchors_are_outside_preview(self):
        await self.store.async_save_bindings("home", {}, {"lounge.glow": "light.removed"})
        await self.store.async_publish_plan("home", confirm=True)
        self.plan["floors"][0]["deviceAnchors"].pop(0)
        draft = await self.store.async_save_draft("home", self.plan)
        self.baseline["expected_revision"] = draft["plan"]["metadata"]["revision"]
        saved = await self.store.async_save_bindings("home", self.areas, self.lights, **self.baseline)
        self.assertEqual(saved["entityBindings"], self.lights)
        self.assertEqual(self.store.get_bindings("home")["entityBindings"]["lounge.glow"], "light.removed")
        events = len(self.hass.events)
        with patch.object(websocket, "suggest_bindings", return_value={}) as suggest:
            for override in (None, {}, {"lounge": "living_area"}):
                msg = {"id": 1, "plan_id": "home"}
                if override is not None:
                    msg["area_bindings"] = override
                websocket.ws_suggest_bindings(self.hass, Mock(), msg)
                self.assertEqual(suggest.call_args.kwargs, {
                    "area_bindings": self.areas if override is None else override,
                    "entity_bindings": self.lights,
                })
        self.assertEqual(len(self.hass.events), events)
        self.assertEqual(self.store.get_bindings("home")["areaBindings"], self.areas)
