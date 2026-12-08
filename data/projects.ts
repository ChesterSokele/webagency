export type ProjectStatus = "Live" | "Prototype" | "Concept" | "In development";

export type Project = {
  slug: string;
  name: string;
  category: "Website" | "Web application" | "Booking" | "Management system";
  status: ProjectStatus;
  type: string;
  summary: string;
  objective: string;
  solution: string;
  design: string;
  tech: string[];
  features: string[];
  outcomes: string[]; // verified outcomes only; leave empty if none
  liveUrl?: string;
  /** Unverified projects stay hidden until David confirms the details. */
  published: boolean;
  mockup: { url: string; lines: string[] };
};

/**
 * ADD PROJECTS HERE. Only set `published: true` for work that is genuinely David's
 * and whose details have been confirmed. Never invent outcomes or metrics.
 */
export const projects: Project[] = [
  {
    slug: "tsawises-car-rental",
    name: "Tsawises Car Rental & Tours",
    category: "Website",
    status: "Live",
    type: "Car rental and self-drive tour business website (Namibia)",
    summary: "Multi-page marketing and enquiry website for a Namibian 4x4 car rental and self-drive travel operator.",
    objective: "Present the fleet, self-drive itineraries, destinations and travel guidance in a way that turns visitors into reservation enquiries.",
    solution:
      "A structured multi-page site covering fleet, safaris, self-drive routes, destinations, a travel guide and FAQ, with validated enquiry forms delivered to a reservations mailbox and a travel assistant.",
    design: "Editorial, photography-led layout with clear route and fleet pages and enquiry calls to action throughout.",
    tech: ["HTML", "CSS", "JavaScript", "PHP (enquiry handler)", "XML sitemap", "Structured data"],
    features: ["Fleet and vehicle pages", "Self-drive itinerary pages", "Destination guides", "Validated enquiry forms", "Travel assistant", "Search-focused landing pages"],
    outcomes: [],
    liveUrl: "https://tsawisescarrental.com",
    published: true,
    mockup: { url: "tsawisescarrental.com", lines: ["Fleet", "Self-drive", "Destinations", "Enquire"] },
  },
  // Candidates to verify with David before publishing:
  { slug: "ripley-safaris", name: "Ripley Safaris", category: "Website", status: "Concept", type: "TO CONFIRM", summary: "TO CONFIRM", objective: "", solution: "", design: "", tech: [], features: [], outcomes: [], published: false, mockup: { url: "", lines: [] } },
  { slug: "smart-ride-sharing", name: "Smart Ride-Sharing System", category: "Web application", status: "Prototype", type: "TO CONFIRM", summary: "TO CONFIRM", objective: "", solution: "", design: "", tech: [], features: [], outcomes: [], published: false, mockup: { url: "", lines: [] } },
  { slug: "recruitment-management", name: "Recruitment Management System", category: "Management system", status: "Prototype", type: "TO CONFIRM", summary: "TO CONFIRM", objective: "", solution: "", design: "", tech: [], features: [], outcomes: [], published: false, mockup: { url: "", lines: [] } },
];

export const publishedProjects = projects.filter((p) => p.published);
