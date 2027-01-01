import styles from './room-console.css';
import { createDimmer, dimmerHTML, glyph, next } from './dimmer.js';

const sun = glyph('M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0');
const power = glyph('M12 2v10m-5-7a9 9 0 1 0 10 0');
const bulb = glyph('M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4');
const grid = glyph('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z');
const back = glyph('m15 5-7 7 7 7');

function stats(lights) {
  const available = lights.filter(light => light.available);
  const on = available.filter(light => light.on);
  const dim = on.filter(light => light.dimmable);
  return {
    total: lights.length, on: on.length, off: available.length - on.length,
    offline: lights.length - available.length, dim,
    percent: dim.length ? Math.round(dim.reduce((sum, light) => sum + light.percent, 0) / dim.length) : 0,
  };
}

// The controller supplies one entry per circuit in each scope. Never add room
// totals to calculate the home total, since a circuit may span several rooms.
export function createRoomConsole(host, { chinese, onSelect, onRoom, onGroup, roomIcon }, baseStyles) {
  const tr = (zh, en) => chinese ? zh : en;
  const allLights = () => tr('全屋灯光', 'All lights');
  const q = selector => host.querySelector(selector);
  host.classList.add('hc-group-control');
  host.innerHTML = `<style>${baseStyles}${styles}</style>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" class="hc-back"></button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span><small></small></button>
        <button type="button" class="hc-undo">${glyph('M3 4v6h6M3 10a9 9 0 1 1 2 8')}</button>
      </div>
      ${dimmerHTML(`<span class="hc-sm-sun">${sun}</span><span class="hc-lg-sun">${sun}</span>`)}
      <div class="hc-power">
        <button type="button" class="hc-power-on">${power}<span></span></button>
        <button type="button" class="hc-power-off">${power}<span></span></button>
      </div>
    </section>
    <section class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog"><span></span>${next}</button>
        <button type="button" class="hc-only" aria-pressed="false"></button>
      </div>
      <div class="hc-list"></div>
    </section>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-modal="true" class="hc-tray">
        <header><h2></h2><button type="button" data-icon="close">${glyph('M6 6l12 12M6 18 18 6')}</button></header>
        <div class="hc-summary"><span></span><button type="button"></button></div>
        <div class="hc-tray-list"></div>
        <div class="hc-actions">
          <button type="button" class="hc-cancel"></button>
          <button type="button" class="hc-confirm"></button>
          <button type="button" class="hc-view-home"></button>
          <button type="button" class="hc-overview-off"></button>
        </div>
      </section>
    </div>
    <div class="hc-toast" hidden><span role="status"></span><button type="button"></button></div>`;

  const title = q('.hc-name'), up = q('.hc-back'), undo = q('.hc-undo');
  const turnOn = q('.hc-power-on'), turnOff = q('.hc-power-off');
  const open = q('.hc-open'), only = q('.hc-only'), list = q('.hc-list');
  const overlay = q('.hc-overlay'), tray = q('.hc-tray-list'), close = q('[data-icon=close]');
  const confirm = q('.hc-confirm'), allOff = q('.hc-overview-off');
  const summary = q('.hc-summary'), drawerUndo = q('.hc-summary button');
  const toast = q('.hc-toast'), toastUndo = q('.hc-toast button');
  const background = [host.parentElement.querySelector('.hc-home'), q('.hc-device'), q('.hc-channels')];
  const dial = createDimmer(host, (_, percent) => change({ ...scope(), action: 'level', percent }, title),
    light => light.status);
  const rooms = () => groups.rooms.filter(r => r.lights.length);
  const scope = () => active ? { id: active.id } : roomId ? { roomId } : {};
  const blocked = () => pending || groups.busy;
  const label = (button, text) => {
    button.title = text;
    button.setAttribute('aria-label', text);
  };

  let groups, roomId, active, room, multipleFloors, lights = [];
  let litOnly = false, disposed = false, pending = false, generation = 0;
  let modal, lastFocus, review, timer;

  function quiet() {
    clearTimeout(timer);
    toast.hidden = true;
  }
  function notify(text, allowUndo) {
    quiet();
    toast.firstElementChild.textContent = text;
    toastUndo.hidden = !allowUndo;
    toast.hidden = false;
    timer = setTimeout(quiet, 4400);
  }
  function dismiss(restore = true) {
    if (!modal) return;
    modal = review = null;
    overlay.hidden = true;
    for (const item of background) if (item) item.inert = false;
    if (restore) lastFocus?.focus({ preventScroll: true });
    lastFocus = null;
  }
  function show(kind, trigger) {
    if (!groups || disposed) return;
    dial.cancel();
    quiet();
    if (!modal) lastFocus = trigger;
    modal = kind;
    overlay.hidden = false;
    for (const item of background) if (item) item.inert = true;
    renderDialog();
    tray.scrollTop = 0;
    close.focus({ preventScroll: true });
  }
  close.onclick = q('.hc-cancel').onclick = () => dismiss();
  overlay.onclick = event => { if (event.target === overlay) dismiss(); };
  overlay.onkeydown = event => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      dismiss();
    } else if (event.key === 'Tab') {
      const buttons = [...overlay.querySelectorAll('button:enabled')].filter(b => b.getClientRects().length);
      if ((event.shiftKey && event.target === close) || (!event.shiftKey && event.target === buttons.at(-1))) {
        event.preventDefault();
        (event.shiftKey ? buttons.at(-1) : close)?.focus();
      }
    }
  };

  function goRoom(id) {
    dismiss();
    dial.cancel();
    onRoom(id);
  }
  up.onclick = () => {
    if (active) onSelect(null);
    else if (roomId) goRoom(null);
    else show('rooms', up);
  };
  title.onclick = () => show('overview', title);
  open.onclick = () => show('list', open);
  only.onclick = () => {
    litOnly = !litOnly;
    list.scrollTop = 0;
    render();
  };
  turnOn.onclick = () => change({ ...scope(), action: 'on' }, turnOn);
  turnOff.onclick = () => change({ ...scope(), action: 'off' }, turnOff);
  undo.onclick = toastUndo.onclick = drawerUndo.onclick = () => change({ action: 'undo' }, undo);
  allOff.onclick = () => change({ action: 'off' }, allOff);
  q('.hc-view-home').onclick = () => goRoom(null);
  confirm.onclick = () => {
    if (review) change({ ...review.intent, confirmed: true }, lastFocus);
  };

  async function change(intent, trigger) {
    if (!groups || blocked() || disposed) return;
    const token = generation;
    const source = modal ? lastFocus : trigger;
    const name = intent.id ? lights.find(l => l.id === intent.id)?.name :
      groups.rooms.find(r => r.id === intent.roomId)?.name;
    dial.cancel();
    quiet();
    pending = true;
    render();
    let result;
    try {
      result = await onGroup(intent);
    } catch {
      result = { failed: 1 };
    } finally {
      if (token === generation) {
        pending = false;
        render();
      }
    }
    if (token !== generation) return;
    if (result?.sharedRooms?.length) {
      review = { intent, name: name || allLights(), others: result.sharedRooms };
      show('confirm', source);
      return;
    }
    if (modal === 'confirm' || trigger === allOff || intent.action === 'undo' || result?.failed) dismiss();
    const { changed = 0, failed = 0, skipped = 0 } = result || {};
    const messages = [];
    if (changed) {
      messages.push(intent.action === 'undo' ? tr('已发送撤销指令', 'Undo requested') :
        tr('已向 ' + changed + ' 盏灯发送指令', 'Sent to ' + changed + (changed === 1 ? ' light' : ' lights')));
    }
    if (failed) messages.push(tr(failed + ' 盏操作失败', failed + ' failed'));
    if (skipped) messages.push(tr('跳过 ' + skipped + ' 盏', skipped + ' skipped'));
    if (!modal) notify(messages.join(tr('，', ', ')) || tr('没有可调整的灯', 'No changes to make'),
      changed && intent.action !== 'undo');
  }

  const status = l => !l.available ? tr('离线', 'Offline') : !l.on ? tr('已关', 'Off') :
    l.dimmable ? l.percent + '%' : tr('已开', 'On');
  const detail = s => (s.total ? tr(s.on + ' / ' + s.total + ' 盏已开', s.on + ' of ' + s.total + ' on') :
    tr('尚未绑定灯光', 'No lights linked')) + (s.offline ? tr('，' + s.offline + ' 盏离线', ', ' + s.offline + ' offline') : '');

  // Keep rows keyed to their original circuit/room across HA state updates.
  // User-provided labels are only inserted via DOM text and attribute setters.
  function drawRows(parent, entries, isRooms, filtered = false, picker = false) {
    const previous = new Map([...parent.children].map(row => [row.dataset.key, row]));
    let count = 0;
    for (const item of entries) {
      const { id, name } = item;
      const s = isRooms ? stats(item.lights) : null;
      const lit = isRooms ? s.on > 0 : item.available && item.on;
      if (filtered && !lit) continue;
      const key = (isRooms ? 'room/' : 'light/') + id;
      let row = previous.get(key);
      if (!row) {
        row = document.createElement('div');
        row.className = 'hc-row';
        row.dataset.key = key;
        row.dataset.id = id;
        row.innerHTML = `<button type="button" class="hc-channel">
          ${isRooms ? roomIcon(item) : bulb}
          <span class="hc-label"><span></span><small></small></span><span class="hc-reading"></span>
          </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`;
      }
      const [choose, toggle] = row.children;
      const current = isRooms ? id === roomId : id === active?.id;
      row.dataset.current = current;
      row.dataset.lit = lit;
      row.querySelector('.hc-label span').textContent = choose.title = name;
      const hint = isRooms ? (s.offline ? tr(s.offline + ' 盏离线', s.offline + ' offline') : '') :
        item.sharedRooms?.length ? tr('与' + item.sharedRooms.join('、') + '共用', 'Shared with ' + item.sharedRooms.join(', ')) :
        item.available && !item.dimmable ? tr('仅开关', 'On/off only') : '';
      row.querySelector('.hc-label small').textContent = hint;
      row.querySelector('.hc-reading').textContent = isRooms ?
        (s.total ? s.on + ' / ' + s.total : tr('未绑定', 'No lights')) : status(item);
      choose.setAttribute('aria-pressed', String(current));
      choose.onclick = () => {
        if (isRooms) goRoom(id || null);
        else {
          dismiss();
          onSelect(id);
        }
      };
      toggle.hidden = picker;
      toggle.disabled = blocked() || (isRooms ? s.total === s.offline : !item.available || item.busy);
      toggle.setAttribute('aria-label', name + (isRooms ? tr('灯光', ' lights') : ''));
      toggle.setAttribute('aria-checked', String(lit));
      toggle.onclick = () => change({ ...(isRooms ? { roomId: id } : { id }), action: lit ? 'off' : 'on' }, toggle);
      if (parent.children[count] !== row) parent.insertBefore(row, parent.children[count] || null);
      previous.delete(key);
      count++;
    }
    for (const row of previous.values()) row.remove();
    if (!count) {
      const empty = document.createElement('p');
      empty.className = 'hc-empty';
      empty.textContent = filtered ? tr('没有亮着的灯', 'No lights are on') : tr('尚未绑定灯光', 'No lights linked');
      parent.append(empty);
    }
  }

  function renderDialog() {
    const picker = modal === 'rooms', overview = modal === 'overview', checking = modal === 'confirm';
    const heading = checking ? tr('这条回路还连着其他房间', 'Shared circuit') :
      picker ? tr('选择房间', 'Choose a room') : overview ? allLights() : room?.name || allLights();
    q('.hc-tray h2').textContent = heading;
    q('.hc-tray').setAttribute('aria-label', heading);
    q('.hc-cancel').hidden = confirm.hidden = !checking;
    q('.hc-view-home').hidden = allOff.hidden = !overview;
    q('.hc-actions').hidden = !checking && !overview;
    summary.hidden = picker || checking;
    if (!summary.hidden) {
      const total = stats(overview ? groups.lights : lights);
      const floors = multipleFloors && (overview || !roomId) ?
        tr('。全屋操作涵盖所有楼层。下方仅列出本层房间。', '. Controls apply to all floors. Rooms shown are on this floor.') : '';
      summary.firstElementChild.textContent = detail(total) + floors;
      allOff.disabled = blocked() || !total.on;
    }
    confirm.disabled = blocked();
    if (checking) {
      const { name, others, intent: { action, percent } } = review;
      const verb = action === 'level' ? tr('调到 ', 'Set to ') + percent + '%' :
        action === 'on' ? tr('开灯', 'Turn on') : tr('关灯', 'Turn off');
      confirm.textContent = verb;
      tray.textContent = tr('调整' + name + '时，' + others.join('、') + '的灯也会一起变化。',
        'Changing ' + name + ' will also affect the lights in ' + others.join(', ') + '.');
    } else {
      if (!tray.children.length) tray.textContent = '';
      const byRoom = picker || overview || !roomId;
      const data = picker ? [{ id: '', name: tr('全屋', 'Home'), lights: groups.lights }, ...groups.rooms] :
        byRoom ? rooms() : lights;
      drawRows(tray, data, byRoom, false, picker);
    }
  }

  function render() {
    if (!groups || disposed) return;
    const s = stats(active ? [active] : lights);
    const name = active?.name || room?.name || allLights();
    const shared = active?.sharedRooms?.length ? tr(' / 共用回路', ' / Shared') : '';
    title.firstElementChild.textContent = name;
    title.lastElementChild.textContent = active ? (room?.name || allLights()) + shared : detail(s);
    label(title, name + tr('，查看全屋灯光', ', show all lights'));
    const goBack = !!(active || roomId);
    up.innerHTML = goBack ? back : grid;
    up.dataset.home = !goBack;
    label(up, goBack ? tr('返回上级', 'Back') : tr('选择房间', 'Choose a room'));
    undo.disabled = toastUndo.disabled = drawerUndo.disabled = blocked() || !groups.canUndo;
    turnOn.disabled = blocked() || !s.off;
    turnOff.disabled = blocked() || !s.on;
    turnOn.lastElementChild.textContent = active ? tr('开灯', 'On') : tr('全开', 'All on');
    turnOff.lastElementChild.textContent = active ? tr('关灯', 'Off') : tr('全关', 'All off');
    only.setAttribute('aria-pressed', String(litOnly));
    only.textContent = litOnly ? tr('显示全部', 'Show all') : tr('只看亮灯', 'Lit only');
    open.firstElementChild.textContent = roomId ? tr('房间灯光', 'Lights') : tr('房间', 'Rooms');
    const brightness = tr('亮度', 'Brightness');
    dial.update({
      id: JSON.stringify([roomId, active?.id, s.dim.map(l => l.id)]),
      available: s.total > s.offline, on: !!s.on, dimmable: !!s.dim.length, busy: blocked(),
      percent: s.percent, mixed: s.dim.some(l => l.percent !== s.percent),
      status: !s.total ? tr('空', 'None') : s.total === s.offline ? tr('离线', 'Offline') :
        s.on ? tr('已开', 'On') : tr('已关', 'Off'),
      caption: !s.dim.length ? '' : active ? brightness : tr('平均亮度', 'Average'),
      adjusting: active ? brightness : tr('统一亮度', 'Set level'),
    }, name + tr('亮度', ' brightness'));
    q('.hc-dimmer').title = !s.dim.length ? tr('请先打开可调光灯具', 'Turn on a dimmable light first') :
      active ? brightness : tr('调节已亮的 ' + s.dim.length + ' 盏可调光灯具', 'Adjust dimmable lights that are on');
    drawRows(list, roomId ? lights : rooms(), !roomId, litOnly);
    if (modal) renderDialog();
  }

  function resetBindings() {
    generation++;
    pending = litOnly = false;
    dial.cancel();
    dismiss(false);
    quiet();
  }
  function update(items, selection, nextGroups, nextRoomId, hasFloors = false) {
    if (disposed) return;
    if (!nextGroups || roomId !== nextRoomId || active?.id !== (selection || undefined)) {
      resetBindings();
      list.scrollTop = 0;
    }
    groups = nextGroups;
    multipleFloors = hasFloors;
    roomId = nextRoomId;
    room = groups?.rooms.find(r => r.id === roomId);
    lights = items;
    active = items.find(l => l.id === selection);
    if (groups) render();
  }
  function setLanguage(nextChinese) {
    chinese = nextChinese;
    quiet();
    host.setAttribute('aria-label', tr('灯光调节', 'Light controls'));
    label(undo, tr('撤销上一次调节', 'Undo the last change'));
    label(close, tr('关闭', 'Close'));
    q('.hc-view-home').textContent = tr('查看全屋', 'View home');
    q('.hc-cancel').textContent = tr('取消', 'Cancel');
    allOff.textContent = tr('全屋关灯', 'Turn all off');
    toastUndo.textContent = drawerUndo.textContent = tr('撤销', 'Undo');
    render();
  }
  setLanguage(chinese);
  return {
    update, setLanguage, resetBindings, cancel: dial.cancel,
    showList: trigger => show('overview', trigger),
    showRooms: trigger => show('rooms', trigger),
    destroy() {
      disposed = true;
      resetBindings();
      host.classList.remove('hc-group-control');
      host.replaceChildren();
    },
  };
}
