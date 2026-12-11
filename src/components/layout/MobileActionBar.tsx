import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";

/** Sticky thumb-reach actions on mobile: call · consult · WhatsApp */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="grid grid-cols-[1fr_1.4fr_1fr] gap-1.5 rounded-[1.4rem] bg-navy-950/90 p-1.5 text-ivory shadow-lift ring-1 ring-white/10 backdrop-blur-xl">
        <a href={site.phone.href} className="flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[0.72rem] font-medium hover:bg-white/5">
          <Icon name="phone" className="size-5 text-glow" />
          تماس
        </a>
        <a href="#consult" className="btn btn-primary min-h-0 rounded-2xl px-3 py-2 text-[0.9rem]">
          <Icon name="calendar" className="size-4.5" />
          مشاوره فوری
        </a>
        <a href={site.whatsapp} target="_blank" rel="noopener" className="flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[0.72rem] font-medium hover:bg-white/5">
          <Icon name="whatsapp" className="size-5 text-[#4ade80]" />
          واتساپ
        </a>
      </div>
    </div>
  );
}
