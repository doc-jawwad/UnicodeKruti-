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
  const copyLabel = forward ? 'Copy Hindi text' : 'Copy DevLys text';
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

  return (
    <div className="kdc-app-container devlys-converter" id="devlys-converter" data-clarity-mask="true" data-profile="devlys010">
      <p className="devlys-preview-note">DevLys 010 evaluation preview. Other font versions are not verified. Convert separately formatted Hindi runs and proofread every result.</p>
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
        <button type="button" className="kdc-action-btn" onClick={() => void copy()} disabled={!output}>{copied ? 'Copied!' : copyLabel}</button>
      </div>
      {!forward && <p className="devlys-preview-note">Raw codes are intentional. Paste them into your document and apply your installed DevLys 010 font. No DevLys font is embedded on this page.</p>}
      {error && <div className="kdc-inline-alert" role="alert">{error}</div>}
      {!!warnings.length && <aside className="devlys-warnings" aria-label="Conversion warnings"><strong>Check before copying</strong><ul>{warnings.map(w => <li key={w}>{w}</li>)}</ul></aside>}
      <p role="status" className="devlys-operation-status">{status}</p>
    </div>
  );
}
