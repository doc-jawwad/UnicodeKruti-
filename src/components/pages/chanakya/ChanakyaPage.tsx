import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { buildChanakyaPreviewSchema } from './preview-schema';
import JsonLd from '@/components/seo/JsonLd';
import { absoluteUrl } from '@/lib/seo/metadata';
import { externalLinkRel } from '@/lib/seo/external-links';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { uiBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';
import ChanakyaConverter from './ChanakyaConverter';
import RelatedTools from '@/components/seo/RelatedTools';
import './chanakya.css';

type Page = { title: string; description: string; h1: string; intro: string; path: string; direction: 'encode'|'decode' };
export function chanakyaMetadata(page: Page): Metadata {
  const metadata = buildPageMetadata(page);
  const image = absoluteUrl('/og/'+(page.direction==='encode'?'unicode-to-chanakya':'chanakya-to-unicode')+'.png');
  const alt = page.direction==='encode'?'Unicode Hindi to legacy Chanakya text — direction illustration':'Legacy Chanakya text to Unicode Hindi — direction illustration';
  return { ...metadata, title: {absolute: page.title},
    openGraph: {...metadata.openGraph, images: [{url:image,width:1200,height:630,alt,type:'image/png'}]},
    twitter: {...metadata.twitter, images: [{url:image,alt}]} };

}
export default function ChanakyaPage({page, children}: {page:Page; children:ReactNode}) {
  const references = [
    {label:'Unicode Consortium — Devanagari character names and code points',url:'https://www.unicode.org/charts/PDF/U0900.pdf'},
    {label:'Microsoft Learn — Mangal font family',url:'https://learn.microsoft.com/en-in/typography/font-list/mangal'},
    {label:'CBSE — school assessment system instructions (2017)',url:'https://cbseacademic.nic.in/web_material/Circulars/2017/03_Circular_for%20SA-II%202017.pdf'},
  ];
  const toc = page.direction === 'encode' ? [{"id":"how-to-use-the-unicode-to-chanakya-converter","label":"How to Use the Unicode to Chanakya Converter"},{"id":"what-changes-during-chanakya-conversion","label":"What Changes During Chanakya Conversion"},{"id":"check-your-chanakya-font-version-before-converting","label":"Check Your Chanakya Font Version Before Converting"},{"id":"mangal-to-chanakya-for-newspaper-book-and-dtp-work","label":"Mangal to Chanakya for Newspaper, Book and DTP Work"},{"id":"fix-common-conversion-problems","label":"Fix Common Conversion Problems"},{"id":"unicode-to-chanakya-converter-common-questions","label":"Unicode to Chanakya Converter: Common Questions"},{"id":"before-you-print","label":"Before You Print"}] : [{"id":"how-to-use-the-chanakya-to-unicode-converter","label":"How to Use the Chanakya to Unicode Converter"},{"id":"why-chanakya-text-shows-random-letters","label":"Why Chanakya Text Shows Random Letters"},{"id":"identify-the-source-font-before-you-convert","label":"Identify the Source Font Before You Convert"},{"id":"bring-old-chanakya-files-into-modern-use","label":"Bring Old Chanakya Files into Modern Use"},{"id":"check-the-converted-hindi-before-you-publish","label":"Check the Converted Hindi Before You Publish"},{"id":"chanakya-to-unicode-converter-common-questions","label":"Chanakya to Unicode Converter: Common Questions"},{"id":"keep-the-original-until-you-have-checked-the-result","label":"Keep the Original Until You Have Checked the Result"}];
  const highlight = page.direction === 'encode' ? 'Hindi DTP Work' : 'Old Hindi Text';
  return <div className="kdd-custom-page chanakya-page">
    <JsonLd id="chanakya-jsonld" data={buildChanakyaPreviewSchema(page)} />
    <div className="kdd-page-html entry-content editorial-home">
    <div className="wp-html-host">
      <section className="hero-section section-dark home-hero" id="hero" aria-labelledby="chanakya-h1">
        <div className="orb orb-saffron orb-1" />
        <div className="orb orb-gold orb-2" />
        <div className="container hero-container">
          <div className="hero-content home-hero-content">
            <h1 id="chanakya-h1">{page.h1.slice(0,-highlight.length)}<span className="highlight">{highlight}</span></h1>
            <p className="hero-subtitle" id="tldr-block" itemProp="speakable" role="note" aria-label="Quick summary">{page.intro}</p>
          </div>
          <div className="hero-tool-row">
            <div className="kdc-related-tools-mount">
              <div className="chanakya-breadcrumbs"><Breadcrumbs items={uiBreadcrumbs(page.h1)} /></div>
              <RelatedTools currentPath="/" variant="compact" semanticHeadings={false} />
            </div>
            <div className="tool-wrapper glass-card">
              <ChanakyaConverter direction={page.direction} />
    <div className="stats-bar"><div className="stat-item"><span className="stat-value">Free</span><span className="stat-label">Online conversion</span></div><div className="stat-item"><span className="stat-value">901</span><span className="stat-label">Chanakya font mapping</span></div><div className="stat-item"><span className="stat-value">Local</span><span className="stat-label">Browser processing</span></div></div>
            </div>
          </div>
          <div className="verification-banner glass-card">
    <strong className="verification-banner__title">Beta — Walkman-Chanakya 901 only.</strong>
    <p className="verification-banner__text chanakya-warning">This tool supports tested sequences in Walkman-Chanakya 901 Normal. Use your own legitimately obtained font. Other font versions are not supported. Some sequences are blocked. Exact DTP clipboard compatibility is still unverified. No font is supplied.</p>
    <p className="chanakya-privacy">This tool converts text in a browser worker. Site analytics operate separately; avoid entering confidential text. <a href="/privacy-policy/">Privacy policy</a>.</p>
    <details><summary>Mapping evidence and limitations</summary><p>Mapping R5 was checked against locally rendered examples of Walkman-Chanakya 901 Normal. <a href="https://cbseacademic.nic.in/web_material/Circulars/2017/03_Circular_for%20SA-II%202017.pdf" target="_blank" rel="noopener noreferrer">CBSE historical font-use notice</a>. This is not a full mapping. No font is supplied; native Windows DTP interoperability and physical mobile testing remain unverified.</p></details>
          </div>
        </div>
      </section>
      <section className="toc-section section-dark" id="table-of-contents">
        <div className="container">
          <details className="toc-wrapper-collapsible">
            <summary className="toc-summary-bar"><span>Table of contents</span><span className="toc-toggle-icon" /></summary>
            <div className="toc-content-list" aria-label="Table of contents">{toc.map(item=><a className="toc-link-item" key={item.id} href={'#'+item.id}>{item.label}</a>)}</div>
          </details>
        </div>
      </section>
    </div>
      <section className="content-block section-alt"><div className="container">{children}
          <aside className="chanakya-references" aria-label="References">
            <p><strong>References</strong></p>
            <ul>{references.map(r=><li key={r.url}><a href={r.url} target="_blank" rel={externalLinkRel(r.url)}>{r.label}</a></li>)}</ul>
            <p>These sources explain Unicode characters, Mangal and historical font use. They do not validate the full mapping or establish font redistribution rights.</p>
          </aside>
        </div></section>
    </div>
  </div>;
}
