import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bestFeatures } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

export function BestFeatures() {
  return (
    <section className="section overflow-hidden bg-white">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="تمایز ما" title={bestFeatures.title} lead={bestFeatures.lead} />
        <div className="relative mt-14">
          <div className="draw-line absolute top-9 right-[12%] left-[12%] hidden h-px bg-linear-to-l from-transparent via-sea-300 to-transparent lg:block" />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestFeatures.items.map((f, i) => (
              <li key={f.title} className="reveal relative text-center" style={stagger(i)}>
                <div className="group mx-auto flex max-w-xs flex-col items-center">
                  <span className="relative grid size-18 place-items-center rounded-full bg-ivory ring-8 ring-white transition duration-500 group-hover:bg-navy-900">
                    <span className="absolute inset-0 rounded-full border border-dashed border-sea-300 transition duration-1000 group-hover:rotate-180" />
                    <Icon name={f.icon} className="size-7 text-sea-500 transition group-hover:text-glow" />
                    <span className="absolute -top-1 -left-1 grid size-7 place-items-center rounded-full bg-navy-800 text-xs font-bold text-ivory">
                      {toFa(i + 1)}
                    </span>
                  </span>
                  <h3 className="mt-6 text-lg font-extrabold">{f.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-8 text-navy-900/62">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
