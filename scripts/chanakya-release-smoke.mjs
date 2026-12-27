import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
const base='http://127.0.0.1:38183';
const server=spawn('python3',['-m','http.server','38183','--bind','127.0.0.1','--directory','out'],{stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,200))}
 browser=await chromium.launch({headless:true});
 const pairs=[['किताब कर्म','fdrkc deZ'],['फ्रांस दफ़्तर ख़्वाब ड्राइवर ह्रास','Ýjkal nÝ+rj [+okc Mªkboj gªkl'],['हिंदी\nक  ब','fganh\nd  c']];
 for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport,permissions:['clipboard-read','clipboard-write']});
  await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  const page=await ctx.newPage();const errors=[];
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
   assert.equal(await page.locator('.chanakya-article .section-heading').count(),7);
   assert.equal(await page.locator('.toc-section .toc-link-item').count(),7);
   assert.equal(await page.locator('.tool-wrapper .stats-bar .stat-item').count(),3);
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
    await tool.getByRole('button',{name:mode==='encode'?'Copy Chanakya text':'Copy Hindi text',exact:true}).click();
    await page.waitForFunction(async value=>(await navigator.clipboard.readText())===value,expected);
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
