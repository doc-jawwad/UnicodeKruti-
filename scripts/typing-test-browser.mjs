import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
const base='http://127.0.0.1:38184';
const server=spawn('python3',['-m','http.server','38184','--bind','127.0.0.1','--directory','out'],{stdio:'ignore'});
let browser;
try{
 for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,200))}
 browser=await chromium.launch({headless:true});
 for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport,isMobile:viewport.width<500,hasTouch:viewport.width<500,acceptDownloads:true});
  const errors=[];const page=await ctx.newPage();
  page.on('pageerror',e=>errors.push(String(e)));
  await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  const response=await page.goto(base+'/kruti-dev-typing-test/',{waitUntil:'networkidle'});
  assert.equal(response.status(),200);
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.title(),'Kruti Dev Typing Test Online – Hindi 010 Practice');
  assert.equal(await page.locator('meta[name=description]').getAttribute('content'),'Practise Hindi typing with Kruti Dev 010. Choose a timed test, check your typing speed and accuracy, and improve your keyboard skills online.');
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://unicodekruti.com/kruti-dev-typing-test/');
  assert.equal(await page.locator('.faq-item').count(),8);
  const test=page.locator('#typing-test');
  const source=test.getByLabel('Your keyboard input');
  await test.getByLabel('Passage',{exact:true}).selectOption('custom');
  await test.getByLabel('Custom passage',{exact:true}).fill('कि नमस्ते भारत।');
  await test.getByRole('button',{name:'Check passage'}).click();
  assert.equal(await test.locator('.kdt-reference').innerText(),'कि नमस्ते भारत।');
  await test.getByLabel('Duration').selectOption('1');
  await test.getByLabel('Save score history on this device').check();
  await test.getByRole('button',{name:'Start test'}).click();
  await source.pressSequentially('f');
  assert.equal(await test.locator('.kdt-stats>div').nth(3).locator('strong').innerText(),'—');
  await source.pressSequentially('d ueLrs HkkjrA');
  assert.equal(await test.locator('.kdt-preview').innerText(),'कि नमस्ते भारत।');
  await test.getByRole('button',{name:'Finish',exact:true}).click();
  assert.equal(await test.locator('.kdt-stats>div').nth(3).locator('strong').innerText(),'100.0%');
  assert.equal(await test.locator('.kdt-result').getByText('No errors in the text you completed.').count(),1);
  if(viewport.width<500)assert.equal(await test.locator('.kdt-stats>div').nth(4).locator('strong').innerText(),'N/A');
  const [download]=await Promise.all([page.waitForEvent('download'),test.getByRole('button',{name:'Export result'}).click()]);
  assert.equal(download.suggestedFilename(),'typing-result.json');
  const stored=await page.evaluate(()=>localStorage.getItem('unicodekruti-typing-results-v1'));
  assert.ok(stored&&!stored.includes('नमस्ते'));
  await test.locator('summary').filter({hasText:'Recent results'}).click();
  await test.getByRole('button',{name:'Clear history'}).click();
  assert.equal(await page.evaluate(()=>localStorage.getItem('unicodekruti-typing-results-v1')),null);
  await test.getByRole('button',{name:'Try again'}).click();
  await test.getByLabel('Custom passage',{exact:true}).fill('"नमस्ते":');
  await test.getByRole('button',{name:'Check passage'}).click();
  assert.ok((await test.locator('[role=status]').innerText()).includes('unsupported'));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflows');
  assert.deepEqual(errors,[]);
  console.log('PASS typing test:',viewport.width,'custom passage, keyboard input, NFC output, scores, export, history, invalid punctuation, mobile layout');
  await ctx.close();
 }
}finally{await browser?.close();server.kill()}
