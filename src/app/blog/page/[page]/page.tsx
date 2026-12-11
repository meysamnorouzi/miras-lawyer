import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/article/ServiceTemplate";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { getPosts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export async function generateStaticParams() {
  const { totalPages } = await getPosts(1, 9);
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const n = Number((await params).page);
  return pageMetadata({
    title: `بلاگ حقوقی ارث و وراثت · صفحه ${toFa(n)}`,
    description: `صفحه ${toFa(n)} مقالات و راهنماهای تخصصی وکیل میراث درباره ارث، حصر وراثت، وصیت، مالیات بر ارث و دعاوی وراث.`,
    path: n <= 1 ? "/blog" : `/blog/page/${n}`,
    image: "/og/blog.jpg",
  });
}

export default function BlogPaged(props: PageProps<"/blog/page/[page]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Paged params={props.params} />
    </Suspense>
  );
}

async function Paged({ params }: Pick<PageProps<"/blog/page/[page]">, "params">) {
  const n = Number((await params).page);
  if (!Number.isInteger(n) || n < 1) notFound();
  const { totalPages } = await getPosts(1, 9);
  if (n > totalPages) notFound();
  return <BlogIndex page={n} />;
}
