import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Icon } from "@/components/ui/Icon";

/** Fast lead capture right after the hero: name + phone, nothing else. */
export function QuickCallback() {
  return (
    <section aria-label="درخواست تماس فوری" className="container-x pt-10 sm:pt-14">
      <div className="reveal grid items-center gap-5 rounded-[1.75rem] border border-sea-300/40 bg-sea-100/50 p-5 sm:p-7 lg:grid-cols-[auto_1fr] lg:gap-10">
        <div className="flex items-center gap-4">
          <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-sea-500 text-white">
            <span className="absolute inset-0 animate-pulse-ring rounded-2xl bg-sea-500/40" />
            <Icon name="headset" className="relative size-7" />
          </span>
          <div>
            <p className="text-lg font-extrabold">مشاوره اولیه تلفنی</p>
            <p className="text-sm text-navy-900/60">شماره خود را بگذارید؛ در ساعات کاری با شما تماس می‌گیریم.</p>
          </div>
        </div>
        <ConsultationForm compact topics={[]} page="/#quick" />
      </div>
    </section>
  );
}
