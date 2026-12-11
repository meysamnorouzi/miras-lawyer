import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { commonProblems, site } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

/**
 * An index of problems rather than a card grid: numbered rows that fill
 * with navy from the reading edge on hover, like turning a page.
 */
export function Problems() {
  return (
    <section className="section relative overflow-hidden bg-ivory-200/60">
      <p
        className="text-outline-dark scroll-x pointer-events-none absolute top-6 right-0 font-extrabold whitespace-nowrap select-none text-[7rem] leading-none sm:text-[11rem]"
        aria-hidden="true"
      >
        مشکلات رایج ارث · مشکلات رایج ارث
      </p>
      <div className="container-x relative">
        <SectionHeading align="center" eyebrow="مشکلات رایج ارث" title={commonProblems.title} />
        <ol className="mt-12 grid gap-3 lg:grid-cols-2 lg:gap-x-5">
          {commonProblems.items.map((p, i) => (
            <li key={p.title} className="reveal" style={stagger(i % 4)}>
              <a
                href="#consult"
                className="row-fill group flex items-center gap-4 overflow-hidden rounded-[1.4rem] border border-navy-900/8 bg-white p-4 transition-colors duration-500 hover:border-transparent hover:text-ivory sm:gap-5 sm:p-5"
              >
                <span className="w-7 shrink-0 text-center font-extrabold text-navy-900/25 transition duration-500 group-hover:text-glow">{toFa(i + 1).padStart(2, "۰")}</span>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ivory-200 text-navy-800 transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-white/10 group-hover:text-glow">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[1rem] leading-7 font-extrabold">{p.title}</span>
                  <span className="mt-0.5 block text-sm leading-7 text-navy-900/60 transition duration-500 group-hover:text-ivory/70">{p.text}</span>
                </span>
                <span className="grid size-10 shrink-0 translate-x-3 place-items-center rounded-full bg-glow text-navy-900 opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                  <Icon name="arrow" className="size-4" />
                </span>
              </a>
            </li>
          ))}
        </ol>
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
