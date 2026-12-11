import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/content/services";
import { mainNav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-ink pt-20 pb-28 text-ivory lg:pb-10">
      <div className="girih-bg absolute inset-0 -z-10 opacity-[0.04]" />
      <div className="absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-glow/10 blur-3xl" />

      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1.1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-8 text-ivory/65">{site.description}</p>
            <div className="mt-6 flex gap-2">
              {[
                { name: "instagram", href: site.instagram, label: "اینستاگرام" },
                { name: "telegram", href: site.telegram, label: "تلگرام" },
                { name: "whatsapp", href: site.whatsapp, label: "واتساپ" },
                { name: "linkedin", href: site.linkedin, label: "لینکدین" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full bg-white/6 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-sea-500 hover:ring-sea-300"
                >
                  <Icon name={s.name} className="size-[1.1rem]" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="دسترسی سریع">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="footer-link">
                  {n.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="خدمات پرتکرار">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="footer-link">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="ارتباط با ما" wide>
            <li className="flex gap-3 text-ivory/70">
              <Icon name="pin" className="mt-1.5 size-4.5 shrink-0 text-glow" />
              <span className="leading-7">{site.address}</span>
            </li>
            <li>
              <a href={site.phone.href} className="flex items-center gap-3 text-ivory/80 hover:text-glow">
                <Icon name="phone" className="size-4.5 text-glow" />
                <span className="ltr">{site.phone.display}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-ivory/80 hover:text-glow">
                <Icon name="mail" className="size-4.5 text-glow" />
                <span className="ltr">{site.email}</span>
              </a>
            </li>
            <li className="flex gap-3 text-ivory/70">
              <Icon name="clock" className="mt-1.5 size-4.5 shrink-0 text-glow" />
              <span className="leading-7">{site.hours}</span>
            </li>
          </FooterCol>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: "scale", t: "وکلای پایه یک دادگستری" },
            { icon: "lock", t: "محرمانگی کامل اطلاعات" },
            { icon: "receipt", t: "قرارداد رسمی و شفاف" },
            { icon: "globe", t: "پشتیبانی موکلین خارج از کشور" },
          ].map((b) => (
            <li key={b.t} className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4 text-sm text-ivory/70 ring-1 ring-white/8">
              <Icon name={b.icon} className="size-5 shrink-0 text-glow" />
              {b.t}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-8 text-sm text-ivory/45 sm:flex-row">
          <p>© کلیه حقوق برای {site.fullName} محفوظ است.</p>
          <p className="ltr font-latin tracking-[0.25em] uppercase">{site.latinName}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, wide = false }: { title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2 lg:col-span-1" : undefined}>
      <h2 className="text-base font-extrabold text-ivory">{title}</h2>
      <span className="mt-3 block h-0.5 w-10 rounded-full bg-linear-to-l from-glow to-transparent" />
      <ul className="mt-5 space-y-3 text-[0.95rem]">{children}</ul>
    </div>
  );
}
