import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import { images } from "@/content/images";
import { department, stats } from "@/content/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { stagger, toFa } from "@/lib/utils";

export function Department() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="reveal-scale">
          <div className="relative" data-tilt="4">
            <div className="absolute -top-5 -right-5 size-32 rounded-3xl bg-sea-300/30" />
            <div className="absolute -bottom-5 -left-5 size-40 rounded-full border-2 border-dashed border-sea-300/60" />
            <div className="reveal-clip relative overflow-hidden rounded-[2rem] shadow-lift">
              <SmartImage image={images.department} sizes="(max-width: 1024px) 100vw, 50vw" className="parallax aspect-[4/3.4] w-full object-cover" />
              <span className="tilt-glare" />
            </div>
            {/* rotating seal */}
            <div className="absolute -top-10 -left-6 grid size-32 [transform:translateZ(60px)] place-items-center rounded-full bg-navy-950 text-ivory shadow-lift ring-8 ring-ivory sm:-left-10 sm:size-36" aria-hidden="true">
              <svg viewBox="0 0 100 100" direction="ltr" className="seal absolute inset-0 size-full p-1.5 [direction:ltr]">
                <defs>
                  <path id="seal-path" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                </defs>
                <text className="fill-ivory/80 font-latin text-[9px] font-bold uppercase">
                  <textPath href="#seal-path" textLength="236" lengthAdjust="spacing">
                    Miras Lawyer · Inheritance Law ·
                  </textPath>
                </text>
              </svg>
              <span className="grid size-12 place-items-center rounded-full bg-glow/15 text-glow ring-1 ring-glow/30">
                <Icon name="scale" className="size-6" />
              </span>
            </div>
            <div className="absolute -bottom-8 right-6 flex items-center gap-4 [transform:translateZ(40px)] rounded-3xl bg-white p-4 pe-6 shadow-lift sm:right-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-navy-800 text-2xl font-extrabold text-glow">
                {toFa(stats[0].value)}
              </span>
              <span className="text-sm leading-6">
                <span className="block font-extrabold">سال تجربه</span>
                <span className="text-navy-900/55">در دعاوی ارث</span>
              </span>
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow reveal">دپارتمان</p>
          <h2 className="h-section mt-3">
            <SplitWords text={department.title} />
          </h2>
          {department.text.map((t, i) => (
            <p key={i} className="reveal mt-4 leading-[2.05] text-navy-900/70" style={stagger(i + 2)}>
              {t}
            </p>
          ))}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {department.bullets.map((b, i) => (
              <li key={b} className="reveal flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[0.95rem] font-bold shadow-soft transition duration-500 hover:-translate-y-0.5 hover:shadow-lift" style={stagger(i)}>
                <Icon name="check-circle" className="size-5 shrink-0 text-sea-500" />
                {b}
              </li>
            ))}
          </ul>
          <div className="reveal mt-9 flex flex-wrap gap-3" style={stagger(2)}>
            <Link href="/about" className="btn btn-dark">
              درباره دپارتمان <Icon name="arrow" className="size-4" />
            </Link>
            <Link href="/team" className="btn btn-outline">
              آشنایی با تیم وکلا
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
