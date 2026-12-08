import { motion } from 'framer-motion';
import { SectionHead } from './Reveal.jsx';
import { HUB, IMG } from '../data.js';

function Ring({ items, cls, offset = 0 }) {
  return (
    <div className={`ring ${cls}`}>
      {items.map((t, i) => {
        const a = offset + (360 / items.length) * i;
        return (
          <span key={t} className="chip-pos" style={{ '--a': `${a}deg` }}>
            <motion.span
              className="hub-chip"
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 160 }}
            >
              <span className="chip-inner">{t}</span>
            </motion.span>
          </span>
        );
      })}
    </div>
  );
}

export default function IntegrationHub() {
  return (
    <section className="hub" id="integrations">
      <div className="hub-photo" style={{ backgroundImage: `url(${IMG.devDark})` }} />
      <div className="hub-overlay" />
      <div className="container">
        <SectionHead light eyebrow={HUB.eyebrow} title={HUB.title} highlight={HUB.highlight} text={HUB.text} />
        <div className="hub-stage">
          <div className="hub-glow" />
          <Ring items={HUB.outer} cls="outer" offset={10} />
          <Ring items={HUB.inner} cls="inner" offset={-20} />
          <motion.div
            className="hub-core"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}
          >
            <span className="core-pulse" />
            <span className="core-pulse p2" />
            <svg width="34" height="38" viewBox="0 0 40 44" fill="none">
              <path d="M20 2 37 12v20L20 42 3 32V12z" stroke="#fff" strokeWidth="3" />
              <path d="M14 13v18h12" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <strong>Laraspro LIMS</strong>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
