import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { FloorPlanStore } from '../mcp/store.js';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'hc-revision-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const plan = JSON.parse(readFileSync(new URL('../examples/plans/apt_50m2.json', import.meta.url)));
  return { root, store: new FloorPlanStore(root), plan };
}

test('the standalone MCP server localizes only the default name of a new floor', t => {
  const { root, store } = fixture(t);
  const firstFloor = fields => store.createPlan(fields).plan.floors[0].name;
  assert.equal(firstFloor({ id: 'home', language: 'zh-Hans' }), '一层');
  assert.equal(firstFloor({ id: 'other', language: 'en-GB' }), 'Main floor');
  assert.equal(firstFloor({ id: 'custom', language: 'en', floorName: '阁楼' }), '阁楼');
  assert.equal(new FloorPlanStore(root).getPlan('home').plan.floors[0].name, '一层');
});

test('history survives restart, undo, discard and recreating the same id', t => {
  const { root, store, plan } = fixture(t);
  assert.throws(() => store.createPlan({ id: 'p', asDraft: false }), /confirm/);
  for (let i = 1; i <= 35; i++) {
    const r = store.saveDraft('p', { ...plan, name: String(i) }, { expectedRevision: i - 1 });
    assert.equal(r.revision, i);
  }
  const fresh = new FloorPlanStore(root);
  const revisions = fresh.listRevisions('p');
  assert.equal(new Set(revisions.map(r => r.revisionId)).size, 35);
  const undo = fresh.undoDraft('p', { expectedRevision: 35 });
  assert.equal(undo.revision, 36);
  assert.equal(undo.plan.name, '34');
  fresh.discardDraft('p', { expectedRevision: 36 });
  const recreated = fresh.createPlan({ id: 'p' });
  assert.equal(recreated.revision, 37);
  const restored = fresh.restoreRevision('p', revisions.at(-1).revisionId);
  assert.equal(restored.revision, 38);
  assert.equal(restored.plan.name, '1');
  assert.throws(() => fresh.restoreRevision('p', revisions[0].revisionId, { toDraft: false }), /confirm/);
  assert.equal(fresh.getPlan('p', { target: 'published' }), null);
});

test('unwritable destination does not consume undo or add a failed revision', t => {
  const { root, store, plan } = fixture(t);
  store.saveDraft('p', plan);
  store.saveDraft('p', { ...plan, name: 'Second' });
  // A missing parent forces a write failure even in privileged CI environments.
  store.publishedDir = join(root, 'missing');
  assert.throws(() => store.publishPlan('p', { confirm: true }), { code: 'ENOENT' });
  const fresh = new FloorPlanStore(root);
  assert.equal(fresh.getPlan('p').plan.name, 'Second');
  assert.equal(fresh.listRevisions('p').length, 2);
  assert.equal(fresh.getPlan('p', { target: 'published' }), null);
  assert.equal(fresh.undoDraft('p').plan.name, plan.name);
});

test('a failure after installing a revision rolls it back and preserves the draft', t => {
  const { root, store, plan } = fixture(t);
  store.saveDraft('p', plan);
  // Staging succeeds but a directory cannot be backed up as a published JSON file.
  const obstruction = join(root, 'published', 'p.json');
  mkdirSync(obstruction);
  assert.throws(() => store.publishPlan('p', { confirm: true }));
  rmSync(obstruction, { recursive: true });
  const fresh = new FloorPlanStore(root);
  assert.equal(fresh.listRevisions('p').length, 1);
  assert.equal(fresh.getPlan('p').source, 'draft');
  assert.equal(fresh.publishPlan('p', { confirm: true }).revisionId, 'rev_0002');
});
