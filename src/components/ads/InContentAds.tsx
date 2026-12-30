"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
declare global{interface Window{adsbygoogle?:Record<string,unknown>[]}}
export default function InContentAds(){
 const path=usePathname()||"/";
 useEffect(()=>{
  let observers:IntersectionObserver[]=[]; let wraps:HTMLElement[]=[];
  const timer=setTimeout(()=>{
   document.querySelectorAll("[data-uk-injected]").forEach(e=>e.remove());
   const main=document.querySelector("main"); if(!main)return;
   const heads=[...main.querySelectorAll("h2")].filter(h=>(h as HTMLElement).offsetTop>window.innerHeight*0.7);
   let last=0,count=0;
   for(const h of heads){
    if(count>=3)break;
    const top=(h as HTMLElement).offsetTop;
    if(last&&top-last<800)continue;
    last=top;count++;
    const wrap=document.createElement("div");wrap.dataset.ukInjected="1";wrap.className="container uk-ad";
    wrap.style.cssText="margin:1.5rem auto;min-height:250px;width:100%;max-width:970px;text-align:center;overflow:hidden;clear:both";
    wrap.setAttribute("aria-label","Advertisement");
    wrap.innerHTML='<div class="uk-ad-label" style="font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#888;margin-bottom:4px">Advertisement</div><ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="ca-pub-1447084978763352" data-ad-slot="1029962164" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    h.parentNode?.insertBefore(wrap,h.nextSibling); wraps.push(wrap);
    const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch{} io.disconnect();}},{rootMargin:"1500px 0px"});
    io.observe(wrap); observers.push(io);
   }
  },400);
  return ()=>{clearTimeout(timer);observers.forEach(o=>o.disconnect());wraps.forEach(w=>w.remove());};
 },[path]);
 return null;
}
