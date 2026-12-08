import { motion } from 'framer-motion';
import { SectionHead } from './Reveal.jsx';
import Icon from './Icon.jsx';
import { PROMISE, PROMISE_INTRO } from '../data.js';

export default function Promise() {
  return (
    <section className="section tinted" id="promise">
      <div className="container">
        <SectionHead
          eyebrow="Our Technology Promise"
          title="Built for Today's Laboratories."
          highlight="Ready for Tomorrow's Healthcare."
          text={PROMISE_INTRO}
        />
        <div className="pr-grid">
          {PROMISE.map((p, i) => (
            <motion.div
              key={p.title}
              className="pr"
              initial={{ opacity: 0, y: 40, rotateX: -30 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              <div className="pr-ic"><Icon name={p.icon} size={28} /></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
