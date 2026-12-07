import { getCollection } from 'astro:content';

export const CATEGORIES = ['Training', 'Energie', 'Auto', 'Alltag'] as const;

export async function getPosts() {
  return (await getCollection('artikel', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title, 'de'),
  );
}
