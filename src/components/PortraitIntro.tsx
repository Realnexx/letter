import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUp, ArrowDown, Snowflake } from 'lucide-react';
import gsap from 'gsap';
import ChristmasGift from './ChristmasGift';

const scenes = [
 {name:'Christmas magic',lines:['MERRY','CHRISTMAS'],c1:'#2c765a',c2:'#103e30',gift:'#c72b43',ribbon:'#edc56d',sticker:['JUST','FOR YOU'],description:'Five letters. A little wonder. A Christmas greeting, wrapped just for you.'},
 {name:'Peace and joy',lines:['PEACE','& JOY'],c1:'#cb4550',c2:'#7d182b',gift:'#164d3c',ribbon:'#efca7c',sticker:['SHARE','THE JOY'],description:'A quiet pause in the festive rush. A few words of peace, joy and Christmas warmth.'},
 {name:'Warm wishes',lines:['WARM','WISHES'],c1:'#385e93',c2:'#172e54',gift:'#d6953f',ribbon:'#fff0cd',sticker:['SENT','WITH CARE'],description:'For cosy evenings, familiar voices, and all the little things that feel like home.'},
 {name:'Little wonders',lines:['LITTLE','WONDERS'],c1:'#674b7a',c2:'#332743',gift:'#d25c66',ribbon:'#f4d494',sticker:['A LITTLE','WONDER'],description:'The best gifts are sometimes the smallest: kindness, good company, and a reason to smile.'},
 {name:'Christmas light',lines:['KEEP','THE LIGHT'],c1:'#865025',c2:'#4d291b',gift:'#33745b',ribbon:'#f0c97c',sticker:['CARRY','IT WITH YOU'],description:'A little Christmas cheer to keep, and warm wishes for the year waiting ahead.'},
];
type ThemeStyle = CSSProperties & Record<string,string>;
export default function PortraitIntro({onContinue,contactEnabled}:{onContinue:()=>void;contactEnabled:boolean|null}) {
 const root=useRef<HTMLElement>(null);const flood=useRef<HTMLDivElement>(null);const busy=useRef(false);const active=useRef(0);const timeline=useRef<gsap.core.Timeline|null>(null);
 const [index,setIndex]=useState(0);const [changing,setChanging]=useState(false);const reduced=useReducedMotion();const scene=scenes[index];
 const pose=useRef({open:1,turn:0,bounce:0}).current;
 useEffect(()=>()=>{gsap.killTweensOf(pose)},[pose]);
 const burst=useCallback(()=>{
  if(!root.current)return;
  if(reduced){pose.open=1;pose.turn=0;busy.current=false;setChanging(false);return;}
  const q=gsap.utils.selector(root);
  timeline.current=gsap.timeline({defaults:{ease:'power3.out'},onComplete:()=>{busy.current=false;setChanging(false);}})
   .fromTo(pose,{open:0,turn:0},{open:1,duration:1.05,ease:'back.out(1.65)'},0)
   .fromTo(q('.gift-lid'),{yPercent:0,rotation:0},{yPercent:-185,rotation:13,duration:.9,ease:'back.out(1.6)'},0)
   .fromTo(q('.ribbon-burst'),{clipPath:'circle(0% at 90% 82%)',scale:.86},{clipPath:'circle(150% at 90% 82%)',scale:1,duration:1.05},.08)
   .fromTo(q('.gift-spark'),{x:100,y:150,scale:.1,rotation:-160,opacity:0},{x:0,y:0,scale:1,rotation:0,opacity:1,duration:.95,stagger:.045,ease:'back.out(1.25)'},.14)
   .fromTo(q('.headline-letter'),{yPercent:120,rotation:9},{yPercent:0,rotation:0,duration:.75,stagger:.025,ease:'power4.out'},.12)
   .fromTo(q('.season-sticker'),{scale:0,rotation:-160},{scale:1,rotation:-8,duration:.8,ease:'back.out(2.2)'},.55)
   .fromTo(q('.scene-description'),{y:14,opacity:0},{y:0,opacity:1,duration:.5},.3);
 },[reduced]);
 useEffect(()=>{burst();return()=>{timeline.current?.kill();};},[index,burst]);
 const change=useCallback((next:number)=>{
  next=(next+scenes.length)%scenes.length;
  if(busy.current||next===active.current)return;
  if(reduced){active.current=next;setIndex(next);return;}
  busy.current=true;setChanging(true);timeline.current?.kill();
  const q=gsap.utils.selector(root);const art=root.current?.querySelector('.gift-parcel')?.getBoundingClientRect();
  const rect=root.current!.getBoundingClientRect();const x=art?art.left+art.width/2-rect.left:rect.width*.75;const y=art?art.top-rect.top:rect.height*.65;
  const radius=Math.hypot(Math.max(x,rect.width-x),Math.max(y,rect.height-y))+40;
  gsap.set(flood.current,{background:`radial-gradient(120% 120% at 8% 0%,${scenes[next].c1},${scenes[next].c2} 78%)`,clipPath:`circle(0px at ${x}px ${y}px)`,opacity:1});
  timeline.current=gsap.timeline({defaults:{ease:'power3.in'}})
   .to(q('.gift-spark'),{x:100,y:150,scale:.1,rotation:140,opacity:0,duration:.4,stagger:{each:.022,from:'end'}},0)
   .to(q('.ribbon-burst'),{clipPath:'circle(0% at 90% 82%)',scale:.9,duration:.45},.05)
   .to(q('.headline-letter'),{yPercent:-120,rotation:-6,duration:.35,stagger:.012},0)
   .to(q('.season-sticker'),{scale:0,rotation:160,duration:.3},0)
   .to(q('.scene-description'),{y:-12,opacity:0,duration:.25},0)
   .to(q('.gift-lid'),{yPercent:0,rotation:0,duration:.35,ease:'power3.inOut'},.16)
   .to(flood.current,{clipPath:`circle(${radius}px at ${x}px ${y}px)`,duration:.8,ease:'power2.inOut'},.48)
   .to(pose,{open:0,duration:.4,ease:'power3.inOut'},.1)
   .to(pose,{turn:Math.PI*2,duration:.76,ease:'power2.inOut'},.5)
   .to(q('.parcel-model'),{rotationY:'+=360',duration:.76,ease:'power2.inOut'},.5)
   .call(()=>{gsap.set(q('.parcel-model'),{clearProps:'transform'});active.current=next;setIndex(next);},[],1.3);
 },[reduced]);
 useEffect(()=>{
  const onKey=(e:KeyboardEvent)=>{if((e.target as HTMLElement).closest('input,textarea,button,a'))return; if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();change(active.current+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1));}};
  window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);
 },[change]);
 useEffect(()=>{
  const element=root.current;if(!element)return;
  let accumulated=0;let reset:ReturnType<typeof setTimeout>;
  const wheel=(event:WheelEvent)=>{event.preventDefault();if(busy.current)return;accumulated+=event.deltaY;clearTimeout(reset);reset=setTimeout(()=>{accumulated=0;},300);if(Math.abs(accumulated)>60){change(active.current+(accumulated>0?1:-1));accumulated=0;}};
  element.addEventListener('wheel',wheel,{passive:false});
  return()=>{element.removeEventListener('wheel',wheel);clearTimeout(reset);};
 },[change]);
 useEffect(()=>{
  const element=root.current;if(!element||reduced)return;
  let mx=0,my=0,x=0,y=0,frame=0;
  const pointer=(event:PointerEvent)=>{if(event.pointerType!=='mouse')return;mx=event.clientX/innerWidth-.5;my=event.clientY/innerHeight-.5;};
  const leave=()=>{mx=0;my=0;};
  const tick=()=>{x+=(mx-x)*.06;y+=(my-y)*.06;element.style.setProperty('--pointer-x',String(x));element.style.setProperty('--pointer-y',String(y));frame=requestAnimationFrame(tick);};
  element.addEventListener('pointermove',pointer);element.addEventListener('pointerleave',leave);frame=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(frame);element.removeEventListener('pointermove',pointer);element.removeEventListener('pointerleave',leave);};
 },[reduced]);
 const touch=useRef<{x:number;y:number}|null>(null);
 const shake=()=>{if(reduced||busy.current)return;
  gsap.timeline().to(pose,{bounce:1,duration:.19,ease:'power2.out',overwrite:'auto'}).to(pose,{bounce:0,duration:1.1,ease:'elastic.out(1,.36)'});
  const q=gsap.utils.selector(root);gsap.fromTo(q('.gift-parcel'),{rotation:-14},{rotation:-9,duration:1,ease:'elastic.out(1,.25)'});gsap.fromTo(q('.gift-spark'),{y:-25},{y:0,duration:1.1,stagger:.02,ease:'elastic.out(1,.4)'});};
 const style:ThemeStyle={'--scene-c1':scene.c1,'--scene-c2':scene.c2,'--gift-color':scene.gift,'--ribbon-color':scene.ribbon};
 return <motion.section ref={root} className="portrait-intro carousel-intro" style={style} aria-labelledby="portrait-title" aria-roledescription="carousel" exit={reduced?{}:{opacity:0}} transition={{duration:.35}}
  onTouchStart={e=>{if(!(e.target as HTMLElement).closest('button,a'))touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}}
  onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y;touch.current=null;if(Math.max(Math.abs(dx),Math.abs(dy))>50)change(active.current+((Math.abs(dx)>Math.abs(dy)?dx:dy)<0?1:-1));}}>
  <div className="scene-background"/><div ref={flood} className="scene-flood" aria-hidden="true"/>
  <div className="scene-counter"><Snowflake size={18}/><span>CHRISTMAS CHEER</span><i/><span aria-live="polite">0{index+1} / 05</span></div>
  <div className="portrait-dedication"><h1 id="portrait-title" aria-label={scene.lines.join(' ')}>{scene.lines.map((line,i)=><span className="headline-line" key={i}><span>{Array.from(line).map((letter,j)=><span className="headline-letter" key={j} aria-hidden="true" onPointerEnter={e=>{if(!busy.current&&!reduced)gsap.fromTo(e.currentTarget,{scaleY:.78,scaleX:1.12},{scaleY:1,scaleX:1,duration:.9,ease:'elastic.out(1,.35)'});}}>{letter===' '?'\u00a0':letter}</span>)}</span></span>)}</h1></div>
  <div className="christmas-hero-art"><ChristmasGift onShake={shake} color={scene.gift} silk={scene.ribbon} pose={pose} reduced={!!reduced}/><span className="season-sticker">{scene.sticker[0]}<br/>{scene.sticker[1]}</span></div>
  <div className="hero-bottom"><p className="scene-description">{scene.description}</p><div className="hero-actions"><span className="letter-count">5 <span>letters to keep</span></span><button className="next-button" onClick={onContinue}>Unwrap your Christmas <ArrowRight size={18}/></button></div><p className="christmas-note">Not a confession. Just a little Christmas cheer.</p></div>
  <nav className="scene-selector" aria-label="Christmas scenes"><button className="scene-arrow" onClick={()=>change(index-1)} disabled={changing} aria-label="Previous Christmas scene"><ArrowUp size={19}/></button><div className="scene-options">{scenes.map((item,i)=><button key={item.name} className={`scene-option ${i===index?'is-active':''}`} aria-label={item.name} aria-pressed={index===i} disabled={changing} onClick={()=>change(i)} style={{'--mini-color':item.gift,'--mini-ribbon':item.ribbon} as CSSProperties}><span className="mini-gift"><i/><b/></span><span className="scene-option-name">{item.name}</span></button>)}</div><button className="scene-arrow" onClick={()=>change(index+1)} disabled={changing} aria-label="Next Christmas scene"><ArrowDown size={19}/></button></nav>
  {contactEnabled&&<p className="visit-notice hero-visit">This keepsake notifies its creator when it is viewed. No name or location is shared. Replies are optional.</p>}
 </motion.section>;
}
