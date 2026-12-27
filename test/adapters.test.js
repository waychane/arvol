import assert from 'node:assert/strict';
import test from 'node:test';
import { createLightController, prepareModel } from '../src/core/index.js';
import { bindLights, createHomeAssistantLights } from '../src/adapters/home-assistant.js';
import { createLocalLights } from '../src/adapters/local-lights.js';
import sample from '../examples/plans/apt_100m2.json' with { type: 'json' };

const model = prepareModel(sample);
const a = 'living.ceiling', b = 'master.ceiling', c = 'study.ceiling';
const key = 'light.first', relay = 'switch.second';
const state = (on, brightness) => ({
  state: on ? 'on' : 'off',
  attributes: { brightness, supported_color_modes: ['brightness'] },
});

test('local push and HA snapshots produce the same controls on one plan with different device keys', async t => {
  const calls = [];
  const hass = {
    states: { [key]: state(false, 255), [relay]: { state: 'on' } },
    callService: (...args) => { calls.push(args); },
  };
  const source = createLocalLights([
    ['one', { available: true, on: false, brightness: 1, dimmable: true }],
    ['two', { available: true, on: true, dimmable: false }],
  ]);
  const local = createLightController({ model, links: new Map([[a, 'one'], [b, 'one'], [c, 'two']]) }, source);
  const ha = createLightController(bindLights(model, { [a]: key, [b]: key, [c]: relay }),
    createHomeAssistantLights(() => hass));
  t.after(ha.dispose);
  t.after(local.dispose);
  const compare = () => {
    ha.sync();
    assert.deepEqual(ha.controls(), local.controls());
    assert.deepEqual(ha.controls(model.levels[0].id, 'master_bedroom'),
      local.controls(model.levels[0].id, 'master_bedroom'));
  };
  compare();
  for (const controller of [ha, local]) {
    assert.equal(await controller.send(b, 40), true);
    assert.equal(await controller.send(c, 40), false);
    assert.equal(await controller.send(c), true);
  }
  assert.equal(ha.store.state.lights[a].on, false);
  hass.states[key] = state(true, 102);
  hass.states[relay] = { state: 'off' };
  compare();
  assert.equal(ha.store.state.lights[a].brightness, 0.4);
  assert.equal(ha.store.state.lights[b].brightness, 0.4);

  hass.connected = false;
  source.setOnline(false);
  compare();
  for (const controller of [ha, local]) assert.equal(await controller.send(a), false);
  hass.connected = true;
  source.setOnline(true);
  compare();
  for (const controller of [ha, local]) assert.equal(await controller.send(a), true);
  hass.states[key] = state(false, 102);
  compare();
  assert.deepEqual(calls, [
    ['light', 'turn_on', { entity_id: key, brightness_pct: 40 }],
    ['switch', 'turn_off', { entity_id: relay }],
    ['light', 'turn_off', { entity_id: key }],
  ]);
});

test('HA rechecks the current connection, entity domain and dimming capability at dispatch', () => {
  const calls = [];
  let host = {
    connected: true, states: { [key]: state(true, 255), [relay]: state(true, 255), 'lock.test': state(true, 255) },
    callService: (...args) => { calls.push(args); },
  };
  const adapter = createHomeAssistantLights(() => host);
  assert.ok(adapter.read(key).dimmable);
  for (const invalid of [0, -1, NaN, Infinity, 1.01, '0.7', null]) {
    assert.equal(adapter.write(key, { on: true, brightness: invalid }), false);
  }
  assert.equal(adapter.write(relay, { on: true, brightness: 0.7 }), false);
  assert.equal(adapter.write(key, { on: false, brightness: 0.7 }), false);
  assert.equal(adapter.write('lock.test', { on: true }), false);
  assert.equal(adapter.write(key, { on: 'true' }), false);
  host = { ...host, connection: { connected: false } };
  assert.equal(adapter.write(key, { on: false }), false);
  assert.equal(adapter.read(key).available, false);
  assert.deepEqual(calls, []);
});
