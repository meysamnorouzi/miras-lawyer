import type { Metadata, Viewport } from "next";
import { MotionFx } from "@/components/fx/MotionFx";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { ldId } from "@/lib/seo";
import { fontFaceCss, fontPreloads } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.metaDescription,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.fullName,
  category: "legal",
  keywords: ["وکیل ارث", "وکیل میراث", "گواهی حصر وراثت", "تقسیم ترکه", "وصیت‌نامه", "مالیات بر ارث", "ملک ورثه‌ای", "دعاوی وراث", "وکیل ارث تهران"],
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.fullName,
    title: `${site.name} | ${site.tagline}`,
    description: site.metaDescription,
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.fullName, type: "image/jpeg" }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.tagline}`, description: site.metaDescription, images: ["/og.jpg"] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  alternates: {
    types: { "text/plain": [{ url: "/llms.txt", title: "LLM-readable site summary" }] },
  },
  formatDetection: { telephone: false, email: false, address: false },
  other: { "geo.region": "IR-23", "geo.placename": "Tehran" },
};

export const viewport: Viewport = {
  themeColor: "#07142a",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa-IR" dir="rtl">
      <head>
        {fontPreloads.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type={href.endsWith(".woff") ? "font/woff" : "font/woff2"} crossOrigin="" />
        ))}
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
      </head>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only z-[60] rounded-xl bg-white px-4 py-2 font-bold text-navy-900 focus:not-sr-only focus:fixed focus:top-3 focus:right-3">
          پرش به محتوای اصلی
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <FloatingContact />
        <MotionFx />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": ldId.website,
                url: site.url,
                name: site.name,
                alternateName: [site.fullName, site.latinName],
                description: site.description,
                inLanguage: "fa-IR",
                publisher: { "@id": ldId.org },
              },
              {
                "@type": ["LegalService", "Organization"],
                "@id": ldId.org,
                name: site.fullName,
                alternateName: [site.name, site.latinName],
                url: site.url,
                logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` },
                image: `${site.url}/og.jpg`,
                telephone: site.phone.href.replace("tel:", ""),
                email: site.email,
                priceRange: "$$",
                address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: "تهران", addressRegion: "تهران", addressCountry: "IR" },
                areaServed: [{ "@type": "Country", name: "Iran" }, "Worldwide"],
                availableLanguage: ["fa", "en"],
                openingHoursSpecification: [
                  { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"], opens: "09:00", closes: "19:00" },
                  { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "09:00", closes: "14:00" },
                ],
                sameAs: [site.instagram, site.telegram, site.linkedin],
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
