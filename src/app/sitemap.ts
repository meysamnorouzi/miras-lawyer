import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { artForService, categoryArt } from "@/content/art";
import { images } from "@/content/images";
import { services } from "@/content/services";
import { getPostIndex, getTeam } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

/**
 * XML sitemap with image entries. Cached (Cache Components) and refreshed
 * when WordPress content changes (tag "wp" via /api/revalidate).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const [posts, team] = await Promise.all([getPostIndex(), getTeam()]);
  const latestPost = posts.reduce((d, p) => ((p.modified ?? p.date) > d ? (p.modified ?? p.date) : d), "2026-01-01T00:00:00");
  const now = new Date();
  const img = (src: string) => [absoluteUrl(src)];

  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1, images: img(images.hero.src) },
    { url: absoluteUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...services.flatMap((s) => [
      {
        url: absoluteUrl(`/services/${s.slug}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
        images: img(categoryArt(s.slug).src),
      },
      ...s.children.map((c) => ({
        url: absoluteUrl(`/services/${s.slug}/${c.slug}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        images: img(artForService(s.slug, c.title).hero.src),
      })),
    ]),
    { url: absoluteUrl("/blog"), lastModified: new Date(latestPost), changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.modified ?? p.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: img(p.cover.src),
    })),
    { url: absoluteUrl("/team"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...team.map((m) => ({
      url: absoluteUrl(`/team/${m.slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.5,
      ...(m.photo ? { images: img(m.photo.src) } : {}),
    })),
    { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "yearly", priority: 0.5, images: img(images.about.src) },
    { url: absoluteUrl("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];
}
