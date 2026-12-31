import test from 'node:test';
import assert from 'node:assert/strict';
import { Raycaster, Vector3 } from 'three';
import { buildFloorArchitecture } from '../src/renderer/architecture.js';
import { MaterialLibrary } from '../src/renderer/materials.js';

function wall(start, end, extra = {}) {
  return {
    kind: 'interior', start, end, length: Math.hypot(end[0] - start[0], end[1] - start[1]),
    ...extra,
  };
}

function build(walls, openings = []) {
  const floor = {
    rooms: [], height: 2.8, walls, openings,
    bounds: { minX: -2, maxX: 2, minZ: -2, maxZ: 2 },
  };
  return buildFloorArchitecture(floor, new MaterialLibrary());
}

// Count distinct surfaces at the expected depth, ignoring triangle boundaries.
function surfaces(arch, origin, dir, distance) {
  arch.group.updateMatrixWorld();
  const meshes = [];
  arch.group.traverseVisible(o => { if (o.isMesh) meshes.push(o); });
  const hits = new Raycaster(new Vector3(...origin), new Vector3(...dir))
    .intersectObjects(meshes, false).filter(hit => Math.abs(hit.distance - distance) < 1e-5);
  return [...new Map(hits.map(hit => [hit.object, hit])).values()];
}

function checkCap(arch, x, z, height = 2.8) {
  const hits = surfaces(arch, [x, 3, z], [0, -1, 0], 3 - height);
  assert.equal(hits.length, 1, `one cap at ${x}, ${z} (height ${height})`);
  assert.equal(hits[0].face.materialIndex, 2);
}

test('contrasting walls meet at just one visible face, also when lowered or reversed', () => {
  for (const flipA of [true, false]) for (const flipB of [true, false]) {
    const a = [[0, 0], [2, 0]], b = [[0, 0], [0, 2]];
    const arch = build([
      wall(...(flipA ? a.reverse() : a), { material: 'matte_black' }),
      wall(...(flipB ? b.reverse() : b)), wall([0, 0], [-2, 0], { kind: 'open' }),
    ]);
    for (const height of [2.8, .48]) {
      if (height === .48) arch.setViewDirection(1, 1, true, 15);
      for (const x of [-.05, -.023, .016, .055]) {
        for (const z of [-.051, -.014, .024, .042]) checkCap(arch, x, z, height);
        const hits = surfaces(arch, [x, .37, -1], [0, 0, 1], .94);
        assert.equal(hits.length, 1);
        assert.equal(hits[0].face.materialIndex, 0);
      }
    }
  }
});

test('straight, T and cross junctions share their centre without doubled caps', () => {
  const walls = [
    wall([-2, 0], [0, 0]), wall([0, 0], [2, 0]),
    wall([0, 0], [0, 2], { thickness: .2 }), wall([0, -2], [0, 0]),
  ];
  for (const count of [2, 3, 4]) {
    const arch = build(walls.slice(0, count));
    for (const x of [-.089, -.047, .026, .073]) {
      for (const z of [-.052, -.013, .02, .054]) checkCap(arch, x, z);
    }
  }
});

test('angled junctions survive rotation and changes of thickness', () => {
  const arch = build([wall([0, 0], [2, 0]), wall([1, 2], [0, 0], { thickness: .2 })]);
  for (const x of [-.03, .02, .04]) for (const z of [-.03, .01, .04]) checkCap(arch, x, z);
  checkCap(arch, -.12, -.055); // outside the original rectangular ends
});

test('a standalone partition ends at the surface of an unsplit wall', () => {
  const host = wall([-2, 0], [2, 0]);
  for (const end of [[0, 2], [1, 2]]) {
    const arch = build([host, wall(end, [0, 0], { kind: 'partition' })]);
    for (const z of [.01, .05, .07, .09]) checkCap(arch, .025, z);
  }
});

test('a railing ends flush with a solid wall, including handrail and lowered base', () => {
  const arch = build([
    wall([0, 0], [2, 0], { kind: 'railing', thickness: .1, height: 1, outwardNormal: [0, -1] }),
    wall([0, 0], [0, 2], { kind: 'exterior', outwardNormal: [-1, 0] }),
  ]);
  checkCap(arch, .09, -.04);
  assert.equal(surfaces(arch, [.101, 3, .01], [0, -1, 0], 2).length, 1);
  arch.setViewDirection(-1, -1, true);
  for (const x of [.09, .11]) checkCap(arch, x, -.04, .14);
});

test('bay seat and lintel stay outside the host wall in either direction', () => {
  for (const sign of [-1, 1]) {
    const arch = build([wall([0, 0], [2, 0], { id: 'host', kind: 'exterior', outwardNormal: [0, sign] })], [{
      wallId: 'host', hostAttached: true, offset: .4, width: 1.2,
      kind: 'window', subtype: 'bay', sillHeight: .5, height: 2.12, bayDepth: .5,
    }]);
    for (const z of [.07, .12, .55]) {
      checkCap(arch, .91, sign * z);
      checkCap(arch, .91, sign * z, .5);
    }
    const hits = surfaces(arch, [1, .3, -sign], [0, 0, sign], .9);
    assert.equal(hits.length, 1);
  }
});
