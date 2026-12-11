import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPosts } from "@/lib/data";
import { stagger } from "@/lib/utils";
import { PostCard } from "./PostCard";

export async function BlogSection({ title = "تازه‌ترین مقالات حقوقی ارث" }: { title?: string }) {
  const { posts } = await getPosts(1, 3);
  if (!posts.length) return null;
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="بلاگ وکیل میراث" title={title} />
          <Link href="/blog" className="btn btn-outline reveal shrink-0 self-start sm:self-auto">
            همه مقالات <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <ul className="rail mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {posts.map((p, i) => (
            <li key={p.slug} className="reveal-tilt" style={stagger(i)}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
