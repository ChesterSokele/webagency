"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";

function Shot({ p, priority }: { p: Project; priority?: boolean }) {
  const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <a className={`shot${p.image ? "" : " none"}`} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name}`}>
      {p.image ? (
        <>
          <div className="shot-bar"><i /><i /><i /><span style={{ marginLeft: 8 }}>{host}</span></div>
          <Image src={p.image} alt={`Screenshot of the ${p.name} website homepage`} fill sizes={p.size === "lg" ? "(max-width: 860px) 100vw, 1220px" : "(max-width: 860px) 100vw, 600px"} priority={priority} />
        </>
      ) : <div><div className="ind">No preview</div><p className="muted mono" style={{ fontSize: 12, margin: "8px 0 0" }}>{host}<br />Awaiting confirmation</p></div>}
    </a>
  );
}

export function ProjectGrid({ items, filterable = false }: { items: Project[]; filterable?: boolean }) {
  const inds = ["All", ...Array.from(new Set(items.map((p) => p.industry.split(" · ")[0].split(" & ")[0])))];
  const [f, setF] = useState("All");
  const shown = items.filter((p) => f === "All" || p.industry.startsWith(f));
  return (
    <>
      {filterable && (
        <div className="filters" role="group" aria-label="Filter projects by industry">
          {inds.map((c) => <button key={c} aria-pressed={f === c} onClick={() => setF(c)}>{c}</button>)}
        </div>
      )}
      <div className="work-grid">
        {shown.map((p, i) => (
          <article key={p.slug} className={`work${p.size === "lg" ? " lg" : ""}`} data-reveal>
            <Shot p={p} priority={i === 0} />
            <div className="work-meta"><h3>{p.name}</h3><span className="ind">{p.industry}</span></div>
            <p style={{ margin: 0 }}>{p.summary}</p>
            {p.note && !p.verified && <p className="mono accent" style={{ fontSize: 12, margin: 0 }}>{p.note}</p>}
            <div className="btn-row">
              <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Visit website ↗</a>
              {p.verified && <Link className="btn" href={`/projects/${p.slug}`}>View project <span className="arr">→</span></Link>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
