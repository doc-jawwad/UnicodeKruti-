import type { Metadata } from 'next';
import WpHtmlPage from '@/components/pages/WpHtmlPage';
import JsonLd from '@/components/seo/JsonLd';
import { buildConverterSchema } from '@/components/seo/schema';
import { k2uFaqs, k2uFaqsHindi, k2uHowToSteps, k2uMeta, k2uToc } from '@/content/k2u';
import { schemaBreadcrumbs, uiBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';

const K2U_PATH = '/krutidev-to-unicode-converter';
const K2U_CRUMB = 'KrutiDev to Unicode Converter';

export const metadata: Metadata = buildPageMetadata({
  ...k2uMeta,
  path: K2U_PATH,
  hreflangHi: true,
});

export default function KrutiDevToUnicodePage() {
  const schema = buildConverterSchema({
    path: K2U_PATH,
    pageName: k2uMeta.title,
    pageDescription: k2uMeta.description,
    appName: 'KrutiDev to Unicode Converter',
    includeReviewer: false,
    howToName: 'How to Convert KrutiDev Text to Unicode',
    toc: k2uToc,
    faqs: k2uFaqs,
    faqsHindi: k2uFaqsHindi,
    howToSteps: k2uHowToSteps,
    appDescription: 'Free browser-based conversion of supported legacy Hindi text to Unicode Devanagari.',
    featureList: ['Real-time conversion', 'Local browser processing', 'Copy and download converted text'],
    datePublished: k2uMeta.datePublished,
    dateModified: k2uMeta.dateModified,
    breadcrumbs: schemaBreadcrumbs(K2U_CRUMB, K2U_PATH),
  });

  for (const node of schema['@graph']) {
    if (node['@type'] === 'HowTo') delete node.totalTime;
    if (node['@type'] === 'WebApplication') delete node.author;
  }

  return (
    <>
      <JsonLd id="k2u-json-ld" data={schema} />
      <WpHtmlPage
        slug="krutidev-to-unicode-converter"
        breadcrumbs={uiBreadcrumbs(K2U_CRUMB)}
        fallbackConverter={{ mode: 'kd-to-uni', variant: '010', lockMode: true }}
      />
      <section className="container content-block" aria-label="Related legacy font converter">
        <p>If your source uses Walkman-Chanakya 901 rather than KrutiDev, try the <a href="/chanakya-to-unicode-converter/">Chanakya to Unicode converter</a> (beta).</p>
      </section>
    </>
  );
}
