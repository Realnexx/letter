import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'motion/react';
import { Star, Snowflake } from 'lucide-react';

export default function ChristmasGift() {
 const root=useRef<HTMLDivElement>(null);const reduced=useReducedMotion();
 useEffect(()=>{
  if(reduced||!root.current)return;
  const ctx=gsap.context(()=>{
   gsap.from('.gift-parcel',{y:90,scale:.65,rotate:-12,duration:1.1,ease:'back.out(1.4)'});
   gsap.from('.gift-lid',{y:-65,rotate:20,duration:1.2,ease:'back.out(1.3)',delay:.15});
   gsap.from('.gift-spark',{x:0,y:90,scale:0,rotate:-100,opacity:0,stagger:.06,duration:.9,delay:.3,ease:'back.out(1.5)'});
  },root);return()=>ctx.revert();
 },[reduced]);
 return <div className="christmas-gift" ref={root} aria-hidden="true">
   <div className="gift-orbit"/><div className="gift-parcel"><div className="gift-ribbon"/><div className="gift-lid"><span className="bow bow-left"/><span className="bow bow-right"/><span className="bow-knot"/></div><span className="gift-tag">for you<br/><b>WITH CHEER</b></span></div>
   {Array.from({length:8},(_,i)=><span key={i} className={`gift-spark spark-${i}`}>{i%3===0?<Snowflake/>:<Star fill="currentColor"/>}</span>)}
 </div>;
}
