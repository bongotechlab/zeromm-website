import type { Project } from "@/types/content";
import { formatSqft, projectLocation } from "@/lib/format";

/** Inline project metadata: category · location · area · year. */
export function ProjectMeta({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <p className={`meta flex flex-wrap gap-x-4 gap-y-1 text-grey ${className}`}>
      <span>{project.category}</span>
      <span>{projectLocation(project)}</span>
      <span>{formatSqft(project.sizeSqft)}</span>
      <span>{project.year}</span>
    </p>
  );
}
