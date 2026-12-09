import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const origin = 'https://unicodekruti.com';
const route = '/krutidev-to-unicode-converter/';
const local = 'http://127.0.0.1:8765';
const expectedTitle = 'KrutiDev to Unicode Converter – Free Online | UnicodeKruti';
const expectedDescription = 'Convert KrutiDev to Unicode Hindi online. Paste legacy text, check the output and copy it into Word using Mangal or Nirmala UI. Free, no signup.';
const approvedBanner = 'The converter uses the supported KrutiDev 010/10 mapping and sequence rules. The repository contains 211 selected regression fixtures across 16 categories. These tests cover representative Hindi characters and sequences; they are not an independent certification or a real-world accuracy rate. Compare important output with the source. KrutiDev 055, 020, Chanakya and DevLys are not supported.';
const approvedQuote = 'The repository documents the KrutiDev 010 mapping and conversion rules for matras, reph and rakar. Selected regression fixtures cover representative sequences, not every possible document. Review the converted output against the original before using it.';
const checks = [];
const failures = [];
const record = (name, pass, detail = '') => {
  checks.push({ name, pass: !!pass, detail });
  console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ': ' + JSON.stringify(detail) : ''));
  if (!pass) failures.push(name);
};
const norm = value => (value || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
const tokens = value => norm(value).toLocaleLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:['’_][\p{L}\p{M}\p{N}]+)*/gu) || [];
const countPhrase = (segments, phrase) => {
  const wanted = tokens(phrase);
  let total = 0;
  for (const segment of segments) {
    const words = tokens(segment.text);
    for (let i = 0; i <= words.length - wanted.length;) {
      if (wanted.every((word, index) => words[i + index] === word)) {
        total++;
        i += wanted.length;
      } else i++;
    }
  }
  return total;
};
const includesType = (node, type) => Array.isArray(node?.['@type']) ? node['@type'].includes(type) : node?.['@type'] === type;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = { page: origin + route, scope: 'K2U-only approved content candidate; isolated Cloudflare static export; no production writes.', checks };
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const requests = [];
  await page.route('**/*google-analytics.com/**', route => route.abort());
  await page.route('**/*googletagmanager.com/**', route => route.abort());
  page.on('request', request => requests.push({ url: request.url(), body: request.postData() || '' }));
  const response = await page.goto(local + route, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.locator('main h1').waitFor({ timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  record('candidate HTTP 200', response?.status() === 200, response?.status());
  const data = await page.evaluate(() => {
    const main = document.querySelector('main') || document.body;
    const excluded = '.tool-wrapper,.hero-tool-row,nav,footer,.breadcrumbs,.related-tools-section,.related-tools,.toc-section,.howto-image-col,.mock-browser-window,.howto-demo-panel,[aria-hidden="true"]';
    const clean = value => (value || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
    const segments = [...main.querySelectorAll('h1,h2,h3,h4,p,li,th,td,caption,summary')]
      .filter(element => !element.closest(excluded) && element.textContent.trim())
      .map(element => ({ tag: element.tagName, section: element.closest('section')?.id || '', text: clean(element.textContent) }));
    const paragraphs = [...main.querySelectorAll('p')]
      .filter(element => !element.closest(excluded) && element.textContent.trim())
      .map(element => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const rects = [...range.getClientRects()].filter(rect => rect.width > 0 && rect.height > 0);
        const tops = [];
        for (const rect of rects) if (!tops.some(top => Math.abs(top - rect.top) < 3)) tops.push(rect.top);
        return { section: element.closest('section')?.id || '', text: clean(element.textContent), lines: tops.length };
      });
    const faq = [...main.querySelectorAll('#faq-main details.faq-item')].map(element => ({
      q: clean(element.querySelector('summary')?.textContent || ''),
      a: clean(element.querySelector('.faq-answer--md')?.textContent || ''),
    }));
    const howTo = [...main.querySelectorAll('#how-to-use .howto-row[itemprop="step"]')].map(element => ({
      name: clean(element.querySelector('h3[itemprop="name"]')?.textContent || ''),
      text: clean(element.querySelector('p[itemprop="text"]')?.textContent || ''),
    }));
    const jsonLd = document.querySelector('#k2u-json-ld');
    const graph = jsonLd ? JSON.parse(jsonLd.textContent)['@graph'] || [] : [];
    const links = [...main.querySelectorAll('a[href]')].filter(element => !element.closest('nav,footer,.breadcrumbs'))
      .map(element => ({ href: element.getAttribute('href'), text: clean(element.textContent) }));
    return {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      robots: document.querySelector('meta[name="robots" i]')?.content || '',
      h1: [...main.querySelectorAll('h1')].map(element => clean(element.textContent)),
      h2: [...main.querySelectorAll('h2')].map(element => clean(element.textContent)),
      segments, paragraphs, faq, howTo, graph, links,
      banner: clean(document.querySelector('#tool-verification')?.textContent || ''),
      quote: clean([...main.querySelectorAll('.callout-box')].map(element => element.textContent).find(value => value.includes('The repository documents the KrutiDev 010 mapping')) || ''),
      fileAccept: document.querySelector('input[type="file"]')?.getAttribute('accept') || '',
      visibleText: clean(main.textContent),
      ids: [...main.querySelectorAll('[id]')].map(element => element.id),
    };
  });
  report.desktop = { title: data.title, description: data.description, h1: data.h1, h2Count: data.h2.length };
  record('title and meta preserved within limits', data.title === expectedTitle && data.title.length <= 60 && data.description === expectedDescription && data.description.length <= 160, { title: data.title, titleLength: data.title.length, descriptionLength: data.description.length });
  record('one H1 and self canonical', data.h1.length === 1 && data.canonical === origin + route, { h1: data.h1, canonical: data.canonical });
  record('indexable robots', !/\b(noindex|none)\b/i.test(data.robots), data.robots);
  record('approved neutral verification banner is rendered exactly', data.banner.includes('Conversion mapping and limitations') && data.banner.includes(approvedBanner), data.banner);
  record('approved neutral methodology paragraph is rendered exactly', data.quote === approvedQuote, data.quote);
  record('unverified named K2U reviewer/byline is absent', !/Akshay Verma|Software Developer and Hindi Typing Expert/i.test(data.visibleText));
  record('unsupported browser, certification and government compatibility claims removed', !/SIL\s*\/\s*LTRC verified|6 Browsers Supported|NIC portals accept Unicode only|Google indexes as Hindi content|KrutiDev is invisible to Google|One conversion replaces hours of retyping|all email clients|Google Workspace uses Unicode throughout/i.test(data.visibleText));
  const currentCpctUrl = 'https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new.pdf';
  const cpctLinks = data.links.filter(link => link.href.includes('cpct.mp.gov.in'));
  record('current official CPCT rulebook cited and stale 2016 URL removed', cpctLinks.some(link => link.href === currentCpctUrl) && !cpctLinks.some(link => link.href.includes('Rule2016Eng.pdf')) && !/CPCT Rule Book for Examinees \\(2016\\)/i.test(data.visibleText), cpctLinks);
  record('secondary phrase is in a relevant H2', data.h2.some(value => value === 'What Is a Kruti Dev to Unicode Converter?'));
  const faqSchema = data.graph.filter(node => includesType(node, 'FAQPage')).flatMap(node => (node.mainEntity || []).map(item => ({ q: norm(item.name), a: norm(item.acceptedAnswer?.text || '') })));
  const faqVisible = data.faq.map(item => ({ q: norm(item.q), a: norm(item.a) }));
  record('FAQ 13 visible and schema parity', faqVisible.length === 13 && faqSchema.length === 13 && JSON.stringify(faqSchema) === JSON.stringify(faqVisible), { visible: faqVisible.length, schema: faqSchema.length });
  const howToNode = data.graph.find(node => includesType(node, 'HowTo'));
  const schemaSteps = (howToNode?.step || []).map(step => ({ name: norm(step.name), text: norm(step.text) }));
  const visibleSteps = data.howTo.map(step => ({ name: norm(step.name), text: norm(step.text) }));
  record('HowTo five visible steps and schema parity', visibleSteps.length === 5 && schemaSteps.length === 5 && JSON.stringify(schemaSteps) === JSON.stringify(visibleSteps), { visible: visibleSteps.length, schema: schemaSteps.length });
  const webApp = data.graph.find(node => includesType(node, 'WebApplication') || includesType(node, 'SoftwareApplication'));
  record('WebApplication has no unverified author attribution', !!webApp && !webApp.author, webApp ? { type: webApp['@type'], author: webApp.author } : null);
  const words = data.segments.reduce((sum, segment) => sum + tokens(segment.text).length, 0);
  const primaryCount = countPhrase(data.segments, 'krutidev to unicode converter');
  const secondaryCount = countPhrase(data.segments, 'kruti dev to unicode');
  const primaryDensity = words ? 100 * primaryCount / words : 0;
  const secondaryDensity = words ? 100 * secondaryCount / words : 0;
  const intro = data.segments.filter(segment => segment.section === 'hero' && segment.tag === 'P');
  const ending = data.segments.filter(segment => segment.section === 'related-resources' && segment.tag === 'P');
  const introCount = countPhrase(intro, 'krutidev to unicode converter');
  const endingCount = countPhrase(ending, 'krutidev to unicode converter');
  report.CL030 = { policy: 'CL030-v1', words, primary: { count: primaryCount, densityPct: primaryDensity, min: Math.ceil(words * 0.005), max: Math.floor(words * 0.008), intro: introCount, ending: endingCount }, secondary: { count: secondaryCount, densityPct: secondaryDensity, min: Math.ceil(words * 0.004), max: Math.floor(words * 0.005) } };
  record('CL030 primary 0.5-0.8% and intro/ending placement', primaryDensity >= 0.5 && primaryDensity <= 0.8 && introCount === 1 && endingCount === 1, report.CL030.primary);
  record('CL030 secondary 0.4-0.5%', secondaryDensity >= 0.4 && secondaryDensity <= 0.5, report.CL030.secondary);
  record('desktop editorial paragraphs no longer than three rendered lines', data.paragraphs.filter(paragraph => paragraph.lines > 3).length === 0, data.paragraphs.filter(paragraph => paragraph.lines > 3).map(item => ({ section: item.section, lines: item.lines, text: item.text.slice(0, 140) })));
  record('preserved legacy anchors and page targets', ['krutidev-010','tool-verification','formatting','what-is-krutidev-010','exam-departments','vs-k10','faq','references'].every(id => data.ids.includes(id)), data.ids);
  const sameOriginPaths = [...new Set(data.links.map(link => {
    try {
      const parsed = new URL(link.href, origin);
      return parsed.origin === origin ? parsed.pathname : null;
    } catch {
      return null;
    }
  }).filter(Boolean))];
  record('contextual K10 and homepage owner links are present', sameOriginPaths.includes('/krutidev-10-to-unicode-converter/') && sameOriginPaths.includes('/'), sameOriginPaths);
  const internalPaths = sameOriginPaths.filter(path => path !== route);
  const linkResults = await Promise.all(internalPaths.map(async path => ({ path, status: (await page.request.get(local + path, { timeout: 15000 })).status() })));
  report.internalLinks = linkResults;
  record('internal links resolve in static export', linkResults.every(item => item.status === 200), linkResults.filter(item => item.status !== 200));
  await page.screenshot({ path: 'k2u-candidate-desktop.png' });
  const areas = page.locator('textarea:visible');
  const areaCount = await areas.count();
  record('converter input/output textareas visible', areaCount >= 2, areaCount);
  const uploadPicker = page.locator('#kdc-source-card input[type="file"]').first();
  await uploadPicker.waitFor({ state: 'attached', timeout: 10000 });
  const uploadAccept = await uploadPicker.getAttribute('accept') || '';
  record('upload picker accepts TXT and PDF without DOC/DOCX', /\.txt/i.test(uploadAccept) && /application\/pdf/i.test(uploadAccept) && !/\.docx?/i.test(uploadAccept), uploadAccept);
  const sample = 'ueLrs Hkkjr';
  await areas.nth(0).fill(sample);
  await page.waitForFunction(() => {
    const visible = [...document.querySelectorAll('textarea')].filter(element => element.getClientRects().length);
    return visible.length >= 2 && visible[1].value.trim() === 'नमस्ते भारत';
  }, null, { timeout: 12000 });
  record('synthetic converter fixture ueLrs Hkkjr -> नमस्ते भारत', await areas.nth(1).inputValue() === 'नमस्ते भारत');
  const leakage = requests.filter(item => item.url.includes(sample) || item.body.includes(sample) || item.url.includes('नमस्ते भारत') || item.body.includes('नमस्ते भारत'));
  report.syntheticNetworkMatches = leakage;
  record('synthetic input/output absent from captured network requests', leakage.length === 0, leakage);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(250);
  const mobile = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, viewportWidth: innerWidth }));
  report.mobile = mobile;
  record('mobile 390px viewport has no horizontal overflow', mobile.scrollWidth <= mobile.viewportWidth + 1, mobile);
  await page.screenshot({ path: 'k2u-candidate-mobile.png' });
  const baseline = await page.request.get(origin + route, { timeout: 20000 });
  record('production baseline remains reachable during isolated QA', baseline.status() === 200, baseline.status());
  await page.close();
} finally {
  await browser.close();
}
report.result = failures.length ? 'FAIL' : 'PASS';
report.passed = checks.filter(item => item.pass).length;
report.failed = failures.length;
writeFileSync('k2u-cl025-qa.json', JSON.stringify(report, null, 2));
console.log('K2U_CL025_QA_RESULT ' + JSON.stringify({ result: report.result, passed: report.passed, failed: report.failed, CL030: report.CL030, mobile: report.mobile }));
if (failures.length) process.exitCode = 1;
