import { getCollection } from 'astro:content';

export async function getPosts({ includeDrafts = false } = {}) {
  const entries = await getCollection('writing');
  return entries
    .map((entry) => ({
      entry,
      draft: entry.data.draft || !!entry.filePath?.startsWith('src/content/writing/_preview/'),
      href: `/writing/${entry.id}/`,
      date: entry.data.date.toISOString().slice(0, 10),
    }))
    .filter(({ draft }) => !draft || (import.meta.env.DEV && includeDrafts))
    .sort((a, b) => b.date.localeCompare(a.date));
}
