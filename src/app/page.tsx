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
          "@type": "LegalService",
          name: site.fullName,
          alternateName: site.latinName,
          description: site.description,
          url: site.url,
          logo: `${site.url}/icon.svg`,
          image: `${site.url}/og.jpg`,
          telephone: site.phone.href.replace("tel:", ""),
          email: site.email,
          address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: "تهران", addressCountry: "IR" },
          areaServed: "IR",
          knowsAbout: services.map((s) => s.title),
          sameAs: [site.instagram, site.telegram, site.linkedin],
        }}
      />
    </>
  );
}
