import type { NavItem, Principle, ProcessStep } from "@/types/content";

/**
 * Company profile — FICTIONAL DEMO CONTENT.
 * Zero mm Interior is an invented studio. Contact details below are
 * placeholders and do not reach a real business.
 */
export const company = {
  name: "Zero mm Interior",
  shortName: "Zero mm",
  legalName: "Zero mm Interior (demo studio)",
  tagline: "Resolved to the last millimetre.",
  description:
    "Zero mm Interior is an interior architecture studio in Dhaka designing and building homes, workplaces, cafés and showrooms across Bangladesh, detailed to the millimetre and delivered by our own site and joinery teams.",
  founded: 2016,
  /** The idea behind the name, used across the site. */
  nameStory:
    "In joinery, a zero-millimetre reveal is a joint where two materials meet with no gap and no trim to hide behind. It is the hardest detail on any site and the most honest one. We named the studio after it because it describes how we work: decide everything on paper, so nothing has to be covered up on site.",
  positioning:
    "An interior architecture practice for people who notice how a drawer closes, where a light switch sits and how a room feels at four in the afternoon in July.",
  voice: [
    "Precise, never cold.",
    "Specific materials and measurements over adjectives.",
    "Speak plainly about cost, time and compromise.",
  ],
  contact: {
    email: "studio@zeromm.example",
    phone: "+880 1XXX-XXX-XXX",
    phoneDisplay: "+880 1XXX XXX XXX (demo)",
    whatsapp: "+880 1XXX-XXX-XXX",
    addressLines: ["Level 6, House 00, Road 00", "Gulshan 2, Dhaka 1212", "Bangladesh"],
    addressNote: "Demo address. No real office is located here.",
    hours: "Sunday to Thursday, 10:00 to 19:00 (by appointment)",
    geo: { latitude: 23.7925, longitude: 90.4078 },
    cities: ["Dhaka", "Chattogram", "Sylhet"],
  },
  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Pinterest", href: "https://pinterest.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Behance", href: "https://behance.net/" },
  ],
  /**
   * Working commitments rather than credibility claims (no invented awards,
   * client counts or rankings).
   */
  facts: [
    { value: "5", label: "materials or fewer in most rooms we design" },
    { value: "1", label: "in-house joinery workshop, in Savar" },
    { value: "12", label: "months of aftercare after every handover" },
  ],
  story: [
    "Zero mm began in 2016 at a single drawing table in Dhanmondi. Its founder, Nusrat Kabir, had come home after six years detailing hotel interiors abroad and found that the hardest part of any Dhaka project was not the design. It was the gap between the drawing and what got built.",
    "So the studio grew in the other direction from most practices: towards the site. A site lead joined in the second year, then a carpenter, then a workshop in Savar. Today designers, engineers and craftspeople sit in the same conversations from the first sketch to the final snag list.",
    "We remain deliberately small, taking on a limited number of projects each year so that a senior designer stays with every one of them from start to finish.",
  ],
  vision:
    "Homes and workplaces in Bangladesh that are designed for the climate, the culture and the families who use them, and built well enough to outlast their first owners.",
  mission:
    "To make well-detailed interiors dependable: clear drawings, honest budgets in BDT, our own craftspeople, and a studio that answers the phone a year after handover.",
  values: [
    { name: "Honesty about cost", detail: "Itemised prices in BDT, exclusions on page one, changes priced before they are built." },
    { name: "Precision", detail: "Decide on paper; nothing improvised on site that should have been drawn." },
    { name: "Restraint", detail: "Fewer materials, fewer gestures, more attention to the ones that remain." },
    { name: "Local craft", detail: "Timber, terracotta, jute and stone from Bangladeshi makers wherever quality allows." },
    { name: "Care after handover", detail: "A care manual for every finish and a twelve-month visit, not a final invoice and silence." },
  ],
  reasons: [
    { title: "One accountable team", detail: "Design, site and workshop under one roof and one contract." },
    { title: "Prices you can read", detail: "An itemised BOQ in BDT before any work begins." },
    { title: "Our own joinery", detail: "Furniture made in Savar by craftspeople who read our drawings." },
    { title: "Designed for the climate", detail: "Materials and details chosen for humidity, heat and monsoon." },
    { title: "Senior attention", detail: "The designer who presents the concept stays until handover." },
    { title: "Weekly transparency", detail: "Photo reports every week and a programme updated in writing." },
  ],
  isSample: true,
} as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zeromm.example";

export const mainNav: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/about" },
  { label: "Journal", href: "/journal" },
];

export const contactNav: NavItem = { label: "Start a project", href: "/contact" };

/** Design philosophy, used on the homepage and the studio page. */
export const principles: Principle[] = [
  {
    name: "Space",
    statement: "Plan the day before the furniture.",
    detail:
      "We begin with how a household or team actually moves: who wakes first, where shoes come off, where the helper rests, where a meeting spills over. Walls, storage and thresholds follow the routine, not a catalogue.",
  },
  {
    name: "Light",
    statement: "Design for the monsoon sky, not the brochure.",
    detail:
      "Dhaka light is hard and white in April and grey for weeks in July. We study each room's orientation, shade the west, bounce the north, and layer artificial light at three heights so evenings feel calm rather than lit.",
  },
  {
    name: "Material",
    statement: "Fewer materials, each one earning its place.",
    detail:
      "Most of our rooms use no more than five materials. We favour what ages well in humidity: solid teak and gamari, lime and clay plasters, honed stone, jute, brass that is allowed to darken.",
  },
  {
    name: "Function",
    statement: "Storage is architecture, not furniture.",
    detail:
      "Built-in storage is drawn into the walls from the first plan, so rooms stay quiet. Every cabinet is sized to what it holds, from prayer mats to server racks.",
  },
  {
    name: "Craft",
    statement: "If we draw it, we can build it.",
    detail:
      "Our joinery is made in our own Savar workshop by carpenters who read our drawings and challenge them. Shop drawings come back to the designer before a single board is cut.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    name: "Discovery",
    duration: "1 to 2 weeks",
    summary:
      "We visit the property, measure it ourselves and spend time understanding how you live or work. We talk honestly about budget from the first meeting.",
    deliverables: ["Site survey and measured drawings", "Written brief", "Budget band agreed"],
  },
  {
    name: "Concept Development",
    duration: "2 to 3 weeks",
    summary:
      "A spatial plan and a single design idea, presented with a physical material board you can touch in daylight.",
    deliverables: ["Space plan options", "Concept narrative", "Material and colour board"],
  },
  {
    name: "Design & Visualization",
    duration: "3 to 5 weeks",
    summary:
      "Detailed drawings, lighting and joinery design, and photoreal views of the rooms that matter most.",
    deliverables: ["3D visualisations", "Lighting and electrical layouts", "Joinery drawings"],
  },
  {
    name: "Budget & Planning",
    duration: "1 to 2 weeks",
    summary:
      "An itemised bill of quantities in BDT, a programme of works and a clear list of what is included and what is not.",
    deliverables: ["Itemised BOQ in BDT", "Programme of works", "Payment schedule"],
  },
  {
    name: "Execution",
    duration: "8 to 20 weeks",
    summary:
      "Our site lead runs the works daily. Joinery is built in our workshop while civil work happens on site, which saves weeks.",
    deliverables: ["Weekly photo reports", "Fortnightly site meetings", "Quality checklist per room"],
  },
  {
    name: "Final Handover",
    duration: "1 week",
    summary:
      "A snag list closed before you move in, a care manual for every material, and a twelve-month aftercare visit.",
    deliverables: ["Snag-free handover", "Material care manual", "12-month aftercare visit"],
  },
];
