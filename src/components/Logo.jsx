// Client ka asli logo aaye to public/logo.png daalein aur is component ko
// <a href="#home" className="logo"><img src="/logo.png" alt="Laraspro Technology" height="44" /></a> se replace karein.
export default function Logo({ light }) {
  return (
    <a href="#home" className={`logo ${light ? 'light' : ''}`} aria-label="Laraspro Technology home">
      <svg width="40" height="44" viewBox="0 0 40 44" fill="none">
        <path d="M20 2 37 12v20L20 42 3 32V12z" stroke="url(#lg)" strokeWidth="3" />
        <path d="M14 13v18h12" stroke="url(#lg)" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="27" cy="14" r="3" fill="#6E8CFB" />
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="40" y2="44">
            <stop stopColor={light ? '#c7d0ff' : '#3C467B'} />
            <stop offset="1" stopColor="#6E8CFB" />
          </linearGradient>
        </defs>
      </svg>
      <span className="logo-text">
        <strong>LARASPRO</strong>
        <small>TECHNOLOGY</small>
      </span>
    </a>
  );
}
