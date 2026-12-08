import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { SectionHead } from './Reveal.jsx';
import Icon from './Icon.jsx';
import { INDUSTRIES, IMG } from '../data.js';

export default function Industries() {
  const [cur, setCur] = useState(0);
  const it = INDUSTRIES.list[cur];

  return (
    <section className="section dark" id="industries">
      <div className="container">
        <SectionHead
          light
          eyebrow="Solutions for Every Type of Diagnostic Business"
          title="Technology That Scales with"
          highlight="Your Business"
          text={INDUSTRIES.intro}
        />
        <div className="ind-wrap">
          <div className="ind-tabs" role="tablist">
            {INDUSTRIES.list.map((x, i) => (
              <button
                key={x.key}
                role="tab"
                aria-selected={i === cur}
                className={`ind-tab ${i === cur ? 'on' : ''}`}
                onClick={() => setCur(i)}
              >
                {i === cur && <motion.span layoutId="indbg" className="ind-tab-bg" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                <span className="ind-tab-ic"><Icon name={x.icon} size={20} /></span>
                <span className="ind-tab-txt"><small>{x.tag}</small>{x.title}</span>
              </button>
            ))}
          </div>

          <div className="ind-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={it.key}
                className="ind-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45 }}
              >
                <div className="ind-img">
                  <motion.img
                    src={IMG[it.img]}
                    alt={it.title}
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2 }}
                  />
                  <span className="ind-badge">{it.tag}</span>
                </div>
                <div className="ind-body">
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                  {it.points.length > 0 && (
                    <ul>
                      {it.points.map((p) => <li key={p}><span className="tick"><Check size={12} /></span>{p}</li>)}
                    </ul>
                  )}
                  <a href="#contact" className="learn">Discuss your setup <ArrowRight size={16} /></a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
