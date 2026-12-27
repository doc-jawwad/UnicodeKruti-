'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { countWords } from '@/lib/converter/engine';
import '@/components/converter/converter.css';
import { track, type AnalyticsParams, type ValidationErrorType } from '@/lib/analytics/track';
import { worker901Source } from './worker-901-source';
type Direction = 'encode'|'decode';
type Reply = {result?: string; blocked?: string};
const LIMIT = 12000;
export default function ChanakyaConverter({direction}: {direction:Direction}) {
  const analytics: AnalyticsParams = {
    tool_name: direction==='encode' ? 'unicode_to_chanakya' : 'chanakya_to_unicode',
    conversion_direction: direction==='encode' ? 'unicode_to_chanakya' : 'chanakya_to_unicode',
    variant: 'walkman901',
  };
  const started=useRef(false);
  const completed=useRef(false);
  function validation(error_type: ValidationErrorType){track('validation_error',{...analytics,error_type});}
  const [input,setInput]=useState('');
  const [output,setOutput]=useState('');
  const [confirmed,setConfirmed]=useState(false);
  const [status,setStatus]=useState('');
  const [busy,setBusy]=useState(false);
  const [copied,setCopied]=useState(false);
  const [history,setHistory]=useState<{source:string;output:string}[]>([]);
  const outputRef=useRef<HTMLTextAreaElement>(null);
  const inputRef=useRef<HTMLTextAreaElement>(null);
  const forward=direction==='decode';
  const example=forward?'fdrkc deZ':'किताब कर्म';
  const reversePath=forward?'/unicode-to-chanakya-converter/':'/chanakya-to-unicode-converter/';
  const convertLabel=forward?'Convert to Unicode':'Convert to Chanakya';
  const rawOutput=direction==='encode';
  const exportName=rawOutput?'walkman-chanakya-901-raw':'chanakya-unicode-hindi';
  const [exporting,setExporting]=useState(false);
  const job=useRef<{worker:Worker; timer:number; url:string}|null>(null);
  function stop() {
    const active=job.current; job.current=null;
    if(active){active.worker.terminate(); window.clearTimeout(active.timer); URL.revokeObjectURL(active.url);}
  }
  useEffect(()=>()=>{const active=job.current;job.current=null;if(active){active.worker.terminate();window.clearTimeout(active.timer);URL.revokeObjectURL(active.url);}},[]);
  function resetResult(){stop();setOutput('');setStatus('');setBusy(false);setCopied(false);}
  function change(value:string){
    resetResult();
    if(value.trim() && value!==input && !started.current){started.current=true;track('tool_start',analytics);}
    setInput(value);setConfirmed(false);
  }
  function clear(){change('');started.current=false;completed.current=false;track('clear_tool',analytics);}
  function useExample(){change(example);track('example_used',analytics);}
  function convert(){
    resetResult();
    if(!input.trim()){validation('empty_input');setStatus('Enter text to convert.');return;}
    if(input.length>LIMIT){validation('input_too_large');setStatus('Input exceeds the 12,000 UTF-16 unit experimental limit. Split it into checked portions.');return;}
    if(direction==='decode'&&!confirmed){validation('unexpected_script');setStatus('Confirm the exact Walkman-Chanakya 901 source.');return;}
    let url='';
    try{
      url=URL.createObjectURL(new Blob([worker901Source],{type:'text/javascript'}));
      const worker=new Worker(url);
      const timer=window.setTimeout(()=>{if(job.current?.worker!==worker)return;stop();setBusy(false);validation('conversion_failed');setStatus('Conversion timed out. No output released.');},3000);
      job.current={worker,timer,url};
      setBusy(true);setStatus('Converting…');
      worker.onmessage=(event:MessageEvent<Reply>)=>{
        if(job.current?.worker!==worker)return;
        stop();setBusy(false);
        if(event.data.blocked || typeof event.data.result!=='string'){validation('conversion_failed');setStatus(event.data.blocked||'No output released.');return;}
        setOutput(event.data.result);
        if(event.data.result.trim())setHistory(prev=>[{source:input.slice(0,120),output:event.data.result!.slice(0,120)},...prev.filter(item=>item.source!==input.slice(0,120)||item.output!==event.data.result!.slice(0,120))].slice(0,8));
        if(event.data.result.trim() && started.current && !completed.current){
          completed.current=true;
          track('conversion_complete',{...analytics,input_chars:input.length,output_chars:event.data.result.length});
        }
        setStatus('Experimental result. Compare with the original before use.');
      };
      worker.onerror=()=>{if(job.current?.worker!==worker)return;stop();setBusy(false);validation('conversion_failed');setStatus('Conversion failed. No output released.');};
      worker.postMessage({input,direction,confirmedLegacy:confirmed});
    }catch{if(job.current)stop();else if(url)URL.revokeObjectURL(url);setBusy(false);validation('conversion_failed');setStatus('Conversion unavailable. No output released.');}
  }
  async function paste(){try{change(await navigator.clipboard.readText());inputRef.current?.focus();}catch{inputRef.current?.focus();setStatus("Clipboard unavailable. Paste text manually.");}}
  function requireOutput(){if(!output||busy){setStatus('Convert text before using this action.');return false;}return true;}
  async function copy(){if(!requireOutput())return;try{await navigator.clipboard.writeText(output);track('copy_result',analytics);setCopied(true);setStatus('Copied experimental result.');}catch{outputRef.current?.focus();outputRef.current?.select();setStatus('Clipboard unavailable. Select and copy the result manually.');}}
  function share(kind:'whatsapp'|'gmail'){
    if(!requireOutput())return;
    const body=encodeURIComponent(output);
    const url=kind==='whatsapp'?'https://api.whatsapp.com/send?text='+body:'mailto:?subject='+encodeURIComponent(rawOutput?'Walkman-Chanakya 901 raw codes':'Converted Hindi text')+'&body='+body;
    // No silent truncation or submission. The user opens the share/compose interface.
    if(url.length>(kind==='gmail'?1900:8000)){setStatus('Result is too long to share safely. Download TXT and attach the file instead.');return;}
    if(rawOutput)setStatus('Shared text contains raw Chanakya codes; the recipient needs the compatible font to read Hindi.');
    window.open(url,'_blank','noopener,noreferrer');
  }
  async function download(kind:'txt'|'docx'|'pdf'){
    if(!requireOutput()||exporting)return;
    const result=output;
    setExporting(true);
    try{
      if(kind==='txt'){
        const url=URL.createObjectURL(new Blob([result],{type:'text/plain;charset=utf-8'}));
        const link=document.createElement('a');link.href=url;link.download=exportName+'.txt';document.body.appendChild(link);link.click();link.remove();
        window.setTimeout(()=>URL.revokeObjectURL(url),1000);
      }else if(kind==='docx'){
        const {downloadTextAsDocx}=await import('@/lib/converter/docx');
        await downloadTextAsDocx(result,{fontMode:rawOutput?'chanakya':'unicode',filename:exportName+'.docx'});
      }else{
        const {downloadTextAsPdf}=await import('@/lib/converter/pdf');
        await downloadTextAsPdf(result,rawOutput?'chanakya-raw':'unicode');
      }
      track('download_result',{...analytics,download_kind:kind});
      setStatus(rawOutput?(kind==='pdf'?'Downloaded raw-code PDF proof. It is not rendered Chanakya Hindi. Use your own licensed font in your layout.':kind==='docx'?'Downloaded Word file with raw codes. Apply your own licensed Walkman-Chanakya 901 Normal font.':'Downloaded raw Chanakya codes as UTF-8 TXT.'):'Downloaded converted Unicode Hindi. Compare the result with the original.');
    }catch{setStatus('Could not create this file. Try TXT instead.');}
    finally{setExporting(false);}
  }
  return <><div className="kdc-wp-mount" id="main-tool"><div className="kdc-app-container chanakya-tool" id="chanakya-converter" data-clarity-mask="true" data-profile="walkman901">
    <div className="kdc-controls chanakya-controls"><div className="kdc-controls-left">
      {forward ? <div className="kdc-toggle-group">
        <label className="kdc-switch"><input type="checkbox" checked={confirmed} onChange={e=>{resetResult();setConfirmed(e.target.checked);}} aria-label="I have verified the source is Walkman-Chanakya 901 Normal; input is not mixed English."/><span className="kdc-slider"/></label>
        <div className="kdc-toggle-copy"><span className="kdc-toggle-label">I have verified the source is Walkman-Chanakya 901 Normal; input is not mixed English.</span></div>
      </div> : <div className="kdc-toggle-group"><div className="kdc-toggle-copy"><span className="kdc-toggle-label">Beta — Walkman-Chanakya 901 only.</span><span className="kdc-toggle-help">This tool supports tested sequences in Walkman-Chanakya 901 Normal.</span></div></div>}
    </div><div className="kdc-controls-right"><button type="button" className="kdc-action-btn kdc-action-btn--primary" onClick={convert} disabled={busy}>{convertLabel}</button></div></div>
    <div className="kdc-main-grid">
      <div className="kdc-card" id="chanakya-source-card">
        <div className="kdc-card-header">
          <label htmlFor="chanakya-source-input" className="kdc-card-title"><span>{forward?'Walkman-Chanakya 901 legacy input':'Unicode Hindi input'}</span></label>
          <div className="kdc-card-actions">
            <button type="button" className="kdc-btn-icon" title="Example" aria-label="Example" onClick={useExample}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 5 11 7-11 7z"/></svg></button>
            <button type="button" className="kdc-btn-icon" title="Paste Content" aria-label="Paste content" onClick={()=>void paste()}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg></button>
            <button type="button" className="kdc-btn-icon kdc-clear-btn" title="Clear" aria-label="Clear" onClick={clear}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
          </div>
        </div>
        <div className="kdc-textarea-wrapper">
          <textarea id="chanakya-source-input" ref={inputRef} className={forward?'chanakya-raw':'chanakya-hindi'} value={input} onChange={e=>change(e.target.value)} spellCheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="off" aria-label="Input text" placeholder={forward?'Paste Walkman-Chanakya 901 codes here…':'Paste Unicode Hindi here…'} />
        </div>
        <div className="kdc-card-footer"><span className="kdc-stats">{input.length.toLocaleString('en-IN')} / {LIMIT.toLocaleString('en-IN')} units · {countWords(input)} words</span></div>
      </div>
      <div className="kdc-divider"><Link href={reversePath} className="kdc-swap-btn" title={forward?"Unicode to Chanakya Converter":"Chanakya to Unicode Converter"} aria-label={forward?"Unicode to Chanakya Converter":"Chanakya to Unicode Converter"}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 16V4M7 4L3 8M7 4L11 8M17 8v12M17 20l4-4M17 20l-4-4"/></svg></Link></div>
      <div className="kdc-card" id="chanakya-target-card">
        <div className="kdc-card-header"><label htmlFor="chanakya-target-output" className="kdc-card-title"><span>{forward?'Unicode Hindi output':'Walkman-Chanakya 901 output (raw code)'}</span></label><div className="kdc-card-actions"><button type="button" className="kdc-btn-icon" title={copied?"Copied!":"Copy result"} aria-label="Copy converted text" disabled={!output||busy} onClick={()=>void copy()}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button></div></div>
        <div className="kdc-textarea-wrapper">
          <textarea id="chanakya-target-output" ref={outputRef} className={forward?'chanakya-hindi':'chanakya-raw'} value={output} readOnly spellCheck={false} autoComplete="off" aria-label="Output text" placeholder="Converted text will appear here…" />
        </div>
        <div className="kdc-card-footer"><span className="kdc-stats">{output.length.toLocaleString('en-IN')} units · {countWords(output)} words</span></div>
      </div>
    </div>
    <div className="kdc-share-row" role="group" aria-label="Share or download converted text">
      <button type="button" className="kdc-action-btn kdc-btn-copy kdc-action-btn--primary" onClick={()=>void copy()} disabled={busy}>{copied?'Copied!':'Copy result'}</button>
      <button type="button" className="kdc-action-btn kdc-btn-whatsapp" onClick={()=>share('whatsapp')} disabled={busy}>WhatsApp</button>
      <button type="button" className="kdc-action-btn kdc-btn-gmail" onClick={()=>share('gmail')} disabled={busy}>Gmail</button>
      <button type="button" className="kdc-action-btn kdc-btn-word" onClick={()=>void download('docx')} disabled={busy||exporting} title={rawOutput?'Word — raw codes, requires licensed Chanakya font':'Download as Word'}>Word</button>
      <button type="button" className="kdc-action-btn" onClick={()=>void download('pdf')} disabled={busy||exporting} title={rawOutput?'PDF — raw-code proof, not rendered Hindi':'Download as PDF'}>PDF</button>
      <button type="button" className="kdc-action-btn" onClick={()=>void download('txt')} disabled={busy||exporting}>TXT</button>
    </div>
    <p role="status" aria-live="polite" className="chanakya-operation-status">{status}</p>
    <div className="kdc-cta-banner"><p>Need to go the other way? <Link href={reversePath}>{forward?'Unicode to Chanakya Converter':'Chanakya to Unicode Converter'} →</Link></p></div>
    <section className="kdc-history-section">
      <div className="kdc-history-header"><p className="kdc-history-title">Recent Conversions</p><button type="button" className="kdc-btn-text" onClick={()=>setHistory([])}>Clear All</button></div>
      <div className="kdc-history-list" aria-live="polite">{history.length===0?<p style={{color:'var(--kdc-text-muted)',fontSize:'0.95rem'}}>No recent conversions found</p>:history.map((item,i)=><div key={i} className="kdc-history-item"><strong>{item.source}</strong> → {item.output}</div>)}</div>
    </section>
  </div></div>
    <div className="try-example-bar" style={{textAlign:'center',margin:'0.75rem 0 0.25rem'}}><button type="button" className="btn-try-example" style={{background:'transparent',border:'1.5px solid var(--primary-accessible,#a65f14)',color:'var(--primary-accessible,#a65f14)',padding:'0.45rem 1.1rem',borderRadius:20,fontSize:'0.85rem',fontWeight:600,cursor:'pointer'}} onClick={useExample}>Try an example: {example} →</button></div>
  </>;
}
