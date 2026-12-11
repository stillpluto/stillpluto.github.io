import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts } from '../writing';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  return rss({
    title: 'Pluto · stillpluto',
    description: 'I build things to understand how they work.',
    site: site!,
    items: posts.map(({ entry, href }) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: href,
    })),
  });
};
