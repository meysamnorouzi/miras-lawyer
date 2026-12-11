/**
 * Procedural brand artwork for Miras Lawyer Department.
 *
 * Every image on the site is drawn here as SVG and rendered to an optimised
 * WebP with sharp, so the art stays on-brand, light and reproducible.
 *
 *   npm run images            -> writes into public/images
 *
 * Optional: put the original logo artwork at assets/brand/logo-source.png
 * and it will be turned into the video poster.
 */
import sharp from "sharp";
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "public/images");
const C = {
  ink: "#050E1E",
  navy950: "#07142A",
  navy900: "#0B1E3A",
  navy: "#0F2747",
  navy700: "#1B3A66",
  slate: "#6474B8",
  teal: "#3F7F7F",
  tealLight: "#5FB3AE",
  cyan: "#3FC1E0",
  ivory: "#F8F7F2",
  sand: "#D9C9A3",
};

/* ---------- helpers ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;

/** Persian four-centred arch (محراب) */
function archPath(cx, baseY, w, springY, apexY) {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const h = springY - apexY;
  return `M${f(l)} ${f(baseY)} L${f(l)} ${f(springY)} C${f(l)} ${f(springY - h * 0.62)} ${f(cx - w * 0.2)} ${f(apexY + h * 0.18)} ${f(cx)} ${f(apexY)} C${f(cx + w * 0.2)} ${f(apexY + h * 0.18)} ${f(r)} ${f(springY - h * 0.62)} ${f(r)} ${f(springY)} L${f(r)} ${f(baseY)}`;
}

const baseDefs = `
  <filter id="blur4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="blur10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="blur24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>
  <filter id="blur60" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
  <linearGradient id="gCyanTeal" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="${C.teal}"/><stop offset="1" stop-color="${C.cyan}"/>
  </linearGradient>
  <linearGradient id="gSand" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F4E7C6"/><stop offset="1" stop-color="${C.sand}"/>
  </linearGradient>`;

function particles(r, n, w, h, color = C.cyan, maxR = 2.2, maxO = 0.7) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = r() * w;
    const y = r() * h;
    const rad = 0.4 + r() * maxR;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="${color}" opacity="${f((0.1 + r() * maxO) * 100) / 100}"/>`;
  }
  return s;
}

function vignette(w, h, strength = 0.75) {
  return `<radialGradient id="vig" cx="50%" cy="50%" r="75%">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="${strength}"/>
    </radialGradient>
    <rect width="${w}" height="${h}" fill="url(#vig)"/>`;
}

/** Eight-fold girih star tiling */
function girih(w, h, size, stroke, opacity, sw = 1.2) {
  let s = `<g fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}">`;
  for (let y = -size; y < h + size; y += size) {
    for (let x = -size; x < w + size; x += size) {
      const cx = x + size / 2;
      const cy = y + size / 2;
      const R = size * 0.42;
      const r2 = R * 0.62;
      let pts = [];
      for (let k = 0; k < 16; k++) {
        const a = (Math.PI / 8) * k - Math.PI / 2;
        const rad = k % 2 === 0 ? R : r2;
        pts.push(`${f(cx + Math.cos(a) * rad)},${f(cy + Math.sin(a) * rad)}`);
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
function emblem(x, y, scale, color = C.ivory, accent = C.cyan) {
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

/* ---------- 1. Hero: glowing family tree inside a Persian arch ---------- */
function heroTree() {
  const W = 1200;
  const H = 1300;
  const r = rng(7);
  const branches = [];
  const nodes = [];
  function grow(x, y, ang, len, wid, depth) {
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    const bend = (r() - 0.5) * len * 0.35;
    const mx = (x + x2) / 2 + Math.cos(ang + Math.PI / 2) * bend;
    const my = (y + y2) / 2 + Math.sin(ang + Math.PI / 2) * bend;
    branches.push({ d: `M${f(x)} ${f(y)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`, w: wid, depth });
    if (depth >= 6 || len < 26) {
      if (r() > 0.25) nodes.push({ x: x2, y: y2, big: r() > 0.8 });
      return;
    }
    if (depth >= 3 && r() > 0.7) nodes.push({ x: x2, y: y2, big: false });
    const n = depth < 2 ? 2 : r() > 0.55 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = 0.5 + r() * 0.24;
      const a = ang + (i - (n - 1) / 2) * spread * (n === 3 ? 0.9 : 1.15) + (r() - 0.5) * 0.18;
      grow(x2, y2, a, len * (0.7 + r() * 0.1), wid * 0.66, depth + 1);
    }
  }
  const baseX = 600;
  const baseY = 1060;
  grow(baseX, baseY, -Math.PI / 2, 205, 28, 0);
  // roots: heritage below the ground line
  const roots = [];
  for (let i = 0; i < 9; i++) {
    const a = Math.PI / 2 + (i - 4) * 0.28 + (r() - 0.5) * 0.1;
    const len = 90 + r() * 120;
    const x2 = baseX + Math.cos(a) * len * 1.6;
    const y2 = baseY + Math.sin(a) * len * 0.75;
    roots.push(`M${baseX} ${baseY} Q${f(baseX + (x2 - baseX) * 0.3)} ${f(baseY + 40)} ${f(x2)} ${f(y2)}`);
  }

  const branchSvg = (glow) =>
    branches
      .map(
        (b) =>
          `<path d="${b.d}" stroke="${glow ? C.cyan : "url(#gCyanTeal)"}" stroke-width="${f(glow ? b.w * 1.8 : b.w)}" opacity="${glow ? 0.35 : f(1 - b.depth * 0.06)}"/>`,
      )
      .join("");
  const nodeSvg = nodes
    .map((n) => {
      const rad = n.big ? 11 : 4 + r() * 4;
      const ring = n.big
        ? `<circle cx="${f(n.x)}" cy="${f(n.y)}" r="${f(rad + 9)}" fill="none" stroke="${C.ivory}" stroke-width="1.4" opacity="0.55"/>`
        : "";
      return `<circle cx="${f(n.x)}" cy="${f(n.y)}" r="${f(rad * 2.6)}" fill="${C.cyan}" opacity="0.18" filter="url(#blur10)"/>
        <circle cx="${f(n.x)}" cy="${f(n.y)}" r="${f(rad)}" fill="${n.big ? C.ivory : "#BDEFFA"}"/>${ring}`;
    })
    .join("");

  const arches = [0, 1, 2]
    .map((i) => {
      const w = 820 - i * 90;
      return `<path d="${archPath(600, 1180, w, 520 + i * 40, 120 + i * 70)}" fill="none" stroke="${i === 0 ? C.tealLight : C.slate}" stroke-width="${i === 0 ? 2.4 : 1.2}" opacity="${0.55 - i * 0.15}"/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <radialGradient id="bg" cx="50%" cy="55%" r="70%">
      <stop offset="0" stop-color="#173E6B"/><stop offset="0.45" stop-color="${C.navy900}"/><stop offset="1" stop-color="${C.ink}"/>
    </radialGradient>
    <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.cyan}" stop-opacity="0.32"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="archClip"><path d="${archPath(600, 1180, 820, 520, 120)} Z"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${girih(W, H, 150, C.slate, 0.07)}
  <g clip-path="url(#archClip)">
    <rect x="190" y="100" width="820" height="1100" fill="${C.navy}" opacity="0.55"/>
    <ellipse cx="600" cy="560" rx="330" ry="420" fill="${C.cyan}" opacity="0.16" filter="url(#blur60)"/>
    <polygon points="600,90 360,1180 840,1180" fill="url(#ray)" opacity="0.45"/>
    ${particles(r, 160, W, H, "#9FE6F5", 2, 0.6)}
  </g>
  ${arches}
  <g fill="none" stroke-linecap="round">
    <g filter="url(#blur10)">${branchSvg(true)}</g>
    ${branchSvg(false)}
    <g stroke="${C.teal}" stroke-width="5" opacity="0.5">${roots.map((d) => `<path d="${d}"/>`).join("")}</g>
  </g>
  ${nodeSvg}
  <ellipse cx="600" cy="1062" rx="420" ry="26" fill="${C.cyan}" opacity="0.28" filter="url(#blur24)"/>
  <rect x="140" y="1058" width="920" height="2.5" fill="${C.cyan}" opacity="0.7"/>
  <rect x="140" y="1060" width="920" height="140" fill="${C.ink}" opacity="0.45"/>
  ${vignette(W, H, 0.6)}
</svg>`;
}

/* ---------- 2. Department: classical courthouse façade at dusk ---------- */
function department() {
  const W = 1200;
  const H = 900;
  const r = rng(11);
  const cols = 6;
  const left = 230;
  const right = 970;
  const gap = (right - left) / (cols - 1);
  let colSvg = "";
  for (let i = 0; i < cols; i++) {
    const x = left + i * gap;
    colSvg += `<rect x="${f(x - 30)}" y="390" width="60" height="330" fill="url(#col)"/>
      <rect x="${f(x - 30)}" y="390" width="60" height="330" fill="url(#rim)" opacity="0.9"/>
      ${[0, 1, 2, 3].map((k) => `<line x1="${f(x - 18 + k * 12)}" y1="398" x2="${f(x - 18 + k * 12)}" y2="712" stroke="${C.ink}" stroke-width="2" opacity="0.35"/>`).join("")}
      <rect x="${f(x - 40)}" y="374" width="80" height="18" fill="#2A5285"/>
      <rect x="${f(x - 40)}" y="718" width="80" height="16" fill="#1E416D"/>`;
  }
  let steps = "";
  for (let i = 0; i < 5; i++) {
    steps += `<rect x="${150 - i * 30}" y="${734 + i * 26}" width="${900 + i * 60}" height="26" fill="${i % 2 ? "#14315A" : "#18396A"}"/>
      <rect x="${150 - i * 30}" y="${734 + i * 26}" width="${900 + i * 60}" height="2" fill="${C.cyan}" opacity="${0.35 - i * 0.05}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.ink}"/><stop offset="0.6" stop-color="${C.navy900}"/><stop offset="1" stop-color="#16406B"/>
    </linearGradient>
    <linearGradient id="col" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0E2443"/><stop offset="0.55" stop-color="#21497B"/><stop offset="1" stop-color="#2E5D93"/>
    </linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.85" stop-color="${C.cyan}" stop-opacity="0"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0.65"/>
    </linearGradient>
    <linearGradient id="beam" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#BDEFFA" stop-opacity="0.35"/><stop offset="1" stop-color="#BDEFFA" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ped" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2B5A8F"/><stop offset="1" stop-color="#15335C"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  ${particles(r, 90, W, 380, C.ivory, 1.3, 0.55)}
  <circle cx="1010" cy="150" r="70" fill="${C.cyan}" opacity="0.2" filter="url(#blur60)"/>
  <circle cx="1010" cy="150" r="34" fill="#DDF6FB" opacity="0.85"/>
  <ellipse cx="600" cy="560" rx="460" ry="240" fill="${C.cyan}" opacity="0.18" filter="url(#blur60)"/>
  <rect x="210" y="396" width="780" height="330" fill="#0A1A33"/>
  <path d="${archPath(600, 726, 170, 520, 440)} Z" fill="${C.cyan}" opacity="0.3" filter="url(#blur10)"/>
  <path d="${archPath(600, 726, 150, 528, 456)} Z" fill="#9FE6F5" opacity="0.75"/>
  ${colSvg}
  <rect x="170" y="330" width="860" height="46" fill="#1D4374"/>
  <rect x="170" y="330" width="860" height="3" fill="${C.cyan}" opacity="0.6"/>
  <polygon points="150,330 600,170 1050,330" fill="url(#ped)"/>
  <polyline points="150,330 600,170 1050,330" fill="none" stroke="${C.cyan}" stroke-width="3" opacity="0.7"/>
  <polygon points="235,314 600,192 965,314" fill="none" stroke="${C.tealLight}" stroke-width="1.4" opacity="0.5"/>
  ${emblem(560, 232, 1.25, "#CFEFF7", C.cyan)}
  ${steps}
  <polygon points="1200,0 1200,140 380,900 160,900" fill="url(#beam)" opacity="0.5"/>
  <rect y="830" width="${W}" height="70" fill="${C.ink}" opacity="0.55" filter="url(#blur10)"/>
  ${vignette(W, H, 0.7)}
</svg>`;
}

/* ---------- 3. Banner: girih pattern with a light sweep ---------- */
function banner() {
  const W = 1920;
  const H = 720;
  const r = rng(5);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.ink}"/><stop offset="0.5" stop-color="${C.navy}"/><stop offset="1" stop-color="#123B5A"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="360" cy="360" rx="520" ry="300" fill="${C.teal}" opacity="0.45" filter="url(#blur60)"/>
  <ellipse cx="1580" cy="240" rx="420" ry="260" fill="${C.cyan}" opacity="0.2" filter="url(#blur60)"/>
  ${girih(W, H, 180, C.tealLight, 0.16, 1.4)}
  ${particles(r, 120, W, H, "#BDEFFA", 1.8, 0.5)}
  <path d="M0 610 C 480 520 1200 700 1920 560" stroke="${C.cyan}" stroke-width="2" fill="none" opacity="0.5"/>
  <path d="M0 640 C 520 560 1180 730 1920 600" stroke="${C.tealLight}" stroke-width="1" fill="none" opacity="0.35"/>
  ${vignette(W, H, 0.55)}
</svg>`;
}

/* ---------- 4. About: scales of justice and books inside an arch ---------- */
function about() {
  const W = 1200;
  const H = 900;
  const r = rng(21);
  const books = [
    [380, 120, 74, "#1B3A66"],
    [462, 120, 60, "#24507F"],
    [530, 120, 86, "#163256"],
    [624, 120, 54, "#2B5A8F"],
    [686, 120, 70, "#1B3A66"],
    [764, 120, 58, "#20466F"],
  ]
    .map(
      ([x, h, w, c], i) =>
        `<rect x="${x}" y="${770 - h - (i % 2) * 14}" width="${w}" height="${h + (i % 2) * 14}" rx="4" fill="${c}"/>
         <rect x="${x + 8}" y="${790 - h - (i % 2) * 14}" width="${w - 16}" height="3" fill="url(#gSand)" opacity="0.8"/>
         <rect x="${x + 8}" y="${750}" width="${w - 16}" height="3" fill="url(#gSand)" opacity="0.8"/>`,
    )
    .join("");
  const pan = (cx, cy) => `
    <line x1="${cx}" y1="${cy - 150}" x2="${cx - 70}" y2="${cy}" />
    <line x1="${cx}" y1="${cy - 150}" x2="${cx + 70}" y2="${cy}" />
    <path d="M${cx - 86} ${cy} Q${cx} ${cy + 70} ${cx + 86} ${cy} Z" fill="url(#gSand)" stroke="none"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <radialGradient id="bg" cx="50%" cy="40%" r="75%">
      <stop offset="0" stop-color="#1A426F"/><stop offset="0.5" stop-color="${C.navy900}"/><stop offset="1" stop-color="${C.ink}"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${girih(W, H, 140, C.slate, 0.06)}
  <path d="${archPath(600, 900, 640, 380, 60)}" fill="${C.navy}" opacity="0.6"/>
  <path d="${archPath(600, 900, 640, 380, 60)}" fill="none" stroke="${C.tealLight}" stroke-width="2.4" opacity="0.6"/>
  <path d="${archPath(600, 900, 580, 400, 110)}" fill="none" stroke="${C.slate}" stroke-width="1.2" opacity="0.4"/>
  <ellipse cx="600" cy="330" rx="250" ry="200" fill="${C.cyan}" opacity="0.22" filter="url(#blur60)"/>
  ${particles(r, 80, W, H, "#BDEFFA", 1.6, 0.5)}
  <g stroke="url(#gSand)" stroke-width="5" fill="none" stroke-linecap="round">
    <line x1="600" y1="200" x2="600" y2="640"/>
    <path d="M380 250 Q600 205 820 250"/>
    <circle cx="600" cy="186" r="14" fill="url(#gSand)"/>
    <path d="M520 650 H680 L650 620 H550 Z" fill="url(#gSand)"/>
  </g>
  <g stroke="#E9D9B1" stroke-width="2" fill="none">${pan(380, 400)}${pan(820, 400)}</g>
  <rect x="320" y="768" width="560" height="10" rx="3" fill="#0A1A33"/>
  ${books}
  <ellipse cx="600" cy="780" rx="360" ry="16" fill="${C.cyan}" opacity="0.25" filter="url(#blur24)"/>
  ${vignette(W, H, 0.65)}
</svg>`;
}

/* ---------- 5. Contact: night city map with a glowing pin ---------- */
function contact() {
  const W = 1200;
  const H = 900;
  const r = rng(33);
  let streets = "";
  for (let i = 0; i < 26; i++) {
    const y = i * 38 + (r() - 0.5) * 16;
    streets += `<path d="M-20 ${f(y)} C 300 ${f(y + (r() - 0.5) * 60)} 900 ${f(y + (r() - 0.5) * 60)} 1220 ${f(y + (r() - 0.5) * 30)}" stroke="${C.slate}" stroke-width="${r() > 0.85 ? 3 : 1}" opacity="${r() > 0.85 ? 0.45 : 0.22}"/>`;
  }
  for (let i = 0; i < 34; i++) {
    const x = i * 38 + (r() - 0.5) * 16;
    streets += `<path d="M${f(x)} -20 C ${f(x + (r() - 0.5) * 60)} 300 ${f(x + (r() - 0.5) * 60)} 600 ${f(x + (r() - 0.5) * 30)} 920" stroke="${C.slate}" stroke-width="${r() > 0.88 ? 3 : 1}" opacity="${r() > 0.88 ? 0.45 : 0.2}"/>`;
  }
  let blocks = "";
  for (let i = 0; i < 70; i++) {
    blocks += `<rect x="${f(r() * W)}" y="${f(r() * H)}" width="${f(14 + r() * 26)}" height="${f(10 + r() * 20)}" fill="${C.navy700}" opacity="${f(0.25 + r() * 0.35)}"/>`;
  }
  const px = 640;
  const py = 430;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <radialGradient id="bg" cx="55%" cy="48%" r="70%">
      <stop offset="0" stop-color="#173E6B"/><stop offset="0.55" stop-color="${C.navy900}"/><stop offset="1" stop-color="${C.ink}"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${blocks}
  <g fill="none">${streets}</g>
  <path d="M-20 760 C 220 650 420 820 640 700 S 1020 600 1220 680" stroke="${C.teal}" stroke-width="26" fill="none" opacity="0.5"/>
  <path d="M160 820 C 300 640 460 560 ${px} ${py + 70}" stroke="${C.cyan}" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round" fill="none" opacity="0.9"/>
  ${[180, 120, 70].map((rad, i) => `<circle cx="${px}" cy="${py + 70}" r="${rad}" fill="none" stroke="${C.cyan}" stroke-width="${1 + i}" opacity="${0.18 + i * 0.15}"/>`).join("")}
  <ellipse cx="${px}" cy="${py + 72}" rx="44" ry="12" fill="${C.cyan}" opacity="0.6" filter="url(#blur10)"/>
  <circle cx="${px}" cy="${py - 30}" r="90" fill="${C.cyan}" opacity="0.28" filter="url(#blur24)"/>
  <path d="M${px} ${py + 70} C ${px - 20} ${py + 20} ${px - 62} ${py - 4} ${px - 62} ${py - 44} A62 62 0 1 1 ${px + 62} ${py - 44} C ${px + 62} ${py - 4} ${px + 20} ${py + 20} ${px} ${py + 70} Z" fill="url(#gCyanTeal)"/>
  <circle cx="${px}" cy="${py - 44}" r="26" fill="${C.ivory}"/>
  ${emblem(px - 17, py - 62, 0.53, C.navy, C.teal)}
  ${particles(r, 60, W, H, "#BDEFFA", 1.4, 0.5)}
  ${vignette(W, H, 0.7)}
</svg>`;
}

/* ---------- 6. International: dotted globe with connection arcs ---------- */
function international() {
  const W = 1100;
  const H = 1100;
  const r = rng(77);
  const cx = 550;
  const cy = 550;
  const R = 400;
  const rotY = (-52 * Math.PI) / 180;
  const tilt = 0.32;
  const blobs = [
    [50, 12, 13], [44, 25, 9], [8, 20, 20], [-12, 26, 15], [-26, 25, 9], [24, 12, 12], [27, 45, 11], [33, 54, 8],
    [45, 68, 15], [62, 60, 16], [62, 95, 22], [21, 79, 9], [35, 104, 16], [15, 103, 7], [-24, 134, 12], [58, 128, 14],
    [48, -100, 18], [60, -110, 14], [-10, -58, 15],
  ];
  const land = (lat, lon) =>
    blobs.some(([a, b, rad]) => Math.hypot(lat - a, (lon - b) * Math.cos((lat * Math.PI) / 180)) < rad + (r() - 0.5) * 4);
  const sph = (lat, lon) => {
    const la = (lat * Math.PI) / 180;
    const lo = (lon * Math.PI) / 180 + rotY;
    const x = Math.cos(la) * Math.sin(lo);
    const y0 = Math.sin(la);
    const z0 = Math.cos(la) * Math.cos(lo);
    const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
    const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
    return [cx + R * x, cy - R * y, z];
  };
  let dots = "";
  for (let lat = -78; lat <= 82; lat += 3) {
    const step = 3 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
    for (let lon = -180; lon < 180; lon += step) {
      const [x, y, z] = sph(lat, lon);
      if (z < 0.02) continue;
      const isLand = land(lat, lon);
      dots += `<circle cx="${f(x)}" cy="${f(y)}" r="${isLand ? f(2 + z * 1.7) : 1.1}" fill="${isLand ? "#9FE6F5" : C.slate}" opacity="${f(isLand ? 0.3 + z * 0.65 : 0.1 + z * 0.14)}"/>`;
    }
  }
  const proj = (lat, lon) => sph(lat, lon);
  const tehran = proj(35.7, 51.4);
  const cities = [proj(51.5, -0.1), proj(48.8, 2.3), proj(25.2, 55.3), proj(41, 29), proj(52.5, 13.4), proj(59.3, 18), proj(-33.9, 18.4), proj(28.6, 77.2), proj(55.7, 37.6)].filter((p) => p[2] > 0.1);
  const arcs = cities
    .map(([x, y]) => {
      const mx = (x + tehran[0]) / 2;
      const my = (y + tehran[1]) / 2 - Math.hypot(x - tehran[0], y - tehran[1]) * 0.45;
      return `<path d="M${f(tehran[0])} ${f(tehran[1])} Q${f(mx)} ${f(my)} ${f(x)} ${f(y)}" />
        <circle cx="${f(x)}" cy="${f(y)}" r="6" fill="${C.ivory}" stroke="none"/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <radialGradient id="bg" cx="50%" cy="50%" r="70%">
      <stop offset="0" stop-color="#173E6B"/><stop offset="0.5" stop-color="${C.navy900}"/><stop offset="1" stop-color="${C.ink}"/>
    </radialGradient>
    <radialGradient id="globe" cx="40%" cy="35%" r="75%">
      <stop offset="0" stop-color="#1E4D80"/><stop offset="1" stop-color="${C.navy950}"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${particles(r, 90, W, H, C.ivory, 1.3, 0.45)}
  <circle cx="${cx}" cy="${cy}" r="${R + 40}" fill="${C.cyan}" opacity="0.2" filter="url(#blur60)"/>
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#globe)"/>
  <g fill="none" stroke="${C.slate}" stroke-width="1" opacity="0.25">
    ${[-60, -30, 0, 30, 60].map((lat) => { const y = cy - R * Math.sin((lat * Math.PI) / 180); const rx = R * Math.cos((lat * Math.PI) / 180); return `<ellipse cx="${cx}" cy="${f(y)}" rx="${f(rx)}" ry="${f(rx * 0.12)}"/>`; }).join("")}
    ${[0.2, 0.5, 0.8].map((k) => `<ellipse cx="${cx}" cy="${cy}" rx="${f(R * k)}" ry="${R}"/>`).join("")}
  </g>
  ${dots}
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.cyan}" stroke-width="2" opacity="0.6"/>
  <g fill="none" stroke="${C.cyan}" stroke-width="2.4" stroke-linecap="round" opacity="0.9">${arcs}</g>
  <circle cx="${f(tehran[0])}" cy="${f(tehran[1])}" r="30" fill="${C.cyan}" opacity="0.45" filter="url(#blur10)"/>
  <circle cx="${f(tehran[0])}" cy="${f(tehran[1])}" r="10" fill="${C.ivory}"/>
  <circle cx="${f(tehran[0])}" cy="${f(tehran[1])}" r="20" fill="none" stroke="${C.ivory}" stroke-width="2" opacity="0.6"/>
  ${vignette(W, H, 0.6)}
</svg>`;
}

/* ---------- 7. Family: genealogy chart (for service pages) ---------- */
function family() {
  const W = 1200;
  const H = 800;
  const r = rng(99);
  const rows = [[600], [400, 800], [250, 450, 650, 820, 960], [180, 300, 420, 560, 700, 860, 1000, 1090]];
  const ys = [150, 330, 510, 680];
  let lines = "";
  let nodes = "";
  rows.forEach((row, i) => {
    row.forEach((x) => {
      if (i > 0) {
        const parents = rows[i - 1];
        const p = parents.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
        const midY = (ys[i - 1] + ys[i]) / 2;
        lines += `<path d="M${p} ${ys[i - 1]} V${midY} H${x} V${ys[i]}"/>`;
      }
      const big = i < 2;
      nodes += `<circle cx="${x}" cy="${ys[i]}" r="${big ? 40 : 26}" fill="${C.cyan}" opacity="0.25" filter="url(#blur10)"/>
        <circle cx="${x}" cy="${ys[i]}" r="${big ? 24 : 15}" fill="${C.navy}" stroke="${big ? C.ivory : "#9FE6F5"}" stroke-width="3"/>
        <circle cx="${x}" cy="${ys[i] - (big ? 6 : 4)}" r="${big ? 7 : 4.5}" fill="${big ? C.ivory : "#9FE6F5"}"/>
        <path d="M${x - (big ? 12 : 8)} ${ys[i] + (big ? 13 : 8)} Q${x} ${ys[i] + (big ? 1 : 0)} ${x + (big ? 12 : 8)} ${ys[i] + (big ? 13 : 8)}" fill="none" stroke="${big ? C.ivory : "#9FE6F5"}" stroke-width="3"/>`;
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <radialGradient id="bg" cx="50%" cy="40%" r="75%">
      <stop offset="0" stop-color="#173E6B"/><stop offset="0.6" stop-color="${C.navy900}"/><stop offset="1" stop-color="${C.ink}"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${girih(W, H, 160, C.slate, 0.07)}
  ${particles(r, 70, W, H, "#BDEFFA", 1.4, 0.5)}
  <g fill="none" stroke="${C.cyan}" stroke-width="8" opacity="0.25" filter="url(#blur4)">${lines}</g>
  <g fill="none" stroke="url(#gCyanTeal)" stroke-width="2.4">${lines}</g>
  ${nodes}
  ${vignette(W, H, 0.6)}
</svg>`;
}

/* ---------- 8. Documents: will, certificate and wax seal ---------- */
function documents() {
  const W = 1200;
  const H = 800;
  const r = rng(55);
  const paper = (x, y, rot, w, h, op = 1) => {
    let lines = "";
    for (let i = 0; i < 9; i++) {
      const lw = w - 80 - (i % 3) * 40 - r() * 30;
      lines += `<rect x="${f(x + w - 40 - lw)}" y="${f(y + 90 + i * 30)}" width="${f(lw)}" height="5" rx="2.5" fill="${C.slate}" opacity="0.45"/>`;
    }
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" opacity="${op}">
      <rect x="${x + 10}" y="${y + 14}" width="${w}" height="${h}" rx="10" fill="#000" opacity="0.35" filter="url(#blur10)"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.ivory}"/>
      <rect x="${x + w - 40 - 160}" y="${y + 44}" width="160" height="12" rx="6" fill="${C.navy}"/>
      ${lines}
    </g>`;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <radialGradient id="bg" cx="50%" cy="45%" r="75%">
      <stop offset="0" stop-color="#1A426F"/><stop offset="0.6" stop-color="${C.navy900}"/><stop offset="1" stop-color="${C.ink}"/>
    </radialGradient>
    <radialGradient id="seal" cx="40%" cy="35%" r="70%">
      <stop offset="0" stop-color="#5FB3AE"/><stop offset="1" stop-color="#1F5656"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${girih(W, H, 150, C.slate, 0.06)}
  <ellipse cx="600" cy="420" rx="420" ry="260" fill="${C.cyan}" opacity="0.16" filter="url(#blur60)"/>
  ${paper(250, 150, -9, 420, 520, 0.85)}
  ${paper(500, 120, 6, 440, 540)}
  <circle cx="840" cy="590" r="80" fill="#000" opacity="0.35" filter="url(#blur10)"/>
  <circle cx="830" cy="575" r="78" fill="url(#seal)"/>
  <circle cx="830" cy="575" r="60" fill="none" stroke="${C.ivory}" stroke-width="2" opacity="0.5"/>
  ${emblem(800, 543, 0.95, C.ivory, "#CFEFF7")}
  <g transform="rotate(-38 420 600)">
    <rect x="200" y="590" width="440" height="22" rx="11" fill="#13325A"/>
    <rect x="200" y="590" width="440" height="6" rx="3" fill="${C.cyan}" opacity="0.5"/>
    <polygon points="640,590 700,601 640,612" fill="url(#gSand)"/>
    <rect x="250" y="588" width="40" height="26" rx="4" fill="url(#gSand)"/>
  </g>
  ${particles(r, 50, W, H, "#BDEFFA", 1.3, 0.45)}
  ${vignette(W, H, 0.6)}
</svg>`;
}

/* ---------- 9. Cover: default cover for posts/services ---------- */
function cover() {
  const W = 1200;
  const H = 675;
  const r = rng(3);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${baseDefs}
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.ink}"/><stop offset="0.6" stop-color="${C.navy}"/><stop offset="1" stop-color="#14425A"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${girih(W, H, 150, C.tealLight, 0.12)}
  <circle cx="600" cy="330" r="220" fill="${C.cyan}" opacity="0.22" filter="url(#blur60)"/>
  <path d="${archPath(600, 560, 300, 300, 100)}" fill="${C.navy}" stroke="${C.tealLight}" stroke-width="2" opacity="0.9"/>
  ${emblem(520, 230, 2.5, C.ivory, C.cyan)}
  ${particles(r, 70, W, H, "#BDEFFA", 1.5, 0.5)}
  ${vignette(W, H, 0.6)}
</svg>`;
}

/* ---------- render ---------- */
async function render(name, svg, width, quality = 78) {
  const file = path.join(OUT, `${name}.webp`);
  const img = sharp(Buffer.from(svg), { density: 96 }).resize({ width, withoutEnlargement: true });
  const buf = await img.webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
  await writeFile(file, buf);
  console.log(`${name}.webp`.padEnd(26), `${(buf.length / 1024).toFixed(1)} KB`);
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await render("hero-tree", heroTree(), 1200);
  await render("department", department(), 1200);
  await render("banner", banner(), 1920, 72);
  await render("about", about(), 1200);
  await render("contact", contact(), 1200);
  await render("international", international(), 1000);
  await render("family", family(), 1200);
  await render("documents", documents(), 1200);
  await render("cover", cover(), 1200);

  // Video poster from the original logo artwork (brightened, cropped to 16:9)
  const src = path.join(root, "assets/brand/logo-source.png");
  if (await exists(src)) {
    const buf = await sharp(src)
      .flatten({ background: "#000" })
      .extract({ left: 0, top: 80, width: 1536, height: 864 })
      .modulate({ brightness: 1.9, saturation: 1.15 })
      .linear(1.15, 0)
      .resize({ width: 1280 })
      .webp({ quality: 80, effort: 6 })
      .toBuffer();
    await writeFile(path.join(OUT, "video-poster.webp"), buf);
    console.log("video-poster.webp".padEnd(26), `${(buf.length / 1024).toFixed(1)} KB`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
