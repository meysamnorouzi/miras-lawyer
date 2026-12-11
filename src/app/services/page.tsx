import type { Metadata } from "next";
import Link from "next/link";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Stats } from "@/components/sections/Stats";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { categoryArt } from "@/content/art";
import { services } from "@/content/services";
import { homeFaqs } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { stagger, toFa } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "خدمات تخصصی وکیل ارث و میراث",
  description: "فهرست کامل خدمات وکیل میراث: انواع ارث، گواهی حصر وراثت، دعاوی بین وراث، مالیات بر ارث، ملک ورثه‌ای، وصیت‌نامه و امور محجورین.",
  path: "/services",
  image: "/og/services.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="خدمات تخصصی وکیل میراث"
        lead="از تعیین سهم‌الارث تا دعاوی پیچیده میان وراث؛ هر آنچه در مسیر ارث و ترکه نیاز دارید، با یک تیم متخصص."
        crumbs={[{ label: "خدمات" }]}
        eyebrow={`${toFa(services.length)} حوزه تخصصی · ${toFa(services.reduce((n, s) => n + s.children.length, 0))} موضوع`}
      />
      <section className="section">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.slug} className="reveal-tilt card glow-border group overflow-hidden" style={stagger(i % 2)}>
              <Link href={`/services/${s.slug}`} tabIndex={-1} aria-hidden="true" className="img-zoom relative block overflow-hidden">
                <SmartImage
                  image={categoryArt(s.slug)}
                  sizes="(max-width: 768px) 100vw, 40rem"
                  className="aspect-[16/7] w-full object-cover"
                />
                <span className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
                <span className="absolute right-5 bottom-4 grid size-12 place-items-center rounded-2xl bg-white/90 text-sea-500 shadow-lift backdrop-blur transition duration-500 group-hover:rotate-[-6deg] group-hover:bg-sea-500 group-hover:text-white sm:right-7">
                  <Icon name={s.icon} className="size-6" strokeWidth={1.6} />
                </span>
                {s.children.length > 0 && (
                  <span className="absolute bottom-5 left-5 rounded-full bg-navy-950/60 px-3 py-1 text-xs font-bold text-ivory backdrop-blur sm:left-7">
                    {toFa(s.children.length)} موضوع
                  </span>
                )}
              </Link>
              <div className="p-6 sm:p-8">
                <h2 className="text-xl font-extrabold">
                  <Link href={`/services/${s.slug}`} className="hover:text-sea-500">
                    {s.title}
                  </Link>
                </h2>
                {s.subtitle && <p className="text-sm text-sea-500">{s.subtitle}</p>}
                <p className="mt-2 text-[0.95rem] leading-8 text-navy-900/62">{s.summary}</p>
                {s.children.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.children.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/services/${s.slug}/${c.slug}`}
                          className="inline-block rounded-full border border-navy-900/10 bg-ivory px-3.5 py-1.5 text-[0.83rem] text-navy-900/75 transition hover:border-sea-500 hover:bg-sea-500 hover:text-white"
                        >
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <Link href={`/services/${s.slug}`} className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-sea-500">
                  مشاهده خدمت <Icon name="arrow" className="size-4 transition group-hover:-translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Stats />
      <FaqSection faqs={homeFaqs.slice(0, 4)} />
      <ConsultSection page="/services" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "خدمات وکیل میراث",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: absoluteUrl(`/services/${s.slug}`) })),
        }}
      />
    </>
  );
}
