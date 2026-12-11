import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { getPostSlugs, getTeam } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = (p: string) => `${site.url}${encodeURI(p)}`;
  const [posts, team] = await Promise.all([getPostSlugs(), getTeam()]);
  return [
    { url: u("/"), priority: 1 },
    { url: u("/services"), priority: 0.9 },
    ...services.flatMap((s) => [
      { url: u(`/services/${s.slug}`), priority: 0.9 },
      ...s.children.map((c) => ({ url: u(`/services/${s.slug}/${c.slug}`), priority: 0.8 })),
    ]),
    { url: u("/blog"), priority: 0.7 },
    ...posts.map((slug) => ({ url: u(`/blog/${slug}`), priority: 0.6 })),
    { url: u("/team"), priority: 0.6 },
    ...team.map((m) => ({ url: u(`/team/${m.slug}`), priority: 0.5 })),
    { url: u("/about"), priority: 0.5 },
    { url: u("/contact"), priority: 0.6 },
  ];
}
