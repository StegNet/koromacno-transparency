import type { Metadata, Viewport } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/config/site";
import { JsonLd } from "@/components/json-ld";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  authors: [{ name: site.publisher.name, url: "https://stegnet.com" }],
  publisher: site.publisher.name,
  category: "environment",
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3f5f4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hr">
      <body className="flex min-h-dvh flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            description: site.description,
            inLanguage: "hr",
            publisher: {
              "@type": "NGO",
              name: site.publisher.name,
              taxID: site.publisher.oib,
              email: site.publisher.email,
              url: "https://stegnet.com",
              address: { "@type": "PostalAddress", addressLocality: site.publisher.address, addressCountry: "HR" },
            },
          }}
        />
        <SiteHeader />
        <main id="sadrzaj" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
