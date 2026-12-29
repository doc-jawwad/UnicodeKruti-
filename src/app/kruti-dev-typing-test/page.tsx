import type { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TypingTest from '@/components/pages/typing-test/TypingTest';
import { editorialHtml, faqs } from '@/content/typing-test-page';
import { uiBreadcrumbs, schemaBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildPageMetadata, getCanonicalUrl } from '@/lib/seo/metadata';

const PATH='/kruti-dev-typing-test';
const TITLE='Kruti Dev Typing Test Online – Hindi 010 Practice';
const DESC='Practise Hindi typing with Kruti Dev 010. Choose a timed test, check your typing speed and accuracy, and improve your keyboard skills online.';
const base=buildPageMetadata({title:TITLE,description:DESC,path:PATH});
export const metadata:Metadata={...base,title:{absolute:TITLE},openGraph:{...base.openGraph,title:TITLE},twitter:{...base.twitter,title:TITLE}};
export default function Page(){
  const url=getCanonicalUrl(PATH);
  const graph=[
    {'@type':'WebPage','@id':url+'#webpage',url,name:TITLE,description:DESC,inLanguage:'en-IN',speakable:{'@type':'SpeakableSpecification',cssSelector:['#tldr-block']}},
    {'@type':'WebApplication','@id':url+'#app',url,name:TITLE,description:DESC,applicationCategory:'EducationalApplication',operatingSystem:'Web browser',offers:{'@type':'Offer',price:0,priceCurrency:'INR'}},
    {'@type':'FAQPage','@id':url+'#faq',mainEntity:faqs},
    {'@type':'BreadcrumbList',itemListElement:schemaBreadcrumbs('Kruti Dev Typing Test',PATH).map((crumb,i)=>({'@type':'ListItem',position:i+1,name:crumb.name,item:getCanonicalUrl(crumb.path)}))},
  ];
  return <>
    <JsonLd id="typing-test-json-ld" data={{'@context':'https://schema.org','@graph':graph}}/>
    <div className="container"><Breadcrumbs items={uiBreadcrumbs('Kruti Dev Typing Test')}/></div>
    <section className="hero-section"><div className="container"><h1>{TITLE}</h1><TypingTest/></div></section>
    <div className="content-block kdt-editorial-shell"><div className="container kdd-page-html entry-content editorial-home" dangerouslySetInnerHTML={{__html:editorialHtml}}/></div>
  </>;
}
