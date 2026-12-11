import { stats } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

/** Counters animate with pure CSS (scroll-driven @property), no JavaScript. */
export function Stats() {
  return (
    <section aria-label="آمار دپارتمان" className="container-x">
      <div className="on-dark noise reveal-scale relative isolate overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-10 text-ivory sm:px-10 sm:py-14">
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.07]" />
        <div className="absolute -top-24 right-1/4 -z-10 size-72 rounded-full bg-glow/25 blur-3xl" />
        <div className="absolute -bottom-24 left-0 -z-10 size-72 rounded-full bg-sea-500/30 blur-3xl" />
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="reveal flex flex-col items-center text-center lg:[&:not(:first-child)]:border-r lg:border-white/10"
              style={stagger(i)}
            >
              <dt className="order-2 mt-2 max-w-[11rem] text-sm leading-6 text-ivory/65">{s.label}</dt>
              <dd className="order-1 flex items-baseline text-4xl font-extrabold sm:text-5xl">
                <span className="sr-only">
                  {toFa(s.value)}
                  {s.suffix}
                </span>
                <span aria-hidden="true" className="counter tabular-nums" style={{ "--to": s.value } as React.CSSProperties} />
                <span aria-hidden="true" className="text-glow">
                  {s.suffix}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
