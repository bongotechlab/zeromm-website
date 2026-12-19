import Link from "next/link";
import type { Project } from "@/types/content";
import { Photo } from "@/components/ui/Photo";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Dimension } from "@/components/ui/Dimension";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ProjectMeta } from "@/components/portfolio/ProjectMeta";
import { getFeaturedProjects } from "@/lib/content";

/** Caption block shared by every featured layout. */
function Caption({ project, large }: { project: Project; large?: boolean }) {
  return (
    <div>
      <ProjectMeta project={project} />
      <h3 className={`${large ? "display-m" : "display-s"} mt-3`}>
        <Link href={`/projects/${project.slug}`} className="hover:text-copper-deep">
          {project.name}
        </Link>
      </h3>
      <p className="mt-4 max-w-md text-grey">{project.summary}</p>
      <ArrowLink href={`/projects/${project.slug}`} className="mt-6">
        View project
      </ArrowLink>
    </div>
  );
}

function ImageLink({ project, className, sizes }: { project: Project; className: string; sizes: string }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block overflow-hidden" tabIndex={-1} aria-hidden="true">
      <Photo
        photo={project.cover}
        sizes={sizes}
        className={className}
        imgClassName="transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.035]"
        reveal
        alt=""
      />
    </Link>
  );
}

export function SelectedProjects() {
  const [lead, a, b, wide, c, d] = getFeaturedProjects();

  return (
    <section aria-labelledby="work-title" className="pb-28 md:pb-40">
      <div className="shell">
        <SectionIntro id="work-title" label="Selected work" title="Six rooms, six briefs, no house style.">
          <p>
            Every project begins with a different family, business or site. What they share is the way they were made.
            All projects shown are fictional demonstrations.
          </p>
        </SectionIntro>
      </div>

      {/* Lead: large image left, caption right */}
      <article className="shell mt-20 grid gap-8 md:mt-28 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <ImageLink project={lead} sizes="(min-width: 768px) 66vw, 100vw" className="aspect-[4/3] md:aspect-[3/2]" />
        </div>
        <div className="md:col-span-4 md:pb-4" data-reveal>
          <Dimension value={lead.signatureDimension.value} label={lead.signatureDimension.label} className="mb-8" />
          <Caption project={lead} large />
        </div>
      </article>

      {/* Pair: portrait dropped, landscape raised */}
      <div className="shell mt-28 grid gap-16 md:mt-40 md:grid-cols-12 md:gap-8">
        <article className="md:col-span-5 md:mt-40">
          <ImageLink project={a} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5]" />
          <div className="mt-8" data-reveal>
            <Caption project={a} />
          </div>
        </article>
        <article className="md:col-span-6 md:col-start-7">
          <ImageLink project={b} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3]" />
          <div className="mt-8 md:max-w-md" data-reveal>
            <Caption project={b} />
          </div>
        </article>
      </div>

      {/* Wide: full-bleed image with offset caption panel */}
      <article className="relative mt-28 md:mt-44">
        <ImageLink project={wide} sizes="100vw" className="aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9]" />
        <div className="shell">
          <div className="relative bg-cream pt-8 md:-mt-36 md:ml-[8.33%] md:w-[42%] md:p-12" data-reveal>
            <Caption project={wide} large />
          </div>
        </div>
      </article>

      {/* Pair, mirrored: landscape left, portrait right */}
      <div className="shell mt-28 grid gap-16 md:mt-36 md:grid-cols-12 md:gap-8">
        <article className="md:col-span-7">
          <ImageLink project={c} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3]" />
          <div className="mt-8 md:max-w-md" data-reveal>
            <Caption project={c} />
          </div>
        </article>
        <article className="md:col-span-4 md:col-start-9 md:mt-56">
          <ImageLink project={d} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[4/5]" />
          <div className="mt-8" data-reveal>
            <Caption project={d} />
          </div>
        </article>
      </div>

      <div className="shell mt-24 flex justify-center md:mt-32">
        <ArrowLink href="/projects" className="text-base">
          All projects
        </ArrowLink>
      </div>
    </section>
  );
}
