import assert from 'node:assert/strict';
import test from 'node:test';
import { validateFloorPlan, createLightController } from '../src/core/index.js';
import { validateAgainstJsonSchema } from '../src/model/schema-validator.js';
import { samplePlan, samples } from '../src/editor/samples.js';
import { prepare, fetchCardPlan } from '../src/lighting.js';

test('Southlight is a complete, standalone 72 m² example in both languages', () => {
  for (const chinese of [true, false]) {
    const plan = samplePlan('southlight', chinese);
    const schema = validateAgainstJsonSchema(plan);
    assert.equal(schema.valid, true, JSON.stringify(schema.errors));
    const { issues, stats, normalized } = validateFloorPlan(plan);
    assert.deepEqual(issues, []);
    assert.equal(stats.totalAreaM2, 72);
    assert.equal(stats.rooms, 8);
    assert.equal(stats.sharedWalls, 11);
    assert.equal(stats.openings, 10);
    assert.equal(stats.deviceAnchors, 7);
    const floor = normalized.floors[0];
    assert.equal(floor.walls.filter(w => w.kind === 'railing').length, 3);
    assert.equal(floor.walls.filter(w => w.kind === 'open').length, 4);
    assert.equal(floor.deviceAnchors[0].name, chinese ? '客厅主灯' : 'Lounge light');
    assert.equal(plan.name, chinese ? '南窗' : 'Southlight');
    assert.doesNotMatch(JSON.stringify(plan), /"(?:bindings|link|tuya|stream|suggestedHaEntityId|entity_id)"/);
    assert.ok(floor.furniture.every(item => item.type !== 'plant'));
  }
});

test('templates are independent copies and invalid IDs never silently load a different plan', () => {
  assert.deepEqual(samples.map(s => s.id), ['southlight', 'apt_50m2', 'apt_100m2', 'apt_160m2']);
  for (const { id } of samples) {
    const plan = samplePlan(id, true);
    assert.equal(plan.id, id);
    plan.floors[0].rooms[0].name = 'changed';
    assert.notEqual(samplePlan(id, true).floors[0].rooms[0].name, 'changed');
  }
  assert.throws(() => samplePlan('constructor'), /Unknown sample/);
  assert.throws(() => prepare({ sample: 'missing' }), /Unknown/);
});

test('sample mode never touches a device, even when a binding names one of its anchors', async () => {
  const data = prepare({ sample: 'southlight', bindings: { 'lounge.glow': 'light.real' } });
  assert.equal(data.links.size, 0);
  const session = createLightController(data, new Proxy({}, { get() { assert.fail('accessed live adapter'); } }));
  assert.equal(session.controls().filter(lamp => lamp.on).length, 3);
  assert.equal(await session.send('lounge.glow', 24), true);
  assert.equal(session.controls()[0].percent, 24);
  session.dispose();
  const second = createLightController(prepare({ sample: 'southlight' }));
  assert.equal(second.controls()[0].percent, 68);
  second.dispose();
});

test('a saved plan with the sample ID never inherits preview lights or fallback bindings', async () => {
  const config = { sample: 'southlight', plan_id: 'southlight', bindings: { 'lounge.glow': 'light.real' } };
  const { plan } = await fetchCardPlan({ callWS: async req => {
    assert.equal(req.target, 'published');
    return { source: 'published', plan: samplePlan('southlight', false), bindings: {} };
  } }, config);
  assert.equal(plan.demo, false);
  assert.equal(plan.links.size, 0);
  assert.equal(plan.initialBrightness, undefined);
  const inline = prepare({ ...config, plan: samplePlan('southlight', false) });
  assert.equal(inline.demo, false);
  assert.equal(inline.links.get('lounge.glow'), 'light.real');
});
