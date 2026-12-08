import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publishedProjects } from "@/data/projects";
import { PageHero } from "@/components/ui/PageHero";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { CtaBand } from "@/components/sections/CtaBand";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => publishedProjects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = publishedProjects.find((x) => x.slug === slug);
  return p ? { title: `${p.name} Case Study`, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } } : {};
}

const Block = ({ l, children }: { l: string; children: React.ReactNode }) => <div data-reveal style={{ marginBottom: 56 }}><div className="label">{l}</div>{children}</div>;

export default async function Case({ params }: P) {
  const { slug } = await params;
  const p = publishedProjects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero label={`${p.category} · ${p.status}`} title={p.name} lead={p.summary} crumbs={[{ name: "Projects", path: "/projects" }, { name: p.name, path: `/projects/${p.slug}` }]} />
      <section className="section"><div className="container">
        <div style={{ marginBottom: 72 }} data-reveal><BrowserMockup p={p} /><p className="muted mono" style={{ fontSize: 11, marginTop: 10 }}>Illustrative interface mockup, not a screenshot.</p></div>
        <div className="split">
          <div>
            <Block l="Overview"><p className="lead">{p.type}</p></Block>
            <Block l="Objective"><p>{p.objective}</p></Block>
            <Block l="Solution"><p>{p.solution}</p></Block>
            <Block l="Design approach"><p>{p.design}</p></Block>
          </div>
          <div>
            <Block l="Technologies"><div className="tags">{p.tech.map((t) => <span className="tag" key={t}>{t}</span>)}</div></Block>
            <Block l="Key features"><ul className="list">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></Block>
            <Block l="Verified outcomes">{p.outcomes.length ? <ul className="list">{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul> : <p className="muted">No measured outcomes have been verified for this project, so none are claimed.</p>}</Block>
            {p.liveUrl && <a className="btn primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit live project ↗</a>}
          </div>
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
