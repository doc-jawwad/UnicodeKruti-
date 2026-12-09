import { chromium } from 'playwright';

const ORIGIN = 'http://127.0.0.1:8765';
const ROUTE = '/unicode-to-krutidev-10-converter/';
const EXPECTED = 'ueLrs Hkkjr';
const INPUT = 'नमस्ते भारत';
const checks = [];
const failures = [];
function check(name, pass, detail = '') {
  checks.push({ name, pass: !!pass, detail });
  console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ': ' + JSON.stringify(detail) : ''));
  if (!pass) failures.push(name);
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const requests = [];
  page.on('request', request => {
    requests.push((request.url() || '') + ' ' + (request.postData() || ''));
  });
  await page.route('**/g/collect**', route => route.abort());
  await page.route('**/collect**', route => route.abort());

  const response = await page.goto(ORIGIN + ROUTE, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.locator('main h1').waitFor({ timeout: 10000 });
  await page.evaluate(() => document.fonts.ready);

  const data = await page.evaluate(() => {
    const main = document.querySelector('main') || document.body;
    const meta = selector => document.querySelector(selector)?.content || '';
    const clean = s => (s || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
    const paragraphs = [...main.querySelectorAll('p')]
      .filter(p => !p.closest('nav,footer,.mangal-tool,.tool-wrapper,.hero-tool-row,.related-tools-section,[aria-hidden="true"]') && p.textContent.trim())
      .map(p => {
        const range = document.createRange();
        range.selectNodeContents(p);
        const rects = [...range.getClientRects()].filter(r => r.width > 0 && r.height > 0);
        const tops = [];
        for (const rect of rects) if (!tops.some(y => Math.abs(y - rect.top) < 3)) tops.push(rect.top);
        return { text: clean(p.textContent), lines: tops.length };
      });
    const faq = id => [...document.querySelectorAll(id + ' details.faq-item')].map(d => ({
      q: clean(d.querySelector('summary')?.textContent || ''),
      a: clean(d.querySelector('.faq-content')?.textContent || ''),
    }));
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      robots: meta('meta[name="robots"]'),
      h1: [...main.querySelectorAll('h1')].map(x => clean(x.textContent)),
      mainText: clean(main.innerText),
      englishFaq: faq('#faq'),
      hindiFaq: faq('#faq-hindi'),
      paragraphs,
      authorByline: !!main.querySelector('.u2k10-author-byline'),
      expertQuote: !!main.querySelector('.u2k10-quote'),
      ogTitle: meta('meta[property="og:title"]'),
      ogDescription: meta('meta[property="og:description"]'),
      twitterTitle: meta('meta[name="twitter:title"]'),
    };
  });

  check('static page returns HTTP 200 at the existing canonical route', response?.status() === 200 && page.url() === ORIGIN + ROUTE, { status: response?.status(), url: page.url() });
  check('one accurate H1', data.h1.length === 1 && data.h1[0] === 'KrutiDev 10 Legacy Text Converter', data.h1);
  check('SEO title supports the legacy-document intent and avoids the homepage generic target', data.title === 'KrutiDev 10 Legacy Text Converter | UnicodeKruti' && data.title.length <= 60 && !/Unicode to KrutiDev 10/i.test(data.title), { title: data.title, length: data.title.length });
  check('meta description supports the legacy-document workflow', data.description.length <= 160 && /older Hindi document|DTP workflow/i.test(data.description) && /legacy KrutiDev 10/i.test(data.description) && !/CPCT|exam|accuracy/i.test(data.description), { length: data.description.length, description: data.description });
  check('self-canonical and indexable robots', data.canonical === 'https://unicodekruti.com/unicode-to-krutidev-10-converter/' && !/noindex|none/i.test(data.robots), { canonical: data.canonical, robots: data.robots });
  check('OG and X metadata reflect the legacy-document title', data.ogTitle.includes('KrutiDev 10 Legacy Text Converter') && !!data.ogDescription && data.twitterTitle.includes('KrutiDev 10 Legacy Text Converter'), { ogTitle: data.ogTitle, twitterTitle: data.twitterTitle });
  check('generic Unicode-to-KrutiDev 10 primary targeting is removed from title, H1 and section headings', !/Unicode to KrutiDev 10 Converter|How to Convert Unicode Hindi to KrutiDev 10|Who Uses a Unicode to KrutiDev 10 Converter/i.test(data.title+' '+data.h1.join(' ')+' '+data.mainText.match(/(?:What Does This|Who Uses a Unicode to KrutiDev 10|How to Convert Unicode Hindi to KrutiDev 10)[^\n]{0,100}/g)?.join(' ') ), data.h1);
  check('unsupported accuracy percentages and absolutes removed', !/99\.7%|100% accuracy|all Devanagari characters convert without errors|all standard consonants and matras convert/i.test(data.mainText), data.mainText.match(/99\.7%|100% accuracy|all Devanagari characters convert without errors/gi) || []);
  check('unsupported exam-candidate and author validation claims removed', !/MP Vyapam|Rajasthan Patwari|exam practice software|validated by Akshay Verma|verification dataset/i.test(data.mainText) && !data.authorByline && !data.expertQuote);
  check('CPCT note correctly distinguishes Unicode typing from legacy output', /Not for CPCT Hindi typing/i.test(data.mainText) && /Remington \(GAIL\) or Inscript/i.test(data.mainText) && /not a substitute for CPCT/i.test(data.mainText), data.mainText.match(/Not for CPCT Hindi typing[\s\S]{0,500}/i)?.[0] || '');
  check('official CPCT Rule Book PDF is linked', await page.locator('a[href*="CPCT_Rule_book_new1.2.pdf"]').count() >= 1);
  check('visible English and Hindi FAQs are present', data.englishFaq.length === 9 && data.hindiFaq.length === 3, { english: data.englishFaq.length, hindi: data.hindiFaq.length });

  const schemaText = await page.locator('#u2k10-json-ld').textContent();
  let graph = [];
  let schemaError = '';
  try {
    const parsed = JSON.parse(schemaText || '{}');
    graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
  } catch (error) { schemaError = String(error); }
  const faqSchemas = graph.filter(node => {
    const type = node['@type'];
    return Array.isArray(type) ? type.includes('FAQPage') : type === 'FAQPage';
  });
  const howTo = graph.find(node => {
    const type = node['@type'];
    return Array.isArray(type) ? type.includes('HowTo') : type === 'HowTo';
  });
  check('JSON-LD parses and FAQ schema matches visible question counts', !schemaError && faqSchemas.length >= 2 && faqSchemas.some(x => (x.mainEntity || []).length === 9) && faqSchemas.some(x => (x.mainEntity || []).length === 3), { schemaError, faqCounts: faqSchemas.map(x => (x.mainEntity || []).length) });
  const englishSchema = faqSchemas.find(x => !/hi/i.test(x.inLanguage || ''));
  const hindiSchema = faqSchemas.find(x => /hi/i.test(x.inLanguage || ''));
  const normalize = value => (value || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
  check('English FAQ visible questions and answers match JSON-LD', !!englishSchema && data.englishFaq.every((item, i) => normalize(item.q) === normalize(englishSchema.mainEntity?.[i]?.name) && normalize(item.a) === normalize(englishSchema.mainEntity?.[i]?.acceptedAnswer?.text)));
  const hindiFaqDiff = data.hindiFaq.map((item, i) => ({
    index: i,
    visibleQuestion: normalize(item.q),
    schemaQuestion: normalize(hindiSchema?.mainEntity?.[i]?.name),
    visibleAnswer: normalize(item.a),
    schemaAnswer: normalize(hindiSchema?.mainEntity?.[i]?.acceptedAnswer?.text),
  })).filter(x => x.visibleQuestion !== x.schemaQuestion || x.visibleAnswer !== x.schemaAnswer);
  check('Hindi FAQ visible questions and answers match JSON-LD', !!hindiSchema && hindiFaqDiff.length === 0, { schemaLanguages: faqSchemas.map(x => x.inLanguage), hindiFaqDiff });
  check('HowTo schema has no unsupported one-minute promise', !!howTo && !howTo.totalTime, howTo?.totalTime || null);
  check('metadata and JSON-LD use revised dateModified', graph.some(node => node.dateModified === '2026-12-09'));

  const input = page.locator('#krutidev-input');
  const output = page.locator('#krutidev-output');
  check('converter input and output are accessible', !!(await input.getAttribute('aria-label')) && !!(await output.getAttribute('aria-label')));
  await input.fill(INPUT);
  await page.waitForFunction(expected => document.querySelector('#krutidev-output')?.value.trim() === expected, EXPECTED, { timeout: 10000 });
  check('converter still produces the known Hindi fixture', await output.inputValue() === EXPECTED, await output.inputValue());
  const encoded = encodeURIComponent(INPUT);
  const rawSent = requests.some(value => value.includes(INPUT) || value.includes(encoded));
  check('synthetic input text is not sent in captured request URLs or bodies', !rawSent);

  const allLinks = await page.locator('main a[href]').evaluateAll(links => links.map(a => a.getAttribute('href') || ''));
  const internal = [...new Set(allLinks
    .filter(href => href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/#'))
    .map(href => href.split('#')[0]))];
  const routeResults = await Promise.all(internal.map(async href => ({
    href,
    status: (await page.request.get(ORIGIN + href)).status(),
  })));
  check('contextual internal links resolve in the static export', routeResults.every(x => x.status === 200), routeResults);

  const overlong = data.paragraphs.filter(p => p.lines > 3);
  check('desktop prose paragraphs render within three lines', overlong.length === 0, overlong.slice(0, 12));
  const h2s = await page.locator('main h2').evaluateAll(nodes => nodes.map(n => (n.textContent || '').replace(/\s+/g, ' ').trim()));
  check('legacy guide headings align with the version-specific intent', h2s.includes('When Does a Document Need KrutiDev 10?') && h2s.includes('Who Still Uses KrutiDev 10 Legacy Text?') && h2s.includes('हिंदी में प्रश्न') && !h2s.some(h => /Unicode to KrutiDev 10 Converter|Who Uses a Unicode to KrutiDev 10 Converter/.test(h)), h2s);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(250);
  const mobileWidth = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: innerWidth }));
  check('mobile viewport has no horizontal overflow', mobileWidth.scroll <= mobileWidth.viewport + 1, mobileWidth);

  console.log('U2K10_CL025_RESULT ' + JSON.stringify({
    status: response?.status(),
    title: data.title,
    englishFaqs: data.englishFaq.length,
    hindiFaqs: data.hindiFaq.length,
    desktopParagraphs: data.paragraphs.length,
    overlongParagraphs: overlong.length,
    checks: checks.length,
    passed: checks.filter(x => x.pass).length,
    failed: failures,
  }));
  await page.close();
} catch (error) {
  check('QA execution completed without uncaught error', false, error instanceof Error ? error.stack : String(error));
} finally {
  await browser.close();
}
if (failures.length) process.exitCode = 1;
