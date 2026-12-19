import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { getAdjacentProjects, getProject, getRelatedProjects } from "@/lib/content";
import { formatSqft, projectLocation } from "@/lib/format";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Photo } from "@/components/ui/Photo";
import { Dimension } from "@/components/ui/Dimension";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { ProjectTile } from "@/components/portfolio/ProjectTile";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name}, ${project.area}`,
    description: `${project.summary} A ${project.category.toLowerCase()} interior of ${formatSqft(project.sizeSqft)} in ${projectLocation(project)}. Sample case study.`,
    path: `/projects/${project.slug}`,
    image: project.cover,
  });
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="label flex items-center gap-3 text-grey md:col-span-3">
      <span className="h-px w-8 bg-copper" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);
  const { previous, next } = getAdjacentProjects(project.slug);

  const facts = [
    { term: "Location", value: projectLocation(project) },
    { term: "Category", value: project.category },
    { term: "Completed", value: String(project.year) },
    { term: "Area", value: formatSqft(project.sizeSqft) },
    { term: "Programme", value: `${project.durationWeeks} weeks on site` },
    { term: "Scope", value: project.scope.join(", ") },
  ];

  return (
    <article>
      <header className="shell pt-[calc(var(--header-h)+3rem)] pb-12 md:pt-[calc(var(--header-h)+5rem)] md:pb-16">
        <nav aria-label="Breadcrumb" className="meta anim-rise mb-10 text-grey">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/projects" className="link-draw">
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/projects?category=${project.category.toLowerCase()}`} className="link-draw">
                {project.category}
              </Link>
            </li>
          </ol>
        </nav>
        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <h1 className="display-xl anim-rise text-balance md:col-span-8" style={{ animationDelay: "100ms" }}>
            {project.name}
          </h1>
          <div className="anim-rise md:col-span-4 md:self-end" style={{ animationDelay: "250ms" }}>
            <p className="lede">{project.summary}</p>
            <p className="meta mt-4 text-taupe">Fictional demonstration project</p>
          </div>
        </div>
      </header>

      <Photo
        photo={project.cover}
        sizes="100vw"
        preload
        className="anim-unveil h-[62svh] min-h-[380px] md:h-[86svh] md:max-h-[1000px]"
      />

      <section aria-label="Project facts" className="shell">
        <dl className="grid grid-cols-2 border-b border-charcoal/15 md:grid-cols-6">
          {facts.map((f) => (
            <div key={f.term} className="border-t border-charcoal/15 py-6 pr-4 md:border-t-0">
              <dt className="label text-taupe">{f.term}</dt>
              <dd className="mt-2 text-sm leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Overview */}
      <section className="shell grid gap-8 py-24 md:grid-cols-12 md:py-36">
        <SectionLabel>Overview</SectionLabel>
        <div className="md:col-span-9">
          <p className="display-m text-balance" data-reveal>
            {project.brief}
          </p>
          <div className="mt-12 grid gap-8 text-grey md:grid-cols-2 md:gap-12" data-reveal>
            {project.overview.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Concept */}
      <section className="bg-ink py-24 text-ivory md:py-36">
        <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
          <h2 className="label flex items-center gap-3 text-stone md:col-span-3">
            <span className="h-px w-8 bg-copper" aria-hidden="true" />
            Design concept
          </h2>
          <div className="md:col-span-8">
            <p className="display-l text-balance italic" data-reveal>
              “{project.pullQuote}”
            </p>
            <div className="mt-12 grid gap-8 text-stone md:grid-cols-2 md:gap-12" data-reveal>
              {project.concept.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <Dimension
              value={project.signatureDimension.value}
              label={project.signatureDimension.label}
              tone="copper"
              className="mt-16"
            />
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="shell grid gap-8 py-24 md:grid-cols-12 md:py-36">
        <SectionLabel>Materials and finishes</SectionLabel>
        <div className="md:col-span-9">
          <p className="lede max-w-2xl">
            A short material schedule, as it appears on our drawings. Every finish was sampled and approved in daylight
            before ordering.
          </p>
          <ol className="mt-12 border-t border-charcoal/15">
            {project.materials.map((m, i) => (
              <li
                key={m.name}
                className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-charcoal/15 py-6 md:grid-cols-[4rem_1fr_1.3fr]"
                data-reveal
              >
                <span className="meta pt-1 text-copper-deep">M{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display-s">{m.name}</h3>
                <p className="col-start-2 mt-2 text-grey md:col-start-3 md:mt-1">{m.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Challenges and solutions */}
      <section className="bg-sand/60 py-24 md:py-36">
        <div className="shell grid gap-8 md:grid-cols-12">
          <SectionLabel>Challenges and solutions</SectionLabel>
          <div className="md:col-span-9">
            <div className="hidden grid-cols-2 gap-12 pb-4 md:grid">
              <p className="label text-taupe">The challenge</p>
              <p className="label text-taupe">Our response</p>
            </div>
            <ol className="border-t border-charcoal/15">
              {project.challenges.map((challenge, i) => (
                <li key={challenge} className="grid gap-4 border-b border-charcoal/15 py-8 md:grid-cols-2 md:gap-12" data-reveal>
                  <div>
                    <p className="label mb-2 text-taupe md:hidden">The challenge</p>
                    <h3 className="display-s">{challenge}</h3>
                  </div>
                  <div>
                    <p className="label mb-2 text-taupe md:hidden">Our response</p>
                    <p className="text-grey">{project.solutions[i]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery-title" className="shell py-24 md:py-36">
        <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <h2 id="gallery-title" className="display-l">
            Gallery
          </h2>
          <p className="meta text-grey">Select an image to view it full screen</p>
        </div>
        <ProjectGallery photos={project.gallery} title={project.name} />
      </section>

      {/* Previous / next */}
      <nav aria-label="More projects" className="shell">
        <div className="grid grid-cols-2 border-y border-charcoal/15">
          <Link href={`/projects/${previous.slug}`} className="group flex flex-col gap-2 border-r border-charcoal/15 py-8 pr-4">
            <span className="meta flex items-center gap-2 text-grey">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} aria-hidden="true" />
              Previous
            </span>
            <span className="display-s group-hover:text-copper-deep">{previous.name}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end gap-2 py-8 pl-4 text-right">
            <span className="meta flex items-center gap-2 text-grey">
              Next
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="display-s group-hover:text-copper-deep">{next.name}</span>
          </Link>
        </div>
      </nav>

      {/* Related */}
      <section aria-labelledby="related-title" className="shell py-24 md:py-36">
        <h2 id="related-title" className="display-m mb-12 md:mb-16">
          Related projects
        </h2>
        <div className="grid gap-14 md:grid-cols-3 md:gap-8">
          {related.map((p, i) => (
            <div key={p.slug} className={i === 1 ? "md:mt-20" : ""}>
              <ProjectTile project={p} aspect="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
          ))}
        </div>
      </section>

      <ClosingCta
        title="Planning something similar?"
        text={`Tell us about your ${project.category === "Residential" ? "home" : "space"}: its size, location and what is not working today. We reply within two working days.`}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          about: `${project.category} interior design`,
          description: project.summary,
          image: absoluteUrl(project.cover.src),
          url: absoluteUrl(`/projects/${project.slug}`),
          dateCreated: String(project.year),
          locationCreated: { "@type": "Place", name: projectLocation(project), address: { "@type": "PostalAddress", addressCountry: "BD" } },
          creator: { "@id": absoluteUrl("/#studio") },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />
    </article>
  );
}
