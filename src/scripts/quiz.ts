import type { CountryData, PracticalFactors, ProVisaRouteKey, QuizQuestion, SocialRightsKey } from '../data/countries';
import { getSocialRightScore } from '../data/countries';
import { getAllGlobalCountries } from '../data/globalCountries';
import { VISA_PERSONALIZATION_ENABLED, WORKING_HOLIDAY_SCHEMES } from '../data/visaPartners';
import { describeClimateProfile } from '../data/climateProfiles';
import { setMatchColors } from './map';
import { labeledVisaCell, localizedFactorLabel } from './dossier';
import { localizedRegionLabel } from './regionLabels';
import { t, getLocale } from '../i18n';
import { getLocalizedName } from '../i18n/countryNames';
import { saveQuizAnswers, type QuizAnswers } from './quizStore';
import { renderCountryFlagImg } from '../data/countryCodes';

/** Minimum safety score (out of 10) that can satisfy the "World-Class Public
 *  Safety" non-negotiable. Below this band the priority is treated as a
 *  dealbreaker rather than a soft boost, though the strongest near-misses are
 *  surfaced in the results report instead of vanishing (see flaggedTop in
 *  renderResultsView). Missing data never qualifies. */
const SAFETY_PRIORITY_MIN = 7.5;

/** Hard-filter dealbreakers, ordered by relaxation priority: when a quiz answer
 *  combination eliminates every country, dealbreakers are dropped front-to-back
 *  until matches exist — the safety non-negotiable yields first, and the
 *  user's own continent choice is kept longest. Each dropped key is named in
 *  the results note. */
type DealbreakerKey = 'safety' | 'transit' | 'budget' | 'timezone' | 'continent';
const RELAX_ORDER: DealbreakerKey[] = ['safety', 'transit', 'budget', 'timezone', 'continent'];

// GA4 gtag is injected by Layout.astro only when PUBLIC_GA4_ID is set at build
// time; every call site must no-op through the optional call.
const ga = (window as any).gtag as ((...args: any[]) => void) | undefined;

let currentQuizStep = 0;
let userAnswers: Record<string, string | string[]> = {};
// Answers the evaluator (scoreCountry / selectedValues) currently runs
// against: set from userAnswers during the quiz, and from the localStorage
// snapshot when the dossier fit panel scores an arbitrary country.
let activeAnswers: QuizAnswers = {};
let QUIZ_QUESTIONS_REF: QuizQuestion[] = [];
let getCountriesCatalog: () => CountryData[] = () => getAllGlobalCountries(getLocale());
let onFlyToCountry: (name: string) => void = () => {};

export function initQuiz(
  questions: QuizQuestion[],
  countries: Record<string, CountryData> | CountryData[] | (() => CountryData[]),
  flyTo: (name: string) => void,
) {
  QUIZ_QUESTIONS_REF = questions;
  if (typeof countries === 'function') {
    getCountriesCatalog = countries;
  } else if (Array.isArray(countries)) {
    getCountriesCatalog = () => countries;
  } else {
    getCountriesCatalog = () => Object.values(countries);
  }
  onFlyToCountry = flyTo;
}

export function openQuiz() {
  currentQuizStep = 0;
  userAnswers = {};
  delete document.getElementById('quiz-modal')!.dataset.restored;
  ga?.('event', 'quiz_start');
  const modal = document.getElementById('quiz-modal')!;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderQuizStep();
  document.getElementById('quiz-body')!.scrollTop = 0;
}

export function closeQuiz() {
  const modal = document.getElementById('quiz-modal')!;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  delete modal.dataset.restored;
}

/** Migrates legacy saved quiz answers cleanly (e.g. old 'mobility' route ->
 *  ['postgradBridge', 'workingHoliday']) without breaking restore flows. */
function normalizeLegacyAnswers(answers: QuizAnswers): QuizAnswers {
  const vp = answers.visaPath;
  if (!Array.isArray(vp) || !vp.includes('mobility')) return answers;
  const migrated = [...new Set(vp.flatMap((v) => v === 'mobility' ? ['postgradBridge', 'workingHoliday'] : [v]))];
  return { ...answers, visaPath: migrated };
}

/** Conditional question visibility: passport/age only show when Working Holiday
 *  is selected; income only shows when Remote/Nomad is selected. */
export function getVisibleQuestions(questions: QuizQuestion[], answers: QuizAnswers): QuizQuestion[] {
  const vp = Array.isArray(answers.visaPath)
    ? answers.visaPath
    : typeof answers.visaPath === 'string'
      ? [answers.visaPath]
      : [];
  const wantsWH = vp.includes('workingHoliday');
  const wantsRemote = vp.includes('remote');
  const wantsStudy = vp.includes('postgradBridge');
  return questions.filter((q) => {
    if (q.id === 'passportCountry' || q.id === 'ageBand') return wantsWH;
    if (q.id === 'incomeBandUsd') return wantsRemote;
    if (q.id === 'studyBudgetAnnual' || q.id === 'studyLanguage' || q.id === 'studyEntryProfile' || q.id === 'studyPostGradStay') return wantsStudy;
    return true;
  });
}

/** Re-renders the results screen from a saved answer snapshot (see
 *  quizStore.loadQuizAnswers) so a page refresh doesn't erase the user's
 *  result. The answer set is deterministic, so the rebuilt ranking, match
 *  colors, and percentages equal the original run. Runs on every boot that
 *  has a saved quiz — closing the modal never suppresses it. */
export function restoreQuizResults(answers: QuizAnswers): void {
  userAnswers = normalizeLegacyAnswers(answers);
  calculateQuizResult();
  ga?.('event', 'quiz_restore');
  const modal = document.getElementById('quiz-modal')!;
  modal.dataset.restored = '1';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function renderQuizStep() {
  const visible = getVisibleQuestions(QUIZ_QUESTIONS_REF, userAnswers);
  const total = visible.length;
  if (currentQuizStep >= total) currentQuizStep = Math.max(0, total - 1);
  const q = visible[currentQuizStep];
  const pct = ((currentQuizStep + 1) / total) * 100;

  document.getElementById('quiz-progress')!.style.width = `${pct}%`;
  document.getElementById('quiz-subtitle')!.textContent = t('quiz.subtitleStage', { stage: q.stage, stageName: q.stageName, n: currentQuizStep + 1, total });

  const currentSelection = userAnswers[q.id];

  document.getElementById('quiz-body')!.innerHTML = `
    <div class="space-y-5 px-5 py-5 sm:px-8 sm:py-6">
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide bg-[#e8f0fe] text-[#1a73e8] mb-2">
            ${q.stageName}
          </span>
          <h4 class="font-display text-xl sm:text-2xl font-medium text-[#202124]">${q.question}</h4>
          <p class="text-xs sm:text-sm text-[#5f6368] mt-1">${q.subtitle}</p>
        </div>
      </div>

      <div class="space-y-2.5">
        ${q.options.map(opt => {
          const isSelected = Array.isArray(currentSelection) ? currentSelection.includes(opt.value) : currentSelection === opt.value;
          const isNoPref = opt.isNoPreference;
          
          return `
            <button 
              data-quiz-value="${opt.value}" 
              class="quiz-option w-full text-left p-3.5 sm:p-4 rounded-2xl transition-all group flex items-center gap-3.5 ${
                isSelected 
                  ? 'border-2 border-[#1a73e8] bg-[#e8f0fe] shadow-[0_1px_3px_rgba(26,115,232,0.2)]' 
                  : isNoPref
                    ? 'bg-white border border-dashed border-[#dadce0] hover:border-[#bdc1c6] hover:bg-[#f8f9fa]'
                    : 'bg-white border border-[#dadce0] hover:bg-[#f8f9fa] hover:border-[#1a73e8]/40 shadow-[0_1px_2px_rgba(60,64,67,0.06)]'
              }"
            >
              <span class="text-base sm:text-lg w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                isSelected
                  ? 'bg-[#1a73e8] text-white font-medium'
                  : isNoPref
                    ? 'bg-[#f1f3f4] text-[#5f6368] group-hover:bg-[#e8eaed]'
                    : 'bg-[#f1f3f4] text-[#5f6368] group-hover:bg-[#e8f0fe] group-hover:text-[#1a73e8]'
              }">
                <i class="${opt.icon}"></i>
              </span>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <span class="font-display font-medium text-sm sm:text-base text-[#202124] group-hover:text-[#1a73e8] transition-colors">
                    ${opt.label}
                  </span>
                  ${isNoPref ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-[#f1f3f4] text-[#5f6368] font-normal">${t('quiz.skipFilter')}</span>` : ''}
                </div>
                <div class="text-xs sm:text-sm text-[#5f6368] mt-0.5 leading-snug">${opt.desc}</div>
              </div>
              ${isSelected ? '<span class="text-[#1a73e8] text-lg"><i class="fa-solid fa-circle-check"></i></span>' : ''}
            </button>
          `;
        }).join('')}
      </div>

    </div>

    <!-- Sticky footer: #quiz-body has no padding, so this pins flush to the
         scroller's bottom edge and options scroll behind the opaque bar. -->
    <div class="quiz-sticky-footer sticky bottom-0 z-10 mt-4 px-5 sm:px-8 pt-3 pb-4 sm:pb-5 bg-white border-t border-[#dadce0]">
      ${currentQuizStep > 0 ? `
      <div class="flex justify-start">
        <button id="prev-quiz-btn" class="text-xs font-medium text-[#5f6368] hover:text-[#1a73e8] flex items-center gap-1.5 transition-colors">
          <i class="fa-solid fa-arrow-left"></i> ${t('quiz.prevQuestion')}
        </button>
      </div>
      ` : ''}
      ${q.multiSelect
        ? `<div class="space-y-2 ${currentQuizStep > 0 ? 'mt-2' : ''}"><button id="continue-selection-btn" class="w-full py-3 rounded-full bg-[#1a73e8] text-white hover:bg-[#1557b0] transition-colors">${t('quiz.continueSelections')}</button>${q.id === 'continent' ? `<button id="skip-practical-btn" class="w-full py-2 text-xs text-[#5f6368] hover:text-[#1a73e8]">${t('quiz.skipPractical')}</button>` : ''}</div>`
        : `<div class="${currentQuizStep > 0 ? 'mt-2' : ''}"><button id="next-quiz-btn" ${userAnswers[q.id] === undefined ? 'disabled' : ''} class="w-full py-3 rounded-full bg-[#1a73e8] text-white hover:bg-[#1557b0] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#1a73e8]">${currentQuizStep === total - 1 ? t('quiz.seeResults') : t('quiz.nextQuestion')}</button></div>`}
    </div>
  `;

  // Attach option click listeners
  document.querySelectorAll<HTMLButtonElement>('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => handleQuizAnswer(q.id, btn.dataset.quizValue!));
  });
  document.getElementById('prev-quiz-btn')?.addEventListener('click', prevQuizStep);
  document.getElementById('next-quiz-btn')?.addEventListener('click', () => {
    if (currentQuizStep < total - 1) {
      showQuizStep(currentQuizStep + 1);
    } else {
      showFollowScreen();
    }
  });
  document.getElementById('continue-selection-btn')?.addEventListener('click', () => showQuizStep(currentQuizStep + 1));
  document.getElementById('skip-practical-btn')?.addEventListener('click', () => {
    const visible = getVisibleQuestions(QUIZ_QUESTIONS_REF, userAnswers);
    showQuizStep(Math.max(0, visible.findIndex(question => question.id === 'visaPath')));
  });
}

/** Advances/retreats to a question step and restores the scroller to the top,
 *  so each question opens at its header, not mid-option-list. Selection
 *  re-renders inside a question intentionally keep the scroll position. */
function showQuizStep(step: number) {
  currentQuizStep = step;
  renderQuizStep();
  document.getElementById('quiz-body')!.scrollTop = 0;
}

function handleQuizAnswer(questionId: string, value: string) {
  ga?.('event', 'quiz_answer', { question_id: questionId, value });
  const question = QUIZ_QUESTIONS_REF.find(q => q.id === questionId);
  if (question?.multiSelect) {
    const option = question.options.find(o => o.value === value);
    let selected: string[] = Array.isArray(userAnswers[questionId]) ? [...userAnswers[questionId]] : [];
    if (option?.isNoPreference) {
      // "No preference" is exclusive: it clears every real selection, and any
      // real selection clears it.
      selected = [value];
    } else {
      selected = selected.filter(v => !question.options.find(o => o.value === v)?.isNoPreference);
      selected = selected.includes(value) ? selected.filter(v => v !== value) : [...selected, value];
    }
    userAnswers[questionId] = selected;
    renderQuizStep();
    return;
  }
  // Single-select answers stay on the question; the Next button advances.
  userAnswers[questionId] = value;
  renderQuizStep();
}

function prevQuizStep() {
  if (currentQuizStep > 0) {
    showQuizStep(currentQuizStep - 1);
  }
}

interface ProfileEvidence {
  label: string;
  text?: string;
}

interface ScoredCountry {
  country: CountryData;
  score: number;
  matchPercent: number;
  reasons: string[];
  profileEvidence: ProfileEvidence[];
  realityCheck: string;
  rightsFlags?: { key: SocialRightsKey; tier: 1 | 2 }[];
  /** True when the country failed the safety non-negotiable but passed every
   *  other dealbreaker, was scored anyway, and ranked high enough to surface
   *  as a near-miss. Rendered in the flagged near-miss report. */
  safetyNearMiss?: boolean;
}

/** One scored quiz dimension, surfaced by the dossier fit panel. `max` mirrors
 *  the per-dimension slice of the scoring denominator, so score/max is the
 *  dimension-level match even though the headline percentage blends them. */
export interface DimensionResult {
  key: string;
  score: number;
  max: number;
  /** Optional per-indicator breakdown (environment/visa rows) for the fit
   *  panel. Visa parts carry `fallback` = the general visaFit value used when
   *  the country has no sourced route for that path, and `flag` = the
   *  personalized gate that excluded the route (passport/age/income). */
  parts?: { key: string; bad: boolean; fallback?: string; flag?: VisaFlag }[];
}

/** Full soft-scoring result for one country against one answer set. */
export interface CountryFit {
  score: number;
  matchPercent: number;
  reasons: string[];
  profileEvidence: ProfileEvidence[];
  dimensionResults: DimensionResult[];
}

/** Answers for the dealbreaker filter cascade. */
interface HardFilterSelections {
  continentSelection: string[];
  timezoneSelection: string[];
  budgetSelection: string[];
  carFreeOnly: boolean;
  safetyRequired: boolean;
}

function hardFilterSelections(answers: QuizAnswers): HardFilterSelections {
  const continentSelection = Array.isArray(answers.continent) && !answers.continent.includes('all')
    ? answers.continent.filter(v => v !== 'all')
    : [];
  // Transit: the car-free dealbreaker applies only when walkable-rail is the
  // sole selection; adding any second style means the user relaxed it.
  const transitSelection = selectedValues('transit');
  return {
    continentSelection,
    timezoneSelection: selectedValues('timezoneOverlap'),
    budgetSelection: selectedValues('budget'),
    carFreeOnly: transitSelection.length === 1 && transitSelection[0] === 'walkable-rail',
    safetyRequired: answers.priority === 'safety',
  };
}

/** The five dealbreaker checks, shared verbatim between the quiz filter
 *  cascade and the dossier fit panel. `dropped` mirrors the relax cascade:
 *  a dropped key no longer fails. */
function hardConflicts(c: CountryData, selections: HardFilterSelections, dropped: Record<DealbreakerKey, boolean>): DealbreakerKey[] {
  const dim = c.dimensions;
  if (!dim) return [];
  const fails: DealbreakerKey[] = [];
  const region = c.practical?.continent || inferContinent(c.region);
  if (!dropped.continent && selections.continentSelection.length && region && !selections.continentSelection.includes(region)) fails.push('continent');
  const tz = c.practical?.timezoneRegion || (region === 'North America' || region === 'South America' ? 'Americas' : region === 'Europe' || region === 'Africa' ? 'Europe/Africa' : region ? 'Asia/Oceania' : undefined);
  if (!dropped.timezone && selections.timezoneSelection.length && tz && !selections.timezoneSelection.includes(tz)) fails.push('timezone');

  // Social Rights must-haves are NOT a silent exclusion: countries that fail
  // are scored anyway, kept out of the recommendation slots, and surfaced in
  // the results as flagged near-misses when they would otherwise rank top-3
  // overall (see flaggedTop in renderResultsView). Coverage is complete for
  // all catalog countries (enforced by scripts/qc-social-rights.mjs).

  // Budget Ceiling Filter — a country stays eligible if it fits ANY selected
  // budget tier; the most generous selection sets the effective ceiling.
  if (!dropped.budget && selections.budgetSelection.length) {
    const fitsSelectedBudget = selections.budgetSelection.some(ans =>
      ans === 'premium' || (ans === 'moderate' && dim.costIndex <= 3) || (ans === 'lean' && dim.costIndex <= 1));
    if (!fitsSelectedBudget) fails.push('budget');
  }

  if (!dropped.transit && selections.carFreeOnly && dim.transit === 'car-dependent') {
    fails.push('transit');
  }

  // Safety is the one priority offered as a non-negotiable, so it acts as a
  // dealbreaker rather than a soft boost: countries outside the band never
  // reach the recommendation slots. The strongest safety-only failures are
  // surfaced as flagged near-misses instead (see calculateQuizResult).
  // Missing safety data cannot satisfy it either (safetyScore returns 0).
  if (!dropped.safety && selections.safetyRequired && safetyScore(c) < SAFETY_PRIORITY_MIN) {
    fails.push('safety');
  }

  return fails;
}

function hardPool(allCountries: CountryData[], selections: HardFilterSelections, dropped: Record<DealbreakerKey, boolean>): CountryData[] {
  // Countries without dimension data can never fail a dimension check.
  return allCountries.filter(c => hardConflicts(c, selections, dropped).length === 0);
}

/** Dealbreakers the country fails against a saved answer set, with none
 *  relaxed — used by the dossier fit panel to explain hard mismatches. */
export function getHardConflicts(country: CountryData, answers: QuizAnswers): DealbreakerKey[] {
  activeAnswers = answers;
  return hardConflicts(country, hardFilterSelections(answers), { safety: false, transit: false, budget: false, timezone: false, continent: false });
}

/** Age-band answer → inclusive age range. Only whole-band exclusions count:
 *  a band overlapping the scheme's [ageMin, ageMax] stays unpenalized, because
 *  a user near the boundary may still qualify. */
const AGE_BAND_RANGES: Record<string, [number, number]> = {
  'under-18': [0, 17],
  '18-25': [18, 25],
  '26-30': [26, 30],
  '31-35': [31, 35],
  '36-45': [36, 45],
  '46-plus': [46, 200],
};

/** Income-band answer → the band's lower bound in USD/month. Comparisons use
 *  this conservative floor: only "the whole band is below the route's floor"
 *  demotes a route. */
const INCOME_BAND_FLOORS: Record<string, number> = {
  'under-1k': 0,
  '1k-2k': 1000,
  '2k-3k': 2000,
  '3k-5k': 3000,
  '5k-plus': 5000,
};

/** Why a sourced visa or settlement criterion earned reduced/zero credit. */
type VisaFlag =
  | 'passport'
  | 'age'
  | 'income'
  | 'closed'
  | 'noPrAccrual'
  | 'prSelective'
  | 'noDualCitizenship'
  | 'restrictedDualCitizenship'
  | 'languageGate'
  | 'spouseConditional'
  | 'spouseClosed';

/** Soft-scores one country against one answer set. Returns null when the
 *  country has no dimension data (nothing to score). Pure evaluator: no DOM,
 *  no catalog access — the quiz loop and the dossier fit panel share it so a
 *  dossier percentage always equals the quiz-screen percentage. */
export function scoreCountry(country: CountryData, answers: QuizAnswers): CountryFit | null {
  const dim = country.dimensions;
  if (!dim) return null;
  activeAnswers = normalizeLegacyAnswers(answers);

  let totalScore = 0;
  let maxPossible = 0;
  const reasons: string[] = [];
  const profileEvidence: ProfileEvidence[] = [];
  const dimensionResults: DimensionResult[] = [];

  // Dimension 1: Budget (best-match across selected ceilings)
  const budgetAnswers = selectedValues('budget');
  if (budgetAnswers.length) {
    maxPossible += 10;
    let bestScore = 0;
    let bestReasons: string[] = [];
    let bestEvidence = false;
    for (const ans of budgetAnswers) {
      let score = 0;
      const rs: string[] = [];
      let evidence = false;
      if (ans === 'lean') {
        if (dim.costIndex === 1) { score = 10; rs.push(t('reason.budget.lean')); evidence = true; }
        else if (dim.costIndex === 2) { score = 7; }
      } else if (ans === 'moderate') {
        if (dim.costIndex === 2 || dim.costIndex === 3) { score = 10; rs.push(t('reason.budget.moderate', { cost: country.cost })); evidence = true; }
        else if (dim.costIndex === 1) { score = 8; }
        else if (dim.costIndex === 4) { score = 4; }
      } else if (ans === 'premium') {
        if (dim.costIndex >= 4) { score = 10; rs.push(t('reason.budget.premium')); evidence = true; }
        else if (dim.costIndex === 3) { score = 8; }
      }
      if (score > bestScore) { bestScore = score; bestReasons = rs; bestEvidence = evidence; }
    }
    totalScore += bestScore;
    dimensionResults.push({ key: 'budget', score: bestScore, max: 10 });
    reasons.push(...bestReasons);
    if (bestEvidence) profileEvidence.push({ label: t('evidence.costOfLiving'), text: firstSentence(country.costOfLiving) });
  }

  // Dimension: Social Rights Priorities — scored as the mean across all
  // selected rights, so strength on one right cannot mask weakness on
  // another. Coverage is complete (enforced by scripts/qc-social-rights.mjs).
  const rightsAnswers = selectedValues('socialRights').filter(v => v !== 'no-preference');
  if (rightsAnswers.length) {
    maxPossible += 10;
    const rs: string[] = [];
    const rightsParts: { key: string; bad: boolean }[] = [];
    let sum = 0;
    for (const key of rightsAnswers) {
      const tier = getSocialRightScore(dim, key as SocialRightsKey) ?? 3;
      sum += tier >= 5 ? 10 : tier === 4 ? 8 : tier === 3 ? 5 : tier === 2 ? 2 : 0;
      if (tier >= 4) rs.push(t(`reason.rights.${key}` as Parameters<typeof t>[0]));
      // Fit-panel detail: a right is flagged when it fails the must-have
      // threshold (below 'partial & uneven'), matching the results screen's
      // flagged near-miss rule.
      rightsParts.push({ key, bad: tier < 3 });
    }
    const rightsScore = Math.round(sum / rightsAnswers.length);
    totalScore += rightsScore;
    dimensionResults.push({ key: 'rights', score: rightsScore, max: 10, parts: rightsParts });
    reasons.push(...new Set(rs));
  }

  // Dimension 3: Transit (best-match across selected styles)
  const transitAnswers = selectedValues('transit');
  if (transitAnswers.length) {
    maxPossible += 10;
    let bestScore = 0;
    let bestReasons: string[] = [];
    for (const ans of transitAnswers) {
      let score = 0;
      const rs: string[] = [];
      if (ans === dim.transit) {
        score = 10;
        if (dim.transit === 'walkable-rail') rs.push(t('reason.transit.walkableRail'));
        else if (dim.transit === 'motorbike-active') rs.push(t('reason.transit.motorbike'));
        else if (dim.transit === 'car-dependent') rs.push(t('reason.transit.car'));
      } else if (dim.transit === 'mixed-transit') {
        score = 6;
      }
      if (score > bestScore) { bestScore = score; bestReasons = rs; }
    }
    totalScore += bestScore;
    dimensionResults.push({ key: 'transit', score: bestScore, max: 10 });
    reasons.push(...bestReasons);
  }

  // Dimension 4: Daily Convenience vs DIY
  if (activeAnswers['convenience'] && activeAnswers['convenience'] !== 'no-preference') {
    maxPossible += 10;
    let awarded = 0;
    if (activeAnswers['convenience'] === 'high-convenience') {
      if (dim.convenienceScore >= 5) { awarded = 10; reasons.push(t('reason.convenience.high')); }
      else if (dim.convenienceScore === 4) { awarded = 8; }
      else if (dim.convenienceScore === 3) { awarded = 4; }
    } else if (activeAnswers['convenience'] === 'diy') {
      if (dim.convenienceScore <= 2) { awarded = 10; reasons.push(t('reason.convenience.diy')); }
      else if (dim.convenienceScore === 3) { awarded = 8; }
    }
    totalScore += awarded;
    dimensionResults.push({ key: 'convenience', score: awarded, max: 10 });
  }

  // Dimension 5: Weekend Rhythms (best-match across selected vibes)
  const weekendAnswers = selectedValues('weekend');
  if (weekendAnswers.length) {
    maxPossible += 10;
    let bestScore = 0;
    let bestReasons: string[] = [];
    for (const ans of weekendAnswers) {
      let score = 0;
      const rs: string[] = [];
      if (ans === dim.weekendRhythm) {
        score = 10;
        if (dim.weekendRhythm === 'vibrant-24-7') rs.push(t('reason.weekend.vibrant'));
        else if (dim.weekendRhythm === 'quiet-sunday') rs.push(t('reason.weekend.quiet'));
      } else if (dim.weekendRhythm === 'standard') {
        score = 6;
      }
      if (score > bestScore) { bestScore = score; bestReasons = rs; }
    }
    totalScore += bestScore;
    dimensionResults.push({ key: 'weekend', score: bestScore, max: 10 });
    reasons.push(...bestReasons);
    if (bestScore === 10) profileEvidence.push({ label: t('evidence.eveningRhythm'), text: firstSentence(country.evening) });
  }

  // Dimension 6: Climate (best-match across selected climates)
  const climateAnswers = selectedValues('climate');
  if (climateAnswers.length) {
    maxPossible += 10;
    let bestScore = 0;
    let bestReasons: string[] = [];
    for (const ans of climateAnswers) {
      let score = 0;
      const rs: string[] = [];
      if (ans === 'tropical') {
        if (dim.climate === 'tropical') { score = 10; rs.push(t('reason.climate.tropical')); }
        else if (dim.climate === 'warm-sun') { score = 8; }
      } else if (ans === 'four-seasons') {
        if (dim.climate === 'four-seasons') { score = 10; rs.push(t('reason.climate.fourSeasons')); }
        else if (dim.climate === 'cold-winter') { score = 8; }
      } else if (ans === 'mild-coastal') {
        if (dim.climate === 'mild-coastal') { score = 10; rs.push(t('reason.climate.mildCoastal')); }
        else if (dim.climate === 'warm-sun') { score = 7; }
      }
      if (score > bestScore) { bestScore = score; bestReasons = rs; }
    }
    totalScore += bestScore;
    // Fit-panel detail: the country's actual climate type, flagged when no
    // selected preference matched it decently.
    dimensionResults.push({
      key: 'climate',
      score: bestScore,
      max: 10,
      parts: [{ key: dim.climate, bad: bestScore < 6 }],
    });
    reasons.push(...bestReasons);
  }

  // Country-level weather preferences: each question contributes up to five
  // points, taking the best match across the selected bands.
  let weatherScore = 0;
  let weatherMax = 0;
  const temperatureAnswers = selectedValues('temperature');
  const temperatureRange = country.climateProfile?.temperatureRangeCelsius;
  if (temperatureAnswers.length && temperatureRange) {
    const preferredTemperatureBands: Record<string, [number, number]> = {
      'very-cold': [-Infinity, 10],
      cool: [10, 18],
      temperate: [18, 25],
      warm: [25, 31],
      hot: [31, Infinity],
    };
    const countryMidpoint = (temperatureRange[0] + temperatureRange[1]) / 2;
    let bestPoints = 0;
    for (const ans of temperatureAnswers) {
      const preferredBand = preferredTemperatureBands[ans];
      if (!preferredBand) continue;
      const distanceFromBand = countryMidpoint < preferredBand[0]
        ? preferredBand[0] - countryMidpoint
        : countryMidpoint > preferredBand[1] ? countryMidpoint - preferredBand[1] : 0;
      bestPoints = Math.max(bestPoints, Math.max(0, 5 - distanceFromBand * 0.5));
    }
    maxPossible += 5;
    totalScore += bestPoints;
    weatherScore += bestPoints;
    weatherMax += 5;
  }

  const weatherPreferences = [
    { key: 'humidity', value: country.climateProfile?.humidity, scale: ['dry', 'moderate', 'humid'] },
    { key: 'rainfall', value: country.climateProfile?.rainfall, scale: ['low', 'seasonal', 'frequent'] },
    { key: 'snowfall', value: country.climateProfile?.snowfall, scale: ['rare', 'seasonal', 'frequent'] },
  ];
  weatherPreferences.forEach(({ key, value, scale }) => {
    const answers = selectedValues(key);
    if (!answers.length || !value) return;
    const countryLevel = scale.indexOf(value);
    if (countryLevel < 0) return;
    let bestPoints = 0;
    for (const answer of answers) {
      const preferredLevel = scale.indexOf(answer);
      if (preferredLevel < 0) continue;
      bestPoints = Math.max(bestPoints, 5 * (1 - Math.abs(preferredLevel - countryLevel) / (scale.length - 1)));
    }
    maxPossible += 5;
    totalScore += bestPoints;
    weatherScore += bestPoints;
    weatherMax += 5;
  });
  if (weatherMax > 0) dimensionResults.push({ key: 'weather', score: weatherScore, max: weatherMax });

  // Dimension 7: Religion & Secularity (best-match across selected roles)
  const religionAnswers = selectedValues('religion');
  if (religionAnswers.length) {
    maxPossible += 10;
    let bestScore = 0;
    let bestReasons: string[] = [];
    for (const rAns of religionAnswers) {
      let score = 0;
      const rs: string[] = [];
      if (rAns === 'secular') {
        if (dim.religionRole === 'secular') { score = 10; rs.push(t('reason.religion.secular')); }
        else if (dim.religionRole === 'cultural-tradition') { score = 7; }
      } else if (rAns === 'cultural-tradition') {
        if (dim.religionRole === 'cultural-tradition') { score = 10; rs.push(t('reason.religion.tradition')); }
        else if (dim.religionRole === 'secular') { score = 7; }
        else if (dim.religionRole === 'moderate') { score = 6; }
      } else if (rAns === 'prominent') {
        if (dim.religionRole === 'prominent' || dim.religionRole === 'moderate') { score = 10; rs.push(t('reason.religion.prominent')); }
        else { score = 3; }
      }
      if (score > bestScore) { bestScore = score; bestReasons = rs; }
    }
    totalScore += bestScore;
    dimensionResults.push({ key: 'religion', score: bestScore, max: 10 });
    reasons.push(...bestReasons);
  }

  // Dimension 8: Social Openness & Expat Ease
  if (activeAnswers['openness'] && activeAnswers['openness'] !== 'no-preference') {
    maxPossible += 10;
    const oAns = activeAnswers['openness'];
    let awarded = 0;
    if (oAns === 'cosmopolitan') {
      if (dim.foreignerOpenness >= 5) {
        awarded = 10;
        reasons.push(t('reason.openness.cosmopolitan'));
        profileEvidence.push({ label: t('evidence.people'), text: firstSentence(country.people) });
      }
      else if (dim.foreignerOpenness === 4) { awarded = 8; }
      else if (dim.foreignerOpenness === 3) { awarded = 4; }
    } else if (oAns === 'reserved') {
      if (dim.foreignerOpenness <= 3 || country.tags.includes('reserved')) {
        awarded = 10;
        reasons.push(t('reason.openness.reserved'));
        profileEvidence.push({ label: t('evidence.people'), text: firstSentence(country.people) });
      } else { awarded = 6; }
    }
    totalScore += awarded;
    dimensionResults.push({ key: 'openness', score: awarded, max: 10 });
  }

  // Dimension: Social Fabric & Warmth (multi-select best match)
  const fabricAnswers = selectedValues('socialFabric');
  if (fabricAnswers.length) {
    maxPossible += 10;
    let bestScore = 0;
    let bestReasons: string[] = [];
    const warmth = country.socialWarmth ?? 3;
    for (const fAns of fabricAnswers) {
      let score = 0;
      const rs: string[] = [];
      if (fAns === 'woven') {
        if (warmth === 5) {
          score = 10;
          rs.push(t('reason.fabric.woven5'));
        } else if (warmth === 4) {
          score = 8;
          rs.push(t('reason.fabric.woven4'));
        } else if (warmth === 3) {
          score = 5;
        } else {
          score = 0;
        }
      } else if (fAns === 'balanced') {
        if (warmth === 3) {
          score = 10;
          rs.push(t('reason.fabric.balanced3'));
        } else if (warmth === 2 || warmth === 4) {
          score = 7;
        } else {
          score = 4;
        }
      } else if (fAns === 'private') {
        if (warmth === 1) {
          score = 10;
          rs.push(t('reason.fabric.private1'));
        } else if (warmth === 2) {
          score = 8;
          rs.push(t('reason.fabric.private2'));
        } else if (warmth === 3) {
          score = 5;
        } else {
          score = 0;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestReasons = rs;
      }
    }
    totalScore += bestScore;
    dimensionResults.push({ key: 'fabric', score: bestScore, max: 10 });
    reasons.push(...bestReasons);
    if (bestScore >= 8 && country.socialWarmthNote) {
      profileEvidence.push({ label: t('evidence.people'), text: country.socialWarmthNote });
    }
  }

  // Dimension 9: Population Density & Demographic Vibe
  if (activeAnswers['density'] && activeAnswers['density'] !== 'no-preference') {
    maxPossible += 10;
    const dAns = activeAnswers['density'];
    let awarded = 0;
    if (dAns === 'bustling') {
      if (dim.paceScore >= 4) { awarded = 10; reasons.push(t('reason.density.bustling')); }
      else if (dim.paceScore === 3) { awarded = 6; }
    } else if (dAns === 'spacious') {
      if (dim.paceScore <= 3 && dim.natureScore >= 4) { awarded = 10; reasons.push(t('reason.density.spacious')); }
      else if (dim.paceScore <= 3) { awarded = 8; }
    }
    totalScore += awarded;
    dimensionResults.push({ key: 'density', score: awarded, max: 10 });
  }

  // Dimension 10: Career & Work Market (best-match across selected arrangements)
  const careerAnswers = selectedValues('career');
  if (careerAnswers.length) {
    maxPossible += 10;
    let bestScore = 0;
    let bestReasons: string[] = [];
    let bestEvidence = false;
    for (const cAns of careerAnswers) {
      let score = 0;
      const rs: string[] = [];
      let evidence = false;
      if (cAns === 'nomad') {
        // Scored from the sourced visa-routes data: an official remote-work route
        // is the strongest signal; lifestyle fit alone only earns partial credit.
        // When the user's income band is known and sits below the route's sourced
        // floor, the official route demotes to the restricted lane — it exists,
        // but this user cannot plausibly use it as-is. (Gated by the temporary
        // VISA_PERSONALIZATION_ENABLED switch.)
        const remoteRoute = country.practical?.visaRoutes?.remote;
        const incomeFloor = country.practical?.visaRouteFacts?.remote?.incomeFloorUsd;
        const incomeBand = VISA_PERSONALIZATION_ENABLED && typeof activeAnswers.incomeBandUsd === 'string' ? activeAnswers.incomeBandUsd : undefined;
        const incomeFloorKnown = incomeBand !== undefined && INCOME_BAND_FLOORS[incomeBand] !== undefined;
        const incomeTooLow = incomeFloor !== undefined && incomeFloorKnown
          && INCOME_BAND_FLOORS[incomeBand] < incomeFloor;
        if (remoteRoute === 'available' && !incomeTooLow) {
          score = 10;
          rs.push(t('reason.career.nomadRemote'));
          evidence = true;
        } else if (remoteRoute === 'available' && incomeTooLow) {
          score = 7;
          rs.push(t('reason.career.nomadLimited'));
        } else if (remoteRoute === 'limited') {
          score = 7;
          rs.push(t('reason.career.nomadLimited'));
        } else if (dim.costIndex <= 3 && dim.convenienceScore >= 4) {
          score = 6;
        } else {
          score = 3;
        }
      } else if (cAns === 'corporate') {
        if (country.tags.includes('corporate-hub')) {
          score = 10;
          rs.push(t('reason.career.corporate'));
          evidence = true;
        } else if (dim.costIndex >= 3) { score = 7; }
      } else if (cAns === 'local') {
        score = 8;
      }
      if (score > bestScore) { bestScore = score; bestReasons = rs; bestEvidence = evidence; }
    }
    totalScore += bestScore;
    dimensionResults.push({ key: 'career', score: bestScore, max: 10 });
    reasons.push(...bestReasons);
    if (bestEvidence) profileEvidence.push({ label: t('evidence.workday'), text: firstSentence(country.workday) });
  }

  // Dimension 7: Priority Boost (2.5x Multiplier = 25 pts)
  const priority = activeAnswers['priority'];
  if (priority && priority !== 'no-preference') {
    maxPossible += 25;
    let awarded = 0;
    if (priority === 'safety') {
      const sVal = safetyScore(country);
      if (sVal >= 9.0) { awarded = 25; reasons.unshift(t('reason.priority.safety', { value: country.safety })); }
      else if (sVal >= 8.0) { awarded = 18; }
      else if (sVal >= SAFETY_PRIORITY_MIN) { awarded = 12; }
    } else if (priority === 'foodie') {
      if (country.tags.includes('foodie')) { awarded = 25; reasons.unshift(t('reason.priority.foodie')); }
      else { awarded = 12; }
    } else if (priority === 'wlb') {
      const wVal = parseFloat(country.wlb) || 8.0;
      if (wVal >= 8.8) { awarded = 25; reasons.unshift(t('reason.priority.wlb', { value: country.wlb })); }
      else if (wVal >= 8.0) { awarded = 18; }
    } else if (priority === 'nature') {
      if (dim.natureScore >= 5) { awarded = 25; reasons.unshift(t('reason.priority.nature')); }
      else if (dim.natureScore === 4) { awarded = 18; }
    } else if (priority === 'warmth') {
      const warmth = country.socialWarmth ?? 3;
      if (warmth >= 4) {
        awarded = 25;
        reasons.unshift(t('reason.priority.warmth'));
        if (country.socialWarmthNote) profileEvidence.push({ label: t('evidence.people'), text: country.socialWarmthNote });
      } else if (warmth === 3) {
        awarded = 18;
      }
    }
    totalScore += awarded;
    dimensionResults.push({ key: 'priority', score: awarded, max: 25 });
  }

  // Include the baseline openness score in the denominator for a truthful percentage.
  maxPossible += 4;
  totalScore += dim.foreignerOpenness * 0.8;
  dimensionResults.push({ key: 'baseline', score: dim.foreignerOpenness * 0.8, max: 4 });

  const practical = country.practical;
  const vp = country.visaProfile;
  const settlementGoals = selectedValues('settlementGoal');
  const wantsShortTerm = settlementGoals.includes('short-term');
  const wantsPr = settlementGoals.includes('pr');
  const wantsCitizenshipDual = settlementGoals.includes('citizenship-dual');
  const wantsCitizenshipAny = settlementGoals.includes('citizenship-any');
  const wantsCitizenship = wantsCitizenshipDual || wantsCitizenshipAny;
  const wantsLongTermSettlement = wantsPr || wantsCitizenship;

  // 'residency' means the user already holds the right to live there; there is
  // no route data to score. With multiple routes selected, the best route wins.
  const visaAnswers = selectedValues('visaPath').filter(v => v !== 'residency');
  if (visaAnswers.length && (vp || practical)) {
    const visaParts: { key: string; bad: boolean; fallback?: string; flag?: VisaFlag }[] = [];
    let bestScore = 0;
    let bestReasons: string[] = [];
    let scored = false;
    // Conditional gates: passport/age only activate when workingHoliday is in
    // visaPath; income only activates when remote is in visaPath — so toggling
    // routes never leaks stale answers into scoring.
    const wantsWH = visaAnswers.includes('workingHoliday');
    const wantsRemote = visaAnswers.includes('remote');
    const passport = VISA_PERSONALIZATION_ENABLED && wantsWH && typeof activeAnswers.passportCountry === 'string'
      ? activeAnswers.passportCountry
      : undefined;
    const ageBand = VISA_PERSONALIZATION_ENABLED && wantsWH && typeof activeAnswers.ageBand === 'string'
      ? activeAnswers.ageBand
      : undefined;
    const incomeBand = VISA_PERSONALIZATION_ENABLED && wantsRemote && typeof activeAnswers.incomeBandUsd === 'string'
      ? activeAnswers.incomeBandUsd
      : undefined;

    for (const ans of visaAnswers) {
      let score = 0;
      const rs: string[] = [];
      let flag: VisaFlag | undefined;
      let fallbackDifficulty: string | undefined;
      let routeScored = false;

      if (vp) {
        const routeKey = ans as ProVisaRouteKey;
        const detail = vp.routes[routeKey];
        if (detail && detail.status !== 'unknown') {
          scored = true;
          routeScored = true;
          if (detail.status === 'closed') {
            score = 0;
            flag = 'closed';
          } else {
            score = detail.status === 'available' ? 10 : 6;
            rs.push(detail.status === 'available' ? t('reason.visa.available') : t('reason.visa.limited'));

            // Working Holiday passport + uniform-age gates
            if (ans === 'workingHoliday' && passport && passport !== 'other') {
              const scheme = WORKING_HOLIDAY_SCHEMES[country.name];
              if (scheme?.listStatus === 'official-complete' && scheme.partners) {
                if (!scheme.partners.includes(passport)) {
                  score = 0;
                  rs.length = 0;
                  flag = 'passport';
                } else {
                  const band = AGE_BAND_RANGES[ageBand ?? ''];
                  if (band && (scheme.ageMin !== undefined || scheme.ageMax !== undefined)) {
                    const [bandLo, bandHi] = band;
                    const tooOld = scheme.ageMax !== undefined && bandLo > scheme.ageMax;
                    const tooYoung = scheme.ageMin !== undefined && bandHi < scheme.ageMin;
                    if (tooOld || tooYoung) {
                      score = 0;
                      rs.length = 0;
                      flag = 'age';
                    }
                  }
                }
              }
            }

            // Remote income floor gate
            if (ans === 'remote' && score > 0 && detail.incomeFloorUsd !== undefined
              && incomeBand && INCOME_BAND_FLOORS[incomeBand] !== undefined
              && INCOME_BAND_FLOORS[incomeBand] < detail.incomeFloorUsd) {
              score = 1;
              rs.length = 0;
              flag = 'income';
            }

            // Remote route-to-goal cap: dead-end nomad visas cap at 5 only when
            // the user wants long-term settlement without also keeping short-term open.
            if (ans === 'remote' && score > 5 && wantsLongTermSettlement && !wantsShortTerm && detail.countsTowardPr === false) {
              score = 5;
              rs.length = 0;
              flag = 'noPrAccrual';
            }
          }
        }
      } else if (practical) {
        // Tier-B fallback (~165 unblogged countries): map new route keys to
        // legacy practical.visaRoutes or general visaFit; unknown skips cleanly.
        const legacyKey = ans === 'sponsored'
          ? 'sponsored'
          : ans === 'remote'
            ? 'remote'
            : (ans === 'workingHoliday' || ans === 'postgradBridge')
              ? 'mobility'
              : undefined;
        const route = legacyKey ? practical.visaRoutes?.[legacyKey] : undefined;
        if (route === 'available' || route === 'limited') {
          score = route === 'available' ? 10 : 6;
          rs.push(route === 'available' ? t('reason.visa.available') : t('reason.visa.limited'));
          scored = true;
          routeScored = true;
          if (ans === 'workingHoliday' && passport && passport !== 'other') {
            const scheme = WORKING_HOLIDAY_SCHEMES[country.name];
            if (scheme?.listStatus === 'official-complete' && scheme.partners && !scheme.partners.includes(passport)) {
              score = 0;
              rs.length = 0;
              flag = 'passport';
            }
          }
          if (ans === 'remote' && score > 0) {
            const fact = practical.visaRouteFacts?.remote;
            if (fact?.incomeFloorUsd !== undefined && incomeBand && INCOME_BAND_FLOORS[incomeBand] !== undefined
              && INCOME_BAND_FLOORS[incomeBand] < fact.incomeFloorUsd) {
              score = 1;
              rs.length = 0;
              flag = 'income';
            }
          }
        } else if (practical.visaFit && practical.visaFit !== 'unknown') {
          score = practical.visaFit === 'easy' ? 10 : practical.visaFit === 'moderate' ? 6 : 2;
          fallbackDifficulty = practical.visaFit;
          scored = true;
          routeScored = true;
        }
      }

      if (routeScored) {
        visaParts.push({
          key: ans,
          bad: score < 6,
          fallback: fallbackDifficulty,
          flag,
        });
      }
      if (score > bestScore) { bestScore = score; bestReasons = rs; }
    }
    if (scored) {
      maxPossible += 10;
      totalScore += bestScore;
      dimensionResults.push({ key: 'visa', score: bestScore, max: 10, parts: visaParts });
      reasons.push(...bestReasons);
    }
  }

  // Long-term settlement & dual citizenship (Tier-A only; Tier-B unknown skips)
  if (wantsLongTermSettlement && vp) {
    const s = vp.settlement;
    let sScore: number | undefined;
    let sFlag: VisaFlag | undefined;

    const timelineScore = (years?: number): number => {
      if (years === undefined) return 7;
      if (years <= 5) return 10;
      if (years <= 8) return 8;
      if (years <= 10) return 5;
      return 3;
    };

    const candidates: { score: number; flag?: VisaFlag; reason?: string }[] = [];

    if (wantsPr) {
      if (s.prFeasibility === 'closed') {
        candidates.push({ score: 0, flag: 'closed' });
      } else if (s.prFeasibility === 'selective-or-quota') {
        candidates.push({ score: 3, flag: 'prSelective' });
      } else if (s.prFeasibility === 'clear') {
        const effYears = s.prYearsFastTrack !== undefined && s.prYearsFastTrack <= 3
          ? s.prYearsFastTrack
          : s.prYearsStandard;
        const prScore = (effYears === undefined || effYears <= 5) ? 10 : effYears <= 8 ? 7 : 4;
        candidates.push({ score: prScore, reason: prScore >= 7 ? t('reason.visa.prClear') : undefined });
      }
    }
    if (wantsCitizenship) {
      // If both dual and renouncing are selected, treat as open to renouncing.
      const requireDual = wantsCitizenshipDual && !wantsCitizenshipAny;
      if (s.dualCitizenship === 'unknown' && requireDual) {
        // Skip unknown dual-citizenship candidate
      } else if (requireDual && s.dualCitizenship === 'not-allowed') {
        candidates.push({ score: 1, flag: 'noDualCitizenship' });
      } else if (requireDual && s.dualCitizenship === 'restricted') {
        candidates.push({
          score: Math.min(4, timelineScore(s.citizenshipYearsStandard)),
          flag: 'restrictedDualCitizenship',
        });
      } else if (s.prFeasibility === 'selective-or-quota') {
        candidates.push({ score: 3, flag: 'prSelective' });
      } else if (s.prFeasibility === 'closed') {
        candidates.push({ score: 0, flag: 'closed' });
      } else {
        candidates.push({ score: timelineScore(s.citizenshipYearsStandard) });
      }
    }

    if (candidates.length > 0) {
      const best = candidates.reduce((a, b) => (b.score > a.score ? b : a));
      sScore = best.score;
      sFlag = best.flag;
      if (best.reason) reasons.push(best.reason);
    }

    if (sScore !== undefined) {
      maxPossible += 10;
      totalScore += sScore;
      dimensionResults.push({
        key: 'settlement',
        score: sScore,
        max: 10,
        parts: sFlag ? [{ key: 'settlement', bad: true, flag: sFlag }] : undefined,
      });
    }
  }

  // Visa & settlement language gate (Tier-A only; skips when intermediate-b1-b2)
  const visaLang = typeof activeAnswers.visaLanguage === 'string' ? activeAnswers.visaLanguage : undefined;
  if ((visaLang === 'english-only' || visaLang === 'basic-a2') && vp) {
    const s = vp.settlement;
    const targetGate = wantsPr && !wantsCitizenship
      ? s.prLanguageCefr
      : wantsCitizenship && !wantsPr
        ? s.citizenshipLanguageCefr
        : (s.prLanguageCefr !== 'unknown' ? s.prLanguageCefr : s.citizenshipLanguageCefr);
    if (targetGate !== 'unknown') {
      let lScore = 8;
      let lFlag: VisaFlag | undefined;
      if (visaLang === 'english-only') {
        if (targetGate === 'none') lScore = 8;
        else if (targetGate === 'A1' || targetGate === 'A2') { lScore = 4; lFlag = 'languageGate'; }
        else { lScore = 1; lFlag = 'languageGate'; }
      } else {
        if (targetGate === 'none' || targetGate === 'A1' || targetGate === 'A2') lScore = 8;
        else if (targetGate === 'B1') { lScore = 3; lFlag = 'languageGate'; }
        else { lScore = 1; lFlag = 'languageGate'; }
      }
      maxPossible += 8;
      totalScore += lScore;
      dimensionResults.push({
        key: 'visaLanguage',
        score: lScore,
        max: 8,
        parts: lFlag ? [{ key: 'visaLanguage', bad: true, flag: lFlag }] : undefined,
      });
    }
  }

  // Partner / spouse work rights (Tier-A only, scored only when partner needs work)
  if (activeAnswers.partnerWork === 'partner-needs-work' && vp && vp.spouseWorkRights !== 'unknown') {
    const sr = vp.spouseWorkRights;
    const pScore = sr === 'open' ? 8 : sr === 'conditional' ? 4 : 0;
    const pFlag: VisaFlag | undefined = sr === 'open' ? undefined : sr === 'conditional' ? 'spouseConditional' : 'spouseClosed';
    maxPossible += 8;
    totalScore += pScore;
    dimensionResults.push({
      key: 'partnerWork',
      score: pScore,
      max: 8,
      parts: pFlag ? [{ key: 'partnerWork', bad: true, flag: pFlag }] : undefined,
    });
    if (sr === 'open') reasons.push(t('reason.visa.spouseOpen'));
  }

  // Study-abroad scoring (activates only when postgradBridge is selected and
  // the country has a sourced studyProfile; missing fields skip cleanly).
  const sp = country.studyProfile;
  if (visaAnswers.includes('postgradBridge') && sp) {
    const studyBudget = typeof activeAnswers.studyBudgetAnnual === 'string' ? activeAnswers.studyBudgetAnnual : undefined;
    if (studyBudget && studyBudget !== 'no-preference') {
      const annualMin = sp.totalAnnualUsd?.[0];
      const freePublic = sp.tuitionLocalUsd?.[0] === 0 && sp.tuitionLocalUsd?.[1] === 0;
      let sbScore: number | undefined;
      if (studyBudget === 'scholarship-needed') {
        if (sp.scholarships.status === 'available' || freePublic) sbScore = 10;
        else if (sp.scholarships.status === 'competitive') sbScore = 6;
        else if (sp.scholarships.status === 'limited') sbScore = 2;
      } else if (annualMin !== undefined) {
        const cap = studyBudget === 'under-10k' ? 10000 : studyBudget === '10k-20k' ? 20000 : studyBudget === '20k-35k' ? 35000 : Infinity;
        if (annualMin <= cap) sbScore = 10;
        else if (annualMin <= cap * 1.25) sbScore = 5;
        else sbScore = 1;
      }
      if (sbScore !== undefined) {
        maxPossible += 10;
        totalScore += sbScore;
        dimensionResults.push({ key: 'studyBudget', score: sbScore, max: 10 });
      }
    }

    const studyLang = typeof activeAnswers.studyLanguage === 'string' ? activeAnswers.studyLanguage : undefined;
    if (studyLang === 'english-only' && sp.englishAvailability !== 'unknown') {
      const slScore = sp.englishAvailability === 'wide' ? 8 : sp.englishAvailability === 'limited' ? 4 : 1;
      maxPossible += 8;
      totalScore += slScore;
      dimensionResults.push({ key: 'studyLanguage', score: slScore, max: 8 });
    }

    const studyEntry = typeof activeAnswers.studyEntryProfile === 'string' ? activeAnswers.studyEntryProfile : undefined;
    if (studyEntry === 'high-school' && sp.entryPath !== 'unknown') {
      const seScore = sp.entryPath === 'direct' ? 6 : sp.entryPath === 'mixed' ? 4 : 3;
      maxPossible += 6;
      totalScore += seScore;
      dimensionResults.push({ key: 'studyEntry', score: seScore, max: 6 });
    }

    const studyStay = typeof activeAnswers.studyPostGradStay === 'string' ? activeAnswers.studyPostGradStay : undefined;
    if (studyStay === 'needs-stay' && sp.postStudyMonths !== undefined) {
      const ssScore = sp.postStudyMonths >= 24 ? 8 : sp.postStudyMonths >= 12 ? 6 : sp.postStudyMonths >= 6 ? 4 : 0;
      maxPossible += 8;
      totalScore += ssScore;
      dimensionResults.push({ key: 'studyStay', score: ssScore, max: 8 });
    }
  }
  // Language comfort only discriminates when the user NEEDS day-one English
  // ("learn" accepts a barrier, and we have no local-language-learnability
  // data, so scoring it would invent a mismatch — same principle as the
  // 'residency' visa answer staying informational).
  if (activeAnswers.languageComfort === 'english' && practical?.englishEase) {
    maxPossible += 10;
    const awarded = practical.englishEase * 2;
    totalScore += awarded;
    dimensionResults.push({ key: 'language', score: awarded, max: 10 });
  }
  const healthcareAnswers = selectedValues('healthcarePreference');
  if (healthcareAnswers.length && practical?.healthcare && practical.healthcare !== 'unknown') {
    maxPossible += 8;
    let best = 0;
    for (const preference of healthcareAnswers) {
      best = Math.max(best, practical.healthcare === preference ? 8 : practical.healthcare === 'mixed' ? 5 : 2);
    }
    totalScore += best;
    dimensionResults.push({ key: 'healthcare', score: best, max: 8 });
  }
  const taxAnswers = selectedValues('taxPreference');
  if (taxAnswers.length && practical?.taxProfile && practical.taxProfile !== 'unknown') {
    maxPossible += 8;
    let best = 0;
    for (const preference of taxAnswers) {
      best = Math.max(best, practical.taxProfile === preference ? 8 : practical.taxProfile === 'mixed' ? 5 : 2);
    }
    totalScore += best;
    dimensionResults.push({ key: 'tax', score: best, max: 8 });
  }
  const environmentAnswers = selectedValues('environmentPreference');
  if (environmentAnswers.length && practical) {
    // One blended row (same math as the original), plus a structured
    // per-indicator breakdown so the fit panel can articulate which of
    // water / air / hazards was flagged.
    const indicatorStates = [
      { key: 'tapWater', value: practical.tapWater, bad: practical.tapWater === 'regional' || practical.tapWater === 'generally-not-potable' },
      { key: 'airQuality', value: practical.airQuality, bad: practical.airQuality === 'seasonal-issues' || practical.airQuality === 'frequent-issues' },
      { key: 'hazard', value: practical.hazardLevel, bad: practical.hazardLevel === 'higher' },
    ];
    const knownStates = indicatorStates.filter(state => state.value && state.value !== 'unknown');
    if (knownStates.length) {
      const knownWeight = 8 / indicatorStates.length;
      const envMax = knownWeight * knownStates.length;
      maxPossible += envMax;
      let best = 0;
      for (const preference of environmentAnswers) {
        best = Math.max(best, preference === 'lower' ? envMax - knownWeight * knownStates.filter(s => s.bad).length : envMax);
      }
      totalScore += best;
      dimensionResults.push({
        key: 'environment',
        score: best,
        max: envMax,
        parts: knownStates.map(({ key, bad }) => ({ key, bad })),
      });
    }
  }

  // Calculate normalized percentage
  const matchPercent = maxPossible > 0 ? Math.min(100, Math.round((totalScore / maxPossible) * 100)) : 0;

  return { score: totalScore, matchPercent, reasons, profileEvidence, dimensionResults };
}

export type VisaFitTone = 'ok' | 'warn' | 'bad' | 'neutral';

export interface VisaFitItem {
  tone: VisaFitTone;
  label: string;
  program?: string;
  text: string;
}

function formatUsdFloor(usd: number): string {
  return `$${Math.round(usd).toLocaleString('en-US')}`;
}

/** Builds plain-language, personalized visa & settlement lines for the dossier
 *  "Fit vs. your quiz answers" card, evaluated against the exact same rules and
 *  thresholds as `scoreCountry` so verdicts and scores never diverge. */
export function describeVisaFit(country: CountryData, rawAnswers: QuizAnswers): VisaFitItem[] {
  const answers = normalizeLegacyAnswers(rawAnswers);
  const prevActive = activeAnswers;
  activeAnswers = answers;
  try {
    const items: VisaFitItem[] = [];
    const vp = country.visaProfile;
    const practical = country.practical;
    const locale = getLocale();

    const rawVisa = selectedValues('visaPath');
    const visaRoutes = rawVisa.filter((v) => v !== 'residency') as ProVisaRouteKey[];
    const settlementGoals = selectedValues('settlementGoal');
    const wantsShortTerm = settlementGoals.includes('short-term');
    const wantsPr = settlementGoals.includes('pr');
    const wantsCitizenshipDual = settlementGoals.includes('citizenship-dual');
    const wantsCitizenshipAny = settlementGoals.includes('citizenship-any');
    const wantsCitizenship = wantsCitizenshipDual || wantsCitizenshipAny;
    const wantsLongTerm = wantsPr || wantsCitizenship;

    // 1. Entry visa routes selected by the user
    if (rawVisa.includes('residency') && visaRoutes.length === 0) {
      items.push({
        tone: 'ok',
        label: t('fit.visa.labelResidency'),
        text: t('fit.visa.residencyNote'),
      });
    } else if (visaRoutes.length > 0 && (vp || practical)) {
      const wantsWH = visaRoutes.includes('workingHoliday');
      const wantsRemote = visaRoutes.includes('remote');
      const passport =
        VISA_PERSONALIZATION_ENABLED && wantsWH && typeof answers.passportCountry === 'string'
          ? answers.passportCountry
          : undefined;
      const ageBand =
        VISA_PERSONALIZATION_ENABLED && wantsWH && typeof answers.ageBand === 'string'
          ? answers.ageBand
          : undefined;
      const incomeBand =
        VISA_PERSONALIZATION_ENABLED && wantsRemote && typeof answers.incomeBandUsd === 'string'
          ? answers.incomeBandUsd
          : undefined;

      const routeItems: VisaFitItem[] = [];
      for (const routeKey of visaRoutes) {
        const label = t(`visa.route.${routeKey}` as Parameters<typeof t>[0]);
        if (vp) {
          const detail = vp.routes[routeKey];
          const cleanedProg =
            routeKey === 'workingHoliday'
              ? detail?.programLabel?.replace(/\s*\([^)]*\)\s*/g, '').trim()
              : detail?.programLabel?.trim();
          const program =
            cleanedProg &&
            !/^(working holiday( visa)?|work (&|and) holiday)$/i.test(cleanedProg)
              ? cleanedProg
              : undefined;

          if (!detail || detail.status === 'unknown') {
            routeItems.push({ tone: 'neutral', label, text: t('fit.visa.route.unknown') });
            continue;
          }
          if (detail.status === 'closed') {
            routeItems.push({ tone: 'bad', label, text: t('fit.visa.route.closed') });
            continue;
          }

          // Working Holiday personalized passport & age checks
          if (routeKey === 'workingHoliday') {
            const scheme = WORKING_HOLIDAY_SCHEMES[country.name];
            if (passport && passport !== 'other' && scheme?.listStatus === 'official-complete' && scheme.partners) {
              const passportName = getLocalizedName(passport, locale);
              if (!scheme.partners.includes(passport)) {
                routeItems.push({
                  tone: 'bad',
                  label,
                  program,
                  text: t('fit.visa.route.whPassportClosed', { passport: passportName }),
                });
                continue;
              }
              const band = AGE_BAND_RANGES[ageBand ?? ''];
              if (band && (scheme.ageMin !== undefined || scheme.ageMax !== undefined)) {
                const [bandLo, bandHi] = band;
                if (scheme.ageMax !== undefined && bandLo > scheme.ageMax) {
                  routeItems.push({
                    tone: 'bad',
                    label,
                    program,
                    text: t('fit.visa.route.whTooOld', { passport: passportName, max: scheme.ageMax }),
                  });
                  continue;
                }
                if (scheme.ageMin !== undefined && bandHi < scheme.ageMin) {
                  routeItems.push({
                    tone: 'bad',
                    label,
                    program,
                    text: t('fit.visa.route.whTooYoung', { passport: passportName, min: scheme.ageMin }),
                  });
                  continue;
                }
              }
              routeItems.push({
                tone: detail.status === 'available' ? 'ok' : 'warn',
                label,
                program,
                text: t('fit.visa.route.whPassportOpen', { passport: passportName }),
              });
              continue;
            }
            routeItems.push({
              tone: detail.status === 'available' ? 'ok' : 'warn',
              label,
              program,
              text: t('fit.visa.route.whLimited'),
            });
            continue;
          }

          // Remote income floor check
          if (
            routeKey === 'remote' &&
            detail.incomeFloorUsd !== undefined &&
            incomeBand &&
            INCOME_BAND_FLOORS[incomeBand] !== undefined &&
            INCOME_BAND_FLOORS[incomeBand] < detail.incomeFloorUsd
          ) {
            routeItems.push({
              tone: 'bad',
              label,
              program,
              text: t('fit.visa.route.incomeShort', { amount: formatUsdFloor(detail.incomeFloorUsd) }),
            });
            continue;
          }

          // Does not accrue toward PR when the user specifically wants long-term settlement
          if (wantsLongTerm && !wantsShortTerm && detail.countsTowardPr === false) {
            routeItems.push({
              tone: 'warn',
              label,
              program,
              text:
                detail.incomeFloorUsd !== undefined
                  ? t('fit.visa.route.noPrWithFloor', { amount: formatUsdFloor(detail.incomeFloorUsd) })
                  : t('fit.visa.route.noPr'),
            });
            continue;
          }

          // Post-study work bridge with known months
          if (routeKey === 'postgradBridge' && detail.postStudyMonths !== undefined) {
            routeItems.push({
              tone: detail.status === 'available' ? 'ok' : 'warn',
              label,
              program,
              text: t(
                detail.status === 'available'
                  ? 'fit.visa.route.postgradAvailable'
                  : 'fit.visa.route.postgradLimited',
                { months: detail.postStudyMonths },
              ),
            });
            continue;
          }

          // Standard available / limited route (with optional income/salary floor)
          if (detail.incomeFloorUsd !== undefined) {
            routeItems.push({
              tone: detail.status === 'available' ? 'ok' : 'warn',
              label,
              program,
              text: t(
                detail.status === 'available'
                  ? 'fit.visa.route.availableWithFloor'
                  : 'fit.visa.route.limitedWithFloor',
                { amount: formatUsdFloor(detail.incomeFloorUsd) },
              ),
            });
          } else {
            routeItems.push({
              tone: detail.status === 'available' ? 'ok' : 'warn',
              label,
              program,
              text: t(detail.status === 'available' ? 'fit.visa.route.available' : 'fit.visa.route.limited'),
            });
          }
        } else if (practical) {
          // Tier-B fallback (e.g. Vietnam)
          const legacyKey =
            routeKey === 'sponsored'
              ? 'sponsored'
              : routeKey === 'remote'
                ? 'remote'
                : routeKey === 'workingHoliday' || routeKey === 'postgradBridge'
                  ? 'mobility'
                  : undefined;
          const route = legacyKey ? practical.visaRoutes?.[legacyKey] : undefined;
          if (route === 'available' || route === 'limited') {
            const floor = routeKey === 'remote' ? practical.visaRouteFacts?.remote?.incomeFloorUsd : undefined;
            if (
              floor !== undefined &&
              incomeBand &&
              INCOME_BAND_FLOORS[incomeBand] !== undefined &&
              INCOME_BAND_FLOORS[incomeBand] < floor
            ) {
              routeItems.push({
                tone: 'bad',
                label,
                text: t('fit.visa.route.incomeShort', { amount: formatUsdFloor(floor) }),
              });
            } else {
              routeItems.push({
                tone: route === 'available' ? 'ok' : 'warn',
                label,
                text: t(route === 'available' ? 'fit.visa.route.available' : 'fit.visa.route.limited'),
              });
            }
          } else if (practical.visaFit && practical.visaFit !== 'unknown') {
            routeItems.push({
              tone: practical.visaFit === 'easy' ? 'ok' : practical.visaFit === 'moderate' ? 'warn' : 'bad',
              label,
              text: t('fit.visa.route.fallbackDifficulty', {
                difficulty: localizedFactorLabel(practical.visaFit),
              }),
            });
          } else {
            routeItems.push({ tone: 'neutral', label, text: t('fit.visa.route.unknown') });
          }
        }
      }

      // Show workable routes first so the user immediately sees their best option.
      const toneRank: Record<VisaFitTone, number> = { ok: 0, warn: 1, bad: 2, neutral: 3 };
      routeItems.sort((a, b) => toneRank[a.tone] - toneRank[b.tone]);
      items.push(...routeItems);
    }

    // 2. Long-term settlement & dual citizenship
    if (wantsLongTerm && vp) {
      const s = vp.settlement;
      const label = t('fit.visa.labelSettlement');
      const requireDual = wantsCitizenshipDual && !wantsCitizenshipAny;

      if (s.prFeasibility === 'closed') {
        items.push({ tone: 'bad', label, text: t('fit.visa.settle.closed') });
      } else if (!wantsCitizenship) {
        // PR only
        if (s.prFeasibility === 'selective-or-quota') {
          items.push({
            tone: 'warn',
            label,
            text:
              s.prYearsStandard !== undefined
                ? t('fit.visa.settle.prSelectiveYears', { years: s.prYearsStandard })
                : t('fit.visa.settle.prSelective'),
          });
        } else if (s.prFeasibility === 'clear') {
          if (s.prYearsStandard !== undefined && s.prYearsFastTrack !== undefined) {
            items.push({
              tone: s.prYearsStandard <= 8 || s.prYearsFastTrack <= 3 ? 'ok' : 'warn',
              label,
              text: t('fit.visa.settle.prClearFast', {
                years: s.prYearsStandard,
                fast: s.prYearsFastTrack,
              }),
            });
          } else if (s.prYearsStandard !== undefined) {
            items.push({
              tone: s.prYearsStandard <= 8 ? 'ok' : 'warn',
              label,
              text: t(
                s.prYearsStandard <= 8 ? 'fit.visa.settle.prClearYears' : 'fit.visa.settle.prClearLongYears',
                { years: s.prYearsStandard },
              ),
            });
          } else {
            items.push({ tone: 'ok', label, text: t('fit.visa.settle.prClearDirect') });
          }
        } else {
          items.push({ tone: 'neutral', label, text: t('fit.visa.settle.unknown') });
        }
      } else {
        // Citizenship (with or without PR)
        const years = s.citizenshipYearsStandard;
        if (requireDual && s.dualCitizenship === 'not-allowed') {
          if (wantsPr && s.prFeasibility === 'clear' && s.prYearsStandard !== undefined) {
            items.push({
              tone: 'warn',
              label,
              text:
                s.prYearsFastTrack !== undefined
                  ? t('fit.visa.settle.prOkButNoDualFast', {
                      years: s.prYearsStandard,
                      fast: s.prYearsFastTrack,
                    })
                  : t('fit.visa.settle.prOkButNoDualYears', { years: s.prYearsStandard }),
            });
          } else {
            items.push({
              tone: 'bad',
              label,
              text:
                years !== undefined
                  ? t('fit.visa.settle.noDualYears', { years })
                  : t('fit.visa.settle.noDual'),
            });
          }
        } else if (requireDual && s.dualCitizenship === 'restricted') {
          items.push({
            tone: 'warn',
            label,
            text:
              years !== undefined
                ? t('fit.visa.settle.restrictedDualYears', { years })
                : t('fit.visa.settle.restrictedDual'),
          });
        } else if (s.prFeasibility === 'selective-or-quota') {
          items.push({
            tone: 'warn',
            label,
            text:
              years !== undefined && s.dualCitizenship === 'allowed'
                ? t('fit.visa.settle.selectiveDualAllowedYears', { years })
                : t('fit.visa.settle.selectiveGeneral'),
          });
        } else if (s.dualCitizenship === 'allowed') {
          if (years !== undefined) {
            items.push({
              tone: years <= 8 ? 'ok' : 'warn',
              label,
              text: t(
                years <= 8 ? 'fit.visa.settle.citDualOkYears' : 'fit.visa.settle.citDualLongYears',
                { years },
              ),
            });
          } else {
            items.push({ tone: 'ok', label, text: t('fit.visa.settle.citDualOk') });
          }
        } else if (s.dualCitizenship === 'not-allowed') {
          if (years !== undefined) {
            items.push({
              tone: years <= 8 ? 'ok' : 'warn',
              label,
              text: t(
                years <= 8 ? 'fit.visa.settle.citRenounceOkYears' : 'fit.visa.settle.citRenounceLongYears',
                { years },
              ),
            });
          } else {
            items.push({ tone: 'ok', label, text: t('fit.visa.settle.citRenounceOk') });
          }
        } else if (requireDual && s.dualCitizenship === 'unknown') {
          items.push({ tone: 'neutral', label, text: t('fit.visa.settle.dualUnknown') });
        } else if (years !== undefined) {
          items.push({
            tone: years <= 8 ? 'ok' : 'warn',
            label,
            text: t('fit.visa.settle.citYearsGeneric', { years }),
          });
        }
      }
    }

    // 3. Settlement language exam requirement
    const visaLang = typeof answers.visaLanguage === 'string' ? answers.visaLanguage : undefined;
    if (
      (visaLang === 'english-only' || visaLang === 'basic-a2' || visaLang === 'intermediate-b1-b2') &&
      vp
    ) {
      const s = vp.settlement;
      const targetGate =
        wantsPr && !wantsCitizenship
          ? s.prLanguageCefr
          : wantsCitizenship && !wantsPr
            ? s.citizenshipLanguageCefr
            : s.prLanguageCefr !== 'unknown'
              ? s.prLanguageCefr
              : s.citizenshipLanguageCefr;
      if (targetGate !== 'unknown') {
        const label = t('fit.visa.labelLanguage');
        if (targetGate === 'none') {
          items.push({ tone: 'ok', label, text: t('fit.visa.lang.none') });
        } else if (visaLang === 'english-only') {
          const isBasic = targetGate === 'A1' || targetGate === 'A2';
          items.push({
            tone: isBasic ? 'warn' : 'bad',
            label,
            text: t(isBasic ? 'fit.visa.lang.needBasicForEn' : 'fit.visa.lang.needHighForEn', {
              level: targetGate,
            }),
          });
        } else if (visaLang === 'basic-a2') {
          const fits = targetGate === 'A1' || targetGate === 'A2';
          items.push({
            tone: fits ? 'ok' : 'bad',
            label,
            text: t(fits ? 'fit.visa.lang.fitsBasic' : 'fit.visa.lang.needHighForBasic', {
              level: targetGate,
            }),
          });
        } else {
          const fits = targetGate !== 'C1';
          items.push({
            tone: fits ? 'ok' : 'warn',
            label,
            text: fits
              ? t('fit.visa.lang.fitsIntermediate', { level: targetGate })
              : t('fit.visa.lang.needC1'),
          });
        }
      }
    }

    // 4. Accompanying partner / spouse work rights
    if (answers.partnerWork === 'partner-needs-work' && vp && vp.spouseWorkRights !== 'unknown') {
      const label = t('fit.visa.labelPartner');
      const sr = vp.spouseWorkRights;
      items.push({
        tone: sr === 'open' ? 'ok' : sr === 'conditional' ? 'warn' : 'bad',
        label,
        text: t(
          sr === 'open'
            ? 'fit.visa.partner.open'
            : sr === 'conditional'
              ? 'fit.visa.partner.conditional'
              : 'fit.visa.partner.closed',
        ),
      });
    }

    return items;
  } finally {
    activeAnswers = prevActive;
  }
}

/** IntersectionObserver backing the follow screen's scroll cue; disconnected
 *  and replaced on every interstitial render. */
let followScrollObserver: IntersectionObserver | undefined;

/** Dev-only shortcut (import.meta.env.DEV): jump straight to the follow
 *  interstitial without walking the quiz, so its layout can be checked
 *  quickly. Results computed afterwards run against empty answers. */
export function openFollowScreenDev() {
  openQuiz();
  showFollowScreen();
}

/** Interstitial between the last quiz question and the results report: invites
 *  the user to follow the author's social accounts for future content
 *  expansions (study-abroad prospects, job sectors, …). calculateQuizResult
 *  still owns the results render — this screen only delays it. Restored
 *  results (restoreQuizResults) skip it so returning users go straight back to
 *  their saved report. */
function showFollowScreen() {
  document.getElementById('quiz-body')!.scrollTop = 0;
  document.getElementById('quiz-progress')!.style.width = '100%';
  document.getElementById('quiz-subtitle')!.textContent = t('quiz.resultSubtitle');
  ga?.('event', 'quiz_follow_screen');
  document.getElementById('quiz-body')!.innerHTML = `
    <div class="px-5 py-8 sm:px-8 sm:py-12">
      <div class="mx-auto max-w-md space-y-5 text-center">
        <span class="inline-flex w-14 h-14 rounded-full bg-[#e8f0fe] text-[#1a73e8] items-center justify-center text-2xl">
          <i class="fa-solid fa-bell"></i>
        </span>
        <h3 class="font-display text-xl sm:text-2xl font-medium text-[#202124]">${t('quiz.followTitle')}</h3>
        <p class="text-sm text-[#5f6368] leading-relaxed">${t('quiz.followBody')}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a href="https://www.threads.com/@pi.nghe" target="_blank" rel="noopener noreferrer" data-social-platform="threads"
             class="flex items-center justify-center gap-2.5 py-3 rounded-full bg-[#202124] text-white hover:bg-[#3c4043] transition-colors">
            <i class="fa-brands fa-threads text-lg"></i>
            <span class="text-left leading-tight">
              <span class="block text-sm font-medium">${t('quiz.followThreads')}</span>
              <span class="block text-[11px] opacity-75">@pi.nghe</span>
            </span>
          </a>
          <a href="https://www.instagram.com/pi.nghe" target="_blank" rel="noopener noreferrer" data-social-platform="instagram"
             class="flex items-center justify-center gap-2.5 py-3 rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white hover:opacity-90 transition-opacity">
            <i class="fa-brands fa-instagram text-lg"></i>
            <span class="text-left leading-tight">
              <span class="block text-sm font-medium">${t('quiz.followInstagram')}</span>
              <span class="block text-[11px] opacity-75">@pi.nghe</span>
            </span>
          </a>
        </div>
        <button id="follow-results-btn" class="w-full py-3 rounded-full bg-[#1a73e8] text-white hover:bg-[#1557b0] transition-colors">${t('quiz.seeResults')}</button>
        <button id="follow-back-btn" class="text-xs font-medium text-[#5f6368] hover:text-[#1a73e8] flex items-center gap-1.5 mx-auto transition-colors">
          <i class="fa-solid fa-arrow-left"></i> ${t('quiz.prevQuestion')}
        </button>
      </div>
    </div>

    <!-- Scroll cue: the result buttons are intentionally below the social
         buttons so users scroll past them; this circle hides itself once the
         results button is actually on screen (desktop short layouts). -->
    <div class="sticky bottom-5 z-10 flex justify-center pointer-events-none">
      <button id="follow-scroll-cue" aria-label="${t('quiz.scrollDownCue')}" class="relative overflow-hidden w-9 h-9 rounded-full bg-[#202124] text-white shadow-[0_2px_6px_rgba(0,0,0,0.3)] flex items-center justify-center hover:bg-[#3c4043] transition-colors pointer-events-auto">
        <i class="fa-solid fa-arrow-down text-xs"></i>
        <span aria-hidden="true" class="follow-cue-shine"></span>
      </button>
    </div>
  `;
  document.getElementById('follow-results-btn')?.addEventListener('click', calculateQuizResult);
  document.getElementById('follow-back-btn')?.addEventListener('click', () => {
    showQuizStep(Math.max(0, getVisibleQuestions(QUIZ_QUESTIONS_REF, userAnswers).length - 1));
  });

  // Social follow clicks: the author modal's links share the same
  // data-social-platform contract but report a different source.
  document.querySelectorAll<HTMLAnchorElement>('#quiz-body a[data-social-platform]').forEach(link => {
    link.addEventListener('click', () => {
      ga?.('event', 'social_follow_click', { platform: link.dataset.socialPlatform, source: 'quiz_follow_screen' });
    });
  });

  // Hide the scroll cue once the results button is on screen (short desktop
  // layouts never overflow, so the cue would just be noise there).
  followScrollObserver?.disconnect();
  const cue = document.getElementById('follow-scroll-cue');
  const resultsBtn = document.getElementById('follow-results-btn');
  if (cue && resultsBtn) {
    followScrollObserver = new IntersectionObserver(([entry]) => {
      cue.classList.toggle('hidden', !!entry?.isIntersecting);
    }, { root: document.getElementById('quiz-body')!, threshold: 0.5 });
    followScrollObserver.observe(resultsBtn);
    cue.addEventListener('click', () => resultsBtn.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  }
}

function calculateQuizResult() {
  document.getElementById('quiz-body')!.scrollTop = 0;
  document.getElementById('quiz-progress')!.style.width = "100%";
  document.getElementById('quiz-subtitle')!.textContent = t('quiz.resultSubtitle');

  const allCountries = getCountriesCatalog();
  const scoredCountries: ScoredCountry[] = [];

  // 1. Phase 1: Hard Filtering with a cascade fallback. Every dealbreaker is
  //    enforced on the first pass; if the combined filters eliminate every
  //    country, they are dropped one at a time (most recently-introduced intent
  //    first) so the results screen always renders matches instead of a dead
  //    end. Each dropped dealbreaker is surfaced in renderResultsView.
  activeAnswers = userAnswers;
  const selections = hardFilterSelections(userAnswers);

  const dropped: Record<DealbreakerKey, boolean> = { safety: false, transit: false, budget: false, timezone: false, continent: false };
  let eligibleCountries = hardPool(allCountries, selections, dropped);
  for (const key of RELAX_ORDER) {
    if (eligibleCountries.length) break;
    dropped[key] = true;
    eligibleCountries = hardPool(allCountries, selections, dropped);
  }
  const relaxedDealbreakers = RELAX_ORDER.filter(key => dropped[key]);

  // Safety near-miss candidates: when the safety non-negotiable is enforced,
  // countries that fail only the safety band are scored anyway so the
  // strongest ones can be surfaced as flagged near-misses instead of
  // silently disappearing (mirrors the rights-must-have treatment).
  const safetyNearMissPool = selections.safetyRequired && !dropped.safety
    ? (() => {
        const eligibleNames = new Set(eligibleCountries.map(c => c.name));
        return allCountries.filter(c => !eligibleNames.has(c.name)
          && Number.isFinite(parseFloat(c.safety))
          && hardConflicts(c, selections, { ...dropped, safety: true }).length === 0);
      })()
    : [];

  // Rights must-have flagging: a failing country is scored but tagged, so it
  // can be reported as a near-miss instead of silently disappearing.
  const rightsSelection = selectedValues('socialRights');
  const rightsFlags = new Map<string, { key: SocialRightsKey; tier: 1 | 2 }[]>();
  if (rightsSelection.length) {
    for (const c of eligibleCountries) {
      const cdim = c.dimensions;
      if (!cdim) continue;
      const fails: { key: SocialRightsKey; tier: 1 | 2 }[] = [];
      for (const key of rightsSelection) {
        if (key === 'no-preference') continue;
        const tier = getSocialRightScore(cdim, key as SocialRightsKey);
        if (tier !== undefined && tier < 3) fails.push({ key: key as SocialRightsKey, tier: tier as 1 | 2 });
      }
      if (fails.length) rightsFlags.set(c.name, fails);
    }
  }
  const candidates = eligibleCountries;

  // 2. Phase 2: Multi-Dimensional Soft Scoring — delegated to scoreCountry,
  //    which also backs the dossier fit panel for any country the user opens
  //    later (see quizStore + dossier.ts).
  candidates.forEach(country => {
    const fit = scoreCountry(country, userAnswers);
    if (!fit) return;
    scoredCountries.push({
      country,
      score: fit.score,
      matchPercent: fit.matchPercent,
      reasons: fit.reasons.slice(0, 3),
      profileEvidence: fit.profileEvidence.filter(e => e.text).slice(0, 3),
      realityCheck: country.realityCheck || t('quiz.realityCheckFallback'),
      rightsFlags: rightsFlags.get(country.name)
    });
  });

  // Sort descending by score
  scoredCountries.sort((a, b) => b.score - a.score);

  // Safety near-misses are scored against the same answer set but kept out of
  // scoredCountries: they failed a hard dealbreaker, so they must not affect
  // match colors, slot ranking, or the fit panel. Only those whose score
  // would place them top-3 overall are surfaced.
  const safetyNearMisses: ScoredCountry[] = [];
  if (safetyNearMissPool.length && scoredCountries.length) {
    const top3Cutoff = scoredCountries.length >= 3 ? scoredCountries[2].score : scoredCountries[scoredCountries.length - 1].score;
    for (const country of safetyNearMissPool) {
      const fit = scoreCountry(country, userAnswers);
      if (!fit || fit.score < top3Cutoff) continue;
      safetyNearMisses.push({
        country,
        score: fit.score,
        matchPercent: fit.matchPercent,
        reasons: fit.reasons.slice(0, 3),
        profileEvidence: fit.profileEvidence.filter(e => e.text).slice(0, 3),
        realityCheck: country.realityCheck || t('quiz.realityCheckFallback'),
        safetyNearMiss: true,
      });
    }
    safetyNearMisses.sort((a, b) => b.score - a.score);
    safetyNearMisses.length = Math.min(safetyNearMisses.length, 3);
  }

  const colors = new Map<string, string>();
  scoredCountries.forEach((item, index) => colors.set(item.country.name, index < 5 ? '#d9f2e3' : item.matchPercent >= 80 ? '#fff0c2' : '#f1f3f4'));
  setMatchColors(colors);

  // The completed answer set feeds the dossier fit panel for any country the
  // user opens afterwards (quizStore.loadQuizAnswers). Saved only on full
  // completion, never mid-quiz, so an abandoned retake keeps the previous
  // result intact.
  saveQuizAnswers(userAnswers);
  if (!scoredCountries.length) {
    document.getElementById('quiz-body')!.innerHTML = `<p class="px-5 py-5 sm:px-8 sm:py-6">${t('quiz.emptyFilters')}</p>`;
    return;
  }

  // Recommendation slots come only from countries that satisfy every selected
  // rights must-have; flagged countries stay visible via flaggedTop. Safety
  // near-misses live outside scoredCountries (they failed a hard dealbreaker)
  // and never occupy slots — renderResultsView reports them separately.
  const passing = scoredCountries.filter(s => !s.rightsFlags?.length);
  const ranked = passing.length ? passing : scoredCountries;
  const bestMatch = ranked[0];
  // Slots must never repeat a country: when the passing pool is tiny (rights
  // must-haves can cut it to one or two), the missing slot is left undefined
  // and its UI button is hidden instead of duplicating another pick.
  const runnerUp = ranked.find(s => s !== bestMatch);
  const wildcard = ranked.find((item, idx) => idx > 1 && item.country.region !== bestMatch.country.region)
    ?? ranked.find(item => item !== bestMatch && item !== runnerUp);
  const flaggedTop = scoredCountries.slice(0, 3).filter(s => s.rightsFlags?.length
    && s.country.name !== bestMatch.country.name
    && s.country.name !== runnerUp?.country.name
    && s.country.name !== wildcard?.country.name);

  renderResultsView(bestMatch, runnerUp, wildcard, flaggedTop, relaxedDealbreakers, safetyNearMisses);
}

function firstSentence(text?: string): string | undefined {
  if (!text) return undefined;
  const trimmed = text.trim();
  const match = trimmed.match(/[^.!?]+[.!?]/);
  return match ? match[0].trim() : trimmed;
}

/** Numeric safety score; countries with missing or malformed data score 0 so
 *  they can never masquerade as safe. */
function safetyScore(country: CountryData): number {
  const value = parseFloat(country.safety);
  return Number.isFinite(value) ? value : 0;
}

/** Multi-select answers are string arrays. Returns the real selections — a bare
 *  "no preference"/"all" pick means the dimension should not be scored. */
function selectedValues(key: string): string[] {
  const answer = activeAnswers[key];
  if (!answer) return [];
  const values = Array.isArray(answer) ? answer : [answer];
  return values.filter(v => v !== 'no-preference' && v !== 'all');
}

function inferContinent(region: string): string | undefined {
  if (/europe/i.test(region)) return 'Europe';
  if (/asia|middle east|caucasus|eurasia/i.test(region)) return 'Asia';
  if (/africa/i.test(region)) return 'Africa';
  if (/north america|central america|caribbean/i.test(region)) return 'North America';
  if (/south america/i.test(region)) return 'South America';
  if (/oceania/i.test(region)) return 'Oceania';
  return undefined;
}

function summarizeTradeoff(a: CountryData, b: CountryData): string {
  const lowerCost = a.dimensions.costIndex <= b.dimensions.costIndex ? a : b;
  const higherCost = lowerCost === a ? b : a;
  const costNote = a.dimensions.costIndex === b.dimensions.costIndex
    ? t('tradeoff.similarCost')
    : t('tradeoff.costTier', { low: getLocalizedName(lowerCost.name, getLocale()), high: getLocalizedName(higherCost.name, getLocale()) });
  const transitNote = a.dimensions.transit === b.dimensions.transit
    ? t('tradeoff.bothTransit', { transit: localizedFactorLabel(a.dimensions.transit).toLowerCase() })
    : t('tradeoff.transitPair', { a: getLocalizedName(a.name, getLocale()), transitA: localizedFactorLabel(a.dimensions.transit), b: getLocalizedName(b.name, getLocale()), transitB: localizedFactorLabel(b.dimensions.transit) });
  return `${costNote}. ${transitNote}.`;
}

function svgEscape(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

/** Word-wraps text into at most maxLines chunks of maxChars, ellipsising the
 *  final line when content is cut. Char-count approximation is fine at Arial
 *  rendering sizes where 70 chars ≈ 840px of a 1080px text column. */
function svgWrap(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars || !current) current = candidate;
    else { lines.push(current); current = word; }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/\s+\S*$/, '') + '…';
    return kept;
  }
  return lines;
}

/** Builds the downloadable/shareable persona card: match result, persona,
 *  why-it-fits reasons, reality check, and the runner-up/wildcard picks
 *  (omitted from the footer line when the passing pool was too small). */
function buildShareCard(best: ScoredCountry, runner: ScoredCountry | undefined, wildcard: ScoredCountry | undefined, persona: string): string {
  const c = best.country;
  const W = 1200;
  const H = 760;
  const M = 60;
  const parts: string[] = [];
  const text = (x: number, y: number, size: number, fill: string, content: string, weight = 'normal', spacing = '0') =>
    parts.push(`<text x="${x}" y="${y}" font-size="${size}" font-family="Arial, sans-serif" fill="${fill}" font-weight="${weight}" letter-spacing="${spacing}">${svgEscape(content)}</text>`);

  text(M, 84, 26, '#5f6368', t('quiz.shareHeading'), 'bold', '3');
  text(M, 158, 58, '#202124', `${getLocalizedName(c.name, getLocale())} · ${best.matchPercent}%`, 'bold');
  text(M, 202, 28, '#1a73e8', t('quiz.sharePersonaLine', { persona }));
  parts.push(`<line x1="${M}" y1="240" x2="${W - M}" y2="240" stroke="#dadce0" stroke-width="2"/>`);

  let y = 286;
  text(M, y, 22, '#5f6368', t('quiz.whyFits', { name: getLocalizedName(c.name, getLocale()) }), 'bold');
  y += 40;
  for (const reason of (best.reasons.length ? best.reasons : c.upsides).slice(0, 3)) {
    for (const line of svgWrap(reason, 88, 2)) {
      text(M + 22, y, 24, '#3c4043', line);
      y += 30;
    }
    y += 14;
  }

  y += 20;
  text(M, y, 22, '#b06000', t('quiz.realityCheckTitle'), 'bold');
  y += 30;
  for (const line of svgWrap(best.realityCheck, 88, 2)) {
    text(M, y, 24, '#3c4043', line);
    y += 30;
  }

  const picks = [runner, wildcard]
    .filter(p => p)
    .map(p => `${p === runner ? t('quiz.runnerUp', { name: getLocalizedName(p!.country.name, getLocale()), percent: p!.matchPercent }) : t('quiz.wildcard', { name: getLocalizedName(p!.country.name, getLocale()), percent: p!.matchPercent })}`)
    .join('  ·  ');
  if (picks) text(M, H - 44, 20, '#5f6368', picks);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#e8f0fe"/><rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="24" fill="#ffffff"/>${parts.join('')}</svg>`;
}

function renderResultsView(best: ScoredCountry, runner: ScoredCountry | undefined, wildcard: ScoredCountry | undefined, flaggedTop: ScoredCountry[] = [], relaxedDealbreakers: DealbreakerKey[] = [], safetyNearMisses: ScoredCountry[] = []) {
  const c = best.country;
  const dim = c.dimensions;
  const weatherSummary = describeClimateProfile(c.climateProfile);
  const relaxedNote = relaxedDealbreakers.length
    ? `<div class="bg-[#fef7e0] border border-[#fce8b2] border-l-4 border-l-[#fbbc04] rounded-2xl p-4 space-y-1.5">
        <div class="text-xs font-semibold uppercase tracking-wider text-[#b06000] flex items-center gap-1.5">
          <i class="fa-solid fa-scale-unbalanced text-[#f29900]"></i> ${t('quiz.relaxedNoteTitle')}
        </div>
        <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">
          ${t('quiz.relaxedNote', { items: relaxedDealbreakers.map(key => t(`quiz.relaxed.${key}` as Parameters<typeof t>[0])).join(', ') })}
        </p>
      </div>`.trim()
    : '';
  const rawVisaAnswers: string[] = Array.isArray(userAnswers.visaPath) ? userAnswers.visaPath : userAnswers.visaPath ? [userAnswers.visaPath] : [];
  const visaCell = (country: CountryData): string => {
    if (rawVisaAnswers.includes('residency') && rawVisaAnswers.length === 1) return t('quiz.visaResidency');
    const selected = rawVisaAnswers.filter(v => v !== 'residency' && v !== 'no-preference' && v !== 'all');
    if (!selected.length) return t('quiz.visaNotAnswered');
    if (country.visaProfile) {
      const vp = country.visaProfile;
      return (selected as ProVisaRouteKey[])
        .map((key) => {
          const r = vp.routes[key];
          if (!r) return '';
          const line = `${t(`visa.route.${key}` as Parameters<typeof t>[0])}: ${t(`visa.status.${r.status}` as Parameters<typeof t>[0])}`;
          const note = (r.status === 'available' || r.status === 'limited') ? vp.routeNotes?.[key] : undefined;
          return note ? `${line}<br><span class="text-[10px] text-[#5f6368]">${note}</span>` : line;
        })
        .filter(Boolean)
        .join('<br>');
    }
    const routes = selected as ('remote' | 'mobility' | 'sponsored')[];
    const practical = country.practical;
    const sourced = routes.filter(v => practical?.visaRoutes?.[v]);
    if (sourced.length) {
      const sliced: PracticalFactors = {
        ...practical,
        visaRoutes: Object.fromEntries(sourced.map(v => [v, practical.visaRoutes![v]])),
      };
      return labeledVisaCell(sliced, true);
    }
    return practical?.visaFit ? localizedFactorLabel(practical.visaFit) : t('dossier.notSourced');
  };

  ga?.('event', 'quiz_complete', {
    country: c.name,
    match_percent: best.matchPercent,
    runner_up: runner?.country.name,
  });

  document.getElementById('quiz-body')!.innerHTML = `
    <div class="space-y-5 px-5 py-5 sm:px-8 sm:py-6">
      <!-- Match Header Banner (Google Flights / Travel Styled Summary) -->
      <div class="text-center space-y-2.5">
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6] text-xs font-semibold">
          <i class="fa-solid fa-sparkles text-[#34a853]"></i> ${t('quiz.matchPercent', { percent: best.matchPercent })}
        </div>
        <div>
          ${renderCountryFlagImg(c.name, {
            lazy: false,
            className: 'mx-auto mb-2.5 block w-16 h-12 rounded-md object-cover ring-1 ring-black/10 shadow-[0_2px_6px_rgba(60,64,67,0.16)]',
          }) || `<div class="w-14 h-14 mx-auto mb-2 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center text-2xl shadow-[0_1px_3px_rgba(60,64,67,0.15)]"><i class="${c.icon}"></i></div>`}
          <span class="text-[11px] font-medium tracking-wide uppercase text-[#5f6368]">${localizedRegionLabel(c.region)}</span>
          <h3 class="font-display text-2xl sm:text-3xl font-medium text-[#202124] mt-0.5">${t('quiz.youShouldLiveIn', { name: getLocalizedName(c.name, getLocale()) })}</h3>
          <p class="text-xs sm:text-sm text-[#5f6368] max-w-lg mx-auto mt-1 font-normal leading-relaxed">"${c.tagline}"</p>
        </div>
      </div>

      <button id="fly-best-btn" class="w-full py-3 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] active:bg-[#174ea6] text-white font-medium text-sm shadow-[0_1px_2px_rgba(60,64,67,0.3)] transition-all flex items-center justify-center gap-2">
        <span>${t('quiz.exploreOnMap', { name: getLocalizedName(c.name, getLocale()) })}</span>
        <i class="fa-solid fa-arrow-right"></i>
      </button>

      ${relaxedNote}

      <!-- Partner Spotlight -->
      <a id="partner-link" href="https://www.instagram.com/hikarukako" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3.5 rounded-xl px-4 py-3.5 bg-gradient-to-r from-[#f3e8fd] via-[#f8eefc] to-[#fdf0f7] border border-[#e2c8f5] shadow-[0_2px_8px_rgba(132,48,206,0.12)] hover:shadow-[0_4px_14px_rgba(132,48,206,0.22)] hover:border-[#c98ff0] hover:-translate-y-px transition-all text-left">
        <img src="/hikarukako.svg" alt="Hikaru Kako" width="44" height="44" class="w-11 h-11 shrink-0 rounded-full object-cover ring-2 ring-white shadow-[0_1px_4px_rgba(132,48,206,0.3)]" />
        <span class="text-xs sm:text-sm text-[#4a235f] leading-snug">
          ${t('quiz.jewelleryNote')}
          <span class="block mt-0.5 font-semibold text-[#8430ce] underline decoration-2 decoration-[#d8b4fe] underline-offset-2">${t('quiz.jewelleryLink')} →</span>
        </span>
      </a>

      <!-- Quick Metrics Strip -->
      <div class="grid grid-cols-3 gap-2.5 bg-[#f8f9fa] border border-[#dadce0] rounded-2xl p-3 text-center">
        <div>
          <div class="text-[10px] uppercase font-medium text-[#5f6368]">${t('quiz.monthlyBudget')}</div>
          <div class="text-xs sm:text-sm font-semibold text-[#202124] mt-0.5">${c.cost}</div>
        </div>
        <div>
          <div class="text-[10px] uppercase font-medium text-[#5f6368]">${t('quiz.workLife')}</div>
          <div class="text-xs sm:text-sm font-semibold text-[#137333] mt-0.5">${c.wlb}</div>
        </div>
        <div>
          <div class="text-[10px] uppercase font-medium text-[#5f6368]">${t('quiz.safetyScore')}</div>
          <div class="text-xs sm:text-sm font-semibold text-[#1a73e8] mt-0.5">${c.safety}</div>
        </div>
      </div>

      <div class="bg-[#f8f9fa] border border-[#dadce0] rounded-2xl px-4 py-3">
        <div class="text-[10px] uppercase font-medium text-[#5f6368]">${t('quiz.weatherIn', { name: getLocalizedName(c.name, getLocale()) })}</div>
        <p class="text-xs sm:text-sm font-medium text-[#202124] mt-1">${weatherSummary}</p>
        <p class="text-[10px] text-[#5f6368] mt-1">${t('quiz.weatherNote')}</p>
      </div>

      <!-- Why It Fits Section -->
      <div class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 space-y-2.5 shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
        <div class="text-xs font-medium uppercase tracking-wider text-[#1a73e8] flex items-center gap-1.5">
          <i class="fa-solid fa-check-double text-[#1a73e8]"></i> ${t('quiz.whyFits', { name: getLocalizedName(c.name, getLocale()) })}
        </div>
        <ul class="space-y-2 text-xs sm:text-sm text-[#3c4043]">
          ${best.reasons.length > 0 
            ? best.reasons.map(r => `
                <li class="flex items-start gap-2.5">
                  <i class="fa-solid fa-circle-check text-[#34a853] mt-0.5 text-xs shrink-0"></i>
                  <span>${r}</span>
                </li>
              `).join('')
            : `
                <li class="flex items-start gap-2.5">
                  <i class="fa-solid fa-circle-check text-[#34a853] mt-0.5 text-xs shrink-0"></i>
                  <span>${t('quiz.balancedFallback')}</span>
                </li>
              `
          }
        </ul>
      </div>

      <!-- From the Curated Profile -->
      <div class="bg-white border border-[#dadce0] rounded-2xl p-4 sm:p-5 space-y-3 shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
        <div class="text-xs font-medium uppercase tracking-wider text-[#188038] flex items-center gap-1.5">
          <i class="fa-solid fa-book-open text-[#188038]"></i> ${t('quiz.fromProfile', { name: getLocalizedName(c.name, getLocale()) })}
        </div>
        ${best.profileEvidence.length > 0 ? `
          <ul class="space-y-2 text-xs sm:text-sm text-[#3c4043]">
            ${best.profileEvidence.map(e => `
              <li class="flex items-start gap-2.5">
                <i class="fa-solid fa-quote-left text-[#188038] mt-1 text-[10px] shrink-0"></i>
                <span><span class="font-medium">${e.label}:</span> ${e.text}</span>
              </li>
            `).join('')}
          </ul>
        ` : ''}
        <div class="text-[10px] uppercase font-medium text-[#5f6368]">${t('quiz.profileHighlights')}</div>
        <ul class="space-y-2 text-xs sm:text-sm text-[#3c4043]">
          ${c.upsides.slice(0, 3).map(u => `
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-star text-[#f9ab00] mt-0.5 text-xs shrink-0"></i>
              <span>${u}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <!-- The Honest Reality Check Callout -->
      <div class="bg-[#fef7e0] border border-[#fce8b2] border-l-4 border-l-[#fbbc04] rounded-2xl p-4 space-y-1.5 text-[#3c4043]">
        <div class="text-xs font-semibold uppercase tracking-wider text-[#b06000] flex items-center gap-1.5">
          <i class="fa-solid fa-triangle-exclamation text-[#f29900]"></i> ${t('quiz.realityCheckTitle')}
        </div>
        <p class="text-xs sm:text-sm text-[#3c4043] leading-relaxed">
          ${best.realityCheck}
        </p>
      </div>

      ${(flaggedTop.length || safetyNearMisses.length) ? `
      <!-- Flagged Near-Miss Report -->
      <div class="bg-[#fce8e6] border border-[#f6aea9] rounded-2xl p-3.5 space-y-1.5">
        <div class="text-xs font-semibold uppercase tracking-wider text-[#c5221f] flex items-center gap-1.5">
          <i class="fa-solid fa-ban text-[#ea4335]"></i> ${t('quiz.flaggedTitle')}
        </div>
        ${flaggedTop.map(f => `
        <div class="text-xs text-[#3c4043] flex flex-wrap items-center gap-x-2 gap-y-0.5">
          ${renderCountryFlagImg(f.country.name, { className: 'inline-block w-5 h-[15px] rounded-[2px] object-cover ring-1 ring-black/10 shrink-0' }) || `<i class="${f.country.icon} text-[#5f6368]"></i>`}
          <span class="font-medium">${getLocalizedName(f.country.name, getLocale())}</span>
          <span class="text-[#5f6368]">· ${f.rightsFlags!.map(({ key, tier }) =>
            `${t(`dossier.rights.${key}`)}: ${t((`badge.rights.tier${tier}`) as Parameters<typeof t>[0])}`).join(' · ')}</span>
        </div>`).join('')}
        ${safetyNearMisses.map(f => `
        <div class="text-xs text-[#3c4043] flex flex-wrap items-center gap-x-2 gap-y-0.5">
          ${renderCountryFlagImg(f.country.name, { className: 'inline-block w-5 h-[15px] rounded-[2px] object-cover ring-1 ring-black/10 shrink-0' }) || `<i class="${f.country.icon} text-[#5f6368]"></i>`}
          <span class="font-medium">${getLocalizedName(f.country.name, getLocale())}</span>
          <span class="text-[#5f6368]">· ${t('quiz.safetyFlaggedLine', { value: f.country.safety })}</span>
        </div>`).join('')}
      </div>
      `.trim() : ''}

      <!-- Action Buttons -->
      <div class="space-y-2.5 pt-1">
        ${runner ? `
        <div class="grid grid-cols-1 ${wildcard ? 'sm:grid-cols-2' : ''} gap-2.5">
          <button id="fly-runner-btn" class="py-2.5 px-3 rounded-full bg-white hover:bg-[#f8f9fa] border border-[#dadce0] text-[#202124] font-medium text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
            ${renderCountryFlagImg(runner.country.name, { className: 'inline-block w-5 h-[15px] rounded-[2px] object-cover ring-1 ring-black/10 shrink-0' }) || `<i class="${runner.country.icon} text-[#1a73e8]"></i>`}
            <span>${t('quiz.runnerUp', { name: getLocalizedName(runner.country.name, getLocale()), percent: runner.matchPercent })}</span>
          </button>
          ${wildcard ? `
          <button id="fly-wildcard-btn" class="py-2.5 px-3 rounded-full bg-white hover:bg-[#f8f9fa] border border-[#dadce0] text-[#202124] font-medium text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
            ${renderCountryFlagImg(wildcard.country.name, { className: 'inline-block w-5 h-[15px] rounded-[2px] object-cover ring-1 ring-black/10 shrink-0' }) || `<i class="fa-solid fa-compass text-[#ea4335]"></i>`}
            <span>${t('quiz.wildcard', { name: getLocalizedName(wildcard.country.name, getLocale()), percent: wildcard.matchPercent })}</span>
          </button>
          ` : ''}
        </div>` : ''}
      </div>

      <div class="text-center pt-1">
        <div class="flex flex-wrap gap-2 justify-center mb-4">
          <button id="share-card-btn" class="text-xs px-3 py-2 rounded-full border border-[#dadce0]">${t('quiz.downloadCard')}</button>
          <button id="explore-results-btn" class="text-xs px-3 py-2 rounded-full bg-[#e8f0fe] text-[#1a73e8]">${t('quiz.exploreAllMatches')}</button>
          <button id="random-country-btn" class="text-xs px-3 py-2 rounded-full border border-[#dadce0]">${t('quiz.randomCountry')}</button>
          ${runner ? `<button id="compare-btn" class="text-xs px-3 py-2 rounded-full border border-[#dadce0]">${t('quiz.compareTopTwo')}</button>` : ''}
        </div>
        ${runner ? `
        <div id="comparison-card" class="hidden text-left bg-[#f8f9fa] border border-[#dadce0] rounded-2xl p-4 mb-3">
          <h4 class="font-medium text-sm mb-2">${t('quiz.comparisonTitle', { a: getLocalizedName(c.name, getLocale()), b: getLocalizedName(runner.country.name, getLocale()) })}</h4>
          <div class="grid grid-cols-3 gap-2 text-xs"><b>${t('quiz.comparisonFactor')}</b><b>${c.name}</b><b>${runner.country.name}</b>
            <span>${t('quiz.rowMonthlyCost')}</span><span>${c.cost}</span><span>${runner.country.cost}</span>
            <span>${t('quiz.rowTransit')}</span><span>${localizedFactorLabel(c.dimensions.transit)}</span><span>${localizedFactorLabel(runner.country.dimensions.transit)}</span>
            <span>${t('quiz.rowSundayRhythm')}</span><span>${localizedFactorLabel(c.dimensions.weekendRhythm)}</span><span>${localizedFactorLabel(runner.country.dimensions.weekendRhythm)}</span>
            <span>${t('quiz.rowTypicalWeather')}</span><span>${describeClimateProfile(c.climateProfile)}</span><span>${describeClimateProfile(runner.country.climateProfile)}</span>
            <span>${t('quiz.rowHealthcare')}</span><span>${localizedFactorLabel(c.practical?.healthcare)}</span><span>${localizedFactorLabel(runner.country.practical?.healthcare)}</span>
            <span>${t('quiz.rowVisaRoute')}</span><span>${visaCell(c)}</span><span>${visaCell(runner.country)}</span>
            <span>${t('quiz.rowTaxProfile')}</span><span>${localizedFactorLabel(c.practical?.taxProfile)}</span><span>${localizedFactorLabel(runner.country.practical?.taxProfile)}</span>
            <span>${t('quiz.rowTapWater')}</span><span>${localizedFactorLabel(c.practical?.tapWater)}</span><span>${localizedFactorLabel(runner.country.practical?.tapWater)}</span>
            <span>${t('quiz.rowAirQuality')}</span><span>${localizedFactorLabel(c.practical?.airQuality)}</span><span>${localizedFactorLabel(runner.country.practical?.airQuality)}</span>
            <span>${t('quiz.rowNaturalHazards')}</span><span>${localizedFactorLabel(c.practical?.hazardLevel)}</span><span>${localizedFactorLabel(runner.country.practical?.hazardLevel)}</span>
            <span>${t('quiz.rowTradeOff')}</span><span class="col-span-2">${summarizeTradeoff(c, runner.country)}</span>
            <span>${t('quiz.rowRealityCheck')}</span><span>${c.realityCheck}</span><span>${runner.country.realityCheck}</span>
          </div>
          <p class="text-[10px] text-[#5f6368] mt-3">${t('quiz.comparisonNote')}</p>
          <div class="text-[10px] mt-2 space-y-1">${[...new Set([...(c.practical?.sources || []), ...(runner.country.practical?.sources || [])])].map((source, i) => `<a class="block text-[#1a73e8] underline" href="${source}" target="_blank" rel="noopener noreferrer">${t('quiz.sourceN', { n: i + 1 })}</a>`).join('')}</div>
        </div>
        `.trim() : ''}
        <div class="pt-3 mt-1 border-t border-[#f1f3f4]">
          <button id="retake-quiz-btn" class="text-xs px-4 py-2 rounded-full border border-[#dadce0] text-[#5f6368] hover:bg-[#f8f9fa] hover:text-[#1a73e8] transition-colors">
            <i class="fa-solid fa-rotate-right mr-1.5"></i>${t('quiz.retake')}
          </button>
        </div>
      </div>
    </div>
  `;

  // Outbound-link tracking: GA4 event when the partner spotlight is clicked.
  document.getElementById('partner-link')!.addEventListener('click', () => {
    ga?.('event', 'partner_link_click', {
      link_url: 'https://www.instagram.com/hikarukako',
      country: c.name,
    });
  });
  document.getElementById('fly-best-btn')!.addEventListener('click', () => onFlyToCountry(c.name));
  document.getElementById('fly-runner-btn')?.addEventListener('click', () => onFlyToCountry(runner!.country.name));
  document.getElementById('fly-wildcard-btn')?.addEventListener('click', () => onFlyToCountry(wildcard!.country.name));
  document.getElementById('explore-results-btn')!.addEventListener('click', closeQuiz);
  // Random-country exploration: uniform pick from the full catalog minus the
  // picks already spotlighted on this screen. onFlyToCountry closes the quiz
  // and opens the dossier, where the fit panel shows the mismatches.
  document.getElementById('random-country-btn')!.addEventListener('click', () => {
    ga?.('event', 'quiz_random_country', { country: c.name });
    const taken = new Set([c.name, runner?.country.name, wildcard?.country.name].filter(v => v !== undefined));
    const pool = getCountriesCatalog().filter(country => !taken.has(country.name));
    const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : c;
    onFlyToCountry(pick.name);
  });
  document.getElementById('compare-btn')?.addEventListener('click', () => document.getElementById('comparison-card')!.classList.toggle('hidden'));
  document.getElementById('share-card-btn')!.addEventListener('click', async () => {
    const persona = c.dimensions.transit === 'walkable-rail' ? t('quiz.persona.carFree') : c.dimensions.transit === 'motorbike-active' ? t('quiz.persona.streetLife') : t('quiz.persona.globalCitizen');
    const svgCard = buildShareCard(best, runner, wildcard, persona);
    const file = new File([svgCard], 'global-match.svg', { type: 'image/svg+xml' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(file); link.download = file.name; link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
  document.getElementById('retake-quiz-btn')!.addEventListener('click', openQuiz);
}
