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

/**
 * "SHEET" in the title block: the home page is sheet 01, every project page
 * follows in register order (Radar 02, Journalist 03 …). Total = all sheets.
 */
export async function sheetFor(entry?: WorkEntry): Promise<string> {
  const pages = await getWorkPages();
  const total = pages.length + 1;
  const index = entry ? pages.findIndex((p) => p.id === entry.id) + 2 : 1;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(index)} / ${pad(total)}`;
}

/** URL of a project page */
export function workUrl(entry: WorkEntry): string {
  return `/work/${entry.id}/`;
}

/** One register row built from an MDX file */
export function toRegisterRow(entry: WorkEntry): RegisterRow {
  const { data } = entry;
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
