import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { buildSync } from 'esbuild';
import { southlightPlan } from '../src/southlight.js';

const preview = readFileSync(new URL('../preview.html', import.meta.url), 'utf8').match(/<script>([\s\S]+?)<\/script>/)[1];
const studio = buildSync({
  entryPoints: ['src/editor/studio.js'], format: 'iife', globalName: 'studio', bundle: true, write: false,
}).outputFiles[0].text;

test('the preview keeps its language when switching between Southlight and the classic card', () => {
  for (const [language, search, expected] of [['zh-CN', '?lang=en', 'en'], ['en-US', '?lang=zh', 'zh'], ['zh-Hans', '', 'zh']]) {
    const card = { constructor: { getStubConfig: () => ({ sample: 'southlight' }) }, setConfig(c) { this.config = c; } };
    const swap = {};
    const document = {
      documentElement: {}, body: { classList: { toggle() {} } },
      querySelector: () => card, getElementById: id => id === 'swap' ? swap : {},
    };
    const location = { search };
    for (const sample of ['southlight', undefined]) {
      runInNewContext(preview, { document, location, navigator: { language }, URLSearchParams });
      assert.equal(card.config.language, expected);
      assert.equal(document.documentElement.lang.slice(0, 2), expected);
      assert.equal(card.config.sample, sample);
      location.search = swap.href;
    }
  }
});

// Run the actual offline UI in its WebGL fallback, without a GPU or HA.
async function openStudio(language, search) {
  const context = {
    window: {}, navigator: { language }, location: { search }, URLSearchParams, structuredClone,
    console: { warn() {}, error() {} }, Option: class { remove() {} },
  };
  runInNewContext(studio, context);
  const node = () => ({
    children: [], classList: { toggle() {} }, add() {}, querySelector: () => ({}),
    replaceChildren() { this.children = []; }, append(child) { this.children.push(child); },
  });
  const elements = {};
  context.document = {
    documentElement: {}, body: { dataset: {} }, getElementById: id => elements[id] ??= node(),
    createElement: node, querySelectorAll: () => [],
  };
  await context.studio.bootStudio();
  return { elements, api: context.window.__HOUSE_STUDIO__ };
}

test('offline Studio translates its own controls and sample but preserves imported names', async () => {
  const { elements, api } = await openStudio('zh-CN', '?lang=en');
  const room = () => elements.roomChips.children[1];
  assert.equal(room().textContent, 'Lounge');
  assert.match(elements.inspector.innerHTML, /Light Oak/);
  assert.doesNotMatch(elements.statsPanel.innerHTML + elements.inspector.innerHTML + elements.validationPanel.innerHTML, /\p{Script=Han}/u);
  const plan = southlightPlan(true);
  plan.floors[0].rooms[0].name = '客厅 A';
  api.loadPlan(plan);
  assert.equal(room().textContent, '客厅 A');
  room().onclick();
  assert.match(elements.inspector.innerHTML, /Save changes/);
  assert.match(elements.inspector.innerHTML, /客厅 A/);
  const chinese = await openStudio('zh-Hans', '');
  assert.equal(chinese.elements.roomChips.children[1].textContent, '客厅');
  assert.match(chinese.elements.inspector.innerHTML, /浅橡木/);
  assert.doesNotMatch(chinese.elements.inspector.innerHTML, /Light Oak/);
});
