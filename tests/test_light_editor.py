"""Offline WebSocket and storage checks for editing light positions and bindings together."""

import asyncio
from copy import deepcopy
import unittest
from unittest.mock import Mock, patch

if __package__:
    from .test_ha_integration import MockHass, const, storage, websocket
else:
    from test_ha_integration import MockHass, const, storage, websocket


class TestLightEditor(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.hass = MockHass()
        self.store = storage.HouseControlStore(self.hass)
        self.hass.data[const.DOMAIN] = {"store": self.store}
        plan = (await self.store.async_create_plan("home", "Home"))["plan"]
        room = {"id": "main", "polygon": [[0, 0], [0, 3], [4, 3], [4, 0]]}
        self.anchor = {"id": "lamp", "kind": "light", "name": "Desk", "position": [1, 1], "roomId": "main"}
        self.other = {**self.anchor, "id": "other", "position": [2, 1]}
        self.sensor = {**self.anchor, "id": "temp", "kind": "sensor"}
        down = plan["floors"][0]
        down["rooms"] = [room]
        down["deviceAnchors"] = [{**self.anchor, "notes": "Imported"}, self.sensor, self.other]
        plan["floors"].append({
            **down, "id": "floor_2", "rooms": [{**room, "id": "bedroom"}],
            "deviceAnchors": [{**self.anchor, "id": "upstairs", "roomId": "bedroom"}],
        })
        await self.store.async_save_draft("home", plan)
        revision = (await self.store.async_publish_plan("home", confirm=True))["revision"]
        self.original = self.store.get_plan("home", "published")
        areas = {"bedroom": "master_area", "main": "living_area"}
        entities = {"lamp": "light.removed", "upstairs": "switch.lamp"}
        await self.store.async_save_bindings("home", areas, entities)
        self.args = {
            "plan_id": "home", "floor_id": "floor_1", "device_anchors": [self.anchor, self.other],
            "entity_bindings": {"lamp": "light.removed"},
            "expected_revision": revision, "expected_area_bindings": areas, "expected_entity_bindings": entities,
        }
        self.hass.events.clear()

    async def submit(self, **changes):
        client = Mock()
        await websocket.ws_save_lights(self.hass, client, {"id": 1, **self.args, **changes})
        return client

    async def test_geometry_and_links_commit_once_and_return_current_draft(self):
        new = {**self.anchor, "id": "new", "position": [3, 1]}
        moved = {**self.anchor, "name": "Reading", "length": 1.25, "rotation": 90, "position": [1.5, 2]}
        with patch.object(self.store._store, "async_save", wraps=self.store._store.async_save) as save:
            client = await self.submit(
                device_anchors=[moved, new], entity_bindings={"lamp": "light.removed", "new": "light.master_main"}
            )
            save.assert_awaited_once()
        client.send_error.assert_not_called()
        result = client.send_result.call_args.args[1]
        self.assertEqual(result["source"], "draft")
        self.assertTrue(result["hasPublished"] and result["hasDraft"] and result["validation"]["valid"])
        self.assertEqual(result["bindings"], {**self.args["expected_entity_bindings"], "new": "light.master_main"})
        self.assertEqual(result["areaBindings"], self.args["expected_area_bindings"])
        self.assertEqual(result["plan"]["metadata"]["revision"], self.args["expected_revision"] + 1)
        down, up = result["plan"]["floors"]
        self.assertEqual(down["deviceAnchors"], [{**moved, "notes": "Imported"}, self.sensor, new])
        self.assertEqual(up, self.original["plan"]["floors"][1])
        self.assertEqual(self.store.get_plan("home", "published")["plan"], self.original["plan"])
        self.assertEqual([ev["action"] for _, ev in self.hass.events], ["bindings_saved"])
        restored = await self.store.async_undo_draft("home")
        self.assertEqual(restored["plan"]["floors"], self.original["plan"]["floors"])

    async def test_noop_and_links_only_keep_published_revision_and_unrelated_links(self):
        (await self.submit()).send_result.assert_called_once()
        self.assertEqual(self.hass.events, [])
        client = await self.submit(entity_bindings={"other": "light.master_main"})
        result = client.send_result.call_args.args[1]
        self.assertEqual(result["source"], "published")
        self.assertEqual(result["bindings"], {"other": "light.master_main", "upstairs": "switch.lamp"})
        self.assertEqual(self.store.get_plan("home"), self.original)
        self.assertEqual([ev["action"] for _, ev in self.hass.events], ["bindings_saved"])

    async def test_removed_lights_remain_live_on_published_plan_and_cannot_be_hijacked(self):
        result = (await self.submit(device_anchors=[], entity_bindings={})).send_result.call_args.args[1]
        self.assertEqual(result["bindings"], {"upstairs": "switch.lamp"})
        published = self.store.bindings_for_plan("home", self.original["plan"])
        self.assertEqual(published["entityBindings"], self.args["expected_entity_bindings"])
        for item in (self.anchor, self.other):
            client = await self.submit(
                device_anchors=[item], entity_bindings={}, expected_revision=result["plan"]["metadata"]["revision"],
                expected_entity_bindings=result["bindings"],
            )
            self.assertEqual(client.send_error.call_args.args[1], "invalid_input")
        self.assertEqual([ev["action"] for _, ev in self.hass.events], ["draft_saved"])

    async def test_bad_input_cannot_partially_commit_links_or_geometry(self):
        initial = deepcopy(self.store._data)
        for changes in (
            {"floor_id": "missing"}, {"entity_bindings": {"upstairs": "light.master_main"}},
            {"entity_bindings": {"lamp": "sensor.temp"}}, {"entity_bindings": {"lamp": "light.missing"}},
            {"device_anchors": [self.anchor, self.anchor]},
            *({"device_anchors": [self.anchor, {**self.other, **values}]} for values in (
                {"id": "temp"}, {"id": "upstairs"}, {"kind": "sensor"}, {"name": "   "},
                {"roomId": "bedroom"}, {"position": [100, 10]}, {"position": [1, None]},
                {"elevation": float("inf")}, {"length": 0}, {"rotation": True}, {"device": "light.master_main"},
            )),
        ):
            with self.subTest(changes=changes):
                client = await self.submit(**changes)
                self.assertEqual(client.send_error.call_args.args[1], "invalid_input")
                client.send_result.assert_not_called()
        self.assertEqual(self.store._data, initial)
        self.assertEqual(self.hass.events, [])

    async def test_stale_map_or_revision_is_rejected_even_when_geometry_is_unchanged(self):
        for change in ({"expected_revision": 1}, {"expected_area_bindings": {}}, {"expected_entity_bindings": {}}):
            client = await self.submit(**change)
            self.assertEqual(client.send_error.call_args.args[1], "REVISION_CONFLICT")
        winner, stale = await asyncio.gather(
            self.submit(entity_bindings={}), self.submit(device_anchors=[], entity_bindings={})
        )
        winner.send_result.assert_called_once()
        self.assertEqual(stale.send_error.call_args.args[1], "REVISION_CONFLICT")
        self.assertEqual(len(self.hass.events), 1)

    async def test_failed_save_rolls_back_links_draft_history_and_events(self):
        before = deepcopy(self.store._data)
        with patch.object(self.store._store, "async_save", side_effect=OSError("disk full")):
            with self.assertRaises(OSError):
                await self.submit(device_anchors=[self.anchor], entity_bindings={"lamp": "light.master_main"})
        self.assertEqual(self.store._data, before)
        self.assertEqual(self.hass.events, [])
