import { motion } from 'framer-motion';
import { Eye, Rocket, Check } from 'lucide-react';
import { SectionHead } from './Reveal.jsx';
import { VISION } from '../data.js';

export default function VisionMission() {
  return (
    <section className="section vm" id="vision">
      <div className="vm-bg" />
      <div className="container">
        <SectionHead eyebrow="Laraspro Technology" title="Our Vision &" highlight="Mission" />
        <div className="vm-grid">
          <motion.div
            className="vm-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="vm-ic"><Eye size={26} /></div>
            <h3>Our Vision</h3>
            <p className="vm-lead">{VISION.vision.lead}</p>
            <p>{VISION.vision.text}</p>
            <div className="tiers">
              {['Metro', 'Tier 1', 'Tier 2', 'Tier 3', 'Small towns'].map((t, i) => (
                <motion.span key={t} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.1 }}>{t}</motion.span>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="vm-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="vm-ic"><Rocket size={26} /></div>
            <h3>Our Mission</h3>
            <p className="vm-lead">{VISION.mission.lead}</p>
            <p className="vm-label">Our mission is to:</p>
            <ul>
              {VISION.mission.points.map((p) => <li key={p}><span className="tick"><Check size={12} /></span>{p}</li>)}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
