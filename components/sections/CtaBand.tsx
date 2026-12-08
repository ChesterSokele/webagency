import Link from "next/link";
import { site } from "@/data/site";

export function CtaBand({ title = "Have a project in mind?", text = "Tell me about your business. I will prepare a demonstration so you can see the direction before you commit." }: { title?: string; text?: string }) {
  return (
    <section className="section alt">
      <div className="container split">
        <div data-reveal><div className="label">Start</div><h2>{title}</h2></div>
        <div data-reveal data-delay="0.1">
          <p className="lead">{text}</p>
          <div className="btn-row">
            <Link href="/contact" className="btn primary" data-magnetic>Start a project <span className="arr">→</span></Link>
            {site.calendly && <a className="btn" href={site.calendly} target="_blank" rel="noopener noreferrer">Book a consultation</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
