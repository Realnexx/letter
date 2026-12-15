import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import ChristmasGift from './ChristmasGift';

export default function PortraitIntro({onContinue, contactEnabled}: {onContinue: () => void; contactEnabled: boolean | null}) {
  const reduced = useReducedMotion();
  return <motion.section className="portrait-intro" aria-labelledby="portrait-title" exit={reduced ? {} : {opacity:0, y:-12}} transition={{duration:.4}}>
    <div className="portrait-dedication"><h1 id="portrait-title"><span>A LITTLE</span><span>CHRISTMAS</span><span>MAGIC.</span></h1><p className="christmas-recipient">A little something, just for you.</p><p>Five letters. A little wonder.<br/>A Christmas greeting, wrapped just for you.</p><button className="next-button" onClick={onContinue}>Unwrap your Christmas <ArrowRight size={18}/></button><p className="christmas-note">This is not a confession. Just a little Christmas cheer.</p>{contactEnabled && <p className="visit-notice">This keepsake notifies its creator when it is viewed. The visit notice includes no name or location. You can leave an optional reply at the end.</p>}</div>
    <div className="christmas-hero-art"><ChristmasGift/><span className="season-sticker">JUST<br/>FOR YOU</span><span className="christmas-date">SENT WITH CHRISTMAS CHEER</span></div>
  </motion.section>;
}
