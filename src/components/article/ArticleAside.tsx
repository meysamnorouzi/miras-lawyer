import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";
import { TocSpy } from "./TocSpy";

export type TocItem = { id: string; label: string };

/**
 * Article sidebar (left column in RTL). The <aside> stretches to the full
 * height of the article row; the inner panel is sticky inside it, so it
 * follows the reader until the end of the article. If the panel is taller
 * than the viewport it scrolls on its own.
 */
export function ArticleAside({
  toc,
  related,
  relatedTitle = "خدمات مرتبط",
}: {
  toc: TocItem[];
  related: { href: string; label: string; active?: boolean }[];
  relatedTitle?: string;
}) {
  return (
    <aside className="relative min-w-0">
      <div className="flex h-full flex-col gap-5">
        {related.length > 0 && (
          <nav aria-label={relatedTitle} className="rounded-3xl bg-white p-6 shadow-soft">
            <p className="font-extrabold">{relatedTitle}</p>
            <ul className="thin-scroll mt-4 max-h-80 space-y-1 overflow-y-auto overscroll-contain lg:max-h-64">
              {related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    aria-current={r.active ? "page" : undefined}
                    className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition hover:bg-ivory aria-[current=page]:bg-sea-100 aria-[current=page]:font-bold aria-[current=page]:text-sea-700"
                  >
                    {r.label}
                    <Icon name="chevron" className="size-4 shrink-0 opacity-40 transition group-hover:-translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {/* sticky: stays in view until the end of the article */}
        <div className="aside-sticky thin-scroll space-y-5 lg:sticky lg:top-26 lg:-m-3 lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto lg:overscroll-contain lg:p-3">
          {toc.length > 0 && (
            <nav aria-label="فهرست مطالب" className="toc hidden rounded-3xl bg-white p-6 shadow-soft lg:block">
              <p className="flex items-center gap-2 font-extrabold">
                <Icon name="book" className="size-5 text-sea-500" /> فهرست مطالب
              </p>
              <TocList toc={toc} />
              <TocSpy ids={toc.map((t) => t.id)} />
            </nav>
          )}

          <div className="on-dark noise relative isolate overflow-hidden rounded-3xl bg-navy-900 p-6 text-ivory">
            <div className="breathe absolute -bottom-16 -left-16 -z-10 size-48 rounded-full bg-glow/30 blur-3xl" />
            <p className="text-lg leading-8 font-extrabold">سوالی درباره پرونده خود دارید؟</p>
            <p className="mt-2 text-sm leading-7 text-ivory/65">با یک وکیل متخصص ارث صحبت کنید.</p>
            <a href="#consult" className="btn btn-primary mt-5 w-full">
              درخواست مشاوره
            </a>
            <a href={site.phone.href} className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-ivory/85 hover:text-glow">
              <Icon name="phone" className="size-4 text-glow" />
              <span className="ltr">{site.phone.display}</span>
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

function TocList({ toc }: { toc: TocItem[] }) {
  return (
    <ol className="toc-list mt-4 space-y-1 border-r-2 border-ivory-300">
      {toc.map((t) => (
        <li key={t.id}>
          <a
            href={`#${t.id}`}
            className="-mr-0.5 block border-r-2 border-transparent py-1.5 pr-4 text-sm leading-6 text-navy-900/65 transition hover:border-sea-500 hover:text-sea-500 aria-[current=true]:border-sea-500 aria-[current=true]:font-bold aria-[current=true]:text-sea-700"
          >
            {t.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Collapsible table of contents shown above the article on phones/tablets */
export function MobileToc({ toc }: { toc: TocItem[] }) {
  if (!toc.length) return null;
  return (
    <details className="faq-item toc-mobile mb-8 lg:hidden">
      <summary>
        <span className="flex items-center gap-2">
          <Icon name="book" className="size-5 text-sea-500" /> فهرست مطالب
        </span>
        <span className="faq-icon">
          <Icon name="chevron-down" className="size-4" />
        </span>
      </summary>
      <div className="px-5 pb-4 sm:px-6">
        <TocList toc={toc} />
      </div>
    </details>
  );
}
