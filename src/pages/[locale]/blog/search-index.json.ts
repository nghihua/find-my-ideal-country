// Build-time JSON search index for the blog listing pages.
// Prerendered to /{locale}/blog/search-index.json so client-side search can
// filter across every post (not just the current paginated slice) with zero backend.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'vi' } }];
}

export const GET: APIRoute = async ({ params }) => {
  const locale = params.locale === 'vi' ? 'vi' : 'en';
  const dateFormat = new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const posts = (await getCollection('blog', ({ id }) => id.startsWith(`${locale}/`))).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id),
  );

  const index = posts.map((post) => {
    const slug = post.id.slice(locale.length + 1);
    return {
      slug,
      url: `/${locale}/blog/${slug}/`,
      title: post.data.title,
      description: post.data.description,
      date: dateFormat.format(post.data.pubDate),
    };
  });

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
