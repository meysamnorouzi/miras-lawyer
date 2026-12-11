import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site, stats, testimonials } from "@/content/site";
import { cn, stagger, toFa } from "@/lib/utils";

function Stars({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-0.5 text-gold", className)}>
      {Array.from({ length: 5 }).map((_, k) => (
        <Icon key={k} name="star" className="size-4 fill-current" />
      ))}
    </div>
  );
}

function Quote({ t, dark = false }: { t: (typeof testimonials)[number]; dark?: boolean }) {
  return (
    <figure
      data-spotlight
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 shadow-lift transition duration-500 sm:p-7 lg:p-6",
        dark ? "on-dark bg-navy-900 text-ivory" : "bg-white ring-1 ring-navy-900/6",
      )}
    >
      <span className="spot" />
      <Icon name="quote" className={cn("absolute -top-2 -left-2 size-24 rotate-180", dark ? "text-white/5" : "text-sea-300/15")} />
      <Stars className="relative" />
      <blockquote className={cn("relative mt-4 flex-1 text-[0.98rem] leading-8", dark ? "text-ivory/85" : "text-navy-900/80")}>{t.text}</blockquote>
      <figcaption className={cn("relative mt-6 flex items-center gap-3 border-t pt-5", dark ? "border-white/10" : "border-navy-900/8")}>
        <span className={cn("grid size-11 place-items-center rounded-full text-sm font-bold", dark ? "bg-glow/15 text-glow" : "bg-navy-800 text-ivory")}>
          {t.name.slice(0, 1)}
        </span>
        <span className="text-sm leading-6">
          <span className="block font-extrabold">{t.name}</span>
          <span className={dark ? "text-ivory/55" : "text-navy-900/55"}>{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="py-16">
        <div className="container-x">
          <SectionHeading eyebrow="نظرات موکلین" title="آنچه موکلین ما می‌گویند" />
          <ul className="rail mt-10 sm:grid-cols-3 sm:gap-4">
            {testimonials.map((t, i) => (
              <li key={t.name} className="reveal-tilt" style={stagger(i)}>
                <Quote t={t} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  const satisfaction = stats.find((s) => s.suffix === "٪");
  return (
    <section className="section relative overflow-hidden bg-white">
      <div className="absolute top-1/2 left-1/4 -z-0 size-[32rem] -translate-y-1/2 rounded-full bg-sea-100/70 blur-3xl" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-12">
        <div>
          <SectionHeading eyebrow="نظرات موکلین" title="آنچه موکلین ما می‌گویند" lead="اعتماد خانواده‌ها، ارزشمندترین سرمایه ماست." />
          {satisfaction && (
            <div className="reveal mt-8 flex items-center gap-5" style={stagger(3)}>
              <span className="text-6xl font-extrabold text-navy-900">
                {toFa(satisfaction.value)}
                <span className="text-sea-500">{satisfaction.suffix}</span>
              </span>
              <span>
                <Stars />
                <span className="mt-1 block text-sm text-navy-900/60">{satisfaction.label}</span>
              </span>
            </div>
          )}
          <a href={site.whatsapp} target="_blank" rel="noopener" data-magnetic className="btn btn-dark reveal mt-8" style={stagger(4)}>
            <Icon name="whatsapp" className="size-5 text-[#4ade80]" /> تجربه خود را بگویید
          </a>
        </div>

        <ul className="fan rail sm:grid-cols-3 sm:gap-4 lg:gap-5 lg:pb-10">
          {testimonials.map((t, i) => (
            <li key={t.name} className="relative">
              <div className="reveal-tilt h-full" style={stagger(i)}>
                <Quote t={t} dark={i === 1} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
