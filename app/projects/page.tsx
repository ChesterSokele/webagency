import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Portfolio: Websites Built in Namibia", description: "Websites built for Namibian and Southern African businesses.", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <>
      <PageHero label="Work" title="Websites built for real businesses." lead="Screenshots from the live sites." crumbs={[{ name: "Projects", path: "/projects" }]} />
      <section className="section"><div className="container"><ProjectGrid items={projects} filterable /></div></section>
      <CtaBand />
    </>
  );
}
