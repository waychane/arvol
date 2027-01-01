import css from './switchboard.css';
import { createConsole } from './console.js';

const icons = {
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
 map:'<path d="M10 3H3v18h12m3 0h3V3h-7M3 11h4m3 0h4m0 4V3m0 18v-3"/>',
 moon:'<path d="M20.8 14.7A9 9 0 0 1 9.35 3.2 9 9 0 1 0 20.8 14.7Z"/>',
 day:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1.7V4m0 16v2.3M1.7 12H4m16 0h2.3M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 relax:'<path d="M5 11V8q0-4 4-4h6q4 0 4 4v3M4 19v2m16-2v2M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 1 1 4 0v4q0 3-3 3H5q-3 0-3-3z"/>',
 meal:'<path d="M4 3v6q0 2 3 2t3-2V3M7 3v18M19 21V3c-2 0-4 4-4 9h4"/>',
 bed:'<path d="M2 20v-7q0-2 2-2h16q2 0 2 2v7M2 17h20M4 11V6q0-2 2-2h12q2 0 2 2v5M6 11V8h5v3m2 0V8h5v3"/>',
 wardrobe:'<path d="M4 21V3h16v18H4Zm8-18v18m-3-10v2m6-2v2"/>',
 study:'<path d="M3 4q5-1.5 9 1.4Q16 2.5 21 4v15q-5-1.5-9 1-4-2.5-9-1Zm9 1.4V20"/>',
 desk:'<path d="M3 4h18v13H3zM8 21h8m-4-4v4"/>',
 grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
 pins:'<path d="M4 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15 8a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M8 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0"/>',
 back:'<path d="m15 5-7 7 7 7"/>',
 work:'<path d="m9 3 6 0 3 7H6ZM12 10v11m-4 0h8"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  more: '<g stroke-width="3.4"><path d="M5 12h.01m7 0h.01m7 0h.01"/></g>',
  home: '<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',
  room: '<path d="M4 21V3h16v18M2 21h20M15 12h1"/>',
  expand: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
  collapse: '<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
  edit: '<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>',
};

function icon(id) {
  return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
}

function roomIcon(room) {
  if (!room) return 'home';
  const text = [room.type, room.name].join(' ');
  if (/living|lounge|起居|客厅/i.test(text)) return 'relax';
  if (/dining|kitchen|餐|厨/i.test(text)) return 'meal';
  if (/bed|卧/i.test(text)) return 'bed';
  if (/study|书房/i.test(text)) return 'study';
  if (/office|studio|工作/i.test(text)) return 'desk';
  if (/wardrobe|closet|cloakroom|衣帽/i.test(text)) return 'wardrobe';
  return 'room';
}

function compass() {
  const ticks = Array.from({ length: 40 }, (_, i) =>
    `<path d="M24 2v${i % 10 ? 2 : 4}" transform="rotate(${9 * i} 24 24)"/>`).join('');
  return `<svg viewBox="0 0 48 48" aria-hidden="true">
    <g stroke="currentColor" opacity=".56" stroke-width=".9">${ticks}</g>
    <g class="hc-rose"><path d="M24 10L19.5 24H28.5Z" fill="var(--signal)"/>
    <path d="M24 38L19.5 24H28.5Z" fill="currentColor" opacity=".72"/></g></svg>`;
}

// All model and HA strings go through textContent, Option or setAttribute.
// The same control surface is mounted in the sidebar and in saved-plan cards.
export function createSwitchboard(container, actions) {
  let chinese = actions.chinese;
  const grouped = Boolean(actions.onGroup);
  const tr = (zh, en) => chinese ? zh : en;
  const root = document.createElement('div');
  root.id = 'hc-switchboard';
  root.innerHTML = `<style></style>
    <div class="hc-product">
      <section class="hc-home">
        <header class="hc-head">
          <button type="button" class="hc-menu">${icon('menu')}</button>
          <div class="hc-title"><h2></h2>
            <select class="hc-plan" hidden></select>
            <div class="hc-sub"><span class="hc-hint"></span><span class="hc-status" role="status"></span></div>
          </div>
          <div class="hc-tools">
            <button type="button" data-view="isometric">${icon('cube')}</button>
            <button type="button" data-view="top">${icon('map')}</button>
            <span></span>
            <button type="button" class="hc-theme"></button>
            <button type="button" class="hc-expand"></button>
            <button type="button" class="hc-more" aria-expanded="false">${icon('more')}</button>
          </div>
          <div class="hc-options" hidden>
            <button type="button" class="hc-edit">${icon('edit')}<span></span></button>
            <button type="button" class="hc-library-btn">${icon('home')}<span></span></button>
            <button type="button" class="hc-progress"></button>
            <button type="button" class="hc-template"></button>
            <button type="button" class="hc-show-lights"></button>
            <button type="button" class="hc-rail"></button>
          </div>
        </header>
        <section class="hc-field">
          <div class="hc-render">
            <svg class="hc-guides" aria-hidden="true"><path/></svg>
            <div class="hc-points"></div>
          </div>
          <div class="hc-corners">
            <button type="button" class="hc-north">${compass()}</button>
            <button type="button" class="hc-layer" hidden><span></span></button>
            <div class="hc-zoom">
              <button type="button" class="hc-out">${icon('minus')}</button>
              <button type="button" class="hc-in">${icon('plus')}</button>
            </div>
          </div>
          <span class="hc-fallback" hidden></span>
        </section>
        <nav class="hc-nav">
          <select class="hc-floor" hidden></select>
          <div class="hc-rooms"></div>
        </nav>
      </section>
      <aside class="hc-control"></aside>
    </div>`;
  const q = selector => root.querySelector(selector);
  const render = q('.hc-render');
  const canvas = actions.canvas || document.createElement('canvas');
  render.prepend(canvas);
  q('style').textContent = css;
  container.append(root);
  const product = q('.hc-product');
  const rooms = q('.hc-rooms');
  const pins = q('.hc-points');
  const rose = q('.hc-rose');
  const options = q('.hc-options');
  const more = q('.hc-more');
  const plan = q('.hc-plan');
  const floor = q('.hc-floor');
  const expand = q('.hc-expand');
  const pinById = new Map();
  const layer = q('.hc-layer');
  const guides = q('.hc-guides path');
  const heading = q('.hc-title h2');
  const status = q('.hc-status');
  const picker = document.createElement('button');
  const overview = document.createElement('button');
  if (grouped) {
    product.classList.add('hc-groups');
    // Keep changing plans distinct from choosing a room within a plan.
    options.prepend(plan);
    picker.type = overview.type = 'button';
    picker.className = 'hc-picker';
    overview.className = 'hc-overview';
    heading.append(picker);
    status.before(overview);
    overview.append(status);
    picker.onclick = () => controls.showRooms(picker);
    overview.onclick = () => controls.showList(overview);
  }
  const label = (el, text) => {
    el.setAttribute('aria-label', text);
    el.title = text;
  };
  function translateLabels() {
    root.lang = tr('zh-CN', 'en');
    q('.hc-edit span').textContent = tr('编辑户型', 'Edit floor plan');
    q('.hc-library-btn span').textContent = tr('我的户型', 'My plans');
    q('.hc-progress').textContent = tr('配置进度', 'Setup');
    q('.hc-template').textContent = tr('以南窗为模板', 'Use Southlight');
    q('.hc-show-lights').textContent = tr('全部灯光', 'All lights');
    q('.hc-fallback').textContent = tr('无法显示三维户型，请检查 WebGL 2 支持。', '3D view unavailable. Check WebGL 2 support.');
    label(q('.hc-nav'), tr('选择房间', 'Select a room'));
    label(canvas, tr('三维户型，可拖动旋转或双指缩放', '3D floor plan. Drag to rotate or pinch to zoom'));
    label(more, tr('更多工具', 'More tools'));
    label(plan, tr('切换户型', 'Switch floor plan'));
    label(floor, tr('楼层', 'Floor'));
    label(q('.hc-menu'), tr('菜单', 'Menu'));
    label(q('.hc-north'), tr('重置视角', 'Reset view'));
    label(q('.hc-in'), tr('放大', 'Zoom in'));
    label(q('.hc-out'), tr('缩小', 'Zoom out'));
    label(q('[data-view="isometric"]'), tr('立体视图', '3D view'));
    label(q('[data-view="top"]'), tr('平面视图', 'Top view'));
    if (grouped) {
      q('[data-view="isometric"]').textContent = '3D';
      q('[data-view="top"]').textContent = tr('俯视', 'Top');
    }
  }
  translateLabels();

  let state = { lights: [] };
  let selection = null;
  let projection = [];
  let roomProjection = [];
  let showRooms = true;
  let tags = false;
  let azimuth = 0;
  let expanded = false;
  let roomKey;
  let frame;
  let disposed = false;

  const controls = createConsole(q('.hc-control'), {
    chinese: actions.chinese,
    onSelect: selectLight,
    onRoom: selectRoom,
    roomIcon: room => icon(roomIcon(room)),
    onGroup: actions.onGroup,
    onSend: (id, value) => actions.onSend(id, value ?? undefined),
  });

  function setExpanded(active) {
    if (Boolean(active) !== expanded) controls.cancel();
    expanded = Boolean(active);
    product.classList.toggle('hc-expanded', expanded);
    expand.setAttribute('aria-pressed', String(expanded));
    expand.innerHTML = icon(expanded ? 'collapse' : 'expand');
    label(expand, expanded ? tr('显示灯光控制', 'Show lights') : tr('放大户型', 'Expand model'));
  }

  const setMenu = open => {
    options.hidden = !open;
    more.setAttribute('aria-expanded', String(open));
  };
  more.onclick = () => setMenu(options.hidden);
  root.addEventListener('pointerdown', e => {
    if (!more.contains(e.target) && !options.contains(e.target)) setMenu(false);
  });
  root.addEventListener('focusout', e => {
    if (!root.contains(e.relatedTarget)) setMenu(false);
  });
  options.onclick = e => { if (e.target !== plan) setMenu(false); };
  root.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (!options.hidden) { setMenu(false); more.focus(); }
    else if (expanded) actions.onExpand?.(false);
  });
  q('.hc-menu').hidden = !actions.onMenu;
  q('.hc-menu').onclick = () => actions.onMenu?.();
  q('.hc-edit').onclick = () => actions.onEdit?.();
  q('.hc-show-lights').onclick = () => {
    more.focus();
    controls.showList(more);
  };
  q('.hc-library-btn').onclick = () => actions.onLibrary?.();
  q('.hc-progress').onclick = () => actions.onGuide?.();
  q('.hc-template').onclick = () => actions.onTemplate?.();
  q('.hc-rail').onclick = () => actions.onRail?.();
  q('.hc-north').onclick = () => actions.onReset();
  q('.hc-in').onclick = () => actions.onZoom(1.2);
  q('.hc-out').onclick = () => actions.onZoom(1 / 1.2);
  q('.hc-theme').onclick = () => actions.onTheme(state.theme === 'night' ? 'natural' : 'night');
  for (const el of root.querySelectorAll('[data-view]')) el.onclick = () => actions.onView(el.dataset.view);
  expand.hidden = !actions.onExpand;
  expand.onclick = () => actions.onExpand(!expanded);
  floor.onchange = () => actions.onFloor(floor.value);
  plan.onchange = () => {
    setMenu(false);
    const id = plan.value;
    plan.value = state.planId;
    actions.onPlan?.(id);
  };


  function selectRoom(id) {
    controls.cancel();
    selection = null;
    actions.onRoom(id || null);
  }

  function selectLight(id) {
    if (disposed) return;
    if (grouped && !id) {
      selection = null;
      refreshLights();
      return;
    }
    if (state.groups) {
      // Cross-room aliases may refer to a different anchor than the first
      // representative of this circuit in the all-home list.
      const room = state.groups.rooms.find(r => r.lights.some(l => l.id === id));
      if (!room) return;
      if (room.id !== state.roomId) selectRoom(room.id);
    }
    if (!state.lights.some(l => l.id === id)) return;
    selection = id;
    refreshLights();
  }

  layer.onclick = () => {
    if (selection) selectLight(null);
    else if (state.roomId) selectRoom(null);
    else {
      showRooms = !showRooms;
      refreshLights();
    }
  };

  const lit = items => items.reduce((n, light) => n + Number(light.on && light.available), 0);
  const countLabel = n => tr(n + ' 盏灯亮着', n === 1 ? '1 light on' : n + ' lights on');

  function roomStatus(room) {
    const count = lit(room.lights);
    const offline = room.lights.filter(l => !l.available).length;
    const text = count ? countLabel(count) : room.lights.length === offline
      ? tr('灯具离线', 'Offline') : tr('已关灯', 'Off');
    return offline && offline < room.lights.length ? text + tr('，' + offline + ' 盏离线', ', ' + offline + ' offline') : text;
  }

  function homeStatus(groups) {
    const n = lit(groups.lights);
    const offline = groups.lights.filter(l => !l.available).length;
    if (n) {
      if (state.roomId || state.floors.length > 1) return tr('全屋 ' + countLabel(n), n + ' on in total');
      const roomsOn = groups.rooms.filter(r => lit(r.lights)).length;
      return tr(roomsOn + ' 个房间亮着灯', roomsOn === 1 ? '1 room lit' : roomsOn + ' rooms lit');
    }
    if (offline === groups.lights.length) return tr('灯具离线', 'Lights offline');
    if (offline) return tr('已关灯，另有 ' + offline + ' 盏离线', 'Off, ' + offline + ' offline');
    return tr('全屋灯光已关', 'All lights off');
  }

  function refreshLights() {
    const { groups, lights, roomId } = state;
    if (!lights.some(l => l.id === selection)) {
      selection = grouped ? null : (lights.find(l => l.available && l.on) || lights.find(l => l.available) || lights[0])?.id ?? null;
    }
    const scope = roomId ? groups?.rooms.find(r => r.id === roomId) : groups;
    controls.update(scope?.lights || lights, selection, groups, roomId, state.floors.length > 1);

    const nextTags = Boolean(groups && !roomId && showRooms);
    if (nextTags !== tags) {
      pins.replaceChildren();
      pinById.clear();
      tags = nextTags;
    }
    layer.hidden = !groups || (!roomId && !lights.length);
    if (!layer.hidden) {
      const kind = selection ? 'back' : roomId ? 'home' : tags ? 'pins' : 'grid';
      if (layer.dataset.icon !== kind) {
        layer.dataset.icon = kind;
        layer.innerHTML = icon(kind) + '<span></span>';
      }
      layer.lastElementChild.textContent = selection ? tr('房间总控', 'Room controls') : roomId
        ? tr('全屋', 'Home') : tags ? tr('显示灯位', 'Show lights') : tr('显示房间', 'Show rooms');
    }

    // Show a pin for each room's representative of a shared circuit. Actual
    // group commands still use the controller's deduplicated target list.
    const markers = !groups || roomId ? lights : tags
      ? groups.rooms.filter(r => r.lights.length) : groups.rooms.flatMap(r => r.lights);
    const ids = new Set(markers.map(m => m.id));
    for (const [id, pin] of pinById) {
      if (!ids.has(id)) { pin.remove(); pinById.delete(id); }
    }
    for (const item of markers) {
      const { id, name } = item;
      let pin = pinById.get(id);
      if (!pin) {
        pin = document.createElement('button');
        pin.className = tags ? 'hc-tag' : 'hc-pin';
        pin.type = 'button';
        pin.hidden = true;
        pin.innerHTML = tags ? '<i></i><span></span><small></small>' : '<i></i><span hidden></span>';
        pin.onclick = tags ? () => selectRoom(id) : () => selectLight(id);
        pins.append(pin);
        pinById.set(id, pin);
      }
      const caption = pin.querySelector('span');
      if (caption.textContent !== name) caption.textContent = name;
      if (tags) {
        const n = lit(item.lights);
        pin.dataset.lit = String(n > 0);
        pin.lastElementChild.textContent = n || '';
        label(pin, name + tr('，', ', ') + roomStatus(item));
      } else {
        caption.hidden = !groups || !roomId;
        pin.dataset.lit = String(item.on && item.available);
        pin.dataset.offline = String(!item.available);
        pin.setAttribute('aria-pressed', String(id === selection));
        const level = !item.available ? tr('离线', 'Offline') : !item.on ? tr('已关', 'Off')
          : item.dimmable ? item.percent + '%' : tr('已开', 'On');
        label(pin, groups ? name + ' / ' + level : name);
      }
    }
    project(projection, azimuth, roomProjection);
  }

  // Try the projected point first. When tags would collide, offset the
  // nearest label and connect it to its original point. Cap candidates per
  // item; the room picker and list remain available even at extreme zoom.
  function project(points, degrees, roomPoints = []) {
    if (disposed) return;
    projection = points;
    roomProjection = roomPoints;
    azimuth = degrees;
    rose.setAttribute('transform', `rotate(${-degrees} 24 24)`);
    if (!pinById.size) {
      guides.removeAttribute('d');
      return;
    }
    const width = render.clientWidth, height = render.clientHeight;
    if (!width || !height) return;
    const bounds = render.getBoundingClientRect();
    const nav = rooms.parentElement.getBoundingClientRect();
    const left = Math.max(0, nav.left - bounds.left);
    const right = Math.min(width, nav.right - bounds.left);
    const bottom = layer.hidden ? height : Math.max(0, layer.getBoundingClientRect().top - bounds.top - 3);
    const byId = new Map((tags ? roomPoints : points).map(p => [p.id, p]));
    const items = [];
    for (const [id, pin] of pinById) {
      const p = byId.get(id);
      if (!p || !(p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1)) {
        pin.hidden = true;
        continue;
      }
      if (pin.hidden) pin.hidden = false;
      const item = { pin, x: p.x * width, y: p.y * height };
      if (id === selection) items.unshift(item);
      else items.push(item);
    }
    const named = !tags && grouped && state.roomId;
    for (const item of items) {
      const { pin } = item;
      item.w = named ? Math.max(pin.offsetWidth, pin.lastElementChild.offsetWidth) : pin.offsetWidth;
      item.h = pin.offsetHeight;
    }
    const placed = [];
    let path = '';
    for (const { pin, x, y, w, h } of items) {
      const low = left + w / 2, high = right - w / 2;
      const top = h / 2, base = bottom - h / 2 - (named ? 20 : 0);
      const offsets = tags || named ? [0, -1, 1, -2, 2] : [0];
      let placedHere = false;
      if (low <= high && top <= base) {
        for (const step of offsets) {
          const cx = Math.min(high, Math.max(low, x));
          const cy = Math.min(base, Math.max(top, y + step * (h + (named ? 22 : 4))));
          const distance = Math.hypot(cx - x, cy - y);
          if (distance > (tags || named ? 90 : 1)) continue;
          if (placed.some(p => Math.abs(cx - p.x) < (w + p.w) / 2 + 3 &&
              Math.abs(cy - p.y) < (h + p.h) / 2 + (named ? 22 : 3))) continue;
          placed.push({ x: cx, y: cy, w, h });
          if (distance > 9) path += `M${x} ${y}L${cx} ${cy}`;
          pin.style.left = cx + 'px';
          pin.style.top = cy + 'px';
          placedHere = true;
          break;
        }
      }
      if (!placedHere) pin.hidden = true;
    }
    if (guides.getAttribute('d') !== path) guides.setAttribute('d', path);
  }

  function revealRoom() {
    const active = rooms.querySelector('[aria-pressed=true]');
    if (!active || !rooms.clientWidth) return;
    const a = active.getBoundingClientRect(), r = rooms.getBoundingClientRect();
    if (active === rooms.firstElementChild) rooms.scrollLeft = 0;
    else if (a.left < r.left) rooms.scrollLeft += a.left - r.left;
    else if (a.right > r.right) rooms.scrollLeft += a.right - r.right;
  }
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      revealRoom();
      project(projection, azimuth, roomProjection);
    });
  });
  observer.observe(rooms);
  observer.observe(render);
  function setOptions(select, items, value) {
    const key = JSON.stringify(items.map(o => [o.id, o.name]));
    if (select.dataset.items !== key) {
      select.replaceChildren(...items.map(o => new Option(o.name || o.id, o.id)));
      select.dataset.items = key;
    }
    select.value = value;
    select.hidden = items.length < 2;
  }

  function update(next) {
    if (disposed) return;
    if (state.planId !== next.planId || state.floorId !== next.floorId) {
      resetBindings();
      showRooms = true;
      if (!grouped) controls.update([], null);
    } else if (grouped && state.roomId !== next.roomId) {
      controls.cancel();
      selection = null;
    }
    state = next;
    const groups = state.groups;
    const hasLights = Boolean((groups?.lights || state.lights).length);
    product.classList.toggle('hc-empty-plan', !hasLights);
    expand.hidden = !actions.onExpand || !hasLights;
    q('.hc-show-lights').hidden = !hasLights;
    const dark = state.theme === 'night';
    root.dataset.theme = state.theme;
    root.classList.toggle('dark', dark);
    const active = groups?.rooms.find(r => r.id === state.roomId);
    if (grouped) {
      picker.textContent = active?.name || state.title;
      picker.disabled = !hasLights;
      overview.disabled = !hasLights;
      label(picker, picker.textContent + tr('，选择房间', ', choose a room'));
    } else {
      heading.textContent = state.title;
      heading.title = state.title;
    }
    status.textContent = groups && hasLights ? homeStatus(groups) : state.status || '';
    if (grouped) label(overview, status.textContent + tr('，查看全屋灯光', ', see all lights'));
    q('.hc-hint').textContent = state.hint || '';
    q('.hc-edit').hidden = !state.canEdit;
    q('.hc-rail').hidden = !actions.onRail;
    q('.hc-rail').textContent = state.safeCanvas ? tr('切换到全宽画布', 'Use full width') : tr('切换到安全区画布', 'Use inset canvas');
    q('.hc-library-btn').hidden = !actions.onLibrary;
    q('.hc-progress').hidden = !actions.onGuide || !state.saved;
    q('.hc-template').hidden = !actions.onTemplate || state.saved;
    const hasMenu = actions.onLibrary || state.canEdit || (grouped && state.plans?.length > 1);
    more.classList.toggle('hc-lights-only', !hasMenu);
    more.hidden = !hasMenu && !hasLights;
    q('.hc-theme').innerHTML = icon(dark ? 'day' : 'moon');
    label(q('.hc-theme'), dark ? tr('浅色外观', 'Light theme') : tr('深色外观', 'Dark theme'));
    for (const el of root.querySelectorAll('[data-view]')) el.setAttribute('aria-pressed', String(state.view === el.dataset.view));
    setExpanded(state.expanded);
    setOptions(plan, state.plans || [], state.planId);
    setOptions(floor, state.floors, state.floorId);
    const byRoom = new Map(groups?.rooms.map(r => [r.id, r]));
    const list = [null, ...state.rooms.filter(r => !groups || !hasLights || r.id === state.roomId || byRoom.get(r.id)?.lights.length)];
    const key = JSON.stringify(list.map(r => [r?.id, r?.name, r?.type]));
    if (key !== roomKey) {
      roomKey = key;
      rooms.replaceChildren(...list.map(r => {
        const button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = icon(roomIcon(r));
        const title = r ? r.name || r.id : grouped ? tr('全屋', 'Home') : tr('全部', 'All');
        const name = document.createElement('span');
        name.textContent = title;
        button.title = title;
        button.append(name);
        if (grouped) button.append(document.createElement('sup'));
        button.onclick = () => selectRoom(r?.id ?? null);
        return button;
      }));
    }
    for (const [i, button] of Array.from(rooms.children).entries()) {
      button.setAttribute('aria-pressed', String((list[i]?.id ?? null) === (state.roomId ?? null)));
      if (grouped) {
        const room = byRoom.get(list[i]?.id);
        const n = room && lit(room.lights);
        button.lastElementChild.textContent = n || '';
        const info = room?.lights.length ? roomStatus(room) : !i ? status.textContent : tr('未绑定灯具', 'No lights linked');
        button.setAttribute('aria-label', button.title + tr('，', ', ') + info);
      }
    }
    revealRoom();
    refreshLights();
  }

  function resetBindings() {
    controls.resetBindings();
    selection = null;
  }

  return {
    canvas, update, project, selectLight, setExpanded,
    setLanguage(nextChinese) {
      if (chinese === nextChinese || disposed) return;
      chinese = nextChinese;
      translateLabels();
      controls.setLanguage(chinese);
      roomKey = undefined;
      if (state.rooms) update(state);
    },
    cancelAdjustment: controls.cancel, resetBindings,
    setUnavailable(value) {
      q('.hc-fallback').hidden = !value;
      q('.hc-corners').hidden = render.hidden = Boolean(value);
    },
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.destroy();
      root.remove();
    },
  };
}
