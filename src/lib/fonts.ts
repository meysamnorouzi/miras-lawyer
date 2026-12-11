import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Font resolution at build time.
 * Drop the licensed Yekan Bakh webfonts into public/fonts/yekan-bakh/ and
 * they are used automatically; any missing weight falls back to the bundled
 * open-source Vazirmatn (Persian digits). No 404s, only used weights load.
 */
const WEIGHTS: { weight: number; yekan: string[]; vazir: string }[] = [
  { weight: 400, yekan: ["YekanBakh-Regular", "YekanBakhFaNum-Regular"], vazir: "Vazirmatn-FD-NL-Regular" },
  { weight: 500, yekan: ["YekanBakh-Medium", "YekanBakh-SemiBold", "YekanBakhFaNum-SemiBold"], vazir: "Vazirmatn-FD-NL-Medium" },
  { weight: 700, yekan: ["YekanBakh-Bold", "YekanBakhFaNum-Bold"], vazir: "Vazirmatn-FD-NL-Bold" },
  { weight: 800, yekan: ["YekanBakh-ExtraBold", "YekanBakh-Heavy", "YekanBakhFaNum-ExtraBold"], vazir: "Vazirmatn-FD-NL-ExtraBold" },
];

const publicDir = path.join(process.cwd(), "public");

function resolve(w: (typeof WEIGHTS)[number]) {
  for (const name of w.yekan) {
    for (const ext of ["woff2", "woff"] as const) {
      const rel = `/fonts/yekan-bakh/${name}.${ext}`;
      if (existsSync(path.join(publicDir, rel))) return { url: rel, format: ext, yekan: true };
    }
  }
  return { url: `/fonts/vazirmatn/${w.vazir}.woff2`, format: "woff2" as const, yekan: false };
}

const resolved = WEIGHTS.map((w) => ({ ...w, ...resolve(w) }));

export const fontFaceCss = resolved
  .map(
    (f) =>
      `@font-face{font-family:"Miras";src:${f.yekan ? `local("Yekan Bakh"),` : ""}url("${f.url}") format("${f.format}");font-weight:${f.weight};font-style:normal;font-display:swap}`,
  )
  .join("");

/** Preload the two weights used above the fold (body + headings). */
export const fontPreloads = resolved.filter((f) => f.weight === 400 || f.weight === 800).map((f) => f.url);

export const usingYekan = resolved.some((f) => f.yekan);
