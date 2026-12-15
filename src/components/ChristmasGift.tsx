import { Star, Snowflake } from 'lucide-react';
export default function ChristmasGift({onShake}:{onShake:()=>void}) {
 return <div className="christmas-gift">
  <svg className="ribbon-burst" viewBox="0 0 900 600" fill="none" aria-hidden="true"><path d="M790 510C665 370 780 180 615 208S582 478 360 320 170 330 35 155" stroke="var(--ribbon-color)" strokeWidth="38"/><path d="M795 510C680 460 650 280 525 305S320 120 154 195 85 120 15 88" stroke="var(--ribbon-color)" strokeWidth="8"/><path d="M784 505C688 350 685 90 562 102S570 245 432 174" stroke="var(--ribbon-color)" strokeWidth="15"/></svg>
  <button className="gift-parcel" onClick={onShake} aria-label="Shake the Christmas gift"><span className="gift-ribbon"/><span className="gift-lid"><span className="bow bow-left"/><span className="bow bow-right"/><span className="bow-knot"/></span><span className="gift-tag">for you<br/><b>WITH CHEER</b></span></button>
  {Array.from({length:10},(_,i)=><span key={i} className={`gift-spark spark-${i}`} aria-hidden="true"><span className="spark-float" style={{animationDelay:`-${i*.7}s`}}>{i%3===0?<Snowflake/>:i%3===1?<Star fill="currentColor"/>:<svg viewBox="0 0 50 62"><path d="M21 3h8v9h-8z" fill="currentColor"/><circle cx="25" cy="36" r="23" fill="var(--gift-color)"/><path d="M8 35c8 8 23 8 34 0M25 13v46" stroke="var(--ribbon-color)" strokeWidth="4"/><path d="M24 2c-7-8-8 5-1 3" stroke="currentColor" fill="none" strokeWidth="2"/></svg>}</span></span>)}
 </div>;
}
