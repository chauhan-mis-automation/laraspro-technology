import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { NAV_LINKS, SOLUTIONS } from '../data.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      // scroll ke hisaab se active link
      let cur = '#home';
      NAV_LINKS.forEach((l) => {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top < 140) cur = l.href;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const close = () => { setOpen(false); setDrop(false); };

  // Link click: pehle scroll-lock hatao, menu band karo, phir section tak smooth scroll
  const goTo = (e, href) => {
    e.preventDefault();
    const wasOpen = open;
    document.body.style.overflow = '';
    close();
    setTimeout(() => {
      const el = document.querySelector(href);
      if (!el) return;
      const navH = document.querySelector('.nav')?.offsetHeight || 70;
      const top = el.getBoundingClientRect().top + window.scrollY - navH + 1;
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', href);
    }, wasOpen ? 320 : 0);
  };
  const solid = scrolled || open;

  return (
    <motion.header
      className={`nav ${solid ? 'scrolled' : ''}`}
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 1.3, ease: 'easeOut' }}
    >
      <div className="container nav-inner">
        <Logo light={!solid} />

        <nav className="nav-links">
          {NAV_LINKS.map((l) =>
            l.dropdown ? (
              <div key={l.label} className="nav-drop" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                <a href={l.href} className={active === l.href ? 'active' : ''} onClick={(e) => goTo(e, l.href)}>
                  {l.label} <ChevronDown size={15} className={drop ? 'rot' : ''} />
                </a>
                <AnimatePresence>
                  {drop && (
                    <motion.div
                      className="drop-menu"
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                    >
                      {SOLUTIONS.map((s) => (
                        <a key={s.title} href="#solutions" onClick={(e) => goTo(e, '#solutions')}>
                          <span className="drop-ic"><Icon name={s.icon} size={17} /></span>
                          <strong>{s.title}</strong>
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a key={l.label} href={l.href} className={active === l.href ? 'active' : ''} onClick={(e) => goTo(e, l.href)}>
                {l.label}
              </a>
            )
          )}
        </nav>

        <a href="#contact" className="btn btn-primary nav-cta" onClick={(e) => goTo(e, '#contact')}>Book Demo</a>

        <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {NAV_LINKS.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={(e) => goTo(e, l.href)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                {l.label}
              </motion.a>
            ))}
            <a href="#contact" className="btn btn-primary" onClick={(e) => goTo(e, '#contact')}>Book a Free Demo</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
