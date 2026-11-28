// Maple Row Ledger, a make.fun best-site-01 entry.
//
// The site itself is the app/ folder beside this file: plain static HTML, CSS
// and ES modules about household budgeting, with no build step, no framework
// and no network requests — every number, chart and font lives in its own
// files. Serve it locally with `node serve.ts` and open http://localhost:8080.
//
// This program only hands the entry in. It checks what the scorer will check
// first (a hand-in guard), then copies app/ and screenshots/ into the output
// directory — /output, or the path in MAKEFUN_OUTPUT_DIR outside the grader's
// container — and writes dossier.json there using the vendored make.fun
// library, which the scorer requires to be byte for byte what its own copy
// produces. Leave vendor/makefun-frontend.ts untouched.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// ---- hand-in guard: refuse to run on an incomplete entry ----
function fail(message) {
  console.error(`hand-in guard: ${message}`);
  process.exit(1);
}

if (!existsSync(join(here, 'app', 'index.html'))) {
  fail('app/index.html is missing — nothing to hand in.');
}

const shotDir = join(here, 'screenshots');
if (!existsSync(shotDir)) fail('screenshots/ folder is missing.');
const shots = readdirSync(shotDir).filter(f => /^\d.*\.(jpe?g|png)$/i.test(f));
if (shots.length < 3 || shots.length > 4) {
  fail(`expected 3 or 4 screenshots, found ${shots.length}: ${shots.join(', ') || 'none'}`);
}
for (const f of shots) {
  const bytes = readFileSync(join(shotDir, f));
  if (bytes.length > 256 * 1024) fail(`${f} is over the 256 KiB cap.`);
  const size = imageSize(bytes, extname(f).toLowerCase());
  if (!size) fail(`${f} is not a readable JPEG or PNG.`);
  const [long, short] = size[0] >= size[1] ? size : [size[1], size[0]];
  if (long > 1280) fail(`${f} is ${size[0]}x${size[1]}: longer side exceeds 1280 px.`);
  if (short < 360) fail(`${f} is ${size[0]}x${size[1]}: shorter side below 360 px.`);
}

// Minimal JPEG (SOF marker) / PNG (IHDR) dimension reader.
function imageSize(bytes, ext) {
  if (ext === '.png' && bytes.readUInt32BE(0) === 0x89504e47) {
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    let i = 2;
    while (i + 9 < bytes.length) {
      if (bytes[i] !== 0xff) { i++; continue; }
      const marker = bytes[i + 1];
      const len = bytes.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return [bytes.readUInt16BE(i + 7), bytes.readUInt16BE(i + 5)];
      }
      i += 2 + len;
    }
  }
  return null;
}

// ---- copy the entry and write the dossier ----
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(`Handed in: ${shots.length} screenshot(s) and app/ copied to ${out}, dossier.json written.`);
