"""Exercise the integration handlers against an isolated, in-memory HA fixture."""
import asyncio
import inspect
import json
import sys
from pathlib import Path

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
    "house_control/bindings/suggest": websocket.ws_suggest_bindings,
}


class Connection:
    def send_result(self, message_id, result):
        self.result = result

    def send_error(self, message_id, code, message):
        raise ValueError(f"{code} {message}")


async def main():
    hass = MockHass()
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
            handler = COMMANDS[msg["type"]]
            call = handler(hass, conn, {**msg, "id": request["id"]})
            if inspect.isawaitable(call):
                await call
            response.update(result=conn.result, events=hass.events)
        except Exception as exc:
            response["error"] = str(exc)
        print(json.dumps(response), flush=True)


if __name__ == "__main__":
    asyncio.run(main())
