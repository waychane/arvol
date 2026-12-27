import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { CorrectionController } from '../src/editor/correction.js';
import { parsePlanJSON, exportPlanJSON, prepareModel, createLightController } from '../src/core/index.js';
import { parsePlanYAML, exportPlanYAML } from '../src/importers/yaml.js';
import { validateAgainstJsonSchema } from '../src/model/schema-validator.js';
import { prepare, fetchCardPlan } from '../src/lighting.js';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const studio = read('vendor/house-control/web/public/plans/studio.json');

test('classic cutaway migrates without shrinking doors, replacing the six lamps or claiming calibration', () => {
  const classic = prepare({});
  const { plan, validation } = parsePlanJSON(studio);
  assert.deepEqual(validation.errors, []);
  assert.equal(validateAgainstJsonSchema(plan).valid, true);
  assert.equal(plan.metadata.scaleCalibrated, false);
  assert.equal(plan.metadata.estimatedDimensions, true);
  const floor = plan.floors[0];
  assert.equal(floor.height, 2.7);
  assert.equal(floor.openings.length, 4);
  assert.deepEqual(floor.openings.map(o => o.sillHeight + o.height), [2.1, 2.1, 2.1, 2.1]);
  const migrated = prepareModel(plan);
  assert.deepEqual(migrated.lights.map(l => l.id), classic.model.lights.map(l => l.id));
  assert.deepEqual(migrated.rooms.map(r => r.id), classic.model.rooms.map(r => r.id));
  assert.deepEqual(parsePlanJSON(exportPlanJSON(plan)).plan, plan);
});

test('migration respects exterior windows, measured plans and genuinely oversized openings', () => {
  const legacy = JSON.parse(studio);
  legacy.metadata = { scaleCalibrated: true, estimatedDimensions: false };
  legacy.openings = legacy.openings.filter(o => o.type === 'window');
  const { plan } = parsePlanJSON(JSON.stringify(legacy));
  assert.equal(plan.floors[0].interiorWallHeight, 1.25);
  assert.equal(plan.metadata.scaleCalibrated, true);
  assert.equal(plan.metadata.estimatedDimensions, false);
  legacy.openings.push({ type: 'door', from: [6.2, 3.2], to: [6.2, 4.1], head: 3.3 });
  const invalid = parsePlanJSON(JSON.stringify(legacy));
  assert.ok(invalid.validation.errors.some(e => e.code === 'OPENING_EXCEEDS_WALL_HEIGHT'));
  assert.equal(invalid.plan.floors[0].openings.at(-1).height, 3.3);
  assert.ok((invalid.plan.floors[0].interiorWallHeight ?? 2.7) <= 2.7);
});

test('Studio edits survive YAML, core JSON, inline cards and published cards for every bundled plan', async () => {
  for (const id of ['southlight', 'apt_50m2', 'apt_100m2', 'apt_160m2']) {
    const { plan } = parsePlanJSON(read('examples/plans/' + id + '.json'));
    const editor = new CorrectionController(plan);
    const room = plan.floors[0].rooms[0];
    editor.renameRoom(room.id, '客厅 · Living');
    assert.notEqual(room.name, '客厅 · Living');
    const edited = parsePlanYAML(exportPlanYAML(editor.plan));
    assert.equal(edited.validation.valid, true, id);
    const doc = parsePlanJSON(exportPlanJSON(edited.plan)).plan;
    assert.deepEqual(doc, editor.plan, id);
    const model = prepareModel(doc);
    assert.equal(model.rooms[0].name, '客厅 · Living');
    const bindings = { [model.lights[0].id]: 'light.mock' };
    const inline = prepare({ plan: doc, bindings });
    const saved = await fetchCardPlan({
      callWS: async req => {
        assert.equal(req.target, 'published');
        return { source: 'published', plan: doc, bindings };
      },
    }, { plan_id: id });
    assert.deepEqual(inline.model, model);
    assert.deepEqual(saved.plan.model, model);
    const session = createLightController(saved.plan, { read: () => undefined });
    assert.deepEqual(session.controls().map(lamp => lamp.id), [model.lights[0].id]);
    assert.equal(await session.send(model.lights[0].id), false);
    session.dispose();
  }
});
