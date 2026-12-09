import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const route = '/mangal-to-krutidev-converter/';
const canonical = 'https://unicodekruti.com' + route;
const expectedTitle = 'Mangal to KrutiDev Converter: Free Online, Kruti Dev 010';
const primary = 'mangal to krutidev';
const variantTerms = ['mangal to kruti dev', 'mangal to kruti dev converter', 'mangal to krutidev converter', 'convert mangal to kruti dev'];
const mangalBankTerms = ["change mangal to kruti dev","convert mangal to kruti","convert mangal to kruti dev","convert mangal to krutidev","font converter mangal to krutidev","kruti dev converter","manga to krutidev","mangal convert to krutidev","mangal font convert to kruti dev","mangal font convert to krutidev","mangal font converter","mangal font to kruti dev","mangal to dev","mangal to kru","mangal to kruti","mangal to kruti converter","mangal to kruti dev","mangal to kruti dev 16","mangal to kruti dev converter","mangal to kruti dev converter online","mangal to kruti dev font","mangal to kruti dev font converter online","mangal to kruti dev unicode","mangal to krutidev","mangal to krutidev 10 converter","mangal to krutidev converter","mangal to krutidev online converter","mangal unicode font","online mangal to kruti dev","online mangal to kruti dev converter","translate mangal to kruti","translate mangal to kruti dev","unicode mangal to kruti dev","unicode mangal to krutidev"];
const norm = s => (s || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
const word = /[\p{L}\p{M}\p{N}]+(?:['’_][\p{L}\p{M}\p{N}]+)*/gu;
const countTerm = (segments, term) => {
  const phrase = term.replaceAll(' ', '\\s+');
  const re = new RegExp('(?<![\\p{L}\\p{M}\\p{N}])' + phrase + '(?![\\p{L}\\p{M}\\p{N}])', 'giu');
  return segments.reduce((n, s) => n + (norm(s.text).match(re) || []).length, 0);
};
const checks = [];
const record = (name, pass, detail = '') => {
  checks.push({ name, pass: !!pass, detail });
  console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ': ' + JSON.stringify(detail) : ''));
};
const result = { scope: 'CL-025 existing-page audit; editorial DOM excludes converter UI, nav and related cards; Cloudflare static export only.', baseline: null, candidate: null, checks };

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
  for (const offset of offsets.slice(1)) pdf += String(offset).padStart(10, '0') + ' 00000 n \n';
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF';
  return Buffer.from(pdf, 'ascii');
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function inspect(url, label) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.route('**/g/collect**', route => route.abort());
    await page.route('**/collect**', route => route.abort());
    await page.route('**/gtag/js**', route => route.abort());
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.locator('main h1').waitFor({ timeout: 15000 });
    await page.evaluate(() => document.fonts.ready);
    const data = await page.evaluate(() => {
      const excluded = '.mangal-tool,.tool-wrapper,.hero-tool-row,nav,footer,.breadcrumbs,.related-tools-section,[aria-hidden="true"]';
      const main = document.querySelector('main') || document.body;
      const selector = 'h1,h2,h3,h4,p,li,th,td,caption,summary';
      const clean = s => (s || '').normalize('NFC').replace(/\s+/gu, ' ').trim();
      const segments = [...main.querySelectorAll(selector)]
        .filter(e => !e.closest(excluded) && e.textContent.trim())
        .map(e => ({ tag: e.tagName, section: e.closest('section')?.id || '', text: clean(e.textContent) }));
      const faq = [...main.querySelectorAll('#faq details.faq-item')].map(e => ({
        q: clean(e.querySelector('summary')?.textContent || ''),
        a: clean(e.querySelector('.faq-content')?.textContent || ''),
      }));
      const jsonLd = document.querySelector('#mangal-to-krutidev-json-ld');
      const graph = jsonLd ? JSON.parse(jsonLd.textContent)['@graph'] : [];
      const paragraphs = [...main.querySelectorAll('p')]
        .filter(e => !e.closest(excluded) && e.textContent.trim())
        .map(e => {
          const range = document.createRange();
          range.selectNodeContents(e);
          const rects = [...range.getClientRects()].filter(r => r.width > 0 && r.height > 0);
          const lines = [];
          for (const r of rects) if (!lines.some(y => Math.abs(y - r.top) < 3)) lines.push(r.top);
          return { section: e.closest('section')?.id || '', text: clean(e.textContent), lines: lines.length };
        });
      const links = [...main.querySelectorAll('a[href]')].filter(a => !a.closest(excluded))
        .map(a => ({ href: a.getAttribute('href'), text: clean(a.textContent) }));
      return {
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content || '',
        canonical: document.querySelector('link[rel="canonical"]')?.href || '',
        h1: [...main.querySelectorAll('h1')].map(e => clean(e.textContent)),
        segments, faq, graph, paragraphs, links,
      };
    });
    const words = data.segments.reduce((n, s) => n + (norm(s.text).match(word) || []).length, 0);
    const primaryCount = countTerm(data.segments, primary);
    const density = words ? 100 * primaryCount / words : 0;
    const variants = Object.fromEntries(variantTerms.map(t => [t, countTerm(data.segments, t)]));
    const schemaFaq = (data.graph || []).filter(n => n['@type'] === 'FAQPage')
      .flatMap(n => (n.mainEntity || []).map(q => ({ q: norm(q.name), a: norm(q.acceptedAnswer?.text || '') })));
    const faqParity = JSON.stringify(schemaFaq) === JSON.stringify(data.faq.map(x => ({ q: norm(x.q), a: norm(x.a) })));
    data.status = response?.status() || 0;
    data.words = words;
    data.primary = { term: primary, count: primaryCount, densityPct: density, min: 0.5, max: 0.8 };
    data.variants = variants;
    data.mangalBankCoverage = Object.fromEntries(mangalBankTerms.map(term => {
      const placements = data.segments
        .map(segment => ({ tag: segment.tag, section: segment.section, count: countTerm([segment], term) }))
        .filter(item => item.count > 0)
        .map(item => [item.tag, item.section, item.count]);
      return [term, { count: countTerm(data.segments, term), placements }];
    }));

    const draftLines = [
      'SEO title: ' + data.title,
      'Meta description: ' + data.description,
      '<!-- CONTENT START -->',
    ];
    const appendFaqs = () => data.faq.forEach((faq, index) => {
      const id = 'MANGAL-FAQ-' + String(index + 1).padStart(2, '0');
      draftLines.push('[QA ' + id + ']', 'Q: ' + faq.q, 'A: ' + faq.a, '[/QA]', '');
    });
    for (const segment of data.segments) {
      if (segment.section === 'faq' && (segment.tag === 'SUMMARY' || segment.tag === 'P')) continue;
      if (/^H[1-4]$/.test(segment.tag)) {
        draftLines.push('#'.repeat(Number(segment.tag.slice(1))) + ' ' + segment.text, '');
        if (segment.tag === 'H2' && segment.text === 'Frequently Asked Questions') appendFaqs();
      } else if (segment.tag === 'LI') {
        draftLines.push('- ' + segment.text, '');
      } else {
        draftLines.push(segment.text, '');
      }
    }
    draftLines.push('<!-- CONTENT END -->');
    data.draftMarkdown = draftLines.join('\n');
    const outlineSource = label === 'candidate' && result.baseline ? result.baseline.segments : data.segments;
    const lockedOutline = outlineSource
      .filter(segment => /^H[2-4]$/.test(segment.tag))
      .map(segment => segment.tag + ' ' + segment.text);
    const lastH2 = [...lockedOutline].reverse().find(heading => heading.startsWith('H2 '));
    const lockedH1 = label === 'candidate' && result.baseline ? result.baseline.h1[0] : data.h1[0];
    const lockedTitle = label === 'candidate' && result.baseline ? result.baseline.title : data.title;
    const lockedMeta = label === 'candidate' && result.baseline ? result.baseline.description : data.description;
    const minPrimary = Math.ceil(words * 5 / 1000);
    const maxPrimary = Math.floor(words * 8 / 1000);
    data.checkerConfig = {
      rulebook: 'UnicodeKruti v2.2 / CL030-v1',
      count_scope: { headings: true, body: true, qa_questions: true, qa_answers: true },
      h1: lockedH1,
      outline: lockedOutline,
      keywords: [{
        phrase: primary,
        tier: 'primary',
        min: minPrimary,
        max: maxPrimary,
        in_intro: true,
        in_ending: true,
        density_max_pct: 0.8,
        severity: 'mandatory'
      }],
      paragraphs: { max_words: 200, severity: 'advisory' },
      qa: {
        items: data.faq.map((faq, index) => ({
          id: 'MANGAL-FAQ-' + String(index + 1).padStart(2, '0'),
          section: 'Frequently Asked Questions'
        })),
        max_answer_words: 200,
        allow_unlisted: false,
        severity: 'mandatory'
      },
      title: { locked: lockedTitle, max_chars: 60, severity: 'mandatory' },
      meta: { locked: lockedMeta, max_chars: 160, severity: 'mandatory' },
      ending_section: lastH2.replace(/^H2 /, '')
    };

    data.faqSchemaCount = schemaFaq.length;
    data.faqParity = faqParity;
    data.overlongParagraphs = data.paragraphs.filter(p => p.lines > 3);

    if (label === 'candidate') {
      record('candidate HTTP 200', data.status === 200, data.status);
      record('approved title and one H1 preserved', data.title === expectedTitle && data.h1.length === 1 && data.h1[0].includes('Mangal to KrutiDev Converter'), { title: data.title, h1: data.h1 });
      record('self canonical', data.canonical === canonical, data.canonical);
      record('title length <= 60', data.title.length <= 60, data.title.length);
      record('meta description present and <= 160', data.description.length > 0 && data.description.length <= 160, data.description.length);
      record('five visible FAQs and FAQPage parity', data.faq.length === 5 && data.faqSchemaCount === 5 && faqParity, { visible: data.faq.length, schema: data.faqSchemaCount, parity: faqParity });
      const uploadFaq = data.faq.find(x => /Word document/i.test(x.q));
      record('upload FAQ explicitly rules out direct Word upload and explains TXT/PDF limits', !!uploadFaq && /cannot upload a Word document directly/i.test(uploadFaq.a) && /TXT/i.test(uploadFaq.a) && /8 MB/i.test(uploadFaq.a) && /50 pages/i.test(uploadFaq.a) && /OCR/i.test(uploadFaq.a), uploadFaq || null);
      record('primary density 0.5-0.8%', density >= 0.5 && density <= 0.8, { count: primaryCount, words, densityPct: density });
      const intro = data.segments.filter(s => s.section === 'hero' && s.tag === 'P');
      const ending = data.segments.filter(s => s.section === 'related-resources' && s.tag === 'P').slice(-1);
      record('primary appears once in intro and ending', countTerm(intro, primary) === 1 && countTerm(ending, primary) === 1, { intro: countTerm(intro, primary), ending: countTerm(ending, primary) });
      const allText = data.segments.map(s => s.text).join(' ');
      record('input warning guidance and reverse link', /input warning/i.test(allText) && /Unicode Hindi/i.test(allText) && data.links.some(x => x.href === '/krutidev-to-unicode-converter/' && /KrutiDev to Unicode/i.test(x.text)));
      record('verified 8 MB and 50-page PDF limits stated', data.segments.some(s => /8 MB/.test(s.text) && /50 pages/.test(s.text) && /OCR/i.test(s.text)));
      record('spacing variant retained', variants['mangal to kruti dev'] >= 1, variants);
      record('CL-028 page-owned Mangal source terms inventoried', Object.keys(data.mangalBankCoverage).length === 34, data.mangalBankCoverage);
      record('no unsupported unlimited or all-font claims', !/unlimited conversions|all legacy fonts|100% accurate/i.test(allText));
      record('no universal government-exam readiness claim', !/government exam ready|mandatory font for CPCT|exam-ready/i.test(allText));
      record('reverse direction and already-converted guidance retained', /KrutiDev to Unicode converter/.test(allText) && /already converted/i.test(allText));
      record('desktop paragraphs no longer than three rendered lines', data.overlongParagraphs.length === 0, data.overlongParagraphs.map(p => ({ section: p.section, lines: p.lines, text: p.text.slice(0, 150) })));
      record('desktop no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      const internal = [...new Set(data.links.map(x => x.href).filter(h => h && h.startsWith('/') && !h.startsWith('//') && !h.startsWith('/#')).map(h => h.split('#')[0]))];
      const internalResults = await Promise.all(internal.map(async href => ({ href, status: (await page.request.get('http://127.0.0.1:8765' + href)).status() })));
      record('internal routes resolve', internalResults.every(x => x.status === 200), internalResults);
      const input = page.locator('.mangal-tool textarea').first();
      await input.fill('नमस्ते भारत');
      await page.waitForFunction(() => {
        const areas = [...document.querySelectorAll('.mangal-tool textarea')];
        return areas.length >= 2 && areas[1].value.trim() === 'ueLrs Hkkjr';
      }, null, { timeout: 12000 });
      record('converter नमस्ते भारत -> ueLrs Hkkjr', true);
      const inlineExample = data.segments.filter(segment => segment.section === 'examples' && segment.tag === 'P').map(segment => segment.text).join(' ');
      record('inline Hindi/code examples preserve visible spaces', /whole क्ल cluster/.test(inlineExample) && /the f comes first/.test(inlineExample) && /ahead of स्थ/.test(inlineExample), inlineExample);

      const uploadInput = page.locator('.mangal-tool input[type="file"]').first();
      const accept = await uploadInput.getAttribute('accept');
      record('upload picker accepts TXT/PDF and excludes DOC/DOCX', /\.txt/i.test(accept || '') && /application\/pdf/i.test(accept || '') && !/\.docx?/i.test(accept || ''), accept);
      const txtBuffer = Buffer.from('नमस्ते भारत', 'utf8');
      await uploadInput.setInputFiles({ name: 'mangal-test.txt', mimeType: 'text/plain', buffer: txtBuffer });
      await page.waitForFunction(() => document.querySelector('#krutidev-input')?.value === 'नमस्ते भारत', null, { timeout: 10000 });
      record('TXT upload loads Unicode Hindi into source input', await page.locator('#krutidev-input').inputValue() === 'नमस्ते भारत');
      const pdfWorkerResponse = await page.request.get('http://127.0.0.1:8765/pdfjs/6.1.200/pdf.worker.min.mjs');
      record('version-matched PDF.js worker is served', pdfWorkerResponse.status() === 200, pdfWorkerResponse.status());
      await uploadInput.setInputFiles({ name: 'mangal-selectable.pdf', mimeType: 'application/pdf', buffer: makePdf(1, 'Hkkjr') });
      await page.waitForFunction(() => document.querySelector('#krutidev-input')?.value === 'Hkkjr', null, { timeout: 15000 });
      record('selectable-text PDF upload extracts text', await page.locator('#krutidev-input').inputValue() === 'Hkkjr');
      await uploadInput.setInputFiles({ name: 'mangal-image-only.pdf', mimeType: 'application/pdf', buffer: makePdf(1, '') });
      await page.getByRole('status').filter({ hasText: 'No selectable text found in this PDF' }).waitFor({ timeout: 15000 });
      record('image-only PDF is rejected with OCR guidance', true);
      await uploadInput.setInputFiles({ name: 'mangal-51-pages.pdf', mimeType: 'application/pdf', buffer: makePdf(51, 'Hkkjr') });
      await page.getByRole('status').filter({ hasText: 'PDF has 51 pages' }).waitFor({ timeout: 15000 });
      record('PDF above 50-page limit is rejected', true);
      await uploadInput.setInputFiles({ name: 'mangal-too-large.txt', mimeType: 'text/plain', buffer: Buffer.alloc(8 * 1024 * 1024 + 1, 65) });
      await page.getByRole('status').filter({ hasText: 'File is larger than 8 MB' }).waitFor({ timeout: 10000 });
      record('upload above 8 MB is rejected', true);
      await uploadInput.setInputFiles({ name: 'mangal-unsupported.docx', mimeType: 'text/plain', buffer: Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x00, 0x01]) });
      await page.getByRole('alert').filter({ hasText: 'Unsupported file type' }).waitFor({ timeout: 10000 });
      record('forced DOCX upload is rejected instead of being read as text', true);


      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(350);
      record('mobile no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
    console.log('RESULT ' + label + ' ' + JSON.stringify({
      status: data.status, title: data.title, h1: data.h1, descriptionLength: data.description.length,
      words, primary: data.primary, variants: data.variants, faqCount: data.faq.length,
      faqSchemaCount: data.faqSchemaCount, faqParity, overlongParagraphs: data.overlongParagraphs, mangalBankCoverage: data.mangalBankCoverage, draftMarkdown: data.draftMarkdown, checkerConfig: data.checkerConfig,
    }));
    return data;
  } finally {
    await page.close();
  }
}
try {
  result.baseline = await inspect(canonical, 'baseline');
  result.candidate = await inspect('http://127.0.0.1:8765' + route, 'candidate');

  result.sharedUploadRoutes = [];
  for (const [sharedRoute, label] of [['/', 'homepage'], ['/nirmala-ui-to-krutidev-converter/', 'nirmala']]) {
    const sharedPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    try {
      const sharedResponse = await sharedPage.goto('http://127.0.0.1:8765' + sharedRoute, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await sharedPage.locator('input[type="file"]').first().waitFor({ state: 'attached', timeout: 15000 });
      const sharedInput = sharedPage.locator('input[type="file"]').first();
      const sharedAccept = await sharedInput.getAttribute('accept');
      const pickerOk = /\.txt/i.test(sharedAccept || '') && /application\/pdf/i.test(sharedAccept || '') && !/\.docx?/i.test(sharedAccept || '');
      record(label + ' shared ConverterApp upload picker accepts TXT/PDF only', sharedResponse?.status() === 200 && pickerOk, { status: sharedResponse?.status(), accept: sharedAccept });
      const sharedSource = sharedPage.locator('#kdc-source-card textarea').first();
      const beforeUpload = await sharedSource.inputValue();
      await sharedInput.setInputFiles({ name: label + '-unsupported.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: Buffer.from([0x50, 0x4b, 0x03, 0x04]) });
      await sharedPage.getByRole('alert').filter({ hasText: 'Unsupported file type' }).waitFor({ timeout: 10000 });
      const unchanged = await sharedSource.inputValue() === beforeUpload;
      record(label + ' shared ConverterApp rejects DOCX without altering source', unchanged);
      result.sharedUploadRoutes.push({ route: sharedRoute, status: sharedResponse?.status(), accept: sharedAccept, docxRejected: true, sourceUnchanged: unchanged });
    } finally {
      await sharedPage.close();
    }
  }
} catch (error) {
  record('candidate execution', false, error.message);
} finally {
  await browser.close();
  writeFileSync('mangal-cl025-qa.json', JSON.stringify(result, null, 2));
  if (result.baseline?.draftMarkdown && result.baseline?.checkerConfig) {
    writeFileSync('mangal-baseline.md', result.baseline.draftMarkdown, 'utf8');
    writeFileSync('mangal-baseline-checker-config.json', JSON.stringify(result.baseline.checkerConfig, null, 2), 'utf8');
  }
  if (result.candidate?.draftMarkdown && result.candidate?.checkerConfig) {
    writeFileSync('mangal-candidate.md', result.candidate.draftMarkdown, 'utf8');
    writeFileSync('mangal-checker-config.json', JSON.stringify(result.candidate.checkerConfig, null, 2), 'utf8');
  }
}
if (checks.some(c => !c.pass)) process.exitCode = 1;
