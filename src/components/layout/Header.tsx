import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { mainNav, site } from "@/content/site";
import { services } from "@/content/services";
import { DrawerAutoClose } from "./DrawerAutoClose";

export function Header() {
  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 text-ivory" style={{ viewTransitionName: "site-header" }}>
        <div className="container-x relative flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          <Logo />

          <nav aria-label="ناوبری اصلی" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) =>
                "mega" in item ? (
                  <li key={item.href} className="has-mega">
                    <Link
                      href={item.href}
                      className="flex items-center gap-1 rounded-full px-4 py-2 text-[0.95rem] font-medium text-ivory/85 transition hover:bg-white/8 hover:text-ivory"
                    >
                      {item.label}
                      <Icon name="chevron-down" className="size-4 opacity-60" />
                    </Link>
                    <MegaMenu />
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-ivory/85 transition hover:bg-white/8 hover:text-ivory"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phone.href}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-ivory/90 transition hover:text-glow xl:flex"
            >
              <span className="relative grid size-9 place-items-center rounded-full bg-white/8">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-glow/30" />
                <Icon name="phone" className="relative size-4" />
              </span>
              <span className="ltr">{site.phone.display}</span>
            </a>
            <a href="#consult" data-magnetic className="btn btn-primary hidden min-h-11 px-5 text-sm sm:inline-flex">
              درخواست مشاوره
            </a>
            <a
              href={site.phone.href}
              aria-label="تماس تلفنی"
              className="grid size-11 place-items-center rounded-full bg-white/8 ring-1 ring-white/10 lg:hidden"
            >
              <Icon name="phone" className="size-5" />
            </a>
            <button
              type="button"
              popoverTarget="mobile-nav"
              aria-label="باز کردن منو"
              className="grid size-11 place-items-center rounded-full bg-white/8 ring-1 ring-white/10 lg:hidden"
            >
              <Icon name="menu" className="size-5" />
            </button>
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </header>
      <MobileDrawer />
    </>
  );
}

function MegaMenu() {
  return (
    <div className="mega absolute inset-x-0 top-full px-5 sm:px-8">
      <div className="grid grid-cols-[1fr_17rem] gap-3 rounded-3xl bg-white p-3 text-navy-900 shadow-lift ring-1 ring-navy-900/5">
        <ul className="grid grid-cols-3 gap-1 p-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-ivory"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sea-100 text-sea-500 transition group-hover/item:bg-sea-500 group-hover/item:text-white">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="leading-6">
                  <span className="block text-[0.92rem] font-bold">{s.title}</span>
                  <span className="block text-xs text-navy-900/50">
                    {s.children.length ? `${s.children.length.toLocaleString("fa-IR")} خدمت تخصصی` : "مشاوره تخصصی"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="on-dark relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-ivory">
          <div className="girih-bg absolute inset-0 opacity-10" />
          <div className="absolute -bottom-16 -left-16 size-48 rounded-full bg-glow/30 blur-3xl" />
          <div className="relative">
            <p className="eyebrow">مشاوره تخصصی</p>
            <p className="mt-3 text-lg leading-8 font-extrabold">پرونده ارث خود را با یک متخصص بررسی کنید</p>
            <a href="#consult" className="btn btn-primary mt-6 w-full text-sm">
              رزرو جلسه مشاوره
            </a>
            <Link href="/services" className="mt-3 flex items-center justify-center gap-1 text-sm text-ivory/70 hover:text-glow">
              همه خدمات <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileDrawer() {
  return (
    <div id="mobile-nav" popover="auto" className="drawer bg-navy-950 text-ivory">
      <DrawerAutoClose id="mobile-nav" />
      <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
        <div className="flex items-center justify-between border-b border-white/8 p-5">
          <Logo />
          <button
            type="button"
            popoverTarget="mobile-nav"
            popoverTargetAction="hide"
            aria-label="بستن منو"
            className="grid size-11 place-items-center rounded-full bg-white/8"
          >
            <Icon name="close" className="size-5" />
          </button>
        </div>
        <nav aria-label="منوی موبایل" className="flex-1 p-5">
          <ul className="space-y-1">
            {mainNav.map((item) =>
              "mega" in item ? (
                <li key={item.href}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-bold hover:bg-white/5 [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <Icon name="chevron-down" className="size-5 opacity-60 transition group-open:rotate-180" />
                    </summary>
                    <ul className="mt-1 mb-2 grid gap-1 ps-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] text-ivory/80 hover:bg-white/5">
                            <Icon name={s.icon} className="size-4.5 text-glow" />
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-2xl px-4 py-3.5 text-lg font-bold hover:bg-white/5">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="space-y-3 border-t border-white/8 p-5">
          <a href="#consult" className="btn btn-primary w-full">
            درخواست مشاوره رایگان
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a href={site.phone.href} className="btn btn-ghost">
              <Icon name="phone" className="size-4" /> تماس
            </a>
            <a href={site.whatsapp} className="btn btn-ghost" rel="noopener" target="_blank">
              <Icon name="whatsapp" className="size-4" /> واتساپ
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
