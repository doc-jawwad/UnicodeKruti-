'use client';
import Link from 'next/link';
import { KEYBOARD_ROWS } from '@/lib/keyboard-map';
import { useEffect, useMemo, useRef, useState } from 'react';
import { builtinPassages, decodeLegacy, encodeReference, validatePassage, type Passage } from '@/lib/typing-test/passages';
import { align, completedLegacyPrefix, scores, MAX_PASSAGE, type Edit } from '@/lib/typing-test/scoring';
import { track } from '@/lib/analytics/track';
import './typing-test.css';

type Mode='practice'|'timed';
type TypingEvent='typing_test_start'|'typing_test_complete'|'typing_test_export_requested';
// Fixed event names and mode only. Never send passages, keystrokes, errors or scores.
function trackTyping(event:TypingEvent, mode:Mode){
  try {track(event,{tool_name:'kruti_dev_typing_test',typing_mode:mode});} catch { /* analytics must not interrupt typing */ }
}
type Summary={date:string;mode:Mode;duration:number;passage:string;gross:number;net:number;accuracy:number|null;kdph:number|null;errors:number};
const storage='unicodekruti-typing-results-v1';
const fmt=(n:number|null)=>n===null?'—':n.toFixed(1);
const clock=(n:number)=>Math.floor(n/60).toString().padStart(2,'0')+':'+Math.floor(n%60).toString().padStart(2,'0');
const builtins=builtinPassages();
function explain(edit:Edit) {
  const signs=edit.expected+edit.actual;
  if(/[िीुूेैोौाृ]/u.test(signs)) return 'Check matra placement and order';
  if(/्|र/u.test(signs)) return 'Check half letter, reph or rakar';
  if(/[ंँ़]/u.test(signs)) return 'Check the combining mark';
  return edit.kind==='omission'?'Missing character':edit.kind==='insertion'?'Extra character':'Different character';
}
export default function TypingTest(){
  const [mode,setMode]=useState<Mode>('timed'),[duration,setDuration]=useState(5);
  const [choice,setChoice]=useState('basic'),[custom,setCustom]=useState(''),[format,setFormat]=useState<'unicode'|'legacy'>('unicode');
  const [passage,setPassage]=useState<Passage>(builtins[0]),[notice,setNotice]=useState('');
  const [raw,setRaw]=useState(''),[phase,setPhase]=useState<'ready'|'running'|'done'>('ready'),[elapsed,setElapsed]=useState(0);
  const [highlight,setHighlight]=useState(true),[keep,setKeep]=useState(false),[history,setHistory]=useState<Summary[]>([]);
  const [summary,setSummary]=useState<Summary|null>(null),[edits,setEdits]=useState<Edit[]>([]);
  const input=useRef<HTMLTextAreaElement>(null),rawRef=useRef(''),startRef=useRef(0),keyCandidate=useRef<string|null>(null),keys=useRef(0),reliable=useRef(false),ended=useRef(false),roundActive=useRef(false);
  const [live,setLive]=useState({accepted:0,matched:0,errors:0});
  const reference=useMemo(()=>{
    if(choice==='custom')return passage.text;
    const max=Math.min(MAX_PASSAGE,Math.max(passage.text.length, duration*300));
    const count=Math.max(1,Math.floor((max+1)/(Array.from(passage.text).length+1)));
    return Array.from({length:count},()=>passage.text).join(' ');
  },[passage,choice,duration]);
  const running=phase==='running';
  useEffect(()=>{try{const stored=JSON.parse(localStorage.getItem(storage)||'[]');if(Array.isArray(stored)){setHistory(stored.slice(0,20));setKeep(stored.length>0);}}catch{}},[]);
  function selectPassage(id:string){
    setChoice(id);setNotice('');
    if(id!=='custom')setPassage(builtins.find(p=>p.id===id)!);
    else setNotice('Paste and validate your passage before starting.');
  }
  function validateCustom(){
    try{setPassage(validatePassage(custom,format));setNotice('Passage validated. Check the reference below.');}
    catch(e){setNotice(e instanceof Error?e.message:'Unsupported passage.');}
  }
  function reset(){
    roundActive.current=false;ended.current=false;rawRef.current='';setRaw('');setPhase('ready');setElapsed(0);setSummary(null);setEdits([]);setLive({accepted:0,matched:0,errors:0});keys.current=0;keyCandidate.current=null;
  }
  function begin(){
    if(roundActive.current)return;
    if(choice==='custom'){
      try {setPassage(validatePassage(custom,format));}catch(e){setNotice(e instanceof Error?e.message:'Invalid passage');return;}
    }
    ended.current=false;rawRef.current='';setRaw('');setElapsed(0);setLive({accepted:0,matched:0,errors:0});keys.current=0;keyCandidate.current=null;setSummary(null);setEdits([]);
    reliable.current=window.matchMedia('(pointer: fine)').matches && navigator.maxTouchPoints===0;
    roundActive.current=true;startRef.current=performance.now();setPhase('running');setNotice('');
    trackTyping('typing_test_start',mode);
    requestAnimationFrame(()=>input.current?.focus());
  }
  function finish(seconds?:number){
    if(!roundActive.current||ended.current)return;
    roundActive.current=false;ended.current=true;
    const t=Math.max(.1,seconds??Math.min(mode==='timed'?duration*60:Infinity,(performance.now()-startRef.current)/1000));
    const result=align(reference,decodeLegacy(rawRef.current),true);
    const calculated=scores(result.accepted,result.matched,t,reliable.current?keys.current:null);
    const record:Summary={date:new Date().toISOString(),mode,duration:Math.round(t),passage:choice==='custom'?'Custom':builtins.find(p=>p.id===choice)!.name,...calculated,errors:result.errors};
    setElapsed(t);setSummary(record);setEdits(result.edits.filter(e=>e.kind!=='match'));setPhase('done');
    trackTyping('typing_test_complete',mode);
    if(keep){const next=[record,...history].slice(0,20);try{localStorage.setItem(storage,JSON.stringify(next));setHistory(next);}catch{setNotice('History could not be saved in this browser.');}}
  }
  useEffect(()=>{
    if(!running)return;
    const tick=()=>{const seconds=(performance.now()-startRef.current)/1000;setElapsed(seconds);
      if(mode==='timed'&&seconds>=duration*60){finish(duration*60);return;}
      // Only score completed words while a syllable may still be forming.
      const partial=decodeLegacy(completedLegacyPrefix(rawRef.current));
      const result=align(reference,partial);setLive(result);
    };
    const id=window.setInterval(tick,1000);
    return ()=>window.clearInterval(id);
    // Timer reads current reference and history; relevant settings cannot change during a round.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[running,mode,duration,reference,keep,history]);
  function apply(next:string,helper=false){
    if(!running||ended.current)return;
    if(mode==='timed'&&(performance.now()-startRef.current)>=duration*60000){finish(duration*60);return;}
    if(Array.from(next).length>MAX_PASSAGE*3||Array.from(decodeLegacy(next)).length>MAX_PASSAGE){setNotice('Input limit reached; finish and review your result.');return;}
    if(!helper){
      if(keyCandidate.current!==null&&next.length===rawRef.current.length+keyCandidate.current.length)keys.current++;
      else if(next.length>rawRef.current.length)reliable.current=false;
    }
    keyCandidate.current=null;rawRef.current=next;setRaw(next);
  }
  function addHelper(c:string){
    if(!running)return;
    const el=input.current;const a=el?.selectionStart??raw.length,b=el?.selectionEnd??a;
    apply(raw.slice(0,a)+c+raw.slice(b),true);
    requestAnimationFrame(()=>{el?.focus();el?.setSelectionRange(a+c.length,a+c.length);});
  }
  function toggleHistory(){
    const next=!keep;setKeep(next);if(!next){try{localStorage.removeItem(storage);}catch{}setHistory([]);}
  }
  function download(){
    if(!summary)return;
    const blob=new Blob([JSON.stringify(summary,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='typing-result.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    trackTyping('typing_test_export_requested',summary.mode);
  }
  const measures=summary??scores(live.accepted,live.matched,elapsed,reliable.current?keys.current:null);
  return <section className="kdt-tool" id="typing-test" aria-label="Hindi typing test" data-clarity-mask="true">
    <div className="kdt-settings">
      <label>Mode<select aria-label="Mode" value={mode} disabled={running} onChange={e=>{reset();setMode(e.target.value as Mode);}}><option value="timed">Timed test</option><option value="practice">Practice</option></select></label>
      <label>Duration<select aria-label="Duration" value={duration} disabled={running||mode==='practice'} onChange={e=>{reset();setDuration(Number(e.target.value));}}>{[1,2,5,10,15].map(n=><option key={n} value={n}>{n} minute{n===1?'':'s'}</option>)}</select></label>
      <label>Passage<select aria-label="Passage" value={choice} disabled={running} onChange={e=>{reset();selectPassage(e.target.value);}}>{builtins.map(p=><option key={p.id} value={p.id}>{p.name}{p.special.length?' (helper available)':''}</option>)}<option value="custom">Custom Hindi passage</option></select></label>
    </div>
    {choice==='custom'&&<div className="kdt-custom">
      <label>Text format<select aria-label="Text format" disabled={running} value={format} onChange={e=>setFormat(e.target.value as typeof format)}><option value="unicode">Unicode Hindi</option><option value="legacy">Kruti Dev 010 encoded text</option></select></label>
      <label>Custom passage<textarea aria-label="Custom passage" data-clarity-mask="true" disabled={running} value={custom} maxLength={15000} onChange={e=>setCustom(e.target.value)} placeholder="Paste non-confidential Hindi text"/></label>
      <button type="button" disabled={running} onClick={validateCustom}>Check passage</button>
    </div>}
    <div className="kdt-stats" aria-label="Typing scores">
      <div><span>{mode==='timed'?'Time left':'Elapsed'}</span><strong>{clock(mode==='timed'?Math.max(0,duration*60-Math.floor(elapsed)):elapsed)}</strong></div>
      <div><span>Gross WPM</span><strong>{fmt(measures.gross)}</strong></div>
      <div><span>Net WPM</span><strong>{fmt(measures.net)}</strong></div>
      <div><span>Accuracy</span><strong>{fmt(measures.accuracy)}{measures.accuracy!==null?'%':''}</strong></div>
      <div><span>KDPH</span><strong>{measures.kdph===null?'N/A':Math.round(measures.kdph)}</strong></div>
    </div>
    <div className="kdt-panes">
      <div><h2>Reference passage</h2><div className="kdt-hindi kdt-reference" lang="hi" tabIndex={0}>{reference}</div>
        {choice!=='custom'&&<small>Long rounds repeat the practice passage.</small>}</div>
      <div><label htmlFor="kdt-input">Your keyboard input</label>
        <textarea id="kdt-input" ref={input} value={raw} disabled={!running} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} data-clarity-mask="true"
          onKeyDown={e=>{keyCandidate.current=e.nativeEvent.isTrusted&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.nativeEvent.isComposing&&Array.from(e.key).length===1?e.key:null;}}
          onBlur={()=>{keyCandidate.current=null;}} onPaste={e=>{e.preventDefault();setNotice('Paste into the custom passage box, not the timed input.');}}
          onDrop={e=>e.preventDefault()} onChange={e=>apply(e.target.value)} placeholder="Start, then type using an English keyboard"/>
        <h2>Readable Hindi preview</h2><div className="kdt-hindi kdt-preview" lang="hi" data-clarity-mask="true">{decodeLegacy(raw)||'—'}</div>
        {highlight&&running&&<small>{live.errors} errors in completed words; unfinished words are not scored yet.</small>}</div>
    </div>
    <div className="kdt-actions">
      {phase==='ready'?<button type="button" className="kdt-primary" onClick={begin}>Start {mode==='timed'?'test':'practice'}</button>:running?<button type="button" className="kdt-primary" onClick={()=>finish()}>Finish</button>:<button type="button" className="kdt-primary" onClick={reset}>Try again</button>}
      {!running&&phase!=='ready'&&<button type="button" onClick={download}>Export result</button>}
      <label className="kdt-check"><input type="checkbox" checked={highlight} onChange={e=>setHighlight(e.target.checked)}/>Show error feedback</label>
      <label className="kdt-check"><input type="checkbox" checked={keep} disabled={running} onChange={toggleHistory}/>Save score history on this device</label>
    </div>
    {notice&&<p role="status" className="kdt-notice">{notice}</p>}
    <details><summary>Character helper &amp; keyboard reference</summary>
      <p>Decoder-derived reference. Use the physical keyboard for measured practice. These helper entries are excluded from KDPH.</p>
      <div className="kdt-helper">{Array.from(new Set(['¡','—','–','Ø','ç','ä','Å',...passage.special])).map(c=><button type="button" key={c} disabled={!running} onClick={()=>addHelper(c)}><span lang="hi">{decodeLegacy(c)}</span> <code>{c}</code></button>)}</div>
      <div className="kdt-keyboard" aria-label="Decoder-derived normal and shifted key reference">{KEYBOARD_ROWS.map((row,i)=><div className="kdt-keyrow" key={i}>{row.map(k=><div className="kdt-key" key={k.id}><code>{k.id}</code><span lang="hi">{k.normal.label}</span><small lang="hi">Shift: {k.shift.label}</small></div>)}</div>)}</div>
      <p>Shift+4 and Shift+5 remain unresolved; they are excluded from verified passages.</p>
      <p><Link href="/krutidev-keyboard-layout/">Open the full keyboard layout reference</Link></p>
    </details>
    {summary&&<section className="kdt-result" aria-label="Result" aria-live="polite"><h2>Your result</h2><p>{summary.errors} alignment errors · {clock(summary.duration)} elapsed</p>
      {edits.length>0?<div className="kdt-table"><table><thead><tr><th>Expected</th><th>Typed</th><th>Expected keys</th><th>Review</th></tr></thead><tbody>{edits.slice(0,100).map((e,i)=><tr key={i}><td lang="hi">{e.expected||'—'}</td><td lang="hi">{e.actual||'—'}</td><td><code>{encodeReference(e.expected)||'—'}</code></td><td>{explain(e)}</td></tr>)}</tbody></table>{edits.length>100&&<p>First 100 errors shown.</p>}</div>:<p>No errors in the text you completed.</p>}
    </section>}
    {history.length>0&&<details><summary>Recent results ({history.length})</summary><ul>{history.map((h,i)=><li key={h.date+i}>{new Date(h.date).toLocaleString()} · {h.passage} · {fmt(h.net)} net WPM · {fmt(h.accuracy)}% accuracy</li>)}</ul><button type="button" onClick={()=>{try{localStorage.removeItem(storage);}catch{}setHistory([]);}}>Clear history</button></details>}
    <p className="kdt-footnote">Scores are practice estimates, not official examination results. Use a physical keyboard for comparable measurements.</p>
  </section>;
}
