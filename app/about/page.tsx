import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = { title: "About Local Web Agency, Windhoek Web Studio", description: "An independent web studio in Windhoek, Namibia, building websites for Namibian and Southern African businesses.", alternates: { canonical: "/about" } };

/* PORTRAIT: add the real photo at public/portrait/david.jpg, then set HAS_PORTRAIT = true. */
const HAS_PORTRAIT = false;

export default function About() {
  return (
    <>
      <PageHero label="About" title="A small studio. Direct service." crumbs={[{ name: "About", path: "/about" }]} />
      <section className="section"><div className="container split">
        <div data-reveal>
          <div className="portrait">
            {HAS_PORTRAIT ? <Image src="/portrait/david.jpg" alt="Portrait of the founder" fill sizes="(max-width: 900px) 100vw, 560px" priority /> : <div><div className="label" style={{ justifyContent: "center" }}>Portrait</div><p className="muted mono" style={{ fontSize: 12, margin: 0 }}>REPLACEABLE PLACEHOLDER<br />public/portrait/david.jpg</p></div>}
          </div>
        </div>
        <div data-reveal data-delay="0.1">
          <p className="lead">Local Web Agency (LWA) is an independent web studio in Windhoek, Namibia.</p>
          <p>We combine software development, design and practical problem-solving.</p>
          <p>We work with businesses across Namibia and Southern Africa, and you deal directly with the person building your site.</p>
          <p className="muted mono" style={{ fontSize: 11 }}>DRAFT COPY: REVIEW BEFORE PUBLISHING</p>
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
