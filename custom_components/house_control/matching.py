"""Home Assistant Registry reader and bilingual CN/EN room/entity matching suggestions."""

from __future__ import annotations

import re
import unicodedata
from collections import Counter, defaultdict
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
    floor_registry as fr,
)

LINKABLE_DOMAINS = {
    "light",
    "switch",
    "climate",
    "cover",
    "media_player",
    "vacuum",
    "camera",
    "fan",
    "sensor",
    "binary_sensor",
}

ROOM_SYNONYMS: dict[str, list[str]] = {
    "living_room": ["living room", "living", "lounge", "客厅", "起居室", "大厅"],
    "dining_room": ["dining room", "dining", "餐厅", "饭厅"],
    "kitchen": ["kitchen", "厨房", "中厨", "西厨"],
    "open_kitchen": ["open kitchen", "开放式厨房", "餐厨"],
    "master_bedroom": ["master bedroom", "main bedroom", "primary bedroom", "主卧", "主人房", "主卧室"],
    "bedroom": ["bedroom", "guest bedroom", "second bedroom", "卧室", "次卧", "客卧"],
    "kids_room": ["kids room", "children room", "nursery", "儿童房", "小孩房"],
    "study": ["study", "office", "home office", "书房", "工作室"],
    "bathroom": ["bathroom", "bath", "restroom", "toilet", "wc", "卫生间", "浴室", "洗手间", "主卫", "客卫"],
    "balcony": ["balcony", "terrace", "阳台", "露台"],
    "hallway": ["hallway", "corridor", "hall", "走廊", "过道"],
    "entryway": ["entryway", "entry", "foyer", "玄关", "入户"],
    "storage": ["storage", "closet", "储物间", "储藏室"],
    "laundry": ["laundry", "utility", "洗衣房", "家政间"],
}


def _norm(text: str | None) -> str:
    return re.sub(r"[\s_\-./]+", " ", unicodedata.normalize("NFKC", text or "").lower()).strip()


def _identify_buttons(entries: list[Any]) -> dict[str, str]:
    """Only a one-light device with a single explicit Identify button is unambiguous."""
    lights = Counter(e.device_id for e in entries if e.domain == "light" and e.device_id)
    buttons: dict[str, list[str]] = defaultdict(list)
    for entry in entries:
        if entry.domain != "button" or not entry.device_id or lights[entry.device_id] != 1:
            continue
        # A display override cannot turn a restart or other service into Identify.
        classes = {getattr(entry, "device_class", None), getattr(entry, "original_device_class", None)}
        if classes - {None} == {"identify"}:
            buttons[entry.device_id].append(entry.entity_id)
    return {device: ids[0] for device, ids in buttons.items() if len(ids) == 1}


def read_ha_context(hass: HomeAssistant) -> dict[str, Any]:
    """Read Floor, Area, Device, and Entity registries from Home Assistant (read-only)."""
    floors_reg = fr.async_get(hass)
    areas_reg = ar.async_get(hass)
    devices_reg = dr.async_get(hass)
    entities_reg = er.async_get(hass)

    entities: list[dict[str, Any]] = []
    visible = [e for e in entities_reg.entities.values() if not e.disabled_by and not e.hidden_by]
    identify = _identify_buttons(visible)
    for entry in visible:
        if entry.domain not in LINKABLE_DOMAINS:
            continue
        area_id = entry.area_id
        if not area_id and entry.device_id:
            dev = devices_reg.async_get(entry.device_id)
            area_id = dev.area_id if dev else None
        state = hass.states.get(entry.entity_id)
        original = getattr(entry, "original_name", None)
        name = getattr(state, "name", None) or getattr(entry, "name", None) or original or entry.entity_id
        entity = {"entity_id": entry.entity_id, "domain": entry.domain, "name": name, "area_id": area_id}
        if entry.domain in ("light", "switch"):
            entity["available"] = getattr(state, "state", None) in ("on", "off")
        if entry.domain == "light":
            if entry.device_id in identify:
                entity["identify_entity_id"] = identify[entry.device_id]
            labels = " ".join(_norm(label) for label in (name, entry.entity_id, original))
            if (getattr(entry, "entity_category", None) or getattr(entry, "platform", None) == "group"
                    or _EXCLUDED_LIGHT.search(labels)):
                entity["auto_match"] = False
        entities.append(entity)

    return {
        "floors": [
            {"floor_id": f.floor_id, "name": f.name, "level": f.level}
            for f in sorted(floors_reg.async_list_floors(), key=lambda x: (x.level is None, x.level or 0))
        ],
        "areas": [
            {
                "area_id": a.id,
                "name": a.name,
                "floor_id": a.floor_id,
                "aliases": list(getattr(a, "aliases", []) or []),
            }
            for a in sorted(areas_reg.async_list_areas(), key=lambda x: x.name)
        ],
        "entities": sorted(entities, key=lambda e: e["entity_id"]),
    }


def _synonym_groups(text: str, room_type: str | None = None) -> set[str]:
    norm = _norm(text)
    out: set[str] = set()
    if room_type and room_type in ROOM_SYNONYMS:
        out.add(room_type)
    if len(norm) < 2:
        return out
    for key, terms in ROOM_SYNONYMS.items():
        if any(norm == t or t in norm or norm in t for t in terms):
            out.add(key)
    return out


def _conflicting_qualifiers(room: str, area: str) -> bool:
    primary = r"主卧|主卫|主人房|master|primary|main bed"
    secondary = r"客卧|次卧|客卫|公卫|guest|second bed"
    return bool((re.search(primary, room) and re.search(secondary, area))
                or (re.search(secondary, room) and re.search(primary, area)))


def score_room_area(room: dict[str, Any], area: dict[str, Any]) -> float:
    if room.get("haAreaId") and room["haAreaId"] == area.get("area_id"):
        return 1.0
    r_names = [_norm(room.get("name")), _norm(room.get("id"))] + [_norm(a) for a in (room.get("aliases") or [])]
    a_names = [_norm(area.get("name")), _norm(area.get("area_id"))] + [_norm(a) for a in (area.get("aliases") or [])]
    r_names = [x for x in r_names if x]
    a_names = [x for x in a_names if x]

    for rn in r_names:
        for an in a_names:
            if rn == an:
                return 0.98
    for rn in r_names:
        for an in a_names:
            if len(rn) >= 2 and len(an) >= 2 and (rn in an or an in rn):
                return 0.86

    rg: set[str] = set()
    for rn in r_names:
        rg |= _synonym_groups(rn, room.get("type"))
    ag: set[str] = set()
    for an in a_names:
        ag |= _synonym_groups(an)
    if rg & ag:
        return 0.82
    return 0.0


# Keep this decision rule aligned with src/ai/ha-matching.js. A registry ID or
# an AI-supplied hint is never sufficient evidence of a physical light's location.
_EXCLUDED_LIGHT = re.compile(
    r"指示|状态灯|背光|夜视|猫砂|猫厕所|喂食|摄像|净化器|洗衣机|冰箱|扫地机|洗碗机|烘干机|油烟机|旧绑定|已停用|"
    r"\b(?:indicator|status|backlight|diagnostic|litter|feeder|camera|purifier|washer|dryer|fridge|vacuum|"
    r"dishwasher|legacy|deprecated)\b"
)
_GENERIC_LIGHT = re.compile(
    r"(?:light|lamp|led|bulb|device|灯|光源|照明|灯具|设备)\s*\d*|"
    r"(?:(?:aqara|hue|ikea)\s*)?(?:spot(?:\s*light)?|downlight|射灯|筒灯)(?:\s*[a-z])?"
)
_SPOT = re.compile(r"spot(?:\s*light)?|downlight|射灯|筒灯")
_UNQUALIFIED_LIGHT = re.compile(
    r"灯带|吸顶灯|主灯|落地灯|氛围灯|吊灯|台灯|壁灯|"
    r"(?:led |light )?strip|(?:main|ceiling|floor|desk|wall|pendant|ambient) (?:lamp|light)"
)


def _same_area_name(room: dict[str, Any], area: dict[str, Any]) -> bool:
    """A fuzzy room suggestion alone is insufficient evidence to match a light."""
    room_names = {_norm(s) for s in [room.get("name") or room["id"], *(room.get("aliases") or [])] if s}
    area_names = {_norm(s) for s in [area.get("name") or area["area_id"], *(area.get("aliases") or [])] if s}
    if _conflicting_qualifiers(" ".join(room_names), " ".join(area_names)):
        return False
    return bool(room_names & area_names) or any(
        room_names.intersection(terms) and area_names.intersection(terms) for terms in ROOM_SYNONYMS.values()
    )


def _local_name(label: str, prefixes: list[str]) -> str:
    for prefix in prefixes:
        if label == prefix:
            return ""
        if label.startswith(prefix) and (not prefix[-1].isascii() or label.startswith(prefix + " ")):
            return label[len(prefix):].strip()
    return label


def _light_suggestions(
    plan: dict[str, Any], areas: dict[str, dict[str, Any]], entities: list[dict[str, Any]],
    bindings: dict[str, str],
) -> list[dict[str, Any]]:
    """Only one-to-one name matches. Count conflicts before availability or binding filters."""
    reserved = set(bindings.values())
    lights = [
        (e, _norm(e.get("name"))) for e in entities
        if e.get("domain", "light") == "light" and re.fullmatch(r"light\.[a-z0-9_]+", e.get("entity_id") or "")
    ]
    names = Counter(label for _, label in lights)
    anchors = []
    for floor in plan.get("floors") or []:
        rooms = {room["id"]: room for room in floor.get("rooms") or []}
        for anchor in floor.get("deviceAnchors") or []:
            if anchor.get("kind") == "light" and anchor.get("roomId") in rooms:
                anchors.append((anchor, rooms[anchor["roomId"]], _norm(anchor.get("name"))))
    anchor_names = Counter(name for _, _, name in anchors)
    pairs = []
    for anchor, room, name in anchors:
        if not name or _EXCLUDED_LIGHT.search(name):
            continue
        area = areas.get(room["id"], {})
        prefixes = {_norm(s) for s in [room.get("name"), area.get("name"), *(area.get("aliases") or [])]}
        prefixes = sorted((p for p in prefixes if len(p) >= 2), key=len, reverse=True)
        local = _local_name(name, prefixes)
        if len(local) < 2 or local.isnumeric() or _GENERIC_LIGHT.fullmatch(local):
            continue
        if re.search(r"[\d一二三四五六七八九十]", local) and (_SPOT.search(local) or _SPOT.search(_norm(anchor.get("subtype")))):
            continue
        for entity, label in lights:
            if entity.get("area_id"):
                if entity["area_id"] != area.get("area_id") or _local_name(label, prefixes) != local:
                    continue
                reason = "name_area"
            elif ("area_id" in entity and entity["area_id"] is None and label == name
                  and not _UNQUALIFIED_LIGHT.fullmatch(name)):
                reason = "name_only"
            else:
                continue
            pairs.append((anchor, entity, reason))

    by_anchor = Counter(a["id"] for a, _, _ in pairs)
    by_entity = Counter(e["entity_id"] for _, e, _ in pairs)
    suggestions = []
    for anchor, entity, reason in pairs:
        aid, eid = anchor["id"], entity["entity_id"]
        if aid in bindings or eid in reserved or by_anchor[aid] != 1 or by_entity[eid] != 1:
            continue
        if reason == "name_only":
            name = _norm(anchor.get("name"))
            if names[name] != 1 or anchor_names[name] != 1:
                continue
        if (entity.get("available") is False or entity.get("auto_match") is False
                or entity.get("hidden_by") or entity.get("disabled_by") or entity.get("name") == eid
                or entity.get("state") in ("unavailable", "unknown")
                or _EXCLUDED_LIGHT.search(_norm(eid) + " " + _norm(entity.get("name")))):
            continue
        suggestions.append({
            "anchorId": aid, "anchorName": anchor.get("name"), "roomId": anchor["roomId"],
            "haAreaId": entity.get("area_id"), "entityId": eid, "entityName": entity["name"],
            "domain": "light", "confidence": 0.98 if reason == "name_area" else 0.85, "reason": reason,
            "requiresConfirmation": True, "status": "matched_existing_anchor",
        })
    return suggestions


def suggest_bindings(
    plan: dict[str, Any], ha_context: dict[str, Any], *,
    area_bindings: dict[str, str] | None = None, entity_bindings: dict[str, str] | None = None,
) -> dict[str, Any]:
    """Produce non-authoritative room/area and entity binding suggestions."""
    areas = ha_context.get("areas") or []
    entities = ha_context.get("entities") or []
    by_area: dict[str, list[dict[str, Any]]] = {}
    for ent in entities:
        # Keep default positions for other domains. Switches require explicit selection.
        if (ent.get("area_id") and ent.get("domain") not in (None, "light", "switch")
                and not ent.get("entity_id", "").startswith(("light.", "switch."))):
            by_area.setdefault(ent["area_id"], []).append(ent)

    area_bindings = area_bindings or {}
    matched_areas = {}
    room_matches = []
    entity_suggestions = []

    for floor in plan.get("floors") or []:
        for room in floor.get("rooms") or []:
            scored = sorted(
                ((area, score_room_area(room, area)) for area in areas),
                key=lambda x: x[1],
                reverse=True,
            )
            top_area, top_score = scored[0] if scored else (None, 0.0)
            saved = area_bindings.get(room["id"]) or room.get("haAreaId")
            if saved:
                top_area = next((a for a in areas if a["area_id"] == saved), None)
                top_score = 1.0 if top_area else 0.0
            elif len(scored) > 1 and top_score == scored[1][1]:
                top_area, top_score = None, 0.0
            matched_id = top_area["area_id"] if top_area and top_score >= 0.6 else None
            if matched_id and (saved or _same_area_name(room, top_area)):
                matched_areas[room["id"]] = top_area
            room_matches.append(
                {
                    "floorId": floor.get("id"),
                    "roomId": room.get("id"),
                    "roomName": room.get("name"),
                    "suggestedHaAreaId": matched_id,
                    "suggestedHaAreaName": top_area["name"] if matched_id else None,
                    "confidence": round(top_score, 2),
                    **({"autoMatch": False} if matched_id and room["id"] not in matched_areas else {}),
                }
            )
            if not matched_id:
                continue
            anchors = [a for a in (floor.get("deviceAnchors") or []) if a.get("roomId") == room.get("id")]
            used: set[str] = set()
            for ent in by_area.get(matched_id, []):
                matched_anchor = next(
                    (a for a in anchors if a["id"] not in used and a.get("kind") == ent["domain"]),
                    None,
                )
                if matched_anchor:
                    used.add(matched_anchor["id"])
                    entity_suggestions.append(
                        {
                            "anchorId": matched_anchor["id"],
                            "roomId": room.get("id"),
                            "haAreaId": matched_id,
                            "entityId": ent["entity_id"],
                            "entityName": ent.get("name"),
                            "domain": ent["domain"],
                            "requiresConfirmation": True,
                            "status": "matched_existing_anchor",
                        }
                    )
                else:
                    poly = room.get("polygon") or [[0, 0]]
                    cx = round(sum(p[0] for p in poly) / len(poly), 2)
                    cz = round(sum(p[1] for p in poly) / len(poly), 2)
                    entity_suggestions.append(
                        {
                            "anchorId": None,
                            "roomId": room.get("id"),
                            "haAreaId": matched_id,
                            "entityId": ent["entity_id"],
                            "entityName": ent.get("name"),
                            "domain": ent["domain"],
                            "suggestedPosition": [cx, cz],
                            "requiresConfirmation": True,
                            "status": "suggested_default_position",
                        }
                    )

    # Several floors can have a bedroom with the same name. Only a user
    # binding can resolve competing claims on a single HA area.
    area_uses = Counter(a["area_id"] for a in matched_areas.values())
    for match in room_matches:
        room_id = match["roomId"]
        if area_uses[match["suggestedHaAreaId"]] > 1 and not area_bindings.get(room_id):
            match["autoMatch"] = False
            matched_areas.pop(room_id, None)

    entity_suggestions.extend(_light_suggestions(plan, matched_areas, entities, entity_bindings or {}))
    return {
        "roomMatches": room_matches,
        "entitySuggestions": entity_suggestions,
        "note": "Suggestions only. Confirm bindings explicitly before enabling live Home Assistant device control.",
    }
