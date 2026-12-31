import { identifyTarget, online } from './binding-review.js';

const pending = new WeakSet();
const disconnected = hass => hass?.connected === false || hass?.connection?.connected === false;
const error = code => Object.assign(new Error(code), { code });

// The registry defines which lights are visible and their unambiguous Identify buttons.
// A state refresh can change availability, brightness or the displayed name independently.
export function buildDevices(hass, context) {
  const areas = new Map((context?.areas || []).map(area => [area.area_id, area.name]));
  const lights = (context?.entities || []).filter(e =>
    e.domain === 'light' && /^light\.[a-z0-9_]+$/.test(e.entity_id));
  const counts = new Map();
  for (const { entity_id, identify_entity_id } of lights) {
    for (const key of [entity_id, identify_entity_id]) if (key) counts.set(key, (counts.get(key) || 0) + 1);
  }
  const devices = new Map();
  const states = hass?.states;
  for (const entity of lights) {
    const id = entity.entity_id;
    const state = states?.[id];
    const attrs = state?.attributes;
    const offline = disconnected(hass) || !online(entity, states);
    const target = identifyTarget(entity, states);
    const identify = !offline && hass?.user?.is_admin === true && target &&
      counts.get(id) === 1 && counts.get(target) === 1 ? target : '';
    devices.set(id, {
      id, name: attrs?.friendly_name || entity.name || id,
      areaId: entity.area_id || '', area: areas.get(entity.area_id) || '',
      special: entity.auto_match === false, offline, identify,
      on: !offline && state.state === 'on',
      brightness: !offline && Number.isFinite(attrs?.brightness) ? attrs.brightness : null,
    });
  }
  return [...devices.values()].sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
}

// Call only on explicit confirmation. The editor returns null from current() when
// closed, when the selection changes or when its plan can no longer be edited.
export async function identifyDevice(hass, context, entityId, current = () => hass) {
  const connection = hass?.connection;
  const user = hass?.user?.id;
  const session = () => {
    const live = current();
    if (!live || disconnected(live) || live.connection !== connection || live.user?.id !== user) throw error('STALE');
    if (live.user?.is_admin !== true || hass.user?.is_admin !== true) throw error('FORBIDDEN');
    return live;
  };
  const before = session();
  const key = connection || before;
  if (pending.has(key)) throw error('BUSY');
  const target = buildDevices(before, context).find(device => device.id === entityId)?.identify;
  if (!target) throw error('UNAVAILABLE');
  pending.add(key);
  try {
    const fresh = await before.callWS({ type: 'house_control/ha_context' });
    const live = session();
    const entity = fresh?.entities?.find(e => e.entity_id === entityId);
    if (entity?.available === false ||
        buildDevices(live, fresh).find(device => device.id === entityId)?.identify !== target) throw error('STALE');
    await live.callService('button', 'press', { entity_id: target });
  } catch (err) {
    if (err?.code === 'STALE' || err?.code === 'FORBIDDEN') throw err;
    throw error('FAILED');
  } finally {
    pending.delete(key);
  }
}
