import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // draft: true → visible in `npm run dev`, hidden from the built site
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    image: image().optional(), // path relative to the .md file, e.g. ../../assets/projects/foo.png
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false), // show on the home page
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    status: z.enum(['active', 'done', 'paused', 'idea']).default('active'),
    order: z.number().default(100),
  }),
});

export const collections = { posts, projects };
