import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo.jsx';
import { CONTACT, NAV_LINKS, SOLUTIONS } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <Logo light />
          <p className="foot-tag">Technology That Understands Your Laboratory.</p>
          <p className="foot-about">Advanced LIMS | Smart Reporting | Customized Healthcare Technology</p>
          <motion.div
            className="venture2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="venture2-label">
              <b>A New Venture by</b>
              <motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.5 }} />
            </div>
            <div className="venture2-brand">
              <img src="/images/stpl-icon-white.png" alt="STPL" width="38" height="42" loading="lazy" />
              <strong>Saralpro Technologies Pvt. Ltd.</strong>
            </div>
          </motion.div>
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
      </div>
      <div className="container foot-bottom">
        © {new Date().getFullYear()} LarasPro | A Unit of Saralpro Technologies Pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
}
