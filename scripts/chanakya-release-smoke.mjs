import { chromium } from 'playwright';
import { spawn, spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base='http://127.0.0.1:38183';
const server=spawn('python3',['-m','http.server','38183','--bind','127.0.0.1','--directory','out'],{stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,200))}
 browser=await chromium.launch({headless:true});
 const layoutSelectors=['.home-hero-content','.home-hero-content h1','.home-hero-content .hero-subtitle','.hero-tool-row','.tool-wrapper','.kdc-app-container','.kdc-main-grid','.kdc-card','.kdc-cta-banner','.stats-bar','.related-tool-card--rail','.related-tool-card__title','.related-tools-section__heading','.kdc-cta-banner p','.kdc-history-title','.verification-banner__title'];
 const layout=page=>page.evaluate(selectors=>Object.fromEntries(selectors.map(selector=>{
   const el=document.querySelector(selector);if(!el)return [selector,null];
   const style=getComputedStyle(el), rect=el.getBoundingClientRect();
   return [selector,{width:Math.round(rect.width),fontSize:style.fontSize,fontWeight:style.fontWeight,lineHeight:style.lineHeight,letterSpacing:style.letterSpacing,padding:style.padding,borderRadius:style.borderRadius,backgroundColor:style.backgroundColor,color:style.color,margin:style.margin,borderBottom:style.borderBottom}];
 })),layoutSelectors);
 const buttonNames=['Copy result','WhatsApp','Gmail','Word','PDF','TXT'];
 const actions=page=>page.locator('.kdc-share-row button').evaluateAll(nodes=>nodes.map(e=>{const c=getComputedStyle(e);return {text:e.textContent.trim(),background:c.background, color:c.color, padding:c.padding,borderRadius:c.borderRadius,font:c.font,width:Math.round(e.getBoundingClientRect().width),height:Math.round(e.getBoundingClientRect().height)}}));
 const pairs=[['किताब कर्म','fdrkc deZ'],['फ्रांस दफ़्तर ख़्वाब ड्राइवर ह्रास','Ýjkal nÝ+rj [+okc Mªkboj gªkl'],['हिंदी\nक  ब','fganh\nd  c']];
 for(const viewport of [{width:1366,height:900},{width:768,height:1024},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport,permissions:['clipboard-read','clipboard-write']});
  await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  const reference=await ctx.newPage();
  await reference.goto(base+'/',{waitUntil:'networkidle'});
  await reference.locator('.kdc-card').first().waitFor({state:'visible'});
  await reference.locator('.related-tool-card--rail').first().waitFor({state:'attached'});
  await reference.evaluate(()=>document.fonts.ready); await reference.waitForTimeout(1500); // deferred styles settle
  const baseline=await layout(reference);
  const baselineHeadingTop=await reference.locator(".home-hero-content h1").evaluate(e=>e.getBoundingClientRect().top);
  const baselineActions=await actions(reference);
  assert.deepEqual(baselineActions.map(x=>x.text),buttonNames);
  await reference.close();
  const page=await ctx.newPage();const errors=[];
  await page.addInitScript(()=>{window.__testShareLinks=[];window.open=(url)=>{window.__testShareLinks.push(String(url));return null;};});
  page.on('pageerror',e=>errors.push(String(e)));
  for(const [mode,path] of [['encode','unicode-to-chanakya-converter'],['decode','chanakya-to-unicode-converter']]){
   const res=await page.goto(base+'/'+path+'/',{waitUntil:'networkidle'});
   assert.equal(res.status(),200);
   assert.equal(await page.locator('h1').count(),1);
   assert.ok(!(await page.locator('meta[name=robots]').getAttribute('content')).includes('noindex'));
   const tool=page.locator('.chanakya-tool'),input=tool.getByRole('textbox',{name:'Input text'}),output=tool.getByRole('textbox',{name:'Output text'});
   const convert=tool.getByRole('button',{name:mode==='encode'?'Convert to Chanakya':'Convert to Unicode',exact:true}),clear=tool.getByRole('button',{name:'Clear',exact:true});
   assert.ok((await page.locator('.verification-banner').innerText()).includes('Walkman-Chanakya 901 Normal'));
   assert.equal(await page.locator('.hero-tool-row > .kdc-related-tools-mount > .related-tools-section--compact').count(),1);
   assert.equal(await page.locator('.hero-tool-row > .tool-wrapper.glass-card').count(),1);
   assert.equal(await tool.locator('.kdc-main-grid .kdc-card').count(),2);
   assert.equal(await tool.locator('.kdc-history-section').count(),1);
   assert.equal(await tool.locator('.kdc-swap-btn').count(),1);
   assert.equal(await tool.locator('.kdc-controls').count(),1);
   assert.equal(await tool.locator('.kdc-card#chanakya-source-card .kdc-btn-icon').count(),3);
   assert.equal(await page.locator('.chanakya-page > .kdd-page-html').count(),1);
   assert.equal(await page.locator('.chanakya-page > .kdd-page-html > .wp-html-host > .hero-section:first-child').count(),1);
   assert.equal(await page.locator('.chanakya-article > h2').count(),7);
   assert.equal(await page.locator('.toc-section .toc-link-item').count(),7);
   assert.equal(await page.locator('.chanakya-article > section').count(),0);
   assert.equal(await page.locator('.content-block > .container > .chanakya-article').count(),1);
   assert.equal(await page.locator('.chanakya-article .faq-item').count(),4);
   assert.equal(await page.locator('.chanakya-article .faq-content').count(),0);
   assert.equal(await page.locator('.wp-html-host .chanakya-article').count(),0);
   assert.equal(await page.locator('.tool-wrapper .stats-bar .stat-item').count(),3);
   await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(1500); // deferred styles settle
   const actual=await layout(page);
   assert.deepEqual(await actions(page),baselineActions);
   assert.equal(await page.locator('.hero-tool-row > .kdc-related-tools-mount > .chanakya-breadcrumbs nav[aria-label="Breadcrumb"]').count(),1);
   assert.equal(await page.locator('.chanakya-breadcrumbs a').getAttribute('href'),'/');
   assert.equal(await page.locator('.chanakya-breadcrumbs [aria-current="page"]').innerText(),await page.locator('h1').innerText());
   const positions=await page.evaluate(()=>{const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {top:r.top,left:r.left,right:r.right,bottom:r.bottom};};return {heading:rect('.home-hero-content h1'),crumb:rect('.chanakya-breadcrumbs'),tool:rect('.tool-wrapper'),actions:rect('.kdc-share-row')};});
   assert.ok(positions.heading.top<=baselineHeadingTop+4,'heading no longer pushed down by breadcrumb');
   if(viewport.width>900){
     assert.ok(positions.crumb.right<=positions.tool.left,'breadcrumb stays to the left of the tool');
     assert.ok(positions.actions.bottom<=viewport.height,'six actions visible in desktop first viewport');
   }else assert.ok(positions.crumb.top>=positions.tool.bottom,'mobile breadcrumb does not push down tool');
   for(const selector of layoutSelectors){
    assert.ok(baseline[selector]&&actual[selector],selector+' exists on both');
    for(const key of ['fontSize','fontWeight','lineHeight','letterSpacing','padding','borderRadius','backgroundColor','color'])
     if(selector==='.kdc-cta-banner p'&&key==='color'){assert.equal(actual[selector][key],'rgb(71, 85, 105)');}else assert.equal(actual[selector][key],baseline[selector][key],viewport.width+' '+mode+' '+selector+' '+key);
    // The existing copy can wrap differently; compare structural widths, not content-dependent heights.
    if(selector!=='.verification-banner__title')assert.ok(Math.abs(actual[selector].width-baseline[selector].width)<=1,viewport.width+' '+mode+' '+selector+' width');
    if(['.related-tools-section__heading','.kdc-cta-banner p','.kdc-history-title'].includes(selector))for(const key of ['margin','borderBottom']){if(selector==='.kdc-cta-banner p'&&key==='margin')assert.equal(actual[selector][key],'0px');else if(selector==='.kdc-cta-banner p'&&key==='borderBottom')assert.equal(actual[selector][key],'0px none rgb(71, 85, 105)');else assert.equal(actual[selector][key],baseline[selector][key],viewport.width+' '+mode+' '+selector+' '+key);}
   }
   await tool.getByRole('button',{name:'Example',exact:true}).click();
   assert.equal(await input.inputValue(),mode==='encode'?'किताब कर्म':'fdrkc deZ');
   await clear.click();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(mode==='decode'){await input.fill('d');await convert.click();assert.equal(await output.inputValue(),'');}
   for(const [u,c] of pairs){
    const [value,expected]=mode==='encode'?[u,c]:[c,u];
    await clear.click();await input.fill(value);
    if(mode==='decode')await tool.getByRole('checkbox').check();
    await convert.click();
    await page.waitForFunction(()=>document.querySelector('.chanakya-tool textarea[readonly]')?.value.length>0);
    assert.equal(await output.inputValue(),expected);
    await tool.getByRole('button',{name:'Copy result',exact:true}).click();
    await page.waitForFunction(async value=>(await navigator.clipboard.readText())===value,expected);
   }
   if(viewport.width===1366){
    const expected=await output.inputValue();
    await tool.getByRole('button',{name:'WhatsApp',exact:true}).click();
    await tool.getByRole('button',{name:'Gmail',exact:true}).click();
    const links=await page.evaluate(()=>window.__testShareLinks);
    assert.equal(new URL(links.at(-2)).searchParams.get('text'),expected);
    assert.equal(new URL(links.at(-1)).searchParams.get('body'),expected);
    assert.ok(links.at(-1).startsWith('mailto:'));
    for(const [label,extension] of [['TXT','txt'],['Word','docx'],['PDF','pdf']]){
     const [download]=await Promise.all([page.waitForEvent('download',{timeout:45000}),tool.getByRole('button',{name:label,exact:true}).click()]);
     assert.ok(download.suggestedFilename().endsWith('.'+extension));
     const path=await download.path();const data=await readFile(path);
     if(extension==='txt')assert.equal(data.toString('utf8'),expected);
     if(extension==='docx'){
      const check=spawnSync('python3',['-c',"import zipfile,sys,xml.etree.ElementTree as E; ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}; root=E.fromstring(zipfile.ZipFile(sys.argv[1]).read('word/document.xml')); print('\\n'.join(''.join(t.text or '' for t in p.findall('.//w:t',ns)) for p in root.findall('.//w:p',ns))); print(root.find('.//w:rFonts',ns).attrib['{'+ns['w']+'}ascii'])",path],{encoding:'utf8'});
      assert.equal(check.status,0,check.stderr);assert.equal(check.stdout,expected+'\n'+(mode==='encode'?'Walkman-Chanakya 901':'Mangal')+'\n');
     }
     if(extension==='pdf'){assert.ok(data.toString('latin1').startsWith('%PDF-'));assert.ok(data.length>1000);assert.ok(data.toString('latin1').includes('%%EOF'));}
     await page.waitForFunction(()=>!document.querySelector('.chanakya-tool .kdc-btn-word').disabled);
    }
    console.log('PASS',mode,'six output actions: share URLs, exact UTF-8 TXT, Word text/font, PDF structure');
   }
   await clear.click();assert.equal(await input.inputValue(),'');assert.equal(await output.inputValue(),'');
   await tool.getByRole('button',{name:'Clear All',exact:true}).click();assert.ok(await tool.getByText('No recent conversions found').isVisible());
   await input.fill(mode==='encode'?'क🙂':'d🙂');if(mode==='decode')await tool.getByRole('checkbox').check();
   await convert.click();
   await page.waitForFunction(()=>{const s=document.querySelector('.chanakya-tool [role=status]')?.textContent;return s&&s!=='Converting…'});
   assert.equal(await output.inputValue(),'');
   console.log('PASS',viewport.width,mode,'known answers, invalid input, copy, clear, robots, layout');
  }
  assert.deepEqual(errors,[]);await ctx.close();
 }
}finally{await browser?.close();server.kill()}

// Run the new tool's independent isolated static-export smoke test after the existing checks.
await import('./typing-test-browser.mjs');
