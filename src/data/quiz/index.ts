import type { Locale } from '../../i18n';
import type { QuizQuestion } from '../countries';
import { QUIZ_QUESTIONS_EN } from './en';
import { getPassportOptions, VISA_PERSONALIZATION_ENABLED } from '../visaPartners';
import { getLocalizedName } from '../../i18n/countryNames';

/** Question ids shown only when VISA_PERSONALIZATION_ENABLED is on. */
const VISA_PERSONAL_QUESTION_IDS = ['passportCountry', 'ageBand', 'incomeBandUsd'];

export type { QuizQuestion };

// './vi' is loaded dynamically on purpose: it is chosen at runtime by the
// active locale, and lazy-loading keeps the large Vietnamese dataset out of
// the initial bundle (code splitting is the point of this loader).

/** The passport question cannot live in the static per-locale files: its
 *  options are the union of partner nationalities from the sourced
 *  working-holiday matrices (visaPartners.ts). Injected right after visaPath,
 *  before the age question, so the practical block reads route → passport →
 *  age → income. 'other' keeps personalized passport scoring off. */
function buildPassportQuestion(locale: Locale): QuizQuestion {
  const en = locale !== 'vi';
  const stageName = en ? 'Essentials & Dealbreakers' : 'Điều kiện tiên quyết';
  const question = en ? 'What passport do you hold?' : 'Bạn mang quốc tịch nào?';
  const subtitle = en
    ? 'Working-holiday eligibility depends on nationality, so this personalizes the working-holiday route. Answering is optional; this stays in your browser.'
    : 'Khả năng du lịch kết hợp làm việc phụ thuộc vào quốc tịch, nên câu này giúp cá nhân hóa diện visa đó. Trả lời là tự nguyện; dữ liệu chỉ lưu trong trình duyệt này.';
  const optionDesc = en ? 'You hold this passport.' : 'Bạn mang hộ chiếu nước này.';
  const rawPassports = getPassportOptions();
  const orderedPassports = !en && rawPassports.includes('Vietnam')
    ? ['Vietnam', ...rawPassports.filter((name) => name !== 'Vietnam')]
    : rawPassports;
  const options = [
    ...orderedPassports.map((name) => ({
      label: getLocalizedName(name, locale),
      desc: optionDesc,
      value: name,
      icon: 'fa-solid fa-passport',
    })),
    {
      label: en ? 'Other passport / prefer not to say' : 'Quốc tịch khác / không muốn cung cấp',
      desc: en ? 'Skip passport-based route personalization.' : 'Bỏ qua việc cá nhân hóa theo quốc tịch.',
      value: 'other',
      icon: 'fa-solid fa-asterisk',
      isNoPreference: true,
    },
  ];
  return {
    id: 'passportCountry',
    stage: 1,
    stageName,
    question,
    subtitle,
    category: 'aboutYou',
    options,
  };
}

export async function getQuizQuestions(locale: Locale): Promise<QuizQuestion[]> {
  const base = locale === 'vi'
    ? (await import('./vi')).QUIZ_QUESTIONS_VI
    : QUIZ_QUESTIONS_EN;
  const withPersonal = VISA_PERSONALIZATION_ENABLED
    ? base
    : base.filter((q) => !VISA_PERSONAL_QUESTION_IDS.includes(q.id));
  if (!VISA_PERSONALIZATION_ENABLED) return withPersonal;
  const visaPathIndex = withPersonal.findIndex((q) => q.id === 'visaPath');
  const passport = buildPassportQuestion(locale);
  if (visaPathIndex < 0) return [...withPersonal, passport];
  return [...withPersonal.slice(0, visaPathIndex + 1), passport, ...withPersonal.slice(visaPathIndex + 1)];
}
