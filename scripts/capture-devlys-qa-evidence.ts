/** Local-only render evidence; not production Core Web Vitals or a field benchmark. */
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

async function main() {
  const folder = process.env.QA_EVIDENCE_DIR;
  assert.ok(folder, 'QA_EVIDENCE_DIR is required');
  mkdirSync(folder, { recursive: true });
  const base = 'http://127.0.0.1:4315';
  const browser = await chromium.launch();
  const metrics = [];
  try {
    for (const viewport of [{ name: 'desktop', width: 1280, height: 960 }, { name: 'mobile', width: 375, height: 812 }]) {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, serviceWorkers: 'block', reducedMotion: 'reduce' });
      await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
      for (const slug of ['', 'devlys-to-unicode-converter', 'unicode-to-devlys-converter']) {
        const page = await context.newPage();
        const resource = base + '/' + (slug ? slug + '/' : '');
        assert.equal((await page.goto(resource))?.status(), 200);
        const selector = slug ? '#devlys-converter' : '#kdc-converter-app';
        await page.locator(selector).waitFor();
        await page.evaluate(() => document.fonts.ready);
        const metric = await page.evaluate((sel) => {
          const widget = document.querySelector(sel)!;
          const rect = widget.getBoundingClientRect();
          const heading = document.querySelector('h1')!;
          const field = widget.querySelector('textarea')!;
          const style = getComputedStyle(field);
          const headingStyle = getComputedStyle(heading);
          return {
            heading: heading.textContent, headingFontSize: headingStyle.fontSize,
            widgetWidth: rect.width, fieldFontSize: style.fontSize,
            fieldBackground: style.backgroundColor, fieldColor: style.color,
            viewportWidth: innerWidth, scrollWidth: document.documentElement.scrollWidth,
            paint: performance.getEntriesByType('paint').map(p => ({ name: p.name, ms: Math.round(p.startTime) })),
          };
        }, selector);
        assert.ok(metric.widgetWidth > 0 && metric.widgetWidth <= viewport.width + 1);
        assert.ok(parseFloat(metric.fieldFontSize) > 10);
        await page.screenshot({ path: join(folder, (slug || 'home') + '-' + viewport.name + '.png'), animations: 'disabled' });
        metrics.push({ route: slug || '/', viewport: viewport.name, htmlBytes: statSync(join('out', slug, 'index.html')).size, ...metric });
        await page.close();
      }
      await context.close();
    }
  } finally { await browser.close(); }
  writeFileSync(join(folder, 'render-metrics.json'), JSON.stringify(metrics, null, 2) + '\n');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
