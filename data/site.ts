export const site = {
  name: "David Nepando",
  tagline: "Engineering Beyond Convention.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  location: "Windhoek, Namibia",
  description:
    "David Nepando is an independent web developer in Windhoek, Namibia building business websites, e-commerce, web applications and automation for Namibian and Southern African businesses.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Work" },
  { href: "/technology", label: "Technology" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
