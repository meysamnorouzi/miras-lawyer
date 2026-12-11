import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bestFeatures } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

/**
 * A process timeline whose track fills with light while you scroll:
 * horizontal on desktop, vertical (along the reading edge) on mobile.
 */
export function BestFeatures() {
  return (
    <section className="section overflow-hidden bg-white">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="تمایز ما" title={bestFeatures.title} lead={bestFeatures.lead} />
        <div className="relative mt-16">
          {/* desktop track */}
          <div className="absolute top-9 right-[12.5%] left-[12.5%] hidden h-0.5 rounded-full bg-navy-900/8 lg:block" aria-hidden="true">
            <div className="fill-x h-full rounded-full bg-linear-to-l from-sea-300 via-glow to-sea-500 shadow-[0_0_14px_rgb(63_193_224/0.7)]" />
          </div>
          {/* mobile track */}
          <div className="absolute top-2 right-[calc(2.25rem-1px)] bottom-2 w-0.5 rounded-full bg-navy-900/8 lg:hidden" aria-hidden="true">
            <div className="fill-y h-full rounded-full bg-linear-to-b from-sea-300 via-glow to-sea-500" />
          </div>

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-5">
            {bestFeatures.items.map((f, i) => (
              <li key={f.title} className="reveal relative flex gap-5 lg:block lg:text-center" style={stagger(i)}>
                <div className="group flex gap-5 lg:mx-auto lg:max-w-xs lg:flex-col lg:items-center lg:gap-0">
                  <span className="reveal-pop relative grid size-[4.5rem] shrink-0 place-items-center rounded-full bg-ivory ring-8 ring-white transition duration-500 group-hover:bg-navy-900">
                    <span className="absolute inset-0 rounded-full border border-dashed border-sea-300 transition duration-1000 group-hover:rotate-180" />
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sea-300/30 opacity-0 group-hover:opacity-100" />
                    <Icon name={f.icon} className="relative size-7 text-sea-500 transition group-hover:text-glow" />
                    <span className="absolute -top-1 -left-1 grid size-7 place-items-center rounded-full bg-navy-800 text-xs font-bold text-ivory">
                      {toFa(i + 1)}
                    </span>
                  </span>
                  <div className="pt-2 lg:pt-0">
                    <p className="font-latin text-xs tracking-[0.3em] text-sea-500/70 uppercase lg:mt-5" aria-hidden="true">
                      Step {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold">{f.title}</h3>
                    <p className="mt-2 text-[0.92rem] leading-8 text-navy-900/62">{f.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
