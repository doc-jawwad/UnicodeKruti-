import { chromium } from 'playwright';

const ORIGIN = 'https://unicodekruti.com';
const ROUTE = '/unicode-to-krutidev-10-converter/';
const CANONICAL = ORIGIN + ROUTE;
const FIXTURE = 'नमस्ते भारत';
const EXPECTED = 'ueLrs Hkkjr';
const checks = [];
const failures = [];

function check(name, ok, detail = '') {
  checks.push({ name, pass: !!ok, detail });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ': ' + JSON.stringify(detail) : ''));
  if (!ok) failures.push(name);
}
function normalize(value) { return (value || '').normalize('NFC').replace(/\s+/gu, ' ').trim(); }
function hasType(node, type) {
  const value = node && node['@type'];
  return Array.isArray(value) ? value.includes(type) : value === type;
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

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const requests = [];
  page.on('request', request => requests.push((request.url() || '') + ' ' + (request.postData() || '')));
  await page.route('**/g/collect**', route => route.abort());
  await page.route('**/collect**', route => route.abort());
  await page.route('**/gtag/js**', route => route.abort());

  const response = await page.goto(CANONICAL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.locator('main h1').waitFor({ timeout: 15000 });
  await page.locator('#kdc-converter-app').waitFor({ state: 'attached', timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  const headers = response ? response.headers() : {};

  const dom = await page.evaluate(() => {
    const clean = value => (value || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
    const main = document.querySelector('main') || document.body;
    const excluded = '.u2k10-tool,.tool-wrapper,.hero-tool-row,nav,footer,.breadcrumbs,.related-tools-section,[aria-hidden="true"]';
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
    const faq = id => [...main.querySelectorAll(id + ' details.faq-item')].map(e => ({
      question: clean(e.querySelector('summary')?.textContent || ''),
      answer: clean(e.querySelector('.faq-content')?.textContent || ''),
    }));
    const script = document.querySelector('#u2k10-json-ld');
    let graph = [];
    let schemaError = '';
    try {
      const data = script ? JSON.parse(script.textContent || '{}') : {};
      graph = Array.isArray(data['@graph']) ? data['@graph'] : [data];
    } catch (error) { schemaError = String(error); }
    const meta = selector => document.querySelector(selector)?.content || '';
    const links = [...main.querySelectorAll('a[href]')]
      .filter(a => !a.closest(excluded))
      .map(a => ({ href: a.href, text: clean(a.textContent) }));
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      robots: meta('meta[name="robots"]'),
      h1: [...main.querySelectorAll('h1')].map(e => clean(e.textContent)),
      paragraphs,
      englishFaq: faq('#faq'),
      hindiFaq: faq('#faq-hindi'),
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
        image: meta('meta[name="twitter:image"]'),
      },
      converterMasked: document.querySelector('#kdc-converter-app')?.getAttribute('data-clarity-mask') === 'true',
      authorByline: !!main.querySelector('.u2k10-author-byline'),
      expertQuote: !!main.querySelector('.u2k10-quote'),
      mainText: clean(main.innerText),
    };
  });

  check('HTTPS canonical route returns HTTP 200 without redirect', response?.status() === 200 && page.url() === CANONICAL, { status: response?.status(), url: page.url() });
  check('one visible H1 matches the legacy-document positioning', dom.h1.length === 1 && dom.h1[0] === 'KrutiDev 10 Legacy Text Converter', dom.h1);
  check('SEO title and meta description are present and factual', dom.title === 'KrutiDev 10 Legacy Text Converter | UnicodeKruti' && dom.description.length <= 160 && /legacy KrutiDev 10/i.test(dom.description) && !/CPCT|exam|99\.7%|100% accuracy/i.test(dom.title + ' ' + dom.description), { title: dom.title, descriptionLength: dom.description.length });
  check('self-canonical and indexable robots directives', dom.canonical === CANONICAL && !/\b(noindex|none)\b/i.test(dom.robots + ' ' + (headers['x-robots-tag'] || '')), { canonical: dom.canonical, robots: dom.robots, xRobotsTag: headers['x-robots-tag'] || '' });
  check('crawlable server-rendered content includes revised legacy workflow', dom.mainText.includes('When Does a Document Need KrutiDev 10?') && dom.mainText.includes('Not for CPCT Hindi typing'));
  check('unsupported accuracy and exam claims are absent', !/99\.7%|100% accuracy|MP Vyapam|Rajasthan Patwari|exam practice software|Validated by Akshay Verma/i.test(dom.mainText));
  check('OG and X metadata reflect the revised page title', dom.og.title === dom.title && dom.og.url === CANONICAL && !!dom.og.image && !!dom.og.imageAlt && dom.twitter.card === 'summary_large_image' && dom.twitter.title === dom.title && !!dom.twitter.image, { og: dom.og, twitter: dom.twitter });
  const ogImage = await page.request.get(dom.og.image);
  check('OG image is publicly accessible', ogImage.status() === 200 && /image\//i.test(ogImage.headers()['content-type'] || ''), { status: ogImage.status(), type: ogImage.headers()['content-type'] });

  const faqSchemas = dom.graph.filter(node => hasType(node, 'FAQPage'));
  const faqSchema = faqSchemas.flatMap(node => (node.mainEntity || []).map(item => ({
    question: normalize(item.name),
    answer: normalize(item.acceptedAnswer?.text),
    language: node.inLanguage || '',
  })));
  check('JSON-LD parses and English/Hindi FAQ schema counts match visible accordions', !dom.schemaError && dom.englishFaq.length === 9 && dom.hindiFaq.length === 3 && faqSchemas.length >= 2 && faqSchemas.some(n => (n.mainEntity || []).length === 9) && faqSchemas.some(n => (n.mainEntity || []).length === 3), { schemaError: dom.schemaError, visibleEnglish: dom.englishFaq.length, visibleHindi: dom.hindiFaq.length, schemaCounts: faqSchemas.map(n => (n.mainEntity || []).length) });
  const englishSchema = faqSchemas.find(n => !/hi/i.test(n.inLanguage || ''));
  const hindiSchema = faqSchemas.find(n => /hi/i.test(n.inLanguage || ''));
  check('English visible FAQ answers match JSON-LD', !!englishSchema && dom.englishFaq.every((item, i) => normalize(item.question) === normalize(englishSchema.mainEntity?.[i]?.name) && normalize(item.answer) === normalize(englishSchema.mainEntity?.[i]?.acceptedAnswer?.text)));
  const hindiDiff = dom.hindiFaq.map((item, i) => ({
    question: normalize(item.question),
    schemaQuestion: normalize(hindiSchema?.mainEntity?.[i]?.name),
    answer: normalize(item.answer),
    schemaAnswer: normalize(hindiSchema?.mainEntity?.[i]?.acceptedAnswer?.text),
  })).filter(item => item.question !== item.schemaQuestion || item.answer !== item.schemaAnswer);
  check('Hindi visible FAQ answers match JSON-LD', !!hindiSchema && hindiDiff.length === 0, hindiDiff);
  const appSchema = dom.graph.find(node => hasType(node, 'WebApplication') || hasType(node, 'SoftwareApplication'));
  const sharedAuthor = { name: 'Akshay Verma', jobTitle: 'Software Developer and Hindi Typing Expert', url: 'https://unicodekruti.com/about-us/' };
  check('WebApplication schema uses the page language and existing sitewide author profile', !!appSchema && appSchema.inLanguage === 'en-IN' && appSchema.author?.name === sharedAuthor.name && appSchema.author?.jobTitle === sharedAuthor.jobTitle && appSchema.author?.url === sharedAuthor.url && !(appSchema.featureList || []).some(item => /CPCT|exam|Vyapam|Patwari/i.test(item)), appSchema ? { type: appSchema['@type'], inLanguage: appSchema.inLanguage, author: appSchema.author, featureList: appSchema.featureList } : null);
  check('unverified page-specific byline and attributed quote are absent', !dom.authorByline && !dom.expertQuote, { authorByline: dom.authorByline, expertQuote: dom.expertQuote });
  check('BreadcrumbList and HowTo schema are present without unsupported one-minute duration', dom.graph.some(node => hasType(node, 'BreadcrumbList')) && dom.graph.some(node => hasType(node, 'HowTo') && !node.totalTime));

  const sitemap = await page.request.get(ORIGIN + '/sitemap.xml');
  const sitemapText = await sitemap.text();
  check('sitemap contains the canonical Forward-10 URL and updated lastmod', sitemap.status() === 200 && sitemapText.includes('<loc>' + CANONICAL + '</loc>') && sitemapText.includes('<lastmod>2026-12-09'), { status: sitemap.status(), includesUrl: sitemapText.includes('<loc>' + CANONICAL + '</loc>'), updatedLastmod: sitemapText.includes('<lastmod>2026-12-09') });
  const robots = await page.request.get(ORIGIN + '/robots.txt');
  const robotsText = await robots.text();
  check('robots.txt advertises sitemap and does not disallow Forward-10', robots.status() === 200 && robotsText.includes(ORIGIN + '/sitemap.xml') && !/Disallow:\s*\/unicode-to-krutidev-10-converter/i.test(robotsText), { status: robots.status() });

  const internal = [...new Set(dom.links.map(link => {
    try { const url = new URL(link.href); return url.origin === ORIGIN ? url.pathname : null; } catch { return null; }
  }).filter(Boolean))];
  const routeResults = await Promise.all(internal.map(async path => ({ path, status: (await page.request.get(ORIGIN + path)).status() })));
  check('all contextual internal links return HTTP 200', routeResults.every(item => item.status === 200), routeResults);
  const overlong = dom.paragraphs.filter(item => item.lines > 3);
  check('desktop editorial paragraphs are no longer than three rendered lines', overlong.length === 0, overlong.map(item => ({ section: item.section, lines: item.lines, text: item.text.slice(0, 120) })));

  check('converter root is explicitly masked from Clarity', dom.converterMasked);
  const input = page.locator('#krutidev-input');
  const output = page.locator('#krutidev-output');
  const upload = page.locator('#kdc-converter-app input[type="file"]').first();
  check('accessible converter controls and TXT/PDF-only upload picker', !!(await input.getAttribute('aria-label')) && !!(await output.getAttribute('aria-label')) && await upload.count() === 1 && /\.txt/i.test((await upload.getAttribute('accept')) || '') && /application\/pdf/i.test((await upload.getAttribute('accept')) || '') && !/\.docx?/i.test((await upload.getAttribute('accept')) || ''), await upload.getAttribute('accept'));

  await input.fill(FIXTURE);
  await page.waitForFunction(expected => document.querySelector('#krutidev-output')?.value.trim() === expected, EXPECTED, { timeout: 12000 });
  check('live converter maps Hindi fixture to expected KrutiDev output', await output.inputValue() === EXPECTED, await output.inputValue());

  await upload.setInputFiles({ name: 'forward10-live.txt', mimeType: 'text/plain', buffer: Buffer.from(FIXTURE, 'utf8') });
  await page.waitForFunction(expected => document.querySelector('#krutidev-input')?.value === expected, FIXTURE, { timeout: 10000 });
  check('live TXT upload loads Unicode Hindi', await input.inputValue() === FIXTURE);

  await upload.setInputFiles({ name: 'forward10-selectable.pdf', mimeType: 'application/pdf', buffer: makePdf(1, 'Hkkjr') });
  await page.waitForFunction(() => document.querySelector('#krutidev-input')?.value === 'Hkkjr', null, { timeout: 15000 });
  check('live selectable-text PDF upload extracts text', await input.inputValue() === 'Hkkjr');

  await upload.setInputFiles({ name: 'forward10-image-only.pdf', mimeType: 'application/pdf', buffer: makePdf(1, '') });
  await page.getByRole('status').filter({ hasText: 'No selectable text found in this PDF' }).waitFor({ timeout: 15000 });
  check('live image-only PDF receives accurate OCR guidance', true);

  await upload.setInputFiles({ name: 'forward10-51-pages.pdf', mimeType: 'application/pdf', buffer: makePdf(51, 'Hkkjr') });
  await page.getByRole('status').filter({ hasText: 'PDF has 51 pages' }).waitFor({ timeout: 15000 });
  check('live PDF upload enforces 50-page limit', true);

  await upload.setInputFiles({ name: 'forward10-too-large.txt', mimeType: 'text/plain', buffer: Buffer.alloc(8 * 1024 * 1024 + 1, 65) });
  await page.getByRole('status').filter({ hasText: 'File is larger than 8 MB' }).waitFor({ timeout: 10000 });
  check('live upload enforces 8 MB limit', true);

  await upload.setInputFiles({ name: 'forward10-unsupported.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: Buffer.from([0x50, 0x4b, 0x03, 0x04]) });
  await page.getByRole('alert').filter({ hasText: 'Unsupported file type' }).waitFor({ timeout: 10000 });
  check('live DOCX upload is rejected with an accurate message', true);

  await input.fill(FIXTURE);
  await page.waitForFunction(expected => document.querySelector('#krutidev-output')?.value.trim() === expected, EXPECTED, { timeout: 10000 });
  const wordPromise = page.waitForEvent('download');
  await page.locator('.kdc-share-row .kdc-btn-word').click();
  const word = await wordPromise;
  check('live Word download is generated', /\.docx$/i.test(word.suggestedFilename()), word.suggestedFilename());
  const pdfPromise = page.waitForEvent('download');
  await page.locator('.kdc-share-row button').filter({ hasText: /^PDF$/ }).click();
  const pdf = await pdfPromise;
  check('live PDF download is generated', /\.pdf$/i.test(pdf.suggestedFilename()), pdf.suggestedFilename());
  const txtPromise = page.waitForEvent('download');
  await page.locator('.kdc-share-row button').filter({ hasText: /^TXT$/ }).click();
  const txt = await txtPromise;
  check('live TXT download is generated', /\.txt$/i.test(txt.suggestedFilename()), txt.suggestedFilename());

  const markers = [FIXTURE, EXPECTED, encodeURIComponent(FIXTURE), encodeURIComponent(EXPECTED)];
  const sent = requests.filter(request => markers.some(marker => request.includes(marker)));
  check('synthetic converter input and output are absent from captured network requests', sent.length === 0, { matchingRequestCount: sent.length });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const mobile = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, viewportWidth: innerWidth }));
  check('mobile viewport has no horizontal overflow', mobile.scrollWidth <= mobile.viewportWidth + 1, mobile);

  console.log('FORWARD10_G5_RESULT ' + JSON.stringify({
    url: CANONICAL,
    status: response?.status(),
    title: dom.title,
    h1Count: dom.h1.length,
    englishFaqs: dom.englishFaq.length,
    hindiFaqs: dom.hindiFaq.length,
    desktopParagraphs: dom.paragraphs.length,
    overlongDesktopParagraphs: overlong.length,
    internalRoutes: routeResults,
    checks: checks.length,
    passed: checks.filter(item => item.pass).length,
    failed: failures,
  }));
  await page.close();
} catch (error) {
  check('G5 execution completed without uncaught error', false, error instanceof Error ? error.stack : String(error));
} finally {
  await browser.close();
}
if (failures.length) process.exitCode = 1;
