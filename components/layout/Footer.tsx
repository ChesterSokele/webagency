import Link from "next/link";
import { site, nav } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="brand" style={{ marginBottom: 16 }}><i aria-hidden /> DAVID NEPANDO</div>
            <p style={{ maxWidth: 420 }}>{site.tagline} Independent technology brand based in {site.location}, serving businesses across Namibia and Southern Africa.</p>
            {site.email && <p><a className="accent" href={`mailto:${site.email}`}>{site.email}</a></p>}
          </div>
          <div><h4>Navigate</h4><ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></div>
          <div><h4>Capabilities</h4><ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} DAVID NEPANDO</span><span>WINDHOEK, NAMIBIA</span></div>
      </div>
    </footer>
  );
}
