"""Offline checks for conservative light suggestions and HA Identify metadata."""

import asyncio
from types import SimpleNamespace
import unittest

if __package__:
    from .test_ha_integration import MockHass, ai_tools, const, matching, mock_llm
else:
    from test_ha_integration import MockHass, ai_tools, const, matching, mock_llm


def plan(*names):
    return {"floors": [{
        "id": "floor", "rooms": [{"id": "room", "name": "主卧"}],
        "deviceAnchors": [
            {"id": f"a{i}", "roomId": "room", "kind": "light", "name": name}
            for i, name in enumerate(names)
        ],
    }]}


def light(name, eid="light.one", area="master", **extra):
    return {"entity_id": eid, "domain": eid.split(".")[0], "name": name, "area_id": area, **extra}


def context(*entities):
    return {"areas": [{"area_id": "master", "name": "主卧"}], "entities": list(entities)}


def suggestions(names, *entities, **saved):
    return matching.suggest_bindings(plan(*names), context(*entities), **saved)["entitySuggestions"]


class TestLightMatching(unittest.TestCase):
    def test_local_names_only_ignore_order_and_unrelated_lights(self):
        lights = (light("书桌台灯", "light.desk"), light("灯箱"), light("主卧床头灯带", "light.strip"))
        for ordered in (lights, reversed(lights)):
            result = suggestions(["床头灯带", "主卧书桌台灯"], *ordered)
            self.assertEqual([(s["anchorId"], s["entityId"]) for s in result],
                             [("a0", "light.strip"), ("a1", "light.desk")])
            self.assertTrue(all(s["requiresConfirmation"] and s["reason"] == "name_area" for s in result))

    def test_unassigned_requires_globally_unique_informative_full_name(self):
        name = "主卧床头灯带"
        unassigned = light(name, area=None)
        self.assertEqual(suggestions([name], unassigned)[0]["reason"], "name_only")
        self.assertFalse(suggestions(["床头灯带"], unassigned))
        self.assertFalse(suggestions(["灯带"], light("灯带", area=None)))
        self.assertFalse(suggestions([name], unassigned, light(name, "light.other", "guest")))
        self.assertFalse(suggestions([name], unassigned, light(name, "light.local")))
        self.assertFalse(suggestions([name, name], unassigned))
        del unassigned["area_id"]
        self.assertFalse(suggestions([name], unassigned))

    def test_ambiguous_unavailable_or_reserved_lights_are_never_reassigned(self):
        name = "窗边灯带"
        self.assertFalse(suggestions([name], light(name), light("主卧窗边灯带", "light.two", available=False)))
        self.assertFalse(suggestions([name, "主卧窗边灯带"], light(name)))
        self.assertFalse(suggestions([name], light(name), entity_bindings={"a0": "light.other"}))
        self.assertFalse(suggestions([name], light(name), entity_bindings={"other": "light.one"}))
        for e in (light(name, area="guest"), light(name, available=False), light(name, state="unavailable"),
                  light(name, auto_match=False), light(name, "switch.one"), light(name, "light.desk_indicator")):
            with self.subTest(entity=e):
                self.assertFalse(suggestions([name], e))
        for label in ("主卧灯", "射灯 2", "射灯 A", "射灯（二）", "主卧轨道射灯 ０２", "Spot Light 04", "筒灯", "灯 1", "床头灯带（旧绑定）",
                      "猫砂盆灯", "摄像头指示灯", "Washer Light", "Status LED"):
            with self.subTest(label=label):
                self.assertFalse(suggestions([label], light(label)))

    def test_no_area_tiebreak_by_order_and_explicit_area_takes_priority(self):
        doc = plan("窗边台灯")
        ctx = context(light("窗边台灯", area="second"))
        ctx["areas"].append({"area_id": "second", "name": "主卧"})
        result = matching.suggest_bindings(doc, ctx)
        self.assertFalse(result["entitySuggestions"])
        self.assertIsNone(result["roomMatches"][0]["suggestedHaAreaId"])
        result = matching.suggest_bindings(doc, ctx, area_bindings={"room": "second"})
        self.assertEqual(result["entitySuggestions"][0]["entityId"], "light.one")
        ctx["areas"].pop(0)
        self.assertFalse(matching.suggest_bindings(doc, ctx, area_bindings={"room": "missing"})["entitySuggestions"])

    def test_repeated_room_name_on_another_floor_does_not_claim_the_same_area(self):
        doc = plan("窗边台灯")
        doc["floors"].append({"id": "upper", "rooms": [{"id": "upper_room", "name": "主卧"}]})
        ctx = context(light("窗边台灯"))
        result = matching.suggest_bindings(doc, ctx)
        self.assertTrue(all(not m["autoMatch"] for m in result["roomMatches"]))
        self.assertFalse(result["entitySuggestions"])
        explicit = matching.suggest_bindings(doc, ctx, area_bindings={"room": "master"})
        self.assertEqual(explicit["entitySuggestions"][0]["roomId"], "room")

    def test_weak_room_substring_is_advisory_only(self):
        doc = plan("窗边台灯")
        ctx = {"areas": [{"area_id": "living_room", "name": "客厅"}],
               "entities": [light("窗边台灯", area="living_room")]}
        result = matching.suggest_bindings(doc, ctx)
        self.assertFalse(result["roomMatches"][0]["autoMatch"])
        self.assertFalse(result["entitySuggestions"])
        explicit = matching.suggest_bindings(doc, ctx, area_bindings={"room": "living_room"})
        self.assertEqual(explicit["entitySuggestions"][0]["reason"], "name_area")

    def test_ha_tool_passes_confirmed_bindings(self):
        hass = MockHass()
        doc = plan("主卧吸顶灯")
        saved = {"areaBindings": {"room": "master_area"}, "entityBindings": {}}
        hass.data[const.DOMAIN] = {"store": SimpleNamespace(
            get_plan=lambda _: {"plan": doc}, get_bindings=lambda _: saved,
        )}

        async def run():
            tool = ai_tools.SuggestBindingsTool()
            result = await tool.async_call(hass, mock_llm.ToolInput(tool.name, {"plan_id": "home"}),
                                           mock_llm.LLMContext(context=SimpleNamespace(user_id="admin_1")))
            return result.data["entitySuggestions"]

        self.assertEqual(asyncio.run(run())[0]["reason"], "name_area")
        saved["entityBindings"]["other"] = "light.master_main"
        self.assertFalse(asyncio.run(run()))


class TestIdentifyRegistry(unittest.TestCase):
    def setUp(self):
        self.hass = MockHass()
        self.hass._entities.entities.clear()
        self.hass.states.get = lambda eid: SimpleNamespace(name="射灯", state="off")

    def add(self, eid, device, **extra):
        row = dict(entity_id=eid, domain=eid.split(".")[0], device_id=device, area_id=None,
                   disabled_by=None, hidden_by=None, name=None, original_name=None)
        self.hass._entities.entities[eid] = SimpleNamespace(**{**row, **extra})

    def entities(self):
        return {e["entity_id"]: e for e in matching.read_ha_context(self.hass)["entities"]}

    def test_identical_names_distinct_devices_and_visible_explicit_classes_only(self):
        self.add("light.left", "left")
        self.add("light.right", "right")
        self.add("button.b", "right", device_class="identify")
        self.add("button.a", "left", original_device_class="identify")
        self.add("button.hidden", "left", device_class="identify", hidden_by="user")
        self.add("button.disabled", "right", device_class="identify", disabled_by="user")
        self.add("light.hidden", "right", hidden_by="user")
        self.add("switch.other", "left")
        entries = self.entities()
        self.assertEqual(set(entries), {"light.left", "light.right", "switch.other"})
        self.assertEqual(entries["light.left"]["identify_entity_id"], "button.a")
        self.assertEqual(entries["light.right"]["identify_entity_id"], "button.b")
        self.assertNotIn("identify_entity_id", entries["switch.other"])
        self.assertTrue(entries["switch.other"]["available"])

    def test_missing_ambiguous_or_inferred_buttons_never_exposed(self):
        self.add("light.a", "many_lights")
        self.add("light.b", "many_lights")
        self.add("button.find", "many_lights", device_class="identify")
        self.add("light.c", "many_buttons")
        self.add("button.first", "many_buttons", device_class="identify")
        self.add("button.second", "many_buttons", original_device_class="identify")
        self.add("light.d", "no_button")
        self.add("button.identify", "no_button", name="Identify", original_device_class="restart")
        self.add("button.match", "different", device_class="identify")
        self.add("light.e", None)
        self.add("button.loose", None, device_class="identify")
        self.add("light.f", "overridden")
        self.add("button.reboot", "overridden", device_class="identify", original_device_class="restart")
        self.assertTrue(all("identify_entity_id" not in row for row in self.entities().values()))

    def test_offline_and_special_lights_remain_visible_for_manual_review(self):
        self.add("light.a", "desk", original_name="指示灯")
        self.add("light.b", "desk", entity_category="config")
        self.add("light.c", None, platform="group")
        self.add("light.status_led", None)
        self.hass.states.get = lambda eid: None
        entries = self.entities()
        self.assertEqual(len(entries), 4)
        self.assertTrue(all(not row["available"] and not row["auto_match"] for row in entries.values()))
