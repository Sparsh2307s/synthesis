'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export function IntroOverlay() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = sessionStorage.getItem('synthexia-intro-seen');
    if (!seen) { setShow(true); const t = window.setTimeout(() => { setShow(false); sessionStorage.setItem('synthexia-intro-seen', '1'); }, 1900); return () => window.clearTimeout(t); }
  }, []);
  return <AnimatePresence>{show && <motion.div className="intro-overlay" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .65 } }}><motion.img className="intro-logo" src="/synthexia-logo.png" alt="Synthexia Group" initial={{ opacity: 0, scale: .9, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, ease: [0.16,1,0.3,1] }}/><motion.div className="intro-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .55, duration: .8 }}/></motion.div>}</AnimatePresence>;
}
