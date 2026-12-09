// Regenerates the brand assets in public/ from the sources in scripts/brand/:
// og.png (1200x630 link preview), apple-touch-icon.png and favicon-32.png.
//
//   npm run assets
//
// Needs Chrome or Chromium. Set CHROME to its executable if it is not in the
// usual macOS location or on PATH.
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';

const root = new URL('../../', import.meta.url).pathname;
const here = join(root, 'scripts', 'brand');
const font = readFileSync(
  join(
    root,
    'node_modules',
    '@fontsource-variable',
    'google-sans-flex',
    'files',
    'google-sans-flex-latin-wght-normal.woff2',
  ),
);

const chrome = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'google-chrome',
  'chromium',
].find((candidate) => candidate && (candidate.includes('/') ? existsSync(candidate) : true));

if (!chrome) {
  console.error('Chrome or Chromium not found. Set CHROME to its executable.');
  process.exit(1);
}

const work = mkdtempSync(join(tmpdir(), 'nettools-brand-'));
const profile = join(work, 'profile');

/** Screenshots one file in headless Chrome. */
function render(source, { width, height, scale = 1, transparent = false }) {
  const output = join(work, `${source.split('/').pop()}.${width}@${scale}.png`);
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--force-device-scale-factor=${scale}`,
    `--window-size=${width},${height}`,
    `--user-data-dir=${profile}`,
    `--screenshot=${output}`,
  ];
  if (transparent) args.push('--default-background-color=00000000');
  const run = spawnSync(chrome, [...args, `file://${source}`], { encoding: 'utf8' });
  if (run.status !== 0 || !existsSync(output)) {
    throw new Error(`Chrome could not render ${source}:\n${run.stderr}`);
  }
  return output;
}

try {
  // Fonts do not load from file:// URLs, so the font goes in as a data URL. The
  // copy lives in a temporary folder, so <base> points its relative image paths
  // back at scripts/brand/.
  const ogSource = join(work, 'og.html');
  writeFileSync(
    ogSource,
    readFileSync(join(here, 'og.html'), 'utf8')
      .replace('__FONT_DATA_URL__', `data:font/woff2;base64,${font.toString('base64')}`)
      .replace('<head>', `<head><base href="file://${here}/" />`),
  );

  const og = render(ogSource, { width: 1200, height: 630, scale: 2 });
  await sharp(og)
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toFile(join(root, 'public', 'og.png'));

  const tile = render(join(here, 'tile.svg'), { width: 512, height: 512 });
  await sharp(tile)
    .resize(180, 180)
    .png()
    .toFile(join(root, 'public', 'apple-touch-icon.png'));

  const favicon = render(join(root, 'public', 'favicon.svg'), {
    width: 512,
    height: 512,
    transparent: true,
  });
  await sharp(favicon)
    .resize(32, 32)
    .png()
    .toFile(join(root, 'public', 'favicon-32.png'));

  console.log('Wrote public/og.png, public/apple-touch-icon.png and public/favicon-32.png.');
} finally {
  rmSync(work, { recursive: true, force: true });
}
