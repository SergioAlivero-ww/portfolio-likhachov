// Content collection "work": one MDX file = one project.
// Every file appears automatically in the register on the home page,
// sorted by its number. Files with `page: false` get no own page.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    /** Register number, also the sort order: "001", "002"… */
    number: z.string().regex(/^\d{3}$/),
    title: z.string(),
    /** Register: stack and year, shown in mono */
    stack: z.string(),
    /** Register: one or two sentences */
    description: z.string(),
    /** Register: "Hard part: …" (without the "Hard part:" prefix) */
    hardPart: z.string().optional(),
    /** Links */
    live: z.url().optional(),
    code: z.url().optional(),
    repo: z.url().optional(),
    /** false = only in the register, no own page (e.g. archived projects) */
    page: z.boolean().default(true),
    /** true = shown in § 01 Selected work; the register shows only a short row pointing up */
    featured: z.boolean().default(false),
    /** Page header: "PROJECT 002 · 2025–26 · JS · FIREBASE" */
    meta: z.string().optional(),
    /** Page header: sentence under the title */
    lead: z.string().optional(),
    /** Page header: bar of numbers */
    stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    /** <meta name="description"> of the page */
    seoDescription: z.string().optional(),
  }),
});

export const collections = { work };
