import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { images } from "@/content/images";
import { services } from "@/content/services";
import { site } from "@/content/site";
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

      <div className="container-x flex flex-col items-start gap-8 py-20 sm:py-28 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow reveal">وکیل میراث</p>
          <h2 className="reveal mt-4 text-3xl leading-[1.45] font-extrabold sm:text-5xl sm:leading-[1.35]" style={stagger(1)}>
            میراث شما، <span className="text-gradient">امانت ماست.</span>
          </h2>
          <p className="reveal mt-4 text-lg leading-9 text-ivory/70" style={stagger(2)}>
            آنچه یک عمر برای خانواده ساخته شده، نباید در اختلاف و بی‌خبری از دست برود.
          </p>
        </div>
        <div className="reveal flex flex-wrap gap-3" style={stagger(3)}>
          <a href="#consult" className="btn btn-primary min-h-14 px-8">
            شروع مشاوره <Icon name="arrow" className="size-5" />
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost min-h-14 px-6">
            <Icon name="whatsapp" className="size-5 text-[#4ade80]" /> گفتگو در واتساپ
          </a>
        </div>
      </div>

      <div className="marquee relative overflow-hidden border-t border-white/10 bg-white/[0.03] py-5 backdrop-blur-sm" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...names, ...names].map((n, i) => (
            <span key={i} className="flex items-center gap-10 text-lg font-bold text-ivory/55">
              {n}
              <span className="size-1.5 rotate-45 bg-glow" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
