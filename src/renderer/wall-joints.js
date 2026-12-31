import * as THREE from 'three';

export function wallThickness(wall) {
  return wall.thickness || (wall.kind === 'exterior' ? .2 : .12);
}

// A partition can end midway along a continuous wall, with no node on
// the latter. Terminate all three vertices on the host's near face.
function buttAgainstHost(ray, host) {
  const sin = ray.x * host.z - ray.z * host.x;
  if (Math.abs(sin) < .25) return false;
  const center = ray.sign * host.half / Math.abs(sin);
  const slope = ray.half * (ray.x * host.x + ray.z * host.z) / sin;
  ray.offsets[0] = center - slope;
  ray.offsets[1] = center;
  ray.offsets[2] = center + slope;
  return true;
}

// At each node, intersect adjacent wall edges in angular order. Each pair
// shares one seam from the centre of the node to the intersection. Keeping
// that centre vertex also closes T and cross junctions of unequal thickness.
export function wallJoints(walls) {
  const nodes = new Map();
  const runs = [];
  const joints = new Map();
  for (const wall of walls) {
    const dx = wall.end[0] - wall.start[0];
    const dz = wall.end[1] - wall.start[1];
    const length = Math.hypot(dx, dz);
    if (!length) continue;
    const joint = { start: [0, 0, 0], end: [0, 0, 0] }; // X offsets at -Z, centre, +Z
    joints.set(wall, joint);
    for (const sign of [1, -1]) {
      const side = sign === 1 ? 'start' : 'end';
      const key = wall[side].join(',');
      const x = sign * dx / length;
      const z = sign * dz / length;
      if (!nodes.has(key)) nodes.set(key, []);
      const ray = {
        x, z, sign, angle: Math.atan2(z, x), half: wallThickness(wall) / 2,
        wall, length, point: wall[side], offsets: joint[side],
      };
      nodes.get(key).push(ray);
      if (sign === 1) runs.push(ray);
    }
  }
  for (const rays of nodes.values()) {
    if (rays.length === 1) {
      const [ray] = rays;
      if (ray.wall.kind !== 'partition') continue;
      for (const host of runs) {
        if (host.wall === ray.wall) continue;
        const dx = ray.point[0] - host.point[0];
        const dz = ray.point[1] - host.point[1];
        if (Math.abs(dx * host.z - dz * host.x) > .0001) continue;
        const along = dx * host.x + dz * host.z;
        if (along > 0 && along < host.length && buttAgainstHost(ray, host)) break;
      }
      continue;
    }
    // Keep the end of a tall wall square above a low balcony railing.
    if (rays.length === 2) {
      const rail = rays.find(r => r.wall.kind === 'railing');
      const solid = rays.find(r => r.wall.kind !== 'railing');
      if (rail && solid && Math.abs(rail.x * solid.x + rail.z * solid.z) < 1e-6) {
        solid.offsets.fill(-solid.sign * rail.half);
        buttAgainstHost(rail, solid);
        continue;
      }
    }
    rays.sort((a, b) => a.angle - b.angle);
    for (let i = 0; i < rays.length; i++) {
      const a = rays[i];
      const b = rays[(i + 1) % rays.length];
      const sin = a.x * b.z - a.z * b.x;
      if (Math.abs(sin) < 1e-6) continue; // Straight runs butt at the node.
      const cos = a.x * b.x + a.z * b.z;
      const da = (b.half + a.half * cos) / sin;
      const db = (a.half + b.half * cos) / sin;
      // Limit spikes at very acute angles or a nearly straight change in thickness.
      const limit = 4 * Math.max(a.half, b.half);
      const scale = Math.min(1, limit / Math.max(Math.abs(da), Math.abs(db)));
      a.offsets[a.sign === 1 ? 2 : 0] = a.sign * da * scale;
      b.offsets[b.sign === 1 ? 0 : 2] = b.sign * db * scale;
    }
  }
  return joints;
}

export function wallGeometry(length, height, thickness, start, end) {
  if (!start?.some(Boolean) && !end?.some(Boolean)) {
    return new THREE.BoxGeometry(length, height, thickness);
  }
  const geometry = new THREE.BoxGeometry(length, height, thickness, 1, 1, 2);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const side = Math.sign(z) + 1;
    const left = start?.[side] ?? 0;
    const right = end?.[side] ?? 0;
    // A short pier between a corner and an opening must never turn inside out.
    const inset = Math.max(0, left) + Math.max(0, -right);
    const scale = inset > length - .001 ? (length - .001) / inset : 1;
    const x = pos.getX(i);
    const shift = x < 0 ? left * (left > 0 ? scale : 1) : right * (right < 0 ? scale : 1);
    pos.setX(i, x + shift);
  }
  geometry.computeVertexNormals();
  return geometry;
}
