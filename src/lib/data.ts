/**
 * Cached data access. WordPress first, local content as fallback.
 *
 * - Cached with `use cache` + tag "wp"; WordPress calls /api/revalidate on
 *   save so edits appear immediately (see wordpress/miras-headless theme).
 * - If WordPress is configured but unreachable, the fallback is cached only
 *   briefly so the real content returns as soon as the CMS is back.
 */
import { cacheLife, cacheTag } from "next/cache";
import { artForText } from "@/content/art";
import { images } from "@/content/images";
import { localPosts } from "@/content/posts";
import { getCategory } from "@/content/services";
import { localTeam } from "@/content/team";
import { buildServiceContent } from "./fallback";
import type { Member, Post, ServiceContent } from "./types";
import { decodeParam, readingMinutes, stripHtml } from "./utils";
import {
  cleanContent,
  extractFaqs,
  wpEnabled,
  wpExcerpt,
  wpGet,
  wpImage,
  wpTitle,
  type WpEntity,
} from "./wordpress";

const EMBED = "author,wp:featuredmedia,wp:term";

function fallbackLife() {
  if (wpEnabled) cacheLife("minutes");
  else cacheLife("max");
}

function mapPost(e: WpEntity): Post {
  const raw = e.content?.rendered ?? "";
  const { html, faqs } = extractFaqs(cleanContent(raw));
  const terms = e._embedded?.["wp:term"]?.flat() ?? [];
  const category = terms.find((t) => t.taxonomy === "category");
  const title = wpTitle(e);
  return {
    slug: decodeParam(e.slug),
    title,
    excerpt: wpExcerpt(e),
    date: e.date,
    modified: e.modified,
    category: category?.name ?? "مقالات",
    // no featured image: use the illustration that matches the subject
    cover: wpImage(e, artForText(`${title} ${category?.name ?? ""}`) ?? images.cover),
    author: e._embedded?.author?.[0]?.name ?? "تیم وکیل میراث",
    body: { kind: "html", html },
    faqs,
    minutes: readingMinutes(stripHtml(raw)),
    topics: terms.filter((t) => t.taxonomy === "post_tag").map((t) => decodeParam(t.slug)),
    source: "wp",
  };
}

export async function getPosts(page = 1, perPage = 9): Promise<{ posts: Post[]; totalPages: number }> {
  "use cache";
  cacheTag("wp", "wp:posts");
  const res = await wpGet<WpEntity[]>("posts", { page, per_page: perPage, _embed: EMBED });
  if (res) {
    cacheLife("hours");
    return { posts: res.data.map(mapPost), totalPages: Math.max(1, res.totalPages) };
  }
  fallbackLife();
  const start = (page - 1) * perPage;
  return {
    posts: localPosts.slice(start, start + perPage),
    totalPages: Math.max(1, Math.ceil(localPosts.length / perPage)),
  };
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag("wp", "wp:posts");
  const res = await wpGet<WpEntity[]>("posts", { slug, _embed: EMBED });
  if (res) {
    cacheLife("hours");
    if (res.data[0]) return mapPost(res.data[0]);
  } else {
    fallbackLife();
  }
  return localPosts.find((p) => p.slug === slug) ?? null;
}

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("wp", "wp:posts");
  const res = await wpGet<{ slug: string }[]>("posts", { per_page: 100, _fields: "slug" });
  if (res) {
    cacheLife("hours");
    return res.data.map((p) => decodeURIComponent(p.slug));
  }
  fallbackLife();
  return localPosts.map((p) => p.slug);
}

/** Every post with the fields the sitemap and llms.txt need. */
export async function getPostIndex(): Promise<Pick<Post, "slug" | "title" | "excerpt" | "date" | "modified" | "cover" | "category">[]> {
  "use cache";
  cacheTag("wp", "wp:posts");
  const res = await wpGet<WpEntity[]>("posts", { per_page: 100, _embed: "wp:featuredmedia,wp:term" });
  if (res) {
    cacheLife("hours");
    return res.data.map(mapPost).map(({ slug, title, excerpt, date, modified, cover, category }) => ({ slug, title, excerpt, date, modified, cover, category }));
  }
  fallbackLife();
  return localPosts;
}

/* ───────────── Team (custom post type "lawyer") ───────────── */

function mapMember(e: WpEntity): Member {
  const meta = (e.meta ?? {}) as Record<string, string>;
  const photo = wpImage(e, images.cover);
  return {
    slug: decodeParam(e.slug),
    name: wpTitle(e),
    role: meta.miras_role || wpExcerpt(e),
    education: meta.miras_education ?? "",
    bio: stripHtml(e.content?.rendered ?? ""),
    specialties: (meta.miras_specialties ?? "")
      .split(/[,،]/)
      .map((s) => s.trim())
      .filter(Boolean),
    photo: photo === images.cover ? undefined : photo,
    source: "wp",
  };
}

export async function getTeam(): Promise<Member[]> {
  "use cache";
  cacheTag("wp", "wp:team");
  const res = await wpGet<WpEntity[]>("lawyers", { per_page: 50, _embed: "wp:featuredmedia", orderby: "menu_order", order: "asc" });
  if (res && res.data.length) {
    cacheLife("hours");
    return res.data.map(mapMember);
  }
  fallbackLife();
  return localTeam;
}

export async function getMember(slug: string): Promise<Member | null> {
  const team = await getTeam();
  return team.find((m) => m.slug === slug) ?? null;
}

export async function getRelatedMembers(topics: string[], limit = 3): Promise<Member[]> {
  const team = await getTeam();
  const related = team.filter((m) => m.specialties.some((s) => topics.includes(s)));
  const rest = team.filter((m) => !related.includes(m));
  return [...related, ...rest].slice(0, Math.max(limit, Math.min(related.length, 4)));
}

/* ───────────── Services (WordPress Pages, matched by slug) ───────────── */

export async function getServiceContent(categorySlug: string, childSlug?: string): Promise<ServiceContent | null> {
  "use cache";
  cacheTag("wp", "wp:pages");
  const category = getCategory(categorySlug);
  if (!category) return null;
  const child = childSlug ? category.children.find((c) => c.slug === childSlug) : undefined;
  if (childSlug && !child) return null;

  const fallback = buildServiceContent(category, child);
  const res = await wpGet<WpEntity[]>("pages", { slug: childSlug ?? categorySlug, _embed: "wp:featuredmedia" });
  if (!res) {
    fallbackLife();
    return fallback;
  }
  cacheLife("hours");
  const page = res.data[0];
  if (!page) return fallback;

  const { html, faqs } = extractFaqs(cleanContent(page.content?.rendered ?? ""));
  return {
    title: wpTitle(page) || fallback.title,
    lead: wpExcerpt(page) || fallback.lead,
    media: { kind: "image", image: wpImage(page, fallback.media.kind === "image" ? fallback.media.image : images.cover) },
    body: html.trim() ? { kind: "html", html } : fallback.body,
    faqs: faqs.length ? faqs : fallback.faqs,
    caseStudy: fallback.caseStudy,
    source: "wp",
  };
}
