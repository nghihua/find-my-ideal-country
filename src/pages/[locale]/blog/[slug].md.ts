// Build-time per-post Markdown mirrors: /{locale}/blog/{slug}.md
// (docs/seo-plan.md Phase 4, Choice B — clean source Markdown for AI agents).
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'blog'>;

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => {
    const locale = post.id.startsWith('vi/') ? 'vi' : 'en';
    const slug = post.id.slice(locale.length + 1);
    return {
      params: { locale, slug },
      props: { post },
    };
  });
}

export const GET: APIRoute = async ({ params, props, site }) => {
  const locale = params.locale === 'vi' ? 'vi' : 'en';
  const slug = params.slug ?? '';
  const post = props.post as Post;
  const base = (site ?? new URL('https://tuididau.com')).href.replace(/\/$/, '');
  const canonicalUrl = `${base}/${locale}/blog/${slug}/`;
  const pubDate = post.data.pubDate.toISOString().slice(0, 10);
  const modDate = (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10);

  const output = [
    `# ${post.data.title}`,
    '',
    `> ${post.data.description}`,
    '',
    `Published: ${pubDate}${modDate !== pubDate ? ` · Updated: ${modDate}` : ''} · Language: ${locale}`,
    '',
    (post.body ?? '').trim(),
    '',
    '---',
    `Canonical page: ${canonicalUrl}`,
  ].join('\n');

  return new Response(output + '\n', {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
