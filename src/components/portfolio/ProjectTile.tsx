import Link from "next/link";
import type { Project } from "@/types/content";
import { Photo } from "@/components/ui/Photo";
import { Dimension } from "@/components/ui/Dimension";
import { projectLocation } from "@/lib/format";

interface ProjectTileProps {
  project: Project;
  aspect?: string;
  sizes: string;
  headingLevel?: "h2" | "h3";
}

/**
 * Portfolio tile. On hover the image eases in, a dimension line draws
 * across, and the introduction is revealed.
 */
export function ProjectTile({ project, aspect = "aspect-[4/3]", sizes, headingLevel: H = "h3" }: ProjectTileProps) {
  return (
    <article className="group">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative overflow-hidden">
          <Photo
            photo={project.cover}
            sizes={sizes}
            className={aspect}
            imgClassName="transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
            alt=""
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-full bg-ink/85 p-6 text-ivory transition-transform duration-700 ease-(--ease-out-soft) group-hover:translate-y-0 group-focus-visible:translate-y-0 md:block">
            <p className="text-sm leading-relaxed text-stone">{project.intro}</p>
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <H className="display-s group-hover:text-copper-deep">{project.name}</H>
            <p className="meta mt-2 text-grey">
              {project.category} · {projectLocation(project)}
            </p>
          </div>
          <p className="meta shrink-0 pt-1 text-grey">{project.year}</p>
        </div>
        <Dimension
          value={`${project.sizeSqft.toLocaleString("en-US")} sq ft`}
          tone="copper"
          className="mt-4 origin-left scale-x-95 opacity-60 transition-[transform,opacity] duration-700 group-hover:scale-x-100 group-hover:opacity-100"
        />
      </Link>
    </article>
  );
}
