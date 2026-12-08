import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { personLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = { title: "About David Nepando, Web Developer in Windhoek", description: "David Nepando is an independent technology professional in Windhoek, Namibia, building websites and practical technology solutions for businesses.", alternates: { canonical: "/about" } };

/* PORTRAIT: add the real photo at public/portrait/david.jpg, then set HAS_PORTRAIT = true. */
const HAS_PORTRAIT = false;

export default function About() {
  return (
    <>
      <PageHero label="About" title="An independent technology brand with ambition." crumbs={[{ name: "About", path: "/about" }]} />
      <section className="section"><div className="container split">
        <div data-reveal>
          <div className="portrait">
            {HAS_PORTRAIT ? <Image src="/portrait/david.jpg" alt="Portrait of David Nepando" fill sizes="(max-width: 900px) 100vw, 560px" priority /> : <div><div className="label" style={{ justifyContent: "center" }}>Portrait</div><p className="muted mono" style={{ fontSize: 12, margin: 0 }}>REPLACEABLE PLACEHOLDER<br />public/portrait/david.jpg</p></div>}
          </div>
        </div>
        <div data-reveal data-delay="0.1">
          <p className="lead">David Nepando is an independent technology professional focused on building digital experiences and practical technology solutions for businesses.</p>
          <p>His work brings together software development, digital design, systems thinking and business problem-solving.</p>
          <p>Based in Windhoek, Namibia, he works with businesses across Namibia and Southern Africa. It is a personal brand, so you work directly with David.</p>
          <p className="muted mono" style={{ fontSize: 11 }}>DRAFT COPY: REVIEW BEFORE PUBLISHING</p>
        </div>
      </div></section>
      <CtaBand />
      <JsonLd data={personLd} />
    </>
  );
}
