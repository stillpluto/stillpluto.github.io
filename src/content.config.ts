import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({
    base: './src/content/writing',
    pattern: [
      '**/*.{md,mdx}',
      '!_templates/**',
      ...(import.meta.env.DEV ? [] : ['!_preview/**']),
    ],
  }),
  schema: z.object({
    title: z.string().trim().min(1),
    date: z.coerce.date(),
    description: z.string().optional(),
    lang: z.enum(['zh-CN', 'en']).default('zh-CN'),
    draft: z.boolean().default(true),
  }),
});

export const collections = { writing };
