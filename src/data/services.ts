import type { DeliveryModel, Service } from "@/types/content";
import { photo } from "@/data/photography";

/** Services — FICTIONAL DEMO CONTENT. Fees are indicative samples, not quotes. */
export const services: Service[] = [
  {
    slug: "residential-interior-design",
    name: "Residential Interior Design",
    shortName: "Residential",
    lede: "Homes planned around the way your family actually lives.",
    description: [
      "Most Dhaka apartments are handed over as a set of rooms rather than a home. We rework plans for daily life: where shoes come off, where guests are received, how a helper's room gets daylight, where the prayer mat lives.",
      "We design every surface, light and built-in, and stay involved until the last cushion is placed.",
    ],
    scope: [
      "Measured survey and space planning",
      "Interior architecture, ceilings and lighting",
      "Kitchens, bathrooms and wardrobes",
      "Furniture, textiles and art selection",
    ],
    expectations: [
      "A dedicated designer from first visit to handover",
      "Physical material boards, not just screens",
      "A fixed design fee agreed before work begins",
    ],
    idealFor: "Apartment and duplex owners, from 1,800 sq ft upward",
    image: photo("serviceResidential"),
    relatedProjectSlugs: ["solace-residence", "atria-apartment", "oak-house", "nadi-house"],
  },
  {
    slug: "commercial-interior-design",
    name: "Commercial Interior Design",
    shortName: "Commercial",
    lede: "Client-facing spaces that earn trust before anyone speaks.",
    description: [
      "Clinics, lounges, sales galleries and service centres where first impressions matter. We translate a brand into plan, material and light, and design for heavy daily use.",
    ],
    scope: ["Brand-to-space strategy", "Reception and client areas", "Durable specification", "Signage coordination"],
    expectations: ["Designs tested against operational flow", "Specifications chosen for maintenance", "Phased works where you must stay open"],
    idealFor: "Professional firms, clinics, banks and service businesses",
    image: photo("serviceCommercial"),
    relatedProjectSlugs: ["ledger-lounge", "riverline-sales-gallery"],
  },
  {
    slug: "office-interior-design",
    name: "Office Interior Design",
    shortName: "Office",
    lede: "Workplaces people choose to come back to.",
    description: [
      "We start with how your teams work: focus, calls, collaboration, clients. Then we plan for headcount growth, acoustics, cable management and Dhaka's power realities, including UPS and generator loads.",
    ],
    scope: ["Workplace strategy and test-fits", "Acoustic planning", "MEP coordination", "Furniture procurement"],
    expectations: ["Test-fit within one week of survey", "Clear cost per seat", "Weekend and night works where required"],
    idealFor: "Offices from 3,000 to 30,000 sq ft",
    image: photo("serviceOffice"),
    relatedProjectSlugs: ["form-office", "ledger-lounge"],
  },
  {
    slug: "hospitality-design",
    name: "Restaurant and Hospitality Design",
    shortName: "Hospitality",
    lede: "Rooms that look as good at ten people as at ninety.",
    description: [
      "Cafés, restaurants and boutique stays where atmosphere is the product. We design seating layouts for real covers, lighting for evening and day, and kitchens with your chef and equipment supplier.",
    ],
    scope: ["Concept and seating plans", "Lighting scenes", "Kitchen and bar coordination", "Custom furniture"],
    expectations: ["Fast-track programmes to protect rent-free periods", "Budget weighted to what guests see and touch", "Opening support"],
    idealFor: "Restaurateurs, café owners and hotel operators",
    image: photo("serviceHospitality"),
    relatedProjectSlugs: ["sienna-cafe", "saltgrain-kitchen"],
  },
  {
    slug: "retail-showroom-design",
    name: "Retail and Showroom Design",
    shortName: "Retail",
    lede: "Stores where the product, not the fixture, does the selling.",
    description: [
      "From flagship showrooms to compact boutiques, we design customer journeys, display systems and lighting that makes colour and texture read true.",
    ],
    scope: ["Customer journey and zoning", "Display joinery", "High-CRI lighting", "Storefront design"],
    expectations: ["Displays sized to your real stock", "Lighting mock-ups before installation", "Roll-out guidelines for further branches"],
    idealFor: "Fashion, furniture, lifestyle and automotive showrooms",
    image: photo("serviceRetail"),
    relatedProjectSlugs: ["atelier-showroom"],
  },
  {
    slug: "turnkey-interior-solutions",
    name: "Turnkey Interior Solutions",
    shortName: "Turnkey",
    lede: "One team, one contract, one point of responsibility.",
    description: [
      "We design, procure, build and hand over. You deal with one project lead rather than separate carpenters, electricians, painters and suppliers, and you receive a fixed, itemised price in BDT before work starts.",
    ],
    scope: ["Full design service", "Itemised BOQ in BDT", "Site management and trades", "Snagging and aftercare"],
    expectations: ["Weekly photo reports", "Single fixed contract price", "12-month aftercare visit"],
    idealFor: "Clients who want certainty on cost, quality and time",
    image: photo("serviceTurnkey"),
    relatedProjectSlugs: ["solace-residence", "form-office", "atelier-showroom"],
  },
  {
    slug: "custom-furniture-joinery",
    name: "Custom Furniture and Joinery",
    shortName: "Joinery",
    lede: "Made in our Savar workshop, to the millimetre.",
    description: [
      "Wardrobes, kitchens, libraries, tables and doors built by our own carpenters from seasoned timber. Every piece is drawn by the designer and checked in shop drawings before cutting.",
    ],
    scope: ["Kitchens and wardrobes", "Loose furniture", "Doors and panelling", "Restoration of heirloom pieces"],
    expectations: ["Timber seasoned for local humidity", "Workshop visits welcome", "Hardware from trusted European brands"],
    idealFor: "Anyone who wants furniture made for one room",
    image: photo("serviceJoinery"),
    relatedProjectSlugs: ["atria-apartment", "oak-house"],
  },
  {
    slug: "renovation-space-transformation",
    name: "Renovation and Space Transformation",
    shortName: "Renovation",
    lede: "Older homes, rearranged for the next thirty years.",
    description: [
      "Dhaka's 1980s and 1990s apartments often have generous ceilings and thick walls but tired services and awkward plans. We assess structure, rewire, replumb and replan, while keeping what is worth keeping.",
    ],
    scope: ["Condition survey", "Structural coordination", "Services replacement", "Phased renovation"],
    expectations: ["An honest view of what to keep", "Protection of existing finishes", "Clear phasing if you stay in the home"],
    idealFor: "Owners of older apartments and family homes",
    image: photo("serviceRenovation"),
    relatedProjectSlugs: ["oak-house", "solace-residence"],
  },
];

/** Design-only consultancy vs. turnkey execution. */
export const deliveryModels: DeliveryModel[] = [
  {
    name: "Design consultancy",
    summary:
      "We design everything and give you a complete drawing and specification package. You appoint your own contractor; we visit site at key stages to check the work matches the design.",
    includes: [
      "Concept, layouts and 3D views",
      "Full working drawings and joinery details",
      "Material and lighting specification",
      "Up to eight site inspection visits",
    ],
    bestFor: "Clients with a trusted contractor or developer team",
    indicativeFee: "From BDT 180 per sq ft (sample rate)",
  },
  {
    name: "Turnkey design and build",
    summary:
      "We design, procure and build under one contract, with a fixed price and programme. Our site lead, trades and Savar workshop deliver the project, and we hand over a finished space.",
    includes: [
      "Everything in design consultancy",
      "Itemised BOQ and fixed contract price in BDT",
      "Daily site management and all trades",
      "Snagging, care manual and 12-month aftercare",
    ],
    bestFor: "Clients who want one team accountable for cost, quality and time",
    indicativeFee: "Projects typically from BDT 4,500 per sq ft (sample range)",
  },
];
