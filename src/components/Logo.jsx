// Client ka LarasPro logo ("SOFTWARE SOLUTIONS" hata ke). Neeche ki line HTML text hai — yahin se badlein.
export const LOGO_TAGLINE = 'TECHNOLOGY';

export default function Logo({ light }) {
  const v = light ? '-white' : '';
  return (
    <a href="#home" className={`logo ${light ? 'light' : ''}`} aria-label="Laraspro Technology home">
      <img className="logo-icon" src={`/images/logo-icon${v}.png`} alt="" width="46" height="44" />
      <span className="logo-text">
        <img className="logo-word" src={`/images/logo-wordmark${v}.png`} alt="LarasPro" width="131" height="22" />
        <small>{LOGO_TAGLINE}</small>
      </span>
    </a>
  );
}
