import { setupState } from './setup.js';
import libraryCss from './library.css';
import { southlightPlan } from '../southlight.js';
import { exportPlanJSON } from '../importers/json.js';
import { exportPlanYAML } from '../importers/yaml.js';
import { queueThumbnail, floorDrawing } from './thumbnail.js';

const paths = {
  menu: 'M3 6h18M3 12h18M3 18h18',
  plus: 'M12 5v14M5 12h14',
  prev: 'm15 6-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  arrow: 'M5 12H19M13 6l6 6-6 6',
  cube: 'M12 2 22 7 12 12 2 7Z M2 7V17L12 22 22 17V7 M12 12V22',
  ai: 'M14 4H4v16h16V10M4 16l5-5 4 4 2-2 5 5M18 1l1.5 4L23 6.5 19.5 8 18 12 16.5 8 13 6.5 16.5 5Z',
  load: 'M12 3v12M7 10l5 5 5-5M3 14v6h18v-6',
  plan: 'M3 3h18v18H3ZM11 3v7m0 4v7m0-10h5m3 0h2',
  edit: 'M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z',
  bulb: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
  star: 'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',
  copy: 'M8 8h12v13H8zM4 16V3h12',
  del: 'M3 6h18m-12 0V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  more: 'M5 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M11 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M17 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0',
  rename: 'M5 20h14M4 8V4h16v4M12 4v12M9 16h6',
  steps: 'M4 12h.5M4 5h.5M4 19h.5M9 5h11M9 12h11M9 19h11',
  dashboard: 'M3 3h8v10H3zM15 3h6v5h-6zM3 17h8v4H3zM15 12h6v9h-6z',
};
const logo = `<svg class="hcl-logo" viewBox="0 0 512 512" aria-hidden="true">
  <rect x="2" y="2" width="508" height="508" rx="114" fill="#f7f8f7" stroke="#d6d8d5" stroke-width="4"/>
  <path d="M178 400H136Q112 400 112 376V136Q112 112 136 112H376Q400 112 400 136V376Q400 400 376 400H268 M112 240H232V174" fill="none" stroke="#1e211f" stroke-width="42" stroke-linejoin="round"/>
  <circle cx="305" cy="305" r="48" fill="#ff571d"/></svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const icon = k => k ? `<svg class="hcl-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>` : '';
const button = (action, contents, cls = '', label = '') =>
  `<button type="button" class="${cls}" data-do="${action}" ${label ? `aria-label="${esc(label)}" title="${esc(label)}"` : ''}>${contents}</button>`;
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(id) && !id.includes('..');
const revision = p => p.draftRevision ?? p.publishedRevision;
const preferenceKey = host => `house_control.default.${host._hass.user.id}`;

function getDefaultId(host) {
  if (!host._hass?.user?.id) return null;
  try {
    const id = localStorage.getItem(preferenceKey(host));
    return validId(id) ? id : null;
  } catch { return null; }
}

function setDefaultId(host, id) {
  if (!host._hass?.user?.id || (id != null && !validId(id))) return false;
  try {
    if (id == null) localStorage.removeItem(preferenceKey(host));
    else localStorage.setItem(preferenceKey(host), id);
    return true;
  } catch { return false; }
}

function homeView(tr, hasPlans) {
  const row = (action, image, title, detail) =>
    button(action, `${icon(image)}<span><b>${title}</b><small>${detail}</small></span>${icon('next')}`, 'hcl-row');
  return `<section class="hcl-welcome">
    ${button('demo', `<span class="hcl-line"><span class="hcl-tag">${tr('示例户型','Sample plan')}</span>${icon('cube')}</span>
      <span class="art"></span>
      <span class="hcl-line"><span><strong>${tr('南窗','Southlight')}</strong><small class="hc-facts"><span>${tr('约 72 m²','≈ 72 m²')}</span> <span>${tr('7 盏模拟灯','7 simulated lights')}</span></small></span>
      <span class="hcl-primary">${tr('体验示例','Try demo')}${icon('arrow')}</span></span>`, 'hcl-hero')}
    <div><h1>${hasPlans ? tr('新建户型','New floor plan') : tr('创建户型','Create your floor plan')}</h1>
      <p>${tr('先建户型，灯光可以稍后再绑定。','Choose a starting point. You can link your lights later.')}</p>
      ${row('ai','ai',tr('用 AI 创建','Create with AI'),tr('让支持 MCP 的 AI 助手根据户型图建模','Use a floor plan image with an MCP assistant'))}
      ${row('import','load',tr('导入户型','Import a plan'),tr('打开已有的 JSON 或 YAML 文件','Open a JSON or YAML file'))}
      ${row('template','plan',tr('以南窗为模板','Start with Southlight'),tr('复制示例的房间和灯位，再按需修改','Copy the rooms and light positions into a new draft'))}
    </div></section>`;
}

function tile(p, tr, favourite, format, step) {
  const labels = [null, null, tr('核对模型','Review'), tr('配置灯光','Lights'),
    tr('发布户型','Publish'), tr('仪表板','Dashboard')];
  const time = Date.parse(p.updatedAt);
  const date = Number.isFinite(time) ? format.format(time) : '';
  const status = !p.hasDraft ? tr('已发布','Published') : p.hasPublished ? tr('有未发布修改','Unpublished changes') : tr('草稿','Draft');
  const area = Number.isFinite(p.totalAreaM2) ? `${p.estimatedDimensions ? tr('约 ','≈ ') : ''}${p.totalAreaM2} m²` : '—';
  const details = [area];
  if (Number.isInteger(p.roomCount)) details.push(tr(`${p.roomCount} 个空间`, `${p.roomCount} ${p.roomCount === 1 ? 'room' : 'rooms'}`));
  if (p.floorCount > 1) details.push(tr(`${p.floorCount} 层`, `${p.floorCount} floors`));
  const n = p.lightCount;
  const bound = Math.min(n, Math.max(0, p.boundLightCount || 0));
  const meter = n > 0 ? button('lights', `${icon('bulb')}<span>${tr('灯光绑定','Lights linked')}</span><b>${bound}/${n}</b>${icon('next')}
    <i><span style="width:${100 * bound / n}%"></span></i>`, 'meter') : `<p class="hcl-empty">${tr('尚未设置灯位','No light positions yet')}</p>`;
  const name = esc(p.name || p.id);
  return `<article class="tile" data-plan="${esc(p.id)}">
    ${button('control', `<span class="art"></span>${favourite ? `<span class="hcl-cap">${icon('star')}${tr('默认户型','Default')}</span>` : ''}`, 'hcl-open', tr(`打开 ${p.name}`,`Open ${p.name}`))}
    <div class="hcl-info">
      <div class="hcl-line"><span class="status ${p.hasDraft ? (p.hasPublished ? 'hcl-changed' : '') : 'hcl-live'}">${status}</span>
        <small>${date ? tr(`${date} 修改`,`Edited ${date}`) : ''}</small></div>
      <div class="hcl-line hcl-title"><h2 title="${name}">${name}</h2>${button('more', icon('more'), 'hcl-round',tr(`${p.name}的更多操作`,`More actions for ${p.name}`))}</div>
      <p class="hcl-props hc-facts">${details.map(value => `<span>${esc(value)}</span>`).join(' ')}</p>
      ${button('guide',`${icon('steps')}<span>${tr('配置进度','Setup progress')}</span><b>${labels[step]}</b>${icon('next')}`, 'hcl-progress')}
      ${meter}
      <div class="hcl-run">${button('control', icon('cube') + tr('打开 3D','Open 3D'), 'hcl-primary')}${button('edit', icon('edit') + tr('编辑','Edit'), 'hcl-soft')}</div>
    </div></article>`;
}

function suggestedId(plans, sourceId) {
  for (let i = 1; ; i++) {
    const suffix = i === 1 ? '_copy' : `_copy_${i}`;
    const candidate = sourceId.slice(0, 64 - suffix.length) + suffix;
    if (!plans.some(p => p.id === candidate)) return candidate;
  }
}

function download(plan, format) {
  const yaml = format === 'yaml';
  const data = yaml ? exportPlanYAML(plan) : exportPlanJSON(plan);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {type: yaml ? 'application/yaml' : 'application/json'}));
  a.download = `${plan.id}.${format}`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}


function openActions(host, p, current, chooseDefault) {
  const tr = host._tr.bind(host);
  const name = esc(p.name || p.id);
  const first = getDefaultId(host) === p.id;
  const item = (action, image, text) => button(action, icon(image) + text, 'hcl-option');
  const title = {delete: tr('删除户型？','Delete plan?'), duplicate: tr('复制户型','Duplicate plan'),
    rename: tr('重命名','Rename'), export: tr('导出户型','Export plan')};
  const open = (heading, content, submit = '') => {
    const backdrop = host._openModal(`
      <div class="modal-head hcl-head"><h2>${heading}</h2>
        <button type="button" class="btn" aria-label="${tr('关闭','Close')}" data-modal-close>✕</button>
      </div>
      <div class="modal-body hcl-dialog">${content}<div class="hcl-error" role="alert"></div></div>
      ${submit ? `<div class="modal-foot hcl-foot"><button type="button" class="btn" data-modal-close>${tr('取消','Cancel')}</button>${submit}</div>` : ''}`);
    return backdrop?.querySelector('.modal-card');
  };
  const menu = open(name, `
    <small>${esc(p.id)}</small>
    ${item('default', 'star', first ? tr('取消默认户型','Remove default') : tr('设为此设备的默认户型','Set as default on this device'))}
    ${p.hasPublished ? item('dashboard', 'dashboard', tr('仪表板卡片','Dashboard card')) : ''}
    ${item('rename','rename',title.rename)}
    ${item('duplicate','copy',title.duplicate)}
    ${item('export','load',title.export)}
    ${item('delete','del',tr('删除户型','Delete plan'))}`);
  if (!menu) return;
  menu.querySelector('[data-do=default]').focus();
  menu.onclick = e => {
    const action = e.target.closest('button')?.dataset.do;
    if (!action || !current()) return;
    if (action === 'default') {
      host._closeModal();
      chooseDefault(first ? null : p.id);
      return;
    }
    if (action === 'dashboard') {
      host._closeModal();
      host._flow('dashboard', p.id);
      return;
    }
    if (action === 'export') {
      const card = open(title.export, `
        <p>${tr('文件不包含灯光绑定。','Files exclude light bindings.')}</p>
        <label class="field">${tr('版本','Version')}<select class="ctrl">
          ${p.hasDraft ? `<option value="draft">${tr('草稿','Draft')}</option>` : ''}
          ${p.hasPublished ? `<option value="published">${tr('发布版','Published')}</option>` : ''}
        </select></label>
        ${item('json', 'load', 'JSON')}${item('yaml', 'load', 'YAML')}`);
      card.onclick = async ev => {
        const format = ev.target.closest('button')?.dataset.do;
        if (!['json','yaml'].includes(format) || !current()) return;
        const target = card.querySelector('select').value;
        card.inert = true;
        try {
          const {plan} = await host._hass.callWS({type:'house_control/plans/get', plan_id:p.id, target});
          if (!card.isConnected || !current()) return;
          download(plan, format);
          host._closeModal();
        } catch (err) {
          card.querySelector('[role=alert]').textContent = err.message || tr('导出失败','Export failed');
        } finally { card.inert = false; }
      };
      return;
    }
    const copy = action === 'duplicate';
    const remove = action === 'delete';
    const value = copy ? esc((p.name || p.id).slice(0, 110) + tr(' 副本',' copy')) : name;
    const form = remove ? `<p>${tr(`将永久删除「${name}」的草稿、发布版、历史版本和绑定记录。此操作无法撤销。`,
      `Permanently delete drafts, published versions, history and bindings for “${name}”? This cannot be undone.`)}</p>
      <p>${tr('使用这个户型的卡片会失效，需要到仪表板里手动移除。','Linked dashboard cards will stop working. Remove them manually from your dashboards.')}</p>` : `
      <label class="field">${tr('户型名称','Name')}<input class="ctrl" type="text" id="libraryName" maxlength="120" value="${value}"></label>
      ${copy ? `<label class="field">${tr('户型 ID','Plan ID')}<input class="ctrl" type="text" id="libraryId" maxlength="64" value="${esc(suggestedId(host._plans, p.id))}"></label>
        <p>${tr('副本会保存为新草稿，不会复制设备绑定。','Create an independent draft without copying bindings.')}</p>` :
        `<p>${tr('新名称会先存入草稿。发布后，仪表板才会显示新名称。','The new name will appear on dashboards after you publish the draft.')}</p>`}`;
    const card = open(title[action], form, button('accept', remove ? tr('永久删除','Delete permanently') : copy ? tr('创建副本','Duplicate') : tr('保存','Save'), remove ? 'btn hcl-delete' : 'btn hcl-accept'));
    const input = card.querySelector('#libraryName');
    const submit = card.querySelector('[data-do=accept]');
    const alert = card.querySelector('[role=alert]');
    if (input) {
      input.focus();
      input.select();
      card.onkeydown = ev => {
        if (ev.key === 'Enter' && !ev.isComposing && ev.target.tagName === 'INPUT') submit.click();
      };
    } else card.querySelector('[data-modal-close]').focus();
    submit.onclick = async () => {
      if (!current() || host._libraryWriting) return;
      const fields = remove ? {confirm:true} : {name:input.value.trim()};
      if (!remove && !fields.name) { alert.textContent = tr('请输入户型名称。','Enter a name.'); return; }
      if (copy) {
        fields.new_plan_id = card.querySelector('#libraryId').value.trim();
        if (!validId(fields.new_plan_id) || host._plans.some(plan => plan.id === fields.new_plan_id)) {
          alert.textContent = tr('请换一个未使用的户型 ID。只能用英文字母、数字、点、短横线和下划线。','Choose a unique ID using letters, digits, dots, hyphens and underscores.');
          return;
        }
      }
      const expected = revision(p);
      if (!Number.isInteger(expected) || expected < 1) {
        alert.textContent = tr('缺少版本信息，请刷新后重试。','Missing revision. Refresh before retrying.');
        return;
      }
      submit.disabled = true;
      host._libraryWriting = true;
      try {
        await host._hass.callWS({
          type: `house_control/plans/${action}`, plan_id:p.id, expected_revision:expected, ...fields,
        });
      } catch (err) {
        const message = err.code === 'REVISION_CONFLICT'
          ? tr('户型已更改，请刷新并重新核对。','The plan changed. Refresh and review it first.')
          : err.message || tr('保存失败，请重试。','Unable to save. Try again.');
        if (card.isConnected) alert.textContent = message;
        else if (current()) host._toast(message);
        return;
      } finally {
        submit.disabled = false;
        host._libraryWriting = false;
      }
      if (!current()) return;
      if (card.isConnected) host._closeModal();
      if (remove && getDefaultId(host) === p.id) setDefaultId(host, null);
      await host._flow('changed', fields.new_plan_id || p.id, {action, sourceId:p.id});
    };
  };
}

function renderLibrary(host, root, mode) {
  const tr = host._tr.bind(host);
  const account = host._hass.user?.id;
  const conn = host._hass.connection;
  let closed = false;
  const current = () => !closed && root.isConnected && host._hass?.user?.id === account && host._hass?.connection === conn;
  const plans = new Map(host._plans.map(plan => [plan.id, plan]));
  const isHome = mode === 'home' || !plans.size;
  const dateFormat = new Intl.DateTimeFormat(host._zh() ? 'zh-CN' : 'en', {
    month: 'short', day:'numeric', hour:'2-digit', minute:'2-digit',
  });
  const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      observer.unobserve(entry.target);
      image(entry.target);
    }
  }, {root, rootMargin:'180px'});
  const image = async art => {
    const p = plans.get(art.closest('.tile')?.dataset.plan);
    const key = JSON.stringify([account, p?.id, p && revision(p), p?.updatedAt]);
    const live = () => current() && art.isConnected;
    const load = async () => {
      if (!p) return southlightPlan(host._zh());
      const {plan} = await host._hass.callWS({type:'house_control/plans/get',plan_id:p.id,target:'auto'});
      if (plan.metadata?.revision !== revision(p)) return null;
      return plan;
    };
    try {
      const url = await queueThumbnail(host, key, load, live, plan => { art.innerHTML = floorDrawing(plan); });
      if (!live()) return;
      if (url) {
        const img = new Image();
        img.alt = '';
        img.src = url;
        art.replaceChildren(img);
      } else art.textContent = tr('暂无缩略图','No preview');
    } catch {
      if (live() && !art.childElementCount) art.textContent = tr('暂时无法预览','Preview unavailable');
    }
  };
  const render = () => {
    observer?.disconnect();
    const fav = getDefaultId(host);
    const list = [...plans.values()].sort((a,b) => Number(b.id === fav) - Number(a.id === fav)
      || (Date.parse(b.updatedAt) || 0) - (Date.parse(a.updatedAt) || 0));
    const count = list.length;
    root.innerHTML = `<style>${libraryCss}</style><div class="hc-lib">
      <header class="hcl-line"><div class="hcl-brand">${button('menu',icon('menu'),'hcl-round',tr('主菜单','Main menu'))}${logo}Arvol Studio</div>
      ${isHome && count ? button('library', icon('prev') + tr('我的户型','My plans'), 'hcl-back') :
        button('boards',icon('dashboard') + tr('仪表板','Dashboards'),'hcl-back')}</header>
      ${isHome ? homeView(tr, count > 0) : `
        <div class="hcl-intro"><h1>${tr('我的户型','My plans')}</h1>
          <small>${tr(`${count} 个户型`,`${count} ${count === 1 ? 'plan' : 'plans'}`)}</small>
          ${button('home',icon('plus') + tr('新建户型','New plan'), 'hcl-primary')}</div>
        <section class="hcl-grid">${list.map(p => tile(p, tr, fav === p.id, dateFormat, setupState(host,p).step)).join('')}</section>`}
    </div>`;
    for (const art of root.querySelectorAll('.art')) {
      if (observer) observer.observe(art);
      else image(art);
    }
  };
  const onClick = ev => {
    const btn = ev.target.closest('[data-do]');
    if (!btn || !current() || host._libraryWriting) return;
    const action = btn.dataset.do;
    const id = btn.closest('.tile')?.dataset.plan;
    if (action === 'boards') {
      const fav = plans.get(getDefaultId(host));
      const plan = fav?.hasPublished ? fav : [...plans.values()].find(p => p.hasPublished);
      if (plan) host._flow('dashboard',plan.id);
      else host._openModal(`<div class="modal-head"><h2>${tr('仪表板','Dashboards')}</h2>
        <button class="btn" data-modal-close aria-label="${tr('关闭','Close')}">✕</button></div>
        <div class="modal-body">${tr('发布户型后，就能预览卡片并把它添加到仪表板。','Publish your first plan to preview it here and add it to a dashboard.')}</div>
        <div class="modal-foot"><a class="btn" href="/lovelace">${tr('打开仪表板','Open dashboard')}</a>
        <button class="btn primary" data-modal-close>${tr('返回工作台','Back to Studio')}</button></div>`);
    } else if (action === 'more') {
      openActions(host, plans.get(id), current, value => {
        if (!setDefaultId(host, value)) {
          host._toast(tr('此设备无法保存默认设置。','Cannot save a default on this device.'));
          return;
        }
        render();
        root.scrollTop = 0;
        host._toast(value ? tr('已设置此设备的默认户型。','Default set on this device.') : tr('已取消默认户型。','Default cleared.'));
      });
    } else host._flow(action, id);
  };
  root.classList.add('hc-library');
  root.addEventListener('click', onClick);
  render();
  return () => {
    closed = true;
    observer?.disconnect();
    root.removeEventListener('click', onClick);
    root.classList.remove('hc-library');
  };
}

export { renderLibrary, getDefaultId, setDefaultId };
