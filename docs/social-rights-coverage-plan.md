# Social Rights Coverage Plan — Full Data & Quiz Integration

Goal: every country in the quiz catalog (200 = 22 Tier‑1 `COUNTRY_DATABASE` +
178 Tier‑2 `GLOBAL_COUNTRY_METADATA`) carries sourced tiers for all five new
rights — gender, expression, religious, racialEthnic, reproductive — and the
quiz runs entirely on that data (no more "rolling out" caveats or
unknown-data fallbacks).

Scale: **178 countries × 5 rights = 890 new tiers**. LGBTQ is already covered
for all 200 via `lgbtqTier`.

---

## 1. Methodology (decided before any data is written)

Tier rubric is fixed and reproducible: every tier maps to a named condition of
*legal status + index standing*, so two contributors reach the same answer.

| Tier | Meaning | Anchor condition |
|---|---|---|
| 5 | Full protection, world-leading | Top index decile; constitutional + enforced protections |
| 4 | Strong protections | Legal equality/anti-discrimination in force; minor gaps |
| 3 | Partial / uneven | Rights exist on paper but uneven enforcement or carve-outs |
| 2 | Heavily restricted | Broad legal restrictions; criminal penalties in some contexts |
| 1 | Severely restricted / criminalized | Active prosecution; right effectively absent |

Per-right primary indices (public, updated annually):

- **Gender** — World Bank *Women, Business and the Law* score + UNDP Gender
  Inequality Index. Rule: WBL ≥ 90 & GII top quartile → 5; WBL ≥ 75 → 4;
  WBL ≥ 50 or strong constitution/weak practice → 3; WBL < 50 → 2;
  guardianship/mobility restrictions or marital-rights removal → 1.
- **Expression** — RSF Press Freedom Index + V-Dem/Freedom House. Rule:
  RSF "Good" → 5; "Satisfactory" → 4; "Problematic" → 3; "Difficult" → 2;
  "Very serious" / imprisoned journalists as policy → 1.
- **Religious** — Pew *Government Restrictions Index* + Freedom House religious
  freedom. Rule: GRI ≤ 1.6 → 5; ≤ 3.0 → 4; ≤ 4.5 with free minority practice → 3;
  state religion with restrictions or registration barriers → 2–3;
  blasphemy/apostasy prosecution or ban on minority worship → 1–2.
- **Racial & ethnic equality** — anti-discrimination statute presence +
  CERD/UN and regional body findings + minority-violence record. Rule:
  comprehensive statute + strong enforcement → 4–5; statute, weak
  enforcement → 3; no statute or documented systemic discrimination → 2–3;
  state persecution of minorities → 1.
- **Reproductive** — abortion legality category (CSIS/Sussex mapping) +
  contraception access. Rule: abortion on request + funded contraception → 5;
  on request with barriers (waiting periods, conscientious objection) → 4;
  broad socioeconomic/mental-health grounds → 3; only to save life/health or
  rape/incest → 2; total ban → 1.

Judgment calls are logged per country in the worksheet (§3) with a one-line
rationale citing the index. Contested or fast-moving cases (e.g. Afghanistan,
Iran, post-2022 USA state variation, Nicaragua) get flagged for review.

## 2. Data shape

- Tier‑2 entries get the same `socialRights: { gender, expression, religious,
  racialEthnic, reproductive }` block already shipped on the 22 Tier‑1
  countries. Type already supports it (`LifestyleDimensions.socialRights?`).
- `REGIONAL_TEMPLATES` stay **un-sourced** on purpose: fallback (tier‑3)
  profiles are generated only for map features outside the catalog, and
  unknown data already renders as "no rights rows" in the dossier rather than
  guessed values. No estimator function for rights — unlike climate/warmth,
  a regional average would actively mislead.
- Each Tier‑2 batch lands as its own commit; no half-batch states on main.

## 3. Production workflow

1. **Worksheet**: `scripts/data/social-rights-worksheet.csv` — one row per
   country: `country, gender, gender_why, expression, expression_why, …,
   flags`. The single place drafts are written and reviewed.
2. **Draft generation**: populate the worksheet per the rubric above in
   regional batches of ~20 (order: Europe → Americas → Asia → Africa →
   Middle East/Central Asia → Oceania/small islands).
3. **Merge**: `scripts/merge-social-rights.mjs` reads the worksheet and
   rewrites `globalCountries.ts` blocks mechanically (same pattern the
   Tier‑1 insert used), so no hand-editing of the data file.
4. **QC gate**: `scripts/qc-social-rights.mjs` (modeled on
   `qc-social-warmth.mjs`), run in CI. Checks:
   - all 200 catalog countries have exactly the 5 keys, each an integer 1–5;
   - Tier‑1 values unchanged since first batch (regression guard);
   - invariant spot-asserts (e.g. Netherlands/Norway/Canada ≥ 4 on all five;
     North Korea expression ≤ 1; Saudi Arabia gender ≤ 2);
   - worksheet ⇄ code parity (no stale rows).
   Ship the gate in the same PR as batch 1 (fail-closed until coverage is
   complete, then permanent).
5. **Review**: human spot-check of every "flagged" row plus 10% random sample
   per batch. Rights data is reputation-sensitive; wrong data is worse than
   the current honest gap.

## 4. Quiz rework once data is complete

Today's behavior (shipped): selected rights filter out countries with sourced
tier < 3, and score best-match across selections with unknown → neutral 5.

With full coverage:

1. **Question copy** — drop the "Coverage is still rolling out…" subtitle
   clause in `src/data/quiz/en.ts` + `vi.ts`.
2. **Scoring upgrade** — replace best-match-single-right with a *mean across
   selected rights* (a country strong on one selected right but tier‑1 on
   another must not score 10/10):
   `score = round(Σ per-right(tier: 5→10, 4→8, 3→5, 2→2, 1→0) / n)`,
   same `maxPossible += 10` slot. Reasons list every selected right at
   tier ≥ 4.
3. **Tier‑2 protection** — extend the tier‑1/2 boundary rule so a country at
   tier 1–2 on a selected right isn't merely *not recommended* but visibly
   reported (kept in results when it otherwise scores top‑3, with the low
   tier shown in reality-check evidence).
4. **Dossier** — no changes needed; rows render automatically once data is
   present. Optionally add a composite headline band (mean of six) to the
   section header.
5. Remove the `tier === undefined → score 5` fallback from `quiz.ts`
   (unreachable once complete, but delete dead paths once QC enforces it).

## 5. Milestones

| Phase | Deliverable | Effort |
|---|---|---|
| P0 ✅ (shipped) | Rubric + worksheet + merge script + QC gate + Tier‑2 batch 1 (Europe — the region holds 11 catalog countries) | 0.5–1 day |
| P1 ✅ (shipped) | Americas + East/SE/South Asia + Oceania — 64 Tier‑2 countries (coverage 97/200) | ~1 day |
| P2 ✅ (shipped) | Africa, Middle East, Central Asia, Europe remainder, Caucasus — 103 Tier‑2 countries. Coverage 200/200, QC `--require-full` green | ~1.5 days |
| P3 ✅ (shipped) | Quiz rework: mean-across-selected-rights scoring, rollout copy dropped (en+vi), dossier disclaimer trimmed, unknown-fallback reduced to a documented `?? 3` guard | 0.5 day |
| P4 ✅ (shipped) | Composite "Overall" band in the dossier rights section; results-surface near-miss report (§4.3): countries failing a must-have right are scored, excluded from recommendation slots, and surfaced with their failing tiers when they rank overall top-3 | 0.5 day, optional |

Acceptance: QC green over all 200; quiz subtitle updated in both locales;
manual run — "must-have: expression" excludes RSF "Very serious" countries;
dossier shows six rows for any catalog country in both locales.
