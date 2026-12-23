/** Regression of the existing KrutiDev PDF import/export path in a disposable static build. */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { PDFJS_VERSION } from '../src/lib/converter/pdf';

function pdfFixture(value: string): Buffer {
  const stream = `BT /F1 18 Tf 60 740 Td (${value}) Tj ET\n`;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`,
  ];
  let result = '%PDF-1.4\n';
  const offsets = [0];
  for (const [i, body] of objects.entries()) {
    offsets.push(Buffer.byteLength(result));
    result += `${i + 1} 0 obj\n${body}\nendobj\n`;
  }
  const xref = Buffer.byteLength(result);
  result += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  result += offsets.slice(1).map(n => `${String(n).padStart(10, '0')} 00000 n \n`).join('');
  result += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(result, 'ascii');
}

async function main() {
  const version = JSON.parse(readFileSync('node_modules/pdfjs-dist/package.json', 'utf8')).version;
  assert.equal(PDFJS_VERSION, version);
  const worker = `/pdfjs/${version}/pdf.worker.min.mjs`;
  assert.deepEqual(readdirSync('out/pdfjs'), [version]);
  assert.ok(!existsSync('out/pdf.worker.min.mjs'));
  assert.deepEqual(readFileSync('out' + worker), readFileSync('node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs'));
  const base = 'http://127.0.0.1:4315';
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ serviceWorkers: 'block', acceptDownloads: true });
    await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    const page = await context.newPage();
    const response = await page.goto(base + '/krutidev-to-unicode-converter/');
    assert.equal(response?.status(), 200);
    const input = page.locator('#krutidev-input');
    const output = page.locator('#krutidev-output');
    await input.waitFor();
    const workerResponse = page.waitForResponse(r => r.url() === base + worker && r.ok());
    await page.locator('input[type="file"][accept*="pdf"]').setInputFiles({
      name: 'synthetic-legacy-text.pdf', mimeType: 'application/pdf',
      buffer: pdfFixture('ueLrs Hkkjr'),
    });
    await workerResponse;
    await page.waitForFunction(() => (document.querySelector('#krutidev-input') as HTMLTextAreaElement | null)?.value === 'ueLrs Hkkjr', undefined, { timeout: 30_000 });
    await page.waitForFunction(() => (document.querySelector('#krutidev-output') as HTMLTextAreaElement | null)?.value === 'नमस्ते भारत', undefined, { timeout: 15_000 });
    assert.equal(await output.inputValue(), 'नमस्ते भारत');
    console.log('PASS PDF import exact worker pairing', version, 'and existing converter output');
    const pdfButton = page.getByRole('button', { name: /download.*pdf|^pdf$/i });
    const download = page.waitForEvent('download', { timeout: 30_000 });
    await pdfButton.click();
    const downloaded = await download;
    const path = await downloaded.path();
    assert.ok(path && readFileSync(path).subarray(0, 5).toString() === '%PDF-');
    console.log('PASS existing PDF export produces PDF bytes');
    await context.close();

    // Separate context enables the actual generated service worker; do not
    // claim offline support on every route from registration alone.
    const pwaContext = await browser.newContext({ serviceWorkers: 'allow' });
    await pwaContext.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    const pwa = await pwaContext.newPage();
    await pwa.goto(base + '/');
    await pwa.waitForFunction(async () => !!(await navigator.serviceWorker.getRegistration())?.active, undefined, { timeout: 60_000 });
    console.log('PASS existing PWA service worker active');
    await pwaContext.close();
  } finally { await browser.close(); }
}
main().catch(err => { console.error(err); process.exitCode = 1; });
