import type { Metadata, Viewport } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import Atmosphere from "@/components/global/Atmosphere";
import LanguagePrompt from "@/components/global/LanguagePrompt";
import { LanguageProvider } from "@/components/global/LanguageProvider";
import SmoothScroll from "@/components/global/SmoothScroll";
import StoreProvider from "@/components/global/StoreProvider";
import { en } from "@/content";
import { getPublicSiteData } from "@/lib/site-data";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const site = en.site;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: en.meta.defaultTitle,
    template: en.meta.titleTemplate,
  },
  description: en.meta.description,
  keywords: en.meta.keywords,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: en.ogLocale,
    url: site.url,
    siteName: site.name,
    title: en.meta.ogTitle,
    description: en.meta.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.twitterTitle,
    description: en.meta.twitterDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#04121f",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  slogan: site.tagline,
  telephone: site.phoneInternational,
  address: {
    "@type": "PostalAddress",
    streetAddress: en.meta.streetAddress,
    addressLocality: en.meta.addressLocality,
    addressCountry: "BD",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneInternational,
    contactType: en.meta.contactType,
    areaServed: "BD",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const dynamicData = await getPublicSiteData();
  return (
    <html lang="en" className={`${hind.variable} lang-en`}>
      <body>
        <LanguageProvider dynamicData={dynamicData}>
          <SmoothScroll>
            <StoreProvider>
              <Atmosphere />
              <div className="site-shell">{children}</div>
            </StoreProvider>
          </SmoothScroll>
          <LanguagePrompt />
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
