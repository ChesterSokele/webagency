import { z } from "zod";

export const categories = ["Corporate website", "E-commerce website", "Web application", "Business automation", "API integration", "Website redesign", "Maintenance", "Other"] as const;
export const budgets = [
  "Under NAD 10,000 / ZAR 10,000", "NAD 10,000 – 30,000 / ZAR 10,000 – 30,000", "NAD 30,000 – 75,000 / ZAR 30,000 – 75,000",
  "NAD 75,000+ / ZAR 75,000+", "Not sure yet", "Custom",
] as const;
export const contactMethods = ["Email", "WhatsApp", "Phone call"] as const;

const clean = (max: number) => z.string().trim().max(max).transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F<>]/g, ""));

export const enquirySchema = z.object({
  name: clean(120).pipe(z.string().min(2, "Please enter your full name.")),
  company: clean(120).optional().default(""),
  email: z.string().trim().max(200).pipe(z.email("Please enter a valid email address.")),
  whatsapp: clean(30).refine((v) => v === "" || /^\+?[0-9 ()-]{7,20}$/.test(v), "Use digits with an optional + country code.").optional().default(""),
  country: clean(80).pipe(z.string().min(2, "Please enter your country.")),
  category: z.enum(categories, { error: "Please choose a project category." }),
  budget: z.enum(budgets, { error: "Please choose a budget option." }),
  customBudget: clean(60).optional().default(""),
  launchDate: clean(20).optional().default(""),
  description: clean(4000).pipe(z.string().min(20, "Please describe your project in at least 20 characters.")),
  contactMethod: z.enum(contactMethods, { error: "Please choose a contact method." }),
  consent: z.literal(true, { error: "Please accept the privacy consent." }),
  website: z.string().max(500).optional().default(""), // honeypot: must stay empty; checked in the route
  startedAt: z.number().optional(),
});
export type Enquiry = z.infer<typeof enquirySchema>;
