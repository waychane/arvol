// Draft selections live in Studio only. HA receives one complete snapshot after review.
export function sameLinks(a, b) {
  return !!a && !!b && Object.keys(a).length === Object.keys(b).length &&
    Object.entries(a).every(([key, id]) => Object.hasOwn(b, key) && b[key] === id);
}

export function online(entity, states) {
  return !!entity && ['on', 'off'].includes(states?.[entity.entity_id]?.state);
}

// Only the registry can supply an Identify target. An unused button can have an unknown state.
export function identifyTarget(entity, states) {
  const id = entity?.identify_entity_id;
  if (entity?.domain !== 'light' || !online(entity, states) || !/^button\.[a-z0-9_]+$/.test(id || '')) return null;
  const button = states[id];
  return button && button.state !== 'unavailable' && button.attributes?.device_class === 'identify' ? id : null;
}

export function suggestions(result, { rooms, anchors, areas, entities, states, links, touched }) {
  const area = new Map(Object.entries(links.areaBindings));
  const fills = { rooms: new Map(), anchors: new Map() };
  for (const match of result.roomMatches || []) {
    const { roomId, suggestedHaAreaId: id } = match;
    if (match.autoMatch === false || !rooms.has(roomId) || !areas.has(id) || area.has(roomId) || touched.rooms.has(roomId)) continue;
    area.set(roomId, id);
    fills.rooms.set(roomId, id);
  }
  const used = new Set(Object.values(links.entityBindings));
  const rows = (result.entitySuggestions || []).filter(s => s.domain === 'light' && s.anchorId);
  const unique = key => {
    const counts = new Map();
    for (const row of rows) counts.set(row[key], (counts.get(row[key]) || 0) + 1);
    return id => counts.get(id) === 1;
  };
  const onlyAnchor = unique('anchorId'), onlyEntity = unique('entityId');
  for (const { anchorId, entityId, roomId, reason } of rows) {
    const entity = entities.get(entityId);
    if (!onlyAnchor(anchorId) || !onlyEntity(entityId) || touched.anchors.has(anchorId) ||
        Object.hasOwn(links.entityBindings, anchorId) || used.has(entityId) ||
        !anchors.has(anchorId) || anchors.get(anchorId).roomId !== roomId ||
        entity?.domain !== 'light' || entity.auto_match === false || !online(entity, states)) continue;
    if (entity.area_id ? reason !== 'name_area' || area.get(roomId) !== entity.area_id : reason !== 'name_only') continue;
    fills.anchors.set(anchorId, { entityId, reason });
  }
  return fills;
}

export function reviewLinks(before, after, { rooms, anchors, entities, areas, states }) {
  const changes = [];
  const warnings = new Map();
  let blocked = false;
  const changedRooms = new Set();
  for (const [kind, items, key] of [['area', rooms, 'areaBindings'], ['light', anchors, 'entityBindings']]) {
    const previous = new Map(Object.entries(before[key]));
    const next = new Map(Object.entries(after[key]));
    for (const [id, item] of items) {
      const from = previous.get(id), to = next.get(id);
      const changed = from !== to;
      if (changed) changes.push({ kind, id, from, to });
      if (kind === 'area') {
        if (changed) changedRooms.add(id);
        if (changed && to && !areas.has(to)) blocked = true;
        continue;
      }
      if (!to) continue;
      const entity = entities.get(to);
      const warn = [];
      if (!online(entity, states)) {
        warn.push('offline');
        if (changed) blocked = true;
      }
      const shared = [...next].filter(([other, value]) => other !== id && value === to).map(([other]) => other);
      if (shared.length) warn.push('shared');
      const room = Object.hasOwn(after.areaBindings, item.roomId) && after.areaBindings[item.roomId];
      if (room && entity?.area_id && room !== entity.area_id) warn.push('otherArea');
      if (entity?.domain === 'switch') warn.push('switch');
      if (entity?.auto_match === false) warn.push('special');
      if (/旧绑定|已停用|legacy|deprecated/i.test(item.name || '')) warn.push('legacy');
      if (warn.length) warnings.set(id, { warn, shared, review: changed || (changedRooms.has(item.roomId) && warn.includes('otherArea')) });
    }
  }
  return { changes, warnings, blocked };
}

// One notice per circuit even if several positions joined it in the same edit.
export function reviewWarnings(warnings) {
  const notices = [], seen = new Set();
  for (const [id, { warn, shared, review }] of warnings) {
    if (!review) continue;
    if (shared.length && !seen.has(id)) {
      const group = [id, ...shared];
      notices.push({ ids: group, warn: ['shared'] });
      for (const member of group) seen.add(member);
    }
    const other = warn.filter(code => code !== 'shared');
    if (other.length) notices.push({ ids: [id], warn: other });
  }
  return notices;
}
