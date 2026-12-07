import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: z.object({
    title: z.string(),
    // optional: kürzerer, suchfreundlicher Titel nur für <title> (Suchergebnis), max. 60 Zeichen
    seoTitle: z.string().max(60).optional(),
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Themenfeld des Projekts (neue Werte auch in src/lib/categories.ts ergänzen)
    category: z.enum(['Training', 'Energie', 'Auto', 'Alltag']),
    // Kurzname des Projekts für Startseite und Karten, z. B. „Düsseldorf 3:30“
    kurz: z.string(),
    // Womit das Projekt läuft, z. B. [KI, intervals.icu]
    stack: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    // Bildergalerie (Screenshots), Dateien unter public/projekte/<projekt>/
    bilder: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional(), w: z.number(), h: z.number() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { artikel };
