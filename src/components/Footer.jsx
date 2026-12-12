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
          <div className="venture-card">
            <span>A New Venture by</span>
            <img src="/images/saralpro-logo.jpg" alt="Saralpro Technologies Pvt. Ltd." width="260" height="45" loading="lazy" />
          </div>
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
      <div className="container foot-bottom">
        © {new Date().getFullYear()} Laraspro Technology | Noida, Uttar Pradesh, India. All rights reserved.
      </div>
    </footer>
  );
}
