import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import { images } from "@/content/images";
import { international, site } from "@/content/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { stagger } from "@/lib/utils";

export function International() {
  return (
    <section className="container-x py-10 sm:py-16">
      <div className="on-dark noise relative isolate grid items-center gap-10 overflow-hidden rounded-[2.2rem] bg-navy-900 p-6 text-ivory sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.06]" />
        <div className="absolute -top-32 -right-20 -z-10 size-96 rounded-full bg-sea-500/30 blur-3xl" />
        <div>
          <p className="eyebrow reveal">International Clients</p>
          <h2 className="h-section mt-3">
            <SplitWords text={international.title} />
          </h2>
          <p className="reveal mt-4 leading-[2.05] text-ivory/75" style={stagger(2)}>
            {international.text}
          </p>
          <p className="ltr reveal mt-4 border-l-2 border-glow/60 pl-4 text-left font-latin text-[1.05rem] leading-7 text-ivory/60 italic" lang="en" style={stagger(3)}>
            {international.english}
          </p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {international.points.map((p, i) => (
              <li key={p} className="reveal flex items-center gap-2.5 text-[0.95rem] text-ivory/85" style={stagger(i)}>
                <Icon name="check-circle" className="size-5 shrink-0 text-glow" />
                {p}
              </li>
            ))}
          </ul>
          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row" style={stagger(2)}>
            <a href={site.mobile.href} data-magnetic className="btn btn-primary min-h-13">
              <Icon name="phone" className="size-5" /> تماس از خارج از کشور
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost min-h-13">
              <Icon name="whatsapp" className="size-5 text-[#4ade80]" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="reveal-scale relative mx-auto w-full max-w-md">
          <div className="absolute inset-[10%] animate-spin-slow rounded-full border border-dashed border-glow/30" />
          <div className="orbit absolute -inset-[2%] rounded-full border border-white/10" aria-hidden="true">
            <span className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rounded-full bg-glow shadow-[0_0_16px_4px_rgb(63_193_224/0.7)]" />
          </div>
          <div className="orbit-rev absolute inset-[4%] rounded-full border border-white/5" aria-hidden="true">
            <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_3px_rgb(232_194_122/0.7)]" />
          </div>
          <SmartImage image={images.international} sizes="(max-width: 1024px) 90vw, 28rem" className="relative w-full rounded-full [mask-image:radial-gradient(circle,#000_60%,transparent_71%)]" />
          <span className="glass absolute top-[8%] -right-2 flex animate-float items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold shadow-lift sm:-right-6">
            <span className="size-2 rounded-full bg-[#4ade80]" /> مشاوره آنلاین
          </span>
          <span className="glass ltr absolute bottom-[12%] -left-2 flex animate-float items-center gap-2 rounded-full px-3 py-1.5 font-latin text-sm shadow-lift [animation-delay:-3.5s] sm:-left-6">
            <Icon name="globe" className="size-4 text-glow" /> English consultations
          </span>
        </div>
      </div>
    </section>
  );
}
