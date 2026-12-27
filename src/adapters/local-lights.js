// In-memory reference adapter for integration tests and offline prototypes.
// Only explicitly registered devices exist. There is no persistent state or I/O.
export function createLocalLights(entries) {
  const devices = new Map();
  const listeners = new Set();
  let online = true;
  for (const [key, state] of entries) devices.set(key, Object.freeze({ ...state }));

  function notify(key) {
    for (const fn of listeners) fn(key);
  }

  function publish(key, state) {
    if (!devices.has(key)) return false;
    devices.set(key, Object.freeze({ ...state }));
    notify(key);
    return true;
  }

  return {
    read(key) { return online ? devices.get(key) : undefined; },
    write(key, action) {
      const state = devices.get(key);
      if (!online || !state?.available || typeof action?.on !== 'boolean') return false;
      const { on, brightness } = action;
      if (brightness === undefined) return publish(key, { ...state, on });
      if (!on || !state.dimmable || !Number.isFinite(brightness) || brightness <= 0 || brightness > 1) return false;
      return publish(key, { ...state, on, brightness });
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    publish,
    setOnline(value) {
      if (online === Boolean(value)) return;
      online = Boolean(value);
      notify();
    },
  };
}
