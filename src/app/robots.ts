import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** AI assistants and answer engines that should be able to read and cite the site */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/*?*utm_", "/*?*fbclid", "/*?*gclid"];
  return {
    rules: [
      { userAgent: "*", allow: ["/", "/_next/static/", "/_next/image"], disallow },
      { userAgent: aiCrawlers, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: ["/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
