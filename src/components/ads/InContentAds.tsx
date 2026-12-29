"use client";
import {useEffect} from "react";
declare global{interface Window{adsbygoogle?:Record<string,unknown>[]}}
export default function InContentAds(){
 useEffect(()=>{
  if(document.querySelector("[data-uk-injected]"))return;
  const main=document.querySelector("main"); if(!main)return;
  const heads=[...main.querySelectorAll("h2")].filter(h=>(h as HTMLElement).offsetTop>window.innerHeight*0.9);
  let last=0,count=0;
  for(const h of heads){
   if(count>=3)break;
   const top=(h as HTMLElement).offsetTop;
   if(top-last<900)continue;
   last=top;count++;
   const wrap=document.createElement("div");wrap.dataset.ukInjected="1";wrap.className="container uk-ad";
   wrap.style.cssText="margin:1.5rem auto;min-height:250px;text-align:center;overflow:hidden;clear:both";
   wrap.setAttribute("aria-label","Advertisement");
   wrap.innerHTML='<div style="font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#888;margin-bottom:4px">Advertisement</div><ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-1447084978763352" data-ad-slot="1029962164" data-ad-format="auto" data-full-width-responsive="true"></ins>';
   h.parentNode?.insertBefore(wrap,h.nextSibling);
   const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch{} io.disconnect();}},{rootMargin:"600px 0px"});
   io.observe(wrap);
  }
 },[]);
 return null;
}
