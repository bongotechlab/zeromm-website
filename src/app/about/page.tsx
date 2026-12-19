import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Photo } from "@/components/ui/Photo";
import { JointDiagram } from "@/components/ui/JointDiagram";
import { Dimension } from "@/components/ui/Dimension";
import { JsonLd } from "@/components/ui/JsonLd";
import { company, principles } from "@/data/company";
import { team } from "@/data/team";
import { photo } from "@/data/photography";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Studio",
  description:
    "The story, philosophy, team and workshop behind Zero mm Interior, an interior architecture studio in Dhaka, Bangladesh. Demo company profile.",
  path: "/about",
  image: photo("aboutHero"),
});

function Label({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`label mb-6 flex items-center gap-3 ${light ? "text-stone" : "text-grey"}`}>
      <span className="h-px w-8 bg-copper" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="Studio"
        title={
          <>
            A design studio with <em>a workshop attached.</em>
          </>
        }
        intro={<p>{company.positioning}</p>}
      />

      <Photo photo={photo("aboutHero")} sizes="100vw" preload className="anim-unveil h-[56svh] min-h-[360px] md:h-[78svh]" />

      {/* Story */}
      <section aria-labelledby="story-title" className="shell grid gap-12 py-24 md:grid-cols-12 md:gap-8 md:py-36">
        <div className="md:col-span-4">
          <Label>Our story</Label>
          <h2 id="story-title" className="display-m text-balance">
            Closing the gap between the drawing and the building.
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-6 md:col-start-7" data-reveal>
          {company.story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      {/* Name */}
      <section aria-labelledby="name-title" className="bg-ivory py-24 md:py-36">
        <div className="shell grid gap-12 md:grid-cols-12 md:items-center md:gap-8">
          <div className="md:col-span-5" data-reveal>
            <JointDiagram />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Label>The name</Label>
            <h2 id="name-title" className="display-l">
              Why zero millimetres?
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-grey">{company.nameStory}</p>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section aria-label="Vision and mission" className="shell grid gap-16 py-24 md:grid-cols-2 md:gap-8 md:py-36">
        {[
          { label: "Vision", text: company.vision },
          { label: "Mission", text: company.mission },
        ].map((item, i) => (
          <div key={item.label} className={i === 1 ? "md:mt-32" : ""} data-reveal>
            <Label>{item.label}</Label>
            <p className="display-s max-w-[30ch]">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Philosophy, compact */}
      <section aria-labelledby="principles-title" className="bg-ink py-24 text-ivory md:py-36">
        <div className="shell">
          <Label light>Design philosophy</Label>
          <h2 id="principles-title" className="display-l max-w-[18ch] text-balance">
            Space, light, material, function, craft.
          </h2>
          <ol className="mt-16 grid gap-px bg-ivory/12 sm:grid-cols-2 lg:grid-cols-5">
            {principles.map((p) => (
              <li key={p.name} className="bg-ink py-8 sm:pr-8 lg:py-10">
                <h3 className="font-serif text-3xl italic text-copper">{p.name}</h3>
                <p className="mt-4 text-[0.95rem] text-stone">{p.statement}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="shell grid gap-12 py-24 md:grid-cols-12 md:gap-8 md:py-36">
        <div className="md:col-span-4">
          <Label>Core values</Label>
          <h2 id="values-title" className="display-m">
            What we hold ourselves to.
          </h2>
        </div>
        <dl className="border-t border-charcoal/15 md:col-span-7 md:col-start-6">
          {company.values.map((v) => (
            <div key={v.name} className="grid gap-2 border-b border-charcoal/15 py-7 md:grid-cols-[14rem_1fr] md:gap-8" data-reveal>
              <dt className="display-s">{v.name}</dt>
              <dd className="text-grey md:pt-1">{v.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title" className="bg-sand/60 py-24 md:py-36">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7">
              <Label>People</Label>
              <h2 id="team-title" className="display-l text-balance">
                The people at the table.
              </h2>
            </div>
            <p className="text-grey md:col-span-4 md:col-start-9 md:self-end">
              A team of designers, engineers and craftspeople. Team members are fictional for this demo; images show
              their places of work rather than portraits.
            </p>
          </div>

          <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-x-8 md:gap-y-24">
            {team.map((m, i) => (
              <article key={m.name} className={`grid gap-6 sm:grid-cols-[1fr_1.1fr] sm:gap-8 ${i % 2 === 1 ? "md:mt-28" : ""}`}>
                <Photo photo={m.image} sizes="(min-width: 768px) 22vw, (min-width: 640px) 45vw, 100vw" className="aspect-[4/5]" reveal />
                <div className="flex flex-col">
                  <p className="meta text-copper-deep">{m.role}</p>
                  <h3 className="display-s mt-2">{m.name}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-grey">{m.bio}</p>
                  <ul className="meta mt-6 space-y-1.5 border-t border-charcoal/15 pt-4 text-charcoal/80">
                    {m.background.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Craft */}
      <section aria-labelledby="craft-title" className="py-24 md:py-36">
        <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <Photo photo={photo("aboutWorkshop")} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3]" reveal />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-center">
            <Label>Craftsmanship</Label>
            <h2 id="craft-title" className="display-m text-balance">
              If we draw it, we can build it.
            </h2>
            <p className="mt-6 text-grey">
              Our Savar workshop makes the kitchens, wardrobes, doors and furniture for most of our projects. Timber is
              seasoned for local humidity, joints are cut and tested before finishing, and every piece is checked
              against the designer&apos;s drawing on the bench, not on site.
            </p>
            <p className="mt-4 text-grey">
              Clients are welcome to visit and see their furniture being made. Most of them do.
            </p>
            <Dimension value="± 0.5 mm" label="Workshop tolerance" className="mt-10" />
          </div>
        </div>
      </section>

      {/* Why us */}
      <section aria-labelledby="why-title" className="shell pb-24 md:pb-36">
        <div className="border-t border-charcoal/15 pt-16 md:pt-24">
          <Label>Why Zero mm</Label>
          <h2 id="why-title" className="display-l max-w-[16ch] text-balance">
            Six reasons clients choose a smaller studio.
          </h2>
          <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {company.reasons.map((r, i) => (
              <li key={r.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }}>
                <span className="meta text-copper-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display-s mt-3">{r.title}</h3>
                <p className="mt-3 text-grey">{r.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta title="Come and see the workshop." text="Visit the studio in Gulshan or the workshop in Savar, look at materials in daylight, and talk through your project. Demo invitation: no real studio exists at these addresses." />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Studio", path: "/about" }])} />
    </>
  );
}
