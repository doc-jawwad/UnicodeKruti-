import type { Metadata } from 'next';
import Link from 'next/link';
import AboutTheTool from '@/components/seo/AboutTheTool';
import NirmalaUiPageBody from '@/components/pages/nirmala-ui/NirmalaUiPageBody';
import NirmalaUiToKrutidevToolLazy from '@/components/NirmalaUiToKrutidevToolLazy';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import RelatedTools from '@/components/seo/RelatedTools';
import { nirmalaUiJsonLdSchemas } from '@/content/nirmala-ui-schemas';
import { nirmalaUiMeta } from '@/content/nirmala-ui';
import { TOOL_ABOUT } from '@/content/tool-about';
import { uiBreadcrumbs } from '@/lib/seo/breadcrumbs';

const NIRMALA_PATH = '/nirmala-ui-to-krutidev-converter';
const NIRMALA_CRUMB = 'Nirmala UI to KrutiDev Converter';

const PAGE_TITLE = nirmalaUiMeta.title;
const PAGE_DESCRIPTION = nirmalaUiMeta.description;
const SOCIAL_IMAGE = {
  url: 'https://unicodekruti.com/og/unicode-to-krutidev.webp',
  alt: 'UnicodeKruti — Unicode to KrutiDev converter',
};

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: 'https://unicodekruti.com/nirmala-ui-to-krutidev-converter/',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'website',
    url: 'https://unicodekruti.com/nirmala-ui-to-krutidev-converter/',
    images: [{ ...SOCIAL_IMAGE, width: 1672, height: 941, type: 'image/webp' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

export default function NirmalaUiToKrutiDevPage() {
  return (
    <>
      <JsonLd id="nirmala-ui-json-ld" data={nirmalaUiJsonLdSchemas} />

      <div className="container">
        <Breadcrumbs items={uiBreadcrumbs(NIRMALA_CRUMB)} />
      </div>

      <section className="hero-section section-dark nirmala-hero" id="hero">
        <div className="orb orb-saffron orb-1" />
        <div className="orb orb-gold orb-2" />
        <div className="container hero-container">
          <div className="hero-content">
            <h1>
              Nirmala UI to KrutiDev Converter —{' '}
              <span className="highlight">Free Online Tool</span>
            </h1>

            <p
              id="tldr-block"
              itemProp="speakable"
              role="note"
              aria-label="Quick summary"
              className="hero-subtitle"
            >
              Use this Nirmala UI to KrutiDev converter to turn supported Unicode
              Hindi into KrutiDev 010 text. Paste your text below, then copy the
              result. Conversion runs in your browser, free and without signup.
            </p>
          </div>

          <div className="hero-tool-row">
            <RelatedTools currentPath={NIRMALA_PATH} variant="compact" />

            <div className="tool-wrapper glass-card">
              <NirmalaUiToKrutidevToolLazy />
            </div>
          </div>

          <div className="verification-banner glass-card">
            <div className="verification-banner__headline">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <strong className="verification-banner__title">
                <Link href="/about-us/">UnicodeKruti</Link> — conversion method
              </strong>
            </div>
            <p className="verification-banner__text">
              This tool uses the shared KrutiDev 010 mapping and sequence rules.
              Latin characters in legacy output represent Hindi glyphs when the
              matching font is applied. KrutiDev 055 is not supported.
            </p>
            <p className="verification-banner__text">
              Repository test fixtures include vowel signs, half-letters,
              conjuncts, punctuation and mixed text. Check the converted result
              against your original, especially mixed-script text.
            </p>
          </div>
        </div>
      </section>

      <AboutTheTool tool={TOOL_ABOUT['nirmala-ui-to-krutidev']} />

      <NirmalaUiPageBody />
    </>
  );
}
