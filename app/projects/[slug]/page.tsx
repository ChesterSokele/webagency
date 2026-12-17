import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/projects";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudies.find((x) => x.slug === slug);
  return p ? { title: `${p.name}: Website Project`, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } } : {};
}

const Block = ({ l, children }: { l: string; children: React.ReactNode }) => <div data-reveal style={{ marginBottom: 48 }}><div className="label">{l}</div>{children}</div>;

export default async function Case({ params }: P) {
  const { slug } = await params;
  const p = caseStudies.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero label={p.industry} title={p.name} lead={p.summary} crumbs={[{ name: "Projects", path: "/projects" }, { name: p.name, path: `/projects/${p.slug}` }]} />
      <section className="section"><div className="container">
        {p.image && <a className="shot" href={p.url} target="_blank" rel="noopener noreferrer" style={{ marginBottom: 72 }} aria-label={`Visit ${p.name}`}><Image src={p.image} alt={`Screenshot of the ${p.name} website homepage`} fill sizes="1220px" priority /></a>}
        <div className="split">
          <div>
            <Block l="Overview"><p className="lead">{p.summary}</p></Block>
            <Block l="Industry"><p>{p.industry}</p></Block>
            <Block l="Live website"><a className="btn primary" href={p.url} target="_blank" rel="noopener noreferrer">Visit website ↗</a></Block>
          </div>
          <div>
            <Block l="What the website provides"><ul className="list">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul></Block>
            <Block l="Outcomes"><p className="muted">No measured results have been supplied for this project, so none are claimed.</p></Block>
            {p.note && <p className="mono muted" style={{ fontSize: 12 }}>{p.note}</p>}
          </div>
        </div>
        <p className="muted mono" style={{ fontSize: 11 }}>Details reflect what is visible on the live site, at the time of inspection.</p>
      </div></section>
      <CtaBand />
    </>
  );
}
