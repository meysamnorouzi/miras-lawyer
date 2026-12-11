import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import { images } from "@/content/images";
import { international, site } from "@/content/site";
import { stagger } from "@/lib/utils";

export function International() {
  return (
    <section className="container-x py-10 sm:py-16">
      <div className="on-dark noise relative isolate grid items-center gap-10 overflow-hidden rounded-[2.2rem] bg-navy-900 p-6 text-ivory sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.06]" />
        <div className="absolute -top-32 -right-20 -z-10 size-96 rounded-full bg-sea-500/30 blur-3xl" />
        <div>
          <p className="eyebrow reveal">International Clients</p>
          <h2 className="h-section reveal mt-3" style={stagger(1)}>
            {international.title}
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
            <a href={site.mobile.href} className="btn btn-primary min-h-13">
              <Icon name="phone" className="size-5" /> تماس از خارج از کشور
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost min-h-13">
              <Icon name="whatsapp" className="size-5 text-[#4ade80]" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="reveal-scale relative mx-auto w-full max-w-md">
          <div className="absolute inset-[10%] animate-spin-slow rounded-full border border-dashed border-glow/30" />
          <SmartImage image={images.international} sizes="(max-width: 1024px) 90vw, 28rem" className="relative w-full rounded-full [mask-image:radial-gradient(circle,#000_60%,transparent_71%)]" />
        </div>
      </div>
    </section>
  );
}
