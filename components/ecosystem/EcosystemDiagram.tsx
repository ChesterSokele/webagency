"use client";
import { useState } from "react";
import { techGroups } from "@/data/technologies";

const W = 900, H = 460, cx = W / 2, cy = H / 2;
const pos = [[150, 70], [450, 40], [750, 70], [800, 230], [750, 390], [450, 420], [150, 390]];

export function EcosystemDiagram({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState("frontend");
  const info = techGroups.find((g) => g.id === active)!;
  return (
    <div className="eco">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Technology ecosystem: seven connected areas around a business system">
        {techGroups.map((g, i) => {
          const [x, y] = pos[i]; const d = `M${cx} ${cy} Q${(cx + x) / 2} ${cy - (y < cy ? 40 : -40)} ${x} ${y}`;
          return <g key={g.id}><path className="flow-path" d={d} /><path className="flow-pulse" style={{ animationDelay: `${i * 0.55}s` }} d={d} pathLength={100} /></g>;
        })}
        <g className="hub"><circle cx={cx} cy={cy} r="54" /><circle cx={cx} cy={cy} r="64" strokeOpacity=".25" fill="none" /><text x={cx} y={cy - 2} textAnchor="middle">YOUR</text><text x={cx} y={cy + 14} textAnchor="middle">BUSINESS</text></g>
        {techGroups.map((g, i) => {
          const [x, y] = pos[i];
          return (
            <g key={g.id} className={`node${active === g.id ? " active" : ""}`} tabIndex={0} role="button" aria-pressed={active === g.id} aria-label={g.label}
              onMouseEnter={() => setActive(g.id)} onFocus={() => setActive(g.id)} onClick={() => setActive(g.id)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(g.id))}>
              <rect x={x - 78} y={y - 24} width="156" height="48" rx="4" />
              <text x={x} y={y + 4} textAnchor="middle">{g.label.toUpperCase().slice(0, 18)}</text>
            </g>
          );
        })}
      </svg>
      <div className="eco-detail" aria-live="polite">
        <div className="label">{info.label}</div>
        <p style={{ marginBottom: 12 }}>{info.blurb}</p>
        {!compact && <div className="tags">{info.items.map((t) => <span key={t.name} className={`tag ${t.level === "used" ? "cy" : "dim"}`}>{t.name}{t.level === "learning" ? " · learning" : ""}</span>)}</div>}
      </div>
    </div>
  );
}
