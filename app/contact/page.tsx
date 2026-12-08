import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/data/site";
import { categories } from "@/lib/validation/enquiry";

export const metadata: Metadata = { title: "Contact: Start a Project", description: "Tell David Nepando about your business and what you want to build. Project enquiries from Namibia and Southern Africa.", alternates: { canonical: "/contact" } };

export default async function Contact({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initial = categories.find((c) => c === category);
  return (
    <>
      <PageHero label="Contact" title="Let's engineer something meaningful." lead="Tell us about your business, your challenge and what you want to build." crumbs={[{ name: "Contact", path: "/contact" }]} />
      <section className="section"><div className="container split" style={{ gridTemplateColumns: "1.6fr 1fr" }}>
        <div><EnquiryForm initialCategory={initial} /></div>
        <aside style={{ display: "grid", gap: 24, alignContent: "start" }}>
          <div className="notice"><div className="label">Direct</div>
            {site.email ? <p><a className="accent" href={`mailto:${site.email}`}>{site.email}</a></p> : <p className="muted">Business email not configured yet.</p>}
            {site.whatsapp ? <p><a className="accent" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p> : <p className="muted">WhatsApp not configured yet.</p>}
            <p style={{ margin: 0 }} className="muted">{site.location}</p></div>
          {site.calendly && <div className="notice"><div className="label">Consultation</div><a className="btn" href={site.calendly} target="_blank" rel="noopener noreferrer">Book a call ↗</a></div>}
          <div className="notice"><div className="label">Payments</div><p style={{ margin: 0 }} className="muted">Projects start with a written quotation. Payment by bank/EFT is supported.</p></div>
        </aside>
      </div></section>
    </>
  );
}
