import { ScrollLine } from "@/components/animations/ScrollLine";

export const stages = [
  { n: "01", id: "understand", t: "Understand the project", d: "You submit an enquiry explaining what your business needs.", pay: "" },
  { n: "02", id: "demonstration", t: "Receive a demonstration", d: "We build a demo so you can see the direction before committing. It is a preview, not necessarily a finished site.", pay: "No payment yet" },
  { n: "03", id: "agree", t: "Agree on the price", d: "Like the demo? We agree price, scope, deliverables and timeline in writing before development begins.", pay: "Written agreement" },
  { n: "04", id: "deposit", t: "Pay the first 50% deposit", d: "You pay 50% of the agreed price. Development starts once the deposit and scope are confirmed.", pay: "50% deposit" },
  { n: "05", id: "review", t: "Development and review", d: "We build the site and present it for review. Included revisions follow the agreed scope.", pay: "" },
  { n: "06", id: "handover", t: "Pay the remaining 50%", d: "You pay the remaining 50% when the finished site is ready. It is then handed over or launched as agreed.", pay: "Remaining 50%" },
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
