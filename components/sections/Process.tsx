import { ScrollLine } from "@/components/animations/ScrollLine";

export const stages = [
  { n: "01", id: "understand", t: "Understand the project", d: "You submit an enquiry explaining what your business needs.", pay: "" },
  { n: "02", id: "demonstration", t: "Receive a demonstration", d: "I create and present a website demonstration so you can experience the proposed direction before committing. It is a preview of the proposed website, not necessarily a completed production site.", pay: "No payment yet" },
  { n: "03", id: "agree", t: "Agree on the price", d: "If you like the demonstration, we discuss and agree the final price, scope, deliverables and timeline. The agreed terms are documented in a written agreement or proposal before development begins.", pay: "Written agreement" },
  { n: "04", id: "deposit", t: "Pay the first 50% deposit", d: "You pay 50% of the agreed project price. Development begins after the deposit and the agreed scope are confirmed.", pay: "50% deposit" },
  { n: "05", id: "review", t: "Development and review", d: "I build the website and present it for review. Any included revisions follow the agreed scope.", pay: "" },
  { n: "06", id: "handover", t: "Pay the remaining 50%", d: "You pay the outstanding 50% when the completed website is ready for final handover. The site is handed over or launched according to the agreed payment and delivery terms.", pay: "Remaining 50%" },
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
          <span className="tl-num">STEP {s.n} / 06</span>
          <h2 style={{ fontSize: "clamp(1.7rem,3.4vw,2.8rem)" }}>{s.t}</h2>
          <p className="lead" style={{ margin: 0 }}>{s.d}</p>
          {s.pay && <span className="pay">{s.pay}</span>}
        </article>
      ))}
    </div>
  );
}

export { ScrollLine };
