import styles from './console.css';

const glyph = d => `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const next = glyph('m9 5 7 7-7 7');
const ticks = Array.from({length: 81}, (_, i) =>
  `<path transform="rotate(${-140 + 3.5 * i} 125 125)" d="M125 6v${i % 8 ? 8 : 15}" stroke-width="${i % 8 ? 1.2 : 2}" stroke-linecap="round"/>`
).join('');

function polar(e, dial) {
  const box = dial.getBoundingClientRect();
  const x = e.clientX - box.left - box.width / 2;
  const y = e.clientY - box.top - box.height / 2;
  return { angle: Math.atan2(x, -y) * 180 / Math.PI, radius: Math.hypot(x, y) / box.width };
}

const level = light => light?.on ? Math.max(1, Math.min(100, Math.round(light.percent) || 1)) : 0;
const enabled = light => !!light?.available && !light.busy;

// A per-view control surface. The HA adapter is authoritative for state and
// permissions, including which anchors belong to the currently visible room.
export function createConsole(host, { chinese, onSelect, onSend }) {
  const tr = (zh, en) => chinese ? zh : en;
  const all = tr('全部灯光', 'All lights');
  const empty = tr('尚未绑定灯光', 'No lights linked');
  const off = tr('已关', 'Off');
  const unavailable = tr('不可用', 'Unavailable');
  const q = selector => host.querySelector(selector);
  host.setAttribute('aria-label', tr('灯光调节', 'Light controls'));
  host.innerHTML = `<style>${styles}</style>
    <p class="hc-empty" role="status" hidden>${empty}</p>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" data-icon="prev" aria-label="${tr('上一盏灯','Previous light')}">${glyph('m15 5-7 7 7 7')}</button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span></button>
        <button type="button" data-icon="next" aria-label="${tr('下一盏灯','Next light')}">${next}</button>
      </div>
      <div class="hc-dimmer">
        <svg class="hc-scale" aria-hidden="true" viewBox="0 0 250 250">${ticks}</svg>
        <div class="hc-dial" aria-hidden="true">
          <div class="hc-grip"></div>
          <div class="hc-face">
            <div class="hc-needle"><i></i></div>
            <div class="hc-measure"><span></span><small>%</small></div>
          </div>
        </div>
        <input class="hc-range" type="range" min="1" max="100" step="1" aria-label="${tr('亮度','Brightness')}">
        <button type="button" class="hc-mainpower">${glyph('M12 2v9m-5-6a9 9 0 1 0 10 0')}</button>
      </div>
    </section>
    <div class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog">${all}${next}</button>
      </div>
      <div class="hc-list"></div>
    </div>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-label="${all}" aria-modal="true" class="hc-tray">
        <header><h2>${all}</h2><button type="button" data-icon="close" aria-label="${tr('收起','Close')}">${glyph('M6 6l12 12M6 18 18 6')}</button></header>
        <div class="hc-tray-list"></div>
      </section>
    </div>`;

  const device = q('.hc-device'), channels = q('.hc-channels'), emptyLabel = q('.hc-empty');
  const dial = q('.hc-range'), dimmer = q('.hc-dimmer'), marks = q('.hc-scale').children;
  const title = q('.hc-name'), power = q('.hc-mainpower'), meter = q('.hc-measure');
  const open = q('.hc-open'), close = q('[data-icon=close]'), overlay = q('.hc-overlay');
  const prevBtn = q('[data-icon=prev]'), nextBtn = q('[data-icon=next]');
  const list = q('.hc-list'), tray = q('.hc-tray-list');
  const rows = new Map();
  let pendingIds = new Set();
  let lights = [], active, gesture, lastFocus, disposed = false;

  function closeList(restore = true) {
    if (overlay.hidden) return;
    overlay.hidden = true;
    title.setAttribute('aria-expanded', 'false');
    open.setAttribute('aria-expanded', 'false');
    if (restore) lastFocus?.focus({ preventScroll: true });
    lastFocus = null;
  }
  function openList(e) {
    if (!active) return;
    cancel();
    lastFocus = e.currentTarget;
    overlay.hidden = false;
    title.setAttribute('aria-expanded', 'true');
    open.setAttribute('aria-expanded', 'true');
    close.focus({ preventScroll: true });
    tray.scrollTop = 0;
  }
  overlay.onclick = e => { if (e.target === overlay) closeList(); };
  overlay.onkeydown = e => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      closeList();
    } else if (e.key === 'Tab') {
      const buttons = overlay.querySelectorAll('button:enabled');
      const end = buttons[buttons.length - 1];
      if ((e.shiftKey && e.target === close) || (!e.shiftKey && e.target === end)) {
        e.preventDefault();
        (e.shiftKey ? end : close).focus();
      }
    }
  };
  open.onclick = title.onclick = openList;
  close.onclick = () => closeList();

  function select(id) {
    cancel();
    closeList();
    onSelect(id);
  }
  function step(n) {
    if (lights.length > 1) select(lights[(lights.indexOf(active) + n + lights.length) % lights.length].id);
  }
  async function send(id, percent) {
    if (disposed || pendingIds.has(id) || !enabled(lights.find(item => item.id === id))) return;
    if (gesture?.id === id) cancel();
    const pending = pendingIds;
    pending.add(id);
    try {
      await onSend(id, percent);
    } finally {
      pending.delete(id);
    }
  }
  prevBtn.onclick = () => step(-1);
  nextBtn.onclick = () => step(1);
  power.onclick = () => { if (active) send(active.id, null); };

  function makeRow(id, parent) {
    const row = document.createElement('div');
    row.className = 'hc-row';
    row.dataset.id = id;
    row.innerHTML = `<button type="button" class="hc-channel">
      ${glyph('M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4')}
      <span class="hc-label"></span><span class="hc-reading"></span>
    </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`;
    const [choose, toggle] = row.children;
    choose.onclick = () => select(id);
    toggle.onclick = () => send(id, null);
    parent.append(row);
    return { row, choose, toggle, label: row.querySelector('.hc-label'), reading: row.querySelector('.hc-reading') };
  }

  function status(light) {
    if (!light.available) return unavailable;
    if (!light.on) return off;
    return light.dimmable ? level(light) + '%' : tr('已开', 'On');
  }

  function paint(value) {
    const numeric = active.available && active.dimmable;
    const text = numeric ? String(value) : status(active);
    meter.firstElementChild.textContent = text;
    meter.lastElementChild.hidden = !numeric;
    meter.classList.toggle('hc-text', !numeric);
    dial.value = String(value || 1);
    dial.setAttribute('aria-valuetext', numeric && value ? value + '%' : status(active));
    dimmer.style.setProperty('--sweep', (-140 + 2.8 * value) + 'deg');
    dimmer.dataset.numeric = numeric;
    for (let i = 0; i < marks.length; ++i) {
      marks[i].setAttribute('stroke', active.available && value && i <= 0.8 * value
        ? 'var(--signal)' : i % 8 ? 'var(--stroke)' : 'var(--secondary-ink)');
    }
  }

  // Follow the rim by angle, or drag the center vertically/horizontally.
  // Keep this preview local to the dial until a single pointer-up commit.
  function cancel() {
    const old = gesture;
    gesture = null;
    if (old?.pointer != null && dial.hasPointerCapture(old.pointer)) dial.releasePointerCapture(old.pointer);
    if (old && active) paint(level(active));
  }
  function commit() {
    const pending = gesture;
    gesture = null;
    if (!pending || pending.id !== active?.id || !enabled(active) || !active.dimmable) return;
    if (pending.value > 0 && pending.value !== pending.start) send(active.id, pending.value);
    if (!disposed && active) paint(level(active));
  }
  function slide(e) {
    if (e.pointerId !== gesture?.pointer) return;
    let value;
    if (gesture.linear) {
      const delta = e.clientX - gesture.x - e.clientY + gesture.y;
      if (!gesture.moved && Math.abs(delta) < 3) return;
      gesture.moved = true;
      value = gesture.start + delta * 0.62;
    } else {
      let { angle, radius } = polar(e, dial);
      if (radius < 0.13) return;
      if (angle - gesture.angle > 180) angle -= 360;
      if (angle - gesture.angle < -180) angle += 360;
      gesture.angle = Math.max(-145, Math.min(145, angle));
      value = (gesture.angle + 140) / 2.8;
    }
    gesture.value = Math.max(1, Math.min(100, Math.round(value)));
    paint(gesture.value);
  }
  dial.onpointerdown = e => {
    if (e.button !== 0 || gesture || dial.disabled || !active) return;
    e.preventDefault();
    dial.setPointerCapture(e.pointerId);
    const { angle, radius } = polar(e, dial);
    gesture = { id: active.id, pointer: e.pointerId, linear: radius < 0.32, angle,
      x: e.clientX, y: e.clientY, value: level(active), start: level(active) };
    if (!gesture.linear) slide(e);
  };
  dial.onpointermove = slide;
  dial.onpointerup = e => { if (gesture?.pointer === e.pointerId) commit(); };
  dial.onpointercancel = dial.onlostpointercapture = e => {
    if (gesture?.pointer === e.pointerId) cancel();
  };
  dial.oninput = () => {
    if (gesture?.pointer != null || dial.disabled || !active) return;
    gesture = { id: active.id, start: level(active), value: dial.valueAsNumber };
    paint(gesture.value);
  };
  dial.onchange = () => { if (gesture?.pointer == null) commit(); };
  dial.onblur = () => { if (gesture?.pointer == null) cancel(); };

  function update(items, selectedId) {
    if (disposed) return;
    const previousId = active?.id;
    lights = items;
    active = lights.find(item => item.id === selectedId) || lights[0];
    if (!enabled(active) || !active.dimmable || gesture?.id !== active.id) cancel();
    emptyLabel.hidden = !!active;
    device.hidden = channels.hidden = !active;
    if (!active) closeList(false);

    // Reuse DOM across state changes so focus and scroll positions survive.
    const ids = new Set(lights.map(light => light.id));
    for (const [id, refs] of rows) {
      if (ids.has(id)) continue;
      for (const { row } of refs) row.remove();
      rows.delete(id);
    }
    if (!active) return;
    lights.forEach((light, index) => {
      const { id, name } = light;
      if (!rows.has(id)) rows.set(id, [makeRow(id, list), makeRow(id, tray)]);
      for (const { row, choose, toggle, label, reading } of rows.get(id)) {
        const parent = row.parentNode;
        if (parent.children[index] !== row) parent.insertBefore(row, parent.children[index]);
        row.dataset.current = light === active;
        label.textContent = name;
        choose.title = name;
        choose.setAttribute('aria-pressed', String(light === active));
        reading.textContent = status(light);
        toggle.setAttribute('aria-label', name);
        toggle.setAttribute('aria-checked', String(!!light.on));
        toggle.disabled = !enabled(light);
      }
    });
    if (active.id !== previousId && list.clientHeight) {
      const bounds = list.getBoundingClientRect();
      const selected = rows.get(active.id)[0].row.getBoundingClientRect();
      if (selected.top < bounds.top) list.scrollTop += selected.top - bounds.top;
      else if (selected.bottom > bounds.bottom) list.scrollTop += selected.bottom - bounds.bottom;
    }
    title.firstElementChild.textContent = title.title = active.name;
    title.setAttribute('aria-label', active.name + tr('，查看全部灯光', ', show all lights'));
    prevBtn.disabled = nextBtn.disabled = lights.length < 2;
    power.disabled = !enabled(active);
    power.setAttribute('aria-pressed', String(!!active.on));
    power.setAttribute('aria-label', tr('开关 ', 'Power ') + active.name);
    dial.disabled = !enabled(active) || !active.dimmable;
    dial.setAttribute('aria-label', active.name + tr('亮度', ' brightness'));
    if (!gesture) paint(level(active));
  }

  // The same anchor may control a different device after a reload. A late
  // completion can release only the lock from its original binding set.
  function resetBindings() {
    cancel();
    pendingIds = new Set();
  }

  update([], null);
  return { update, cancel, resetBindings, showList: trigger => openList({ currentTarget: trigger }), destroy() {
    disposed = true;
    cancel();
    closeList(false);
    host.replaceChildren();
    rows.clear();
    lights = [];
    active = null;
  } };
}
