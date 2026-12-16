import { motion } from 'framer-motion';
import { SectionHead } from './Reveal.jsx';
import Icon from './Icon.jsx';
import { HUB, IMG } from '../data.js';

// Canvas size (SVG viewBox) — chips aur lines isi hisaab se lagte hain
const W = 1100;
const H = 560;
const CX = W / 2;
const CY = H / 2;
const CORE_W = 210;
const CHIP_W = 250;
const rowY = (k, n) => 50 + k * ((H - 100) / (n - 1));

// Baayi chip se core tak, aur core se daayi chip tak ki curve line
const leftPath = (y) => `M${CHIP_W},${y} C${CHIP_W + 110},${y} ${CX - CORE_W / 2 - 110},${CY} ${CX - CORE_W / 2},${CY}`;
const rightPath = (y) => `M${CX + CORE_W / 2},${CY} C${CX + CORE_W / 2 + 110},${CY} ${W - CHIP_W - 110},${y} ${W - CHIP_W},${y}`;

function Chip({ item, side, k, n }) {
  const top = `${(rowY(k, n) / H) * 100}%`;
  return (
    <div className={`flow2-chip-pos ${side}`} style={{ top }}>
      <motion.div
        className="flow2-chip"
        initial={{ opacity: 0, x: side === 'left' ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.3 + k * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="flow2-chip-ic"><Icon name={item.icon} size={17} /></span>
        <span>{item.label}</span>
      </motion.div>
    </div>
  );
}

export default function IntegrationHub() {
  const nL = HUB.left.length;
  const nR = HUB.right.length;

  return (
    <section className="hub" id="integrations">
      <div className="hub-photo" style={{ backgroundImage: `url(${IMG.devDark})` }} />
      <div className="hub-overlay" />
      <div className="container">
        <SectionHead light eyebrow={HUB.eyebrow} title={HUB.title} highlight={HUB.highlight} text={HUB.text} />

        <div className="flow2">
          <div className="flow2-stage">
            <svg className="flow2-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="dotGlow" x="-200%" y="-200%" width="500%" height="500%">
                  <feGaussianBlur stdDeviation="4" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <linearGradient id="lineL" x1="0" x2="1">
                  <stop offset="0" stopColor="#14b1ad" stopOpacity=".15" />
                  <stop offset="1" stopColor="#5fd4cf" stopOpacity=".7" />
                </linearGradient>
                <linearGradient id="lineR" x1="0" x2="1">
                  <stop offset="0" stopColor="#5fd4cf" stopOpacity=".7" />
                  <stop offset="1" stopColor="#14b1ad" stopOpacity=".15" />
                </linearGradient>
              </defs>

              {HUB.left.map((it, k) => {
                const d = leftPath(rowY(k, nL));
                return (
                  <g key={it.label}>
                    <path d={d} className="flow2-line" stroke="url(#lineL)" />
                    <circle r="4.5" className="flow2-dot" filter="url(#dotGlow)">
                      <animateMotion dur={`${2.6 + (k % 3) * 0.4}s`} begin={`${k * 0.45}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  </g>
                );
              })}
              {HUB.right.map((it, k) => {
                const d = rightPath(rowY(k, nR));
                return (
                  <g key={it.label}>
                    <path d={d} className="flow2-line" stroke="url(#lineR)" />
                    <circle r="4.5" className="flow2-dot out" filter="url(#dotGlow)">
                      <animateMotion dur={`${2.6 + (k % 3) * 0.4}s`} begin={`${1.2 + k * 0.45}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  </g>
                );
              })}
            </svg>

            {HUB.left.map((it, k) => <Chip key={it.label} item={it} side="left" k={k} n={nL} />)}
            {HUB.right.map((it, k) => <Chip key={it.label} item={it} side="right" k={k} n={nR} />)}

            <div className="flow2-core-pos">
            <motion.div
              className="flow2-core"
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}
            >
              <span className="core-ring" />
              <span className="core-ring r2" />
              <img src="/images/logo-l-icon-white.png" alt="" width="44" />
              <strong>{HUB.core}</strong>
            </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
