// Build-time RSS 2.0 feed for each locale: /en/rss.xml and /vi/rss.xml.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'vi' } }];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ params, site }) => {
  const locale = params.locale === 'vi' ? 'vi' : 'en';
  const baseUrl = site ?? new URL('https://tuididau.com');
  const posts = (await getCollection('blog', ({ id }) => id.startsWith(`${locale}/`)))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id))
    .slice(0, 50);

  const feedTitle = locale === 'vi'
    ? 'Tui đi đâu — Blog visa và định cư'
    : 'Tui đi đâu — Visa & relocation explainers';
  const feedDesc = locale === 'vi'
    ? 'Ghi chép thực tế về visa, định cư và các khái niệm hay gặp cho người trẻ Việt Nam.'
    : 'Clear, source-backed explainers on visas, residency, and relocation concepts.';
  const channelLink = new URL(`/${locale}/blog/`, baseUrl).href;
  const selfLink = new URL(`/${locale}/rss.xml`, baseUrl).href;

  const items = posts.map((post) => {
    const slug = post.id.slice(locale.length + 1);
    const link = new URL(`/${locale}/blog/${slug}/`, baseUrl).href;
    const pubDate = post.data.pubDate.toUTCString();
    return [
      '    <item>',
      `      <title>${escapeXml(post.data.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <description>${escapeXml(post.data.description)}</description>`,
      `      <pubDate>${pubDate}</pubDate>`,
      '    </item>',
    ].join('\n');
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(feedTitle)}</title>
    <link>${escapeXml(channelLink)}</link>
    <description>${escapeXml(feedDesc)}</description>
    <language>${locale}</language>
    <atom:link href="${escapeXml(selfLink)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
