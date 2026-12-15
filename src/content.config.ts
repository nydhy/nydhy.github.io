import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files starting with "_" are templates and are not published.
const md = (dir: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${dir}` });

// Dates are written as "2024-04" (year-month).
const month = z.string().regex(/^\d{4}-\d{2}$/, 'Use YYYY-MM, e.g. 2024-04');

const experience = defineCollection({
  loader: md('experience'),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    start: month,
    end: month.optional(), // leave out for a current role
    note: z.string().optional(), // short line under the company, e.g. "Acquired by CRED"
  }),
});

const projects = defineCollection({
  loader: md('projects'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    when: z.string(), // shown as written, e.g. "Sep 2026 – now" or "NexHacks 2025"
    award: z.string().optional(),
    link: z.string().url().optional(),
    order: z.number(), // lower numbers show first
  }),
});

const places = defineCollection({
  loader: md('places'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      where: z.string(), // e.g. "Japan, 2024"
      // One or more photos. The first is the cover.
      photos: z.array(z.object({ src: image(), alt: z.string() })).min(1),
      order: z.number(),
    }),
});

export const collections = { experience, projects, places };
