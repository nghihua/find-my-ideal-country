// Blog content collection (docs/seo-plan.md Phase 2). Entries live in
// src/content/blog/{locale}/<slug>.md — the locale directory is part of the
// generated id ("en/<slug>", "vi/<slug>"), so routes filter by id prefix to
// prerender each locale's posts. Founding slugs are frozen: a rename would
// orphan the internal links between posts, dossiers, and the about page.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = { blog };
