import { company } from "@/data/company";
import { JointDiagram } from "@/components/ui/JointDiagram";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function StudioIntro() {
  return (
    <section aria-labelledby="intro-title" className="shell py-28 md:py-40">
      <p className="label mb-8 flex items-center gap-3 text-grey" data-reveal>
        <span className="h-px w-8 bg-copper" aria-hidden="true" />
        The studio
      </p>
      <h2 id="intro-title" className="display-m max-w-[26ch] text-balance" data-reveal>
        We decide everything on paper, so that nothing has to be covered up on site.
      </h2>

      <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5" data-reveal>
          <JointDiagram className="max-w-md" />
          <p className="meta mt-4 max-w-sm text-grey">
            The detail we are named after: a zero-millimetre reveal, where plaster meets timber with nothing in between.
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <p className="text-lg leading-relaxed">{company.nameStory}</p>
          <p className="mt-6 text-grey">{company.positioning}</p>

          <dl className="mt-14 grid grid-cols-3 border-t border-charcoal/15">
            {company.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col-reverse justify-end border-r border-charcoal/15 pt-6 pr-4 last:border-r-0 [&:not(:first-child)]:pl-4"
              >
                <dt className="meta mt-3 text-grey">{fact.label}</dt>
                <dd className="font-serif text-5xl leading-none md:text-6xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink href="/about" className="mt-10">
            About the studio
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
