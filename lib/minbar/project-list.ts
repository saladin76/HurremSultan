import type { MinbarProject } from "./projects";

/**
 * Search and sort for the projects list. Both run in the browser over the projects
 * already on the page, so they never change which projects are published or listed.
 */

export const PROJECT_SORTS = ["recommended", "nearGoal", "endingSoon"] as const;
export type ProjectSort = (typeof PROJECT_SORTS)[number];

export function parseProjectSort(value: unknown): ProjectSort {
  return (PROJECT_SORTS as readonly unknown[]).includes(value) ? (value as ProjectSort) : "recommended";
}

/** Folds the spellings a visitor may type: case, Arabic diacritics and letter variants, Turkish dotted/dotless i. */
export function foldSearchText(text: string): string {
  return text
    .toLocaleLowerCase("tr")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ı/g, "i")
    .replace(/\s+/g, " ")
    .trim();
}

/** Projects whose title, region or categories hold every word of `query`, in their order. */
export function searchProjects(projects: MinbarProject[], query: string): MinbarProject[] {
  const words = foldSearchText(query).split(" ").filter(Boolean);
  if (!words.length) return projects;
  return projects.filter((project) => {
    const haystack = foldSearchText([project.title, project.regionLabel ?? "", ...project.categories.map((c) => c.label)].join(" "));
    return words.every((word) => haystack.includes(word));
  });
}

/**
 * The list in the chosen order. `recommended` keeps the dashboard's order; `nearGoal`
 * puts the projects closest to their goal first (fully funded ones after them, open-ended ones last); `endingSoon`
 * puts campaigns with an end date ahead first, soonest first. Ties keep their order.
 */
export function sortProjects(projects: MinbarProject[], sort: ProjectSort, now: Date = new Date()): MinbarProject[] {
  if (sort === "recommended") return projects;
  const keyed = projects.map((project, index) => ({ project, index, key: sortKey(project, sort, now) }));
  keyed.sort((a, b) => a.key - b.key || a.index - b.index);
  return keyed.map((entry) => entry.project);
}

function sortKey(project: MinbarProject, sort: ProjectSort, now: Date): number {
  if (sort === "nearGoal") {
    if (!project.goal || project.goal <= 0) return Number.POSITIVE_INFINITY;
    const share = project.raised / project.goal;
    // Fully funded ones after those still short of their goal.
    return share >= 1 ? 1 : -share;
  }
  const end = project.endsAt ? new Date(project.endsAt).getTime() : NaN;
  return Number.isFinite(end) && end > now.getTime() ? end : Number.POSITIVE_INFINITY;
}
