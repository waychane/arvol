import styles from './console.css';

import { createDimmer, dimmerHTML, glyph, next, enabled, level } from './dimmer.js';
import { createRoomConsole } from './room-console.js';

// A per-view control surface. The HA adapter is authoritative for state and
// permissions, including which anchors belong to the currently visible room.
export function createConsole(host, actions) {
  if (actions.onGroup) return createRoomConsole(host, actions, styles);
  let { chinese, onSelect, onSend } = actions;
  const tr = (zh, en) => chinese ? zh : en;
  const q = selector => host.querySelector(selector);
  host.innerHTML = `<style>${styles}</style>
    <p class="hc-empty" role="status" hidden></p>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" data-icon="prev">${glyph('m15 5-7 7 7 7')}</button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span></button>
        <button type="button" data-icon="next">${next}</button>
      </div>
      ${dimmerHTML(`<button type="button" class="hc-mainpower">${glyph('M12 2v9m-5-6a9 9 0 1 0 10 0')}</button>`)}
    </section>
    <div class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog"><span></span>${next}</button>
      </div>
      <div class="hc-list"></div>
    </div>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-modal="true" class="hc-tray">
        <header><h2></h2><button type="button" data-icon="close">${glyph('M6 6l12 12M6 18 18 6')}</button></header>
        <div class="hc-tray-list"></div>
      </section>
    </div>`;

  const device = q('.hc-device'), channels = q('.hc-channels'), emptyLabel = q('.hc-empty');
  const { update: setDial, cancel } = createDimmer(host, send, status);
  const title = q('.hc-name'), power = q('.hc-mainpower');
  const open = q('.hc-open'), close = q('[data-icon=close]'), overlay = q('.hc-overlay');
  const prevBtn = q('[data-icon=prev]'), nextBtn = q('[data-icon=next]');
  const list = q('.hc-list'), tray = q('.hc-tray-list');
  const rows = new Map();
  let pendingIds = new Set();
  let lights = [], active, lastFocus, disposed = false;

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
    if (active?.id === id) cancel();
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
    if (!light.available) return tr('不可用', 'Unavailable');
    if (!light.on) return tr('已关', 'Off');
    return light.dimmable ? level(light) + '%' : tr('已开', 'On');
  }

  function update(items, selectedId) {
    if (disposed) return;
    const previousId = active?.id;
    lights = items;
    active = lights.find(item => item.id === selectedId) || lights[0];
    setDial(active, active ? active.name + tr('亮度', ' brightness') : tr('亮度', 'Brightness'));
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
  }

  // The same anchor may control a different device after a reload. A late
  // completion can release only the lock from its original binding set.
  function resetBindings() {
    cancel();
    pendingIds = new Set();
  }

  function setLanguage(nextChinese) {
    chinese = nextChinese;
    const all = tr('全部灯光', 'All lights');
    host.setAttribute('aria-label', tr('灯光调节', 'Light controls'));
    emptyLabel.textContent = tr('尚未绑定灯光', 'No lights linked');
    prevBtn.setAttribute('aria-label', tr('上一盏灯', 'Previous light'));
    nextBtn.setAttribute('aria-label', tr('下一盏灯', 'Next light'));
    close.setAttribute('aria-label', tr('收起', 'Close'));
    open.querySelector('span').textContent = all;
    q('.hc-tray h2').textContent = all;
    q('.hc-tray').setAttribute('aria-label', all);
    update(lights, active?.id);
  }

  setLanguage(chinese);
  return { update, setLanguage, cancel, resetBindings, showList: trigger => openList({ currentTarget: trigger }), destroy() {
    disposed = true;
    cancel();
    closeList(false);
    host.replaceChildren();
    rows.clear();
    lights = [];
    active = null;
  } };
}
