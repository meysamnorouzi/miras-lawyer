import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { categoryArt } from "@/content/art";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

/**
 * Bento grid: the flagship service is a large illustrated tile, the rest are
 * compact tiles with a cursor spotlight, and a wide dark tile closes the grid.
 * Cells: lg 4×4 · md 3×5 · mobile 2×7, no gaps left over.
 */
export function ServicesGrid({ withHeading = true }: { withHeading?: boolean }) {
  const [lead, ...rest] = services;
  return (
    <section className="section" id="services">
      <div className="container-x">
        {withHeading && (
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="خدمات تخصصی"
              title={
                <>
                  همه آنچه برای <span className="text-sea-500">حفظ میراث</span> خانواده نیاز دارید
                </>
              }
            />
            <Link href="/services" className="btn btn-outline reveal shrink-0 self-start sm:self-auto">
              مشاهده همه خدمات <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        )}

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {/* Flagship tile */}
          <li className="reveal-scale col-span-2 md:row-span-2">
            <Link
              href={`/services/${lead.slug}`}
              className="group on-dark relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.8rem] bg-navy-950 p-6 text-ivory shadow-lift sm:p-8"
            >
              <div className="bento-art absolute inset-0 -z-10">
                <SmartImage image={categoryArt(lead.slug)} sizes="(max-width: 768px) 100vw, 50vw" className="size-full object-cover opacity-70" />
              </div>
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/70 to-navy-950/10" />
              <span className="mb-auto flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-glow" /> خدمت اصلی دپارتمان
              </span>
              <span className="mt-10 grid size-14 place-items-center rounded-2xl bg-glow/15 text-glow ring-1 ring-glow/30 backdrop-blur-md">
                <Icon name={lead.icon} className="size-7" strokeWidth={1.5} />
              </span>
              <span className="mt-5 block text-2xl font-extrabold sm:text-3xl">{lead.title}</span>
              {lead.subtitle && <span className="mt-1 block text-sm text-glow">{lead.subtitle}</span>}
              <span className="mt-3 block max-w-md text-[0.95rem] leading-8 text-ivory/70">{lead.summary}</span>
              <span className="mt-5 flex flex-wrap gap-2">
                {lead.children.slice(0, 4).map((c) => (
                  <span key={c.slug} className="rounded-full bg-white/8 px-3 py-1 text-xs text-ivory/80 ring-1 ring-white/10">
                    {c.title}
                  </span>
                ))}
                <span className="rounded-full px-2 py-1 text-xs text-glow">+{toFa(lead.children.length - 4)} موضوع دیگر</span>
              </span>
              <span className="absolute bottom-6 left-6 grid size-12 place-items-center rounded-full bg-white text-navy-900 transition duration-500 group-hover:-rotate-45 group-hover:bg-glow sm:bottom-8 sm:left-8">
                <Icon name="arrow" className="size-5" />
              </span>
            </Link>
          </li>

          {rest.map((s, i) => (
            <li key={s.slug} className="reveal-tilt" style={stagger(i % 4)}>
              <Link
                href={`/services/${s.slug}`}
                data-spotlight
                className="glow-border card card-hover group flex h-full flex-col overflow-hidden rounded-[1.6rem] p-4 sm:p-6"
              >
                <span className="spot" />
                <span className="relative flex items-start justify-between">
                  <span className="reveal-pop grid size-12 place-items-center rounded-2xl bg-linear-to-br from-navy-800 to-navy-700 text-glow shadow-[0_10px_24px_-10px_rgb(15_39_71/0.7)] transition duration-500 group-hover:scale-110 group-hover:rotate-[-6deg] sm:size-14">
                    <Icon name={s.icon} className="size-6 sm:size-7" strokeWidth={1.5} />
                  </span>
                  <span className="font-latin text-2xl font-bold text-navy-900/10 transition duration-500 group-hover:text-sea-300/60" aria-hidden="true">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                </span>
                <span className="relative mt-4 block text-[0.95rem] leading-7 font-extrabold text-navy-900 sm:mt-5 sm:text-[1.08rem]">{s.title}</span>
                {s.subtitle && <span className="relative block text-xs text-sea-500">{s.subtitle}</span>}
                <span className="relative mt-2 hidden text-sm leading-7 text-navy-900/60 sm:line-clamp-2">{s.summary}</span>
                <span className="relative mt-auto flex items-center justify-between pt-4 text-xs font-bold text-navy-900/45">
                  {s.children.length ? `${toFa(s.children.length)} موضوع` : "مشاوره"}
                  <span className="grid size-8 place-items-center rounded-full bg-ivory text-navy-800 transition duration-500 group-hover:bg-sea-500 group-hover:text-white">
                    <Icon name="arrow" className="size-4 transition duration-500 group-hover:-translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </li>
          ))}

          {/* Closing CTA tile */}
          <li className="reveal col-span-2 md:col-span-1 lg:col-span-2" style={stagger(2)}>
            <a
              href="#consult"
              data-spotlight
              className="on-dark group relative isolate flex h-full min-h-44 flex-col justify-between gap-6 overflow-hidden rounded-[1.6rem] bg-navy-900 p-5 text-ivory sm:p-7 lg:flex-row lg:items-end"
            >
              <span className="spot spot-strong" />
              <span className="girih-bg absolute inset-0 -z-10 opacity-10" />
              <span className="absolute -bottom-16 -left-10 -z-10 size-48 rounded-full bg-glow/30 blur-3xl transition duration-1000 group-hover:scale-150" />
              <span className="relative">
                <Icon name="sparkles" className="size-7 text-glow" />
                <span className="mt-4 block text-lg leading-8 font-extrabold sm:text-xl">موضوع شما در فهرست نیست؟</span>
                <span className="mt-1 block text-sm leading-7 text-ivory/65">پرونده‌های ارث شبیه هم نیستند؛ شرح ماجرا را بگویید تا مسیر درست را پیشنهاد کنیم.</span>
              </span>
              <span className="relative flex shrink-0 items-center gap-3">
                <span className="btn btn-primary min-h-12 px-6">
                  بپرسید <Icon name="arrow" className="size-4 transition group-hover:-translate-x-1" />
                </span>
                <span className="ltr hidden text-sm font-bold text-ivory/70 sm:inline">{site.phone.display}</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
