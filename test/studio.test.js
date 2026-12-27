import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { buildSync } from 'esbuild';
import { CorrectionController, applyFurnitureInputs } from '../src/editor/correction.js';

// Run the actual panel methods without a DOM, real HA or a GPU.
const fixture = JSON.parse(readFileSync(new URL('../examples/plans/apt_50m2.json', import.meta.url)));
const { outputFiles } = buildSync({
  entryPoints: ['src/editor/ha-panel.js'], bundle: true, format: 'iife',
  write: false, loader: { '.css': 'text' }, define: { 'import.meta.env.DEV': 'false' },
});
let Panel;
runInNewContext(outputFiles[0].text, {
  HTMLElement: class { attachShadow() {} },
  customElements: { get() {}, define(name, value) { if (name === 'house-control-panel') Panel = value; } },
  setTimeout, clearTimeout, structuredClone, Option: class {}, TextEncoder, URL, console,
});

function setup(t, handler) {
  const p = new Panel();
  const shell = {};
  p.shadowRoot = { getElementById: id => id === 'appShell' ? shell : id === 'planSelect' ? {
    replaceChildren() {}, add() {},
  } : null };
  p.isConnected = true;
  p._activePlanId = p._selectedPlan = 'one';
  p._serverRevision = 4;
  p._controller = new CorrectionController({ ...fixture, id: 'one' }, {
    onChange: ({ reason }) => {
      if (['mutate', 'undo', 'redo'].includes(reason)) p._scheduleAutoSaveDraft();
    },
  });
  p._hass = { language: 'en', callWS: async (args) => {
    const op = args.type.split('/').at(-1);
    if (op === 'revisions' || op === 'ha_context') return {};
    if (op === 'list') return { plans: [{ id: 'one', draftRevision: p._serverRevision }] };
    return handler(op, args);
  } };
  t.after(() => clearTimeout(p._saveTimer));
  return p;
}

function response(id, revision = 1) {
  return { plan: { ...fixture, id, metadata: { revision } }, source: 'draft', hasDraft: true };
}

test('Studio blocks duplicate taps on a shared entity and ignores controls while editing', async t => {
  const p = setup(t, () => {});
  const pending = Promise.withResolvers();
  const entity = 'light.shared';
  p._lightPlan = { links: new Map([['a', entity], ['b', entity]]), demo: false };
  p._lightStore = {};
  p._hass.states = { [entity]: { state: 'on' } };
  const calls = [];
  p._hass.callService = (...args) => { calls.push(args); return pending.promise; };
  const first = p._toggleLight('a');
  const second = p._toggleLight('b');
  pending.resolve();
  await Promise.all([first, second]);
  p._mode = 'edit';
  await p._toggleLight('a');
  assert.equal(calls.length, 1);
  assert.equal(calls[0][1], 'turn_off');
  assert.equal(calls[0][2].entity_id, entity);
  p._mode = 'control';
  await p._toggleLight('b');
  assert.equal(calls.length, 2);
});

test('switching plans drains edits in order and never saves against the new ID', async t => {
  const calls = [];
  const first = Promise.withResolvers();
  const panel = setup(t, async (op, msg) => {
    calls.push([op, msg.plan_id, msg.expected_revision, msg.plan?.floors[0].rooms[0].name]);
    if (op === 'get') return response(msg.plan_id);
    if (calls.length === 1) await first.promise;
    return { revision: msg.expected_revision + 1 };
  });
  const ctrl = panel._controller;
  ctrl.renameRoom(fixture.floors[0].rooms[0].id, 'first');
  const switching = panel._loadHAPlan('two');
  ctrl.renameRoom(fixture.floors[0].rooms[0].id, 'second');
  first.resolve();
  assert.equal(await switching, true);
  assert.deepEqual(calls, [
    ['save_draft', 'one', 4, 'first'], ['save_draft', 'one', 5, 'second'],
    ['get', 'two', undefined, undefined],
  ]);
  assert.equal(ctrl.plan.id, 'two');
  assert.equal(ctrl.canUndo, false);
});

test('publishing immediately uses the acknowledged revision and only commits once', async t => {
  const calls = [];
  const panel = setup(t, async (op, msg) => {
    calls.push([op, msg.expected_revision]);
    if (op === 'save_draft') return { revision: 5 };
    if (op === 'publish') assert.equal(msg.confirm, true);
    if (op === 'get') return response('one', 6);
  });
  panel._controller.renameRoom('living_room', 'reviewed');
  const publish = () => panel._commitPlanAction('one', 'publish', { confirm: true });
  const first = publish();
  assert.equal(await publish(), false);
  assert.equal(await first, true);
  assert.deepEqual(calls, [['save_draft', 4], ['publish', 5], ['get', undefined]]);
  assert.equal(await panel._commitPlanAction('another', 'publish'), false);
});

test('failure prevents switching and publishing until retry saves the same local edit', async t => {
  let failed = true;
  const panel = setup(t, async (op, msg) => {
    assert.equal(op, 'save_draft');
    if (failed) throw Error('offline');
    assert.equal(msg.plan.floors[0].rooms.find(r => r.id === 'living_room').name, 'keep');
    return { revision: 5 };
  });
  panel._controller.renameRoom('living_room', 'keep');
  assert.equal(await panel._loadHAPlan('two'), false);
  assert.equal(await panel._commitPlanAction('one', 'publish'), false);
  assert.equal(panel._activePlanId, 'one');
  assert.equal(panel._saveError, true);
  failed = false;
  await panel._retrySync();
  assert.equal(panel._pendingDraft, null);
  assert.equal(panel._serverRevision, 5);
});

test('conflicting remote edits and a failed reload cannot erase local work', async t => {
  let offline = true, reload;
  const panel = setup(t, async op => {
    if (op === 'save_draft') throw Object.assign(Error('conflict'), { code: 'REVISION_CONFLICT' });
    if (offline) throw Error('offline');
    return response('one', 8);
  });
  panel._openConfirmModal = opts => { reload = opts.onConfirm; };
  panel._controller.renameRoom('living_room', 'my changes');
  const local = panel._controller.plan;
  assert.equal(await panel._flushDraft(), false);
  await reload();
  assert.equal(panel._pendingDraft.plan, local);
  offline = false;
  await reload();
  assert.equal(panel._pendingDraft, null);
  assert.equal(panel._serverRevision, 8);
});

test('a slow response cannot replace a newer selection or a subsequent edit', async t => {
  const slow = Promise.withResolvers();
  const panel = setup(t, (_, msg) => msg.plan_id === 'slow' ? slow.promise : response(msg.plan_id));
  const old = panel._loadHAPlan('slow');
  await Promise.resolve();
  await panel._loadHAPlan('latest');
  slow.resolve(response('slow'));
  assert.equal(await old, false);
  assert.equal(panel._controller.plan.id, 'latest');
  const next = panel._loadHAPlan('other');
  await Promise.resolve();
  panel._controller.renameRoom('living_room', 'keep');
  assert.equal(await next, false);
  assert.equal(panel._controller.plan.id, 'latest');
});

test('local save echoes and remote notifications do not reset unsaved edits or undo', async t => {
  let notify;
  const panel = setup(t, async op => {
    assert.equal(op, 'save_draft');
    return { revision: 5 };
  });
  panel._hass.connection = { subscribeEvents: async cb => { notify = cb; return () => {}; } };
  await panel._subscribeEvents();
  const event = { data: { plan_id: 'one', action: 'draft_saved' } };
  panel._controller.renameRoom('living_room', 'mine');
  await notify(event);
  assert.equal(panel._pendingDraft.plan, panel._controller.plan);
  await panel._flushDraft();
  await notify(event);
  assert.equal(panel._controller.canUndo, true);
  panel._controller.undo();
  assert.equal(panel._pendingDraft.plan, panel._controller.plan);
});

test('invalid dimensions are rejected and deletion clears selection before rendering', () => {
  const changes = [];
  const ctrl = new CorrectionController(fixture, { onChange: e => changes.push(e) });
  const id = 'living_sofa';
  ctrl.select({ kind: 'furniture', id });
  const root = { querySelector: key => ({
    valueAsNumber: key === '#fw' ? 0 : 1, focus() {}, setCustomValidity() {}, reportValidity() {},
  }) };
  applyFurnitureInputs(ctrl, id, root);
  assert.equal(ctrl.canUndo, false);
  assert.equal(ctrl.deleteSelected().ok, true);
  assert.equal(changes.at(-1).selected, null);
  ctrl.undo();
  assert.ok(ctrl.plan.floors[0].furniture.some(item => item.id === id));
  ctrl.redo();
  assert.ok(!ctrl.plan.floors[0].furniture.some(item => item.id === id));
});

test('a live refresh finishing after typing starts preserves unapplied input', async t => {
  const delayed = Promise.withResolvers();
  const panel = setup(t, () => delayed.promise);
  const local = panel._controller.plan;
  const refresh = panel._loadHAPlan('one', { background: true });
  await Promise.resolve();
  panel._formDirty = true;
  delayed.resolve(response('one', 5));
  assert.equal(await refresh, false);
  assert.equal(panel._controller.plan, local);
  assert.equal(panel._remoteChanged, true);
  assert.equal(panel._serverRevision, 4);
});

test('saved Studio plans clear stale light state and cancel a pending dial gesture after unbinding', t => {
  const panel = setup(t, () => {});
  const anchor = fixture.floors[0].deviceAnchors.find(a => a.kind === 'light');
  const entity = 'light.test_fixture';
  const rendered = new Map();
  let cancelled = 0;
  panel._scene = { setLightState(id, state) { rendered.set(id, state); } };
  panel._board = { cancelAdjustment() { cancelled++; } };
  panel._refreshControls = () => {};
  panel._bindings = { [anchor.id]: entity };
  panel._hass.states = { [entity]: { state: 'on' } };
  panel._rebuildLightState();
  assert.equal(rendered.get(anchor.id).on, true);
  panel._bindings = {};
  panel._rebuildLightState();
  assert.equal(cancelled, 2);
  assert.equal(rendered.get(anchor.id).on, false);
  assert.equal(panel._lightPlan.demo, false);
});
