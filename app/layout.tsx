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
  title: { default: "LocalWebAgency | Web Design & Development in Windhoek, Namibia", template: "%s | LocalWebAgency" },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, locale: "en_NA", title: "LocalWebAgency | Websites for Namibian businesses", description: site.description },
  twitter: { card: "summary_large_image", title: "LocalWebAgency", description: site.description },
};
export const viewport: Viewport = { themeColor: "#050706", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${mono.variable}`}>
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
