import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Dimension } from "@/components/ui/Dimension";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { photo } from "@/data/photography";
import { getProject } from "@/lib/content";
import { formatSqft, projectLocation } from "@/lib/format";

const lines = ["Rooms resolved", "to the last"];

export function HomeHero() {
  const hero = photo("hero");
  const inset = photo("heroInset");
  const project = getProject("solace-residence");

  return (
    <section aria-labelledby="hero-title" className="relative pt-[calc(var(--header-h)+2.5rem)] md:pt-[calc(var(--header-h)+4rem)]">
      <div className="shell grid gap-10 md:grid-cols-12 md:gap-8">
        <h1 id="hero-title" className="display-xl md:col-span-9">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span className="anim-rise block" style={{ animationDelay: `${150 + i * 120}ms` }}>
                {line}
              </span>
            </span>
          ))}
          <span className="block overflow-hidden pb-[0.1em]">
            <span className="anim-rise block italic" style={{ animationDelay: "390ms" }}>
              millimetre.
            </span>
          </span>
        </h1>
        <div className="anim-rise flex flex-col gap-7 md:col-span-3 md:self-end md:pb-3" style={{ animationDelay: "650ms" }}>
          <p className="text-[0.95rem] leading-relaxed text-grey">
            Zero mm is an interior architecture studio in Dhaka. We plan homes and workplaces around daily life, detail
            every joint before work begins, and build with our own site and joinery teams.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ArrowLink href="/projects">See the work</ArrowLink>
          </div>
        </div>
      </div>

      <div className="shell mt-12 md:mt-16">
        <Dimension tone="dark" label="Living room, east to west" value="11,400 mm" animate className="mb-4 [animation-delay:700ms]" />
      </div>
      <div className="relative">
        <Photo
          photo={hero}
          sizes="100vw"
          preload
          className="anim-unveil h-[64svh] min-h-[420px] md:h-[82svh] md:max-h-[980px]"
          imgClassName="scale-[1.04] object-[50%_60%]"
        />
        <div className="absolute -bottom-20 right-(--gutter) hidden w-[19vw] max-w-[320px] lg:block">
          <Photo photo={inset} sizes="20vw" className="aspect-[4/5] border-[10px] border-cream" reveal />
        </div>
      </div>

      {project ? (
        <div className="shell">
          <div className="meta flex flex-col gap-2 border-b border-charcoal/15 py-5 text-grey sm:flex-row sm:items-center sm:gap-8 lg:pr-[24vw]">
            <Link href={`/projects/${project.slug}`} className="link-draw font-semibold text-charcoal">
              {project.name}
            </Link>
            <span>{projectLocation(project)}</span>
            <span>
              {formatSqft(project.sizeSqft)} · {project.year}
            </span>
            <span className="sm:ml-auto">Sample project</span>
          </div>
        </div>
      ) : null}
    </section>
  );
}
