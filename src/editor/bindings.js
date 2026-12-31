import { online, identifyTarget, reviewLinks, reviewWarnings, sameLinks, suggestions } from './binding-review.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const index = (items, key = 'id') => new Map(items.map(item => [item[key], item]));
const entries = fields => Object.fromEntries([...fields].filter(([, el]) => el.value).map(([id, el]) => [id, el.value]));
const label = (item, fallback) => item?.name || fallback;

function uniqueNames(items, title) {
  const names = new Map(), counts = new Map();
  for (const [id] of items) {
    const name = title(id);
    names.set(id, name);
    counts.set(name, (counts.get(name) || 0) + 1);
  }
  return id => counts.get(names.get(id)) > 1 ? `${names.get(id)} (${id})` : names.get(id) || id;
}

function makeFields(section, items, options, saved, attribute, title, empty, choose) {
  const fields = new Map();
  const template = document.createElement('select');
  template.className = 'ctrl';
  template.add(new Option(empty, ''));
  for (const [id, option] of options) template.add(new Option(choose(option, id), id));
  for (const [id] of items) {
    const row = document.createElement('label');
    row.className = 'link-row';
    const select = template.cloneNode(true);
    select.setAttribute(attribute, id);
    const current = Object.hasOwn(saved, id) ? saved[id] : '';
    if (current && !options.has(current)) select.add(new Option(current, current));
    select.value = current;
    const name = document.createElement('b');
    name.textContent = title(id);
    row.append(name, select, document.createElement('small'));
    section.append(row);
    fields.set(id, select);
  }
  return fields;
}

export function renderBindings(h, body) {
  const tr = h._tr.bind(h);
  const planId = h._activePlanId;
  if (!planId) {
    body.innerHTML = `<div class="tab-intro">${tr('请先保存户型，再绑定灯具。', 'Save your plan before linking lights.')}</div>`;
    return;
  }
  const plan = h._controller.plan;
  const floors = plan.floors || [];
  const rooms = index(floors.flatMap(f => f.rooms || []));
  const anchors = index(floors.flatMap(f => (f.deviceAnchors || []).filter(a => a.kind === 'light')));
  const areas = index(h._haContext.areas || [], 'area_id');
  const entities = index((h._haContext.entities || []).filter(e => ['light', 'switch'].includes(e.domain)), 'entity_id');
  const before = { areaBindings: { ...h._areaBindings }, entityBindings: { ...h._bindings } };
  const touched = { anchors: new Set(), rooms: new Set() };
  const reasons = new Map();
  const roomName = uniqueNames(rooms, id => label(rooms.get(id), id));
  const areaName = uniqueNames(areas, id => label(areas.get(id), id));
  const anchorName = uniqueNames(anchors, id => {
    const anchor = anchors.get(id);
    const name = label(anchor, id);
    const room = roomName(anchor?.roomId);
    return room && !name.startsWith(room) ? `${room} / ${name}` : name;
  });
  const deviceName = (e, id) => e?.name && e.name !== id ? `${e.name}  (${id})` : id;
  const names = { area: roomName, light: anchorName };
  const q = selector => body.querySelector(selector);
  body.innerHTML = `
    <section class="card link-tools">
      <h3>${tr('灯光绑定', 'Light links')}<span id="linkCount"></span></h3>
      <button class="btn primary" id="openLightMap">${tr('图上编辑灯位', 'Edit on map')}</button>
      <div class="link-actions">
        <button class="btn" id="suggestBtn">${tr('自动匹配', 'Suggest')}</button>
        <button class="btn" id="identifyLights">${tr('逐灯识别', 'Identify')}</button>
        <button class="btn primary" id="saveBindBtn">${tr('核对修改', 'Review')}</button>
      </div>
      <small id="linkStatus" role="status"></small>
    </section>
    <section class="card link-list" id="linkLights"><h3>${tr('灯位与设备', 'Lights and devices')}</h3>
      ${anchors.size ? '' : `<small>${tr('还没有灯位。请先在户型中添加灯位。', 'Add light positions to your plan first.')}</small>`}
    </section>
    <section class="card link-list" id="linkRooms"><h3>${tr('房间与区域', 'Rooms and areas')}</h3></section>`;
  q('#openLightMap').onclick = () => h._openLightMap();
  const review = q('#saveBindBtn'), suggest = q('#suggestBtn'), identify = q('#identifyLights');
  const lights = makeFields(q('#linkLights'), anchors, entities, before.entityBindings, 'data-entity-anchor',
    anchorName, tr('未绑定', 'Not linked'), (e, id) => (online(e, h._hass.states) ? '' : tr('离线 / ', 'Offline / ')) + deviceName(e, id));
  const roomFields = makeFields(q('#linkRooms'), rooms, areas, before.areaBindings, 'data-area-room',
    roomName, tr('未分配区域', 'No area'), (_, id) => areaName(id));
  const read = () => ({ areaBindings: entries(roomFields), entityBindings: entries(lights) });
  const context = () => ({ rooms, anchors, areas, entities, states: h._hass.states });
  const current = () => review.isConnected && h._controller?.plan === plan && h._activePlanId === planId &&
    h._mode === 'edit' && h._tab === 'bindings' && !h._screenName && h._isAdmin();
  const ready = () => current() && h._online && !h._loadError && !h._committing && !h._loadingSeq &&
    !h._remoteChanged && !h._bindingsPending;
  const stale = () => h._toast(tr('请先同步户型和设备，再重试。', 'Sync plans and devices before trying again.'));
  const warningText = ({ warn, shared = [] }) => warn.map(code => ({
    offline: tr('设备不可用', 'Device unavailable'),
    shared: tr(`与${shared.map(id => `「${anchorName(id)}」`).join('、')}共用同一设备`, 'Shares a device with ' + shared.map(anchorName).join(', ')),
    otherArea: tr('设备在另一个区域', 'Device is in a different area'),
    switch: tr('请确认这个开关只控制照明', 'Check that this switch controls lighting only'),
    special: tr('请核对设备用途和控制范围', 'Check the device and what it controls'),
    legacy: tr('这是旧灯位，请确认仍在使用', 'Check that this older position is still in use'),
  })[code]).join(tr('。', '. '));
  function refresh(message) {
    const links = read();
    const { changes, warnings, blocked } = reviewLinks(before, links, context());
    h._formDirty = changes.length > 0;
    review.disabled = !h._formDirty;
    const count = Object.keys(links.entityBindings).length;
    q('#linkCount').textContent = tr(`已选 ${count} / ${anchors.size}`, `${count} / ${anchors.size} selected`);
    q('#linkStatus').textContent = blocked ? tr('新选的设备或区域不可用，请重新选择。', 'A new selection is unavailable. Choose another.')
      : message || (changes.length ? tr(`${changes.length} 项修改尚未保存。`, `Unsaved changes: ${changes.length}`)
        : tr('自动匹配只填空位。同名灯具可逐个识别。', 'Suggestions fill empty fields. Identify similar lights one at a time.'));
    for (const [id, el] of lights) {
      const reason = reasons.get(id);
      const note = el.nextElementSibling;
      note.classList.toggle('link-warning', warnings.has(id));
      note.textContent = warnings.has(id) ? warningText(warnings.get(id))
        : reason === 'name_area' ? tr('名称和区域相符', 'Name and area match')
        : reason === 'name_only' ? tr('仅名称相符，请核对位置', 'Name only. Check the location.') : '';
    }
    for (const [id, el] of roomFields) {
      el.nextElementSibling.textContent = el.value && !areas.has(el.value) ? tr('区域不可用', 'Area unavailable') : '';
    }
    h._updateSyncNotice();
  }
  for (const [id, el] of roomFields) el.onchange = () => {
    touched.rooms.add(id);
    for (const [aid, anchor] of anchors) if (anchor.roomId === id) reasons.delete(aid);
    refresh();
  };
  for (const [id, el] of lights) el.onchange = () => {
    touched.anchors.add(id);
    reasons.delete(id);
    refresh();
  };
  refresh();
  suggest.onclick = async () => {
    if (!ready()) return stale();
    suggest.disabled = true;
    try {
      if (!await h._flushDraft() || !ready()) return;
      const result = await h._hass.callWS({ type: 'house_control/bindings/suggest', plan_id: planId, area_bindings: read().areaBindings });
      if (!ready() || !h.shadowRoot.getElementById('modalBackdrop').hidden) return;
      const fills = suggestions(result, { ...context(), links: read(), touched });
      for (const [id, area] of fills.rooms) roomFields.get(id).value = area;
      for (const [id, { entityId, reason }] of fills.anchors) {
        lights.get(id).value = entityId;
        reasons.set(id, reason);
      }
      const n = fills.anchors.size, m = fills.rooms.size;
      refresh(n + m ? tr(`已填入 ${n} 个灯位、${m} 个区域，请核对。`, `Suggested lights: ${n}. Areas: ${m}. Review before saving.`)
        : tr('没有找到能确定的匹配项。可逐灯识别或手动选择。', 'No clear matches. Identify lights or select them manually.'));
    } catch {
      if (current()) h._toast(tr('匹配失败，请稍后重试。', 'Could not load suggestions. Try again.'));
    } finally {
      suggest.disabled = false;
    }
  };
  identify.disabled = !anchors.size || ![...entities.values()].some(e => e.domain === 'light');
  identify.onclick = () => {
    if (!ready()) return stale();
    showIdentify(h, { tr, entities, areas, lights, anchorName, deviceName, ready, stale });
  };
  review.onclick = async () => {
    if (!ready()) return stale();
    if (!await h._flushDraft() || !ready()) return;
    const after = read();
    const result = reviewLinks(before, after, context());
    if (!result.changes.length || result.blocked) return refresh();
    const revision = h._serverRevision;
    showReview(h, { tr, ...result, names, areaName, entities, deviceName, warningText, reasons }, async () => {
      if (!ready() || h._serverRevision !== revision) return stale();
      if (reviewLinks(before, after, context()).blocked) return refresh();
      await saveLinks(h, { planId, revision, before, after, current, tr });
    });
  };
}

function showReview(h, { tr, changes, names, areaName, entities, deviceName, warnings, warningText, reasons }, commit) {
  const group = (type, title) => {
    const rows = changes.filter(change => change.kind === type);
    if (!rows.length) return '';
    const display = id => type === 'light' ? deviceName(entities.get(id), id) : areaName(id);
    return `<section><h3>${title}</h3>${rows.map(({ id, from, to }) => `
      <div class="link-diff">
        <b>${esc(names[type](id))}</b>
        <div>${from ? `<del>${esc(display(from))}</del>` : ''}
        <span>${to ? esc(display(to)) : tr('解除绑定', 'Unlink')}</span></div>
        ${type === 'light' && reasons.get(id) === 'name_only' ? `<small>${tr('仅名称相符，请核对位置', 'Name only. Check the location.')}</small>` : ''}
      </div>`).join('')}</section>`;
  };
  const flagged = reviewWarnings(warnings);
  const describe = ({ ids, warn }) => {
    const titles = ids.map(names.light);
    if (warn.includes('shared')) {
      return tr(`${titles.map(t => `「${t}」`).join('、')}选了同一台设备。`, `${titles.join(', ')} will control the same device.`);
    }
    return tr(`「${titles[0]}」${warningText({ warn })}。`, `${titles[0]} — ${warningText({ warn })}.`);
  };
  const modal = h._openModal(`
    <div class="modal-head"><h2>${tr('核对绑定', 'Review links')}</h2></div>
    <div class="modal-body link-dialog">
      <small>${tr('保存后，工作台和已发布的卡片会立即使用新绑定。灯光状态不变。', 'Studio and published cards will use these links immediately. Saving leaves lights as they are.')}</small>
      ${flagged.length ? `<section class="link-alert">
        ${flagged.map(warning => `<div>${esc(describe(warning))}</div>`).join('')}
        <label><input id="ackBindings" type="checkbox">${tr('我已核对，保留这些选择', 'I’ve checked these links and want to keep them.')}</label>
      </section>` : ''}
      ${group('light', tr('灯位与设备', 'Lights and devices'))}
      ${group('area', tr('房间与区域', 'Rooms and areas'))}
    </div>
    <div class="modal-foot">
      <button class="btn subtle" data-modal-close>${tr('返回修改', 'Back')}</button>
      <button id="confirmBindings" class="btn primary" ${flagged.length ? 'disabled' : ''}>${tr('保存绑定', 'Save links')}</button>
    </div>`);
  const ack = modal.querySelector('#ackBindings');
  const confirm = modal.querySelector('#confirmBindings');
  if (ack) ack.onchange = () => { confirm.disabled = !ack.checked; };
  modal.querySelector('[data-modal-close]').focus();
  confirm.onclick = async () => {
    if (!confirm.isConnected || (ack && !ack.checked)) return;
    confirm.disabled = true;
    h._closeModal();
    await commit();
  };
}

async function saveLinks(h, { planId, revision, before, after, current, tr }) {
  const shell = h.shadowRoot.getElementById('appShell');
  h._committing = true;
  shell.inert = true;
  try {
    const saved = await h._hass.callWS({
      type: 'house_control/bindings/save', plan_id: planId, expected_revision: revision,
      expected_area_bindings: before.areaBindings, expected_entity_bindings: before.entityBindings,
      area_bindings: after.areaBindings, entity_bindings: after.entityBindings,
    });
    if (!current()) return;
    if (!sameLinks(saved?.areaBindings, after.areaBindings) || !sameLinks(saved?.entityBindings, after.entityBindings)) {
      throw new Error('Unexpected binding snapshot');
    }
    h._areaBindings = saved.areaBindings;
    h._bindings = saved.entityBindings;
    h._hasStaleBindings = saved.hasStaleBindings === true;
    h._formDirty = false;
    h._remoteChanged = false;
    h._bindingsPending = null;
    h._rebuildLightState();
    h._updateSyncNotice();
    h._toast(tr('已保存绑定', 'Links saved'));
  } catch (error) {
    if (current()) {
      h._remoteChanged = error?.code === 'REVISION_CONFLICT';
      h._invalidateBindings();
      h._updateSyncNotice();
      h._toast(error?.code === 'REVISION_CONFLICT'
        ? tr('绑定已在别处修改，请同步后再核对。', 'Links changed elsewhere. Sync and review again.')
        : error?.code === 'invalid_input'
        ? tr('设备或区域已不可用，未保存。请重新载入。', 'A device or area is unavailable. Reload before trying again.')
        : tr('无法确认保存结果，请检查设备并重新同步。', 'Could not verify the save. Check devices and sync again.'));
    }
    return;
  } finally {
    shell.inert = !!h._screenName;
    h._committing = false;
  }
  await h._flow('guide', planId);
}

function showIdentify(h, { tr, entities, areas, lights, anchorName, deviceName, ready, stale }) {
  const used = new Set([...lights.values()].map(el => el.value));
  const rank = e => (used.has(e.entity_id) ? 4 : 0) + (identifyTarget(e, h._hass.states) ? 0 : online(e, h._hass.states) ? 1 : 2);
  const options = [...entities.values()].filter(e => e.domain === 'light')
    .sort((a, b) => rank(a) - rank(b) || a.entity_id.localeCompare(b.entity_id, 'en', { numeric: true }));
  const modal = h._openModal(`
    <div class="modal-head"><h2>${tr('逐灯识别', 'Identify lights')}</h2><small id="deviceNumber"></small></div>
    <div class="modal-body link-dialog">
      <label>${tr('选择灯具', 'Choose a light')}<select class="ctrl" id="identifyDevice"></select></label>
      <small id="deviceInfo"></small>
      <div class="link-actions">
        <button class="btn" id="prevDevice">${tr('上一盏', 'Previous')}</button>
        <button class="btn" id="identifyOnce">${tr('识别这盏灯', 'Identify')}</button>
        <button class="btn" id="nextDevice">${tr('下一盏', 'Next')}</button>
      </div>
      <small role="status" id="identifyStatus"></small>
      <div class="link-alert" id="verifyDevice" hidden>
        <div></div>
        <button class="btn primary" id="confirmIdentify">${tr('确认识别一次', 'Confirm once')}</button>
      </div>
      <label>${tr('它在哪个灯位？', 'Where is this light?')}<select class="ctrl" id="identifyAnchor"></select></label>
      <small>${tr('选好灯位后，回到绑定页统一核对和保存。', 'Review and save your selection back in the links panel.')}</small>
    </div>
    <div class="modal-foot link-footer">
      <button class="btn subtle" data-modal-close>${tr('返回', 'Back')}</button>
      <button id="useAndNext" class="btn subtle" disabled>${tr('填入并继续', 'Use & next')}</button>
      <button id="useIdentified" class="btn primary" disabled>${tr('填入灯位', 'Use light')}</button>
    </div>`);
  const q = id => modal.querySelector('#' + id);
  const device = q('identifyDevice'), position = q('identifyAnchor'), use = q('useIdentified');
  const once = q('identifyOnce'), check = q('verifyDevice'), confirm = q('confirmIdentify');
  const status = q('identifyStatus'), prev = q('prevDevice'), next = q('nextDevice');
  const advance = q('useAndNext');
  const populate = () => {
    device.replaceChildren();
    for (const e of options) {
      const name = deviceName(e, e.entity_id);
      device.add(new Option(used.has(e.entity_id) ? tr('已选 / ', 'Selected / ') + name : name, e.entity_id));
    }
    position.replaceChildren(new Option(tr('选择灯位', 'Choose a position'), ''));
    for (const [id, el] of lights) position.add(new Option(anchorName(id) + (el.value ? tr('（已选）', ' (selected)') : ''), id));
  };
  populate();
  const connection = h._hass.connection;
  const live = () => device.isConnected && ready() && connection === h._hass.connection;
  let pending = false;
  const syncButtons = () => {
    prev.disabled = pending || device.selectedIndex === 0;
    next.disabled = pending || device.selectedIndex === options.length - 1;
    const entity = entities.get(device.value);
    once.disabled = pending || !identifyTarget(entity, h._hass.states);
    use.disabled = pending || !position.value || !online(entity, h._hass.states);
    advance.disabled = use.disabled || next.disabled;
  };
  const update = () => {
    const entity = entities.get(device.value);
    check.hidden = true;
    confirm.onclick = null;
    position.value = '';
    syncButtons();
    q('deviceNumber').textContent = `${device.selectedIndex + 1} / ${options.length}`;
    q('deviceInfo').textContent = `${label(areas.get(entity.area_id), tr('未分配区域', 'No area'))} / ${entity.entity_id}`;
    status.textContent = !online(entity, h._hass.states) ? tr('灯具离线，请选择其他灯具。', 'This light is offline. Choose another.')
      : once.disabled ? tr('设备没有可用的识别按钮。请核对实体 ID 后手动选择灯位。', 'No Identify button available. Check the entity ID and select a position manually.')
      : tr('请在家中操作，观察哪盏灯响应。', 'Use this at home where you can see which light responds.');
  };
  prev.onclick = () => { device.selectedIndex--; update(); };
  next.onclick = () => { device.selectedIndex++; update(); };
  device.onchange = update;
  position.onchange = () => {
    syncButtons();
    check.hidden = true;
  };
  once.onclick = () => {
    if (!live()) return stale();
    const selected = entities.get(device.value);
    const target = identifyTarget(selected, h._hass.states);
    if (!target || pending) return update();
    check.firstElementChild.textContent = tr(`将向 ${selected.entity_id} 发送一次识别指令，灯具可能短暂闪烁。`,
      `Send one Identify command to ${selected.entity_id}? It may flash briefly.`);
    check.hidden = false;
    confirm.focus();
    confirm.onclick = async () => {
      if (pending || check.hidden || !live() || device.value !== selected.entity_id) return;
      pending = device.disabled = position.disabled = true;
      syncButtons();
      check.hidden = true;
      confirm.onclick = null;
      try {
        // Registry entries may have changed since the dialog opened. Never guess a service or toggle power.
        const fresh = await h._hass.callWS({ type: 'house_control/ha_context' });
        if (!live() || device.value !== selected.entity_id) return;
        const entity = fresh.entities.find(e => e.entity_id === selected.entity_id);
        if (entity?.available === false || identifyTarget(entity, h._hass.states) !== target) return stale();
        await h._hass.callService('button', 'press', { entity_id: target });
        status.textContent = tr('已发送识别指令。看到响应后，选择对应的灯位。', 'Identify sent. Select the position of the light that responded.');
      } catch {
        status.textContent = tr('识别失败。请检查设备是否在线、是否有操作权限。', 'Identify failed. Check the device and your permissions.');
      } finally {
        pending = device.disabled = position.disabled = false;
        syncButtons();
      }
    };
  };
  const assign = more => {
    if (pending || !live() || !online(entities.get(device.value), h._hass.states)) return stale();
    const field = lights.get(position.value);
    if (!field) return;
    field.value = device.value;
    field.onchange();
    if (more && !next.disabled) {
      const nextIndex = device.selectedIndex + 1;
      used.clear();
      for (const el of lights.values()) if (el.value) used.add(el.value);
      populate();
      device.selectedIndex = nextIndex;
      update();
      device.focus();
      return;
    }
    h._closeModal();
    field.focus();
  };
  use.onclick = () => assign(false);
  advance.onclick = () => assign(true);
  update();
  device.focus();
}
