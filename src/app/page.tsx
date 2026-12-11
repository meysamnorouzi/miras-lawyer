import { Banner } from "@/components/sections/Banner";
import { BestFeatures } from "@/components/sections/BestFeatures";
import { BlogSection } from "@/components/sections/BlogSection";
import { ConsultSection } from "@/components/sections/ConsultSection";
import { Department } from "@/components/sections/Department";
import { FaqSection } from "@/components/sections/FaqSection";
import { Hero } from "@/components/sections/Hero";
import { International } from "@/components/sections/International";
import { NeedLawyer } from "@/components/sections/NeedLawyer";
import { Problems } from "@/components/sections/Problems";
import { QuickCallback } from "@/components/sections/QuickCallback";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Stats } from "@/components/sections/Stats";
import { TeamSection } from "@/components/sections/TeamSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { VideoIntro } from "@/components/sections/VideoIntro";
import { WhyMiras } from "@/components/sections/WhyMiras";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/content/services";
import { homeFaqs, site } from "@/content/site";
import { getTeam } from "@/lib/data";
import { absoluteUrl, ldId, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${site.name} | ${site.tagline}`,
  absoluteTitle: true,
  description: site.metaDescription,
  path: "/",
  image: "/og.jpg",
});

export default async function HomePage() {
  const team = await getTeam();
  return (
    <>
      <Hero />
      <QuickCallback />
      <ServicesGrid />
      <Stats />
      <WhyMiras />
      <NeedLawyer />
      <Problems />
      <Banner />
      <BestFeatures />
      <Department />
      <VideoIntro />
      <TeamSection members={team.slice(0, 4)} />
      <Testimonials />
      <International />
      <ConsultSection />
      <FaqSection faqs={homeFaqs} />
      <BlogSection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${site.url}/#webpage`,
          url: site.url,
          name: `${site.name} | ${site.tagline}`,
          description: site.description,
          inLanguage: "fa-IR",
          isPartOf: { "@id": ldId.website },
          about: { "@id": ldId.org },
          primaryImageOfPage: `${site.url}/og.jpg`,
          mainEntity: {
            "@type": "OfferCatalog",
            name: "خدمات وکیل میراث",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.summary, url: absoluteUrl(`/services/${s.slug}`), provider: { "@id": ldId.org } },
            })),
          },
        }}
      />
    </>
  );
}
