import { useEffect, useRef } from 'react';

// Lehron jaisa chalta hua dots ka background (hero ke liye)
export default function WaveCanvas({ color = '199,208,255', className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, t = 0, w, h, dpr;
    let mouseX = 0.5;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onMove = (e) => { mouseX = e.clientX / window.innerWidth; };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cols = w < 700 ? 46 : 90;
      const rows = 22;
      for (let r = 0; r < rows; r++) {
        const d = r / rows;               // 0 = door, 1 = paas
        const scale = 0.35 + d * 0.9;
        const baseY = h * 0.1 + Math.pow(d, 1.4) * h * 0.85;
        for (let c = 0; c <= cols; c++) {
          const u = c / cols - 0.5;
          const x = w / 2 + u * w * (0.9 + d * 0.8);
          const wave =
            Math.sin(c * 0.16 + t + r * 0.35) * 16 +
            Math.cos(c * 0.07 - t * 0.6 + mouseX * 3) * 22 +
            Math.sin(r * 0.5 + t * 0.8) * 8;
          const y = baseY + wave * scale;
          const a = (0.12 + d * 0.6) * (1 - Math.abs(u) * 0.9);
          ctx.fillStyle = `rgba(${color},${a})`;
          ctx.beginPath();
          ctx.arc(x, y, 0.7 + d * 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      t += 0.012;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [color]);

  return <canvas ref={ref} className={`wave-canvas ${className}`} aria-hidden="true" />;
}
