import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleAside, MobileToc } from "@/components/article/ArticleAside";
import { CaseStudy } from "@/components/article/CaseStudy";
import { MediaBlock } from "@/components/article/MediaBlock";
import { headingsOf, InlineCta, RichBody } from "@/components/article/RichBody";
import { PageSkeleton, ReadingProgress } from "@/components/article/ServiceTemplate";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { TeamSection } from "@/components/sections/TeamSection";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/content/site";
import { getPost, getPosts, getPostSlugs, getRelatedMembers, getTeam } from "@/lib/data";
import { caseStudyFor } from "@/lib/fallback";
import { absoluteUrl, ldId, pageMetadata } from "@/lib/seo";
import { decodeParam, formatDate, stripHtml, toFa } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return (slugs.length ? slugs : ["__none__"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost(decodeParam((await params).slug));
  if (!post) return { title: "مقاله یافت نشد" };
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.modified,
    authors: [post.author],
    section: post.category,
  });
}

export default function PostPage(props: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PostView params={props.params} />
    </Suspense>
  );
}

/** Blog template: same as a service page, minus testimonials. */
async function PostView({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const post = await getPost(decodeParam((await params).slug));
  if (!post) notFound();
  const [{ posts }, members] = await Promise.all([getPosts(1, 6), getRelatedMembers(post.topics)]);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 5);
  const author = (await getTeam()).find((m) => m.name === post.author);

  return (
    <>
      <PageHero title={post.title} lead={post.excerpt} crumbs={[{ label: "بلاگ", href: "/blog" }, { label: post.title }]} eyebrow={post.category} overlap>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ivory/65">
          <span className="flex items-center gap-1.5">
            <Icon name="users" className="size-4 text-glow" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="calendar" className="size-4 text-glow" /> {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="clock" className="size-4 text-glow" /> {toFa(post.minutes)} دقیقه مطالعه
          </span>
        </p>
      </PageHero>

      <div className="container-x relative z-10 -mt-14 sm:-mt-24">
        <div className="reveal-scale">
          <MediaBlock media={{ kind: "image", image: post.cover }} />
        </div>
      </div>

      <ReadingProgress />
      <section className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <article className="article-timeline min-w-0">
          <MobileToc toc={headingsOf(post.body)} />
          <RichBody body={post.body} cta={<InlineCta topic={post.title} />} />
          {author && (
            <Link href={`/team/${author.slug}`} className="group mt-12 flex items-center gap-5 rounded-3xl bg-white p-5 shadow-soft transition hover:shadow-lift sm:p-6">
              <span className="size-20 shrink-0 overflow-hidden rounded-2xl">
                <Avatar member={author} sizes="80px" />
              </span>
              <span className="min-w-0">
                <span className="text-xs text-navy-900/50">نویسنده</span>
                <span className="block text-lg font-extrabold transition group-hover:text-sea-500">{author.name}</span>
                <span className="block text-sm text-sea-500">{author.role}</span>
                <span className="mt-1 line-clamp-2 block text-sm leading-7 text-navy-900/60">{author.bio}</span>
              </span>
            </Link>
          )}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-5 shadow-soft">
            <p className="font-bold">این مقاله را با دیگران به اشتراک بگذارید</p>
            <div className="flex gap-2">
              {[
                { name: "telegram", href: `https://t.me/share/url?url=${encodeURIComponent(`${site.url}/blog/${post.slug}`)}` },
                { name: "whatsapp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${site.url}/blog/${post.slug}`)}` },
                { name: "linkedin", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${site.url}/blog/${post.slug}`)}` },
              ].map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={`اشتراک در ${s.name}`} className="grid size-10 place-items-center rounded-full bg-ivory text-navy-800 transition hover:bg-sea-500 hover:text-white">
                  <Icon name={s.name} className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </article>
        <ArticleAside
          toc={headingsOf(post.body)}
          related={related.map((p) => ({ href: `/blog/${p.slug}`, label: p.title }))}
          relatedTitle="مقالات مرتبط"
        />
      </section>

      <CaseStudy data={caseStudyFor(post.topics[0] ?? "")} />
      <TeamSection members={members} title="وکلای متخصص این موضوع" />
      <FaqSection faqs={post.faqs} title="پرسش‌های متداول این مقاله" className="bg-white" />
      <ConsultSection page={`/blog/${post.slug}`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.modified ?? post.date,
          inLanguage: "fa-IR",
          articleSection: post.category,
          wordCount: wordCount(post),
          author: author
            ? { "@type": "Person", name: author.name, jobTitle: author.role, url: absoluteUrl(`/team/${author.slug}`) }
            : { "@type": "Person", name: post.author },
          image: { "@type": "ImageObject", url: absoluteUrl(post.cover.src), width: post.cover.width, height: post.cover.height },
          publisher: { "@id": ldId.org },
          isPartOf: { "@id": ldId.website },
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
        }}
      />
    </>
  );
}

function wordCount(post: { body: { kind: "html"; html: string } | { kind: "blocks"; blocks: { type: string }[] } }) {
  const text =
    post.body.kind === "html"
      ? stripHtml(post.body.html)
      : JSON.stringify(post.body.blocks).replace(/"[a-z]+":/g, " ");
  return text.split(/\s+/).filter(Boolean).length;
}
