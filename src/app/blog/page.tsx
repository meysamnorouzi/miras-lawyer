import type { Metadata } from "next";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "بلاگ حقوقی ارث و وراثت",
  description: "مقالات و راهنماهای تخصصی وکیل میراث درباره ارث، گواهی حصر وراثت، وصیت‌نامه، مالیات بر ارث و دعاوی میان وراث؛ ساده و دقیق.",
  path: "/blog",
  image: "/og/blog.jpg",
});

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
