import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectBrowser } from "@/components/portfolio/ProjectBrowser";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { projects } from "@/data/projects";
import { projectCategories } from "@/lib/content";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Residential, office, hospitality, retail and commercial interiors in Dhaka and Chattogram: a portfolio of sample case studies by Zero mm Interior.",
  path: "/projects",
  image: projects[0].cover,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="Projects"
        title={
          <>
            Work, measured <em>in lived years.</em>
          </>
        }
        intro={
          <p>
            Homes, workplaces, cafés and showrooms across Dhaka and Chattogram. Each one began with a floor plan and a
            conversation. The projects shown are fictional demonstrations.
          </p>
        }
      />
      <section aria-label="Project list" className="shell pb-32 md:pb-44">
        <ProjectBrowser projects={projects} categories={projectCategories} />
      </section>
      <ClosingCta title="Have a property in mind?" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Projects",
          url: absoluteUrl("/projects"),
          hasPart: projects.map((p) => ({
            "@type": "CreativeWork",
            name: p.name,
            url: absoluteUrl(`/projects/${p.slug}`),
          })),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])} />
    </>
  );
}
