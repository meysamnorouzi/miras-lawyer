import type { Metadata } from "next";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { Stats } from "@/components/sections/Stats";
import { TeamGrid } from "@/components/sections/TeamSection";
import { PageHero } from "@/components/ui/PageHero";
import { getTeam } from "@/lib/data";

export const metadata: Metadata = {
  title: "تیم وکلای میراث",
  description: "آشنایی با وکلای پایه یک دادگستری و کارشناسان متخصص دپارتمان وکیل میراث در دعاوی ارث، وصیت و ترکه.",
  alternates: { canonical: "/team" },
};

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
