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
  return <div className="kdd-custom-page chanakya-page">
    <JsonLd id="chanakya-jsonld" data={buildChanakyaPreviewSchema(page)} />
    <div className="kdd-page-html entry-content editorial-home">
      <section className="hero-section section-dark home-hero">
        <div className="container hero-container">
          <div className="hero-content home-hero-content">
            <Breadcrumbs items={uiBreadcrumbs(page.h1)} />
            <h1>{page.h1}</h1>
          </div>
          <ChanakyaConverter direction={page.direction} />
          <p className="chanakya-intro" id="tldr-block">{page.intro}</p>
        </div>
      </section>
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
