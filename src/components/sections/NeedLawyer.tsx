import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import { images } from "@/content/images";
import { needLawyer } from "@/content/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { stagger } from "@/lib/utils";

export function NeedLawyer() {
  return (
    <section className="on-dark noise section relative isolate overflow-hidden bg-navy-950 text-ivory">
      <div className="girih-bg absolute inset-0 -z-10 opacity-[0.05]" />
      <div className="absolute top-0 left-0 -z-10 size-[30rem] rounded-full bg-glow/15 blur-3xl" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal-scale relative order-2 lg:order-1">
          <div className="absolute -inset-4 rounded-[2.4rem] bg-linear-to-tr from-sea-500/40 to-glow/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/10">
            <SmartImage image={images.family} sizes="(max-width: 1024px) 100vw, 50vw" className="parallax aspect-[4/3] w-full object-cover" />
          </div>
          <div className="glass absolute -bottom-6 right-6 max-w-[15rem] rounded-2xl p-4 shadow-lift sm:right-10">
            <p className="flex items-center gap-2 text-sm font-bold">
              <Icon name="sparkles" className="size-4 text-glow" /> یک وارث جاافتاده
            </p>
            <p className="mt-1 text-xs leading-6 text-ivory/70">کافی است تا تقسیم ترکه با خطر ابطال روبه‌رو شود.</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow reveal">دلیل نیاز به وکیل</p>
          <h2 className="h-section mt-3">
            <SplitWords text={needLawyer.title} />
          </h2>
          <p className="reveal mt-4 leading-[2] text-ivory/70" style={stagger(2)}>
            {needLawyer.lead}
          </p>
          <ul className="mt-8 grid gap-3">
            {needLawyer.items.map((t, i) => (
              <li key={i} className="reveal-side flex gap-3 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/8" style={stagger(i)}>
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sea-500 text-white">
                  <Icon name="check" className="size-3.5" strokeWidth={3} />
                </span>
                <span className="text-[0.95rem] leading-7 text-ivory/85">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
