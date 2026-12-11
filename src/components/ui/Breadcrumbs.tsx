import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "خانه", href: "/" }, ...items];
  return (
    <nav aria-label="مسیر صفحه" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-ivory/60">
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevron" className="size-3.5 opacity-50" />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="transition hover:text-glow">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ivory/90">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: absoluteUrl(c.href) } : {}),
          })),
        }}
      />
    </nav>
  );
}
