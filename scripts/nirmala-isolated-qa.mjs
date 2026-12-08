import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
const route='/nirmala-ui-to-krutidev-converter/';
const title='Nirmala UI to KrutiDev Converter — Free Online Tool';
const canonical='https://unicodekruti.com'+route;
const primary='nirmala ui to krutidev';
const terms=[primary,'nirmala ui to krutidev converter','nirmala ui to krutidev 010','nirmala ui to kruti dev 10','nirmala ui to kruti dev converter','nirmala to krutidev','nirmala ui to unicode','unicode to nirmala ui','krutidev to nirmala ui','kokila to krutidev'];
const norm=s=>s.normalize('NFC').replace(/\s+/gu,' ').trim();
const word=/[\p{L}\p{M}\p{N}]+(?:['’_][\p{L}\p{M}\p{N}]+)*/gu;
const count=(segments,term)=>{const t=term.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&'); const re=new RegExp('(?<![\\p{L}\\p{M}\\p{N}])'+t+'(?![\\p{L}\\p{M}\\p{N}])','giu');return segments.reduce((n,s)=>n+(norm(s.text).match(re)||[]).length,0)};
const checks=[];const record=(name,pass,detail)=>{checks.push({name,pass,detail});console.log((pass?'PASS ':'FAIL ')+name)};
const result={scope:'Actual production DOM versus isolated static export; main editorial segments incl accessible FAQ; exclude tool UI, nav, TOC, unrelated related cards, metadata and schema. No deployment.',baseline:null,candidate:null,checks};
const browser=await chromium.launch({channel:'chrome',headless:true});
async function inspect(url,label){
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 try{
 const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});await page.locator('h1').waitFor();await page.evaluate(()=>document.fonts.ready);
 const data=await page.evaluate(()=>{
 const excluded='nav,.breadcrumbs,#table-of-contents,.hero-tool-row,.nirmala-tool,.related-tools-section,[aria-hidden="true"]';
 const selector='h1,h2,h3,h4,p,li,dt,dd,th,td,caption,summary,.verification-banner__title';
 const clean=s=>s.replace(/\s+/g,' ').trim();
 const segments=[...document.querySelectorAll('main '+selector.split(',').join(',main '))].filter(e=>!e.closest(excluded)&&!e.querySelector(selector)&&e.textContent.trim()).map(e=>({tag:e.tagName,section:e.closest('section')?.id||'',text:clean(e.textContent)}));
 const faq=[...document.querySelectorAll('#faq details,#faq-hindi details')].map(e=>({q:clean(e.querySelector('summary')?.textContent||''),a:clean(e.querySelector('.faq-content')?.textContent||'')}));
 const graph=JSON.parse(document.querySelector('#nirmala-ui-json-ld').textContent)['@graph'];
 const paras=[...document.querySelectorAll('main p')].filter(e=>!e.closest(excluded)&&e.textContent.trim()).map(e=>{const range=document.createRange();range.selectNodeContents(e);const rects=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0);const lines=[];for(const r of rects){if(!lines.some(y=>Math.abs(y-r.top)<3))lines.push(r.top)}return {text:clean(e.textContent).slice(0,180),section:e.closest('section')?.id||'',lines:lines.length}});
 const meta=(key,attr='name')=>document.querySelector('meta['+attr+'="'+key+'"]')?.content||'';
 return {title:document.title,h1:[...document.querySelectorAll('h1')].map(e=>clean(e.textContent)),canonical:document.querySelector('link[rel=canonical]')?.href,description:meta('description'),og:meta('og:image','property'),twitter:meta('twitter:image'),segments,faq,graph,paras,anchors:[...document.querySelectorAll('#table-of-contents a[href^="#"]')].map(a=>({id:a.hash,exists:!!document.getElementById(a.hash.slice(1))})),links:[...document.querySelectorAll('main a[href]')].filter(a=>!a.closest(excluded)).map(a=>({href:a.getAttribute('href'),text:clean(a.textContent)})),overflow:document.documentElement.scrollWidth>innerWidth+1};
 });
 const words=data.segments.reduce((n,s)=>n+(norm(s.text).match(word)||[]).length,0);
 const counts=terms.map(term=>({term,count:count(data.segments,term),densityPct:100*count(data.segments,term)/words,placements:data.segments.filter(s=>count([s],term)>0).map(s=>({section:s.section,tag:s.tag,text:s.text.slice(0,130)}))}));
 const schemaFaq=data.graph.filter(n=>n['@type']==='FAQPage').flatMap(n=>n.mainEntity.map(q=>({q:norm(q.name),a:norm(q.acceptedAnswer.text)})));
 data.status=response.status();data.words=words;data.counts=counts;data.faqParity=JSON.stringify(schemaFaq)===JSON.stringify(data.faq.map(x=>({q:norm(x.q),a:norm(x.a)})));
 if(label==='candidate'){
 record('candidate HTTP 200',data.status===200);
 record('winning title and single H1 preserved',data.title===title&&data.h1.length===1&&data.h1[0]===title,data.h1);
 record('self canonical',data.canonical===canonical);
 record('14 FAQs and schema parity',data.faq.length===14&&data.faqParity);
 record('TOC anchors valid',data.anchors.every(x=>x.exists));
 record('social metadata same approved asset',data.og.includes('/og/unicode-to-krutidev.webp')&&data.twitter===data.og);
 const image=await page.request.get('http://127.0.0.1:8765/og/unicode-to-krutidev.webp');record('social image local 200',image.status()===200);
 record('no false timing or personal review in graph',!JSON.stringify(data.graph).includes('PT10S')&&!JSON.stringify(data.graph).includes('reviewedBy')&&!data.graph.some(n=>n['@type']==='HowTo'&&n.totalTime));
 const text=data.segments.map(s=>s.text).join('\n');record('removed obsolete exam promise',!/(both require KrutiDev|mandatory font for CPCT|exam-ready|under 10 seconds|CPCT and UPSSSC exam ready)/i.test(text+' '+data.description+' '+JSON.stringify(data.graph)));
 record('CPCT Unicode guidance',/CPCT specifies Unicode Hindi typing/i.test(text)&&/Remington \(GAIL\)/.test(text));
 const primaryCount=count(data.segments,primary);const primaryDensity=100*primaryCount/words;record('primary exact density 0.5–0.8%',primaryDensity>=0.5&&primaryDensity<=0.8,{count:primaryCount,words,densityPct:primaryDensity});
 record('primary in intro and ending',count(data.segments.filter(s=>s.section==='hero'&&s.tag==='P'),primary)===1&&count(data.segments.filter(s=>s.section==='related-resources'&&s.tag==='P'),primary)===1);
 const bodyText=data.segments.map(s=>s.text).join(' ');record('Nirmala UI already Unicode explained',/already Unicode/i.test(bodyText)&&/conversion is not needed/i.test(bodyText));
 record('reverse direction routed to Unicode converter',data.links.some(x=>x.href==='/krutidev-to-unicode-converter/'&&/KrutiDev to Unicode Converter/i.test(x.text))&&/KrutiDev to Nirmala UI/i.test(bodyText));
 record('no unsupported Windows default claim',!/default (?:Hindi|Devanagari) font/i.test(bodyText+' '+JSON.stringify(data.graph)));
 record('no unsupported unlimited or all-font claim',!/no character limit|all Unicode Devanagari/i.test(data.description+' '+JSON.stringify(data.graph)));
 record('no desktop paragraph over three lines',data.paras.filter(x=>x.lines>3).length===0,data.paras.filter(x=>x.lines>3));
 const internal=[...new Set(data.links.map(x=>x.href).filter(x=>x?.startsWith('/')&&!x.startsWith('//')&&!x.startsWith('#')).map(x=>x.split('#')[0]))];const internalResults=await Promise.all(internal.map(async href=>({href,status:(await page.request.get('http://127.0.0.1:8765'+href)).status()})));record('internal route links resolve',internalResults.every(x=>x.status===200),internalResults);
 record('desktop no overflow',!data.overflow);
 const input=page.locator('textarea:visible').first();await input.fill('क',{timeout:15000});await page.waitForFunction(()=>[...document.querySelectorAll('textarea')].some((e,i)=>i>0&&e.value.trim()==='d'),null,{timeout:10000});record('converter क -> d',true);
 const faq=page.locator('#faq details').first();await faq.locator('summary').click();record('FAQ opens',await faq.evaluate(e=>e.open));await faq.locator('summary').click();
 await page.setViewportSize({width:390,height:844});await page.waitForTimeout(400);record('mobile no overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }
 console.log('RESULT '+label+' '+JSON.stringify({status:data.status,title:data.title,h1:data.h1,words,counts:counts.map(({term,count,densityPct,placements})=>({term,count,densityPct,placements})),faqCount:data.faq.length,faqParity:data.faqParity,paragraphs:data.paras.filter(x=>x.lines>0).length,overlong:data.paras.filter(x=>x.lines>3),anchors:data.anchors,description:data.description,og:data.og,twitter:data.twitter}));
 return data;
 }finally{await page.close()}
}
try{try{result.baseline=await inspect(canonical,'baseline')}catch(e){console.log('BASELINE unavailable '+e.message);result.baselineError=e.message}result.candidate=await inspect('http://127.0.0.1:8765'+route,'candidate')}catch(e){record('candidate execution',false,e.message)}finally{await browser.close();writeFileSync('nirmala-draft-qa.json',JSON.stringify(result,null,2))}if(checks.some(c=>!c.pass))process.exitCode=1;
