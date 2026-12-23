/** Execute only against the local static-export server; never production. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

async function main() {
  const base = 'http://127.0.0.1:4315';
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 960 }, serviceWorkers: 'block', permissions: ['clipboard-read', 'clipboard-write'] });
    await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    const page = await context.newPage();
    const requests: string[] = [];
    page.on('request', r => requests.push(r.url() + ' ' + (r.postData() ?? '')));
    const routes = [
      { path: '/devlys-to-unicode-converter/', convert: 'Convert to Unicode', copy: 'Copy Hindi text', input: 'ueLrs Hkkjr', expected: 'नमस्ते भारत' },
      { path: '/unicode-to-devlys-converter/', convert: 'Convert to DevLys', copy: 'Copy DevLys text', input: 'निर्धारित', expected: 'fu/kkZfjr' },
    ];
    for (const route of routes) {
      const res = await page.goto(base + route.path);
      assert.equal(res?.status(), 200);
      assert.doesNotMatch((await page.locator('meta[name="robots"]').getAttribute('content')) ?? '', /noindex|nofollow/);
      assert.ok(await page.locator('header a[href="' + route.path + '"]').count());
      assert.ok(await page.locator('footer a[href="' + route.path + '"]').count());
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://unicodekruti.com' + route.path);
      assert.equal(await page.locator('h1').count(), 1);
      const source = page.locator('#devlys-source-input');
      const output = page.locator('#devlys-target-output');
      await source.fill(route.input);
      await page.getByRole('button', { name: route.convert, exact: true }).click();
      assert.equal(await output.inputValue(), route.expected);
      await page.getByRole('button', { name: route.copy, exact: true }).click();
      await page.getByRole('button', { name: 'Copied!', exact: true }).waitFor();
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), route.expected);
      await page.getByRole('button', { name: 'Clear', exact: true }).click();
      assert.equal(await output.inputValue(), '');
      assert.ok(await page.getByRole('button', { name: route.copy, exact: true }).isDisabled());
      await page.getByRole('button', { name: 'Example', exact: true }).click();
      assert.ok(await source.inputValue());
      await source.fill('a'.repeat(96001));
      await page.getByRole('button', { name: route.convert, exact: true }).click();
      assert.ok(await page.getByText('This input exceeds 96,000', { exact: false }).isVisible());
      assert.equal((await source.inputValue()).length, 96001);
      assert.equal(await output.inputValue(), '');
      assert.equal(await page.locator('input[type="file"]').count(), 0);
      await page.setViewportSize({ width: 375, height: 812 });
      const box = await page.locator('#devlys-converter').boundingBox();
      assert.ok(box && box.x >= -1 && box.x + box.width <= 376, 'converter fits mobile viewport');
      await page.setViewportSize({ width: 1280, height: 960 });
      console.log('PASS', route.path, 'canonical/indexable, convert, clipboard, clear, example, size guard and mobile bounds');
    }
    for (const path of ['/sitemap.xml', '/sitemap/', '/llms.txt']) {
      const res = await context.request.get(base + path);
      assert.equal(res.status(), 200);
      const body = await res.text();
      for (const route of routes) assert.ok(body.includes(route.path), path + ' missing ' + route.path);
    }
    const synthetic = 'यह हिन्दी है DevLys-PRIVATE-QA-327';
    await page.locator('#devlys-source-input').fill(synthetic);
    await page.getByRole('button', { name: 'Convert to DevLys', exact: true }).click();
    assert.ok(await page.getByRole('complementary', { name: 'Conversion warnings' }).isVisible());
    assert.ok(!requests.some(r => r.includes('PRIVATE-QA-327')));
    assert.ok(!await page.evaluate(() => Object.values(localStorage).concat(Object.values(sessionStorage)).some(v => v.includes('PRIVATE-QA-327'))));
    console.log('PASS synthetic mixed-script warning and no observed source text in requests/session storage');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
