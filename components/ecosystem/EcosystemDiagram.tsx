"use client";
import { useState } from "react";
import { techGroups } from "@/data/technologies";

const nodes = [
  { id: "frontend", x: 20, title: "FRONTEND", sub: "Client interface" },
  { id: "backend", x: 215, title: "BACKEND", sub: "Business logic" },
  { id: "data", x: 410, title: "DATABASE", sub: "Data layer" },
  { id: "integrations", x: 605, title: "APIs", sub: "External services" },
  { id: "automation", x: 800, title: "AUTOMATION", sub: "Workflows" },
];
const automation = { blurb: "Webhooks and workflows that move data between systems automatically.", items: [{ name: "Webhooks", level: "established" }, { name: "n8n workflows (prepared)", level: "developing" }] };

export function EcosystemDiagram({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState("backend");
  const info = active === "automation" ? { label: "Automation", ...automation } : techGroups.find((g) => g.id === active)!;
  return (
    <div className="eco">
      <svg viewBox="0 0 980 150" role="group" aria-label="Technology ecosystem diagram: frontend to backend to database to APIs to automation">
        {nodes.slice(0, -1).map((n, i) => <g key={i}><path className="flow-path" d={`M${n.x + 160} 75 H${nodes[i + 1].x}`} /><path className="flow-pulse" style={{ animationDelay: `${i * 0.7}s` }} d={`M${n.x + 160} 75 H${nodes[i + 1].x}`} pathLength={55} /></g>)}
        {nodes.map((n) => (
          <g key={n.id} className={`node${active === n.id ? " active" : ""}`} tabIndex={0} role="button" aria-pressed={active === n.id} aria-label={`${n.title}: ${n.sub}`}
            onMouseEnter={() => setActive(n.id)} onFocus={() => setActive(n.id)} onClick={() => setActive(n.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(n.id))}>
            <rect x={n.x} y="40" width="160" height="70" />
            <text x={n.x + 16} y="70">{n.title}</text><text className="sub" x={n.x + 16} y="92">{n.sub.toUpperCase()}</text>
          </g>
        ))}
      </svg>
      <div className="eco-detail" aria-live="polite">
        <div className="label">{info.label}</div>
        <p style={{ marginBottom: 12 }}>{info.blurb}</p>
        {!compact && <div className="tags">{info.items.map((t) => <span key={t.name} className={`tag ${t.level === "established" ? "cy" : "dim"}`}>{t.name}{t.level === "developing" ? " · developing" : ""}</span>)}</div>}
      </div>
    </div>
  );
}
