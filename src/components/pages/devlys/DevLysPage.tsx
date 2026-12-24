import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { buildConverterSchema } from '@/components/seo/schema';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { schemaBreadcrumbs, uiBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { devlysExamples, type DevLysBlock, type DevLysPageContent } from '@/content/devlys';
import DevLysConverter from './DevLysConverter';
import RelatedTools from '@/components/seo/RelatedTools';

// Static, reviewed editorial text only. React renders all strings as text, not HTML.
const inlinePattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
function inline(text: string): ReactNode[] {
  return text.split(inlinePattern).filter(Boolean).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    if (href.startsWith('/') && !href.startsWith('//')) return <Link key={index} href={href}>{label}</Link>;
    if (href.startsWith('https://')) return <a key={index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
    return label;
  });
}
function plain(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
}

export function devlysPreviewMetadata(page: DevLysPageContent): Metadata {
  const metadata = buildPageMetadata({ title: page.title, description: page.description, path: page.path });
  // Release candidate metadata; do not mislabel a KrutiDev image as DevLys.
  return {
    ...metadata,
    robots: { index: true, follow: true },
    openGraph: { ...metadata.openGraph, images: [] },
    twitter: { ...metadata.twitter, images: [] },
  };
}
function Figure({ id }: { id: string }) {
  if (id === 'ikar') {
    return <figure className="devlys-figure">
      <ol className="devlys-figure-steps">
        <li><strong>Legacy code</strong><p><code>fo</code> — short-i code first</p></li>
        <li><strong>Unicode sequence</strong><p><span lang="hi">व</span> + U+093F</p></li>
        <li><strong>Visible Hindi</strong><p lang="hi">वि</p></li>
      </ol>
      <figcaption>How the short-i sign moves during DevLys conversion: Unicode stores the sign after the consonant although it displays before it.</figcaption>
    </figure>;
  }
  if (id === 'mangal') {
    return <figure className="devlys-figure">
      <ol className="devlys-figure-steps">
        <li><strong>Convert the codes</strong><p><code>{devlysExamples[0].legacy}</code></p></li>
        <li><strong>Paste Unicode</strong><p lang="hi">{devlysExamples[0].unicode}</p></li>
        <li><strong>Choose Mangal</strong><p>Apply the font to the selected text in Word.</p></li>
      </ol>
      <figcaption>Applying Mangal to converted Hindi text in Word (workflow illustration, not a Word screenshot).</figcaption>
    </figure>;
  }
  return <figure className="devlys-figure">
    <ol className="devlys-figure-steps">
      <li><strong>Unicode reference</strong><p lang="hi">{devlysExamples[0].unicode}</p></li>
      <li><strong>Raw output</strong><p><code>{devlysExamples[0].legacy}</code></p></li>
      <li><strong>Check in your app</strong><p>Apply your installed DevLys 010 font and compare with the reference.</p></li>
    </ol>
    <figcaption>How to inspect DevLys output before and after applying the matching font. The preview does not embed DevLys.</figcaption>
  </figure>;
}
function ContentBlock({ block }: { block: DevLysBlock }) {
  if (block.kind === 'heading') {
    const Tag = block.level === 2 ? 'h2' : 'h3';
    return <Tag id={block.id}>{block.text}</Tag>;
  }
  if (block.kind === 'paragraph') return <p>{inline(block.text)}</p>;
  if (block.kind === 'faq') return <details id={block.id} className="faq-item"><summary>{block.question}</summary><p>{inline(block.answer)}</p></details>;
  if (block.kind === 'list') {
    const Tag = block.ordered ? 'ol' : 'ul';
    return <Tag>{block.items.map((item, i) => <li key={i}>{inline(item)}</li>)}</Tag>;
  }
  if (block.kind === 'figure') return <Figure id={block.id} />;
  return <div className="devlys-table" role="region" aria-label="Conversion examples and checks" tabIndex={0}><table>
    <thead><tr>{block.rows[0].map((cell, i) => <th key={i} scope="col">{cell}</th>)}</tr></thead>
    <tbody>{block.rows.slice(1).map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{j === block.codeColumn ? <code>{cell}</code> : cell}</td>)}</tr>)}</tbody>
  </table></div>;
}

export default function DevLysPage({ page }: { page: DevLysPageContent }) {
  const forward = page.direction === 'legacy-to-unicode';
  const shortName = forward ? 'DevLys to Unicode Converter' : 'Unicode to DevLys Converter';
  const headings = page.blocks.filter((block): block is Extract<DevLysBlock, { kind: 'heading' }> => block.kind === 'heading');
  const toc = headings.filter(h => h.level === 2).map(h => ({ id: h.id, label: h.text }));
  const faqs = page.blocks.flatMap(b => b.kind === 'faq' ? [{ question: b.question, answer: plain(b.answer) }] : []);
  const steps = page.blocks.find((b): b is Extract<DevLysBlock, { kind: 'list' }> => b.kind === 'list' && b.ordered);
  const howToSteps = (steps?.items ?? []).map(item => {
    const name = item.match(/^\*\*(.+?)\*\*/)?.[1] ?? plain(item);
    return { name, text: plain(item).slice(name.length).trim() };
  });
  const schema = buildConverterSchema({
    path: page.path, pageName: page.title, pageDescription: page.description,
    appName: shortName, howToName: toc[0]?.label ?? shortName,
    appDescription: page.description, toc, faqs, howToSteps,
    breadcrumbs: schemaBreadcrumbs(shortName, page.path),
    includeReviewer: false, howToTotalTime: null,
    featureList: ['DevLys 010 plain text conversion in one direction', 'Copy converted text', 'Conversion warnings'],
  });
  // No unverified publication/reviewer assertions.
  return <>
    <JsonLd id={forward ? 'devlys-to-unicode-json-ld' : 'unicode-to-devlys-json-ld'} data={schema} />
    <div className="kdd-custom-page devlys-page">
      <div className="kdd-page-html entry-content editorial-home">
        <section className="hero-section section-dark home-hero" aria-labelledby="devlys-h1">
          <div className="orb orb-saffron orb-1" />
          <div className="orb orb-gold orb-2" />
          <div className="container hero-container">
            <div className="hero-content home-hero-content">
              <h1 id="devlys-h1">{forward ? "DevLys to Unicode Converter" : "Unicode to DevLys Converter"} — <span className="highlight">Kruti Dev 10</span></h1>
              <p className="hero-subtitle" id="tldr-block" itemProp="speakable" role="note" aria-label="Quick summary">{page.intro}</p>
            </div>
            <div className="hero-tool-row">
              <RelatedTools currentPath={page.path} variant="compact" semanticHeadings={false} />
              <div className="tool-wrapper glass-card">
                <DevLysConverter direction={page.direction} example={forward ? devlysExamples[0].legacy : devlysExamples[0].unicode} />
              </div>
            </div>
            <div className="verification-banner glass-card"><strong className="verification-banner__title" role="heading" aria-level={2}>{shortName} — Kruti Dev 10</strong></div>
          </div>
        </section>
        <section className="content-block section-alt devlys-content-section">
          <div className="container">
          <article className="devlys-article">
            <details className="toc-wrapper-collapsible">
              <summary className="toc-summary-bar">Table of contents</summary>
              <nav aria-label="Table of contents"><ul>{toc.map(item => <li key={item.id}><a href={'#' + item.id}>{item.label}</a></li>)}</ul></nav>
            </details>
            {page.blocks.map((block, index) => <ContentBlock key={index} block={block} />)}
            <aside aria-label="Related converters">
              <p><strong>Related converters</strong></p>
              <ul><li><Link href={forward ? '/unicode-to-devlys-converter/' : '/devlys-to-unicode-converter/'}>{forward ? 'Convert Unicode back to DevLys 010' : 'Convert DevLys 010 back to Unicode'}</Link></li><li><Link href={forward ? '/krutidev-to-unicode-converter/' : '/'}>{forward ? 'KrutiDev to Unicode (different legacy font)' : 'Unicode to KrutiDev (different legacy font)'}</Link></li></ul>
            </aside>
            <aside aria-label="References">
              <p><strong>References</strong></p>
              <ul>
                <li><a href="https://learn.microsoft.com/en-us/typography/font-list/mangal" rel="noopener noreferrer" target="_blank">Microsoft — Mangal font family</a></li>
                <li><a href="https://www.unicode.org/charts/PDF/U0900.pdf" rel="noopener noreferrer" target="_blank">Unicode Devanagari chart</a></li>
                <li><a href="https://www.unicode.org/versions/latest/core-spec/chapter-12/" rel="noopener noreferrer" target="_blank">Unicode Core Specification, chapter 12</a></li>
                <li><a href="https://eprints.lancs.ac.uk/id/eprint/1075" rel="noopener noreferrer" target="_blank">Hardie 2007 — Language Resources and Evaluation, abstract</a></li>
              </ul>
            </aside>
          </article>
          </div>
        </section>
      </div>
    </div>
  </>;
}
