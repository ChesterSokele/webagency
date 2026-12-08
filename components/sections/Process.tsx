export const stages = [
  { n: "01", id: "discover", t: "DISCOVER", d: "Understand the business, customers, goals, requirements and technical constraints.", client: "You explain how the business works and what success looks like. We agree what matters most." },
  { n: "02", id: "architect", t: "ARCHITECT", d: "Define the system architecture, project scope, experience and implementation strategy.", client: "You review and approve the scope and structure before building starts." },
  { n: "03", id: "engineer", t: "ENGINEER", d: "Design, develop, integrate and test the solution.", client: "You see work in progress and give feedback at agreed checkpoints." },
  { n: "04", id: "deploy", t: "DEPLOY", d: "Launch the product, configure infrastructure and verify functionality.", client: "You confirm everything works as agreed before and after launch." },
  { n: "05", id: "optimize", t: "OPTIMIZE", d: "Monitor performance, improve usability and maintain the system.", client: "You decide whether to continue with ongoing maintenance and improvements." },
];

export function ProcessSteps() {
  return (
    <div className="steps" data-reveal>
      {stages.map((s) => <a key={s.n} href={`/process#${s.id}`}><small>{s.n}</small>{s.t}</a>)}
    </div>
  );
}

export function ProcessTimeline() {
  return (
    <div className="timeline" data-tl>
      <div className="tl-rail" aria-hidden><div className="tl-fill" data-tl-fill /></div>
      {stages.map((s) => (
        <article key={s.n} id={s.id} className="tl-item" data-reveal>
          <span className="tl-num">STAGE {s.n} / 05</span>
          <h2 style={{ fontSize: "clamp(1.8rem,3.6vw,3rem)" }}>{s.t}</h2>
          <p className="lead" style={{ margin: 0 }}>{s.d}</p>
          <p className="muted" style={{ margin: 0 }}><span className="mono accent" style={{ fontSize: 12, letterSpacing: ".12em" }}>YOUR ROLE · </span>{s.client}</p>
        </article>
      ))}
    </div>
  );
}
