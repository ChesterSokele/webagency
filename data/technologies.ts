export type Level = "established" | "developing";
export type Tech = { name: string; level: Level };
export type TechGroup = { id: string; label: string; layer: string; blurb: string; items: Tech[] };

// Skill levels are editable placeholders: David should confirm each one before launch.
export const techGroups: TechGroup[] = [
  { id: "frontend", label: "Frontend", layer: "Client interface", blurb: "What visitors see and touch.", items: [
    { name: "HTML", level: "established" }, { name: "CSS", level: "established" }, { name: "React", level: "established" },
    { name: "Next.js", level: "established" }, { name: "TypeScript", level: "developing" }, { name: "Tailwind CSS", level: "established" } ] },
  { id: "backend", label: "Backend", layer: "Business logic", blurb: "Rules, processing and server-side behaviour.", items: [
    { name: "Node.js", level: "established" }, { name: "Java", level: "established" }, { name: "Spring Boot", level: "developing" }, { name: "Python", level: "developing" } ] },
  { id: "data", label: "Databases", layer: "Data layer", blurb: "Where business information lives.", items: [
    { name: "PostgreSQL", level: "established" }, { name: "Supabase", level: "established" }, { name: "Firebase", level: "established" }, { name: "Firestore", level: "established" } ] },
  { id: "integrations", label: "Integrations", layer: "External services", blurb: "How systems exchange data.", items: [
    { name: "REST APIs", level: "established" }, { name: "Webhooks", level: "established" }, { name: "Authentication", level: "established" }, { name: "Third-party services", level: "established" } ] },
  { id: "tools", label: "Development tools", layer: "Tooling", blurb: "How work is built and shipped.", items: [
    { name: "Git", level: "established" }, { name: "GitHub", level: "established" }, { name: "VS Code", level: "established" },
    { name: "IntelliJ IDEA", level: "established" }, { name: "Postman", level: "established" } ] },
];
