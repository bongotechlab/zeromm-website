# Zero mm Interior — demo website

A multi-page website for a fictional interior architecture studio in Dhaka,
Bangladesh. Everything on the site (company, projects, people, testimonials,
articles, prices, contact details) is **sample content** written for the demo.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run lint
npm run typecheck
npm run build:static # fully static export to ./out (images unoptimised)
```

Requires Node.js 20.9 or newer. Photographs are already in `public/images`.
To re-download them (e.g. after changing the library):

```bash
npm run images            # skips files that exist; add -- --force to refresh
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, studio intro, selected work, services index, philosophy, process, testimonials, journal, closing CTA |
| `/projects` | Portfolio with category filters (kept in `?category=`) |
| `/projects/[slug]` | Case study: facts, overview, concept, material schedule, challenges and responses, gallery with full-screen viewer, related projects |
| `/services` | Design-only vs turnkey, eight service chapters, process, FAQ |
| `/about` | Story, the name, vision and mission, philosophy, values, team, workshop, reasons |
| `/journal`, `/journal/[slug]` | Editorial articles |
| `/contact` | Inquiry form with validation and a demo success state, studio details, map placeholder, FAQ |

Also: `sitemap.xml`, `robots.txt`, per-page metadata and Open Graph, JSON-LD
(local business, breadcrumbs, services, FAQ, articles, projects), custom 404,
error and loading states.

## Where the content lives

All copy and data are typed (`src/types/content.ts`) and live in `src/data/`.
Replace these files with real information; the UI does not need to change.

| File | Content |
| --- | --- |
| `company.ts` | Name, tagline, story, contact details, navigation, principles, process, values |
| `projects.ts` | 10 portfolio projects (case-study text, materials, galleries) |
| `services.ts` | 8 services and the two delivery models |
| `team.ts` | 4 team members |
| `testimonials.ts` | 5 testimonials (all flagged `isSample: true`) |
| `articles.ts` | 4 journal articles |
| `faqs.ts` | 7 FAQs |
| `photography.ts` | The photo library: every image, its alt text and its Unsplash source |

Set `NEXT_PUBLIC_SITE_URL` to the real domain so canonical URLs, the sitemap
and structured data point at it.

## Design system

- Palette (in `src/app/globals.css`, `@theme`): cream `#F6F0E6`, ivory,
  sand, stone, taupe, warm grey, charcoal `#2B2420`, ink `#1F1A17`, one accent:
  copper `#B87A45`.
- Type: Instrument Serif for display, Manrope for text and metadata, loaded
  with `next/font`.
- Signature motif: the architectural dimension line (`components/ui/Dimension.tsx`)
  and the zero-millimetre joint drawing (`components/ui/JointDiagram.tsx`).
- Motion: CSS only, plus one IntersectionObserver for scroll reveals. Turned
  off under `prefers-reduced-motion`; content is visible without JavaScript.

## Stack

Next.js 16 (App Router, statically generated), React 19, TypeScript,
Tailwind CSS 4, lucide-react icons. No animation library.

## Limitations

- The inquiry form and newsletter validate in the browser and show a success
  state, but send nothing. Connect them to an email service or CRM before launch.
- The map is a drawn placeholder; swap in an embed once a real address exists.
- Photographs are Unsplash images used as stand-ins (Unsplash License). They
  do not show real projects by this studio; replace them with your own work.
- Team images deliberately show workplaces rather than faces.
- Fees, figures and contact details are placeholders.
