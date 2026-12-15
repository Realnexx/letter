import { useEffect,useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'motion/react';
import { Star, Snowflake } from 'lucide-react';
import type { Message } from '../data/messages';

export default function Letter({message, index}: {message: Message; index: number; reading: boolean; volume: number; muted: boolean; onEnded: () => void; onNarrationPlay: () => void}) {
  const reduced = useReducedMotion();
  const spoken = (text: string, _block: string) => text;
  const paper=useRef<HTMLElement>(null);
  const cover=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    if(reduced||!paper.current)return;
    let cancelled=false,dispose:(()=>void)|undefined;
    const ctx=gsap.context(()=>{
      gsap.from(paper.current,{rotationY:-12,rotationX:6,transformPerspective:1200,transformOrigin:'left center',duration:.95,ease:'power3.out',clearProps:'transform,transformOrigin'});
      gsap.from('.letter-title-row,.letter-greeting,.letter-body p,.signature',{y:12,opacity:0,duration:.48,stagger:.055,delay:.25,ease:'power2.out',clearProps:'transform,opacity'});
    },paper);
    import('./stationery').then(({stationery})=>{
      if(!cancelled&&cover.current)dispose=stationery(cover.current,undefined,index);
    }).catch(()=>cover.current?.removeAttribute('data-ready'));
    return()=>{cancelled=true;ctx.revert();dispose?.()};
  },[index,reduced]);
  return <article ref={paper} className={`letter-paper ${message.treatment}`} aria-labelledby="letter-title">
    <canvas className="page-render" ref={cover} aria-hidden="true"/>
    <div className="paper-top"><span>A CHRISTMAS LETTER</span><span>{String(index + 1).padStart(2, '0')} / 05</span></div>
    <div className="letter-title-row"><h1 id="letter-title">{spoken(message.title, 'title')}</h1><span className="chapter-ornament" aria-hidden="true">{message.treatment === 'stars' ? <Star/> : <Snowflake/>}</span></div>
    <p className="letter-subtitle">{spoken(message.subtitle, 'subtitle')}</p><div className="fine-rule" />
    <h2 className="script letter-greeting">{spoken(message.greeting, 'greeting')}</h2>
    <div className="letter-body">
      {message.paragraphs.map((p, i) => <p key={p} className={message.treatment === 'scrapbook' ? 'appreciation' : ''}>{message.treatment === 'stars' && <Star className="wish-star" size={15}/>} {message.treatment === 'scrapbook' && <span className="note-number">{String(i + 1).padStart(2, '0')}</span>}{p}</p>)}
    </div>
    <div className="signature"><span className="script">{spoken(message.signature + ',', 'signature')}</span><span>{spoken(index === 4 ? 'A little love, always.' : 'Written with care', 'signoff')}</span></div>
  </article>;
}



