// Build-time /llms.txt following https://llmstxt.org (docs/seo-plan.md Phase 4,
// Choice B: per-page clean access, no single-file bulk dataset dump).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllGlobalCountries } from '../data/globalCountries';
import { loadContentLocale } from '../data/content';
import { countrySlug } from '../scripts/countrySlug';

export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://tuididau.com')).href.replace(/\/$/, '');
  await loadContentLocale('en');
  const countries = getAllGlobalCountries('en');

  const enPosts = (await getCollection('blog', ({ id }) => id.startsWith('en/')))
    .sort((a, b) => a.id.localeCompare(b.id));
  const viCountryGuides = (await getCollection('blog', ({ id }) => id.startsWith('vi/') && id.endsWith('-visas-for-young-people')))
    .sort((a, b) => a.id.localeCompare(b.id));
  const viStudyGuides = (await getCollection('blog', ({ id }) => id.startsWith('vi/') && id.endsWith('-study-abroad-guide')))
    .sort((a, b) => a.id.localeCompare(b.id));

  const lines: string[] = [
    '# Tui đi đâu',
    '',
    `> Bilingual (English / Vietnamese) relocation atlas covering ${countries.length} countries with an interactive world map, a passport-aware lifestyle quiz, source-backed practical dossiers, and visa explainers.`,
    '',
    '## How to interpret our data',
    '- **cost** (`Cost (1 person)`): modest monthly budget for one person outside the city center (1-bedroom rental, local food, public transit). It is an estimate, not a luxury or family budget.',
    '- **safety** and **wlb** (`Work-Life`): editorial 10-point reference scales created for side-by-side comparison, not official government rankings.',
    '- **unknown** / **not confirmed**: data that could not be verified from an official source during our latest pass. Never guess or fill in missing values.',
    '- **Practical factors & visa notes**: draw from EF EPI 2026, IQAir 2025 (or World Bank GBD 2023 fallback), ThinkHazard, CDC, and official immigration agencies. Each dossier shows its `Last verified` date and named outbound source URLs.',
    '- **No bulk dataset export**: this site deliberately does not serve a single-file dump of all 200 countries. Use the per-country Markdown mirrors below for specific lookups, or send users to the interactive quiz for 200-country matching.',
    '',
    '## Interactive tools',
    `- [Lifestyle & Relocation Quiz (EN)](${base}/en/map/?quiz=1): 2-minute quiz filtering ${countries.length} countries by budget, climate, safety, transit, social rights, and passport-aware visa routes.`,
    `- [Lifestyle & Relocation Quiz (VI)](${base}/vi/map/?quiz=1): Vietnamese version of the quiz.`,
    `- [Interactive World Map (EN)](${base}/en/map/): explore dossiers on the map. Supports \`?country={slug}\`, \`?quiz=1\`, and \`?compare={slugA},{slugB}\`.`,
    `- [Interactive World Map (VI)](${base}/vi/map/): Vietnamese version of the map.`,
    `- [Country Guides Directory (EN)](${base}/en/countries/): index of all ${countries.length} country dossiers.`,
    `- [Country Guides Directory (VI)](${base}/vi/countries/): Vietnamese index of all ${countries.length} country dossiers.`,
    `- [About & Methodology (EN)](${base}/en/about/): data sources, author details, and editorial approach.`,
    `- [RSS Feed (EN)](${base}/en/rss.xml) · [RSS Feed (VI)](${base}/vi/rss.xml)`,
    '',
    '## Per-page Markdown mirrors',
    `- Country dossiers (EN): \`${base}/en/countries/{slug}.md\``,
    `- Country dossiers (VI): \`${base}/vi/countries/{slug}.md\``,
    `- Bilingual concept explainers (EN / VI): \`${base}/en/blog/{slug}.md\` and \`${base}/vi/blog/{slug}.md\``,
    `- Vietnamese-passport visa & study-abroad guides (VI only): \`${base}/vi/blog/{slug}.md\``,
    '',
    `## Concept explainers (English, ${enPosts.length} posts)`,
  ];

  for (const post of enPosts) {
    const slug = post.id.slice(3);
    lines.push(`- [${post.data.title}](${base}/en/blog/${slug}.md): ${post.data.description}`);
  }

  lines.push('');
  lines.push(`## Sample country dossiers (${countries.length} total)`);
  for (const c of countries.slice(0, 12)) {
    const slug = countrySlug(c.name);
    lines.push(`- [${c.name}](${base}/en/countries/${slug}.md): ${c.tagline}`);
  }
  lines.push(`- Full directory of all ${countries.length} slugs: ${base}/en/countries/`);

  lines.push('');
  lines.push(`## Country visa guides for Vietnamese passports (Vietnamese only, ${viCountryGuides.length} posts)`);
  lines.push(`All ${viCountryGuides.length} guides live under \`${base}/vi/blog/{slug}-visas-for-young-people/\` (and \`.md\`), covering employer-sponsored work, unsponsored talent/job-seeker routes, digital nomad visas, post-study work bridges, spouse work rights, Apostille status for Vietnam, PR timelines, citizenship, and dual nationality.`);
  lines.push('');
  lines.push(`## Country study-abroad guides for Vietnamese students (Vietnamese only, ${viStudyGuides.length} posts)`);
  lines.push(`All ${viStudyGuides.length} guides live under \`${base}/vi/blog/{slug}-study-abroad-guide/\` (and \`.md\`), covering Bachelor's (high-school entry), Master's/PhD, vocational routes, annual tuition + living costs, Year-1 proof of funds, scholarships, part-time work caps, and post-study work stays.`);
  lines.push(`- Full blog index (VI): ${base}/vi/blog/`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
