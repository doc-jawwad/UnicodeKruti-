"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
declare global { interface Window { adsbygoogle?: Record<string, unknown>[] } }
const SHORT=["/404","/_not-found","/privacy","/cookie","/terms","/disclaimer","/dmca","/contact"];
export default function AdSenseUnit({slot,format="auto",placement="mid"}:{slot:string;format?:string;placement?:string}){
 const ref=useRef<HTMLDivElement>(null); const pushedFor=useRef<string|null>(null); const path=usePathname()||"/";
 const isShort=SHORT.some(p=>path.startsWith(p));
 const isLong=/(converter|blog|font|typing|keyboard|download)/.test(path)||path==="/";
 useEffect(()=>{
   const el=ref.current; const key=path+":"+placement;
   if(!el||pushedFor.current===key) return;
   const push=()=>{ if(pushedFor.current===key) return; pushedFor.current=key; try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch{} };
   if(placement==="top"||placement==="multiplex"){ const t=setTimeout(push,50); return ()=>clearTimeout(t); }
   const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){push();io.disconnect();}},{rootMargin:"1500px 0px"});
   io.observe(el); return ()=>io.disconnect();
 },[placement,path]);
 if((placement==="top"||placement==="incontent"||placement==="left"||placement==="right")&&isShort) return null;
 if((placement==="top"||placement==="incontent"||placement==="left"||placement==="right")&&path.startsWith("/sitemap")) return null;
 if(placement==="extra"&&!isLong) return null;
 if(path.startsWith("/404")||path.startsWith("/_not-found")) return null;
 if(placement==="left"||placement==="right"){
  const side=placement==="left"?{left:8}:{right:8};
  return (<div ref={ref} className="uk-ad uk-ad-rail" style={{position:"fixed",top:120,width:160,minHeight:600,zIndex:40,textAlign:"center",overflow:"hidden",...side}} aria-label="Advertisement">
   <div className="uk-ad-label" style={{fontSize:10,letterSpacing:".08em",textTransform:"uppercase",color:"#888",marginBottom:4}}>Advertisement</div>
   <ins key={path+":"+placement} className="adsbygoogle" style={{display:"block",width:160,height:600}} data-ad-client="ca-pub-1447084978763352" data-ad-slot={slot} data-ad-format="vertical" data-full-width-responsive="false"/>
   <style>{`@media (max-width:1399px){.uk-ad-rail{display:none!important}}.uk-ad-rail:has(ins[data-ad-status="unfilled"]){display:none!important}`}</style>
  </div>);
 }
 const minH=format==="autorelaxed"?300:placement==="top"?90:250;
 return (<div ref={ref} className="container uk-ad" style={{margin:"1rem auto",minHeight:minH,width:"100%",maxWidth:970,textAlign:"center",overflow:"hidden",clear:"both"}} aria-label="Advertisement">
  <div className="uk-ad-label" style={{fontSize:10,letterSpacing:".08em",textTransform:"uppercase",color:"#888",marginBottom:4}}>Advertisement</div>
  <ins key={path+":"+placement} className="adsbygoogle" style={{display:"block",width:"100%"}} data-ad-client="ca-pub-1447084978763352" data-ad-slot={slot} data-ad-format={format} data-full-width-responsive="true"/>
  <style>{`.uk-ad:has(ins[data-ad-status="unfilled"]){min-height:0!important;margin:0 auto!important}.uk-ad:has(ins[data-ad-status="unfilled"]) .uk-ad-label{display:none!important}.uk-ad ins[data-ad-status="unfilled"]{display:none!important}`}</style>
 </div>);
}
