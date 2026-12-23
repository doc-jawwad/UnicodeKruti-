'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import type { DevLysDirection } from '@/content/devlys';
import {
  DevLys010ExperimentalConverter,
  getDevLysLegacyInputWarnings,
  getDevLysUnicodeInputWarnings,
} from '@/lib/converter/devlys010-profile.experimental';
import { track, type AnalyticsParams } from '@/lib/analytics/track';
import { countWords } from '@/lib/converter/engine';
import '@/components/converter/converter.css';
import './devlys.css';

const MAX_INPUT_LENGTH = 96_000;

export default function DevLysConverter({ direction, example }: {
  direction: DevLysDirection;
  example: string;
}) {
  const forward = direction === 'legacy-to-unicode';
  const analytics: AnalyticsParams = {
    tool_name: forward ? 'devlys_to_unicode' : 'unicode_to_devlys',
    conversion_direction: forward ? 'devlys_to_unicode' : 'unicode_to_devlys',
    variant: 'devlys010',
  };
  const started = useRef(false);
  const completed = useRef(false);
  const sourceName = forward ? 'DevLys 010 codes' : 'Unicode Hindi (Mangal)';
  const outputName = forward ? 'Unicode Hindi' : 'Raw DevLys 010 codes';
  const convertLabel = forward ? 'Convert to Unicode' : 'Convert to DevLys';
  const copyLabel = forward ? 'Copy Hindi text' : 'Copy DevLys text';
  const reversePath = forward ? '/unicode-to-devlys-converter/' : '/devlys-to-unicode-converter/';
  const [history, setHistory] = useState<{source: string; output: string}[]>([]);
  const [source, setSource] = useState('');
  const [output, setOutput] = useState('');
  const [warnings, setWarnings] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  function updateSource(text: string, userInput = true) {
    if (userInput && text.trim() && !started.current) {
      started.current = true;
      track('tool_start', analytics);
    }
    setSource(text);
    setOutput('');
    setWarnings([]);
    setStatus('');
    setError('');
    setCopied(false);
  }
  function convert() {
    setOutput('');
    setWarnings([]);
    setStatus('');
    setCopied(false);
    setError('');
    if (!source.trim()) {
      track('validation_error', { ...analytics, error_type: 'empty_input' });
      setError('Paste some text first.');
      return;
    }
    if (source.length > MAX_INPUT_LENGTH) {
      track('validation_error', { ...analytics, error_type: 'input_too_large' });
      setError('This input exceeds 96,000 UTF-16 code units. Split it into smaller sections; nothing has been truncated.');
      return;
    }
    const hasHindi = /[\u0900-\u097f]/.test(source);
    if (forward && hasHindi) {
      track('validation_error', { ...analytics, error_type: 'unexpected_script' });
      setError('This input already contains Unicode Devanagari. Paste the legacy DevLys codes only; separate mixed font runs first.');
      return;
    }
    if (!forward && !hasHindi && /[A-Za-z]/.test(source)) {
      track('validation_error', { ...analytics, error_type: 'unexpected_script' });
      setError('This input does not appear to be Unicode Hindi. Paste Unicode Devanagari text.');
      return;
    }
    try {
      const candidate = forward
        ? DevLys010ExperimentalConverter.toUnicode(source)
        : DevLys010ExperimentalConverter.toDevLysCandidate(source);
      const messages = forward ? getDevLysLegacyInputWarnings(source) : getDevLysUnicodeInputWarnings(source);
      setWarnings(messages);
      setOutput(candidate);
      if (candidate.trim()) setHistory(prev => [{source, output: candidate}, ...prev.filter(item => item.source !== source)].slice(0, 8));
      if (candidate.trim() && started.current && !completed.current) {
        completed.current = true;
        track('conversion_complete', { ...analytics, input_chars: source.length, output_chars: candidate.length });
      }
      setStatus('Conversion finished. Compare the result with the original before using it.');
    } catch {
      track('validation_error', { ...analytics, error_type: 'conversion_failed' });
      setError('Conversion failed. Try a shorter passage.');
    }
  }
  async function copy() {
    if (!output) return;
    setCopied(false);
    setError('');
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      track('copy_result', analytics);
      setStatus('Copied. Paste as plain text in your document.');
    } catch {
      outputRef.current?.focus();
      outputRef.current?.select();
      setError('Clipboard access was unavailable. The output is selected; copy it manually.');
    }
  }

  async function paste() {
    try { updateSource(await navigator.clipboard.readText()); }
    catch { setError('Clipboard permission unavailable. Paste directly into the input.'); }
  }
  function downloadTxt() {
    if (!output) return;
    const url = URL.createObjectURL(new Blob([output], {type: 'text/plain;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'devlys-conversion.txt'; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    track('download_result', {...analytics, download_kind: 'txt'});
  }
  function share(kind: 'whatsapp' | 'email') {
    if (!output) return;
    if (output.length > (kind === 'whatsapp' ? 3500 : 1800)) { setError('Text is too long to share directly. Copy or download TXT instead.'); return; }
    window.open(kind === 'whatsapp' ? 'https://api.whatsapp.com/send?text=' + encodeURIComponent(output) : 'mailto:?subject=Converted%20Hindi%20text&body=' + encodeURIComponent(output), '_blank', 'noopener,noreferrer');
  }
  return (
    <div className="kdc-app-container devlys-converter" id="devlys-converter" data-clarity-mask="true" data-profile="devlys010">
      <div className="kdc-main-grid">
        <div className="kdc-card">
          <div className="kdc-card-header">
            <label htmlFor="devlys-source-input" className="kdc-card-title">{sourceName}</label>
            <div className="kdc-card-actions">
              <button type="button" className="kdc-btn-icon" aria-label="Paste content" onClick={() => void paste()}> <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="6" y="4" width="12" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/></svg></button>
              <button type="button" className="kdc-action-btn" onClick={() => { updateSource(example, false); track('example_used', analytics); }}>Example</button>
              <button type="button" className="kdc-action-btn" onClick={() => { updateSource(''); started.current = false; completed.current = false; track('clear_tool', analytics); }}>Clear</button>
            </div>
          </div>
          <div className="kdc-textarea-wrapper">
            <textarea id="devlys-source-input" className={forward ? 'devlys-raw' : 'devlys-hindi'} spellCheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="off" value={source} onChange={e => updateSource(e.target.value)} placeholder={forward ? 'Paste DevLys 010 codes here…' : 'Paste Unicode Hindi here…'} />
          </div>
          <div className="kdc-card-footer"><span className="kdc-stats">{source.length.toLocaleString('en-IN')} / 96,000 units · {countWords(source)} words</span></div>
        </div>
        <div className="kdc-divider"><Link href={reversePath} className="kdc-swap-btn" aria-label="Open reverse converter">⇅</Link></div>
        <div className="kdc-card">
          <div className="kdc-card-header"><label htmlFor="devlys-target-output" className="kdc-card-title">{outputName}</label></div>
          <div className="kdc-textarea-wrapper">
            <textarea id="devlys-target-output" ref={outputRef} className={forward ? 'devlys-hindi' : 'devlys-raw'} readOnly spellCheck={false} autoComplete="off" value={output} placeholder="Converted text will appear here…" />
          </div>
          <div className="kdc-card-footer"><span className="kdc-stats">{output.length.toLocaleString('en-IN')} units · {countWords(output)} words</span></div>
        </div>
      </div>
      <div className="kdc-share-row">
        <button type="button" className="kdc-action-btn kdc-action-btn--primary" onClick={convert}>{convertLabel}</button>
        <button type="button" className="kdc-action-btn kdc-btn-copy kdc-action-btn--primary" onClick={() => void copy()} disabled={!output}>{copied ? 'Copied!' : copyLabel}</button>
        <button type="button" className="kdc-action-btn kdc-btn-whatsapp" disabled={!output} onClick={() => share('whatsapp')}>WhatsApp</button>
        <button type="button" className="kdc-action-btn kdc-btn-gmail" disabled={!output} onClick={() => share('email')}>Gmail</button>
        <button type="button" className="kdc-action-btn" disabled={!output} onClick={downloadTxt}>TXT</button>
      </div>
      {error && <div className="kdc-inline-alert" role="alert">{error}</div>}
      {!!warnings.length && <aside className="devlys-warnings" aria-label="Conversion warnings"><strong>Check before copying</strong><ul>{warnings.map(w => <li key={w}>{w}</li>)}</ul></aside>}
      <p role="status" className="devlys-operation-status">{status}</p>
      <div className="kdc-cta-banner"><p>Need to go the other way? <Link href={reversePath}>{forward ? 'Unicode to DevLys converter' : 'DevLys to Unicode converter'} →</Link></p></div>
      <section className="kdc-history-section" aria-label="Recent conversions"><div className="kdc-history-header"><p className="kdc-history-title">Recent Conversions</p><button type="button" className="kdc-btn-text" onClick={() => setHistory([])}>Clear All</button></div><div className="kdc-history-list">{history.length ? history.map(item => <button type="button" className="kdc-history-item" key={item.source} onClick={() => {updateSource(item.source); setOutput(item.output);}}>{item.source.slice(0,120)} → {item.output.slice(0,120)}</button>) : <p className="kdc-history-empty">No recent conversions found</p>}</div></section>
      <div className="try-example-bar"><button type="button" className="btn-try-example" onClick={() => {updateSource(example,false); track('example_used',analytics);}}>Try an example: नमस्ते भारत →</button></div>
      <div className="stats-bar"><div className="stat-item"><span className="stat-value">Free</span><span className="stat-label">Online Conversion</span></div><div className="stat-item"><span className="stat-value">010</span><span className="stat-label">DevLys Profile</span></div><div className="stat-item"><span className="stat-value">Local</span><span className="stat-label">Browser Conversion</span></div></div>
    </div>
  );
}
