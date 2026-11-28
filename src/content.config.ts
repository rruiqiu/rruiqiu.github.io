import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** "Full Stack/Web Notes" -> "full-stack/web-notes" */
export function slugifyPath(path: string): string {
  return path
    .split('/')
    .map((seg) =>
      seg
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
    )
    .filter(Boolean)
    .join('/');
}

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/notes',
    generateId: ({ entry }) => slugifyPath(entry.replace(/\.md$/, '')),
  }),
  // Notes are plain Typora-style markdown with no frontmatter; everything is optional.
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/writing',
    generateId: ({ entry }) => slugifyPath(entry.replace(/\.md$/, '')),
  }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences, shown on the list pages and as the meta description. */
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Drafts render on the local dev server only and never ship to the live site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes, writing };
