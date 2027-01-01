import assert from 'node:assert/strict';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { buildSync } from 'esbuild';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Keep real Three.js geometry, raycasting and cameras. Only replace the GPU.
const { outputFiles } = buildSync({
  entryPoints: ['src/renderer/scene.js'], bundle: true, format: 'cjs',
  external: ['three'], write: false,
});

function plan(id) {
  const room = { id: 'room', polygon: [[0, 0], [6, 0], [6, 6], [0, 6]] };
  return { id, schemaVersion: '1.0', floors: [{
    id: 'ground', rooms: [room], height: 2.8, walls: [], openings: [],
    furniture: [{ id: 'bed', type: 'bed', roomId: room.id, position: [3, 3] }],
    deviceAnchors: [{ id: 'lamp', kind: 'light', roomId: room.id, position: [3, 3] }],
  }] };
}

function setup(t, options = {}, rawPlan = plan('first')) {
  const canvas = Object.assign(new EventTarget(), {
    style: {}, clientWidth: 500, clientHeight: 500,
    getBoundingClientRect() { return { width: this.clientWidth, height: this.clientHeight, left: 0, top: 0 }; },
  });
  const document = Object.assign(new EventTarget(), { createElement: () => ({ getContext: () => null }) });
  const gpu = { frames: 0 };
  class Renderer {
    shadowMap = {};
    setPixelRatio() {}
    setSize(w, h) { gpu.size = [w, h]; }
    render(scene, camera) {
      scene.updateMatrixWorld();
      camera.updateMatrixWorld();
      gpu.frames++;
      gpu.camera = camera.position.toArray();
      gpu.lens = camera;
      gpu.background = scene.background;
      gpu.bed = null;
      scene.traverse(o => { if (o.userData.id === 'bed' && o.userData.dimensions) gpu.bed = o; });
    }
    dispose() {}
  }
  const module = {};
  runInNewContext(outputFiles[0].text, {
    module, require: () => ({ ...THREE, RoundedBoxGeometry, WebGLRenderer: Renderer }), window: {}, document,
    performance, requestAnimationFrame: () => 1, cancelAnimationFrame() {}, structuredClone,
  });
  const moves = [], toggles = [];
  const scene = module.exports.createFloorPlanScene(canvas, rawPlan, {
    viewMode: 'top', editable: true,
    onMoveFurniture: item => moves.push(item), onLightToggle: id => toggles.push(id),
    ...options,
  });
  t.after(() => scene.dispose());
  function pointer(type, x = 250, pointerId = 1) {
    canvas.dispatchEvent(Object.assign(new Event(type), { pointerId, button: 0, clientX: x, clientY: 250 }));
  }
  const startDrag = () => {
    scene.setSelected({ kind: 'furniture', id: 'bed' });
    pointer('pointerdown');
    pointer('pointermove', 290);
    assert.notEqual(gpu.bed.position.x, 3);
  };
  return { canvas, document, gpu, moves, pointer, scene, startDrag, toggles };
}

test('editing uses local light height on the active floor throughout camera and plan changes', t => {
  const home = plan('two-storey');
  const light = { id: 'strip', kind: 'light', roomId: 'study', position: [3.1, 3.5], elevation: 1.5, subtype: 'strip' };
  home.floors.push({
    id: 'upper', elevation: 3.8,
    rooms: [{ ...home.floors[0].rooms[0], id: 'study' }],
    deviceAnchors: [light],
  });
  let points, badges;
  const { canvas, scene, toggles } = setup(t, {
    floorId: 'upper', editable: false, viewMode: 'isometric', onProject(list, angle, rooms) { points = list; badges = rooms; },
  }, home);

  function check() {
    assert.equal(scene.floorId, 'upper');
    assert.equal(points.length, 1);
    assert.equal(points[0].id, light.id);
    assert.equal(badges.length, 1);
    assert.equal(badges[0].id, 'study');
    const center = scene.project(3, 1.24, 3);
    assert.ok(Math.hypot(badges[0].x - center.x, badges[0].y - center.y) < 1e-8);
    const [x, z] = light.position;
    const projected = scene.project(x, light.elevation, z);
    assert.ok(Math.hypot(projected.x - points[0].x, projected.y - points[0].y) < 1e-8);
    const [u, v] = scene.unproject(points[0].x, points[0].y, light.elevation);
    assert.ok(Math.hypot(x - u, z - v) < 1e-8);
    const ground = scene.project(x, 0, z);
    const [a, b] = scene.unproject(ground.x, ground.y);
    assert.ok(Math.hypot(x - a, z - b) < 1e-8);
  }
  check();
  canvas.clientWidth = 360;
  scene.resize();
  scene.setCamera({ azimuth: 147, zoom: 1.2 });
  check();
  light.position = [2.9, 2.7];
  scene.setPlan(home);
  check();
  scene.setViewMode('top', { instant: true });
  check();
  scene.setFloor('ground');
  scene.resize();
  assert.equal(points[0].id, 'lamp');
  assert.deepEqual(toggles, []);
});

test('narrow control views retain depth precision and room focus keeps foreground geometry', t => {
  const { canvas, gpu, scene } = setup(t, { editable: false, viewMode: 'isometric', onProject() {} });
  const home = plan('two-rooms');
  home.floors[0].rooms.push({ id: 'rear', polygon: [[2, -2], [4, -2], [4, 0], [2, 0]] });
  scene.setPlan(home);
  canvas.clientWidth = 150;
  canvas.clientHeight = 640;
  scene.resize();
  scene.setCamera({ azimuth: 0, elevation: 12, zoom: 2 });
  const distantNear = gpu.lens.near;
  const depth = (y, z) => (new THREE.Vector3(3, y, z).project(gpu.lens).z + 1) / 2;
  const checkClipping = () => {
    const front = depth(2.8, 6), back = depth(0, -2);
    assert.ok(0 < front && front < back && back < 1, 'both rooms fit between the clipping planes');
  };
  checkClipping();
  assert.ok(depth(1, 3) - depth(1, 3.004) > 1 / (2 ** 24 - 1), '4 mm spans a 24-bit depth step');

  canvas.clientWidth = 640;
  scene.resize();
  scene.focusRoom('rear');
  scene.zoomBy(4);
  scene.resize();
  assert.ok(gpu.lens.near > 0 && gpu.lens.near < distantNear);
  checkClipping();
});

test('control overlays follow zoom, rotation, active floor and context restoration', t => {
  let points, azimuth;
  const { canvas, gpu, scene, toggles } = setup(t, {
    editable: false,
    onProject(list, angle) { points = list; azimuth = angle; },
  });
  assert.equal(gpu.background, null);
  assert.equal(points[0].id, 'lamp');
  assert.equal(azimuth, 0);
  const home = plan('home');
  home.floors[0].deviceAnchors[0].position = [4, 3];
  home.floors.push({ ...home.floors[0], id: 'upper', deviceAnchors: [] });
  scene.setPlan(home);
  scene.setViewMode('top', { instant: true });
  const x = points[0].x;
  assert.ok(x > .5 && x < 1 && points[0].y > 0 && points[0].y < 1);
  scene.zoomBy(1.3);
  scene.resize();
  assert.ok(points[0].x > x);
  scene.zoomBy(1 / 1.3);
  for (const value of [0, NaN, -1, Infinity]) scene.zoomBy(value);
  scene.resize();
  assert.ok(Math.abs(points[0].x - x) < 1e-6);
  scene.setCamera({ azimuth: 180 });
  assert.equal(azimuth, 180);
  assert.ok(points[0].x < .5);
  scene.setFloor('upper');
  scene.resize();
  assert.equal(points.length, 0);
  scene.setFloor('ground');
  canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
  canvas.dispatchEvent(new Event('webglcontextrestored'));
  assert.equal(points[0].id, 'lamp');
  scene.setEditable(true);
  scene.resize();
  assert.ok(gpu.background.isColor);
  scene.setEditable(false);
  scene.resize();
  assert.equal(gpu.background, null);
  assert.deepEqual(toggles, []);
});

test('a second finger cancels a furniture preview without moving it or toggling a light', t => {
  const { gpu, scene, moves, pointer, startDrag, toggles } = setup(t);
  pointer('pointerdown');
  pointer('pointerup');
  assert.equal(scene.selected.id, 'bed');
  startDrag();
  pointer('pointerdown', 180, 2);
  pointer('pointermove', 130, 2);
  pointer('pointerup', 130, 2);
  pointer('pointerup', 290);
  assert.equal(gpu.bed.position.x, 3);
  assert.deepEqual(moves, []);
  assert.deepEqual(toggles, []);
  scene.setViewMode('top', { instant: true });
  startDrag();
  pointer('pointerup', 290);
  assert.equal(moves.length, 1);
});

test('capture, visibility, resize and view changes roll back an interrupted edit', t => {
  const { canvas, document, gpu, moves, pointer, scene, startDrag } = setup(t);
  for (const interrupt of [
    () => pointer('lostpointercapture'),
    () => pointer('pointercancel'),
    () => { document.hidden = true; document.dispatchEvent(new Event('visibilitychange')); },
    () => { canvas.clientWidth = 0; scene.resize(); },
    () => scene.resetView(),
    () => scene.setEditable(false),
  ]) {
    startDrag();
    interrupt();
    pointer('pointerup', 290);
    assert.equal(gpu.bed.position.x, 3);
    assert.equal(moves.length, 0);
    document.hidden = false;
    document.dispatchEvent(new Event('visibilitychange'));
    canvas.clientWidth = 500;
    scene.resize();
  }
});

test('a new plan resets focus and selection, and WebGL restoration redraws at the current size', t => {
  const { canvas, gpu, scene, startDrag, moves, pointer } = setup(t);
  const initial = gpu.camera;
  scene.focusRoom('room');
  scene.setCamera({ zoom: .5, azimuth: 87 });
  scene.setSelected({ kind: 'furniture', id: 'bed' });
  scene.setPlan(plan('second'));
  assert.equal(scene.selected, null);
  assert.deepEqual(gpu.camera, initial);
  startDrag();
  const lost = new Event('webglcontextlost', { cancelable: true });
  canvas.dispatchEvent(lost);
  assert.ok(lost.defaultPrevented);
  const frames = gpu.frames;
  pointer('pointerup', 290);
  canvas.clientWidth = 390;
  scene.resize();
  assert.equal(gpu.frames, frames);
  canvas.dispatchEvent(new Event('webglcontextrestored'));
  assert.ok(gpu.frames > frames);
  assert.deepEqual(gpu.size, [390, 500]);
  assert.equal(gpu.bed.position.x, 3);
  assert.equal(moves.length, 0);
  scene.dispose();
  const final = gpu.frames;
  canvas.dispatchEvent(new Event('webglcontextrestored'));
  assert.equal(gpu.frames, final);
});

test('returning from a hidden WebView repairs a stale drawing buffer without a resize callback', t => {
  const { canvas, document, gpu, scene } = setup(t);
  scene.setViewMode('top', { instant: true });
  for (const [w,h] of [[470,300], [0,0], [375,323], [524,550]]) {
    document.hidden = true;
    document.dispatchEvent(new Event('visibilitychange'));
    canvas.clientWidth = w;
    canvas.clientHeight = h;
    const old = gpu.size;
    document.hidden = false;
    document.dispatchEvent(new Event('visibilitychange'));
    assert.deepEqual(gpu.size, w && h ? [w,h] : old);
    assert.equal(scene.viewMode, 'top');
  }
});
