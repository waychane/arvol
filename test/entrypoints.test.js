import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSync } from 'esbuild';

const legacy = /^(vendor\/|src\/legacy\/|src\/lighting\.js$)/;
const host = /^(src\/(adapters\/|ai\/|card\.js|editor\/ha-panel\.js)|custom_components\/|mcp\/)/;

test('neither Studio imports classic code, and offline Studio never imports the host', () => {
  for (const entry of ['studio', 'ha-panel']) {
    const { metafile } = buildSync({
      entryPoints: ['src/editor/' + entry + '.js'], bundle: true, write: false,
      format: 'esm', metafile: true, loader: { '.css': 'text' },
    });
    const inputs = Object.keys(metafile.inputs);
    assert.deepEqual(inputs.filter(p => legacy.test(p)), []);
    if (entry === 'studio') assert.deepEqual(inputs.filter(p => host.test(p)), []);
  }
});

test('only the HA card ships classic code, including when both HA modules share chunks', () => {
  const { metafile } = buildSync({
    entryPoints: { card: 'src/card.js', panel: 'src/editor/ha-panel.js' },
    bundle: true, splitting: true, format: 'esm', write: false, outdir: 'out',
    metafile: true, loader: { '.css': 'text' }, define: { 'import.meta.env.DEV': 'false' },
  });
  for (const [name, output] of Object.entries(metafile.outputs)) {
    const paths = Object.keys(output.inputs);
    if (output.entryPoint === 'src/card.js') {
      assert.ok(paths.some(p => p.endsWith('/plans/studio.json')));
      assert.ok(paths.some(p => p.endsWith('/three/world.js')));
    } else {
      assert.deepEqual(paths.filter(p => legacy.test(p)), [], name);
    }
  }
});
