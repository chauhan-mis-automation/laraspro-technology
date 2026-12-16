import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo.jsx';
import { SplitWords } from './Reveal.jsx';
import { CONTACT, NAV_LINKS, SOLUTIONS } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <Logo light />
          <p className="foot-tag">Technology That Understands Your Laboratory.</p>
          <p className="foot-about">Advanced LIMS | Smart Reporting | Customized Healthcare Technology</p>
        </div>
        <div>
          <h4>Solutions</h4>
          {SOLUTIONS.slice(0, 5).map((s) => <a key={s.title} href="#solutions">{s.title}</a>)}
        </div>
        <div>
          <h4>Company</h4>
          {NAV_LINKS.filter((l) => !l.dropdown && l.label !== 'Home').map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        </div>
        <div>
          <h4>Get in Touch</h4>
          {CONTACT.phones.map((ph) => (
            <a key={ph.tel} href={`tel:${ph.tel}`}><Phone size={15} /> {ph.display}</a>
          ))}
          <a href={`mailto:${CONTACT.email}`}><Mail size={15} /> {CONTACT.email}</a>
          <span className="foot-addr"><MapPin size={15} /> <span><b>{CONTACT.addressLabel}:</b> {CONTACT.address}</span></span>
        </div>
      </div>
      <div className="container">
        <motion.div
          className="stpl-band"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="stpl-glow" />
          <span className="stpl-sheen" />
          <span className="stpl-particles" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, k) => <i key={k} style={{ '--k': k }} />)}
          </span>
          <motion.div
            className="stpl-tile-wrap"
            initial={{ rotateY: -90, opacity: 0, scale: 0.8 }}
            whileInView={{ rotateY: 0, opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 0.2 }}
          >
            <div className="stpl-logo-tile">
              <span className="stpl-ring" />
              <img src="/images/stpl-logo.png" alt="STPL – Saralpro Technologies Pvt. Ltd." width="132" height="156" loading="lazy" />
            </div>
          </motion.div>
          <div className="stpl-text">
            <motion.span
              className="stpl-eyebrow"
              initial={{ opacity: 0, x: -20, letterSpacing: '0.1em' }}
              whileInView={{ opacity: 1, x: 0, letterSpacing: '0.24em' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              A New Venture by
            </motion.span>
            <h3 className="stpl-name"><SplitWords text="Saralpro Technologies Pvt Ltd" delay={0.55} /></h3>
            <div className="stpl-tag-wrap">
              <motion.p
                className="stpl-tag"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 1.1, ease: 'easeInOut' }}
              >
                A qualitative direction
              </motion.p>
              <svg className="stpl-swoosh" viewBox="0 0 220 16" aria-hidden="true">
                <motion.path
                  d="M4 13 C 60 2, 150 0, 216 8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 2.2, ease: 'easeOut' }}
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="container foot-bottom">
        © {new Date().getFullYear()} LarasPro | A Unit of Saralpro Technologies Pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
}
