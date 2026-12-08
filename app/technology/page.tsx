import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { EcosystemDiagram } from "@/components/ecosystem/EcosystemDiagram";
import { CtaBand } from "@/components/sections/CtaBand";
import { techGroups } from "@/data/technologies";

export const metadata: Metadata = { title: "Technology Ecosystem", description: "The frontend, backend, database and integration technologies used to build business websites and systems.", alternates: { canonical: "/technology" } };

export default function Technology() {
  return (
    <>
      <PageHero label="Technology" title="An ecosystem selected per business, not per habit." lead="Every layer is chosen according to what your business needs." crumbs={[{ name: "Technology", path: "/technology" }]} />
      <section className="section"><div className="container"><div data-reveal><EcosystemDiagram /></div></div></section>
      <section className="section alt"><div className="container">
        <div className="sec-head"><div className="label">Layers</div><h2>The stack, layer by layer.</h2><p className="lead">Filled tags are established; muted tags are skills currently being developed.</p></div>
        <div className="layers" data-reveal>
          {techGroups.map((g) => (
            <div className="layer" key={g.id}><div className="lh">{g.label}<small>{g.layer} — {g.blurb}</small></div>
              <div className="tags">{g.items.map((t) => <span key={t.name} className={`tag ${t.level === "established" ? "cy" : "dim"}`}>{t.name}{t.level === "developing" ? " · developing" : ""}</span>)}</div></div>
          ))}
        </div>
      </div></section>
      <section className="section"><div className="container split">
        <div data-reveal><div className="label">Principle</div><h2>Architecture follows requirements.</h2></div>
        <div data-reveal><p className="lead">A brochure site, an online store and an internal booking system need different foundations. Forcing all three onto one stack wastes budget or limits growth.</p><p>During discovery the architecture is chosen against your traffic, content workflow, integrations, budget and long-term maintenance, and the reasoning is explained in plain language.</p></div>
      </div></section>
      <CtaBand />
    </>
  );
}
