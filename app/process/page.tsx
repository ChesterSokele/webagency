import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProcessTimeline } from "@/components/sections/Process";
import { Maintenance } from "@/components/sections/Maintenance";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = { title: "Process: From Demonstration to Launch", description: "See the demo first, agree the price in writing, pay 50% to start and 50% at handover. How website projects with David Nepando work.", alternates: { canonical: "/process" } };

export default function Process() {
  return (
    <>
      <PageHero label="Process" title="From first concept to launch." lead="A clear, transparent process. You see the direction before committing, agree on the price, and follow a structured path to launch." crumbs={[{ name: "Process", path: "/process" }]} />
      <section className="section"><div className="container"><ProcessTimeline /></div></section>
      <section className="section alt"><div className="container split">
        <div data-reveal><div className="label">In writing</div><h2>The agreement defines everything.</h2></div>
        <div data-reveal><p className="lead">The written agreement or proposal sets the project scope, price, timeline, included revisions and delivery terms before development begins. You are never asked to pay the full amount upfront.</p></div>
      </div></section>
      <section className="section"><div className="container">
        <div className="sec-head" data-reveal><div className="label">After launch</div><h2>Your website doesn&apos;t stop at launch.</h2><p className="lead">Technology needs attention. Choose a maintenance arrangement that works with your business and keep your digital presence performing over time.</p></div>
        <Maintenance full />
      </div></section>
      <CtaBand />
    </>
  );
}
