import { getCollection, type CollectionEntry } from 'astro:content';
import { projectCategories } from '@/content.config';

export type Project = CollectionEntry<'projects'>;

export const presentationLabels: Record<Project['data']['presentation'], string> = {
  visualisation: '3D visualisation',
  built: 'Completed building',
  interior: 'Interior',
  'under-construction': 'Unfinished space',
};

export const imageKindLabels = {
  render: '3D render',
  photograph: 'Photograph',
  interior: 'Interior photograph',
  construction: 'Photograph before finishing',
} as const;

export function categoryLabel(key: keyof typeof projectCategories) {
  return projectCategories[key];
}

/** Published projects in display order. Drafts are visible in `astro dev` only. */
export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** Categories that contain at least one project, in the canonical order. */
export function usedCategories(projects: Project[]) {
  const used = new Set(projects.flatMap((p) => p.data.categories));
  return (Object.keys(projectCategories) as (keyof typeof projectCategories)[]).filter((k) => used.has(k));
}
