import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDevices, identifyDevice } from '../src/editor/light-devices.js';

function fixture() {
  const id = 'light.desk_2', button = 'button.find_desk';
  const ctx = {
    areas: [{ area_id: 'study', name: 'Study' }],
    entities: [
      { entity_id: 'light.desk_10', domain: 'light', auto_match: false },
      { entity_id: id, domain: 'light', area_id: 'study', name: 'Desk', identify_entity_id: button, available: true },
      { entity_id: 'switch.fan', domain: 'switch' },
    ],
  };
  const requests = [], commands = [];
  const hass = {
    user: { id: 'user', is_admin: true }, connection: { connected: true },
    states: {
      [id]: { state: 'on', attributes: { friendly_name: 'Reading', brightness: 160 } },
      [button]: { state: 'unknown', attributes: { device_class: 'identify' } },
      'light.hidden': { state: 'on' },
    },
    async callWS(request) { requests.push(request); return structuredClone(ctx); },
    async callService(...args) { commands.push(args); },
  };
  return { ctx, id, button, hass, requests, commands };
}

test('Device list combines the visible registry with live light states and areas, with no service calls', () => {
  const { ctx, id, button, hass, requests, commands } = fixture();
  assert.deepEqual(buildDevices(hass, ctx), [
    { id, name: 'Reading', identify: button, offline: false, on: true, brightness: 160,
      areaId: 'study', area: 'Study', special: false },
    { id: 'light.desk_10', name: 'light.desk_10', identify: '', offline: true, on: false, brightness: null,
      areaId: '', area: '', special: true },
  ]);
  hass.states[id] = { state: 'unavailable' };
  const [row] = buildDevices(hass, ctx);
  assert.equal(row.name, 'Desk');
  assert.ok(row.offline && !row.identify && !row.on);
  hass.states[id].state = 'off';
  assert.equal(buildDevices(hass, ctx)[0].offline, false);
  assert.deepEqual(buildDevices(hass, null), []);
  assert.equal(commands.length + requests.length, 0);
});

test('Only one pending identification per HA connection, using the freshly verified button exactly once', async () => {
  const { ctx, id, button, hass, requests, commands } = fixture();
  const first = identifyDevice(hass, ctx, id);
  assert.deepEqual(commands, []);
  await assert.rejects(identifyDevice({ ...hass }, ctx, id), { code: 'BUSY' });
  await first;
  assert.deepEqual(requests, [{ type: 'house_control/ha_context' }]);
  assert.deepEqual(commands, [['button', 'press', { entity_id: button }]]);
});

test('Deny missing permission, ambiguity, offline and invalid Identify targets without sending a request', async () => {
  for (const [change, code] of [
    [({ hass }) => { hass.user.is_admin = false; }, 'FORBIDDEN'],
    [({ hass }) => { delete hass.user; }, 'FORBIDDEN'],
    [({ hass }) => { hass.connected = false; }, 'STALE'],
    [({ ctx, button }) => { ctx.entities[0].identify_entity_id = button; }],
    [({ ctx }) => { ctx.entities.push({ ...ctx.entities[1] }); }],
    [({ hass, button }) => { hass.states[button].attributes.device_class = 'restart'; }],
    [({ hass, button }) => { hass.states[button].state = 'unavailable'; }],
    [({ hass, id }) => { hass.states[id].state = 'unknown'; }],
  ]) {
    const f = fixture();
    change(f);
    await assert.rejects(identifyDevice(f.hass, f.ctx, f.id), { code: code || 'UNAVAILABLE' });
    assert.equal(f.commands.length + f.requests.length, 0);
  }
});

test('A changed registry or session during the refresh cannot trigger Identify', async () => {
  for (const change of [
    fresh => { fresh.entities[1].available = false; },
    fresh => { fresh.entities.splice(1, 1); },
    (fresh, f) => {
      fresh.entities[1].identify_entity_id = 'button.other';
      f.hass.states['button.other'] = f.hass.states[f.button];
    },
    (_, f) => { f.live = null; },
    (_, f) => { f.live = { ...f.hass, states: {} }; },
    (_, f) => { f.hass.connection = {}; },
    (_, f) => { f.hass.user.id = 'other'; },
    (_, f) => { f.hass.user.is_admin = false; },
  ]) {
    const f = fixture();
    f.live = f.hass;
    const fresh = structuredClone(f.ctx);
    f.hass.callWS = async () => { change(fresh, f); return fresh; };
    await assert.rejects(identifyDevice(f.hass, f.ctx, f.id, () => f.live), { code: /^(STALE|FORBIDDEN)$/ });
    assert.deepEqual(f.commands, []);
  }
});

test('A failed Identify is never retried or replaced with a power command', async () => {
  const { ctx, id, button, hass, commands } = fixture();
  const press = hass.callService;
  hass.callService = async (...args) => { await press(...args); throw Error('timeout'); };
  await assert.rejects(identifyDevice(hass, ctx, id), { code: 'FAILED' });
  assert.deepEqual(commands, [['button', 'press', { entity_id: button }]]);
  hass.callService = press;
  await identifyDevice(hass, ctx, id);
  assert.equal(commands.length, 2);
});
