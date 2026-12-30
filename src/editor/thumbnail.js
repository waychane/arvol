import { createFloorPlanScene } from '../renderer/scene.js';

const width = 800, height = 500;

// Measure the rendered silhouette rather than the floor's rectangular bounds.
// Ignore the faint edges of the contact shadow when centering L-shaped plans.
function frame(source) {
  const output = document.createElement('canvas');
  output.width = width;
  output.height = height;
  const ctx = output.getContext('2d');
  if (!ctx) throw Error('Thumbnail canvas unavailable');
  const w = width / 4, h = height / 4;
  ctx.drawImage(source, 0, 0, w, h);
  const rgba = ctx.getImageData(0, 0, w, h).data;
  let left = w, right = 0, top = h, bottom = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (rgba[4 * (y * w + x) + 3] < 40) continue;
      left = Math.min(left, x);
      right = Math.max(right, x + 1);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y + 1);
    }
  }
  if (right <= left || bottom <= top) throw Error('Empty floor snapshot');
  const scale = Math.min(width * .89 / (right - left), height * .86 / (bottom - top));
  ctx.clearRect(0, 0, width, height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, (width - (left + right) * scale) / 2,
    (height - (top + bottom) * scale) / 2, w * scale, h * scale);
  return output;
}

// Use the card's transparent canvas, cutaway walls and natural lighting without
// the card UI. No HA connection, light state or stored camera zoom is needed.
export async function makeThumb(plan) {
  const canvas = document.createElement('canvas');
  // The scene measures CSS pixels and applies its own capped device ratio.
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.style.cssText = 'position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none;';
  canvas.style.width = (width * 1.2 / dpr) + 'px';
  canvas.style.height = (height * 1.2 / dpr) + 'px';
  canvas.setAttribute('aria-hidden', 'true');
  const camera = {
    azimuth: plan.camera?.azimuth ?? 32,
    elevation: Math.min(56, Math.max(40, plan.camera?.elevation ?? 49)),
    zoom: 1,
  };
  let scene, result;
  document.body.appendChild(canvas);
  try {
    // Initial resize renders synchronously. Capture before the first RAF.
    scene = createFloorPlanScene(canvas, { ...plan, camera }, {
      theme: 'natural', viewMode: 'isometric', onProject() {},
    });
    result = frame(canvas);
  } finally {
    scene?.dispose();
    canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
    canvas.remove();
  }
  // Encode asynchronously after releasing the GPU context. Browsers without
  // a WebP encoder fall back to PNG.
  const blob = await new Promise(resolve => result.toBlob(resolve, 'image/webp', .92));
  if (!blob) throw Error('Thumbnail encoding failed');
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

// Bound both GPU work and memory. The cache lives only as long as this panel,
// never in localStorage. Different accounts must not share stored floor images.
const caches = new WeakMap();
let renderQueue = Promise.resolve();

export function queueThumbnail(host, key, load, current, onPlan) {
  let cache = caches.get(host);
  if (!cache) caches.set(host, cache = new Map());
  const work = renderQueue.then(async () => {
    if (!current()) return;
    if (cache.has(key)) return cache.get(key);
    const plan = await load();
    if (!current() || !plan) return;
    onPlan(plan);
    if (!plan.floors?.[0]?.rooms?.length) return;
    await new Promise(resolve => requestAnimationFrame(resolve));
    if (!current()) return;
    const url = await makeThumb(plan);
    if (current()) {
      if (cache.size >= 12) cache.delete(cache.keys().next().value);
      cache.set(key, url);
    }
    return url;
  });
  renderQueue = work.catch(() => {});
  return work;
}

// Keep a first-floor drawing if WebGL is unavailable or context creation fails.
// Only finite coordinate pairs enter SVG attributes, never names from a plan.
export function floorDrawing(plan) {
  const polygons = (plan?.floors?.[0]?.rooms || []).map(r => r.polygon).filter(points =>
    Array.isArray(points) && points.length >= 3 && points.every(pt =>
      Array.isArray(pt) && pt.length === 2 && pt.every(Number.isFinite)));
  if (!polygons.length) return '';
  const pts = polygons.flat();
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  const w = Math.max(...xs) - x, h = Math.max(...ys) - y;
  const parts = polygons.map((pts, i) => {
    const color = ['#e0c8ac', '#fbfaf5', '#dbddd8'][i % 3];
    return `<polygon fill="${color}" stroke="#525650" stroke-width=".09" points="${pts.map(p => p.join(',')).join(' ')}"/>`;
  });
  return `<svg aria-hidden="true" viewBox="${x-.2} ${y-.2} ${w+.4} ${h+.4}">${parts.join('')}</svg>`;
}
