import type { CountryData } from '../data/countries';
import type { Locale, t as tFn } from '../i18n';
import { getLocalizedName } from '../i18n/countryNames';

type Key = Parameters<typeof tFn>[0];

const USD_TO_VND = 26000;

const BADGE_OK = 'bg-[#e6f4ea] text-[#137333] border-[#ceead6]';
const BADGE_WARN = 'bg-[#fef7e0] text-[#b06000] border-[#fce8b2]';
const BADGE_MUTED = 'bg-[#f1f3f4] text-[#5f6368] border-[#e8eaed]';
const BADGE_UNKNOWN = 'bg-[#f8f9fa] text-[#80868b] border-[#e8eaed]';

const ENTRY_BADGE: Record<string, string> = {
  direct: BADGE_OK,
  'prep-year': BADGE_WARN,
  'one-year-vn-uni': BADGE_WARN,
  'language-bridge': BADGE_WARN,
  mixed: BADGE_WARN,
  unknown: BADGE_UNKNOWN,
};
const ENGLISH_BADGE: Record<string, string> = { wide: BADGE_OK, limited: BADGE_WARN, rare: BADGE_MUTED, unknown: BADGE_UNKNOWN };
const SCHOLAR_BADGE: Record<string, string> = { available: BADGE_OK, competitive: BADGE_WARN, limited: BADGE_MUTED, unknown: BADGE_UNKNOWN };
const VOCATIONAL_BADGE: Record<string, string> = { available: BADGE_OK, limited: BADGE_WARN, closed: BADGE_MUTED, unknown: BADGE_UNKNOWN };

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function shortUsd(n: number): string {
  if (n < 1000) return `$${n}`;
  return `$${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
}

/** Approx. money range, localized: USD for English readers, VND (millions) for Vietnamese. */
function formatMoney(min: number, max: number, locale: Locale, tf: typeof tFn, key: 'study.perYear' | 'study.amount'): string {
  const range = locale === 'vi'
    ? `~${Math.round((min * USD_TO_VND) / 1e6)}–${Math.round((max * USD_TO_VND) / 1e6)} triệu đồng`
    : `~${shortUsd(min)}–${shortUsd(max)}`;
  return tf(key, { range });
}

function formatMoneyOne(usd: number, locale: Locale, tf: typeof tFn): string {
  const range = locale === 'vi' ? `~${Math.round((usd * USD_TO_VND) / 1e6)} triệu đồng` : `~${shortUsd(usd)}`;
  return tf('study.amount', { range });
}

/**
 * Compact "Study abroad" summary card for blog-backed countries. Shared by the
 * interactive map dossier (client-side) and the prerendered country guides.
 * Mirrors renderVisaSettlementCard so both surfaces stay identical.
 */
export function renderStudyAbroadCard(data: CountryData, locale: Locale, tf: typeof tFn): string {
  const sp = data.studyProfile;
  if (!sp) return '';

  const displayName = getLocalizedName(data.name, locale);
  const blogUrl = `/vi/blog/${sp.blogSlug}/`;

  const cost = sp.totalAnnualUsd
    ? formatMoney(sp.totalAnnualUsd[0], sp.totalAnnualUsd[1], locale, tf, 'study.perYear')
    : tf('study.unknown');
  const proof = sp.proofOfFundsUsd !== undefined
    ? `${formatMoneyOne(sp.proofOfFundsUsd, locale, tf)}${sp.proofOfFundsFormat ? ` · ${esc(sp.proofOfFundsFormat)}` : ''}`
    : tf('study.unknown');
  const work = sp.partTimeHoursPerWeek === undefined
    ? tf('study.unknown')
    : sp.partTimeHoursPerWeek === 0
      ? tf('study.noWork')
      : tf('study.hoursPerWeek', { n: sp.partTimeHoursPerWeek });
  const stay = sp.postStudyMonths === undefined
    ? tf('study.unknown')
    : sp.postStudyMonths === 0
      ? tf('study.noStay')
      : tf('study.months', { n: sp.postStudyMonths });

  const metric = (labelKey: Key, value: string, note?: string) => `
        <div class="p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <div class="text-[10px] uppercase text-[#5f6368] font-medium">${tf(labelKey)}</div>
          <div class="font-medium text-[#202124] mt-0.5">${value}</div>
          ${note ? `<p class="text-[10px] text-[#5f6368] leading-snug mt-1">${esc(note)}</p>` : ''}
        </div>`;

  const row = (labelKey: Key, badgeClass: string, badgeLabel: string, extra?: string, note?: string) => `
      <div class="p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4] space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-medium text-[#202124] min-w-0 truncate">${tf(labelKey)}${extra ? ` <span class="text-[#5f6368] font-normal">· ${esc(extra)}</span>` : ''}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-medium border shrink-0 ${badgeClass}">${badgeLabel}</span>
        </div>
        ${note ? `<p class="text-[11px] text-[#5f6368] leading-snug">${esc(note)}</p>` : ''}
      </div>`;

  const rows = [
    row('study.row.entry', ENTRY_BADGE[sp.entryPath] ?? BADGE_UNKNOWN, tf(`study.entry.${sp.entryPath}` as Key), undefined, sp.entryNote),
    row('study.row.english', ENGLISH_BADGE[sp.englishAvailability] ?? BADGE_UNKNOWN, tf(`study.english.${sp.englishAvailability}` as Key), undefined, sp.englishNote),
    row('study.row.scholarships', SCHOLAR_BADGE[sp.scholarships.status] ?? BADGE_UNKNOWN, tf(`study.scholarship.${sp.scholarships.status}` as Key), sp.scholarships.flagshipLabel, sp.scholarshipNote),
    row('study.row.vocational', VOCATIONAL_BADGE[sp.vocational.status] ?? BADGE_UNKNOWN, tf(`study.vocational.${sp.vocational.status}` as Key), sp.vocational.programLabel, sp.vocationalNote),
  ].join('');

  return `
    <section id="dossier-study-card" class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-[0_1px_2px_rgba(60,64,67,0.1)]">
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <h3 class="font-display font-medium text-xs uppercase tracking-wider text-[#1a73e8] flex items-center gap-2">
          <i class="fa-solid fa-graduation-cap text-[#1a73e8]" aria-hidden="true"></i>
          <span>${tf('study.cardTitle')}</span>
        </h3>
        <span class="text-[10px] text-[#5f6368]">${tf('dossier.checked', { date: sp.verifiedAt })}</span>
      </div>

      <p class="text-xs sm:text-sm text-[#202124] font-medium leading-relaxed">${esc(sp.headline)}</p>

      <a href="${blogUrl}" class="group w-full inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#e8f0fe] hover:bg-[#d2e3fc] border border-[#d2e3fc] text-[#1a73e8] transition-colors">
        <span class="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
          <i class="fa-solid fa-newspaper shrink-0" aria-hidden="true"></i>
          <span>${tf('study.readBlogCta', { name: displayName })}</span>
        </span>
        <span aria-hidden="true" class="text-sm group-hover:translate-x-0.5 transition-transform">→</span>
      </a>

      <div class="grid grid-cols-2 gap-2 text-[11px]">
        ${metric('study.metricCost', cost, sp.tuitionNote)}
        ${metric('study.metricProof', proof, sp.proofOfFundsNote)}
        ${metric('study.metricWork', work, sp.partTimeNote)}
        ${metric('study.metricStay', stay)}
      </div>

      <div class="grid grid-cols-1 gap-2">${rows}</div>

      <a href="#dossier-visa-card" id="study-scroll-visa-btn" class="inline-block text-[11px] font-medium text-[#1a73e8] hover:underline">${tf('study.afterGradLink')}</a>
    </section>
  `.trim();
}
