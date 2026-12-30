import test from 'node:test';
import assert from 'node:assert/strict';
import { changeDashboard, findDashboardCards, saveDashboard } from '../src/editor/dashboard.js';

const board = { mode: 'storage', id: 'wall', url_path: 'wall-panel', title: 'Wall' };
const base = { action: 'add', planId: 'home', index: 0, theme: 'night', viewMode: 'top' };
const card = { type: 'custom:ha-house-control', plan_id: 'home', view_mode: 'top', theme: 'night', show_draft: false };
const sensor = { type: 'sensor', entity: 'sensor.example' };
const doc = { title: 'Overview', views: [{ path: 'family', cards: [sensor] }] };

function setup() {
  const api = {
    user: { is_admin: true },
    config: structuredClone(doc),
    list: [board],
    saves: [],
    async callWS(msg) {
      switch (msg.type) {
        case 'lovelace/dashboards/list': return api.list;
        case 'house_control/plans/get':
          assert.equal(msg.target, 'published');
          return { source: api.source || 'published', plan: { id: msg.plan_id } };
        case 'lovelace/config':
          assert.equal(msg.url_path, board.url_path);
          return structuredClone(api.config);
        case 'lovelace/config/save':
          assert.equal(msg.url_path, board.url_path);
          api.saves.push(msg.config);
          if (!api.ignore) api.config = msg.config;
          return;
        default: assert.fail(msg.type);
      }
    },
  };
  return api;
}

test('appends to cards without rewriting unrelated data or mutating the snapshot', () => {
  const edited = changeDashboard(doc, base);
  assert.deepEqual(edited, { title: 'Overview', views: [{ path: 'family', cards: [sensor, card] }] });
  assert.deepEqual(doc.views[0].cards, [sensor]);
  assert.throws(() => changeDashboard(edited, base), /duplicate/);
  assert.throws(() => changeDashboard(edited, { ...base, action: 'remove', index: 2 }), /ambiguous/);
  assert.deepEqual(changeDashboard(edited, { ...base, action: 'remove' }), doc);
});

test('section placement is full-width and updates preserve existing user options', () => {
  const section = { type: 'grid', cards: [sensor] };
  const config = { views: [{ type: 'sections', max_columns: 2, sections: [section] }] };
  const edited = changeDashboard(config, base);
  assert.deepEqual(edited.views[0].sections, [section, {
    type: 'grid', column_span: 2, cards: [{ ...card, grid_options: { columns: 'full', rows: 'auto' } }],
  }]);
  const target = edited.views[0].sections[1].cards[0];
  target.title = 'Preserve me';
  target.visibility = [{ condition: 'screen', media_query: 'screen' }];
  target.show_draft = true;
  const changed = changeDashboard(edited, { ...base, action: 'update', theme: 'architectural' });
  assert.deepEqual(changed.views[0].sections[1].cards, [{ ...target, theme: 'natural', show_draft: false }]);
  assert.deepEqual(changeDashboard(changed, { ...base, action: 'remove' }).views[0].sections[0], section);
  assert.equal(changeDashboard({ views: [] }, base).views[0].type, 'sections');
});

test('re-adding reuses a blank grid without adopting a restricted section', () => {
  const restricted = { type: 'grid', cards: [], visibility: [{ condition: 'user', users: ['example'] }] };
  const config = { views: [{ type: 'sections', sections: [restricted] }] };
  const added = changeDashboard(config, base);
  assert.deepEqual(added.views[0].sections[0], restricted);
  const removed = changeDashboard(added, { ...base, action: 'remove' });
  assert.deepEqual(changeDashboard(removed, base), added);
});

test('generated dashboards, unknown layouts and occupied panel views are left alone', () => {
  for (const config of [
    null, {}, { strategy: {}, views: [] }, { views: [{ strategy: {} }] },
    { views: [{ type: 'custom:view' }] }, { views: [{ panel: true, cards: [sensor] }] },
    { views: [{ type: 'sections', sections: {} }] },
  ]) assert.throws(() => changeDashboard(config, base), /unsupported/);
  assert.equal(changeDashboard({ views: [{ type: 'panel' }] }, base).views[0].cards[0].plan_id, 'home');
});

test('multiple matches or nested cards block all automatic changes', () => {
  for (const cards of [[{ type: 'conditional', card }], [{ type: 'grid', cards: [card] }], [card, card]]) {
    for (const action of ['add', 'update', 'remove']) {
      assert.throws(() => changeDashboard({ views: [{ cards }] }, { ...base, action }), /duplicate|ambiguous/);
    }
  }
});

test('only published card matches yield dashboard links and failures are isolated', async () => {
  const hass = setup();
  hass.config.views[0].cards.push({ ...card, show_draft: true });
  hass.config.views.push({ path: 'plan area', sections: [{ type: 'grid', cards: [card] }] });
  hass.list = [board, { url_path: 'bad-path' }, { url_path: '//invalid' }];
  assert.deepEqual(await findDashboardCards(hass, 'home'), [{ title: 'Wall', url: '/wall-panel/plan%20area' }]);
  assert.deepEqual(await findDashboardCards(hass, 'other'), []);
  assert.equal(hass.saves.length, 0);
});

test('only admins may save to a listed unchanged storage dashboard', async () => {
  for (const setupChange of [
    api => { api.user.is_admin = false; },
    api => { api.list = []; },
    api => { api.list = [{ ...board, id: 'other' }]; },
    api => { api.list = [{ ...board, mode: 'yaml' }]; },
    api => { api.config.views[0].title = 'Changed'; },
    api => { api.source = 'draft'; },
  ]) {
    const api = setup();
    setupChange(api);
    await assert.rejects(saveDashboard(api, board, doc, base));
    assert.equal(api.saves.length, 0);
  }
  const api = setup();
  await assert.rejects(saveDashboard(api, { ...board, mode: 'yaml' }, doc, base), /readonly/);
  await assert.rejects(saveDashboard(api, board, doc, base, () => false), /changed/);
  assert.equal(api.saves.length, 0);
});

test('successful and uncertain writes are read back and never retried automatically', async () => {
  const api = setup();
  await saveDashboard(api, board, doc, base);
  assert.deepEqual(api.config.views[0].cards, [sensor, card]);
  assert.equal(api.saves.length, 1);
  api.ignore = true;
  await assert.rejects(saveDashboard(api, board, api.config, { ...base, action: 'remove' }), /unverified/);
  assert.equal(api.saves.length, 2);
});

test('discovery never fetches the contents of YAML dashboards', async () => {
  const api = setup();
  api.list = [{ ...board, mode: 'yaml' }];
  api.config.views[0].cards = [card];
  const calls = [];
  const read = api.callWS;
  api.callWS = msg => { calls.push(msg.type); return read(msg); };
  assert.deepEqual(await findDashboardCards(api, 'home'), []);
  assert.deepEqual(calls, ['lovelace/dashboards/list']);
});
