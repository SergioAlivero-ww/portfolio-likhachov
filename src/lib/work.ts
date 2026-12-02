// Helpers for the "work" collection.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { RegisterRow } from '../components/Register.astro';

export type WorkEntry = CollectionEntry<'work'>;

/** Sections of a JS project page (frontmatter "sheet") */
export type Sheet = NonNullable<WorkEntry['data']['sheet']>;

/** All projects, sorted by register number (001, 002…) */
export async function getWork(): Promise<WorkEntry[]> {
  const entries = await getCollection('work');
  return entries.sort((a, b) => a.data.number.localeCompare(b.data.number));
}

/** Projects with their own page, in register order */
export async function getWorkPages(): Promise<WorkEntry[]> {
  return (await getWork()).filter((entry) => entry.data.page);
}

/** Previous and next project page, in register order; the last one leads back to the first */
export async function getNeighbours(entry: WorkEntry): Promise<{ prev: WorkEntry; next: WorkEntry }> {
  const pages = await getWorkPages();
  const i = pages.findIndex((page) => page.id === entry.id);
  return {
    prev: pages[(i - 1 + pages.length) % pages.length],
    next: pages[(i + 1) % pages.length],
  };
}

/** URL of a project page */
export function workUrl(entry: WorkEntry): string {
  return `/work/${entry.id}/`;
}

/** One register row built from an MDX file */
export function toRegisterRow(entry: WorkEntry): RegisterRow {
  const { data } = entry;

  // Featured projects (Radar) are described in § 01, so their row only points up there
  if (data.featured) {
    return {
      number: data.number,
      title: data.title,
      stack: data.stack,
      description: 'Featured above.',
      links: [{ label: '↑ See above', href: '#work' }],
    };
  }

  const links: RegisterRow['links'] = [];
  if (data.live) links.push({ label: 'Live ↗', href: data.live, external: true });
  if (data.code) links.push({ label: 'Code ↗', href: data.code, external: true });
  if (data.page) links.push({ label: 'Case study →', href: workUrl(entry) });
  if (data.repo) links.push({ label: 'Repository ↗', href: data.repo, external: true });
  return {
    number: data.number,
    title: data.title,
    stack: data.stack,
    description: data.description,
    hardPart: data.hardPart,
    links,
  };
}
