import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { EcosystemDiagram } from "@/components/ecosystem/EcosystemDiagram";
import { CtaBand } from "@/components/sections/CtaBand";
import { techGroups } from "@/data/technologies";

export const metadata: Metadata = { title: "Technology Ecosystem", description: "The frontend, backend, database, API, automation and hosting technologies used to build business websites and systems in Namibia.", alternates: { canonical: "/technology" } };

export default function Technology() {
  return (
    <>
      <PageHero label="Technology" title="How it all fits together." lead="Seven connected areas. Select one." crumbs={[{ name: "Technology", path: "/technology" }]} />
      <section className="section"><div className="container"><div data-reveal><EcosystemDiagram /></div></div></section>
      <section className="section alt"><div className="container">
        <div className="sec-head"><div className="label">The stack</div><h2>Used, and still learning.</h2><p className="lead">Green: in use. Dashed: still learning.</p></div>
        <div className="layers" data-reveal>
          {techGroups.map((g) => (
            <div className="layer" key={g.id}><div className="lh">{g.label}<small>{g.blurb}</small></div>
              <div className="tags">{g.items.map((t) => <span key={t.name} className={`tag ${t.level === "used" ? "cy" : "dim"}`}>{t.name}{t.level === "learning" ? " · learning" : ""}</span>)}</div></div>
          ))}
        </div>
      </div></section>
      <section className="section"><div className="container split">
        <div data-reveal><div className="label">Principle</div><h2>The right tools for the job.</h2></div>
        <div data-reveal><p className="lead">Each project gets the tools it needs, not one stack for everything.</p></div>
      </div></section>
      <CtaBand />
    </>
  );
}
