import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Portfolio: Websites Built in Namibia", description: "Real websites by David Nepando for Namibian and Southern African businesses: tourism, logistics, corporate, beauty and more.", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <>
      <PageHero label="Work" title="Websites built for real businesses." lead="Screenshots are captured from the live sites. Entries that could not be inspected are marked for confirmation." crumbs={[{ name: "Projects", path: "/projects" }]} />
      <section className="section"><div className="container"><ProjectGrid items={projects} filterable /></div></section>
      <CtaBand />
    </>
  );
}
