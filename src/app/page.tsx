import type { Metadata } from 'next';
import WpHtmlPage from '@/components/pages/WpHtmlPage';
import JsonLd from '@/components/seo/JsonLd';
import { buildConverterSchema } from '@/components/seo/schema';
import { homeFaqs, homeFaqsHindi, homeHowToSteps, homeMeta, homeToc } from '@/content/home';
import { buildPageMetadata } from '@/lib/seo/metadata';

const baseMetadata = buildPageMetadata({
  ...homeMeta,
  hreflangHi: true,
});

/** Exact OG/Twitter title (buildPageMetadata would append `| UnicodeKruti`). */
export const metadata: Metadata = {
  ...baseMetadata,
  alternates: {
    ...baseMetadata.alternates,
    canonical: 'https://unicodekruti.com/',
  },
  openGraph: {
    ...baseMetadata.openGraph,
    title: homeMeta.title,
    description: homeMeta.description,
  },
  twitter: {
    ...baseMetadata.twitter,
    title: homeMeta.title,
    description: homeMeta.description,
  },
};

export default function HomePage() {
  const schema = buildConverterSchema({
    path: '/',
    pageName: homeMeta.title,
    pageDescription: homeMeta.description,
    appName: 'Unicode to KrutiDev Converter',
    includeReviewer: false,
    appDescription: 'Free browser-based converter for supported Unicode Hindi text to KrutiDev 010 encoding. No signup required.',
    featureList: ['Real-time conversion', 'Local browser processing', 'Copy and download converted text', 'Supports common Unicode Hindi input'],
    howToName: 'How to Convert Unicode Hindi to KrutiDev 010',
    toc: homeToc,
    faqs: homeFaqs,
    faqsHindi: homeFaqsHindi,
    howToSteps: homeHowToSteps,
    howToTotalTime: 'PT10S',
    datePublished: homeMeta.datePublished,
    dateModified: homeMeta.dateModified,
    breadcrumbs: [{ name: 'Home', path: '/' }],
    speakableCssSelectors: ['#tldr-block', '#aeo-block', 'h1'],
    includeSitelinks: true,
  });

  // Homepage-specific evidence policy: avoid unverified individual credentials,
  // exam-readiness promises or a fixed conversion-time claim in structured data.
  for (const node of schema['@graph']) {
    if (node['@type'] === 'WebApplication') delete node.author;
    if (node['@type'] === 'HowTo') delete node.totalTime;
    if (node['@id'] === 'https://unicodekruti.com/#sitelinks' && Array.isArray(node.itemListElement)) {
      for (const item of node.itemListElement) {
        if (item.name === 'About UnicodeKruti') item.description = 'About the website, methodology and privacy.';
        if (item.name === 'KrutiDev 010 to Unicode Converter') item.description = 'Convert supported KrutiDev 010 text to Unicode for modern applications.';
      }
    }
  }

  return (
    <>
      <JsonLd id="home-json-ld" data={schema} />
      <WpHtmlPage
        slug="home"
        fallbackConverter={{ mode: 'uni-to-kd', variant: '010' }}
      />
      <section className="container content-block" aria-label="Related Hindi converters">
        <p>Working with Walkman-Chanakya 901 instead of KrutiDev? Try the <a href="/unicode-to-chanakya-converter/">Unicode to Chanakya converter</a> or the <a href="/chanakya-to-unicode-converter/">Chanakya to Unicode converter</a> (beta).</p>
      </section>
    </>
  );
}
