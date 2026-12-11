import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton, ServiceTemplate } from "@/components/article/ServiceTemplate";
import { getCategory, services } from "@/content/services";
import { getRelatedMembers, getServiceContent } from "@/lib/data";
import { categoryOg } from "@/content/art";
import { pageMetadata } from "@/lib/seo";
import { decodeParam } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((s) => ({ category: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]">): Promise<Metadata> {
  const cat = getCategory(decodeParam((await params).category));
  if (!cat) return { title: "صفحه یافت نشد" };
  return pageMetadata({
    title: cat.seoTitle,
    description: cat.summary,
    path: `/services/${cat.slug}`,
    image: categoryOg(cat.slug),
  });
}

export default function CategoryPage(props: PageProps<"/services/[category]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CategoryContent params={props.params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Pick<PageProps<"/services/[category]">, "params">) {
  const slug = decodeParam((await params).category);
  const category = getCategory(slug);
  if (!category) notFound();
  const [content, members] = await Promise.all([getServiceContent(slug), getRelatedMembers([slug])]);
  if (!content) notFound();
  return <ServiceTemplate category={category} content={content} members={members} />;
}
