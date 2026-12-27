// Optional artwork tool only. From the project root, run:
// npm install --no-save --package-lock=false sharp@0.35.5
// node scripts/generate-brand-icons.mjs
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const sharp = createRequire(import.meta.url)('sharp');
const brand = new URL('../custom_components/house_control/brand/', import.meta.url);
const palettes = [
  { name: 'icon', paper: '#f7f8f7', ink: '#1e211f', edge: '#d6d8d5' },
  { name: 'dark_icon', paper: '#212429', ink: '#f4f4f3', edge: '#41454b' },
];

// One entrance, an open partition and a single active light. Leave clear
// space between the light and the walls even at 24 CSS pixels.
function artwork({ paper, ink, edge }) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <rect x="2" y="2" width="508" height="508" rx="114" fill="${paper}" stroke="${edge}" stroke-width="4"/>
    <path d="M178 400H136Q112 400 112 376V136Q112 112 136 112H376Q400 112 400 136V376Q400 400 376 400H268
             M112 240H232V174" fill="none" stroke="${ink}" stroke-width="42" stroke-linejoin="round"/>
    <circle cx="305" cy="305" r="48" fill="#ff571d"/>
  </svg>`);
}

await mkdir(brand, { recursive: true });
for (const palette of palettes) {
  for (const size of [256, 512]) {
    const filename = palette.name + (size === 512 ? '@2x.png' : '.png');
    await sharp(artwork(palette), { density: 288 })
      .resize(size, size)
      .png({ compressionLevel: 9 })
      .toFile(fileURLToPath(new URL(filename, brand)));
  }
}
