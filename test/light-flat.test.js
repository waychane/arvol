import assert from 'node:assert/strict';
import test from 'node:test';
import { flatScene } from '../src/editor/light-flat.js';

// Exercise the DOM transform with no WebGL dependency, using a plain 2D path sink.
function setup(t) {
  const methods = 'save restore beginPath closePath lineTo moveTo fill clip stroke rect arc resetTransform clearRect scale rotate translate';
  const context = Object.fromEntries(methods.split(' ').map(name => [name, () => {}]));
  const canvas = Object.assign(new EventTarget(), {
    style: {}, clientWidth: 750, clientHeight: 380,
    getContext: type => type === '2d' ? context : null,
    getBoundingClientRect() { return { width: this.clientWidth, height: this.clientHeight, left: 10, top: 20 }; },
  });
  const plan = {
    id: 'home',
    floors: [
      { id: 'ground', rooms: [{ id: 'hall', rect: [0, 0, 5, 3] }], deviceAnchors: [] },
      {
        id: 'upper',
        rooms: [{ id: 'study', rect: [0, 0, 4, 3], floorMaterial: 'walnut' }],
        furniture: [{ type: 'desk', position: [1, 1] }],
        openings: [{ kind: 'door', subtype: 'double', from: [1, 0], to: [3, 0], swing: 'outward_right' }],
        deviceAnchors: [
          { id: 'lamp', roomId: 'study', kind: 'light', subtype: 'strip', position: [2.5, 1.5] },
          { id: 'thermometer', roomId: 'study', kind: 'sensor', position: [3, 1] },
        ],
      },
    ],
  };
  const frames = [];
  const scene = flatScene(canvas, plan, (points, azimuth) => {
    assert.equal(azimuth, 0);
    frames.push(points);
  }, 'upper');
  t.after(() => scene.dispose());
  return { scene, plan, canvas, frames };
}

test('2D light editor keeps HTML pins aligned through zoom, fold and floor changes', t => {
  const { scene, plan, canvas, frames } = setup(t);
  const light = plan.floors[1].deviceAnchors[0];
  function check() {
    assert.equal(scene.floorId, 'upper');
    const [x, z] = light.position;
    const pin = scene.project(x, 2.4, z);
    assert.deepEqual(frames.at(-1), [{ id: 'lamp', ...pin }]);
    const [a, b] = scene.unproject(pin.x, pin.y, 2.4);
    assert.ok(Math.hypot(a - x, b - z) < 1e-8);
  }
  check();
  const first = frames.at(-1)[0];
  scene.zoomBy(1.25);
  assert.ok(frames.at(-1)[0].x > first.x);
  check();
  canvas.clientWidth = 0;
  scene.resize();
  assert.equal(canvas.width, 750);
  canvas.clientWidth = 360;
  scene.resize();
  check();
  scene.focusRoom('study');
  light.position = [1.4, 2.3];
  scene.setPlan(plan);
  check();
  scene.setFloor('ground');
  assert.deepEqual(frames.at(-1), []);
  scene.setFloor('upper');
  check();
  plan.floors.pop();
  scene.setPlan(plan);
  assert.equal(scene.floorId, 'ground');
  assert.deepEqual(frames.at(-1), []);
});

test('2D pan and wheel preserve the picked point and stop after disposal', t => {
  const { canvas, scene, frames } = setup(t);
  const pointer = (type, x) => canvas.dispatchEvent(Object.assign(new Event(type), {
    pointerId: 1, button: 0, x, y: 90, clientX: x, clientY: 90,
  }));
  const first = frames.at(-1)[0];
  pointer('pointerdown', 150);
  pointer('pointermove', 200);
  pointer('pointerup', 200);
  assert.ok(Math.abs((frames.at(-1)[0].x - first.x) * canvas.clientWidth - 50) < 1e-8);
  const wheel = () => canvas.dispatchEvent(Object.assign(new Event('wheel', { cancelable: true }), {
    deltaY: -80, clientX: 310, clientY: 210,
  }));
  const before = scene.unproject(.4, .5);
  assert.equal(wheel(), false);
  const after = scene.unproject(.4, .5);
  assert.ok(Math.hypot(before[0] - after[0], before[1] - after[1]) < 1e-8);
  scene.dispose();
  const count = frames.length;
  assert.equal(wheel(), true);
  scene.resize();
  assert.equal(frames.length, count);
});

test('2D light updates share a redraw and pending updates stop with the editor', async t => {
  const { scene, frames } = setup(t);
  const count = frames.length;
  scene.setLightState('lamp', { on: true });
  scene.setLightState('lamp', { on: true, brightness: .5 });
  await Promise.resolve();
  assert.equal(frames.length, count + 1);
  assert.deepEqual(frames.at(-1), frames[0]);
  scene.setLightState('lamp', { on: false });
  scene.dispose();
  await Promise.resolve();
  assert.equal(frames.length, count + 1);
});
