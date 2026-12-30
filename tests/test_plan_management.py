"""Plan library operations using the integration's offline Home Assistant fixtures."""

import asyncio
import json
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch

if __package__:
    from .test_ha_integration import MockHass, REPO_ROOT, const, storage, websocket
else:
    from test_ha_integration import MockHass, REPO_ROOT, const, storage, websocket


class TestPlanManagement(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.hass = MockHass()
        self.store = storage.HouseControlStore(self.hass)
        self.hass.data[const.DOMAIN] = {"store": self.store}
        self.plan = json.loads((REPO_ROOT / "examples/plans/southlight.json").read_text())
        floor = self.plan["floors"][0]
        floor["haFloorId"] = "floor_ha"
        floor["rooms"][0]["haAreaId"] = "area_ha"
        await self.store.async_save_draft("home", self.plan, expected_revision=0)
        await self.store.async_save_bindings("home", {"lounge": "area_ha"}, {"lounge.glow": "light.local"})

    async def publish(self):
        result = await self.store.async_publish_plan("home", confirm=True, expected_revision=1)
        self.assertTrue(result["published"])
        return result["revision"]

    async def test_summary_uses_active_snapshot_and_only_current_lights(self):
        await self.publish()
        info, = self.store.list_plans()
        self.assertEqual(info["totalAreaM2"], 72)
        self.assertTrue(info["estimatedDimensions"])
        self.assertEqual((info["roomCount"], info["lightCount"], info["boundLightCount"]), (8, 7, 1))
        self.assertNotIn("light.local", json.dumps(info))
        self.plan["floors"][0]["deviceAnchors"].pop(0)
        self.plan["floors"][0]["rooms"][0]["polygon"] = []
        self.plan["name"] = "In progress"
        saved = await self.store.async_save_draft("home", self.plan)
        info, = self.store.list_plans()
        self.assertEqual(info["publishedName"], "南窗")
        self.assertEqual(info["name"], "In progress")
        self.assertEqual(info["updatedAt"], saved["plan"]["metadata"]["updatedAt"])
        self.assertEqual((info["lightCount"], info["boundLightCount"]), (6, 0))
        self.assertIsNone(info["totalAreaM2"])

    async def test_rename_makes_undoable_draft_and_preserves_public_snapshot(self):
        rev = await self.publish()
        public = self.store.get_plan("home", "published")["plan"]
        saved = await self.store.async_rename_plan("home", "  New name  ", expected_revision=rev)
        self.assertEqual(saved["plan"]["name"], "New name")
        self.assertEqual(self.store.get_plan("home", "published")["plan"], public)
        self.assertEqual(self.store.get_bindings("home")["entityBindings"], {"lounge.glow": "light.local"})
        self.assertEqual(self.hass.events[-1][1]["action"], "draft_saved")
        undone = await self.store.async_undo_draft("home", expected_revision=saved["revision"])
        self.assertEqual(undone["plan"]["name"], public["name"])

    async def test_duplicate_independent_and_destination_guarded(self):
        rev = await self.publish()
        self.plan["theme"] = "night"
        source = await self.store.async_save_draft("home", self.plan, expected_revision=rev)

        async def duplicate():
            return await self.store.async_duplicate_plan("home", "copy", "My copy", expected_revision=source["revision"])

        saved = await duplicate()
        self.assertEqual((saved["revision"], saved["plan"]["theme"]), (1, "night"))
        self.assertIsNone(self.store.get_plan("copy", "published"))
        self.assertNotIn("haAreaId", json.dumps(saved["plan"]))
        self.assertNotIn("haFloorId", json.dumps(saved["plan"]))
        self.assertEqual(self.store.get_bindings("copy")["entityBindings"], {})
        self.assertEqual(self.store.get_bindings("copy")["areaBindings"], {})
        self.assertEqual(self.store.get_plan("home")["plan"], source["plan"])
        self.assertEqual(len(self.store.list_revisions("copy")), 1)
        with self.assertRaises(storage.RevisionConflict):
            await duplicate()
        await self.store.async_save_bindings("copy", {}, {"lounge.glow": "light.previous"})
        await self.store.async_discard_draft("copy")
        with self.assertRaises(storage.RevisionConflict):
            await duplicate()

    async def test_fresh_import_never_inherits_bindings_of_a_discarded_draft(self):
        await self.store.async_discard_draft("home")
        with self.assertRaises(storage.RevisionConflict):
            await self.store.async_save_draft("home", self.plan, expected_revision=0)
        self.assertIsNone(self.store.get_plan("home"))
        self.assertEqual(self.store.get_bindings("home")["entityBindings"], {"lounge.glow": "light.local"})

    async def test_delete_requires_confirmation_and_cleans_data_after_reload(self):
        rev = await self.publish()
        draft = await self.store.async_rename_plan("home", "Private draft", expected_revision=rev)
        for confirm in (False, 1, "true"):
            with self.assertRaises(ValueError):
                await self.store.async_delete_plan("home", confirm=confirm, expected_revision=draft["revision"])
        await self.store.async_delete_plan("home", confirm=True, expected_revision=draft["revision"])
        self.assertEqual(self.hass.events[-1][1]["action"], "deleted")
        loaded = storage.HouseControlStore(self.hass)
        loaded._store.data = self.store._store.data
        await loaded.async_load()
        self.assertEqual(loaded.list_plans(), [])
        self.assertIsNone(loaded.get_plan("home"))
        self.assertEqual(loaded.list_revisions("home"), [])
        self.assertEqual(loaded.get_bindings("home")["entityBindings"], {})
        self.assertNotIn("Private draft", json.dumps(loaded._store.data))
        with self.assertRaises(ValueError):
            await loaded.async_undo_draft("home")
        new = await loaded.async_create_plan("home", "New household")
        self.assertGreater(new["revision"], draft["revision"])
        with self.assertRaises(storage.RevisionConflict):
            await loaded.async_delete_plan("home", confirm=True, expected_revision=draft["revision"])

    async def test_rename_and_delete_cannot_both_commit_same_revision(self):
        outcomes = await asyncio.gather(
            self.store.async_rename_plan("home", "Edited", expected_revision=1),
            self.store.async_delete_plan("home", confirm=True, expected_revision=1),
            return_exceptions=True,
        )
        self.assertEqual(sum(isinstance(r, storage.RevisionConflict) for r in outcomes), 1)
        self.assertEqual(sum(isinstance(r, dict) for r in outcomes), 1)

    async def test_failed_persistence_leaves_all_snapshots_and_events_untouched(self):
        before = json.dumps(self.store._data, sort_keys=True)
        count = len(self.hass.events)
        with patch.object(self.store._store, "async_save", AsyncMock(side_effect=OSError("disk full"))):
            with self.assertRaises(OSError):
                await self.store.async_rename_plan("home", "Changed", expected_revision=1)
            with self.assertRaises(OSError):
                await self.store.async_duplicate_plan("home", "copy", "Copy", expected_revision=1)
            with self.assertRaises(OSError):
                await self.store.async_delete_plan("home", expected_revision=1, confirm=True)
        self.assertEqual(json.dumps(self.store._data, sort_keys=True), before)
        self.assertEqual(len(self.hass.events), count)

    async def test_websocket_handlers_and_input_checks(self):
        handlers = []
        with patch.object(websocket.websocket_api, "async_register_command", lambda hass, fn: handlers.append(fn)):
            websocket.async_register_websocket(self.hass)
        errors, results = [], []
        conn = SimpleNamespace(
            send_error=lambda i, code, reason: errors.append(code),
            send_result=lambda i, data: results.append(data),
        )
        msg = {"id": 1, "plan_id": "home", "expected_revision": 1, "new_plan_id": "copy", "name": "A", "confirm": True}
        for fn in (websocket.ws_duplicate_plan, websocket.ws_delete_plan, websocket.ws_rename_plan):
            self.assertIn(fn, handlers)
            await fn(self.hass, conn, {**msg, "expected_revision": 2})
            self.assertEqual(errors.pop(), "REVISION_CONFLICT")
        for name in ("  ", "x" * 121):
            await websocket.ws_rename_plan(self.hass, conn, {**msg, "name": name})
            self.assertEqual(errors.pop(), "invalid_input")
        await websocket.ws_duplicate_plan(self.hass, conn, {**msg, "new_plan_id": "../x"})
        self.assertEqual(errors.pop(), "invalid_input")
        await websocket.ws_duplicate_plan(self.hass, conn, msg)
        self.assertEqual(results.pop()["plan"]["id"], "copy")
        await websocket.ws_rename_plan(self.hass, conn, msg)
        self.assertEqual(results.pop()["plan"]["name"], "A")
        await websocket.ws_delete_plan(self.hass, conn, {**msg, "plan_id": "copy"})
        self.assertEqual(results.pop(), {"deleted": True, "planId": "copy"})
        self.assertEqual(errors, [])
