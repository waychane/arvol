"""Unit tests for custom_components/house_control (validation, storage, HA matching, and official LLM API)."""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
import json
from pathlib import Path
import sys
import types
import unittest
from typing import Any
from unittest.mock import Mock

# Install lightweight mock homeassistant modules so tests run cleanly without full HA Core installed
def _install_ha_mocks() -> None:
    ha = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    exceptions = types.ModuleType("homeassistant.exceptions")
    exceptions.ServiceValidationError = type("ServiceValidationError", (Exception,), {})

    class Unauthorized(Exception):
        def __init__(self, *, context: Any) -> None:
            self.context = context

    exceptions.Unauthorized = Unauthorized
    helpers = types.ModuleType("homeassistant.helpers")
    storage = types.ModuleType("homeassistant.helpers.storage")
    llm_mod = types.ModuleType("homeassistant.helpers.llm")
    ar = types.ModuleType("homeassistant.helpers.area_registry")
    dr = types.ModuleType("homeassistant.helpers.device_registry")
    er = types.ModuleType("homeassistant.helpers.entity_registry")
    fr = types.ModuleType("homeassistant.helpers.floor_registry")
    components = types.ModuleType("homeassistant.components")
    ws_api = types.ModuleType("homeassistant.components.websocket_api")
    frontend_mod = types.ModuleType("homeassistant.components.frontend")
    panel_custom_mod = types.ModuleType("homeassistant.components.panel_custom")
    http_mod = types.ModuleType("homeassistant.components.http")
    config_entries = types.ModuleType("homeassistant.config_entries")
    vol_mod = types.ModuleType("voluptuous")

    extra_js_urls: list[str] = []
    frontend_mod.add_extra_js_url = lambda hass, url: extra_js_urls.append(url)
    frontend_mod._urls = extra_js_urls

    registered_panels: list[dict[str, Any]] = []

    async def async_register_panel(hass: Any, *, handle_safe_area: bool = False, **kwargs: Any) -> None:
        registered_panels.append(dict(kwargs, handle_safe_area=handle_safe_area))

    panel_custom_mod.async_register_panel = async_register_panel
    panel_custom_mod._panels = registered_panels

    @dataclass
    class StaticPathConfig:
        url_path: str
        path: str
        cache_headers: bool = True

    http_mod.StaticPathConfig = StaticPathConfig

    class _Schema:
        def __init__(self, schema: Any) -> None:
            self.schema = schema

    vol_mod.Schema = _Schema
    vol_mod.Required = lambda k, **kw: k
    vol_mod.Optional = lambda k, **kw: k
    vol_mod.In = lambda vals: vals
    vol_mod.Coerce = lambda t: t

    core.HomeAssistant = object
    core.ServiceCall = object
    core.ServiceResponse = dict
    core.SupportsResponse = types.SimpleNamespace(ONLY="only", OPTIONAL="optional")
    core.callback = lambda fn: fn

    class MockStore:
        def __init__(self, hass: Any, version: int, key: str) -> None:
            self.data = None

        async def async_load(self) -> Any:
            return self.data

        async def async_save(self, data: Any) -> None:
            self.data = json.loads(json.dumps(data))

    storage.Store = MockStore

    @dataclass
    class ToolAnnotations:
        read_only: bool = False
        destructive: bool = False
        idempotent: bool = False
        open_world: bool = False

    @dataclass
    class ToolResult:
        data: dict[str, Any]
        error: bool = False

    @dataclass
    class ToolInput:
        tool_name: str
        tool_args: dict[str, Any]

    @dataclass
    class LLMContext:
        platform: str = "mcp_server"
        context: Any = None
        language: str | None = None

    class Tool:
        pass

    @dataclass(kw_only=True)
    class API:
        hass: Any
        id: str
        name: str

    @dataclass
    class APIInstance:
        api: Any
        api_prompt: str
        llm_context: Any
        tools: list[Any]

    registered_apis: dict[str, Any] = {}

    def async_register_api(hass: Any, api: Any):
        registered_apis[api.id] = api
        return lambda: registered_apis.pop(api.id, None)

    llm_mod.Tool = Tool
    llm_mod.API = API
    llm_mod.APIInstance = APIInstance
    llm_mod.ToolInput = ToolInput
    llm_mod.LLMContext = LLMContext
    llm_mod.ToolResult = ToolResult
    llm_mod.ToolAnnotations = ToolAnnotations
    llm_mod.async_register_api = async_register_api
    llm_mod._registered = registered_apis

    fr.async_get = lambda hass: hass._floors
    ar.async_get = lambda hass: hass._areas
    dr.async_get = lambda hass: hass._devices
    er.async_get = lambda hass: hass._entities

    ws_api.ActiveConnection = object
    ws_api.async_register_command = lambda hass, fn: None
    ws_api.websocket_command = lambda schema: (lambda fn: fn)
    ws_api.require_admin = lambda fn: fn
    ws_api.async_response = lambda fn: fn

    class ConfigFlow:
        def __init_subclass__(cls, **kwargs: Any) -> None:
            pass

    config_entries.ConfigEntry = object
    config_entries.ConfigFlow = ConfigFlow

    helpers.storage = storage
    helpers.llm = llm_mod
    helpers.area_registry = ar
    helpers.device_registry = dr
    helpers.entity_registry = er
    helpers.floor_registry = fr
    components.websocket_api = ws_api
    components.frontend = frontend_mod
    components.panel_custom = panel_custom_mod
    components.http = http_mod

    for name, mod in {
        "voluptuous": vol_mod,
        "homeassistant": ha,
        "homeassistant.core": core,
        "homeassistant.exceptions": exceptions,
        "homeassistant.helpers": helpers,
        "homeassistant.helpers.storage": storage,
        "homeassistant.helpers.llm": llm_mod,
        "homeassistant.helpers.area_registry": ar,
        "homeassistant.helpers.device_registry": dr,
        "homeassistant.helpers.entity_registry": er,
        "homeassistant.helpers.floor_registry": fr,
        "homeassistant.components": components,
        "homeassistant.components.websocket_api": ws_api,
        "homeassistant.components.frontend": frontend_mod,
        "homeassistant.components.panel_custom": panel_custom_mod,
        "homeassistant.components.http": http_mod,
        "homeassistant.config_entries": config_entries,
    }.items():
        sys.modules[name] = mod


_install_ha_mocks()

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT))

import custom_components.house_control as hc_integration  # noqa: E402
from custom_components.house_control import ai_tools, config_flow, const, matching, preview, storage, validation, websocket  # noqa: E402
from homeassistant.components import frontend as mock_frontend  # noqa: E402
from homeassistant.components import panel_custom as mock_panel_custom  # noqa: E402
from homeassistant.helpers import llm as mock_llm  # noqa: E402
from homeassistant.exceptions import ServiceValidationError, Unauthorized  # noqa: E402


class MockHass:
    def __init__(self) -> None:
        self.data: dict[str, Any] = {}
        self.static_paths: list[Any] = []
        self.events: list[tuple[str, dict[str, Any]]] = []
        self.bus = types.SimpleNamespace(async_fire=self._fire_event)
        self.http = types.SimpleNamespace(async_register_static_paths=self._register_static_paths)
        self.services = types.SimpleNamespace(async_register=lambda *a, **kw: None)
        self.states = types.SimpleNamespace(
            get=lambda eid: types.SimpleNamespace(name="主卧吸顶灯", state="off") if eid == "light.master_main" else None
        )
        self.auth = types.SimpleNamespace(async_get_user=self._get_user)
        self._users = {
            "admin_1": types.SimpleNamespace(id="admin_1", is_admin=True),
            "guest_1": types.SimpleNamespace(id="guest_1", is_admin=False),
        }
        self._floors = types.SimpleNamespace(async_list_floors=lambda: [types.SimpleNamespace(floor_id="f1", name="一层", level=0)])
        self._areas = types.SimpleNamespace(
            async_list_areas=lambda: [
                types.SimpleNamespace(id="master_area", name="Master Bedroom", floor_id="f1", aliases=["主人房"]),
                types.SimpleNamespace(id="living_area", name="客厅", floor_id="f1", aliases=[]),
            ]
        )
        self._devices = types.SimpleNamespace(async_get=lambda did: None)
        self._entities = types.SimpleNamespace(
            entities={
                "light.master_main": types.SimpleNamespace(
                    entity_id="light.master_main",
                    domain="light",
                    area_id="master_area",
                    device_id=None,
                    disabled_by=None,
                    hidden_by=None,
                    name="主卧吸顶灯",
                    original_name="Master Light",
                )
            }
        )

    def _fire_event(self, event_type: str, event_data: dict[str, Any]) -> None:
        self.events.append((event_type, event_data))

    async def _register_static_paths(self, configs: list[Any]) -> None:
        self.static_paths.extend(configs)

    async def async_add_executor_job(self, func: Any, *args: Any) -> Any:
        return func(*args)

    async def _get_user(self, uid: str) -> Any:
        return self._users.get(uid)


class TestHouseControlHAIntegration(unittest.TestCase):
    def test_discard_service_checks_admin_and_revision(self) -> None:
        async def run() -> None:
            hass = MockHass()
            store = storage.HouseControlStore(hass)
            hass.data[const.DOMAIN] = {"store": store}
            handlers = {}
            def register(domain, name, handler, **kwargs):
                handlers[(domain, name)] = handler
            hass.services.async_register = register
            await hc_integration.async_register_services(hass)
            discard = handlers[(const.DOMAIN, "discard_draft")]
            saved = await store.async_create_plan("home", "Home")
            revision = saved["revision"]

            def call(uid, expected):
                return types.SimpleNamespace(
                    context=types.SimpleNamespace(user_id=uid),
                    data={"plan_id": "home", "expected_revision": expected},
                )

            for uid in ("guest_1", "unknown"):
                with self.assertRaises(Unauthorized):
                    await discard(call(uid, revision))
            with self.assertRaisesRegex(ServiceValidationError, "REVISION_CONFLICT"):
                await discard(call("admin_1", revision + 1))
            self.assertEqual(store.get_plan("home", "draft")["plan"]["metadata"]["revision"], revision)
            self.assertTrue((await discard(call("admin_1", revision)))["discarded"])
            self.assertFalse((await discard(call(None, None)))["discarded"])

        asyncio.run(run())

    def test_benchmark_plans_validate_in_python(self) -> None:
        for fname in ("southlight.json", "apt_50m2.json", "apt_100m2.json", "apt_160m2.json"):
            plan = json.loads((REPO_ROOT / "examples" / "plans" / fname).read_text(encoding="utf-8"))
            res = validation.validate_plan(plan)
            self.assertTrue(res["valid"], f"{fname} failed validation: {res['errors']}")
            top_svg = preview.render_top_view_svg(plan)
            iso_svg = preview.render_isometric_view_svg(plan)
            self.assertIn("<svg", top_svg)
            self.assertIn("</svg>", top_svg)
            self.assertIn("<svg", iso_svg)
            self.assertIn("</svg>", iso_svg)

    def test_new_plan_floor_uses_explicit_name_then_request_then_home_language(self) -> None:
        async def run() -> None:
            hass = MockHass()
            store = storage.HouseControlStore(hass)
            hass.data[const.DOMAIN] = {"store": store}
            tool = ai_tools.CreatePlanTool()

            async def create(plan_id, language=None, **fields):
                context = mock_llm.LLMContext(context=types.SimpleNamespace(user_id="admin_1"), language=language)
                request = mock_llm.ToolInput(tool.name, {"plan_id": plan_id, "name": "Home", **fields})
                result = await tool.async_call(hass, request, context)
                self.assertFalse(result.error)
                return result.data["plan"]["floors"][0]["name"]

            self.assertEqual(await create("fallback"), "Main floor")
            hass.config = types.SimpleNamespace(language="zh-Hans")
            self.assertEqual(await create("local"), "一层")
            self.assertEqual(await create("english", "en-GB"), "Main floor")
            self.assertEqual(await create("custom", "en", floor_name="阁楼"), "阁楼")
            hass.config.language = "en"
            self.assertEqual(await create("chinese", "zh_CN"), "一层")
            self.assertEqual(store.get_plan("local")["plan"]["floors"][0]["name"], "一层")

        asyncio.run(run())

    def test_llm_api_registration_and_security_flow(self) -> None:
        async def run() -> None:
            hass = MockHass()
            store = storage.HouseControlStore(hass)
            await store.async_load()
            unreg = ai_tools.async_register_llm_api(hass)
            hass.data[const.DOMAIN] = {"store": store, "unreg_llm": unreg}

            # Verify API is registered for HA Assist & HA MCP Server with all 18 tools
            self.assertIn(const.LLM_API_ID, mock_llm._registered)
            api = mock_llm._registered[const.LLM_API_ID]
            admin_ctx = mock_llm.LLMContext(context=types.SimpleNamespace(user_id="admin_1"))
            guest_ctx = mock_llm.LLMContext(context=types.SimpleNamespace(user_id="guest_1"))
            inst = await api.async_get_api_instance(admin_ctx)
            tool_map = {t.name: t for t in inst.tools}
            expected_tools = [
                "house_control__get_guide",
                "house_control__list_plans",
                "house_control__get_plan",
                "house_control__get_plan_summary",
                "house_control__create_plan",
                "house_control__validate_plan",
                "house_control__repair_plan",
                "house_control__save_draft",
                "house_control__apply_operations",
                "house_control__get_top_view",
                "house_control__get_isometric_view",
                "house_control__undo_draft",
                "house_control__discard_draft",
                "house_control__publish_plan",
                "house_control__list_revisions",
                "house_control__restore_revision",
                "house_control__suggest_bindings",
                "house_control__get_bindings",
            ]
            for name in expected_tools:
                self.assertIn(name, tool_map, f"Missing LLM tool: {name}")

            sample_plan = json.loads((REPO_ROOT / "examples" / "plans" / "apt_50m2.json").read_text(encoding="utf-8"))

            # Non-admin MUST be refused on write
            refused = await tool_map["house_control__save_draft"].async_call(
                hass,
                mock_llm.ToolInput("house_control__save_draft", {"plan_id": "my_apt", "plan_json": json.dumps(sample_plan)}),
                guest_ctx,
            )
            self.assertTrue(refused.error)

            # Admin creates a fresh plan via LLM tool
            created = await tool_map["house_control__create_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__create_plan", {"plan_id": "new_home", "name": "我的新家"}),
                admin_ctx,
            )
            self.assertFalse(created.error)
            self.assertTrue(created.data["ok"])
            self.assertEqual(created.data["plan_id"], "new_home")

            # Admin saves draft cleanly and triggers live bus event
            saved = await tool_map["house_control__save_draft"].async_call(
                hass,
                mock_llm.ToolInput("house_control__save_draft", {"plan_id": "my_apt", "plan_json": json.dumps(sample_plan)}),
                admin_ctx,
            )
            self.assertFalse(saved.error)
            self.assertTrue(saved.data["saved"])
            self.assertTrue(any(et == const.EVENT_PLAN_UPDATED and ed.get("plan_id") == "my_apt" for et, ed in hass.events))

            # Full replacement requires an explicit, current revision.
            for tool, args in (
                ("save_draft", {"plan_json": json.dumps(sample_plan)}),
                ("save_draft", {"plan_json": json.dumps(sample_plan), "expected_revision": 99}),
                ("restore_revision", {"revision_id": saved.data["revisionId"], "expected_revision": 99}),
                ("discard_draft", {"expected_revision": 99}),
                ("undo_draft", {"expected_revision": 99}),
                ("repair_plan", {"expected_revision": 99}),
            ):
                name = "house_control__" + tool
                result = await tool_map[name].async_call(
                    hass, mock_llm.ToolInput(name, {"plan_id": "my_apt", **args}), admin_ctx,
                )
                self.assertTrue(result.error, tool)
                self.assertEqual(result.data["error"]["code"], "REVISION_CONFLICT", tool)

            # Atomic natural-language ops: rotate furniture, expand room right by 0.3m, calibrate scale
            ops_res = await tool_map["house_control__apply_operations"].async_call(
                hass,
                mock_llm.ToolInput(
                    "house_control__apply_operations",
                    {
                        "plan_id": "my_apt",
                        "operations_json": json.dumps([
                            {"op": "rotate_furniture", "furnitureId": "living_sofa", "delta": 90},
                            {"op": "expand_room", "roomId": "master_bedroom", "direction": "east", "delta": 0.3},
                            {"op": "set_theme", "theme": "architectural"},
                        ]),
                    },
                ),
                admin_ctx,
            )
            self.assertFalse(ops_res.error)
            self.assertTrue(ops_res.data["ok"])

            # Low-token summary & SVG visual feedback work directly in Python
            summary = await tool_map["house_control__get_plan_summary"].async_call(
                hass,
                mock_llm.ToolInput("house_control__get_plan_summary", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(summary.error)
            self.assertEqual(summary.data["summary"]["theme"], "architectural")

            top_res = await tool_map["house_control__get_top_view"].async_call(
                hass,
                mock_llm.ToolInput("house_control__get_top_view", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(top_res.error)
            self.assertIn("<svg", top_res.data["svg"])

            iso_res = await tool_map["house_control__get_isometric_view"].async_call(
                hass,
                mock_llm.ToolInput("house_control__get_isometric_view", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(iso_res.error)
            self.assertIn("<svg", iso_res.data["svg"])

            # Undo restores previous draft cleanly
            undo_res = await tool_map["house_control__undo_draft"].async_call(
                hass,
                mock_llm.ToolInput("house_control__undo_draft", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(undo_res.error)
            self.assertTrue(undo_res.data["ok"])

            # Repair plan works on a valid/dirty draft
            repair_res = await tool_map["house_control__repair_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__repair_plan", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(repair_res.error)
            self.assertTrue(repair_res.data["validation"]["valid"])

            # Publish requires confirm=True
            no_confirm = await tool_map["house_control__publish_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__publish_plan", {"plan_id": "my_apt", "confirm": False}),
                admin_ctx,
            )
            self.assertTrue(no_confirm.error)

            published = await tool_map["house_control__publish_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__publish_plan", {"plan_id": "my_apt", "confirm": True}),
                admin_ctx,
            )
            self.assertFalse(published.error)
            self.assertTrue(published.data["published"])
            self.assertTrue(any(et == const.EVENT_PLAN_UPDATED and ed.get("action") == "published" for et, ed in hass.events))

            # Bilingual HA registry matching works
            match_res = await tool_map["house_control__suggest_bindings"].async_call(
                hass,
                mock_llm.ToolInput("house_control__suggest_bindings", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(match_res.error)
            master_match = next(r for r in match_res.data["roomMatches"] if r["roomId"] == "master_bedroom")
            self.assertEqual(master_match["suggestedHaAreaId"], "master_area")

            unreg()
            self.assertNotIn(const.LLM_API_ID, mock_llm._registered)

        asyncio.run(run())

    def test_revision_retention_undo_and_recovery(self) -> None:
        async def run() -> None:
            store = storage.HouseControlStore(MockHass())
            saved = await store.async_create_plan("house", "First")
            for i in range(1, const.MAX_REVISIONS_PER_PLAN + 6):
                saved["plan"]["name"] = str(i)
                saved = await store.async_save_draft("house", saved["plan"])
            revs = store.list_revisions("house")
            self.assertEqual(len(revs), const.MAX_REVISIONS_PER_PLAN)
            self.assertEqual(len({r["revisionId"] for r in revs}), len(revs))
            undone = await store.async_undo_draft("house")
            self.assertGreater(undone["revision"], saved["revision"])
            self.assertEqual(undone["plan"]["name"], str(i - 1))
            restored = await store.async_restore_revision("house", revs[0]["revisionId"])
            self.assertEqual(restored["plan"]["name"], str(i))
            self.assertGreater(restored["revision"], undone["revision"])

            # Recover older installations where all later IDs were rev_0031.
            for rec in store._store.data["revisions"]["house"]:
                rec["revisionId"] = "rev_0031"
            await store.async_load()
            revs = store.list_revisions("house")
            self.assertEqual(len({r["revisionId"] for r in revs}), len(revs))
            self.assertEqual(revs[-1]["revisionId"], "rev_0031")
            self.assertEqual((await store.async_restore_revision("house", revs[0]["revisionId"]))["plan"]["name"], str(i))

        asyncio.run(run())

    def test_conflicting_writes_and_failed_publish_leave_state_intact(self) -> None:
        async def run() -> None:
            hass = MockHass()
            store = storage.HouseControlStore(hass)
            hass.data[const.DOMAIN] = {"store": store}
            plan = json.loads((REPO_ROOT / "examples" / "plans" / "apt_50m2.json").read_text())
            rev = (await store.async_save_draft("house", plan, expected_revision=0))["revision"]
            errors = []
            connection = types.SimpleNamespace(send_error=lambda *args: errors.append(args))
            await websocket.ws_save_draft(hass, connection, {
                "id": 1, "plan_id": "house", "plan": plan, "expected_revision": 0,
            })
            self.assertEqual(errors[0][1], "REVISION_CONFLICT")
            await websocket.ws_save_draft(hass, connection, {
                "id": 2, "plan_id": "house", "plan": plan,
            })
            self.assertEqual(errors[1][1], "REVISION_CONFLICT")

            save = store._store.async_save

            async def delayed(data):
                await asyncio.sleep(0)
                await save(data)

            store._store.async_save = delayed
            writes = await asyncio.gather(*(
                store.async_save_draft("house", {**plan, "name": name}, expected_revision=rev)
                for name in ("First", "Second")
            ), return_exceptions=True)
            self.assertEqual(sum(isinstance(result, storage.RevisionConflict) for result in writes), 1)
            self.assertEqual(len(hass.events), 2)
            conflict = await store.async_publish_plan("house", confirm=True, expected_revision=rev)
            self.assertEqual(conflict["error"]["code"], "REVISION_CONFLICT")
            with self.assertRaises(storage.RevisionConflict):
                await store.async_discard_draft("house", expected_revision=rev)

            async def fail(data):
                raise OSError("disk full")

            store._store.async_save = fail
            before = store.get_plan("house")
            with self.assertRaises(OSError):
                await store.async_save_draft("house", {**plan, "name": "Should not appear"})
            with self.assertRaises(OSError):
                await store.async_undo_draft("house")
            self.assertEqual(store.get_plan("house"), before)
            with self.assertRaises(OSError):
                await store.async_publish_plan("house", confirm=True)
            self.assertIsNone(store.get_plan("house", "published"))
            self.assertIsNotNone(store.get_plan("house", "draft"))
            self.assertEqual(len(hass.events), 2)
            self.assertEqual(len(store.list_revisions("house")), 2)
            store._store.async_save = save
            self.assertEqual((await store.async_undo_draft("house"))["plan"]["name"], plan["name"])

        asyncio.run(run())

    def test_recreation_conflicts_and_published_snapshot_isolation(self) -> None:
        async def run() -> None:
            store = storage.HouseControlStore(MockHass())
            plan = json.loads((REPO_ROOT / "examples" / "plans" / "apt_50m2.json").read_text())
            plan.setdefault("metadata", {})["revision"] = 9000
            first = await store.async_save_draft("house", plan, expected_revision=0)
            self.assertEqual(first["revision"], 1)
            await store.async_discard_draft("house", expected_revision=first["revision"])
            new = await store.async_save_draft("house", {**plan, "name": "New"}, expected_revision=0)
            self.assertGreater(new["revision"], first["revision"])
            result = await store.async_publish_plan("house", confirm=True, expected_revision=new["revision"])
            self.assertTrue(result["published"])
            published = store.get_plan("house", "published")["plan"]
            restored = await store.async_restore_revision("house", first["revisionId"], expected_revision=result["revision"])
            self.assertGreater(restored["revision"], result["revision"])
            self.assertEqual(restored["plan"]["name"], plan["name"])
            self.assertEqual(store.get_plan("house", "published")["plan"], published)
            with self.assertRaises(storage.RevisionConflict):
                await store.async_undo_draft("house", expected_revision=first["revision"])
            with self.assertRaises(storage.RevisionConflict):
                await store.async_restore_revision("house", new["revisionId"], expected_revision=first["revision"])
            self.assertEqual(store.get_plan("house")["plan"], restored["plan"])

        asyncio.run(run())

    def test_bindings_respect_published_and_draft_anchors(self) -> None:
        async def run() -> None:
            hass = MockHass()
            store = storage.HouseControlStore(hass)
            hass.data[const.DOMAIN] = {"store": store}

            def read_card(target):
                results = []
                connection = types.SimpleNamespace(send_result=lambda _, data: results.append(data))
                websocket.ws_get_plan(hass, connection, {"id": 1, "plan_id": "house", "target": target})
                return results[0]

            plan = json.loads((REPO_ROOT / "examples" / "plans" / "apt_50m2.json").read_text())
            floor = plan["floors"][0]
            anchor = {"id": "old", "kind": "light", "roomId": floor["rooms"][0]["id"], "position": [1, 1]}
            floor["deviceAnchors"] = [anchor]
            await store.async_save_draft("house", plan)
            self.assertFalse(read_card("auto")["hasStaleBindings"])
            await store.async_save_bindings("house", {}, {"old": "light.living"})
            self.assertTrue((await store.async_publish_plan("house", confirm=True))["published"])
            anchor["id"] = "new"
            await store.async_save_draft("house", plan)
            draft = read_card("auto")
            self.assertEqual(draft["bindings"], {})
            self.assertTrue(draft["hasStaleBindings"])
            self.assertNotIn("light.living", json.dumps(draft))
            self.assertFalse(read_card("published")["hasStaleBindings"])
            await store.async_save_bindings("house", {}, {"new": "switch.lamp"})
            self.assertFalse(read_card("auto")["hasStaleBindings"])
            self.assertNotIn("switch.lamp", json.dumps(read_card("published")))
            published = store.get_plan("house", "published")["plan"]
            self.assertEqual(store.bindings_for_plan("house", published)["entityBindings"], {"old": "light.living"})
            self.assertEqual(store.bindings_for_plan("house", plan)["entityBindings"], {"new": "switch.lamp"})
            with self.assertRaises(ValueError):
                await store.async_save_bindings("house", {}, {"new": "sensor.temperature"})
            await store.async_save_bindings("house", {}, {})
            self.assertEqual(store.bindings_for_plan("house", plan)["entityBindings"], {})

        asyncio.run(run())

    def test_malformed_drafts_and_device_anchors(self) -> None:
        async def run() -> None:
            store = storage.HouseControlStore(MockHass())
            plan = (await store.async_create_plan("house", "Home"))["plan"]
            plan["floors"][0]["deviceAnchors"] = [{"id": "floor_1", "kind": "invalid", "roomId": "missing"}]
            errors = {i["code"] for i in validation.validate_plan(plan)["errors"]}
            self.assertTrue({"DUPLICATE_ID", "UNKNOWN_ROOM_REF", "INVALID_ANCHOR_KIND", "INVALID_COORDINATE"} <= errors)
            plan["floors"][0]["deviceAnchors"] = 1
            with self.assertRaises(ValueError):
                await store.async_save_draft("house", plan)
            self.assertEqual(len(store.list_revisions("house")), 1)
            self.assertEqual(store.get_plan("house")["plan"]["floors"][0]["deviceAnchors"], [])

        asyncio.run(run())

    def test_config_flow_uses_arvol_without_changing_technical_ids(self) -> None:
        flow = config_flow.HouseControlConfigFlow()
        flow._async_current_entries = lambda: []
        flow.async_create_entry = lambda **kwargs: kwargs
        self.assertEqual(asyncio.run(flow.async_step_user({})), {"title": "Arvol", "data": {}})
        self.assertEqual(const.DOMAIN, "house_control")
        self.assertEqual(const.STORAGE_KEY, "house_control.plans")
        self.assertEqual(const.LLM_API_ID, "house_control")
        self.assertEqual(const.PANEL_URL_PATH, "house-control")

    def test_setup_entry_updates_only_the_old_default_title(self) -> None:
        async def run() -> None:
            for title in ("House Control 3D Floor Plan", "My home", "House Control", "Arvol"):
                with self.subTest(title=title):
                    hass = MockHass()
                    update = Mock()
                    hass.config_entries = types.SimpleNamespace(async_update_entry=update)
                    entry = types.SimpleNamespace(title=title)
                    await hc_integration.async_setup_entry(hass, entry)
                    if title == "House Control 3D Floor Plan":
                        update.assert_called_once_with(entry, title="Arvol")
                    else:
                        update.assert_not_called()
                    await hc_integration.async_unload_entry(hass, entry)

        asyncio.run(run())

    def test_setup_entry_registers_frontend_card_and_sidebar_panel_once(self) -> None:
        async def run() -> None:
            mock_frontend._urls.clear()
            mock_panel_custom._panels.clear()
            hass = MockHass()
            entry = types.SimpleNamespace(title="Arvol")

            ok = await hc_integration.async_setup_entry(hass, entry)
            self.assertTrue(ok)
            self.assertEqual(len(hass.static_paths), 1)
            self.assertEqual(hass.static_paths[0].url_path, const.FRONTEND_URL)
            self.assertEqual(len(mock_frontend._urls), 1)
            self.assertTrue(mock_frontend._urls[0].startswith(f"{const.FRONTEND_URL}/{const.FRONTEND_FILE}?v="))
            self.assertEqual(len(mock_panel_custom._panels), 1)
            self.assertEqual(mock_panel_custom._panels[0]["webcomponent_name"], "house-control-panel")
            self.assertEqual(mock_panel_custom._panels[0]["sidebar_title"], "Arvol")
            self.assertEqual(mock_panel_custom._panels[0]["frontend_url_path"], const.PANEL_URL_PATH)
            self.assertTrue(mock_panel_custom._panels[0]["require_admin"])
            self.assertTrue(mock_panel_custom._panels[0]["handle_safe_area"])
            self.assertIn(const.LLM_API_ID, mock_llm._registered)
            self.assertEqual(mock_llm._registered[const.LLM_API_ID].name, "Arvol")

            # Unload & reload should not double-register static paths, extra JS URLs, or sidebar panel
            await hc_integration.async_unload_entry(hass, entry)
            self.assertNotIn(const.LLM_API_ID, mock_llm._registered)
            await hc_integration.async_setup_entry(hass, entry)
            self.assertEqual(len(hass.static_paths), 1)
            self.assertEqual(len(mock_frontend._urls), 1)
            self.assertEqual(len(mock_panel_custom._panels), 1)
            self.assertIn(const.LLM_API_ID, mock_llm._registered)

            await hc_integration.async_unload_entry(hass, entry)

        asyncio.run(run())


if __name__ == "__main__":
    unittest.main()
