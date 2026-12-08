import Link from "next/link";
import type { Metadata } from "next";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { Capabilities } from "@/components/sections/Capabilities";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { EcosystemDiagram } from "@/components/ecosystem/EcosystemDiagram";
import { ProcessSteps } from "@/components/sections/Process";
import { CtaBand } from "@/components/sections/CtaBand";
import { publishedProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: { absolute: "Web Development Namibia | Website Developer in Windhoek | David Nepando" },
  description: "Website design, e-commerce, web applications and business automation for businesses in Windhoek, Namibia and Southern Africa. Independent technology brand by David Nepando.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <HeroVisual />
        <div className="container hero-in">
          <div className="status"><span><i className="dot" /> INDEPENDENT TECHNOLOGY BRAND / NAMIBIA</span><span>WINDHOEK, NAMIBIA</span></div>
          <h1>Engineering the Digital Future of Business.</h1>
          <p className="lead">We design, develop and connect digital experiences and intelligent systems that help ambitious businesses move forward.</p>
          <div className="btn-row">
            <Link href="/contact" className="btn primary" data-magnetic>Initiate a project <span className="arr">→</span></Link>
            <Link href="/services" className="btn">Explore our capabilities</Link>
          </div>
        </div>
        <div className="hero-meta"><span>ENGINEERING BEYOND CONVENTION.</span><span>22.5700° S / 17.0836° E</span></div>
      </section>

      <section className="section" id="philosophy">
        <div className="container split">
          <div data-reveal><div className="label">Philosophy</div><p className="statement">Technology should do more than make businesses look modern. <span>It should make them more capable.</span></p></div>
          <div data-reveal data-delay="0.1">
            <p className="lead">Websites, applications and connected systems can shorten response times, reduce repeated manual work and give customers a clearer, faster experience.</p>
            <p>The work starts with how your business operates, then selects the technology that fits, rather than the other way round.</p>
            <Link href="/about" className="btn">About David <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section alt" id="capabilities">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Capabilities</div><h2>Six disciplines. One engineered approach.</h2></div>
          <Capabilities />
        </div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Selected work</div><h2>Verified projects.</h2><p className="lead">Only genuine work is shown here, labelled with its true status.</p></div>
          <ProjectGrid items={publishedProjects} />
          <div style={{ marginTop: 48 }}><Link href="/projects" className="btn">All projects <span className="arr">→</span></Link></div>
        </div>
      </section>

      <section className="section alt" id="technology">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Technology ecosystem</div><h2>Frontend to automation, connected.</h2><p className="lead">Hover or focus a node to see the technologies behind each layer.</p></div>
          <div data-reveal><EcosystemDiagram compact /></div>
          <div style={{ marginTop: 32 }}><Link href="/technology" className="btn">Full ecosystem <span className="arr">→</span></Link></div>
        </div>
      </section>

      <section className="section" id="process">
        <div className="container">
          <div className="sec-head" data-reveal><div className="label">Process</div><h2>Five stages from question to system.</h2></div>
          <ProcessSteps />
        </div>
      </section>

      <section className="section alt" id="about">
        <div className="container split">
          <div data-reveal><div className="label">About</div><h2>David Nepando</h2></div>
          <div data-reveal data-delay="0.1">
            <p className="lead">An independent technology professional in Windhoek focused on engineering digital experiences and practical technology solutions for businesses.</p>
            <Link href="/about" className="btn">Read the full story <span className="arr">→</span></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
