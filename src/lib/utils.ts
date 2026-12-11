export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Persian-safe slug: keeps Persian letters, joins words with "-" */
export function slugify(input: string) {
  return input
    .trim()
    .replace(/[ً-ٰٟـ]/g, "") // harakat + tatweel
    .replace(/[‌\s_]+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

/** Route params may arrive percent-encoded; normalise them. */
export function decodeParam(value: string) {
  try {
    return decodeURIComponent(value).normalize("NFC");
  } catch {
    return value;
  }
}

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
export function toFa(value: number | string) {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[+d]);
}
export function toEnDigits(value: string) {
  return value.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d))).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  ndash: "–",
  mdash: "—",
  laquo: "«",
  raquo: "»",
  zwnj: "‌",
};
export function decodeEntities(input: string) {
  return input.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[code.toLowerCase()] ?? m;
  });
}

export function stripHtml(html: string) {
  return decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

export function truncate(text: string, max = 160) {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

export function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function readingMinutes(text: string) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function initials(name: string) {
  const parts = name.replace(/^(دکتر|مهندس)\s+/, "").split(/\s+/).filter(Boolean);
  return parts.length > 1 ? `${parts[0][0]}.${parts[parts.length - 1][0]}` : (parts[0]?.[0] ?? "");
}

/** Stagger index for .rise / .reveal animations */
export function stagger(i: number) {
  return { "--i": i } as React.CSSProperties;
}
