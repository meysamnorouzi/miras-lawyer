import { Icon } from "@/components/ui/Icon";
import type { CaseStudy as CS } from "@/lib/types";
import { stagger } from "@/lib/utils";

export function CaseStudy({ data }: { data: CS }) {
  const steps = [
    { icon: "file-warning", label: "چالش", text: data.challenge },
    { icon: "route", label: "اقدام ما", text: data.action },
    { icon: "check-circle", label: "نتیجه", text: data.result },
  ];
  return (
    <section className="container-x py-12 sm:py-16">
      <div className="on-dark noise relative isolate overflow-hidden rounded-[2.2rem] bg-navy-900 p-6 text-ivory sm:p-12">
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.06]" />
        <div className="absolute -top-20 -left-20 -z-10 size-80 rounded-full bg-glow/20 blur-3xl" />
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow reveal">کیس استادی</p>
            <h2 className="reveal mt-3 text-2xl leading-[1.5] font-extrabold sm:text-3xl" style={stagger(1)}>
              {data.title}
            </h2>
          </div>
          <span className="reveal glass inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2 text-sm" style={stagger(2)}>
            <Icon name="clock" className="size-4 text-glow" /> مدت پرونده: <strong>{data.duration}</strong>
          </span>
        </div>
        <ol className="relative mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.label} className="reveal relative rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10" style={stagger(i)}>
              <span className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-sea-500/25 text-glow">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="text-lg font-extrabold">{s.label}</span>
              </span>
              <p className="mt-4 text-[0.95rem] leading-8 text-ivory/75">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-ivory/40">جزئیات پرونده برای حفظ محرمانگی موکلین تغییر داده شده است.</p>
      </div>
    </section>
  );
}
