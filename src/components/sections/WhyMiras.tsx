import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyMiras } from "@/content/site";
import { cn, stagger, toFa } from "@/lib/utils";

/** Each card has its own tone so the stack reads as distinct layers. */
const tones = [
  { card: "on-dark bg-navy-900 text-ivory", icon: "bg-glow/15 text-glow ring-1 ring-glow/30", text: "text-ivory/70", num: "text-outline" },
  { card: "bg-white text-navy-900 ring-1 ring-navy-900/8", icon: "bg-sea-100 text-sea-500", text: "text-navy-900/65", num: "text-outline-dark" },
  { card: "on-dark bg-linear-to-br from-sea-700 to-sea-500 text-ivory", icon: "bg-white/15 text-white ring-1 ring-white/25", text: "text-ivory/80", num: "text-outline" },
  { card: "bg-ivory-200 text-navy-900 ring-1 ring-navy-900/8", icon: "bg-navy-900 text-glow", text: "text-navy-900/65", num: "text-outline-dark" },
];

export function WhyMiras() {
  const n = whyMiras.items.length;
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="چرا ما" title={whyMiras.title} lead={whyMiras.lead} />
          <div className="reveal mt-8 flex items-center gap-5 rounded-3xl border border-sea-300/40 bg-sea-100/50 p-5" style={stagger(3)}>
            <span className="text-5xl font-extrabold text-sea-500">{toFa(15)}</span>
            <span className="text-sm leading-7 text-navy-900/75">
              سال تجربه متمرکز
              <br />
              <strong className="text-navy-900">فقط در حوزه ارث و ترکه</strong>
            </span>
          </div>
        </div>

        <ul className="stack flex flex-col gap-5 pb-4">
          {whyMiras.items.map((item, i) => {
            const t = tones[i % tones.length];
            const vars = { "--i": i, "--n": n } as React.CSSProperties;
            return (
              <li key={item.title} style={vars}>
                <div
                  data-spotlight
                  className={cn("stack-card relative isolate overflow-hidden rounded-[2rem] p-7 shadow-lift sm:p-9", t.card)}
                  style={vars}
                >
                  <span className="spot" />
                  <span className={cn("pointer-events-none absolute -bottom-8 -left-2 font-latin text-[9rem] leading-none font-bold select-none", t.num)} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex items-center gap-4">
                    <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl", t.icon)}>
                      <Icon name={item.icon} className="size-6" />
                    </span>
                    <h3 className="text-xl font-extrabold sm:text-2xl">{item.title}</h3>
                  </div>
                  <p className={cn("relative mt-4 max-w-md text-[1rem] leading-8", t.text)}>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
