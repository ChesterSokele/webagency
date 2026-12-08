import { z } from "zod";

export const projectTypes = ["Website development", "E-commerce", "Web application", "Automation", "Integrations", "Maintenance", "Other"] as const;
export const budgets = ["Under NAD 10,000 / ZAR 10,000", "NAD 10,000 – 30,000 / ZAR 10,000 – 30,000", "NAD 30,000 – 75,000 / ZAR 30,000 – 75,000", "NAD 75,000+ / ZAR 75,000+", "Not sure yet", "Custom"] as const;
export const timelines = ["As soon as possible", "Within 1 month", "1 – 3 months", "3+ months", "Flexible"] as const;
export const maintenanceOptions = ["Prepaid maintenance", "Maintenance after the first year", "Monthly maintenance", "Not sure yet"] as const;

const clean = (max: number) => z.string().trim().max(max).transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F<>]/g, ""));

export const enquirySchema = z.object({
  name: clean(120).pipe(z.string().min(2, "Please enter your full name.")),
  company: clean(120).optional().default(""),
  email: z.string().trim().max(200).pipe(z.email("Please enter a valid email address.")),
  whatsapp: clean(30).refine((v) => v === "" || /^\+?[0-9 ()-]{7,20}$/.test(v), "Use digits with an optional + country code.").optional().default(""),
  country: clean(80).pipe(z.string().min(2, "Please enter your country.")),
  projectType: z.enum(projectTypes, { error: "Please choose a project type." }),
  description: clean(4000).pipe(z.string().min(20, "Please describe your project in at least 20 characters.")),
  budget: z.enum(budgets, { error: "Please choose a budget option." }),
  customBudget: clean(60).optional().default(""),
  timeline: z.enum(timelines, { error: "Please choose a timeline." }),
  maintenance: z.enum(maintenanceOptions, { error: "Please choose a maintenance preference." }),
  additional: clean(3000).optional().default(""),
  consent: z.literal(true, { error: "Please accept the privacy consent." }),
  website: z.string().max(500).optional().default(""), // honeypot, checked in the route
  startedAt: z.number().optional(),
});
export type Enquiry = z.infer<typeof enquirySchema>;
