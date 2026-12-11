import { stats } from "@/content/site";
import { stagger, toFa } from "@/lib/utils";

/**
 * Counters and dials animate with pure CSS (scroll-driven @property and
 * stroke-dashoffset), no JavaScript. The dial fills to the percentage for
 * percent stats and closes the full circle for the others.
 */
export function Stats() {
  return (
    <section aria-label="آمار دپارتمان" className="container-x">
      <div className="on-dark noise reveal-scale relative isolate overflow-hidden rounded-[2rem] bg-navy-900 px-5 py-10 text-ivory sm:px-10 sm:py-14">
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.07]" />
        <div className="breathe absolute -top-24 right-1/4 -z-10 size-72 rounded-full bg-glow/25 blur-3xl" />
        <div className="drift absolute -bottom-24 left-0 -z-10 size-72 rounded-full bg-sea-500/30 blur-3xl" />
        <p className="text-outline pointer-events-none absolute -bottom-6 left-1/2 -z-10 -translate-x-1/2 font-latin text-[9rem] leading-none font-bold whitespace-nowrap select-none sm:text-[12rem]" aria-hidden="true">
          Miras Lawyer
        </p>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {stats.map((s, i) => {
            const pct = s.suffix === "٪" ? s.value : 100;
            return (
              <div key={s.label} className="reveal flex flex-col items-center text-center" style={stagger(i)}>
                <dt className="order-2 mt-4 max-w-[11rem] text-sm leading-6 text-ivory/70">{s.label}</dt>
                <dd className="order-1 relative grid size-32 place-items-center sm:size-44">
                  <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
                    <defs>
                      <linearGradient id={`dial-${i}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" style={{ stopColor: "var(--color-glow)" }} />
                        <stop offset="100%" style={{ stopColor: "var(--color-sea-300)" }} />
                      </linearGradient>
                    </defs>
                    <circle cx="60" cy="60" r="54" fill="none" stroke="rgb(255 255 255 / 0.07)" strokeWidth="3" />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke={`url(#dial-${i})`}
                      strokeWidth="3"
                      strokeLinecap="round"
                      pathLength={100}
                      className="dial drop-shadow-[0_0_6px_rgb(63_193_224/0.6)]"
                      style={{ "--p": pct } as React.CSSProperties}
                    />
                  </svg>
                  <span className="flex items-baseline text-[1.75rem] font-extrabold sm:text-[2.3rem]">
                    <span className="sr-only">
                      {toFa(s.value)}
                      {s.suffix}
                    </span>
                    <span aria-hidden="true" className="counter tabular-nums" style={{ "--to": s.value } as React.CSSProperties} />
                    <span aria-hidden="true" className="text-glow">
                      {s.suffix}
                    </span>
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
