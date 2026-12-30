/**
 * Captures real Headless Chrome Three.js WebGL rendered screenshots of:
 *  - All 3 benchmark floor plans (50m², 100m², 160m²): oblique 3D isometric, top view, mobile 390×844
 *  - All 3 visual themes (natural, architectural, night)
 *  - Classic preview.html backward-compatibility check
 *
 * Uses built-in Node 22 WebSocket + Chrome DevTools Protocol + SwiftShader WebGL2.
 * Override CHROME_PATH for another Chromium executable and HC_SCREENSHOT_DIR
 * for an output directory outside the tracked documentation.
 */

import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT_DIR = resolve(process.env.HC_SCREENSHOT_DIR || join(ROOT, 'docs', 'screenshots'));
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const BENCHMARKS = ['apt_50m2', 'apt_100m2', 'apt_160m2'];
mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.yaml': 'text/yaml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function startStaticServer() {
  return new Promise((resolveServer) => {
    const server = createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const rel = urlPath === '/' ? 'studio.html' : urlPath.replace(/^\/+/, '');
      const full = resolve(ROOT, rel);
      if (!full.startsWith(ROOT) || !existsSync(full)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[extname(full)] || 'application/octet-stream' });
      res.end(readFileSync(full));
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolveServer({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

async function waitForDevTools(profile, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const port = Number(readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]);
      if (!Number.isInteger(port) || port <= 0) throw Error('Waiting for debug port');
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch { /* retry */ }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Timed out waiting for Chrome DevTools Protocol');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.consoleErrors = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else if (msg.result?.exceptionDetails) {
          const detail = msg.result.exceptionDetails;
          reject(new Error(detail.exception?.description || detail.text));
        }
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.consoleErrors.push(msg.params?.exceptionDetails?.text || 'Runtime exception');
      }
    };
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

async function setViewport(cdp, width, height, mobile = false) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
}

async function snap(cdp, outPath, waitMs = 700) {
  await new Promise((r) => setTimeout(r, waitMs));
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(outPath, Buffer.from(data, 'base64'));
  console.log('Captured:', outPath);
}

// Benchmarks are test fixtures, not items in the Studio sample picker.
async function loadBenchmark(cdp, id, theme = 'natural') {
  const plan = JSON.parse(readFileSync(join(ROOT, 'examples', 'plans', id + '.json'), 'utf8'));
  if (plan.id !== id) throw Error('Unexpected benchmark ID: ' + id);
  await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const studio = window.__HOUSE_STUDIO__;
      studio.loadPlan(${JSON.stringify(plan)});
      if (!studio.getValidation().valid) throw Error('Invalid benchmark: ${id}');
      studio.setTheme(${JSON.stringify(theme)});
      studio.setView('isometric');
      if (!studio.snapshot()) throw Error('Cannot render benchmark: ${id}');
    })()`,
  });
}

async function main() {
  const { server, baseUrl } = await startStaticServer();
  const profile = mkdtempSync(join(tmpdir(), 'house-control-chrome-'));
  const chrome = spawn(CHROME, [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    `--user-data-dir=${profile}`,
    '--remote-debugging-port=0',
    '--window-size=1280,800',
    'about:blank',
  ], { stdio: 'ignore' });

  const closed = new Promise(resolve => chrome.once('close', resolve));
  let cdp = null;
  try {
    await new Promise((resolve, reject) => {
      chrome.once('spawn', resolve);
      chrome.once('error', reject);
    });
    const wsUrl = await waitForDevTools(profile);
    cdp = new CDPClient(wsUrl);
    await cdp.ready;
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // Load studio.html ONCE and reuse the WebGL2 context cleanly across all plans, views, and themes
    await setViewport(cdp, 1280, 800, false);
    await cdp.send('Page.navigate', { url: `${baseUrl}/studio.html?theme=natural&view=isometric` });
    await new Promise((r) => setTimeout(r, 1500));

    // Verify WebGL2 is genuinely active
    const webglCheck = await cdp.send('Runtime.evaluate', {
      expression: 'document.getElementById("webglFallback").hidden',
      returnByValue: true,
    });
    if (!webglCheck?.result?.value) {
      throw new Error('WebGL2 renderer failed to initialize in headless Chrome!');
    }
    console.log('WebGL2 active: true');

    // 1. Desktop 1280x800 shots (all 3 plans iso + top, plus Architectural & Night themes)
    for (const id of BENCHMARKS) {
      await loadBenchmark(cdp, id);
      await snap(cdp, join(OUT_DIR, `${id}_iso.png`), 750);

      await cdp.send('Runtime.evaluate', {
        expression: `window.__HOUSE_STUDIO__.setView('top'); window.__HOUSE_STUDIO__.snapshot();`,
      });
      await snap(cdp, join(OUT_DIR, `${id}_top.png`), 650);
    }

    // Theme comparisons on 100m2
    await loadBenchmark(cdp, 'apt_100m2', 'architectural');
    await snap(cdp, join(OUT_DIR, 'theme_architectural.png'), 750);

    await cdp.send('Runtime.evaluate', {
      expression: `window.__HOUSE_STUDIO__.setTheme('night'); window.__HOUSE_STUDIO__.setView('isometric'); window.__HOUSE_STUDIO__.snapshot();`,
    });
    await snap(cdp, join(OUT_DIR, 'theme_night.png'), 750);

    // 2. Mobile 390x844 responsive shots for all 3 plans
    await setViewport(cdp, 390, 844, true);
    for (const id of BENCHMARKS) {
      await loadBenchmark(cdp, id);
      await snap(cdp, join(OUT_DIR, `${id}_mobile.png`), 750);
    }

    // 3. Classic preview.html regression check
    await cdp.send('Emulation.clearDeviceMetricsOverride');
    await setViewport(cdp, 1200, 760, false);
    await cdp.send('Page.navigate', { url: `${baseUrl}/preview.html?classic=1` });
    await snap(cdp, join(OUT_DIR, 'classic_preview.png'), 1600);

    console.log('Console errors:', cdp.consoleErrors.length ? cdp.consoleErrors : 'NONE');
    if (cdp.consoleErrors.length > 0) process.exitCode = 1;
  } finally {
    cdp?.close();
    chrome.kill('SIGTERM');
    server.close();
    await closed;
    rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
