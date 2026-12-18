import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Img } from "./types";
import { truncate } from "./utils";

/**
 * Complete metadata for a page. Next.js replaces (not merges) nested objects
 * such as `openGraph`, so every page builds the full set here: title,
 * description, canonical, Open Graph and Twitter card.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
  noindex = false,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** share image: a generated card (/og/*.jpg) or any Img */
  image?: string | Img;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  noindex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const clean = description.replace(/\s+/g, " ").trim();
  // search snippet ≤160 chars; social apps (Telegram, WhatsApp, LinkedIn) show a little more
  const desc = truncate(clean, 158);
  const socialDesc = truncate(clean, 220);
  const img = toOgImage(image, title);
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      locale: site.locale,
      siteName: site.fullName,
      url: path,
      title: socialTitle,
      description: socialDesc,
      images: [img],
      ...(type === "article" ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime, authors, section, tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDesc,
      images: [img.url],
    },
  };
}

/**
 * Share images must be JPEG/PNG at 1200×630: WhatsApp, Facebook and LinkedIn
 * do not reliably show WebP. Local artwork is swapped for its generated card.
 */
function toOgImage(image: string | Img | undefined, title: string) {
  const card = (url: string, alt = title) => ({ url, width: 1200, height: 630, alt, type: "image/jpeg" });
  if (!image) return card("/og.jpg", site.fullName);
  if (typeof image === "string") return card(image);
  const svc = image.src.match(/^\/images\/svc-([a-z]+)\.webp$/);
  if (svc) return card(`/og/${svc[1]}.jpg`);
  if (image.src.startsWith("/images/")) return card("/og/blog.jpg");
  if (/\.webp(\?|$)/i.test(image.src)) return card("/og.jpg", site.fullName);
  return { url: image.src, width: image.width, height: image.height, alt: image.alt || title };
}

/** Absolute URL for JSON-LD and feeds */
export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${encodeURI(path)}`;
}

/** Stable @id references shared by all JSON-LD blocks */
export const ldId = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
};
