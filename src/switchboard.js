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
 bed:'<path d="M7 4h10l2.7 10.5H4.3ZM12 14.5V21m-4.5 0h9m0-6.5V18"/>',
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
  if (/study|office|书房|工作/i.test(text)) return 'work';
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
  const tr = (zh, en) => actions.chinese ? zh : en;
  const root = document.createElement('div');
  root.id = 'hc-switchboard';
  root.lang = tr('zh-CN', 'en');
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
            <button type="button" class="hc-edit">${icon('edit')}${tr('编辑户型', 'Edit floor plan')}</button>
            <button type="button" class="hc-library-btn">${icon('home')}${tr('我的户型', 'My plans')}</button>
            <button type="button" class="hc-progress">${tr('配置进度', 'Setup')}</button>
            <button type="button" class="hc-template">${tr('以南窗为模板', 'Use Southlight')}</button>
            <button type="button" class="hc-show-lights">${tr('全部灯光', 'All lights')}</button>
            <button type="button" class="hc-rail"></button>
          </div>
        </header>
        <section class="hc-field">
          <div class="hc-render"><div class="hc-points"></div></div>
          <div class="hc-corners">
            <button type="button" class="hc-north">${compass()}</button>
            <div class="hc-zoom">
              <button type="button" class="hc-out">${icon('minus')}</button>
              <button type="button" class="hc-in">${icon('plus')}</button>
            </div>
          </div>
          <span class="hc-fallback" hidden>${tr('无法显示三维户型，请检查 WebGL 2 支持。', '3D view unavailable. Check WebGL 2 support.')}</span>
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
  const label = (el, text) => {
    el.setAttribute('aria-label', text);
    el.title = text;
  };
  label(q('.hc-control'), tr('灯光调节', 'Light controls'));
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

  let state = { lights: [] };
  let selection = null;
  let projection = [];
  let azimuth = 0;
  let expanded = false;
  let roomKey;
  let frame;
  let disposed = false;

  const controls = createConsole(q('.hc-control'), {
    chinese: actions.chinese,
    onSelect: selectLight,
    onSend: (id, value) => actions.onSend(id, value ?? undefined),
  });

  function setExpanded(active) {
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
  options.onclick = () => setMenu(false);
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
    const id = plan.value;
    plan.value = state.planId;
    actions.onPlan?.(id);
  };

  function selectLight(id) {
    if (disposed || !state.lights.some(l => l.id === id)) return;
    selection = id;
    refreshLights();
  }

  function refreshLights() {
    const lights = state.lights;
    if (!lights.some(l => l.id === selection)) {
      selection = (lights.find(l => l.available && l.on) || lights.find(l => l.available) || lights[0])?.id ?? null;
    }
    controls.update(lights, selection);
    for (const [id, pin] of pinById) {
      if (!lights.some(l => l.id === id)) { pin.remove(); pinById.delete(id); }
    }
    for (const light of lights) {
      let pin = pinById.get(light.id);
      if (!pin) {
        pin = document.createElement('button');
        pin.className = 'hc-pin';
        pin.type = 'button';
        pin.hidden = true;
        pin.append(document.createElement('i'));
        pin.onclick = () => selectLight(light.id);
        pins.append(pin);
        pinById.set(light.id, pin);
      }
      label(pin, light.name);
      pin.dataset.lit = String(light.on && light.available);
      pin.setAttribute('aria-pressed', String(light.id === selection));
    }
    project(projection, azimuth);
  }

  // Skip crowded markers instead of placing a button over a different fixture.
  // All lights remain accessible from the list at any zoom.
  function project(points, degrees) {
    if (disposed) return;
    projection = points;
    azimuth = degrees;
    rose.setAttribute('transform', `rotate(${-degrees} 24 24)`);
    if (!pinById.size || !render.clientWidth) return;
    const width = render.clientWidth, height = render.clientHeight;
    // The 3D surface can extend under a system rail. Keep touch targets
    // inside the same usable column as the header and room strip.
    const bounds = render.getBoundingClientRect();
    const nav = rooms.parentElement.getBoundingClientRect();
    const minX = Math.max(22, nav.left - bounds.left);
    const maxX = Math.min(width - 22, nav.right - bounds.left);
    const byId = new Map(points.map(p => [p.id, p]));
    const placed = [];
    const ordered = [selection, ...pinById.keys()];
    for (const id of new Set(ordered)) {
      const pin = pinById.get(id);
      if (!pin) continue;
      const point = byId.get(id);
      const x = point?.x * width, y = point?.y * height;
      pin.hidden = !(x >= minX && x <= maxX && y >= 22 && y <= height - 22) ||
        placed.some(p => Math.abs(p.x - x) < 43 && Math.abs(p.y - y) < 43);
      if (!pin.hidden) {
        placed.push({ x, y });
        pin.style.left = x + 'px';
        pin.style.top = y + 'px';
      }
    }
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
    frame = requestAnimationFrame(revealRoom);
  });
  observer.observe(rooms);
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
    if (state.planId !== next.planId) controls.resetBindings();
    if (state.planId !== next.planId || state.floorId !== next.floorId) {
      selection = null;
      controls.update([], null);
    }
    state = next;
    product.classList.toggle('hc-empty-plan', !state.lights.length);
    expand.hidden = !actions.onExpand || !state.lights.length;
    q('.hc-show-lights').hidden = !state.lights.length;
    const dark = state.theme === 'night';
    root.dataset.theme = state.theme;
    root.classList.toggle('dark', dark);
    q('.hc-title h2').textContent = state.title;
    q('.hc-title h2').title = state.title;
    q('.hc-status').textContent = state.status || '';
    q('.hc-hint').textContent = state.hint || '';
    q('.hc-edit').hidden = !state.canEdit;
    q('.hc-rail').hidden = !actions.onRail;
    q('.hc-rail').textContent = state.safeCanvas ? tr('切换到全宽画布', 'Use full width') : tr('切换到安全区画布', 'Use inset canvas');
    q('.hc-library-btn').hidden = !actions.onLibrary;
    q('.hc-progress').hidden = !actions.onGuide || !state.saved;
    q('.hc-template').hidden = !actions.onTemplate || state.saved;
    more.classList.toggle('hc-lights-only', !actions.onLibrary && !state.canEdit);
    more.hidden = !actions.onLibrary && !state.canEdit && !state.lights.length;
    q('.hc-theme').innerHTML = icon(dark ? 'day' : 'moon');
    label(q('.hc-theme'), dark ? tr('浅色外观', 'Light theme') : tr('深色外观', 'Dark theme'));
    for (const el of root.querySelectorAll('[data-view]')) el.setAttribute('aria-pressed', String(state.view === el.dataset.view));
    setExpanded(state.expanded);
    setOptions(plan, state.plans || [], state.planId);
    setOptions(floor, state.floors, state.floorId);
    const list = [null, ...state.rooms];
    const key = JSON.stringify(list.map(r => [r?.id, r?.name, r?.type]));
    if (key !== roomKey) {
      roomKey = key;
      rooms.replaceChildren(...list.map(r => {
        const button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = icon(roomIcon(r));
        const title = r ? r.name || r.id : tr('全部', 'All');
        const name = document.createElement('span');
        name.textContent = title;
        button.title = title;
        button.append(name);
        button.onclick = () => actions.onRoom(r?.id ?? null);
        return button;
      }));
    }
    for (const [i, button] of Array.from(rooms.children).entries()) {
      button.setAttribute('aria-pressed', String((list[i]?.id ?? null) === (state.roomId ?? null)));
    }
    revealRoom();
    refreshLights();
  }

  return {
    canvas, update, project, selectLight, setExpanded, cancelAdjustment: controls.cancel, resetBindings: controls.resetBindings,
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
