import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const integration = 'custom_components/house_control/';
const frontend = integration + 'frontend/';
const entries = ['ha-house-control.js', 'ha-house-control-panel.js'];

test('Arvol uses the new repository in HA and in both installation guides', () => {
  const manifest = JSON.parse(read(integration + 'manifest.json'));
  const repo = 'https://github.com/waychane/arvol';
  assert.equal(manifest.name, 'Arvol');
  assert.equal(manifest.domain, 'house_control');
  assert.equal(manifest.documentation, repo);
  assert.equal(manifest.issue_tracker, repo + '/issues');
  assert.equal(JSON.parse(read('hacs.json')).name, manifest.name);
  for (const file of ['README.md', 'README.zh-CN.md', 'docs/GUIDE.md', 'docs/GUIDE.zh-CN.md']) {
    const doc = read(file);
    for (const target of ['marketplace_repository', 'hacs_repository']) {
      const install = doc.match(new RegExp('https://my\\.home-assistant\\.io/redirect/' + target + '/[^)]+'));
      assert.ok(install, file + ': ' + target);
      const params = new URL(install[0]).searchParams;
      assert.equal(params.get('owner'), 'waychane');
      assert.equal(params.get('repository'), 'arvol');
      assert.equal(params.get('category'), 'integration');
    }
  }
});

test('package, integration and lockfile versions match', () => {
  const { version } = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  assert.equal(JSON.parse(read(integration + 'manifest.json')).version, version);
  assert.equal(lock.version, version);
  assert.equal(lock.packages[''].version, version);
  assert.equal(read(integration + 'const.py').match(/^VERSION = "([^"]+)"/m)[1], version);
});

test('HA bundles share a content-addressed module, standalone builds remain self-contained', () => {
  const chunks = readdirSync(new URL('../' + frontend, import.meta.url)).filter(f => f.startsWith('shared-'));
  assert.equal(chunks.length, 1);
  assert.match(chunks[0], /^shared-[A-Z0-9]{8}\.js$/);
  for (const entry of entries) assert.ok(read(frontend + entry).includes('./' + chunks[0]));
  for (const name of ['ha-house-control.js', 'ha-house-control-studio.js']) {
    assert.doesNotMatch(read('dist/' + name), /\.\/shared-.*?\.js/);
  }
  for (const file of [...entries, ...chunks].map(f => frontend + f).concat('dist/ha-house-control-studio.js')) {
    const bundle = read(file);
    for (const author of ['0xProbability', 'waychane', 'three.js authors', 'Vitaly Puzrin']) {
      assert.ok(bundle.toLowerCase().includes(author.toLowerCase()), file + ': ' + author);
    }
  }
});

test('all distributed JavaScript keeps the upstream copyright and full MIT terms', () => {
  const license = read('LICENSE').trim();
  const upstream = read('vendor/house-control/LICENSE').trim();
  // The project adds its own copyright alongside the upstream one.
  for (const paragraph of upstream.split('\n\n')) assert.ok(license.includes(paragraph), paragraph);
  for (const dir of ['dist/', frontend]) {
    for (const file of readdirSync(new URL('../' + dir, import.meta.url)).filter(f => f.endsWith('.js'))) {
      assert.ok(read(dir + file).includes(license), dir + file);
    }
  }
});

test('bundles containing the Three.js triangulator carry the complete Earcut notice', () => {
  const isc = read('docs/EARCUT-LICENSE.txt').trim();
  assert.ok(isc.includes('Copyright (c) 2024, Mapbox'));
  const files = ['dist/ha-house-control.js', 'dist/ha-house-control-studio.js',
    ...readdirSync(new URL('../' + frontend, import.meta.url)).filter(f => f.startsWith('shared-')).map(f => frontend + f)];
  for (const file of files) assert.ok(read(file).includes(isc), file);
});

test('reloading versioned modules registers each HA element and card once', async t => {
  const elements = new Map();
  globalThis.window = {};
  globalThis.HTMLElement = class {};
  globalThis.customElements = {
    get: name => elements.get(name),
    define(name, ctor) {
      assert.ok(!elements.has(name), name);
      elements.set(name, ctor);
    },
  };
  t.after(() => {
    delete globalThis.window;
    delete globalThis.HTMLElement;
    delete globalThis.customElements;
  });
  for (const v of [1, 2]) {
    for (const name of entries) await import(new URL('../' + frontend + name + '?v=' + v, import.meta.url));
  }
  assert.deepEqual([...elements.keys()].sort(), ['ha-house-control', 'ha-house-control-editor', 'house-control-panel']);
  assert.equal(window.customCards.length, 1);
  assert.equal(window.customCards[0].type, 'ha-house-control');
  assert.equal(window.customCards[0].name, 'Arvol');
});
