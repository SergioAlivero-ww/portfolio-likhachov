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
    /**
     * Sections of a JS project page, in the shared template (ProjectSheet).
     * Section 03 (Architecture) is the MDX body. `code` in texts is shown as code.
     */
    sheet: z
      .object({
        /** 00 · Summary: [label, value] rows */
        summary: z.array(z.tuple([z.string(), z.string()])),
        /** 01 · Why I built it: paragraphs */
        why: z.array(z.string()),
        /** 02 · What it does */
        features: z.array(z.string()),
        /** 04 · Hard parts, numbered P-01, P-02 … in this order */
        hardParts: z.array(z.object({ title: z.string(), text: z.string() })),
        /** 05 · Self-audit (only if there is no known issue) */
        audit: z
          .object({
            intro: z.string(),
            rows: z.array(z.object({ id: z.string(), problem: z.string(), fix: z.string(), status: z.string() })),
          })
          .optional(),
        /** 05 · Known issue (only if there is no self-audit) */
        knownIssue: z.string().optional(),
        /** 06 · What I learned: bold start + optional rest of the sentence */
        learned: z.array(z.object({ lead: z.string(), text: z.string().optional() })),
      })
      .optional(),
  }),
});

export const collections = { work };
