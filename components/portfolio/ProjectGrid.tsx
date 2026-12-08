"use client";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { BrowserMockup } from "@/components/ui/BrowserMockup";

export function ProjectGrid({ items, filterable = false }: { items: Project[]; filterable?: boolean }) {
  const cats = ["All", ...Array.from(new Set(items.map((p) => p.category)))];
  const [f, setF] = useState("All");
  const shown = items.filter((p) => f === "All" || p.category === f);
  return (
    <>
      {filterable && cats.length > 2 && (
        <div className="filters" role="group" aria-label="Filter projects">
          {cats.map((c) => <button key={c} aria-pressed={f === c} onClick={() => setF(c)}>{c}</button>)}
        </div>
      )}
      <div className="grid c2" style={{ background: "none", border: 0, gap: "clamp(32px,5vw,64px)" }}>
        {shown.map((p) => (
          <article key={p.slug} className="project" data-reveal>
            <Link href={`/projects/${p.slug}`} aria-label={`${p.name} case study`}><BrowserMockup p={p} /></Link>
            <div className="proj-meta"><h3>{p.name}</h3><span className="tag cy">{p.status.toUpperCase()}</span></div>
            <span className="mono muted" style={{ fontSize: 12, letterSpacing: ".12em" }}>{p.category.toUpperCase()}</span>
            <p style={{ margin: 0 }}>{p.summary}</p>
            <div className="tags">{p.tech.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            <div className="btn-row">
              <Link className="btn" href={`/projects/${p.slug}`}>Case study <span className="arr">→</span></Link>
              {p.liveUrl && <a className="btn" href={p.liveUrl} target="_blank" rel="noopener noreferrer">View project ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
