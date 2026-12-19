/**
 * Typed content model for the Zero mm Interior demo site.
 * Every entity below is fictional sample content. Replace the files in
 * `src/data/` with real business information; the UI reads only these types.
 */

/** A photograph from the shared library in `src/data/photography.ts`. */
export interface Photo {
  /** Public path, e.g. `/images/solace-living.jpg`. */
  src: string;
  alt: string;
  /** Native pixel size of the stored file, used to prevent layout shift. */
  width: number;
  height: number;
  /** Where the photograph comes from (photographer page or licence source). */
  credit: string;
}

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Office"
  | "Hospitality"
  | "Retail";

export interface MaterialNote {
  name: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  /** Neighbourhood, e.g. "Gulshan 2". */
  area: string;
  city: "Dhaka" | "Chattogram" | "Sylhet";
  sizeSqft: number;
  year: number;
  /** One-line positioning shown on cards. */
  summary: string;
  /** Short introduction (two or three sentences) for the portfolio grid. */
  intro: string;
  brief: string;
  overview: string[];
  concept: string[];
  materials: MaterialNote[];
  challenges: string[];
  solutions: string[];
  /** A single drawing-style dimension used as a typographic detail. */
  signatureDimension: { label: string; value: string };
  scope: string[];
  durationWeeks: number;
  cover: Photo;
  gallery: Photo[];
  /** Pull quote from the case study, written in the studio's voice. */
  pullQuote: string;
  featured?: boolean;
  /** Always true in this demo: these projects are not real client work. */
  isSample: true;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  lede: string;
  description: string[];
  scope: string[];
  expectations: string[];
  idealFor: string;
  image: Photo;
  relatedProjectSlugs: string[];
}

export interface DeliveryModel {
  name: string;
  summary: string;
  includes: string[];
  bestFor: string;
  indicativeFee: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  background: string[];
  focus: string;
  /** Photograph of their working environment (no portraits in the demo). */
  image: Photo;
  isSample: true;
}

export interface Testimonial {
  quote: string;
  name: string;
  profession: string;
  projectCategory: ProjectCategory;
  projectSlug?: string;
  /** Always true: these are written for the demo, not given by real clients. */
  isSample: true;
}

export interface Article {
  slug: string;
  title: string;
  dek: string;
  category: "Material" | "Climate" | "Process" | "Living";
  author: string;
  date: string; // ISO date
  readingMinutes: number;
  image: Photo;
  body: { heading?: string; paragraphs: string[] }[];
  isSample: true;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ProcessStep {
  name: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface Principle {
  name: string;
  statement: string;
  detail: string;
}

export interface NavItem {
  label: string;
  href: string;
}
