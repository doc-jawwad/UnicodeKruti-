'use client';

import ConverterApp from '@/components/converter/ConverterApp';
import Link from 'next/link';

/**
 * Page-locked Unicode → KrutiDev 10 tool.
 * Conversion is entirely client-side via ConverterApp / engine.
 */
export default function UnicodeToKrutidev10Tool() {
  return (
    <div className="u2k10-tool" style={{ minHeight: 420 }}>
      <p className="u2k10-version-lock" role="status">
        This page labels the output <strong>KrutiDev 10</strong>. Need the site's
        KrutiDev 010 label? Use the{' '}
        <Link href="/">Unicode to KrutiDev 010 converter</Link>.
      </p>

      <ConverterApp
        mode="uni-to-kd"
        variant="10"
        lockMode
        ctaHref="/krutidev-10-to-unicode-converter"
        ctaText="Have KrutiDev 10 text that needs to become Unicode? Convert Kurtidev10 to Unicode"
        exampleSource="नमस्ते भारत"
        exampleHint="नमस्ते भारत"
      />

      <div className="u2k10-tool-ctas">
        <p>
          Have KrutiDev 10 text that needs to become Unicode? Use the{' '}
          <Link href="/krutidev-10-to-unicode-converter/">
            Kurtidev10 to Unicode converter
          </Link>{' '}
          for that direction.
        </p>
        <p>
          Need KrutiDev 010 labelling? Open the{' '}
          <Link href="/">Unicode Hindi to KrutiDev 010 tool</Link>.
        </p>
      </div>

      <div className="stats-bar u2k10-stats" aria-label="Tool details">
        <div className="stat-item">
          <span className="stat-value">Browser-based</span>
          <span className="stat-label">Conversion runs on your device</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">No signup</span>
          <span className="stat-label">Use the converter in your browser</span>
        </div>
      </div>
    </div>
  );
}
