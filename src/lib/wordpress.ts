/**
 * Minimal WordPress REST client (core /wp-json/wp/v2 only: no plugins needed).
 * Every call fails soft: on any error it returns null and the caller falls
 * back to local content, so the site never breaks when the CMS is down.
 */
import type { Faq, Img } from "./types";
import { decodeEntities, slugify, stripHtml } from "./utils";

export const WP_URL = (process.env.WORDPRESS_URL ?? "").replace(/\/+$/, "");
export const wpEnabled = WP_URL.length > 0;
const WP_HOST = wpEnabled ? safeHost(WP_URL) : "";

function safeHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

export type WpRendered = { rendered: string };
export type WpMedia = {
  source_url: string;
  alt_text?: string;
  media_details?: { width?: number; height?: number };
};
export type WpEntity = {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: WpRendered;
  excerpt?: WpRendered;
  content?: WpRendered;
  meta?: Record<string, unknown>;
  _embedded?: {
    "wp:featuredmedia"?: WpMedia[];
    "wp:term"?: { name: string; taxonomy: string; slug: string }[][];
    author?: { name: string }[];
  };
};

export type WpResult<T> = { data: T; total: number; totalPages: number };

export async function wpGet<T>(path: string, params: Record<string, string | number | undefined> = {}): Promise<WpResult<T> | null> {
  if (!wpEnabled) return null;
  const url = new URL(`${WP_URL}/wp-json/wp/v2/${path}`);
  for (const [k, v] of Object.entries(params)) if (v !== undefined) url.searchParams.set(k, String(v));
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.warn(`[wordpress] ${res.status} ${url.pathname}${url.search}`);
      return null;
    }
    const data = (await res.json()) as T;
    return {
      data,
      total: Number(res.headers.get("X-WP-Total") ?? 0),
      totalPages: Number(res.headers.get("X-WP-TotalPages") ?? 1),
    };
  } catch (error) {
    console.warn(`[wordpress] request failed ${url.pathname}`, (error as Error).message);
    return null;
  }
}

export function wpTitle(e: WpEntity) {
  return decodeEntities(stripHtml(e.title?.rendered ?? ""));
}

export function wpExcerpt(e: WpEntity) {
  return stripHtml(e.excerpt?.rendered ?? "").replace(/\s*\[…\]\s*$/, "…");
}

export function wpImage(e: WpEntity, fallback: Img): Img {
  const m = e._embedded?.["wp:featuredmedia"]?.[0];
  if (!m?.source_url) return fallback;
  return {
    src: m.source_url,
    alt: m.alt_text || wpTitle(e),
    width: m.media_details?.width ?? 1200,
    height: m.media_details?.height ?? 675,
  };
}

/** Only images served by the WordPress host (or local files) go through next/image. */
export function canOptimize(src: string) {
  if (src.startsWith("/")) return true;
  return WP_HOST !== "" && safeHost(src) === WP_HOST;
}

/**
 * Pull FAQ items out of the content: every core "Details" block
 * (<details><summary>Question</summary>Answer</details>) becomes an FAQ.
 */
export function extractFaqs(html: string): { html: string; faqs: Faq[] } {
  const faqs: Faq[] = [];
  const cleaned = html.replace(
    /<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi,
    (_, q: string, a: string) => {
      faqs.push({ q: stripHtml(q), a: stripHtml(a) });
      return "";
    },
  );
  return { html: cleaned, faqs };
}

/**
 * Make WP content links relative, drop empty paragraphs, give every <h2> an
 * id (for the table of contents) and lazy-load inline media.
 */
export function cleanContent(html: string) {
  let out = html.replace(/<p>\s*(&nbsp;)?\s*<\/p>/g, "");
  const used = new Set<string>();
  out = out.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (m, attrs: string | undefined, inner: string) => {
    if (attrs && /\sid=/.test(attrs)) return m;
    let id = slugify(stripHtml(inner)) || "section";
    while (used.has(id)) id += "-";
    used.add(id);
    return `<h2${attrs ?? ""} id="${id}">${inner}</h2>`;
  });
  out = out.replace(/<(img|iframe)(?![^>]*\sloading=)/gi, '<$1 loading="lazy"');
  if (wpEnabled) {
    const escaped = WP_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`href="${escaped}(/(?!wp-content)[^"]*)"`, "g"), 'href="$1"');
  }
  return out;
}
