import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/lib/types";
import { cn, stagger } from "@/lib/utils";

export function FaqList({ faqs, name = "faq" }: { faqs: Faq[]; name?: string }) {
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <details key={i} name={name} className="faq-item reveal" style={stagger(i % 4)} open={i === 0}>
          <summary>
            <span className="leading-8">{f.q}</span>
            <span className="faq-icon">
              <Icon name="close" className="size-4 rotate-45" />
            </span>
          </summary>
          <p className="px-5 pb-5 text-[0.95rem] leading-8 opacity-75 sm:px-6">{f.a}</p>
        </details>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </div>
  );
}

export function FaqSection({ faqs, title = "سوالات متداول", className }: { faqs: Faq[]; title?: string; className?: string }) {
  if (!faqs.length) return null;
  return (
    <section className={cn("section", className)}>
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="پرسش و پاسخ" title={title} lead="پاسخ پرتکرارترین پرسش‌های موکلین درباره ارث و ترکه. پاسخ سوال خود را نیافتید؟ با ما تماس بگیرید." />
          <a href="#consult" className="btn btn-dark reveal mt-8" style={stagger(3)}>
            پرسش خود را بپرسید <Icon name="arrow" className="size-4" />
          </a>
        </div>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
