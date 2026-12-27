import assert from 'node:assert/strict';
import test from 'node:test';
import { suggestEntityBindings } from '../src/ai/ha-matching.js';
import { migrateLegacyToV1 } from '../src/model/migration.js';
import sample from '../examples/plans/apt_100m2.json' with { type: 'json' };
import { prepare, fetchCardPlan, readLamp, command, makeStore, visibleLamps } from '../src/lighting.js';

const desk = 'main.desk';
const entity = 'light.example';
const { links } = prepare({ bindings: { [desk]: entity, 'main.bed': 'switch.example' } });
function fixture() {
  const calls = [];
  const hass = {
    states: {
      [entity]: { state: 'off', attributes: { supported_color_modes: ['brightness'] } },
      'switch.example': { state: 'on' },
    },
    callService: async (...args) => { calls.push(args); },
  };
  return { hass, calls };
}

test('studio is isolated until explicitly mapped', async () => {
  const demo = prepare({});
  assert.ok(demo.demo);
  assert.equal(demo.model.lights.length, 6);
  const { hass, calls } = fixture();
  await command(hass, demo.links, desk);
  assert.deepEqual(calls, []);
});

test('custom plan, with ignored native links, stays in demo mode', () => {
  const plan = {
    rooms: [{ id: 'room', rect: [0, 0, 4, 3] }],
    lights: [{ id: 'lamp', type: 'ceiling', room: 'room', pos: [2, 1], link: { service: 'homeassistant', id: entity } }],
  };
  assert.ok(prepare({ plan }).demo);
  assert.equal(prepare({ plan, bindings: { lamp: entity } }).model.rooms.length, 1);
});

test('rejects invalid plans, mismatched ids and arbitrary domains', () => {
  assert.throws(() => prepare({ plan: { rooms: [] } }));
  assert.throws(() => prepare({ bindings: { missing: entity } }));
  for (const value of ['lock.front', 'script.action', 'light.*', 'light.a,light.b', null, ['light.one']]) {
    assert.throws(() => prepare({ bindings: { [desk]: value } }));
  }
});

test('only direct service targets and explicit actions, no optimistic changes', async () => {
  const { hass, calls } = fixture();
  await command(hass, links, desk);
  await command(hass, links, desk, 28);
  await command(hass, links, 'main.bed');
  await command(hass, links, 'main.bed', 80);
  await command(hass, links, desk, 101);
  assert.deepEqual(calls, [
    ['light', 'turn_on', { entity_id: entity }],
    ['light', 'turn_on', { entity_id: entity, brightness_pct: 28 }],
    ['switch', 'turn_off', { entity_id: 'switch.example' }],
  ]);
  assert.equal(hass.states[entity].state, 'off');
});

test('never sends commands for missing, unavailable, unbound or disconnected targets', async () => {
  const { hass, calls } = fixture();
  await command({ ...hass, connected: false }, links, desk);
  await command({ ...hass, connection: { connected: false } }, links, desk);
  await command(hass, links, 'unbound');
  for (const state of ['unknown','unavailable',null]) {
    hass.states[entity] = state && { state };
    await command(hass, links, desk);
  }
  assert.deepEqual(calls, []);
});

test('converts color and brightness, with independent stores per card', () => {
  const plan = prepare({ bindings: { [desk]: entity } });
  const a = makeStore(plan), b = makeStore(plan);
  const changes = [];
  const off = a.on(change => changes.push(change));
  const attributes = { brightness: 153, rgb_color: [9, 170, 254] };
  a.update(desk, readLamp({ state: 'on', attributes }));
  assert.equal(a.state.lights[desk].color, '#09aafe');
  assert.equal(a.state.lights[desk].brightness, 0.6);
  assert.equal(b.state.lights[desk].on, false);
  off();
  a.update(desk, readLamp({ state: 'on', attributes: { ...attributes, color_temp_kelvin: 2700, color_mode: 'color_temp' } }));
  assert.equal(a.state.lights[desk].color, null);
  assert.equal(a.state.lights[desk].temp, 2700);
  assert.deepEqual(changes, [{ type: 'light', id: desk }]);
});

test('the minimal demo preserves the floor plan and all six bindings without decorative plants', () => {
  const ids = ['main.ceiling', 'main.bed', 'main.desk', 'main.shelf', 'bath.ceiling', 'hall.ceiling'];
  const mapped = Object.fromEntries(ids.map((id, i) => [id, 'light.studio_' + i]));
  const { model, demo } = prepare({ bindings: mapped });
  assert.equal(demo, false);
  assert.deepEqual(model.lights.map(lamp => lamp.id), ids);
  assert.ok(!model.furniture.some(item => item.type === 'plant'));
  for (const [side, value] of Object.entries({ minX: 0, minZ: 0, maxX: 8.4, maxZ: 4.8 })) {
    assert.ok(Math.abs(model.bounds[side] - value) < 1e-8);
  }
  assert.ok(model.lights.every(lamp => lamp.capabilities.includes('brightness')));
});

test('custom plans can dim a lamp without embedded capability metadata', () => {
  const plan = {
    rooms: [{ id: 'office', rect: [0, 0, 4, 3] }],
    lights: [{ id: 'lamp', type: 'pendant', room: 'office', pos: [2, 1] }],
  };
  const { model, builtin } = prepare({ plan, bindings: { lamp: entity } });
  assert.equal(builtin, false);
  assert.ok(model.lights[0].capabilities.includes('brightness'));
  assert.equal(model.furniture.length, 0);
  assert.equal(plan.lights[0].capabilities, undefined);
});

test('a shared light counts once but remains available in each room and floor', () => {
  const lights = [
    { id: 'a', room: 'one', level: 'lower' },
    { id: 'b', room: 'two', level: 'lower' },
    { id: 'c', room: 'three', level: 'upper' },
    { id: 'd', room: 'two', level: 'lower' },
  ];
  const plan = { model: { lights }, links: new Map(lights.slice(0, 3).map(l => [l.id, entity])) };
  assert.deepEqual(visibleLamps(plan, 'lower'), [lights[0]]);
  assert.deepEqual(visibleLamps(plan, 'lower', 'two'), [lights[1]]);
  assert.deepEqual(visibleLamps(plan, 'upper'), [lights[2]]);
  assert.equal(visibleLamps({ ...plan, demo: true }, 'lower').length, 3);
});

test('saved bindings follow the current revision without activating demo lights', async () => {
  const bindings = { old: 'light.old', [desk]: entity };
  const current = prepare({ bindings }, { saved: true });
  assert.equal(current.hasStaleBindings, true);
  assert.deepEqual([...current.links], [[desk, entity]]);
  assert.equal(bindings.old, 'light.old');
  assert.throws(() => prepare({ bindings }), /Unknown lamp/);
  assert.throws(() => prepare({ bindings: { [desk]: 'lock.front' } }, { saved: true }));
  const stale = prepare({ bindings: { old: 'light.old' } }, { saved: true });
  assert.equal(stale.demo, false);
  assert.deepEqual(visibleLamps(stale), []);
  const { hass, calls } = fixture();
  await command(hass, stale.links, desk);
  assert.deepEqual(calls, []);
});

test('remote cards require explicit draft preview and never substitute drafts on error', async () => {
  const config = { plan_id: 'house' };
  const calls = [];
  const draft = { source: 'draft', bindings: {}, plan: { rooms: [{ id: 'room', rect: [0, 0, 4, 3] }] } };
  const hass = { callWS: async query => {
    calls.push(query.target);
    if (query.target === 'published') throw Error('not found');
    return draft;
  } };
  await assert.rejects(fetchCardPlan(hass, config), /not found/);
  assert.deepEqual(calls, ['published']);
  const preview = await fetchCardPlan(hass, { ...config, show_draft: true });
  assert.equal(preview.source, 'draft');
  assert.deepEqual(calls, ['published', 'auto']);
  await assert.rejects(fetchCardPlan({ callWS: async () => draft }, config), /Missing published/);
  await assert.rejects(fetchCardPlan(hass, { ...config, show_draft: 'false' }), /not found/);
  await assert.rejects(fetchCardPlan({ callWS: async () => ({
    ...draft, source: 'published', bindings: undefined,
  }) }, config), /Missing floor plan bindings/);
  const { plan } = await fetchCardPlan({ callWS: async () => ({
    ...draft, source: 'published', bindings: {}, hasStaleBindings: true,
  }) }, config);
  assert.equal(plan.demo, false);
  assert.equal(plan.hasStaleBindings, true);
});

test('migrated schema 1.0 plans require separate, validated device bindings', () => {
  const v1 = migrateLegacyToV1({
    rooms: [{ id: 'main', rect: [0, 0, 5, 4] }],
    lights: [{ id: 'main.ceiling', room: 'main', pos: [2, 2] }],
  });
  // prepare() works directly on schemaVersion 1.0 plans and validates bindings strictly
  const prepDemo = prepare({ plan: v1 });
  assert.equal(prepDemo.isV1, true);
  assert.equal(prepDemo.demo, true);
  assert.equal(prepDemo.model.lights.length, 1);

  const prepBound = prepare({ plan: v1, bindings: { 'main.ceiling': 'light.studio_main' } });
  assert.equal(prepBound.demo, false);
  assert.throws(() => prepare({ plan: v1, bindings: { 'main.ceiling': 'lock.front_door' } }));
});

test('bilingual CN/EN Home Assistant area and entity matcher suggests accurate bindings without auto-activating', () => {
  const plan = structuredClone(sample);
  const haContext = {
    floors: [{ floor_id: 'gf', name: 'Ground Floor', level: 0 }],
    areas: [
      { area_id: 'master_br', name: 'Master Bedroom', aliases: ['主人房'] },
      { area_id: 'living', name: 'Living Room' },
      { area_id: 'kitchen_area', name: '厨房' },
    ],
    entities: [
      { entity_id: 'light.master_ceiling', domain: 'light', name: '主卧吸顶灯', area_id: 'master_br' },
      { entity_id: 'climate.master_ac', domain: 'climate', name: '主卧空调', area_id: 'master_br' },
      { entity_id: 'light.living_pendant', domain: 'light', name: '客厅主灯', area_id: 'living' },
    ],
  };
  const out = suggestEntityBindings(plan, haContext);
  const masterMatch = out.roomMatches.find((r) => r.roomId === 'master_bedroom');
  assert.equal(masterMatch.suggestedHaAreaId, 'master_br');
  assert.ok(masterMatch.confidence >= 0.8);

  const masterLight = out.entitySuggestions.find((e) => e.entityId === 'light.master_ceiling');
  assert.equal(masterLight.anchorId, 'master.ceiling');
  assert.equal(masterLight.requiresConfirmation, true);

  const masterAc = out.entitySuggestions.find((e) => e.entityId === 'climate.master_ac');
  assert.equal(masterAc.status, 'suggested_default_position');
  assert.ok(Array.isArray(masterAc.suggestedPosition));
});

test('the Studio preset never lights up matching IDs in custom or saved homes', async () => {
  const studio = prepare({});
  assert.equal(makeStore(studio).state.lights['main.ceiling'].brightness, 0.85);
  assert.equal(makeStore(studio).state.lights['main.ceiling'].on, true);
  const custom = {
    rooms: [{ id: 'main', rect: [0, 0, 5, 4] }],
    lights: [{ id: 'main.ceiling', room: 'main', type: 'ceiling', pos: [2, 2], link: { id: entity, service: 'homeassistant' } }],
  };
  for (const plan of [custom, migrateLegacyToV1(custom)]) {
    const inline = prepare({ plan });
    assert.equal(inline.demo, true);
    assert.equal(inline.links.size, 0);
    assert.equal(makeStore(inline).state.lights['main.ceiling'].on, false);
    for (const source of ['draft', 'published']) {
      const { hass, calls } = fixture();
      hass.callWS = async () => ({ plan, source, bindings: {} });
      const { plan: saved } = await fetchCardPlan(hass, {
        plan_id: 'home', show_draft: true, bindings: { 'main.ceiling': entity },
      });
      assert.equal(saved.demo, false);
      assert.deepEqual(visibleLamps(saved), []);
      await command(hass, saved.links, 'main.ceiling');
      assert.deepEqual(calls, []);
    }
  }
});

test('the HA adapter rejects out-of-domain targets at dispatch, even for a manually supplied map', async () => {
  const { hass, calls } = fixture();
  hass.states['lock.door'] = { state: 'on' };
  for (const value of ['lock.door', null, 3]) {
    await command(hass, new Map([[desk, value]]), desk);
  }
  assert.deepEqual(calls, []);
  assert.equal(readLamp(hass.states[entity], 'switch.example').dimmable, false);
});
