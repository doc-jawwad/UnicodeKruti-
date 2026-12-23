/** Generate the public legacy worker from the locked, actually installed package.
 * Called before npm run dev/build. Never fetches a worker from a CDN.
 */
import assert from 'node:assert/strict';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const packageRoot = join(root, 'node_modules/pdfjs-dist');
const version = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')).version;
const pinned = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).dependencies['pdfjs-dist'];
const source = readFileSync(join(root, 'src/lib/converter/pdf.ts'), 'utf8');
const expected = source.match(/export const PDFJS_VERSION = '([0-9]+\.[0-9]+\.[0-9]+)';/)?.[1];
assert.ok(/^\d+\.\d+\.\d+$/.test(version), 'Unexpected PDF.js version');
assert.equal(version, pinned, 'PDF.js installation must match the exact package pin');
assert.equal(version, expected, 'Update PDFJS_VERSION along with pdfjs-dist');
const publicRoot = join(root, 'public');
const workerRoot = join(publicRoot, 'pdfjs');
mkdirSync(workerRoot, { recursive: true });
// Refuse accidental publication of outdated workers from a dirty local build.
// CI uses a clean checkout and contains no previously tracked worker bytes.
const stale = readdirSync(workerRoot).filter(name => name !== version);
assert.deepEqual(stale, [], 'Stale PDF.js versions under public/pdfjs; remove only generated obsolete versions before building');
assert.ok(!existsSync(join(publicRoot, 'pdf.worker.min.mjs')), 'Obsolete unversioned PDF worker found; remove it before building');
const dest = join(workerRoot, version);
mkdirSync(dest, { recursive: true });
const original = join(packageRoot, 'legacy/build/pdf.worker.min.mjs');
const output = join(dest, 'pdf.worker.min.mjs');
copyFileSync(original, output);
assert.deepEqual(readFileSync(output), readFileSync(original));
console.log('PASS exact versioned legacy PDF.js worker', version);
