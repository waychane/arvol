/**
 * Bilingual (Chinese + English) Home Assistant Floor / Area / Entity matching engine (Section 11).
 *
 * Security invariant:
 *  - Matching ONLY produces human-reviewable suggestions.
 *  - AI-generated floor plans NEVER automatically acquire live HA control permissions.
 *  - Actual entity bindings are stored separately from floor plan documents.
 */

import { normalizeFloorPlan } from '../model/normalization.js';
import { polygonCentroid, roundM } from '../model/geometry.js';

/** Canonical bilingual synonym groups for residential rooms. */
export const ROOM_SYNONYMS = {
  living_room: ['living room', 'living', 'lounge', 'sitting room', 'family room', '客厅', '起居室', '大厅', '会客厅', '厅'],
  dining_room: ['dining room', 'dining', '餐厅', '饭厅', '餐区'],
  kitchen: ['kitchen', '厨房', '中厨', '西厨', '料理间'],
  open_kitchen: ['open kitchen', 'kitchenette', '开放式厨房', '餐厨'],
  master_bedroom: ['master bedroom', 'main bedroom', 'primary bedroom', '主卧', '主人房', '主卧室', '大卧'],
  bedroom: ['bedroom', 'guest bedroom', 'second bedroom', 'guest room', '卧室', '次卧', '客卧', '睡房', '房间'],
  kids_room: ['kids room', 'children room', 'nursery', 'baby room', '儿童房', '小孩房', '婴儿房'],
  study: ['study', 'office', 'home office', 'den', 'workspace', '书房', '工作室', '办公室', '办公间'],
  bathroom: ['bathroom', 'bath', 'restroom', 'washroom', 'toilet', 'wc', 'ensuite', 'master bath', 'guest bath', '卫生间', '浴室', '洗手间', '主卫', '客卫', '公卫', '厕所'],
  balcony: ['balcony', 'terrace', 'loggia', 'patio', '阳台', '露台', '生活阳台', '观景阳台'],
  hallway: ['hallway', 'corridor', 'hall', 'passage', '走廊', '过道', '门厅'],
  entryway: ['entryway', 'entry', 'foyer', 'mudroom', '玄关', '入户', '门廊'],
  storage: ['storage', 'closet', 'pantry', 'storeroom', '储物间', '储藏室', '杂物间'],
  cloakroom: ['cloakroom', 'walk-in closet', 'dressing room', '衣帽间', '更衣室'],
  laundry: ['laundry', 'utility room', '洗衣房', '家政间', '设备间'],
};

export const FLOOR_SYNONYMS = {
  0: ['ground floor', 'first floor', '1f', 'f1', 'gf', '一层', '一楼', '首层', '地面层'],
  1: ['second floor', 'upper floor', '2f', 'f2', '二层', '二楼'],
  2: ['third floor', '3f', 'f3', '三层', '三楼'],
  '-1': ['basement', 'b1', '地下室', '负一层', '负一楼'],
};

const SUPPORTED_DOMAINS = new Set([
  'light', 'switch', 'climate', 'cover', 'media_player', 'vacuum', 'camera', 'fan', 'sensor', 'binary_sensor',
]);

function normalizeText(str = '') {
  return String(str ?? '').normalize('NFKC')
    .toLowerCase()
    .replace(/[_\-./]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function synonymGroupOf(text, roomType) {
  const norm = normalizeText(text);
  const groups = new Set();
  if (roomType && Object.hasOwn(ROOM_SYNONYMS, roomType)) groups.add(roomType);
  for (const [key, terms] of Object.entries(ROOM_SYNONYMS)) {
    for (const term of terms) {
      if (norm === term || norm.includes(term) || term.includes(norm)) {
        if (norm.length >= 2) groups.add(key);
      }
    }
  }
  return groups;
}

/**
 * Compute similarity score [0..1] between a floor plan room and a Home Assistant Area.
 */
export function scoreRoomAreaMatch(room, haArea) {
  if (!room || !haArea) return 0;
  if (room.haAreaId && room.haAreaId === haArea.area_id) return 1.0;

  const roomNames = [room.name, room.id, ...(room.aliases || [])].map(normalizeText).filter(Boolean);
  const areaNames = [haArea.name, haArea.area_id, ...(haArea.aliases || [])].map(normalizeText).filter(Boolean);

  // Exact match
  for (const rn of roomNames) {
    for (const an of areaNames) {
      if (rn === an) return 0.98;
    }
  }

  // Substring containment
  for (const rn of roomNames) {
    for (const an of areaNames) {
      if (rn.length >= 2 && an.length >= 2 && (rn.includes(an) || an.includes(rn))) {
        return 0.86;
      }
    }
  }

  // Bilingual synonym group overlap
  const rGroups = new Set();
  for (const rn of roomNames) for (const g of synonymGroupOf(rn, room.type)) rGroups.add(g);
  const aGroups = new Set();
  for (const an of areaNames) for (const g of synonymGroupOf(an, null)) aGroups.add(g);

  // Specific match (e.g. master_bedroom === master_bedroom)
  for (const g of rGroups) {
    if (aGroups.has(g)) {
      // Distinguish 主卫 vs 客卫 / 主卧 vs 次卧 when qualifiers differ
      const rMaster = /主|master|primary/.test(roomNames.join(' '));
      const aMaster = /主|master|primary/.test(areaNames.join(' '));
      const rGuest = /客|次|guest|second/.test(roomNames.join(' '));
      const aGuest = /客|次|guest|second/.test(areaNames.join(' '));
      if ((rMaster && aGuest) || (rGuest && aMaster)) return 0.45;
      return 0.82;
    }
  }

  // Soft family match (e.g. master_bedroom ~ bedroom, open_kitchen ~ kitchen)
  if ((rGroups.has('master_bedroom') && aGroups.has('bedroom')) ||
      (rGroups.has('bedroom') && aGroups.has('master_bedroom')) ||
      (rGroups.has('open_kitchen') && aGroups.has('kitchen')) ||
      (rGroups.has('kitchen') && aGroups.has('open_kitchen'))) {
    return 0.65;
  }

  return 0;
}

/**
 * Default spatial placement inside a room when an entity does not yet have a modeled DeviceAnchor.
 */
export function defaultPositionForEntity(room, domain, floorHeight = 2.8) {
  const centroid = room.centroid || polygonCentroid(room.polygon);
  const b = room.bounds;
  switch (domain) {
    case 'light':
      return { position: centroid, elevation: roundM(Math.max(2.0, floorHeight - 0.15)), subtype: 'ceiling' };
    case 'climate':
      return { position: [roundM(centroid[0]), roundM(b.minZ + 0.12)], elevation: roundM(Math.min(2.3, floorHeight - 0.35)), subtype: 'wall_split' };
    case 'cover':
      return { position: [roundM(centroid[0]), roundM(b.minZ + 0.08)], elevation: roundM(Math.min(2.35, floorHeight - 0.25)), subtype: 'curtain' };
    case 'vacuum':
      return { position: [roundM(b.minX + 0.35), roundM(b.maxZ - 0.35)], elevation: 0, subtype: 'dock' };
    case 'media_player':
      return { position: [roundM(centroid[0]), roundM(b.minZ + 0.35)], elevation: 0.9, subtype: 'tv' };
    default:
      return { position: centroid, elevation: 1.2, subtype: 'standard' };
  }
}

// Keep in sync with custom_components/house_control/matching.py. Model hints
// cannot override name checks or a user's confirmed bindings.
const EXCLUDED_LIGHT = /指示|状态灯|背光|夜视|猫砂|猫厕所|喂食|摄像|净化器|洗衣机|冰箱|扫地机|洗碗机|烘干机|油烟机|旧绑定|已停用|\b(?:indicator|status|backlight|diagnostic|litter|feeder|camera|purifier|washer|dryer|fridge|vacuum|dishwasher|legacy|deprecated)\b/;
const GENERIC_LIGHT = /^(?:(?:light|lamp|led|bulb|device|灯|光源|照明|灯具|设备)\s*\d*|(?:(?:aqara|hue|ikea)\s*)?(?:spot(?:\s*light)?|downlight|射灯|筒灯)(?:\s*[a-z])?)$/;
const SPOT = /spot(?:\s*light)?|downlight|射灯|筒灯/;
const UNQUALIFIED_LIGHT = /^(?:灯带|吸顶灯|主灯|落地灯|氛围灯|吊灯|台灯|壁灯|(?:led |light )?strip|(?:main|ceiling|floor|desk|wall|pendant|ambient) (?:lamp|light))$/;

function counts(values) {
  const result = new Map();
  for (const v of values) result.set(v, (result.get(v) ?? 0) + 1);
  return result;
}

// A fuzzy area suggestion alone is insufficient evidence to match a light.
function sameAreaName(room, area) {
  const rooms = [room.name || room.id, ...(room.aliases || [])].map(normalizeText).filter(Boolean);
  const areas = [area.name || area.area_id, ...(area.aliases || [])].map(normalizeText).filter(Boolean);
  const primary = /主卧|主卫|主人房|master|primary|main bed/;
  const secondary = /客卧|次卧|客卫|公卫|guest|second bed/;
  if ((rooms.some(n => primary.test(n)) && areas.some(n => secondary.test(n))) ||
      (rooms.some(n => secondary.test(n)) && areas.some(n => primary.test(n)))) return false;

  return rooms.some(n => areas.includes(n)) || Object.values(ROOM_SYNONYMS).some(terms =>
    rooms.some(n => terms.includes(n)) && areas.some(n => terms.includes(n)));
}

function lightSuggestions(plan, roomToArea, entities, bindings) {
  const reserved = new Set(Object.values(bindings));
  const lights = entities
    .filter(e => (!e.domain || e.domain === 'light') && /^light\.[a-z0-9_]+$/.test(e.entity_id))
    .map(entity => ({ entity, label: normalizeText(entity.name) }));
  const names = counts(lights.map(({ label }) => label));
  const anchors = [];
  for (const floor of plan.floors || []) {
    const rooms = new Map((floor.rooms || []).map(room => [room.id, room]));
    for (const anchor of floor.deviceAnchors || []) {
      if (anchor.kind !== 'light' || !rooms.has(anchor.roomId)) continue;
      anchors.push({ anchor, room: rooms.get(anchor.roomId), name: normalizeText(anchor.name) });
    }
  }
  const anchorNames = counts(anchors.map(({ name }) => name));
  const pairs = [];
  for (const { anchor, room, name } of anchors) {
    if (!name || EXCLUDED_LIGHT.test(name)) continue;
    const area = roomToArea.get(room.id);
    const prefixes = [room.name, area?.name, ...(area?.aliases || [])]
      .map(normalizeText).filter(p => p.length >= 2).sort((a, b) => b.length - a.length);
    const localName = label => {
      if (prefixes.includes(label)) return '';
      const prefix = prefixes.find(p => label.startsWith(p) && (/[^\x00-\x7F]$/.test(p) || label.startsWith(p + ' ')));
      return prefix ? label.slice(prefix.length).trim() : label;
    };
    const local = localName(name);
    if (local.length < 2 || /^\d+$/.test(local) || GENERIC_LIGHT.test(local)) continue;
    if (/[\d一二三四五六七八九十]/.test(local) && (SPOT.test(local) || SPOT.test(normalizeText(anchor.subtype)))) continue;
    for (const { entity, label } of lights) {
      if (entity.area_id) {
        if (entity.area_id !== area?.area_id || localName(label) !== local) continue;
      } else if (entity.area_id !== null || name !== label || UNQUALIFIED_LIGHT.test(name)) {
        continue;
      }
      pairs.push({ anchor, entity, name });
    }
  }

  // Refuse ties in either direction, even when one of the matches is offline.
  const byAnchor = counts(pairs.map(({ anchor }) => anchor.id));
  const byEntity = counts(pairs.map(({ entity }) => entity.entity_id));
  const result = [];
  for (const { anchor, entity, name } of pairs) {
    const id = entity.entity_id;
    if (Object.hasOwn(bindings, anchor.id) || reserved.has(id) || byAnchor.get(anchor.id) !== 1 || byEntity.get(id) !== 1) continue;
    if (!entity.area_id && (names.get(name) !== 1 || anchorNames.get(name) !== 1)) continue;
    if (entity.available === false || entity.auto_match === false || ['unknown', 'unavailable'].includes(entity.state)
        || entity.hidden_by || entity.disabled_by || entity.name === id
        || EXCLUDED_LIGHT.test(normalizeText(id) + ' ' + normalizeText(entity.name))) continue;
    result.push({
      anchorId: anchor.id, anchorName: anchor.name, roomId: anchor.roomId,
      haAreaId: entity.area_id ?? null, entityId: id, entityName: entity.name, domain: 'light',
      confidence: entity.area_id ? 0.98 : 0.85, reason: entity.area_id ? 'name_area' : 'name_only',
      requiresConfirmation: true, status: 'matched_existing_anchor',
    });
  }
  return result;
}

/**
 * Match floor plan rooms and anchors against Home Assistant floors, areas, and entities.
 * Returns structured suggestions requiring explicit user confirmation before binding.
 */
export function suggestEntityBindings(plan, haContext = {}, { areaBindings = {}, entityBindings = {} } = {}) {
  const norm = normalizeFloorPlan(plan);
  const haFloors = Array.isArray(haContext.floors) ? haContext.floors : [];
  const haAreas = Array.isArray(haContext.areas) ? haContext.areas : [];
  const haEntities = Array.isArray(haContext.entities) ? haContext.entities : [];

  // Match floors
  const floorMatches = norm.floors.map((floor) => {
    let best = null;
    let bestScore = 0;
    const fNorm = normalizeText(floor.name);
    for (const hf of haFloors) {
      let score = 0;
      if (floor.haFloorId && floor.haFloorId === hf.floor_id) score = 1.0;
      else if (normalizeText(hf.name) === fNorm || normalizeText(hf.floor_id) === normalizeText(floor.id)) score = 0.95;
      else if (hf.level != null && hf.level === floor.levelIndex) score = 0.8;
      else {
        const syns = FLOOR_SYNONYMS[floor.levelIndex] || [];
        if (syns.some((s) => normalizeText(hf.name).includes(s))) score = 0.78;
      }
      if (score > bestScore) {
        bestScore = score;
        best = hf;
      }
    }
    return {
      floorId: floor.id,
      floorName: floor.name,
      suggestedHaFloorId: bestScore >= 0.6 ? best.floor_id : null,
      suggestedHaFloorName: bestScore >= 0.6 ? best.name : null,
      confidence: roundM(bestScore, 2),
    };
  });

  // Match rooms to HA areas
  const roomMatches = [];
  const roomToArea = new Map();
  const lightAreas = new Map();

  for (const floor of norm.floors) {
    for (const room of floor.rooms) {
      const scored = haAreas
        .map((area) => ({ area, score: scoreRoomAreaMatch(room, area) }))
        .filter((x) => x.score >= 0.45)
        .sort((a, b) => b.score - a.score);
      const saved = (Object.hasOwn(areaBindings, room.id) && areaBindings[room.id]) || room.haAreaId;
      let top = scored[0] || null;
      if (saved) {
        const area = haAreas.find(a => a.area_id === saved);
        top = area ? { area, score: 1 } : null;
      } else if (top && scored[1]?.score === top.score) {
        top = null;
      }
      if (top && top.score >= 0.6) {
        roomToArea.set(room.id, top.area);
        if (saved || sameAreaName(room, top.area)) lightAreas.set(room.id, top.area);
      }
      roomMatches.push({
        floorId: floor.id,
        roomId: room.id,
        roomName: room.name,
        suggestedHaAreaId: top && top.score >= 0.6 ? top.area.area_id : null,
        suggestedHaAreaName: top && top.score >= 0.6 ? top.area.name : null,
        confidence: top ? roundM(top.score, 2) : 0,
        ...(top && top.score >= 0.6 && !lightAreas.has(room.id) ? { autoMatch: false } : {}),
        alternatives: scored.filter(x => x.area !== top?.area).slice(0, 3).map((x) => ({
          areaId: x.area.area_id,
          areaName: x.area.name,
          confidence: roundM(x.score, 2),
        })),
      });
    }
  }

  // Do not guess which floor owns a repeated room name.
  const areaUses = counts([...lightAreas.values()].map(area => area.area_id));
  for (const match of roomMatches) {
    if (areaUses.get(match.suggestedHaAreaId) > 1 && !Object.hasOwn(areaBindings, match.roomId)) {
      match.autoMatch = false;
      lightAreas.delete(match.roomId);
    }
  }

  // Use the original labels, before normalization fills missing names with IDs.
  const entitySuggestions = lightSuggestions(plan, lightAreas, haEntities, entityBindings);
  const entitiesByArea = new Map();
  for (const e of haEntities) {
    const domain = e.domain || String(e.entity_id || '').split('.')[0];
    if (!SUPPORTED_DOMAINS.has(domain) || domain === 'light' || domain === 'switch' || /^(light|switch)\./.test(e.entity_id)) continue;
    const areaId = e.area_id || '__unassigned__';
    if (!entitiesByArea.has(areaId)) entitiesByArea.set(areaId, []);
    entitiesByArea.get(areaId).push({ ...e, domain });
  }

  for (const floor of norm.floors) {
    for (const room of floor.rooms) {
      const matchedArea = roomToArea.get(room.id);
      if (!matchedArea) continue;
      const areaEntities = entitiesByArea.get(matchedArea.area_id) || [];
      const roomAnchors = (floor.deviceAnchors || []).filter((a) => a.roomId === room.id);
      const usedAnchors = new Set();

      for (const ent of areaEntities) {
        // Try matching an existing anchor in this room of compatible kind
        let bestAnchor = null;
        let bestAnchorScore = 0;
        for (const a of roomAnchors) {
          if (usedAnchors.has(a.id) || a.kind !== ent.domain) continue;
          let s = 0.65;
          if (a.suggestedHaEntityId === ent.entity_id) s = 0.99;
          else if (normalizeText(ent.name || '').includes(normalizeText(a.name || ''))) s = 0.88;
          if (s > bestAnchorScore) {
            bestAnchorScore = s;
            bestAnchor = a;
          }
        }

        if (bestAnchor) {
          usedAnchors.add(bestAnchor.id);
          entitySuggestions.push({
            anchorId: bestAnchor.id,
            anchorName: bestAnchor.name,
            roomId: room.id,
            haAreaId: matchedArea.area_id,
            entityId: ent.entity_id,
            entityName: ent.name || ent.entity_id,
            domain: ent.domain,
            confidence: roundM(bestAnchorScore, 2),
            requiresConfirmation: true,
            status: 'matched_existing_anchor',
          });
        } else {
          const defPos = defaultPositionForEntity(room, ent.domain, floor.height);
          entitySuggestions.push({
            anchorId: null,
            suggestedNewAnchorId: `${room.id}.${ent.domain}_${ent.entity_id.split('.')[1]}`,
            roomId: room.id,
            haAreaId: matchedArea.area_id,
            entityId: ent.entity_id,
            entityName: ent.name || ent.entity_id,
            domain: ent.domain,
            suggestedPosition: defPos.position,
            suggestedElevation: defPos.elevation,
            suggestedSubtype: defPos.subtype,
            confidence: 0.6,
            requiresConfirmation: true,
            status: 'suggested_default_position',
          });
        }
      }
    }
  }

  return {
    floorMatches,
    roomMatches,
    entitySuggestions,
    note: 'Suggestions only. User confirmation is required before saving active Home Assistant bindings.',
  };
}
