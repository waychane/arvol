import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { buildSync } from 'esbuild';
import { normalizeFloorPlan } from '../src/model/normalization.js';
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
  const [a, b] = fixture.floors[0].deviceAnchors.filter(item => item.kind === 'light').map(item => item.id);
  p._bindings = { [a]: entity, [b]: entity };
  p._hass.states = { [entity]: { state: 'on' } };
  p._rebuildLightState();
  const calls = [];
  p._hass.callService = (...args) => { calls.push(args); return pending.promise; };
  const first = p._toggleLight(a);
  const second = p._toggleLight(b);
  pending.resolve();
  await Promise.all([first, second]);
  p._mode = 'edit';
  await p._toggleLight(a);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][1], 'turn_off');
  assert.equal(calls[0][2].entity_id, entity);
  p._mode = 'control';
  await p._toggleLight(b);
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
  panel._board = { resetBindings() { cancelled++; } };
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

test('CorrectionController supports undo, redo, scale calibration, and room/furniture edits', () => {
  const ctrl = new CorrectionController(structuredClone(fixture));
  assert.equal(ctrl.canUndo, false);
  ctrl.renameRoom('living_room', '起居厅');
  assert.equal(ctrl.plan.floors[0].rooms.find((r) => r.id === 'living_room').name, '起居厅');
  assert.equal(ctrl.canUndo, true);
  ctrl.undo();
  assert.equal(ctrl.plan.floors[0].rooms.find((r) => r.id === 'living_room').name, '客厅');
  assert.equal(ctrl.canRedo, true);
  ctrl.redo();
  assert.equal(ctrl.plan.floors[0].rooms.find((r) => r.id === 'living_room').name, '起居厅');

  const widthBefore = normalizeFloorPlan(ctrl.plan).bounds.width;
  ctrl.calibrateScale({ factor: 1.1 });
  const widthAfter = normalizeFloorPlan(ctrl.plan).bounds.width;
  assert.ok(Math.abs(widthAfter - widthBefore * 1.1) < 0.02);
  assert.equal(ctrl.plan.metadata.scaleCalibrated, true);
});

test('a Studio template never uses stale bindings or passes a simulated state into a saved home', async t => {
  const panel = setup(t, () => {});
  const anchor = fixture.floors[0].deviceAnchors.find(a => a.kind === 'light').id;
  const target = 'light.previous';
  const rendered = new Map();
  const calls = [];
  panel._scene = { setLightState(id, state) { rendered.set(id, state); } };
  panel._refreshControls = () => {};
  panel._mode = 'control';
  panel._bindings = { [anchor]: target };
  panel._hass.states = { [target]: { state: 'on' } };
  panel._hass.callService = (...args) => calls.push(args);
  panel._rebuildLightState();
  assert.equal(rendered.get(anchor).on, true);

  panel._activePlanId = null;
  panel._rebuildLightState();
  assert.equal(panel._lightPlan.links.size, 0);
  assert.equal(rendered.get(anchor).on, false);
  await panel._toggleLight(anchor, 42);
  assert.equal(rendered.get(anchor).brightness, 0.42);
  assert.equal(rendered.get(anchor).on, true);

  panel._activePlanId = 'one';
  panel._bindings = {};
  panel._rebuildLightState();
  assert.equal(panel._lightPlan.demo, false);
  assert.equal(rendered.get(anchor).on, false);
  await panel._toggleLight(anchor);
  assert.deepEqual(calls, []);
});

test('Studio ignores late failures and old locks after a binding replacement', async t => {
  const panel = setup(t, () => {});
  const [first, second] = fixture.floors[0].deviceAnchors.filter(a => a.kind === 'light');
  const pending = Promise.withResolvers();
  const calls = [], errors = [];
  panel._toast = message => errors.push(message);
  panel._bindings = { [first.id]: 'light.old', [second.id]: 'light.old' };
  panel._hass.states = { 'light.old': { state: 'on' }, 'light.new': { state: 'off' } };
  panel._hass.callService = (_, service, { entity_id }) => {
    calls.push([service, entity_id]);
    if (entity_id === 'light.old') return pending.promise;
  };
  panel._rebuildLightState();
  const old = panel._toggleLight(first.id);
  assert.equal(panel._lights.isBusy(second.id), true);
  panel._bindings = { [first.id]: 'light.new' };
  panel._rebuildLightState();
  assert.equal(panel._lights.isBusy(first.id), false);
  await panel._toggleLight(first.id);
  pending.reject(Error('old connection closed'));
  await old;
  assert.deepEqual(calls, [['turn_off', 'light.old'], ['turn_on', 'light.new']]);
  assert.deepEqual(errors, []);
  assert.equal(panel._lightStore.state.lights[first.id].on, false);
});

test('an empty HA Studio opens Southlight locally, with saved plans taking precedence when present', async t => {
  const panel = setup(t, () => {});
  const calls = [];
  panel._hass.callWS = async ({ type }) => {
    calls.push(type);
    return type.endsWith('/list') ? { plans: [] } : {};
  };
  panel._renderSidebar = panel._renderRoomChips = panel._updateTopbarState = panel._refreshControls = () => {};
  await panel._refreshPlanList(true);
  assert.equal(panel._selectedPlan, 'template:southlight');
  assert.equal(panel._controller.plan.id, 'southlight');
  assert.equal(panel._activePlanId, null);
  assert.deepEqual(calls, ['house_control/plans/list', 'house_control/ha_context']);
  panel._rebuildLightState();
  assert.equal(panel._lightPlan.links.size, 0);
  assert.equal(panel._lightStore.state.lights['lounge.glow'].brightness, 0.68);

  panel._hass.callWS = async ({ type }) => {
    if (type.endsWith('/list')) return { plans: [{ id: 'southlight', name: 'Real home' }] };
    if (type.endsWith('/get')) return { plan: panel._controller.plan, source: 'published', bindings: {} };
    return {};
  };
  await panel._refreshPlanList(true);
  assert.equal(panel._activePlanId, 'southlight');
  panel._rebuildLightState();
  assert.equal(panel._lightPlan.demo, false);
  assert.equal(panel._lightStore.state.lights['lounge.glow'].on, false);
});

function linkedStudio(t, handler) {
  const panel = setup(t, handler);
  const id = fixture.floors[0].deviceAnchors.find(a => a.kind === 'light').id;
  const writes = [];
  panel._initialized = true;
  panel._planSource = 'draft';
  panel._hasDraft = true;
  panel._bindings = { [id]: 'light.old' };
  panel._hass.states = { 'light.old': { state: 'on' }, 'light.new': { state: 'off' } };
  panel._hass.callService = (_, service, { entity_id }) => writes.push([service, entity_id]);
  panel._rebuildLightState();
  const updated = { ...response('one', 4), bindings: { [id]: 'light.new' } };
  return { panel, id, writes, updated };
}

test('Studio keeps the old light locked on reconnect until a successful binding check', async t => {
  const first = Promise.withResolvers();
  let loads = 0;
  const { panel, id, writes, updated } = linkedStudio(t, () => ++loads === 1 ? first.promise : updated);
  const host = panel._hass;
  panel.hass = { ...host, connected: false };
  await panel._toggleLight(id);
  panel.hass = { ...host, connected: true };
  await panel._toggleLight(id);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(loads, 1);
  first.reject(Error('retry'));
  await new Promise(resolve => setImmediate(resolve));
  await panel._toggleLight(id);
  assert.deepEqual(writes, []);
  await panel._retrySync();
  await panel._toggleLight(id);
  assert.deepEqual(writes, [['turn_on', 'light.new']]);
});

test('a replacement HA connection retires late subscriptions, even without an offline snapshot', async t => {
  const oldSub = Promise.withResolvers();
  let late, removed = 0, gets = 0, subscribed = 0;
  const { panel, id, writes, updated } = linkedStudio(t, () => { gets++; return updated; });
  panel._hass.connection = { subscribeEvents: cb => { late = cb; return oldSub.promise; } };
  const subscribing = panel._subscribeEvents();
  panel.hass = { ...panel._hass, connection: { subscribeEvents: async () => {
    subscribed++;
    return () => {};
  } } };
  await panel._toggleLight(id);
  oldSub.resolve(() => { removed++; });
  await subscribing;
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(removed, 1);
  assert.equal(subscribed, 1);
  await late({ data: { plan_id: 'one', action: 'bindings_saved' } });
  assert.equal(gets, 1);
  await panel._toggleLight(id);
  assert.deepEqual(writes, [['turn_on', 'light.new']]);
});

test('Studio stops writes on a binding event before the list refresh and ignores older responses', async t => {
  let notify, gets = 0;
  const slow = Promise.withResolvers();
  const { panel, id, writes, updated } = linkedStudio(t, () => ++gets === 1 ? slow.promise : updated);
  panel._hass.connection = { subscribeEvents: async cb => { notify = cb; return () => {}; } };
  await panel._subscribeEvents();
  const event = { data: { plan_id: 'one', action: 'bindings_saved' } };
  const refresh = notify(event);
  await panel._toggleLight(id);
  await new Promise(resolve => setImmediate(resolve));
  await notify(event);
  slow.resolve({ ...response('one', 4), bindings: { [id]: 'light.old' } });
  await refresh;
  await panel._toggleLight(id);
  assert.deepEqual(writes, [['turn_on', 'light.new']]);
});

test('matching revision numbers do not let a draft stand in for a published plan', async t => {
  const published = { plan: { ...fixture, id: 'one', name: 'Published', metadata: { revision: 4 } },
    source: 'published', hasDraft: false, hasPublished: true, bindings: {} };
  const panel = setup(t, () => published);
  panel._planSource = 'draft';
  panel._hasDraft = true;
  await panel._loadHAPlan('one', { bindingsOnly: true, background: true });
  assert.equal(panel._controller.plan.name, 'Published');
  assert.equal(panel._planSource, 'published');
  assert.equal(panel._hasDraft, false);
});
