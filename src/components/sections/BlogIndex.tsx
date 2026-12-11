import Link from "next/link";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { PostCard } from "@/components/sections/PostCard";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { getPosts } from "@/lib/data";
import { cn, formatDate, stagger, toFa } from "@/lib/utils";

export async function BlogIndex({ page }: { page: number }) {
  const { posts, totalPages } = await getPosts(page, 9);
  const [first, ...rest] = posts;
  const showFeatured = page === 1 && first;

  return (
    <>
      <PageHero
        title="بلاگ حقوقی وکیل میراث"
        lead="راهنماهای کاربردی درباره ارث، انحصار وراثت، وصیت، مالیات بر ارث و دعاوی وراث؛ به زبان ساده و دقیق."
        crumbs={page > 1 ? [{ label: "بلاگ", href: "/blog" }, { label: `صفحه ${toFa(page)}` }] : [{ label: "بلاگ" }]}
        eyebrow="مقالات و راهنماها"
      />

      <section className="section">
        <div className="container-x">
          {posts.length === 0 && <p className="py-20 text-center text-navy-900/60">هنوز مقاله‌ای منتشر نشده است.</p>}

          {showFeatured && (
            <Link href={`/blog/${first.slug}`} className="reveal-scale group card mb-10 grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
              <div className="overflow-hidden">
                <SmartImage image={first.cover} preload sizes="(max-width: 1024px) 100vw, 60vw" className="aspect-[16/10] size-full object-cover transition duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <span className="w-fit rounded-full bg-sea-100 px-3 py-1 text-xs font-bold text-sea-700">{first.category}</span>
                <h2 className="mt-4 text-2xl leading-[1.6] font-extrabold transition group-hover:text-sea-500 sm:text-3xl">{first.title}</h2>
                <p className="mt-3 line-clamp-3 leading-8 text-navy-900/65">{first.excerpt}</p>
                <p className="mt-6 flex items-center gap-4 text-sm text-navy-900/50">
                  <span>{formatDate(first.date)}</span>
                  <span>{toFa(first.minutes)} دقیقه مطالعه</span>
                </p>
              </div>
            </Link>
          )}

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(showFeatured ? rest : posts).map((p, i) => (
              <li key={p.slug} className="reveal-tilt" style={stagger(i % 3)}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <nav aria-label="صفحه‌بندی" className="mt-14 flex items-center justify-center gap-2">
              {page > 1 && (
                <Link href={page === 2 ? "/blog" : `/blog/page/${page - 1}`} className="btn btn-outline min-h-11 px-4" aria-label="صفحه قبل">
                  <Icon name="arrow" className="size-4 rotate-180" />
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={n === 1 ? "/blog" : `/blog/page/${n}`}
                  aria-current={n === page ? "page" : undefined}
                  className={cn("grid size-11 place-items-center rounded-full font-bold transition", n === page ? "bg-navy-800 text-ivory" : "bg-white hover:bg-sea-100")}
                >
                  {toFa(n)}
                </Link>
              ))}
              {page < totalPages && (
                <Link href={`/blog/page/${page + 1}`} className="btn btn-outline min-h-11 px-4" aria-label="صفحه بعد">
                  <Icon name="arrow" className="size-4" />
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
      <ConsultSection page="/blog" />
    </>
  );
}
