/**
 * Atomic, revisioned floor plan store for the standalone Arvol MCP Server.
 *
 * Security & Separation of Concerns (Sections 11 & 13):
 *  - Plan IDs are strictly validated against safe slugs (no path traversal).
 *  - AI writes go to `drafts/` by default; `publishPlan` requires explicit `confirm: true`.
 *  - Entity bindings live in a separate `bindings/` directory and are never embedded in plan files.
 *  - Every draft mutation records an undo snapshot; every save/publish creates a numbered revision.
 */

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { isChinese } from '../src/locale.js';
import { SCHEMA_VERSION } from '../src/model/constants.js';
import { summarizePlan } from '../src/model/operations.js';
import { validateFloorPlan } from '../src/model/validation.js';

const SAFE_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/;
const MAX_UNDO = 30;

function assertSafeId(id, label = 'planId') {
  if (typeof id !== 'string' || !SAFE_ID_RE.test(id) || id.includes('..')) {
    throw new Error(`Invalid ${label} "${id}". Use 1–64 safe characters (a-z, 0-9, _, -, .).`);
  }
}

// Stage all files before replacing any of them. A synchronous I/O error
// must not consume the undo entry or leave a failed publish visible.
function commitFiles(changes) {
  const suffix = `.tmp.${process.pid}.${Date.now()}`;
  const entries = changes.map(([path, data]) => ({
    path, data, tmp: path + suffix, backup: path + suffix + '.bak',
  }));
  try {
    for (const e of entries) {
      if (e.data !== null) writeFileSync(e.tmp, JSON.stringify(e.data, null, 2) + '\n', 'utf8');
    }
    for (const e of entries) {
      if (existsSync(e.path)) {
        // Keep existing snapshots readable until the replacement is ready.
        copyFileSync(e.path, e.backup);
        e.backedUp = true;
      }
      if (e.data !== null) renameSync(e.tmp, e.path);
      else if (e.backedUp) rmSync(e.path);
      e.installed = true;
    }
  } catch (error) {
    for (const e of entries.reverse()) {
      if (e.installed && e.backedUp) renameSync(e.backup, e.path);
      else if (e.installed && e.data !== null) rmSync(e.path);
      else if (e.backedUp) rmSync(e.backup, { force: true });
      rmSync(e.tmp, { force: true });
    }
    throw error;
  }
  for (const e of entries) {
    if (!e.backedUp) continue;
    // A cleanup error after commit must not prompt the client to retry the write.
    try { rmSync(e.backup, { force: true }); }
    catch (error) { console.warn('Could not remove temporary revision backup:', error.code); }
  }
}

function readJSON(filePath) {
  if (!existsSync(filePath)) return null;
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

export class FloorPlanStore {
  constructor(dataDir) {
    this.dataDir = dataDir;
    this.publishedDir = join(dataDir, 'published');
    this.draftsDir = join(dataDir, 'drafts');
    this.revisionsDir = join(dataDir, 'revisions');
    this.undoDir = join(dataDir, 'undo');
    this.bindingsDir = join(dataDir, 'bindings');
    this.previewsDir = join(dataDir, 'previews');
    for (const dir of [this.publishedDir, this.draftsDir, this.revisionsDir, this.undoDir, this.bindingsDir, this.previewsDir]) {
      mkdirSync(dir, { recursive: true });
    }
  }

  _pubPath(id) { assertSafeId(id); return join(this.publishedDir, `${id}.json`); }
  _draftPath(id) { assertSafeId(id); return join(this.draftsDir, `${id}.json`); }
  _undoPath(id) { assertSafeId(id); return join(this.undoDir, `${id}.json`); }
  _bindPath(id) { assertSafeId(id); return join(this.bindingsDir, `${id}.json`); }
  _revDir(id) { assertSafeId(id); return join(this.revisionsDir, id); }

  listPlans() {
    const ids = new Set();
    for (const dir of [this.publishedDir, this.draftsDir]) {
      for (const file of readdirSync(dir)) {
        if (file.endsWith('.json')) ids.add(file.slice(0, -5));
      }
    }
    return [...ids].sort().map((id) => {
      const pub = readJSON(this._pubPath(id));
      const draft = readJSON(this._draftPath(id));
      const active = draft || pub;
      return {
        id,
        name: active?.name || id,
        hasPublished: Boolean(pub),
        hasDraft: Boolean(draft),
        publishedRevision: pub?.metadata?.revision ?? null,
        draftRevision: draft?.metadata?.revision ?? null,
        updatedAt: active?.metadata?.updatedAt || null,
        floorCount: active?.floors?.length ?? 0,
      };
    });
  }

  getPlan(id, { target = 'auto' } = {}) {
    assertSafeId(id);
    const draft = readJSON(this._draftPath(id));
    const pub = readJSON(this._pubPath(id));
    if (target === 'draft') {
      if (!draft) return null;
      return { plan: draft, source: 'draft', hasDraft: true, hasPublished: Boolean(pub) };
    }
    if (target === 'published') {
      if (!pub) return null;
      return { plan: pub, source: 'published', hasDraft: Boolean(draft), hasPublished: true };
    }
    if (draft) return { plan: draft, source: 'draft', hasDraft: true, hasPublished: Boolean(pub) };
    if (pub) return { plan: pub, source: 'published', hasDraft: false, hasPublished: true };
    return null;
  }

  createPlan({ id, name, height = 2.8, floorName, language, theme = 'natural', asDraft = true } = {}) {
    assertSafeId(id);
    if (!asDraft) throw new Error('Create a draft first, then use publish_plan with confirm: true.');
    if (existsSync(this._pubPath(id)) || existsSync(this._draftPath(id))) {
      throw new Error(`Plan "${id}" already exists. Use create_draft or duplicate_plan instead.`);
    }
    const now = new Date().toISOString();
    const plan = {
      schemaVersion: SCHEMA_VERSION,
      id,
      name: name || id,
      units: 'm',
      coordinateSystem: {
        origin: 'north_west',
        xAxis: 'east',
        zAxis: 'south',
        yAxis: 'up',
        rotationDirection: 'ccw_from_south',
      },
      theme,
      camera: { azimuth: 32, elevation: 48, mode: 'isometric' },
      floors: [{
        id: 'floor_1',
        name: floorName ?? (isChinese(language || Intl.DateTimeFormat().resolvedOptions().locale) ? '一层' : 'Main floor'),
        levelIndex: 0,
        height,
        rooms: [],
        walls: [],
        openings: [],
        furniture: [],
        deviceAnchors: [],
      }],
      metadata: {
        source: 'ai_mcp',
        scaleCalibrated: false,
        estimatedDimensions: true,
        uncertainItems: [],
        assumptions: [],
        revision: 1,
        createdAt: now,
        updatedAt: now,
      },
    };
    return { ...this.saveDraft(id, plan, { reason: 'create_draft', expectedRevision: 0 }), source: 'draft' };
  }

  createDraft(id, basePlan = null) {
    const existing = basePlan || this.getPlan(id)?.plan;
    if (!existing) return this.createPlan({ id });
    return { ...this.saveDraft(id, existing, { reason: 'create_draft' }), source: 'draft' };
  }

  duplicatePlan(sourceId, targetId, { name } = {}) {
    assertSafeId(sourceId, 'sourceId');
    assertSafeId(targetId, 'targetId');
    const src = this.getPlan(sourceId);
    if (!src) throw new Error(`Source plan "${sourceId}" not found.`);
    if (existsSync(this._pubPath(targetId)) || existsSync(this._draftPath(targetId))) {
      throw new Error(`Target plan "${targetId}" already exists.`);
    }
    const copy = structuredClone(src.plan);
    copy.id = targetId;
    if (name) copy.name = name;
    copy.metadata = {
      ...(copy.metadata || {}),
      revision: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      source: `duplicated_from:${sourceId}`,
    };
    const saved = this.saveDraft(targetId, copy, { reason: `duplicate:${sourceId}`, expectedRevision: 0 });
    return { ...saved, source: 'draft' };
  }

  _checkedPlan(id, expectedRevision) {
    const current = this.getPlan(id)?.plan;
    const revision = current?.metadata?.revision ?? 0;
    if (expectedRevision != null && (revision !== expectedRevision || (expectedRevision === 0 && current))) {
      const error = new Error(`Expected revision ${expectedRevision}, current revision ${revision}. Reload before saving.`);
      error.code = 'REVISION_CONFLICT';
      throw error;
    }
    return current;
  }

  saveDraft(id, plan, { reason = 'save_draft', expectedRevision, undoStack } = {}) {
    const prev = this._checkedPlan(id, expectedRevision);
    const changes = [];
    if (prev || undoStack) {
      const stack = undoStack ?? [...(readJSON(this._undoPath(id)) || []), prev];
      changes.push([this._undoPath(id), stack.slice(-MAX_UNDO)]);
    }
    const next = structuredClone(plan);
    next.id = id;
    const entry = this._snapshot(id, next, reason, prev);
    commitFiles([...changes, entry, [this._draftPath(id), next]]);
    return { plan: next, revision: next.metadata.revision, revisionId: entry[1].revisionId };
  }

  undoDraft(id, { expectedRevision } = {}) {
    this._checkedPlan(id, expectedRevision);
    const stack = readJSON(this._undoPath(id)) || [];
    if (!stack.length) throw new Error(`No undo history available for draft "${id}".`);
    const previous = stack.pop();
    const saved = this.saveDraft(id, previous, { reason: 'undo', expectedRevision, undoStack: stack });
    return { ...saved, remainingUndo: stack.length };
  }

  discardDraft(id, { expectedRevision } = {}) {
    this._checkedPlan(id, expectedRevision);
    if (!existsSync(this._draftPath(id))) return { discarded: false, message: `No active draft for "${id}".` };
    commitFiles([[this._undoPath(id), null], [this._draftPath(id), null]]);
    return { discarded: true, planId: id };
  }

  publishPlan(id, { confirm = false, expectedRevision = null } = {}) {
    assertSafeId(id);
    if (confirm !== true) {
      return {
        published: false,
        error: {
          code: 'CONFIRMATION_REQUIRED',
          message: 'Publishing a floor plan requires explicit user confirmation (confirm: true).',
          suggestion: 'Show the validation report, uncertain items, and 3D preview to the user first, then call publish_plan with confirm: true.',
        },
      };
    }
    const draft = readJSON(this._draftPath(id));
    if (!draft) {
      return {
        published: false,
        error: {
          code: 'NO_DRAFT',
          message: `No draft exists for plan "${id}".`,
          suggestion: 'Create or edit a draft first before publishing.',
        },
      };
    }
    const rev = draft.metadata?.revision ?? 0;
    if (expectedRevision !== null && expectedRevision !== undefined && rev !== expectedRevision) {
      return {
        published: false,
        error: {
          code: 'REVISION_CONFLICT',
          message: `Expected draft revision ${expectedRevision}, but current revision is ${rev}.`,
        },
      };
    }
    const validation = validateFloorPlan(draft);
    if (!validation.valid) {
      return {
        published: false,
        error: {
          code: 'VALIDATION_FAILED',
          message: `Cannot publish plan "${id}": ${validation.errorCount} validation error(s) remain.`,
          suggestion: 'Run get_validation_report or repair_plan to fix all errors before publishing.',
        },
        validation,
      };
    }
    const pub = structuredClone(draft);
    const entry = this._snapshot(id, pub, 'publish', draft);
    commitFiles([entry, [this._pubPath(id), pub], [this._draftPath(id), null], [this._undoPath(id), null]]);
    return {
      published: true,
      planId: id,
      revision: pub.metadata.revision,
      revisionId: entry[1].revisionId,
      summary: summarizePlan(pub),
    };
  }

  _snapshot(id, plan, reason, previous) {
    const dir = this._revDir(id);
    mkdirSync(dir, { recursive: true });
    let last = 0, latest;
    for (const file of readdirSync(dir)) {
      const match = /^rev_([0-9]+)\.json$/.exec(file);
      if (match && Number(match[1]) > last) {
        last = Number(match[1]);
        latest = file;
      }
    }
    const seq = last + 1;
    const prior = latest ? readJSON(join(dir, latest)).planRevision : 0;
    // Include discarded drafts. Importing or restoring a snapshot must not
    // revive an old client revision token or set the server's counter.
    const revision = Math.max(last, prior ?? 0, previous?.metadata?.revision ?? 0) + 1;
    plan.metadata = { ...plan.metadata, revision, updatedAt: new Date().toISOString() };
    const revId = `rev_${String(seq).padStart(4, '0')}`;
    const record = {
      revisionId: revId,
      planRevision: plan.metadata?.revision ?? seq,
      reason,
      createdAt: new Date().toISOString(),
      plan,
    };
    return [join(dir, `${revId}.json`), record];
  }

  listRevisions(id) {
    assertSafeId(id);
    const dir = this._revDir(id);
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
      .map((f) => {
        const rec = readJSON(join(dir, f));
        return {
          revisionId: rec.revisionId,
          planRevision: rec.planRevision,
          reason: rec.reason,
          createdAt: rec.createdAt,
          roomCount: (rec.plan?.floors || []).reduce((s, fl) => s + (fl.rooms?.length || 0), 0),
        };
      });
  }

  restoreRevision(id, revisionId, { toDraft = true, expectedRevision } = {}) {
    assertSafeId(id);
    assertSafeId(revisionId, 'revisionId');
    const rec = readJSON(join(this._revDir(id), `${revisionId}.json`));
    if (!rec?.plan) throw new Error(`Revision "${revisionId}" not found for plan "${id}".`);
    if (!toDraft) throw new Error('Restore into a draft first. After review, call publish_plan with confirm: true.');
    return this.saveDraft(id, rec.plan, { reason: `restore:${revisionId}`, expectedRevision });
  }

  getBindings(id) {
    assertSafeId(id);
    return readJSON(this._bindPath(id)) || { planId: id, areaBindings: {}, entityBindings: {}, updatedAt: null };
  }

  saveBindings(id, data) {
    assertSafeId(id);
    const record = {
      planId: id,
      areaBindings: data.areaBindings || {},
      entityBindings: data.entityBindings || {},
      updatedAt: new Date().toISOString(),
    };
    commitFiles([[this._bindPath(id), record]]);
    return record;
  }

  savePreviewFile(filename, content) {
    const safe = filename.replace(/[^a-zA-Z0-9_.-]/g, '_');
    const outPath = join(this.previewsDir, safe);
    writeFileSync(outPath, content);
    return outPath;
  }
}
