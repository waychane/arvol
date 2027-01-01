/**
 * Native Home Assistant Sidebar Panel (`<house-control-panel>`).
 *
 * Registered via `panel_custom.async_register_panel` inside `custom_components/house_control`.
 * Delivers a unified Control ↔ Edit Path-A workflow inside Home Assistant:
 *  - Opens directly in full-viewport 3D Control Mode with live HA lighting toggles, brightness
 *    dial, room filtering, and 3D fixture selection.
 *  - One-click "Edit Floor Plan" toggles the slide-out editor drawer on the exact same 3D canvas:
 *    Edit Model (room/furniture/scale/validation), Bindings (HA area & light matcher), History,
 *    and Floor Plan Underlay / Import-Export.
 *  - Supports deep links from dashboard cards (`/house-control?plan_id=<id>&mode=edit`).
 *  - Live auto-refresh on `house_control_plan_updated` events when an AI client edits a draft via
 *    Home Assistant's built-in MCP Server / Assist, while keeping draft-first publish safety intact.
 */

import { haLanguage, isChinese } from '../locale.js';
import { renderLibrary, getDefaultId } from './library.js';
import { renderProgress } from './progress.js';
import { showDashboard } from './dashboard.js';
import { watchViewport } from './viewport.js';
import { mountLightEditor } from './light-editor.js';
import { renderBindings } from './bindings.js';
import bindingCss from './bindings.css';
import studioCss from './studio.css';
import { FLOOR_MATERIALS, THEMES, WALL_MATERIALS } from '../model/constants.js';
import { exportPlanJSON } from '../importers/json.js';
import { exportPlanYAML, readPlanFile } from '../importers/yaml.js';
import { createFloorPlanScene, createSwitchboard } from '../core/web.js';
import { prepareModel, createLightController, unavailableLight, visibleLamps } from '../core/index.js';
import { bindLights, createHomeAssistantLights, isOnline } from '../adapters/home-assistant.js';
import { CorrectionController, applyFurnitureInputs } from './correction.js';
import { DEFAULT_TEMPLATE, samplePlan, samples } from './samples.js';
import { floorDrawing } from './thumbnail.js';
import { sampleBrightness, southlightPlan } from '../southlight.js';

const HA_AI_PROMPT_ZH = `请用 Home Assistant 中的 Arvol 工具（house_control__*），根据我上传的平面图创建 3D 户型草稿。

1. 先调用 house_control__get_guide 了解坐标规则和可用家具，读取 Home Assistant 中已有的楼层、区域和灯具。
2. 确认朝向和比例尺。如果图上没有标注尺寸，请按原图比例估算，并将 metadata.estimatedDimensions 设为 true。不要把估算值当作实测值。
3. 调用 house_control__create_plan 创建草稿，然后用 house_control__apply_operations 批量添加房间、独立隔断、门窗和主要家具。用多边形表示房间，相邻房间的公共边界坐标必须一致。按图纸区分普通门、推拉门、阳台落地推拉门、普通窗、落地窗和飘窗。家具尽量简洁，不要添加图上没有的房间或杂物。
4. 调用 house_control__validate_plan 检查户型。必要时用 house_control__repair_plan 修复，再次检查，直到没有错误。
5. 调用 house_control__get_top_view 与原图核对，再调用 house_control__get_isometric_view 检查三维比例。
6. 列出各个房间的面积和需要我确认的地方。我会在 Arvol 工作台查看草稿。等我确认后，再调用 house_control__publish_plan(confirm=true) 发布。`;

const HA_AI_PROMPT_EN = `Use the Arvol tools in Home Assistant (house_control__*) to create a 3D draft from my floor plan.

1. Start with house_control__get_guide. Check the coordinate rules, furniture catalog, and the floors, areas and lights in Home Assistant.
2. Check the orientation and scale. If the drawing has no dimensions, keep its proportions, set metadata.estimatedDimensions = true and ask me for a known wall length to calibrate the scale. Label estimates clearly.
3. Use house_control__create_plan for a new draft. Use house_control__apply_operations to add room polygons, partitions, doors, windows and the main furniture shown. Use identical coordinates for shared boundaries. Match the door and window types on the drawing.
4. Run house_control__validate_plan. If necessary, use house_control__repair_plan and validate again until no errors remain.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. List room areas and anything I need to check. Wait for me to review the draft in Arvol Studio and confirm before calling house_control__publish_plan(confirm=true).`;

const PANEL_EXTRA_CSS = `
:host {
  display: block;
  height: 100vh;
  height: var(--hc-height, 100dvh);
  min-height: 0;
  min-width: 0;
  width: 100%;
  overflow: hidden;
  color: var(--text);
}
.rail-probe { position: absolute; inset: 0 auto auto 0; visibility: hidden; pointer-events: none; width: var(--rail-right); height: var(--rail-left); }
.panel-root {
  position: relative;
  container: panel / size;
  --rail-left: var(--safe-area-inset-left, env(safe-area-inset-left, 0px));
  --rail-right: var(--safe-area-inset-right, env(safe-area-inset-right, 0px));
  --rail-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
  --rail-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
  --clear-left: max(0px, calc(var(--rail-left) - var(--hc-left, 0px)));
  --clear-right: max(0px, calc(var(--rail-right) - var(--hc-right, 0px)));
  /* Measure the tools against safe content, not the full screen. */
  padding: var(--rail-top) var(--clear-right) var(--rail-bottom) var(--clear-left);
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font: 13.5px/1.45 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
}
#flowHost {
  position: absolute; inset: var(--rail-top) var(--clear-right) var(--rail-bottom) var(--clear-left);
  z-index: 16; overflow: auto; overscroll-behavior: contain; container-type: inline-size;
  background: #fcfcfa; color: #242625; color-scheme: light;
}
#appShell[inert]:has(+ #flowHost:not([hidden])) { visibility: hidden; }
#panelRoot:has(#flowHost:not([hidden])) {
  --panel: #f3f4f2; --surface: #fcfcfa; --text: #242624; --muted: #626763;
  --border: #dfe1de; --accent: #222524; --accent-text: #fff; color-scheme: light;
}
#startupStatus { display: grid; place-items: center; height: 100%; color: #656964; }
#toast { z-index: 72; }
#syncNotice { z-index: 17; }
.app {
  width: 100%;
  height: 100%;
}
.app.mode-control {
  grid-template-columns: minmax(0, 1fr);
  overflow: visible;
}
.app.mode-control .topbar, .app.mode-control .bottom-dock, .app.mode-control #underlayLayer,
.app.mode-control #webglFallback, .app.mode-edit #controlHost { display: none; }
/* Paint through the gesture area. Only the controls need bottom clearance.
   The editor and setup screens still use the panel's padded viewport. */
#controlHost { position: absolute; inset: 0 0 calc(-1 * var(--rail-bottom)); }
#controlHost #hc-switchboard { --safe-bottom: var(--rail-bottom); }
.panel-root:not(.safe-canvas) #controlHost {
  left: calc(-1 * var(--clear-left));
  right: calc(-1 * var(--clear-right));
}
.panel-root:not(.safe-canvas) #controlHost #hc-switchboard {
  --left: var(--clear-left);
  --side: var(--clear-right);
}
.panel-root #hc-switchboard canvas#stage { width: 100%; height: 100%; }
.panel-root:not(.has-rail) #hc-switchboard .hc-rail { display: none; }
.panel-root:has(#haMenuBtn[hidden]) #hc-switchboard .hc-menu { display: none; }
.panel-root:has(.mode-control) { background: #e2e4e3; }
.panel-root[data-theme=night]:has(.mode-control) { background: #191c21; }
.app.mode-control .sidebar {
  display: none;
}
.app.mode-edit {
  grid-template-columns: minmax(0, 1fr) clamp(312px, 26vw, 356px);
}
.sidebar {
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 14px;
}
.sidebar select.ctrl, .sidebar input.ctrl { width: 100%; }
.topbar select.ctrl { max-width: 190px; }
.tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: var(--surface);
  padding: 4px;
  border-radius: 12px;
  border: 1px solid var(--border);
}
.tabs button {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 6px 3px;
  font-size: 11.5px;
  border-radius: 8px;
}
.tab-intro {
  font-size: 12px;
  line-height: 1.45;
  color: var(--muted);
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.draft-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--accent);
  background: rgba(168, 111, 60, 0.14);
  border: 1px solid rgba(168, 111, 60, 0.34);
  border-radius: 99px;
  padding: 4px 10px;
  cursor: pointer;
  white-space: nowrap;
}
.draft-pill:hover {
  background: rgba(168, 111, 60, 0.22);
}
.sync-notice { position: absolute; z-index: 15; bottom: 29%; left: 50%; transform: translateX(-50%); width: max-content; max-width: 95%; background: var(--panel); box-shadow: 0 2px 12px #0002; border-radius: 12px; padding: 5px 10px; }
.sync-notice button { margin-left: 6px; }
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); display: inline-block; flex-shrink: 0; }
.live-pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--muted); padding: 4px 8px; white-space: nowrap; }
.toast { position: absolute; bottom: 86px; left: 50%; transform: translateX(-50%); z-index: 20; background: var(--text); color: var(--bg); padding: 7px 14px; border-radius: 99px; font-size: 12.5px; box-shadow: 0 8px 24px rgba(0,0,0,0.22); pointer-events: none; transition: opacity 200ms; }
.underlay-layer { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; z-index: 2; overflow: hidden; }
.underlay-layer img { max-width: 82%; max-height: 82%; object-fit: contain; transform-origin: center; }
.bottom-dock {
  position: absolute;
  bottom: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.rev-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); font-size: 12px; }
.draft-banner { background: rgba(168, 111, 60, 0.12); border: 1px solid rgba(168, 111, 60, 0.34); color: var(--text); border-radius: 12px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px; word-break: break-word; }
.menu-btn { display: none; }
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(16, 17, 20, 0.46);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  padding: max(16px, var(--rail-top)) max(16px, var(--clear-right))
    max(16px, var(--rail-bottom)) max(16px, var(--clear-left));
}
.modal-card {
  width: min(580px, 100%);
  max-height: min(86dvh, 720px);
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 18px 12px;
  border-bottom: 1px solid var(--border);
}
.modal-head h2 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 650;
  color: var(--text);
}
.modal-body {
  padding: 14px 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.modal-foot {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  padding: 12px 18px 15px;
  border-top: 1px solid var(--border);
}
.guide-steps {
  margin: 0;
  padding: 10px 12px 10px 26px;
  border-radius: 12px;
  background: var(--panel);
  border: 1px solid var(--border);
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--text);
}
.guide-steps li + li { margin-top: 4px; }
.prompt-area {
  width: 100%;
  min-height: 210px;
  resize: vertical;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--text);
  font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
.prompt-area:focus {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}
.hc-facts { display: flex; flex-wrap: wrap; gap: 2px 1em; font-variant-numeric: tabular-nums; }
.hc-facts > span { white-space: nowrap; }
.rev-row time { display: inline-block; margin-inline-start: .75em; }
.hc-import { display: flex; align-items: center; gap: 16px; background: var(--panel); padding: 14px; border-radius: 13px; }
.hc-import svg { width: 42%; height: 116px; }
.hc-import b { font-size: 16px; overflow-wrap: anywhere; }
.hc-import small { font-size: 13px; color: var(--muted); margin-top: 6px; }
.modal-card { min-width: 0; }
.modal-foot { flex-wrap: wrap; }
.btn.subtle {
  border: 1px solid var(--border);
  background: var(--panel);
  padding: 6px 12px;
}
.modal-foot .btn { padding: 7px 14px; font-size: 13px; }
@media (max-width: 900px) {
  .app.mode-control { grid-template-columns: 1fr; grid-template-rows: 1fr; }
  .app.mode-edit { grid-template-columns: 1fr; grid-template-rows: 54% 46%; }
  .menu-btn { display: inline-flex; }
  .bottom-dock { bottom: 8px; left: 8px; right: 8px; }
}
/* The HA content column can be much narrower than the browser window. */
.viewport { min-height: 0; container: scene / size; }
@container panel (max-width: 900px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr); grid-template-rows: 55% 45%; }
  .app.mode-control { grid-template-rows: minmax(0, 1fr); }
  .sidebar { min-height: 0; }
}
@container panel (max-height: 440px) and (min-width: 600px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr) 290px; grid-template-rows: 100%; }
}
@container scene (max-width: 1200px) or (max-height: 620px) {
  .topbar, .bottom-dock {
    position: static;
    flex: none;
    min-width: 0;
    padding: 5px 6px;
  }
  .topbar {
    flex-wrap: nowrap;
    overflow-x: auto;
    pointer-events: auto;
    scrollbar-width: none;
    gap: 5px;
  }
  .topbar::-webkit-scrollbar { display: none; }
  .topbar .pill-group { flex: none; white-space: nowrap; padding: 2px; }
  .topbar .brand { display: none; }
  .topbar select.ctrl { width: clamp(108px, 34cqw, 176px); min-width: 0; }
  .menu-btn { display: inline-flex; }
  .topbar button, .room-chips button {
    display: inline-flex; align-items: center; justify-content: center;
    height: 36px; line-height: 1.2; padding: 0 9px; flex: none; margin: 0;
  }
  .topbar select.ctrl { height: 36px; margin: 0; padding-block: 0; }
  .topbar svg { flex: none; pointer-events: none; }
  .room-chips { width: 100%; }
  .room-chips > button { flex-grow: 1; }
  canvas#stage { min-height: 0; height: 0; flex: 1 1 0; }
  .bottom-dock { gap: 5px; }
  .bottom-dock > div { min-width: 0; }
  .room-chips { padding: 2px; }
}
@container scene (max-height: 460px) {
  .bottom-dock { flex-direction: row; }
  .topbar { padding-bottom: 2px; }
  .bottom-dock { padding-top: 2px; }
}

#moreTools, .short-label { display: none; }
@container scene (max-width: 1050px) {
  .topbar { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; overflow: visible; gap: 4px; }
  .topbar .pill-group { min-width: 0; gap: 2px; }
  .topbar button { padding-inline: 7px; min-width: 34px; }
  .topbar select.ctrl { flex: 1; width: 0; padding-inline: 4px; max-width: none; }
  .topbar .long-label { display: none; }
  .topbar .short-label { display: inline; }
  #moreTools { display: inline-flex; background: var(--panel); font-size: 15px; height: 42px; width: 42px; border: 1px solid var(--border); border-radius: 14px; }
  #extraTools {
    display: none; position: absolute; top: 100%; right: 6px;
    padding: 6px; width: min(290px, 96%); flex-wrap: wrap;
    max-height: 65cqh; overflow-y: auto;
  }
  #moreTools[aria-expanded="true"] + #extraTools { display: flex; }
  .topbar { position: relative; inset: auto; z-index: 11; }
}
@container scene (max-width: 700px) {
  #extraTools { width: auto; left: 6px; justify-content: space-between; }
  #extraTools button { flex-grow: 1; }
}
@container scene (max-width: 350px) {
  .topbar button { padding-inline: 4px; min-width: 30px; }
  #moreTools { width: 34px; }
  #extraTools { left: 3px; right: 3px; }
  .topbar, .bottom-dock { padding-inline: 3px; }
  .topbar { gap: 2px; }
}

`;

function esc(s) {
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

class HouseControlPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass = null;
    this._route = null;
    this._unsubEvent = null;
    this._scene = null;
    this._controller = null;
    this._plans = [];
    this._activePlanId = null;
    this._publishedControl = false;
    this._planSource = 'template'; // 'draft' | 'published' | 'template'
    this._hasDraft = false;
    this._hasPublished = false;
    this._bindings = {};
    this._bindingsPending = null;
    this._areaBindings = {};
    this._haContext = { floors: [], areas: [], entities: [] };
    this._revisions = [];
    this._mode = 'control'; // 'control' | 'edit'
    this._tab = 'edit'; // 'edit' | 'bindings' | 'revisions' | 'tools'
    this._theme = 'natural';
    this._viewMode = 'isometric';
    this._lowQuality = false;
    this._focusedRoomId = null;
    this._lightPlan = null;
    this._lightStore = null;
    this._lights = null;
    this._underlayUrl = null;
    this._underlayOpacity = 0.35;
    this._underlayScale = 1.0;
    this._saveTimer = null;
    this._pendingDraft = null;
    this._saving = null;
    this._serverRevision = 0;
    this._loadSeq = 0;
    this._listSeq = 0;
    this._selectedPlan = DEFAULT_TEMPLATE;
    this._saveError = false;
    this._loadError = false;
    this._failedTarget = null;
    this._subscriptionError = false;
    this._formDirty = false;
    this._remoteChanged = false;
    this._online = true;
    this._saveOnLeave = () => { void this._flushDraft(); };
    this._toastTimer = null;
    this._initialized = false;
    this._urlLocationHandler = null;
  }

  set hass(hass) {
    const first = !this._hass;
    const wasOnline = this._online;
    const replaced = this._hass?.connection !== hass?.connection;
    this._online = isOnline(hass);
    this._hass = hass;
    if (first && this.isConnected) {
      this._boot();
    } else if (this._initialized) {
      if (replaced || wasOnline !== this._online) {
        this._dismissBindingDialog();
        // A connection can be replaced without an intermediate offline state.
        // Retire its reads and callbacks before accepting the new snapshots.
        this._loadSeq++;
        this._listSeq++;
        this._startupRequest = null;
        this._loadingSeq = null;
        this._unsubscribeEvents();
        this._invalidateBindings();
        this._updateSyncNotice();
        if (this._online) void this._retrySync({ automatic: true });
      }
      // hass may be mutated in place. Compare with the rendered language.
      if (this._panelChinese != null && this._panelChinese !== this._zh()) this._refreshLanguage();
      this._lights?.sync();
      this._lightEditor?.sync();
    }
  }

  _invalidateBindings() {
    if (!this._activePlanId) return;
    this._bindingsPending = {};
    this._board?.resetBindings();
    this._refreshControls();
  }

  _updateSyncNotice() {
    const bar = this.shadowRoot.getElementById('syncNotice');
    if (!bar) return;
    const status = this.shadowRoot.getElementById('startupStatus');
    if (status) status.textContent = !this._online ? this._tr('等待 Home Assistant 连接…', 'Waiting for Home Assistant…')
      : this._loadError ? this._tr('暂时无法读取户型', 'Unable to load plans')
      : this._tr('正在读取户型…', 'Loading plans…');
    const pending = Boolean(this._pendingDraft);
    const offline = !this._online;
    const failed = pending && this._saveError;
    const remote = this._remoteChanged && (this._formDirty || this._tab === 'bindings');
    bar.hidden = !offline && !failed && !this._loadError && !this._subscriptionError && !remote && !this._bindingsPending;
    const live = this.shadowRoot.getElementById('livePill');
    if (live) live.hidden = this._mode !== 'edit' || !this._unsubEvent || !bar.hidden || pending;
    if (bar.hidden) return;
    bar.querySelector('span').textContent = offline
      ? (pending ? this._tr('连接已断开，修改尚未保存', 'Offline with unsaved changes') : this._tr('已断线', 'Offline'))
      : failed ? this._tr('修改尚未保存', 'Unsaved changes')
      : remote ? this._tr('户型或绑定已在别处更新，请重新载入。', 'Plan or links changed elsewhere. Reload to continue.')
      : this._bindingsPending && !this._loadError ? this._tr('灯位待同步', 'Light bindings pending')
      : this._tr('同步失败', 'Sync failed');
    const retry = bar.querySelector('button');
    retry.disabled = offline;
    retry.textContent = remote ? this._tr('查看更新', 'Review') : this._tr('重试', 'Retry');
    retry.onclick = () => this._retrySync();
  }

  async _retrySync({ automatic = false } = {}) {
    if (!this._online || this._committing || this._loadingSeq) return;
    const controller = this._controller;
    const pending = this._pendingDraft;
    if (this._screenName === 'startup') return this._startStudio();
    if (this._formDirty && !pending && this._activePlanId && !automatic) {
      this._openConfirmModal({
        title: this._tr('重新载入户型', 'Reload plan'),
        message: this._tr('重新载入后，尚未应用的修改会丢失。', 'Reloading discards unapplied form changes.'),
        confirmLabel: this._tr('放弃输入并载入', 'Discard input and reload'),
        danger: true,
        onConfirm: async () => {
          const id = this._activePlanId;
          if (this._tab === 'bindings' && !await this._refreshPlanList()) return;
          if (id === this._activePlanId && controller === this._controller) await this._loadHAPlan(id);
        },
      });
      return;
    }
    if (!await this._flushDraft() || controller !== this._controller || !this.isConnected) return;
    if (!this._unsubEvent) await this._subscribeEvents();
    if (!this.isConnected || controller !== this._controller || this._pendingDraft) return;
    const seq = this._loadSeq;
    const wasEmpty = this._screenName === 'home' && !this._plans.length;
    if (!await this._refreshPlanList() || seq !== this._loadSeq || this._pendingDraft) return;
    if (wasEmpty && this._screenName === 'home' && this._plans.length && !this._creating) {
      await this._openInitialPlan();
      this._updateSyncNotice();
      return;
    }
    if (!pending && this._failedTarget && !this._formDirty && this._plans.some(p => p.id === this._failedTarget)) {
      const samePlan = this._failedTarget === this._activePlanId;
      await this._loadHAPlan(this._failedTarget, {
        keepCamera: samePlan, bindingsOnly: samePlan, publishedOnly: samePlan && this._publishedControl,
      });
    } else if ((!pending || this._bindingsPending) && this._activePlanId) {
      const listed = this._plans.find(p => p.id === this._activePlanId);
      if (listed) {
        await this._loadHAPlan(listed.id, { keepCamera: true, bindingsOnly: true, background: true });
      } else if (await this._loadHAPlan(DEFAULT_TEMPLATE, { background: true })) {
        this._setMode('control');
        this._screen(this._plans.length ? 'library' : 'home');
        return;
      }
    }
    if (this._screenName) {
      const guide = this._activePlanId && ['review','guide'].includes(this._screenName);
      const home = this._screenName === 'home' || !this._plans.length;
      this._screen(guide ? 'guide' : home ? 'home' : 'library');
    }
    this._updateSyncNotice();
  }

  get narrow() { return this._narrow; }
  set narrow(value) {
    this._narrow = value;
    this._viewportWatch?.settle();
  }

  set route(route) {
    this._route = route;
    if (this._initialized) this._applyUrlIntent();
  }

  connectedCallback() {
    if (this._hass && !this._initialized) this._boot();
  }

  disconnectedCallback() {
    this._lightEditor?.dispose();
    this._lightEditor = this._mapRequest = null;
    this._startupRequest = null;
    this._disposeFlow?.();
    this._disposeFlow = null;
    this._screenName = null;
    this._flowSeq = (this._flowSeq || 0) + 1;
    this._importRequest = null;
    this._loadSeq++;
    this._loadingSeq = null;
    this._listSeq++;
    window.removeEventListener('pagehide', this._saveOnLeave);
    this._saveOnLeave();
    this._chipObserver?.disconnect();
    this._viewportWatch?.dispose();
    this._viewportWatch = null;
    this._unsubscribeEvents();
    clearTimeout(this._toastTimer);
    this._clearUnderlay();
    if (this._modalEscHandler) {
      window.removeEventListener('keydown', this._modalEscHandler);
      this._modalEscHandler = null;
    }
    if (this._urlLocationHandler) {
      window.removeEventListener('location-changed', this._urlLocationHandler);
      window.removeEventListener('popstate', this._urlLocationHandler);
      this._urlLocationHandler = null;
    }
    this._disposeLights();
    this._board?.destroy();
    this._board = null;
    this._scene?.dispose();
    this._scene = null;
    this._initialized = false;
  }

  _zh() {
    return isChinese(haLanguage(this._hass));
  }

  _tr(zh, en) {
    return this._zh() ? zh : en;
  }

  _translatePanel() {
    const q = selector => this.shadowRoot.querySelector(selector);
    const tr = this._tr.bind(this);
    this._panelChinese = this._zh();
    this._sampleLabels = null;
    q('#panelRoot').lang = tr('zh-Hans', 'en');
    q('#haMenuBtn').setAttribute('aria-label', tr('菜单', 'Menu'));
    q('#planSelect').setAttribute('aria-label', tr('户型', 'Floor plan'));
    q('#moreTools').setAttribute('aria-label', tr('更多工具', 'More tools'));
    q('#stage').setAttribute('aria-label', tr('三维户型，可拖动旋转或双指缩放', '3D floor plan. Drag to rotate or pinch to zoom'));
    q('#underlayImg').alt = tr('户型底图', 'Floor plan underlay');
    q('#draftIndicator .long-label').textContent = tr('有未发布草稿', 'Unpublished draft');
    q('#draftIndicator .short-label').textContent = tr('草稿', 'Draft');
    q('#newPlanBtn').textContent = tr('+ 新建', '+ New');
    q('#viewIsoBtn .long-label').textContent = tr('3D 斜俯视', '3D');
    q('#viewTopBtn .long-label').textContent = tr('俯视图', 'Top view');
    q('#viewTopBtn .short-label').textContent = tr('俯视', 'Top');
    q('#resetCamBtn').textContent = tr('重置', 'Reset');
    q('[data-theme-btn=natural]').textContent = tr('自然', 'Natural');
    q('[data-theme-btn=architectural]').textContent = tr('白模', 'White model');
    q('[data-theme-btn=night]').textContent = tr('夜间', 'Night');
    q('#lowQBtn').textContent = tr('省电', 'Save power');
    q('#copyPromptBtn').textContent = tr('复制 AI 提示词', 'Copy AI prompt');
    q('#enterEditBtn').textContent = tr('✎ 编辑户型', '✎ Edit');
    q('#donePublishBtn').textContent = tr('✓ 发布户型', '✓ Publish');
    q('#exitEditBtn').textContent = tr('完成编辑', 'Done');
    q('#livePill span:last-child').textContent = tr('实时同步', 'Live');
    q('#webglFallback h2').textContent = tr('WebGL 2 不可用', 'WebGL 2 unavailable');
    q('#webglFallback p').textContent = tr('请检查浏览器是否支持 WebGL 2，并开启硬件加速。你仍可检查户型、绑定灯光或导入导出文件。', 'Check that your browser supports WebGL 2 and hardware acceleration is on. You can still edit the plan, link lights, and import or export files.');
    q('[data-tab=edit]').textContent = tr('编辑模型', 'Edit model');
    q('[data-tab=bindings]').textContent = tr('设备绑定', 'Bindings');
    q('[data-tab=revisions]').textContent = tr('版本', 'History');
    q('[data-tab=tools]').textContent = tr('对照户型图', 'Overlay');
    q('#syncNotice button').textContent = tr('重试', 'Retry');
  }

  _refreshLanguage() {
    // Keep the same canvas, command locks, connection and draft history.
    this._translatePanel();
    this._board?.setLanguage(this._panelChinese);
    this._renderPlanOptions();
    this._renderRoomChips();
    this._updateTopbarState();
    if (this._screenName && !this._libraryWriting) this._screen(this._screenName);
    // A binding review owns its uncommitted selections. Do not replace its
    // controls, or dismiss any open confirmation, just to change language.
    if (this._mode !== 'edit' || this._remoteChanged || this._committing ||
        !this.shadowRoot.getElementById('modalBackdrop').hidden) return;
    if (!this._formDirty) this._renderSidebar();
    else if (this._tab === 'edit') {
      const body = this.shadowRoot.getElementById('tabBody');
      const inputs = [...body.querySelectorAll('input[id],select[id]')];
      const focused = this.shadowRoot.activeElement;
      this._renderEditTab(body);
      for (const input of inputs) {
        const next = this.shadowRoot.getElementById(input.id);
        if (!next) continue;
        next.value = input.value;
        if (input === focused) {
          next.focus({ preventScroll: true });
          if (input.selectionStart != null) next.setSelectionRange(input.selectionStart, input.selectionEnd);
        }
      }
    }
  }

  _isAdmin() {
    return this._hass?.user ? Boolean(this._hass.user.is_admin) : true;
  }

  _readUrlIntent() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      return {
        planId: params.get('plan_id') || null,
        mode: ['edit','control','guide'].includes(params.get('mode')) ? params.get('mode') : null,
      };
    } catch {
      return { planId: null, mode: null };
    }
  }

  async _applyUrlIntent() {
    if (this._lightEditor) return;
    if (this._screenName === 'startup') return;
    const { planId, mode } = this._readUrlIntent();
    if (!planId || !this._plans.some(p => p.id === planId)) return;
    const needDraft = this._publishedControl && (mode === 'edit' || mode === 'guide');
    if (this._committing) return;
    if (this._tab === 'bindings' && this._formDirty && (planId !== this._activePlanId || mode === 'control' || mode === 'guide')) {
      return this._leaveBindings(() => this._applyUrlIntent());
    }
    if ((planId !== this._activePlanId || needDraft) && !await this._loadHAPlan(planId)) return;
    this._screen(null);
    if (mode === 'guide' && this._isAdmin()) {
      await this._flow('guide', planId);
    } else if (mode === 'edit' && this._isAdmin()) {
      this._setMode('edit');
    } else if (mode === 'control') {
      this._setMode('control');
    }
  }

  _toast(msg) {
    const el = this.shadowRoot.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  async _boot() {
    this._initialized = true;
    if (!this._pendingDraft) this._viewMode = 'isometric';
    const intent = this._readUrlIntent();
    this._mode = intent.mode === 'edit' && this._isAdmin() ? 'edit' : 'control';

    const root = this.shadowRoot;
    root.innerHTML = `<style>${studioCss}\n${PANEL_EXTRA_CSS}\n${bindingCss}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="app mode-${this._mode}" id="appShell">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label=""><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" stroke-width="1.6"/></svg></button>
              <div class="brand">Arvol <small id="brandMode"></small></div>
              <select class="ctrl" id="planSelect" aria-label=""></select>
              <button class="draft-pill" id="draftIndicator" type="button" hidden><span class="long-label"></span><span class="short-label"></span></button>
              <button class="btn" id="newPlanBtn" type="button" hidden></button>
            </div>
            <div class="pill-group">
              <button class="btn active" id="viewIsoBtn" type="button"><span class="long-label"></span><span class="short-label">3D</span></button>
              <button class="btn" id="viewTopBtn" type="button"><span class="long-label"></span><span class="short-label"></span></button>
              <button class="btn" id="resetCamBtn" type="button"></button>
            </div>
            <button class="btn" id="moreTools" type="button" aria-controls="extraTools" aria-expanded="false" aria-label=""><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg></button>
            <div class="pill-group" id="extraTools">
              <button class="btn active" data-theme-btn="natural" type="button"></button>
              <button class="btn" data-theme-btn="architectural" type="button"></button>
              <button class="btn" data-theme-btn="night" type="button"></button>
              <button class="btn" id="lowQBtn" type="button" hidden></button>
              <button class="btn" id="copyPromptBtn" type="button" hidden></button>
              <button class="btn primary" id="enterEditBtn" type="button"></button>
              <button class="btn primary" id="donePublishBtn" type="button" hidden></button>
              <button class="btn" id="exitEditBtn" type="button" hidden></button>
              <span class="live-pill" id="livePill" hidden><span class="live-dot"></span><span></span></span>
            </div>
          </div>

          <div class="underlay-layer" id="underlayLayer" hidden>
            <img id="underlayImg" alt="">
          </div>
          <div id="controlHost"></div>
          <canvas id="stage" aria-label=""></canvas>
          <div class="fallback" id="webglFallback" hidden>
            <div>
              <h2></h2>
              <p></p>
            </div>
          </div>
          <div class="bottom-dock">
            <div class="room-chips" id="roomChips"></div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="tabs" id="tabBar">
            <button class="btn active" data-tab="edit" type="button"></button>
            <button class="btn" data-tab="bindings" type="button"></button>
            <button class="btn" data-tab="revisions" type="button"></button>
            <button class="btn" data-tab="tools" type="button"></button>
          </div>
          <div id="tabBody" style="display:flex;flex-direction:column;gap:12px;"></div>
        </aside>
      </div>
      <div id="flowHost" hidden></div>
          <div class="toast" id="toast" role="status" hidden></div>
          <div class="sync-notice" id="syncNotice" role="status" hidden>
            <span></span><button type="button" class="btn primary"></button>
          </div>

      <div class="modal-backdrop" id="modalBackdrop" hidden></div>
    </div>`;

    this._translatePanel();

    // The scene needs a model to initialize. Keep its placeholder inert until
    // HA has confirmed the actual plan or an empty library.
    if (!this._pendingDraft) this._screen('startup');
    this._controller = new CorrectionController(this._pendingDraft?.plan || southlightPlan(this._zh()), {
      onChange: ({ reason, plan, selected, keepCamera }) => {
        if (reason !== 'select') {
          this._scene?.setPlan(plan, { keepCamera: reason !== 'load' || keepCamera });
          this._rebuildLightState();
        }
        if (this._scene) this._scene.setSelected(this._mode === 'edit' ? selected : null);
        if (reason === 'mutate' || reason === 'undo' || reason === 'redo') {
          this._scheduleAutoSaveDraft();
        }
        if (reason === 'load' || this._tab !== 'bindings' || !this._formDirty) this._renderSidebar();
        this._renderRoomChips();
        this._updateTopbarState();
      },
    });

    const canvas = root.getElementById('stage');
    const panel = root.getElementById('panelRoot');
    panel.dataset.theme = this._theme;
    const railKey = 'house-control:safe-canvas';
    try { panel.classList.toggle('safe-canvas', localStorage.getItem(railKey) === 'true'); } catch {}
    this._board = createSwitchboard(root.getElementById('controlHost'), {
      chinese: this._zh(), canvas,
      onMenu: () => root.getElementById('haMenuBtn').click(),
      onPlan: id => this._loadHAPlan(id),
      onLibrary: () => this._flow('library'),
      onGuide: () => this._flow('guide'),
      onTemplate: () => this._flow('template'),
      onEdit: () => this._flow('edit'),
      onTheme: theme => this._setTheme(theme),
      onView: view => this._setView(view),
      onRoom: id => this._focusRoom(id),
      onSend: (id, percent) => this._toggleLight(id, percent),
      onGroup: intent => {
        if (this._canControlLights()) return this._lights.groupAction(intent);
      },
      onFloor: id => {
        this._focusedRoomId = null;
        this._scene?.setFloor(id);
        this._controller.select(null);
        this._refreshControls();
      },
      onZoom: factor => this._scene?.zoomBy(factor),
      onReset: () => root.getElementById('resetCamBtn').click(),
      onRail: () => {
        const safe = panel.classList.toggle('safe-canvas');
        try { localStorage.setItem(railKey, String(safe)); } catch {}
        this._refreshControls();
        this._viewportWatch?.settle();
      },
    });
    this._placeCanvas();
    try {
      this._scene = createFloorPlanScene(canvas, this._controller.plan, {
        theme: this._theme,
        viewMode: this._viewMode,
        lowQuality: this._lowQuality,
        editable: this._mode === 'edit',
        onPick: (hit) => {
          if (this._mode === 'control') {
            if (hit?.kind === 'room') {
              this._focusRoom(hit.id);
            } else if (!hit) {
              this._focusRoom(null);
            }
            return;
          }
          if (hit?.kind === 'room' || hit?.kind === 'furniture') {
            this._controller.select({ kind: hit.kind, id: hit.id });
          } else {
            this._controller.select(null);
          }
        },
        onProject: (points, degrees, rooms) => this._board?.project(points, degrees, rooms),
        onLightToggle: id => this._pickLight(id),
        onMoveFurniture: ({ id, position }) => {
          if (this._mode !== 'edit' || this._tab !== 'edit') return;
          this._controller.moveFurniture(id, position);
        },
      });
    } catch (err) {
      console.warn('Arvol Studio WebGL unavailable:', err);
      root.getElementById('webglFallback').hidden = false;
      this._board.setUnavailable(true);
    }

    this._viewportWatch = watchViewport(this, panel, () => this._scene?.resize());
    this._wireTopbar();
    root.getElementById('tabBody').addEventListener('input', event => {
      if (event.target.matches('input:not([type=file]),select,textarea')) this._formDirty = true;
    });
    this._updateTopbarState();

    this._urlLocationHandler = () => this._applyUrlIntent();
    window.addEventListener('location-changed', this._urlLocationHandler);
    window.addEventListener('popstate', this._urlLocationHandler);
    window.addEventListener('pagehide', this._saveOnLeave);
    this._chipObserver = new ResizeObserver(() => this._revealActiveRoom());
    this._chipObserver.observe(root.getElementById('roomChips'));

    if (this._pendingDraft) {
      // Keep an unsaved editor available even if HA cannot load the list.
      this._renderRoomChips();
      this._renderSidebar();
      const controller = this._controller;
      const id = this._activePlanId;
      if (await this._refreshPlanList() && this.isConnected && controller === this._controller && id) {
        await this._loadHAPlan(id);
      }
      if (this.isConnected && controller === this._controller) await this._subscribeEvents();
      return;
    }
    await this._startStudio();
  }

  async _startStudio() {
    const request = this._startupRequest = {};
    const current = () => this.isConnected && this._online && this._startupRequest === request;
    try {
      if (!current()) return;
      // Subscribe before the first read. A plan may be created while HA is
      // still fetching the registry or model. Replay the read in that case.
      await this._subscribeEvents();
      while (current()) {
        request.changed = false;
        if (!await this._refreshPlanList({ confirmEmpty: true }) || !current()) return;
        if (request.changed) continue;
        await this._openInitialPlan(request);
        if (!request.changed) break;
      }
    } finally {
      if (this._startupRequest === request) {
        this._startupRequest = null;
        this._updateSyncNotice();
      }
    }
  }

  async _openInitialPlan(request) {
    const { planId, mode } = this._readUrlIntent();
    const published = this._plans.filter(p => p.hasPublished);
    const preferred = getDefaultId(this);
    // A named link must never silently switch to a different household.
    const target = planId ? this._plans.find(p => p.id === planId) :
      this._plans.find(p => p.id === preferred) || (published.length === 1 ? published[0] : null);
    if (!target) {
      this._setMode('control');
      this._screen(this._plans.length ? 'library' : 'home');
      if (planId) this._toast(this._tr('未找到指定户型', 'Requested plan not found'));
      return;
    }
    const edit = mode === 'edit' && this._isAdmin();
    const guide = mode === 'guide' && this._isAdmin();
    const publishedOnly = !edit && !guide && !!target.hasPublished;
    if (!await this._loadHAPlan(target.id, { publishedOnly })) return;
    if (request && (request !== this._startupRequest || request.changed)) return;
    this._setMode(edit ? 'edit' : 'control');
    this._screen(guide ? 'guide' : null);
  }

  _placeCanvas() {
    if (!this._board) return;
    const root = this.shadowRoot;
    const canvas = this._board.canvas;
    const host = root.getElementById('controlHost');
    if (this._mode === 'edit') host.after(canvas);
    else host.querySelector('.hc-render').prepend(canvas);
  }

  _setMode(nextMode) {
    const mode = nextMode === 'edit' && this._isAdmin() ? 'edit' : 'control';
    if (mode === 'control' && this._theme === 'architectural') this._setTheme('natural');
    if (this._mode === mode && this.shadowRoot.getElementById('appShell')?.classList.contains(`mode-${mode}`)) {
      this._updateTopbarState();
      return;
    }
    this._mode = mode;
    const shell = this.shadowRoot.getElementById('appShell');
    if (shell) {
      shell.classList.toggle('mode-control', mode === 'control');
      shell.classList.toggle('mode-edit', mode === 'edit');
    }
    this._placeCanvas();
    this._scene?.setEditable(mode === 'edit' && this._tab === 'edit');
    if (mode === 'control') {
      void this._flushDraft();
      this._controller?.select(null);
      this._scene?.setSelected(null);
      this._scene?.focusRoom(this._focusedRoomId);
    } else {
      this._renderSidebar();
    }
    this._updateTopbarState();
    this._renderRoomChips();
    requestAnimationFrame(() => this._scene?.resize());
  }

  _updateTopbarState() {
    const r = this.shadowRoot;
    if (!r) return;
    this._refreshControls();
    const isEdit = this._mode === 'edit';
    const isAdmin = this._isAdmin();
    const canPublish = Boolean(this._activePlanId && (this._hasDraft || this._pendingDraft));

    const brandMode = r.getElementById('brandMode');
    if (brandMode) {
      brandMode.textContent = isEdit ? this._tr('编辑中', 'Editing') : '';
    }
    const draftIndicator = r.getElementById('draftIndicator');
    if (draftIndicator) {
      draftIndicator.hidden = isEdit || !canPublish || !isAdmin;
    }
    const newPlanBtn = r.getElementById('newPlanBtn');
    if (newPlanBtn) newPlanBtn.hidden = !isEdit;
    const lowQBtn = r.getElementById('lowQBtn');
    if (lowQBtn) lowQBtn.hidden = !isEdit;
    const copyPromptBtn = r.getElementById('copyPromptBtn');
    if (copyPromptBtn) copyPromptBtn.hidden = !isEdit;
    this._updateSyncNotice();
    const enterEditBtn = r.getElementById('enterEditBtn');
    if (enterEditBtn) enterEditBtn.hidden = isEdit || !isAdmin;
    const donePublishBtn = r.getElementById('donePublishBtn');
    if (donePublishBtn) donePublishBtn.hidden = !(isEdit && canPublish);
    const exitEditBtn = r.getElementById('exitEditBtn');
    if (exitEditBtn) {
      exitEditBtn.hidden = !isEdit;
      exitEditBtn.textContent = canPublish
        ? this._tr('退出编辑', 'Exit')
        : this._tr('✓ 完成编辑', '✓ Done');
      exitEditBtn.classList.toggle('primary', !canPublish);
    }
  }

  _wireTopbar() {
    const r = this.shadowRoot;
    const more = r.getElementById('moreTools');
    const close = () => more.setAttribute('aria-expanded', 'false');
    more.onclick = () => more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true'));
    r.getElementById('appShell').addEventListener('click', (event) => {
      if (!more.contains(event.target)) close();
    });
    more.closest('.topbar').onkeydown = (event) => {
      if (event.key === 'Escape') { close(); more.focus(); }
    };
    r.getElementById('extraTools').prepend(r.getElementById('newPlanBtn'));
    r.getElementById('haMenuBtn').onclick = () => {
      this.dispatchEvent(new CustomEvent('hass-toggle-menu', { bubbles: true, composed: true }));
    };
    r.getElementById('planSelect').onchange = ev => {
      const target = ev.target.value;
      ev.target.value = this._selectedPlan;
      this._leaveBindings(() => this._loadHAPlan(target));
    };
    r.getElementById('draftIndicator').onclick = () => this._flow('edit');
    r.getElementById('enterEditBtn').onclick = () => this._flow('edit');
    r.getElementById('exitEditBtn').onclick = () => this._flow(this._activePlanId ? 'guide' : 'library');
    r.getElementById('donePublishBtn').onclick = () => this._leaveBindings(() => this._confirmPublish({ exitAfterPublish: true }));
    r.getElementById('newPlanBtn').onclick = () => this._flow('home');
    r.getElementById('viewIsoBtn').onclick = () => this._setView('isometric');
    r.getElementById('viewTopBtn').onclick = () => this._setView('top');
    r.getElementById('resetCamBtn').onclick = () => {
      this._focusedRoomId = null;
      this._scene?.resetView();
      this._refreshControls();
      this._renderRoomChips();
    };
    r.getElementById('lowQBtn').onclick = () => {
      this._lowQuality = !this._lowQuality;
      this._scene?.setLowQuality(this._lowQuality);
      r.getElementById('lowQBtn').classList.toggle('active', this._lowQuality);
    };
    r.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.onclick = () => this._setTheme(btn.dataset.themeBtn);
    });
    r.getElementById('copyPromptBtn').onclick = () => this._openAiPromptModal();
    r.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.onclick = () => {
        if (this._tab === btn.dataset.tab && this._formDirty) return;
        this._leaveBindings(() => {
          this._tab = btn.dataset.tab;
          this._scene?.setEditable(this._mode === 'edit' && this._tab === 'edit');
          r.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === this._tab));
          this._renderSidebar();
          btn.closest('.sidebar').scrollTop = 0;
        });
      };
    });
  }

  _focusRoom(roomId) {
    this._focusedRoomId = roomId || null;
    this._scene?.focusRoom(this._focusedRoomId);
    this._renderRoomChips();
    this._refreshControls();
  }

  _disposeLights() {
    this._offLight?.();
    this._lights?.dispose();
    this._offLight = this._lights = this._lightStore = this._lightPlan = null;
  }

  _rebuildLightState() {
    if (!this._controller?.plan) return;
    // A replacement binding can reuse the same anchor ID. A drag started
    // against the previous entity must never finish against the new one.
    this._board?.resetBindings();
    // Also clear local preview lights when a saved revision reuses their IDs.
    for (const lamp of this._lightPlan?.model.lights || []) {
      this._scene?.setLightState(lamp.id, unavailableLight);
    }
    // Incomplete drafts must stay editable, but must not send light commands.
    this._disposeLights();
    if (!this._controller.validation.valid) {
      this._refreshControls();
      return;
    }
    try {
      const saved = Boolean(this._activePlanId);
      // Templates cannot use bindings from a previously selected home.
      this._lightPlan = bindLights(prepareModel(this._controller.plan), saved ? this._bindings : {}, {
        saved, hasStaleBindings: saved && this._hasStaleBindings,
      });
      if (!saved && this._selectedPlan === DEFAULT_TEMPLATE) {
        this._lightPlan.initialBrightness = sampleBrightness();
      }
    } catch (error) {
      // An invalid binding must never interrupt the pending edit or its save.
      this._refreshControls();
      this._toast(error.message);
      return;
    }
    if (this._lightPlan.hasStaleBindings) {
      this._toast(this._tr('部分灯位已移除，请检查灯光绑定', 'Some light anchors are missing. Review bindings.'));
    }
    this._lights = createLightController(this._lightPlan,
      createHomeAssistantLights(() => this._hass, () => this._canControlLights()), () => this._refreshControls());
    const store = this._lightStore = this._lights.store;
    const render = id => this._scene?.setLightState(id, store.state.lights[id]);
    this._offLight = store.on(({ id }) => render(id));
    for (const id of Object.keys(store.state.lights)) render(id);
    this._refreshControls();
  }

  _canControlLights() {
    return !!this._lights && this._mode === 'control' && !this._screenName &&
      !this._loadError && !this._loadingSeq && !this._bindingsPending &&
      (this._lightPlan.demo ? !this._activePlanId : this._online);
  }

  async _toggleLight(anchorId, percent) {
    const lights = this._lights;
    if (!this._canControlLights()) return;
    try {
      await lights.send(anchorId, percent);
    } catch (err) {
      if (lights === this._lights) this._toast(err?.message || this._tr('灯光控制失败，请检查设备权限', 'Light control failed'));
    }
  }

  _pickLight(id) {
    if (!this._board || !this._lightPlan || this._mode !== 'control') return;
    const { demo, links } = this._lightPlan;
    if (!demo && !links.has(id)) return;
    const floor = this._scene?.floorId;
    const lamp = this._lightPlan.model.lights.find(item => item.id === id && item.level === floor);
    if (!lamp) return;
    if (this._focusedRoomId !== lamp.room) this._focusRoom(lamp.room);
    const target = visibleLamps(this._lightPlan, floor, lamp.room)
      .find(l => demo ? l.id === id : links.get(l.id) === links.get(id));
    if (target) this._board.selectLight(target.id);
  }

  // Only the built-in demo has localized names. Keep the live controller,
  // light levels and the user's own saved names independent of UI language.
  _displayPlan() {
    if (this._selectedPlan === DEFAULT_TEMPLATE && !this._activePlanId && !this._controller.canUndo) {
      return this._sampleLabels ??= southlightPlan(this._zh());
    }
    return this._controller.plan;
  }

  _refreshControls() {
    if (!this._board || this._mode !== 'control' || !this._controller) return;
    const plan = this._displayPlan();
    const floors = plan.floors || [];
    const floor = floors.find(f => f.id === this._scene?.floorId) || floors[0];
    const lighting = this._lightPlan;
    const demo = lighting?.demo && !this._activePlanId;
    const locked = !!this._bindingsPending || !!this._loadError || !!this._loadingSeq;
    const lights = this._lights?.controls(floor?.id, this._focusedRoomId, locked) || [];
    const groups = this._lights?.groups(floor?.id, locked);
    if (demo && plan === this._sampleLabels) {
      const names = new Map(floor.deviceAnchors.map(a => [a.id, a.name]));
      for (const room of groups.rooms) {
        room.name = floor.rooms.find(r => r.id === room.id)?.name || room.name;
      }
      for (const light of [...lights, ...groups.lights, ...groups.rooms.flatMap(r => r.lights)]) {
        light.name = names.get(light.id) || light.name;
      }
    }
    const count = lights.filter(l => l.on && l.available).length;
    let status = count ? this._tr(`${count} 盏灯亮着`, count === 1 ? '1 light on' : `${count} lights on`) : this._tr('未开灯', 'No lights on');
    if (!lights.length) {
      if (lighting?.hasStaleBindings) status = this._tr('没有有效绑定', 'No valid bindings');
      else if (this._focusedRoomId) status = this._tr('此房间没有可控灯具', 'No lights in room');
      else status = this._tr('尚未绑定灯光', 'No lights linked');
    } else if (lights.every(l => !l.available)) status = this._tr('灯具不可用', 'Lights unavailable');
    this._board.update({
      planId: this._selectedPlan, title: plan.name || plan.id, status, lights, groups,
      plans: Array.from(this.shadowRoot.getElementById('planSelect').options, opt => ({ id: opt.value, name: opt.text })),
      hint: demo ? this._tr('演示', 'Demo') : this._planSource === 'draft' ? this._tr('草稿', 'Draft') : '',
      floors, floorId: floor?.id, rooms: floor?.rooms || [], roomId: this._focusedRoomId,
      theme: this._theme, view: this._viewMode, saved: !!this._activePlanId, canEdit: this._isAdmin() && !!this._activePlanId,
      safeCanvas: this.shadowRoot.getElementById('panelRoot').classList.contains('safe-canvas'),
    });
  }

  _leaveBindings(next) {
    if (this._tab !== 'bindings' || !this._formDirty) return next();
    this._openConfirmModal({
      title: this._tr('放弃尚未保存的绑定？', 'Discard unsaved links?'),
      message: this._tr('当前选择还没有保存。取消后可继续修改。', 'Cancel to continue editing your selections.'),
      confirmLabel: this._tr('放弃修改', 'Discard changes'), danger: true,
      onConfirm: () => { this._renderSidebar(); return next(); },
    });
  }

  _dismissBindingDialog() {
    if (this.shadowRoot.getElementById('modalBackdrop')?.querySelector?.('.link-dialog')) this._closeModal();
  }

  _closeModal() {
    const backdrop = this.shadowRoot.getElementById('modalBackdrop');
    if (!backdrop) return;
    if (backdrop.querySelector?.('.link-dialog')) {
      this.shadowRoot.getElementById('appShell').inert = !!this._screenName || !!this._committing;
    }
    backdrop.hidden = true;
    backdrop.replaceChildren();
    if (this._modalEscHandler) {
      window.removeEventListener('keydown', this._modalEscHandler);
      this._modalEscHandler = null;
    }
  }

  _openModal(innerHtml) {
    const backdrop = this.shadowRoot.getElementById('modalBackdrop');
    if (!backdrop) return null;
    this._dismissBindingDialog();
    backdrop.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true">${innerHtml}</div>`;
    if (backdrop.querySelector('.link-dialog')) {
      backdrop.querySelector('.modal-card').setAttribute('aria-label', backdrop.querySelector('h2').textContent);
      this.shadowRoot.getElementById('appShell').inert = true;
    }
    backdrop.hidden = false;
    backdrop.onclick = (ev) => {
      if (ev.target === backdrop) this._closeModal();
    };
    if (this._modalEscHandler) window.removeEventListener('keydown', this._modalEscHandler);
    this._modalEscHandler = (ev) => {
      if (ev.key === 'Escape') this._closeModal();
    };
    window.addEventListener('keydown', this._modalEscHandler);
    backdrop.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.onclick = () => this._closeModal();
    });
    return backdrop;
  }

  async _copyText(text, textareaEl = null) {
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch { /* fall through to execCommand fallback for plain HTTP HA instances */ }
    try {
      const target = textareaEl || document.createElement('textarea');
      if (!textareaEl) {
        target.value = text;
        target.setAttribute('readonly', '');
        target.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
        this.shadowRoot.appendChild(target);
      }
      target.focus();
      target.select();
      target.setSelectionRange(0, target.value.length);
      const ok = document.execCommand('copy');
      if (!textareaEl) target.remove();
      return Boolean(ok);
    } catch {
      return false;
    }
  }

  _buildAiPrompt() {
    const base = this._zh() ? HA_AI_PROMPT_ZH : HA_AI_PROMPT_EN;
    if (!this._activePlanId) return base;
    const targetNote = this._zh()
      ? `\n\n请直接更新户型 ${this._activePlanId} 的草稿，不要另建户型。`
      : `\n\nTarget plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;
    return base + targetNote;
  }

  async _openAiPromptModal(fresh = false) {
    const text = fresh ? (this._zh() ? HA_AI_PROMPT_ZH : HA_AI_PROMPT_EN) : this._buildAiPrompt();
    const copiedOnOpen = await this._copyText(text);
    const badge = copiedOnOpen
      ? `<span class="badge ok">✓ ${this._tr('已复制到剪贴板', 'Copied to clipboard')}</span>`
      : `<span class="badge">${this._tr('点击下方按钮复制', 'Click Copy below')}</span>`;
    const backdrop = this._openModal(`
      <div class="modal-head">
        <h2>${this._tr('用 AI 创建户型', 'Create a floor plan with AI')}</h2>
        <div class="row">${badge}<button class="btn" data-modal-close type="button" aria-label="${this._tr('关闭', 'Close')}">✕</button></div>
      </div>
      <div class="modal-body">
        <ol class="guide-steps">
          <li>${this._tr('在 HA「设置 → 设备与服务」启用官方 <b>Model Context Protocol Server</b>，并勾选 <b>Arvol</b>。', 'Enable the built-in HA <b>Model Context Protocol Server</b> and allow <b>Arvol</b>.')}</li>
          <li>${this._tr('在支持识图的 AI 助手里连接 Home Assistant，再把下面的提示词和户型图一起发给它。', 'Send this prompt with your floor plan image to a vision-capable AI client connected to HA MCP.')}</li>
          <li>${this._tr('草稿生成后，在「我的户型」里打开「配置进度」。核对模型后就能发布，灯光可以稍后再绑定。', 'In My plans, open Setup. Review the draft, link lights or skip, then confirm publication.')}</li>
        </ol>
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${esc(text)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr('关闭', 'Close')}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr('一键复制提示词', 'Copy prompt')}</button>
      </div>
    `);
    if (!backdrop) return;
    const area = backdrop.querySelector('#aiPromptArea');
    const copyBtn = backdrop.querySelector('#modalCopyBtn');
    if (copiedOnOpen) {
      this._toast(this._tr('已复制提示词', 'Prompt copied'));
    }
    copyBtn.onclick = async () => {
      const ok = await this._copyText(area.value, area);
      if (ok) {
        copyBtn.textContent = this._tr('✓ 已复制', '✓ Copied');
        this._toast(this._tr('已复制到剪贴板', 'Copied to clipboard'));
        setTimeout(() => { copyBtn.textContent = this._tr('一键复制提示词', 'Copy prompt'); }, 1800);
      } else {
        area.focus();
        area.select();
        this._toast(this._tr('已全选，请按 Ctrl/Cmd+C 复制', 'Selected all — press Ctrl/Cmd+C'));
      }
    };
  }

  _screen(mode) {
    const root = this.shadowRoot.getElementById('flowHost');
    if (!root) return;
    this._disposeFlow?.();
    this._disposeFlow = null;
    this._screenName = mode;
    root.hidden = !mode;
    root.replaceChildren();
    root.scrollTop = 0;
    this.shadowRoot.getElementById('appShell').inert = !!mode;
    if (mode) this._board?.cancelAdjustment();
    if (mode === 'startup') {
      const status = document.createElement('div');
      status.id = 'startupStatus';
      status.setAttribute('role', 'status');
      status.textContent = this._tr('正在读取户型…', 'Loading plans…');
      root.append(status);
      return;
    }
    if (!mode) {
      this._viewportWatch?.settle();
      return;
    }
    this._disposeFlow = ['guide', 'review'].includes(mode)
      ? renderProgress(this, root, mode === 'review')
      : renderLibrary(this, root, mode);
  }

  async _flow(action, id = this._activePlanId, extra = {}) {
    if (!this.isConnected || this._committing) return;
    const tr = this._tr.bind(this);
    if (this._mode === 'edit' && this._formDirty && !this._screenName) {
      this._openConfirmModal({
        title: tr('离开编辑器', 'Leave editor'),
        message: tr('离开后，尚未应用的修改会丢失。','Unapplied changes in the form will be lost.'),
        confirmLabel: tr('放弃修改并离开','Discard and leave'), danger: true,
        onConfirm: () => { this._renderSidebar(); return this._flow(action, id, extra); },
      });
      return;
    }
    const seq = this._flowSeq = (this._flowSeq || 0) + 1;
    const current = () => this._flowSeq === seq && this.isConnected;
    try {
      if (action === 'menu') return this.shadowRoot.getElementById('haMenuBtn').click();
      if (action === 'ai') return this._openAiPromptModal(true);
      if (action === 'template') return this._openNewPlanModal(southlightPlan(this._zh()));
      if (action === 'import') return this._pickImport();
      if (action === 'dashboard') {
        if (!this._plans.some(p => p.id === id && p.hasPublished)) {
          this._toast(tr('请先发布户型', 'Publish the plan first')); return;
        }
        return await showDashboard({ host:this, planId:id, onChange:() => {
          if (this.isConnected && this._screenName === 'guide') this._screen('guide');
        } });
      }
      if (action === 'publish') {
        if (id === this._activePlanId) this._confirmPublish({exitAfterPublish:true});
        return;
      }
      if (!await this._flushDraft() || !current()) return;
      if (['home','library','changed'].includes(action)) {
        if (!await this._refreshPlanList() || !current()) return;
        if (action === 'changed' && extra.action === 'delete' && id === this._activePlanId) {
          if (!await this._loadHAPlan(DEFAULT_TEMPLATE) || !current()) return;
        }
        if (action === 'changed' && extra.action === 'duplicate') action = 'guide';
        else {
          this._setMode('control');
          this._screen(action === 'home' || !this._plans.length ? 'home' : 'library');
          return;
        }
      }
      const target = action === 'demo' ? DEFAULT_TEMPLATE : id;
      if (!target) return;
      // Daily control uses the published snapshot. Editing and review must
      // switch to the current draft, with its own revision and bindings.
      const needDraft = this._publishedControl && ['guide','review','edit','lights'].includes(action);
      if (needDraft || this._selectedPlan !== target || ['library','home'].includes(this._screenName) || this._loadError) {
        if (!await this._loadHAPlan(target) || !current()) return;
      }
      if (action === 'guide' || action === 'review') {
        this._setMode('control');
        this._screen(action);
        return;
      }
      this._screen(null);
      if (action === 'lights' || action === 'edit') {
        this._tab = action === 'lights' ? 'bindings' : 'edit';
        this._setMode('edit');
        this.shadowRoot.querySelector(`[data-tab="${this._tab}"]`).click();
        if (action === 'lights') await this._openLightMap();
      } else this._setMode('control');
    } catch (err) {
      if (current()) this._toast(err.message || tr('操作失败，请重试', 'Action failed. Please retry.'));
    }
  }

  _pickImport() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.yaml,.yml';
    const request = this._importRequest = {};
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const {plan,validation} = await readPlanFile(file);
        if (!this.isConnected || request !== this._importRequest) return;
        if (!validation.valid) throw Error(validation.errors[0]?.message || 'Invalid plan');
        this._openNewPlanModal(plan, true);
      } catch (err) {
        this._toast(err.message || this._tr('导入失败','Import failed'));
      }
    };
    input.click();
  }

  _openNewPlanModal(initial, imported = false) {
    const stats = new CorrectionController(initial).validation.stats;
    const approx = initial.metadata?.estimatedDimensions ? '≈ ' : '';
    const lightCount = initial.floors.reduce((total, floor) => total +
      (floor.deviceAnchors || []).filter(a => a.kind === 'light').length, 0);
    const backdrop = this._openModal(`
      <div class="modal-head">
        <h2>${imported ? this._tr('确认导入', 'Confirm import') : this._tr('以南窗为模板', 'Start with Southlight')}</h2>
        <button class="btn" data-modal-close type="button" aria-label="${this._tr('关闭', 'Close')}">✕</button>
      </div>
      <div class="modal-body">
        <div class="hc-import">${floorDrawing(initial)}
          <div><b>${esc(initial.name || initial.id)}</b>
          <small class="hc-facts">
            <span>${approx}${stats?.totalAreaM2 ?? '–'} m²</span>
            <span>${stats?.rooms ?? 0} ${this._tr('个空间', stats?.rooms === 1 ? 'room' : 'rooms')}</span>
            <span>${lightCount} ${this._tr('个灯位', lightCount === 1 ? 'light' : 'lights')}</span>
          </small></div>
        </div>
        <div class="field"><label for="newPlanName">${this._tr('户型名称', 'Name')}</label><input class="ctrl" id="newPlanName" maxlength="120" type="text" placeholder="${this._tr('例如：我的家', 'e.g. My Home')}" value="${this._tr('我的住宅', 'My Home')}"></div>
        <div class="field"><label for="newPlanId">${this._tr('户型 ID', 'Plan ID')}</label><input class="ctrl" id="newPlanId" maxlength="64" type="text" placeholder="my_home" value="my_home"></div>
        <p>${this._tr('将创建一份新草稿，保留原有户型。灯光需要另行绑定。', 'Creates a separate draft without replacing plans or linking devices.')}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr('取消', 'Cancel')}</button>
        <button class="btn primary" id="confirmNewPlanBtn" type="button">${this._tr('创建草稿', 'Create draft')}</button>
      </div>
    `);
    if (!backdrop) return;
    const nameIn = backdrop.querySelector('#newPlanName');
    const idIn = backdrop.querySelector('#newPlanId');
    const submitBtn = backdrop.querySelector('#confirmNewPlanBtn');
    const base = imported && initial?.id ? initial.id.toLowerCase() : 'my_home';
    let candidate = base;
    for (let n = 2; this._plans.some(p => p.id === candidate); n++) {
      const suffix = '_' + n;
      candidate = base.slice(0, 64 - suffix.length) + suffix;
    }
    idIn.value = candidate;
    if (imported && initial?.name) nameIn.value = String(initial.name).slice(0, 120);
    nameIn.focus();
    nameIn.select();
    submitBtn.onclick = async () => {
      const planId = idIn.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g, '_');
      const name = nameIn.value.trim() || planId;
      if (!/^[a-z0-9][a-z0-9_.-]{0,63}$/.test(planId) || planId.includes('..')) {
        this._toast(this._tr('请输入有效的户型 ID', 'Enter a valid plan ID'));
        return;
      }
      if (this._plans.some(p => p.id === planId)) {
        idIn.setCustomValidity(this._tr('这个户型 ID 已在使用', 'This plan ID already exists'));
        idIn.reportValidity();
        idIn.setCustomValidity('');
        return;
      }
      if (this._creating) return;
      this._creating = true;
      submitBtn.disabled = true;
      try {
        if (!await this._flushDraft()) {
          submitBtn.disabled = false;
          return;
        }
        await this._hass.callWS({
          type: 'house_control/plans/save_draft', plan_id: planId, expected_revision: 0,
          plan: { ...initial, id: planId, name },
        });
        if (!this.isConnected) return;
        if (submitBtn.isConnected) this._closeModal();
        this._toast(this._tr(`已创建草稿 ${planId}`, `Created draft ${planId}`));
        await this._refreshPlanList();
        await this._flow('guide', planId);
      } catch (err) {
        submitBtn.disabled = false;
        this._toast(err.message || 'Create failed');
      } finally {
        this._creating = false;
      }
    };
  }

  _openConfirmModal({ title, message, confirmLabel, danger = false, onConfirm }) {
    const reviewed = this._controller.plan;
    const backdrop = this._openModal(`
      <div class="modal-head">
        <h2>${esc(title)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="${this._tr('关闭', 'Close')}">✕</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${esc(message)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr('取消', 'Cancel')}</button>
        <button class="btn ${danger ? 'danger subtle' : 'primary'}" id="modalConfirmOk" type="button">${esc(confirmLabel)}</button>
      </div>
    `);
    if (!backdrop) return;
    backdrop.querySelector('#modalConfirmOk').onclick = async () => {
      this._closeModal();
      if (reviewed !== this._controller.plan) {
        this._toast(this._tr('户型已更新，请重新核对后确认', 'The plan changed. Review it before confirming.'));
        return;
      }
      await onConfirm();
    };
  }

  _confirmPublish({ exitAfterPublish = false } = {}) {
    const planId = this._activePlanId;
    if (!planId || (!this._hasDraft && !this._pendingDraft)) return;
    this._openConfirmModal({
      title: this._tr('发布户型', 'Publish plan'),
      message: this._tr(
        `发布「${this._activePlanId}」的草稿？使用这个户型的仪表板卡片也会更新。`,
        `Publish the draft for “${this._activePlanId}”? Dashboard cards using this plan will update automatically.`,
      ),
      confirmLabel: this._tr('确认发布', 'Publish'),
      onConfirm: async () => {
        if (await this._commitPlanAction(planId, 'publish', { confirm: true })) {
          this._toast(this._tr('户型已发布', 'Plan published'));
          if (exitAfterPublish) await this._flow('guide', planId);
        }
      },
    });
  }

  // A confirmation applies to the draft on screen, never to a later selection.
  async _commitPlanAction(planId, action, fields = {}) {
    if (this._committing || this._loadingSeq || planId !== this._activePlanId) return false;
    const shell = this.shadowRoot.getElementById('appShell');
    this._committing = true;
    shell.inert = true;
    try {
      if (!await this._flushDraft() || planId !== this._activePlanId) return false;
      await this._hass.callWS({
        type: 'house_control/plans/' + action, plan_id: planId,
        expected_revision: this._serverRevision, ...fields,
      });
      await this._refreshPlanList();
      if (planId !== this._activePlanId) return false;
      const removed = action === 'discard_draft' && !this._hasPublished;
      const target = removed ? this._plans[0]?.id || DEFAULT_TEMPLATE : planId;
      return await this._loadHAPlan(target, { keepCamera: !removed });
    } catch (err) {
      this._toast(err.message || this._tr('操作失败', 'Action failed'));
      return false;
    } finally {
      shell.inert = !!this._screenName;
      this._committing = false;
    }
  }

  _setTheme(theme) {
    if (!THEMES.includes(theme) || (theme === 'architectural' && this._mode !== 'edit')) return;
    this._theme = theme;
    this.shadowRoot.getElementById('panelRoot').dataset.theme = theme;
    this._scene?.setTheme(theme);
    this._refreshControls();
    this.shadowRoot.querySelectorAll('[data-theme-btn]').forEach((b) => b.classList.toggle('active', b.dataset.themeBtn === theme));
  }

  _setView(mode) {
    this._viewMode = mode;
    this._scene?.setViewMode(mode);
    this._refreshControls();
    this.shadowRoot.getElementById('viewIsoBtn').classList.toggle('active', mode === 'isometric');
    this.shadowRoot.getElementById('viewTopBtn').classList.toggle('active', mode === 'top');
  }

  _unsubscribeEvents() {
    this._eventToken = null;
    try { this._unsubEvent?.()?.catch?.(() => {}); } catch { /* old connection closed */ }
    this._unsubEvent = null;
  }

  async _subscribeEvents() {
    if (!this._online || !this._hass?.connection?.subscribeEvents || this._eventToken) return;
    const token = this._eventToken = {};
    const controller = this._controller;
    const current = () => this.isConnected && this._controller === controller && this._eventToken === token;
    try {
      const unsubscribe = await this._hass.connection.subscribeEvents(async (ev) => {
        const pid = ev?.data?.plan_id;
        const action = ev?.data?.action;
        if (!current() || this._committing || this._creating || this._libraryWriting) return;
        if (this._screenName === 'startup') {
          if (this._startupRequest) this._startupRequest.changed = true;
          else await this._startStudio();
          return;
        }
        if (this._lightEditor && pid === this._activePlanId) {
          this._lightEditor.invalidate();
          return;
        }
        const inLibrary = ['home', 'library'].includes(this._screenName);
        if (!inLibrary && pid === this._activePlanId && ['bindings_saved', 'deleted'].includes(action)) {
          this._invalidateBindings();
          this._updateSyncNotice();
        }
        const seq = this._loadSeq;
        const firstPlan = !this._plans.length && !this._activePlanId && !controller.canUndo;
        if (!await this._refreshPlanList()) return;
        if (!current() || seq !== this._loadSeq || this._loadingSeq || this._pendingDraft || this._committing) return;
        if (this._screenName === 'home' || this._screenName === 'library') {
          const modal = this.shadowRoot.getElementById('modalBackdrop');
          if (modal?.querySelector('.hcl-dialog')) {
            this._closeModal();
            this._toast(this._tr('户型已更新，请重新选择操作。', 'Plans changed. Select an action again.'));
          }
          if (firstPlan && this._screenName === 'home' && this._plans.length) await this._openInitialPlan();
          else this._screen(this._plans.length ? 'library' : 'home');
          return;
        }
        if (pid && (this._activePlanId === pid || firstPlan)) {
          const listed = this._plans.find(p => p.id === pid);
          if (action === 'draft_saved' && listed?.draftRevision === this._serverRevision && this._hasDraft) return;
          if (this._formDirty) {
            this._remoteChanged = true;
            this._updateSyncNotice();
            return;
          }
          if (['draft_discarded','deleted'].includes(action) && !listed) {
            if (await this._loadHAPlan(DEFAULT_TEMPLATE, { background: true })) {
              this._setMode('control');
              this._screen(this._plans.length ? 'library' : 'home');
            }
            return;
          }
          if (!await this._loadHAPlan(pid, { keepCamera: !firstPlan, bindingsOnly: action === 'bindings_saved', background: true })) return;
          if (this._screenName) this._screen('guide');
          this._toast(this._tr(`「${pid}」已同步`, `Updated ${pid}`));
        }
      }, 'house_control_plan_updated');
      if (current()) {
        this._unsubEvent = unsubscribe;
        this._subscriptionError = false;
      }
      else await unsubscribe();
    } catch {
      if (current()) {
        this._eventToken = null;
        this._subscriptionError = true;
      }
    } finally {
      if (this._controller === controller && this.isConnected) this._updateSyncNotice();
    }
  }

  async _refreshPlanList({ confirmEmpty = false } = {}) {
    const seq = ++this._listSeq;
    try {
      const list = () => this._hass.callWS({ type: 'house_control/plans/list' });
      const [snapshot, ctxRes] = await Promise.all([
        list(),
        this._hass.callWS({ type: 'house_control/ha_context' }).catch(() => this._haContext),
      ]);
      if (seq !== this._listSeq) return;
      // Recheck an empty first snapshot before offering to create a home.
      const plansRes = confirmEmpty && Array.isArray(snapshot?.plans) && !snapshot.plans.length ? await list() : snapshot;
      if (seq !== this._listSeq) return;
      if (!Array.isArray(plansRes?.plans) || plansRes.plans.some(p => typeof p?.id !== 'string' || !p.id)) {
        throw Error(this._tr('户型列表不完整，请重试', 'Incomplete plan list. Please retry.'));
      }
      this._loadError = false;
      this._plans = plansRes.plans;
      this._haContext = ctxRes || { floors: [], areas: [], entities: [] };
    } catch (err) {
      if (seq !== this._listSeq) return;
      this._toast(err.message || this._tr('加载户型列表失败', 'Could not load plans'));
      this._loadError = true;
      this._updateSyncNotice();
      return false;
    }

    this._renderPlanOptions();
    this._refreshControls();
    return true;
  }

  _renderPlanOptions() {
    const sel = this.shadowRoot.getElementById('planSelect');
    sel.replaceChildren();
    for (const p of this._plans) {
      const tag = p.hasDraft ? (p.hasPublished ? this._tr(' [草稿]', ' [Draft]') : this._tr(' [新草稿]', ' [New draft]')) : '';
      const fullName = `${p.name} (${p.id})${tag}`;
      const option = new Option(this._plans.length === 1 ? p.name || p.id : fullName, p.id);
      option.title = fullName;
      sel.add(option);
    }
    for (const s of samples) {
      sel.add(new Option(this._tr('示例户型 ' + s.zh, 'Sample plan ' + s.en), 'template:' + s.id));
    }

    sel.value = this._selectedPlan;
  }

  async _loadHAPlan(planId, {
    keepCamera = false, bindingsOnly = false, discardLocal = false, background = false,
    publishedOnly = background && this._publishedControl && planId === this._activePlanId,
  } = {}) {
    const seq = ++this._loadSeq;
    this._loadingSeq = seq;
    this._board?.resetBindings();
    this._refreshControls();
    const sel = this.shadowRoot.getElementById('planSelect');
    sel.value = this._selectedPlan;
    try {
      if ((!discardLocal && !await this._flushDraft()) || seq !== this._loadSeq) return false;
      const previous = this._controller.plan;
      const template = planId.startsWith('template:');
      let res, pending;
      do {
        pending = this._bindingsPending;
        res = template
          ? { plan: samplePlan(planId.slice(9), this._zh()), source: 'template' }
          : await this._hass.callWS({ type: 'house_control/plans/get', plan_id: planId, target: publishedOnly ? 'published' : 'auto' });
        if (seq !== this._loadSeq || this._controller.plan !== previous) return false;
        // A second rebind can arrive while the first read is still in flight.
      } while (planId === this._activePlanId && pending !== this._bindingsPending);
      if (!res?.plan || (publishedOnly && (res.source !== 'published' || res.plan.id !== planId))) {
        throw new Error(this._tr('未找到户型', 'Plan not found'));
      }
      if (background && this._formDirty) {
        this._remoteChanged = true;
        this._updateSyncNotice();
        return false;
      }
      if (discardLocal) {
        this._pendingDraft = null;
        this._saveError = false;
      }
      this._loadError = false;
      this._failedTarget = null;
      this._bindingsPending = null;
      this._publishedControl = publishedOnly;
      this._bindings = res.bindings || {};
      this._hasStaleBindings = res.hasStaleBindings === true;
      this._areaBindings = res.areaBindings || {};
      if (bindingsOnly && planId === this._selectedPlan && this._serverRevision === res.plan.metadata?.revision &&
          this._planSource === res.source) {
        this._rebuildLightState();
        if (this._tab === 'bindings' && !this._formDirty) this._renderSidebar();
        return true;
      }
      if (planId !== this._selectedPlan) this._clearUnderlay();
      this._selectedPlan = planId;
      this._activePlanId = template ? null : planId;
      this._serverRevision = res.plan.metadata?.revision ?? 0;
      this._planSource = res.source;
      this._hasDraft = Boolean(res.hasDraft);
      this._hasPublished = Boolean(res.hasPublished);
      this._revisions = [];
      if (!keepCamera || !res.plan.floors?.some(f => f.rooms?.some(r => r.id === this._focusedRoomId))) {
        this._focusedRoomId = null;
        this._scene?.focusRoom(null);
      }
      sel.value = planId;
      this._controller.setPlan(res.plan, { keepCamera });
      if (!template) void this._refreshRevisions(planId);
      return true;
    } catch (err) {
      if (seq === this._loadSeq) {
        this._toast(err.message || `Failed to load ${planId}`);
        this._failedTarget = planId;
        this._loadError = true;
        this._updateSyncNotice();
      }
      return false;
    } finally {
      if (this._loadingSeq === seq) {
        this._loadingSeq = null;
        this._refreshControls();
        this._updateSyncNotice();
      }
    }
  }

  async _refreshRevisions(planId) {
    const seq = this._loadSeq;
    try {
      const res = await this._hass.callWS({ type: 'house_control/plans/revisions', plan_id: planId });
      if (seq !== this._loadSeq || planId !== this._activePlanId) return;
      this._revisions = res?.revisions || [];
      if (this._tab === 'revisions') this._renderSidebar();
    } catch (err) {
      if (seq === this._loadSeq && this._tab === 'revisions') this._toast(err.message || 'History unavailable');
    }
  }

  _clearUnderlay() {
    if (this._underlayUrl) URL.revokeObjectURL(this._underlayUrl);
    this._underlayUrl = null;
    const layer = this.shadowRoot.getElementById('underlayLayer');
    if (layer) layer.hidden = true;
    this.shadowRoot.getElementById('underlayImg')?.removeAttribute('src');
  }

  _scheduleAutoSaveDraft() {
    if (!this._activePlanId) return;
    // CorrectionController replaces the plan on every operation. Capture the
    // snapshot with its ID instead of reading the current dropdown later.
    this._pendingDraft = { plan_id: this._activePlanId, plan: this._controller.plan };
    clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this._flushDraft(), 650);
  }

  _flushDraft() {
    clearTimeout(this._saveTimer);
    if (this._saving) return this._saving;
    if (!this._pendingDraft) return Promise.resolve(true);
    this._saving = this._savePendingDrafts().finally(() => { this._saving = null; });
    return this._saving;
  }

  async _savePendingDrafts() {
    try {
      while (this._pendingDraft) {
        const draft = this._pendingDraft;
        const saved = await this._hass.callWS({
          type: 'house_control/plans/save_draft', ...draft, expected_revision: this._serverRevision,
        });
        this._serverRevision = saved.revision;
        if (saved.plan?.metadata && this._controller.plan === draft.plan) {
          this._controller.plan.metadata = saved.plan.metadata;
        }
        if (draft === this._pendingDraft) this._pendingDraft = null;
      }
      this._saveError = false;
      this._hasDraft = true;
      this._planSource = 'draft';
      if (this.isConnected) {
        this._updateTopbarState();
        void this._refreshRevisions(this._activePlanId);
        this._toast(this._tr('草稿已保存', 'Saved changes to draft'));
      }
      return true;
    } catch (err) {
      this._saveError = true;
      this._updateSyncNotice();
      if (this.isConnected && err.code === 'REVISION_CONFLICT') {
        this._openConfirmModal({
          title: this._tr('草稿版本冲突', 'Draft changed elsewhere'),
          message: this._tr('修改还没保存。要保留这些修改，请点「取消」，再到「对照户型图」导出副本。重新加载会丢失本地修改。', 'Changes were not saved. Cancel to export a copy under Tools, or discard local edits and reload.'),
          confirmLabel: this._tr('放弃本地修改并重新加载', 'Discard local edits and reload'),
          danger: true,
          onConfirm: async () => {
            await this._loadHAPlan(this._activePlanId, { discardLocal: true });
          },
        });
      } else {
        this._toast(err.message || this._tr('草稿保存失败，请重试', 'Save failed. Please retry.'));
      }
      return false;
    }
  }

  _renderRoomChips() {
    const chips = this.shadowRoot.getElementById('roomChips');
    if (!chips || !this._controller) return;
    chips.replaceChildren();
    const floors = this._displayPlan().floors || [];
    const floor = floors.find(f => f.id === this._scene?.floorId) || floors[0];
    if (floors.length > 1 && this._scene) {
      const picker = document.createElement('select');
      picker.className = 'ctrl';
      picker.setAttribute('aria-label', this._tr('楼层', 'Floor'));
      for (const f of floors) picker.add(new Option(f.name || f.id, f.id));
      picker.value = floor.id;
      picker.onchange = () => {
        this._focusedRoomId = null;
        this._scene.setFloor(picker.value);
        this._controller.select(null);
        this._refreshControls();
      };
      chips.append(picker);
    }
    const isAllActive = this._mode === 'control'
      ? !this._focusedRoomId
      : !this._controller.selected;
    const allBtn = document.createElement('button');
    allBtn.className = 'btn' + (isAllActive ? ' active' : '');
    allBtn.textContent = this._tr('全部', 'All');
    allBtn.onclick = () => {
      this._focusedRoomId = null;
      this._scene?.focusRoom(null);
      if (this._mode === 'edit') this._controller.select(null);
      else {
        this._renderRoomChips();
        this._refreshControls();
      }
    };
    chips.append(allBtn);

    for (const r of floor?.rooms || []) {
      const active = this._mode === 'control'
        ? this._focusedRoomId === r.id
        : (this._controller.selected?.kind === 'room' && this._controller.selected.id === r.id);
      const btn = document.createElement('button');
      btn.className = 'btn' + (active ? ' active' : '');
      btn.textContent = r.name;
      btn.onclick = () => {
        if (this._mode === 'control') {
          this._focusRoom(r.id);
        } else {
          this._scene?.focusRoom(r.id);
          this._controller.select({ kind: 'room', id: r.id });
        }
      };
      chips.append(btn);
    }
    this._revealActiveRoom();
  }

  _revealActiveRoom() {
    const chips = this.shadowRoot.getElementById('roomChips');
    const active = chips?.querySelector('.active');
    if (!active || !chips.clientWidth) return;
    const bar = chips.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    // Scroll this strip alone. scrollIntoView also moves the outer HA page.
    if (active === chips.querySelector('button')) chips.scrollLeft = 0;
    else if (item.left < bar.left) chips.scrollLeft += item.left - bar.left - 4;
    else if (item.right > bar.right) chips.scrollLeft += item.right - bar.right + 4;
  }

  _renderSidebar() {
    const body = this.shadowRoot.getElementById('tabBody');
    if (!body || !this._controller) return;
    this._dismissBindingDialog();
    this._formDirty = false;
    this._remoteChanged = false;
    this._updateSyncNotice();
    if (this._tab === 'edit') this._renderEditTab(body);
    else if (this._tab === 'bindings') this._renderBindingsTab(body);
    else if (this._tab === 'revisions') this._renderRevisionsTab(body);
    else this._renderToolsTab(body);
  }

  _renderEditTab(body) {
    const val = this._controller.validation;
    const st = val.stats || { rooms: 0, walls: 0, furniture: 0, totalAreaM2: 0, sharedWalls: 0, openings: 0 };
    const sel = this._controller.findSelectedObject();
    const uncertain = this._controller.plan.metadata?.uncertainItems || [];
    const introHtml = `<div class="tab-intro">${this._tr('可以修改房间名称和地板材质，调整家具的位置、尺寸或整个户型的比例。', 'Rename rooms, change flooring, move or resize furniture, and adjust the scale.')}</div>`;

    const draftSection = this._activePlanId
      ? (this._hasDraft || this._pendingDraft
          ? `<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr('正在编辑草稿。发布后，仪表板上的户型才会更新。', 'Editing a draft. Publish to update your dashboards.')}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr('发布户型', 'Publish')}</button>
                <button class="btn" id="repairBtn">${this._tr('自动修复', 'Repair')}</button>
                <button class="btn danger" id="discardBtn">${this._tr('放弃草稿', 'Discard')}</button>
              </div>
            </div>`
          : `<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr('已发布', 'Published')}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${esc(this._activePlanId)}</code></span>
            </div>`)
      : `<div class="draft-banner">
          <div style="font-size:12px">${this._tr('这是示例户型。要编辑自己的家，请在「我的户型」里新建户型。', 'This is a sample plan. Open My plans and choose New plan to create your own.')}</div>
        </div>`;

    let inspectorHtml = '';
    if (!sel) {
      inspectorHtml = `
        <h3>${this._tr('编辑模型', 'Edit model')}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr('点选房间或家具进行编辑。选中家具后，拖动就能移动它。', 'Select a room or a piece of furniture to edit it. Drag selected furniture to move it.')}</div>
        <div class="field"><label>${this._tr('全屋地板', 'Flooring for all rooms')}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}">${this._tr(m.zh, m.name)}</option>`).join('')}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr('应用到所有房间', 'Apply to all rooms')}</button></div>
        <div class="field"><label>${this._tr('比例校准', 'Scale')}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr('应用缩放比例', 'Calibrate scale')}</button></div>
      `;
    } else if (sel.kind === 'room') {
      const rm = sel.object;
      inspectorHtml = `
        <h3>${this._tr('房间', 'Room')} <code>${esc(rm.id)}</code></h3>
        <div class="field"><label>${this._tr('名称', 'Name')}</label><input class="ctrl" id="roomNameIn" value="${esc(rm.name)}"></div>
        <div class="field"><label>${this._tr('地板', 'Flooring')}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}" ${m.id === rm.floorMaterial ? 'selected' : ''}>${this._tr(m.zh, m.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>${this._tr('墙面', 'Wall finish')}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(WALL_MATERIALS).map((m) => `<option value="${m.id}" ${m.id === (rm.wallMaterial || 'warm_white') ? 'selected' : ''}>${this._tr(m.zh, m.name)}</option>`).join('')}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr('保存修改', 'Apply')}</button>
          <button class="btn danger" id="delObjBtn">${this._tr('删除房间', 'Delete')}</button>
        </div>
      `;
    } else if (sel.kind === 'furniture') {
      const f = sel.object;
      const d = val.normalized?.floors.find(floor => floor.id === sel.floorId)
        ?.furniture.find(item => item.id === f.id)?.dimensions || f.dimensions || {};
      inspectorHtml = `
        <h3>${this._tr('家具', 'Furniture')} <code>${esc(f.id)}</code></h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${f.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${f.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">${this._tr('宽 (m)', 'Width (m)')}<input class="ctrl" id="fw" type="number" step="0.05" value="${d.width}"></label>
          <label style="font-size:11px;color:var(--muted)">${this._tr('深 (m)', 'Depth (m)')}<input class="ctrl" id="fd" type="number" step="0.05" value="${d.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">${this._tr('高 (m)', 'Height (m)')}<input class="ctrl" id="fh" type="number" step="0.05" value="${d.height}"></label>
        </div>
        <div class="field"><label>${this._tr('旋转角度', 'Rotation (°)')}</label><input class="ctrl" id="frot" type="number" step="15" value="${f.rotation ?? 0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90°</button>
          <button class="btn" id="rotPlus">+90°</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr('应用', 'Apply')}</button>
          <button class="btn danger" id="delObjBtn">${this._tr('删除', 'Delete')}</button>
        </div>
      `;
    }

    const badge = val.valid ? `<span class="badge ok">✓ ${this._tr('校验通过', 'Valid')}</span>` : `<span class="badge err">${val.errorCount} ${this._tr('项错误', val.errorCount === 1 ? 'error' : 'errors')}</span>`;
    const issuesHtml = [
      ...val.issues.map((i) => `<div class="issue ${i.severity}"><b>${esc(i.code)}</b>: ${esc(i.message)}<small>${esc(i.suggestion || '')}</small></div>`),
      ...uncertain.map((u) => `<div class="issue"><b>${this._tr('待确认', 'Uncertain')}</b>: ${esc(u.message)}</div>`),
    ].join('') || `<div class="issue">${this._tr('未发现模型错误。', 'No validation issues.')}</div>`;

    body.innerHTML = `
      ${introHtml}
      ${draftSection}
      <section class="card">
        <h3>${this._tr('模型概览', 'Summary')}</h3>
        <div class="stats">
          <div class="stat"><b>${st.totalAreaM2} m²</b><span>${this._tr('总面积', 'Area')}</span></div>
          <div class="stat"><b>${st.rooms}</b><span>${this._tr('房间', 'Rooms')}</span></div>
          <div class="stat"><b>${st.furniture}</b><span>${this._tr('家具', 'Items')}</span></div>
        </div>
        <div class="row">
          <button class="btn" id="undoBtn" ${this._controller.canUndo ? '' : 'disabled'}>${this._tr('撤销', 'Undo')}</button>
          <button class="btn" id="redoBtn" ${this._controller.canRedo ? '' : 'disabled'}>${this._tr('重做', 'Redo')}</button>
        </div>
      </section>
      <section class="card">${inspectorHtml}</section>
      <section class="card"><h3>${this._tr('检查结果', 'Validation')} ${badge}</h3><div class="issue-list">${issuesHtml}</div></section>
    `;

    body.querySelector('#undoBtn').onclick = () => this._controller.undo();
    body.querySelector('#redoBtn').onclick = () => this._controller.redo();
    if (body.querySelector('#publishBtn')) {
      body.querySelector('#publishBtn').onclick = () => this._confirmPublish({ exitAfterPublish: false });
    }
    if (body.querySelector('#repairBtn')) {
      body.querySelector('#repairBtn').onclick = () => {
        const res = this._controller.repair();
        this._toast(this._tr(`已修复 ${res.repairCount} 项问题`, `Repaired ${res.repairCount} item(s)`));
      };
    }
    if (body.querySelector('#discardBtn')) {
      body.querySelector('#discardBtn').onclick = () => {
        this._openConfirmModal({
          title: this._tr('放弃未发布草稿', 'Discard draft'),
          message: this._tr(
            `放弃「${this._activePlanId}」的草稿？已发布的版本不受影响。`,
            `Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`,
          ),
          confirmLabel: this._tr('确认放弃', 'Discard'),
          danger: true,
          onConfirm: async () => {
            if (await this._commitPlanAction(this._activePlanId, 'discard_draft')) {
              this._toast(this._tr('草稿已放弃', 'Draft discarded'));
            }
          },
        });
      };
    }
    if (body.querySelector('#applyAllFloorBtn')) {
      body.querySelector('#applyAllFloorBtn').onclick = () => this._controller.setAllFloorMaterial(body.querySelector('#allFloorMat').value);
      body.querySelector('#applyScaleBtn').onclick = () => {
        const factor = parseFloat(body.querySelector('#scaleFactorIn').value);
        if (Number.isFinite(factor) && factor > 0 && factor !== 1) this._controller.calibrateScale({ factor });
      };
    }
    if (body.querySelector('#saveRoomBtn')) {
      body.querySelector('#saveRoomBtn').onclick = () => {
        this._controller.dispatch({
          op: 'update_room',
          roomId: sel.object.id,
          name: body.querySelector('#roomNameIn').value.trim() || sel.object.name,
          floorMaterial: body.querySelector('#roomMatIn').value,
          wallMaterial: body.querySelector('#roomWallMatIn').value,
        });
      };
      body.querySelector('#delObjBtn').onclick = () => this._controller.deleteSelected();
    }
    if (body.querySelector('#applyFurnBtn')) {
      body.querySelector('#rotMinus').onclick = () => this._controller.rotateFurniture(sel.object.id, { delta: -90 });
      body.querySelector('#rotPlus').onclick = () => this._controller.rotateFurniture(sel.object.id, { delta: 90 });
      body.querySelector('#applyFurnBtn').onclick = () => applyFurnitureInputs(this._controller, sel.object.id, body, this._zh());
      body.querySelector('#delObjBtn').onclick = () => this._controller.deleteSelected();
    }
  }

  async _openLightMap() {
    const id = this._activePlanId;
    if (!id || !this._isAdmin() || this._lightEditor || this._committing || this._mapRequest) return;
    if (this._formDirty) return this._leaveBindings(() => this._openLightMap());
    const request = this._mapRequest = {};
    const panel = this.shadowRoot.getElementById('panelRoot');
    const shell = this.shadowRoot.getElementById('appShell');
    const element = document.createElement('div');
    element.id = 'lightEditor';
    const session = this._hass.connection;
    const current = () => this.isConnected && this._activePlanId === id && this._tab === 'bindings' &&
      this._mode === 'edit' && !this._screenName && this._isAdmin() && !this._formDirty &&
      this._hass.connection === session && this._mapRequest === request;
    shell.inert = true;
    try {
      if (!await this._flushDraft() || !current()) return;
      // Fetch the unmodified snapshot. The scene model adds defaults which must
      // never turn a link-only edit into a new floor plan revision.
      const [snapshot, context] = await Promise.all([
        this._hass.callWS({ type: 'house_control/plans/get', plan_id: id, target: 'auto' }),
        this._hass.callWS({ type: 'house_control/ha_context' }),
      ]);
      if (!current()) return;
      if (snapshot?.plan?.id !== id || !snapshot.plan.floors?.length || !Array.isArray(context?.entities)) {
        throw new Error('Invalid light editor data');
      }
      this._haContext = context;
      panel.append(element);
      this._lightEditor = mountLightEditor(this, element, snapshot, context, async () => {
        if (!element.isConnected || this._committing || element.inert) return;
        element.inert = true;
        this._lightEditor.dispose();
        this._lightEditor = null;
        try {
          if (this._activePlanId === id && this._online) {
            await this._refreshPlanList();
            if (this.isConnected && this._activePlanId === id) {
              if (this._plans.some(p => p.id === id)) {
                await this._loadHAPlan(id, { keepCamera: true });
              } else await this._flow('library');
            }
          }
        } finally {
          shell.inert = !!this._screenName;
          this.shadowRoot.getElementById('openLightMap')?.focus({ preventScroll: true });
        }
      });
    } catch {
      element.remove();
      if (current()) this._toast(this._tr('无法打开灯位编辑，请检查连接后重试', 'Could not load lights. Check your connection.'));
    } finally {
      if (this._mapRequest === request) {
        this._mapRequest = null;
        shell.inert = !!this._lightEditor || !!this._screenName;
      }
    }
  }

  _renderBindingsTab(body) {
    renderBindings(this, body);
  }

  _renderRevisionsTab(body) {
    const introHtml = `<div class="tab-intro">${this._tr('恢复旧版本会替换当前草稿。重新发布前，仪表板上的户型不会改变。', 'Restoring a version replaces the current draft. Your dashboard stays the same until you publish again.')}</div>`;
    if (!this._activePlanId) {
      body.innerHTML = `${introHtml}<section class="card"><h3>${this._tr('历史版本', 'Revisions')}</h3><p style="color:var(--muted);font-size:12px">${this._tr('请先选择一个已保存的户型。', 'Select a saved plan first.')}</p></section>`;
      return;
    }
    const rows = this._revisions.map((rev) => `
      <div class="rev-row">
        <div><b>${esc(rev.revisionId)}</b> <span>${this._tr(`（第 ${rev.planRevision} 版）`, `(v${rev.planRevision})`)}</span><div style="font-size:11px;color:var(--muted)">${esc(rev.reason)} <time>${esc((rev.createdAt || '').slice(0, 19).replace('T', ' '))}</time></div></div>
        <button class="btn" data-restore="${esc(rev.revisionId)}">${this._tr('恢复', 'Restore')}</button>
      </div>
    `).join('') || `<div style="color:var(--muted);font-size:12px">${this._tr('还没有可恢复的版本。', 'No revisions yet.')}</div>`;

    body.innerHTML = `${introHtml}<section class="card"><h3>${this._tr('历史版本', 'Version history')}</h3>${rows}</section>`;
    body.querySelectorAll('[data-restore]').forEach((btn) => {
      btn.onclick = async () => {
        const revId = btn.dataset.restore;
        const planId = this._activePlanId;
        this._openConfirmModal({
          title: this._tr('恢复历史版本', 'Restore revision'),
          message: this._tr(`用 ${revId} 替换当前草稿？已发布版本不受影响。`, `Replace the draft with ${revId}? The published version stays unchanged.`),
          confirmLabel: this._tr('恢复为草稿', 'Restore draft'),
          onConfirm: async () => {
            if (await this._commitPlanAction(planId, 'restore', { revision_id: revId })) {
              this._toast(this._tr(`已将 ${revId} 恢复为草稿`, `Restored ${revId} to draft`));
            }
          },
        });
      };
    });
  }

  _renderToolsTab(body) {
    const introHtml = `<div class="tab-intro">${this._tr('在俯视图中对照原图检查尺寸，也可以导入或导出户型文件。', 'Check the scale against your floor plan image or import and export plan files.')}</div>`;
    body.innerHTML = `
      ${introHtml}
      <section class="card">
        <h3>${this._tr('对照户型图', 'Floor plan overlay')}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr('选择原图，叠加到俯视图上核对墙体位置。图片只在当前浏览器中使用，不会上传。', 'Choose an image to compare the walls in top view. The image stays in this browser.')}</div>
        <div class="row">
          <button class="btn" id="pickUnderlayBtn">${this._tr('选择户型图片', 'Choose image')}</button>
          <button class="btn danger" id="clearUnderlayBtn" ${this._underlayUrl ? '' : 'disabled'}>${this._tr('清除底图', 'Clear')}</button>
          <input type="file" id="underlayInput" accept="image/*" hidden>
        </div>
        <div class="field"><label>${this._tr('透明度', 'Opacity')}</label><input type="range" id="underlayOp" min="0.05" max="0.85" step="0.05" value="${this._underlayOpacity}"></div>
        <div class="field"><label>${this._tr('缩放', 'Scale')}</label><input type="range" id="underlaySc" min="0.4" max="2.0" step="0.02" value="${this._underlayScale}"></div>
      </section>
      <section class="card">
        <h3>${this._tr('导入 / 导出', 'Import and export')}</h3>
        <div class="row">
          <button class="btn" id="importBtn">${this._tr('导入到草稿', 'Import')}</button>
          <button class="btn" id="exportJsonBtn">${this._tr('导出 JSON', 'Export JSON')}</button>
          <button class="btn" id="exportYamlBtn">${this._tr('导出 YAML', 'Export YAML')}</button>
          <input type="file" id="planFileInput" accept=".json,.yaml,.yml" hidden>
        </div>
      </section>
    `;

    const applyUnderlayStyle = () => {
      const layer = this.shadowRoot.getElementById('underlayLayer');
      const img = this.shadowRoot.getElementById('underlayImg');
      if (!this._underlayUrl) { layer.hidden = true; return; }
      layer.hidden = false;
      img.src = this._underlayUrl;
      img.style.opacity = String(this._underlayOpacity);
      img.style.transform = `scale(${this._underlayScale})`;
    };

    const uIn = body.querySelector('#underlayInput');
    body.querySelector('#pickUnderlayBtn').onclick = () => uIn.click();
    uIn.onchange = () => {
      const f = uIn.files?.[0];
      if (!f) return;
      if (this._underlayUrl) URL.revokeObjectURL(this._underlayUrl);
      this._underlayUrl = URL.createObjectURL(f);
      this._setView('top');
      applyUnderlayStyle();
      this._renderToolsTab(body);
    };
    body.querySelector('#clearUnderlayBtn').onclick = () => {
      if (this._underlayUrl) URL.revokeObjectURL(this._underlayUrl);
      this._underlayUrl = null;
      applyUnderlayStyle();
      this._renderToolsTab(body);
    };
    body.querySelector('#underlayOp').oninput = (ev) => {
      this._underlayOpacity = parseFloat(ev.target.value);
      applyUnderlayStyle();
    };
    body.querySelector('#underlaySc').oninput = (ev) => {
      this._underlayScale = parseFloat(ev.target.value);
      applyUnderlayStyle();
    };

    const fIn = body.querySelector('#planFileInput');
    body.querySelector('#importBtn').onclick = () => fIn.click();
    fIn.onchange = async () => {
      const f = fIn.files?.[0];
      if (!f) return;
      fIn.value = '';
      const request = this._importRequest = {};
      const original = this._controller.plan;
      const seq = this._loadSeq;
      try {
        const { plan, validation } = await readPlanFile(f);
        if (request !== this._importRequest || seq !== this._loadSeq || original !== this._controller?.plan) return;
        if (!validation.normalized) throw new Error(validation.errors[0]?.message || 'Invalid plan');
        const targetId = this._activePlanId || plan.id || 'imported_home';
        const fields = { plan: { ...plan, id: targetId } };
        if (this._activePlanId) {
          this._openConfirmModal({
            title: this._tr('导入户型', 'Import plan'),
            message: this._tr(`将文件导入「${targetId}」并替换当前草稿？`, `Import this file and replace the draft for "${targetId}"?`),
            confirmLabel: this._tr('导入到草稿', 'Import draft'),
            onConfirm: () => this._commitPlanAction(targetId, 'save_draft', fields),
          });
        } else {
          await this._hass.callWS({ type: 'house_control/plans/save_draft', plan_id: targetId, expected_revision: 0, ...fields });
          await this._refreshPlanList();
          await this._loadHAPlan(targetId);
        }
      } catch (err) {
        if (request === this._importRequest) this._toast(err.message || 'Import failed');
      }
    };
    body.querySelector('#exportJsonBtn').onclick = () => downloadText(`${this._controller.plan.id}.json`, exportPlanJSON(this._controller.plan));
    body.querySelector('#exportYamlBtn').onclick = () => downloadText(`${this._controller.plan.id}.yaml`, exportPlanYAML(this._controller.plan));
  }
}

if (!customElements.get('house-control-panel')) {
  customElements.define('house-control-panel', HouseControlPanel);
}
