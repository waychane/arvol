import { sanitizePlanData } from '../importers/json.js';
import { validateFloorPlan } from '../model/validation.js';

// Only schema 1.0 data enters the runtime. Device links are supplied separately
// by the host. Never mutate a caller's plan or fall back to a sample.
export function prepareModel(plan) {
  const validation = validateFloorPlan(sanitizePlanData(plan));
  if (!validation.valid) {
    throw Error('Invalid v1 floor plan: ' + validation.errors.map((e) => e.message).join('; '));
  }
  const norm = validation.normalized;
  const levels = norm.floors.map((f) => ({
    id: f.id,
    name: f.name,
    wallHeight: f.height,
    elevation: f.elevation,
    bounds: f.bounds,
  }));
  const rooms = norm.floors.flatMap((f) =>
    f.rooms.map((r) => ({
      id: r.id,
      name: r.name,
      level: f.id,
      x: r.bounds.minX,
      z: r.bounds.minZ,
      w: r.bounds.width,
      d: r.bounds.depth,
      floor: r.floorMaterial,
    }))
  );
  const lights = norm.floors.flatMap((f) =>
    (f.deviceAnchors || [])
      .filter((a) => a.kind === 'light')
      .map((a) => ({
        id: a.id,
        name: a.name || a.id,
        room: a.roomId,
        type: a.subtype || 'ceiling',
        pos: a.position,
        y: a.elevation,
        rot: a.rotation ?? 0,
        level: f.id,
        outlet: false,
        capabilities: [...new Set([...(a.capabilities || []), 'brightness'])],
      }))
  );
  return {
    name: norm.name,
    levels,
    rooms,
    lights,
    furniture: norm.floors.flatMap((f) => f.furniture),
    bounds: norm.bounds,
    v1: norm,
  };
}

// A store belongs to one mounted plan. Demo presets are opt-in and local.
export function makeStore({ model, demo = false, initialBrightness }) {
  const listeners = new Set();
  const lights = Object.create(null);
  for (const lamp of model.lights) {
    const preset = demo ? initialBrightness?.get(lamp.id) : undefined;
    lights[lamp.id] = {
      available: demo, on: preset !== undefined, dimmable: demo,
      color: lamp.color ?? null, brightness: preset ?? 0.8, temp: 3000,
    };
  }
  function update(id, patch) {
    if (!lights[id]) return;
    Object.assign(lights[id], patch);
    for (const fn of listeners) fn({ type: 'light', id });
  }
  return {
    state: { lights, festive: false },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    update,
    simulate(id, percent) {
      if (!demo || !lights[id]) return;
      if (percent !== undefined && (!Number.isInteger(percent) || percent < 1 || percent > 100)) return;
      update(id, percent === undefined ? { on: !lights[id].on } : { on: true, brightness: percent / 100 });
    },
  };
}

// Filter first so a shared fixture remains accessible in each room.
// Keep all anchors in the model for state updates and 3D picking.
export function visibleLamps({ model, links, demo }, floor, room) {
  const seen = new Set();
  return model.lights.filter(lamp => {
    if (floor && lamp.level && lamp.level !== floor) return false;
    if (room && lamp.room !== room) return false;
    if (demo) return true;
    const entity = links.get(lamp.id);
    if (!entity || seen.has(entity)) return false;
    seen.add(entity);
    return true;
  });
}
