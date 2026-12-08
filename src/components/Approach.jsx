import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHead } from './Reveal.jsx';
import Icon from './Icon.jsx';
import { APPROACH, TRIO, IMG } from '../data.js';

export default function Approach() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="section" id="customization">
      <div className="container">
        <SectionHead
          eyebrow="Our Approach — Understand. Customize. Deliver."
          title="Software Built Around"
          highlight="Your Requirements"
          text={APPROACH.intro}
        />
        <div className="trio">
          {TRIO.map((t, i) => (
            <motion.div
              key={t.word}
              className="trio-card"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={IMG[t.img]} alt={t.word} loading="lazy" />
              <div className="trio-shade" />
              <span className="trio-num">0{i + 1}</span>
              <div className="trio-body">
                <h3>{t.word}</h3>
                <p>{t.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="steps" ref={ref}>
          <div className="steps-line"><motion.span style={{ height: h }} /></div>
          {APPROACH.steps.map((s, i) => (
            <motion.div
              key={s.title}
              className={`step ${i % 2 ? 'right' : 'left'}`}
              initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="step-dot">{i + 1}</span>
              <div className="step-card">
                <div className="step-ic"><Icon name={s.icon} size={22} /></div>
                <div>
                  <small>Step {i + 1}</small>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
