import { motion } from 'framer-motion';
import { Check, Target, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal.jsx';
import { REPORTING } from '../data.js';

function ReportMock() {
  const tests = [
    ['Haemoglobin', '13.8', '13.0 – 17.0', 'g/dL', false],
    ['Total WBC', '11,600', '4,000 – 11,000', '/µL', true],
    ['Platelet Count', '2.6', '1.5 – 4.1', 'L/µL', false],
    ['RBC Count', '4.9', '4.5 – 5.5', 'mill/µL', false],
    ['ESR', '12', '0 – 15', 'mm/hr', false],
  ];
  return (
    <motion.div
      className="paper"
      initial={{ opacity: 0, y: 60, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="paper-head">
        <div className="paper-brand">
          <span className="pb-logo">YL</span>
          <div><strong>Your Lab Name</strong><small>Laboratory-specific branding</small></div>
        </div>
        <span className="paper-id">#LP-24081</span>
      </div>
      <div className="paper-pt">
        <span><b>Patient:</b> Rahul Sharma</span><span><b>Age/Sex:</b> 34 / M</span><span><b>Ref:</b> Dr. Mehta</span>
      </div>
      <div className="paper-title">Complete Blood Count (CBC)</div>
      <div className="paper-table">
        <div className="pt-row th"><span>Test</span><span>Result</span><span>Ref. Range</span><span>Unit</span></div>
        {tests.map(([t, r, ref, u, flag], i) => (
          <motion.div
            className="pt-row"
            key={t}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.12 }}
          >
            <span>{t}</span>
            <span className={flag ? 'flag' : ''}>{r}{flag && ' ↑'}</span>
            <span>{ref}</span>
            <span>{u}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="stamp"
        initial={{ scale: 2.5, opacity: 0, rotate: -25 }}
        whileInView={{ scale: 1, opacity: 1, rotate: -12 }}
        viewport={{ once: true }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 200 }}
      >
        <ShieldCheck size={16} /> AUTHORIZED
      </motion.div>
    </motion.div>
  );
}

export default function SmartReporting() {
  return (
    <section className="section" id="features">
      <div className="container rep-grid">
        <Reveal className="rep-copy">
          <span className="eyebrow">Smart Reporting — Beyond Traditional Pathology Reports</span>
          <h2>{REPORTING.title}</h2>
          <p>{REPORTING.intro}</p>
          <ul className="check-list">
            {REPORTING.points.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.07 }}
              >
                <span className="tick"><Check size={13} /></span>{p}
              </motion.li>
            ))}
          </ul>
          <div className="goal"><Target size={20} /><p><b>Our goal:</b> {REPORTING.goal}</p></div>
        </Reveal>
        <div className="rep-visual">
          <span className="rep-blob" />
          <ReportMock />
        </div>
      </div>
    </section>
  );
}
