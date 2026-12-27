import { getLocale, t } from '../i18n';
import type { Locale } from '../i18n';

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
 * "token: token" pairs joined by ', '. Isomorphic (safe in Astro SSR).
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
