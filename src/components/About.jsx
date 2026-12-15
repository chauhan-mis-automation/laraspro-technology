import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Reveal, ImgReveal, SplitWords } from './Reveal.jsx';
import { ABOUT, IMG } from '../data.js';
import Icon from './Icon.jsx';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-media">
          <ImgReveal className="img-frame main" src={IMG.aboutMain} alt="Laraspro conference room with laptops and analytics dashboard" from="left" />
          <ImgReveal className="img-frame small" src={IMG.code} alt="Software development on a laptop" from="bottom" delay={0.35} />
          <motion.div className="float-dots" animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} />
          <motion.div
            className="hq-badge"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            <MapPin size={18} />
            <span><b>Headquartered</b> Noida, India</span>
          </motion.div>
        </div>

        <Reveal className="about-copy">
          <span className="eyebrow">About Us</span>
          <h2><SplitWords text={ABOUT.title} /></h2>
          {ABOUT.paras.map((p, i) => <p key={i}>{p}</p>)}
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="flow">
          <p className="flow-intro">
            {ABOUT.flowIntro.split(ABOUT.flowBrand)[0]}
            <b className="flow-brand">{ABOUT.flowBrand}</b>
            {ABOUT.flowIntro.split(ABOUT.flowBrand)[1]}
          </p>
          <div className="flow-track">
            {/* chalti hui line + data dots (Crelio jaisa) */}
            <div className="flow-rail" aria-hidden="true">
              <span className="rail-dot d1" />
              <span className="rail-dot d2" />
              <span className="rail-dot d3" />
            </div>
            {ABOUT.flow.map((f, i) => (
              <motion.div
                key={f.label}
                className="flow-step"
                style={{ '--i': i }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.6 }}
              >
                <span className="flow-ic">
                  <Icon name={f.icon} size={26} />
                  <i className="flow-badge">{String(i + 1).padStart(2, '0')}</i>
                </span>
                <span className="flow-label">{f.label}</span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
