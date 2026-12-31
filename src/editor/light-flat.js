import { FLOOR_MATERIALS } from '../model/constants.js';
import { normalizeFloorPlan } from '../model/normalization.js';
import { fittedStripLength } from '../renderer/lighting.js';

// Draw in plan metres. A single transform drives both the drawing and the HTML pins.
export function flatScene(canvas, rawPlan, onProject, floorId) {
  const c = canvas.getContext('2d');
  if (!c) throw new Error('Canvas 2D unavailable');
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const pointers = new Map();
  const brightness = new Map();
  const events = new AbortController();
  let queued = false;
  let plan = normalizeFloorPlan(rawPlan);
  let floor = plan.floors.find(f => f.id === floorId) ?? plan.floors[0];
  let roomId = null;
  let w, h, scale, cx, cz, panX = 0, panZ = 0, zoom = 1;

  // The orthographic fallback ignores height but uses the same pin API as 3D.
  const project = (x, y, z) => ({ x: .5 + (x - cx) * scale / w, y: .5 + (z - cz) * scale / h });
  const unproject = (u, v) => [cx + (u - .5) * w / scale, cz + (v - .5) * h / scale];
  const line = (a, b, color, width) => {
    c.beginPath(); c.moveTo(...a); c.lineTo(...b);
    c.strokeStyle = color; c.lineWidth = Math.max(.75 / scale, width); c.stroke();
  };
  function surface(room) {
    const pattern = FLOOR_MATERIALS[room.floorMaterial]?.pattern;
    const wood = pattern === 'planks';
    c.save(); c.beginPath();
    for (const p of room.polygon) c.lineTo(...p);
    c.closePath();
    c.fillStyle = room.floorMaterial === 'walnut' ? '#dbc5ad' : pattern === 'tiles' ? '#e3e2dc' : '#ede9df';
    c.fill(); c.clip();
    const { minX, maxX, minZ, maxZ } = room.bounds, step = wood ? .19 : .72;
    // Skip subpixel seams on very large plans. Keep loops bounded even for
    // extreme coordinates in imported or unfinished rooms.
    if ((!wood && pattern !== 'tiles') || step * scale < 3 || Math.max(maxX - minX, maxZ - minZ) / step > 1024) {
      c.restore();
      return;
    }
    const seam = wood ? '#88633b21' : '#736e631a';
    const startZ = Math.floor(minZ / step) * step;
    for (let i = 0; i < 1025 && startZ + i * step < maxZ; i++) {
      const z = startZ + i * step;
      line([minX, z], [maxX, z], seam, .008);
      if (wood) for (let offset = (i % 3) * .58; offset < maxX - minX; offset += 1.74)
        line([minX + offset, z], [minX + offset, z + step], seam, .008);
    }
    if (!wood) {
      const startX = Math.ceil(minX / step) * step;
      for (let offset = 0; offset < maxX - startX; offset += step)
        line([startX + offset, minZ], [startX + offset, maxZ], seam, .008);
    }
    c.restore();
  }
  function furniture(item) {
    const { width: a, depth: b } = item.dimensions, kind = item.type || '';
    c.save(); c.translate(...item.position); c.rotate(-item.rotation * Math.PI / 180);
    c.translate(-a / 2, -b / 2);
    const box = (x, y, width, depth, fill, r = .03) => {
      c.beginPath();
      if (c.roundRect) c.roundRect(x, y, width, depth, r);
      else c.rect(x, y, width, depth);
      c.fillStyle = fill; c.fill();
      c.strokeStyle = '#594c413f'; c.lineWidth = Math.max(.012, .7 / scale); c.stroke();
    };
    const ivory = '#faf8f2', stone = '#c1b9b0';
    if (kind === 'rug') box(0, 0, a, b, '#b4aca19c');
    else if (kind.endsWith('_bed')) {
      box(0, 0, a, b, ivory, .08);
      for (const x of [.06, .53]) box(a * x, .09, a * .41, b * .19, ivory, .07);
      box(0, b * .32, a, b * .68, '#e7ded2', .06);
      line([0, b * .41], [a, b * .41], '#aaa095', .015);
    } else if (kind === 'sofa') {
      box(0, 0, a, b, stone, .12);
      for (const x of [.08, .505]) box(a * x, b * .25, a * .415, b * .7, '#dfd7cd', .09);
    } else if (kind === 'toilet' || kind === 'coffee_table') box(0, 0, a, b, ivory, .4);
    else if (kind === 'tv' || kind === 'stove') box(0, 0, a, b, '#514f4b');
    else if (kind === 'sink' || kind === 'vanity') {
      box(0, 0, a, b, ivory); box(.07, .07, a - .14, b - .14, '#cccfcc', .05);
    } else if (kind === 'shower') box(0, 0, a, b, '#d0dddc');
    else {
      box(0, 0, a, b, kind === 'desk' ? '#b39779' : '#f1ede5', kind.endsWith('chair') ? .1 : .02);
      const bays = Math.min(32, Math.ceil(a / .8));
      if (kind !== 'desk') for (let i = 1; i < bays; i++)
        line([a * i / bays, 0], [a * i / bays, b], '#8c7e6e70', .012);
    }
    c.restore();
  }
  function opening(o) {
    if (!o.from || !o.to) return;
    const wall = floor.walls.find(t => t.id === o.wallId);
    const dx = o.to[0] - o.from[0], dz = o.to[1] - o.from[1], len = Math.hypot(dx, dz);
    c.save(); c.translate(...o.from); c.rotate(Math.atan2(dz, dx)); c.lineCap = 'butt';
    const glass = o.kind === 'window' || o.subtype?.includes('sliding');
    line([0, 0], [len, 0], glass ? '#e4eeef' : '#efeae2', (wall?.thickness || .14) + .018);
    if (glass) {
      for (const z of [-.035, .035]) line([0, z], [len, z], '#7f918f', .018);
      line([len / 2, -.05], [len / 2, .05], '#696e69', .04);
    } else if (o.kind === 'door' && o.swing !== 'none' && o.subtype !== 'pocket') {
      if (o.swing?.endsWith('right')) {
        c.translate(len, 0);
        c.scale(-1, 1);
      }
      c.scale(1, o.swing?.startsWith('out') ? -1 : 1);
      const leaves = ['double', 'french'].includes(o.subtype) ? 2 : 1;
      const radius = len / leaves;
      for (let i = 0; i < leaves; i++) {
        if (i) { c.translate(len, 0); c.scale(-1, 1); }
        c.beginPath(); c.arc(0, 0, radius, 0, Math.PI / 2);
        c.strokeStyle = '#968d7e'; c.lineWidth = Math.max(.012, .8 / scale); c.stroke();
        line([0, 0], [0, radius], '#756859', .038);
      }
    }
    c.restore();
  }
  function draw() {
    if (events.signal.aborted || !w || !h) return;
    c.resetTransform();
    c.clearRect(0, 0, canvas.width, canvas.height);
    if (!floor) return onProject([], 0);
    const room = floor.rooms.find(r => r.id === roomId);
    const b = room?.bounds || floor.bounds;
    const margin = room ? .85 : .5;
    scale = Math.min(w / (b.width + margin * 2), h / (b.depth + margin * 2)) / zoom;
    cx = (b.minX + b.maxX) / 2 + panX; cz = (b.minZ + b.maxZ) / 2 + panZ;
    c.scale(canvas.width / w, canvas.height / h); c.translate(w / 2, h / 2);
    c.scale(scale, scale); c.translate(-cx, -cz);
    for (const r of floor.rooms) surface(r);
    for (const rug of [true, false]) for (const f of floor.furniture)
      if ((f.type === 'rug') === rug) furniture(f);
    c.lineCap = 'square';
    for (const t of floor.walls) if (t.kind !== 'open')
      line(t.start, t.end, t.kind === 'railing' ? '#9c9b94' : '#635e56', t.thickness);
    for (const o of floor.openings) opening(o);
    const points = [];
    for (const a of floor.deviceAnchors) {
      if (a.kind !== 'light') continue;
      const [x, z] = a.position;
      const p = project(x, 0, z);
      const intensity = brightness.get(a.id);
      if (intensity) {
        c.save();
        c.globalAlpha = .1 + intensity * .18;
        c.beginPath();
        c.arc(x, z, .45, 0, 2 * Math.PI);
        c.fillStyle = '#ffb24e';
        c.fill();
        c.restore();
      }
      if (a.subtype === 'strip') {
        const polygon = floor.rooms.find(r => r.id === a.roomId)?.polygon;
        const angle = -a.rotation * Math.PI / 180, half = (a.length ?? fittedStripLength(a, polygon)) / 2;
        c.save(); c.translate(x, z); c.rotate(angle); c.lineCap = 'round';
        line([-half, 0], [half, 0], '#817464', .085);
        line([-half, 0], [half, 0], intensity ? '#ffbd5b' : '#fff9ed', .046);
        c.restore();
      }
      if (p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1) points.push({ id: a.id, ...p });
    }
    onProject(points, 0);
  }
  function cancelGesture() {
    for (const id of pointers.keys()) {
      if (canvas.hasPointerCapture?.(id)) canvas.releasePointerCapture(id);
    }
    pointers.clear();
  }
  function resize() {
    if (events.signal.aborted) return;
    const next = canvas.getBoundingClientRect();
    if (w !== next.width || h !== next.height) cancelGesture();
    w = next.width;
    h = next.height;
    if (!w || !h) return;
    const ratio = Math.min(globalThis.devicePixelRatio || 1, 3, 4096 / Math.max(w, h));
    const width = Math.max(1, Math.round(w * ratio));
    const height = Math.max(1, Math.round(h * ratio));
    if (width !== canvas.width) canvas.width = width;
    if (height !== canvas.height) canvas.height = height;
    draw();
  }
  function gesture() {
    const [a, b = a] = pointers.values();
    const rect = canvas.getBoundingClientRect();
    return {
      u: ((a.clientX + b.clientX) / 2 - rect.left) / w,
      v: ((a.clientY + b.clientY) / 2 - rect.top) / h,
      distance: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
    };
  }
  function move(prev, next) {
    if (!w || !h || !scale) return;
    const newZoom = clamp(zoom * prev.distance / next.distance, .35, 2.2);
    const k = newZoom / zoom;
    panX += ((prev.u - .5) - (next.u - .5) * k) * w / scale;
    panZ += ((prev.v - .5) - (next.v - .5) * k) * h / scale;
    zoom = newZoom;
    draw();
  }
  canvas.style.touchAction = 'none';
  const listen = (name, fn) => canvas.addEventListener(name, fn, { passive: false, signal: events.signal });
  listen('pointerdown', e => {
    if (!w || !h || e.button || pointers.size >= 2) return;
    canvas.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, e);
  });
  listen('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    const before = gesture();
    pointers.set(e.pointerId, e);
    move(before, gesture());
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    listen(type, e => pointers.delete(e.pointerId));
  listen('wheel', e => {
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    const u = (e.clientX - r.left) / w, v = (e.clientY - r.top) / h;
    move({ u, v, distance: Math.exp(e.deltaY * .0015) }, { u, v, distance: 1 });
  });
  function focusRoom(id) {
    cancelGesture();
    roomId = id;
    panX = panZ = 0;
    zoom = 1;
    draw();
  }
  resize();
  return {
    flat: true, resize, focusRoom, project, unproject,
    get floorId() { return floor?.id; },
    setPlan(nextPlan, { keepCamera = nextPlan.id === plan.id } = {}) {
      cancelGesture();
      plan = normalizeFloorPlan(nextPlan);
      const current = plan.floors.find(f => f.id === floor?.id);
      if (keepCamera && current) {
        floor = current;
        draw();
      } else {
        brightness.clear();
        floor = plan.floors[0];
        focusRoom(null);
      }
    },
    setLightState(id, state) {
      if (events.signal.aborted) return;
      const next = state?.on ? clamp(Number.isFinite(state.brightness) ? state.brightness : .8, .05, 1) : 0;
      if (next === (brightness.get(id) || 0)) return;
      if (next) brightness.set(id, next);
      else brightness.delete(id);
      // HA can report a whole floor at once. Batch its updates into one draw.
      if (!queued) {
        queued = true;
        queueMicrotask(() => { queued = false; draw(); });
      }
    },
    setFloor(id) {
      const next = plan.floors.find(f => f.id === id);
      if (!next || floor === next) return;
      floor = next;
      focusRoom(null);
    },
    zoomBy(factor) {
      if (!Number.isFinite(factor) || factor <= 0) return;
      zoom = clamp(zoom / factor, .35, 2.2);
      draw();
    },
    setCamera({ zoom: value } = {}) {
      if (Number.isFinite(value)) zoom = clamp(value, .35, 2.2);
      draw();
    },
    setViewMode() { focusRoom(roomId); },
    resetView() { focusRoom(null); },
    dispose() { events.abort(); cancelGesture(); },
  };
}
