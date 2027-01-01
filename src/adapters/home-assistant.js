import { lightAction } from '../core/devices.js';

// Host-specific bindings, state translation and device I/O. A plan document
// cannot grant permission to call a service or select an entity.
const isTarget = value => typeof value === 'string' && /^(light|switch)\.[a-z0-9_]+$/.test(value);

export function bindLights(model, bindings = {}, { saved = false, hasStaleBindings = false } = {}) {
  if (!bindings || typeof bindings !== 'object' || Array.isArray(bindings)) throw Error('Expected a bindings map');
  const links = new Map(Object.entries(bindings));
  const ids = new Set(model.lights.map(l => l.id));
  // HA stores one binding map per plan. Drafts, older published versions
  // and restored revisions need not contain exactly the same anchors.
  for (const [id, entity] of links) {
    if (!ids.has(id)) {
      if (!saved) throw Error('Unknown lamp in bindings: ' + id);
      hasStaleBindings = true;
      links.delete(id);
      continue;
    }
    if (!isTarget(entity)) {
      throw Error('Expected a light or switch entity for ' + id);
    }
  }
  return { model, links, hasStaleBindings, demo: !saved && !links.size && !hasStaleBindings };
}

// Never fall back to an unpublished draft on a failed published-plan request.
export async function requestCardPlan(hass, config) {
  const res = await hass.callWS({
    type: 'house_control/plans/get', plan_id: config.plan_id,
    target: config.show_draft === true ? 'auto' : 'published',
  });
  if (!res?.plan || (res.source !== 'published' && !(config.show_draft === true && res.source === 'draft'))) {
    throw Error('Missing published floor plan');
  }
  if (!res.bindings) throw Error('Missing floor plan bindings');
  return res;
}

export function isOnline(hass) {
  return !!hass && hass.connected !== false && hass.connection?.connected !== false;
}

export function lampEntity(hass, target) {
  return isOnline(hass) && isTarget(target) ? hass.states?.[target] : undefined;
}

export function readLamp(entity, target) {
  const a = entity?.attributes ?? {};
  const rgb = a.rgb_color;
  const color = a.color_mode !== 'color_temp' && Array.isArray(rgb) && rgb.length === 3 &&
    rgb.every(n => Number.isInteger(n) && n >= 0 && n <= 255)
    ? '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join('') : null;
  return {
    available: entity?.state === 'on' || entity?.state === 'off',
    on: entity?.state === 'on',
    brightnessKnown: Number.isFinite(a.brightness) && a.brightness > 0,
    brightness: Number.isFinite(a.brightness) ? Math.max(0, Math.min(1, a.brightness / 255)) : 1,
    temp: Number.isFinite(a.color_temp_kelvin) ? a.color_temp_kelvin : 3000,
    color,
    dimmable: (target === undefined || (isTarget(target) && target.startsWith('light.'))) && Array.isArray(a.supported_color_modes) &&
      a.supported_color_modes.some(m => ['brightness', 'color_temp', 'hs', 'xy', 'rgb', 'rgbw', 'rgbww', 'white'].includes(m)),
  };
}

// HA supplies snapshots through the element's hass setter. Resolve the
// current host at read/write time instead of retaining a stale connection.
export function createHomeAssistantLights(getHass, canWrite = () => true) {
  return {
    read(key) {
      return readLamp(lampEntity(getHass(), key), key);
    },
    write(key, action) {
      // Bindings may have started reloading while a group was in progress.
      if (!canWrite()) return false;
      const hass = getHass();
      const entity = lampEntity(hass, key);
      if (!entity || typeof action?.on !== 'boolean') return false;
      const state = readLamp(entity, key);
      if (!state.available) return false;
      const payload = { entity_id: key };
      if (action.brightness !== undefined) {
        const value = action.brightness;
        if (!action.on || !state.dimmable || !Number.isFinite(value) || value <= 0 || value > 1) return false;
        payload.brightness_pct = Math.max(1, Math.round(value * 100));
      }
      return hass.callService(key.split('.')[0], action.on ? 'turn_on' : 'turn_off', payload);
    },
  };
}

// Compatibility API for callers using the original per-anchor command.
export async function command(hass, links, id, percent) {
  const key = links.get(id);
  if (!isTarget(key)) return;
  const adapter = createHomeAssistantLights(() => hass);
  const action = lightAction(adapter.read(key), percent);
  if (action) return adapter.write(key, action);
}
