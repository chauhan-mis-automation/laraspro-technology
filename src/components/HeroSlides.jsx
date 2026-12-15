import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Vetveda jaisa moving banner: photos badalti hain, har photo dheere zoom + pan hoti hai
// Photos src/data.js -> IMG.heroSlides mein hain
const SLIDE_MS = 6000;
const MOVES = [
  { from: { scale: 1.05, x: '0%', y: '0%' }, to: { scale: 1.2, x: '-3%', y: '-2%' } },
  { from: { scale: 1.2, x: '-3%', y: '0%' }, to: { scale: 1.05, x: '2%', y: '-1%' } },
  { from: { scale: 1.08, x: '2%', y: '-2%' }, to: { scale: 1.22, x: '-2%', y: '1%' } },
];

export default function HeroSlides({ images }) {
  const [i, setI] = useState(0);

  // agli photos pehle se load kar lo, taaki badalte waqt khaali na dikhe
  useEffect(() => {
    images.forEach((src) => { const im = new Image(); im.src = src; });
  }, [images]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const t = setInterval(() => setI((p) => (p + 1) % images.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [images.length]);

  const m = MOVES[i % MOVES.length];

  return (
    <div className="hero-slides" aria-hidden="true">
      <AnimatePresence>
        <motion.div
          key={i}
          className="hero-slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        >
          <motion.div
            className="hero-slide-img"
            style={{ backgroundImage: `url(${images[i]})` }}
            initial={m.from}
            animate={m.to}
            transition={{ duration: (SLIDE_MS + 1600) / 1000, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
