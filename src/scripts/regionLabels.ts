import { getLocale } from '../i18n';
import type { Locale } from '../i18n';

// Region chips show the metadata region string (e.g. "Central Europe");
// localize for display. Values stay canonical — matching/filter logic is
// untouched. Lived here before in dossier.ts; split out so the prerendered
// static country pages (docs/seo-plan.md Phase 1) can localize regions without
// pulling the client dossier/quiz/map modules into the build-time import.
const VI_REGION_LABELS: Record<string, string> = {
  // continent-level (regional-template fallback regions)
  Europe: 'châu Âu',
  Asia: 'châu Á',
  Americas: 'châu Mỹ',
  Africa: 'châu Phi',
  Oceania: 'Châu Đại Dương',
  // Europe
  'Central Europe': 'Trung Âu',
  'Western Europe': 'Tây Âu',
  'Eastern Europe': 'Đông Âu',
  'Northern Europe': 'Bắc Âu',
  'Southern Europe': 'Nam Âu',
  'Southeast Europe': 'Đông Nam Âu',
  Eurasia: 'Âu-Á',
  Caucasus: 'Kavkaz',
  // Asia
  'East Asia': 'Đông Á',
  'Southeast Asia': 'Đông Nam Á',
  'South Asia': 'Nam Á',
  'West Asia': 'Tây Á',
  'Middle East': 'Trung Đông',
  'Central Asia': 'Trung Á',
  // Africa
  'North Africa': 'Bắc Phi',
  'Northeast Africa': 'Đông Bắc Phi',
  'West Africa': 'Tây Phi',
  'Central Africa': 'Trung Phi',
  'East Africa': 'Đông Phi',
  'Southern Africa': 'Nam Phi',
  'Southeast Africa': 'Đông Nam châu Phi',
  // Americas
  'North America': 'Bắc Mỹ',
  'Central America': 'Trung Mỹ',
  'South America': 'Nam Mỹ',
  Caribbean: 'vùng Caribe',
};

/** Localized region-chip label; canonical string for en (byte-identical). */
export function localizedRegionLabel(
  region: string,
  locale: Locale = getLocale(),
): string {
  if (locale !== 'vi') return region;
  return VI_REGION_LABELS[region] ?? region;
}
