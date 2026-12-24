import type { CountryData, PracticalFactors, SocialRightsKey } from '../data/countries';
import { describeClimateProfilePoints } from '../data/climateProfiles';
import { getSocialRightScore } from '../data/countries';
import { USD_TO_VND_NOTE } from '../data/currency';
import { socialWarmthBandLabel } from '../data/socialWarmth';
import { getLocale, t } from '../i18n';
import type { Locale } from '../i18n';
import { getLocalizedName } from '../i18n/countryNames';
import { getHardConflicts, scoreCountry } from './quiz';
import { clearQuizAnswers, loadQuizAnswers } from './quizStore';
import { showToast } from './toast';
import { localizedRegionLabel } from './regionLabels';
import { countrySlug } from './countrySlug';
import { renderCountryFlagImg } from '../data/countryCodes';
import { renderVisaSettlementCard } from './visaCard';

// GA4 gtag is injected by Layout.astro only when PUBLIC_GA4_ID is set at build
// time; every call site must no-op through the optional call.
const ga = (window as any).gtag as ((...args: any[]) => void) | undefined;

export function renderCountryDossier(data: CountryData) {
  ga?.('event', 'dossier_open', { country: data.name });
  const flagHtml = renderCountryFlagImg(data.name, {
    lazy: false,
    className:
      'block w-7 h-[21px] rounded-[4px] object-cover ring-1 ring-black/10 shrink-0 shadow-[0_1px_2px_rgba(60,64,67,0.12)]',
  });
  document.getElementById('panel-icon')!.innerHTML =
    flagHtml ||
    `<span class="w-7 h-7 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center text-xs"><i class="${data.icon}"></i></span>`;
  document.getElementById('panel-region')!.textContent = localizedRegionLabel(
    data.region,
  );
  document.getElementById('panel-title')!.textContent = getLocalizedName(
    data.name,
    getLocale(),
  );
  document.getElementById('panel-tagline')!.textContent = `"${data.tagline}"`;
  const costEl = document.getElementById('metric-cost')!;
  costEl.textContent = data.cost;
  const costBasis = t('panel.metricCostBasis');
  costEl.title =
    getLocale() === 'vi' ? `${costBasis}\n${USD_TO_VND_NOTE}` : costBasis;
  document.getElementById('metric-wlb')!.textContent = data.wlb;
  document.getElementById('metric-safety')!.textContent = data.safety;

  const content = document.getElementById('panel-content')!;
  content.scrollTop = 0;
  content.innerHTML = buildDossierHTML(data);

  // Fit panel: GA view event + "clear saved answers" escape hatch (re-renders
  // the dossier without the card; no reload needed).
  const fitCard = document.getElementById('fit-card');
  if (fitCard) {
    ga?.('event', 'quiz_fit_view', {
      country: data.name,
      percent: fitCard.dataset.percent,
    });
    document.getElementById('fit-clear-btn')?.addEventListener('click', () => {
      clearQuizAnswers();
      ga?.('event', 'quiz_fit_clear', { country: data.name });
      showToast(t('fit.clearedToast'));
      content.innerHTML = buildDossierHTML(data);
    });
  }

  document
    .getElementById('country-panel')!
    .classList.remove('translate-x-full');
}

export function closeCountryPanel() {
  document.getElementById('country-panel')!.classList.add('translate-x-full');
}

// Vietnamese labels for every practical-factor enum token (see
// data/practicalFactors.ts) plus the dimension tokens shown through the same
// comparison-table helper in quiz.ts.
const VI_PRACTICAL_LABELS: Record<string, string> = {
  // visaFit & hazardLevel scale
  easy: 'dễ dàng',
  moderate: 'trung bình',
  difficult: 'khó',
  lower: 'thấp',
  higher: 'cao',
  // visa routes
  remote: 'làm việc từ xa',
  mobility: 'du học, làm việc kỳ nghỉ',
  sponsored: 'bảo trợ việc làm',
  available: 'mở',
  limited: 'hạn chế',
  // healthcare
  public: 'công lập',
  'private-required': 'chủ yếu tư nhân',
  'affordable-private': 'phòng khám tư giá tốt',
  mixed: 'hỗn hợp',
  // tap water
  'generally-potable': 'uống được',
  regional: 'tùy khu vực',
  'generally-not-potable': 'không nên uống trực tiếp',
  // air quality
  good: 'tốt',
  'seasonal-issues': 'vấn đề theo mùa',
  'frequent-issues': 'vấn đề thường xuyên',
  // hazard level scale
  high: 'cao',
  medium: 'trung bình',
  low: 'thấp',
  'very-low': 'rất thấp',
  'no-hazard': 'không đáng kể',
  // hazard types
  earthquake: 'động đất',
  'tropical-cyclone': 'bão nhiệt đới',
  flood: 'lũ lụt',
  'coastal-flood': 'ngập ven biển',
  landslide: 'sạt lở đất',
  tsunami: 'sóng thần',
  volcano: 'núi lửa',
  'extreme-heat': 'nắng nóng gay gắt',
  'water-scarcity': 'thiếu nước',
  wildfire: 'cháy rừng',
  // tax profile
  'higher-services': 'thuế cao, dịch vụ tốt',
  'lower-territorial': 'thuế thấp, tính thuế theo lãnh thổ',
  // dimension tokens rendered in the quiz comparison table
  'walkable-rail': 'đi bộ, đi tàu',
  'motorbike-active': 'đi xe máy',
  'car-dependent': 'phụ thuộc ô tô',
  'mixed-transit': 'kết hợp nhiều phương tiện',
  'vibrant-24-7': 'sôi động 24/7',
  'quiet-sunday': 'yên tĩnh',
  standard: 'bình thường',
  // shared fallback
  unknown: 'chưa rõ',
};

/** Titlecase passthrough used as the English rendering and the unknown-token fallback. */
const titlecaseFactor = (value: string): string =>
  value.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

/**
 * Readable label for a practical-factor enum token, or a composed string of
 * "token: token" pairs joined by ', '. English keeps the historical titlecase
 * passthrough byte-for-byte; Vietnamese uses curated labels and falls back to
 * the same titlecase passthrough for tokens outside the map.
 */
export function localizedFactorLabel(
  value?: string,
  locale: Locale = getLocale(),
): string {
  if (!value) return t('dossier.notSourced');
  if (locale !== 'vi') return titlecaseFactor(value);
  const mapped = VI_PRACTICAL_LABELS[value];
  if (mapped) return mapped;
  if (value.includes(': ')) {
    return value
      .split(', ')
      .map((pair) => {
        const separator = pair.indexOf(': ');
        if (separator < 0)
          return VI_PRACTICAL_LABELS[pair] ?? titlecaseFactor(pair);
        const head = pair.slice(0, separator);
        const tail = pair.slice(separator + 2);
        return `${VI_PRACTICAL_LABELS[head] ?? titlecaseFactor(head)}: ${VI_PRACTICAL_LABELS[tail] ?? titlecaseFactor(tail)}`;
      })
      .join(', ');
  }
  return titlecaseFactor(value);
}

/**
 * Labeled "Route: status" composition shared by the dossier practical grid and
 * the quiz comparison card. Raw enum tokens are never user-facing; statuses use
 * short i18n labels and the general visaFit labels a route with no sourced
 * status. `withNotes` appends each sourced route's eligibility note as a small
 * second line (used by the comparison card, where detail is the point).
 */
export function labeledVisaCell(
  practical?: PracticalFactors,
  withNotes = false,
): string {
  if (!practical?.visaRoutes) {
    return practical?.visaFit
      ? localizedFactorLabel(practical.visaFit)
      : t('dossier.notSourced');
  }
  return (Object.entries(practical.visaRoutes) as ['remote' | 'mobility' | 'sponsored', 'available' | 'limited' | 'unknown'][])
    .map(([route, status]) => {
      const line = `${t(`fit.visa.${route}` as Parameters<typeof t>[0])}: ${t(`quiz.visaStatus.${status}` as Parameters<typeof t>[0])}`;
      const note = withNotes ? practical.visaRouteNotes?.[route] : undefined;
      return note
        ? `${line}<br><span class="text-[10px] text-[#5f6368]">${note}</span>`
        : line;
    })
    .join(' · ');
}

function getTransitBadge(tier?: string) {
  switch (tier) {
    case 'walkable-rail':
      return {
        label: t('badge.transit.walkableRail'),
        icon: 'fa-solid fa-train-subway',
      };
    case 'motorbike-active':
      return {
        label: t('badge.transit.motorbikeActive'),
        icon: 'fa-solid fa-motorcycle',
      };
    case 'car-dependent':
      return {
        label: t('badge.transit.carDependent'),
        icon: 'fa-solid fa-car',
      };
    default:
      return { label: t('badge.transit.default'), icon: 'fa-solid fa-bus' };
  }
}

function getConvenienceBadge(c?: number) {
  if (!c || c >= 5)
    return {
      label: t('badge.convenience.max'),
      icon: 'fa-solid fa-basket-shopping',
    };
  if (c === 4)
    return { label: t('badge.convenience.high'), icon: 'fa-solid fa-store' };
  if (c === 3)
    return {
      label: t('badge.convenience.standard'),
      icon: 'fa-solid fa-clock',
    };
  return {
    label: t('badge.convenience.low'),
    icon: 'fa-solid fa-screwdriver-wrench',
  };
}

const RIGHTS_ORDER: SocialRightsKey[] = [
  'lgbtq',
  'gender',
  'expression',
  'religious',
  'racialEthnic',
  'reproductive',
];
const RIGHTS_ICONS: Record<SocialRightsKey, string> = {
  lgbtq: 'fa-solid fa-rainbow',
  gender: 'fa-solid fa-venus-mars',
  expression: 'fa-solid fa-bullhorn',
  religious: 'fa-solid fa-hands-praying',
  racialEthnic: 'fa-solid fa-people-arrows',
  reproductive: 'fa-solid fa-baby',
};
const RIGHTS_TIER_COLORS: Record<number, string> = {
  5: 'text-[#137333]',
  4: 'text-[#1a73e8]',
  3: 'text-[#3c4043]',
  2: 'text-[#b06000]',
  1: 'text-[#c5221f]',
};

/** Full "Social Rights & Safety" section: composite overall band + one row per sourced right. */
function renderSocialRightsSection(dim: CountryData['dimensions']): string {
  if (!dim) return '';
  const allTiers = RIGHTS_ORDER.map((key) =>
    getSocialRightScore(dim, key),
  ).filter((t): t is 1 | 2 | 3 | 4 | 5 => t !== undefined);
  if (!allTiers.length) return '';
  const overall = Math.round(
    allTiers.reduce((a, b) => a + b, 0) / allTiers.length,
  );
  return `
        <div class="sm:col-span-2 p-3 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <div class="flex items-center justify-between gap-2 mb-2">
            <div class="text-[10px] text-[#5f6368] uppercase font-medium">${t('dossier.socialRights')}</div>
            <span class="text-[10px] font-medium ${RIGHTS_TIER_COLORS[overall]}">${t('dossier.rightsOverall')}: ${t(('badge.rights.tier' + overall) as Parameters<typeof t>[0])}</span>
          </div>
          <div class="space-y-2">
${renderSocialRightsRows(dim)}
          </div>
          <p class="mt-2 text-[9px] text-[#80868b] leading-relaxed">${t('dossier.rightsDisclaimer')}</p>
        </div>`.trim();
}

function renderSocialRightsRows(dim: CountryData['dimensions']): string {
  if (!dim) return '';
  const rows = RIGHTS_ORDER.map((key) => ({
    key,
    tier: getSocialRightScore(dim, key),
  })).filter(
    (r): r is { key: SocialRightsKey; tier: 1 | 2 | 3 | 4 | 5 } =>
      r.tier !== undefined,
  );
  if (!rows.length) return '';
  return rows
    .map(
      ({ key, tier }) => `
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-6 h-6 rounded-full bg-[#f1f3f4] text-[#3c4043] flex items-center justify-center shrink-0 text-[10px]">
                <i class="${RIGHTS_ICONS[key]}"></i>
              </span>
              <span class="text-[10px] text-[#5f6368] truncate">${t(`dossier.rights.${key}`)}</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="flex items-center gap-0.5" aria-hidden="true">
                ${[1, 2, 3, 4, 5].map((n) => `<span class="w-1.5 h-1.5 rounded-full ${n <= tier ? 'bg-current' : 'bg-[#bdc1c6]'}"></span>`).join('')}
              </span>
              <span class="text-[10px] font-medium ${RIGHTS_TIER_COLORS[tier]} truncate">
                ${t(`badge.rights.tier${tier}`)}
              </span>
            </div>
          </div>`,
    )
    .join('');
}

function getClimateBadge(cl?: string) {
  switch (cl) {
    case 'tropical':
      return { label: t('badge.climate.tropical'), icon: 'fa-solid fa-sun' };
    case 'warm-sun':
      return {
        label: t('badge.climate.warmSun'),
        icon: 'fa-solid fa-sun-plant-wilt',
      };
    case 'four-seasons':
      return {
        label: t('badge.climate.fourSeasons'),
        icon: 'fa-solid fa-leaf',
      };
    case 'cold-winter':
      return {
        label: t('badge.climate.coldWinter'),
        icon: 'fa-solid fa-snowflake',
      };
    case 'mild-coastal':
      return {
        label: t('badge.climate.mildCoastal'),
        icon: 'fa-solid fa-water',
      };
    default:
      return {
        label: t('badge.climate.default'),
        icon: 'fa-solid fa-cloud-sun',
      };
  }
}

function getWeekendBadge(w?: string) {
  switch (w) {
    case 'vibrant-24-7':
      return {
        label: t('badge.weekend.vibrant'),
        icon: 'fa-solid fa-martini-glass-citrus',
      };
    case 'quiet-sunday':
      return { label: t('badge.weekend.quiet'), icon: 'fa-solid fa-bed' };
    default:
      return {
        label: t('badge.weekend.default'),
        icon: 'fa-solid fa-calendar-check',
      };
  }
}

/** Environment rows arrive per-indicator from scoreCountry (tapWater /
 *  airQuality / hazard); label them with the existing localized dossier
 *  strings instead of adding fit.dim.* duplicates. */
const FIT_DIM_LABELS: Record<string, Parameters<typeof t>[0]> = {
  tapWater: 'dossier.tapWater',
  airQuality: 'dossier.airQuality',
  hazard: 'dossier.naturalHazards',
  remote: 'fit.visa.remote',
  mobility: 'fit.visa.mobility',
  sponsored: 'fit.visa.sponsored',
  unsponsored: 'fit.visa.unsponsored',
  postgradBridge: 'fit.visa.postgradBridge',
  vocational: 'fit.visa.vocational',
  workingHoliday: 'fit.visa.workingHoliday',
  settlement: 'fit.dim.settlement',
  visaLanguage: 'fit.dim.visaLanguage',
  partnerWork: 'fit.dim.partnerWork',
  lgbtq: 'dossier.rights.lgbtq',
  gender: 'dossier.rights.gender',
  expression: 'dossier.rights.expression',
  religious: 'dossier.rights.religious',
  racialEthnic: 'dossier.rights.racialEthnic',
  reproductive: 'dossier.rights.reproductive',
  tropical: 'badge.climate.tropical',
  'warm-sun': 'badge.climate.warmSun',
  'four-seasons': 'badge.climate.fourSeasons',
  'cold-winter': 'badge.climate.coldWinter',
  'mild-coastal': 'badge.climate.mildCoastal',
  standard: 'badge.climate.default',
};

/** "Fit vs. your answers" card: scores the opened country against the saved
 *  quiz snapshot (quizStore) with the exact evaluator the results screen uses
 *  (scoreCountry), plus the hard-dealbreaker conflicts (getHardConflicts).
 *  Returns '' when no completed quiz is stored, so the dossier stays
 *  byte-identical for first-time visitors and cleared users. */
function buildFitPanelHTML(data: CountryData): string {
  const saved = loadQuizAnswers();
  if (!saved || !Object.keys(saved.answers).length) return '';
  const fit = scoreCountry(data, saved.answers);
  if (!fit) return '';
  const conflicts = getHardConflicts(data, saved.answers);

  // Same banding spirit as the results screen: strong green, partial amber,
  // weak red.
  const band =
    fit.matchPercent >= 80
      ? { bg: 'bg-[#e6f4ea]', text: 'text-[#137333]', bar: 'bg-[#34a853]' }
      : fit.matchPercent >= 60
        ? { bg: 'bg-[#fef7e0]', text: 'text-[#b06000]', bar: 'bg-[#fbbc04]' }
        : { bg: 'bg-[#fce8e6]', text: 'text-[#c5221f]', bar: 'bg-[#ea4335]' };

  // Weakest dimensions only — a mismatch panel, not a full re-score table.
  // The generic "Top priority" row is labeled with the user's actual choice
  // (compact fit.priority.* labels); if they picked no priority, the row was
  // never scored, so nothing shows — filter defensively anyway.
  const priorityAnswer =
    typeof saved.answers['priority'] === 'string'
      ? saved.answers['priority']
      : undefined;
  const priorityLabel =
    priorityAnswer && priorityAnswer !== 'no-preference'
      ? t(`fit.priority.${priorityAnswer}` as Parameters<typeof t>[0])
      : undefined;
  const weakest = [...fit.dimensionResults]
    .filter((row) => row.max > 0 && row.score / row.max < 0.6)
    .filter((row) => row.key !== 'priority' || priorityLabel)
    // A mean can hide an individual failure (e.g. social rights averaging a
    // must-have tier-2 LGBTQ+ record up to 6/10) — surface those too.
    .concat(
      [...fit.dimensionResults].filter(
        (row) =>
          (row.parts ?? []).some((p) => p.bad) && row.score / row.max >= 0.6,
      ),
    )
    .sort((a, b) => a.score / a.max - b.score / b.max)
    .slice(0, 3);

  return `
    <section id="fit-card" data-percent="${fit.matchPercent}" class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 space-y-3 shadow-[0_1px_2px_rgba(60,64,67,0.1)]">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h3 class="font-display font-medium text-xs uppercase tracking-wider text-[#1a73e8] flex items-center gap-2">
            <i class="fa-solid fa-bullseye text-[#1a73e8]"></i> ${t('fit.title')}
          </h3>
          <p class="text-[10px] text-[#5f6368] mt-0.5">${t('fit.subtitle')}</p>
        </div>
        <span class="${band.bg} ${band.text} text-sm font-semibold rounded-full px-3 py-1 shrink-0">${fit.matchPercent}%</span>
      </div>

      <div class="h-1.5 rounded-full bg-[#f1f3f4] overflow-hidden">
        <div class="h-full ${band.bar}" style="width:${fit.matchPercent}%"></div>
      </div>

      ${
        conflicts.length
          ? `
      <div class="space-y-1.5">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-[#c5221f] flex items-center gap-1.5">
          <i class="fa-solid fa-ban text-[#ea4335]"></i> ${t('fit.conflictsTitle')}
        </div>
        <ul class="space-y-1 text-xs text-[#3c4043] leading-relaxed">
          ${conflicts.map((key) => `<li class="flex items-start gap-2"><i class="fa-solid fa-xmark text-[#ea4335] text-[10px] mt-1 shrink-0"></i><span>${t(`fit.conflict.${key}` as Parameters<typeof t>[0])}</span></li>`).join('')}
        </ul>
      </div>`
          : ''
      }

      ${
        weakest.length
          ? `
      <div class="space-y-1.5">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-[#5f6368] flex items-center gap-1.5">
          <i class="fa-solid fa-gauge-simple-high text-[#5f6368]"></i> ${t('fit.mismatchesTitle')}
        </div>
        <div class="space-y-2">
          ${weakest
            .map((row) => {
              let detail = '';
              if (row.key === 'climate' && row.parts?.length) {
                const climateLabel = t(
                  (FIT_DIM_LABELS[row.parts[0].key] ??
                    'badge.climate.default') as Parameters<typeof t>[0],
                );
                detail = t('fit.climate.actual', { climate: climateLabel });
              } else if ((row.key === 'visa' || row.key === 'settlement' || row.key === 'visaLanguage' || row.key === 'partnerWork') && row.parts?.some((p) => p.bad)) {
                const flaggedParts = row.parts.filter((p) => p.bad);
                // Flagged paths group by cause: a personalized gate (passport/
                // age/income) explains the exclusion; otherwise the cause is
                // the generic visaFit fallback.
                const gates = new Map<string, string[]>();
                for (const p of flaggedParts) {
                  const cause = 'flag' in p && p.flag ? p.flag : 'missing';
                  const itemLabel = t(
                    (FIT_DIM_LABELS[p.key] ??
                      `fit.dim.${p.key}`) as Parameters<typeof t>[0],
                  );
                  gates.set(cause, [...(gates.get(cause) ?? []), itemLabel]);
                }
                const difficulty = flaggedParts.find(
                  (p) => p.fallback,
                )?.fallback;
                const causeText = [...gates.entries()]
                  .map(([cause, items]) =>
                    t(
                      (cause === 'missing'
                        ? 'fit.visa.missing'
                        : `fit.visa.flag.${cause}`) as Parameters<typeof t>[0],
                      { items: items.join(' · ') },
                    ),
                  )
                  .join(' ');
                detail =
                  causeText +
                  (difficulty
                    ? ` (${t('fit.visa.generalDifficulty', { difficulty: localizedFactorLabel(difficulty) })})`
                    : '');
              } else {
                const flagged = (row.parts ?? [])
                  .filter((p) => p.bad)
                  .map((p) =>
                    t(
                      (FIT_DIM_LABELS[p.key] ??
                        `fit.dim.${p.key}`) as Parameters<typeof t>[0],
                    ),
                  )
                  .join(' · ');
                if (flagged) detail = t('fit.env.flagged', { items: flagged });
              }
              return `
            <div>
              <div class="flex items-center justify-between text-[11px] mb-0.5">
                <span class="text-[#3c4043]">${row.key === 'priority' && priorityLabel ? priorityLabel : t((FIT_DIM_LABELS[row.key] ?? `fit.dim.${row.key}`) as Parameters<typeof t>[0])}</span>
                <span class="text-[#5f6368] tabular-nums">${Math.round(row.score)}/${Math.round(row.max)}</span>
              </div>
              <div class="h-1 rounded-full bg-[#f1f3f4] overflow-hidden">
                <div class="h-full bg-[#ea4335]" style="width:${Math.round((row.score / row.max) * 100)}%"></div>
              </div>
              ${detail ? `<p class="text-[10px] text-[#ea4335] mt-0.5">${detail}</p>` : ''}
            </div>`;
            })
            .join('')}
        </div>
      </div>`
          : ''
      }

      <button id="fit-clear-btn" class="text-[10px] text-[#5f6368] hover:text-[#1a73e8] underline">${t('fit.clear')}</button>
    </section>
  `;
}

function buildDossierHTML(data: CountryData): string {
  const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(data.name.replace(/ /g, '_'))}`;
  // Static country guide page (docs/seo-plan.md Phase 1): same slug in both
  // locales, only the /{locale}/ prefix differs.
  const guideUrl = `/${getLocale()}/countries/${countrySlug(data.name)}/`;
  const dim = data.dimensions;
  const transit = getTransitBadge(dim?.transit);
  const convenience = getConvenienceBadge(dim?.convenienceScore);
  const socialRightsRows = renderSocialRightsSection(dim);
  const climate = getClimateBadge(dim?.climate);
  const weekend = getWeekendBadge(dim?.weekendRhythm);
  const practical = data.practical;
  const practicalValue = localizedFactorLabel;
  const hazardSummary = practical?.hazardTypes
    ? Object.entries(practical.hazardTypes)
        .map(([type, level]) => `${type}: ${level}`)
        .join(', ')
    : practical?.hazardLevel;

  return `
    ${buildFitPanelHTML(data)}

    <!-- Lifestyle Scorecard Strip (Google Travel Metric Card) -->
    <section class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 space-y-3 shadow-[0_1px_2px_rgba(60,64,67,0.1)]">
      <div class="flex items-center justify-between">
        <h3 class="font-display font-medium text-xs uppercase tracking-wider text-[#1a73e8] flex items-center gap-2">
          <i class="fa-solid fa-sliders text-[#1a73e8]"></i>
          ${t('dossier.scorecardTitle')}
        </h3>
        <span class="text-[10px] text-[#5f6368] font-normal">${t('dossier.scorecardNote')}</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
        <div class="sm:col-span-2 flex items-center gap-2.5 p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <span class="w-8 h-8 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0 text-xs">
            <i class="${transit.icon}"></i>
          </span>
          <div class="min-w-0">
            <div class="text-[10px] text-[#5f6368] uppercase font-medium">${t('dossier.mobility')}</div>
            <div class="font-medium text-[#202124] truncate">${transit.label}</div>
          </div>
        </div>

        <div class="sm:col-span-2 flex items-center gap-2.5 p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <span class="w-8 h-8 rounded-full bg-[#fce8e6] text-[#ea4335] flex items-center justify-center shrink-0 text-xs">
            <i class="${convenience.icon}"></i>
          </span>
          <div class="min-w-0">
            <div class="text-[10px] text-[#5f6368] uppercase font-medium">${t('dossier.dailyConvenience')}</div>
            <div class="font-medium text-[#202124] truncate">${convenience.label}</div>
          </div>
        </div>

        <div class="sm:col-span-2 p-3 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-full bg-[#fef7e0] text-[#b06000] flex items-center justify-center shrink-0 text-xs">
              <i class="${climate.icon}"></i>
            </span>
            <div class="min-w-0">
              <div class="text-[10px] text-[#5f6368] uppercase font-medium">${t('dossier.climateReality')}</div>
              <div class="font-medium text-[#202124]">${climate.label}</div>
            </div>
          </div>
          <ul class="mt-2 pl-12 space-y-1.5 list-disc text-[10px] leading-relaxed text-[#5f6368]">
            ${describeClimateProfilePoints(data.climateProfile)
              .map((detail) => `<li>${detail}</li>`)
              .join('')}
          </ul>
        </div>

        <div class="sm:col-span-2 flex items-center gap-2.5 p-2.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
          <span class="w-8 h-8 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0 text-xs">
            <i class="${weekend.icon}"></i>
          </span>
          <div class="min-w-0">
            <div class="text-[10px] text-[#5f6368] uppercase font-medium">${t('dossier.weekendSunday')}</div>
            <div class="font-medium text-[#202124] truncate">${weekend.label}</div>
          </div>
        </div>

        ${socialRightsRows}
      </div>
    </section>

    ${renderVisaSettlementCard(data, getLocale(), t)}

    <section class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 space-y-3 shadow-[0_1px_2px_rgba(60,64,67,0.1)]">
      <div class="flex items-center justify-between gap-3">
        <h3 class="font-display font-medium text-xs uppercase tracking-wider text-[#1a73e8]">${t('dossier.practicalTitle')}</h3>
        <span class="text-[10px] text-[#5f6368]">${practical?.verifiedAt ? t('dossier.checked', { date: practical.verifiedAt }) : t('dossier.dataNeedsSourcing')}</span>
      </div>
      <p class="text-[10px] text-[#5f6368] leading-relaxed">${t('dossier.practicalDisclaimer')}</p>
      <div class="grid grid-cols-2 gap-2 text-xs">
        ${data.visaProfile ? '' : `<span class="text-[#5f6368]">${t('dossier.visaRoutes')}</span><span>${labeledVisaCell(practical)}</span>`}
        <span class="text-[#5f6368]">${t('dossier.healthcare')}</span><span>${practicalValue(practical?.healthcare)}</span>
        <span class="text-[#5f6368]">${t('dossier.englishIndependence')}</span><span>${practicalValue(practical?.englishEase ? `${practical.englishEase}/5` : undefined)}</span>
        <span class="text-[#5f6368]">${t('dossier.tapWater')}</span><span>${practicalValue(practical?.tapWater)}</span>
        <span class="text-[#5f6368]">${t('dossier.airQuality')}</span><span>${practicalValue(practical?.airQuality)}</span>
        <span class="text-[#5f6368]">${t('dossier.naturalHazards')}</span><span>${practicalValue(hazardSummary)}</span>
        <span class="text-[#5f6368]">${t('dossier.taxProfile')}</span><span>${practicalValue(practical?.taxProfile)}</span>
      </div>
      ${!data.visaProfile && practical?.visaRouteNotes
        ? `<p class="text-xs text-[#5f6368] leading-relaxed">${(Object.entries(practical.visaRouteNotes) as ['remote' | 'mobility' | 'sponsored', string][])
            .map(([route, note]) => `${t(`fit.visa.${route}` as Parameters<typeof t>[0])}: ${note}`)
            .join(' ')}</p>`
        : ''}
      ${practical?.healthcareNote ? `<p class="text-xs text-[#5f6368] leading-relaxed">${practical.healthcareNote}</p>` : ''}
      ${practical?.englishEaseNote ? `<p class="text-xs text-[#5f6368] leading-relaxed">${practical.englishEaseNote}</p>` : ''}
      ${practical?.taxProfileNote ? `<p class="text-xs text-[#5f6368] leading-relaxed">${practical.taxProfileNote}</p>` : ''}
      ${practical?.tapWaterNote ? `<p class="text-xs text-[#5f6368] leading-relaxed">${practical.tapWaterNote}</p>` : ''}
      ${practical?.airQualityNote ? `<p class="text-xs text-[#5f6368] leading-relaxed">${practical.airQualityNote}</p>` : ''}
      ${practical?.hazardNote ? `<p class="text-xs text-[#5f6368] leading-relaxed">${practical.hazardNote}</p>` : ''}
      ${practical?.sources?.length ? `<div class="flex flex-wrap gap-x-3 gap-y-1 text-[10px]">${practical.sources.map((source, index) => `<a class="text-[#1a73e8] underline" href="${source}" target="_blank" rel="noopener noreferrer">${t('dossier.sourceN', { n: index + 1 })}</a>`).join('')}</div>` : ''}
    </section>

    <!-- The Honest Reality Check Section (Google Warning Banner) -->
    <section class="bg-[#fef7e0] border border-[#fce8b2] border-l-4 border-l-[#fbbc04] rounded-2xl p-4 sm:p-5 space-y-1.5 shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
      <div class="text-xs font-semibold uppercase tracking-wider text-[#b06000] flex items-center gap-1.5">
        <i class="fa-solid fa-triangle-exclamation text-[#f29900]"></i> ${t('dossier.realityCheckTitle')}
      </div>
      <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">
        ${data.realityCheck || t('dossier.realityCheckFallback')}
      </p>
    </section>

    <!-- Upsides & Downsides Grid (Google Green & Red Containers) -->
    <section class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <div class="bg-[#e6f4ea] border border-[#ceead6] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
        <h4 class="font-display font-medium text-sm text-[#137333] flex items-center gap-2 mb-3">
          <i class="fa-solid fa-circle-check text-[#34a853]"></i> ${t('dossier.upsidesTitle')}
        </h4>
        <ul class="space-y-2.5 text-xs sm:text-sm text-[#202124] leading-relaxed">
          ${data.upsides.map((item) => `<li class="flex items-start gap-2"><i class="fa-solid fa-check text-[#34a853] text-xs mt-1 shrink-0"></i><span>${item}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bg-[#fce8e6] border border-[#fad2cf] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
        <h4 class="font-display font-medium text-sm text-[#c5221f] flex items-center gap-2 mb-3">
          <i class="fa-solid fa-circle-exclamation text-[#ea4335]"></i> ${t('dossier.downsidesTitle')}
        </h4>
        <ul class="space-y-2.5 text-xs sm:text-sm text-[#202124] leading-relaxed">
          ${data.downsides.map((item) => `<li class="flex items-start gap-2"><i class="fa-solid fa-minus text-[#ea4335] text-xs mt-1 shrink-0"></i><span>${item}</span></li>`).join('')}
        </ul>
      </div>
    </section>

    <!-- Daily Rhythm: Workday & Evening (Clean Google Cards) -->
    <section class="space-y-3.5">
      <div class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
        <h4 class="font-display font-medium text-sm sm:text-base text-[#202124] flex items-center gap-2.5 mb-2">
          <span class="w-7 h-7 rounded-full bg-[#fef7e0] text-[#b06000] flex items-center justify-center text-xs">
            <i class="fa-solid fa-sun"></i>
          </span>
          ${t('dossier.workdayTitle')}
        </h4>
        <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">${data.workday}</p>
      </div>

      <div class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
        <h4 class="font-display font-medium text-sm sm:text-base text-[#202124] flex items-center gap-2.5 mb-2">
          <span class="w-7 h-7 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center text-xs">
            <i class="fa-solid fa-moon"></i>
          </span>
          ${t('dossier.eveningTitle')}
        </h4>
        <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">${data.evening}</p>
      </div>
    </section>

    <!-- Culture, People, Cost of Living -->
    <section class="space-y-3.5">
      <div class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
        <h4 class="font-display font-medium text-sm sm:text-base text-[#202124] flex items-center gap-2.5 mb-2">
          <span class="w-7 h-7 rounded-full bg-[#fce8e6] text-[#ea4335] flex items-center justify-center text-xs">
            <i class="fa-solid fa-masks-theater"></i>
          </span>
          ${t('dossier.cultureTitle')}
        </h4>
        <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">${data.culture}</p>
      </div>
      <div class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
        <h4 class="font-display font-medium text-sm sm:text-base text-[#202124] flex items-center gap-2.5 mb-2">
          <span class="w-7 h-7 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center text-xs">
            <i class="fa-solid fa-people-group"></i>
          </span>
          ${t('dossier.peopleTitle')}
        </h4>
        <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">${data.people}</p>
        ${
          data.socialWarmth
            ? `
          <div class="mt-3 pt-2.5 border-t border-[#f1f3f4]">
            <div class="text-[10px] font-medium text-[#5f6368] uppercase tracking-wider mb-1">
              ${t('dossier.socialFabricLabel')} <span class="font-medium text-[#1a73e8] ${getLocale() === 'vi' ? 'normal-case' : 'normal-case capitalize'}">${socialWarmthBandLabel(data.socialWarmth).replace(/-/g, ' ')}</span>
            </div>
            ${data.socialWarmthNote ? `<p class="text-xs text-[#5f6368] leading-relaxed">${data.socialWarmthNote}</p>` : ''}
          </div>
        `
            : ''
        }
      </div>
      <div class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
        <h4 class="font-display font-medium text-sm sm:text-base text-[#202124] flex items-center gap-2.5 mb-2">
          <span class="w-7 h-7 rounded-full bg-[#fef7e0] text-[#b06000] flex items-center justify-center text-xs">
            <i class="fa-solid fa-coins"></i>
          </span>
          ${t('dossier.costOfLivingTitle')}
        </h4>
        <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">${data.costOfLiving}</p>
      </div>
    </section>

    <section class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
      <h3 class="font-display font-medium text-xs uppercase tracking-wider text-[#5f6368] mb-3.5">${t('dossier.learnMore', { name: getLocalizedName(data.name, getLocale()) })}</h3>
      <a href="${guideUrl}" class="group inline-flex items-center gap-3 p-3 mb-2 rounded-xl bg-[#e8f0fe] hover:bg-[#d2e3fc] border border-[#d2e3fc] transition-colors">
        <span class="w-8 h-8 rounded-full bg-white text-[#1a73e8] flex items-center justify-center shrink-0">
          <i class="fa-solid fa-book-open text-sm"></i>
        </span>
        <span class="text-sm font-medium text-[#1a73e8] group-hover:text-[#174ea6] transition-colors">${t('dossier.readFullGuide')}</span>
        <span aria-hidden="true" class="text-[#5f6368]">→</span>
      </a>
      <a href="${wikiUrl}" target="_blank" rel="noopener noreferrer" class="group inline-flex items-center gap-3 p-3 rounded-xl bg-[#f8f9fa] hover:bg-[#f1f3f4] border border-[#dadce0] transition-colors">
        <span class="w-8 h-8 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center font-serif text-lg">W</span>
        <span class="text-sm font-medium text-[#202124] group-hover:text-[#1a73e8] transition-colors">${t('dossier.onWikipedia', { name: getLocalizedName(data.name, getLocale()) })}</span>
        <span aria-hidden="true" class="text-[#5f6368]">↗</span>
      </a>
    </section>
  `;
}
