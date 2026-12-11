/**
 * Shared SVG building blocks for the procedural brand artwork.
 * Everything is plain strings so the art renders with sharp/librsvg.
 */

export const C = {
  ink: "#050E1E",
  navy950: "#07142A",
  navy900: "#0B1E3A",
  navy: "#0F2747",
  navy700: "#1B3A66",
  navy600: "#2B5A8F",
  slate: "#6474B8",
  teal: "#3F7F7F",
  tealLight: "#5FB3AE",
  cyan: "#3FC1E0",
  ice: "#BDEFFA",
  ivory: "#F8F7F2",
  sand: "#D9C9A3",
  gold: "#E9C77B",
};

/** Seeded PRNG so every render is identical */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const f = (n) => Math.round(n * 10) / 10;
export const rad = (deg) => (deg * Math.PI) / 180;

/** Persian four-centred arch (محراب) */
export function archPath(cx, baseY, w, springY, apexY) {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const h = springY - apexY;
  return `M${f(l)} ${f(baseY)} L${f(l)} ${f(springY)} C${f(l)} ${f(springY - h * 0.62)} ${f(cx - w * 0.2)} ${f(apexY + h * 0.18)} ${f(cx)} ${f(apexY)} C${f(cx + w * 0.2)} ${f(apexY + h * 0.18)} ${f(r)} ${f(springY - h * 0.62)} ${f(r)} ${f(springY)} L${f(r)} ${f(baseY)}`;
}

export const baseDefs = `
  <filter id="blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
  <filter id="blur4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="blur10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="blur24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>
  <filter id="blur60" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.45"/></filter>
  <linearGradient id="gCyanTeal" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="${C.teal}"/><stop offset="1" stop-color="${C.cyan}"/>
  </linearGradient>
  <linearGradient id="gSand" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F4E7C6"/><stop offset="1" stop-color="${C.sand}"/>
  </linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FBE7B0"/><stop offset="0.5" stop-color="${C.gold}"/><stop offset="1" stop-color="#A9844A"/>
  </linearGradient>
  <linearGradient id="gPaper" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#E9E4D3"/>
  </linearGradient>
  <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#16345C"/><stop offset="0.5" stop-color="#3B6EA6"/><stop offset="1" stop-color="#16345C"/>
  </linearGradient>
  <radialGradient id="gSeal" cx="38%" cy="32%" r="72%">
    <stop offset="0" stop-color="#6FC7C1"/><stop offset="1" stop-color="#1F5656"/>
  </radialGradient>`;

export function particles(r, n, w, h, color = C.cyan, maxR = 2.2, maxO = 0.7) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = r() * w;
    const y = r() * h;
    const rr = 0.4 + r() * maxR;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${color}" opacity="${f((0.1 + r() * maxO) * 100) / 100}"/>`;
  }
  return s;
}

export function vignette(w, h, strength = 0.75) {
  return `<radialGradient id="vig" cx="50%" cy="50%" r="75%">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="${strength}"/>
    </radialGradient>
    <rect width="${w}" height="${h}" fill="url(#vig)"/>`;
}

/** Eight-fold girih star tiling */
export function girih(w, h, size, stroke, opacity, sw = 1.2) {
  let s = `<g fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}">`;
  for (let y = -size; y < h + size; y += size) {
    for (let x = -size; x < w + size; x += size) {
      const cx = x + size / 2;
      const cy = y + size / 2;
      const R = size * 0.42;
      const r2 = R * 0.62;
      const pts = [];
      for (let k = 0; k < 16; k++) {
        const a = (Math.PI / 8) * k - Math.PI / 2;
        const rr = k % 2 === 0 ? R : r2;
        pts.push(`${f(cx + Math.cos(a) * rr)},${f(cy + Math.sin(a) * rr)}`);
      }
      s += `<polygon points="${pts.join(" ")}"/>`;
      s += `<rect x="${f(cx - R * 0.5)}" y="${f(cy - R * 0.5)}" width="${f(R)}" height="${f(R)}" transform="rotate(45 ${f(cx)} ${f(cy)})"/>`;
      s += `<line x1="${f(cx + R)}" y1="${f(cy)}" x2="${f(cx + size - R)}" y2="${f(cy)}"/>`;
      s += `<line x1="${f(cx)}" y1="${f(cy + R)}" x2="${f(cx)}" y2="${f(cy + size - R)}"/>`;
    }
  }
  return s + "</g>";
}

/** The brand emblem (same geometry as src/components/brand/Emblem.tsx) */
export function emblem(x, y, scale, color = C.ivory, accent = C.cyan) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${archPath(32, 58, 40, 28, 4)}" stroke="${color}" stroke-width="2.6"/>
    <path d="M8 58 H56" stroke="${color}" stroke-width="2.6"/>
    <path d="M32 52 V22 M32 40 C27 38 23.5 34.5 22 29 M32 34 C37 32 40.5 28.5 42 23" stroke="${color}" stroke-width="2.4"/>
    <circle cx="32" cy="19" r="3.2" fill="${color}" stroke="none"/>
    <circle cx="21.4" cy="26.6" r="2.6" fill="${color}" stroke="none"/>
    <circle cx="42.6" cy="20.6" r="2.6" fill="${color}" stroke="none"/>
    <path d="M15 49 C25 39 38 34.5 52 35.5 C39 37.5 27.5 42 18.5 51 Z" fill="${accent}" stroke="none"/>
  </g>`;
}

/** A person glyph (head + shoulders) inside a ring */
export function person(x, y, r, { ring = C.ice, fill = C.navy, glow = true, dashed = false, opacity = 1 } = {}) {
  const head = r * 0.3;
  return `<g opacity="${opacity}">
    ${glow ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 1.7)}" fill="${C.cyan}" opacity="0.22" filter="url(#blur10)"/>` : ""}
    <circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${ring}" stroke-width="${f(Math.max(2, r * 0.12))}" ${dashed ? `stroke-dasharray="${f(r * 0.35)} ${f(r * 0.25)}"` : ""}/>
    <circle cx="${f(x)}" cy="${f(y - r * 0.22)}" r="${f(head)}" fill="${ring}"/>
    <path d="M${f(x - r * 0.52)} ${f(y + r * 0.58)} Q${f(x)} ${f(y - r * 0.02)} ${f(x + r * 0.52)} ${f(y + r * 0.58)}" fill="none" stroke="${ring}" stroke-width="${f(Math.max(2, r * 0.16))}" stroke-linecap="round"/>
  </g>`;
}

/** A standing figure (for scenes); h = total height */
export function figure(x, baseY, h, color = C.ice, opacity = 1) {
  const head = h * 0.13;
  return `<g opacity="${opacity}" fill="${color}">
    <circle cx="${f(x)}" cy="${f(baseY - h + head)}" r="${f(head)}"/>
    <path d="M${f(x - h * 0.2)} ${f(baseY)} L${f(x - h * 0.2)} ${f(baseY - h * 0.5)} Q${f(x - h * 0.2)} ${f(baseY - h * 0.7)} ${f(x)} ${f(baseY - h * 0.7)} Q${f(x + h * 0.2)} ${f(baseY - h * 0.7)} ${f(x + h * 0.2)} ${f(baseY - h * 0.5)} L${f(x + h * 0.2)} ${f(baseY)} Z"/>
  </g>`;
}

/** Four-point sparkle */
export function sparkle(x, y, s, color = C.ivory, opacity = 0.9) {
  return `<path d="M${f(x)} ${f(y - s)} Q${f(x + s * 0.14)} ${f(y - s * 0.14)} ${f(x + s)} ${f(y)} Q${f(x + s * 0.14)} ${f(y + s * 0.14)} ${f(x)} ${f(y + s)} Q${f(x - s * 0.14)} ${f(y + s * 0.14)} ${f(x - s)} ${f(y)} Q${f(x - s * 0.14)} ${f(y - s * 0.14)} ${f(x)} ${f(y - s)} Z" fill="${color}" opacity="${opacity}"/>`;
}

/** Donut segment between angles a0..a1 (degrees, 0 = up, clockwise) */
export function donut(cx, cy, r0, r1, a0, a1) {
  const p = (r, a) => [cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))];
  const large = a1 - a0 > 180 ? 1 : 0;
  const [x0, y0] = p(r1, a0);
  const [x1, y1] = p(r1, a1);
  const [x2, y2] = p(r0, a1);
  const [x3, y3] = p(r0, a0);
  return `M${f(x0)} ${f(y0)} A${r1} ${r1} 0 ${large} 1 ${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} A${r0} ${r0} 0 ${large} 0 ${f(x3)} ${f(y3)} Z`;
}

/** Wavy "handwriting" line */
export function scribble(x, y, w, r, amp = 4) {
  let d = `M${f(x)} ${f(y)}`;
  const steps = Math.max(4, Math.round(w / 18));
  for (let i = 1; i <= steps; i++) {
    const xx = x - (w * i) / steps;
    d += ` Q${f(xx + w / steps / 2)} ${f(y + (r() - 0.5) * amp * 2.4)} ${f(xx)} ${f(y + (r() - 0.5) * amp)}`;
  }
  return d;
}

/** Paper lines (RTL: aligned to the right edge) */
export function textLines(x, y, w, n, r, { gap = 26, color = C.slate, opacity = 0.5, h = 6 } = {}) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const lw = w * (0.55 + r() * 0.45) * (i === n - 1 ? 0.6 : 1);
    s += `<rect x="${f(x + w - lw)}" y="${f(y + i * gap)}" width="${f(lw)}" height="${h}" rx="${h / 2}" fill="${color}" opacity="${opacity}"/>`;
  }
  return s;
}

/** Full scene: background, pattern, glow, body, particles, vignette */
export function scene({ W = 1600, H = 900, seed = 1, defs = "", body, glow = { x: 0.5, y: 0.5, rx: 0.3, ry: 0.32, o: 0.2 }, center = "#1A426F", pattern = 0.06, dust = 80 }) {
  const r = rng(seed);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <radialGradient id="bg" cx="50%" cy="46%" r="78%">
      <stop offset="0" stop-color="${center}"/><stop offset="0.55" stop-color="${C.navy900}"/><stop offset="1" stop-color="${C.ink}"/>
    </radialGradient>
    ${defs}
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${girih(W, H, 160, C.slate, pattern)}
  <ellipse cx="${W * glow.x}" cy="${H * glow.y}" rx="${W * glow.rx}" ry="${H * glow.ry}" fill="${C.cyan}" opacity="${glow.o}" filter="url(#blur60)"/>
  ${particles(r, dust, W, H, C.ice, 1.6, 0.5)}
  ${typeof body === "function" ? body(r) : body}
  ${vignette(W, H, 0.62)}
</svg>`;
}

/** Soft floor glow under an object */
export function floor(cx, y, rx, o = 0.3) {
  return `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${f(rx * 0.07)}" fill="${C.cyan}" opacity="${o}" filter="url(#blur24)"/>
  <ellipse cx="${cx}" cy="${y + 4}" rx="${f(rx * 0.8)}" ry="${f(rx * 0.04)}" fill="#000" opacity="0.4" filter="url(#blur10)"/>`;
}
