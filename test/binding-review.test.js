import test from 'node:test';
import assert from 'node:assert/strict';
import { identifyTarget, reviewLinks, reviewWarnings, sameLinks, suggestions } from '../src/editor/binding-review.js';

function fixture() {
  return {
    rooms: new Map([['room', {}], ['hall', {}]]),
    areas: new Map([['a', {}], ['b', {}]]),
    anchors: new Map(['desk', 'wall'].map(id => [id, { roomId: 'room' }])),
    entities: new Map([
      ['light.strip', { entity_id: 'light.strip', domain: 'light', area_id: 'a', identify_entity_id: 'button.find' }],
      ['light.other', { entity_id: 'light.other', domain: 'light', area_id: null }],
      ['switch.plug', { entity_id: 'switch.plug', domain: 'switch' }],
    ]),
    states: {
      'light.strip': { state: 'off' }, 'light.other': { state: 'on' }, 'switch.plug': { state: 'on' },
      'button.find': { state: 'unknown', attributes: { device_class: 'identify' } },
    },
    links: { areaBindings: {}, entityBindings: {} },
    touched: { anchors: new Set(), rooms: new Set() },
  };
}

test('Identify allows an unused Identify button but never a different button, switch, missing or offline device', () => {
  const { entities, states } = fixture();
  const light = entities.get('light.strip');
  assert.equal(identifyTarget(light, states), 'button.find');
  for (const id of ['light.strip', 'button.find']) {
    assert.equal(identifyTarget(light, { ...states, [id]: { ...states[id], state: 'unavailable' } }), null);
    assert.equal(identifyTarget(light, { ...states, [id]: undefined }), null);
  }
  assert.equal(identifyTarget({ ...light, domain: 'switch' }, states), null);
  assert.equal(identifyTarget({ ...light, identify_entity_id: 'switch.plug' }, states), null);
  states['button.find'].attributes.device_class = 'restart';
  assert.equal(identifyTarget(light, states), null);
});

test('Apply only unambiguous HA suggestions, preserve typed selections and explicit unlinks', () => {
  const context = fixture();
  const match = { domain: 'light', roomId: 'room', anchorId: 'desk', entityId: 'light.strip', reason: 'name_area' };
  const get = (rows = [match]) => suggestions({
    roomMatches: [{ roomId: 'room', suggestedHaAreaId: 'a' }], entitySuggestions: rows,
  }, context);
  assert.equal(get().anchors.get('desk').entityId, 'light.strip');
  const weak = suggestions({ roomMatches: [{ roomId: 'room', suggestedHaAreaId: 'a', autoMatch: false }],
    entitySuggestions: [match] }, context);
  assert.equal(weak.rooms.size + weak.anchors.size, 0);
  assert.equal(get([match, { ...match, anchorId: 'wall' }]).anchors.size, 0);
  assert.equal(get([match, { ...match, entityId: 'light.other' }]).anchors.size, 0);
  assert.equal(get([{ ...match, reason: undefined }]).anchors.size, 0);
  assert.equal(get([{ ...match, domain: 'switch', entityId: 'switch.plug' }]).anchors.size, 0);
  context.links.entityBindings = { wall: 'light.strip' };
  assert.equal(get().anchors.size, 0);
  context.links.entityBindings = { desk: 'light.other' };
  assert.equal(get().anchors.size, 0);
  context.links.entityBindings = {};
  context.links.areaBindings = { room: 'b' };
  assert.equal(get().anchors.size, 0);
  context.links.areaBindings = {};
  context.touched.rooms.add('room');
  assert.equal(get().rooms.size, 0);
  assert.equal(get().anchors.size, 0);
  context.touched.rooms.clear();
  context.touched.anchors.add('desk');
  assert.equal(get().anchors.size, 0);
});

test('Only new duplicates, switch assignments and area conflicts need acknowledgement', () => {
  const context = fixture();
  const before = { entityBindings: { desk: 'light.strip' }, areaBindings: { room: 'a' } };
  const shared = { ...before, entityBindings: { ...before.entityBindings, wall: 'light.strip' } };
  const { changes, warnings } = reviewLinks(before, shared, context);
  assert.deepEqual(changes, [{ kind: 'light', id: 'wall', from: undefined, to: 'light.strip' }]);
  assert.deepEqual(warnings.get('wall'), { warn: ['shared'], shared: ['desk'], review: true });
  assert.equal(warnings.get('desk').review, false);
  assert.deepEqual(reviewWarnings(reviewLinks(context.links, shared, context).warnings), [
    { ids: ['desk', 'wall'], warn: ['shared'] },
  ]);
  assert.equal(reviewLinks(shared, shared, context).warnings.get('wall').review, false);
  const moved = reviewLinks(before, { ...before, areaBindings: { room: 'b' } }, context);
  assert.deepEqual(moved.warnings.get('desk').warn, ['otherArea']);
  assert.equal(moved.warnings.get('desk').review, true);
  const replaced = reviewLinks(before, { ...before, entityBindings: { desk: 'switch.plug' } }, context);
  assert.deepEqual(replaced.warnings.get('desk').warn, ['switch']);
  assert.equal(replaced.changes[0].from, 'light.strip');
});

test('Unchanged missing references are preserved, removals reviewed and new offline links blocked', () => {
  const context = fixture();
  const old = { entityBindings: { desk: 'light.removed' }, areaBindings: { room: 'former' } };
  assert.equal(reviewLinks(old, old, context).blocked, false);
  assert.equal(reviewLinks(context.links, old, context).blocked, true);
  const removed = reviewLinks(old, context.links, context);
  assert.equal(removed.blocked, false);
  assert.equal(removed.changes.length, 2);
  assert.ok(removed.changes.every(change => !change.to));
  context.states['light.strip'].state = 'unavailable';
  assert.equal(reviewLinks(old, { ...old, entityBindings: { desk: 'light.strip' } }, context).blocked, true);
});

test('A save result must include the complete reviewed mappings, independent of key order', () => {
  const reviewed = { wall: 'light.other', desk: 'light.strip' };
  assert.ok(sameLinks({ desk: 'light.strip', wall: 'light.other' }, reviewed));
  assert.ok(!sameLinks({ ...reviewed, desk: 'light.other' }, reviewed));
  assert.ok(!sameLinks({ ...reviewed, unknown: 'light.other' }, reviewed));
  assert.ok(!sameLinks(undefined, {}));
});
