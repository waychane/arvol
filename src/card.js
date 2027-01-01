import { createLegacyScene } from './legacy/scene.js';
import { createFloorPlanScene, createSwitchboard } from './core/web.js';
import { createLightController, visibleLamps } from './core/index.js';
import { createHomeAssistantLights, isOnline } from './adapters/home-assistant.js';
import { prepare, fetchCardPlan } from './lighting.js';
import { SAMPLE_ID } from './southlight.js';
import { haLanguage, isChinese } from './locale.js';
import { glyph } from './icons.js';
import './editor/card-editor.js';
import { watchViewport } from './editor/viewport.js';
import css from './card.css';

const dailyTheme = theme => theme === 'architectural' ? 'natural' : theme;

const studioNames = {
  'main.ceiling': ['主灯', 'Pendant'], 'main.bed': ['床头灯', 'Bedside'],
  'main.desk': ['书桌灯', 'Desk'], 'main.shelf': ['书架灯带', 'Shelf'],
  'bath.ceiling': ['浴室灯', 'Bathroom'], 'hall.ceiling': ['玄关灯', 'Hall'],
};

class HouseControl extends HTMLElement {
  static getStubConfig() { return { sample: SAMPLE_ID }; }
  static getConfigElement() { return document.createElement('ha-house-control-editor'); }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  getCardSize() { return 12; }

  setConfig(config) {
    // A language override is a presentation preference. Keep pending HA
    // requests, the camera and the selected device when that alone changes.
    if (this.rawConfig && this.configLanguage !== config.language &&
        [...Object.keys(this.rawConfig), ...Object.keys(config)].every(key =>
          key === 'language' || this.rawConfig[key] === config[key])) {
      this.rawConfig = config;
      this.configLanguage = config.language;
      if (!this.isConnected) this._localizeSample();
      else if (this.tiles) this._syncLanguage();
      else if (this.planId) this._renderPlanStatus();
      return;
    }
    // A remote plan's anchors are unknown until it loads. Never bind its
    // entities to the built-in demo or silently show the demo in its place.
    const prepared = config.plan_id ? null : prepare(config, { chinese: isChinese(haLanguage(this.home, config.language)) });
    this._disconnectPlan();
    this.stop();
    this.rawConfig = config;
    this.plan = prepared;
    this.titleText = config.title;
    this.configLanguage = config.language;
    this.themeName = dailyTheme(config.theme || prepared?.model.v1?.theme || 'night');
    this.lowQuality = Boolean(config.low_quality);
    this.viewMode = config.view_mode || 'isometric';
    this.showDraft = config.show_draft === true;
    this.planId = config.plan_id || null;
    this.loadedPlanSource = null;
    this._bindLights();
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
    if (this.chinese !== this.useChinese()) this._syncLanguage();
    else this.sync();
  }

  _online() {
    return isOnline(this.home);
  }

  _bindLights() {
    this._lights?.dispose();
    this._lights = this.plan && createLightController(this.plan,
      createHomeAssistantLights(() => this.home, () => !this.planError && !this._refreshing), () => {
        if (this.tiles) this._renderLights();
      });
    this.store = this._lights?.store;
  }

  _mount() {
    if (this.plan && !this._lights) this._bindLights();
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
    this.lang = this.useChinese() ? 'zh-Hans' : 'en';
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
        ? tr('找不到已发布的户型。请检查户型 ID。如果只有草稿，请先发布，或在卡片设置里勾选「优先显示未发布草稿」。',
          'No published floor plan found. Check the plan ID, publish the draft or select “Show unpublished draft” in the card settings.')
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
      this.board?.resetBindings?.();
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
      this.plan = prepared;
      this.planError = null;
      this.loadedPlanSource = source;
      this.themeName = dailyTheme(this.rawConfig.theme || prepared.model.v1?.theme || 'natural');
      this._bindLights();
      this.start();
    } catch (err) {
      if (this._planRequest !== request) return;
      this._refreshing = false;
      this.planError = err?.code || 'error';
      if (!this.plan || this.planError === 'not_found') {
        this.stop();
        this.plan = null;
        this._bindLights();
        this._renderPlanStatus();
      } else {
        this._showRefreshError();
      }
    }
  }

  _showRefreshError() {
    this.notice('户型更新失败，显示上次加载的版本。', 'Could not refresh the floor plan. Showing the previous version.');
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
      if (action === 'deleted' && data.plan_id === this.planId) {
        this._planRequest = null;
        this.stop();
        this._lights?.dispose();
        this.plan = this.store = this._lights = this.loadedPlanSource = null;
        this.planError = 'not_found';
        this._renderPlanStatus();
        return;
      }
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
    this._lights?.dispose();
    this._lights = this.store = null;
  }

  stop() {
    this._statusKey = null;
    this._viewportWatch?.dispose();
    this._viewportWatch = null;
    this.roomObserver?.disconnect();
    this.observer?.disconnect();
    this.visibility?.disconnect();
    this.world?.dispose();
    this.v1Unsub?.();
    this.board?.destroy();
    this.board = this.world = this.v1Unsub = this.tiles = null;
    this._legacyLabels = this._notice = null;
    this.online = undefined;
    this.shadowRoot.replaceChildren();
  }

  useChinese() {
    return isChinese(haLanguage(this.home, this.configLanguage));
  }

  _localizeSample() {
    // Only the bundled sample has translated names. Keep the controller's
    // model reference and store so adjusting the language never resets lights.
    const chinese = this.useChinese();
    if (!this.plan?.sample || this.plan.chinese === chinese) return;
    const localized = prepare(this.rawConfig, { chinese });
    Object.assign(this.plan.model, localized.model);
    this.plan.chinese = chinese;
  }

  _syncLanguage() {
    this.chinese = this.useChinese();
    this.lang = this.chinese ? 'zh-Hans' : 'en';
    this._localizeSample();
    this.board?.setLanguage(this.chinese);
    this._legacyLabels?.();
    if (!this.board) this._syncEditButton();
    if (!this._lights.sync()) this._renderLights();
    if (this.planError) this._showRefreshError();
    else if (this._notice) this.notice(...this._notice);
  }

  start() {
    this.chinese = this.useChinese();
    this.lang = this.chinese ? 'zh-Hans' : 'en';
    // HA may supply the user's language after setConfig has already run.
    this._localizeSample();
    const { model, links, builtin, demo, isV1 } = this.plan;
    const root = this.shadowRoot;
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
    this.hint = find('.status');
    this.message = find('.message');
    if (this.plan.hasStaleBindings) {
      this.notice('部分已绑定的灯位不在这个版本里，请到工作台检查灯光绑定。', 'Some linked lights are missing from this version. Check the links in Studio.');
    }
    const edit = this.editBtn = find('.edit');
    const reset = find('.reset');
    const expand = find('.expand');
    const label = (node, key, text) => {
      node.innerHTML = glyph(key);
      node.setAttribute('aria-label', text);
      node.title = text;
    };
    edit.onclick = () => this._openEditor();
    this._syncEditButton();
    reset.onclick = () => { this.selectRoom(null); this.world?.resetView(); };
    const enlarge = active => {
      find('.layout').classList.toggle('expanded', active);
      expand.setAttribute('aria-pressed', String(active));
      if (active) label(expand, 'collapse', tr('显示灯光控制', 'Show controls'));
      else label(expand, 'expand', tr('放大户型', 'Expand model'));
    };
    expand.onclick = () => enlarge(expand.getAttribute('aria-pressed') !== 'true');
    find('.layout').onkeydown = event => { if (event.key === 'Escape') enlarge(false); };
    const levels = find('select');
    levels.hidden = model.levels.length < 2;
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
      const tile = document.createElement('div');
      tile.className = 'tile';
      const icon = builtin && lamp.id === 'main.desk' ? 'desk' : lamp.type;
      tile.innerHTML = `<button type="button">
        <span class="top"><span class="icon">${glyph(icon)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;
      const button = tile.querySelector('button');
      const input = tile.querySelector('input');
      const info = tile.querySelector('small');
      input.oninput = () => {
        info.textContent = input.value + '%';
        input.style.setProperty('--value', input.value + '%');
      };
      input.onchange = () => this.send(lamp.id, input.valueAsNumber);
      button.onclick = () => this.send(lamp.id);
      tile.onpointerenter = event => { if (event.pointerType !== 'touch') this.highlight(lamp.id, 1); };
      tile.onpointerleave = () => this.highlight(lamp.id, 0);
      this.tiles.set(lamp.id, { tile, button, input, info, lamp });
      find('.controls').append(tile);
    }
    const canvas = find('canvas');
    this._legacyLabels = () => {
      find('h2').textContent = this.titleText || (builtin ? tr('我的公寓', 'Studio') : model.name);
      label(edit, 'edit', tr('编辑此户型', 'Edit floor plan'));
      label(reset, 'reset', tr('重置视角', 'Reset view'));
      enlarge(expand.getAttribute('aria-pressed') === 'true');
      levels.setAttribute('aria-label', tr('楼层', 'Floor'));
      canvas.setAttribute('aria-label', tr('三维户型', '3D floor plan'));
      for (const refs of this.tiles.values()) {
        const { lamp, tile, button, input } = refs;
        refs.name = builtin && studioNames[lamp.id] ? tr(...studioNames[lamp.id]) : lamp.name;
        tile.querySelector('b').textContent = button.title = refs.name;
        input.setAttribute('aria-label', refs.name + tr('亮度', ' brightness'));
      }
      this.updateRooms(this.level, this.selectedRoom);
    };
    this.selectedRoom = null;
    this._legacyLabels();
    this.roomObserver = new ResizeObserver(() => this._revealRoom());
    this.roomObserver.observe(find('.rooms'));
    this.sync();
    if (this.planError) this._showRefreshError();
    try {
      this.world = createLegacyScene(canvas, this.plan, this.store, {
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
      console.warn('Arvol: renderer unavailable', error);
      find('.stage').hidden = reset.hidden = expand.hidden = true;
      find('.layout').classList.add('flat');
      this.notice('无法显示三维户型，请检查 WebGL 2 支持。', '3D view unavailable. Check WebGL 2 support.');
    }
  }

  _openEditor(mode = 'edit') {
    if (!this.planId || !this.home?.user?.is_admin) return;
    const url = `/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=${mode}`;
    window.history.pushState(null, '', url);
    window.dispatchEvent(new Event('location-changed'));
  }

  _startBoard() {
    const { model, demo, links, hasStaleBindings } = this.plan;
    const root = this.shadowRoot;
    root.innerHTML = `<style></style><ha-card class="board-card">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="layout"></div><div class="message" role="status" hidden></div>
    </ha-card>`;
    root.querySelector('style').textContent = css;
    this.message = root.querySelector('.message');
    const layout = root.querySelector('.layout');
    this._viewportWatch = watchViewport(this, root.querySelector('.board-card'), () => this.world?.resize());
    this.level = model.levels[0].id;
    this.selectedRoom = null;
    this.expanded = false;
    this.tiles = new Map(model.lights.filter(lamp => demo || links.has(lamp.id))
      .map(lamp => [lamp.id, { lamp }]));
    const expand = active => {
      this.expanded = active;
      layout.classList.toggle('expanded', active);
      this.board.setExpanded(active);
    };
    this.board = createSwitchboard(layout, {
      chinese: this.chinese,
      onSend: (id, percent) => this.send(id, percent),
      onGroup: intent => this._groupAction(intent),
      onRoom: id => this.selectRoom(id),
      onExpand: expand,
      onEdit: () => this._openEditor(),
      onGuide: () => this._openEditor('guide'),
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
      this.notice('部分已绑定的灯位不在这个版本里，请到工作台检查灯光绑定。', 'Some linked lights are missing from this version. Check the links in Studio.');
    }
    try {
      const scene = this.world = createFloorPlanScene(this.board.canvas, model.v1, {
        theme: this.themeName,
        lowQuality: this.lowQuality,
        viewMode: this.viewMode,
        onProject: (points, azimuth, rooms) => this.board?.project(points, azimuth, rooms),
        onPick: hit => {
          if (hit?.kind === 'room') this.selectRoom(hit.id);
          else if (!hit) this.selectRoom(null);
        },
        onLightToggle: id => this._pickLight(id),
      });
      for (const [id, state] of Object.entries(this.store.state.lights)) scene.setLightState(id, state);
      this.v1Unsub = this.store.on(({ id }) => scene.setLightState(id, this.store.state.lights[id]));
    } catch (error) {
      console.warn('Arvol: renderer unavailable', error);
      this.board.setUnavailable(true);
    }
    if (this.planError) this._showRefreshError();
  }

  _pickLight(id) {
    // Picking a lamp only selects it. An alias may represent the same device
    // as a different lamp in the unfiltered list.
    const lamp = this.tiles.get(id)?.lamp;
    if (!lamp || lamp.level !== this.level) return;
    // Pick the representative in the room that was hit, even if the home
    // list uses an alias of this circuit on another floor or in another room.
    if (lamp.room !== this.selectedRoom) this.selectRoom(lamp.room);
    const entity = this.plan.links.get(id);
    const visible = visibleLamps(this.plan, this.level, this.selectedRoom);
    const target = visible.find(item => item.id === id || (entity && this.plan.links.get(item.id) === entity));
    if (target) this.board.selectLight(target.id);
  }

  _groupAction(intent) {
    if (!this.board || !this._lights || this.planError || this._refreshing ||
        (!this.plan.demo && !this._online())) return;
    return this._lights.groupAction(intent);
  }

  _updateBoard() {
    const { model, links, demo } = this.plan;
    const locked = !!this.planError || !!this._refreshing;
    const lights = this._lights.controls(this.level, this.selectedRoom, locked);
    const groups = this._lights.groups(this.level, locked);
    const offline = !demo && !this._online();
    const hint = [
      offline && this.tr('已断开', 'Offline'),
      this.loadedPlanSource === 'draft' && this.tr('草稿', 'Draft'),
      demo && this.tr('演示', 'Demo'),
    ].filter(Boolean).join(this.tr('，', ', '));
    this.canEdit = Boolean(this.planId && this.home?.user?.is_admin);
    this.board.update({
      planId: this.planId || model.v1.id, title: this.titleText || model.name,
      status: !links.size && !demo && !this.plan.hasStaleBindings
        ? this.tr('尚未绑定灯光', 'No lights linked') : this._lightStatus(lights),
      hint, theme: this.themeName, view: this.viewMode, canEdit: this.canEdit, saved: this.canEdit, expanded: this.expanded,
      floors: model.levels, floorId: this.level,
      rooms: model.rooms.filter(room => room.level === this.level), roomId: this.selectedRoom,
      lights, groups,
    });
  }

  highlight(id, value) {
    const lamp = this.world?.lights?.get(id);
    if (!lamp || lamp.hoverGoal === value) return;
    lamp.hoverGoal = value;
    this.store.update(id, {});
  }

  updateRooms(level, selected = null) {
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
    this.selectRoom(selected);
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

  notice(zh, en) {
    this._notice = zh ? [zh, en] : null;
    this.message.textContent = this._notice ? this.tr(zh, en) : '';
    this.message.hidden = !this._notice;
  }

  _syncEditButton() {
    if (!this.editBtn) return;
    const isAdmin = Boolean(this.home?.user?.is_admin);
    this.editBtn.hidden = !this.planId || !isAdmin;
  }

  sync() {
    if (!this.board) this._syncEditButton();
    const editChanged = this.board && this.canEdit !== Boolean(this.planId && this.home?.user?.is_admin);
    // A changed snapshot already triggers a single render for all aliases.
    if (!this._lights.sync() && (editChanged || this.online !== this._online())) this._renderLights();
  }

  _renderLights() {
    const { demo } = this.plan;
    const online = this.online = this._online();
    this._refreshControls();
    if (this.board) return;
    this.summary();
    const draft = this.loadedPlanSource === 'draft';
    this.hint.hidden = !demo && online && !draft;
    this.hint.textContent = !online && !demo ? this.tr('已断开', 'Offline')
      : draft && demo ? this.tr('草稿演示', 'Draft demo')
      : draft ? this.tr('草稿', 'Draft') : this.tr('演示', 'Demo');
  }

  paint(id) {
    const { tile, input, button, info } = this.tiles.get(id);
    const busy = this._lights.isBusy(id);
    const s = this.store.state.lights[id];
    const dim = s.dimmable;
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
    const lights = this._lights;
    if (!tile || !lights || lights.isBusy(id) || tile.button?.disabled || this.planError || this._refreshing) return;
    if (!this.plan.demo) this.notice('');
    try {
      await lights.send(id, percent);
    } catch {
      if (lights === this._lights && this.tiles?.get(id) === tile && !this.planError) {
        this.notice('操作失败，请检查设备和控制权限。', 'Could not control this light. Check the device and your permissions.');
      }
    }
  }
}

if (!customElements.get('ha-house-control')) {
  customElements.define('ha-house-control', HouseControl);
  (window.customCards ??= []).push({
    type: 'ha-house-control', name: 'Arvol', preview: true,
    get description() {
      return isChinese(globalThis.document?.documentElement?.lang || undefined)
        ? '在 3D 户型图上控制灯光' : 'Control your lights on a 3D floor plan.';
    },
  });
}
