/**
 * Offline smoke test of the built HA modules. Run after npm run build with
 * Playwright and Chromium available: node scripts/verify-flow.cjs
 * Pass --en to run the same workflow with English as the HA user language.
 * All requests are intercepted. No HA host, account, or credentials are used.
 */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');

const frontend = path.resolve(__dirname, '../custom_components/house_control/frontend');
const origin = 'https://house-control.test';
const english = process.argv.includes('--en');

function backend() {
  const proc = require('node:child_process').spawn(process.env.PYTHON || 'python3',
    ['-B', path.join(__dirname, 'flow-backend.py')], { stdio: ['pipe', 'pipe', 'inherit'] });
  const pending = new Map();
  let seq = 0;
  require('node:readline').createInterface({ input: proc.stdout }).on('line', line => {
    const reply = JSON.parse(line);
    const p = pending.get(reply.id);
    pending.delete(reply.id);
    if (typeof reply.error === 'string') p.reject(Error(reply.error));
    else p.resolve(reply);
  });
  proc.on('exit', () => {
    for (const p of pending.values()) p.reject(Error('Test backend exited'));
    pending.clear();
  });
  const request = msg => new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    proc.stdin.write(JSON.stringify({ msg, id }) + '\n');
  });
  const call = async msg => {
    const reply = await request(msg);
    if (reply.error) throw Error(reply.error.message);
    return reply;
  };
  return { call, request, close: () => proc.stdin.end() };
}

async function installFixture({states, language}) {
  await import('/house_control_static/ha-house-control.js');
  await import('/house_control_static/ha-house-control-panel.js');
  const f = window.fixture = {
    calls: [], services: [], failures: [], draft: null, published: null, saved: 0,
    board: { title: 'Test', views: [{ type: 'sections', sections: [] }] },
  };
  const fail = msg => { f.failures.push(msg); throw Error(msg); };
  const hass = {
    user: { id: 'test', is_admin: true }, connected: true, language, states,
    connection: { connected: true, subscribeEvents: async cb => {f.cb=cb;return ()=>{f.cb=null}} },
    async callService(domain, service, data) {
      if (domain !== 'button' || service !== 'press' || data?.entity_id !== 'button.identify') {
        fail('Unexpected device command');
      }
      f.services.push({ domain, service, data: structuredClone(data) });
    },
    async callWS(msg) {
      f.calls.push(msg.type);
      if (msg.type === 'house_control/plans/list' && f.incompleteList) {
        f.incompleteList = false;
        return {};
      }
      if(msg.type.startsWith('house_control/')){
        const {result,events,error}=await window.py(msg);
        if (error) throw error;
        if(msg.type==='house_control/plans/save_draft')f.draft=result.plan;
        if(msg.type==='house_control/plans/publish')f.published=f.draft;
        for(const [name,data]of events)f.cb?.({data});
        return result;
      }
      switch(msg.type){
        case 'lovelace/dashboards/list':
          return [{ id: 'test', url_path: 'dashboard-test', mode: 'storage', title: 'Test' }];
        case 'lovelace/config':
          if (msg.url_path !== 'dashboard-test') fail('Unknown dashboard');
          return structuredClone(f.board);
        case 'lovelace/config/save':
          if (msg.url_path !== 'dashboard-test') fail('Write to unexpected dashboard');
          f.saved++;
          f.board = structuredClone(msg.config);
          return null;
        default: fail('Unexpected request: ' + msg.type);
      }
    },
  };
  f.language = value => {
    // HA can mutate a single object and send it to the existing element.
    hass.language = value;
    document.querySelector('house-control-panel, ha-house-control').hass = hass;
  };
  f.mount = () => {
    const panel = document.createElement('house-control-panel');
    panel.hass = hass;
    document.body.replaceChildren(panel);
  };
  f.openCard = config => {
    const card = document.createElement('ha-house-control');
    card.hass = hass;
    card.setConfig(config);
    document.body.replaceChildren(card);
  };
  f.mount();
}

const expectedPress = [{domain:'button', service:'press', data:{entity_id:'button.identify'}}];

function lightMap(page) {
  const root = page.locator('#lightEditor');
  const act = action => root.locator(`[data-act="${action}"]:visible`).first().click();
  const pin = root.locator('.pin[data-id="lounge.glow"]');
  const rename = async name => {
    await act('edit');
    const field = root.locator('#rename');
    await field.fill(name);
    await field.press('Enter');
    await act('back');
    assert.equal(await root.locator('.name b').textContent(), name);
  };
  return { root, act, pin, rename };
}

async function checkLightMap(page, snapshot) {
  const { root, act, pin, rename } = lightMap(page);
  await pin.waitFor();
  assert.equal(await root.locator('.pin').count(), 7);
  const original = await root.locator('.name b').textContent();
  for (const en of [!english, english]) {
    await page.evaluate(value => window.fixture.language(value), en ? 'en' : 'zh-Hans');
    assert.equal(await root.locator('#exit').getAttribute('aria-label'), en ? 'Back to bindings' : '返回设备绑定');
    assert.equal(await root.locator('#panel h2').textContent(), en ? 'Light editor' : '灯位编辑');
    assert.equal(await root.locator('.name b').textContent(), original);
  }
  await snapshot('light-map');
  await act('top');
  await pin.click();
  const current = root.locator('.name b');
  const initialName = await current.textContent();
  await rename('Reading corner');
  await act('undo');
  assert.equal(await current.textContent(), initialName);
  await act('redo');
  assert.equal(await current.textContent(), 'Reading corner');

  // Drag within the living room. The review must include both changes.
  await pin.click();
  const box = await pin.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 20, y - 10, {steps: 6});
  await page.mouse.up();
  await act('review');
  const review = await root.locator('#dialog').textContent();
  assert.match(review, /Reading corner/);
  assert.match(review, /移动|moved/i);
  await root.locator('#dialog [data-act=close]').first().click();

  for (const [width, height] of [[360, 640], [780, 560], [360, 640]]) {
    await page.setViewportSize({width, height});
    await pin.waitFor();
    assert.equal(await current.textContent(), 'Reading corner');
    const stage = await root.locator('#stage').boundingBox();
    assert.ok(stage.width >= 260 && stage.height >= 240, 'Map collapsed at ' + width);
    const bounds = await root.locator('#maphead button:visible, .connect button:visible')
      .evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
    assert.ok(bounds.length >= 4 && bounds.every(b => b.left >= -1 && b.right <= width + 1 &&
      b.top >= -1 && b.bottom <= height + 1), 'Map controls overflow at ' + width);
  }
  await snapshot('mobile-light-map');
  await act('identify');
  await act('identifyOnce');
  await root.locator('[data-act=press]').waitFor();
  assert.deepEqual(await page.evaluate(() => window.fixture.services), []);
  await act('press');
  await root.locator('[data-act=press]').waitFor({state:'hidden'});
  await page.waitForFunction(() => window.fixture.services.length > 0);
  await pin.click();
  await snapshot('mobile-map-identify');
  await act('use');
  await root.locator('.pin.bound[data-id="lounge.glow"]').waitFor();
  await act('menu');
  await root.locator('#dialog [data-act=undo]').click();
  await root.locator('.pin.unbound[data-id="lounge.glow"]').waitFor();
  await act('exit');
  await act('discard');
  await root.waitFor({state:'hidden'});
  // Keep the legacy Identify check independent. No changes survived discard.
  assert.deepEqual(await page.evaluate(() => window.fixture.services.splice(0)), expectedPress);
  assert.deepEqual(await page.evaluate(() => window.fixture.calls.filter(type =>
    ['house_control/lights/save', 'house_control/bindings/save'].includes(type))), []);
  await page.setViewportSize({width:1200, height:800});
  console.log('Light map resize, drag, rename, undo/redo, simulated Identify and discard verified.');
}

async function saveLightMap(page, api, copy, snapshot) {
  const { root, act, pin, rename } = lightMap(page);
  const saves = () => page.evaluate(() =>
    window.fixture.calls.filter(type => type === 'house_control/lights/save').length);
  await page.locator('#openLightMap').click();
  await pin.click();
  await rename('Reading corner');
  await act('devices');
  await root.locator('[data-act=choose][data-v="light.master_main"]').click();
  await act('review');
  await root.locator('#dialog [data-act=save]').waitFor();
  assert.equal(await saves(), 0);
  const ack = root.locator('#ack');
  if (await ack.isVisible()) await ack.check();
  await snapshot('light-map-review');
  await act('save');
  await root.locator('#dialog').waitFor({state:'hidden'});
  assert.equal(await saves(), 1);
  await act('exit');
  await root.waitFor({state:'hidden'});
  const {result} = await api.call({type:'house_control/plans/get', plan_id:copy.id, target:'draft'});
  assert.equal(result.plan.metadata.revision, copy.draftRevision + 1);
  assert.equal(result.plan.floors[0].deviceAnchors.find(a => a.id === 'lounge.glow').name, 'Reading corner');
  assert.deepEqual(result.bindings, {'lounge.glow':'light.master_main', 'sleep.cove':'light.reading'});
  assert.deepEqual(await page.evaluate(() => window.fixture.services), expectedPress);
  console.log('Visual editor saved a light name and binding once and preserved unrelated links.');
  return result.plan.metadata.revision;
}

async function checkBindings(page, api, planId, snapshot) {
  const bedroom = page.locator('select[data-entity-anchor="sleep.cove"]');
  const office = page.locator('select[data-entity-anchor="office.glow"]');
  const area = page.locator('select[data-area-room="sleep"]');
  const services = () => page.evaluate(() => window.fixture.services);
  const saves = () => page.evaluate(() =>
    window.fixture.calls.filter(type => type === 'house_control/bindings/save').length);
  const preview = async () => {
    await page.locator('#saveBindBtn').click();
    await page.locator('#confirmBindings').waitFor();
    assert.equal(await saves(), 0);
  };
  const cancel = async () => {
    await page.locator('#modalBackdrop [data-modal-close]').first().click();
    await page.locator('#modalBackdrop').waitFor({state:'hidden'});
    assert.equal(await saves(), 0);
  };
  const fitsPhone = async selector => {
    const positions = await page.locator(selector).evaluateAll(nodes => nodes.map(node => {
      const {left, right} = node.getBoundingClientRect();
      return [left, right];
    }));
    assert.ok(positions.length && positions.every(([left, right]) =>
      left >= -1 && right <= 361 && right > left), 'Mobile layout overflow: ' + selector);
  };
  await page.locator('[data-do=lights]').first().click();
  await checkLightMap(page, snapshot);
  await bedroom.waitFor();
  await snapshot('bindings');
  await page.setViewportSize({width:360, height:640});
  await fitsPhone('select[data-entity-anchor]:visible, #identifyLights, #suggestBtn, #saveBindBtn');
  await snapshot('mobile-bindings');

  await page.locator('#identifyLights').click();
  const device = page.locator('#identifyDevice');
  await device.selectOption('light.reading');
  assert.equal(await page.locator('#identifyOnce').isDisabled(), true);
  await device.selectOption('light.master_main');
  await page.locator('#identifyOnce').click();
  await page.locator('#confirmIdentify').waitFor();
  await cancel();
  assert.deepEqual(await services(), []);

  await page.locator('#identifyLights').click();
  await device.selectOption('light.master_main');
  await page.locator('#identifyOnce').click();
  await page.locator('#confirmIdentify').waitFor();
  assert.deepEqual(await services(), []);
  await snapshot('mobile-identify');
  await page.locator('#confirmIdentify').click();
  await page.locator('#identifyAnchor:enabled').waitFor();
  assert.deepEqual(await services(), expectedPress);
  await page.locator('#identifyAnchor').selectOption('sleep.cove');
  await page.locator('#useAndNext').click();
  assert.notEqual(await device.inputValue(), 'light.master_main');
  assert.equal(await page.locator('#identifyAnchor').inputValue(), '');
  assert.equal(await page.locator('#confirmIdentify').isVisible(), false);
  await cancel();
  assert.equal(await bedroom.inputValue(), 'light.master_main');
  assert.deepEqual(await services(), expectedPress);

  // A device without an Identify button can still be linked manually.
  await page.locator('#identifyLights').click();
  await device.selectOption('light.reading');
  await page.locator('#identifyAnchor').selectOption('office.glow');
  await page.locator('#useIdentified').click();
  assert.equal(await office.inputValue(), 'light.reading');
  assert.equal(await bedroom.inputValue(), 'light.master_main');
  assert.equal(await saves(), 0);
  await office.selectOption('');

  // Suggestions should fill missing areas while respecting manual overrides.
  await bedroom.selectOption('light.reading');
  await page.locator('#suggestBtn').click();
  await page.waitForFunction(() => document.querySelector('house-control-panel').shadowRoot
    .querySelector('select[data-area-room="lounge"]')?.value === 'living_area');
  assert.equal(await bedroom.inputValue(), 'light.reading');
  await bedroom.selectOption('light.master_main');
  await office.selectOption('light.master_main');
  await preview();
  const ack = page.locator('#ackBindings');
  const confirm = page.locator('#confirmBindings');
  assert.equal(await ack.isVisible(), true);
  assert.equal(await confirm.isDisabled(), true);
  await fitsPhone('#modalBackdrop [role=dialog], #confirmBindings');
  await snapshot('mobile-binding-preview');
  await ack.check();
  assert.equal(await confirm.isEnabled(), true);
  await cancel();
  assert.equal(await office.inputValue(), 'light.master_main');
  assert.equal(await bedroom.inputValue(), 'light.master_main');
  await office.selectOption('');

  await page.setViewportSize({width:1200, height:800});
  await page.locator('[data-tab=bindings]').click();
  for (const en of [!english, english]) {
    await page.evaluate(value => window.fixture.language(value), en ? 'en-US' : 'zh-CN');
    assert.equal(await page.locator('[data-tab=edit]').textContent(), en ? 'Edit model' : '编辑模型');
    assert.equal(await bedroom.inputValue(), 'light.master_main');
  }
  await page.locator('#stage').click();
  assert.equal(await bedroom.inputValue(), 'light.master_main');
  await page.locator('[data-tab=edit]').click();
  await page.locator('#modalConfirmOk').waitFor();
  await cancel();
  await page.locator('#planSelect').selectOption('template:southlight');
  await page.locator('#modalConfirmOk').waitFor();
  await cancel();
  assert.equal(await page.locator('#planSelect').inputValue(), planId);
  assert.equal(await bedroom.inputValue(), 'light.master_main');

  for (const [room, entity] of [
    ['living_area', 'light.master_main'],
    ['master_area', 'switch.socket'],
    ['master_area', 'light.indicator'],
  ]) {
    await area.selectOption(room);
    await bedroom.selectOption(entity);
    await preview();
    assert.equal(await ack.isChecked(), false);
    assert.equal(await confirm.isDisabled(), true);
    await cancel();
    assert.equal(await bedroom.inputValue(), entity);
    assert.equal(await area.inputValue(), room);
  }
  await bedroom.selectOption('light.master_main');
  await preview();
  await snapshot('binding-preview');
  assert.equal(await ack.isVisible(), false);
  await confirm.click();
  await page.locator('[data-step=dashboard]').first().waitFor();
  assert.equal(await saves(), 1);
  assert.deepEqual(await services(), expectedPress);
  const {result} = await api.call({type:'house_control/plans/get', plan_id:planId, target:'published'});
  assert.deepEqual(result.bindings, {'sleep.cove':'light.master_main'});
  assert.equal(result.areaBindings.sleep, 'master_area');
  console.log('Verified simulated Identify, mobile layout, binding warnings, preview, cancel and save.');
}

async function checkBindingConflict(page, api, copy) {
  // A second editor saves while the first editor is reviewing a change.
  // Omit the event deliberately so the stale write reaches the server.
  await page.locator(`.tile[data-plan="${copy.id}"] [data-do=lights]`).click();
  await page.locator('#lightEditor [data-act=exit]').click();
  await page.locator('#lightEditor').waitFor({state:'hidden'});
  const bedroom = page.locator('select[data-entity-anchor="sleep.cove"]');
  await bedroom.selectOption('light.master_main');
  await page.locator('#saveBindBtn').click();
  await page.locator('#confirmBindings').waitFor();
  const get = {type:'house_control/plans/get', plan_id:copy.id, target:'draft'};
  const {result} = await api.call(get);
  const remote = {'sleep.cove':'light.reading'};
  await api.call({
    type:'house_control/bindings/save', plan_id:copy.id, expected_revision:copy.draftRevision,
    area_bindings:result.areaBindings, entity_bindings:remote,
    expected_area_bindings:result.areaBindings, expected_entity_bindings:result.bindings,
  });
  if (await page.locator('#ackBindings').isVisible()) await page.locator('#ackBindings').check();
  await page.locator('#confirmBindings').click();
  await page.locator('#modalBackdrop').waitFor({state:'hidden'});
  await page.locator('#syncNotice:visible').waitFor();
  assert.equal(await bedroom.inputValue(), 'light.master_main');
  assert.deepEqual((await api.call(get)).result.bindings, remote);
  await page.locator('#syncNotice button').click();
  await page.locator('#modalConfirmOk').click();
  await page.locator('#syncNotice').waitFor({state: 'hidden'});
  assert.equal(await bedroom.inputValue(), 'light.reading');
  assert.equal(await page.locator('#saveBindBtn').isDisabled(), true);
  console.log('Stale binding review cannot overwrite another editor. Local selection preserved.');
}

async function run() {
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
  const api = backend();
  try {
    const page = await browser.newPage({
      viewport: { width: 1300, height: 920 }, locale: 'zh-CN', serviceWorkers: 'block',
    });
    const errors = [];
    const snapshot = async name => {
      if (!process.env.HC_SCREENSHOT_DIR) return;
      await page.screenshot({ path: path.join(process.env.HC_SCREENSHOT_DIR, name + '.png') });
    };
    page.on('pageerror', e => errors.push(e.message));
    page.setDefaultTimeout(30000);
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === origin) {
        if (url.pathname === '/house-control') return route.fulfill({
          contentType: 'text/html',
          body: '<!doctype html><meta charset="utf-8"><style>body{margin:0}house-control-panel{display:block;height:100dvh}</style><body></body>',
        });
        if (/^\/house_control_static\/(ha-house-control(-panel)?|shared-[A-Z0-9]+)\.js$/.test(url.pathname)) {
          return route.fulfill({ contentType: 'text/javascript', path: path.join(frontend, path.basename(url.pathname)) });
        }
      }
      errors.push('Unrecognized network request');
      return route.abort();
    });
    await page.goto(origin + '/house-control');
    const first = selector => page.locator(selector).first();
    const step = action => first(`[data-step="${action}"]:visible`).click();
    const mountFromSidebar = async () => {
      assert.equal(await page.evaluate(() => localStorage.getItem('house_control.default.test')), null);
      await page.evaluate(() => {
        window.history.replaceState(null, '', '/house-control');
        window.fixture.mount();
      });
    };
    const checkAutoOpen = async id => {
      await mountFromSidebar();
      // Wait for the actual selection. The renderer can mount a placeholder
      // canvas before the HA list and model have both arrived.
      await page.waitForFunction(expected => {
        const panel = document.querySelector('house-control-panel');
        const root = panel.shadowRoot;
        return panel._planSource === 'published' && panel._viewMode === 'isometric' &&
          root.querySelector('.hc-plan')?.value === expected && root.getElementById('flowHost').hidden;
      }, id);
      await first('.mode-control #stage:visible').waitFor();
      await first('.hc-more:visible').click();
      await first('.hc-library-btn:visible').click();
      await first(`.tile[data-plan="${id}"]`).waitFor();
    };
    try {
      await page.exposeFunction('py', api.request);
      await page.evaluate(installFixture, {
        states: (await api.call({type:'fixture/states'})).result,
        language: english ? 'en-GB' : 'zh-CN',
      });
      assert.equal(await first('#flowHost h1').textContent(), english ? 'Create your floor plan' : '创建户型');
      await first('#flowHost [data-do=demo]').click();
      await first('.hc-tag:visible').waitFor();
      assert.equal(await first('.hc-name span').textContent(), english ? 'All lights' : '全屋灯光');
      assert.equal(await first('.hc-open span').textContent(), english ? 'Rooms' : '房间');
      await first('.hc-list [data-id=lounge] .hc-channel').click();
      await first('.hc-list [data-id="lounge.glow"] .hc-channel').click();
      const toggle = first('.hc-list [data-id="lounge.glow"] .hc-toggle:visible');
      const checked = await toggle.getAttribute('aria-checked');
      await toggle.click();
      await page.waitForFunction(old => {
        const root = document.querySelector('house-control-panel').shadowRoot;
        const button = root.querySelector('.hc-list [data-id="lounge.glow"] .hc-toggle');
        return button && button.getAttribute('aria-checked') !== old;
      }, checked);
      await page.evaluate(() => {
        window.fixture.canvas = document.querySelector('house-control-panel').shadowRoot.getElementById('stage');
      });
      for (const en of [!english, english]) {
        await page.evaluate(value => window.fixture.language(value), en ? 'en' : 'zh-Hans');
        assert.equal(await first('.hc-picker').textContent(), en ? 'Lounge' : '客厅');
        assert.equal(await first('.hc-rooms button span').textContent(), en ? 'Home' : '全屋');
        assert.equal(await first('.hc-open span').textContent(), en ? 'Lights' : '房间灯光');
        assert.equal(await first('.hc-edit').textContent(), en ? 'Edit floor plan' : '编辑户型');
        assert.equal(await first('.hc-name span').textContent(), en ? 'Lounge light' : '客厅主灯');
        assert.notEqual(await toggle.getAttribute('aria-checked'), checked);
        assert.ok(await page.evaluate(() => window.fixture.canvas ===
          document.querySelector('house-control-panel').shadowRoot.getElementById('stage')));
      }
      await first('.hc-undo:enabled').click();
      assert.equal(await toggle.getAttribute('aria-checked'), checked);
      await first('.hc-back').click();
      await first('.hc-back').click();
      assert.equal(await first('.hc-picker').textContent(), english ? 'Southlight' : '南窗');
      await snapshot('demo');
      assert.deepEqual(await page.evaluate(() => window.fixture.calls.filter(t =>
        !['house_control/plans/list', 'house_control/ha_context', 'lovelace/dashboards/list', 'lovelace/config'].includes(t)
      )), []);
      console.log('Southlight demo toggles a local light without HA writes.');
      await page.evaluate(() => window.fixture.mount());
      await first('[data-do=demo] img').waitFor();
      await snapshot('welcome');
      await first('#flowHost [data-do=template]').click();
      await first('#confirmNewPlanBtn').click();
      await first('[data-step=review]').waitFor();
      const planId = await page.evaluate(() => window.fixture.draft.id);
      assert.ok(planId && planId !== 'southlight');
      assert.equal(await page.evaluate(() => window.fixture.draft.floors[0].rooms.length), 8);
      assert.equal(await first('.pg-steps h1').textContent(), english ? 'Setup' : '配置进度');
      await snapshot('guide');
      await step('review');
      await step('white');
      await step('top');
      assert.equal(await first('[data-step=white]').getAttribute('aria-pressed'), 'true');
      await page.setViewportSize({width: 360, height: 640});
      const reviewTools = await page.locator('.pg-zoom button').evaluateAll(btns =>
        btns.map(b => b.getBoundingClientRect().top));
      assert.equal(reviewTools.length, 3);
      assert.ok(Math.max(...reviewTools) - Math.min(...reviewTools) < 1, 'Review zoom tools wrapped');
      await snapshot('mobile-review');
      await step('confirm');
      await page.setViewportSize({width: 1280, height: 900});
      await step('skip');
      await step('publish');
      assert.equal(await page.evaluate(() => window.fixture.published), null);
      await first('#modalConfirmOk').click();
      await step('dashboard');
      await first('#boardTarget option[value="dashboard-test"]').waitFor({state:'attached'});
      await first('#saveCard:enabled').waitFor();
      assert.equal(await first('#boardTarget').inputValue(), 'dashboard-test');
      assert.equal(await first('#planTarget').inputValue(), planId);
      assert.deepEqual(await page.locator('#themeTarget option').evaluateAll(opts => opts.map(o => o.value).sort()), ['natural', 'night']);
      await first('#dashCard canvas').waitFor();
      assert.equal(await first('#dashCard .hc-rooms button span').textContent(), english ? 'Home' : '全屋');
      await snapshot('dashboard');
      await first('#saveCard').click();
      await first('#saveCard').waitFor({ state: 'hidden' });
      await first('#openDashboard').waitFor();
      const { board, saved } = await page.evaluate(() => ({ board: window.fixture.board, saved: window.fixture.saved }));
      assert.equal(saved, 1);
      assert.equal(board.title, 'Test');
      const cards = board.views[0].sections.flatMap(section => section.cards);
      assert.equal(cards.length, 1);
      assert.equal(cards[0].type, 'custom:ha-house-control');
      assert.equal(cards[0].plan_id, planId);
      assert.equal(cards[0].show_draft, false);
      assert.equal(cards[0].sample, undefined);
      await page.evaluate(config => window.fixture.openCard(config), cards[0]);
      await first('ha-house-control canvas').waitFor();
      assert.equal(await first('ha-house-control').evaluate(card => card.loadedPlanSource), 'published');
      assert.equal(await first('ha-house-control').evaluate(card => card.plan.model.v1.id), planId);
      console.log('Created, reviewed and published a draft, verified the saved Lovelace sections card.');
      await first('.hc-more:visible').click();
      await first('.hc-progress:visible').click();
      assert.equal(new URL(page.url()).searchParams.get('mode'), 'guide');
      await page.evaluate(() => window.fixture.mount());
      await step('library');
      const tile = first('#flowHost .tile');
      await tile.waitFor();
      await page.evaluate(() => { window.fixture.incompleteList = true; });
      await mountFromSidebar();
      await first('#syncNotice button:visible').waitFor();
      assert.equal(await first('#startupStatus').isVisible(), true);
      assert.equal(await first('#flowHost [data-do=demo]').count(), 0);
      assert.equal(await first('#appShell').isVisible(), false);
      await first('#syncNotice button').click();
      await first('.mode-control #stage:visible').waitFor();
      assert.equal(await first('.hc-plan').inputValue(), planId);
      console.log('Incomplete list shows a retry action without exposing setup or the demo.');
      await checkAutoOpen(planId);
      console.log('A single published plan opens directly in 3D, with a route back to My plans.');
      assert.equal(await tile.getAttribute('data-plan'), planId);
      for (const width of [360, 780, 390, 1280]) {
        await page.setViewportSize({ width, height: 820 });
        await tile.waitFor();
        const bounds = await tile.boundingBox();
        assert.ok(bounds && bounds.x >= -1 && bounds.x + bounds.width <= width + 1, 'Library overflow at ' + width);
      }
      await first('.tile .art img').waitFor();
      await snapshot('library');
      await first('[data-do=boards]').click();
      await first('#removeCard:visible').waitFor();
      await page.setViewportSize({width:360, height:640});
      await snapshot('mobile-dashboard');
      await first('#themeTarget').selectOption('night');
      await first('#saveCard').click();
      await first('#saveCard').waitFor({state:'hidden'});
      const edited = await page.evaluate(() => window.fixture.board.views[0].sections[0].cards);
      assert.equal(edited.length, 1);
      assert.equal(edited[0].theme, 'night');
      await first('#reloadDashboard').click();
      page.once('dialog', dialog => dialog.accept());
      await first('#removeCard:visible').click();
      await first('#saveCard').waitFor({state:'hidden'});
      assert.equal(await page.evaluate(() => window.fixture.board.views[0].sections[0].cards.length), 0);
      await first('#modalBackdrop [data-modal-close]').click();
      console.log('Returned to Studio from a real card, updated and removed only that card.');
      await page.setViewportSize({width:1200, height:800});
      await checkBindings(page, api, planId, snapshot);
      await step('library');
      await first('.tile .meter b').waitFor();
      assert.equal(await first('.tile .meter b').textContent(), '1/7');
      console.log('Linked one mock light, returned to Setup and verified the count.');
      const action=async (id,act)=>{
        await first('.tile[data-plan="'+id+'"] [data-do=more]').click();
        await first('[data-do='+act+']').click();
        if(act==='rename') await first('#libraryName').fill('Renamed');
        await first('[data-do=accept]').click();
        await first('#modalBackdrop').waitFor({state:'hidden'});
      }
      const list=async()=> (await api.call({type:'house_control/plans/list'})).result.plans;
      await action(planId,'rename');
      await page.locator('.tile h2',{hasText:'Renamed'}).waitFor();
      const [renamed]=await list();
      assert.equal(renamed.draftRevision,3);
      assert.notEqual(renamed.publishedName,'Renamed');
      await action(planId,'duplicate');
      await first('[data-step=review]').waitFor();
      const copy=(await list()).find(p=>p.id!==planId);
      assert.equal(copy.lightCount,7);
      assert.equal(copy.boundLightCount,0);
      assert.equal(copy.draftRevision,1);
      assert.equal(copy.hasPublished,false);
      await step('library');
      await first(`.tile[data-plan="${copy.id}"]`).waitFor();
      await checkAutoOpen(planId);
      assert.equal(await page.locator('#flowHost .tile').count(), 2);
      await checkBindingConflict(page, api, copy);
      const editedRevision = await saveLightMap(page, api, copy, snapshot);
      await api.call({
        type: 'house_control/plans/publish', plan_id: copy.id,
        expected_revision: editedRevision, confirm: true,
      });
      await mountFromSidebar();
      await first(`.tile[data-plan="${copy.id}"]`).waitFor();
      assert.equal(await page.locator('#flowHost .tile').count(), 2);
      console.log('Draft-only copies do not block auto-open. Two published plans open My plans.');
      await action(copy.id,'delete');
      await first('.tile[data-plan="'+copy.id+'"]').waitFor({state:'hidden'});
      assert.equal((await list()).length,1);
      await action(planId,'delete');
      await first('[data-do=template]').waitFor();
      assert.equal((await list()).length,0);
      console.log('Renamed, protected public snapshot, duplicated, deleted, verified empty home.');
      const chooser = page.waitForEvent('filechooser');
      await first('[data-do=import]').click();
      await (await chooser).setFiles(path.resolve(__dirname,'../examples/plans/apt_50m2.yaml'));
      await first('.hc-import').waitFor();
      await first('#newPlanId').fill('from_file');
      await first('#confirmNewPlanBtn').click();
      await first('[data-step=review]').waitFor();
      assert.equal((await list())[0].id, 'from_file');
      await step('library');
      await first('.tile[data-plan="from_file"]').waitFor();
      await mountFromSidebar();
      await first('.tile[data-plan="from_file"]').waitFor();
      await first('[data-do=more]').click();
      await first('[data-do=default]').click();
      await first('.hcl-cap').waitFor();
      await page.evaluate(() => window.fixture.mount());
      await first('.hc-more:visible').click();
      await first('.hc-progress:visible').click();
      await first('[data-step=review]').waitFor();
      console.log('Imported a YAML draft and reopened the default plan.');
      assert.equal(await page.evaluate(() => window.fixture.services.length), 1);
      assert.deepEqual(await page.evaluate(() => window.fixture.failures), []);
      assert.deepEqual(errors, []);
      console.log('Published plan, library actions and responsive widths verified.');
    } catch (error) {
      console.error('Browser errors:', errors);
      console.error(await page.evaluate(() => {
        const root = document.querySelector('house-control-panel')?.shadowRoot;
        return {
          calls: window.fixture?.calls, failures: window.fixture?.failures,
          buttons: [...(root?.querySelectorAll('button') || [])].filter(b => b.getClientRects().length)
            .map(b => b.id || b.dataset.do || b.dataset.step || b.className).slice(0, 32),
          toast: root?.querySelector('#toast')?.textContent,
        };
      }));
      throw error;
    }
  } finally {
    api.close();
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
