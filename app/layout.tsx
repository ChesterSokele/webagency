import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/animations/Motion";
import { ConsentAnalytics } from "@/components/layout/ConsentAnalytics";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceBusinessLd, websiteLd } from "@/lib/seo/jsonld";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "David Nepando | Web Development & Business Systems in Windhoek, Namibia", template: "%s | David Nepando" },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, locale: "en_NA", title: "David Nepando | Engineering the digital future of business", description: site.description },
  twitter: { card: "summary_large_image", title: "David Nepando", description: site.description },
};
export const viewport: Viewport = { themeColor: "#080B10", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <ConsentAnalytics />
        <JsonLd data={serviceBusinessLd} />
        <JsonLd data={websiteLd} />
      </body>
    </html>
  );
}
