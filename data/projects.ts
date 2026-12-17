export type Project = {
  slug: string;
  name: string;
  industry: string;
  url: string;
  /** Real screenshot captured from the live site (public/work). Omitted when the site could not be reached. */
  image?: string;
  size: "lg" | "md";
  summary: string;
  /** Only things visible on the live site at the time of inspection. */
  highlights: string[];
  /** false = site could not be inspected; description must be confirmed by the owner. */
  verified: boolean;
  note?: string;
};

/** Inspected 2026-12-09. Add new work here; never add outcomes or metrics that were not supplied. */
export const projects: Project[] = [
  {
    slug: "tsawises-car-rental", name: "Tsawises Car Rental", industry: "Tourism & car rental", url: "https://tsawisescarrental.com/", image: "/work/tsawises.jpg", size: "lg", verified: true,
    summary: "Car rental, self-drive holidays, guided safaris and private fly-in journeys presented through one travel brand for Namibia.",
    highlights: ["Choose-your-journey entry: car rental, self-drive, safaris and private air", "Route planning, itineraries and a travel guide", "Fleet presentation and a trip assistant", "Quote request and WhatsApp contact"],
  },
  {
    slug: "tri-land-tours", name: "Tri-land Tours", industry: "Tourism · golf & safari", url: "https://trilandtours.com/", image: "/work/triland.jpg", size: "md", verified: true,
    summary: "Handcrafted golf safaris and Big Five safari tours across Namibia, Botswana and Zimbabwe, with day-by-day itineraries.",
    highlights: ["Editorial, photography-led journey pages", "Day-by-day itineraries by route", "Quote on request"],
  },
  {
    slug: "ripley-safaris", name: "Ripley Safaris", industry: "Hunting safaris", url: "https://ripleysafaris.com/", image: "/work/ripley.jpg", size: "md", verified: true,
    summary: "Guided plains-game hunting safaris near Rustenburg, South Africa, with cross-border Namibia hunts on request.",
    highlights: ["Safari packages with fixed pricing structure", "Species, reserve and gallery sections", "Booking enquiry call to action"],
  },
  {
    slug: "erisable-safaris", name: "Erisable Safaris", industry: "Tourism · safari packages", url: "https://erisablesafaris.com/", image: "/work/erisable.jpg", size: "md", verified: true,
    summary: "A Windhoek-based safari operator website selling Namibia holiday packages: family, school, camping, self-drive and guided tours.",
    highlights: ["Package listings and a price comparison section", "Custom package quote form", "Traveller experiences section"],
  },
  {
    slug: "si-all-logistics", name: "SI All Logistics and Trading CC", industry: "Logistics & trade", url: "https://sialllogistics.com/", image: "/work/siall.jpg", size: "md", verified: true,
    summary: "A Windhoek logistics provider covering import and export, customs, and road, sea and air freight, plus sports apparel and food and beverage supply.",
    highlights: ["Service divisions: logistics, sports apparel, food and beverage", "Four-step booking-to-delivery explanation", "Request-a-quote call to action"],
  },
  {
    slug: "goma-investments", name: "GOMA Investments CC", industry: "Corporate & investment", url: "https://gomainvestmentscc.com/", image: "/work/goma.jpg", size: "md", verified: true,
    summary: "Corporate site for a Windhoek close corporation active in agriculture trade, mining operations and defence partnerships.",
    highlights: ["Three strategic pillars presentation", "About, sectors, products and FAQ pages", "Partner enquiry call to action"],
  },
  {
    slug: "kay-one-beauty", name: "Kay-One Beauty", industry: "Beauty & salon", url: "https://chestersokele.github.io/Kay-One-Beauty/", image: "/work/kayone.jpg", size: "md", verified: true,
    summary: "A Windhoek salon site with a service menu, team, reviews, gallery and a booking prompt.",
    highlights: ["Categorised service list", "Team, reviews and gallery sections", "Book Now call to action"],
    note: "Hosted on GitHub Pages.",
  },
  {
    slug: "elite-namibian-horse-safaris", name: "Elite Horse Safari Namibia", industry: "Tourism · horse safaris", url: "https://elitenamibianhorsesafaris.com/", image: "/work/elite.jpg", size: "md", verified: true,
    summary: "Horseback safaris in Namibia, riding through the Namib Desert, Skeleton Coast and Etosha, with camping and guides.",
    highlights: ["Safari packages section", "Testimonials and FAQ pages", "Book Now and WhatsApp contact"],
  },
  {
    slug: "ronpan-tours", name: "Ronpan Tours", industry: "Tourism", url: "https://ronpantours.com/", size: "md", verified: false,
    summary: "Portfolio entry supplied by the owner. The site is currently behind a login prompt, so no description is published yet.",
    highlights: [], note: "NEEDS CONFIRMATION: site returned a login prompt (HTTP 401) on 9 Dec 2026.",
  },
];

export const caseStudies = projects.filter((p) => p.verified);
