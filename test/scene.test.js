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

function setup(t, options = {}) {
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
  const scene = module.exports.createFloorPlanScene(canvas, plan('first'), {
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
