/**
 * Offline smoke test of the built HA modules. Run after npm run build with
 * Playwright and Chromium available: node scripts/verify-flow.cjs
 * All requests are intercepted. No HA host, account, or credentials are used.
 */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');

const frontend = path.resolve(__dirname, '../custom_components/house_control/frontend');
const origin = 'https://house-control.test';

function backend() {
  const proc = require('node:child_process').spawn(process.env.PYTHON || 'python3',
    ['-B', path.join(__dirname, 'flow-backend.py')], { stdio: ['pipe', 'pipe', 'inherit'] });
  const pending = new Map();
  let seq = 0;
  require('node:readline').createInterface({ input: proc.stdout }).on('line', line => {
    const reply = JSON.parse(line);
    const p = pending.get(reply.id);
    pending.delete(reply.id);
    if (reply.error) p.reject(Error(reply.error));
    else p.resolve(reply);
  });
  proc.on('exit', () => {
    for (const p of pending.values()) p.reject(Error('Test backend exited'));
    pending.clear();
  });
  const call = msg => new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    proc.stdin.write(JSON.stringify({ msg, id }) + '\n');
  });
  return { call, close: () => proc.stdin.end() };
}

async function installFixture() {
  await import('/house_control_static/ha-house-control.js');
  await import('/house_control_static/ha-house-control-panel.js');
  const f = window.fixture = {
    calls: [], failures: [], draft: null, published: null, saved: 0,
    board: { title: 'Test', views: [{ type: 'sections', sections: [] }] },
  };
  const fail = msg => { f.failures.push(msg); throw Error(msg); };
  const hass = {
    user: { id: 'test', is_admin: true }, connected: true, language: 'zh-CN', states: {},
    connection: { connected: true, subscribeEvents: async cb => {f.cb=cb;return ()=>{f.cb=null}} },
    callService: async () => fail('Unexpected device command'),
    async callWS(msg) {
      f.calls.push(msg.type);
      if (msg.type === 'house_control/plans/list' && f.incompleteList) {
        f.incompleteList = false;
        return {};
      }
      if(msg.type.startsWith('house_control/')){
        const {result,events}=await window.py(msg);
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
      await page.exposeFunction('py', api.call);
      await page.evaluate(installFixture);
      await first('#flowHost [data-do=demo]').click();
      const toggle = first('.hc-toggle:visible');
      const checked = await toggle.getAttribute('aria-checked');
      await toggle.click();
      await page.waitForFunction(old => {
        const root = document.querySelector('house-control-panel').shadowRoot;
        const button = [...root.querySelectorAll('.hc-toggle')].find(el => el.getClientRects().length);
        return button && button.getAttribute('aria-checked') !== old;
      }, checked);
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
      await snapshot('guide');
      await step('review');
      await step('white');
      await step('top');
      assert.equal(await first('[data-step=white]').getAttribute('aria-pressed'), 'true');
      await page.setViewportSize({width: 360, height: 640});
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
      await first('[data-do=lights]').click();
      await first('[data-entity-anchor]').selectOption('light.master_main');
      await first('#saveBindBtn').click();
      await first('[data-step=dashboard]').waitFor();
      await step('library');
      await first('.tile .meter b').waitFor();
      assert.equal(await first('.tile .meter b').textContent(), '1 / 7');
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
      await api.call({
        type: 'house_control/plans/publish', plan_id: copy.id,
        expected_revision: copy.draftRevision, confirm: true,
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
