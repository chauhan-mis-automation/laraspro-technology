import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import { Reveal } from './Reveal.jsx';
import { WHY, IMG } from '../data.js';

export default function WhyUs() {
  return (
    <section className="section tinted" id="why">
      <div className="container why-grid">
        <Reveal className="why-left">
          <span className="eyebrow">Why Choose Laraspro Technology?</span>
          <h2>{WHY.title}</h2>
          <p>{WHY.intro}</p>
          <div className="why-photo">
            <img src={IMG.support} alt="Support specialist with headset" loading="lazy" />
            <div className="philo">
              <Quote size={22} />
              <p>{WHY.philosophy[0]}<br /><b>{WHY.philosophy[1]}</b></p>
              <small>Our philosophy</small>
            </div>
          </div>
        </Reveal>

        <div className="why-table">
          <div className="wt-head"><span>Our approach</span><span>Your advantage</span></div>
          {WHY.rows.map(([a, b], i) => (
            <motion.div
              key={a}
              className="wt-row"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <span className="wt-a"><i>{String(i + 1).padStart(2, '0')}</i>{a}</span>
              <ArrowRight size={18} className="wt-arrow" />
              <span className="wt-b">{b}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
