import { createFloorPlanScene } from '../renderer/scene.js';
import { fittedStripLength } from '../renderer/lighting.js';
import { pointInPolygon } from '../model/geometry.js';
import { flatScene } from './light-flat.js';
import { ic } from './light-icons.js';
import { buildDevices, identifyDevice } from './light-devices.js';
import css from './light-editor.css';

const copy = (v) => structuredClone(v);
const esc = (v) =>
  String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const lightAnchors = (f) => (f.deviceAnchors || []).filter((a) => a.kind === 'light');
const legacy = (a) => /旧绑定|已停用|legacy|deprecated/i.test(a.name || '');
const name = (a) => a?.name || a?.id || '';

export function mountLightEditor(host, element, snapshot, context, onExit) {
  const tr = host._tr.bind(host),
    root = element.attachShadow({ mode: 'open' });
  const $ = (s) => root.querySelector(s),
    $$ = (s) => [...root.querySelectorAll(s)];
  const user = host._hass.user?.id,
    connection = host._hass.connection;
  const active = () =>
    !disposed &&
    element.isConnected &&
    host._activePlanId === plan.id &&
    host._hass.user?.is_admin === true &&
    user === host._hass.user.id &&
    host._online &&
    host._hass.connection === connection;
  let disposed = false,
    busy = false,
    stale = false;
  root.innerHTML = `<style>${css}</style><main id="frame" tabindex="-1">
<div id="app">
<section id="map">
<div id="stage"><canvas></canvas><svg id="lines"></svg><div id="points"></div>
<div id="label"></div><div id="hint" role="status" hidden></div></div>
<div id="maphead"><button id="exit" data-act="exit"><i data-i="back"></i></button>
<div id="heading"><button data-act="rooms"><strong id="room"></strong><i data-i="down"></i></button><div id="stats"></div></div>
<div class="tools"><div class="seg view"><button data-act="iso"><i data-i="cube"></i>3D</button><button data-act="top"><i data-i="top"></i><span></span></button></div>
<button data-act="add" class="add"><i data-i="plus"></i><span></span></button>
<button data-act="menu" class="more"><i data-i="more"></i></button>
</div></div>
<div id="mapfoot">
<button data-act="north" id="compass"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" stroke="#242a2530" fill="#fff6"/><path fill="#eb521c" d="M22 13 28 24 22 22 16 24Z"/><path fill="#424641" d="M22 34 28 24 22 26 16 24Z"/><text x="22" y="11" font-size="8" font-weight="640" text-anchor="middle" fill="#363935">N</text></svg></button>
<div id="key"></div>
<div class="zoom"><button data-act="minus"><i data-i="minus"></i></button><button data-act="fit"><i data-i="fit"></i></button><button data-act="plus"><i data-i="plus"></i></button></div>
</div>
</section>
<aside id="panel"></aside>
</div>
<div id="message" role="status" hidden></div>
<div id="backdrop" hidden><section id="dialog" tabindex="-1" role="dialog" aria-labelledby="title" aria-modal="true"></section></div>
</main>`;
  let plan = snapshot.plan,
    floors = plan.floors;
  let floor = floors.find((f) => f.id === host._scene?.floorId) || floors[0],
    rooms = floor.rooms || [];
  let house = floors.length > 1 ? name(floor) : name(plan);
  const other = () => floors.filter((f) => f !== floor).flatMap(lightAnchors);
  const fromSnapshot = (anchors) =>
    anchors.map((a) => ({ ...a, device: Object.hasOwn(snapshot.bindings, a.id) ? snapshot.bindings[a.id] : '' }));
  let outside = fromSnapshot(other());
  const initial = fromSnapshot(lightAnchors(floor));
  const frame = $('#frame'),
    box = $('#stage'),
    panel = $('#panel'),
    layer = $('#points'),
    map = $('#map'),
    dialog = $('#dialog'),
    shade = $('#backdrop');
  let canvas = $('canvas'),
    scene,
    mode = 'iso',
    view = 'home',
    focus = '',
    filter = 'all',
    deviceFilter = 'all',
    term = '',
    uid = 0;
  const kinds = {
    get spots() { return tr('射灯', 'Spot'); },
    get strip() { return tr('灯带', 'Strip'); },
    get floor() { return tr('落地灯', 'Floor'); },
    get ceiling() { return tr('吸顶灯', 'Ceiling'); },
    get pendant() { return tr('吊灯', 'Pendant'); },
  };

  let base = copy(initial),
    arr = copy(initial),
    sel = (arr.find((a) => !a.device && !legacy(a)) || arr[0])?.id || '';
  let past = [],
    future = [],
    addKind = 'spots',
    runner = '',
    pick = '',
    identified = '',
    toastTimer,
    pts = [],
    drag = null,
    addPointer = null;
  let lights = buildDevices(host._hass, context);
  const cur = () => arr.find((a) => a.id === sel),
    rm = (id) => rooms.find((r) => r.id === id),
    linked = (a) => !!a.device;
  const light = (id) => lights.find((d) => d.id === id);
  const devName = (d) => (d ? d.name : tr('未绑定', 'Unlinked'));
  const deviceLabel = (id) => {
    const d = light(id);
    if (!d) return id || devName(null);
    return d.name === id ? d.name : d.name + ' (' + id + ')';
  };
  const linkedTo = (id) => [...arr, ...outside].filter((a) => a.device === id && id);
  const conflict = (a) => linkedTo(a.device).length > 1;
  const offline = (id) => !['on', 'off'].includes(host._hass.states?.[id]?.state) || !host._online;
  const state = (a) => (!a.device ? 'unbound' : conflict(a) ? 'shared' : offline(a.device) ? 'offline' : 'bound');
  const states = {
    get bound() { return tr('已绑定', 'Linked'); },
    get unbound() { return tr('未绑定', 'Unlinked'); },
    get shared() { return tr('共用设备', 'Shared'); },
    get offline() { return tr('离线', 'Offline'); },
  };
  const stripDevice = ({ device, ...anchor }) => anchor;
  const clean = () => ({ ...plan, floors: [{ ...floor, deviceAnchors: arr.map(stripDevice) }] });
  const ceiling = () => Math.max(1.8, (floor.height || 2.8) - 0.15);
  const elevation = (a) => a.elevation ?? ceiling();
  const kind = (a) => (Object.hasOwn(kinds, a.subtype) ? kinds[a.subtype] : tr('灯具', 'Light'));
  const status = (a) => `<span class="status ${state(a)}"><i></i>${states[state(a)]}</span>`;
  const btn = (act, label, icon = '', cls = '', attrs = '') =>
    `<button class="${cls}" data-act="${act}" ${attrs}>${icon ? ic(icon) : ''}${label}</button>`;
  const ib = (act, icon, label, attrs = '') =>
    btn(act, '', icon, 'icon', `aria-label="${label}" title="${label}" ${attrs}`);
  const shared = (id) => linkedTo(id).map(name).join(tr('、', ', '));
  const typeIcon = (a) => `<span class="kind">${ic(a.subtype, 25)}</span>`;
  const value = (v) => `data-v="${esc(v)}"`;
  const title = (name, back = 'back') =>
    `<div class="subhead">${ib(back, 'back', tr('返回', 'Back'))}<h2>${name}</h2><span></span></div>`;
  function toast(text) {
    clearTimeout(toastTimer);
    $('#message').textContent = text;
    $('#message').hidden = false;
    toastTimer = setTimeout(() => ($('#message').hidden = true), 2600);
  }
  function modal(name, body, foot = '') {
    clearTimeout(toastTimer);
    $('#message').hidden = true;
    dialog.innerHTML = `<div class="dhead"><h2 id="title">${name}</h2>${ib('close', 'close', tr('关闭', 'Close'))}</div><div class="scroll dbody">${body}</div>${foot ? `<div class="actions">${foot}</div>` : ''}`;
    shade.hidden = false;
    $('#app').inert = true;
    dialog.focus({ preventScroll: true });
  }
  function close() {
    shade.hidden = true;
    $('#app').inert = false;
    dialog.innerHTML = '';
  }

  function delta() {
    return [...new Set([...arr, ...base].map((a) => a.id))]
      .map((id) => {
        const a = base.find((o) => o.id === id),
          b = arr.find((o) => o.id === id);
        if (eq(a, b)) return null;
        const log = [];
        if (!a)
          log.push(
            tr('新增' + kind(b) + '，位于' + name(rm(b.roomId)), 'Added ' + kind(b).toLowerCase() + ' in ' + name(rm(b.roomId))),
          );
        else if (!b) log.push(tr('从草稿移除灯位', 'Removed from draft'));
        else {
          if (a.name !== b.name) log.push(name(a) + ' → ' + name(b));
          if (!eq(a.position, b.position)) {
            const cm = Math.round(Math.hypot(b.position[0] - a.position[0], b.position[1] - a.position[1]) * 100);
            log.push(
              tr('移动 ' + cm + ' 厘米', 'Moved ' + cm + ' cm') +
                (a.roomId !== b.roomId ? ' → ' + name(rm(b.roomId)) : ''),
            );
          }
          if (a.length !== b.length || a.rotation !== b.rotation)
            log.push(
              tr('灯带长度和方向', 'Strip length and angle') +
                ' ' +
                len(b).toFixed(2) +
                ' m / ' +
                (b.rotation || 0) +
                '°',
            );
        }
        if (b && (a?.device || '') !== b.device) log.push(deviceLabel(a?.device) + ' → ' + deviceLabel(b.device));
        return { a, b, log };
      })
      .filter(Boolean);
  }
  function checkChanges() {
    const changes = delta(),
      warning = new Set();
    let blocked = false;
    for (const { a, b } of changes)
      if (b?.device) {
        const d = light(b.device);
        if (b.device !== a?.device && (!d || d.offline)) {
          blocked = true;
          warning.add(tr('设备离线或不可用，请重新选择。', 'Select an available device.') + ' ' + b.device);
        }
        if (conflict(b))
          warning.add(
            shared(b.device) + tr(' 共用同一设备，请核对回路。', ' share one device. Check the circuit.'),
          );
        const area = snapshot.areaBindings?.[b.roomId];
        if (area && d?.areaId && d.areaId !== area)
          warning.add(name(b) + tr(' 的设备在另一个区域。', ' is linked to a different area.'));
        if (d?.special || legacy(b) || b.device.startsWith('switch.'))
          warning.add(name(b) + tr(' 的设备需要手动核对。', ' needs a manual check.'));
      }
    const geometry = changes.some(({ a, b }) => !a || !b || !eq(stripDevice(a), stripDevice(b)));
    return { changes, geometry, warning: [...warning], blocked };
  }
  let reviewed;
  function review() {
    reviewed = checkChanges();
    const { changes, warning, geometry, blocked } = reviewed;
    if (!changes.length) return toast(tr('还没有需要保存的修改', 'Nothing to save yet'));
    const note = geometry
      ? tr(
          '灯位改动会存入草稿，发布后才会更新户型。已有灯位的绑定更改会立即生效。',
          'Position edits go to a draft. Publish it to update the plan. Link changes on existing lights take effect immediately.',
        )
      : tr('保存后，已有灯位的绑定会立即生效。', 'Links to existing lights will take effect immediately.');
    modal(
      tr('核对修改', 'Review changes'),
      `<p class="note">${note}</p>${changes.map(({ a, b, log }) => `<section class="change"><b>${esc(name(b || a))}</b><small>${log.map(esc).join('<br>')}</small></section>`).join('')}${warning.length ? `<div class="warn">${warning.map(esc).join('<br>')}${blocked ? '' : `<label><input type="checkbox" id="ack">${tr('我已核对这些设备', 'I checked these devices')}</label>`}</div>` : ''}`,
      btn('close', tr('返回修改', 'Back'), '', 'pale') +
        btn('save', tr('确认保存', 'Save'), '', 'primary', warning.length ? 'disabled' : ''),
    );
    if ($('#ack')) $('#ack').onchange = (e) => ($('[data-act=save]').disabled = !e.target.checked);
  }
  function invalidated() {
    stale = true;
    if (disposed || busy) return;
    modal(
      tr('请重新打开灯位编辑', 'Reopen the editor'),
      `<p>${tr('连接、户型或绑定已更新。为避免覆盖其他修改，当前内容未保存。', 'The connection, plan or links changed. Your changes were not saved to avoid overwriting newer data.')}</p>`,
      btn('close', tr('返回查看', 'Back'), '', 'pale') + btn('exit', tr('退出编辑', 'Exit'), '', 'dark'),
    );
  }
  async function save() {
    if (!active() || stale) return invalidated();
    lights = buildDevices(host._hass, context);
    const current = checkChanges();
    if (!reviewed || !eq(current, reviewed) || current.blocked || (current.warning.length && !$('#ack')?.checked))
      return review();
    busy = true;
    const btnSave = $('[data-act=save]');
    btnSave.textContent = tr('保存中…', 'Saving…');
    btnSave.disabled = true;
    host._committing = true;
    try {
      const saved = await host._hass.callWS({
        type: 'house_control/lights/save',
        plan_id: plan.id,
        floor_id: floor.id,
        device_anchors: arr.map(stripDevice),
        entity_bindings: Object.fromEntries(arr.filter(linked).map((a) => [a.id, a.device])),
        expected_revision: snapshot.plan.metadata.revision,
        expected_entity_bindings: snapshot.bindings,
        expected_area_bindings: snapshot.areaBindings || {},
      });
      if (disposed) return;
      if (!saved?.plan || saved.plan.id !== plan.id || !saved.bindings) throw Error('Missing save response');
      snapshot = saved;
      plan = saved.plan;
      floors = plan.floors;
      floor = floors.find((f) => f.id === floor.id);
      rooms = floor.rooms || [];
      outside = fromSnapshot(other());
      base = fromSnapshot(lightAnchors(floor));
      arr = copy(base);
      past = [];
      future = [];
      filter = 'all';
      reviewed = null;
      page('home', true);
      toast(
        current.geometry
          ? tr('已存入草稿，发布后更新户型', 'Draft saved. Publish to update the plan.')
          : tr('已保存绑定', 'Links saved'),
      );
    } catch (e) {
      if (!disposed) {
        if (/conflict|revision|changed/i.test(String(e?.code) + ' ' + e?.message)) stale = true;
        else {
          close();
          toast(
            tr(
              '未能确认保存结果，请检查连接和设备后重试',
              'Save not confirmed. Check your connection and devices.',
            ),
          );
        }
      }
    } finally {
      host._committing = false;
      busy = false;
      if (!disposed && stale) invalidated();
    }
  }
  function exit() {
    if (!delta().length) return onExit();
    modal(
      tr('放弃未保存的修改？', 'Discard unsaved changes?'),
      `<p>${tr('退出后，本次未保存的灯位和绑定修改会丢失。', 'Leaving will discard pending edits and links.')}</p>`,
      btn('close', tr('继续编辑', 'Keep editing'), '', 'pale') +
        btn('discard', tr('放弃修改', 'Discard'), '', 'red'),
    );
  }

  function historyState() {
    return { arr: copy(arr), sel };
  }
  function update(action, redraw = false, after = 'home') {
    const prev = historyState();
    action();
    if (!eq(prev.arr, arr)) {
      past.push(prev);
      if (past.length > 60) past.shift();
      future = [];
    }
    if (!cur()) sel = arr[0]?.id || '';
    if (focus && cur()?.roomId !== focus) {
      focus = '';
      scene.focusRoom(null);
    }
    page(after, redraw);
  }
  function historyStep(from, to) {
    if (!from.length) return;
    to.push(historyState());
    const old = from.pop();
    arr = old.arr;
    sel = old.sel;
    focus = '';
    scene.focusRoom(null);
    page('home', true);
  }
  // Read current HA state for visual feedback only. The editor never uses a
  // switch or light service, even during discovery or while previewing a link.
  function displayLights() {
    for (const anchor of arr) {
      const state = anchor.device && host._hass.states?.[anchor.device];
      const attrs = state?.attributes;
      scene.setLightState(anchor.id, {
        on: host._online && state?.state === 'on',
        brightness: Number.isFinite(attrs?.brightness) ? attrs.brightness / 255 : 0.8,
        temp: Number.isFinite(attrs?.color_temp_kelvin) ? attrs.color_temp_kelvin : 3000,
      });
    }
  }
  function page(next, rebuild = false) {
    if (next !== 'identify') resetIdentification();
    if (view !== next) {
      clearTimeout(toastTimer);
      $('#message').hidden = true;
    }
    close();
    view = next;
    frame.dataset.view = view;
    if (!frame.contains(root.activeElement)) frame.focus({ preventScroll: true });
    if (rebuild) scene.setPlan(clean());
    displayLights();
    if (next === 'devices') {
      deviceFilter = 'all';
      term = '';
    }
    render();
  }
  function progress() {
    const n = arr.filter(linked).length;
    $('#room').textContent = rm(focus)?.name || house;
    $('#stats').innerHTML =
      `<span>${tr('已绑定', 'Linked')} ${n} / ${arr.length}</span><span class="meter" aria-hidden="true"><b style="width:${(n * 100) / (arr.length || 1)}%"></b></span>`;
    for (const k of ['iso', 'top']) $('[data-act=' + k + ']').setAttribute('aria-pressed', k === mode);
    const keys = ['bound', 'unbound', 'offline', 'shared'].filter(
      (s, i) => i < 2 || arr.some((a) => state(a) === s),
    );
    $('#key').innerHTML = keys
      .map((k) =>
        btn('legend', `<i></i>${states[k]}`, '', 'legend ' + k, `data-v="${k}" aria-pressed="${filter === k}"`),
      )
      .join('');
  }
  function translateMap() {
    element.lang = tr('zh-Hans', 'en');
    const label = (selector, text, title = false) => {
      const el = $(selector);
      el.setAttribute('aria-label', text);
      if (title) el.title = text;
    };
    label('#map', tr('户型图', 'Floor plan'));
    label('canvas', tr('可拖动旋转、双指缩放的户型图', 'Drag to rotate, pinch to zoom'));
    label('#exit', tr('返回设备绑定', 'Back to bindings'), true);
    $('[data-act=rooms]').title = tr('按房间查看', 'View by room');
    $('[data-act=top] span').textContent = tr('俯视', 'Top');
    if ($('[data-act=iso]').disabled) {
      $('[data-act=iso]').title = tr('当前环境不支持 WebGL，已切换俯视图', 'WebGL unavailable. Using 2D view.');
    }
    const add = tr('添加灯位', 'Add light');
    label('[data-act=add]', add, true);
    $('[data-act=add] span').textContent = add;
    label('[data-act=menu]', tr('更多操作', 'More'));
    label('#compass', tr('朝北', 'Face north'), true);
    label('[data-act=minus]', tr('缩小', 'Zoom out'));
    label('[data-act=plus]', tr('放大', 'Zoom in'));
    label('[data-act=fit]', tr('复位视角', 'Reset view'), true);
    label('#panel', tr('灯位属性', 'Light details'));
  }

  function render() {
    if (element.lang !== tr('zh-Hans', 'en')) translateMap();
    const a = cur(),
      n = delta().length,
      isHome = view === 'home';
    progress();
    const hint = $('#hint');
    hint.hidden = !(view === 'add' || identified);
    hint.textContent =
      view === 'add'
        ? tr('在图上点一下，放置' + kinds[addKind], 'Tap the map to place a light')
        : pick
          ? tr('已选 ', 'Selected ') + (arr.find((q) => q.id === pick)?.name || '')
          : identified
            ? tr('点选刚才亮起的灯位', 'Select the light that responded')
            : '';
    const history =
      ib('undo', 'undo', tr('撤销', 'Undo'), past.length ? '' : 'disabled') +
      ib('redo', 'redo', tr('重做', 'Redo'), future.length ? '' : 'disabled');
    const action = btn(
      'review',
      n ? tr('核对修改（' + n + '）', 'Review (' + n + ')') : tr('核对修改', 'Review'),
      '',
      'review ' + (n ? 'primary' : 'pale'),
      n ? '' : 'disabled',
    );
    const head = `<header><h2>${tr('灯位编辑', 'Light editor')}</h2><div class="history">${history}</div></header>`;
    const card =
      a && (!focus || a.roomId === focus)
        ? `<div class="selection">
  <button data-act="edit" class="current" aria-label="${tr('编辑当前灯位', 'Edit selected light')}">${typeIcon(a)}<span class="grow"><span class="name"><b>${esc(name(a))}</b>${ic('edit', 15)}</span><small>${kind(a)}<em>/</em>${status(a)}</small></span></button>
  <div class="stepper">${ib('prev', 'back', tr('上一灯位', 'Previous light'))}${ib('next', 'next', tr('下一灯位', 'Next light'))}</div>
  ${ib('list', 'list', tr('灯位清单', 'Light list'))}
 </div>
 <div class="connect">
 ${btn('devices', a.device ? `<strong>${esc(light(a.device)?.name || a.device)}</strong>${ic('down', 15)}` : tr('选择设备', 'Choose device'), 'link', a.device ? 'pale chosen' : 'dark')}
 ${btn('identify', tr('逐灯识别', 'Identify'), 'scan', 'pale')}
 </div>
 ${legacy(a) ? `<p class="old">${tr('这是旧灯位，请先核对回路。', 'Legacy position. Check the circuit first.')}</p>` : ''}`
        : btn('add', tr('在这里添加灯位', 'Add a light here'), 'plus', 'dark wide');
    panel.innerHTML = isHome
      ? `${head}<section class="detail">${card}</section><section class="listArea">${listHTML()}</section><footer>${action}</footer>`
      : view === 'edit'
        ? editHTML(a)
        : view === 'devices'
          ? devicesHTML(a)
          : view === 'identify'
            ? identifyHTML()
            : view === 'list'
              ? title(tr('灯位清单', 'Light list')) + listHTML()
              : addHTML();
    if (view === 'devices') {
      $('#search').value = term;
      deviceRows();
    }
    if (view === 'home' || view === 'list') {
      const row = panel.querySelector('.row.selected'),
        list = panel.querySelector('.rows');
      if (row && list) list.scrollTop = Math.max(0, row.offsetTop - list.clientHeight * 0.35);
    }
    pinNodes();
    reposition();
  }
  function listHTML() {
    const ids = rooms.map((r) => r.id);
    const show = arr
      .filter((a) => filter === 'all' || state(a) === filter)
      .sort((a, b) => ids.indexOf(a.roomId) - ids.indexOf(b.roomId));
    return `<div class="lhead"><b>${tr('全部灯位', 'All lights')} <sup>${arr.length}</sup></b><button data-act="filter">${states[filter] || tr('全部状态', 'All states')}${ic('down', 14)}</button></div>
 <div class="scroll rows">${show.map((a) => `<button class="row ${sel === a.id ? 'selected' : ''}" data-act="select" ${value(a.id)}>${ic(a.subtype, 20)}<span>${esc(name(a))}</span>${status(a)}</button>`).join('') || `<p class="note">${tr('没有符合条件的灯位', 'No matching lights')}</p>`}</div>`;
  }
  function len(a) {
    return Number.isFinite(a.length) ? a.length : fittedStripLength(a, rm(a.roomId)?.polygon || []);
  }
  function editHTML(a) {
    return (
      title(tr('调整灯位', 'Edit light')) +
      `<div class="scroll inset">
 <label class="field">${tr('灯位名称', 'Name')}<input type="text" id="rename" value="${esc(name(a))}" maxlength="80" autocomplete="off"></label>
 <div class="meta"><b>${esc(rm(a.roomId)?.name)}</b><span>${kind(a)}</span></div>
 <div class="movebox"><div><b>${tr('微调位置', 'Adjust position')}</b><small>${tr('每次 5 厘米', '5 cm per step')}</small></div><div class="pad">${['左', '上', '下', '右'].map((s, i) => ib('nudge', ['back', 'back', 'next', 'next'][i], tr('向' + s + '移动', ['Move left', 'Move up', 'Move down', 'Move right'][i]), value(i))).join('')}</div></div>
 <p class="note">${tr('也可以直接拖动图上的灯位。', 'You can also drag lights on the map.')}</p>
 ${
   a.subtype === 'strip'
     ? `<label class="slider">${tr('长度', 'Length')} <b id="len">${len(a).toFixed(2)} m</b><input type="range" min=".1" max="${Math.max(0.1, limit(a), len(a))}" step=".01" value="${len(a)}" id="length"></label>
 <label class="slider">${tr('方向', 'Angle')} <b id="deg">${Number(a.rotation) || 0}°</b><input type="range" min="-360" max="360" step="1" value="${Number(a.rotation) || 0}" id="rotation"></label>`
     : ''
 }
 ${btn('delete', tr('删除灯位', 'Delete position'), 'trash', 'danger')}</div><footer>${btn('back', tr('完成', 'Done'), '', 'dark')}</footer>`
    );
  }
  function limit(a) {
    const s = ((a.rotation || 0) * Math.PI) / 180;
    let k = 0;
    for (let i = 1; i <= 400; i++) {
      if (
        ![-1, 1].every((r) =>
          pointInPolygon(
            [a.position[0] + r * i * 0.01 * Math.cos(s), a.position[1] - r * i * 0.01 * Math.sin(s)],
            rm(a.roomId)?.polygon || [],
          ),
        )
      )
        break;
      k = i;
    }
    return Math.max(0.1, Math.round(k * 2 - 6) / 100);
  }
  function devicesHTML(a) {
    return (
      title(tr('选择设备', 'Choose device')) +
      `<div class="deviceHead"><small class="chosenFor">${esc(name(a))}</small>
 <label class="search">${ic('search', 17)}<input type="search" id="search" placeholder="${tr('输入名称或设备编号', 'Search by name, ID or area')}" autocomplete="off"></label>
 <div class="tabs">${[tr('全部', 'All'), tr('未使用', 'Free'), tr('已使用', 'In use'), tr('离线', 'Offline')].map((s, i) => btn('tab', s, '', '', value(['all', 'free', 'used', 'offline'][i]))).join('')}</div></div>
 <div id="devices" class="scroll"></div>
 ${a.device ? `<footer>${btn('unlink', tr('解除当前绑定', 'Unlink device'), '', 'pale')}</footer>` : ''}`
    );
  }
  function deviceRows() {
    const a = cur(),
      q = term.trim().toLowerCase(),
      all = lights.filter((d) => {
        const used = linkedTo(d.id).length;
        return (
          (deviceFilter === 'all' ||
            (deviceFilter === 'free' && !used && !d.offline) ||
            (deviceFilter === 'used' && used) ||
            (deviceFilter === 'offline' && d.offline)) &&
          (devName(d) + ' ' + d.id + ' ' + d.area).toLowerCase().includes(q)
        );
      });
    const order = (d) =>
      d.id === a.device
        ? -10
        : d.offline
          ? 10
          : linkedTo(d.id).length
            ? 6
            : d.areaId && d.areaId === snapshot.areaBindings?.[a.roomId]
              ? 1
              : 2;
    all.sort((x, y) => order(x) - order(y));
    $$('.tabs button').forEach((el) => el.classList.toggle('on', deviceFilter === el.dataset.v));
    $('#devices').innerHTML =
      all
        .map(
          (d) => `<button class="device" data-act="choose" ${value(d.id)} ${d.offline ? 'disabled' : ''}>
 <span class="grow"><b>${esc(devName(d))}</b><small>${esc(d.id)}</small>${d.area ? `<small>${esc(d.area)}</small>` : ''}${linkedTo(d.id).length && d.id !== a.device ? `<small>${tr('已用于', 'Used by ')}${esc(shared(d.id))}</small>` : ''}</span>${d.id === a.device ? ic('check') : d.offline ? `<span class="offlineTag">${tr('离线', 'Offline')}</span>` : ic('next', 15)}</button>`,
        )
        .join('') || `<p class="note">${tr('没有找到设备', 'No matching devices')}</p>`;
    $('#devices').scrollTop = 0;
  }

  function resetIdentification() {
    identified = '';
    pick = '';
  }
  function candidates() {
    return lights.filter((d) => d.identify && !d.offline && !linkedTo(d.id).length);
  }
  function nextSpot(dir = 1) {
    resetIdentification();
    const list = candidates(),
      index = list.findIndex((d) => runner === d.id);
    runner = list.length ? list[index < 0 ? 0 : (index + dir + list.length) % list.length].id : '';
  }
  function identifyHTML() {
    const list = candidates(),
      d = list.find((d) => d.id === runner);
    if (!d)
      return (
        title(tr('逐灯识别', 'Identify')) +
        `<p class="note inset">${tr('没有可识别的未绑定灯具。可在「选择设备」中手动绑定。', 'No unlinked light supports Identify right now. Use Choose device instead.')}</p>`
      );
    return (
      title(tr('逐灯识别', 'Identify')) +
      `<div class="scroll inset identify">
 <div class="devicecard"><div class="idstep">${ib('lastSpot', 'back', tr('上一个设备', 'Previous device'))}<span>${list.indexOf(d) + 1} / ${list.length} ${tr('个可用设备', 'available')}</span>${ib('nextSpot', 'next', tr('下一个设备', 'Next device'))}</div>
 <h3>${esc(devName(d))}</h3><small>${esc(d.id)}</small></div>
 <p class="note">${tr('请在现场观察哪盏灯响应。', 'Watch for the light that responds.')}</p>
 ${btn('identifyOnce', identified ? tr('再次识别', 'Identify again') : tr('识别一次', 'Identify once'), 'scan', 'pale wide')}
 ${identified ? `<p class="feedback">${pick ? tr('已选择 ', 'Selected ') + esc(name(arr.find((a) => a.id === pick))) : tr('请在图上点选刚才响应的灯位。', 'Select its position on the map.')}</p>` : ''}
 </div><footer class="idfoot">${btn('use', tr('填入灯位', 'Assign'), '', 'dark', pick ? '' : 'disabled')}${btn('continue', tr('填入并继续', 'Assign & next'), '', 'primary', pick ? '' : 'disabled')}</footer>`
    );
  }
  let confirmId;
  function confirmIdentify() {
    const d = candidates().find((d) => d.id === runner);
    if (!d || stale || !active()) return invalidated();
    confirmId = d.id;
    modal(
      tr('识别这盏灯？', 'Identify this light?'),
      `<b>${esc(d.name)}</b><p>${esc(d.id)}</p><p class="note">${tr('将向这台设备发一次识别指令，灯具可能闪烁。请在现场确认。', 'This sends one Identify command. The light may flash. Check it in person.')}</p>`,
      btn('close', tr('取消', 'Cancel'), '', 'pale') + btn('press', tr('发送一次', 'Send once'), '', 'primary'),
    );
  }
  async function press() {
    const id = confirmId;
    if (!id || id !== runner || !active() || stale || !candidates().some((d) => d.id === id))
      return invalidated();
    confirmId = '';
    resetIdentification();
    busy = true;
    const button = $('[data-act=press]');
    button.disabled = true;
    button.textContent = tr('发送中…', 'Sending…');
    try {
      await identifyDevice(host._hass, context, id, () =>
        active() && !stale && runner === id && view === 'identify' ? host._hass : null,
      );
      if (!active() || runner !== id || stale) return;
      identified = id;
      close();
      render();
    } catch (err) {
      if (!disposed) {
        close();
        render();
        toast(tr('无法识别，请检查设备状态和权限', 'Check device availability and permissions.'));
      }
    } finally {
      busy = false;
      if (stale && !disposed) invalidated();
    }
  }

  function addHTML() {
    return (
      title(tr('添加灯位', 'Add light')) +
      `<div class="scroll inset"><div class="types">${Object.keys(kinds)
        .map((k) => btn('kind', kinds[k], k, k === addKind ? 'active' : '', value(k)))
        .join(
          '',
        )}</div><p class="note">${tr('先选灯具类型，再点图上的安装位置。放好后可以改名或拖动微调。', 'Choose a type and tap the map. You can rename the light or drag it into position.')}</p></div><footer>${btn('back', tr('取消添加', 'Cancel'), '', 'pale')}</footer>`
    );
  }
  function applyLight(id, device, advance = false) {
    const a = arr.find((a) => a.id === id);
    if (!a) return;
    const queue = advance ? candidates() : [];
    const next = queue[(queue.findIndex((d) => d.id === device) + 1) % queue.length]?.id;
    if (device && light(device)?.offline) return toast(tr('设备离线，请重新选择', 'This device is offline'));
    update(
      () => {
        sel = id;
        a.device = device;
      },
      false,
      advance ? 'identify' : 'home',
    );
    if (advance) {
      resetIdentification();
      runner = next || '';
      if (!candidates().some((d) => d.id === runner)) nextSpot();
      render();
    }
    toast(
      !device
        ? tr('已暂时解除绑定', 'Unlinked. Review to save.')
        : tr('已填入' + name(a) + '，请核对后保存', 'Assigned to ' + name(a) + '. Review to save.'),
    );
  }
  function nudge(n) {
    const a = cur(),
      p = a.position.slice();
    p[n === 0 || n === 3 ? 0 : 1] += (n < 2 ? -1 : 1) * 0.05;
    move(a, p);
  }
  const round = (p) => p.map((v) => Math.round(v * 100) / 100);
  const roomAt = (p) => rooms.find((r) => pointInPolygon(p, r.polygon, false));
  function move(a, p) {
    const pos = round(p),
      r = roomAt(pos);
    if (!r) {
      reposition();
      return toast(tr('请把灯位放在户型内', 'Place the light inside a room'));
    }
    if (arr.some((b) => a.id !== b.id && Math.hypot(pos[0] - b.position[0], pos[1] - b.position[1]) < 0.08)) {
      reposition();
      return toast(tr('这里已经有一个灯位了', 'A light is already here'));
    }
    update(
      () => {
        a.position = pos;
        a.roomId = r.id;
        sel = a.id;
        if (a.length) a.length = Math.min(limit(a), a.length);
      },
      true,
      view === 'edit' ? 'edit' : 'home',
    );
  }
  function create(p) {
    p = round(p);
    const r = roomAt(p);
    if (!r) return toast(tr('请在房间内点选位置', 'Select a position inside a room'));
    if (arr.some((b) => Math.hypot(p[0] - b.position[0], p[1] - b.position[1]) < 0.08))
      return toast(tr('这里已经有一个灯位了', 'A light is already here'));
    let n = 1;
    const prefix = (name(r) + tr('', ' ') + kinds[addKind]).slice(0, 70);
    while (arr.some((a) => a.name === prefix + ' ' + n)) n++;
    update(
      () => {
        sel = 'lamp_' + Date.now().toString(36) + '_' + ++uid + '_' + Math.random().toString(36).slice(2, 9);
        arr.push({
          id: sel,
          kind: 'light',
          name: prefix + ' ' + n,
          subtype: addKind,
          position: round(p),
          elevation: addKind === 'floor' ? 1.5 : Math.round(ceiling() * 100) / 100,
          roomId: r.id,
          device: '',
        });
      },
      true,
      'edit',
    );
  }
  function select(id, fromList = false) {
    const a = arr.find((o) => o.id === id);
    if (!a || disposed || busy || !shade.hidden) return;
    if (view === 'identify') {
      if (identified !== runner || !identified) return toast(tr('请先发送识别指令', 'Send Identify first'));
      if (a.device) return toast(tr('这个灯位已有绑定，请选择未绑定的灯位', 'Choose an unlinked position'));
      pick = id;
      render();
      return;
    }
    if (view === 'add') return toast(tr('请选择一个空位', 'Choose an empty position'));
    sel = id;
    if (focus && a.roomId !== focus) {
      focus = a.roomId;
      scene.focusRoom(focus);
    } else if (!pts.some((p) => p.id === id)) {
      focus = a.roomId;
      scene.focusRoom(focus);
    }
    if (filter !== 'all' && state(a) !== filter) filter = 'all';
    page(view === 'edit' && !fromList ? 'edit' : view === 'devices' ? 'devices' : 'home');
  }
  function filterList() {
    modal(
      tr('筛选灯位', 'Filter positions'),
      Object.entries({ all: tr('全部状态', 'All states'), ...states })
        .map(([k, v]) =>
          btn(
            'legend',
            v + '<span>' + arr.filter((a) => k === 'all' || state(a) === k).length + '</span>',
            filter === k ? 'check' : '',
            'option',
            value(k),
          ),
        )
        .join(''),
    );
  }
  function changeFloor(id) {
    if (id === floor.id) return close();
    if (delta().length) {
      close();
      return toast(tr('请先核对并保存本层的修改', 'Review and save this floor first.'));
    }
    const target = floors.find((f) => f.id === id);
    if (!target) return;
    floor = target;
    rooms = floor.rooms || [];
    house = name(floor);
    outside = fromSnapshot(other());
    base = fromSnapshot(lightAnchors(floor));
    arr = copy(base);
    sel = (arr.find((a) => !a.device && !legacy(a)) || arr[0])?.id || '';
    focus = '';
    filter = 'all';
    past = [];
    future = [];
    scene.setPlan(clean(), { keepCamera: false });
    viewCamera(mode, true);
    page('home');
  }
  function roomList() {
    modal(
      tr('查看房间', 'View room'),
      (floors.length > 1
        ? floors
            .map((f) => btn('floor', esc(name(f)), f === floor ? 'check' : 'top', 'option', value(f.id)))
            .join('')
        : '') +
        [{ id: '', name: house + tr('全景', ' overview') }, ...rooms]
          .map((r) =>
            btn(
              'focus',
              esc(r.name) +
                '<span>' +
                arr.filter((a) => !r.id || r.id === a.roomId).length +
                ' ' +
                tr('个灯位', 'lights') +
                '</span>',
              focus === r.id ? 'check' : '',
              'option',
              value(r.id),
            ),
          )
          .join(''),
    );
  }
  function menu() {
    modal(
      tr('灯位编辑', 'Light editor'),
      ibMenu('undo', 'undo', tr('撤销', 'Undo'), !past.length) +
        ibMenu('redo', 'redo', tr('重做', 'Redo'), !future.length) +
        ibMenu('list', 'list', tr('灯位清单', 'Light list')) +
        ibMenu('review', 'check', tr('核对修改', 'Review'), !delta().length) +
        ibMenu('exit', 'back', tr('返回设备绑定', 'Back to bindings')),
    );
  }
  function ibMenu(act, icon, label, d) {
    return btn(act, label, icon, 'option', d ? 'disabled' : '');
  }
  function viewCamera(next, reset = false) {
    if (scene.flat && next === 'iso') return;
    if (reset) {
      focus = '';
      scene.focusRoom(null);
    }
    mode = next;
    scene.setViewMode(next === 'iso' ? 'isometric' : 'top', { instant: true });
    scene.setCamera({ zoom: focus ? 1 : mode === 'iso' ? 0.918 : 0.967 });
    progress();
  }
  function run(action, v) {
    const a = cur(),
      i = arr.indexOf(a);
    if (!shade.hidden && ['list', 'undo', 'redo'].includes(action)) close();
    switch (action) {
      case 'exit':
        return exit();
      case 'discard':
        return onExit();
      case 'iso':
      case 'top':
        return viewCamera(action);
      case 'north':
        return viewCamera('top');
      case 'minus':
      case 'plus':
        return scene.zoomBy(action === 'plus' ? 1.25 : 0.8);
      case 'fit':
        return viewCamera(mode, true);
      case 'rooms':
        return roomList();
      case 'floor':
        return changeFloor(v);
      case 'focus':
        focus = v;
        scene.focusRoom(v || null);
        if (!v) viewCamera(mode);
        else if (a?.roomId !== v) sel = arr.find((o) => o.roomId === v)?.id || sel;
        close();
        if (['edit', 'devices'].includes(view) && cur()?.roomId !== focus) return page('home');
        return render();
      case 'menu':
        return menu();
      case 'close':
        return close();
      case 'list':
      case 'add':
      case 'edit':
      case 'devices':
        return page(action);
      case 'legend':
        filter = filter === v ? 'all' : v;
        close();
        return render();
      case 'filter':
        return filterList();
      case 'back':
        return page('home');
      case 'select':
        return select(v, true);
      case 'next':
      case 'prev':
        return select(arr[(i + (action === 'next' ? 1 : -1) + arr.length) % arr.length].id);
      case 'choose':
        return applyLight(sel, v);
      case 'unlink':
        return applyLight(sel, '');
      case 'tab':
        deviceFilter = v;
        return deviceRows();
      case 'identify':
        runner = '';
        nextSpot();
        return page('identify');
      case 'lastSpot':
      case 'nextSpot':
        nextSpot(action === 'nextSpot' ? 1 : -1);
        return render();
      case 'identifyOnce':
        return confirmIdentify();
      case 'press':
        return press();
      case 'use':
      case 'continue':
        if (pick && identified === runner && candidates().some((d) => d.id === runner))
          return applyLight(pick, runner, action === 'continue');
        break;
      case 'delete':
        return modal(
          tr('删除灯位？', 'Delete this position?'),
          `<p>${tr('将从草稿中移除「' + esc(name(a)) + '」。实际设备不会被删除。', 'Remove ' + esc(name(a)) + ' from the draft? The physical device will stay in HA.')}</p>`,
          btn('close', tr('取消', 'Cancel'), '', 'pale') +
            btn('remove', tr('删除灯位', 'Delete position'), '', 'red'),
        );
      case 'remove':
        return update(() => {
          arr.splice(i, 1);
          sel = arr[Math.min(i, arr.length - 1)]?.id || '';
        }, true);
      case 'kind':
        addKind = v;
        return render();
      case 'nudge':
        return nudge(+v);
      case 'undo':
        return historyStep(past, future);
      case 'redo':
        return historyStep(future, past);
      case 'review':
        return review();
      case 'save':
        return save();
    }
  }
  root.addEventListener('click', (e) => {
    if (busy) return;
    const target = e.target.closest('[data-act]');
    if (target && !target.disabled) run(target.dataset.act, target.dataset.v);
    if (e.target === shade && !busy) close();
  });
  root.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'search') {
      term = t.value;
      deviceRows();
    }
    if (t.id === 'length' || t.id === 'rotation') {
      $('#deg').textContent = $('#rotation').value + '°';
      $('#len').textContent = (+$('#length').value).toFixed(2) + ' m';
      reposition();
    }
  });
  root.addEventListener('change', (e) => {
    const { id, value: v } = e.target,
      a = cur();
    if (!a) return;
    if (id === 'rename') {
      if (!v.trim()) {
        e.target.value = name(a);
        return toast(tr('请输入灯位名称', 'Enter a name'));
      }
      if (v.trim() !== a.name) {
        past.push(historyState());
        future = [];
        a.name = v.trim();
        reposition();
      }
    }
    if (id === 'length' || id === 'rotation') {
      update(
        () => {
          a[id] = +v;
          if (a.length) a.length = Math.min(limit(a), a.length);
        },
        true,
        'edit',
      );
    }
  });
  root.addEventListener('keydown', (e) => {
    if (busy || e.isComposing) return;
    if (e.key === 'Escape') {
      if (!shade.hidden) close();
      else if (view !== 'home') page('home');
      else viewCamera(mode, true);
    }
    if (e.key === 'Enter' && e.target.id === 'rename') e.target.blur();
    if (e.key === 'Tab' && !shade.hidden) {
      const items = [...dialog.querySelectorAll('button:not(:disabled),input')];
      if (e.shiftKey && root.activeElement === items[0]) {
        e.preventDefault();
        items.at(-1)?.focus();
      } else if (!e.shiftKey && root.activeElement === items.at(-1)) {
        e.preventDefault();
        items[0]?.focus();
      }
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && e.target.tagName !== 'INPUT' && shade.hidden) {
      e.preventDefault();
      run(e.shiftKey ? 'redo' : 'undo');
    }
  });

  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  const nodes = new Map();
  function pinNodes() {
    layer.innerHTML = '';
    nodes.clear();
    for (const a of arr) {
      const el = document.createElement('button');
      const active = a.id === (view === 'identify' ? pick : sel);
      el.className =
        'pin ' +
        state(a) +
        (active ? ' active' : '') +
        (filter !== 'all' && state(a) !== filter && !active ? ' faded' : '');
      el.dataset.id = a.id;
      el.title = name(a) + ' / ' + states[state(a)];
      el.setAttribute('aria-label', el.title);
      el.setAttribute('aria-pressed', active);
      const number = a.subtype === 'spots' && name(a).match(/\d+$/)?.[0];
      el.innerHTML = `<i>${state(a) === 'shared' ? ic('warn', 14) : state(a) === 'offline' ? ic('offline', 14) : a.device ? ic('check', 14) : number || ic('plus', 14)}</i>`;
      el.addEventListener('click', (e) => {
        if (!e.detail) select(a.id);
      });
      layer.append(el);
      nodes.set(a.id, el);
    }
  }
  function reposition() {
    const w = box.clientWidth,
      h = box.clientHeight;
    if (!w || !h) return;
    const radius = w < 470 || h < 390 ? 15 : 18;
    const layout = [];
    const safety = Math.max(
      0,
      Math.round(
        ((box.getBoundingClientRect().right - $('#maphead').getBoundingClientRect().right) * w) /
          (box.getBoundingClientRect().width || w),
      ) - parseFloat(getComputedStyle(map).getPropertyValue('--p') || '0') || 0,
    );
    for (const p of pts) {
      const el = nodes.get(p.id);
      if (!el) continue;
      const x = p.x * w,
        y = p.y * h;
      if (!Number.isFinite(x + y)) continue;
      layout.push({ x, y, ox: x, oy: y, el, id: p.id });
    }
    // Separate neighbours symmetrically while keeping a leader on the real point.
    for (let t = 0; t < 12; t++) {
      for (let i = 0; i < layout.length; i++) {
        const p = layout[i];
        for (const b of layout.slice(i + 1)) {
          const x = p.x - b.x || 0.02,
            y = p.y - b.y || 0.01,
            d = Math.hypot(x, y);
          if (d >= 2 * radius) continue;
          const n = ((2 * radius - d) / d) * 0.5;
          p.x += x * n;
          p.y += y * n;
          b.x -= x * n;
          b.y -= y * n;
        }
        p.x = clamp(p.x, radius + 2, w - radius - safety - 2);
        p.y = clamp(p.y, radius + 2, h - radius - 2);
      }
    }
    for (const [id, el] of nodes) el.hidden = !layout.some((p) => p.id === id);
    let lines = '';
    if (view === 'edit' && cur()?.subtype === 'strip' && scene && $('#length')) {
      const a = cur(),
        angle = (+$('#rotation').value * Math.PI) / 180;
      const dist = Math.min(+$('#length').value, limit({ ...a, rotation: +$('#rotation').value })) / 2;
      const ends = [-1, 1].map((sign) =>
        scene.project(
          a.position[0] + sign * Math.cos(angle) * dist,
          elevation(a),
          a.position[1] - sign * Math.sin(angle) * dist,
        ),
      );
      lines += `<line x1="${ends[0].x * w}" y1="${ends[0].y * h}" x2="${ends[1].x * w}" y2="${ends[1].y * h}" style="stroke:#fc581d;stroke-width:4;stroke-linecap:round"/>`;
      lines += ends.map((e) => `<circle cx="${e.x * w}" cy="${e.y * h}" r="4" style="fill:#fc581d"/>`).join('');
    }
    const tag = $('#label');
    tag.hidden = true;
    for (const p of layout) {
      const { el, id, x, y, ox, oy } = p;
      if (drag?.moved && drag.id === id) continue;
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      if (Math.hypot(ox - x, oy - y) > 3)
        lines += `<line x1="${x}" x2="${ox}" y1="${y}" y2="${oy}"/><circle cx="${ox}" cy="${oy}" r="1.8"/>`;
      if (id === sel && view !== 'identify' && view !== 'add' && w > 530 && h > 355 && !drag?.moved) {
        const a = cur();
        if (!a) continue;
        tag.hidden = false;
        tag.textContent = name(a);
        const left = x > w / 2 ? false : true,
          tw = tag.offsetWidth;
        const tx = clamp(left ? x - tw - 44 : x + 44, 6, w - tw - 6),
          ty = clamp(y - 24, 21, h - 21);
        tag.style.left = tx + 'px';
        tag.style.top = ty + 'px';
        const target = left ? tx + tw : tx;
        if (
          Math.abs(target - x) < 24 ||
          layout.some((b) => b !== p && Math.abs(b.y - ty) < 28 && b.x > tx - 13 && b.x < tx + tw + 13)
        ) {
          tag.hidden = true;
          continue;
        }
        lines += `<path d="M${x},${y} L${target + (left ? 18 : -18)},${ty} H${target}" class="leader"/>`;
      }
    }
    $('#lines').innerHTML = lines;
  }
  function projected(points, az) {
    pts = points;
    $('#compass svg').style.transform = 'rotate(' + az + 'deg)';
    reposition();
  }
  function world(e, h = 0) {
    const r = canvas.getBoundingClientRect();
    return scene.unproject((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, h);
  }
  function abortGesture() {
    drag = null;
    addPointer = null;
    reposition();
  }
  function bindCanvas() {
    canvas.addEventListener(
      'pointerdown',
      (e) => {
        if (view !== 'add' || e.button !== 0) return;
        if (!e.isPrimary) {
          addPointer = null;
          return;
        }
        addPointer = { x: e.clientX, y: e.clientY, id: e.pointerId };
      },
      true,
    );
    canvas.addEventListener('pointerup', (e) => {
      if (!addPointer || view !== 'add') return;
      const p = addPointer;
      addPointer = null;
      if (p.id === e.pointerId && Math.hypot(p.x - e.clientX, p.y - e.clientY) < 6) create(world(e));
    });
    canvas.addEventListener('pointercancel', abortGesture);
  }
  layer.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.pin');
    if (!el || e.button !== 0 || drag || !e.isPrimary) return;
    const a = arr.find((o) => o.id === el.dataset.id);
    layer.setPointerCapture(e.pointerId);
    drag = {
      a,
      id: a.id,
      el,
      p: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      origin: world(e, elevation(a)),
      moved: false,
    };
  });
  layer.addEventListener('pointermove', (e) => {
    if (!drag || drag.p !== e.pointerId || !['home', 'edit', 'list'].includes(view)) return;
    const { el, a, origin } = drag;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    drag.moved = true;
    el.classList.add('moving');
    const to = world(e, elevation(a));
    drag.pos = a.position.map((n, i) => Math.round((n + to[i] - origin[i]) * 20) / 20);
    const pt = scene.project(drag.pos[0], elevation(a), drag.pos[1]);
    el.style.left = pt.x * 100 + '%';
    el.style.top = pt.y * 100 + '%';
    $('#label').hidden = true;
    const r = roomAt(drag.pos);
    el.classList.toggle('invalid', !r);
    $('#hint').hidden = false;
    $('#hint').textContent = r
      ? tr('移至' + name(r) + ' / 松手放置', 'Release to move to ' + name(r))
      : tr('松手取消', 'Release to cancel');
  });
  layer.addEventListener('pointerup', (e) => {
    if (!drag || drag.p !== e.pointerId) return;
    const { a, moved, pos } = drag;
    drag = null;
    if (moved) {
      render();
      move(a, pos);
    } else select(a.id);
  });
  for (const event of ['pointercancel', 'lostpointercapture'])
    layer.addEventListener(event, () => {
      if (drag) {
        abortGesture();
        render();
      }
    });
  root.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary && drag) {
        abortGesture();
        render();
      }
    },
    true,
  );

  for (const i of $$('[data-i]')) i.innerHTML = ic(i.dataset.i);
  try {
    if (!window.WebGL2RenderingContext) throw Error('2D');
    scene = createFloorPlanScene(canvas, clean(), {
      floorId: floor.id,
      onProject: projected,
      onLightToggle: (id) => {
        if (view !== 'add') select(id);
      },
      viewMode: 'isometric',
    });
  } catch {
    const next = canvas.cloneNode();
    canvas.replaceWith(next);
    canvas = next;
    scene = flatScene(canvas, clean(), projected, floor.id);
    mode = 'top';
    $('[data-act=iso]').disabled = true;
  }
  bindCanvas();
  viewCamera(mode);
  page('home');
  let queued, late;
  function resize() {
    if (drag || addPointer) {
      abortGesture();
      render();
    }
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(() => {
      scene.resize();
      reposition();
    });
    clearTimeout(late);
    late = setTimeout(() => {
      scene.resize();
      reposition();
    }, 350);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(box);
  const events = [
    [window, 'resize'],
    [window, 'orientationchange'],
    [window, 'pageshow'],
    [window.visualViewport, 'resize'],
    [document, 'visibilitychange'],
  ];
  for (const [obj, event] of events) obj?.addEventListener(event, resize);
  resize();
  frame.focus({ preventScroll: true });
  return {
    invalidate: invalidated,
    sync() {
      if (!active()) return invalidated();
      if (element.lang !== tr('zh-Hans', 'en') && !busy && !drag && !addPointer && shade.hidden) {
        // Repaint the same page, including any typed but uncommitted values.
        const fields = [...panel.querySelectorAll('input[id]')].map(input => ({
          id: input.id, value: input.value, focused: root.activeElement === input,
          start: input.selectionStart, end: input.selectionEnd,
        }));
        render();
        for (const { id, value, focused, start, end } of fields) {
          const field = root.getElementById(id);
          if (!field) continue;
          field.value = value;
          if (focused) {
            field.focus({ preventScroll: true });
            if (start != null) field.setSelectionRange(start, end);
          }
        }
      }
      const next = buildDevices(host._hass, context);
      if (eq(next, lights)) return;
      const previous = lights;
      lights = next;
      displayLights();
      if (busy || drag || !shade.hidden) return;
      if (view === 'devices') {
        const y = $('#devices').scrollTop;
        deviceRows();
        $('#devices').scrollTop = y;
      } else if (view === 'identify') {
        if (!candidates().some((d) => d.id === runner)) nextSpot();
        render();
      } else if (view === 'home' || view === 'list') {
        if (
          !eq(
            previous.map((d) => [d.name, d.offline]),
            lights.map((d) => [d.name, d.offline]),
          )
        )
          render();
      }
    },
    dispose() {
      disposed = true;
      observer.disconnect();
      for (const [obj, event] of events) obj?.removeEventListener(event, resize);
      cancelAnimationFrame(queued);
      clearTimeout(late);
      clearTimeout(toastTimer);
      scene.dispose();
      element.remove();
    },
  };
}
