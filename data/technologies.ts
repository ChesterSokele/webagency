export type Level = "used" | "learning";
export type Tech = { name: string; level: Level };
export type TechGroup = { id: string; label: string; blurb: string; items: Tech[] };

// DRAFT classification: David to confirm each item before launch.
export const techGroups: TechGroup[] = [
  { id: "frontend", label: "Frontend", blurb: "What visitors see and use.", items: [{ name: "HTML", level: "used" }, { name: "CSS", level: "used" }, { name: "JavaScript", level: "used" }, { name: "React", level: "used" }, { name: "Next.js", level: "used" }, { name: "Tailwind CSS", level: "used" }, { name: "TypeScript", level: "learning" }] },
  { id: "backend", label: "Backend", blurb: "Business logic and server-side behaviour.", items: [{ name: "Node.js", level: "used" }, { name: "Java", level: "learning" }, { name: "Spring Boot", level: "learning" }, { name: "Python", level: "learning" }] },
  { id: "databases", label: "Databases", blurb: "Where business information lives.", items: [{ name: "Firebase", level: "used" }, { name: "Firestore", level: "used" }, { name: "Supabase", level: "used" }, { name: "PostgreSQL", level: "learning" }] },
  { id: "apis", label: "APIs & integrations", blurb: "How systems exchange data.", items: [{ name: "REST APIs", level: "used" }, { name: "Postman", level: "used" }] },
  { id: "automation", label: "Automation", blurb: "Workflows that remove manual steps.", items: [{ name: "Webhooks", level: "used" }, { name: "n8n (prepared)", level: "learning" }] },
  { id: "hosting", label: "Hosting & deployment", blurb: "Getting work live and keeping it live.", items: [{ name: "Git", level: "used" }, { name: "GitHub", level: "used" }, { name: "Google Cloud", level: "learning" }] },
  { id: "analytics", label: "Analytics & optimisation", blurb: "Measuring and improving performance.", items: [{ name: "Google Analytics 4", level: "used" }, { name: "Search Console", level: "used" }] },
];
