import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/data/site";
import { projectTypes, maintenanceOptions } from "@/lib/validation/enquiry";

export const metadata: Metadata = { title: "Contact: Start a Project", description: "Tell David Nepando about your business and what you want to build. Project enquiries from Namibia and Southern Africa.", alternates: { canonical: "/contact" } };

export default async function Contact({ searchParams }: { searchParams: Promise<{ type?: string; maintenance?: string }> }) {
  const { type, maintenance } = await searchParams;
  const initialType = projectTypes.find((c) => c === type);
  const initialMaintenance = maintenanceOptions.find((c) => c === maintenance);
  return (
    <>
      <PageHero label="Contact" title="Start a project." lead="Tell me about your business and what you need. I will prepare a demonstration so you can see the direction before you commit." crumbs={[{ name: "Contact", path: "/contact" }]} />
      <section className="section"><div className="container split" style={{ gridTemplateColumns: "1.6fr 1fr" }}>
        <div><EnquiryForm initialType={initialType} initialMaintenance={initialMaintenance} /></div>
        <aside style={{ display: "grid", gap: 24, alignContent: "start" }}>
          <div className="notice"><div className="label">Direct</div>
            {site.email ? <p><a className="accent" href={`mailto:${site.email}`}>{site.email}</a></p> : <p className="muted">Business email not configured yet.</p>}
            {site.whatsapp ? <p><a className="accent" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p> : <p className="muted">WhatsApp not configured yet.</p>}
            <p style={{ margin: 0 }} className="muted">{site.location}</p></div>
          {site.calendly && <div className="notice"><div className="label">Consultation</div><a className="btn" href={site.calendly} target="_blank" rel="noopener noreferrer">Book a call ↗</a></div>}
          <div className="notice"><div className="label">Payments</div><p style={{ margin: 0 }} className="muted">Price is agreed in writing after the demonstration: 50% deposit to start, 50% at handover.</p></div>
        </aside>
      </div></section>
    </>
  );
}
