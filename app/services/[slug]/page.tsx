import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.title} in Namibia`, description: `${s.short} ${s.problem} Based in Windhoek, serving Namibia and Southern Africa.`, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHero label="Service" title={s.title} lead={s.short} crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} />
      <section className="section"><div className="container split">
        <div data-reveal><div className="label">The problem</div><p className="lead">{s.problem}</p><div className="label" style={{ marginTop: 40 }}>Typical deliverables</div><ul className="list">{s.deliverables.map((i) => <li key={i}>{i}</li>)}</ul></div>
        <div data-reveal data-delay="0.1">
          {s.note && <div className="notice" style={{ marginBottom: 32 }}><div className="label">Important</div><p style={{ margin: 0 }}>{s.note}</p></div>}
          <p className="lead">Scope, price and timeline are agreed in writing after you have seen a demonstration. Nothing is promised before your requirements are understood.</p>
          <div className="btn-row"><Link href={`/contact?type=${encodeURIComponent(s.category)}`} className="btn primary" data-magnetic>Start a project <span className="arr">→</span></Link><Link href="/process" className="btn">How it works</Link></div>
        </div>
      </div></section>
      <CtaBand />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.short, provider: { "@type": "Person", name: "David Nepando" }, areaServed: ["Namibia", "Southern Africa"] }} />
    </>
  );
}
