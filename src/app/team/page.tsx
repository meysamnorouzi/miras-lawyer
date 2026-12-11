import type { Metadata } from "next";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { Stats } from "@/components/sections/Stats";
import { TeamGrid } from "@/components/sections/TeamSection";
import { PageHero } from "@/components/ui/PageHero";
import { getTeam } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "تیم وکلای متخصص ارث",
  description: "آشنایی با وکلای پایه یک دادگستری و کارشناسان متخصص دپارتمان وکیل میراث در دعاوی ارث، وصیت، مالیات بر ارث و تقسیم ترکه.",
  path: "/team",
  image: "/og/team.jpg",
});

export default async function TeamPage() {
  const team = await getTeam();
  return (
    <>
      <PageHero
        title="تیم وکیل میراث"
        lead="وکلای پایه یک، مشاوران مالیاتی و کارشناسان ثبت؛ تیمی که تنها در حوزه ارث و ترکه کار می‌کند و هر پرونده را تا نتیجه نهایی همراهی می‌کند."
        crumbs={[{ label: "تیم وکلا" }]}
        eyebrow="اعضای دپارتمان"
      />
      <section className="section">
        <div className="container-x">
          <TeamGrid members={team} />
        </div>
      </section>
      <Stats />
      <ConsultSection page="/team" />
    </>
  );
}
