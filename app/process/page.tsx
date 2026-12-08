import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProcessTimeline } from "@/components/sections/Process";
import { Maintenance } from "@/components/sections/Maintenance";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = { title: "Process: From Demonstration to Launch", description: "See a demo first, agree the price in writing, pay 50% to start and 50% at handover.", alternates: { canonical: "/process" } };

export default function Process() {
  return (
    <>
      <PageHero label="Process" title="From first concept to launch." lead="See a demo first. Agree the price. Pay in two parts." crumbs={[{ name: "Process", path: "/process" }]} />
      <section className="section"><div className="container"><ProcessTimeline /></div></section>
      <section className="section alt"><div className="container split">
        <div data-reveal><div className="label">In writing</div><h2>The agreement defines everything.</h2></div>
        <div data-reveal><p className="lead">A written agreement sets scope, price, timeline, revisions and delivery terms before work starts. You never pay in full upfront.</p></div>
      </div></section>
      <section className="section"><div className="container">
        <div className="sec-head" data-reveal><div className="label">After launch</div><h2>Your website doesn&apos;t stop at launch.</h2><p className="lead">Choose the maintenance plan that suits you.</p></div>
        <Maintenance full />
      </div></section>
      <CtaBand />
    </>
  );
}
