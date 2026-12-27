import fs from 'node:fs';
import path from 'node:path';
import {LEGACY_REDIRECTS,SITEMAP_XML_REDIRECTS,assertNoRedirectChainsOrLoops} from '../src/lib/site-redirects.ts';
assertNoRedirectChainsOrLoops();
const out=path.resolve('out');
for(const f of ['index.html','404.html','robots.txt','sitemap.xml','sw.js']) if(!fs.existsSync(path.join(out,f))) throw Error('Missing '+f);
const all=[...LEGACY_REDIRECTS,...SITEMAP_XML_REDIRECTS];
for(const {destination} of all){
 const file=destination.endsWith('/')?path.join(out,destination,'index.html'):path.join(out,destination);
 if(!fs.existsSync(file)) throw Error('Missing redirect destination: '+destination);
}
fs.writeFileSync(path.join(out,'_redirects'),all.map(({source,destination})=>source+' '+destination+' 308').concat(['/author /about-us/ 308','/author/ /about-us/ 308','/author/* /about-us/ 308']).join('\n')+'\n');
const csp=["default-src 'self'","script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://scripts.clarity.ms https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.g.doubleclick.net https://adservice.google.com","style-src 'self' 'unsafe-inline'","img-src 'self' data: blob: https://c.clarity.ms https://*.clarity.ms https://c.bing.com https://*.googlesyndication.com https://*.g.doubleclick.net https://*.google.com","font-src 'self' data:","connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://*.vercel-insights.com https://*.googlesyndication.com https://*.g.doubleclick.net https://*.google.com","frame-src https://*.googlesyndication.com https://*.g.doubleclick.net https://www.google.com","media-src https: data:","worker-src 'self' blob:","frame-ancestors 'none'","base-uri 'self'","form-action 'self'"].join('; ');
const rules=[
['/*',{'Strict-Transport-Security':'max-age=63072000; includeSubDomains; preload','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Content-Security-Policy':csp,'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'credentialless'}],
['/sw.js',{'Cache-Control':'public, max-age=0, must-revalidate','Service-Worker-Allowed':'/'}],
['/manifest.json',{'Cache-Control':'public, max-age=86400, stale-while-revalidate=604800','X-Robots-Tag':'noindex'}],
...['/fonts/*','/_next/static/*'].map(p=>[p,{'Cache-Control':'public, max-age=31536000, immutable','X-Robots-Tag':'noindex'}]),
...['/images/*','/icons/*','/og/*','/logo.svg','/favicon.ico','/apple-touch-icon.png','/pdf.worker.min.mjs','/pdfjs/:version/pdf.worker.min.mjs'].map(p=>[p,{'Cache-Control':'public, max-age=31536000, stale-while-revalidate=86400'}]),
['/llms.txt',{'Cache-Control':'public, max-age=86400, stale-while-revalidate=604800'}],
['https://:version.:subdomain.workers.dev/*',{'X-Robots-Tag':'noindex'}],
];
fs.writeFileSync(path.join(out,'_headers'),rules.map(([p,h])=>p+'\n'+Object.entries(h).map(([k,v])=>'  '+k+': '+v).join('\n')).join('\n\n')+'\n');
let count=0,bytes=0;
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())walk(p);else {const size=fs.statSync(p).size;if(size>25*1024*1024)throw Error('Oversize '+p);if(entry.name.startsWith('.env'))throw Error('Unexpected env file');count++;bytes+=size;}}}
walk(out); console.log(JSON.stringify({assets:count,bytes,redirects:all.length+3,headers:rules.length}));
