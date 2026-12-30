import test from 'node:test';
import assert from 'node:assert/strict';
import { markProgress, progressState, setupState } from '../src/editor/setup.js';

function host() {
  return {
    _hass: { user: { id: 'one' } }, _activePlanId: 'home', _serverRevision: 3,
    _bindings: {}, _hasDraft: true,
    _controller: { plan: { floors: [
      { deviceAnchors: [{ kind: 'light', id: 'a' }] },
      { deviceAnchors: [{ kind: 'sensor', id: 'b' }, { kind: 'light', id: 'c' }] },
    ] } },
  };
}
test('a skipped binding step applies only to this user, plan and reviewed revision', () => {
  const h = host();
  assert.equal(progressState(h).step, 2);
  markProgress(h, false);
  assert.equal(progressState(h).step, 3);
  markProgress(h, true);
  assert.equal(progressState(h).step, 4);
  for (const patch of [
    { _hass: { user: { id: 'other' } } }, { _activePlanId: 'another' },
    { _serverRevision: 4 }, { _pendingDraft: {} },
  ]) {
    const state = progressState({ ...h, ...patch });
    assert.equal(state.step, 2);
    assert.equal(state.skipped, false);
  }
  h._hasDraft = false;
  assert.equal(progressState(h).step, 5);
});

test('library and setup agree on active lights and ignore removed anchors', () => {
  const h = host();
  h._bindings = { a: 'light.first', b: 'light.unused', old: 'light.removed' };
  markProgress(h, false);
  const summary = setupState(h, {
    id: 'home', draftRevision: 3, hasDraft: true, lightCount: 2, boundLightCount: 1,
  });
  assert.deepEqual(progressState(h), summary);
  assert.deepEqual(summary, { count: 2, linked: 1, skipped: false, reviewed: true, step: 4 });
  h._controller.plan.floors = [{}];
  assert.equal(progressState(h).step, 4);
});
