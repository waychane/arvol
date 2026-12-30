import { build } from 'esbuild';
import { readdirSync, readFileSync, unlinkSync } from 'node:fs';
import { basename, join } from 'node:path';

const read = path => readFileSync(path, 'utf8').trim();
const projectURL = 'https://github.com/waychane/arvol';
const attribution = [
  `Arvol for Home Assistant (${projectURL})`,
  read('LICENSE'),
];
const notices = [
  ...attribution,
  'Three.js (https://threejs.org/)',
  read('node_modules/three/LICENSE'),
  'Earcut 3.0.2 (https://github.com/mapbox/earcut/tree/v3.0.2)',
  read('docs/EARCUT-LICENSE.txt'),
];

const banner = items => ({ js: '/*!\n' + items.join('\n\n') + '\n*/' });
const shared = {
  format: 'esm',
  bundle: true,
  loader: { '.css': 'text' },
  target: ['safari17', 'chrome110', 'firefox115'],
  define: { 'import.meta.env.DEV': 'false' },
  banner: banner(notices),
  minify: true,
  legalComments: 'eof',
  logLevel: 'info',
};

if (process.argv.includes('--core')) {
  // Both entries work on their own. A browser host needs only web.js.
  await build({
    ...shared,
    banner: banner(attribution),
    entryPoints: ['src/core/index.js'],
    outfile: 'build/core/index.js',
  });
  await build({
    ...shared,
    entryPoints: ['src/core/web.js'],
    outfile: 'build/core/web.js',
  });
} else {
  const studioBanner = banner([...notices,
    'js-yaml (https://github.com/nodeca/js-yaml)',
    read('node_modules/js-yaml/LICENSE'),
  ]);

  await build({
    ...shared,
    entryPoints: ['src/card.js'],
    outfile: 'dist/ha-house-control.js',
  });

  await build({
    ...shared,
    banner: studioBanner,
    entryPoints: ['src/editor/studio.js'],
    outfile: 'dist/ha-house-control-studio.js',
  });

  // HA loads both modules in one window. Share the renderer there, while
  // keeping the two standalone dist/ files independently installable.
  const outdir = 'custom_components/house_control/frontend';
  const { metafile } = await build({
    ...shared,
    banner: studioBanner,
    entryPoints: {
      'ha-house-control': 'src/card.js',
      'ha-house-control-panel': 'src/editor/ha-panel.js',
    },
    outdir,
    splitting: true,
    chunkNames: 'shared-[hash]',
    metafile: true,
  });

  const current = new Set(Object.keys(metafile.outputs).map(path => basename(path)));
  for (const file of readdirSync(outdir)) {
    if (!/^shared-[A-Z0-9]{8}\.js$/.test(file) || current.has(file)) continue;
    const path = join(outdir, file);
    // Identify our earlier chunks even when the banner punctuation changes.
    const [opening, title] = read(path).split('\n', 2);
    if (opening === '/*!' && title?.startsWith('Arvol for Home Assistant ') && title.includes(projectURL)) unlinkSync(path);
  }
}
