// DitherVeil in the site's own colours. Dots are drawn in the page's text and
// background colours (darker one as ink), and follow the light/dark toggle.
import { useEffect, useState } from 'react';
import DitherVeil from './DitherVeil.jsx';

const toHex = (css) => {
  const m = css.match(/[\d.]+/g);
  if (!m) return '#000000';
  return '#' + m.slice(0, 3).map((v) => Math.round(+v).toString(16).padStart(2, '0')).join('');
};
const luma = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
};

const readColors = () => {
  const cs = getComputedStyle(document.body);
  const a = toHex(cs.backgroundColor);
  const b = toHex(cs.color);
  return luma(a) < luma(b) ? { ink: a, paper: b } : { ink: b, paper: a };
};

// A soft glow in the accent colour fading into the page background, made in
// code so no photo is needed.
const glowImage = (background) => {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 360;
  const g = c.getContext('2d');
  const probe = document.createElement('span');
  probe.style.color = 'var(--accent)';
  document.body.appendChild(probe);
  const accent = getComputedStyle(probe).color;
  probe.remove();
  g.fillStyle = background;
  g.fillRect(0, 0, 640, 360);
  const r = g.createRadialGradient(140, 70, 0, 140, 70, 360);
  r.addColorStop(0, accent);
  r.addColorStop(0.15, accent);
  r.addColorStop(1, background);
  g.fillStyle = r;
  g.fillRect(0, 0, 640, 360);
  return c.toDataURL();
};

// Children (e.g. the plain <img>) show until the effect is ready, and stay
// for visitors without JavaScript.
export default function SiteVeil({ label, className = '', glow = false, src, children, ...props }) {
  const [colors, setColors] = useState(null);

  useEffect(() => {
    // Wait a frame so a theme change has been applied before reading colours.
    const update = () =>
      requestAnimationFrame(() => setColors({ ...readColors(), src: glow ? glowImage(getComputedStyle(document.body).backgroundColor) : src }));
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const media = matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', update);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', update);
    };
  }, [glow, src]);

  return (
    <div
      className={`site-veil ${className}`.trim()}
      role={colors && label ? 'img' : undefined}
      aria-label={colors && label ? label : undefined}
      aria-hidden={colors && !label ? true : undefined}
    >
      {colors ? <DitherVeil src={colors.src} inkColor={colors.ink} paperColor={colors.paper} {...props} /> : children}
    </div>
  );
}
