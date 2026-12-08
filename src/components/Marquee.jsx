import { MARQUEE } from '../data.js';

export default function Marquee() {
  const list = [...MARQUEE, ...MARQUEE];
  return (
    <div className="kw-marquee" aria-hidden="true">
      <div className="kw-track">
        {list.map((k, i) => (
          <span key={i}>{k}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}
