import assert from 'node:assert/strict';
import test from 'node:test';
import { createLightController } from '../src/core/index.js';
import { bindLights, createHomeAssistantLights } from '../src/adapters/home-assistant.js';
import { prepare } from '../src/lighting.js';

const model = {
  rooms: [
    { id: 'a', level: 'ground', name: 'First' }, { id: 'b', level: 'ground', name: 'Second' },
    { id: 'c', level: 'upper', name: 'Third' }, { id: 'd', level: 'upper', name: 'Empty' },
  ],
  lights: [
    ['a1', 'a'], ['a2', 'a'], ['a3', 'a'], ['a4', 'a'], ['b1', 'b'], ['b2', 'b'],
    ['c1', 'c'], ['c2', 'c'], ['unlinked', 'd'],
  ].map(([id, room]) => ({ id, room, name: 'Light ' + id, level: 'ab'.includes(room) ? 'ground' : 'upper' })),
};
const bindings = {
  a1: 'light.shared', a2: 'light.shared', b1: 'light.shared',
  a3: 'light.main', a4: 'light.dark', b2: 'switch.relay',
  c1: 'light.upper', c2: 'light.offline', removed: 'light.orphan',
};
const state = (state, brightness = 255) => ({ state, attributes: { brightness, supported_color_modes: ['brightness'] } });

function setup(t) {
  const writes = [];
  const hass = {
    states: {
      'light.shared': state('on', 102), 'light.main': state('on', 153), 'light.dark': state('off'),
      'switch.relay': state('on'), 'light.upper': state('on'), 'light.offline': state('unavailable'),
      'light.orphan': state('on'),
    },
    callService(domain, service, payload) {
      writes.push([domain, service, payload]);
      const light = hass.states[payload.entity_id];
      light.state = service === 'turn_on' ? 'on' : 'off';
      if (payload.brightness_pct) light.attributes.brightness = Math.round(payload.brightness_pct * 255 / 100);
    },
  };
  let locked = false;
  const controller = createLightController(bindLights(model, bindings, { saved: true }),
    createHomeAssistantLights(() => hass, () => !locked));
  t.after(controller.dispose);
  return { hass, writes, ...controller, lock: () => { locked = true; } };
}

test('group counts are per circuit across floors and per room using the local anchor', t => {
  const { groups } = setup(t);
  const home = groups('ground');
  assert.deepEqual(home.lights.map(l => l.id), ['a1', 'a3', 'a4', 'b2', 'c1', 'c2']);
  assert.deepEqual(home.rooms.map(r => r.lights.map(l => l.id)), [['a1', 'a3', 'a4'], ['b1', 'b2']]);
  assert.deepEqual(home.rooms[1].lights[0].sharedRooms, ['First']);
  assert.deepEqual(home.lights[0].sharedRooms, ['Second']);
  assert.equal(home.lights.find(l => l.id === 'b2').dimmable, false);
  assert.equal(home.lights.at(-1).available, false);
  assert.deepEqual(groups('upper').rooms.map(r => r.lights.length), [2, 0]);
  assert.ok(groups('ground', true).lights.every(l => l.busy));
  assert.equal(createLightController(bindLights(model, {}, { saved: true })).groups().lights.length, 0);
});

test('room and single shared commands request confirmation before all writes, including non-shared ones', async t => {
  const { groupAction, writes, groups, hass } = setup(t);
  const room = { roomId: 'a', action: 'off' };
  assert.deepEqual((await groupAction(room)).sharedRooms, ['Second']);
  assert.deepEqual((await groupAction({ id: 'b1', action: 'off' })).sharedRooms, ['First']);
  assert.equal(groups().canUndo, false);
  assert.deepEqual(writes, []);
  assert.equal((await groupAction({ ...room, confirmed: true })).changed, 0);
  hass.states['light.dark'] = state('on');
  assert.deepEqual((await groupAction({ ...room, confirmed: true })).sharedRooms, ['Second']);
  assert.deepEqual(writes, []);
  assert.equal((await groupAction({ ...room, confirmed: true })).changed, 3);
  assert.deepEqual(writes.map(([, , p]) => p.entity_id), ['light.shared', 'light.main', 'light.dark']);
  assert.ok(writes.every(([domain, method]) => domain === 'light' && method === 'turn_off'));
  assert.equal(groups('ground').rooms[1].lights[0].on, false);
  assert.equal((await groupAction({ roomId: 'b', action: 'off' })).changed, 1);
  assert.deepEqual(writes.at(-1), ['switch', 'turn_off', { entity_id: 'switch.relay' }]);
});

test('home dimming skips unlit, offline and binary lights and undo restores individual levels', async t => {
  const { groupAction, groups, writes } = setup(t);
  const initial = groups();
  assert.deepEqual(await groupAction({ action: 'level', percent: 25 }),
    { changed: 3, failed: 0, skipped: 1, sharedRooms: [] });
  assert.deepEqual(writes, ['light.shared', 'light.main', 'light.upper'].map(entity_id =>
    ['light', 'turn_on', { entity_id, brightness_pct: 25 }]));
  assert.equal(groups().canUndo, true);
  assert.equal((await groupAction({ action: 'undo' })).changed, 3);
  assert.deepEqual(groups(), initial);
  assert.equal((await groupAction({ action: 'undo' })).changed, 0);
  assert.equal((await groupAction({ action: 'off' })).changed, 4);
  assert.equal((await groupAction({ action: 'undo' })).changed, 4);
  assert.deepEqual(writes.at(-2), ['switch', 'turn_on', { entity_id: 'switch.relay' }]);
  assert.deepEqual(groups(), initial);
});

test('a confirmation cannot trigger a replacement controller with a newly unshared circuit', async t => {
  const request = { action: 'off', roomId: 'a' };
  const original = setup(t);
  assert.deepEqual((await original.groupAction(request)).sharedRooms, ['Second']);
  original.dispose();
  const replacement = setup(t);
  replacement.hass.states['light.shared'] = state('off');
  assert.equal((await replacement.groupAction({ ...request, confirmed: true })).changed, 0);
  assert.deepEqual(replacement.writes, []);
});

test('acknowledgment is not state, and external changes or disconnects invalidate undo', async t => {
  const { groupAction, groups, hass, writes, sync } = setup(t);
  hass.callService = (...args) => { writes.push(args); };
  await groupAction({ action: 'level', percent: 25 });
  assert.equal(groups().lights[0].percent, 40);
  assert.equal(groups().canUndo, false);
  for (const key of ['light.shared', 'light.main', 'light.upper']) hass.states[key] = state('on', 64);
  sync();
  assert.equal(groups().canUndo, true);
  hass.states['light.shared'] = state('on', 110);
  hass.states['light.main'] = state('unavailable');
  sync();
  hass.states['light.shared'] = state('on', 64);
  sync();
  assert.deepEqual(await groupAction({ action: 'undo' }), { changed: 1, failed: 0, skipped: 2, sharedRooms: [] });
  assert.deepEqual(writes.at(-1), ['light', 'turn_on', { entity_id: 'light.upper', brightness_pct: 100 }]);
  hass.connected = false;
  assert.equal((await groupAction({ action: 'on' })).changed, 0);
  assert.ok(groups().lights.every(l => !l.available));
});

test('failed requests are isolated, and only accepted changes are eligible for undo', async t => {
  const { groupAction, hass, writes } = setup(t);
  const send = hass.callService;
  hass.callService = (domain, service, payload) => {
    if (payload.entity_id === 'light.main') throw Error('denied');
    if (payload.entity_id === 'switch.relay') return false;
    return send(domain, service, payload);
  };
  assert.deepEqual(await groupAction({ action: 'off' }), { changed: 2, failed: 2, skipped: 1, sharedRooms: [] });
  assert.equal((await groupAction({ action: 'undo' })).changed, 2);
  assert.deepEqual(writes.map(([, , p]) => p.entity_id), ['light.shared', 'light.upper', 'light.shared', 'light.upper']);
});

test('a missing level never restores the display fallback as an explicit brightness', async t => {
  const { hass, groupAction, groups, writes } = setup(t);
  delete hass.states['light.main'].attributes.brightness;
  await groupAction({ id: 'a3', action: 'off' });
  await groupAction({ action: 'undo' });
  assert.deepEqual(writes.at(-1), ['light', 'turn_on', { entity_id: 'light.main' }]);
  await groupAction({ id: 'a3', action: 'level', percent: 30 });
  assert.equal(groups().canUndo, false);
});

test('overlapping gestures are blocked and late queued writes stop on disposal or binding reload', async t => {
  for (const stop of ['lock', 'dispose']) {
    const ctrl = setup(t);
    const { groupAction, groups, hass, writes, send } = ctrl;
    hass.states['light.dark'] = state('on');
    const gate = Promise.withResolvers();
    hass.callService = (...args) => { writes.push(args); return gate.promise; };
    const first = groupAction({ action: 'off' });
    assert.equal(groups().busy, true);
    assert.equal((await groupAction({ action: 'off' })).changed, 0);
    assert.equal(await send('a2'), false);
    assert.equal(writes.length, 4);
    ctrl[stop]();
    gate.resolve();
    const result = await first;
    assert.equal(result.changed, 4);
    assert.equal(result.failed + result.skipped, 2);
    assert.equal(writes.length, 4);
  }
});

test('unknown selectors and malformed levels never widen a gesture to the whole home', async t => {
  const { groupAction, writes } = setup(t);
  for (const fields of [{ id: 'missing' }, { id: 'unlinked' }, { roomId: 'missing' }, { id: false },
    { roomId: 0 }, { roomId: 'a', id: 'c1' }, { action: 'toggle' }]) {
    assert.equal((await groupAction({ action: 'off', ...fields })).changed, 0);
  }
  for (const percent of [0, 101, 4.2, -1, '60', Infinity, NaN]) {
    assert.equal((await groupAction({ action: 'level', percent })).changed, 0);
  }
  assert.deepEqual(writes, []);
});

test('sample group actions and language changes preserve local state without touching any adapter', async t => {
  const data = prepare({ sample: 'southlight' }, { chinese: true });
  const calls = [];
  const controller = createLightController(data, new Proxy({}, { get(_, key) { calls.push(key); } }));
  t.after(controller.dispose);
  const { groupAction, groups } = controller;
  const lamp = groups().lights[0];
  assert.equal((await groupAction({ roomId: lamp.roomId, action: 'off' })).changed, 1);
  Object.assign(data.model, prepare({ sample: 'southlight' }, { chinese: false }).model);
  assert.equal(groups().lights[0].name, 'Lounge light');
  assert.equal(groups().rooms.find(room => room.id === lamp.roomId).lights[0].name, 'Lounge light');
  assert.equal(groups().lights[0].on, false);
  assert.equal((await groupAction({ action: 'undo' })).changed, 1);
  assert.equal(groups().lights[0].percent, lamp.percent);
  assert.deepEqual(calls, []);
});
