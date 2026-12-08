import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProcessTimeline } from "@/components/sections/Process";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = { title: "Process: How Projects Are Delivered", description: "Discover, architect, engineer, deploy, optimize: how web and systems projects are delivered, and where you are involved.", alternates: { canonical: "/process" } };

export default function Process() {
  return (
    <>
      <PageHero label="Process" title="Discover. Architect. Engineer. Deploy. Optimize." lead="A clear sequence with clear checkpoints. Timelines depend on scope and are estimated in writing after discovery, never promised in advance." crumbs={[{ name: "Process", path: "/process" }]} />
      <section className="section"><div className="container"><ProcessTimeline /></div></section>
      <section className="section alt"><div className="container split">
        <div data-reveal><div className="label">Communication</div><h2>You are never guessing where the project stands.</h2></div>
        <div data-reveal><ul className="list"><li>One direct point of contact: David.</li><li>Agreed checkpoints for review and feedback.</li><li>Updates by email or WhatsApp, whichever you prefer.</li><li>Scope changes are discussed and agreed before they affect cost or time.</li></ul></div>
      </div></section>
      <CtaBand />
    </>
  );
}
