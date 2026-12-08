export const site = {
  name: "David Nepando",
  tagline: "Engineering Beyond Convention.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  location: "Windhoek, Namibia",
  description:
    "Independent technology brand in Windhoek, Namibia. Website development, e-commerce, web applications, business automation and systems integration for businesses across Namibia and Southern Africa.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Capabilities" },
  { href: "/projects", label: "Work" },
  { href: "/technology", label: "Technology" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
