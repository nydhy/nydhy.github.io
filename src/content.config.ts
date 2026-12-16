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

// AFK: notes and photo albums. Photos are optional; a post with photos is an album.
const afk = defineCollection({
  loader: md('afk'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(), // YYYY-MM-DD, newest shows first
      where: z.string().optional(),
      photos: z.array(z.object({ src: image(), alt: z.string() })).default([]), // the first is the cover
    }),
});

export const collections = { experience, projects, afk };
