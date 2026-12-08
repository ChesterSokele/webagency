export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  includes: string[];
  note?: string;
  category: string; // maps to enquiry project category
};

export const services: Service[] = [
  {
    slug: "corporate-website-development",
    title: "Corporate Website Engineering",
    short: "Professional, responsive, search-friendly websites.",
    summary:
      "Business websites built to be fast, clear and easy to maintain, with a structure that search engines and customers can both understand.",
    includes: ["Corporate and business websites", "Landing pages", "Professional portfolios", "Website redesigns", "Content management", "Domain and hosting assistance"],
    category: "Corporate website",
  },
  {
    slug: "e-commerce-development",
    title: "E-commerce Development",
    short: "Online stores shaped around how you actually sell.",
    summary: "Product catalogues, carts and checkout experiences designed around your products, stock and order workflow.",
    includes: ["Product catalogues", "Shopping carts", "Checkout experiences", "Inventory integrations", "Payment integrations where supported", "Order management", "Customer experiences"],
    note: "Payment gateway availability depends on provider support for your country and bank arrangements. This is verified with you before a gateway is chosen. Quotations and bank/EFT payment instructions can be used where online payments are not available.",
    category: "E-commerce website",
  },
  {
    slug: "custom-web-applications",
    title: "Custom Web Applications",
    short: "Database-driven tools built for your operation.",
    summary: "Software shaped around your internal processes and customers rather than forcing the business into a generic tool.",
    includes: ["Business dashboards", "Booking systems", "Management systems", "Customer portals", "Internal business applications", "Database-driven applications"],
    category: "Web application",
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    short: "Remove repeated manual work between your tools.",
    summary: "Connect forms, inboxes, spreadsheets and CRMs so routine tasks happen consistently without manual copying.",
    includes: ["Workflow automation", "Form-to-CRM workflows", "Automated notifications", "Data synchronization", "API integrations", "Operational automation"],
    category: "Business automation",
  },
  {
    slug: "api-systems-integration",
    title: "API & Systems Integration",
    short: "Make existing software talk to each other.",
    summary:
      "Most businesses already run several platforms. Integration lets them exchange data through APIs and webhooks so information is entered once and used everywhere it is needed.",
    includes: ["REST API integrations", "Webhooks", "Authentication flows", "Third-party service connections", "Data mapping between systems"],
    category: "API integration",
  },
  {
    slug: "website-maintenance-optimization",
    title: "Website Maintenance & Optimization",
    short: "Keep your site secure, fast and current.",
    summary: "Ongoing care so a website stays reliable after launch.",
    includes: ["Security updates", "Performance monitoring", "Backups", "SEO improvements", "Content updates", "Technical maintenance"],
    category: "Maintenance",
  },
];
