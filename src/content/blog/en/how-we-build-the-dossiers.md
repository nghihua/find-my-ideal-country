---
title: 'How the Tui đi đâu dossiers are built (and where they stop)'
description: 'One data pipeline behind all 200 country dossiers: what is sourced, what is estimated, where the QC scripts bite, and where the dataset stops.'
pubDate: '2026-12-07'
---

If you have opened the same country on the interactive map and then on its guide page, you may have noticed the numbers never disagree. That is not luck — both surfaces are built from a single function. Here is what that function does, where every cost figure and score comes from, what the QC scripts enforce before an edit ships, and where the dataset stops.

## One assembler, never two pipelines

Every country profile you see — on the map, in search, in the quiz results, and on the static guide pages — comes out of one function: `getCompleteCountryProfile()` in `src/data/globalCountries.ts`. Pick [Portugal](/en/countries/portugal/) in the app and the panel renders from that function; crawl the [Portugal dossier](/en/countries/portugal/) and the prerendered HTML came from the same function at build time. There is no second copy of the content pipeline, so the app and the guide pages cannot drift apart.

The assembler has three paths. The first handles the 22 flagship countries, which live in a dedicated curated file. The second handles the other 178 catalog countries, pulling prose from per-region content files. The third is a regional-template fallback for territories that exist only on the map and have no dossier page — a safety net so a click never crashes the app. We checked the built site before writing this: no published guide page today actually uses that template prose; all 200 indexed dossiers resolve to individually written copy.

The map deep-links into this system too: a URL like [/?country=portugal](/en/?country=portugal) is read at app boot, so a guide page can hand you straight to the interactive version.

## Twenty-two flagship dossiers, and what the other 178 really are

Here is the part worth naming plainly, because it affects how much you should trust each page. The 22 tier-1 countries — Japan, Vietnam, Portugal, Mexico, Norway, Spain, South Korea, Canada, Thailand, New Zealand, Germany, Italy, France, the United Kingdom, Australia, Switzerland, Costa Rica, Greece, Taiwan, Colombia, Indonesia, and the Netherlands — are the flagship dossiers. They went through a dedicated copy pass to strict length and quality rules, and the copy across all 22 was coordinated so the sections do not read as clones of each other.

The remaining 178 catalog countries are not template filler, but they are not flagships either. Each carries its own thirteen prose fields — tagline, reality check, culture, people, cost of living, workday, evening, three upsides, three downsides — written per country against the same schema, but drafted in batches rather than one-by-one. Some guide pages are genuinely thinner than others, and we will not pretend otherwise. If Search Console ever shows that a region's pages read too samey, the fix is to upgrade those pages to flagship depth before adding any new country.

A concrete tier-2 example: [Slovakia](/en/countries/slovakia/) has its own full dossier — the fujara shepherd's flute, bryndzové halušky, Vienna an hour west — at a dataset cost of $1,100 – $1,350/mo, 7.5 / 10 work-life, 8.0 / 10 safety. That is real, country-specific copy. But it was written in a batch, not curated like [Portugal](/en/countries/portugal/) at $1,250 – $1,500/mo, 8.8 / 10 work-life, 9.3 / 10 safety. Read tier-2 pages as solid starting points, not the final word.

## Practical factors: only what is sourced

The most sensitive layer of each dossier is the practical block — English proficiency, air quality, hazards, tap water, visa routes, healthcare. Every claim there is anchored to a named source, and the rule is blunt: fields we could not verify are deliberately left absent rather than filled with a guess.

- **English** carries a 1–5 ease score anchored to the EF EPI 2026 rankings, with a written note quoting the band (Portugal sits at 5, in the very high band; Thailand and Japan at 1, in the very low band). Countries not ranked in EF EPI at all get a note that says exactly that instead of an invented score.
- **Air quality** cites IQAir's 2025 population-weighted annual PM2.5 average — Portugal's was 7.9 µg/m³ — and says plainly whether that sits within the WHO annual guideline.
- **Hazards** come from ThinkHazard's country classifications, with a note that national-level flags hide regional differences.
- **Tap water** leans on CDC travel-health guidance, and where a national water regulator page was available (ERSAR for Portugal), that is cited too.
- **Visa routes** are marked available only when an official immigration page shows the route exists, each with a note telling you to confirm current terms on the official page. A route we could not verify is stored as unknown, not guessed.
- Every practical entry carries a `verifiedAt` date (Portugal's practical block was verified 2026-12-03) and a list of source URLs.

The same rule drives the working-holiday data in `src/data/visaPartners.ts`: a country with no verifiable scheme is absent from the dataset, and absence means unknown — a scheme is flagged as fully enumerated only when an official page lists every partner nationality.

## Climate and social warmth, honestly labeled

The climate section of each dossier is a categorical label plus a typical daytime-high range for the cooler-to-warmer seasons — Portugal reads warm, 13–30 °C — not a promise about any specific month, and never about extremes. Countries without a hand-entered profile get an estimate derived from their latitude band, and the climate QC script cross-checks every entry against the region band stored in the metadata, erroring on outright contradictions.

Social warmth uses a 1–5 scale with named bands, from privacy-first through reserved-courteous and balanced to friendly-open and community-woven. These are editorial judgments, stated as such: [Norway](/en/countries/norway/) sits at 1, [Japan](/en/countries/japan/) at 2, Portugal at 4, [Vietnam](/en/countries/vietnam/) at 5. Each country also carries a newcomer note — what friendliness looks like on the ground and where the friction is — capped between 80 and 240 characters by the QC script so nobody pads a vague reassurance.

## The QC scripts that gate every edit

Nothing goes into the dataset without passing the scripts in `scripts/` — plain Node scripts, run by hand rather than wired into the build, each exiting with an error count:

- `qc-profile-sections.mjs` validates all 200 dossiers in both languages: length ranges per locale, bullet shape, and a verbatim rule that a country's first downside equals its reality check. It also bans stock phrases — hidden gem and its cousins are literally rejected.
- `qc-i18n.mjs` enforces key-by-key parity between the English and Vietnamese UI dictionaries (203 keys), so no button goes missing in one language.
- `qc-climate-profiles.mjs` checks for duplicate keys, full coverage, valid enums, sane ranges, and the categorical-versus-range agreement described above.
- `qc-social-warmth.mjs` enforces the 200/200 warmth coverage, the 1–5 levels, note lengths, period endings, and banned tokens.
- `qc-visa-facts.mjs` makes sure structured visa facts only exist on sourced routes and never contradict a stored status, and that working-holiday partner lists match the official pages.
- `qc-social-rights.mjs` pins the social-rights tiers to a sourced worksheet, so code and worksheet cannot drift.
- `qc-notes-vi.mjs` locks the Vietnamese renderings of the standard hedges — the EF EPI templates, the air-quality notes, the not-personal-advice disclaimer — so the Vietnamese pages hedge exactly as carefully as the English ones.

When an article or a data edit lands, these scripts re-run, the dossier pages regenerate, and any drift between languages or files fails loudly.

## Where the dossiers stop

Now the limits, stated as plainly as we can:

**Costs are estimates of one modest person, not your budget.** The cost ranges come from livingcost.org country pages (updated 2026-06): the low end is a cheap one-bedroom outside the city centre plus a without-rent basket; the high end is the published one-person total including rent. It is a single-person, deliberately modest basket. It does not model your family, your rent negotiation, or your taste. Vietnamese pages convert the USD ranges with one dated rate — 25,682 ₫/USD, the State Bank of Vietnam reference from 2026-11-30 — so those approximations drift as the exchange rate moves between builds.

**Scores are editorial, not official.** Work-life balance, safety, social warmth, the 1–5 practical levels — these are structured judgments built for comparison, not measurements from a statistics office. They answer which countries lean a certain way; they do not certify your personal experience.

**It is not advice.** The healthcare and tax notes in the dataset say so in the same words: broad labels, not personal estimates. Residency rules, tax treatment of foreign income, and special regimes change the real outcome.

**Visa law churns.** Every visa claim carries the date we verified it against an official page, and immigration rules move. The dataset's own notes tell you to confirm current requirements on the official source, and you should — our date is a starting point, not a substitute.

**The dataset does not say a lot of things.** There is no job-market data, no school quality, no city-level cost split beyond prose description, and no prediction of what your life will feel like in month six. If you want to understand what the quiz output does and does not claim, read [what the quiz results actually mean](/en/blog/what-quiz-results-mean/), and if you want to see one dossier's numbers stress-tested, start with [what a month in Portugal really costs](/en/blog/portugal-cost-of-living/).

Use the dossiers the way they are built: a sourced, dated, comparison-ready starting point. Verify the perishable parts against the official pages, and visit [the about page](/en/about/) to see how the methodology decisions were made — or argue with them. The point of writing the pipeline down is so you know which parts to trust, which to double-check, and which we refused to guess at.
