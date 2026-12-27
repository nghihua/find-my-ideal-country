import type { CountryData } from '../data/countries';
import { getAllGlobalCountries } from '../data/globalCountries';
import { COUNTRY_ISO_CODES } from '../data/countryCodes';
import { describeClimateProfile } from '../data/climateProfiles';
import { getLocale } from '../i18n';
import { getLocalizedName } from '../i18n/countryNames';
import { countrySlug } from './countrySlug';
import { getHardConflicts, scoreCountry } from './quiz';

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (params: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool: (tool: WebMcpTool) => void;
}

function resolveCountry(query: string, catalog: CountryData[]): CountryData | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return catalog.find((c) => {
    const slug = countrySlug(c.name);
    const iso = COUNTRY_ISO_CODES[c.name]?.toLowerCase();
    return c.name.toLowerCase() === q || slug === q || iso === q;
  });
}

function summarizeCountry(c: CountryData, locale: 'en' | 'vi') {
  const slug = countrySlug(c.name);
  const origin = window.location.origin;
  return {
    name: getLocalizedName(c.name, locale),
    canonicalName: c.name,
    iso: COUNTRY_ISO_CODES[c.name]?.toUpperCase(),
    region: c.region,
    tagline: c.tagline,
    costMonthlySolo: c.cost,
    workLifeScore: c.wlb,
    safetyScore: c.safety,
    climate: describeClimateProfile(c.climateProfile, locale),
    realityCheck: c.realityCheck,
    practical: c.practical
      ? {
          englishEase: c.practical.englishEase,
          healthcare: c.practical.healthcare,
          tapWater: c.practical.tapWater,
          airQuality: c.practical.airQuality,
          hazardLevel: c.practical.hazardLevel,
          taxProfile: c.practical.taxProfile,
          verifiedAt: c.practical.verifiedAt,
        }
      : undefined,
    visaSettlement: c.visaProfile
      ? {
          headline: c.visaProfile.headline,
          prYearsStandard: c.visaProfile.settlement.prYearsStandard,
          citizenshipYearsStandard: c.visaProfile.settlement.citizenshipYearsStandard,
          dualCitizenship: c.visaProfile.settlement.dualCitizenship,
          spouseWorkRights: c.visaProfile.spouseWorkRights,
          verifiedAt: c.visaProfile.verifiedAt,
          blogUrlVi: `${origin}/vi/blog/${c.visaProfile.blogSlug}/`,
        }
      : undefined,
    url: `${origin}/${locale}/countries/${slug}/`,
    markdownUrl: `${origin}/${locale}/countries/${slug}.md`,
    mapUrl: `${origin}/${locale}/map/?country=${slug}`,
  };
}

/**
 * Progressive-enhancement WebMCP registration (docs/seo-plan.md Phase 4).
 * Wraps the existing client-side catalog & quiz scorer as read-only tools
 * when the browser exposes `navigator.modelContext`; no-op everywhere else.
 */
export function initWebMcp() {
  const nav = navigator as Navigator & { modelContext?: ModelContextLike };
  if (!nav.modelContext || typeof nav.modelContext.registerTool !== 'function') return;

  try {
    nav.modelContext.registerTool({
      name: 'get_country_profile',
      description: 'Look up a single country relocation dossier by English name, slug, or ISO 3166-1 alpha-2 code.',
      inputSchema: {
        type: 'object',
        properties: {
          country: { type: 'string', description: 'Country name (e.g. "Portugal"), slug (e.g. "portugal"), or ISO code (e.g. "PT").' },
        },
        required: ['country'],
      },
      annotations: { readOnlyHint: true },
      execute: (params) => {
        const locale = getLocale();
        const catalog = getAllGlobalCountries(locale);
        const hit = resolveCountry(String(params.country ?? ''), catalog);
        if (!hit) return { error: `Country not found: ${String(params.country ?? '')}` };
        return summarizeCountry(hit, locale);
      },
    });

    nav.modelContext.registerTool({
      name: 'compare_countries',
      description: 'Compare 2 to 3 countries side by side across cost, work-life, safety, climate, practical factors, and visa/settlement timelines.',
      inputSchema: {
        type: 'object',
        properties: {
          countries: {
            type: 'array',
            items: { type: 'string' },
            minItems: 2,
            maxItems: 3,
            description: 'List of 2–3 country names, slugs, or ISO codes.',
          },
        },
        required: ['countries'],
      },
      annotations: { readOnlyHint: true },
      execute: (params) => {
        const locale = getLocale();
        const catalog = getAllGlobalCountries(locale);
        const queries = Array.isArray(params.countries) ? params.countries.slice(0, 3) : [];
        const matched = queries
          .map((q) => resolveCountry(String(q), catalog))
          .filter((c): c is CountryData => Boolean(c));
        if (matched.length < 2) return { error: 'Provide at least 2 valid country names, slugs, or ISO codes.' };
        const slugs = matched.map((c) => countrySlug(c.name)).join(',');
        return {
          compareUrl: `${window.location.origin}/${locale}/map/?compare=${slugs}`,
          countries: matched.map((c) => summarizeCountry(c, locale)),
        };
      },
    });

    nav.modelContext.registerTool({
      name: 'match_countries',
      description: 'Run the Tui đi đâu relocation compatibility scorer over all 200 countries using quiz-style preference answers and return the top 5 matches.',
      inputSchema: {
        type: 'object',
        properties: {
          answers: {
            type: 'object',
            description: 'Quiz answers object matching src/data/quiz questions (e.g. budget, climate, safety, transit, visaRoute, passport).',
          },
        },
        required: ['answers'],
      },
      annotations: { readOnlyHint: true },
      execute: (params) => {
        const locale = getLocale();
        const catalog = getAllGlobalCountries(locale);
        const answers = (params.answers && typeof params.answers === 'object' ? params.answers : {}) as Record<string, string | string[]>;
        const ranked = catalog
          .map((country) => {
            const fit = scoreCountry(country, answers);
            if (!fit) return null;
            return {
              country,
              matchPercent: fit.matchPercent,
              conflicts: getHardConflicts(country, answers),
            };
          })
          .filter((r): r is NonNullable<typeof r> => r !== null)
          .sort((a, b) => a.conflicts.length - b.conflicts.length || b.matchPercent - a.matchPercent)
          .slice(0, 5);
        return {
          quizUrl: `${window.location.origin}/${locale}/map/?quiz=1`,
          matches: ranked.map((r) => ({
            matchPercent: r.matchPercent,
            hardConflicts: r.conflicts,
            ...summarizeCountry(r.country, locale),
          })),
        };
      },
    });
  } catch {
    // Ignore experimental API errors so normal map browsing is never impacted.
  }
}

/**
 * Renders a lightweight, dismissible side-by-side comparison modal when the
 * user arrives via `/{locale}/map/?compare=slugA,slugB`.
 */
export function showCompareDeepLinkModal(countries: CountryData[]) {
  if (countries.length < 2) return;
  const existing = document.getElementById('compare-deeplink-modal');
  if (existing) existing.remove();

  const locale = getLocale();
  const cols = countries.slice(0, 3);
  const rows: { label: string; value: (c: CountryData) => string }[] = [
    { label: locale === 'vi' ? 'Chi phí (1 người)' : 'Monthly cost (1 person)', value: (c) => c.cost },
    { label: locale === 'vi' ? 'Cân bằng công việc' : 'Work-life balance', value: (c) => c.wlb },
    { label: locale === 'vi' ? 'An toàn' : 'Safety', value: (c) => c.safety },
    { label: locale === 'vi' ? 'Khí hậu' : 'Climate', value: (c) => describeClimateProfile(c.climateProfile, locale) },
    { label: locale === 'vi' ? 'Nước máy' : 'Tap water', value: (c) => c.practical?.tapWater ?? 'unknown' },
    { label: locale === 'vi' ? 'Không khí' : 'Air quality', value: (c) => c.practical?.airQuality ?? 'unknown' },
    { label: locale === 'vi' ? 'Song tịch' : 'Dual citizenship', value: (c) => c.visaProfile?.settlement.dualCitizenship ?? 'unknown' },
    { label: locale === 'vi' ? 'Lưu ý thực tế' : 'Reality check', value: (c) => c.realityCheck },
  ];

  const modal = document.createElement('div');
  modal.id = 'compare-deeplink-modal';
  modal.className = 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white border border-[#dadce0] rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-[0_12px_36px_rgba(60,64,67,0.28)]">
      <div class="sticky top-0 bg-white border-b border-[#e8eaed] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
        <h2 class="font-display font-medium text-lg text-[#202124]">
          ${cols.map((c) => getLocalizedName(c.name, locale)).join(' vs. ')}
        </h2>
        <button id="compare-deeplink-close" type="button" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124]" aria-label="Close">✕</button>
      </div>
      <div class="p-5 sm:p-6 overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-[#e8eaed]">
              <th class="py-2 pr-4 text-xs font-medium text-[#5f6368] uppercase">${locale === 'vi' ? 'Tiêu chí' : 'Factor'}</th>
              ${cols.map((c) => `<th class="py-2 px-3 font-display font-medium text-[#202124]"><a class="text-[#1a73e8] hover:underline" href="/${locale}/countries/${countrySlug(c.name)}/">${getLocalizedName(c.name, locale)}</a></th>`).join('')}
            </tr>
          </thead>
          <tbody class="divide-y divide-[#f1f3f4]">
            ${rows.map((row) => `
              <tr>
                <td class="py-2.5 pr-4 text-xs font-medium text-[#5f6368] align-top whitespace-nowrap">${row.label}</td>
                ${cols.map((c) => `<td class="py-2.5 px-3 text-[#202124] align-top">${row.value(c)}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
  document.getElementById('compare-deeplink-close')?.addEventListener('click', () => modal.remove());
}
