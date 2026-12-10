import type { Metadata, Viewport } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/animations/Motion";
import { ConsentAnalytics } from "@/components/layout/ConsentAnalytics";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceBusinessLd, websiteLd } from "@/lib/seo/jsonld";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Local Web Agency (LWA) | Web Design & Development in Windhoek, Namibia", template: "%s | Local Web Agency" },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, locale: "en_NA", title: "Local Web Agency | Websites for Namibian businesses", description: site.description },
  twitter: { card: "summary_large_image", title: "Local Web Agency", description: site.description },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#050706" }, { media: "(prefers-color-scheme: light)", color: "#eef4f0" }], colorScheme: "dark light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sora.variable} ${inter.variable} ${mono.variable}`}>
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
