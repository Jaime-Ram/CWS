import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import NietInBeheer from "@/components/NietInBeheer";
import OfferteBron from "@/components/OfferteBron";
import { site } from "@/data/site";
import { organizationSchema } from "@/lib/seo";

const indexable = process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV;

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Legionellapreventie & BRL 6010 risicoanalyse | Clean Water Systems",
    template: "%s | Clean Water Systems",
  },
  description: site.description,
  applicationName: site.legalName,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  robots: {
    // Previews en het testdomein niet indexeren, alleen productie.
    index: indexable,
    follow: true,
    googleBot: { index: indexable, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: site.url,
    siteName: site.legalName,
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#001f43",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" className={interTight.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[9999] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-white"
        >
          Naar hoofdinhoud
        </a>
        <main id="main">{children}</main>
        <NietInBeheer>
          <Footer />
          <OfferteBron />
        </NietInBeheer>
        <JsonLd data={organizationSchema} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: site.url,
            name: site.legalName,
            inLanguage: "nl-NL",
            publisher: { "@id": `${site.url}/#organization` },
          }}
        />
      </body>
    </html>
  );
}
