import type { CountryData, ProVisaRouteKey, ProVisaRouteStatus } from '../data/countries';
import type { Locale, t as tFn } from '../i18n';
import { getLocalizedName } from '../i18n/countryNames';

const ROUTE_ORDER: ProVisaRouteKey[] = [
  'sponsored',
  'unsponsored',
  'remote',
  'postgradBridge',
  'vocational',
  'workingHoliday',
];

const STATUS_BADGE: Record<ProVisaRouteStatus, string> = {
  available: 'bg-[#e6f4ea] text-[#137333] border-[#ceead6]',
  limited: 'bg-[#fef7e0] text-[#b06000] border-[#fce8b2]',
  closed: 'bg-[#f1f3f4] text-[#5f6368] border-[#e8eaed]',
  unknown: 'bg-[#f8f9fa] text-[#80868b] border-[#e8eaed]',
};

const DUAL_COLOR: Record<string, string> = {
  allowed: 'text-[#137333]',
  restricted: 'text-[#b06000]',
  'not-allowed': 'text-[#c5221f]',
  unknown: 'text-[#5f6368]',
};

const APOSTILLE_BADGE: Record<string, string> = {
  accepted: 'bg-[#e6f4ea] text-[#137333] border-[#ceead6]',
  objected: 'bg-[#fce8e6] text-[#c5221f] border-[#fad2cf]',
  'non-member': 'bg-[#fef7e0] text-[#b06000] border-[#fce8b2]',
};

/**
 * Shared "Visa & Settlement" summary card for Tier-A blog-backed countries.
 * Used by both the interactive map dossier (client-side) and the prerendered
 * country guide pages (server-side) so both surfaces stay identical.
 */
export function renderVisaSettlementCard(
  data: CountryData,
  locale: Locale,
  tf: typeof tFn,
): string {
  const vp = data.visaProfile;
  if (!vp) return '';

  const displayName = getLocalizedName(data.name, locale);
  const blogUrl = `/vi/blog/${vp.blogSlug}/`;
  const s = vp.settlement;

  const prValue = (() => {
    if (s.prFeasibility === 'closed') return tf('visa.prClosed');
    if (s.prFeasibility === 'selective-or-quota') return tf('visa.prSelective');
    if (s.prYearsStandard !== undefined) {
      const base = tf('visa.years', { n: s.prYearsStandard });
      return s.prYearsFastTrack !== undefined
        ? `${base} (${tf('visa.fastTrack', { n: s.prYearsFastTrack })})`
        : base;
    }
    return tf('visa.prUnknown');
  })();

  const citValue = s.citizenshipYearsStandard !== undefined
    ? s.citizenshipYearsFastTrack !== undefined
      ? `${tf('visa.years', { n: s.citizenshipYearsStandard })} (${tf('visa.fastTrack', { n: s.citizenshipYearsFastTrack })})`
      : tf('visa.years', { n: s.citizenshipYearsStandard })
    : tf('visa.prUnknown');

  const dualLabel = tf(`visa.dual.${s.dualCitizenship}` as Parameters<typeof tFn>[0]);
  const langCode = s.citizenshipLanguageCefr !== 'unknown'
    ? (s.citizenshipLanguageCefr === 'none' ? tf('visa.langNone') : s.citizenshipLanguageCefr)
    : s.prLanguageCefr !== 'unknown'
      ? (s.prLanguageCefr === 'none' ? tf('visa.langNone') : s.prLanguageCefr)
      : tf('visa.prUnknown');
  const spouseLabel = tf(`visa.spouse.${vp.spouseWorkRights}` as Parameters<typeof tFn>[0]);

  const showApostille = locale === 'vi' && vp.apostilleForVietnam !== 'unknown';
  const apostillePill = showApostille
    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${APOSTILLE_BADGE[vp.apostilleForVietnam] ?? ''}">${tf(`visa.apostille.${vp.apostilleForVietnam}` as Parameters<typeof tFn>[0])}</span>`
    : '';

  const routesHtml = ROUTE_ORDER.map((key) => {
    const r = vp.routes[key];
    const label = tf(`visa.route.${key}` as Parameters<typeof tFn>[0]);
    const statusLabel = tf(`visa.status.${r.status}` as Parameters<typeof tFn>[0]);
    const isActive = r.status === 'available' || r.status === 'limited';
    const note = isActive ? vp.routeNotes?.[key] : undefined;
    const prog = r.programLabel ? ` <span class="text-[#5f6368] font-normal">· ${r.programLabel}</span>` : '';
    return `
      <div class="p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4] space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-medium text-[#202124] min-w-0 truncate">${label}${prog}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-medium border shrink-0 ${STATUS_BADGE[r.status]}">${statusLabel}</span>
        </div>
        ${note ? `<p class="text-[11px] text-[#5f6368] leading-snug">${note}</p>` : ''}
      </div>`;
  }).join('');

  return `
    <section id="dossier-visa-card" class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-[0_1px_2px_rgba(60,64,67,0.1)]">
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <h3 class="font-display font-medium text-xs uppercase tracking-wider text-[#1a73e8] flex items-center gap-2">
          <i class="fa-solid fa-passport text-[#1a73e8]" aria-hidden="true"></i>
          <span>${tf('visa.cardTitle')}</span>
        </h3>
        <div class="flex items-center gap-2">
          ${apostillePill}
          <span class="text-[10px] text-[#5f6368]">${tf('dossier.checked', { date: vp.verifiedAt })}</span>
        </div>
      </div>

      <p class="text-xs sm:text-sm text-[#202124] font-medium leading-relaxed">${vp.headline}</p>

      <a href="${blogUrl}" class="group w-full inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#e8f0fe] hover:bg-[#d2e3fc] border border-[#d2e3fc] text-[#1a73e8] transition-colors">
        <span class="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
          <i class="fa-solid fa-newspaper shrink-0" aria-hidden="true"></i>
          <span>${tf('visa.readBlogCta', { name: displayName })}</span>
        </span>
        <span aria-hidden="true" class="text-sm group-hover:translate-x-0.5 transition-transform">→</span>
      </a>

      <div class="grid grid-cols-1 gap-2">
        ${routesHtml}
      </div>

      <div class="grid grid-cols-2 gap-2 text-[11px] pt-1">
        <div class="p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <div class="text-[10px] uppercase text-[#5f6368] font-medium">${tf('visa.metricPr')}</div>
          <div class="font-medium text-[#202124] mt-0.5">${prValue}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <div class="text-[10px] uppercase text-[#5f6368] font-medium">${tf('visa.metricCitizenship')}</div>
          <div class="font-medium text-[#202124] mt-0.5">${citValue}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <div class="text-[10px] uppercase text-[#5f6368] font-medium">${tf('visa.metricDual')}</div>
          <div class="font-medium mt-0.5 ${DUAL_COLOR[s.dualCitizenship] ?? 'text-[#202124]'}">${dualLabel}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <div class="text-[10px] uppercase text-[#5f6368] font-medium">${tf('visa.metricLanguageSpouse')}</div>
          <div class="font-medium text-[#202124] mt-0.5">${langCode} · ${spouseLabel}</div>
        </div>
      </div>
    </section>
  `.trim();
}
