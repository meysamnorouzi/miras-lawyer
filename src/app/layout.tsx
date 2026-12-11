import type { Metadata, Viewport } from "next";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { site } from "@/content/site";
import { fontFaceCss, fontPreloads } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.fullName,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.fullName }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#07142a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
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
      </body>
    </html>
  );
}
