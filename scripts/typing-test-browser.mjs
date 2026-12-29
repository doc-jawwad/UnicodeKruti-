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
  const geometry=await page.evaluate(()=>{const article=document.querySelector('.kdt-editorial-shell > .container');const tool=document.querySelector('#typing-test');const a=article.getBoundingClientRect(),t=tool.getBoundingClientRect(),style=getComputedStyle(article);return {left:a.left+parseFloat(style.paddingLeft),right:a.right-parseFloat(style.paddingRight),toolLeft:t.left,toolRight:t.right};});
  assert.ok(Math.abs(geometry.left-geometry.toolLeft)<=1,'article left edge aligns with tool');
  assert.ok(Math.abs(geometry.right-geometry.toolRight)<=1,'article right edge aligns with tool');
  assert.ok(geometry.left>=12,'article has side spacing');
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
  const readTypingEvents=()=>page.evaluate(()=> (window.dataLayer||[]).map(e=>Array.from(e)).filter(e=>e[0]==='event'&&String(e[1]).startsWith('typing_test_')));
  let typingEvents=[];
  for(let i=0;i<30;i++){typingEvents=await readTypingEvents();if(typingEvents.length>=3)break;await page.waitForTimeout(200);}
  assert.deepEqual(typingEvents,[
    ['event','typing_test_start',{tool_name:'kruti_dev_typing_test',typing_mode:'timed'}],
    ['event','typing_test_complete',{tool_name:'kruti_dev_typing_test',typing_mode:'timed'}],
    ['event','typing_test_export_requested',{tool_name:'kruti_dev_typing_test',typing_mode:'timed'}],
  ],'exact text-free GA4 event payloads; no duplicate events');
  const stored=await page.evaluate(()=>localStorage.getItem('unicodekruti-typing-results-v1'));
  assert.ok(stored&&!stored.includes('नमस्ते'));
  await test.locator('summary').filter({hasText:'Recent results'}).click();
  await test.getByRole('button',{name:'Clear history'}).click();
  assert.equal(await page.evaluate(()=>localStorage.getItem('unicodekruti-typing-results-v1')),null);
  await test.getByRole('button',{name:'Try again'}).click();
  await test.getByLabel('Custom passage',{exact:true}).fill('"नमस्ते":');
  await test.getByRole('button',{name:'Check passage'}).click();
  assert.ok((await test.locator('[role=status]').innerText()).includes('unsupported'));
  await test.getByRole('button',{name:'Start test'}).click();
  assert.deepEqual(await readTypingEvents(),typingEvents,'invalid passage emits no typing start event');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflows');
  assert.deepEqual(errors,[]);
  console.log('PASS typing test:',viewport.width,'custom passage, keyboard input, NFC output, scores, export, history, invalid punctuation, mobile layout');
  await ctx.close();
 }
}finally{await browser?.close();server.kill()}
