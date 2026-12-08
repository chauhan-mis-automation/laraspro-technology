import { Fragment } from 'react';
import { motion } from 'framer-motion';

export function Reveal({ children, delay = 0, y = 40, className, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// Har shabd neeche se upar aata hai
export function SplitWords({ text, className = '', delay = 0, inView = true }) {
  const words = text.split(' ').filter(Boolean);
  const anim = inView
    ? { initial: 'hide', whileInView: 'show', viewport: { once: true, amount: 0.5 } }
    : { initial: 'hide', animate: 'show' };
  return (
    <motion.span className={`split ${className}`} {...anim} transition={{ staggerChildren: 0.06, delayChildren: delay }}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-mask">
            <motion.span
              className="split-word"
              variants={{ hide: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0 } }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </motion.span>
  );
}

// Image parde ki tarah khulti hai (trigger bahar wale wrapper par, clip andar)
export function ImgReveal({ src, alt, className = '', from = 'left', delay = 0 }) {
  const start = from === 'left' ? 'inset(0% 100% 0% 0% round 26px)' : from === 'bottom' ? 'inset(100% 0% 0% 0% round 26px)' : 'inset(0% 0% 0% 100% round 26px)';
  return (
    <motion.div
      className={`img-reveal-wrap ${className}`}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="img-reveal"
        variants={{ hide: { clipPath: start }, show: { clipPath: 'inset(0% 0% 0% 0% round 26px)' } }}
        transition={{ duration: 1.1, delay, ease: [0.77, 0, 0.18, 1] }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          variants={{ hide: { scale: 1.3 }, show: { scale: 1 } }}
          transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, highlight, text, light }) {
  return (
    <div className={`section-head ${light ? 'light' : ''}`}>
      <Reveal y={20}><span className="eyebrow">{eyebrow}</span></Reveal>
      <h2>
        <SplitWords text={title} />{' '}
        {highlight && <SplitWords text={highlight} className="grad-text" delay={0.15} />}
      </h2>
      {text && <Reveal delay={0.2}><p>{text}</p></Reveal>}
      <motion.span
        className="head-line"
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
    </div>
  );
}
