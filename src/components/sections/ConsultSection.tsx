import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { stagger } from "@/lib/utils";

export function ConsultSection({
  title = "درخواست مشاوره تخصصی ارث",
  lead = "فرم را تکمیل کنید؛ وکیل متخصص در کوتاه‌ترین زمان برای هماهنگی جلسه با شما تماس می‌گیرد.",
  defaultTopic,
  page,
}: {
  title?: string;
  lead?: string;
  defaultTopic?: string;
  page?: string;
}) {
  return (
    <section id="consult" className="container-x scroll-mt-24 py-12 sm:py-20">
      <div className="on-dark noise relative isolate grid gap-10 overflow-hidden rounded-[2.2rem] bg-navy-950 p-5 text-ivory sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-14">
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.05]" />
        <div className="breathe drift absolute -bottom-40 -right-40 -z-10 size-[30rem] rounded-full bg-glow/20 blur-3xl" />
        <div className="px-1 pt-3 sm:p-0">
          <p className="eyebrow reveal">فرم مشاوره</p>
          <h2 className="h-section mt-3">
            <SplitWords text={title} />
          </h2>
          <p className="reveal mt-4 leading-[2] text-ivory/70" style={stagger(2)}>
            {lead}
          </p>
          <ul className="mt-8 space-y-3">
            {[
              { icon: "phone", label: "تلفن دفتر", value: site.phone.display, href: site.phone.href, ltr: true },
              { icon: "whatsapp", label: "واتساپ", value: site.mobile.display, href: site.whatsapp, ltr: true },
              { icon: "clock", label: "ساعات پاسخگویی", value: site.hours },
            ].map((c, i) => (
              <li key={c.label} className="reveal" style={stagger(i)}>
                <a
                  href={c.href ?? "#consult"}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/8 transition hover:bg-white/[0.08]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sea-500/20 text-glow">
                    <Icon name={c.icon} className="size-5" />
                  </span>
                  <span className="text-sm leading-6">
                    <span className="block text-ivory/55">{c.label}</span>
                    <span className={c.ltr ? "ltr block text-base font-bold" : "block font-bold"}>{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass glow-border is-live rounded-[1.7rem] p-5 sm:p-8">
          <ConsultationForm dark topics={services.map((s) => s.title)} defaultTopic={defaultTopic} page={page} />
        </div>
      </div>
    </section>
  );
}
