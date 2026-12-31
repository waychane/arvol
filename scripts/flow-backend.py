"""Exercise the integration handlers against an isolated, in-memory HA fixture."""
import asyncio
import inspect
import json
import sys
from pathlib import Path
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tests"))
from test_ha_integration import MockHass, const, storage, websocket

COMMANDS = {
    "house_control/plans/list": websocket.ws_list_plans,
    "house_control/plans/get": websocket.ws_get_plan,
    "house_control/plans/save_draft": websocket.ws_save_draft,
    "house_control/plans/rename": websocket.ws_rename_plan,
    "house_control/plans/duplicate": websocket.ws_duplicate_plan,
    "house_control/plans/delete": websocket.ws_delete_plan,
    "house_control/plans/publish": websocket.ws_publish_plan,
    "house_control/plans/revisions": websocket.ws_list_revisions,
    "house_control/ha_context": websocket.ws_ha_context,
    "house_control/bindings/save": websocket.ws_save_bindings,
    "house_control/lights/save": websocket.ws_save_lights,
    "house_control/bindings/suggest": websocket.ws_suggest_bindings,
}


class Connection:
    result = None
    error = None

    def send_result(self, message_id, result):
        self.result = result

    def send_error(self, message_id, code, message):
        self.error = {"code": code, "message": message}


def lighting_fixture(hass):
    """Use the same fake registry and states in HA's context reader and the browser."""
    states = {}
    for entity_id, name, device, state in (
        ("light.master_main", "床头灯带", "strip", "on"),
        ("button.identify", "识别床头灯带", "strip", "unknown"),
        ("light.reading", "阅读灯", "reading", "off"),
        ("light.indicator", "状态指示灯", "hub", "on"),
        ("switch.socket", "插座", "plug", "off"),
    ):
        domain = entity_id.split(".")[0]
        attributes = {"friendly_name": name}
        if domain == "button":
            attributes["device_class"] = "identify"
        if state == "on":
            attributes.update(brightness=172, supported_color_modes=["brightness"])
        hass._entities.entities[entity_id] = SimpleNamespace(
            entity_id=entity_id, domain=domain, name=name, original_name=name,
            device_id=device, area_id="master_area", device_class=attributes.get("device_class"),
            entity_category="config" if entity_id == "light.indicator" else None,
            disabled_by=None, hidden_by=None,
        )
        states[entity_id] = {"entity_id": entity_id, "state": state, "attributes": attributes}
    hass.states.get = {
        key: SimpleNamespace(name=item["attributes"]["friendly_name"], **item)
        for key, item in states.items()
    }.get
    return states


async def main():
    hass = MockHass()
    states = lighting_fixture(hass)
    store = storage.HouseControlStore(hass)
    hass.data[const.DOMAIN] = {"store": store}
    await store.async_load()
    for line in sys.stdin:
        request = json.loads(line)
        msg = request["msg"]
        conn = Connection()
        response = {"id": request["id"]}
        hass.events.clear()
        try:
            if msg["type"] == "fixture/states":
                print(json.dumps({**response, "result": states}), flush=True)
                continue
            handler = COMMANDS[msg["type"]]
            call = handler(hass, conn, {**msg, "id": request["id"]})
            if inspect.isawaitable(call):
                await call
            response.update(result=conn.result, events=hass.events, error=conn.error)
        except Exception as exc:
            response["error"] = str(exc)
        print(json.dumps(response), flush=True)


if __name__ == "__main__":
    asyncio.run(main())
