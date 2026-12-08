import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { publishedProjects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects & Case Studies", description: "Verified web projects by David Nepando, each labelled with its true status.", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <>
      <PageHero label="Work" title="Websites and systems I have built." lead="Each project links to the live site where one exists. Prototypes and concepts are labelled as such." crumbs={[{ name: "Projects", path: "/projects" }]} />
      <section className="section"><div className="container"><ProjectGrid items={publishedProjects} filterable /></div></section>
      <CtaBand />
    </>
  );
}
