"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
declare global{interface Window{adsbygoogle?:Record<string,unknown>[]}}
const EXCLUDE=["/privacy","/cookie","/terms","/disclaimer","/dmca","/contact","/sitemap"];
export default function InContentAds(){
 const path=usePathname()||"/";
 useEffect(()=>{
  if(EXCLUDE.some(p=>path.startsWith(p)))return;
  let observers:IntersectionObserver[]=[]; let wraps:HTMLElement[]=[]; let timers:number[]=[];
  const inject=()=>{
   if(document.querySelector("[data-uk-injected]"))return;
   const main=document.querySelector("main"); if(!main)return;
   const heads=([...main.querySelectorAll("h2")] as HTMLElement[]).filter(h=>!h.closest(".tool-wrapper,.kdc-app-container,.chanakya-tool"));
   let last=0,count=0;
   for(const h of heads){
    if(count>=2)break;
    const top=h.getBoundingClientRect().top+window.scrollY;
    if(top<window.innerHeight*1.4)continue;
    if(last&&top-last<700)continue;
    last=top;count++;
    const wrap=document.createElement("div");wrap.dataset.ukInjected="1";wrap.className="uk-ad";
    wrap.style.cssText="margin:1.5rem auto;min-height:250px;width:100%;max-width:970px;text-align:center;overflow:hidden;clear:both";
    wrap.setAttribute("aria-label","Advertisement");
    wrap.innerHTML='<div class="uk-ad-label" style="font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#888;margin-bottom:4px">Advertisement</div><ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="ca-pub-1447084978763352" data-ad-slot="9220930499" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    h.parentNode?.insertBefore(wrap,h); wraps.push(wrap);
    const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch{} io.disconnect();}},{rootMargin:"1500px 0px"});
    io.observe(wrap); observers.push(io);
   }
  };
  timers=[window.setTimeout(inject,400),window.setTimeout(inject,1600)];
  return ()=>{timers.forEach(clearTimeout);observers.forEach(o=>o.disconnect());wraps.forEach(w=>w.remove());};
 },[path]);
 return null;
}
