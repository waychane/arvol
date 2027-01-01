import { makeStore, visibleLamps } from './lighting.js';
import { createRoomControls } from './room-controls.js';

// Device keys are host-owned strings. A device snapshot describes confirmed
// state only. A missing device must never appear on or accept a command.
export const unavailableLight = Object.freeze({
  available: false, on: false, brightness: 1, brightnessKnown: false, dimmable: false, temp: 3000, color: null,
});

function snapshot(state) {
  if (state?.available !== true || typeof state.on !== 'boolean') return unavailableLight;
  return {
    available: true, on: state.on, dimmable: state.dimmable === true,
    brightnessKnown: state.brightnessKnown !== false && Number.isFinite(state.brightness) && state.brightness > 0,
    brightness: Number.isFinite(state.brightness) ? Math.max(0, Math.min(1, state.brightness)) : 1,
    temp: Number.isFinite(state.temp) && state.temp > 0 ? state.temp : 3000,
    color: typeof state.color === 'string' && /^#[0-9a-f]{6}$/i.test(state.color) ? state.color : null,
  };
}

// Translate a UI gesture once. Adapters receive explicit power and optionally
// fractional brightness, never a toggle that could be applied twice on retry.
export function lightAction(state, percent) {
  if (state?.available !== true || typeof state.on !== 'boolean') return null;
  if (percent === undefined) return { on: !state.on };
  if (state.dimmable !== true || !Number.isInteger(percent) || percent < 1 || percent > 100) return null;
  return { on: true, brightness: percent / 100 };
}

/**
 * Connect a prepared model to one device source for the lifetime of its bindings.
 * read(key) returns a synchronous snapshot. write(key, action) may be async.
 * subscribe(notify) optionally invalidates one key or all keys, returning cleanup.
 * Hosts without a subscription call sync() when their state changes.
 */
export function createLightController(plan, adapter, onChange = () => {}) {
  const { model, demo = false } = plan;
  const store = makeStore(plan);
  const links = new Map();
  const aliases = new Map();
  const pending = new Set();
  let disposed = false;
  let unsubscribe;

  // Take a private copy. An in-flight action cannot be retargeted by editing
  // the host's bindings, and preview sessions never touch a live adapter.
  if (!demo) {
    for (const { id } of model.lights) {
      const key = plan.links?.get(id);
      if (key === undefined) continue;
      if (typeof key !== 'string' || !key) throw Error('Invalid device key for ' + id);
      links.set(id, key);
      if (!aliases.has(key)) aliases.set(key, []);
      aliases.get(key).push(id);
    }
  }
  const lighting = { model, demo, links };
  const isBusy = id => pending.has(demo ? id : links.get(id));
  const roomControls = createRoomControls({
    model, demo, links, pending, control, onChange, disposed: () => disposed,
    read(id, key) {
      if (!demo && refresh(key) && !roomControls.busy && !disposed) onChange();
      return { ...store.state.lights[id] };
    },
    write(key, action) {
      if (demo) store.update(key, action);
      else return adapter.write(key, action);
    },
  });

  function refresh(key) {
    const ids = aliases.get(key);
    if (!ids) return false;
    const next = snapshot(adapter.read(key));
    roomControls.observe(key, next);
    let changed = false;
    for (const id of ids) {
      const current = store.state.lights[id];
      if (Object.keys(next).some(field => current[field] !== next[field])) {
        store.update(id, next);
        changed = true;
      }
    }
    return changed;
  }

  function sync(key) {
    if (disposed) return false;
    let changed = false;
    if (key !== undefined) changed = refresh(key);
    else for (const device of aliases.keys()) changed = refresh(device) || changed;
    if (changed) onChange();
    return changed;
  }

  async function send(id, percent) {
    if (disposed || roomControls.busy) return false;
    if (demo) {
      if (!lightAction(store.state.lights[id], percent)) return false;
      roomControls.clear();
      store.simulate(id, percent);
      onChange();
      return true;
    }
    const key = links.get(id);
    if (!key || pending.has(key)) return false;
    const action = lightAction(adapter.read(key), percent);
    if (!action) return false;
    roomControls.clear();
    pending.add(key);
    try {
      onChange();
      if (disposed) return false;
      // A transport acknowledgement is not a device state update.
      return await adapter.write(key, action) !== false;
    } finally {
      pending.delete(key);
      if (!disposed) onChange();
    }
  }

  function control({ id, name }, locked) {
    const state = store.state.lights[id];
    return {
      id, name: name || id, on: state.on,
      percent: state.on ? Math.max(1, Math.round(state.brightness * 100)) : 0,
      available: !disposed && state.available, dimmable: state.dimmable,
      busy: locked || isBusy(id),
    };
  }

  function controls(floor, room, locked = false) {
    return visibleLamps(lighting, floor, room).map(lamp => control(lamp, locked));
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    roomControls.clear();
    pending.clear();
    unsubscribe?.();
  }

  if (aliases.size) {
    for (const key of aliases.keys()) refresh(key);
    unsubscribe = adapter.subscribe?.(sync);
  }
  const { groups, groupAction } = roomControls;
  return { store, sync, send, controls, groups, groupAction, isBusy, dispose };
}
