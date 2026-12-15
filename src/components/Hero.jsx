import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Headset, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { HERO, IMG } from '../data.js';
import WaveCanvas from './WaveCanvas.jsx';
import HeroSlides from './HeroSlides.jsx';
import { SplitWords } from './Reveal.jsx';

const fade = (d) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d + 1.4, ease: [0.22, 1, 0.36, 1] },
});

function ReportCard() {
  const rows = [
    ['Haemoglobin', '13.8 g/dL', 72],
    ['WBC Count', '7,200 /µL', 58],
    ['Platelets', '2.6 L/µL', 80],
    ['Blood Sugar (F)', '92 mg/dL', 45],
  ];
  return (
    <motion.div
      className="report-card"
      initial={{ opacity: 0, y: 50, rotate: 3 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1, delay: 2 }}
    >
      <div className="rc-head">
        <span className="rc-ic"><FileText size={18} /></span>
        <div>
          <strong>Smart Report</strong>
          <small>Auto-filled from analyzer</small>
        </div>
        <span className="rc-live">● Live</span>
      </div>
      {rows.map(([k, v, w], i) => (
        <div className="rc-row" key={k}>
          <div className="rc-row-top"><span>{k}</span><b>{v}</b></div>
          <div className="rc-track">
            <motion.span initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 1.2, delay: 2.4 + i * 0.15 }} />
          </div>
        </div>
      ))}
      <div className="rc-foot"><CheckCircle2 size={16} /> Authorized & sent on WhatsApp</div>
    </motion.div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 200]);

  return (
    <section className="hero" id="home">
      <motion.div className="hero-photo-wrap" style={{ y: bgY }}>
        <HeroSlides images={IMG.heroSlides} />
      </motion.div>
      <div className="hero-overlay" />
      <div className="hero-grid" />
      <WaveCanvas className="hero-wave" />
      <span className="hero-orb" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.span className="pill" {...fade(0.1)}><Sparkles size={14} /> {HERO.eyebrow}</motion.span>
          <h1>
            <SplitWords text={HERO.titleA} inView={false} delay={1.5} />{' '}
            <SplitWords text={HERO.titleB} className="hl" inView={false} delay={1.8} />{' '}
            <SplitWords text={HERO.titleC} inView={false} delay={1.95} />
          </h1>
          <motion.p className="hero-sub" {...fade(0.35)}>{HERO.sub}</motion.p>
          <motion.p className="hero-text" {...fade(0.45)}>{HERO.text}</motion.p>
          <motion.p className="hero-text" {...fade(0.5)}>{HERO.who}</motion.p>
          <motion.div className="hero-btns" {...fade(0.55)}>
            <a href="#contact" className="btn btn-light btn-lg shine">Book a Free Demo <ArrowRight size={18} /></a>
            <a href="#contact" className="btn btn-ghost btn-lg"><Headset size={18} /> Talk to Our Solutions Expert</a>
          </motion.div>
        </div>

        <div className="hero-visual">
          <ReportCard />
          <motion.div className="float-chip chip1" animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }}>
            🔌 Analyzer <b>connected</b>
          </motion.div>
          <motion.div className="float-chip chip2" animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity }}>
            💳 B2B payment <b>received</b>
          </motion.div>
        </div>
      </div>

      <motion.div className="brand-band" {...fade(0.7)}>
        <div className="container brand-inner">
          <div className="brand-words">
            {HERO.strip.map((w) => <span key={w}>{w}</span>)}
          </div>
          <p>{HERO.intro}</p>
        </div>
      </motion.div>

      <motion.div className="promise-bar" {...fade(0.8)}>
        <div className="container promise-inner">
          <span className="promise-tag">Our Promise</span>
          <p>{HERO.promise}</p>
        </div>
      </motion.div>
    </section>
  );
}
