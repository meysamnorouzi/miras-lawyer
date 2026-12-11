import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton, ServiceTemplate } from "@/components/article/ServiceTemplate";
import { findService, services } from "@/content/services";
import { getRelatedMembers, getServiceContent } from "@/lib/data";
import { categoryOg } from "@/content/art";
import { pageMetadata } from "@/lib/seo";
import { decodeParam } from "@/lib/utils";

export function generateStaticParams() {
  return services.flatMap((s) => s.children.map((c) => ({ category: s.slug, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]/[slug]">): Promise<Metadata> {
  const p = await params;
  const found = findService(decodeParam(p.category), decodeParam(p.slug));
  if (!found) return { title: "صفحه یافت نشد" };
  const content = await getServiceContent(found.category.slug, found.child.slug);
  const media = content?.media.kind === "image" ? content.media.image : undefined;
  return pageMetadata({
    title: `${content?.title ?? found.child.title}؛ راهنما و وکیل متخصص`,
    description: content?.lead ?? found.category.summary,
    path: `/services/${found.category.slug}/${found.child.slug}`,
    // WordPress featured image if set, otherwise the section's share card
    image: content?.source === "wp" && media && !media.src.startsWith("/") ? media : categoryOg(found.category.slug, found.child.title),
  });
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
