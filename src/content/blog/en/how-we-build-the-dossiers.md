---
title: 'How the Tui đi đâu dossiers are built (and where they stop)'
description: 'One data pipeline behind all 200 country dossiers: what is sourced, what is estimated, where the QC scripts bite, and where the dataset stops.'
pubDate: '2026-12-07'
---

Open a country on the interactive map, then on its guide page, and you'll find the numbers never disagree, because both surfaces and every cost figure and score in the 200 dossiers come out of one function.

## One assembler, never two pipelines

Every country profile, on the map, in search, in the quiz results, or on the static guide pages, comes out of `getCompleteCountryProfile()` in `src/data/globalCountries.ts`. Pick [Portugal](/en/countries/portugal/) in the app and the panel renders from it; crawl the [Portugal dossier](/en/countries/portugal/) and the prerendered HTML came from the same function at build time. There's no second copy of the content pipeline, so the app and the guide pages can't drift apart.

The assembler's first path handles the 22 flagship countries, which live in a dedicated curated file. The second handles the other 178 catalog countries, pulling prose from per-region content files. The third is a regional-template fallback for map-only territories with no dossier page, a safety net so a click never crashes the app. We've checked the built site before writing this; none of the 200 indexed dossiers resolves to the template prose.

The map deep-links into this system too; a URL like [/?country=portugal](/en/?country=portugal) is read at app boot, so a guide page can hand you straight to the interactive version.

## Twenty-two flagship dossiers, and the other 178

The 22 tier-1 countries (Japan, Vietnam, Portugal, Mexico, Norway, Spain, South Korea, Canada, Thailand, New Zealand, Germany, Italy, France, the United Kingdom, Australia, Switzerland, Costa Rica, Greece, Taiwan, Colombia, Indonesia, and the Netherlands) are the flagship dossiers, each put through a dedicated copy pass to strict length and quality rules, with the copy coordinated across all 22 so the sections don't read as clones of each other.

The remaining 178 catalog countries sit between the two, each carrying thirteen prose fields (tagline, reality check, culture, people, cost of living, workday, evening, three upsides, three downsides), written per country against the same schema but drafted in batches instead of one by one. Some guide pages are thinner than others. We won't pretend otherwise. If Search Console ever shows that a region's pages read too samey, the fix is to upgrade those pages to flagship depth before adding any new country.

As a tier-2 example, [Slovakia](/en/countries/slovakia/) has its own full dossier, with the fujara shepherd's flute, bryndzové halušky, and Vienna an hour west, at a dataset cost of $1,100 – $1,350/mo, 7.5 / 10 work-life, 8.0 / 10 safety. That's country-specific copy, though written in a batch, while [Portugal](/en/countries/portugal/) was curated, at $1,250 – $1,500/mo, 8.8 / 10 work-life, 9.3 / 10 safety. Read tier-2 pages as solid starting points, and nothing more.

## Practical factors, sourced or absent

The most sensitive layer of each dossier is the practical block, covering English proficiency, air quality, hazards, tap water, visa routes, and healthcare. Every claim there is anchored to a named source, and a field we could not verify is left empty, with nothing guessed into it.

- **English** carries a 1–5 ease score anchored to the EF EPI 2026 rankings, with a written note quoting the band (Portugal sits at 5, in the very high band; Thailand and Japan sit at 1, in the very low band). A country absent from EF EPI gets a note saying exactly that, with no invented score.
- **Air quality** cites IQAir's 2025 population-weighted annual PM2.5 average (Portugal's was 7.9 µg/m³) and says whether that's within the WHO annual guideline.
- **Hazards** come from ThinkHazard's country classifications, with a note that national-level flags hide regional differences.
- **Tap water** leans on CDC travel-health guidance, and where a national water regulator page was available (ERSAR for Portugal), that's cited too.
- **Visa routes** are marked available only when an official immigration page shows the route exists, each with a note telling you to confirm current terms on the official page. A route we could not verify is stored as unknown, with nothing guessed.
- Every practical entry carries a `verifiedAt` date (Portugal's practical block was verified 2026-12-03) and a list of source URLs.

The same rule drives the working-holiday data in `src/data/visaPartners.ts`; a country with no verifiable scheme is absent from the dataset, absence means unknown, and a scheme is flagged as fully enumerated only when an official page lists every partner nationality.

## Climate and social warmth

The climate section of each dossier is a categorical label plus a typical daytime-high range for the cooler-to-warmer seasons. Portugal reads warm, 13–30 °C. It's a range for typical days, never a promise about one month or an extreme. Countries without a hand-entered profile get an estimate from their latitude band, and the climate QC script cross-checks every entry against the region band in the metadata, erroring on outright contradictions.

Social warmth uses a 1–5 scale with named bands, from privacy-first through reserved-courteous and balanced to friendly-open and community-woven. These are editorial judgments, and the scores say so themselves. [Norway](/en/countries/norway/) sits at 1, [Japan](/en/countries/japan/) at 2, Portugal at 4, [Vietnam](/en/countries/vietnam/) at 5.

Each country also carries a newcomer note on what friendliness looks like on the ground and where you'll feel the friction, capped between 80 and 240 characters by the QC script so nobody pads a vague reassurance.

## The QC scripts that gate every edit

Nothing goes into the dataset without passing the scripts in `scripts/`, plain Node scripts run by hand instead of wired into the build, each exiting with an error count.

- `qc-profile-sections.mjs` validates all 200 dossiers in both languages, checking length ranges per locale and bullet shape, plus a verbatim rule that a country's first downside equals its reality check. It doesn't tolerate stock phrases; hidden gem and its cousins get rejected outright.
- `qc-i18n.mjs` enforces key-by-key parity between the English and Vietnamese UI dictionaries (319 keys), so no button goes missing in one language.
- `qc-climate-profiles.mjs` checks for duplicate keys, full coverage, valid enums, and sane ranges, plus the categorical-versus-range agreement described above.
- `qc-social-warmth.mjs` enforces the 200/200 warmth coverage, the 1–5 levels, note lengths, period endings, and banned tokens.
- `qc-visa-facts.mjs` makes sure structured visa facts exist only on sourced routes and never contradict a stored status, and that working-holiday partner lists match the official pages.
- `qc-social-rights.mjs` pins the social-rights tiers to a sourced worksheet, so code and worksheet can't drift.
- `qc-notes-vi.mjs` locks the Vietnamese renderings of the standard hedges (the EF EPI templates, the air-quality notes, the not-personal-advice disclaimer), so the Vietnamese pages hedge exactly as carefully as the English ones.

When an article or a data edit lands, these scripts re-run, the dossier pages regenerate, and any drift between languages or files fails loudly.

## Where the dossiers stop

**Costs are estimates of one modest person**, built from the livingcost.org country pages (updated 2026-06). The low end is a cheap one-bedroom outside the city centre plus a without-rent basket; the high end is the published one-person total including rent. It doesn't model your family, your rent negotiation, or your taste. Vietnamese pages convert the USD ranges with one dated rate, 25,682 ₫/USD, the State Bank of Vietnam reference from 2026-11-30, so they drift as the exchange rate moves between builds.

Work-life balance, safety, social warmth, and the 1–5 practical levels are structured judgments for comparison. No statistics office measured them. They answer which countries lean a certain way, and they don't certify your personal experience.

**None of this is advice.** The healthcare and tax notes in the dataset carry that wording themselves, describing broad labels that cover general cases. Residency rules, tax treatment of foreign income, and special regimes change the real outcome.

Every visa claim carries the date we verified it against an official page. Immigration rules move. The dataset's own notes tell you to confirm current requirements with the official source, and you should; treat our dates as a starting point and the official page as the authority.

**The dataset leaves a lot unsaid**, with no job-market data, no school quality, no city-level cost split beyond the prose description, and no prediction of what your life feels like in month six. If you want to see what the quiz output does and doesn't claim, read [what the quiz results mean](/en/blog/what-quiz-results-mean/); if you want one dossier's numbers stress-tested, start with [what a month in Portugal really costs](/en/blog/portugal-cost-of-living/).

Visit [the about page](/en/about/) to see how the methodology decisions were made, or to argue with them. We wrote the pipeline down so you know which parts to trust, which to double-check, and which we refused to guess.
