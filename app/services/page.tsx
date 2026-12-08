import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Capabilities } from "@/components/sections/Capabilities";
import { CtaBand } from "@/components/sections/CtaBand";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "Web Development Services in Namibia",
  description: "Corporate websites, e-commerce, custom web applications, business automation, API integration and maintenance for businesses in Windhoek, Namibia and Southern Africa.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero label="Capabilities" title="Digital systems for businesses in Namibia and Southern Africa." lead="Six capabilities, each delivered from Windhoek and scoped to the real needs of your business." crumbs={[{ name: "Capabilities", path: "/services" }]} />
      <section className="section"><div className="container"><Capabilities /></div></section>
      <section className="section alt"><div className="container split">
        <div data-reveal><div className="label">Regional focus</div><h2>Built in Windhoek, delivered across the region.</h2></div>
        <div data-reveal><p className="lead">Work is based in Windhoek and delivered remotely, so businesses elsewhere in Namibia and Southern Africa can be supported without needing a local office.</p><p>Pricing can be quoted in NAD or ZAR. <Link className="accent" href="/contact">Tell me about your project</Link>.</p></div>
      </div></section>
      <section className="section"><div className="container narrow"><div className="sec-head"><div className="label">FAQ</div><h2>Common questions</h2></div><FAQ /></div></section>
      <CtaBand />
    </>
  );
}
