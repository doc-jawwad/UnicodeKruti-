import type { Metadata } from 'next';
import WpHtmlPage from '@/components/pages/WpHtmlPage';
import JsonLd from '@/components/seo/JsonLd';
import { buildConverterSchema } from '@/components/seo/schema';
import { k10Faqs, k10FaqsHindi, k10HowToSteps, k10Meta, k10Toc } from '@/content/k10';
import { schemaBreadcrumbs, uiBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';

const K10_CRUMB = 'KrutiDev 10 to Unicode Converter';

export const metadata: Metadata = buildPageMetadata({
  ...k10Meta,
  hreflangHi: true,
});

export default function KrutiDev10Page() {
  const schema = buildConverterSchema({
    path: k10Meta.path,
    pageName: k10Meta.title,
    pageDescription: k10Meta.description,
    appName: 'Kurtidev10 to Unicode Converter',
    includeReviewer: false,
    howToName: 'How to Convert KrutiDev 10 Text to Unicode',
    toc: k10Toc,
    faqs: k10Faqs,
    faqsHindi: k10FaqsHindi,
    howToSteps: k10HowToSteps,
    appDescription: 'Browser-based conversion of supported Kruti Dev 10 legacy Hindi to Unicode Devanagari.',
    featureList: ['Local browser conversion', 'Copy and download converted text', 'Supported 10/010 mapping'],
    datePublished: k10Meta.datePublished,
    dateModified: k10Meta.dateModified,
    breadcrumbs: schemaBreadcrumbs(K10_CRUMB, k10Meta.path),
  });

  for (const node of schema['@graph']) {
    if (node['@type'] === 'HowTo') delete node.totalTime;
    if (node['@type'] === 'WebApplication') delete node.author;
  }

  return (
    <>
      <JsonLd id="k10-json-ld" data={schema} />
      <WpHtmlPage
        slug="krutidev-10-to-unicode-converter"
        breadcrumbs={uiBreadcrumbs(K10_CRUMB)}
        fallbackConverter={{ mode: 'kd-to-uni', variant: '10', lockMode: true }}
      />
    </>
  );
}
