// A circuit has one state and one command target, but can have a different
// anchor in each room. Keep device keys private to the controller.
const sameLight = (a, b) => a.available && b.available && a.on === b.on &&
  a.dimmable === b.dimmable && (!a.on || (a.brightness === b.brightness && a.brightnessKnown === b.brightnessKnown));
const percentOf = light => Math.max(1, Math.round(light.brightness * 100));

function powerOrLevel(state, action, percent) {
  if (action === 'level') {
    if (!state.on || !state.dimmable || (state.brightnessKnown !== false && percentOf(state) === percent)) return;
    return { on: true, brightness: percent / 100 };
  }
  const on = action === 'on';
  if (state.on !== on) return { on };
}

function restore({ on, dimmable, brightness, brightnessKnown }) {
  // Do not send the renderer's 100% fallback to a real device.
  return on && dimmable && brightnessKnown !== false && brightness > 0 ? { on, brightness } : { on };
}

export function createRoomControls({ model, demo, links, pending, control, disposed, read, write, onChange }) {
  const home = new Map(), anchors = new Map(), members = new Map();
  const rooms = new Map((model.rooms || []).map(room => [room.id, new Map()]));
  for (const lamp of model.lights) {
    const key = demo ? lamp.id : links.get(lamp.id);
    if (!key) continue;
    anchors.set(lamp.id, lamp);
    if (!home.has(key)) home.set(key, lamp);
    const lamps = rooms.get(lamp.room);
    if (lamps && !lamps.has(key)) lamps.set(key, lamp);
    if (!members.has(key)) members.set(key, new Set());
    members.get(key).add(lamp.room);
  }

  function sharedRooms(key, room, names) {
    return [...members.get(key)].filter(id => id !== room).map(id => names.get(id) || id);
  }

  function roomNames() {
    return new Map((model.rooms || []).map(room => [room.id, room.name]));
  }

  let busy = false;
  let confirmation;
  let history = new Map();

  function clear() {
    confirmation = undefined;
    history.clear();
  }

  // A service response alone never enables undo. Wait for an observed state
  // matching this request, then invalidate it on any intervening power or
  // brightness change, even when the device subsequently returns to that state.
  function observe(key, state) {
    const previous = history.get(key);
    if (!previous || previous.stale) return;
    const { action, after } = previous;
    if (after) {
      if (!sameLight(after, state)) previous.stale = true;
    } else if (!state.available || Date.now() > previous.deadline) {
      previous.stale = true;
    } else if (action.on === state.on &&
      (action.brightness === undefined || (state.brightnessKnown !== false && percentOf(state) === percentOf(action)))) {
      previous.after = { ...state };
    }
  }

  function groups(floorId, locked = false) {
    const disabled = locked || disposed() || busy || pending.size > 0;
    // A language change can swap the sample labels in place. The circuit
    // index remains tied to the original bindings for this controller.
    const labels = new Map(model.lights.map(lamp => [lamp.id, lamp]));
    const names = roomNames();
    const list = lamps => Array.from(lamps, ([key, lamp]) => ({
      ...control(labels.get(lamp.id) || lamp, disabled), roomId: lamp.room, sharedRooms: sharedRooms(key, lamp.room, names),
    }));
    return {
      lights: list(home),
      rooms: (model.rooms || []).filter(room => !floorId || room.level === floorId)
        .map(room => ({ id: room.id, name: room.name || room.id, lights: list(rooms.get(room.id) || []) })),
      canUndo: !disabled && [...history.values()].some(item => item.after && !item.stale),
      busy: disabled,
    };
  }

  async function groupAction(intent = {}) {
    const { action, roomId, id, percent, confirmed } = intent;
    const result = { changed: 0, failed: 0, skipped: 0, sharedRooms: [] };
    if (disposed() || busy || pending.size || !['on', 'off', 'level', 'undo'].includes(action)) return result;
    if (action === 'level' && (!Number.isInteger(percent) || percent < 1 || percent > 100)) return result;
    // Invalid selectors must never widen the request to a whole-home action.
    if ((roomId != null && typeof roomId !== 'string') || (id != null && typeof id !== 'string')) return result;
    const undo = action === 'undo';
    const lamp = anchors.get(id);
    if (id && (!lamp || (roomId && lamp.room !== roomId))) return result;
    if (roomId && !rooms.has(roomId)) return result;
    const tasks = [];
    const shared = new Set();
    if (undo) {
      if (id || roomId) return result;
      for (const [key, previous] of history) {
        const current = read(previous.id, key);
        if (!previous.after || previous.stale || !sameLight(previous.after, current)) {
          result.skipped++;
          continue;
        }
        tasks.push({ key, id: previous.id, before: current, action: restore(previous.before) });
      }
    } else {
      const targets = id ? [[demo ? id : links.get(id), lamp]] : roomId ? rooms.get(roomId) : home;
      const names = roomNames();
      for (const [key, anchor] of targets) {
        const before = read(anchor.id, key);
        if (!before.available) { result.skipped++; continue; }
        const command = powerOrLevel(before, action, percent);
        if (!command) continue;
        tasks.push({ key, id: anchor.id, before, action: command });
        if (roomId || id) for (const name of sharedRooms(key, anchor.room, names)) shared.add(name);
      }
    }

    // Confirm the entire set before sending even an unshared part of a room
    // request. A second tap cannot silently add a newly available circuit.
    const signature = shared.size && JSON.stringify([action, roomId, id, percent, tasks.map(task => task.id)]);
    const approved = confirmed === true && signature && signature === confirmation;
    confirmation = undefined;
    if (shared.size && !approved) {
      confirmation = signature;
      result.sharedRooms = [...shared];
      return result;
    }
    if (confirmed === true && !approved) return result;
    if (!tasks.length || disposed()) return result;

    const previousHistory = history;
    history = new Map();
    busy = true;
    for (const task of tasks) pending.add(task.key);
    let cursor = 0;
    async function worker() {
      while (cursor < tasks.length) {
        const task = tasks[cursor++];
        const { key, id, before, action } = task;
        try {
          if (disposed() || !sameLight(before, read(id, key))) {
            result.skipped++;
            continue;
          }
          // Register before writing to catch synchronous subscription updates.
          if (!undo && (action.brightness === undefined || before.brightnessKnown !== false)) {
            history.set(key, { ...task, deadline: Date.now() + 30000 });
          }
          const accepted = await write(key, action) !== false;
          if (!accepted) {
            history.delete(key);
            result.failed++;
            continue;
          }
          if (!disposed()) observe(key, read(id, key));
          result.changed++;
        } catch {
          history.delete(key);
          result.failed++;
        }
      }
    }
    try {
      onChange();
      // Bound concurrent work on large plans. Recheck queued targets after
      // every await so a disposed controller cannot issue further commands.
      await Promise.all(Array.from({ length: Math.min(4, tasks.length) }, worker));
      return result;
    } finally {
      busy = false;
      for (const task of tasks) pending.delete(task.key);
      if (!disposed()) {
        if (!result.changed) history = previousHistory;
        onChange();
      }
    }
  }

  return { groups, groupAction, clear, observe, get busy() { return busy; } };
}
