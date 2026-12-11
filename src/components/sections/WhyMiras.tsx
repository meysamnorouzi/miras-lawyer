import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyMiras } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

export function WhyMiras() {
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
        <ul className="grid items-start gap-4 sm:grid-cols-2">
          {whyMiras.items.map((item, i) => (
            <li key={item.title} className="reveal sm:even:mt-10" style={stagger(i)}>
              <div className="card card-hover group h-full p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-13 place-items-center rounded-2xl bg-sea-100 text-sea-500 transition duration-500 group-hover:bg-sea-500 group-hover:text-white">
                    <Icon name={item.icon} className="size-6" />
                  </span>
                  <span className="font-latin text-4xl font-bold text-navy-900/8">{`0${i + 1}`}</span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-8 text-navy-900/65">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
