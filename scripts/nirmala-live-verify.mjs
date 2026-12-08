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
check('winning title and one H1', (page.text.match(/<title>[^<]*Nirmala UI to KrutiDev Converter[^<]*<\\/title>/i) || []).length === 1 && (page.text.match(/<h1\\b/g) || []).length === 1);
check('self canonical', page.text.includes('<link rel="canonical" href="https://unicodekruti.com' + route + '"'));
check('published reverse-direction clarification', page.text.includes('KrutiDev to Nirmala UI is the reverse direction.'));
check('published CPCT Unicode guidance', page.text.includes('CPCT') && page.text.includes('Remington (GAIL)') && page.text.includes('InScript'));
check('Nirmala material dateModified', page.text.includes('"dateModified":"2026-12-08"') || page.text.includes('"dateModified": "2026-12-08"'));
check('FAQ schema and visible FAQs', page.text.includes('FAQPage') && (page.text.match(/<details\\b/g) || []).length >= 14);
check('no obsolete universal CPCT/UPSSSC readiness promise', !/CPCT, UPSSSC, and UP government ready|both require KrutiDev 010|exam-ready/i.test(page.text));
const sitemap = await get('/sitemap.xml');
check('sitemap HTTP 200', sitemap.response.status === 200, String(sitemap.response.status));
const escapedRoute = route.replaceAll('/', '\\/');
const sitemapEntry = sitemap.text.match(new RegExp('<url>[\\s\\S]*?<loc>https://unicodekruti\\.com' + escapedRoute + '<\\/loc>[\\s\\S]*?<lastmod>([^<]+)<\\/lastmod>[\\s\\S]*?<\\/url>', 'i'));
check('Nirmala sitemap lastmod matches publication date', !!sitemapEntry && sitemapEntry[1] === '2026-12-08', sitemapEntry?.[1] || 'missing');
const robots = await get('/robots.txt');
check('robots HTTP 200 and sitemap declared', robots.response.status === 200 && robots.text.includes('Sitemap: https://unicodekruti.com/sitemap.xml'));
console.log('SUMMARY ' + JSON.stringify({ passed: checks.filter(x => x.ok).length, failed: checks.filter(x => !x.ok).length, checks }));
if (checks.some(x => !x.ok)) process.exitCode = 1;
