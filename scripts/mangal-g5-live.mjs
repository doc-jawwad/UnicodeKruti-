import { chromium } from 'playwright';

const ORIGIN = 'https://unicodekruti.com';
const ROUTE = '/mangal-to-krutidev-converter/';
const CANONICAL = ORIGIN + ROUTE;
const FIXTURE = 'नमस्ते भारत';
const EXPECTED = 'ueLrs Hkkjr';
const checks = [];
const fail = [];
function check(name, ok, detail = '') {
  checks.push({ name, pass: !!ok, detail });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ': ' + JSON.stringify(detail) : ''));
  if (!ok) fail.push(name);
}
function makePdf(pageCount = 1, selectableText = 'Hkkjr') {
  const content = selectableText
    ? 'BT /F1 12 Tf 72 720 Td (' + selectableText + ') Tj ET'
    : 'q 0 0 0 rg 100 100 100 20 re f Q';
  const objects = [];
  const pageStart = 3;
  const contentId = pageStart + pageCount;
  const fontId = contentId + 1;
  objects.push('<< /Type /Catalog /Pages 2 0 R >>');
  const kids = Array.from({ length: pageCount }, (_, i) => (pageStart + i) + ' 0 R').join(' ');
  objects.push('<< /Type /Pages /Kids [' + kids + '] /Count ' + pageCount + ' >>');
  for (let i = 0; i < pageCount; i++) {
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ' + fontId + ' 0 R >> >> /Contents ' + contentId + ' 0 R >>');
  }
  objects.push('<< /Length ' + Buffer.byteLength(content, 'ascii') + ' >>\nstream\n' + content + '\nendstream');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, 'ascii'));
    pdf += (index + 1) + ' 0 obj\n' + object + '\nendobj\n';
  });
  const xrefOffset = Buffer.byteLength(pdf, 'ascii');
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (const offset of offsets.slice(1)) pdf += offset.toString().padStart(10, '0') + ' 00000 n \n';
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF';
  return Buffer.from(pdf, 'ascii');
}
function hasType(node, type) {
  const value = node && node['@type'];
  return Array.isArray(value) ? value.includes(type) : value === type;
}
function normalize(s) { return (s || '').normalize('NFC').replace(/\s+/gu, ' ').trim(); }

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const outboundRequests = [];
  const sensitiveRequestMeta = [];
  page.on('request', request => {
    const url = request.url() || '';
    const body = request.postData() || '';
    outboundRequests.push(url + ' ' + body);
    const markers = [FIXTURE, EXPECTED, encodeURIComponent(FIXTURE), encodeURIComponent(EXPECTED)];
    if (markers.some(value => (url + ' ' + body).includes(value))) {
      let parsed;
      try { parsed = new URL(url); } catch { parsed = { host: 'unknown', pathname: '' }; }
      sensitiveRequestMeta.push({
        host: parsed.host,
        path: parsed.pathname,
        method: request.method(),
        resourceType: request.resourceType(),
        containsUnicodeFixture: (url + ' ' + body).includes(FIXTURE) || (url + ' ' + body).includes(encodeURIComponent(FIXTURE)),
        containsConvertedFixture: (url + ' ' + body).includes(EXPECTED) || (url + ' ' + body).includes(encodeURIComponent(EXPECTED)),
        bodyLength: body.length,
      });
    }
  });
  await page.route('**/g/collect**', route => route.abort());
  await page.route('**/collect**', route => route.abort());
  await page.route('**/gtag/js**', route => route.abort());

  const response = await page.goto(CANONICAL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.locator('main h1').waitFor({ timeout: 15000 });
  // This page lazy-loads the converter client-side; wait for its root before
  // inspecting privacy attributes or capturing the pre-interaction DOM.
  await page.locator('#kdc-converter-app').waitFor({ state: 'attached', timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  const headers = response ? response.headers() : {};
  const dom = await page.evaluate(() => {
    const clean = value => (value || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
    const main = document.querySelector('main') || document.body;
    const excluded = '.mangal-tool,.tool-wrapper,.hero-tool-row,nav,footer,.breadcrumbs,.related-tools-section,[aria-hidden="true"]';
    const paragraphs = [...main.querySelectorAll('p')]
      .filter(e => !e.closest(excluded) && e.textContent.trim())
      .map(e => {
        const range = document.createRange();
        range.selectNodeContents(e);
        const rects = [...range.getClientRects()].filter(r => r.width > 0 && r.height > 0);
        const lines = [];
        for (const rect of rects) if (!lines.some(y => Math.abs(y - rect.top) < 3)) lines.push(rect.top);
        return { text: clean(e.textContent), lines: lines.length, section: e.closest('section')?.id || '' };
      });
    const faqs = [...main.querySelectorAll('#faq details.faq-item')].map(e => ({
      question: clean(e.querySelector('summary')?.textContent || ''),
      answer: clean(e.querySelector('.faq-content')?.textContent || ''),
    }));
    const script = document.querySelector('#mangal-to-krutidev-json-ld');
    let graph = [];
    let schemaError = '';
    try {
      const data = script ? JSON.parse(script.textContent || '{}') : {};
      graph = Array.isArray(data['@graph']) ? data['@graph'] : [data];
    } catch (e) { schemaError = String(e); }
    const links = [...main.querySelectorAll('a[href]')]
      .filter(a => !a.closest(excluded))
      .map(a => ({ href: a.href, text: clean(a.textContent) }));
    const meta = selector => document.querySelector(selector)?.content || '';
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      robots: meta('meta[name="robots"]'),
      h1: [...main.querySelectorAll('h1')].map(e => clean(e.textContent)),
      paragraphs,
      faqs,
      graph,
      schemaError,
      links,
      og: {
        title: meta('meta[property="og:title"]'),
        description: meta('meta[property="og:description"]'),
        url: meta('meta[property="og:url"]'),
        image: meta('meta[property="og:image"]'),
        imageAlt: meta('meta[property="og:image:alt"]'),
      },
      twitter: {
        card: meta('meta[name="twitter:card"]'),
        title: meta('meta[name="twitter:title"]'),
        description: meta('meta[name="twitter:description"]'),
        image: meta('meta[name="twitter:image"]'),
        imageAlt: meta('meta[name="twitter:image:alt"]'),
      },
      hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(e => ({ lang: e.hreflang, href: e.href })),
      converterMasked: document.querySelector('#kdc-converter-app')?.getAttribute('data-clarity-mask') === 'true',
      mainText: clean(main.innerText),
    };
  });

  check('HTTPS canonical route returns 200 without redirect', response?.status() === 200 && page.url() === CANONICAL, { status: response?.status(), url: page.url() });
  check('one visible H1', dom.h1.length === 1, dom.h1);
  check('SEO title and description present', dom.title === 'Mangal to KrutiDev Converter: Free Online, Kruti Dev 010' && dom.description.length > 0, { title: dom.title, descriptionLength: dom.description.length });
  check('self canonical and indexable robots', dom.canonical === CANONICAL && !/\b(noindex|none)\b/i.test(dom.robots + ' ' + (headers['x-robots-tag'] || '')), { canonical: dom.canonical, robots: dom.robots, xRobotsTag: headers['x-robots-tag'] || '' });
  check('crawlable server-rendered main content', dom.mainText.includes('How to Convert Mangal to KrutiDev Online') && dom.mainText.includes('Frequently Asked Questions'), { mainTextChars: dom.mainText.length });
  check('OG metadata including descriptive image alt', dom.og.title === dom.title && dom.og.url === CANONICAL && !!dom.og.description && !!dom.og.image && dom.og.imageAlt === 'UnicodeKruti — Mangal to KrutiDev Converter', dom.og);
  check('X/Twitter card metadata including descriptive image alt', dom.twitter.card === 'summary_large_image' && dom.twitter.title === dom.title && !!dom.twitter.image && dom.twitter.imageAlt === 'UnicodeKruti — Mangal to KrutiDev Converter', dom.twitter);
  check('FAQ visible/schema parity with five FAQs', dom.faqs.length === 5 && !dom.schemaError && dom.graph.some(n => hasType(n, 'FAQPage') && (n.mainEntity || []).length === 5), { visible: dom.faqs.length, schemaError: dom.schemaError });
  const faqSchema = dom.graph.filter(n => hasType(n, 'FAQPage')).flatMap(n => (n.mainEntity || []).map(q => ({ question: normalize(q.name), answer: normalize(q.acceptedAnswer?.text) })));
  check('FAQ schema answers match visible accordion', JSON.stringify(faqSchema) === JSON.stringify(dom.faqs.map(q => ({ question: normalize(q.question), answer: normalize(q.answer) }))));
  const appSchema = dom.graph.find(n => hasType(n, 'WebApplication') || hasType(n, 'SoftwareApplication'));
  check('truthful WebApplication schema language and no fabricated Person author', !!appSchema && appSchema.inLanguage === 'en-IN' && !appSchema.author, appSchema ? { type: appSchema['@type'], inLanguage: appSchema.inLanguage, hasAuthor: !!appSchema.author } : null);
  check('BreadcrumbList schema is present', dom.graph.some(n => hasType(n, 'BreadcrumbList')));
  const ogImage = await page.request.get(dom.og.image);
  check('OG image URL is publicly accessible', ogImage.status() === 200 && /image\//i.test(ogImage.headers()['content-type'] || ''), { status: ogImage.status(), type: ogImage.headers()['content-type'] });

  const sitemap = await page.request.get(ORIGIN + '/sitemap.xml');
  const sitemapText = await sitemap.text();
  check('sitemap includes canonical Mangal URL and material lastmod', sitemap.status() === 200 && sitemapText.includes('<loc>' + CANONICAL + '</loc>') && sitemapText.includes('<lastmod>2026-12-09'), { status: sitemap.status(), includesUrl: sitemapText.includes('<loc>' + CANONICAL + '</loc>'), lastmodUpdated: sitemapText.includes('<lastmod>2026-12-09') });
  const robotsResponse = await page.request.get(ORIGIN + '/robots.txt');
  const robotsText = await robotsResponse.text();
  check('robots.txt advertises sitemap and does not disallow Mangal route', robotsResponse.status() === 200 && robotsText.includes(ORIGIN + '/sitemap.xml') && !/Disallow:\s*\/mangal-to-krutidev-converter/i.test(robotsText), { status: robotsResponse.status() });

  const internal = [...new Set(dom.links.map(x => {
    try { const u = new URL(x.href); return u.origin === ORIGIN ? u.pathname : null; } catch { return null; }
  }).filter(Boolean))];
  const routeResults = await Promise.all(internal.map(async path => {
    const r = await page.request.get(ORIGIN + path);
    return { path, status: r.status() };
  }));
  check('all contextual outbound internal links return 200', routeResults.every(x => x.status === 200), routeResults);

  const nirmala = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const nirmalaResponse = await nirmala.goto(ORIGIN + '/nirmala-ui-to-krutidev-converter/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  const inbound = await nirmala.locator('a[href="' + ROUTE + '"]').count();
  check('existing Nirmala page links contextually to Mangal page', nirmalaResponse?.status() === 200 && inbound > 0, { status: nirmalaResponse?.status(), linkCount: inbound });
  await nirmala.close();

  const overlong = dom.paragraphs.filter(p => p.lines > 3);
  check('desktop content paragraphs are no longer than three rendered lines', overlong.length === 0, overlong.map(p => ({ section: p.section, lines: p.lines, text: p.text.slice(0, 120) })));
  check('converter content explicitly masked from Clarity', dom.converterMasked);
  check('accessible converter input/output names and upload control', !!(await page.locator('#krutidev-input').getAttribute('aria-label')) && !!(await page.locator('#krutidev-output').getAttribute('aria-label')) && await page.getByLabel('Upload TXT or PDF').count() > 0);

  const input = page.locator('.mangal-tool textarea').first();
  const output = page.locator('.mangal-tool textarea').nth(1);
  await input.fill(FIXTURE);
  await page.waitForFunction(expected => {
    const areas = [...document.querySelectorAll('.mangal-tool textarea')];
    return areas.length >= 2 && areas[1].value.trim() === expected;
  }, EXPECTED, { timeout: 12000 });
  check('live converter fixture maps Hindi to expected KrutiDev output', await output.inputValue() === EXPECTED);

  const upload = page.locator('.mangal-tool input[type="file"]').first();
  const accept = await upload.getAttribute('accept');
  check('live upload picker advertises TXT/PDF only', /\.txt/i.test(accept || '') && /application\/pdf/i.test(accept || '') && !/\.docx?/i.test(accept || ''), accept);
  await upload.setInputFiles({ name: 'mangal-live.txt', mimeType: 'text/plain', buffer: Buffer.from(FIXTURE, 'utf8') });
  await page.waitForFunction(expected => document.querySelector('#krutidev-input')?.value === expected, FIXTURE, { timeout: 10000 });
  check('live TXT upload loads Unicode Hindi', await page.locator('#krutidev-input').inputValue() === FIXTURE);
  await upload.setInputFiles({ name: 'mangal-live-selectable.pdf', mimeType: 'application/pdf', buffer: makePdf(1, 'Hkkjr') });
  await page.waitForFunction(() => document.querySelector('#krutidev-input')?.value === 'Hkkjr', null, { timeout: 15000 });
  check('live selectable-text PDF upload extracts text', await page.locator('#krutidev-input').inputValue() === 'Hkkjr');
  await upload.setInputFiles({ name: 'mangal-live-image-only.pdf', mimeType: 'application/pdf', buffer: makePdf(1, '') });
  await page.getByRole('status').filter({ hasText: 'No selectable text found in this PDF' }).waitFor({ timeout: 15000 });
  check('live image-only PDF receives OCR guidance', true);
  await upload.setInputFiles({ name: 'mangal-live-51-pages.pdf', mimeType: 'application/pdf', buffer: makePdf(51, 'Hkkjr') });
  await page.getByRole('status').filter({ hasText: 'PDF has 51 pages' }).waitFor({ timeout: 15000 });
  check('live 50-page PDF limit enforced', true);
  await upload.setInputFiles({ name: 'mangal-live-too-large.txt', mimeType: 'text/plain', buffer: Buffer.alloc(8 * 1024 * 1024 + 1, 65) });
  await page.getByRole('status').filter({ hasText: 'File is larger than 8 MB' }).waitFor({ timeout: 10000 });
  check('live 8 MB upload limit enforced', true);
  await upload.setInputFiles({ name: 'mangal-live-unsupported.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: Buffer.from([0x50, 0x4b, 0x03, 0x04]) });
  await page.getByRole('alert').filter({ hasText: 'Unsupported file type' }).waitFor({ timeout: 10000 });
  check('live DOCX upload is rejected', true);

  await input.fill(FIXTURE);
  await page.waitForFunction(expected => document.querySelector('#krutidev-output')?.value.trim() === expected, EXPECTED, { timeout: 10000 });
  const wordPromise = page.waitForEvent('download');
  await page.locator('.kdc-share-row .kdc-btn-word').click();
  const wordDownload = await wordPromise;
  check('live Word download is generated', /\.docx$/i.test(wordDownload.suggestedFilename()), wordDownload.suggestedFilename());
  const pdfPromise = page.waitForEvent('download');
  await page.locator('.kdc-share-row button').filter({ hasText: /^PDF$/ }).click();
  const pdfDownload = await pdfPromise;
  check('live PDF download is generated', /\.pdf$/i.test(pdfDownload.suggestedFilename()), pdfDownload.suggestedFilename());
  const txtPromise = page.waitForEvent('download');
  await page.locator('.kdc-share-row button').filter({ hasText: /^TXT$/ }).click();
  const txtDownload = await txtPromise;
  check('live TXT download is generated', /\.txt$/i.test(txtDownload.suggestedFilename()), txtDownload.suggestedFilename());

  const sensitive = ['नमस्ते भारत', 'ueLrs Hkkjr', encodeURIComponent('नमस्ते भारत'), encodeURIComponent('ueLrs Hkkjr')];
  const sentTestContent = outboundRequests.some(request => sensitive.some(value => request.includes(value)));
  check('synthetic converter text is not present in captured network request URLs or bodies', !sentTestContent, sensitiveRequestMeta);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  check('mobile viewport has no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), { scrollWidth: await page.evaluate(() => document.documentElement.scrollWidth), innerWidth: await page.evaluate(() => innerWidth) });

  console.log('G5_RESULT ' + JSON.stringify({ url: CANONICAL, status: response?.status(), title: dom.title, h1Count: dom.h1.length, faqCount: dom.faqs.length, desktopOverlongParagraphs: overlong.length, outboundInternalRoutes: routeResults, inboundNirmalaLinkCount: inbound, checkCount: checks.length, passed: checks.filter(x => x.pass).length, failed: fail }));
  await page.close();
} catch (error) {
  check('G5 execution completed without uncaught error', false, error instanceof Error ? error.stack : String(error));
} finally {
  await browser.close();
}
if (fail.length) process.exitCode = 1;
