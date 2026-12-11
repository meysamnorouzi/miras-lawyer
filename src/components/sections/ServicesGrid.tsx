import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";
import { stagger, toFa } from "@/lib/utils";

export function ServicesGrid({ withHeading = true }: { withHeading?: boolean }) {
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
          {services.map((s, i) => (
            <li key={s.slug} className="reveal" style={stagger(i % 4)}>
              <Link
                href={`/services/${s.slug}`}
                className="glow-border card card-hover group flex h-full flex-col rounded-[1.6rem] p-4 sm:p-6"
              >
                <span className="relative grid size-12 place-items-center rounded-2xl bg-linear-to-br from-navy-800 to-navy-700 text-glow shadow-[0_10px_24px_-10px_rgb(15_39_71/0.7)] transition duration-500 group-hover:scale-110 group-hover:rotate-[-6deg] sm:size-14">
                  <Icon name={s.icon} className="size-6 sm:size-7" strokeWidth={1.5} />
                </span>
                <span className="mt-4 block text-[0.95rem] leading-7 font-extrabold text-navy-900 sm:mt-5 sm:text-[1.08rem]">{s.title}</span>
                {s.subtitle && <span className="block text-xs text-sea-500">{s.subtitle}</span>}
                <span className="mt-2 hidden text-sm leading-7 text-navy-900/60 sm:line-clamp-2">{s.summary}</span>
                <span className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-navy-900/45">
                  {s.children.length ? `${toFa(s.children.length)} موضوع` : "مشاوره"}
                  <span className="grid size-8 place-items-center rounded-full bg-ivory text-navy-800 transition duration-500 group-hover:bg-sea-500 group-hover:text-white">
                    <Icon name="arrow" className="size-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li className="reveal" style={stagger(3)}>
            <a
              href="#consult"
              className="on-dark group relative flex h-full min-h-44 flex-col justify-between overflow-hidden rounded-[1.6rem] bg-navy-900 p-4 text-ivory sm:p-6"
            >
              <span className="girih-bg absolute inset-0 opacity-10" />
              <span className="absolute -bottom-10 -left-10 size-36 rounded-full bg-glow/30 blur-2xl transition duration-700 group-hover:scale-150" />
              <Icon name="sparkles" className="relative size-7 text-glow" />
              <span className="relative">
                <span className="block text-[0.95rem] leading-7 font-extrabold sm:text-lg">موضوع شما در فهرست نیست؟</span>
                <span className="mt-1 flex items-center gap-1 text-sm text-glow">
                  بپرسید <Icon name="arrow" className="size-4 transition group-hover:-translate-x-1" />
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
