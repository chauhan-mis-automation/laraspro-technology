// Client ka naya LarasPro logo. Dark background par white version apne aap lagta hai.
export default function Logo({ light }) {
  return (
    <a href="#home" className={`logo ${light ? 'light' : ''}`} aria-label="LarasPro — A Unit of SaralPro Technologies Pvt. Ltd. — home">
      <img
        className="logo-img"
        src={light ? '/images/logo-laraspro-white.png' : '/images/logo-laraspro.png'}
        alt="LarasPro — A Unit of SaralPro Technologies Pvt. Ltd."
        width="551"
        height="108"
      />
    </a>
  );
}
