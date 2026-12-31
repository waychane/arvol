import assert from 'node:assert/strict';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { HomeAssistantClient } from '../mcp/ha-client.js';
import { createHouseControlMcpServer } from '../mcp/tools.js';
import { suggestEntityBindings } from '../src/ai/ha-matching.js';

function plan(...names) {
  return { floors: [{
    id: 'floor', rooms: [{ id: 'room', name: '主卧', rect: [0, 0, 4, 4] }],
    deviceAnchors: names.map((name, i) => ({ id: 'a' + i, roomId: 'room', kind: 'light', name })),
  }] };
}

const light = (name, entity_id = 'light.one', area_id = 'master') => ({ entity_id, name, area_id });
const context = (...entities) => ({ areas: [{ area_id: 'master', name: '主卧' }], entities });
const suggest = (names, ...entities) => suggestEntityBindings(plan(...names), context(...entities)).entitySuggestions;

test('light matching uses local names in either order and ignores unrelated lights and AI hints', () => {
  const doc = plan('床头灯带', '主卧书桌台灯');
  doc.floors[0].deviceAnchors[0].suggestedHaEntityId = 'light.desk';
  const lights = [light('书桌台灯', 'light.desk'), light('灯箱'), light('主卧床头灯带', 'light.strip')];
  for (const ordered of [lights, [...lights].reverse()]) {
    const { entitySuggestions } = suggestEntityBindings(doc, context(...ordered));
    assert.deepEqual(entitySuggestions.map(s => [s.anchorId, s.entityId]), [['a0', 'light.strip'], ['a1', 'light.desk']]);
    assert.ok(entitySuggestions.every(s => s.requiresConfirmation && s.reason === 'name_area'));
  }
  assert.deepEqual(suggest([undefined], light('a0')), []);
});

test('unassigned lights require a globally unique exact and informative name', () => {
  const name = '主卧床头灯带';
  const unassigned = light(name, 'light.one', null);
  assert.equal(suggest([name], unassigned)[0].reason, 'name_only');
  assert.deepEqual(suggest(['床头灯带'], unassigned), []);
  assert.deepEqual(suggest(['灯带'], light('灯带', 'light.one', null)), []);
  assert.deepEqual(suggest([name], unassigned, light(name, 'light.other', 'guest')), []);
  assert.deepEqual(suggest([name], unassigned, light(name, 'light.other')), []);
  assert.deepEqual(suggest([name, name], unassigned), []);
  assert.deepEqual(suggest([name], { entity_id: 'light.one', name }), []);
});

test('skip conflicts, wrong areas, offline, generic switches, appliances, and numbered spots', () => {
  const name = '窗边灯带';
  assert.deepEqual(suggest([name, '主卧窗边灯带'], light(name)), []);
  assert.deepEqual(suggest([name], light(name), { ...light('主卧窗边灯带', 'light.two'), available: false }), []);
  for (const e of [light(name, 'light.one', 'guest'), { ...light(name), state: 'unknown' },
    { ...light(name), available: false }, { ...light(name), auto_match: false },
    light(name, 'switch.one'), light(name, 'light.desk_indicator')]) {
    assert.deepEqual(suggest([name], e), []);
  }
  for (const label of ['主卧灯', '射灯 2', '射灯 A', '射灯（二）', '主卧轨道射灯 ０２', 'Spot Light 04', '筒灯', '灯 1',
    '床头灯带（旧绑定）', '猫砂盆灯', '摄像头指示灯', 'Washer Light', 'Status LED']) {
    assert.deepEqual(suggest([label], light(label)), [], label);
  }
});

test('duplicate room names on separate floors cannot both claim a single area', () => {
  const doc = plan('窗边台灯');
  doc.floors.push({ id: 'upper', rooms: [{ id: 'upper_room', name: '主卧', rect: [0, 0, 4, 4] }] });
  const ctx = context(light('窗边台灯'));
  const result = suggestEntityBindings(doc, ctx);
  assert.ok(result.roomMatches.every(m => m.autoMatch === false));
  assert.deepEqual(result.entitySuggestions, []);
  const explicit = suggestEntityBindings(doc, ctx, { areaBindings: { room: 'master' } });
  assert.equal(explicit.entitySuggestions[0].roomId, 'room');
});

test('a weak room ID substring cannot pre-fill an area or light', () => {
  const doc = plan('窗边台灯');
  const ctx = { areas: [{ area_id: 'living_room', name: '客厅' }], entities: [light('窗边台灯', 'light.desk', 'living_room')] };
  const result = suggestEntityBindings(doc, ctx);
  assert.equal(result.roomMatches[0].autoMatch, false);
  assert.deepEqual(result.entitySuggestions, []);
  const explicit = suggestEntityBindings(doc, ctx, { areaBindings: { room: 'living_room' } });
  assert.equal(explicit.entitySuggestions[0].reason, 'name_area');
});

test('standalone MCP honors saved room mappings and reserves bound lights in both directions', async () => {
  const doc = plan('窗边台灯');
  const haContext = context(light('窗边台灯', 'light.one', 'second'));
  haContext.areas.push({ area_id: 'second', name: '主卧' });
  const saved = { areaBindings: {}, entityBindings: {} };
  const store = { getPlan: () => ({ plan: doc }), getBindings: () => saved };
  const server = createHouseControlMcpServer({ store, haClient: {} });
  const client = new Client({ name: 'matching-test', version: '1.0.0' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  const request = async () => {
    const res = await client.callTool({ name: 'suggest_entity_bindings', arguments: { planId: 'home', haContext } });
    return JSON.parse(res.content[0].text);
  };
  try {
    await server.connect(a);
    await client.connect(b);
    const initial = await request();
    assert.deepEqual(initial.entitySuggestions, []);
    assert.equal(initial.roomMatches[0].suggestedHaAreaId, null);
    saved.areaBindings.room = 'second';
    assert.equal((await request()).entitySuggestions[0].entityId, 'light.one');
    for (const map of [{ a0: 'light.other' }, { other: 'light.one' }]) {
      saved.entityBindings = map;
      assert.deepEqual((await request()).entitySuggestions, []);
    }
  } finally {
    await client.close();
    await server.close();
  }
});

test('standalone client distinguishes unassigned lights from failed or hidden area lookups', async t => {
  const ha = new HomeAssistantClient({ url: 'https://offline.invalid', token: 'offline', mockFile: null });
  const labels = ['窗边台灯', '床头灯带', '书桌台灯', '床尾灯带'];
  const states = labels.map((friendly_name, i) => ({
    entity_id: 'light.l' + i, attributes: { friendly_name }, state: 'off',
  }));
  t.mock.method(globalThis, 'fetch', async url => {
    assert.equal(url, 'https://offline.invalid/api/states');
    return { ok: true, json: async () => states };
  });
  const lookup = t.mock.method(ha, '_haTemplate', async () => ({
    'light.l0': 'master', 'light.l1': null, 'light.l2': 'other',
  }));
  const entities = await ha.listEntities();
  const [template] = lookup.mock.calls[0].arguments;
  assert.match(template, /area_id\(e.entity_id\)/);
  assert.match(template, /is_hidden_entity/);
  assert.deepEqual(suggest(labels, ...entities).map(s => s.reason), ['name_area', 'name_only']);
  lookup.mock.mockImplementation(async () => { throw new Error('offline'); });
  assert.deepEqual(suggest(labels, ...await ha.listEntities()), []);
});
