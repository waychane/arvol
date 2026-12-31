import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, BoxGeometry, Vector3 } from 'three';
import { buildFurnitureItem } from '../src/renderer/furniture.js';
import { MaterialLibrary } from '../src/renderer/materials.js';

// Work in the item's own axes. Touching edges are fine, overlapping boxes
// sharing an outward plane compete for the same depth samples.
function sharedFaces(item) {
  const boxes = [];
  item.updateMatrixWorld(true);
  item.traverse(part => {
    if (part.geometry instanceof BoxGeometry && part.quaternion.equals(item.quaternion)) {
      boxes.push(new Box3().setFromObject(part, true));
    }
  });
  assert.ok(boxes.length > 1, 'expected multiple box components');
  const result = [];
  for (const [i, a] of boxes.entries()) {
    for (let j = i + 1; j < boxes.length; j++) {
      const b = boxes[j];
      const overlap = a.clone().intersect(b).getSize(new Vector3());
      if (Math.min(overlap.x, overlap.y, overlap.z) < 0.0001) continue;
      for (const axis of ['x', 'y', 'z']) {
        for (const side of ['min', 'max']) {
          if (axis === 'y' && side === 'min') continue; // undersides
          if (Math.abs(a[side][axis] - b[side][axis]) < 0.0001) result.push([i, j, axis, side]);
        }
      }
    }
  }
  return result;
}

for (const type of ['double_bed', 'single_bed', 'sofa', 'armchair', 'bookshelf', 'shower']) {
  test(`${type} parts do not share exposed planes`, () => {
    for (const low of [false, true]) {
      const materials = new MaterialLibrary('natural', [], low);
      for (const subtype of type === 'sofa' ? ['standard', 'sectional'] : ['standard']) {
        const item = buildFurnitureItem({ type, subtype, position: [0, 0] }, materials);
        assert.deepEqual(sharedFaces(item), []);
      }
    }
  });
}
