import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function Envelope({onOpen, effect, chapter}: {chapter:number; onOpen: () => void; effect: (kind: 'seal' | 'flap' | 'paper' | 'unfold') => void}) {
  const canvas=useRef<HTMLCanvasElement>(null);
  const fold=useRef({seal:0,flap:0,lift:0,zoom:0}).current;
  const root = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => () => { timeline.current?.kill(); }, []);
  useEffect(()=>{
    if(reduced)return;
    let cancelled=false,dispose:(()=>void)|undefined;
    import('./stationery').then(({stationery})=>{
      if(!cancelled && canvas.current)dispose=stationery(canvas.current,fold,chapter);
    }).catch(()=>canvas.current?.removeAttribute('data-ready'));
    return()=>{cancelled=true;dispose?.()};
  },[fold,reduced,chapter]);
  const open = () => {
    if (opening || !root.current) return;
    setOpening(true); effect('seal');
    const el = root.current;
    if(reduced){onOpen();return;}
    timeline.current = gsap.timeline({onComplete: onOpen})
      .to(el.querySelector('.seal'), {scale: 1.18, opacity: 0, duration: reduced ? .01 : .32})
      .to(fold, {seal:1,duration:.32,ease:"power2.inOut"}, "<")
      .call(() => effect('flap'))
      .to(el.querySelector('.flap'), {rotateX: -180, duration: reduced ? .01 : .8, ease: 'power2.inOut'})
      .to(fold, {flap:1,duration:.8,ease:"power2.inOut"}, "<")
      .set(el.querySelector('.flap'), {zIndex: 0})
      .call(() => effect('paper'))
      .to(el.querySelector('.insert'), {y: -155, duration: reduced ? .01 : .9, ease: 'power3.out'})
      .to(fold, {lift:1,duration:.9,ease:"power2.inOut"}, "<")
      .call(() => effect('unfold'))
      .to(el.querySelector('.insert'), {rotateX: 0, scale: 1.1, duration: reduced ? .01 : .5})
      .to(fold, {zoom:1,duration:.5,ease:"power2.inOut"}, "<")
      .to(el, {opacity: 0, y: 25, duration: reduced ? .01 : .4}, '+=.15');
  };
  return <div className="envelope-stage"><div className="envelope-halo" aria-hidden="true" />
    <button ref={root} className={`envelope ${opening ? 'opening' : ''}`} onClick={open} disabled={opening} aria-label="Open your Christmas letter">
      <canvas className="envelope-render" ref={canvas} aria-hidden="true"/>
      <div className="envelope-back" />
      <div className="insert"><span className="insert-rule" /><span className="script">A little something</span><span>just for you.</span><span className="insert-rule" /></div>
      <div className="envelope-front" /><div className="envelope-left" /><div className="envelope-right" />
      <div className="flap" /><div className="seal"><span className="seal-ring"><span className="seal-letter">a</span></span></div>
      <span className="envelope-address">For you, with Christmas cheer.</span>
    </button>
    <div className="open-invitation"><span className="invitation-line" /><span>{opening ? 'Something lovely is unfolding' : 'Touch the seal to open'}</span><ArrowUpRight size={14}/></div>
  </div>;
}
