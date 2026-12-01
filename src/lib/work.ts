// Helpers for the "work" collection.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { RegisterRow } from '../components/Register.astro';

export type WorkEntry = CollectionEntry<'work'>;

/** All projects, sorted by register number (001, 002…) */
export async function getWork(): Promise<WorkEntry[]> {
  const entries = await getCollection('work');
  return entries.sort((a, b) => a.data.number.localeCompare(b.data.number));
}

/** Projects with their own page, in register order */
export async function getWorkPages(): Promise<WorkEntry[]> {
  return (await getWork()).filter((entry) => entry.data.page);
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
