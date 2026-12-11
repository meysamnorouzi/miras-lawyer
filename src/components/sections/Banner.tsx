import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { images } from "@/content/images";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { stagger } from "@/lib/utils";

/** Full-width brand banner with a scrolling ticker of services. */
export function Banner() {
  const names = services.flatMap((s) => [s.title, ...s.children.slice(0, 2).map((c) => c.title)]);
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy-950 text-ivory">
      <Image
        src={images.banner.src}
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="parallax -z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-l from-navy-950/90 via-navy-950/60 to-navy-950/30" />
      <p
        className="text-outline scroll-x pointer-events-none absolute top-4 right-0 -z-10 font-latin text-[8rem] leading-none font-bold whitespace-nowrap select-none sm:text-[13rem]"
        aria-hidden="true"
      >
        Miras · Heritage · Trust · Miras
      </p>

      <div className="container-x flex flex-col items-start gap-8 py-20 sm:py-28 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow reveal">وکیل میراث</p>
          <h2 className="mt-4 text-3xl leading-[1.45] font-extrabold sm:text-5xl sm:leading-[1.35]">
            <SplitWords text="میراث شما،" /> <span className="reveal inline-block" style={stagger(2)}>
              <span className="text-gradient">امانت ماست.</span>
            </span>
          </h2>
          <p className="reveal mt-4 text-lg leading-9 text-ivory/70" style={stagger(2)}>
            آنچه یک عمر برای خانواده ساخته شده، نباید در اختلاف و بی‌خبری از دست برود.
          </p>
        </div>
        <div className="reveal flex flex-wrap gap-3" style={stagger(3)}>
          <a href="#consult" data-magnetic className="btn btn-primary min-h-14 px-8">
            شروع مشاوره <Icon name="arrow" className="size-5" />
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost min-h-14 px-6">
            <Icon name="whatsapp" className="size-5 text-[#4ade80]" /> گفتگو در واتساپ
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.03] backdrop-blur-sm" aria-hidden="true">
        {[names, [...names].reverse()].map((row, r) => (
          <div key={r} className={r ? "marquee overflow-hidden border-t border-white/5 py-4" : "marquee overflow-hidden py-4"}>
            <div className={r ? "marquee-track reverse flex w-max gap-10 whitespace-nowrap" : "marquee-track flex w-max gap-10 whitespace-nowrap"}>
              {[...row, ...row].map((n, i) => (
                <span key={i} className={r ? "flex items-center gap-10 text-base font-medium text-ivory/35" : "flex items-center gap-10 text-lg font-bold text-ivory/60"}>
                  {n}
                  <span className={r ? "size-1 rounded-full bg-gold/70" : "size-1.5 rotate-45 bg-glow"} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
