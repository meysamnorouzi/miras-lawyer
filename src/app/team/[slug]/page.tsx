import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/article/ServiceTemplate";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { Avatar } from "@/components/ui/Avatar";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { getCategory } from "@/content/services";
import { site } from "@/content/site";
import { getMember, getTeam } from "@/lib/data";
import { absoluteUrl, ldId, pageMetadata } from "@/lib/seo";
import { decodeParam, stagger } from "@/lib/utils";

export async function generateStaticParams() {
  const team = await getTeam();
  return team.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const m = await getMember(decodeParam((await params).slug));
  if (!m) return { title: "یافت نشد" };
  return pageMetadata({
    title: `${m.name}؛ ${m.role.split("·")[0].trim()}`,
    description: m.bio,
    path: `/team/${m.slug}`,
    image: m.photo ?? "/og/team.jpg",
    type: "profile",
  });
}

export default function MemberPage(props: PageProps<"/team/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <MemberView params={props.params} />
    </Suspense>
  );
}

async function MemberView({ params }: Pick<PageProps<"/team/[slug]">, "params">) {
  const slug = decodeParam((await params).slug);
  const [member, team] = await Promise.all([getMember(slug), getTeam()]);
  if (!member) notFound();
  const others = team.filter((m) => m.slug !== member.slug).slice(0, 4);
  const areas = member.specialties.map((s) => getCategory(s)).filter((c) => c !== undefined);

  return (
    <>
      <section className="on-dark noise relative isolate overflow-hidden bg-navy-950 pt-28 pb-16 text-ivory sm:pt-36 sm:pb-24">
        <div className="girih-bg absolute inset-0 -z-10 opacity-[0.06]" />
        <div className="breathe absolute -top-40 -left-40 -z-10 size-[34rem] rounded-full bg-glow/20 blur-3xl" />
        <div className="container-x grid items-center gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <div className="rise relative mx-auto w-full max-w-xs lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2.4rem] bg-linear-to-br from-glow/40 to-sea-500/30 blur-xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/15">
              <Avatar member={member} sizes="22rem" />
            </div>
          </div>
          <div>
            <div className="rise">
              <Breadcrumbs items={[{ label: "تیم وکلا", href: "/team" }, { label: member.name }]} />
            </div>
            <h1 className="rise mt-6 text-4xl leading-[1.35] font-extrabold sm:text-5xl" style={stagger(1)}>
              {member.name}
            </h1>
            <p className="rise mt-3 text-lg text-glow" style={stagger(2)}>
              {member.role}
            </p>
            {member.education && (
              <p className="rise mt-4 flex items-center gap-2 text-ivory/70" style={stagger(3)}>
                <Icon name="graduation" className="size-5 text-glow" /> {member.education}
              </p>
            )}
            <p className="rise mt-6 max-w-2xl text-[1.05rem] leading-[2.1] text-ivory/80" style={stagger(4)}>
              {member.bio}
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={stagger(5)}>
              <a href="#consult" className="btn btn-primary">
                رزرو مشاوره با {member.name.split(" ").slice(-2).join(" ")}
              </a>
              <a href={site.phone.href} className="btn btn-ghost">
                <Icon name="phone" className="size-4 text-glow" /> تماس
              </a>
            </div>
          </div>
        </div>
      </section>

      {areas.length > 0 && (
        <section className="section">
          <div className="container-x">
            <h2 className="h-section reveal">حوزه‌های تخصصی</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {areas.map((c, i) => (
                <li key={c.slug} className="reveal" style={stagger(i)}>
                  <Link href={`/services/${c.slug}`} className="card card-hover glow-border flex items-center gap-3 p-5">
                    <span className="grid size-11 place-items-center rounded-xl bg-sea-100 text-sea-500">
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <span className="font-bold">{c.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {others.length > 0 && <TeamSection members={others} title="سایر اعضای تیم" />}
      <ConsultSection page={`/team/${member.slug}`} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl(`/team/${member.slug}`),
          mainEntity: {
            "@type": "Person",
            name: member.name,
            jobTitle: member.role,
            description: member.bio,
            ...(member.photo ? { image: absoluteUrl(member.photo.src) } : {}),
            ...(member.education ? { hasCredential: { "@type": "EducationalOccupationalCredential", name: member.education } } : {}),
            knowsAbout: areas.map((a) => a.title),
            worksFor: { "@id": ldId.org },
          },
        }}
      />
    </>
  );
}
