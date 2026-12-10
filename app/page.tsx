import Link from "next/link";
import type { Metadata } from "next";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { HeroStage } from "@/components/hero/HeroStage";
import { Capabilities } from "@/components/sections/Capabilities";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { EcosystemDiagram } from "@/components/ecosystem/EcosystemDiagram";
import { ProcessSteps } from "@/components/sections/Process";
import { Maintenance } from "@/components/sections/Maintenance";
import { FAQ } from "@/components/sections/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { ScrollLine } from "@/components/animations/ScrollLine";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: { absolute: "Web Design & Development in Windhoek, Namibia | Local Web Agency" },
  description: "Business websites, e-commerce and web apps for companies in Namibia and Southern Africa. See a demo before you commit.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <HeroVisual />
        <div className="container hero-grid">
        <div className="hero-in">
          <div className="status"><i className="dot" /> WINDHOEK, NAMIBIA</div>
          <h1>Engineering the Digital Future of <em>Business.</em></h1>
          <p className="lead">Websites and digital tools for businesses ready to grow.</p>
          <div className="btn-row">
            <Link href="/contact" className="btn primary" data-magnetic>Start a Project <span className="arr">→</span></Link>
            <Link href="/projects" className="btn">Explore My Work</Link>
          </div>
        </div>
        <HeroStage />
        </div>
        <div className="hero-meta"><span>ENGINEERING BEYOND CONVENTION.</span><span>WINDHOEK, NAMIBIA</span></div>
      </section>

      <section className="section" id="intro">
        <div className="container split">
          <div data-reveal><div className="label">Introduction</div><p className="statement">Websites that bring in customers. <span>Built simply, built to last.</span></p></div>
          <div data-reveal data-delay="0.1">
            <p className="lead">Clear, fast, professional websites for local businesses.</p>
            <p>Based in Windhoek. Working across Namibia and Southern Africa.</p>
            <Link href="/about" className="btn">About us <span className="arr">→</span></Link>
          </div>
        </div>
      </section>
      <ScrollLine />

      <section className="section" id="services">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Services</div><h2>What we build.</h2></div>
          <Capabilities />
        </div>
      </section>

      <section className="section alt" id="work">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Selected work</div><h2>Live websites.</h2><p className="lead">Each links to the real site.</p></div>
          <ProjectGrid items={projects.slice(0, 4)} />
          <div style={{ marginTop: 56 }}><Link href="/projects" className="btn">All projects <span className="arr">→</span></Link></div>
        </div>
      </section>
      <ScrollLine flip />

      <section className="section" id="technology">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Technology ecosystem</div><h2>Every layer, connected.</h2><p className="lead">Select an area to explore.</p></div>
          <div data-reveal><EcosystemDiagram compact /></div>
          <div style={{ marginTop: 32 }}><Link href="/technology" className="btn">Full ecosystem <span className="arr">→</span></Link></div>
        </div>
      </section>

      <section className="section alt" id="process">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Process</div><h2>From first concept to launch.</h2><p className="lead">See a demo first. Agree the price. Pay in two parts.</p></div>
          <ProcessSteps />
          <div style={{ marginTop: 32 }}><Link href="/process" className="btn">See the full process <span className="arr">→</span></Link></div>
        </div>
      </section>

      <section className="section" id="maintenance">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Maintenance</div><h2>Your website doesn&apos;t stop at launch.</h2><p className="lead">Choose the maintenance plan that suits you.</p></div>
          <Maintenance />
        </div>
      </section>

      <section className="section alt" id="about">
        <div className="container split">
          <div data-reveal><div className="label">About</div><h2>Local Web Agency</h2></div>
          <div data-reveal data-delay="0.1">
            <p className="lead">An independent web studio in Windhoek, building practical websites for businesses.</p>
            <Link href="/about" className="btn">Read more <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section" id="faq"><div className="container" style={{ maxWidth: 900 }}><div className="sec-head"><div className="label">FAQ</div><h2>Common questions</h2></div><FAQ /></div></section>
      <CtaBand />
    </>
  );
}
