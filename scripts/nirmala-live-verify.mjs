const base = 'https://unicodekruti.com';
const route = '/nirmala-ui-to-krutidev-converter/';
const checks = [];
const check = (name, ok, detail = '') => {
  checks.push({ name, ok, detail });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ': ' + detail : ''));
};
async function get(path) {
  const response = await fetch(base + path, { redirect: 'follow', headers: { 'user-agent': 'UnicodeKruti-G5-readonly-verification/1.0' } });
  return { response, text: await response.text() };
}
const page = await get(route);
check('Nirmala production HTTP 200', page.response.status === 200, String(page.response.status));
check('HTML content type', (page.response.headers.get('content-type') || '').includes('text/html'));
const titleStart = page.text.indexOf('<title>');
const titleEnd = page.text.indexOf('</title>', titleStart);
const title = titleStart >= 0 && titleEnd > titleStart ? page.text.slice(titleStart + 7, titleEnd) : '';
const h1Count = page.text.split('<h1').length - 1;
check('winning title and one H1', title.includes('Nirmala UI to KrutiDev Converter') && h1Count === 1, title + '; H1 count=' + h1Count);
check('self canonical', page.text.includes('<link rel="canonical" href="https://unicodekruti.com' + route + '"'));
check('published reverse-direction clarification', page.text.includes('KrutiDev to Nirmala UI is the reverse direction.'));
check('published CPCT Unicode guidance', page.text.includes('CPCT') && page.text.includes('Remington (GAIL)') && page.text.includes('InScript'));
check('Nirmala material dateModified', page.text.includes('"dateModified":"2026-12-08"') || page.text.includes('"dateModified": "2026-12-08"'));
const detailCount = page.text.split('<details').length - 1;
check('FAQ schema and visible FAQs', page.text.includes('FAQPage') && detailCount >= 14, 'details=' + detailCount);
check('no obsolete universal CPCT/UPSSSC readiness promise', !page.text.includes('CPCT, UPSSSC, and UP government ready') && !page.text.includes('both require KrutiDev 010') && !page.text.includes('exam-ready'));
const sitemap = await get('/sitemap.xml');
check('sitemap HTTP 200', sitemap.response.status === 200, String(sitemap.response.status));
const nirmalaLoc = '<loc>https://unicodekruti.com' + route + '</loc>';
const nirmalaAt = sitemap.text.indexOf(nirmalaLoc);
const entryEnd = nirmalaAt >= 0 ? sitemap.text.indexOf('</url>', nirmalaAt) : -1;
const entry = nirmalaAt >= 0 && entryEnd > nirmalaAt ? sitemap.text.slice(nirmalaAt, entryEnd) : '';
check('Nirmala sitemap lastmod matches publication date', entry.includes('<lastmod>2026-12-08</lastmod>'), entry || 'entry missing');
const robots = await get('/robots.txt');
check('robots HTTP 200 and sitemap declared', robots.response.status === 200 && robots.text.includes('Sitemap: https://unicodekruti.com/sitemap.xml'));
console.log('SUMMARY ' + JSON.stringify({ passed: checks.filter(x => x.ok).length, failed: checks.filter(x => !x.ok).length, checks }));
if (checks.some(x => !x.ok)) process.exitCode = 1;
