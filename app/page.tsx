import Link from "next/link";
import type { Metadata } from "next";
import { HeroVisual } from "@/components/hero/HeroVisual";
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
  title: { absolute: "Web Developer in Windhoek, Namibia | Website Design & Development | David Nepando" },
  description: "David Nepando builds business websites, e-commerce and web applications for companies in Windhoek, Namibia and Southern Africa. See a demonstration before you commit.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <HeroVisual />
        <div className="container hero-in">
          <div className="status"><i className="dot" /> INDEPENDENT TECHNOLOGY BRAND</div>
          <h1>Engineering the Digital Future of <em>Business.</em></h1>
          <p className="lead">Digital experiences, websites and practical technology solutions built for businesses ready to move forward.</p>
          <div className="btn-row">
            <Link href="/contact" className="btn primary" data-magnetic>Start a Project <span className="arr">→</span></Link>
            <Link href="/projects" className="btn">Explore My Work</Link>
          </div>
        </div>
        <div className="hero-meta"><span>ENGINEERING BEYOND CONVENTION.</span><span>WINDHOEK, NAMIBIA</span></div>
      </section>

      <section className="section" id="intro">
        <div className="container split">
          <div data-reveal><div className="label">Introduction</div><p className="statement">I help businesses establish a stronger digital presence. <span>Not just a website, a more capable business.</span></p></div>
          <div data-reveal data-delay="0.1">
            <p className="lead">I design and build digital experiences, websites and practical technology solutions that help ambitious businesses operate more effectively.</p>
            <p>Based in Windhoek, I work with businesses across Namibia and Southern Africa. You see a demonstration of the direction before you commit.</p>
            <Link href="/about" className="btn">About David <span className="arr">→</span></Link>
          </div>
        </div>
      </section>
      <ScrollLine />

      <section className="section" id="services">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Services</div><h2>What I build.</h2></div>
          <Capabilities />
        </div>
      </section>

      <section className="section alt" id="work">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Selected work</div><h2>Real websites, live today.</h2><p className="lead">Each project links to the live site.</p></div>
          <ProjectGrid items={projects.slice(0, 4)} />
          <div style={{ marginTop: 56 }}><Link href="/projects" className="btn">All projects <span className="arr">→</span></Link></div>
        </div>
      </section>
      <ScrollLine flip />

      <section className="section" id="technology">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Technology ecosystem</div><h2>Every layer, connected.</h2><p className="lead">Hover or focus an area to see what sits behind it.</p></div>
          <div data-reveal><EcosystemDiagram compact /></div>
          <div style={{ marginTop: 32 }}><Link href="/technology" className="btn">Full ecosystem <span className="arr">→</span></Link></div>
        </div>
      </section>

      <section className="section alt" id="process">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Process</div><h2>From first concept to launch.</h2><p className="lead">A clear, transparent process. You see the direction before committing, agree on the price, and follow a structured path to launch.</p></div>
          <ProcessSteps />
          <div style={{ marginTop: 32 }}><Link href="/process" className="btn">See the full process <span className="arr">→</span></Link></div>
        </div>
      </section>

      <section className="section" id="maintenance">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Maintenance</div><h2>Your website doesn&apos;t stop at launch.</h2><p className="lead">Technology needs attention. Choose a maintenance arrangement that works with your business and keep your digital presence performing over time.</p></div>
          <Maintenance />
        </div>
      </section>

      <section className="section alt" id="about">
        <div className="container split">
          <div data-reveal><div className="label">About</div><h2>David Nepando</h2></div>
          <div data-reveal data-delay="0.1">
            <p className="lead">An independent technology professional in Windhoek focused on building digital experiences and practical technology solutions for businesses.</p>
            <Link href="/about" className="btn">Read more <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section" id="faq"><div className="container" style={{ maxWidth: 900 }}><div className="sec-head"><div className="label">FAQ</div><h2>Common questions</h2></div><FAQ /></div></section>
      <CtaBand />
    </>
  );
}
