# Plan: Blog-Backed Visa & Settlement Profiles + Quiz Criteria

> **Status: Drafted for review** (2026-12-25).
> **Scope:** Young professionals, skilled/vocational workers, remote workers, and long-term settlement (`*-visas-for-young-people.md`).
> **Out of scope here:** High-school / undergraduate study-abroad admissions, tuition grants, and student budgets — parked as a separate future track in `docs/plan-study-abroad-high-school.md`.
> **Supersedes / extends:** `docs/plan-passport-visa-scoring.md` (absorbs its `ageBand`, `incomeBandUsd`, and `passportCountry` gates into a conditional quiz flow and fixes the `mobility` Working-Holiday-vs-Study conflation).

---

## 1. Goal & Architectural Principles

1. **The blog post is the single source of truth for each destination's visa & settlement facts.**
   Every structured field shown on a country's profile or scored in the quiz must come 1:1 from official immigration research already written in `src/content/blog/vi/<slug>-visas-for-young-people.md` (mirrored to `en/`). No facts are invented solely in TypeScript, and no decision-critical facts stay stranded only in Markdown prose.
2. **Close the ~15% consistency gap in the 35 existing posts before extracting data.**
   Standardize all 35 existing country visa posts against a 6-block checklist (dual citizenship, direct sponsored work, remote/DNV status, unsponsored talent/job-seeker routes, PR vs. citizenship CEFR language bands, and spouse work rights) so the extracted dataset has zero avoidable holes.
3. **Two-tier coverage across all 200 catalog countries (no unfair penalties).**
   - **Tier A — Blog-backed destinations (35 now, growing to ~50–60):** carry a rich `VisaSettlementProfile` in `src/data/visaProfiles.ts`, linked bidirectionally with `<slug>-visas-for-young-people.md`.
   - **Tier B — Unblogged catalog countries (~165):** keep their existing baseline `PRACTICAL_FACTORS` (`visaRoutes` / `visaFit`) for basic route matching, while unresearched settlement fields (`dualCitizenship`, `prFeasibility`, `spouseWorkRights`, `prLanguageCefr`) remain `unknown` and are **excluded from that country's scoring denominator** rather than scored as `0`.
4. **Conditional quiz UX so taking all questions stays fast.**
   Keep the quiz nimble (~26 questions for a typical user) by showing follow-up gates (`passportCountry` + `ageBand` for Working Holiday; `incomeBandUsd` for Remote / Job-Seeker) **only when relevant** to the routes the user selected.

---

## 2. Standardizing the Source of Truth: Blog Checklist & 35-Post Backfill

### 2.1 Mandatory 6-Block Checklist for Every `*-visas-for-young-people.md` Post

Update `.agents/skills/write-blog-thread-vietnamese/SKILL.md` so every backfill edit and every new country post covers all 6 blocks:

| Block | Required facts in the blog prose | Feeds quiz / profile |
|---|---|---|
| **1. Myths & Closed Doors** (`Hiểu nhầm phổ biến`) | Explicitly state if **Working Holiday** is closed to Vietnamese passports, if **no Digital Nomad visa** exists (or if DNV does **not** count toward PR), **Apostille** status for VN documents (accepted vs. DE/AT/CZ objection vs. non-member TH/MY), and major 2025–2027 law changes. | `workingHoliday`, `remote.countsTowardPr`, `apostilleForVietnam` |
| **2. Direct & Unsponsored Work Routes** | **Employer-sponsored skilled work** (EU Blue Card, Skilled Worker, EP, H-1B, Gijinkoku, RWR, Non-B…) with gross salary floor + VND conversion. **Unsponsored talent / job-seeker / points / startup** (*Chancenkarte*, *Zoekjaar* top-200, J-Find top-100, UK HPI/Global Talent, Taiwan Gold Card, China K-visa, Express Entry / AU 189, Startup Visa) if any exists. **Vocational / skilled trade** (*Ausbildung*, *Ikusei Shuro* → SSW2, EPS → E-7-4, Positive List trades) where relevant. | `routes.sponsored`, `routes.unsponsored`, `routes.vocational` |
| **3. Remote / Digital Nomad / Freelance** | Official remote/nomad/freelance permit (D8, Spain DNV, DTV, DE Rantau, White Card, Estonia/Latvia/Greece/Italy DNV, JP/KR/TW nomad visas, DE *Freiberufler*, CZ *Živnostenský list*), exact monthly/annual income or cash-savings floor, max duration, and whether time counts toward PR. | `routes.remote`, `incomeFloorUsd`, `savingsFloorUsd` |
| **4. Postgrad Study → Work Bridge** | Brief professional-bridge summary (not high-school admissions): post-study open work permit length after a local degree (e.g., 12m–36m OPT/PGWP/485/Graduate/Stamp 1G/RECE/D-10) and how study years count toward PR (`0%`, `50%`, `100%`, or year-deduction). | `routes.postgradBridge`, `postStudyMonths` |
| **5. Spouse / Partner Work Rights** | 1–2 sentences on whether a principal skilled-work / Blue Card / DNV holder can bring a spouse/partner and whether the spouse gets **open work rights**, **conditional/separate work permit**, or **no dependent/work rights** (e.g., SSW1, EPS E-9, Hungary White Card, US H-4 without I-140). | `spouseWorkRights` |
| **6. PR vs. Citizenship & Dual Nationality** | **Permanent Residence (PR)** separated from Citizenship: standard years (plus fast-tracks like Blue Card 21–27m, Ireland Stamp 4 21m, Japan HSP 1–3y, Hungary 3y), PR predictability (rule-based vs. quota/opaque like SG ICA or TH 100/yr), and **PR language CEFR level**. **Citizenship:** years required, **Citizenship language CEFR level** (`A2`/`B1`/`B2`), and explicit **Dual Citizenship (`song tịch`)** policy (`allowed` / `restricted` / `not-allowed`). | `settlement.*` |

### 2.2 Exact Audit Backfill List Across the 35 Existing Posts

Before running Phase 2 extraction, patch these audited omissions (verified online against official sources at edit time, mirrored verbatim `vi` → `en`):

1. **Add explicit Dual Citizenship (`song tịch`) statement (13 posts):**
   `france`, `belgium`, `ireland`, `portugal`, `italy`, `greece`, `poland`, `finland`, `sweden`, `norway`, `denmark`, `iceland`, `thailand`.
2. **Add missing Employer-Sponsored Skilled Work route / floor (4 posts):**
   - `portugal`: D1 / D3 Highly Qualified Activity & EU Blue Card thresholds.
   - `thailand`: Standard Non-Immigrant B + Work Permit & BOI company sponsorship (alongside DTV & LTR).
   - `canada`: Direct employer-sponsored Closed Work Permit (LMIA / Global Talent Stream / Francophone Mobility) from outside Canada.
   - `taiwan`: Standard white-collar work permit salary floor (~47,971 TWD/mo) alongside Gold Card.
3. **Add missing Remote / Nomad / Freelance route — or explicit "No Digital Nomad Visa" bullet (all 35 posts):**
   - Add real routes in `japan` (6-month Digital Nomad ¥10M/yr), `south-korea` (F-1-D Workation 2× GNI), `taiwan` (6-month Digital Nomad visitor visa), `germany` (*Freiberufler* freelance permit + note no DNV for remote employees), `czech-republic` (*Živnostenský list* + note Czech DNV nationality whitelist excludes Vietnam).
   - Add 1-line *"Không có visa Digital Nomad"* myth-buster in countries without one (`uk`, `us`, `france`, `netherlands`, `sweden`, `finland`, `denmark`, `norway`, `austria`, `belgium`, `poland`, `switzerland`, `ireland`, `australia`, `new-zealand`, `singapore`, `china`, `russia`, `andorra`).
4. **Add missing Unsponsored Talent / Job-Seeker routes (2 posts):**
   - `uk`: High Potential Individual (HPI — top-50 global grads, 2 yrs unsponsored) and Global Talent (3-yr ILR).
   - `sweden`: 3–9 month Job-Seeker / Startup permit for Master's/PhD holders applying from abroad.
5. **Separate PR from Citizenship & pin approximate CEFR language bands (6 posts):**
   - Separate PR rules/timelines in `france` (*Carte de résident* / EU LTR 5-yr + language level), `belgium` (5-yr long-term residence card B/D), `andorra` (1+2+2+10 renewal ladder vs. 20-yr citizenship).
   - Clarify approximate CEFR bands for language exams in `sweden`, `hungary`, `iceland`.
6. **Add Spouse / Partner Work Rights (30 posts missing it):**
   - Add 1–2 concise lines under the main work/PR sections in every post where absent (already partially present in `japan`, `malaysia`, `hungary`, `china`, `andorra`).

---

## 3. Data Architecture (`src/data/visaProfiles.ts`)

Keep `src/data/practicalFactors.ts` (all 200 countries' environmental/tax/healthcare/basic `visaFit` baseline) intact, and introduce a dedicated, blog-backed module `src/data/visaProfiles.ts` + localized display notes `src/data/content/{en,vi}/visaProfileNotes.ts`.

### 3.1 Schema (`src/data/countries.ts`)

```ts
export type ProVisaRouteKey =
  | 'sponsored'       // Employer-sponsored skilled work (Blue Card, EP, H-1B, Skilled Worker, Gijinkoku…)
  | 'unsponsored'     // Job-seeker, points-based PR/work, top-uni talent, self-sponsored/startup (Chancenkarte, Zoekjaar, J-Find, HPI, Gold Card, 189/EE…)
  | 'remote'          // Digital Nomad / remote-employee / freelance visa (D8, Spain DNV, DTV, DE Rantau, White Card…)
  | 'postgradBridge'  // Local degree (e.g. Master's) -> open post-study work permit -> work sponsorship
  | 'vocational'      // Paid dual vocational or blue-collar-to-skilled ladder (Ausbildung, Ikusei Shuro/SSW, EPS->E-7-4…)
  | 'workingHoliday'; // Working Holiday / Youth Mobility (462, NZ WHS, IEC, YMS…)

export type ProVisaRouteStatus = 'available' | 'limited' | 'closed' | 'unknown';

export interface ProVisaRouteDetail {
  /** For workingHoliday, status reflects general scheme existence ('limited') while
   *  visaPartners.ts handles exact per-passport eligibility (with AU 417+462 merged).
   *  For all other routes, status reflects third-country (non-EU / Vietnamese) nationals. */
  status: ProVisaRouteStatus;
  /** Official program label for compact badges, e.g. 'EU Blue Card', 'DTV', 'Chancenkarte'. */
  programLabel?: string;
  /** Approximate monthly gross (or net, noted in copy) income floor in USD — remote/sponsored. */
  incomeFloorUsd?: number;
  /** Approximate liquid savings / blocked-account floor in USD — e.g. DTV 500k THB, Chancenkarte €13.1k. */
  savingsFloorUsd?: number;
  /** Open post-study work duration in months (postgradBridge only), e.g. 18, 24, 36. */
  postStudyMonths?: number;
  /** True when time on this visa directly accrues toward Permanent Residence (false for DTV, White Card, EE/LV DNV). */
  countsTowardPr?: boolean;
}

export type CefrGate = 'none' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'unknown';

export interface VisaSettlementFacts {
  /** Predictability of getting PR once working legally:
   *  - 'clear': transparent rule/time/points threshold (DE, CA, AU, NZ, IE, NL, JP HSP/10y, FR, UK…)
   *  - 'selective-or-quota': opaque discretion, tight nationality cap, or elite-only bar (SG ICA, TH 100/yr, MY MyPR, CN 5-star, US lottery bottleneck)
   *  - 'closed': no realistic civilian PR path */
  prFeasibility: 'clear' | 'selective-or-quota' | 'closed' | 'unknown';
  /** Standard residence years on eligible permits to qualify for PR. */
  prYearsStandard?: number;
  /** Fast-track PR years where a major program offers one (e.g. 1 for JP HSP-80, 1.75 for DE Blue Card B1 / IE CSEP, 3 for TW Gold Card). */
  prYearsFastTrack?: number;
  /** Local-language requirement at the PR stage ('none' when English suffices or no language test exists at PR). */
  prLanguageCefr: CefrGate;

  /** Standard residence years to qualify for naturalization / citizenship. */
  citizenshipYearsStandard?: number;
  /** Fast-track naturalization years (e.g. 2 for France post-Master's). */
  citizenshipYearsFastTrack?: number;
  /** Local-language requirement at the naturalization stage ('none' for English-speaking countries). */
  citizenshipLanguageCefr: CefrGate;
  /** Whether naturalized citizens may retain their original (e.g. Vietnamese) passport:
   *  - 'allowed': dual citizenship permitted by destination law (CA, AU, NZ, UK, IE, US, DE, FR, BE, PT, IT, GR, SE, FI, NO, DK, IS, CH, CZ, HU, PL, RU)
   *  - 'restricted': generally requires renunciation with narrow exceptions (NL, KR, TW, AT)
   *  - 'not-allowed': strict renunciation required for Vietnamese nationals (JP, SG, CN, MY, ES, EE, LV, AD, TH in practice) */
  dualCitizenship: 'allowed' | 'restricted' | 'not-allowed' | 'unknown';
}

export type SpouseWorkRights =
  | 'open'                      // Dependent partner of primary skilled worker gets open work authorization (EU Blue Card, UK, CA, AU, NZ, IE CSEP, Nordics…)
  | 'conditional'               // Partner may accompany, but work requires own qualifying offer/EAD/part-time cap (US H-1B->H-4, SG EP/S Pass, JP Gijinkoku 28h…)
  | 'no-work-or-no-dependents'  // Primary route bars dependents or bars dependent employment (CN Q1, HU White Card, JP SSW1…)
  | 'unknown';

export interface VisaSettlementProfile {
  /** Slug under src/content/blog/{vi,en}/<blogSlug>.md — verified on disk by QC. */
  blogSlug: string;
  routes: Record<ProVisaRouteKey, ProVisaRouteDetail>;
  settlement: VisaSettlementFacts;
  spouseWorkRights: SpouseWorkRights;
  apostilleForVietnam: 'accepted' | 'objected' | 'non-member' | 'unknown';
  sources: string[];
  verifiedAt: string; // YYYY-MM-DD
}

/** Locale-specific 1-line summaries overlaid by getCompleteCountryProfile(locale). */
export interface VisaSettlementLocalizedNotes {
  headline: string; // 1-sentence strategic takeaway (matches blog TL;DR spirit)
  routeNotes: Partial<Record<ProVisaRouteKey, string>>; // 1 concise line per available/limited route
  settlementNote: string; // 1–2 sentences on PR + citizenship + dual nationality caveats
  spouseNote: string;     // 1 sentence on accompanying partner work rights
}
```

`CountryData` in `src/data/countries.ts` gains:
```ts
visaProfile?: VisaSettlementProfile & VisaSettlementLocalizedNotes;
```
assembled synchronously inside `getCompleteCountryProfile(name, locale)` in `src/data/globalCountries.ts` (loaded alongside `loadContentLocale(locale)` so English users never download Vietnamese visa notes and vice versa).

### 3.2 Fixing `src/data/visaPartners.ts` (Australia Subclass 417 + 462)

Currently `WORKING_HOLIDAY_SCHEMES['Australia']` lists only Subclass **417** partners (18 countries) and omits Subclass **462** (Work and Holiday — which includes **Vietnam**, United States, China, Thailand, Malaysia, Singapore, Indonesia, India, Brazil, Argentina, Chile, Spain, Portugal, Poland, Austria, Czech Republic, Hungary, Switzerland, etc.).
- Update `WORKING_HOLIDAY_SCHEMES['Australia']` from Home Affairs' official 417 + 462 eligible-country pages so `Vietnam` and all catalog-named 462 partners are included.
- Add an optional `ballotOrQuotaNote?: boolean` or keep `status: 'limited'` so countries with tight annual caps/ballots (AU 462 1,500 ballot, NZ WHS 200 cap) score as `limited` (7–8 pts) rather than guaranteed walk-in `10`.

---

## 4. Quiz Questions & Scoring Design

### 4.1 Question Flow (Conditional — Compact by Default)

Replace the old 4-option `visaPath` in `src/data/quiz/{en,vi}.ts` and activate the conditional follow-ups inside `src/scripts/quiz.ts` via a `getVisibleQuestions(allQuestions, answers)` helper:

| Order | Question ID | Shown When | Type | Options (`value` → plain meaning) |
|---|---|---|---|---|
| **1** | `visaPath` | **Always** | Multi-select | `sponsored` (Employer-sponsored skilled job) · `unsponsored` (Job-seeker, points, startup, or top-uni talent visa) · `remote` (Remote work / Digital Nomad) · `postgradBridge` (Master's / postgrad degree → post-study work) · `vocational` (Skilled trade / paid vocational program) · `workingHoliday` (Working Holiday, 1–2 yrs) · `residency` (Already hold citizenship/PR — not scored) · `no-preference` |
| **2** | `passportCountry` | `visaPath` includes `workingHoliday` | Single-select | Union of `WORKING_HOLIDAY_SCHEMES` partners (**with `Vietnam` pinned at top in `vi` locale**) + `other` (*Other / prefer not to say*) |
| **3** | `ageBand` | `visaPath` includes `workingHoliday` | Single-select | Existing bands (`under-18`, `18-25`, `26-30`, `31-35`, `36-45`, `46-plus`, `prefer-not`) |
| **4** | `incomeBandUsd` | `visaPath` includes `remote` | Single-select | Existing bands (`under-1k`, `1k-2k`, `2k-3k`, `3k-5k`, `5k-plus`, `prefer-not`) |
| **5** | `settlementGoal` | **Always** | Single-select | `short-term` (1–3 yr career/remote experience; PR/passport not needed) · `pr` (Long-term Permanent Residence; happy keeping current passport) · `citizenship-dual` (Second passport — **must keep dual citizenship**) · `citizenship-any` (Second passport — open to renouncing previous citizenship) · `no-preference` |
| **6** | `visaLanguage` | **Always** *(placed right after `languageComfort` or merged cleanly)* | Single-select | `english-only` (Need English end-to-end, including for PR/citizenship) · `basic-a2` (Willing to learn basic A1–A2 local language over a few years for PR) · `intermediate-b1-b2` (Willing to reach B1–B2 / JLPT N2 / TOPIK 4 for work & citizenship) · `no-preference` |
| **7** | `partnerWork` | **Always** | Single-select | `partner-needs-work` (Moving with a spouse/partner who needs legal local work rights) · `solo-or-flexible` (Moving solo, or partner does not need local work authorization — *not scored*) · `no-preference` |

**Navigation & state invariants for conditional questions (`src/scripts/quiz.ts`):**
- `getVisibleQuestions(QUIZ_QUESTIONS_REF, userAnswers)` drives progress bar `{n} of {total}`, Next, Previous, and `skip-practical-btn` so navigation never lands on a hidden question.
- `scoreCountry(country, answers)` ignores `passportCountry`/`ageBand` unless `workingHoliday` is currently selected in `answers.visaPath`, and ignores `incomeBandUsd` unless `remote` is currently selected — so toggling `visaPath` back and forth never leaks stale answers into scoring.
- Old saved quizzes in `localStorage` (`wci-quiz-answers-v1`): map legacy `'mobility'` → `['postgradBridge', 'workingHoliday']` on read so returning users' saved results restore cleanly without crashing or zeroing out.

### 4.2 Scoring Matrix (`scoreCountry()` in `src/scripts/quiz.ts`)

Every visa/settlement dimension remains a **soft score (never a hard exclusion)** so users still see strong lifestyle matches and can inspect *why* a country lost visa points in the Dossier Fit Panel.

#### A. Entry Route Dimension (`key: 'visa'`, `max: 10`)
Best-match across all selected `visaPath` routes (excluding `residency` / `no-preference`):

- **Tier-A countries (`country.visaProfile` present):**
  - `status === 'available'` → **10 pts** (`limited` → **6 pts**, `closed` → **0 pts** + fit-panel flag).
  - **Working Holiday gates** (when `ans === 'workingHoliday'`):
    - If `passportCountry` is set (`!== 'other'`) and destination is `official-complete` in `WORKING_HOLIDAY_SCHEMES` without `passportCountry` → **0 pts** (`flag: 'passport'`).
    - Else if `ageBand` is completely outside uniform `[ageMin, ageMax]` → **0 pts** (`flag: 'age'`).
  - **Remote income gate** (when `ans === 'remote'`):
    - If `incomeFloorUsd` is known and `INCOME_BAND_FLOORS[incomeBandUsd] < incomeFloorUsd` → **1 pt** (`flag: 'income'`).
  - **Route-to-Goal interaction** (when `ans === 'remote'` and `settlementGoal` is `'pr' | 'citizenship-dual' | 'citizenship-any'`):
    - If `countsTowardPr === false` (e.g., Thailand DTV, Hungary White Card, Estonia/Latvia DNV, Japan 6m DNV) → cap that remote route at **5 pts** (`flag: 'noPrAccrual'`) so countries whose remote visa *does* lead to PR (Spain DNV, Portugal D8) outrank dead-end nomad visas for long-term settlers!
- **Tier-B fallback (`country.visaProfile` absent — ~165 countries):**
  - Map `sponsored` → `practical.visaRoutes.sponsored`, `remote` → `practical.visaRoutes.remote`, `workingHoliday | postgradBridge` → `practical.visaRoutes.mobility`, else `practical.visaFit` (`easy` 10 / `moderate` 6 / `difficult` 2; `unknown` skips dimension).

#### B. Long-Term Settlement & Dual Citizenship Dimension (`key: 'settlement'`, `max: 10`)
Scored **only** when `settlementGoal` is `'pr' | 'citizenship-dual' | 'citizenship-any'` **AND** `country.visaProfile` is present (`short-term` and `no-preference` add `0` to `maxPossible`, and Tier-B `unknown` countries skip cleanly):

| User choice | Scoring rule (`0..10`) |
|---|---|
| `pr` | `prFeasibility === 'clear'`: **10 pts** if fast-track ≤3y or standard ≤5y (DE, NL, IE, CA, AU, NZ, JP HSP, TW, FR, UK, HU…), **7 pts** if standard 6–8y (FI 6y, DK 8y/4y), **4 pts** if ≥10y (CH 10y). `prFeasibility === 'selective-or-quota'` (SG, TH, MY, CN, US lottery): **3 pts** (`flag: 'prSelective'`). `'closed'`: **0 pts**. |
| `citizenship-dual` | If `dualCitizenship === 'not-allowed'` → **1 pt** (`flag: 'noDualCitizenship'`). If `'restricted'` → cap at **4 pts** (`flag: 'restrictedDualCitizenship'`). If `'allowed'`: combine `prFeasibility` + `citizenshipYearsStandard` (≤5y + clear → **10 pts** [CA, AU, IE, FR, DE, NZ, RU]; 6–8y + clear → **8 pts** [UK, FI, SE, BE, GR, IS, HU, NO, PL]; 9–10y → **5 pts** [DK, PT, IT, CZ, CH]; >12y or selective PR → **3 pts**). |
| `citizenship-any` | Same timeline + `prFeasibility` curve as above, **without** the `dualCitizenship` penalty (so Japan 5y, Singapore PR+2y, Spain 10y, Austria 6–10y score on timeline/feasibility alone). |

#### C. Visa & Settlement Language Gate (`key: 'visaLanguage'`, `max: 8`)
Scored when `visaLanguage` is `'english-only' | 'basic-a2'` **AND** `country.visaProfile` is present (`intermediate-b1-b2` means the user accepts B1/B2 language exams anywhere, so no country fails a language gate — optional small bonus or skip):

- Relevant target gate = `prLanguageCefr` when `settlementGoal === 'pr'`, `citizenshipLanguageCefr` when `settlementGoal` is `'citizenship-dual' | 'citizenship-any'`, or work/PR baseline when `short-term`:
  - User picks `english-only`: `'none'` → **8 pts**; `'A1' | 'A2'` → **4 pts**; `'B1' | 'B2' | 'C1'` → **1 pt** (`flag: 'languageGate'`).
  - User picks `basic-a2`: `'none' | 'A1' | 'A2'` → **8 pts**; `'B1'` → **3 pts** (`flag: 'languageGate'`); `'B2' | 'C1'` → **1 pt** (`flag: 'languageGate'`).

#### D. Partner / Spouse Work Rights (`key: 'partnerWork'`, `max: 8`)
Scored **only** when `partnerWork === 'partner-needs-work'` **AND** `country.visaProfile?.spouseWorkRights !== 'unknown'`:
- `'open'` → **8 pts**
- `'conditional'` → **4 pts** (`flag: 'spouseConditional'`)
- `'no-work-or-no-dependents'` → **0 pts** (`flag: 'spouseClosed'`)

---

## 5. Country Profile UI & Bidirectional Blog Integration

### 5.1 Interactive Map Dossier (`src/scripts/dossier.ts`)
When `data.visaProfile` is present, render a dedicated **Visa & Settlement** card directly above *Practical Relocation Factors*:
1. **Header + Verified Date:** *"VISA & SETTLEMENT"* + `Checked YYYY-MM-DD`.
2. **Strategic Headline:** `data.visaProfile.headline`.
3. **6-Route Status Grid:** Clean pills for *Sponsored Job*, *Job-Seeker / Talent*, *Remote / Nomad*, *Postgrad Bridge*, *Vocational / Trade*, *Working Holiday* — color-coded (`available` green, `limited` amber, `closed` muted grey) with `programLabel` + one-line `routeNotes` for open/limited pathways.
4. **Long-Term Settlement Strip (4 mini-metrics):**
   - **PR:** e.g. `5 yrs (21–27 mo Blue Card) · Clear`
   - **Citizenship:** e.g. `5 yrs`
   - **Dual Citizenship:** `Allowed` (green) / `Restricted` (amber) / `Must renounce` (red)
   - **Language & Spouse:** `PR/Cit: B1 · Partner: Open work` (+ `Apostille: Objected — consular legalization` badge in `vi` locale when `objected` or `non-member`!).
5. **Primary Blog CTA Button:**
   - Links to `/${locale}/blog/${data.visaProfile.blogSlug}/`.
   - In `vi`: *"Đọc bài phân tích chi tiết visa & định cư {Country} →"*
   - In `en` (since blog posts are currently Vietnamese-only per `write-blog-thread-vietnamese`): *"Read detailed {Country} visa guide (in Vietnamese) →"* so English readers get an honest language expectation.
6. **Fit Panel (`buildFitPanelHTML`):**
   - Surfaces specific human-readable mismatch causes (`fit.visa.flag.noDualCitizenship`, `fit.visa.flag.noPrAccrual`, `fit.visa.flag.prSelective`, `fit.visa.flag.languageGate`, `fit.visa.flag.spouseClosed`, etc.).

*(For the ~165 Tier-B countries without `data.visaProfile`, the dossier continues rendering the existing `labeledVisaCell` row inside Practical Relocation Factors — zero visual regression.)*

### 5.2 Static SEO Country Guide Pages (`src/pages/[locale]/countries/[slug].astro`)
Currently `[slug].astro` omits `country.practical` and `country.visaProfile` completely. Add:
1. The **Visa & Settlement Pathways** card (server-rendered Astro HTML from `country.visaProfile`, falling back to `country.practical` summary for Tier-B countries) + the link to `/${locale}/blog/${country.visaProfile.blogSlug}/`.
2. A 4th **FAQ accordion + `FAQPage` JSON-LD entry** (`guide.faqVisaQ` / `guide.faqVisaA`) on Tier-A countries summarizing routes, PR/citizenship years, and dual citizenship for search engines.

### 5.3 Blog Post Pages (`src/pages/[locale]/blog/[slug].astro`)
Reverse-match `slug` against `VISA_PROFILES` (`blogSlug === slug`). When matched (all 35 country visa posts, excluding generic explainers like `what-is-eu-blue-card`):
- Render a **"Compare {Country} Living Cost, Climate & Quiz Match"** callout card at the bottom of the article (above the footer nav) with flag + 3 core metrics (`cost`, `wlb`, `safety`) and two buttons:
  1. `/${locale}/countries/${countrySlug(countryName)}/` (*View full {Country} profile*)
  2. `/${locale}/map/?country=${countrySlug(countryName)}` (*Explore on interactive map*)

---

## 6. Phased Execution Roadmap & Quality Gates

### Phase 1 — Update Blog Skill & Backfill the 35 Existing Visa Blogs
1. Update `.agents/skills/write-blog-thread-vietnamese/SKILL.md` with the 6-block checklist (§2.1).
2. Research official sources for the audited gaps (§2.2) across the 35 posts in `src/content/blog/vi/*-visas-for-young-people.md` (batched by region via parallel agents), keeping the exact Vietnamese Threads tone, live VND conversions, zero em dashes, and `description` ≤ 160 chars.
3. Mirror all updated `vi` files verbatim to `src/content/blog/en/`.
4. **Gate:** `npm run build` exits 0 + spot-check checklist completeness across all 35 posts.

### Phase 2 — Build `visaProfiles.ts`, Localized Notes, AU-462 Fix & QC Script
1. Add types to `src/data/countries.ts`.
2. Extract all 35 countries from the freshly completed blogs into `src/data/visaProfiles.ts` + `src/data/content/{en,vi}/visaProfileNotes.ts`; wire into `src/data/content/index.ts` and `getCompleteCountryProfile()` in `src/data/globalCountries.ts`.
3. Update `WORKING_HOLIDAY_SCHEMES['Australia']` in `src/data/visaPartners.ts` to include Subclass 462 official partner nationalities alongside 417.
4. Create `scripts/qc-visa-profiles.mjs` enforcing:
   - Every country key exists in `COUNTRY_DATABASE` or `GLOBAL_COUNTRY_METADATA`.
   - Every `blogSlug` resolves to an actual file in both `src/content/blog/vi/<blogSlug>.md` and `src/content/blog/en/<blogSlug>.md`.
   - Every profile has all 6 `ProVisaRouteKey` statuses, valid enums, sane numeric bounds (`prYearsStandard` 1–25, `citizenshipYearsStandard` 1–30, `incomeFloorUsd` 100–25000, `postStudyMonths` 1–60), non-empty `sources`, and `YYYY-MM-DD` `verifiedAt`.
   - 1:1 country-key and active-route parity between `en` and `vi` `visaProfileNotes.ts` (no straight single quotes in EN prose if typographic apostrophes rule applies, period endings, no banned placeholder tokens).
5. **Gates:** `node scripts/qc-visa-profiles.mjs`, `node scripts/qc-visa-facts.mjs`, `npm run build`.

### Phase 3 — Country Profile UI (Map Dossier + Static Guides) & Blog Cross-Links
1. Add i18n keys to `src/i18n/{en,vi}.ts` and run `node scripts/qc-i18n.mjs`.
2. Render the Visa & Settlement card in `src/scripts/dossier.ts` and `src/pages/[locale]/countries/[slug].astro`.
3. Add the reverse country-profile CTA card in `src/pages/[locale]/blog/[slug].astro`.
4. **Gates:** `node scripts/qc-i18n.mjs`, `npm run build`, browser visual verification on `/vi/` & `/en/` (Tier-A country e.g. Germany/Japan vs. Tier-B country e.g. Brazil/Morocco, plus blog → dossier link).

### Phase 4 — Conditional Quiz Questions, Scoring & Fit Panel
1. Update `src/data/quiz/{en,vi}.ts` and `src/data/quiz/index.ts` with upgraded `visaPath`, conditional `passportCountry` / `ageBand` / `incomeBandUsd`, and new `settlementGoal`, `visaLanguage`, `partnerWork`.
2. Implement `getVisibleQuestions()`, legacy `'mobility'` answer migration, and the §4.2 scoring + Fit-Panel flags in `src/scripts/quiz.ts` and `src/scripts/dossier.ts`; update the results comparison table's Visa & Settlement cells.
3. **Gates:**
   - All QC scripts (`qc-visa-profiles`, `qc-visa-facts`, `qc-i18n`, `qc-profile-sections --locale en`, `qc-profile-sections --locale vi`, `qc-notes-vi`) + `npm run build`.
   - Live headless browser smoke tests (`npx astro dev --background` — required because Vite strips types without catching broken runtime imports):
     - **Scenario 1 (Dual-citizenship seeker):** `visaPath = ['sponsored']`, `settlementGoal = 'citizenship-dual'`, `visaLanguage = 'intermediate-b1-b2'` → Germany / France / Canada / Australia score 10/10 on settlement; Japan / Singapore / Spain drop on `noDualCitizenship` and show the exact reason in the Dossier Fit Panel.
     - **Scenario 2 (PR-only seeker):** switch `settlementGoal = 'pr'` → Japan (HSP 1–3y) and Taiwan (APRC) jump back to full settlement credit!
     - **Scenario 3 (Remote nomad vs. Remote settler):** `visaPath = ['remote']`, `incomeBandUsd = '2k-3k'` → Thailand DTV scores high for `short-term` but drops on `noPrAccrual` when `settlementGoal = 'pr'`; Estonia/Latvia flag `income` floor.
     - **Scenario 4 (Working Holiday Vietnamese passport):** `visaPath = ['workingHoliday']` reveals `passportCountry` + `ageBand`; picking `Vietnam` + `18-25` credits Australia (462) and New Zealand while flagging Germany/Japan/UK `passportClosed`.
     - **Scenario 5 (Unblogged Tier-B neutrality & legacy localStorage restore):** Tier-B country match % is unpenalized by `unknown` settlement fields; pre-existing saved quiz with `visaPath: ['mobility']` restores without errors.

### Phase 5 — Ongoing Workflow Rule (`AGENTS.md`)
Document the permanent workflow in `AGENTS.md`: whenever a new country visa blog (`<country>-visas-for-young-people.md`) is researched and published (#36 onwards: e.g., UAE, Mexico, Luxembourg, Lithuania, Croatia, Cyprus, Malta…), **the same commit/PR must also add its `VisaSettlementProfile` entry in `src/data/visaProfiles.ts` + `{en,vi}/visaProfileNotes.ts` and pass `node scripts/qc-visa-profiles.mjs`**.

---

## 7. Risks & Guardrails

- **Immigration law churn:** Salary thresholds (EU Blue Card, IND, MOM EP, Sweden 90% median) adjust annually. Mitigation: every `VisaSettlementProfile` carries `verifiedAt` + official `sources`, UI copy keeps hedged `~` thresholds with *"confirm current figures on the official portal"*, and `blogSlug` gives readers the full context behind every number.
- **Vietnamese-passport framing vs. English UI:** Entry-route statuses (`sponsored`, `remote`, `unsponsored`, `postgradBridge`, `vocational`) apply broadly to any non-EU / third-country national; the two Vietnam-specific items (`workingHoliday` partner list and `apostilleForVietnam`) are cleanly separated — `workingHoliday` uses `visaPartners.ts` per selected passport, and the `apostilleForVietnam` badge only displays in the `vi` locale (or is explicitly labeled *"For Vietnamese documents"*).
- **Bundle weight:** 35–60 structured `VisaSettlementProfile` objects are ~25 KB raw (~6 KB gzipped), and localized notes split per locale via `loadContentLocale(locale)` so English visitors never download Vietnamese strings.
