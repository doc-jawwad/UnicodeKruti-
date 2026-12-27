'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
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
  const job=useRef<{worker:Worker; timer:number; url:string}|null>(null);
  function stop() {
    const active=job.current; job.current=null;
    if(active){active.worker.terminate(); window.clearTimeout(active.timer); URL.revokeObjectURL(active.url);}
  }
  useEffect(()=>()=>{const active=job.current;job.current=null;if(active){active.worker.terminate();window.clearTimeout(active.timer);URL.revokeObjectURL(active.url);}},[]);
  function resetResult(){stop();setOutput('');setStatus('');setBusy(false);}
  function change(value:string){
    resetResult();
    if(value.trim() && value!==input && !started.current){started.current=true;track('tool_start',analytics);}
    setInput(value);setConfirmed(false);
  }
  function clear(){change('');started.current=false;completed.current=false;track('clear_tool',analytics);}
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
  async function copy(){try{await navigator.clipboard.writeText(output);track('copy_result',analytics);setStatus('Copied experimental result.');}catch{setStatus('Clipboard unavailable. Select and copy the result manually.');}}
  return <div className="chanakya-tool" data-clarity-mask="true">
    <p className="chanakya-warning"><strong>Beta — Walkman-Chanakya 901 only.</strong> This tool supports tested sequences in Walkman-Chanakya 901 Normal. Use your own legitimately obtained font. Other font versions are not supported. Some sequences are blocked. Exact DTP clipboard compatibility is still unverified. No font is supplied.</p>
    <p className="chanakya-privacy">This tool converts text in a browser worker. Site analytics operate separately; avoid entering confidential text. <Link href="/privacy-policy/">Privacy policy</Link>.</p>
    <div className="chanakya-grid">
      <label> {direction==='encode'?'Unicode Hindi input':'Walkman-Chanakya 901 legacy input'}
        <textarea value={input} onChange={e=>change(e.target.value)} spellCheck={false} aria-label="Input text" />
        <span>{input.length.toLocaleString('en-IN')} / {LIMIT.toLocaleString('en-IN')} UTF-16 units</span>
      </label>
      <label> {direction==='encode'?'Walkman-Chanakya 901 output (raw code)':'Unicode Hindi output'}
        <textarea value={output} readOnly spellCheck={false} aria-label="Output text" />
      </label>
    </div>
    {direction==='decode'&&<label className="chanakya-confirm"><input type="checkbox" checked={confirmed} onChange={e=>{resetResult();setConfirmed(e.target.checked);}}/> I have verified the source is Walkman-Chanakya 901 Normal; input is not mixed English.</label>}
    <div className="chanakya-actions">
      <button type="button" onClick={convert} disabled={busy}>Convert</button>
      <button type="button" onClick={copy} disabled={!output||busy}>Copy</button>
      <button type="button" onClick={clear}>Clear</button>
    </div>
    <p role="status" aria-live="polite">{status}</p>
    <details><summary>Mapping evidence and limitations</summary><p>Mapping R5 was checked against locally rendered examples of Walkman-Chanakya 901 Normal. <a href="https://cbseacademic.nic.in/web_material/Circulars/2017/03_Circular_for%20SA-II%202017.pdf" target="_blank" rel="noopener noreferrer">CBSE historical font-use notice</a>. This is not a full mapping. No font is supplied; native Windows DTP interoperability and physical mobile testing remain unverified.</p></details>
  </div>;
}
