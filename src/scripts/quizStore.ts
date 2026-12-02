/**
 * Local persistence for completed-quiz answers.
 *
 * Written only when the quiz is completed (see calculateQuizResult), so an
 * abandoned retake never wipes a previous result. Read by the dossier fit
 * panel (see dossier.ts) to score any country against the user's answers
 * across sessions.
 *
 * Storage is best-effort: when localStorage is unavailable (private mode,
 * disabled storage, SSR probes), every call silently no-ops rather than
 * throwing — the fit panel simply stays hidden.
 */

/** Shape shared with quiz.ts's `userAnswers`. */
export type QuizAnswers = Record<string, string | string[]>;

/** Versioned so future quiz-question changes can invalidate old payloads. */
const STORAGE_KEY = 'wci-quiz-answers-v1';

interface StoredQuizAnswers {
  answers: QuizAnswers;
  savedAt: number;
}

/** Safely reach localStorage; undefined when the API is blocked or absent. */
function storage(): Storage | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage;
  } catch {
    return undefined;
  }
}

/** Persist a completed quiz. Overwrites any previous result. */
export function saveQuizAnswers(answers: QuizAnswers): void {
  try {
    storage()?.setItem(STORAGE_KEY, JSON.stringify({ answers, savedAt: Date.now() } satisfies StoredQuizAnswers));
  } catch {
    // Quota exceeded or serialization failure: keep the app running without
    // the persisted fit panel.
  }
}

/** Load the last completed quiz, or null when absent/unreadable. */
export function loadQuizAnswers(): StoredQuizAnswers | null {
  try {
    const raw = storage()?.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredQuizAnswers;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.savedAt !== 'number' || !parsed.answers) {
      return null;
    }
    return parsed;
  } catch {
    // Corrupted payload: treat as absent.
    return null;
  }
}

/** Forget the saved quiz (privacy escape hatch; also invalidates stale data). */
export function clearQuizAnswers(): void {
  try {
    storage()?.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to recover from — removal is already the no-op we want.
  }
}
