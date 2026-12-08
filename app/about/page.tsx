import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { personLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = { title: "About David Nepando", description: "David Nepando is an independent technology professional in Windhoek, Namibia, building websites and business systems for Southern African businesses.", alternates: { canonical: "/about" } };

/* PORTRAIT: drop the real photo at public/portrait/david.jpg and set HAS_PORTRAIT = true. */
const HAS_PORTRAIT = false;

export default function About() {
  return (
    <>
      <PageHero label="About" title="An independent technology brand with serious ambition." crumbs={[{ name: "About", path: "/about" }]} />
      <section className="section"><div className="container split">
        <div data-reveal>
          <div className="portrait">
            {HAS_PORTRAIT ? <Image src="/portrait/david.jpg" alt="Portrait of David Nepando" fill sizes="(max-width: 900px) 100vw, 560px" priority /> : <div><div className="label" style={{ justifyContent: "center" }}>Portrait</div><p className="muted mono" style={{ fontSize: 12, margin: 0 }}>REPLACEABLE PLACEHOLDER<br />public/portrait/david.jpg</p></div>}
          </div>
        </div>
        <div data-reveal data-delay="0.1">
          <p className="lead">David Nepando is an independent technology professional focused on engineering digital experiences and practical technology solutions for businesses.</p>
          <p>His work brings together software development, digital design, systems thinking and business problem-solving.</p>
          <p>Based in Windhoek, Namibia, he aims to help businesses across Southern Africa build stronger digital foundations.</p>
          <p className="muted mono" style={{ fontSize: 11 }}>DRAFT COPY: REVIEW BEFORE PUBLISHING</p>
        </div>
      </div></section>
      <section className="section alt"><div className="container"><div className="grid c3" data-reveal>
        {[["Technology philosophy", "Technology should make a business more capable, not just more modern-looking."],
          ["Capabilities", "Websites, e-commerce, web applications, automation, integrations and maintenance."],
          ["Development interests", "Full-stack web development, backend systems, data and integrations."],
          ["Regional focus", "Windhoek, Namibia and the wider Southern African region, delivered remotely."],
          ["Values", "Honesty about scope, clear communication and work built to last."],
          ["Scale", "A personal brand, not a large agency. You work directly with David."]].map(([t, d]) => <div className="card" key={t} style={{ minHeight: 200 }}><h3>{t}</h3><p>{d}</p></div>)}
      </div></div></section>
      <CtaBand />
      <JsonLd data={personLd} />
    </>
  );
}
