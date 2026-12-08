import Link from "next/link";

const opts = [
  { k: "A", t: "Prepaid maintenance", p: "Pay for an agreed period in advance.", m: "Prepaid maintenance" },
  { k: "B", t: "Maintenance after the first year", p: "Start paying after the first year. What is covered before and after is set out in your agreement.", m: "Maintenance after the first year" },
  { k: "C", t: "Monthly maintenance", p: "Pay monthly under an agreed plan. Scope and price depend on the package.", m: "Monthly maintenance" },
];
const covers = ["Website updates and content changes", "Software and dependency updates", "Security checks", "Backups and recovery support", "Performance monitoring and optimisation", "Technical troubleshooting", "Domain and hosting assistance, where included in the agreement"];

export function Maintenance({ full = false }: { full?: boolean }) {
  return (
    <>
      <div className="grid c3" data-reveal>
        {opts.map((o) => (
          <div key={o.k} className="opt">
            <span className="letter">OPTION {o.k}</span><h3>{o.t}</h3><p>{o.p}</p>
            <span className="price">Pricing: request a maintenance quote</span>
            <Link className="btn" href={`/contact?maintenance=${encodeURIComponent(o.m)}`}>Request a quote <span className="arr">→</span></Link>
          </div>
        ))}
      </div>
      {full && (
        <div className="split" style={{ marginTop: 56 }} data-reveal>
          <div><div className="label">Can cover</div><ul className="list">{covers.map((c) => <li key={c}>{c}</li>)}</ul></div>
          <div className="notice"><div className="label">Third-party costs</div><p style={{ margin: 0 }}>Maintenance is separate from the build. Domains, hosting, paid software and external services are third-party costs, set out in your agreement.</p></div>
        </div>
      )}
    </>
  );
}
