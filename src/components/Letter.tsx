import { motion, useReducedMotion } from 'motion/react';
import { Star, Snowflake } from 'lucide-react';
import type { Message } from '../data/messages';

export default function Letter({message, index}: {message: Message; index: number; reading: boolean; volume: number; muted: boolean; onEnded: () => void; onNarrationPlay: () => void}) {
  const reduced = useReducedMotion();
  const spoken = (text: string, _block: string) => text;
  return <motion.article className={`letter-paper ${message.treatment}`} initial={reduced ? false : {clipPath:'circle(0% at 85% 95%)',opacity: .7}} animate={{clipPath:'circle(150% at 85% 95%)',opacity:1}} transition={{duration:.7,ease:[.22,1,.36,1]}} aria-labelledby="letter-title">
    <div className="paper-top"><span>A CHRISTMAS LETTER</span><span>{String(index + 1).padStart(2, '0')} / 05</span></div>
    <div className="letter-title-row"><h1 id="letter-title">{spoken(message.title, 'title')}</h1><span className="chapter-ornament" aria-hidden="true">{message.treatment === 'stars' ? <Star/> : <Snowflake/>}</span></div>
    <p className="letter-subtitle">{spoken(message.subtitle, 'subtitle')}</p><div className="fine-rule" />
    <h2 className="script letter-greeting">{spoken(message.greeting, 'greeting')}</h2>
    <div className="letter-body">
      {message.paragraphs.map((p, i) => <p key={p} className={message.treatment === 'scrapbook' ? 'appreciation' : ''}>{message.treatment === 'stars' && <Star className="wish-star" size={15}/>} {message.treatment === 'scrapbook' && <span className="note-number">{String(i + 1).padStart(2, '0')}</span>}{p}</p>)}
    </div>
    <div className="signature"><span className="script">{spoken(message.signature + ',', 'signature')}</span><span>{spoken(index === 4 ? 'A little love, always.' : 'Written with care', 'signoff')}</span></div>
  </motion.article>;
}



