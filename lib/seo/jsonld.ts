import { site } from "@/data/site";

export const personLd = {
  "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.url,
  jobTitle: "Independent technology professional",
  address: { "@type": "PostalAddress", addressLocality: "Windhoek", addressCountry: "NA" },
};
export const serviceBusinessLd = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, url: site.url, description: site.description,
  areaServed: [{ "@type": "Country", name: "Namibia" }, { "@type": "Place", name: "Southern Africa" }],
  address: { "@type": "PostalAddress", addressLocality: "Windhoek", addressCountry: "NA" },
  founder: { "@type": "Person", name: site.name },
};
export const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url };
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: site.url + it.path })),
});
export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
