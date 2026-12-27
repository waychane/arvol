import assert from 'node:assert/strict';
import test from 'node:test';
import { createLightController, prepareModel } from '../src/core/index.js';
import { createLocalLights } from '../src/adapters/local-lights.js';
import sample from '../examples/plans/apt_100m2.json' with { type: 'json' };

const model = prepareModel(sample);
const a = 'living.ceiling', b = 'master.ceiling', c = 'study.ceiling';
const target = 'lamp:01', relay = 'relay:02';
const links = new Map([[a, target], [b, target], [c, relay]]);
const bulb = { available: true, on: false, dimmable: true, brightness: 0.75 };
const plug = { available: true, on: true, dimmable: false };
const local = () => createLocalLights([[target, bulb], [relay, plug]]);
const floor = model.levels[0].id;

test('one device drives two rooms, aliases update together and disconnected devices reject writes', async t => {
  const source = local();
  const lights = createLightController({ model, links }, source);
  t.after(lights.dispose);
  const state = lights.store.state.lights;
  assert.deepEqual(lights.controls(floor).map(x => x.id), [a, c]);
  assert.equal(lights.controls(floor, 'master_bedroom')[0].id, b);
  assert.equal(await lights.send(b, 32), true);
  assert.equal(state[a].brightness, 0.32);
  assert.equal(state[b].on, true);
  assert.equal(await lights.send(c, 32), false);
  assert.equal(await lights.send(c), true);
  assert.equal(state[c].on, false);
  assert.equal(await lights.send('unbound'), false);
  source.setOnline(false);
  assert.ok(lights.controls().every(lamp => !lamp.available && !lamp.on));
  assert.equal(await lights.send(a), false);
  source.publish(target, { ...bulb, on: true, brightness: 0.64 });
  source.setOnline(true);
  assert.equal(lights.controls()[0].percent, 64);
  source.publish(target, { ...bulb, available: false });
  assert.equal(state[b].available, false);
  assert.equal(await lights.send(b, 55), false);
});

test('acknowledgements never light a device, pending writes lock aliases but not unrelated devices', async t => {
  const gate = Promise.withResolvers();
  const writes = [];
  const reads = [];
  const adapter = {
    read(key) { reads.push(key); return key === target ? bulb : plug; },
    write(key, action) { writes.push([key, action]); if (key === target) return gate.promise; },
  };
  const lights = createLightController({ model, links }, adapter);
  t.after(lights.dispose);
  assert.deepEqual(reads, [target, relay]);
  const first = lights.send(b, 37);
  assert.equal(lights.controls(floor)[0].busy, true);
  assert.equal(await lights.send(a), false);
  assert.equal(await lights.send(c), true);
  gate.resolve();
  assert.equal(await first, true);
  assert.equal(lights.isBusy(b), false);
  assert.deepEqual(writes, [[target, { on: true, brightness: 0.37 }], [relay, { on: false }]]);
  assert.equal(lights.store.state.lights[a].on, false);
  assert.equal(lights.store.state.lights[b].brightness, 0.75);
});

test('push updates refresh only one key, deduplicate snapshots and release the subscription once', async () => {
  let notify, changes = 0, cleanups = 0;
  const reads = [];
  let snapshot = bulb;
  const lights = createLightController({ model, links }, {
    read(key) { reads.push(key); return key === target ? snapshot : plug; },
    subscribe(fn) { notify = fn; return () => { cleanups++; }; },
  }, () => { changes++; });
  reads.length = 0;
  notify('not-linked');
  notify(target);
  assert.equal(changes, 0);
  snapshot = { ...bulb, on: true, color: '#f6c210', temp: 2800 };
  notify(target);
  assert.deepEqual(reads, [target, target]);
  assert.equal(changes, 1);
  assert.equal(lights.store.state.lights[a].color, '#f6c210');
  assert.equal(lights.store.state.lights[b].temp, 2800);
  lights.dispose();
  lights.dispose();
  snapshot = bulb;
  notify();
  assert.equal(lights.sync(), false);
  assert.equal(await lights.send(a), false);
  assert.equal(lights.store.state.lights[a].on, true);
  assert.equal(cleanups, 1);
  assert.equal(changes, 1);
});

test('failed writes unlock aliases and late completions cannot repaint a replaced binding', async () => {
  const pending = Promise.withResolvers();
  const bindings = new Map(links);
  let changes = 0, attempts = 0;
  const lights = createLightController({ model, links: bindings }, {
    read: () => bulb,
    write(key) {
      assert.equal(key, target);
      if (++attempts === 1) throw Error('device rejected the action');
      return pending.promise;
    },
  }, () => { changes++; });
  await assert.rejects(lights.send(a), /device rejected/);
  assert.equal(lights.isBusy(b), false);
  bindings.set(b, relay);
  const sent = lights.send(b);
  assert.equal(attempts, 2);
  lights.dispose();
  const before = changes;
  pending.resolve();
  await sent;
  assert.equal(changes, before);
});

test('simulated lights never read, subscribe or write through a supplied adapter', async () => {
  const trap = new Proxy({}, { get() { assert.fail('preview accessed device adapter'); } });
  for (const demo of [true, false]) {
    const lights = createLightController({ model, links: demo ? links : new Map(), demo }, trap);
    for (const percent of [0, 101, 2.5, NaN, '45', null]) assert.equal(await lights.send(a, percent), false);
    assert.equal(await lights.send(a, 65), demo);
    assert.equal(lights.store.state.lights[a].on, demo);
    assert.equal(lights.store.state.lights[b].on, false);
    lights.dispose();
  }
});
