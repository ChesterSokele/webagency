import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo/jsonld";
import { LineField } from "@/components/animations/LineField";

export function PageHero({ label, title, lead, crumbs }: { label: string; title: React.ReactNode; lead?: string; crumbs: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="page-hero">
      <LineField density={0.5} />
      <div className="container">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          {all.map((c, i) => <span key={c.path}>{i > 0 && " / "}{i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</span>)}
        </nav>
        <div className="label">{label}</div>
        <h1 style={{ fontSize: "clamp(2.3rem,5.6vw,4.8rem)", maxWidth: 1000 }}>{title}</h1>
        {lead && <p className="lead" style={{ marginTop: 28 }}>{lead}</p>}
      </div>
      <JsonLd data={breadcrumbLd(all)} />
    </section>
  );
}
