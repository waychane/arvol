import { createWorld } from '../vendor/house-control/web/src/three/world.js';
import { createFloorPlanScene } from './renderer/scene.js';
import { prepare, fetchCardPlan, readLamp, command, makeStore, visibleLamps } from './lighting.js';
import { interior } from './interior.js';
import { glyph } from './icons.js';
import { createSwitchboard } from './switchboard.js';
import './editor/card-editor.js';
import css from './card.css';

const studioNames = {
  'main.ceiling': ['主灯', 'Pendant'], 'main.bed': ['床头灯', 'Bedside'],
  'main.desk': ['书桌灯', 'Desk'], 'main.shelf': ['书架灯带', 'Shelf'],
  'bath.ceiling': ['浴室灯', 'Bathroom'], 'hall.ceiling': ['玄关灯', 'Hall'],
};

class HouseControl extends HTMLElement {
  static getStubConfig() { return { bindings: {} }; }
  static getConfigElement() { return document.createElement('ha-house-control-editor'); }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  getCardSize() { return 12; }

  setConfig(config) {
    // A remote plan's anchors are unknown until it loads. Never bind its
    // entities to the built-in demo or silently show the demo in its place.
    const prepared = config.plan_id ? null : prepare(config);
    this._disconnectPlan();
    this.stop();
    this.rawConfig = config;
    this.plan = prepared;
    this.titleText = config.title;
    this.configLanguage = config.language;
    this.themeName = config.theme || prepared?.model.v1?.theme || 'night';
    this.lowQuality = Boolean(config.low_quality);
    this.viewMode = config.view_mode || 'isometric';
    this.showDraft = config.show_draft === true;
    this.planId = config.plan_id || null;
    this.loadedPlanSource = null;
    this.store = prepared && makeStore(prepared);
    this.planError = null;
    if (this.isConnected) this._mount();
  }

  set hass(hass) {
    const connChanged = this.home?.connection !== hass?.connection;
    this.home = hass;
    if (!this.isConnected) return;
    if (this.planId) {
      if (connChanged || !this._online()) this._disconnectPlan();
      this._connectPlan();
    }
    if (!this.tiles) return;
    if (this.chinese !== this.useChinese()) {
      this.stop();
      this.start();
    } else this.sync();
  }

  _online() {
    return !!this.home && this.home.connected !== false && this.home.connection?.connected !== false;
  }

  _mount() {
    if (this.plan) this.start();
    if (this.planId) this._connectPlan();
  }

  _connectPlan() {
    if (this._online() && this.home?.callWS) {
      // hass is set on every HA state change, even while a subscription is pending.
      if (!this._planSubToken) this._subscribePlanEvents();
      if (!this._planRequest) this._loadPlanFromHA();
    }
    if (!this.plan) this._renderPlanStatus();
  }

  _disconnectPlan() {
    this._planRequest = null;
    this._refreshing = false;
    this._unsubscribePlanEvents();
  }

  _renderPlanStatus() {
    const key = [this._online(), this.planError, this.useChinese()].join('/');
    if (this._statusKey === key) return;
    this._statusKey = key;
    const tr = (zh, en) => this.useChinese() ? zh : en;
    const root = this.shadowRoot;
    root.innerHTML = `<style></style><ha-card><div class="plan-status">
      <span role="status"></span><button type="button" hidden></button>
    </div></ha-card>`;
    root.querySelector('style').textContent = css;
    const retry = root.querySelector('button');
    retry.textContent = tr('重试', 'Retry');
    retry.hidden = !this.planError || !this._online();
    retry.onclick = () => this._loadPlanFromHA();
    const message = !this._online() ? tr('等待连接 Home Assistant…', 'Waiting for Home Assistant…')
      : !this.planError ? tr('正在加载户型…', 'Loading floor plan…')
      : this.planError === 'not_found' && !this.showDraft
        ? tr('未找到已发布户型。请核对户型 ID、发布草稿，或在卡片配置中开启草稿预览。',
          'No published plan found. Check the plan ID, publish the draft, or enable draft preview in the card settings.')
        : tr('户型加载失败，请检查集成和户型配置。', 'Could not load the floor plan. Check the integration and card settings.');
    root.querySelector('span').textContent = message;
  }

  async _loadPlanFromHA() {
    if (!this.isConnected || !this.planId || !this.home?.callWS || !this._online()) return;
    const request = this._planRequest = {};
    if (!this.plan) {
      this.planError = null;
      this._renderPlanStatus();
    } else {
      // The old model can stay visible while its bindings are rechecked.
      this._refreshing = true;
      this._refreshControls();
    }
    try {
      const { plan: prepared, source } = await fetchCardPlan(this.home, this.rawConfig);
      // A publish, new config, or reconnect may have superseded this response.
      if (this._planRequest !== request) return;
      this.stop();
      this._refreshing = false;
      // A saved plan with no bindings is a real, empty control surface.
      // Only inline plans and the built-in example may simulate devices.
      if (prepared.isV1) prepared.demo = false;
      this.plan = prepared;
      this.planError = null;
      this.loadedPlanSource = source;
      this.themeName = this.rawConfig.theme || prepared.model.v1?.theme || 'natural';
      this.store = makeStore(prepared);
      this.start();
    } catch (err) {
      if (this._planRequest !== request) return;
      this._refreshing = false;
      this.planError = err?.code || 'error';
      if (!this.plan || this.planError === 'not_found') {
        this.stop();
        this.plan = null;
        this._renderPlanStatus();
      } else {
        this._showRefreshError();
      }
    }
  }

  _showRefreshError() {
    this.notice(this.tr('户型更新失败，显示上次加载的版本。', 'Refresh failed. Showing the previous version.'));
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = this.tr('重试', 'Retry');
    retry.onclick = () => this._loadPlanFromHA();
    this.message.append(retry);
    this._refreshControls();
  }

  _subscribePlanEvents() {
    if (!this.planId || !this.home?.connection?.subscribeEvents) return;
    const token = {};
    this._planSubToken = token;
    this.home.connection.subscribeEvents((ev) => {
      if (this._planSubToken !== token) return;
      const data = ev?.data || {};
      if (data.plan_id && data.plan_id !== this.planId) return;
      const action = data.action || 'updated';
      if (this.showDraft || this.loadedPlanSource === 'draft' || ['published', 'bindings_saved', 'updated'].includes(action)) {
        this._loadPlanFromHA();
      }
    }, 'house_control_plan_updated').then((unsub) => {
      if (this._planSubToken === token) this._planEventUnsub = unsub;
      else return unsub?.();
    }).catch(() => {
      if (this._planSubToken !== token) return;
      // Retry once per interval, never on every state change. Catch up on
      // changes missed while the subscription was unavailable.
      this._subRetry = setTimeout(() => {
        if (this._planSubToken !== token || !this.isConnected || !this._online()) return;
        this._subscribePlanEvents();
        this._loadPlanFromHA();
      }, 30000);
    });
  }

  _unsubscribePlanEvents() {
    clearTimeout(this._subRetry);
    this._planSubToken = null;
    try { this._planEventUnsub?.()?.catch?.(() => {}); } catch { /* connection already gone */ }
    this._planEventUnsub = null;
  }

  connectedCallback() {
    if (this.rawConfig) this._mount();
  }

  disconnectedCallback() {
    this._disconnectPlan();
    this.stop();
  }

  stop() {
    this._statusKey = null;
    this.roomObserver?.disconnect();
    this.observer?.disconnect();
    this.visibility?.disconnect();
    this.world?.dispose();
    this.v1Unsub?.();
    this.board?.destroy();
    this.board = this.world = this.v1Unsub = this.tiles = null;
    this.online = undefined;
    this.shadowRoot.replaceChildren();
  }

  useChinese() {
    return /^zh/i.test(this.configLanguage || this.home?.language || navigator.language);
  }

  start() {
    const { model, links, builtin, demo, isV1 } = this.plan;
    const root = this.shadowRoot;
    this.chinese = this.useChinese();
    const tr = this.tr = (zh, en) => this.chinese ? zh : en;
    if (isV1) return this._startBoard();
    root.innerHTML = `<style></style><ha-card>
      <div class="layout legacy">
        <section class="scene">
          <header>
            <div class="name"><h2></h2><small class="status"></small></div>
            <div class="summary"></div>
            <div class="actions">
              <select hidden></select>
              <button class="edit" type="button" hidden></button>
              <button class="reset" type="button"></button>
              <button class="expand" type="button"></button>
            </div>
          </header>
          <div class="stage"><canvas></canvas></div>
        </section>
        <section class="lighting">
          <nav class="rooms"></nav>
          <div class="controls"></div>
        </section>
        <div class="message" role="status" hidden></div>
      </div>
    </ha-card>`;
    const find = selector => root.querySelector(selector);
    find('style').textContent = css;
    find('h2').textContent = this.titleText || (builtin ? tr('我的公寓', 'Studio') : model.name);
    this.hint = find('.status');
    this.message = find('.message');
    if (this.plan.hasStaleBindings) {
      this.notice(tr('当前版本缺少已绑定的灯位，请在工作台检查绑定。', 'Some light anchors are missing from this version. Check bindings in Studio.'));
    }
    const edit = this.editBtn = find('.edit');
    const reset = find('.reset');
    const expand = find('.expand');
    const label = (node, key, text) => {
      node.innerHTML = glyph(key);
      node.setAttribute('aria-label', text);
      node.title = text;
    };
    label(edit, 'edit', tr('编辑此户型', 'Edit floor plan'));
    edit.onclick = () => this._openEditor();
    this._syncEditButton();
    label(reset, 'reset', tr('重置视角', 'Reset view'));
    reset.onclick = () => { this.selectRoom(null); this.world?.resetView(); };
    const enlarge = active => {
      find('.layout').classList.toggle('expanded', active);
      expand.setAttribute('aria-pressed', String(active));
      if (active) label(expand, 'collapse', tr('显示灯光控制', 'Show controls'));
      else label(expand, 'expand', tr('放大户型', 'Expand model'));
    };
    enlarge(false);
    expand.onclick = () => enlarge(expand.getAttribute('aria-pressed') !== 'true');
    find('.layout').onkeydown = event => { if (event.key === 'Escape') enlarge(false); };
    const levels = find('select');
    levels.hidden = model.levels.length < 2;
    levels.setAttribute('aria-label', tr('楼层', 'Floor'));
    for (const level of model.levels) levels.add(new Option(level.name || level.id, level.id));
    levels.onchange = () => {
      this.selectRoom(null);
      this.world?.setLevel(levels.value);
      this.updateRooms(levels.value);
    };
    this.tiles = new Map();
    this.roomButtons = new Map();
    this.level = model.levels[0].id;
    this.showHover = id => {
      this.tiles.get(this.hovered)?.tile.classList.remove('hovered');
      this.hovered = id;
      this.tiles.get(id)?.tile.classList.add('hovered');
    };
    for (const lamp of model.lights) {
      if (!demo && !links.has(lamp.id)) continue;
      const name = builtin && studioNames[lamp.id] ? tr(...studioNames[lamp.id]) : lamp.name;
      const tile = document.createElement('div');
      tile.className = 'tile';
      const icon = builtin && lamp.id === 'main.desk' ? 'desk' : lamp.type;
      tile.innerHTML = `<button type="button">
        <span class="top"><span class="icon">${glyph(icon)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;
      const button = tile.querySelector('button');
      const input = tile.querySelector('input');
      tile.querySelector('b').textContent = name;
      button.title = name;
      input.setAttribute('aria-label', name + tr('亮度', ' brightness'));
      const info = tile.querySelector('small');
      input.oninput = () => {
        info.textContent = input.value + '%';
        input.style.setProperty('--value', input.value + '%');
      };
      input.onchange = () => this.send(lamp.id, input.valueAsNumber);
      button.onclick = () => this.send(lamp.id);
      tile.onpointerenter = event => { if (event.pointerType !== 'touch') this.highlight(lamp.id, 1); };
      tile.onpointerleave = () => this.highlight(lamp.id, 0);
      this.tiles.set(lamp.id, { tile, button, input, info, name, lamp });
      find('.controls').append(tile);
    }
    this.updateRooms(this.level);
    this.roomObserver = new ResizeObserver(() => this._revealRoom());
    this.roomObserver.observe(find('.rooms'));
    this.sync();
    if (this.planError) this._showRefreshError();
    const canvas = find('canvas');
    canvas.setAttribute('aria-label', tr('三维户型', '3D floor plan'));
    try {
      this.world = createWorld(canvas, model, this.store, {
        background: '#000000', style: interior(builtin),
        onPick: t => {
          if (t?.kind === 'light') this.send(t.id);
          else this.selectRoom(t?.id ?? null);
        },
        onHover: t => {
          this.showHover(t?.id);
          canvas.title = this.tiles.get(t?.id)?.name ?? '';
        },
        onLevel: id => { levels.value = id; },
      });
      this.world.setInsets(3, 8);
      this.observer = new ResizeObserver(() => this.world?.resize());
      this.observer.observe(canvas);
      this.visibility = new IntersectionObserver(([entry]) => this.world?.setRunning(entry.isIntersecting));
      this.visibility.observe(canvas);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.world.intro();
    } catch (error) {
      console.warn('House Control: renderer unavailable', error);
      find('.stage').hidden = reset.hidden = expand.hidden = true;
      find('.layout').classList.add('flat');
      this.notice(tr('无法显示三维户型，请检查 WebGL 2 支持。', '3D view unavailable. Check WebGL 2 support.'));
    }
  }

  _openEditor() {
    if (!this.planId || !this.home?.user?.is_admin) return;
    const url = `/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=edit`;
    window.history.pushState(null, '', url);
    window.dispatchEvent(new Event('location-changed'));
  }

  _startBoard() {
    const { model, demo, links, hasStaleBindings } = this.plan;
    const root = this.shadowRoot;
    root.innerHTML = `<style></style><ha-card class="board-card">
      <div class="layout"></div><div class="message" role="status" hidden></div>
    </ha-card>`;
    root.querySelector('style').textContent = css;
    this.message = root.querySelector('.message');
    const layout = root.querySelector('.layout');
    this.level = model.levels[0].id;
    this.selectedRoom = null;
    this.expanded = false;
    this.tiles = new Map(model.lights.filter(lamp => demo || links.has(lamp.id))
      .map(lamp => [lamp.id, { lamp, busy: false }]));
    const expand = active => {
      this.expanded = active;
      layout.classList.toggle('expanded', active);
      this.board.setExpanded(active);
    };
    this.board = createSwitchboard(layout, {
      chinese: this.chinese,
      onSend: (id, percent) => this.send(id, percent),
      onRoom: id => this.selectRoom(id),
      onExpand: expand,
      onEdit: () => this._openEditor(),
      onReset: () => { this.selectRoom(null); this.world?.resetView(); },
      onZoom: factor => this.world?.zoomBy(factor),
      onTheme: theme => {
        this.themeName = theme;
        this.world?.setTheme(theme);
        this._updateBoard();
      },
      onView: view => {
        this.viewMode = view;
        this.world?.setViewMode(view);
        this._updateBoard();
      },
      onFloor: id => {
        if (!model.levels.some(level => level.id === id)) return;
        this.level = id;
        this.world?.setFloor(id);
        this.selectRoom(null);
      },
    });
    this.sync();
    if (hasStaleBindings) {
      this.notice(this.tr('当前版本缺少已绑定的灯位，请在工作台检查绑定。', 'Some light anchors are missing from this version. Check bindings in Studio.'));
    }
    try {
      const scene = this.world = createFloorPlanScene(this.board.canvas, model.v1, {
        theme: this.themeName,
        lowQuality: this.lowQuality,
        viewMode: this.viewMode,
        onProject: (points, azimuth) => this.board?.project(points, azimuth),
        onPick: hit => {
          if (hit?.kind === 'room') this.selectRoom(hit.id);
          else if (!hit) this.selectRoom(null);
        },
        onLightToggle: id => this._pickLight(id),
      });
      for (const [id, state] of Object.entries(this.store.state.lights)) scene.setLightState(id, state);
      this.v1Unsub = this.store.on(({ id }) => scene.setLightState(id, this.store.state.lights[id]));
    } catch (error) {
      console.warn('House Control: renderer unavailable', error);
      this.board.setUnavailable(true);
    }
    if (this.planError) this._showRefreshError();
  }

  _pickLight(id) {
    // Picking a lamp only selects it. An alias may represent the same device
    // as a different lamp in the unfiltered list.
    const lamp = this.tiles.get(id)?.lamp;
    if (!lamp || lamp.level !== this.level) return;
    if (this.selectedRoom && lamp.room !== this.selectedRoom) this.selectRoom(null);
    const entity = this.plan.links.get(id);
    const visible = visibleLamps(this.plan, this.level, this.selectedRoom);
    const target = visible.find(item => item.id === id || (entity && this.plan.links.get(item.id) === entity));
    if (target) this.board.selectLight(target.id);
  }

  _updateBoard() {
    const { model, links, demo } = this.plan;
    const lights = visibleLamps(this.plan, this.level, this.selectedRoom).map(({ id, name }) => {
      const state = this.store.state.lights[id];
      return {
        id, name, on: state.on,
        percent: state.on ? Math.max(1, Math.round(state.brightness * 100)) : 0,
        available: state.available,
        dimmable: state.dimmable && (demo || links.get(id)?.startsWith('light.')),
        busy: this.tiles.get(id).busy || !!this.planError || !!this._refreshing,
      };
    });
    const offline = !demo && !this._online();
    const hint = [
      offline && this.tr('已断开', 'Offline'),
      this.loadedPlanSource === 'draft' && this.tr('草稿', 'Draft'),
      demo && this.tr('演示', 'Demo'),
    ].filter(Boolean).join(' · ');
    this.canEdit = Boolean(this.planId && this.home?.user?.is_admin);
    this.board.update({
      planId: this.planId || model.v1.id, title: this.titleText || model.name,
      status: !links.size && !demo && !this.plan.hasStaleBindings
        ? this.tr('尚未绑定灯光', 'No lights linked') : this._lightStatus(lights),
      hint, theme: this.themeName, view: this.viewMode, canEdit: this.canEdit, expanded: this.expanded,
      floors: model.levels, floorId: this.level,
      rooms: model.rooms.filter(room => room.level === this.level), roomId: this.selectedRoom,
      lights,
    });
  }

  highlight(id, value) {
    const lamp = this.world?.lights?.get(id);
    if (!lamp || lamp.hoverGoal === value) return;
    lamp.hoverGoal = value;
    this.store.update(id, {});
  }

  updateRooms(level) {
    this.level = level;
    const nav = this.shadowRoot.querySelector('.rooms');
    nav.replaceChildren();
    nav.setAttribute('aria-label', this.tr('选择房间', 'Select a room'));
    this.roomButtons.clear();
    const roomNames = { main: ['起居室', 'Studio'], bath: ['浴室', 'Bath'], hall: ['玄关', 'Hall'] };
    const rooms = this.plan.model.rooms.filter(room => room.level === level);
    const add = (id, icon, name) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = glyph(icon);
      button.append(document.createTextNode(name));
      button.onclick = () => this.selectRoom(id);
      this.roomButtons.set(id, button);
      nav.append(button);
    };
    add(null, 'home', this.tr('全部', 'All'));
    for (const room of rooms) {
      const demo = this.plan.builtin;
      add(room.id, demo ? room.id : 'room', demo ? this.tr(...roomNames[room.id]) : room.name);
    }
    nav.hidden = rooms.length < 2;
    this.selectRoom(null);
  }

  selectRoom(id) {
    if (this.board) {
      const valid = this.plan.model.rooms.some(room => room.level === this.level && room.id === id);
      this.selectedRoom = valid ? id : null;
      this.world?.focusRoom(this.selectedRoom);
      this._updateBoard();
      return;
    }
    if (!this.roomButtons.has(id)) id = null;
    this.selectedRoom = id;
    this.world?.focus(id ? { kind: 'room', id } : null);
    for (const [key, button] of this.roomButtons) {
      button.setAttribute('aria-pressed', String(key === id));
    }
    this._revealRoom();
    const visible = new Set(visibleLamps(this.plan, this.level, id).map(lamp => lamp.id));
    for (const { lamp, tile } of this.tiles.values()) {
      tile.hidden = !visible.has(lamp.id);
    }
    this.summary();
  }

  _revealRoom() {
    const nav = this.shadowRoot.querySelector('.rooms');
    const chosen = nav?.querySelector('[aria-pressed=true]');
    if (!chosen || !nav.clientWidth) return;
    const bar = nav.getBoundingClientRect();
    const button = chosen.getBoundingClientRect();
    if (button.left < bar.left) nav.scrollLeft += button.left - bar.left - 4;
    else if (button.right > bar.right) nav.scrollLeft += button.right - bar.right + 4;
  }

  summary() {
    const visible = [...this.tiles].filter(([, t]) => !t.tile.hidden);
    const lamps = visible.map(([id]) => this.store.state.lights[id]);
    this.shadowRoot.querySelector('.controls').classList.toggle('single', visible.length === 1);
    this.shadowRoot.querySelector('.summary').textContent = this._lightStatus(lamps);
  }

  _lightStatus(lamps) {
    if (!this.plan.links.size && this.plan.hasStaleBindings) return this.tr('没有有效绑定', 'No valid bindings');
    if (!lamps.length) return this.selectedRoom
      ? this.tr('此房间没有可控灯具', 'No controllable lights in this room')
      : this.tr('此楼层没有可控灯具', 'No controllable lights on this floor');
    if (lamps.every(lamp => !lamp.available)) return this.tr('灯具不可用', 'Lights unavailable');
    const active = lamps.filter(lamp => lamp.on).length;
    if (!active) return this.tr('未开灯', 'No lights on');
    return this.tr(active + ' 盏灯亮着', active + (active === 1 ? ' light on' : ' lights on'));
  }

  _refreshControls() {
    if (this.board) this._updateBoard();
    else for (const id of this.tiles.keys()) this.paint(id);
  }

  notice(text) {
    this.message.textContent = text;
    this.message.hidden = !text;
  }

  _syncEditButton() {
    if (!this.editBtn) return;
    const isAdmin = Boolean(this.home?.user?.is_admin);
    this.editBtn.hidden = !this.planId || !isAdmin;
  }

  sync() {
    if (!this.board) this._syncEditButton();
    const { links, demo } = this.plan;
    const online = this._online();
    let changed = false;
    for (const [id, tile] of this.tiles) {
      const entity = online ? this.home.states?.[links.get(id)] : undefined;
      if (!demo && (!tile.loaded || entity !== tile.last)) {
        changed = true;
        tile.loaded = true;
        tile.last = entity;
        this.store.update(id, readLamp(entity));
        if (!this.board) this.paint(id);
      } else if (demo && !this.board) this.paint(id);
    }
    const editChanged = this.board && this.canEdit !== Boolean(this.planId && this.home?.user?.is_admin);
    if ((!demo || this.board) && !changed && !editChanged && this.online === online) return;
    this.online = online;
    if (this.board) return this._updateBoard();
    this.summary();
    const draft = this.loadedPlanSource === 'draft';
    this.hint.hidden = !demo && online && !draft;
    this.hint.textContent = !online && !demo ? this.tr('已断开', 'Offline')
      : draft && demo ? this.tr('草稿 · 演示', 'Draft · Demo')
      : draft ? this.tr('草稿', 'Draft') : this.tr('演示', 'Demo');
  }

  paint(id) {
    const { tile, input, button, info, busy } = this.tiles.get(id);
    const s = this.store.state.lights[id];
    const dim = s.dimmable && (this.plan.demo || this.plan.links.get(id)?.startsWith('light.'));
    const value = Math.max(1, Math.round(s.brightness * 100));
    tile.classList.toggle('on', s.on);
    tile.classList.toggle('unavailable', !s.available);
    const color = /^#[a-f0-9]{6}$/i.test(s.color) ? s.color :
      s.temp > 4700 ? '#bcddff' : s.temp > 3600 ? '#ffe4ae' : '#ffc06e';
    tile.style.setProperty('--hue', color);
    tile.classList.toggle('adjustable', dim && s.on);
    button.setAttribute('aria-pressed', String(s.on));
    button.disabled = input.disabled = !!busy || !s.available || !!this.planError || !!this._refreshing;
    input.hidden = !dim || !s.on;
    input.disabled ||= !s.on;
    input.style.visibility = s.on ? 'visible' : 'hidden';
    if (!input.matches(':active')) {
      input.value = value;
      input.style.setProperty('--value', value + '%');
    }
    info.textContent = !s.available ? this.tr('不可用', 'Unavailable') :
      !s.on ? this.tr('已关闭', 'Off') : dim ? value + '%' : this.tr('已打开', 'On');
  }

  async send(id, percent) {
    const tile = this.tiles?.get(id);
    if (!tile || tile.busy || tile.button?.disabled || this.planError || this._refreshing) return;
    if (this.plan.demo) {
      const lamp = this.store.state.lights[id];
      this.store.update(id, percent === undefined ? { on: !lamp.on } : { on: true, brightness: percent / 100 });
      if (this.board) this._updateBoard();
      else this.sync();
      return;
    }
    const entity = this.plan.links.get(id);
    const aliases = [...this.tiles].filter(([key]) => this.plan.links.get(key) === entity);
    const setBusy = busy => {
      for (const [key, alias] of aliases) {
        alias.busy = busy;
        if (!this.board) this.paint(key);
      }
      if (this.board) this._updateBoard();
    };
    setBusy(true);
    this.notice('');
    try {
      await command(this.home, this.plan.links, id, percent);
    } catch {
      if (this.tiles?.get(id) === tile && !this.planError) this.notice(this.tr('操作失败，请检查设备和控制权限。', 'Command failed. Check device access.'));
    } finally {
      if (this.tiles?.get(id) === tile) setBusy(false);
    }
  }
}

if (!customElements.get('ha-house-control')) {
  customElements.define('ha-house-control', HouseControl);
  (window.customCards ??= []).push({
    type: 'ha-house-control', name: 'House Control', preview: true,
    description: 'Interactive 3D lighting · 3D 户型灯光控制',
  });
}
