import type { MinbarProject } from "@/lib/minbar/projects";

/** One campaign the donor can pick: an animal in one country. */
export interface QurbaniCampaign {
  project: MinbarProject;
  /** The country chip's label. */
  country: string;
  /** Most names (shares) one agency carries: the largest of the campaign's share counts. */
  max: number;
}

/** One animal card and the countries it is offered in. */
export interface QurbaniAnimal {
  label: string;
  campaigns: QurbaniCampaign[];
}

/**
 * The picker's options from the campaigns of the category bound to the qurbani page
 * (owner decision 2026-12-04: one shares campaign per animal and country).
 *
 * Animals are grouped by the campaign's share unit in this locale (خروف, سهم بقرة …),
 * else its title. The country is another category the campaign is filed under (the
 * country's own category), else its first category when that is not the qurbani one,
 * else its title. Amount campaigns are skipped: a qurbani is bought in shares.
 */
export function qurbaniAnimals(projects: readonly MinbarProject[], qurbaniCategory: { id: string; name: string }): QurbaniAnimal[] {
  const animals: QurbaniAnimal[] = [];
  for (const project of projects) {
    const shares = project.shares;
    if (!shares) continue;
    const label = shares.unit?.singular.trim() || project.title;
    const country =
      project.categories.find((c) => c.id !== qurbaniCategory.id && c.label.trim())?.label ||
      (project.regionLabel && project.regionLabel !== qurbaniCategory.name ? project.regionLabel : "") ||
      project.title;
    const max = Math.max(1, ...shares.counts);
    let animal = animals.find((a) => a.label === label);
    if (!animal) {
      animal = { label, campaigns: [] };
      animals.push(animal);
    }
    animal.campaigns.push({ project, country, max });
  }
  return animals;
}
