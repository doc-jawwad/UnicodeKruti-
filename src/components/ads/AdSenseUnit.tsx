"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
declare global { interface Window { adsbygoogle?: Record<string, unknown>[] } }
const SHORT=["/privacy","/cookie","/terms","/disclaimer","/dmca","/contact","/about"];
export default function AdSenseUnit({slot,format="auto",placement="mid"}:{slot:string;format?:string;placement?:string}){
 const ref=useRef<HTMLDivElement>(null); const pushed=useRef(false); const path=usePathname()||"/";
 const isShort=SHORT.some(p=>path.startsWith(p));
 const isLong=/(converter|blog|font|typing|keyboard|download)/.test(path)||path==="/";
 if(placement==="top"&&isShort) return null;
 if(placement==="extra"&&!isLong) return null;
 useEffect(()=>{
   const el=ref.current; if(!el||pushed.current) return;
   const push=()=>{ if(pushed.current) return; pushed.current=true; try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch{} };
   if(placement==="top"){push();return;}
   const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){push();io.disconnect();}},{rootMargin:"600px 0px"});
   io.observe(el); return ()=>io.disconnect();
 },[placement]);
 const minH=format==="autorelaxed"?280:placement==="top"?100:250;
 return (<div ref={ref} className="container uk-ad" style={{margin:"1rem auto",minHeight:minH,textAlign:"center",overflow:"hidden",clear:"both"}} aria-label="Advertisement">
  <div style={{fontSize:10,letterSpacing:".08em",textTransform:"uppercase",color:"#888",marginBottom:4}}>Advertisement</div>
  <ins className="adsbygoogle" style={{display:"block"}} data-ad-client="ca-pub-1447084978763352" data-ad-slot={slot} data-ad-format={format} data-full-width-responsive="true"/>
  <style>{`.uk-ad:has(ins[data-ad-status="unfilled"]){min-height:0!important;margin:0 auto!important}.uk-ad ins[data-ad-status="unfilled"]{display:none!important}`}</style>
 </div>);
}
