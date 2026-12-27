import { schemaBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { absoluteUrl } from '@/lib/seo/metadata';

// No app, offer, rating, reviewer, HowTo or FAQ claims until CL-054 release.
export function buildChanakyaPreviewSchema(page: {path:string;title:string;description:string;h1:string;}) {
  const url=absoluteUrl(page.path);
  const crumbId=url+'#breadcrumb';
  return {'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':url+'#webpage',url,name:page.title,description:page.description,
      inLanguage:'en-IN',isPartOf:{'@id':absoluteUrl('/')+'#website'},breadcrumb:{'@id':crumbId}},
    {'@type':'BreadcrumbList','@id':crumbId,itemListElement:schemaBreadcrumbs(page.h1,page.path).map((c,index)=>({
      '@type':'ListItem',position:index+1,name:c.name,item:absoluteUrl(c.path)
    }))}
  ]};
}
