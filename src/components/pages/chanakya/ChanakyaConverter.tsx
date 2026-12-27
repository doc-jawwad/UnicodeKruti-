'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { countWords } from '@/lib/converter/engine';
import '@/components/converter/converter.css';
import '../devlys/devlys.css';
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
  const forward=direction==='decode';
  const example=forward?'fdrkc deZ':'किताब कर्म';
  const reversePath=forward?'/unicode-to-chanakya-converter/':'/chanakya-to-unicode-converter/';
  const convertLabel=forward?'Convert to Unicode':'Convert to Chanakya';
  const copyLabel=forward?'Copy Hindi text':'Copy Chanakya text';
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
  async function copy(){try{await navigator.clipboard.writeText(output);track('copy_result',analytics);setCopied(true);setStatus('Copied experimental result.');}catch{outputRef.current?.focus();outputRef.current?.select();setStatus('Clipboard unavailable. Select and copy the result manually.');}}
  return <div className="kdc-app-container devlys-converter chanakya-tool" id="chanakya-converter" data-clarity-mask="true" data-profile="walkman901">
    <div className="kdc-main-grid">
      <div className="kdc-card">
        <div className="kdc-card-header">
          <label htmlFor="chanakya-source-input" className="kdc-card-title">{forward?'Walkman-Chanakya 901 legacy input':'Unicode Hindi input'}</label>
          <div className="kdc-card-actions">
            <button type="button" className="kdc-action-btn" onClick={useExample}>Example</button>
            <button type="button" className="kdc-action-btn" onClick={clear}>Clear</button>
          </div>
        </div>
        <div className="kdc-textarea-wrapper">
          <textarea id="chanakya-source-input" className={forward?'devlys-raw':'devlys-hindi'} value={input} onChange={e=>change(e.target.value)} spellCheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="off" aria-label="Input text" placeholder={forward?'Paste Walkman-Chanakya 901 codes here…':'Paste Unicode Hindi here…'} />
        </div>
        <div className="kdc-card-footer"><span className="kdc-stats">{input.length.toLocaleString('en-IN')} / {LIMIT.toLocaleString('en-IN')} units · {countWords(input)} words</span></div>
      </div>
      <div className="kdc-divider" aria-hidden="true"><span className="devlys-direction-arrow">→</span></div>
      <div className="kdc-card">
        <div className="kdc-card-header"><label htmlFor="chanakya-target-output" className="kdc-card-title">{forward?'Unicode Hindi output':'Walkman-Chanakya 901 output (raw code)'}</label></div>
        <div className="kdc-textarea-wrapper">
          <textarea id="chanakya-target-output" ref={outputRef} className={forward?'devlys-hindi':'devlys-raw'} value={output} readOnly spellCheck={false} autoComplete="off" aria-label="Output text" placeholder="Converted text will appear here…" />
        </div>
        <div className="kdc-card-footer"><span className="kdc-stats">{output.length.toLocaleString('en-IN')} units · {countWords(output)} words</span></div>
      </div>
    </div>
    {forward&&<label className="chanakya-confirm"><input type="checkbox" checked={confirmed} onChange={e=>{resetResult();setConfirmed(e.target.checked);}}/> I have verified the source is Walkman-Chanakya 901 Normal; input is not mixed English.</label>}
    <div className="kdc-share-row">
      <button type="button" className="kdc-action-btn kdc-action-btn--primary" onClick={convert} disabled={busy}>{convertLabel}</button>
      <button type="button" className="kdc-action-btn kdc-btn-copy kdc-action-btn--primary" onClick={()=>void copy()} disabled={!output||busy}>{copied?'Copied!':copyLabel}</button>
    </div>
    <p role="status" aria-live="polite" className="devlys-operation-status">{status}</p>
    <div className="kdc-cta-banner"><p>Need to go the other way? <Link href={reversePath}>{forward?'Unicode to Chanakya Converter':'Chanakya to Unicode Converter'} →</Link></p></div>
    <section className="kdc-history-section">
      <div className="kdc-history-header"><p className="kdc-history-title">Recent Conversions</p><button type="button" className="kdc-btn-text" onClick={()=>setHistory([])}>Clear All</button></div>
      <div className="kdc-history-list" aria-live="polite">{history.length===0?<p style={{color:'var(--kdc-text-muted)',fontSize:'0.95rem'}}>No recent conversions found</p>:history.map((item,i)=><div key={i} className="kdc-history-item"><strong>{item.source}</strong> → {item.output}</div>)}</div>
    </section>
    <div className="try-example-bar" style={{textAlign:'center',margin:'0.75rem 0 0.25rem'}}><button type="button" className="btn-try-example" style={{background:'transparent',border:'1.5px solid var(--primary-accessible,#a65f14)',color:'var(--primary-accessible,#a65f14)',padding:'0.45rem 1.1rem',borderRadius:20,fontSize:'0.85rem',fontWeight:600,cursor:'pointer'}} onClick={useExample}>Try an example: {example} →</button></div>
    <div className="stats-bar"><div className="stat-item"><span className="stat-value">Free</span><span className="stat-label">Online conversion</span></div><div className="stat-item"><span className="stat-value">901</span><span className="stat-label">Chanakya font mapping</span></div><div className="stat-item"><span className="stat-value">Local</span><span className="stat-label">Browser processing</span></div></div>
    <p className="devlys-preview-note chanakya-warning"><strong>Beta — Walkman-Chanakya 901 only.</strong> This tool supports tested sequences in Walkman-Chanakya 901 Normal. Use your own legitimately obtained font. Other font versions are not supported. Some sequences are blocked. Exact DTP clipboard compatibility is still unverified. No font is supplied.</p>
    <p className="chanakya-privacy">This tool converts text in a browser worker. Site analytics operate separately; avoid entering confidential text. <Link href="/privacy-policy/">Privacy policy</Link>.</p>
    <details><summary>Mapping evidence and limitations</summary><p>Mapping R5 was checked against locally rendered examples of Walkman-Chanakya 901 Normal. <a href="https://cbseacademic.nic.in/web_material/Circulars/2017/03_Circular_for%20SA-II%202017.pdf" target="_blank" rel="noopener noreferrer">CBSE historical font-use notice</a>. This is not a full mapping. No font is supplied; native Windows DTP interoperability and physical mobile testing remain unverified.</p></details>
  </div>;
}
