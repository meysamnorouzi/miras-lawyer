import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { commonProblems, site } from "@/content/site";
import { stagger } from "@/lib/utils";

export function Problems() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="مشکلات رایج ارث" title={commonProblems.title} />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {commonProblems.items.map((p, i) => (
            <li key={p.title} className="reveal" style={stagger(i % 4)}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-navy-900/8 bg-white p-6 transition duration-500 hover:border-transparent hover:bg-navy-900 hover:text-ivory hover:shadow-lift">
                <span className="absolute -top-12 -left-12 size-32 rounded-full bg-glow/0 blur-2xl transition duration-700 group-hover:bg-glow/30" />
                <span className="relative flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ivory-200 text-navy-800 transition duration-500 group-hover:bg-white/10 group-hover:text-glow">
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <h3 className="text-[1rem] leading-7 font-extrabold">{p.title}</h3>
                </span>
                <p className="relative mt-3 text-sm leading-7 text-navy-900/60 transition group-hover:text-ivory/70">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="reveal mt-10 text-center text-navy-900/70">
          مشکل شما متفاوت است؟{" "}
          <a href={site.phone.href} className="font-bold text-sea-500 underline decoration-sea-300 underline-offset-8">
            همین حالا با یک وکیل متخصص صحبت کنید
          </a>
        </p>
      </div>
    </section>
  );
}
