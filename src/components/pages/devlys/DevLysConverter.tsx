'use client';

import { useRef, useState } from 'react';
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
  const [source, setSource] = useState('');
  const [history, setHistory] = useState<{source: string; output: string}[]>([]);
  const reversePath = forward ? '/unicode-to-devlys-converter/' : '/devlys-to-unicode-converter/';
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
      setHistory(prev => [{source: source.slice(0,120), output: candidate.slice(0,120)}, ...prev.filter(item => item.source !== source.slice(0,120) || item.output !== candidate.slice(0,120))].slice(0,8));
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

  function downloadTxt() {
    if (!output) return;
    const url = URL.createObjectURL(new Blob([output], {type: 'text/plain;charset=utf-8'}));
    const a = document.createElement('a');
    a.href = url; a.download = 'devlys-conversion.txt'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function share(kind: 'whatsapp' | 'email') {
    if (!output) return;
    const limit = kind === 'email' ? 1800 : 4000;
    if (output.length > limit) { setError('Text is too long to share directly. Copy or download the full result instead.'); return; }
    window.open(kind === 'whatsapp' ? 'https://api.whatsapp.com/send?text=' + encodeURIComponent(output) : 'mailto:?subject=Converted%20Hindi%20text&body=' + encodeURIComponent(output), '_blank', 'noopener,noreferrer');
  }
  return (
    <div className="kdc-app-container devlys-converter" id="devlys-converter" data-clarity-mask="true" data-profile="devlys010">
      <div className="kdc-main-grid">
        <div className="kdc-card">
          <div className="kdc-card-header">
            <label htmlFor="devlys-source-input" className="kdc-card-title">{sourceName}</label>
            <div className="kdc-card-actions">
              <button type="button" className="kdc-action-btn" onClick={() => { updateSource(example, false); track('example_used', analytics); }}>Example</button>
              <button type="button" className="kdc-action-btn" onClick={() => { updateSource(''); started.current = false; completed.current = false; track('clear_tool', analytics); }}>Clear</button>
            </div>
          </div>
          <div className="kdc-textarea-wrapper">
            <textarea id="devlys-source-input" className={forward ? 'devlys-raw' : 'devlys-hindi'} spellCheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="off" value={source} onChange={e => updateSource(e.target.value)} placeholder={forward ? 'Paste DevLys 010 codes here…' : 'Paste Unicode Hindi here…'} />
          </div>
          <div className="kdc-card-footer"><span className="kdc-stats">{source.length.toLocaleString('en-IN')} / 96,000 units · {countWords(source)} words</span></div>
        </div>
        <div className="kdc-divider" aria-hidden="true"><span className="devlys-direction-arrow">→</span></div>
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
        <button type="button" className="kdc-action-btn kdc-btn-copy kdc-action-btn--primary" onClick={() => void copy()} disabled={!output}>{copied ? 'Copied!' : 'Copy result'}</button>
        <button type="button" className="kdc-action-btn kdc-btn-whatsapp" disabled={!output} onClick={() => share('whatsapp')}>WhatsApp</button>
        <button type="button" className="kdc-action-btn kdc-btn-gmail" disabled={!output} onClick={() => share('email')}>Gmail</button>
        <button type="button" className="kdc-action-btn" disabled={!output} onClick={downloadTxt}>TXT</button>
      </div>
      {error && <div className="kdc-inline-alert" role="alert">{error}</div>}
      {!!warnings.length && <aside className="devlys-warnings" aria-label="Conversion warnings"><strong>Check before copying</strong><ul>{warnings.map(w => <li key={w}>{w}</li>)}</ul></aside>}
      {status && <p role="status" className="devlys-operation-status">{status}</p>}
      <div className="kdc-cta-banner"><p>Need to go the other way? <a href={reversePath}>{forward ? 'Unicode to DevLys Converter' : 'DevLys to Unicode Converter'} →</a></p></div>
      <section className="kdc-history-section">
        <div className="kdc-history-header"><h2 className="kdc-history-title">Recent Conversions</h2><button type="button" className="kdc-btn-text" onClick={() => setHistory([])}>Clear All</button></div>
        <div className="kdc-history-list" aria-live="polite">{history.length === 0 ? <p style={{color:'var(--kdc-text-muted)',fontSize:'0.95rem'}}>No recent conversions found</p> : history.map((item,i) => <div key={i} className="kdc-history-item"><strong>{item.source}</strong> → {item.output}</div>)}</div>
      </section>
      <div className="try-example-bar" style={{textAlign:'center',margin:'0.75rem 0 0.25rem'}}><button type="button" className="btn-try-example" style={{background:'transparent',border:'1.5px solid var(--primary-accessible,#a65f14)',color:'var(--primary-accessible,#a65f14)',padding:'0.45rem 1.1rem',borderRadius:20,fontSize:'0.85rem',fontWeight:600,cursor:'pointer'}} onClick={() => {updateSource(example,false);track('example_used',analytics);}}>Try an example: {example} →</button></div>
      <div className="stats-bar"><div className="stat-item"><span className="stat-value">Free</span><span className="stat-label">Online conversion</span></div><div className="stat-item"><span className="stat-value">010</span><span className="stat-label">DevLys font mapping</span></div><div className="stat-item"><span className="stat-value">Local</span><span className="stat-label">Browser processing</span></div></div>
    </div>
  );
}
