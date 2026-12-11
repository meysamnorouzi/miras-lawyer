import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";

/** Desktop floating contact widget (native popover, zero JS). Mobile uses MobileActionBar. */
export function FloatingContact() {
  const channels = [
    { label: "واتساپ", icon: "whatsapp", href: site.whatsapp, color: "bg-[#25D366]" },
    { label: "تلگرام", icon: "telegram", href: site.telegram, color: "bg-[#2AABEE]" },
    { label: "بله", icon: "chat", href: site.bale, color: "bg-[#3DA14B]" },
    { label: "تماس تلفنی", icon: "phone", href: site.phone.href, color: "bg-navy-800" },
  ];
  return (
    <div className="fixed bottom-6 left-6 z-40 hidden lg:block">
      <button
        type="button"
        popoverTarget="contact-pop"
        aria-label="راه‌های ارتباط سریع"
        className="group relative grid size-16 place-items-center rounded-full bg-linear-to-br from-sea-500 to-[#2f9bb8] text-white shadow-glow transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sea-500/40" />
        <Icon name="chat" className="relative size-7" />
      </button>
      <div
        id="contact-pop"
        popover="auto"
        className="contact-pop m-0 w-80 rounded-3xl bg-white p-0 text-navy-900 shadow-lift ring-1 ring-navy-900/5 [inset:auto_auto_6.5rem_1.5rem]"
      >
        <div className="on-dark relative overflow-hidden rounded-t-3xl bg-navy-900 p-5 text-ivory">
          <div className="absolute -top-10 -left-10 size-32 rounded-full bg-glow/30 blur-2xl" />
          <p className="relative flex items-center gap-2 font-extrabold">
            <span className="size-2 rounded-full bg-[#4ade80]" /> کارشناس پذیرش آنلاین است
          </p>
          <p className="relative mt-1 text-sm text-ivory/70">از طریق هر کدام از راه‌های زیر پیام دهید.</p>
        </div>
        <ul className="space-y-1 p-3">
          {channels.map((c) => (
            <li key={c.label}>
              <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-ivory">
                <span className={`grid size-10 place-items-center rounded-xl text-white ${c.color}`}>
                  <Icon name={c.icon} className="size-5" />
                </span>
                <span className="font-bold">{c.label}</span>
                <Icon name="arrow" className="ms-auto size-4 text-navy-900/30" />
              </a>
            </li>
          ))}
        </ul>
        <div className="border-t border-navy-900/8 p-3">
          <a href="#consult" className="btn btn-primary w-full min-h-11 text-sm">
            رزرو جلسه مشاوره
          </a>
        </div>
      </div>
    </div>
  );
}
