import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton, ServiceTemplate } from "@/components/article/ServiceTemplate";
import { getCategory, services } from "@/content/services";
import { getRelatedMembers, getServiceContent } from "@/lib/data";
import { decodeParam } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((s) => ({ category: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]">): Promise<Metadata> {
  const cat = getCategory(decodeParam((await params).category));
  if (!cat) return { title: "صفحه یافت نشد" };
  return {
    title: cat.subtitle ? `${cat.title}؛ ${cat.subtitle}` : `وکیل ${cat.title}`,
    description: cat.summary,
    alternates: { canonical: `/services/${cat.slug}` },
    openGraph: { title: cat.title, description: cat.summary },
  };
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
