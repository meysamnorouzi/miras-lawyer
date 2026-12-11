import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Post } from "@/lib/types";
import { formatDate, toFa } from "@/lib/utils";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className="group card card-hover shine flex h-full flex-col overflow-hidden">
      <Link href={`/blog/${post.slug}`} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <SmartImage
          image={post.cover}
          sizes={featured ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="aspect-[16/10] w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy-900 backdrop-blur">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex items-center gap-3 text-xs text-navy-900/50">
          <span className="flex items-center gap-1">
            <Icon name="calendar" className="size-3.5" /> {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1">
            <Icon name="clock" className="size-3.5" /> {toFa(post.minutes)} دقیقه
          </span>
        </p>
        <h3 className="mt-3 text-[1.08rem] leading-8 font-extrabold">
          <Link href={`/blog/${post.slug}`} className="bg-linear-to-l from-sea-300/40 to-sea-300/40 bg-[length:0%_35%] bg-bottom-right bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_35%]">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-navy-900/60">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="mt-auto flex items-center gap-1 pt-5 text-sm font-bold text-sea-500">
          ادامه مطلب <Icon name="arrow" className="size-4 transition group-hover:-translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
