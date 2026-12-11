/**
 * One illustration per service area (1600×900, subject kept inside the
 * centre so it survives 21:9, 16:9, 4:3 and 1:1 crops).
 */
import {
  C,
  archPath,
  donut,
  emblem,
  f,
  figure,
  floor,
  person,
  rad,
  scene,
  scribble,
  sparkle,
  textLines,
} from "./svg.mjs";


/* ── وکیل میراث: shares of the estate ───────────────────────────── */
export function inheritance() {
  const cx = 800;
  const cy = 450;
  const parts = [
    { a0: 0, a1: 180, fill: "url(#pA)", label: 0 },
    { a0: 180, a1: 270, fill: "url(#gGold)", label: 1 },
    { a0: 270, a1: 315, fill: "url(#pC)", label: 2 },
    { a0: 315, a1: 360, fill: "url(#pD)", label: 3 },
  ];
  const defs = `
    <linearGradient id="pA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.teal}"/></linearGradient>
    <linearGradient id="pC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8E9BE0"/><stop offset="1" stop-color="${C.slate}"/></linearGradient>
    <linearGradient id="pD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9FE0DA"/><stop offset="1" stop-color="${C.tealLight}"/></linearGradient>`;
  return scene({
    seed: 101,
    defs,
    glow: { x: 0.5, y: 0.5, rx: 0.26, ry: 0.36, o: 0.24 },
    body: () => {
      let segs = "";
      let links = "";
      let people = "";
      parts.forEach((p, i) => {
        const mid = (p.a0 + p.a1) / 2;
        const off = 16;
        const dx = Math.sin(rad(mid)) * off;
        const dy = -Math.cos(rad(mid)) * off;
        segs += `<g transform="translate(${f(dx)} ${f(dy)})">
          <path d="${donut(cx, cy, 128, 262, p.a0 + 1.2, p.a1 - 1.2)}" fill="${p.fill}" opacity="0.95"/>
          <path d="${donut(cx, cy, 128, 262, p.a0 + 1.2, p.a1 - 1.2)}" fill="none" stroke="${C.ivory}" stroke-opacity="0.35" stroke-width="2"/>
        </g>`;
        const dist = i === 0 ? 420 : 410;
        const ang = i === 0 ? 62 : mid;
        const px = cx + Math.sin(rad(ang)) * dist;
        const py = cy - Math.cos(rad(ang)) * dist * 0.78;
        const sx = cx + Math.sin(rad(ang)) * 280;
        const sy = cy - Math.cos(rad(ang)) * 280;
        links += `<path d="M${f(sx)} ${f(sy)} Q${f((sx + px) / 2)} ${f((sy + py) / 2 - 40)} ${f(px)} ${f(py)}" stroke="${C.cyan}" stroke-width="2.4" stroke-dasharray="3 10" stroke-linecap="round" fill="none" opacity="0.8"/>
          <circle cx="${f(sx)}" cy="${f(sy)}" r="5" fill="${C.ivory}"/>`;
        people += person(px, py, i === 0 ? 44 : 34, { ring: i === 1 ? C.gold : C.ice });
      });
      // orbit rings
      const rings = [300, 330]
        .map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${i ? C.slate : C.tealLight}" stroke-width="${i ? 1 : 1.6}" stroke-dasharray="${i ? "2 12" : "none"}" opacity="${i ? 0.5 : 0.35}"/>`)
        .join("");
      return `
        <circle cx="${cx}" cy="${cy}" r="300" fill="${C.cyan}" opacity="0.12" filter="url(#blur24)"/>
        ${rings}
        <g filter="url(#shadow)">${segs}</g>
        <circle cx="${cx}" cy="${cy}" r="112" fill="${C.navy950}" stroke="${C.tealLight}" stroke-width="2" opacity="0.95"/>
        ${emblem(cx - 46, cy - 50, 1.45, C.ivory, C.cyan)}
        ${links}
        ${people}
        ${sparkle(1150, 200, 14)}${sparkle(430, 690, 10, C.ice)}${sparkle(1210, 720, 8, C.gold)}`;
    },
  });
}

/* ── گواهی حصر وراثت: certificate + electronic issue ────────────── */
export function certificate() {
  return scene({
    seed: 202,
    glow: { x: 0.5, y: 0.48, rx: 0.32, ry: 0.36, o: 0.2 },
    body: (r) => {
      const x = 540;
      const y = 120;
      const w = 500;
      const h = 650;
      let rows = "";
      for (let i = 0; i < 5; i++) {
        const ry = y + 250 + i * 64;
        rows += `<circle cx="${x + w - 70}" cy="${ry}" r="17" fill="${i === 4 ? C.gold : C.tealLight}" opacity="0.9"/>
          <circle cx="${x + w - 70}" cy="${ry - 5}" r="6" fill="${C.ivory}"/>
          <path d="M${x + w - 80} ${ry + 9} Q${x + w - 70} ${ry + 1} ${x + w - 60} ${ry + 9}" stroke="${C.ivory}" stroke-width="3" fill="none"/>
          <rect x="${x + 150 + (i % 2) * 40}" y="${ry - 5}" width="${w - 250 - (i % 2) * 40}" height="9" rx="4.5" fill="${C.navy700}" opacity="0.55"/>
          <path d="M${x + 78} ${ry} l9 9 l17 -19" stroke="${C.teal}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      const rosette = (sx, sy) => {
        let pts = "";
        for (let k = 0; k < 32; k++) {
          const a = (Math.PI * 2 * k) / 32;
          const rr = k % 2 ? 62 : 70;
          pts += `${f(sx + Math.cos(a) * rr)},${f(sy + Math.sin(a) * rr)} `;
        }
        return `<path d="M${sx - 30} ${sy + 40} L${sx - 52} ${sy + 130} L${sx - 26} ${sy + 112} L${sx - 8} ${sy + 138} L${sx} ${sy + 50} Z" fill="#B1904F"/>
          <path d="M${sx + 30} ${sy + 40} L${sx + 52} ${sy + 130} L${sx + 26} ${sy + 112} L${sx + 8} ${sy + 138} L${sx} ${sy + 50} Z" fill="#C9A866"/>
          <polygon points="${pts}" fill="url(#gGold)"/>
          <circle cx="${sx}" cy="${sy}" r="48" fill="none" stroke="#FFF4D6" stroke-width="2" opacity="0.8"/>
          ${emblem(sx - 27, sy - 29, 0.85, "#5B4420", "#8A6A30")}`;
      };
      const px = 1110;
      const py = 330;
      return `
        <g transform="rotate(-4 ${x + w / 2} ${y + h / 2})">
          <rect x="${x - 40}" y="${y + 24}" width="${w}" height="${h}" rx="16" fill="#C9D4E6" opacity="0.25" transform="rotate(-5 ${x + w / 2} ${y + h / 2})"/>
          <g filter="url(#shadow)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="url(#gPaper)"/></g>
          <rect x="${x + 22}" y="${y + 22}" width="${w - 44}" height="${h - 44}" rx="10" fill="none" stroke="${C.sand}" stroke-width="2.4"/>
          <rect x="${x + 30}" y="${y + 30}" width="${w - 60}" height="${h - 60}" rx="8" fill="none" stroke="${C.sand}" stroke-width="1" opacity="0.7"/>
          ${emblem(x + w / 2 - 30, y + 54, 0.95, C.navy, C.teal)}
          <rect x="${x + w / 2 - 120}" y="${y + 140}" width="240" height="16" rx="8" fill="${C.navy}"/>
          <rect x="${x + w / 2 - 80}" y="${y + 172}" width="160" height="8" rx="4" fill="${C.slate}" opacity="0.6"/>
          ${rows}
          <path d="${scribble(x + 260, y + h - 70, 150, r, 7)}" stroke="${C.navy}" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
        ${rosette(x + 40, y + h - 120)}
        <g transform="rotate(7 ${px + 110} ${py + 210})">
          <g filter="url(#shadow)"><rect x="${px}" y="${py}" width="220" height="420" rx="34" fill="#0A1A33" stroke="#2B5A8F" stroke-width="4"/></g>
          <rect x="${px + 14}" y="${py + 16}" width="192" height="388" rx="24" fill="url(#bg)"/>
          <rect x="${px + 80}" y="${py + 26}" width="60" height="8" rx="4" fill="#000" opacity="0.5"/>
          <circle cx="${px + 110}" cy="${py + 170}" r="64" fill="${C.cyan}" opacity="0.25" filter="url(#blur10)"/>
          <circle cx="${px + 110}" cy="${py + 170}" r="50" fill="none" stroke="${C.cyan}" stroke-width="6"/>
          <path d="M${px + 86} ${py + 170} l16 16 l32 -36" stroke="${C.ivory}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="${px + 40}" y="${py + 260}" width="140" height="10" rx="5" fill="${C.ice}" opacity="0.8"/>
          <rect x="${px + 60}" y="${py + 284}" width="100" height="8" rx="4" fill="${C.slate}" opacity="0.7"/>
          <rect x="${px + 40}" y="${py + 330}" width="140" height="34" rx="17" fill="url(#gCyanTeal)"/>
        </g>
        ${sparkle(1080, 250, 12)}${sparkle(470, 180, 9, C.gold)}${sparkle(1340, 760, 10, C.ice)}`;
    },
  });
}

/* ── طبقات تقسیم ارث: three classes of heirs ────────────────────── */
export function classes() {
  const slab = (cx, cy, w, d, tone) => {
    const hh = w * 0.21;
    return `<g>
      <path d="M${cx - w / 2} ${cy} L${cx} ${cy + hh} L${cx} ${cy + hh + d} L${cx - w / 2} ${cy + d} Z" fill="#102B4E"/>
      <path d="M${cx + w / 2} ${cy} L${cx} ${cy + hh} L${cx} ${cy + hh + d} L${cx + w / 2} ${cy + d} Z" fill="#0B2140"/>
      <path d="M${cx - w / 2} ${cy} L${cx} ${cy - hh} L${cx + w / 2} ${cy} L${cx} ${cy + hh} Z" fill="url(#${tone})"/>
      <path d="M${cx - w / 2} ${cy} L${cx} ${cy + hh} L${cx + w / 2} ${cy}" fill="none" stroke="${C.cyan}" stroke-width="2.4" opacity="0.9"/>
      <path d="M${cx - w / 2} ${cy} L${cx} ${cy - hh} L${cx + w / 2} ${cy}" fill="none" stroke="${C.ice}" stroke-width="1.2" opacity="0.5"/>
    </g>`;
  };
  const defs = `
    <linearGradient id="t1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2D6C93"/><stop offset="1" stop-color="#15385F"/></linearGradient>
    <linearGradient id="t2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#265B86"/><stop offset="1" stop-color="#132F52"/></linearGradient>
    <linearGradient id="t3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F4C78"/><stop offset="1" stop-color="#102847"/></linearGradient>
    <linearGradient id="beamV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0.9"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></linearGradient>`;
  return scene({
    seed: 303,
    defs,
    glow: { x: 0.5, y: 0.55, rx: 0.34, ry: 0.32, o: 0.2 },
    body: () => {
      const tiers = [
        { cy: 700, w: 900, n: 6, tone: "t3", h: 50 },
        { cy: 520, w: 660, n: 4, tone: "t2", h: 56 },
        { cy: 345, w: 420, n: 2, tone: "t1", h: 62 },
      ];
      let s = "";
      tiers.forEach((t, ti) => {
        s += slab(800, t.cy, t.w, 26, t.tone);
        // figures standing on the front half of the slab
        for (let i = 0; i < t.n; i++) {
          const u = (i + 0.5) / t.n - 0.5;
          const x = 800 + u * t.w * 0.78;
          const base = t.cy + t.w * 0.21 * (0.55 - Math.abs(u) * 1.1);
          s += `<ellipse cx="${f(x)}" cy="${f(base)}" rx="${t.h * 0.32}" ry="${t.h * 0.08}" fill="${C.cyan}" opacity="0.55" filter="url(#blur4)"/>`;
          s += figure(x, base, t.h, ti === 2 ? C.ivory : ti === 1 ? C.ice : "#8FD3E8", 0.95);
        }
      });
      return `
        <path d="M800 150 V700" stroke="url(#beamV)" stroke-width="3" opacity="0.6"/>
        ${s}
        <circle cx="800" cy="170" r="70" fill="${C.cyan}" opacity="0.25" filter="url(#blur24)"/>
        <circle cx="800" cy="170" r="52" fill="${C.navy950}" stroke="${C.gold}" stroke-width="3"/>
        ${emblem(771, 140, 0.92, C.ivory, C.cyan)}
        ${sparkle(1150, 280, 11)}${sparkle(430, 420, 9, C.ice)}${sparkle(1240, 600, 8, C.gold)}`;
    },
  });
}

/* ── دعاوی بین وراث: torn document + gavel ──────────────────────── */
export function dispute() {
  return scene({
    seed: 404,
    glow: { x: 0.5, y: 0.5, rx: 0.34, ry: 0.34, o: 0.2 },
    body: (r) => {
      const zig = (x0, y0, y1, sign) => {
        let d = "";
        const n = 14;
        for (let i = 0; i <= n; i++) {
          const y = y0 + ((y1 - y0) * i) / n;
          d += ` L${f(x0 + (i % 2 ? 14 : -10) * sign + (r() - 0.5) * 8)} ${f(y)}`;
        }
        return d;
      };
      const half = (side) => {
        const x = side < 0 ? 470 : 800;
        const w = 330;
        const edgeX = side < 0 ? x + w : x;
        const outerX = side < 0 ? x : x + w;
        const d = `M${outerX} 150 L${edgeX} 150 ${zig(edgeX, 150, 690, side)} L${outerX} 690 Z`;
        return `<g transform="rotate(${side * 7} ${x + w / 2} 420) translate(${side * 46} 0)">
          <g filter="url(#shadow)"><path d="${d}" fill="url(#gPaper)"/></g>
          ${textLines(side < 0 ? x + 40 : x + 40, 230, 250, 12, r, { gap: 32, opacity: 0.45 })}
          ${side > 0 ? `<rect x="${x + 110}" y="186" width="180" height="14" rx="7" fill="${C.navy}"/>` : `<rect x="${x + 40}" y="186" width="120" height="14" rx="7" fill="${C.navy}"/>`}
        </g>`;
      };
      // gavel
      const gx = 980;
      const gy = 480;
      const gavel = `<g transform="rotate(-32 ${gx} ${gy})" filter="url(#shadow)">
          <rect x="${gx - 14}" y="${gy}" width="28" height="330" rx="14" fill="url(#gSteel)"/>
          <rect x="${gx - 18}" y="${gy + 290}" width="36" height="46" rx="12" fill="url(#gGold)"/>
          <rect x="${gx - 130}" y="${gy - 66}" width="260" height="104" rx="26" fill="url(#gSteel)"/>
          <rect x="${gx - 150}" y="${gy - 72}" width="40" height="116" rx="12" fill="url(#gGold)"/>
          <rect x="${gx + 110}" y="${gy - 72}" width="40" height="116" rx="12" fill="url(#gGold)"/>
          <rect x="${gx - 22}" y="${gy - 66}" width="44" height="104" fill="${C.cyan}" opacity="0.25"/>
        </g>`;
      const bx = 800;
      const by = 720;
      const block = `<g filter="url(#shadow)">
          <ellipse cx="${bx}" cy="${by + 46}" rx="190" ry="40" fill="#0A1A33"/>
          <rect x="${bx - 190}" y="${by}" width="380" height="46" fill="url(#gSteel)"/>
          <ellipse cx="${bx}" cy="${by}" rx="190" ry="40" fill="#2B5A8F"/>
          <ellipse cx="${bx}" cy="${by}" rx="150" ry="30" fill="none" stroke="${C.gold}" stroke-width="3" opacity="0.8"/>
        </g>`;
      const impact = [0, 1, 2]
        .map((i) => `<ellipse cx="${bx}" cy="${by - 4}" rx="${230 + i * 70}" ry="${48 + i * 16}" fill="none" stroke="${C.cyan}" stroke-width="${2.5 - i * 0.6}" opacity="${0.55 - i * 0.15}"/>`)
        .join("");
      return `${half(-1)}${half(1)}
        <path d="M800 120 V700" stroke="${C.cyan}" stroke-width="2" stroke-dasharray="4 14" opacity="0.55"/>
        ${impact}${block}${gavel}
        ${sparkle(860, 650, 16)}${sparkle(720, 640, 10, C.gold)}${sparkle(400, 180, 9, C.ice)}`;
    },
  });
}

/* ── مالیات بر ارث: receipt, percent and coin columns ───────────── */
export function tax() {
  const coin = (x, y, w = 92) => `<ellipse cx="${x}" cy="${y + 10}" rx="${w / 2}" ry="${w * 0.15}" fill="#9C7A3E"/>
    <rect x="${x - w / 2}" y="${y}" width="${w}" height="10" fill="#B8954F"/>
    <ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w * 0.15}" fill="url(#gGold)"/>
    <ellipse cx="${x}" cy="${y}" rx="${w * 0.34}" ry="${w * 0.1}" fill="none" stroke="#FFF1C9" stroke-width="1.6" opacity="0.7"/>`;
  return scene({
    seed: 505,
    glow: { x: 0.52, y: 0.52, rx: 0.34, ry: 0.32, o: 0.2 },
    body: (r) => {
      const rx = 430;
      const ry = 130;
      const rw = 360;
      const rh = 600;
      let zig = `M${rx} ${ry} H${rx + rw} V${ry + rh}`;
      for (let i = 0; i < 12; i++) zig += ` L${f(rx + rw - (rw / 12) * (i + 0.5))} ${ry + rh + (i % 2 ? 0 : 18)}`;
      zig += ` L${rx} ${ry + rh} Z`;
      let rows = "";
      for (let i = 0; i < 7; i++) {
        const yy = ry + 170 + i * 48;
        rows += `<rect x="${rx + 40}" y="${yy}" width="70" height="9" rx="4.5" fill="${C.navy700}" opacity="0.6"/>
          <rect x="${rx + rw - 40 - (120 + r() * 70)}" y="${yy}" width="${f(120 + r() * 70)}" height="9" rx="4.5" fill="${C.slate}" opacity="0.45"/>`;
      }
      const stacks = [3, 5, 7, 10];
      let coins = "";
      stacks.forEach((n, i) => {
        const x = 930 + i * 120;
        for (let k = 0; k < n; k++) coins += coin(x, 720 - k * 22);
      });
      return `
        <g transform="rotate(-5 ${rx + rw / 2} ${ry + rh / 2})">
          <g filter="url(#shadow)"><path d="${zig}" fill="url(#gPaper)"/></g>
          <rect x="${rx + 40}" y="${ry + 50}" width="160" height="16" rx="8" fill="${C.navy}"/>
          <rect x="${rx + rw - 120}" y="${ry + 46}" width="80" height="24" rx="12" fill="${C.teal}"/>
          <rect x="${rx + 40}" y="${ry + 110}" width="${rw - 80}" height="2" fill="${C.sand}"/>
          ${rows}
          <rect x="${rx + 40}" y="${ry + 520}" width="${rw - 80}" height="2" fill="${C.sand}"/>
          <rect x="${rx + 40}" y="${ry + 540}" width="90" height="16" rx="8" fill="${C.navy}"/>
          <rect x="${rx + rw - 160}" y="${ry + 536}" width="120" height="24" rx="12" fill="${C.teal}"/>
        </g>
        ${floor(1110, 760, 330, 0.3)}
        <g filter="url(#shadow)">${coins}</g>
        <path d="M940 600 C 1040 520 1120 470 1300 300" stroke="${C.cyan}" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 12"/>
        <g transform="translate(1180 180)">
          <circle cx="60" cy="60" r="100" fill="${C.cyan}" opacity="0.18" filter="url(#blur24)"/>
          <circle cx="18" cy="18" r="26" fill="none" stroke="${C.ice}" stroke-width="12"/>
          <circle cx="102" cy="102" r="26" fill="none" stroke="${C.ice}" stroke-width="12"/>
          <path d="M112 8 L8 112" stroke="${C.cyan}" stroke-width="14" stroke-linecap="round"/>
        </g>
        <g transform="translate(250 560)">
          <g filter="url(#shadow)"><rect width="150" height="150" rx="22" fill="#102B4E" stroke="${C.navy600}" stroke-width="3"/></g>
          <rect width="150" height="42" rx="20" fill="${C.teal}"/>
          <rect y="22" width="150" height="20" fill="${C.teal}"/>
          ${[0, 1, 2, 3].map((i) => `<rect x="${22 + (i % 2) * 64}" y="${62 + Math.floor(i / 2) * 40}" width="42" height="24" rx="6" fill="${i === 3 ? C.cyan : C.navy600}" opacity="${i === 3 ? 0.95 : 0.6}"/>`).join("")}
        </g>
        ${sparkle(1300, 470, 12, C.gold)}${sparkle(860, 300, 9)}${sparkle(380, 210, 8, C.ice)}`;
    },
  });
}

/* ── ملک ورثه‌ای: house on a partitioned plot + key ─────────────── */
export function property() {
  return scene({
    seed: 606,
    glow: { x: 0.5, y: 0.5, rx: 0.34, ry: 0.34, o: 0.2 },
    defs: `<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25507F"/><stop offset="1" stop-color="#173A63"/></linearGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F6497"/><stop offset="1" stop-color="#1B3E68"/></linearGradient>`,
    body: () => {
      // plot (perspective trapezoid) split into shares
      const plot = `<path d="M330 780 L1270 780 L1110 560 L490 560 Z" fill="${C.navy}" opacity="0.75"/>
        <path d="M330 780 L1270 780 L1110 560 L490 560 Z" fill="none" stroke="${C.cyan}" stroke-width="2.4"/>
        <path d="M640 780 L695 560 M960 780 L905 560" stroke="${C.gold}" stroke-width="3" stroke-dasharray="10 10"/>
        <path d="M330 780 L640 780 L695 560 L490 560 Z" fill="${C.cyan}" opacity="0.10"/>
        <path d="M960 780 L1270 780 L1110 560 L905 560 Z" fill="${C.gold}" opacity="0.08"/>
        ${[0.25, 0.5, 0.75].map((t) => `<path d="M${f(330 + 160 * t)} ${f(780 - 220 * t)} H${f(1270 - 160 * t)}" stroke="${C.slate}" stroke-width="1" opacity="0.35"/>`).join("")}`;
      const hx = 800;
      const base = 680;
      const house = `<g filter="url(#shadow)">
          <rect x="${hx - 200}" y="${base - 240}" width="400" height="240" fill="url(#wall)"/>
          <path d="M${hx - 236} ${base - 234} L${hx} ${base - 400} L${hx + 236} ${base - 234} Z" fill="url(#roof)"/>
        </g>
        <path d="M${hx - 236} ${base - 234} L${hx} ${base - 400} L${hx + 236} ${base - 234}" fill="none" stroke="${C.cyan}" stroke-width="3"/>
        <rect x="${hx - 200}" y="${base - 240}" width="400" height="240" fill="none" stroke="${C.cyan}" stroke-width="1.6" opacity="0.6"/>
        <path d="${archPath(hx, base, 96, base - 100, base - 168)} Z" fill="${C.cyan}" opacity="0.35" filter="url(#blur10)"/>
        <path d="${archPath(hx, base, 84, base - 96, base - 158)} Z" fill="#9FE6F5"/>
        ${[-1, 1]
          .map(
            (s) => `<path d="${archPath(hx + s * 120, base - 110, 70, base - 160, base - 205)} Z" fill="#9FE6F5" opacity="0.85"/>
            <path d="M${hx + s * 120} ${base - 200} V${base - 110} M${hx + s * 120 - 35} ${base - 150} H${hx + s * 120 + 35}" stroke="#1B3E68" stroke-width="3"/>`,
          )
          .join("")}
        ${emblem(hx - 22, base - 330, 0.7, C.ivory, C.cyan)}`;
      // dimension marks
      const dims = `<g stroke="${C.ice}" stroke-width="1.6" opacity="0.6" fill="none">
          <path d="M${hx - 200} ${base + 30} H${hx + 200} M${hx - 200} ${base + 20} V${base + 40} M${hx + 200} ${base + 20} V${base + 40}"/>
          <path d="M${hx + 290} ${base - 400} V${base} M${hx + 280} ${base - 400} H${hx + 300} M${hx + 280} ${base} H${hx + 300}"/>
        </g>`;
      // key
      const kx = 1170;
      const ky = 460;
      const key = `<g transform="rotate(38 ${kx} ${ky})" filter="url(#shadow)">
          <circle cx="${kx}" cy="${ky}" r="64" fill="url(#gGold)"/>
          <circle cx="${kx}" cy="${ky}" r="34" fill="#0B1E3A"/>
          ${emblem(kx - 18, ky - 20, 0.58, C.gold, C.cyan)}
          <rect x="${kx - 11}" y="${ky + 58}" width="22" height="230" rx="8" fill="url(#gGold)"/>
          <path d="M${kx + 11} ${ky + 210} h34 v22 h-18 v18 h16 v22 h-32" fill="url(#gGold)"/>
        </g>`;
      return `${plot}${house}${dims}${key}
        ${sparkle(1240, 330, 12)}${sparkle(420, 300, 9, C.ice)}${sparkle(560, 760, 8, C.gold)}`;
    },
  });
}

/* ── انواع وصیت: scroll, quill, ink and wax seal ────────────────── */
export function will() {
  return scene({
    seed: 707,
    glow: { x: 0.5, y: 0.5, rx: 0.34, ry: 0.34, o: 0.2 },
    defs: `<linearGradient id="roll" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="0.5" stop-color="#E4DCC4"/><stop offset="1" stop-color="#B9AE90"/></linearGradient>
      <linearGradient id="feather" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${C.ice}"/></linearGradient>`,
    body: (r) => {
      const x = 470;
      const y = 170;
      const w = 600;
      const h = 540;
      let lines = "";
      for (let i = 0; i < 11; i++) {
        const lw = i === 0 ? 220 : 300 + r() * 170;
        lines += `<path d="${scribble(x + w - 70, y + 100 + i * 34, lw, r, i === 0 ? 2 : 3.2)}" stroke="${i === 0 ? C.navy : C.navy700}" stroke-width="${i === 0 ? 5 : 2.6}" fill="none" stroke-linecap="round" opacity="${i === 0 ? 0.95 : 0.7}"/>`;
      }
      const sx = x + 120;
      const sy = y + h - 70;
      const seal = `<g filter="url(#shadow)">
          <path d="M${sx - 26} ${sy + 30} L${sx - 54} ${sy + 132} L${sx - 30} ${sy + 118} L${sx - 12} ${sy + 140} L${sx} ${sy + 40} Z" fill="#2B6E6C"/>
          <path d="M${sx + 26} ${sy + 30} L${sx + 50} ${sy + 128} L${sx + 26} ${sy + 116} L${sx + 10} ${sy + 138} L${sx} ${sy + 40} Z" fill="#245E5C"/>
          <path d="M${sx} ${sy - 64} C${sx + 42} ${sy - 66} ${sx + 70} ${sy - 36} ${sx + 66} ${sy + 4} C${sx + 70} ${sy + 46} ${sx + 34} ${sy + 70} ${sx - 4} ${sy + 64} C${sx - 46} ${sy + 66} ${sx - 70} ${sy + 34} ${sx - 64} ${sy - 4} C${sx - 68} ${sy - 44} ${sx - 38} ${sy - 66} ${sx} ${sy - 64} Z" fill="url(#gSeal)"/>
          <circle cx="${sx}" cy="${sy}" r="44" fill="none" stroke="${C.ivory}" stroke-width="2" opacity="0.5"/>
          ${emblem(sx - 27, sy - 30, 0.85, C.ivory, "#CFEFF7")}
        </g>`;
      // quill
      const qx = 1120;
      const qy = 160;
      const quill = `<g transform="rotate(28 ${qx} ${qy + 240})" filter="url(#shadow)">
          <path d="M${qx} ${qy} C${qx + 90} ${qy + 90} ${qx + 80} ${qy + 300} ${qx + 6} ${qy + 470} C${qx - 70} ${qy + 300} ${qx - 80} ${qy + 110} ${qx} ${qy} Z" fill="url(#feather)"/>
          <path d="M${qx} ${qy + 30} C${qx + 6} ${qy + 200} ${qx + 6} ${qy + 360} ${qx + 6} ${qy + 560}" stroke="${C.slate}" stroke-width="4" fill="none"/>
          ${Array.from({ length: 12 }, (_, i) => `<path d="M${qx + 4} ${qy + 70 + i * 32} l${i % 2 ? 46 : -46} ${-24}" stroke="${C.slate}" stroke-width="1.4" opacity="0.5"/>`).join("")}
          <path d="M${qx + 6} ${qy + 560} l-8 40 l8 -6 l8 6 Z" fill="${C.navy}"/>
        </g>`;
      const ink = `<g filter="url(#shadow)">
          <ellipse cx="1230" cy="760" rx="96" ry="22" fill="#05101F"/>
          <path d="M1140 760 C1130 660 1160 640 1190 630 V600 H1270 V630 C1300 640 1330 660 1320 760 Z" fill="#0E2A4C"/>
          <path d="M1160 700 C1160 660 1180 648 1200 642" stroke="${C.cyan}" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round"/>
          <rect x="1182" y="586" width="96" height="22" rx="8" fill="url(#gGold)"/>
        </g>`;
      return `
        <g transform="rotate(-3 ${x + w / 2} ${y + h / 2})" filter="url(#shadow)">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gPaper)"/>
          <rect x="${x - 20}" y="${y - 36}" width="${w + 40}" height="50" rx="25" fill="url(#roll)"/>
          <rect x="${x - 20}" y="${y + h - 14}" width="${w + 40}" height="50" rx="25" fill="url(#roll)"/>
          <circle cx="${x - 20}" cy="${y - 11}" r="25" fill="#CFC5A8"/><circle cx="${x + w + 20}" cy="${y - 11}" r="25" fill="#CFC5A8"/>
          <circle cx="${x - 20}" cy="${y + h + 11}" r="25" fill="#CFC5A8"/><circle cx="${x + w + 20}" cy="${y + h + 11}" r="25" fill="#CFC5A8"/>
          ${lines}
          <path d="${scribble(x + w - 80, y + h - 70, 170, r, 9)}" stroke="${C.navy}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        </g>
        ${seal}${ink}${quill}
        ${sparkle(1060, 160, 12)}${sparkle(400, 260, 9, C.gold)}${sparkle(1350, 520, 8, C.ice)}`;
    },
  });
}

/* ── اموال محجور: protective shield around a ward ───────────────── */
export function guardian() {
  const shield = (cx, top, w, h) =>
    `M${cx} ${top} C${cx + w * 0.3} ${top + h * 0.08} ${cx + w * 0.42} ${top + h * 0.06} ${cx + w / 2} ${top + h * 0.04} C${cx + w / 2} ${top + h * 0.55} ${cx + w * 0.3} ${top + h * 0.82} ${cx} ${top + h} C${cx - w * 0.3} ${top + h * 0.82} ${cx - w / 2} ${top + h * 0.55} ${cx - w / 2} ${top + h * 0.04} C${cx - w * 0.42} ${top + h * 0.06} ${cx - w * 0.3} ${top + h * 0.08} ${cx} ${top} Z`;
  return scene({
    seed: 808,
    glow: { x: 0.5, y: 0.5, rx: 0.3, ry: 0.36, o: 0.24 },
    defs: `<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A5E91"/><stop offset="1" stop-color="#0F2A4D"/></linearGradient>`,
    body: () => {
      const rings = [330, 380, 430]
        .map((rr, i) => `<circle cx="800" cy="440" r="${rr}" fill="none" stroke="${i === 0 ? C.cyan : C.slate}" stroke-width="${i === 0 ? 2 : 1}" stroke-dasharray="${i === 1 ? "2 12" : i === 2 ? "40 18" : "none"}" opacity="${0.5 - i * 0.12}"/>`)
        .join("");
      const coins = [-1, 0, 1]
        .map((k, i) => `<g transform="translate(${800 + k * 70} ${600 - (i === 1 ? 10 : 0)})">
            <circle r="30" fill="url(#gGold)"/><circle r="21" fill="none" stroke="#FFF1C9" stroke-width="2" opacity="0.7"/></g>`)
        .join("");
      return `
        ${rings}
        <path d="${shield(800, 110, 520, 650)}" fill="${C.cyan}" opacity="0.25" filter="url(#blur24)"/>
        <g filter="url(#shadow)"><path d="${shield(800, 120, 500, 630)}" fill="url(#sh)"/></g>
        <path d="${shield(800, 120, 500, 630)}" fill="none" stroke="${C.gold}" stroke-width="5"/>
        <path d="${shield(800, 150, 430, 570)}" fill="none" stroke="${C.cyan}" stroke-width="1.6" opacity="0.6"/>
        <path d="${archPath(800, 560, 260, 360, 250)}" fill="none" stroke="${C.ice}" stroke-width="3" opacity="0.65"/>
        <ellipse cx="800" cy="560" rx="150" ry="14" fill="${C.cyan}" opacity="0.5" filter="url(#blur4)"/>
        ${figure(752, 560, 190, C.ivory)}
        ${figure(852, 560, 120, C.ice)}
        <path d="M790 440 Q820 420 840 458" stroke="${C.ivory}" stroke-width="12" fill="none" stroke-linecap="round"/>
        ${coins}
        ${sparkle(1100, 220, 12)}${sparkle(480, 640, 9, C.gold)}${sparkle(1160, 680, 8, C.ice)}`;
    },
  });
}

/* ── حکم فوت فرضی: hourglass and the passing of time ────────────── */
export function presumed() {
  return scene({
    seed: 909,
    glow: { x: 0.5, y: 0.5, rx: 0.28, ry: 0.36, o: 0.22 },
    defs: `<linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.ice}" stop-opacity="0.05"/><stop offset="0.35" stop-color="${C.ice}" stop-opacity="0.28"/><stop offset="1" stop-color="${C.ice}" stop-opacity="0.04"/></linearGradient>
      <clipPath id="bulbs"><path d="M680 170 H920 C920 330 820 380 806 450 C820 520 920 570 920 730 H680 C680 570 780 520 794 450 C780 380 680 330 680 170 Z"/></clipPath>`,
    body: (r) => {
      // moon-phase clock ring
      let phases = "";
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * i) / 12 - Math.PI / 2;
        const x = 800 + Math.cos(a) * 390;
        const y = 450 + Math.sin(a) * 340;
        const k = i / 11;
        phases += `<clipPath id="ph${i}"><circle cx="${f(x)}" cy="${f(y)}" r="15"/></clipPath>
          <circle cx="${f(x)}" cy="${f(y)}" r="15" fill="${C.navy700}"/>
          <circle cx="${f(x + (k - 0.5) * 24)}" cy="${f(y)}" r="15" fill="${C.ice}" opacity="${f(0.2 + k * 0.7)}" clip-path="url(#ph${i})"/>
          <circle cx="${f(x)}" cy="${f(y)}" r="15" fill="none" stroke="${C.ice}" stroke-width="1.4" opacity="0.8"/>`;
      }
      let grains = "";
      for (let i = 0; i < 40; i++) grains += `<circle cx="${f(800 + (r() - 0.5) * 6)}" cy="${f(460 + r() * 200)}" r="${f(1 + r() * 1.6)}" fill="${C.gold}" opacity="${f(0.4 + r() * 0.6)}"/>`;
      return `
        <ellipse cx="800" cy="450" rx="390" ry="340" fill="none" stroke="${C.slate}" stroke-width="1.2" stroke-dasharray="3 12" opacity="0.6"/>
        ${phases}
        ${floor(800, 790, 260, 0.35)}
        <g clip-path="url(#bulbs)">
          <rect x="660" y="150" width="280" height="600" fill="#0C2242" opacity="0.8"/>
          <path d="M700 300 C740 360 790 392 800 440 C810 392 860 360 900 300 Z" fill="url(#gGold)"/>
          <path d="M680 730 L920 730 L920 690 C880 640 840 610 800 604 C760 610 720 640 680 690 Z" fill="url(#gGold)"/>
          <rect x="797" y="440" width="6" height="170" fill="${C.gold}" opacity="0.85"/>
          ${grains}
          <rect x="660" y="150" width="280" height="600" fill="url(#glass)"/>
        </g>
        <path d="M680 170 H920 C920 330 820 380 806 450 C820 520 920 570 920 730 H680 C680 570 780 520 794 450 C780 380 680 330 680 170 Z" fill="none" stroke="${C.ice}" stroke-width="3" opacity="0.85"/>
        <g filter="url(#shadow)">
          <rect x="630" y="128" width="340" height="44" rx="14" fill="url(#gSteel)"/>
          <rect x="630" y="728" width="340" height="44" rx="14" fill="url(#gSteel)"/>
          <rect x="640" y="168" width="18" height="564" rx="9" fill="url(#gGold)"/>
          <rect x="942" y="168" width="18" height="564" rx="9" fill="url(#gGold)"/>
        </g>
        <rect x="630" y="128" width="340" height="6" rx="3" fill="${C.cyan}" opacity="0.6"/>
        ${emblem(778, 136, 0.42, C.ivory, C.cyan)}
        ${sparkle(1100, 250, 12)}${sparkle(470, 640, 9, C.gold)}${sparkle(1180, 640, 8, C.ice)}`;
    },
  });
}

/* ── توقیف سهم‌الارث: estate chest locked with chain ────────────── */
export function seizure() {
  return scene({
    seed: 1010,
    glow: { x: 0.5, y: 0.52, rx: 0.32, ry: 0.32, o: 0.22 },
    defs: `<linearGradient id="chest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A5A8C"/><stop offset="1" stop-color="#132F52"/></linearGradient>
      <linearGradient id="lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#336BA2"/><stop offset="1" stop-color="#1B3E68"/></linearGradient>`,
    body: () => {
      const cx = 800;
      const top = 380;
      const chest = `<g filter="url(#shadow)">
          <path d="M${cx - 300} ${top} C${cx - 300} ${top - 170} ${cx + 300} ${top - 170} ${cx + 300} ${top} Z" fill="url(#lid)"/>
          <rect x="${cx - 300}" y="${top}" width="600" height="320" rx="10" fill="url(#chest)"/>
        </g>
        <path d="M${cx - 300} ${top} C${cx - 300} ${top - 170} ${cx + 300} ${top - 170} ${cx + 300} ${top}" fill="none" stroke="${C.gold}" stroke-width="6"/>
        ${[-200, 200].map((dx) => `<rect x="${cx + dx - 18}" y="${top - 120}" width="36" height="440" fill="url(#gGold)" opacity="0.9"/>`).join("")}
        <rect x="${cx - 300}" y="${top - 8}" width="600" height="22" fill="url(#gGold)"/>
        <rect x="${cx - 300}" y="${top + 300}" width="600" height="20" fill="url(#gGold)"/>
        <rect x="${cx - 300}" y="${top}" width="600" height="320" rx="10" fill="none" stroke="${C.cyan}" stroke-width="1.6" opacity="0.5"/>
        <ellipse cx="${cx}" cy="${top + 4}" rx="280" ry="10" fill="${C.gold}" opacity="0.7" filter="url(#blur10)"/>`;
      // chain: alternating links along a diagonal
      const chain = (x0, y0, x1, y1, n) => {
        let s = "";
        const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
        for (let i = 0; i < n; i++) {
          const t = i / (n - 1);
          const x = x0 + (x1 - x0) * t;
          const y = y0 + (y1 - y0) * t;
          s += i % 2
            ? `<rect x="${f(x - 30)}" y="${f(y - 5)}" width="60" height="10" rx="5" fill="#8FA9C9" transform="rotate(${f(ang)} ${f(x)} ${f(y)})"/>`
            : `<ellipse cx="${f(x)}" cy="${f(y)}" rx="34" ry="19" fill="none" stroke="url(#gSteel)" stroke-width="10" transform="rotate(${f(ang)} ${f(x)} ${f(y)})"/>
               <ellipse cx="${f(x)}" cy="${f(y)}" rx="34" ry="19" fill="none" stroke="${C.ice}" stroke-width="2" opacity="0.5" transform="rotate(${f(ang)} ${f(x)} ${f(y)})"/>`;
        }
        return s;
      };
      const lock = `<g filter="url(#shadow)">
          <path d="M${cx - 62} ${top + 150} V${top + 90} C${cx - 62} ${top + 10} ${cx + 62} ${top + 10} ${cx + 62} ${top + 90} V${top + 150}" fill="none" stroke="url(#gSteel)" stroke-width="26"/>
          <rect x="${cx - 110}" y="${top + 140}" width="220" height="190" rx="30" fill="url(#gGold)"/>
          <rect x="${cx - 92}" y="${top + 158}" width="184" height="154" rx="22" fill="none" stroke="#FFF1C9" stroke-width="2" opacity="0.6"/>
          <circle cx="${cx}" cy="${top + 220}" r="22" fill="#3A2A10"/>
          <path d="M${cx - 10} ${top + 230} L${cx + 10} ${top + 230} L${cx + 16} ${top + 290} L${cx - 16} ${top + 290} Z" fill="#3A2A10"/>
        </g>`;
      return `${floor(cx, 720, 380, 0.35)}${chest}
        ${chain(420, 300, 1180, 680, 15)}${chain(1180, 300, 420, 680, 15)}
        ${lock}
        ${sparkle(1170, 220, 12)}${sparkle(440, 230, 9, C.gold)}${sparkle(1240, 720, 8, C.ice)}`;
    },
  });
}

/* ── مهریه: gold coins, ring and jewellery box ──────────────────── */
export function dowry() {
  const bigCoin = (x, y, rr) => `<g filter="url(#shadow)">
      <circle cx="${x}" cy="${y + rr * 0.08}" r="${rr}" fill="#8F6E34"/>
      <circle cx="${x}" cy="${y}" r="${rr}" fill="url(#gGold)"/>
      <circle cx="${x}" cy="${y}" r="${rr * 0.82}" fill="none" stroke="#FFF1C9" stroke-width="${rr * 0.04}" opacity="0.75"/>
      <circle cx="${x}" cy="${y}" r="${rr * 0.74}" fill="none" stroke="#A9844A" stroke-width="${rr * 0.02}" stroke-dasharray="${rr * 0.04} ${rr * 0.05}"/>
      ${emblem(x - rr * 0.42, y - rr * 0.46, rr * 0.0135, "#6E5222", "#8A6A30")}
    </g>`;
  return scene({
    seed: 1111,
    glow: { x: 0.5, y: 0.52, rx: 0.32, ry: 0.32, o: 0.22 },
    defs: `<linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F6F6B"/><stop offset="1" stop-color="#0E3D3B"/></linearGradient>
      <linearGradient id="box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173A63"/><stop offset="1" stop-color="#0B1E3A"/></linearGradient>
      <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.5" stop-color="${C.ice}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>`,
    body: () => {
      const bx = 720;
      const by = 470;
      const box = `<g filter="url(#shadow)">
          <path d="M${bx - 230} ${by - 20} L${bx - 200} ${by - 290} L${bx + 200} ${by - 290} L${bx + 230} ${by - 20} Z" fill="url(#box)"/>
          <path d="M${bx - 200} ${by - 40} L${bx - 178} ${by - 268} L${bx + 178} ${by - 268} L${bx + 200} ${by - 40} Z" fill="url(#velvet)"/>
          <rect x="${bx - 250}" y="${by - 30}" width="500" height="230" rx="18" fill="url(#box)"/>
          <rect x="${bx - 230}" y="${by - 30}" width="460" height="70" rx="14" fill="url(#velvet)"/>
        </g>
        <rect x="${bx - 250}" y="${by + 60}" width="500" height="6" fill="url(#gGold)"/>
        <rect x="${bx - 250}" y="${by - 30}" width="500" height="230" rx="18" fill="none" stroke="${C.gold}" stroke-width="2" opacity="0.6"/>
        <path d="M${bx - 200} ${by - 290} L${bx + 200} ${by - 290}" stroke="${C.gold}" stroke-width="3"/>`;
      const ring = `<ellipse cx="${bx}" cy="${by - 70}" rx="200" ry="120" fill="${C.cyan}" opacity="0.18" filter="url(#blur24)"/>
        <g filter="url(#shadow)">
          <ellipse cx="${bx}" cy="${by - 60}" rx="96" ry="78" fill="none" stroke="url(#gGold)" stroke-width="20"/>
          <ellipse cx="${bx}" cy="${by - 60}" rx="96" ry="78" fill="none" stroke="#FFF1C9" stroke-width="3" opacity="0.6"/>
          <path d="M${bx - 26} ${by - 140} L${bx + 26} ${by - 140} L${bx + 14} ${by - 160} L${bx - 14} ${by - 160} Z" fill="url(#gGold)"/>
          <path d="M${bx - 54} ${by - 210} L${bx - 30} ${by - 238} L${bx + 30} ${by - 238} L${bx + 54} ${by - 210} L${bx} ${by - 150} Z" fill="url(#gem)"/>
          <path d="M${bx - 54} ${by - 210} H${bx + 54} M${bx - 30} ${by - 238} L${bx - 16} ${by - 210} L${bx} ${by - 150} L${bx + 16} ${by - 210} L${bx + 30} ${by - 238} M${bx - 16} ${by - 210} L${bx} ${by - 238} L${bx + 16} ${by - 210}" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity="0.8"/>
        </g>
        ${sparkle(bx + 50, by - 246, 22)}${sparkle(bx - 70, by - 190, 10, C.ice)}`;
      let stack = "";
      for (let k = 0; k < 6; k++)
        stack += `<ellipse cx="1150" cy="${712 - k * 20}" rx="70" ry="20" fill="#9C7A3E"/>
          <rect x="1080" y="${700 - k * 20}" width="140" height="12" fill="#B8954F"/>
          <ellipse cx="1150" cy="${700 - k * 20}" rx="70" ry="20" fill="url(#gGold)"/>`;
      return `${floor(800, 700, 420, 0.32)}${box}${ring}
        <g filter="url(#shadow)">${stack}</g>
        ${bigCoin(1080, 400, 96)}${bigCoin(1240, 520, 78)}${bigCoin(420, 640, 64)}
        ${sparkle(1300, 300, 12)}${sparkle(380, 260, 9, C.gold)}`;
    },
  });
}

/* ── جعل اسناد: document under a magnifier ──────────────────────── */
export function forgery() {
  return scene({
    seed: 1212,
    glow: { x: 0.5, y: 0.5, rx: 0.32, ry: 0.34, o: 0.2 },
    defs: `<clipPath id="lens"><circle cx="930" cy="540" r="150"/></clipPath>
      <radialGradient id="lensG" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${C.ice}" stop-opacity="0.35"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0.05"/></radialGradient>`,
    body: (r) => {
      const x = 460;
      const y = 120;
      const w = 520;
      const h = 660;
      const sig = scribble(x + 380, y + 540, 230, rng2(9), 12);
      const sigBig = `<g transform="translate(930 540) scale(2.1) translate(${-(x + 265)} ${-(y + 540)})">
          <path d="${sig}" stroke="${C.navy}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="${sig}" stroke="#C0392B" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.75" transform="translate(5 4) rotate(2 ${x + 265} ${y + 540})"/>
        </g>`;
      // fingerprint
      let fp = "";
      for (let i = 0; i < 9; i++) fp += `<path d="M${330 - i * 9} ${700} C${330 - i * 9} ${640 - i * 9} ${400 + i * 9} ${640 - i * 9} ${400 + i * 9} ${700}" fill="none" stroke="${C.cyan}" stroke-width="2.2" opacity="${0.5 - i * 0.04}"/>`;
      return `
        <g transform="rotate(-3 ${x + w / 2} ${y + h / 2})">
          <g filter="url(#shadow)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="url(#gPaper)"/></g>
          <rect x="${x + w - 230}" y="${y + 56}" width="190" height="16" rx="8" fill="${C.navy}"/>
          ${textLines(x + 50, y + 120, w - 100, 11, r, { gap: 30, opacity: 0.45 })}
          <path d="${sig}" stroke="${C.navy}" stroke-width="3" fill="none" stroke-linecap="round"/>
          <rect x="${x + 50}" y="${y + 580}" width="200" height="2" fill="${C.sand}"/>
          <circle cx="${x + 400}" cy="${y + 560}" r="46" fill="none" stroke="${C.teal}" stroke-width="3" opacity="0.6"/>
        </g>
        ${fp}
        <g filter="url(#shadow)">
          <circle cx="930" cy="540" r="170" fill="#0B1E3A" opacity="0.2"/>
          <g clip-path="url(#lens)">
            <rect x="760" y="370" width="340" height="340" fill="#FFFDF6"/>
            ${sigBig}
            <rect x="760" y="370" width="340" height="340" fill="url(#lensG)"/>
          </g>
          <circle cx="930" cy="540" r="150" fill="none" stroke="url(#gSteel)" stroke-width="26"/>
          <circle cx="930" cy="540" r="163" fill="none" stroke="${C.gold}" stroke-width="3"/>
          <rect x="1030" y="670" width="44" height="230" rx="18" fill="url(#gSteel)" transform="rotate(-38 1052 680)"/>
          <rect x="1026" y="660" width="52" height="40" rx="10" fill="url(#gGold)" transform="rotate(-38 1052 680)"/>
        </g>
        <path d="M860 450 A110 110 0 0 1 990 420" stroke="#FFFFFF" stroke-width="6" fill="none" opacity="0.5" stroke-linecap="round"/>
        ${sparkle(1170, 300, 12)}${sparkle(420, 200, 9, C.gold)}`;
    },
  });
}

/** small local PRNG helper for repeatable sub-paths */
function rng2(seed) {
  let a = seed;
  return () => {
    a = (a * 9301 + 49297) % 233280;
    return a / 233280;
  };
}
