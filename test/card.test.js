import assert from 'node:assert/strict';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { buildSync } from 'esbuild';

// Exercise the real custom element lifecycle with deferred HA responses, without a GPU.
const { outputFiles } = buildSync({
  entryPoints: ['src/card.js'], bundle: true, format: 'iife', write: false,
  loader: { '.css': 'text' }, define: { 'import.meta.env.DEV': 'false' },
});
const elements = new Map();
runInNewContext(outputFiles[0].text, {
  HTMLElement: class { attachShadow() { this.shadowRoot = { replaceChildren() {} }; } },
  customElements: { get: key => elements.get(key), define: (key, value) => elements.set(key, value) },
  window: {}, setTimeout, clearTimeout, structuredClone, TextEncoder, URL, console,
});
const Card = elements.get('ha-house-control');
const Editor = elements.get('ha-house-control-editor');
const settle = () => new Promise(resolve => setImmediate(resolve));
const response = {
  source: 'published', bindings: { a: 'light.shared', b: 'light.shared' },
  plan: {
    rooms: [{ id: 'room', rect: [0, 0, 4, 3] }],
    lights: ['a', 'b'].map((id, i) => ({ id, room: 'room', type: 'ceiling', pos: [1 + i, 1] })),
  },
};

function setup() {
  const requests = [], subscriptions = [], commands = [];
  const hass = {
    language: 'en', connected: true, states: { 'light.shared': { state: 'off' } },
    callWS: query => new Promise((resolve, reject) => requests.push({ query, resolve, reject })),
    callService: (...args) => new Promise(resolve => commands.push({ args, resolve })),
    connection: { subscribeEvents: cb => new Promise(resolve => subscriptions.push({ cb, resolve })) },
  };
  const c = new Card();
  c._renderPlanStatus = c._showRefreshError = c.sync = c.summary = c.notice = () => {};
  c.start = () => {
    c.chinese = false;
    c.tr = (_, en) => en;
    c.hint = {};
    c.tiles = new Map([...c.plan.links.keys()].map(id => [id, { button: {} }]));
  };
  c.paint = id => { c.tiles.get(id).button.disabled = c._lights.isBusy(id); };
  c.setConfig({ plan_id: 'one' });
  c.hass = hass;
  c.isConnected = true;
  c.connectedCallback();
  return { c, hass, requests, subscriptions, commands };
}

test('a superseded request, subscription or draft event cannot overwrite a published card', async () => {
  const { c, hass, requests, subscriptions } = setup();
  c.hass = hass;
  assert.equal(requests.length, 1);
  assert.equal(subscriptions.length, 1);
  c.setConfig({ plan_id: 'two', show_draft: true });
  c.setConfig({ plan_id: 'three' });
  let removed = 0;
  subscriptions[1].resolve(() => { removed++; });
  subscriptions[0].cb({ data: { action: 'published' } });
  subscriptions[2].cb({ data: { action: 'draft_saved', plan_id: 'three' } });
  subscriptions[2].cb({ data: { action: 'published', plan_id: 'two' } });
  assert.deepEqual(requests.map(r => r.query.target), ['published', 'auto', 'published']);
  requests[2].resolve(response);
  requests[1].resolve({ ...response, source: 'draft' });
  requests[0].reject({ code: 'not_found' });
  await settle();
  assert.equal(removed, 1);
  assert.equal(c.loadedPlanSource, 'published');
  assert.equal(c.planError, null);
  c.isConnected = false;
  c.disconnectedCallback();
  subscriptions[2].cb({ data: { action: 'published' } });
  assert.equal(requests.length, 3);
});

test('shared controls block duplicate taps and wait for current bindings on reconnect', async () => {
  const { c, hass, requests, commands } = setup();
  requests[0].resolve(response);
  await settle();
  const pending = c.send('a');
  await c.send('b');
  assert.equal(commands.length, 1);
  commands[0].resolve();
  await pending;
  assert.equal(c.tiles.get('b').button.disabled, false);
  c.hass = { ...hass, connected: false };
  c.hass = hass;
  await c.send('a');
  requests[1].reject({ code: 'network' });
  await settle();
  assert.equal(c.planError, 'network');
  assert.equal(c.loadedPlanSource, 'published');
  await c.send('b');
  assert.equal(commands.length, 1);
  const retry = c._loadPlanFromHA();
  requests[2].resolve({ ...response, bindings: { a: 'light.new' } });
  await retry;
  assert.equal(c.planError, null);
  assert.equal(c.plan.links.get('a'), 'light.new');
  assert.equal(c.tiles.has('b'), false);
});

test('the editor ignores late responses, retains plans on failure and retries on reconnect', async () => {
  const { hass, requests } = setup();
  const editor = new Editor();
  editor._render = editor._renderPlans = () => {};
  editor.hass = hass;
  editor.hass = { ...hass, connected: false };
  editor.hass = hass;
  requests[2].resolve({ plans: [{ id: 'two' }] });
  requests[1].resolve({ plans: [{ id: 'one' }] });
  await settle();
  assert.equal(editor._plans[0].id, 'two');
  const refresh = editor._fetchPlans();
  requests[3].reject({ code: 'network' });
  await refresh;
  editor.hass = hass;
  assert.equal(requests.length, 4);
  assert.equal(editor._plans[0].id, 'two');
  assert.equal(editor._planError, true);
});

// Keep the production view model and service path. Substitute just the visual
// surface and renderer, so a test never touches WebGL or a real HA instance.
function mountBoard(c) {
  c.chinese = c.useChinese();
  c.tr = (zh, en) => c.chinese ? zh : en;
  c.level = c.plan.model.levels[0].id;
  c.selectedRoom = null;
  c.tiles = new Map(c.plan.model.lights.filter(l => c.plan.demo || c.plan.links.has(l.id))
    .map(lamp => [lamp.id, { lamp }]));
  c.board = {
    update(state) { this.state = state; },
    setLanguage(chinese) { this.chinese = chinese; },
    selectLight(id) { this.selected = id; },
    destroy() {},
  };
  c.notice = () => {};
  c.sync();
  return c.board;
}

test('Southlight follows a late or mutated HA locale without resetting room, selection or brightness', async () => {
  const c = new Card();
  c._startBoard = () => mountBoard(c);
  c.setConfig(Card.getStubConfig());
  c.isConnected = true;
  c.connectedCallback();
  const { board, store } = c;
  c.selectRoom('lounge');
  c._pickLight('lounge.glow');
  await c.send('lounge.glow', 39);
  const hass = { locale: { language: 'zh-CN' }, states: {} };
  c.hass = hass;
  assert.equal(board.state.title, '南窗');
  assert.equal(board.state.lights[0].name, '客厅主灯');
  const lounge = board.state.groups.rooms.find(r => r.id === 'lounge');
  assert.equal(lounge.name, '客厅');
  assert.equal(lounge.lights[0].name, '客厅主灯');
  assert.equal(board.state.lights[0].percent, 39);
  assert.equal(board.state.status, '1 盏灯亮着');
  assert.equal(board.chinese, true);
  hass.language = 'en-GB';
  c.hass = hass;
  assert.equal(c.board, board);
  assert.equal(c.store, store);
  assert.equal(board.chinese, false);
  assert.equal(board.state.roomId, 'lounge');
  assert.equal(board.selected, 'lounge.glow');
  assert.equal(board.state.title, 'Southlight');
  assert.equal(board.state.lights[0].name, 'Lounge light');
  assert.equal(board.state.lights[0].percent, 39);
  assert.equal(board.state.status, '1 light on');
  c.disconnectedCallback();
});

test('card language overrides are per card and clearing an override resumes HA without a reload', async () => {
  const { c, hass, requests, subscriptions, commands } = setup();
  const { default: plan } = await import('../examples/plans/southlight.json', { with: { type: 'json' } });
  c.sync = Card.prototype.sync;
  c.start = () => mountBoard(c);
  c.setConfig({ plan_id: 'one', language: 'zh-Hans' });
  assert.equal(requests.length, 1);
  requests[0].resolve({ plan, source: 'published', bindings: { 'lounge.glow': 'light.shared' } });
  await settle();
  const { board, store } = c;
  assert.equal(board.state.status, '未开灯');
  c.setConfig({ plan_id: 'one' });
  assert.equal(board.state.status, 'No lights on');
  assert.equal(board.state.title, plan.name);
  assert.equal(board.state.lights[0].name, plan.floors[0].deviceAnchors[0].name);
  c.setConfig({ plan_id: 'one', language: 'en-US' });
  hass.language = 'zh';
  c.hass = hass;
  assert.equal(board.state.status, 'No lights on');
  assert.equal(c.store, store);
  assert.equal(c.board, board);
  assert.equal(requests.length, 1);
  assert.equal(subscriptions.length, 1);
  assert.equal(commands.length, 0);
  c.disconnectedCallback();
});

test('editor detects in-place HA language changes and honors a configured regional override', () => {
  const editor = new Editor();
  const labels = [];
  editor._render = () => {
    editor.shadowRoot.childElementCount = 1;
    editor._renderedChinese = editor._zh();
    labels.push(editor._tr('户型', 'Plan'));
  };
  editor._renderPlans = () => {};
  const hass = { locale: { language: 'zh-CN' } };
  editor.hass = hass;
  hass.locale.language = 'en';
  editor.hass = hass;
  editor.setConfig({ language: 'zh-Hans' });
  hass.language = 'en-AU';
  editor.hass = hass;
  editor.setConfig({});
  assert.deepEqual(labels, ['户型', 'Plan', '户型', 'Plan']);
});

test('v1 dial selects shared lights without toggling, waits for HA, and locks aliases while busy', async () => {
  const { default: plan } = await import('../examples/plans/apt_100m2.json', { with: { type: 'json' } });
  const c = new Card();
  const { hass, commands } = setup();
  hass.states['light.shared'] = { state: 'on', attributes: { brightness: 120, supported_color_modes: ['brightness'] } };
  hass.states['switch.study'] = { state: 'off' };
  c.hass = hass;
  c.setConfig({ plan, bindings: {
    'living.ceiling': 'light.shared', 'master.ceiling': 'light.shared', 'study.ceiling': 'switch.study',
  } });
  const board = mountBoard(c);
  assert.equal(board.state.lights.length, 2);
  assert.equal(board.state.lights[0].percent, 47);
  assert.equal(board.state.lights[1].dimmable, false);
  assert.equal(board.state.status, '1 light on');
  c._pickLight('master.ceiling');
  assert.equal(board.selected, 'master.ceiling');
  assert.equal(board.state.roomId, 'master_bedroom');
  assert.equal(board.state.groups.lights.length, 2);
  const prompt = await c._groupAction({ roomId: 'master_bedroom', action: 'off' });
  assert.equal(prompt.sharedRooms.length, 1);
  assert.equal(commands.length, 0);
  const pending = c.send('living.ceiling', 29);
  c.selectRoom('master_bedroom');
  assert.equal(board.state.lights[0].id, 'master.ceiling');
  assert.equal(board.state.lights[0].busy, true);
  await c.send('master.ceiling');
  assert.equal(commands.length, 1);
  assert.equal(commands[0].args[2].brightness_pct, 29);
  commands[0].resolve();
  await pending;
  assert.equal(board.state.lights[0].busy, false);
  assert.equal(board.state.lights[0].percent, 47);
  c.selectRoom('kitchen');
  assert.equal(board.state.lights.length, 0);
  c.selectRoom(null);
  c._refreshing = true;
  c._refreshControls();
  assert.equal(board.state.groups.busy, true);
  await c._groupAction({ action: 'off' });
  assert.ok(board.state.lights.every(l => l.busy));
  await c.send('living.ceiling');
  assert.equal(commands.length, 1);
  c._refreshing = false;
  c.planError = 'network';
  c._refreshControls();
  assert.ok(board.state.lights.every(l => l.busy));
  c.planError = null;
  c.hass = { ...hass, connected: false };
  c.sync();
  assert.ok(board.state.lights.every(l => !l.available));
  await c.send('living.ceiling');
  assert.equal(commands.length, 1);
});

test('unbound saved v1 plans have no fake lights, inline demos stay local', async () => {
  const { default: plan } = await import('../examples/plans/apt_100m2.json', { with: { type: 'json' } });
  const { c, requests, commands } = setup();
  c.sync = Card.prototype.sync;
  c.start = () => mountBoard(c);
  requests[0].resolve({ plan, source: 'published', bindings: {} });
  await settle();
  assert.equal(c.board.state.lights.length, 0);
  assert.equal(c.board.state.status, 'No lights linked');
  await c.send('living.ceiling', 60);
  assert.equal(commands.length, 0);
  c.hass = { ...c.home, user: { is_admin: true } };
  assert.equal(c.board.state.canEdit, true);
  c.hass = { ...c.home, user: { is_admin: false } };
  assert.equal(c.board.state.canEdit, false);
  c.setConfig({ plan });
  assert.equal(c.board.state.hint, 'Demo');
  await c.send('living.ceiling', 60);
  assert.equal(c.board.state.lights[0].percent, 60);
  assert.equal(commands.length, 0);
});

test('the new card stub opts into Southlight while old YAML continues to use the six Studio anchors', () => {
  const c = new Card();
  const stub = Card.getStubConfig();
  assert.equal(stub.sample, 'southlight');
  c.setConfig(stub);
  assert.equal(c.plan.model.v1.id, 'southlight');
  assert.equal(c.plan.demo, true);
  assert.equal(c.plan.links.size, 0);
  c.setConfig({});
  assert.equal(c.plan.builtin, true);
  assert.equal(c.plan.isV1, false);
  const ids = ['main.ceiling', 'main.bed', 'main.desk', 'main.shelf', 'bath.ceiling', 'hall.ceiling'];
  const bindings = Object.fromEntries(ids.map((id, i) => [id, 'light.classic_' + i]));
  c.setConfig({ bindings });
  assert.equal(c.plan.builtin, true);
  assert.equal(c.plan.demo, false);
  assert.deepEqual(Object.fromEntries(c.plan.links), bindings);
});

test('a missing saved plan cannot fall back to the sample or to an earlier request', async () => {
  const { c, requests, commands } = setup();
  c.setConfig({ ...Card.getStubConfig(), plan_id: 'missing' });
  requests[0].resolve(response);
  requests[1].reject({ code: 'not_found' });
  await settle();
  assert.equal(c.plan, null);
  assert.equal(c.planError, 'not_found');
  assert.equal(commands.length, 0);
});

test('a deletion retires the old light controller and any pending refresh', async () => {
  const { c, requests, subscriptions, commands } = setup();
  requests[0].resolve(response);
  await settle();
  assert.ok(c._lights);
  const notify = action => subscriptions[0].cb({ data: { action, plan_id: 'one' } });
  notify('published');
  notify('deleted');
  requests[1].resolve(response);
  await settle();
  assert.equal(c.plan, null);
  assert.equal(c._lights, null);
  assert.equal(c.planError, 'not_found');
  assert.equal(commands.length, 0);
  notify('published');
  requests[2].resolve(response);
  await settle();
  assert.ok(c._lights);
  assert.equal(c.planError, null);
  c.disconnectedCallback();
});

test('a previous white-model card or a white-model plan uses the daily theme', async () => {
  const { c, requests } = setup();
  c.setConfig({ plan_id: 'one', theme: 'architectural' });
  assert.equal(c.themeName, 'natural');
  requests.at(-1).resolve(response);
  await settle();
  assert.equal(c.themeName, 'natural');
  c.disconnectedCallback();
});
