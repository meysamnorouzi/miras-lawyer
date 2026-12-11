import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/site";
import { stagger } from "@/lib/utils";

export function Testimonials({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-16" : "section bg-white"}>
      <div className="container-x">
        <SectionHeading align={compact ? "start" : "center"} eyebrow="نظرات موکلین" title="آنچه موکلین ما می‌گویند" />
        <ul className="mt-10 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {testimonials.map((t, i) => (
            <li key={t.name} className="reveal w-[85%] shrink-0 snap-center sm:w-auto" style={stagger(i)}>
              <figure className="card card-hover flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#E9B44C]">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Icon key={k} name="star" className="size-4 fill-current" />
                    ))}
                  </div>
                  <Icon name="quote" className="size-9 text-sea-300/40" />
                </div>
                <blockquote className="mt-4 flex-1 text-[0.97rem] leading-8 text-navy-900/80">{t.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-navy-900/8 pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-navy-800 text-sm font-bold text-ivory">
                    {t.name.slice(0, 1)}
                  </span>
                  <span className="text-sm leading-6">
                    <span className="block font-extrabold">{t.name}</span>
                    <span className="text-navy-900/55">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
