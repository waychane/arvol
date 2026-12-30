
// Lovelace dashboards are whole documents. Only edit cards we can address
// unambiguously. Never convert an automatically generated or YAML dashboard.
const TYPE = 'custom:ha-house-control';
const planPattern = /^[a-zA-Z0-9][\w.-]{0,63}$/;
const array = value => Array.isArray(value) ? value : [];
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
// A hint only. Editing always loads the current document from HA.
const preferredBoard = new WeakMap();

async function listBoards(hass) {
  const result = await hass.callWS({ type: 'lovelace/dashboards/list' });
  if (!Array.isArray(result)) throw Error('unavailable');
  const boards = result.filter(b => typeof b?.url_path === 'string' && /^[\w-]+$/.test(b.url_path));
  // Earlier HA versions did not include the default dashboard in the collection.
  const panel = hass.panels?.lovelace;
  if (panel?.config?.mode === 'storage' && !boards.some(b => b.url_path === 'lovelace')) {
    boards.unshift({ url_path: null, title: panel.title || 'Overview', mode: 'storage' });
  }
  return boards;
}

const readBoard = (hass, board) => hass.callWS({ type: 'lovelace/config', url_path: board.url_path });
const readPlan = async (hass, id) => {
  const res = await hass.callWS({ type: 'house_control/plans/get', plan_id: id, target: 'published' });
  if (res?.source !== 'published' || res.plan?.id !== id) throw Error('unpublished');
  return res;
};

function viewURL(board, view, index) {
  const path = String(view?.path || index);
  const segment = path === '.' || path === '..' ? index : encodeURIComponent(path);
  return `/${board.url_path || 'lovelace'}/${segment}`;
}

function layout(view) {
  if (!view || typeof view !== 'object' || view.strategy || view.disabled ||
    (view.cards != null && !Array.isArray(view.cards)) ||
    (view.sections != null && !Array.isArray(view.sections))) return null;
  if (view.panel || view.type === 'panel') return 'panel';
  if (view.type === 'sections' || (!view.type && view.sections)) return 'sections';
  if (!view.type || ['masonry', 'sidebar'].includes(view.type)) return 'cards';
  return null;
}

// Nested stacks, conditional cards, custom layouts and sidebars count for
// duplicate prevention, but we never rewrite an arbitrary card tree.
function matches(config, id) {
  const found = [];
  for (const [index, view] of array(config?.views).entries()) {
    const scan = (value, parent) => {
      if (!value || typeof value !== 'object') return;
      if (value.type === TYPE && value.plan_id === id) {
        const section = array(view?.sections).find(s => s?.cards === parent);
        const direct = Array.isArray(parent) && (parent === view?.cards ||
          (section && !section.strategy && (!section.type || section.type === 'grid')));
        found.push({ index, card: value, parent: direct && layout(view) && !config.strategy ? parent : null });
        return;
      }
      for (const child of Object.values(value)) scan(child, value);
    };
    scan(view);
  }
  return found;
}

async function findDashboardCards(hass, planId) {
  if (!planPattern.test(planId)) return [];
  const results = await Promise.all((await listBoards(hass)).filter(b => b.mode === 'storage').map(async board => {
    try {
      const config = await readBoard(hass, board);
      return matches(config, planId).filter(m => m.card.show_draft !== true).map(({ index }) => ({
        url: viewURL(board, config.views[index], index),
        title: board.title || board.url_path,
      }));
    } catch {
      // An inaccessible dashboard should not break progress on other boards.
      return [];
    }
  }));
  const cards = results.flat();
  if (cards.length) preferredBoard.set(hass.connection || hass, { planId, url: cards[0].url });
  return cards;
}

function cardConfig({ planId, viewMode, theme }) {
  if (!planId || !planPattern.test(planId)) throw Error('unpublished');
  return {
    type: TYPE, plan_id: planId, show_draft: false,
    theme: theme === 'night' ? 'night' : 'natural',
    view_mode: viewMode === 'top' ? 'top' : 'isometric',
  };
}

function changeDashboard(config, request) {
  const { action, planId, index } = request;
  if (!Array.isArray(config?.views) || config.strategy) throw Error('unsupported');
  const next = structuredClone(config);
  const found = matches(next, planId);
  const settings = cardConfig(request);
  if (action === 'add') {
    if (found.length) throw Error('duplicate');
    if (index === 0 && !next.views.length) next.views.push({ title: 'House Control', type: 'sections' });
    const view = next.views[index];
    const kind = layout(view);
    if (!kind || (kind === 'panel' && view.cards?.length)) throw Error('unsupported');
    if (kind === 'sections') {
      settings.grid_options = { columns: 'full', rows: 'auto' };
      const span = Number.isInteger(view.max_columns) ? Math.max(1, Math.min(3, view.max_columns)) : 3;
      const sections = view.sections ??= [];
      // Reuse an empty grid after removal, but never inherit user visibility,
      // badges, layouts or other settings from a pre-existing section.
      const empty = sections.find(s => s?.type === 'grid' && Array.isArray(s.cards) &&
        !s.cards.length && (s.column_span == null || s.column_span === span) &&
        Object.keys(s).every(k => ['cards', 'type', 'column_span'].includes(k)));
      if (empty) empty.cards.push(settings);
      else sections.push({ type: 'grid', column_span: span, cards: [settings] });
    } else (view.cards ??= []).push(settings);
  } else {
    const match = found[0];
    if (found.length !== 1 || match.index !== index || !match.parent) throw Error('ambiguous');
    if (action === 'remove') match.parent.splice(match.parent.indexOf(match.card), 1);
    else if (action === 'update') Object.assign(match.card, settings);
    else throw Error('unsupported');
  }
  return next;
}

async function saveDashboard(hass, board, snapshot, request, stillOpen = () => true) {
  if (!hass.user?.is_admin || board.mode !== 'storage') throw Error('readonly');
  const config = changeDashboard(snapshot, request);
  const listed = (await listBoards(hass)).some(b =>
    b.url_path === board.url_path && b.id === board.id && b.mode === 'storage');
  if (!listed) throw Error('changed');
  if (request.action !== 'remove') await readPlan(hass, request.planId);
  // HA offers no compare-and-swap on lovelace/config/save. Re-read immediately
  // before the write and verify it afterward. Never retry a failed write blindly.
  if (!same(await readBoard(hass, board), snapshot) || !stillOpen()) throw Error('changed');
  await hass.callWS({ type: 'lovelace/config/save', url_path: board.url_path, config });
  if (!same(await readBoard(hass, board), config)) throw Error('unverified');
  return config;
}

const css = `
.modal-card:has(.hc-dash) {
  width:min(1130px,100%);max-height:min(92dvh,900px);min-width:0;
  container-type:inline-size;background:var(--surface);
}
.modal-card:has(.hc-dash) .modal-body {
  display:grid;grid-template-columns:minmax(220px,26%) minmax(0,1fr);align-items:start;
  gap:22px;overscroll-behavior:contain;
}
.hc-dash .dash-form {display:grid;gap:14px;min-width:0}
.hc-dash label {display:grid;gap:5px;font-size:13px;min-width:0}
.hc-dash select,.hc-dash textarea {
  width:100%;min-width:0;margin:0;color:var(--text);padding:9px;
  border-radius:11px;background:var(--panel);border:1px solid var(--border);font-size:14px;
}
.hc-dash select{min-height:42px;text-overflow:ellipsis}
.hc-dash p,.hc-dash details{font-size:13px;line-height:1.5;overflow-wrap:anywhere;margin:0;color:var(--muted)}
.hc-dash summary{cursor:pointer;padding:4px 0;color:var(--text)}
.hc-dash textarea {font:12px/1.5 ui-monospace,monospace;resize:vertical;margin-block:6px}
.hc-dash #dashMessage {color:var(--text)}
.hc-dash .dash-preview {min-width:0}
.hc-dash ha-house-control {display:block;min-width:0;margin-top:10px}
.modal-card:has(.hc-dash) .modal-foot {flex-wrap:wrap;padding:10px 16px;}
.modal-card:has(.hc-dash) .btn {min-height:40px;white-space:normal}
.modal-card:has(.hc-dash) #openDashboard {text-decoration:none}
@container (max-width: 895px) {
  .modal-card:has(.hc-dash) .modal-body{grid-template-columns:minmax(0,1fr);gap:14px;padding:12px}
  .hc-dash .dash-form {grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .hc-dash .dash-wide {grid-column:1/-1}
  .hc-dash select{font-size:16px}
  .modal-card:has(.hc-dash) .modal-foot{padding:8px;gap:6px}
  .modal-card:has(.hc-dash) .btn{padding:6px 10px}
}`;

function showDashboard({ host, planId, onChange }) {
  const tr = (zh, en) => host._tr(zh, en);
  const container = host._openModal(`
    <style>${css}</style>
    <div class="modal-head">
      <h2>${tr('仪表板卡片', 'Dashboard card')}</h2>
      <button type="button" class="btn" data-modal-close aria-label="${tr('关闭','Close')}">✕</button>
    </div>
    <div class="modal-body hc-dash">
      <div class="dash-form">
        <label>${tr('仪表板','Dashboard')}<select id="boardTarget"></select></label>
        <label>${tr('视图','View')}<select id="viewIndex"></select></label>
        <label class="dash-wide">${tr('已发布户型','Published plan')}<select id="planTarget"></select></label>
        <label>${tr('初始视角','Initial view')}<select id="viewTarget">
          <option value="isometric">${tr('3D 斜俯视','3D')}</option><option value="top">${tr('俯视','Top')}</option>
        </select></label>
        <label>${tr('默认外观','Appearance')}<select id="themeTarget">
          <option value="natural">${tr('自然','Natural')}</option><option value="night">${tr('夜间','Night')}</option>
        </select></label>
        <p role="status" id="dashMessage" class="dash-wide"></p>
        <details class="dash-wide"><summary>${tr('手动添加','Manual setup')}</summary>
          <p>${tr('在仪表板编辑模式中添加手动卡片，粘贴下方 YAML。','Add a manual card in dashboard edit mode and paste the YAML below.')}</p>
          <textarea id="dashYaml" readonly rows="6" aria-label="YAML"></textarea>
          <button type="button" class="btn" id="copyCard">${tr('复制 YAML','Copy YAML')}</button>
        </details>
      </div>
      <div class="dash-preview">
        <p>${tr('发布版预览 · 不发送设备指令','Published preview · Device commands disabled')}</p>
        <div id="dashCard"></div>
      </div>
    </div>
    <div class="modal-foot">
      <a class="btn" id="openDashboard" hidden>${tr('打开仪表板','Open dashboard')}</a>
      <button type="button" class="btn danger subtle" id="removeCard" hidden>${tr('移除卡片','Remove card')}</button>
      <button type="button" class="btn" id="reloadDashboard" hidden>${tr('重新载入','Reload')}</button>
      <button type="button" class="btn primary" id="saveCard" disabled>${tr('添加卡片','Add card')}</button>
    </div>`);
  if (!container) return;
  const q = id => container.querySelector('#' + id);
  const boardSelect = q('boardTarget'), plan = q('planTarget'), views = q('viewIndex');
  const theme = q('themeTarget'), angle = q('viewTarget'), preview = q('dashCard');
  const save = q('saveCard'), remove = q('removeCard'), open = q('openDashboard');
  const message = q('dashMessage'), reload = q('reloadDashboard'), yaml = q('dashYaml');
  const fields = [boardSelect, plan, views, theme, angle];
  const plans = array(host._plans).filter(p => p.hasPublished && p.id !== planId);
  plan.add(new Option(host._plans?.find(p => p.id === planId)?.name || planId, planId));
  for (const p of plans) plan.add(new Option(p.publishedName || p.name || p.id, p.id));
  let boards = [], board, snapshot, data, existing, seq = 0;
  const current = () => save.isConnected && container.contains(save);
  const request = action => ({
    action, index: Number(views.value), planId: plan.value,
    theme: theme.value, viewMode: angle.value,
  });
  function pending() {
    for (const field of fields) field.disabled = true;
    save.disabled = true;
    remove.hidden = open.hidden = reload.hidden = true;
  }
  function refresh() {
    const card = cardConfig(request());
    yaml.value = `type: ${TYPE}\nplan_id: ${JSON.stringify(card.plan_id)}\nshow_draft: false\ntheme: ${card.theme}\nview_mode: ${card.view_mode}`;
    preview.replaceChildren();
    if (!data) return;
    const el = document.createElement('ha-house-control');
    if (!el.setConfig) {
      preview.textContent = tr('请刷新页面以加载卡片。','Refresh to load the card.');
      return;
    }
    // The real card reads only the published snapshot. The preview has no
    // connection and no service bridge to a user's devices.
    const frozen = data;
    try {
      el.hass = { language: host._hass.language, states: host._hass.states, callWS: async () => frozen };
      el.setConfig(card);
      el.inert = true;
      preview.append(el);
    } catch {
      preview.textContent = tr('无法预览，请检查卡片版本。','Preview unavailable. Check the card version.');
    }
  }
  function configure() {
    const found = matches(snapshot, plan.value);
    existing = found[0];
    const editable = board?.mode === 'storage' && host._hass.user?.is_admin;
    const items = array(snapshot?.views);
    views.replaceChildren();
    items.forEach((view, i) => {
      const option = new Option(view?.title || view?.path || tr('视图 ','View ') + (i + 1), i);
      const kind = layout(view);
      option.disabled = !kind || (kind === 'panel' && view.cards?.length > 0);
      views.add(option);
    });
    if (!items.length && Array.isArray(snapshot?.views)) views.add(new Option(tr('新建首个视图','Create first view'), '0'));
    views.selectedIndex = existing?.index ?? [...views.options].findIndex(opt => !opt.disabled);
    views.disabled = Boolean(existing) || !editable || views.selectedIndex < 0;
    if (board && (existing || !editable || !items.length)) {
      open.hidden = false;
      open.href = viewURL(board, items[existing?.index ?? 0], existing?.index ?? 0);
    }
    angle.value = existing?.card.view_mode === 'top' ? 'top' : 'isometric';
    theme.value = (existing?.card.theme || data?.plan.theme) === 'night' ? 'night' : 'natural';
    save.textContent = existing ? tr('保存更改','Save changes') : tr('添加卡片','Add card');
    if (!data) message.textContent = tr('请先发布户型，再添加卡片。','Publish the plan before adding a card.');
    else if (!editable) message.textContent = tr('没有可编辑的存储模式仪表板。请切换仪表板或手动添加。','Select an editable storage dashboard or use manual setup.');
    else if (!Array.isArray(snapshot?.views) || snapshot.strategy || views.selectedIndex < 0) {
      message.textContent = tr('需要已有的可编辑视图。请在 HA 中创建视图或切换仪表板。','Choose a dashboard with editable views, or create a view in HA.');
    } else if (existing && (found.length > 1 || !existing.parent)) {
      message.textContent = tr('已找到嵌套或重复卡片，请在仪表板中编辑。','Nested or multiple matches. Edit them in the dashboard.');
    } else {
      message.textContent = existing?.card.show_draft === true
        ? tr('现有卡片优先显示草稿。保存后将只显示发布版。','Saving switches this card from draft preview to published only.')
        : existing ? tr('已添加到此仪表板，可更改显示设置。','Already added. Adjust its display settings.')
        : tr('卡片将自动显示最新发布的户型。','The card follows future publications.');
      save.disabled = false;
      remove.hidden = !existing;
    }
    refresh();
  }
  async function load(relist = false) {
    const token = ++seq;
    pending();
    data = snapshot = null;
    preview.replaceChildren();
    message.textContent = tr('正在读取仪表板…','Loading dashboards…');
    let hint = preferredBoard.get(host._hass.connection || host._hass);
    if (!boardSelect.options.length && hint?.planId !== planId) {
      await findDashboardCards(host._hass, planId).catch(() => []);
      if (!current() || token !== seq) return;
      hint = preferredBoard.get(host._hass.connection || host._hass);
    }
    const previous = boardSelect.options.length ? boardSelect.value :
      (hint?.planId === planId ? hint.url.split('/')[1] : undefined);
    if (relist) {
      boards = await listBoards(host._hass).catch(() => []);
      if (!current() || token !== seq) return;
      boards.sort((a, b) => Number(b.mode === 'storage') - Number(a.mode === 'storage'));
      boardSelect.replaceChildren(...boards.map(b => new Option(b.title || b.url_path, b.url_path || '')));
      const target = boards.find(b => (b.url_path ?? '') === previous ||
        (!b.url_path && previous === 'lovelace'));
      if (target) boardSelect.value = target.url_path || '';
    }
    board = boards[boardSelect.selectedIndex];
    const [doc, result] = await Promise.all([
      board?.mode === 'storage' ? readBoard(host._hass, board).catch(() => null) : null,
      readPlan(host._hass, plan.value).catch(() => null),
    ]);
    if (!current() || token !== seq) return;
    snapshot = doc;
    data = result;
    if (data) plan.selectedOptions[0].text = data.plan.name || plan.value;
    for (const field of fields) field.disabled = false;
    reload.hidden = Boolean(doc && data);
    configure();
  }
  async function commit(action) {
    if (!current() || save.disabled) return;
    const change = request(action);
    const boardName = boardSelect.selectedOptions[0].text;
    if (action === 'remove' && !window.confirm(tr(
      `从「${boardName}」移除这张卡片？户型会保留。`,
      `Remove this card from ${boardName}? The plan will be kept.`,
    ))) return;
    pending();
    message.textContent = tr('正在保存…','Saving…');
    try {
      await saveDashboard(host._hass, board, snapshot, change, current);
    } catch (error) {
      if (!current()) return;
      reload.hidden = false;
      message.textContent = error.message === 'changed'
        ? tr('仪表板已变化。请重新载入再编辑。','Dashboard changed. Reload before editing.')
        : tr('未能确认保存结果。请检查仪表板并重新载入。','Could not confirm the save. Check the dashboard and reload.');
      return;
    }
    if (current()) {
      message.textContent = action === 'remove' ? tr('卡片已移除，户型已保留。','Card removed. Plan kept.') :
        tr('已保存。打开仪表板即可查看。','Saved. Open the dashboard to view it.');
      open.href = viewURL(board, snapshot.views[change.index], change.index);
      open.hidden = reload.hidden = false;
      save.hidden = true;
    }
    preferredBoard.delete(host._hass.connection || host._hass);
    if (current()) onChange?.();
  }
  boardSelect.onchange = plan.onchange = () => load();
  theme.onchange = angle.onchange = refresh;
  remove.onclick = () => commit('remove');
  save.onclick = () => commit(existing ? 'update' : 'add');
  reload.onclick = () => { save.hidden = false; void load(true); };
  q('copyCard').onclick = async () => {
    const ok = await host._copyText(yaml.value, yaml);
    message.textContent = ok ? tr('已复制卡片配置','Configuration copied') : tr('请手动复制配置。','Copy the configuration manually.');
  };
  return load(true);
}
export { showDashboard, findDashboardCards, changeDashboard, saveDashboard };
