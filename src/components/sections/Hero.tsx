import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { images } from "@/content/images";
import { featuredServiceSlugs, getCategory } from "@/content/services";
import { site, stats } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

export function Hero() {
  const featured = featuredServiceSlugs.map((s) => getCategory(s)!).filter(Boolean);
  return (
    <>
      <section data-depth-scope className="on-dark noise relative isolate overflow-hidden bg-navy-950 text-ivory">
        {/* atmosphere */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="aurora" />
        </div>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_40%,#173e6b_0%,transparent_55%),radial-gradient(ellipse_at_85%_10%,#12385a_0%,transparent_45%)] opacity-80" />
        <div className="beam -z-10 hidden sm:block" />
        <div className="hero-grid -z-10" />
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.05] [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
        <div className="drift absolute top-1/3 left-[8%] -z-10"><div className="breathe size-[28rem] rounded-full bg-glow/20 blur-[90px]" /></div>
        <div className="drift absolute -right-24 bottom-10 -z-10 size-[22rem] rounded-full bg-sea-500/20 blur-[80px] [animation-delay:-7s]" />
        {/* stars */}
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true" data-depth style={{ "--d": 6 } as React.CSSProperties}>
          {[
            [12, 18], [28, 9], [46, 22], [63, 12], [81, 26], [90, 8], [8, 52], [36, 64], [72, 58], [55, 40], [20, 80], [86, 74],
          ].map(([x, y], i) => (
            <span
              key={i}
              className="twinkle absolute size-1 rounded-full bg-glow-200 shadow-[0_0_8px_2px_rgb(63_193_224/0.6)]"
              style={{ left: `${x}%`, top: `${y}%`, "--i": i } as React.CSSProperties}
            />
          ))}
        </div>

        <div className="container-x grid items-center gap-12 pt-28 pb-36 sm:pt-32 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pt-36 lg:pb-44">
          <div>
            <p className="rise glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[0.82rem] font-medium text-ivory/85">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-glow/70" />
                <span className="relative inline-flex size-2 rounded-full bg-glow" />
              </span>
              خانواده · میراث · اطمینان
            </p>

            <h1 className="rise mt-6 text-[2.35rem] leading-[1.38] font-extrabold sm:text-6xl sm:leading-[1.3]" style={stagger(1)}>
              فراتر از ارث؛
              <br />
              <span className="text-gradient">آینده‌ای روشن‌تر</span>
              <br className="sm:hidden" /> برای خانواده شما
            </h1>

            <p className="rise mt-6 max-w-xl text-[1.05rem] leading-[2.1] text-ivory/72 sm:text-lg" style={stagger(2)}>
              {site.fullName}؛ وکالت و مشاوره تخصصی در انحصار وراثت، تقسیم ترکه، وصیت‌نامه و دعاوی میان وراث. از
              اولین جلسه تا انتقال سند، کنار شما هستیم.
            </p>

            <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={stagger(3)}>
              <a href="#consult" data-magnetic className="btn btn-primary min-h-14 px-8 text-base">
                درخواست مشاوره تخصصی
                <Icon name="arrow" className="size-5" />
              </a>
              <a href={site.phone.href} data-magnetic className="btn btn-ghost min-h-14 px-7 text-base">
                <Icon name="phone" className="size-5 text-glow" />
                <span className="ltr">{site.phone.display}</span>
              </a>
            </div>

            <div className="rise mt-10 flex items-center gap-4" style={stagger(4)}>
              <div className="flex -space-x-3">
                {["س.م", "ع.ر", "م.ک", "ح.ن"].map((n, i) => (
                  <span
                    key={n}
                    className="grid size-11 place-items-center rounded-full border-2 border-navy-950 text-[0.7rem] font-bold text-ivory"
                    style={{ background: ["#3F7F7F", "#1B3A66", "#2B5A8F", "#5FB3AE"][i] }}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="text-sm leading-6">
                <div className="flex gap-0.5 text-[#F5C56B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-ivory/70">
                  اعتماد <strong className="text-ivory">{toFa(stats[1].value.toLocaleString("en"))}+</strong> خانواده به وکیل میراث
                </p>
              </div>
            </div>
          </div>

          {/* Art */}
          <div className="rise relative mx-auto w-full max-w-[30rem] lg:max-w-none" style={stagger(2)}>
            <div className="absolute inset-[6%] -z-10" data-depth style={{ "--d": 8 } as React.CSSProperties}>
              <div className="size-full animate-spin-slow rounded-full border border-dashed border-glow/25" />
            </div>
            <div className="absolute inset-[-2%] -z-10" data-depth style={{ "--d": 14 } as React.CSSProperties}>
              <div className="orbit-rev size-full rounded-full border border-white/[0.06]">
                <span className="absolute top-1/2 -left-1 size-2 rounded-full bg-glow shadow-[0_0_12px_3px_rgb(63_193_224/0.7)]" />
                <span className="absolute -top-1 left-1/2 size-1.5 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(232_194_122/0.7)]" />
              </div>
            </div>
            <div className="absolute inset-[16%] -z-10 rounded-full bg-glow/15 blur-3xl" />
            <div className="animate-float-slow" data-depth style={{ "--d": -10 } as React.CSSProperties}>
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                width={images.hero.width}
                height={images.hero.height}
                preload
                quality={80}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 30rem, 42vw"
                className="mx-auto w-full max-w-[34rem] mix-blend-lighten [mask-image:radial-gradient(ellipse_50%_52%_at_50%_48%,#000_58%,transparent_100%)]"
              />
            </div>

            <div data-depth style={{ "--d": 22 } as React.CSSProperties} className="glass absolute top-[14%] -right-1 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-lift sm:-right-6">
              <span className="grid size-10 place-items-center rounded-xl bg-sea-500/90">
                <Icon name="certificate" className="size-5" />
              </span>
              <span className="text-sm leading-6">
                <span className="block font-bold">گواهی حصر وراثت</span>
                <span className="flex items-center gap-1 text-xs text-glow">
                  <Icon name="check-circle" className="size-3.5" /> صادر شد
                </span>
              </span>
            </div>

            <div
              data-depth
              style={{ "--d": 30 } as React.CSSProperties}
              className="glass absolute bottom-[12%] -left-1 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-lift [animation-delay:-3s] sm:-left-6"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-glow">
                <Icon name="scale" className="size-5" />
              </span>
              <span className="text-sm leading-6">
                <span className="block font-bold">تقسیم عادلانه ترکه</span>
                <span className="block text-xs text-ivory/60">با رضایت همه وراث</span>
              </span>
            </div>

            <p className="ltr absolute top-1/2 -left-10 hidden -translate-y-1/2 -rotate-90 font-latin text-xs tracking-[0.5em] text-ivory/35 uppercase xl:block">
              Generations Matter
            </p>
          </div>
        </div>

        {/* scroll cue */}
        <a
          href="#services"
          aria-label="مشاهده خدمات"
          className="rise absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.7rem] tracking-widest text-ivory/45 transition hover:text-glow lg:flex"
          style={stagger(6)}
        >
          <span className="flex h-10 w-6 justify-center rounded-full border border-current pt-2">
            <span className="scroll-cue-dot size-1.5 rounded-full bg-glow" />
          </span>
        </a>

        {/* curved edge */}
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full text-ivory sm:h-16" aria-hidden="true">
          <path d="M0 80 L0 40 Q720 -30 1440 40 L1440 80 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Featured services strip, overlapping the hero like the reference */}
      <div className="container-x relative z-10 -mt-24 sm:-mt-28">
        <div className="reveal-scale grid overflow-hidden rounded-[1.75rem] bg-white shadow-lift ring-1 ring-navy-900/5 sm:grid-cols-3">
          {featured.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              data-spotlight
              className="group relative flex items-center gap-4 p-5 transition hover:bg-ivory sm:p-7 [&:not(:last-child)]:border-b sm:[&:not(:last-child)]:border-b-0 sm:[&:not(:last-child)]:border-l border-navy-900/8"
            >
              <span className="spot" />
              <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-navy-800 text-glow transition duration-500 group-hover:rotate-[-6deg] group-hover:bg-sea-500 group-hover:text-white">
                <Icon name={s.icon} className="size-7" strokeWidth={1.5} />
              </span>
              <span className="relative min-w-0 flex-1">
                <span className="block text-[1.05rem] font-extrabold text-navy-900">{s.title}</span>
                <span className="mt-0.5 block truncate text-sm text-navy-900/55">
                  {["تعیین دقیق سهم هر وارث", "سریع، الکترونیکی و بی‌نقص", "دفاع قاطع از حق شما"][i]}
                </span>
              </span>
              <Icon name="arrow" className="size-5 text-sea-500 opacity-0 transition duration-500 group-hover:-translate-x-1 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
