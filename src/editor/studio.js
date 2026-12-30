/**
 * Standalone Interactive 3D Floor Plan Studio & Lightweight Correction UI.
 * Works completely offline in any browser (desktop, iPad, iPhone Safari) without Home Assistant.
 * Also exposes `window.__HOUSE_STUDIO__` for deterministic screenshot capture and automated testing.
 */

import { FLOOR_MATERIALS, THEMES } from '../model/constants.js';
import { exportPlanJSON } from '../importers/json.js';
import { exportPlanYAML, readPlanFile } from '../importers/yaml.js';
import { createFloorPlanScene } from '../renderer/scene.js';
import { CorrectionController, applyFurnitureInputs } from './correction.js';
import { samplePlan, samples } from './samples.js';
import { SAMPLE_ID } from '../southlight.js';

export async function bootStudio() {
  const qs = new URLSearchParams(location.search);
  const initialSample = qs.get('plan') || SAMPLE_ID;
  const initialTheme = THEMES.includes(qs.get('theme')) ? qs.get('theme') : 'natural';
  const initialView = qs.get('view') === 'top' ? 'top' : 'isometric';
  const initialLowQuality = qs.get('lowQuality') === '1';

  const canvas = document.getElementById('stage');
  const sampleSel = document.getElementById('sampleSelect');
  const floorSel = document.getElementById('floorSelect');
  const roomChips = document.getElementById('roomChips');
  const inspectorEl = document.getElementById('inspector');
  const validationEl = document.getElementById('validationPanel');
  const statsEl = document.getElementById('statsPanel');
  const fileInput = document.getElementById('fileInput');
  const undoBtn = document.getElementById('undoBtn');
  const redoBtn = document.getElementById('redoBtn');
  const repairBtn = document.getElementById('repairBtn');
  const viewIsoBtn = document.getElementById('viewIsoBtn');
  const viewTopBtn = document.getElementById('viewTopBtn');
  const lowQBtn = document.getElementById('lowQBtn');
  const fallbackEl = document.getElementById('webglFallback');

  const chinese = /^zh/i.test(navigator.language);
  for (const s of samples) sampleSel.add(new Option(chinese ? s.zh : s.en, s.id));
  sampleSel.value = samples.some(s => s.id === initialSample) ? initialSample : SAMPLE_ID;
  const currentPlan = samplePlan(sampleSel.value, chinese);
  let scene = null;
  let currentTheme = initialTheme;
  let currentView = initialView;
  let lowQuality = initialLowQuality;

  document.body.dataset.theme = currentTheme;

  const controller = new CorrectionController(currentPlan, {
    onChange: ({ reason, plan, selected }) => {
      if (scene && (reason === 'mutate' || reason === 'undo' || reason === 'redo' || reason === 'load')) {
        scene.setPlan(plan, { keepCamera: reason !== 'load' });
      }
      if (scene) scene.setSelected(selected);
      renderUI();
    },
  });

  try {
    scene = createFloorPlanScene(canvas, controller.plan, {
      theme: currentTheme,
      viewMode: currentView,
      lowQuality,
      preserveDrawingBuffer: true,
      editable: true,
      onPick: (hit) => {
        if (hit?.kind === 'room' || hit?.kind === 'furniture') {
          controller.select({ kind: hit.kind, id: hit.id });
        } else {
          controller.select(null);
        }
      },
      onMoveFurniture: ({ id, position }) => {
        controller.moveFurniture(id, position);
      },
      onFloorChange: () => controller.select(null),
    });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    if (fallbackEl) fallbackEl.hidden = false;
  }

  function applyTheme(t) {
    currentTheme = t;
    document.body.dataset.theme = t;
    scene?.setTheme(t);
    document.querySelectorAll('[data-theme-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeBtn === t);
    });
  }

  function applyView(v, instant = false) {
    currentView = v;
    scene?.setViewMode(v, { instant });
    viewIsoBtn.classList.toggle('active', v === 'isometric');
    viewTopBtn.classList.toggle('active', v === 'top');
  }

  function renderUI() {
    const plan = controller.plan;
    const val = controller.validation;
    const norm = val.normalized;

    undoBtn.disabled = !controller.canUndo;
    redoBtn.disabled = !controller.canRedo;
    lowQBtn.classList.toggle('active', lowQuality);

    // Floors selector
    floorSel.replaceChildren();
    for (const f of plan.floors || []) {
      floorSel.add(new Option(f.name || f.id, f.id));
    }
    floorSel.hidden = (plan.floors || []).length < 2;
    if (scene?.floorId) floorSel.value = scene.floorId;

    // Room focus chips
    const activeFloor = (norm?.floors || plan.floors || []).find((f) => f.id === (scene?.floorId || plan.floors[0]?.id)) || plan.floors[0];
    roomChips.replaceChildren();
    const allBtn = document.createElement('button');
    allBtn.className = 'btn';
    allBtn.textContent = '全部 All';
    allBtn.onclick = () => { scene?.focusRoom(null); controller.select(null); };
    roomChips.append(allBtn);

    for (const r of activeFloor?.rooms || []) {
      const btn = document.createElement('button');
      btn.className = 'btn' + (controller.selected?.kind === 'room' && controller.selected.id === r.id ? ' active' : '');
      btn.textContent = r.name;
      btn.onclick = () => {
        scene?.focusRoom(r.id);
        controller.select({ kind: 'room', id: r.id });
      };
      roomChips.append(btn);
    }

    // Stats
    const st = val.stats || { rooms: 0, walls: 0, furniture: 0, totalAreaM2: 0, sharedWalls: 0, openings: 0 };
    statsEl.innerHTML = `
      <div class="stat"><b>${st.totalAreaM2}㎡</b><span>总面积 Area</span></div>
      <div class="stat"><b>${st.rooms}</b><span>房间 Rooms</span></div>
      <div class="stat"><b>${st.furniture}</b><span>家具 Items</span></div>
      <div class="stat"><b>${st.walls}</b><span>墙体 Walls</span></div>
      <div class="stat"><b>${st.sharedWalls}</b><span>共享墙 Shared</span></div>
      <div class="stat"><b>${st.openings}</b><span>门窗 Openings</span></div>
    `;

    // Validation & uncertain items
    const uncertain = plan.metadata?.uncertainItems || [];
    const badge = val.valid
      ? `<span class="badge ok">✓ 校验通过 Valid</span>`
      : `<span class="badge err">${val.errorCount} Errors</span>`;
    const issuesHtml = [
      ...val.issues.map((i) => `<div class="issue ${i.severity}"><b>${i.code}</b>: ${escapeHtml(i.message)}<small>${escapeHtml(i.suggestion || '')}</small></div>`),
      ...uncertain.map((u) => `<div class="issue"><b>待确认 Uncertain</b>: ${escapeHtml(u.message)}</div>`),
    ].join('') || `<div class="issue">${chinese ? '未发现几何或结构错误。' : 'No issues detected.'}</div>`;

    validationEl.innerHTML = `<h3>校验与待确认 Validation ${badge}</h3><div class="issue-list">${issuesHtml}</div>`;

    // Selection Inspector (Lightweight Correction)
    const sel = controller.findSelectedObject();
    if (!sel) {
      inspectorEl.innerHTML = `
        <h3>轻量校正 Correction</h3>
        <div style="color:var(--muted);font-size:12.5px">点击模型中的房间或家具即可编辑名称、位置、尺寸、旋转或删除；拖动已选中的家具可在地面平移。</div>
        <div class="field">
          <label>全屋地板</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}">${m.zh} (${m.name})</option>`).join('')}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="applyAllFloorBtn">应用到所有房间</button>
        </div>
        <div class="field">
          <label>比例校准</label>
          <input class="ctrl" id="scaleFactorInput" type="number" step="0.01" value="1.00" min="0.2" max="5">
        </div>
        <div class="row">
          <button class="btn" id="applyScaleBtn">按倍率校准比例</button>
        </div>
      `;
      inspectorEl.querySelector('#applyAllFloorBtn').onclick = () => {
        const mat = inspectorEl.querySelector('#allFloorMat').value;
        controller.setAllFloorMaterial(mat);
      };
      inspectorEl.querySelector('#applyScaleBtn').onclick = () => {
        const factor = parseFloat(inspectorEl.querySelector('#scaleFactorInput').value);
        if (Number.isFinite(factor) && factor > 0 && factor !== 1) controller.calibrateScale({ factor });
      };
    } else if (sel.kind === 'room') {
      const r = sel.object;
      inspectorEl.innerHTML = `
        <h3>${chinese ? '房间' : 'Room'} <code>${escapeHtml(r.id)}</code></h3>
        <div class="field"><label>名称 Name</label><input class="ctrl" id="roomNameIn" value="${escapeHtml(r.name)}"></div>
        <div class="field"><label>地板材质</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}" ${m.id === r.floorMaterial ? 'selected' : ''}>${m.zh} (${m.name})</option>`).join('')}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">保存修改</button>
          <button class="btn danger" id="delObjBtn">删除房间</button>
        </div>
      `;
      inspectorEl.querySelector('#saveRoomBtn').onclick = () => {
        const name = inspectorEl.querySelector('#roomNameIn').value.trim();
        const mat = inspectorEl.querySelector('#roomMatIn').value;
        controller.dispatch([
          { op: 'update_room', roomId: r.id, name: name || r.name, floorMaterial: mat },
        ]);
      };
      inspectorEl.querySelector('#delObjBtn').onclick = () => controller.deleteSelected();
    } else if (sel.kind === 'furniture') {
      const f = sel.object;
      const dims = norm?.floors.find(floor => floor.id === sel.floorId)
        ?.furniture.find(item => item.id === f.id)?.dimensions || f.dimensions || {};
      inspectorEl.innerHTML = `
        <h3>${chinese ? '家具' : 'Furniture'} <code>${escapeHtml(f.id)}</code></h3>
        <div class="grid-2">
          <label style="font-size:11.5px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${f.position[0]}"></label>
          <label style="font-size:11.5px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${f.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11.5px;color:var(--muted)">宽 W<input class="ctrl" id="fw" type="number" step="0.05" value="${dims.width}"></label>
          <label style="font-size:11.5px;color:var(--muted)">深 D<input class="ctrl" id="fd" type="number" step="0.05" value="${dims.depth}"></label>
          <label style="font-size:11.5px;color:var(--muted)">高 H<input class="ctrl" id="fh" type="number" step="0.05" value="${dims.height}"></label>
        </div>
        <div class="field"><label>旋转 Rotation</label><input class="ctrl" id="frot" type="number" step="15" value="${f.rotation ?? 0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90°</button>
          <button class="btn" id="rotPlus">+90°</button>
          <button class="btn primary" id="applyFurnBtn">应用</button>
          <button class="btn danger" id="delObjBtn">删除</button>
        </div>
      `;
      inspectorEl.querySelector('#rotMinus').onclick = () => controller.rotateFurniture(f.id, { delta: -90 });
      inspectorEl.querySelector('#rotPlus').onclick = () => controller.rotateFurniture(f.id, { delta: 90 });
      inspectorEl.querySelector('#applyFurnBtn').onclick = () => applyFurnitureInputs(controller, f.id, inspectorEl);
      inspectorEl.querySelector('#delObjBtn').onclick = () => controller.deleteSelected();
    }
  }

  // Event bindings
  let loadSeq = 0;
  // Show the open document next to the Arvol Studio title without making it a sample.
  const importedLabel = new Option('', '');
  importedLabel.hidden = importedLabel.disabled = true;
  function openDocument(plan) {
    controller.setPlan(plan);
    importedLabel.text = plan.name || plan.id;
    if (!importedLabel.parentNode) sampleSel.add(importedLabel);
    importedLabel.selected = true;
  }
  sampleSel.onchange = () => {
    ++loadSeq;
    importedLabel.remove();
    controller.setPlan(samplePlan(sampleSel.value, chinese));
  };
  floorSel.onchange = () => scene?.setFloor(floorSel.value);
  undoBtn.onclick = () => controller.undo();
  redoBtn.onclick = () => controller.redo();
  repairBtn.onclick = () => controller.repair();
  viewIsoBtn.onclick = () => applyView('isometric');
  viewTopBtn.onclick = () => applyView('top');
  lowQBtn.onclick = () => {
    lowQuality = !lowQuality;
    scene?.setLowQuality(lowQuality);
    renderUI();
  };
  document.getElementById('resetCamBtn').onclick = () => scene?.resetView();

  document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
    btn.onclick = () => applyTheme(btn.dataset.themeBtn);
  });

  document.getElementById('exportJsonBtn').onclick = () => downloadText(`${controller.plan.id}.json`, exportPlanJSON(controller.plan));
  document.getElementById('exportYamlBtn').onclick = () => downloadText(`${controller.plan.id}.yaml`, exportPlanYAML(controller.plan));
  document.getElementById('importBtn').onclick = () => fileInput.click();
  fileInput.onchange = async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    fileInput.value = '';
    const seq = ++loadSeq;
    try {
      const { plan, validation } = await readPlanFile(file);
      if (seq !== loadSeq) return;
      if (!validation.normalized) throw new Error(validation.errors[0]?.message || 'Invalid plan');
      openDocument(plan);
    } catch (err) {
      if (seq === loadSeq) alert(`导入失败 Import failed: ${err.message}`);
    }
  };

  applyTheme(currentTheme);
  applyView(currentView, true);
  renderUI();

  // Automation / screenshot hook
  window.__HOUSE_STUDIO__ = {
    loadPlan(plan) {
      ++loadSeq;
      openDocument(plan);
    },
    async loadSample(id) {
      if (!samples.some(s => s.id === id)) throw Error('Unknown sample: ' + id);
      sampleSel.value = id;
      sampleSel.onchange();
    },
    setTheme(t) { applyTheme(t); },
    setView(v) { applyView(v, true); },
    setCamera(opts) { scene?.setCamera(opts, true); },
    snapshot() { return scene?.renderSnapshot('image/png') || null; },
    getValidation() { return controller.validation; },
  };
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function downloadText(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootStudio);
  else bootStudio();
}
