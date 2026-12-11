import type { Metadata } from "next";
import Link from "next/link";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Stats } from "@/components/sections/Stats";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { services } from "@/content/services";
import { homeFaqs } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "خدمات وکیل میراث",
  description: "فهرست کامل خدمات تخصصی وکیل میراث: انواع ارث، گواهی حصر وراثت، دعاوی بین وراث، مالیات بر ارث، ملک ورثه‌ای، وصیت و امور محجورین.",
  alternates: { canonical: "/services" },
};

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
            <article key={s.slug} className="reveal card glow-border p-6 sm:p-8" style={stagger(i % 2)}>
              <div className="flex items-start gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-navy-800 to-navy-700 text-glow">
                  <Icon name={s.icon} className="size-7" strokeWidth={1.5} />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold">
                    <Link href={`/services/${s.slug}`} className="hover:text-sea-500">
                      {s.title}
                    </Link>
                  </h2>
                  {s.subtitle && <p className="text-sm text-sea-500">{s.subtitle}</p>}
                  <p className="mt-2 text-[0.95rem] leading-8 text-navy-900/62">{s.summary}</p>
                </div>
              </div>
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
                مشاهده خدمت <Icon name="arrow" className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <Stats />
      <FaqSection faqs={homeFaqs.slice(0, 4)} />
      <ConsultSection page="/services" />
    </>
  );
}
