/**
 * Visual zero-YAML config editor (`<ha-house-control-editor>`) for the Arvol Lovelace card.
 *
 * Uses standard Home Assistant CSS custom properties so it blends natively with
 * light/dark HA themes without external UI library dependencies.
 */

import { SAMPLE_ID } from '../southlight.js';
import { haLanguage, isChinese } from '../locale.js';

const SAMPLE_OPTION = 'sample:' + SAMPLE_ID;

const EDITOR_CSS = `
:host {
  display: block;
  container-type: inline-size;
  color: var(--primary-text-color, #222);
  font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
}
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 4px 0;
}
.row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.row.inline {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
label {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-text-color, #222);
}
.hint {
  font-size: 12px;
  color: var(--secondary-text-color, #666);
  line-height: 1.45;
}
select, input[type="text"] {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 10px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: var(--card-background-color, #fff);
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 14px;
}
select:focus, input[type="text"]:focus {
  outline: 2px solid var(--primary-color, #03a9f4);
  outline-offset: -1px;
}
.plan-bar {
  display: flex;
  gap: 8px;
  align-items: center;
}
.plan-bar select {
  min-width: 0;
  flex: 1;
}
button.ghost {
  padding: 8px 11px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: transparent;
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}
button.ghost:hover {
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
}
.check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  cursor: pointer;
}
.check input {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  accent-color: var(--primary-color, #03a9f4);
}
.studio-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
  font-size: 12.5px;
  line-height: 1.4;
}
.studio-banner a {
  color: var(--primary-color, #03a9f4);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.studio-banner a:hover {
  text-decoration: underline;
}
@container (max-width: 480px) {
  .studio-banner { flex-wrap: wrap; }
  .grid {
    grid-template-columns: 1fr;
  }
}
`;

export class HouseControlCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = {};
    this._hass = null;
    this._plans = null;
    this._loadingPlans = false;
    this._planError = null;
  }

  setConfig(config) {
    this._config = { ...(config || {}) };
    this._render();
  }

  set hass(hass) {
    const reconnect = this._hass?.connection !== hass?.connection || !this._online;
    this._hass = hass;
    this._online = !!hass?.callWS && hass.connected !== false && hass.connection?.connected !== false;
    if (!this._online) {
      this._request = null;
      this._loadingPlans = false;
      this._planError = true;
      if (this.shadowRoot.childElementCount) this._renderPlans();
    } else if (reconnect) {
      this._fetchPlans();
    }
    // HA may reuse the same object when its language changes. Compare with
    // what was rendered, keeping the user's uncommitted title intact.
    if (!this.shadowRoot.childElementCount || this._renderedChinese !== this._zh()) this._render(true);
  }

  _zh() {
    return isChinese(haLanguage(this._hass, this._config.language));
  }

  _tr(zh, en) {
    return this._zh() ? zh : en;
  }

  async _fetchPlans() {
    if (!this._online) return;
    const request = this._request = {};
    this._loadingPlans = true;
    this._planError = null;
    if (this.shadowRoot.childElementCount) this._renderPlans();
    try {
      const res = await this._hass.callWS({ type: 'house_control/plans/list' });
      if (request === this._request) this._plans = Array.isArray(res?.plans) ? res.plans : [];
    } catch {
      if (request === this._request) this._planError = true;
    } finally {
      if (request === this._request) {
        this._loadingPlans = false;
        this._renderPlans();
      }
    }
  }

  _emit(patch) {
    const next = { ...this._config, ...patch };
    for (const key of ['plan_id', 'sample', 'title', 'theme', 'language']) {
      if (!next[key]) delete next[key];
    }
    if (next.view_mode === 'isometric') delete next.view_mode;
    if (!next.low_quality) delete next.low_quality;
    if (!next.show_draft) delete next.show_draft;
    this._config = next;
    if ('language' in patch && this._renderedChinese !== this._zh()) this._render(true);
    if ('plan_id' in patch || 'show_draft' in patch) this._renderPlans();
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: next },
      bubbles: true,
      composed: true,
    }));
  }

  _render(keepTitle = false) {
    const cfg = this._config || {};
    const root = this.shadowRoot;
    const previousTitle = keepTitle && root.querySelector('#hc-title');
    const editing = previousTitle && root.activeElement === previousTitle;
    this._renderedChinese = this._zh();
    this.lang = this._renderedChinese ? 'zh-Hans' : 'en';
    root.innerHTML = `<style>${EDITOR_CSS}</style>
      <div class="form">
        <div class="row">
          <label for="hc-plan">${this._tr('3D 户型', '3D floor plan')}</label>
          <div class="plan-bar">
            <select id="hc-plan"></select>
            <button class="ghost" type="button" id="hc-refresh">${this._tr('刷新', 'Refresh')}</button>
          </div>
          <span class="hint" id="hc-plan-hint"></span>
        </div>

        <div class="row">
          <label for="hc-title">${this._tr('卡片标题（可选）', 'Card title (optional)')}</label>
          <input id="hc-title" type="text" placeholder="${this._tr('默认使用户型名称', 'Use the floor plan name')}">
        </div>

        <div class="grid">
          <div class="row">
            <label for="hc-theme">${this._tr('外观', 'Theme')}</label>
            <select id="hc-theme">
              <option value="">${this._tr('跟随户型设置', 'Use plan theme')}</option>
              <option value="natural">${this._tr('自然', 'Natural')}</option>
              <option value="night">${this._tr('夜间', 'Night')}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-view">${this._tr('默认视角', 'Default view')}</label>
            <select id="hc-view">
              <option value="isometric">3D</option>
              <option value="top">${this._tr('俯视', 'Top view')}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-lang">${this._tr('界面语言', 'Language')}</label>
            <select id="hc-lang">
              <option value="">${this._tr('跟随 Home Assistant', 'Follow Home Assistant')}</option>
              <option value="zh-Hans">${this._tr('简体中文', 'Simplified Chinese')}</option>
              <option value="en">English</option>
            </select>
          </div>

          <div class="row" style="justify-content: flex-end;">
            <label class="check">
              <input id="hc-lowq" type="checkbox">
              <span>${this._tr('降低画质以节省电量', 'Reduce graphics quality to save power')}</span>
            </label>
            <label class="check">
              <input id="hc-draft" type="checkbox">
              <span>${this._tr('优先显示未发布草稿', 'Show unpublished draft')}</span>
            </label>
          </div>
        </div>

        <div class="studio-banner">
          <span>${this._tr('在工作台里可以创建户型、调整家具位置和绑定灯光。', 'Create floor plans, move furniture and link lights in Studio.')}</span>
          <a href="/house-control">${this._tr('打开 3D 工作台 →', 'Open 3D Studio →')}</a>
        </div>
      </div>`;

    this._renderPlans();
    const planSel = root.querySelector('#hc-plan');
    const titleEl = root.querySelector('#hc-title');
    const themeEl = root.querySelector('#hc-theme');
    const viewEl = root.querySelector('#hc-view');
    const langEl = root.querySelector('#hc-lang');
    const lowqEl = root.querySelector('#hc-lowq');
    const draftEl = root.querySelector('#hc-draft');

    titleEl.value = previousTitle ? previousTitle.value : cfg.title || '';
    if (editing) {
      titleEl.focus({ preventScroll: true });
      titleEl.setSelectionRange(previousTitle.selectionStart, previousTitle.selectionEnd);
    }
    themeEl.value = cfg.theme === 'architectural' ? 'natural' : cfg.theme || '';
    viewEl.value = cfg.view_mode || 'isometric';
    langEl.value = cfg.language ? this._tr('zh-Hans', 'en') : '';
    lowqEl.checked = Boolean(cfg.low_quality);
    draftEl.checked = cfg.show_draft === true;

    planSel.onchange = () => {
      const preview = planSel.value === SAMPLE_OPTION;
      this._emit({
        plan_id: preview ? undefined : planSel.value,
        sample: preview ? SAMPLE_ID : undefined,
        show_draft: false,
      });
    };
    titleEl.onchange = () => this._emit({ title: titleEl.value.trim() });
    themeEl.onchange = () => this._emit({ theme: themeEl.value });
    viewEl.onchange = () => this._emit({ view_mode: viewEl.value });
    langEl.onchange = () => this._emit({ language: langEl.value });
    lowqEl.onchange = () => this._emit({ low_quality: lowqEl.checked });
    draftEl.onchange = () => this._emit({ show_draft: draftEl.checked });
    root.querySelector('#hc-refresh').onclick = () => this._fetchPlans();
  }

  // An asynchronous refresh must not replace the title input mid-edit.
  _renderPlans() {
    const root = this.shadowRoot;
    const plans = this._plans || [];
    const selectedPlanId = this._config.plan_id || '';
    const selected = plans.find(p => p.id === selectedPlanId);
    root.querySelector('#hc-refresh').disabled = this._loadingPlans || !this._online;
    const planSel = root.querySelector('#hc-plan');
    planSel.replaceChildren();
    // Never discard an inline plan or repurpose existing Studio bindings.
    const preview = !selectedPlanId && !this._config.plan && this._config.sample === SAMPLE_ID;
    const hasBindings = Object.keys(this._config.bindings || {}).length > 0;
    if (preview || (!this._config.plan && !hasBindings)) {
      planSel.add(new Option(this._tr('南窗（72 m² 示例）', 'Southlight (72 m² sample)'), SAMPLE_OPTION));
    }
    const fallback = this._config.plan ? this._tr('YAML 内联户型', 'Inline YAML plan')
      : hasBindings ? this._tr('经典公寓（已有绑定）', 'Classic Studio (linked)')
      : this._tr('经典公寓（6 个灯位）', 'Classic Studio (6 lights)');
    if (this._config.plan || hasBindings || (!preview && !selectedPlanId)) planSel.add(new Option(fallback, ''));
    for (const p of plans) {
      const badge = p.hasPublished
        ? (p.hasDraft ? this._tr('（有未发布的修改）', ' (unpublished changes)') : this._tr('（已发布）', ' (published)'))
        : this._tr('（仅草稿）', ' (draft only)');
      planSel.add(new Option(`${p.name || p.id} — ${p.id}${badge}`, p.id));
    }
    if (selectedPlanId && !selected) {
      const suffix = this._loadingPlans || this._planError || !this._plans ? '' : this._tr('（未找到）', ' (not found)');
      planSel.add(new Option(selectedPlanId + suffix, selectedPlanId));
    }
    planSel.value = preview ? SAMPLE_OPTION : selectedPlanId;
    const draft = root.querySelector('#hc-draft');
    draft.disabled = !selectedPlanId;
    draft.checked = this._config.show_draft === true;

    const planHint = root.querySelector('#hc-plan-hint');
    if (this._loadingPlans || (!this._plans && !this._planError)) {
      planHint.textContent = this._tr('正在加载已保存的户型…', 'Loading saved plans…');
    } else if (this._planError) {
      planHint.textContent = this._tr('无法刷新户型列表，请检查连接和 Arvol 集成后重试。', 'Could not refresh plans. Check the connection and Arvol integration, then retry.');
    } else if (preview) {
      planHint.textContent = this._tr('示例里的灯只用于演示。要控制家里的灯，请选择已绑定灯光的户型。', 'Sample lights are simulated locally. Select a saved plan to control linked devices.');
    } else if (selected?.hasDraft && !selected.hasPublished && this._config.show_draft !== true) {
      planHint.textContent = this._tr('这个户型还没发布。请先发布，或勾选「优先显示未发布草稿」。', 'This floor plan is still a draft. Publish it or select “Show unpublished draft” below.');
    } else if (!plans.length) {
      planHint.textContent = this._tr('还没有户型。打开侧边栏的 Arvol 工作台，用 AI 创建或从文件导入。', 'No saved plans yet. Open Arvol in the sidebar to create one with AI or import a plan.');
    } else {
      planHint.textContent = this._tr(`共 ${plans.length} 个户型。发布户型或更改灯光绑定后，卡片会自动更新。`, `${plans.length} saved ${plans.length === 1 ? 'plan' : 'plans'}. The card updates when you publish a plan or change its linked lights.`);
    }
  }
}

if (!customElements.get('ha-house-control-editor')) {
  customElements.define('ha-house-control-editor', HouseControlCardEditor);
}
