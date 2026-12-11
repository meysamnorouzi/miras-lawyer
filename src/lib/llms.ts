/**
 * llms.txt (https://llmstxt.org): a plain Markdown map of the site for AI
 * assistants and answer engines; llms-full.txt adds the article texts.
 */
import { cacheLife, cacheTag } from "next/cache";
import { services } from "@/content/services";
import { homeFaqs, site, stats } from "@/content/site";
import { getPost, getPostIndex, getTeam } from "./data";
import { absoluteUrl } from "./seo";
import type { Body } from "./types";
import { stripHtml } from "./utils";

const link = (title: string, path: string, note?: string) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

function bodyText(body: Body) {
  if (body.kind === "html") {
    return stripHtml(body.html.replace(/<\/(p|h2|h3|li)>/gi, "\n").replace(/<h2[^>]*>/gi, "\n## ").replace(/<h3[^>]*>/gi, "\n### ").replace(/<li[^>]*>/gi, "- "))
      .replace(/ *\n */g, "\n");
  }
  return body.blocks
    .map((b) => {
      if (b.type === "text") return [b.heading && `### ${b.heading}`, ...(b.paragraphs ?? []), ...(b.list ?? []).map((l) => `- ${l}`)].filter(Boolean).join("\n\n");
      if (b.type === "quote") return `> ${b.text}`;
      return "";
    })
    .filter(Boolean)
    .join("\n\n");
}

export async function buildLlms(full: boolean): Promise<string> {
  "use cache";
  cacheTag("wp", "wp:posts", "wp:team");
  cacheLife("hours");

  const [posts, team] = await Promise.all([getPostIndex(), getTeam()]);
  const out: string[] = [
    `# ${site.fullName} (${site.latinName})`,
    "",
    `> ${site.description}`,
    "",
    `${site.fullName} یک دپارتمان حقوقی در تهران است که فقط در حوزه ارث، وصیت، انحصار وراثت، تقسیم ترکه، مالیات بر ارث و ملک ورثه‌ای فعالیت می‌کند. مشاوره حضوری، تلفنی و آنلاین (فارسی و انگلیسی) ارائه می‌شود و موکلین مقیم خارج از کشور از طریق وکالت‌نامه کنسولی پذیرفته می‌شوند.`,
    "",
    `- Phone: ${site.phone.href.replace("tel:", "")} · WhatsApp: ${site.whatsapp} · Email: ${site.email}`,
    `- Address: ${site.address}`,
    `- Hours: ${site.hours}`,
    `- Experience: ${stats.map((s) => `${s.value}${s.suffix} ${s.label}`).join(" · ")}`,
    "",
    "## Main pages",
    "",
    link("خانه", "/", "معرفی دپارتمان، خدمات و فرم مشاوره"),
    link("همه خدمات", "/services"),
    link("تیم وکلا", "/team"),
    link("بلاگ حقوقی", "/blog"),
    link("درباره ما", "/about"),
    link("تماس با ما", "/contact"),
    "",
    "## Services",
    "",
  ];

  for (const s of services) {
    out.push(link(s.title, `/services/${s.slug}`, s.summary));
    for (const c of s.children) out.push(`  ${link(c.title, `/services/${s.slug}/${c.slug}`)}`);
  }

  out.push("", "## Articles", "");
  for (const p of posts) out.push(link(p.title, `/blog/${p.slug}`, p.excerpt));

  out.push("", "## Team", "");
  for (const m of team) out.push(link(m.name, `/team/${m.slug}`, m.role));

  out.push("", "## FAQ", "");
  for (const f of homeFaqs) out.push(`**${f.q}**`, "", f.a, "");

  if (full) {
    out.push("", "## Full articles", "");
    for (const p of posts) {
      const post = await getPost(p.slug);
      if (!post) continue;
      out.push(`### ${post.title}`, "", `URL: ${absoluteUrl(`/blog/${post.slug}`)} · ${post.category} · ${post.date.slice(0, 10)}`, "", post.excerpt, "", bodyText(post.body), "");
      for (const f of post.faqs) out.push(`**${f.q}** ${f.a}`, "");
    }
  } else {
    out.push("", "## Optional", "", link("Full text of all articles", "/llms-full.txt"));
  }

  out.push("", "---", "", "The information on this site is general legal information under Iranian law, not legal advice for a specific case.");
  return out.join("\n");
}

export function textResponse(body: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
