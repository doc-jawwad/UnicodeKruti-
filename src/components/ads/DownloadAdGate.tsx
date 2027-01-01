"use client";
import {useEffect,useRef,useState} from "react";
/* AdSense rewarded ad unit (beta) slot. Set after creating
   Ads > By ad unit > Rewarded ads in AdSense. Empty = gate inactive,
   downloads proceed normally (no fake/ordinary-unit gate). */
const REWARDED_SLOT = process.env.NEXT_PUBLIC_REWARDED_AD_SLOT || "";
type RewardedAd={show:(cb:(r:{status:string})=>void)=>void;disposeAd?:()=>void};
declare global{interface Window{adsbygoogle?:Record<string,unknown>[]}}
export default function DownloadAdGate(){
 const adRef=useRef<RewardedAd|null>(null);
 const pendingRef=useRef<HTMLElement|null>(null);
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  if(!REWARDED_SLOT)return;
  try{
   (window.adsbygoogle=window.adsbygoogle||[]).push({params:{
    google_ad_loaded_callback:(ad:RewardedAd|null)=>{adRef.current=ad;},
    google_ad_slot:Number(REWARDED_SLOT),
    google_ad_format:"rewarded",
   }});
  }catch{}
  const onClick=(e:MouseEvent)=>{
   const t=(e.target as HTMLElement).closest?.("a[download],button") as HTMLElement|null;
   if(!t||t.dataset.ukAdBypass==="1")return;
   const label=(t.getAttribute("aria-label")||t.textContent||"").trim();
   const isDownload=t.hasAttribute("download")||/download|^(word|pdf|txt)$/i.test(label);
   const isCopy=/copy/i.test(label);
   if(isCopy&&!isDownload){
     const n=Number(sessionStorage.getItem("uk-copy-count")||"0")+1;
     sessionStorage.setItem("uk-copy-count",String(n));
     if(n<2)return; // first copy free
   }
   if((!isDownload&&!isCopy)||!adRef.current)return; // no-fill: action proceeds
   e.preventDefault();e.stopPropagation();
   pendingRef.current=t;setOpen(true);
  };
  document.addEventListener("click",onClick,true);
  return ()=>document.removeEventListener("click",onClick,true);
 },[]);
 if(!REWARDED_SLOT)return null;
 const proceed=()=>{
  setOpen(false);
  const t=pendingRef.current;pendingRef.current=null;
  if(t){t.dataset.ukAdBypass="1";t.click();delete t.dataset.ukAdBypass;}
 };
 const watch=()=>{
  const ad=adRef.current;adRef.current=null;setOpen(false);
  if(!ad){proceed();return;}
  const started=Date.now();
  const done=()=>{const wait=Math.max(0,2000-(Date.now()-started));setTimeout(proceed,wait);};
  try{ad.show(()=>done());}catch{done();}
 };
 if(!open)return null;
 return(<div role="dialog" aria-modal="true" aria-label="Advertisement offer" style={{position:"fixed",inset:0,background:"rgba(0,0,0,.55)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
  <div style={{background:"#fff",color:"#111",borderRadius:12,padding:24,maxWidth:420,width:"100%",textAlign:"center"}}>
   <p style={{margin:"0 0 8px",fontWeight:700}}>Watch a short ad to continue</p>
   <p style={{margin:"0 0 20px",fontSize:14}}>Advertisement. Your copy/download starts after the ad. No click on the ad is required.</p>
   <button type="button" onClick={watch} style={{marginRight:12,padding:"10px 18px",borderRadius:8,border:0,background:"#ff6600",color:"#fff",fontWeight:700,cursor:"pointer"}}>Watch ad &amp; continue</button>
   <button type="button" onClick={()=>{pendingRef.current=null;setOpen(false);}} style={{padding:"10px 18px",borderRadius:8,cursor:"pointer"}}>Cancel</button>
  </div></div>);
}
