import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, Send, MapPin, Navigation } from 'lucide-react';
import { Reveal } from './Reveal.jsx';
import { CONTACT, FINAL_CTA, IMG, LAB_TYPES } from '../data.js';

const empty = { name: '', phone: '', lab: '', type: '', city: '', email: '', challenge: '' };

export default function BookDemo() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Name required';
    if (!/^[+\d\s-]{10,15}$/.test(f.phone.trim())) er.phone = 'Enter a valid number';
    if (!f.lab.trim()) er.lab = 'Lab / Hospital name required';
    setErr(er);
    if (Object.keys(er).length) return;

    const msg =
      `*New Demo Request – Laraspro Technology*\n\n` +
      `Name: ${f.name}\nWhatsApp: ${f.phone}\nLab/Hospital: ${f.lab}\n` +
      `Business type: ${f.type || '-'}\nCity: ${f.city || '-'}\nEmail: ${f.email || '-'}\n` +
      `Challenge: ${f.challenge || '-'}`;
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    setF(empty);
  };

  return (
    <section className="cta-section" id="contact">
      <div className="cta-photo" style={{ backgroundImage: `url(${IMG.cta})` }} />
      <div className="cta-overlay" />
      <div className="container demo-grid">
        <Reveal className="demo-copy">
          <span className="eyebrow light">Book Your Personalized Software Demo Today</span>
          <h2>{FINAL_CTA.title}</h2>
          <p className="cta-sub">{FINAL_CTA.sub}</p>
          <p>{FINAL_CTA.text}</p>
          <p className="cta-line">{FINAL_CTA.line}</p>
          <div className="contact-grid">
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="cc cc-wa">
              <span className="cc-ic"><MessageCircle size={22} /></span>
              <span className="cc-body"><small>WhatsApp</small><b>{CONTACT.whatsappDisplay}</b></span>
            </a>
            <a href={`mailto:${CONTACT.email}`} className="cc">
              <span className="cc-ic"><Mail size={22} /></span>
              <span className="cc-body"><small>Email</small><b>{CONTACT.email}</b></span>
            </a>
            <div className="cc cc-wide cc-call">
              <div className="cc-call-head">
                <span className="cc-ic"><Phone size={22} /></span>
                <span className="cc-body"><b className="cc-head-title">Call</b></span>
              </div>
              <div className="cc-phones">
                {CONTACT.phones.map((ph) => (
                  <a key={ph.tel} href={`tel:${ph.tel}`} className="cc-pill">
                    <i>{ph.label}</i>{ph.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <motion.form
          className="demo-form"
          onSubmit={submit}
          noValidate
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>Book a Free Demo</h3>
          <p className="form-sub">Our solutions expert will reach out to understand your lab.</p>
          <div className="row2">
            <Field label="Full Name *" error={err.name}>
              <input value={f.name} onChange={set('name')} placeholder="Your Name" />
            </Field>
            <Field label="WhatsApp Number *" error={err.phone}>
              <input value={f.phone} onChange={set('phone')} placeholder="+91 XXXXX XXXXX" inputMode="tel" />
            </Field>
          </div>
          <Field label="Lab / Hospital Name *" error={err.lab}>
            <input value={f.lab} onChange={set('lab')} placeholder="Your Lab or Hospital Name" />
          </Field>
          <div className="row2">
            <Field label="Business Type">
              <select value={f.type} onChange={set('type')}>
                <option value="">Select</option>
                {LAB_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="City"><input value={f.city} onChange={set('city')} placeholder="Your City" /></Field>
          </div>
          <Field label="Email (Optional)">
            <input type="email" value={f.email} onChange={set('email')} placeholder="yourmail@example.com" />
          </Field>
          <Field label="Tell us your challenges (Optional)">
            <textarea rows="3" value={f.challenge} onChange={set('challenge')} placeholder="e.g. manual data entry, multi-branch reporting…" />
          </Field>
          <motion.button type="submit" className="btn btn-wa" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Send size={18} /> Book Demo on WhatsApp
          </motion.button>
        </motion.form>
      </div>
      <div className="container">
        <motion.div
          className="office-row"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="office-info">
            <span className="cc-ic"><MapPin size={22} /></span>
            <h3>{CONTACT.addressLabel}</h3>
            <p>{CONTACT.address}</p>
            <a
              className="cc-maplink"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}`}
              target="_blank"
              rel="noreferrer"
            >
              <Navigation size={15} /> Open in Google Maps
            </a>
          </div>
          <div className="office-map">
            <iframe
              title="LarasPro office location on Google Maps"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <label className={`field ${error ? 'has-err' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <em>{error}</em>}
    </label>
  );
}
