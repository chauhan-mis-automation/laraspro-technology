import { motion } from 'framer-motion';
import { SectionHead } from './Reveal.jsx';
import Icon from './Icon.jsx';
import { SOLUTIONS } from '../data.js';

export default function Solutions() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <section className="section tinted" id="solutions">
      <div className="container">
        <SectionHead
          eyebrow="Our Core Solutions"
          title="Complete Digital Solutions for"
          highlight="Diagnostic Laboratories"
        />
        <div className="sol-grid">
          {SOLUTIONS.map((s, i) => (
            <motion.div
              key={s.title}
              className={`sol spotlight ${i === 0 ? 'wide' : ''} ${i === SOLUTIONS.length - 1 ? 'span2' : ''}`}
              onMouseMove={onMove}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
            >
              <div className="sol-ic"><Icon name={s.icon} size={26} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="sol-num">{String(i + 1).padStart(2, '0')}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
