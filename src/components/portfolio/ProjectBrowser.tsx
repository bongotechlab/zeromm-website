"use client";

import { useEffect, useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/types/content";
import { ProjectTile } from "@/components/portfolio/ProjectTile";

type Filter = "All" | ProjectCategory;

interface ProjectBrowserProps {
  projects: Project[];
  categories: ProjectCategory[];
}

/**
 * Filterable editorial grid. Layout rhythm repeats every five tiles:
 * wide + narrow, narrow + wide (dropped), then one full-width tile.
 * The active filter is kept in the URL (?category=) so it can be shared.
 */
const pattern = [
  { col: "md:col-span-7", aspect: "aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { col: "md:col-span-4 md:col-start-9 md:mt-32", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 33vw, 100vw" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 42vw, 100vw" },
  { col: "md:col-span-6 md:col-start-7 md:mt-40", aspect: "aspect-[4/3]", sizes: "(min-width: 768px) 50vw, 100vw" },
  { col: "md:col-span-10 md:col-start-2", aspect: "aspect-[4/3] md:aspect-[21/9]", sizes: "(min-width: 768px) 84vw, 100vw" },
];

export function ProjectBrowser({ projects, categories }: ProjectBrowserProps) {
  const [filter, setFilter] = useState<Filter>("All");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("category");
    const match = categories.find((c) => c.toLowerCase() === fromUrl?.toLowerCase());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the URL after hydration
    if (match) setFilter(match);
  }, [categories]);

  const choose = (next: Filter) => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", next.toLowerCase());
    window.history.replaceState(null, "", url);
  };

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["All", projects.length]]);
    for (const c of categories) map.set(c, projects.filter((p) => p.category === c).length);
    return map;
  }, [projects, categories]);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="border-y border-charcoal/10">
        <div role="group" aria-label="Filter projects by category" className="flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {(["All", ...categories] as Filter[]).map((c) => {
            const active = c === filter;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => choose(c)}
                className={`min-h-11 shrink-0 px-4 text-sm transition-colors ${
                  active ? "bg-charcoal text-ivory" : "text-grey hover:text-charcoal"
                }`}
              >
                {c}
                <sup className="ml-1 text-[0.65em] opacity-70">{counts.get(c)}</sup>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {filter === "All" ? "" : filter.toLowerCase()} projects
      </p>

      <div key={filter} className="mt-16 grid gap-x-8 gap-y-20 md:mt-24 md:grid-cols-12 md:gap-y-28">
        {visible.map((project, i) => {
          const slot = visible.length === 1 ? pattern[4] : pattern[i % pattern.length];
          return (
            <div
              key={project.slug}
              className={`anim-rise ${slot.col}`}
              style={{ animationDelay: `${Math.min(i, 4) * 80}ms`, animationDuration: "0.9s" }}
            >
              <ProjectTile project={project} aspect={slot.aspect} sizes={slot.sizes} headingLevel="h2" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
