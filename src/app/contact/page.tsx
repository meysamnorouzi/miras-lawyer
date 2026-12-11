import type { Metadata } from "next";
import { MediaBlock } from "@/components/article/MediaBlock";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { FaqList } from "@/components/sections/FaqSection";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/content/images";
import { homeFaqs, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { stagger } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "تماس با وکیل ارث و رزرو مشاوره",
  description: `راه‌های ارتباط با ${site.fullName}: تلفن، واتساپ، ایمیل و آدرس دفتر در تهران. رزرو جلسه مشاوره حضوری، تلفنی یا آنلاین.`,
  path: "/contact",
  image: "/og/contact.jpg",
});

const channels = [
  { icon: "phone", label: "تلفن دفتر", value: site.phone.display, href: site.phone.href, ltr: true },
  { icon: "whatsapp", label: "واتساپ / موبایل", value: site.mobile.display, href: site.whatsapp, ltr: true },
  { icon: "mail", label: "ایمیل", value: site.email, href: `mailto:${site.email}`, ltr: true },
  { icon: "telegram", label: "تلگرام", value: "@miraslawyer", href: site.telegram, ltr: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="تماس با وکیل میراث"
        lead="برای مشاوره حضوری، تلفنی یا آنلاین با ما در ارتباط باشید. پاسخگوی شما در سریع‌ترین زمان هستیم."
        crumbs={[{ label: "تماس با ما" }]}
        eyebrow="ارتباط با ما"
        overlap
      />

      <div className="container-x relative z-10 -mt-14 sm:-mt-24">
        <div className="reveal-scale relative">
          <MediaBlock media={{ kind: "image", image: images.contact }} />
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener"
            className="btn btn-primary absolute bottom-4 left-4 min-h-11 text-sm shadow-lift sm:bottom-8 sm:left-8"
          >
            <Icon name="pin" className="size-4" /> مسیریابی روی نقشه
          </a>
        </div>
      </div>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow reveal">دفتر مرکزی</p>
            <h2 className="h-section reveal mt-3" style={stagger(1)}>
              ما همیشه در دسترس شما هستیم
            </h2>
            <p className="reveal mt-4 leading-[2.05] text-navy-900/70" style={stagger(2)}>
              برای جلسه حضوری، لطفاً از قبل وقت بگیرید تا وکیل متخصص پرونده شما با آمادگی کامل در جلسه حاضر باشد. موکلین خارج از
              کشور می‌توانند جلسه آنلاین رزرو کنند.
            </p>
            <div className="reveal mt-8 flex items-start gap-4 rounded-3xl bg-white p-5 shadow-soft" style={stagger(3)}>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-800 text-glow">
                <Icon name="pin" className="size-5" />
              </span>
              <span className="leading-8">
                <span className="block font-extrabold">آدرس</span>
                <span className="text-navy-900/70">{site.address}</span>
              </span>
            </div>
            <div className="reveal mt-4 flex items-start gap-4 rounded-3xl bg-white p-5 shadow-soft" style={stagger(4)}>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-800 text-glow">
                <Icon name="clock" className="size-5" />
              </span>
              <span className="leading-8">
                <span className="block font-extrabold">ساعات کاری</span>
                <span className="text-navy-900/70">{site.hours}</span>
              </span>
            </div>
          </div>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {channels.map((c, i) => (
              <li key={c.label} className="reveal" style={stagger(i)}>
                <a href={c.href} className="card card-hover glow-border group flex h-full flex-col p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sea-100 text-sea-500 transition group-hover:bg-sea-500 group-hover:text-white">
                    <Icon name={c.icon} className="size-5" />
                  </span>
                  <span className="mt-5 text-sm text-navy-900/55">{c.label}</span>
                  <span className={c.ltr ? "ltr mt-1 text-start text-lg font-extrabold" : "mt-1 text-lg font-extrabold"}>{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultSection page="/contact" title="ارسال پیام و رزرو مشاوره" />

      <section className="container-x pb-20">
        <h2 className="h-section reveal mb-8">پیش از تماس، شاید پاسخ شما اینجا باشد</h2>
        <FaqList faqs={homeFaqs.slice(0, 4)} />
      </section>
    </>
  );
}
