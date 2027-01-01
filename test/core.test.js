import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSync } from 'esbuild';
import { makeStore, prepareModel, visibleLamps } from '../src/core/index.js';
import sample from '../examples/plans/apt_100m2.json' with { type: 'json' };

test('data and web entries build without any host, example, legacy or Node dependency', () => {
  for (const entry of ['index', 'web']) {
    const { metafile } = buildSync({
      entryPoints: ['src/core/' + entry + '.js'], platform: 'browser', format: 'esm',
      bundle: true, write: false, metafile: true, loader: { '.css': 'text' },
    });
    const data = /^src\/(core\/|model\/|importers\/json\.js$)/;
    const web = /^(node_modules\/three\/|src\/(renderer\/|(switchboard|console|dimmer|room-console)\.(js|css)$))/;
    for (const path of Object.keys(metafile.inputs)) {
      assert.ok(data.test(path) || (entry === 'web' && web.test(path)), entry + ' imports ' + path);
    }
    for (const output of Object.values(metafile.outputs)) assert.deepEqual(output.imports, []);
  }
});

test('the runtime accepts valid schema 1.0 data only and keeps device links out of its model', () => {
  for (const invalid of [undefined, null, {}, { rooms: [] }, { ...sample, floors: [] }]) {
    assert.throws(() => prepareModel(invalid), /Invalid v1 floor plan/);
  }
  const input = structuredClone(sample);
  const anchor = input.floors[0].deviceAnchors.find(item => item.kind === 'light');
  anchor.link = { id: 'light.example' };
  anchor.tuya = { deviceId: 'test' };
  input.bindings = { [anchor.id]: 'light.example' };
  const model = prepareModel(input);
  const clean = model.v1.floors[0].deviceAnchors.find(item => item.id === anchor.id);
  assert.equal(clean.link, undefined);
  assert.equal(clean.tuya, undefined);
  assert.equal(model.v1.bindings, undefined);
  assert.equal(input.bindings[anchor.id], 'light.example');
  assert.equal(anchor.link.id, 'light.example');
  assert.equal(model.lights.find(l => l.id === anchor.id).level, input.floors[0].id);
});

test('opaque device keys can be shared across rooms, and simulated state stays in its own store', () => {
  const model = prepareModel(sample);
  const [a, b] = ['living.ceiling', 'master.ceiling'];
  const device = 'fixture-01';
  const links = new Map([[a, device], [b, device]]);
  const live = makeStore({ model });
  const preview = makeStore({ model, demo: true });
  const floor = model.levels[0].id;
  assert.deepEqual(visibleLamps({ model, links }, floor).map(l => l.id), [a]);
  assert.deepEqual(visibleLamps({ model, links }, floor, 'master_bedroom').map(l => l.id), [b]);
  live.simulate(a, 60);
  preview.simulate(a, 60);
  preview.simulate(a, 101);
  assert.equal(preview.state.lights[a].brightness, 0.6);
  assert.equal(live.state.lights[a].on, false);
  assert.equal(live.state.lights[a].available, false);
});
