// Client ka LarasPro logo + neeche tagline. Dark background par white version apne aap lagta hai.
export const LOGO_TAGLINE = ['Reliable', 'Innovative', 'Growth Focused'];

export default function Logo({ light }) {
  return (
    <a href="#home" className={`logo ${light ? 'light' : ''}`} aria-label="LarasPro — Reliable, Innovative, Growth Focused — home">
      <img
        className="logo-img"
        src={light ? '/images/logo-laraspro-white.png' : '/images/logo-laraspro.png'}
        alt="LarasPro"
        width="531"
        height="108"
      />
      <span className="logo-tagline">
        <i className="lt-line" />
        {LOGO_TAGLINE.map((t, k) => (
          <span key={t} className="lt-item">
            {k > 0 && <b className="lt-sep">|</b>}
            {t}
          </span>
        ))}
        <i className="lt-line" />
      </span>
    </a>
  );
}
