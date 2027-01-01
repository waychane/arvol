// Exercise the installed module format in an isolated browser with a read-only
// plan endpoint and a recording HA adapter. Never forward a request to a host.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
const build = path.resolve(__dirname, '../custom_components/house_control/frontend');

async function mount(browser, tag, fixture, source = build) {
  const page = await browser.newPage({ viewport: { width: 1340, height: 844 }, serviceWorkers: 'block' });
  const errors = [];
  const origin = 'https://arvol.test';
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.setDefaultTimeout(15000);
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin && url.pathname === '/house-control') return route.fulfill({
      contentType: 'text/html', body: '<!doctype html><meta charset="utf-8"><style>body{margin:0}house-control-panel,ha-house-control{display:block;height:100dvh}</style><body></body>',
    });
    if (url.origin === origin && /^\/house_control_static\/(ha-house-control(-panel)?|shared-[A-Z0-9]+)\.js$/.test(url.pathname)) {
      return route.fulfill({ contentType: 'text/javascript', path: path.join(source, path.basename(url.pathname)) });
    }
    errors.push('Unexpected request');
    return route.abort();
  });
  await page.goto(origin + '/house-control');
  await page.addScriptTag({ type: 'module', url: '/house_control_static/ha-house-control.js' });
  if (tag === 'house-control-panel') {
    await page.addScriptTag({ type: 'module', url: '/house_control_static/ha-house-control-panel.js' });
  }
  await page.waitForFunction(name => customElements.get(name) !== undefined, tag);
  await page.evaluate(({ tag, plan, bindings, areaBindings = {}, states, language, summary }) => {
    const element = document.createElement(tag);
    const calls = [];
    const hass = {
      user: { id: 'test', is_admin: true }, connected: true, language, states,
      connection: { connected: true, subscribeEvents: async () => () => {} },
      async callService(domain, service, data) {
        calls.push({ domain, service, ...data });
      },
      async callWS({ type, plan_id }) {
        if (type === 'house_control/plans/list') return { plans: [summary] };
        if (type === 'house_control/ha_context') return { entities: [], areas: [], floors: [] };
        if (type === 'house_control/plans/get' && plan_id === plan.id) return structuredClone({
          source: 'published', plan, bindings, areaBindings, hasPublished: true, hasDraft: false,
        });
        if (type === 'house_control/plans/revisions') return { revisions: [] };
        if (type === 'lovelace/dashboards/list') return [];
        calls.push({ unexpected: type });
        throw Error('Unexpected write or read');
      },
    };
    element.hass = hass;
    if (tag === 'ha-house-control') element.setConfig({ type: 'custom:ha-house-control', plan_id: plan.id });
    document.body.replaceChildren(element);
    window.test = { calls, element, hass, sync() { element.hass = hass; } };
  }, { tag, ...fixture });
  await page.locator('.hc-tag:visible').first().waitFor();
  return { page, errors };
}

async function check(browser, tag) {
  const plan = structuredClone(require('../examples/plans/southlight.json'));
  plan.id = 'sample_home';
  plan.name = 'House <2>';
  const bindings = {
    'lounge.glow': 'light.shared', 'dining.glow': 'light.shared', 'kitchen.spots': 'switch.binary',
    'sleep.cove': 'light.sleep', 'office.glow': 'light.offline',
  };
  const states = {
    'light.shared': { state: 'on', attributes: { brightness: 153, supported_color_modes: ['brightness'] } },
    'switch.binary': { state: 'on' },
    'light.sleep': { state: 'off', attributes: { supported_color_modes: ['brightness'] } },
    'light.offline': { state: 'unavailable' },
  };
  const summary = { id: plan.id, name: plan.name, hasPublished: true, hasDraft: false,
    publishedRevision: 1, lightCount: 7, boundLightCount: 5 };
  const { page, errors } = await mount(browser, tag, { plan, bindings, states, summary, language: 'en' });
  const q = selector => page.locator(selector);
  const calls = () => page.evaluate(() => window.test.calls.splice(0));
  assert.equal(await q('.hc-picker').textContent(), plan.name);
  assert.equal(await q('.hc-tag').count(), 5);
  assert.match(await q('.hc-name small').textContent(), /2 of 4 on/);
  await q('.hc-only').click();
  assert.equal(await q('.hc-list .hc-row').count(), 3);
  await q('.hc-only').click();
  await q('.hc-list [data-id=lounge] .hc-channel').click();
  await q('.hc-power-off').click();
  await q('.hc-cancel').click();
  assert.deepEqual(await calls(), []);
  await q('.hc-power-off').click();
  await q('.hc-confirm').click();
  assert.deepEqual(await calls(), [{ domain: 'light', service: 'turn_off', entity_id: 'light.shared' }]);
  // Resolving callService without a state update must not change the UI.
  assert.equal(await q('.hc-undo').isDisabled(), true);
  assert.equal(await q('.hc-list .hc-toggle').getAttribute('aria-checked'), 'true');
  await page.evaluate(() => {
    window.test.hass.states['light.shared'].state = 'off';
    window.test.hass.language = 'zh-CN';
    window.test.sync();
  });
  assert.equal(await q('.hc-name span').textContent(), '客厅');
  await q('.hc-undo').click();
  assert.deepEqual(await calls(), [{ domain: 'light', service: 'turn_on', entity_id: 'light.shared', brightness_pct: 60 }]);
  await page.evaluate(() => {
    window.test.hass.states['light.shared'].state = 'on';
    window.test.sync();
  });
  await q('.hc-back').click();
  await q('.hc-range').press('ArrowRight');
  assert.deepEqual(await calls(), [{ domain: 'light', service: 'turn_on', entity_id: 'light.shared', brightness_pct: 61 }]);
  await q('.hc-overview').click();
  await q('.hc-overview-off').click();
  const off = await calls();
  assert.deepEqual(off.map(c => c.entity_id).sort(), ['light.shared', 'switch.binary']);
  assert.ok(off.every(c => c.service === 'turn_off'));
  await q('.hc-power-on').click();
  assert.deepEqual(await calls(), [{ domain: 'light', service: 'turn_on', entity_id: 'light.sleep' }]);
  // A native side rail can consume part of the foldable viewport. Both
  // hosts must restore the original canvas and leave the power buttons usable.
  await page.evaluate(() => {
    const style = window.test.element.style;
    style.setProperty('--safe-area-inset-right', '84px');
    style.setProperty('--safe-area-inset-bottom', '34px');
    window.test.hass.states['light.sleep'].state = 'on';
    window.test.sync();
  });
  await q('.hc-only').click();
  assert.equal(await q('.hc-list .hc-row').count(), 4);
  const panel = tag === 'house-control-panel';
  if (panel) {
    await q('.hc-more').click();
    await q('.hc-rail').click();
    await q('#panelRoot.safe-canvas').waitFor();
  }
  const sizes = [];
  for (const [width, height] of [[466, 678], [951, 669], [466, 678]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(left => { document.body.style.marginLeft = left; },
      panel && width > 700 ? '56px' : '0px');
    await page.waitForFunction(([w, h]) => {
      const root = window.test.element.shadowRoot;
      const rect = root.querySelector('.hc-render').getBoundingClientRect();
      const controls = [...root.querySelectorAll('.hc-tools button,.hc-layer,.hc-power button')];
      return (w > 700 ? rect.width > 500 : rect.width < 470) && rect.height > 200 &&
        controls.every(el => {
          const box = el.getBoundingClientRect();
          return box.right <= w - 83 && box.bottom <= h - 33;
        });
    }, [width, height]);
    // The surface must reach the edge while buttons stay above the gesture
    // area. A short embedded card should retain its intrinsic height.
    const layout = await page.evaluate(() => {
      const root = window.test.element.shadowRoot;
      const box = selector => root.querySelector(selector).getBoundingClientRect();
      const list = root.querySelector('.hc-list');
      return {
        edge: innerHeight - box('.hc-control').bottom,
        roomBottom: box('.hc-list .hc-row:last-child').bottom,
        listBottom: box('.hc-list').bottom,
        overflow: list.scrollHeight - list.clientHeight,
      };
    });
    if (panel || width === 466) assert.ok(Math.abs(layout.edge) <= 1);
    else assert.ok(layout.edge > 34);
    assert.equal(layout.overflow, 0);
    assert.ok(layout.roomBottom <= height - 33);
    assert.ok(layout.listBottom - layout.roomBottom < 3);
    sizes.push(await q('.hc-render').evaluate(el => [el.clientWidth, el.clientHeight]));
  }
  assert.deepEqual(sizes[0], sizes[2]);
  // Include the offline room again. A longer list must scroll within the
  // controls, keeping the last switch clear of both system insets.
  await q('.hc-only').click();
  await page.evaluate(() => {
    window.test.hass.language = 'en-US';
    window.test.sync();
  });
  assert.equal(await q('.hc-list .hc-row').count(), 5);
  const last = await q('.hc-list').evaluate(list => {
    list.scrollTop = list.scrollHeight;
    const rect = list.querySelector('.hc-row:last-child .hc-toggle').getBoundingClientRect();
    return {
      scroll: list.scrollTop, visible: rect.top >= list.getBoundingClientRect().top - 1,
      bottom: innerHeight - rect.bottom, right: innerWidth - rect.right,
    };
  });
  assert.ok(last.scroll > 0 && last.visible && last.bottom >= 33 && last.right >= 83, JSON.stringify(last));
  assert.deepEqual(await calls(), []);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(tag, 'shared confirmation, status, undo, filtering, dimming and whole-home actions passed');
}

if (require.main === module) (async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--enable-unsafe-swiftshader'] });
  try {
    for (const tag of ['house-control-panel', 'ha-house-control']) await check(browser, tag);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

module.exports = { mount };
