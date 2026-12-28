// Build-time per-country Markdown mirrors: /{locale}/countries/{slug}.md
// (docs/seo-plan.md Phase 4, Choice B — token-light clean text for AI agents).
import type { APIRoute } from 'astro';
import { initLocale, tFor } from '../../../i18n';
import { getLocalizedName } from '../../../i18n/countryNames';
import { loadContentLocale } from '../../../data/content';
import { getAllGlobalCountries } from '../../../data/globalCountries';
import { describeClimateProfile, describeClimateProfilePoints } from '../../../data/climateProfiles';
import { socialWarmthBandLabel } from '../../../data/socialWarmth';
import { getSocialRightScore, type CountryData, type SocialRightsKey } from '../../../data/countries';
import { localizedRegionLabel } from '../../../scripts/regionLabels';
import { countrySlug } from '../../../scripts/countrySlug';
import { localizedFactorLabel } from '../../../scripts/factorLabels';
import { sourceDisplayLabel } from '../../../scripts/sourceLabel';
import { COUNTRY_ISO_CODES } from '../../../data/countryCodes';

export async function getStaticPaths() {
  const paths: { params: { locale: string; slug: string }; props: { country: CountryData } }[] = [];
  for (const locale of ['en', 'vi'] as const) {
    await loadContentLocale(locale);
    for (const country of getAllGlobalCountries(locale)) {
      paths.push({
        params: { locale, slug: countrySlug(country.name) },
        props: { country },
      });
    }
  }
  return paths;
}

export const GET: APIRoute = async ({ params, props, site }) => {
  const locale = params.locale === 'vi' ? 'vi' : 'en';
  await initLocale(locale);
  await loadContentLocale(locale);
  const t = tFor(locale);
  const country = props.country as CountryData;
  const displayName = getLocalizedName(country.name, locale);
  const slug = countrySlug(country.name);
  const base = (site ?? new URL('https://tuididau.com')).href.replace(/\/$/, '');
  const canonicalUrl = `${base}/${locale}/countries/${slug}/`;
  const iso = COUNTRY_ISO_CODES[country.name]?.toUpperCase();
  const regionLabel = localizedRegionLabel(country.region, locale);
  const practical = country.practical;
  const vp = country.visaProfile;

  const lines: string[] = [
    `# ${displayName}${locale === 'vi' && displayName !== country.name ? ` (${country.name})` : ''}`,
    '',
    `> ${country.tagline}`,
    '',
    `- **Region:** ${regionLabel}${iso ? ` · **ISO:** ${iso}` : ''}`,
    `- **${t('panel.metricCost')}:** ${country.cost} (${t('panel.metricCostBasis')})`,
    `- **${t('panel.metricWorkLife')}:** ${country.wlb}`,
    `- **${t('panel.metricSafety')}:** ${country.safety}`,
  ];
  if (practical?.verifiedAt) lines.push(`- **${t('dossier.checked', { date: practical.verifiedAt })}**`);

  lines.push('', `## ${t('dossier.realityCheckTitle')}`, country.realityCheck || t('dossier.realityCheckFallback'));

  lines.push('', `## ${t('guide.climateTitle')}`, describeClimateProfile(country.climateProfile, locale));
  for (const pt of describeClimateProfilePoints(country.climateProfile, locale)) lines.push(`- ${pt}`);

  lines.push('', `## ${t('dossier.upsidesTitle')}`);
  for (const item of country.upsides) lines.push(`- ${item}`);
  lines.push('', `## ${t('dossier.downsidesTitle')}`);
  for (const item of country.downsides) lines.push(`- ${item}`);

  lines.push('', `## ${t('dossier.cultureTitle')}`, country.culture);
  lines.push('', `## ${t('dossier.peopleTitle')}`, country.people);
  if (country.socialWarmth) {
    lines.push('', `**${t('dossier.socialFabricLabel')}** ${socialWarmthBandLabel(country.socialWarmth, locale).replace(/-/g, ' ')}`);
    if (country.socialWarmthNote) lines.push(country.socialWarmthNote);
  }
  lines.push('', `## ${t('dossier.costOfLivingTitle')}`, country.costOfLiving);
  lines.push('', `## ${t('dossier.workdayTitle')}`, country.workday);
  lines.push('', `## ${t('dossier.eveningTitle')}`, country.evening);

  if (country.dimensions) {
    const rightsOrder: SocialRightsKey[] = ['lgbtq', 'gender', 'expression', 'religious', 'racialEthnic', 'reproductive'];
    const rightsRows = rightsOrder
      .map((key) => ({ key, tier: getSocialRightScore(country.dimensions, key) }))
      .filter((r): r is { key: SocialRightsKey; tier: 1 | 2 | 3 | 4 | 5 } => r.tier !== undefined);
    if (rightsRows.length > 0) {
      lines.push('', `## ${t('dossier.socialRights')}`);
      for (const { key, tier } of rightsRows) {
        lines.push(`- **${t(`dossier.rights.${key}` as Parameters<typeof t>[0])}:** ${t(`badge.rights.tier${tier}` as Parameters<typeof t>[0])} (${tier}/5)`);
      }
    }
  }

  if (vp) {
    lines.push('', `## ${t('visa.cardTitle')}`, vp.headline, '');
    lines.push(`- **${t('visa.metricPr')}:** ${vp.settlement.prYearsStandard ? `${vp.settlement.prYearsStandard} yrs` : vp.settlement.prFeasibility}`);
    lines.push(`- **${t('visa.metricCitizenship')}:** ${vp.settlement.citizenshipYearsStandard ? `${vp.settlement.citizenshipYearsStandard} yrs` : 'unknown'}`);
    lines.push(`- **${t('visa.metricDual')}:** ${t(`visa.dual.${vp.settlement.dualCitizenship}` as Parameters<typeof t>[0])}`);
    lines.push(`- **${t('visa.spouse.' + vp.spouseWorkRights as Parameters<typeof t>[0])}**`);
    lines.push(`- **Full visa guide (Vietnamese):** ${base}/vi/blog/${vp.blogSlug}/`);
    if (vp.settlementNote) lines.push('', vp.settlementNote);
  }

  const sp = country.studyProfile;
  if (sp) {
    const usd = (r?: [number, number]) => (r ? `~$${r[0].toLocaleString('en-US')}–$${r[1].toLocaleString('en-US')} USD` : t('study.unknown'));
    lines.push('', `## ${t('study.cardTitle')}`, sp.headline, '');
    lines.push(`- **${t('study.metricCost')}:** ${usd(sp.totalAnnualUsd)}`);
    if (sp.proofOfFundsUsd !== undefined) lines.push(`- **${t('study.metricProof')}:** ~$${sp.proofOfFundsUsd.toLocaleString('en-US')} USD${sp.proofOfFundsFormat ? ` (${sp.proofOfFundsFormat})` : ''}`);
    if (sp.partTimeHoursPerWeek !== undefined) lines.push(`- **${t('study.metricWork')}:** ${sp.partTimeHoursPerWeek === 0 ? t('study.noWork') : t('study.hoursPerWeek', { n: sp.partTimeHoursPerWeek })}`);
    if (sp.postStudyMonths !== undefined) lines.push(`- **${t('study.metricStay')}:** ${sp.postStudyMonths === 0 ? t('study.noStay') : t('study.months', { n: sp.postStudyMonths })}`);
    lines.push(`- **${t('study.row.entry')}:** ${t(`study.entry.${sp.entryPath}` as Parameters<typeof t>[0])}`);
    lines.push(`- **${t('study.row.scholarships')}:** ${t(`study.scholarship.${sp.scholarships.status}` as Parameters<typeof t>[0])}${sp.scholarships.flagshipLabel ? ` (${sp.scholarships.flagshipLabel})` : ''}`);
    lines.push(`- **${locale === 'vi' ? 'Bài du học chi tiết' : 'Full study guide (Vietnamese)'}:** ${base}/vi/blog/${sp.blogSlug}/`);
  }

  const hazardSummary = practical?.hazardTypes
    ? Object.entries(practical.hazardTypes).map(([type, level]) => `${type}: ${level}`).join(', ')
    : practical?.hazardLevel;
  lines.push('', `## ${t('dossier.practicalTitle')}`);
  lines.push(`- **${t('dossier.healthcare')}:** ${localizedFactorLabel(practical?.healthcare, locale)}${practical?.healthcareNote ? ` — ${practical.healthcareNote}` : ''}`);
  lines.push(`- **${t('dossier.englishIndependence')}:** ${practical?.englishEase ? `${practical.englishEase}/5` : t('dossier.notSourced')}${practical?.englishEaseNote ? ` — ${practical.englishEaseNote}` : ''}`);
  lines.push(`- **${t('dossier.tapWater')}:** ${localizedFactorLabel(practical?.tapWater, locale)}${practical?.tapWaterNote ? ` — ${practical.tapWaterNote}` : ''}`);
  lines.push(`- **${t('dossier.airQuality')}:** ${localizedFactorLabel(practical?.airQuality, locale)}${practical?.airQualityNote ? ` — ${practical.airQualityNote}` : ''}`);
  lines.push(`- **${t('dossier.naturalHazards')}:** ${localizedFactorLabel(hazardSummary, locale)}${practical?.hazardNote ? ` — ${practical.hazardNote}` : ''}`);
  lines.push(`- **${t('dossier.taxProfile')}:** ${localizedFactorLabel(practical?.taxProfile, locale)}${practical?.taxProfileNote ? ` — ${practical.taxProfileNote}` : ''}`);

  const allSources = Array.from(new Set([...(practical?.sources ?? []), ...(vp?.sources ?? []), ...(sp?.sources ?? [])]));
  if (allSources.length > 0) {
    lines.push('', '## Sources');
    for (const s of allSources) lines.push(`- [${sourceDisplayLabel(s, s)}](${s})`);
  }

  lines.push('', '---', `Canonical interactive dossier: ${canonicalUrl}`, `Compare on map: ${base}/${locale}/map/?country=${slug}`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
