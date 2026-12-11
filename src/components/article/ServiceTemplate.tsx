import Link from "next/link";
import { ArticleAside } from "@/components/article/ArticleAside";
import { CaseStudy } from "@/components/article/CaseStudy";
import { MediaBlock } from "@/components/article/MediaBlock";
import { headingsOf, InlineCta, RichBody } from "@/components/article/RichBody";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import type { ServiceCategory, ServiceChild } from "@/content/services";
import { site } from "@/content/site";
import type { Member, ServiceContent } from "@/lib/types";
import { stagger } from "@/lib/utils";

/**
 * Service page template:
 * title · lead · media · text/image/text/image · testimonials · case study ·
 * related lawyers · FAQ · consultation form
 */
export function ServiceTemplate({
  category,
  child,
  content,
  members,
}: {
  category: ServiceCategory;
  child?: ServiceChild;
  content: ServiceContent;
  members: Member[];
}) {
  const path = child ? `/services/${category.slug}/${child.slug}` : `/services/${category.slug}`;
  const crumbs = child
    ? [{ label: "خدمات", href: "/services" }, { label: category.title, href: `/services/${category.slug}` }, { label: content.title }]
    : [{ label: "خدمات", href: "/services" }, { label: content.title }];

  const related = child
    ? [
        { href: `/services/${category.slug}`, label: `همه موضوعات ${category.title}` },
        ...category.children.map((c) => ({ href: `/services/${category.slug}/${c.slug}`, label: c.title, active: c.slug === child.slug })),
      ]
    : category.children.map((c) => ({ href: `/services/${category.slug}/${c.slug}`, label: c.title }));

  return (
    <>
      <PageHero title={content.title} lead={content.lead} crumbs={crumbs} eyebrow={child ? category.title : (category.subtitle ?? "خدمات وکیل میراث")} overlap>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#consult" className="btn btn-primary min-h-13 px-7">
            مشاوره درباره {child ? "این موضوع" : category.title} <Icon name="arrow" className="size-4" />
          </a>
          <a href={site.phone.href} className="btn btn-ghost min-h-13">
            <Icon name="phone" className="size-4 text-glow" /> <span className="ltr">{site.phone.display}</span>
          </a>
        </div>
      </PageHero>

      <div className="container-x relative z-10 -mt-14 sm:-mt-24">
        <div className="reveal-scale">
          <MediaBlock media={content.media} />
        </div>
      </div>

      <section className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <article className="min-w-0">
          {members[0] && (
            <Link href={`/team/${members[0].slug}`} className="mb-8 flex w-fit items-center gap-3 rounded-full bg-white py-1.5 ps-1.5 pe-5 text-sm shadow-soft transition hover:shadow-lift">
              <span className="size-9 overflow-hidden rounded-full">
                <Avatar member={members[0]} sizes="36px" className="text-[0.6rem] [&_span]:text-xs" />
              </span>
              <span className="leading-5">
                <span className="block text-xs text-navy-900/50">بررسی و تأیید محتوا</span>
                <span className="font-bold">{members[0].name}</span>
              </span>
              <Icon name="check-circle" className="size-4 text-sea-500" />
            </Link>
          )}
          <RichBody body={content.body} cta={<InlineCta topic={content.title} />} />
        </article>
        <ArticleAside toc={headingsOf(content.body)} related={related} relatedTitle={child ? "موضوعات مرتبط" : `موضوعات ${category.title}`} />
      </section>

      {!child && category.children.length > 0 && (
        <section className="container-x pb-10">
          <h2 className="h-section reveal">موضوعات تخصصی {category.title}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {category.children.map((c, i) => (
              <li key={c.slug} className="reveal" style={stagger(i % 3)}>
                <Link
                  href={`/services/${category.slug}/${c.slug}`}
                  className="glow-border group flex items-center justify-between gap-3 rounded-2xl bg-white p-5 shadow-soft transition duration-500 hover:-translate-y-1"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-sea-100 text-sea-500 transition group-hover:bg-sea-500 group-hover:text-white">
                      <Icon name={category.icon} className="size-5" />
                    </span>
                    <span className="font-bold">{c.title}</span>
                  </span>
                  <Icon name="arrow" className="size-4 text-sea-500 transition group-hover:-translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Testimonials compact />
      <CaseStudy data={content.caseStudy} />
      <TeamSection members={members} title={`وکلای متخصص ${category.title}`} />
      <FaqSection faqs={content.faqs} title={`سوالات متداول ${content.title}`} className="bg-white" />
      <ConsultSection
        title={`مشاوره تخصصی ${content.title}`}
        defaultTopic={category.title}
        page={path}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: content.title,
          description: content.lead,
          serviceType: category.title,
          url: `${site.url}${encodeURI(path)}`,
          provider: { "@type": "LegalService", name: site.fullName, url: site.url },
          areaServed: "IR",
        }}
      />
    </>
  );
}

/** Fallback shown while a page streams (unknown slugs / first visit) */
export function PageSkeleton() {
  return (
    <div aria-busy="true">
      <div className="bg-navy-950 pt-36 pb-28">
        <div className="container-x animate-pulse space-y-5">
          <div className="h-4 w-40 rounded-full bg-white/10" />
          <div className="h-12 w-2/3 rounded-2xl bg-white/10" />
          <div className="h-5 w-1/2 rounded-full bg-white/10" />
        </div>
      </div>
      <div className="container-x -mt-14">
        <div className="aspect-[21/9] animate-pulse rounded-[2rem] bg-ivory-300" />
      </div>
      <div className="h-96" />
    </div>
  );
}
