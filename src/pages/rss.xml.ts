import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET({ site }: APIContext) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return rss({
    title: 'Subhadip Datta | Blogs & Tutorials',
    description: 'Geospatial research, urban climate and technical tutorials.',
    site: site!,
    items: posts.sort((a,b) => +b.data.pubDate - +a.data.pubDate)
      .map(({ slug, data: { title, description, pubDate } }) =>
        ({ title, description, pubDate, link: '/blog/' + slug + '/' })),
  });
}
