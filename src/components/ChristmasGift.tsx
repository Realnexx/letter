import { useEffect, useRef } from 'react';
import type { Pose } from './parcel3d';
import { Snowflake } from 'lucide-react';
export default function ChristmasGift({onShake,pose,color,silk,reduced}:{onShake:()=>void;pose:Pose;color:string;silk:string;reduced:boolean}) {
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  let cancelled=false,dispose:(()=>void)|undefined;
  import('./parcel3d').then(({renderParcel})=>{
   if(!cancelled && canvas.current)dispose=renderParcel(canvas.current,pose,reduced);
  }).catch(()=>{canvas.current?.removeAttribute('data-ready')});
  return()=>{cancelled=true;dispose?.()};
 },[pose,reduced]);
 return <div className="christmas-gift">
  <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}><defs>
    <linearGradient id="satin" x2="100%" y2="30%">
      {['#93501a','var(--ribbon-color)','#fff6bf','#a7641c','var(--ribbon-color)','#fff5bd','#ba7121','var(--ribbon-color)'].map((color,i)=><stop key={i} offset={i/7} stopColor={color}/>)}
    </linearGradient>
    <radialGradient id="glass" cx="30%" cy="22%" r="82%">
      <stop stopColor="white"/><stop offset=".13" stopColor="white" stopOpacity=".24"/><stop offset=".45" stopOpacity="0"/><stop offset=".88" stopColor="#1a0715" stopOpacity=".63"/><stop offset="1" stopColor="white" stopOpacity=".35"/>
    </radialGradient>
  </defs></svg>
  <svg className="ribbon-burst" viewBox="0 0 900 600" fill="none" aria-hidden="true"><path d="M790 510C665 370 780 180 615 208S582 478 360 320 170 330 35 155" stroke="url(#satin)" strokeWidth="38"/><path d="M795 510C680 460 650 280 525 305S320 120 154 195 85 120 15 88" stroke="url(#satin)" strokeWidth="8"/><path d="M784 505C688 350 685 90 562 102S570 245 432 174" stroke="url(#satin)" strokeWidth="15"/></svg>
  <button className="gift-parcel" onClick={onShake} aria-label="Shake the Christmas gift"><canvas ref={canvas} aria-hidden="true" className="parcel-render" data-color={color} data-silk={silk}/>
  <span className="parcel-model">
    <span className="box-back"/><span className="box-side left-wall"/><span className="box-side right-wall"/>
    <span className="box-front"><span className="gift-tag">for you<br/><b>WITH CHEER</b></span></span>
    <span className="gift-lid"><span className="lid-model"><span className="lid-top"/><span className="lid-edge"/><span className="lid-face"/>
      <span className="bow bow-left"/><span className="bow bow-right"/><span className="bow-knot"/>
    </span></span>
  </span></button>
  {Array.from({length:10},(_,i)=><span key={i} className={`gift-spark spark-${i}`} aria-hidden="true"><span className="spark-float" style={{animationDelay:`-${i*.7}s`}}>{i%3===0?<Snowflake/>:i%3===1?<svg viewBox="0 0 60 60"><path fill="url(#satin)" d="M30 1 39 20 59 23 44 38 48 59 30 49 12 59 16 38 1 23 21 20Z"/><path fill="#fff6bf" d="M30 1V32L21 20ZM59 23 30 32 44 38ZM12 59 30 32 30 49Z"/><path fill="#743608" opacity=".5" d="M30 1 39 20 30 32ZM48 59 30 32 44 38ZM1 23 30 32 16 38Z"/></svg>:<svg viewBox="0 0 50 62"><path d="M21 3h8v9h-8z" fill="currentColor"/><circle cx="25" cy="36" r="23" fill="var(--gift-color)"/><path d="M8 35c8 8 23 8 34 0M25 13v46" stroke="url(#satin)" strokeWidth="4"/><circle cx="25" cy="36" r="23" fill="url(#glass)"/><path d="M24 2c-7-8-8 5-1 3" stroke="currentColor" fill="none" strokeWidth="2"/></svg>}</span></span>)}
 </div>;
}
