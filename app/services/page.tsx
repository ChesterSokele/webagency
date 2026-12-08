import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Website Development Services in Namibia",
  description: "Business websites, corporate sites, e-commerce, web applications, automation, integrations and maintenance for businesses in Windhoek, Namibia and Southern Africa.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero label="Services" title="Digital services for businesses in Namibia and Southern Africa." lead="Seven services, each delivered from Windhoek and scoped to what your business actually needs." crumbs={[{ name: "Services", path: "/services" }]} />
      <section className="section"><div className="container">
        {services.map((s, i) => (
          <article key={s.slug} className="split" style={{ padding: "48px 0", borderTop: "1px solid var(--line)" }} data-reveal>
            <div><div className="label">{String(i + 1).padStart(2, "0")}</div><h2 style={{ fontSize: "clamp(1.7rem,3vw,2.4rem)" }}>{s.title}</h2><p className="lead" style={{ marginTop: 16 }}>{s.short}</p></div>
            <div>
              <p><span className="mono accent" style={{ fontSize: 12 }}>PROBLEM SOLVED · </span>{s.problem}</p>
              <ul className="list" style={{ marginBottom: 24 }}>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
              <div className="btn-row"><Link href={`/services/${s.slug}`} className="btn">Details <span className="arr">→</span></Link><Link href={`/contact?type=${encodeURIComponent(s.category)}`} className="btn primary">Start a project</Link></div>
            </div>
          </article>
        ))}
      </div></section>
      <CtaBand />
    </>
  );
}
