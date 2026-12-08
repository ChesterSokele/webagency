import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { caseStudies } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/projects", "/technology", "/process", "/about", "/contact", ...services.map((s) => `/services/${s.slug}`), ...caseStudies.map((p) => `/projects/${p.slug}`)];
  return paths.map((p) => ({ url: site.url + p, lastModified: new Date() }));
}
