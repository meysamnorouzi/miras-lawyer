import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton, ServiceTemplate } from "@/components/article/ServiceTemplate";
import { findService, services } from "@/content/services";
import { getRelatedMembers, getServiceContent } from "@/lib/data";
import { decodeParam } from "@/lib/utils";

export function generateStaticParams() {
  return services.flatMap((s) => s.children.map((c) => ({ category: s.slug, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]/[slug]">): Promise<Metadata> {
  const p = await params;
  const found = findService(decodeParam(p.category), decodeParam(p.slug));
  if (!found) return { title: "صفحه یافت نشد" };
  const content = await getServiceContent(found.category.slug, found.child.slug);
  return {
    title: `${found.child.title} | وکیل ${found.category.title}`,
    description: content?.lead,
    alternates: { canonical: `/services/${found.category.slug}/${found.child.slug}` },
    openGraph: { title: found.child.title, description: content?.lead },
  };
}

export default function ServicePage(props: PageProps<"/services/[category]/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ServiceContentView params={props.params} />
    </Suspense>
  );
}

async function ServiceContentView({ params }: Pick<PageProps<"/services/[category]/[slug]">, "params">) {
  const p = await params;
  const found = findService(decodeParam(p.category), decodeParam(p.slug));
  if (!found) notFound();
  const [content, members] = await Promise.all([
    getServiceContent(found.category.slug, found.child.slug),
    getRelatedMembers([found.category.slug]),
  ]);
  if (!content) notFound();
  return <ServiceTemplate category={found.category} child={found.child} content={content} members={members} />;
}
