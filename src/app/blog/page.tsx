import type { Metadata } from "next";
import { BlogIndex } from "@/components/sections/BlogIndex";

export const metadata: Metadata = {
  title: "بلاگ حقوقی ارث و وراثت",
  description: "مقالات و راهنماهای تخصصی وکیل میراث درباره ارث، گواهی حصر وراثت، وصیت‌نامه، مالیات بر ارث و دعاوی میان وراث.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
