import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { articles } from "@/data/articles";
import type { Project, ProjectCategory } from "@/types/content";

export const projectCategories: ProjectCategory[] = [
  "Residential",
  "Commercial",
  "Office",
  "Hospitality",
  "Retail",
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]) {
  return slugs.map(getProject).filter((p): p is Project => Boolean(p));
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}

/** Same category first, then the most recent others. */
export function getRelatedProjects(project: Project, count = 3) {
  const others = projects.filter((p) => p.slug !== project.slug);
  const same = others.filter((p) => p.category === project.category);
  const rest = others.filter((p) => p.category !== project.category).sort((a, b) => b.year - a.year);
  return [...same, ...rest].slice(0, count);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    previous: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getSortedArticles() {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}
