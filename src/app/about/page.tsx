import type { Metadata } from "next";
import { MediaBlock } from "@/components/article/MediaBlock";
import { BestFeatures } from "@/components/sections/BestFeatures";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { Stats } from "@/components/sections/Stats";
import { TeamSection } from "@/components/sections/TeamSection";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/content/images";
import { department, site, whyMiras } from "@/content/site";
import { getTeam } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { stagger } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "درباره دپارتمان وکیل میراث",
  description: `آشنایی با ${site.fullName}؛ دپارتمانی متمرکز بر دعاوی ارث، وصیت و تقسیم ترکه با وکلای پایه یک و پیگیری تا نتیجه نهایی.`,
  path: "/about",
  image: "/og/about.jpg",
});

const values = [
  { icon: "scale", title: "انصاف", text: "حق هر وارث، نه بیشتر و نه کمتر." },
  { icon: "lock", title: "رازداری", text: "اسرار خانواده، امانت ماست." },
  { icon: "handshake", title: "صلح‌محوری", text: "اول گفتگو، بعد دادگاه." },
  { icon: "route", title: "پیگیری", text: "تا نتیجه نهایی کنار شما هستیم." },
];

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <>
      <PageHero
        title={`درباره ${site.name}`}
        lead="ما باور داریم ارث، پیش از آنکه پرونده‌ای حقوقی باشد، داستان یک خانواده است؛ و هر خانواده سزاوار آرامش است."
        crumbs={[{ label: "درباره ما" }]}
        eyebrow={site.latinName}
        overlap
      />

      <div className="container-x relative z-10 -mt-14 sm:-mt-24">
        <div className="reveal-scale">
          <MediaBlock media={{ kind: "image", image: images.about }} />
        </div>
      </div>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="prose-miras">
            <h2 className="reveal !mt-0">داستان ما</h2>
            {department.text.map((t, i) => (
              <p key={i} className="reveal" style={stagger(i)}>
                {t}
              </p>
            ))}
            <p className="reveal">{whyMiras.lead}</p>
            <h2 className="reveal">مأموریت ما</h2>
            <p className="reveal">
              کوتاه کردن مسیر پرپیچ‌وخم ارث برای خانواده‌ها؛ با دانش تخصصی، شفافیت کامل در هزینه‌ها و احترام به روابط خانوادگی. ما در
              هر پرونده، ابتدا راه صلح را می‌آزماییم و تنها زمانی به دادگاه می‌رویم که حق موکل از راه دیگری قابل وصول نباشد.
            </p>
          </div>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.title} className="reveal card p-6" style={stagger(i)}>
                <span className="grid size-12 place-items-center rounded-2xl bg-navy-800 text-glow">
                  <Icon name={v.icon} className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{v.title}</h3>
                <p className="mt-1 text-sm leading-7 text-navy-900/60">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stats />
      <BestFeatures />
      <TeamSection members={team.slice(0, 4)} />
      <ConsultSection page="/about" title="با ما در ارتباط باشید" />
    </>
  );
}
