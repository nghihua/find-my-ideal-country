// English UI dictionary — the source of truth for UI key parity.
// One flat namespace, dotted keys, one line per entry. Values may contain
// {varName} placeholders interpolated by t(). The same key set must exist in
// vi.ts (enforced by scripts/qc-i18n.mjs, since Vite strips types without
// checking them at build time).

export const en = {
  // Layout / document head
  'layout.title':
    'Tui đi đâu (Where Should I Go?) — Interactive Global Lifestyle & Relocation Atlas',
  'layout.description':
    'Compare 200 countries for your next move: an interactive world map, a lifestyle quiz, and honest relocation dossiers for every destination.',

  // Header
  'header.brand.title': 'Tui đi đâu (Where Should I Go?)',
  'header.brand.subtitle': 'Explore global relocation & living notes',
  'header.resetZoom': 'Reset map zoom',
  'header.searchLabel': 'Search destinations',
  'header.searchPlaceholder': 'Search destinations...',
  'header.langSwitch': 'Switch language',
  'header.countryGuides': 'Country guides',
  'header.blog': 'Blog',
  'header.about': 'About',

  // Country panel (side dossier sheet)
  'panel.regionFallback': 'Region',
  'panel.titleFallback': 'Country Name',
  'panel.taglineFallback': 'A brief summary of the vibe.',
  'panel.closeTitle': 'Close panel',
  'panel.metricCost': 'Cost (1 person)',
  'panel.metricWorkLife': 'Work-Life',
  'panel.metricSafety': 'Safety',
  'panel.metricCostBasis':
    'Estimate for one person: modest one-bedroom outside the centre, local food, public transport.',
  'panel.metricCostNote': 'Solo renter · modest 1BR · local food',

  // Quiz
  'quiz.fab': 'Find my ideal country',
  'quiz.modalTitle': 'Lifestyle & Relocation Matcher',
  'quiz.modalSubtitle': 'Find your ideal home across 170+ destinations',
  'quiz.closeTitle': 'Close',
  'quiz.subtitleStage': 'Stage {stage}: {stageName} • Question {n} of {total}',
  'quiz.skipFilter': 'Skip Filter',
  'quiz.prevQuestion': 'Previous Question',
  'quiz.nextQuestion': 'Next Question',
  'quiz.seeResults': 'See Results',
  'quiz.continueSelections': 'Continue with selections',
  'quiz.skipPractical': 'Skip optional practical filters',
  'quiz.resultSubtitle': 'Your Global Relocation Match',
  'quiz.emptyFilters':
    'No destinations match those filters. Retake the quiz and relax one or more dealbreakers.',
  'quiz.followTitle': 'Your results are ready',
  'quiz.followBody':
    'Follow along for what comes next — study-abroad prospects, job-sector deep dives, and new relocation insights as this atlas grows.',
  'quiz.followThreads': 'Follow on Threads',
  'quiz.followInstagram': 'Follow on Instagram',
  'quiz.scrollDownCue': 'Scroll down to see your results',
  'quiz.relaxedNoteTitle': 'Closest Matches Shown',
  'quiz.relaxedNote':
    'No destination met every dealbreaker, so these preferences were relaxed: {items}.',
  'quiz.relaxed.safety': 'Safety above 7.5/10',
  'quiz.relaxed.transit': 'Car-free living',
  'quiz.relaxed.budget': 'Your budget ceiling',
  'quiz.relaxed.timezone': 'Timezone overlap',
  'quiz.relaxed.continent': 'Your continent choices',
  'quiz.matchPercent': '{percent}% Relocation Compatibility',
  'quiz.youShouldLiveIn': 'You Should Live in {name}!',
  'quiz.monthlyBudget': 'Monthly Budget',
  'quiz.workLife': 'Work-Life',
  'quiz.safetyScore': 'Safety Score',
  'quiz.weatherIn': 'Typical weather in {name}',
  'quiz.weatherNote':
    'Approximate seasonal range; conditions vary by region, elevation, and season.',
  'quiz.whyFits': 'Why {name} fits your lifestyle:',
  'quiz.balancedFallback':
    'Balanced quality of life matching your lifestyle priorities',
  'quiz.fromProfile': 'From the {name} profile:',
  'quiz.profileHighlights': 'Profile highlights',
  'quiz.realityCheckTitle': 'The Reality Check & Trade-offs:',
  'quiz.realityCheckFallback':
    'Local language proficiency and patience with paperwork are recommended.',
  'quiz.exploreOnMap': 'Read full details on {name}',
  'quiz.runnerUp': 'Runner-up: {name} ({percent}%)',
  'quiz.wildcard': 'Wildcard: {name} ({percent}%)',
  'quiz.flaggedTitle': 'Also a strong match — but fails a must-have',
  'quiz.safetyFlaggedLine': 'Fails your safety must-have (Safety: {value})',
  'quiz.compareTopTwo': 'Compare top two',
  'quiz.downloadCard': 'Download persona card',
  'quiz.exploreAllMatches': 'Explore all matches on map',
  'quiz.comparisonTitle': '{a} vs. {b}',
  'quiz.comparisonFactor': 'Factor',
  'quiz.rowMonthlyCost': 'Monthly cost',
  'quiz.rowTransit': 'Transit',
  'quiz.rowSundayRhythm': 'Sunday rhythm',
  'quiz.rowTypicalWeather': 'Typical weather',
  'quiz.rowHealthcare': 'Healthcare',
  'quiz.rowVisaRoute': 'Visa route',
  'quiz.rowTaxProfile': 'Tax profile',
  'quiz.rowTapWater': 'Tap water',
  'quiz.rowAirQuality': 'Air quality',
  'quiz.rowNaturalHazards': 'Natural hazards',
  'quiz.rowTradeOff': 'Trade-off',
  'quiz.rowRealityCheck': 'Reality check',
  'quiz.comparisonNote':
    'Country-level screening only: visa eligibility, tax treatment, healthcare access, and environmental conditions vary by person and location. Confirm current details for your situation and destination.',
  'quiz.sourceN': 'Source {n}',
  'quiz.visaResidency': 'Right of residence already held (not scored)',
  'quiz.visaNotAnswered': 'Not answered',
  'quiz.visaStatus.available': 'an official route exists',
  'quiz.visaStatus.limited': 'a restricted route exists',
  'quiz.visaStatus.unknown': 'not confirmed in this pass',
  'quiz.shareHeading': 'MY GLOBAL MATCH',
  'quiz.sharePersonaLine': 'The {persona} profile',
  'quiz.persona.carFree': 'Car-Free Urbanite',
  'quiz.persona.streetLife': 'Street-Life Explorer',
  'quiz.persona.globalCitizen': 'Global Citizen',
  'quiz.jewelleryNote': 'Shopping for pretty vintage jewellery? Take a look at',
  'quiz.jewelleryLink': 'Hikaru Kako on Instagram',
  'quiz.retake': 'Retake Quiz with Different Preferences',
  'quiz.randomCountry': 'Try a random country',

  // Quiz scoring reasons (shown under "Why X fits your lifestyle")
  'reason.budget.lean':
    'Exceptional value (<$800/mo) allowing comfortable living',
  'reason.budget.moderate': 'Comfortable mid-range living expenses ({cost})',
  'reason.budget.premium':
    'World-class public services and high-standard infrastructure',
  'reason.rights.lgbtq':
    'Strong legal protections and social acceptance for LGBTQ+ people',
  'reason.rights.gender': 'Strong legal gender-equality protections',
  'reason.rights.expression':
    'Robust protections for free expression and a free press',
  'reason.rights.religious': 'Full freedom to practice any faith or none',
  'reason.rights.racialEthnic':
    'Strong anti-discrimination protections for minorities',
  'reason.rights.reproductive': 'Full access to reproductive healthcare',
  'reason.transit.walkableRail':
    'Pedestrian-first cities and extensive passenger rail',
  'reason.transit.motorbike':
    'Vibrant scooter mobility and rapid street connectivity',
  'reason.transit.car': 'Scenic open highways and easy personal vehicle travel',
  'reason.convenience.high':
    '24/7 convenience stores, rapid delivery apps, and affordable services',
  'reason.convenience.diy':
    "Strong self-reliance culture with respect for service workers' leisure",
  'reason.weekend.vibrant':
    '7-day vibrant commerce, bustling night markets, and late-night social spots',
  'reason.weekend.quiet':
    'Sacred peaceful Sundays and calm residential evenings',
  'reason.climate.tropical':
    'Year-round tropical sunshine and outdoor lifestyle',
  'reason.climate.fourSeasons':
    'Vivid four seasons with crisp autumns and snowy winters',
  'reason.climate.mildCoastal':
    'Temperate coastal climate with refreshing ocean breezes',
  'reason.religion.secular':
    'Secular society with freedom from religious pressure',
  'reason.religion.tradition':
    'Rich cultural traditions and festivals with low religious enforcement',
  'reason.religion.prominent':
    'Active spiritual community with accessible religious facilities',
  'reason.openness.cosmopolitan':
    'Cosmopolitan society with high English fluency and welcoming integration',
  'reason.openness.reserved':
    'Authentic local immersion where living like a local takes priority over expat infrastructure',
  'reason.fabric.woven5':
    'Close-knit, community-woven social fabric with spontaneous hospitality',
  'reason.fabric.woven4':
    'Warm, approachable social environment with easy neighborly connections',
  'reason.fabric.balanced3':
    'Balanced social fabric with polite situational warmth and respected boundaries',
  'reason.fabric.private1':
    'Privacy-first culture where personal space and quiet boundaries are respected',
  'reason.fabric.private2':
    'Reserved and courteous social culture without intrusive personal questioning',
  'reason.density.bustling':
    'Bustling, dense urban dynamism and youthful street life',
  'reason.density.spacious':
    'Peaceful, uncrowded landscapes with plenty of breathing room',
  'reason.career.nomadRemote':
    'An official remote-work visa route exists; eligibility still depends on your circumstances',
  'reason.career.nomadLimited':
    'Remote-work routes exist but carry real restrictions; check income and stay-length requirements',
  'reason.career.corporate':
    'Major international corporate hub with high-wage career prospects',
  'reason.priority.safety': 'World-leading personal safety (Safety: {value})',
  'reason.priority.foodie':
    'Celebrated culinary traditions and renowned food culture',
  'reason.priority.wlb':
    'Superb work-life balance and protected employee leisure ({value})',
  'reason.priority.nature':
    'Spectacular immediate access to mountains, coastlines, and national parks',
  'reason.priority.warmth':
    'Close-knit community fabric where neighbors become friends',
  'reason.visa.available':
    'An official route exists for this relocation path; eligibility still depends on your circumstances',
  'reason.visa.limited':
    'A restricted route exists for some applicants; check passport, age, income, and sponsor requirements',
  'reason.visa.passportClosed':
    'The official working-holiday partner list does not include this passport; check the current list on the official page',
  'reason.visa.tooOld':
    'This age band is above the scheme’s stated age cap; confirm the current limits on the official page',
  'reason.visa.underAge':
    'This age band is below the scheme’s stated minimum age; confirm the current limits on the official page',
  'reason.visa.incomeShort':
    'This income band is below the route’s stated floor on official guidance; thresholds change, so confirm the current figure',
  'reason.visa.closed':
    'This entry route is closed or unavailable on official guidance',
  'reason.visa.noPrAccrual':
    'This remote-work visa does not count toward permanent residence; plan a switch to a residence permit if settling long-term',
  'reason.visa.prClear':
    'Transparent permanent-residence pathway with clear timelines or points rules',
  'reason.visa.prSelective':
    'Permanent residence is selective, quota-capped, or opaque; do not assume automatic eligibility',
  'reason.visa.noDualCitizenship':
    'Naturalization requires renouncing your prior citizenship under local law',
  'reason.visa.restrictedDualCitizenship':
    'Dual citizenship is generally restricted, with only narrow legal exceptions',
  'reason.visa.languageGate':
    'PR or citizenship requires a higher local-language exam than your stated comfort band',
  'reason.visa.spouseOpen':
    'Accompanying spouses of qualifying skilled workers generally receive open work rights',
  'reason.visa.spouseConditional':
    'Accompanying spouses face separate permits, part-time caps, or conditions to work locally',
  'reason.visa.spouseClosed':
    'The main route generally bars dependents or forbids accompanying partners from working locally',

  // Quiz evidence labels (quotes pulled from the country profile)
  'evidence.costOfLiving': 'Cost of living',
  'evidence.eveningRhythm': 'Evening rhythm',
  'evidence.people': 'People',
  'evidence.workday': 'Workday',

  // Quiz comparison / trade-off sentences
  'tradeoff.similarCost': 'Similar cost tiers',
  'tradeoff.costTier': '{low} is in a lower cost tier; {high} costs more',
  'tradeoff.bothTransit': 'Both have {transit}',
  'tradeoff.transitPair': '{a}: {transitA}; {b}: {transitB}',

  // Quiz fit panel (dossier card comparing a country against the saved quiz)
  'fit.title': 'Fit vs. your quiz answers',
  'fit.subtitle': '{score}/{max} pts across {count} scored criteria',
  'fit.conflictsTitle': 'Fails your dealbreakers',
  'fit.breakdownTitle': 'Score breakdown',
  'fit.visaSectionTitle': 'Visa & settlement for your answers',
  'fit.visaJumpLink': 'See full visa details below ↓',
  'fit.clear': 'Clear saved answers',
  'fit.clearedToast': 'Saved quiz answers cleared.',
  'fit.conflict.continent': 'Outside the continents you selected.',
  'fit.conflict.timezone': 'Timezone overlap does not match your answer.',
  'fit.conflict.budget': 'Above your budget ceiling.',
  'fit.conflict.transit': 'Car-dependent, but you require car-free living.',
  'fit.conflict.safety': 'Safety score below your world-class threshold.',
  'fit.dim.budget': 'Budget',
  'fit.dim.rights': 'Social rights',
  'fit.dim.transit': 'Transit',
  'fit.dim.convenience': 'Daily convenience',
  'fit.dim.weekend': 'Weekend rhythm',
  'fit.dim.climate': 'Climate',
  'fit.dim.weather': 'Weather bands',
  'fit.dim.religion': 'Religion',
  'fit.dim.openness': 'Expat openness',
  'fit.dim.fabric': 'Social fabric',
  'fit.dim.density': 'Density & pace',
  'fit.dim.career': 'Career market',
  'fit.dim.priority': 'Top priority',
  'fit.dim.baseline': 'Foreigner-friendliness',
  'fit.dim.visa': 'Visa route',
  'fit.dim.settlement': 'Long-term settlement',
  'fit.dim.visaLanguage': 'Visa language exam',
  'fit.dim.partnerWork': 'Partner work rights',
  'fit.dim.studyBudget': 'Study budget',
  'fit.dim.studyLanguage': 'Study language',
  'fit.dim.studyEntry': 'High-school entry',
  'fit.dim.studyStay': 'Post-study stay',
  'fit.dim.language': 'Language',
  'fit.dim.healthcare': 'Healthcare',
  'fit.dim.tax': 'Tax profile',
  'fit.dim.environment': 'Environment',
  'fit.env.flagged': 'Flagged: {items}',
  'fit.climate.actual': 'Actual climate: {climate}',
  'fit.visa.missing': 'No sourced route for: {items}',
  'fit.visa.flag.passport': 'Closed to your passport: {items}',
  'fit.visa.flag.age': 'Age outside the scheme limits: {items}',
  'fit.visa.flag.income': 'Income below the route floor: {items}',
  'fit.visa.flag.closed': 'No visa route available: {items}',
  'fit.visa.flag.noPrAccrual': 'Does not count toward permanent residence: {items}',
  'fit.visa.flag.prSelective': 'Permanent residence is selective or quota-capped',
  'fit.visa.flag.noDualCitizenship': 'Must renounce prior citizenship to naturalize',
  'fit.visa.flag.restrictedDualCitizenship': 'Dual citizenship is restricted to narrow exceptions',
  'fit.visa.flag.languageGate': 'Requires a higher local-language exam than selected',
  'fit.visa.flag.spouseConditional': 'Partner work rights require conditions or a separate permit',
  'fit.visa.flag.spouseClosed': 'Main route bars dependents or partner local work',
  'fit.visa.generalDifficulty': 'general difficulty: {difficulty}',
  'fit.visa.remote': 'Remote-work visa',
  'fit.visa.mobility': 'Working holiday visa',
  'fit.visa.sponsored': 'Employer-sponsored job',
  'fit.visa.unsponsored': 'Job-seeker / talent visa',
  'fit.visa.postgradBridge': 'Stay to work after studying',
  'fit.visa.vocational': 'Paid vocational / skilled trade',
  'fit.visa.workingHoliday': 'Working holiday',
  'fit.visa.labelResidency': 'Residency status',
  'fit.visa.residencyNote':
    'You already hold residency or citizenship, so visa routes are not scored.',
  'fit.visa.route.available': 'Official route available for your selection.',
  'fit.visa.route.availableWithFloor':
    'Official route available (~{amount}/mo minimum income or salary).',
  'fit.visa.route.limited':
    'Available, but restricted by quotas, narrow eligibility, or strict rules.',
  'fit.visa.route.limitedWithFloor':
    'Available with strict rules or quotas (~{amount}/mo floor).',
  'fit.visa.route.postgradAvailable':
    'Offers ~{months} months of post-study stay to look for work.',
  'fit.visa.route.postgradLimited':
    'Post-study stay exists (~{months} months) with restrictions.',
  'fit.visa.route.noPr':
    'Available, but time on this visa does not count directly toward PR.',
  'fit.visa.route.noPrWithFloor':
    'Available (~{amount}/mo floor), but time on this visa does not count toward PR.',
  'fit.visa.route.incomeShort':
    'Requires ~{amount}/mo income, higher than your selected band.',
  'fit.visa.route.whPassportOpen':
    'Open to {passport} passport holders (quotas and eligibility rules apply).',
  'fit.visa.route.whPassportClosed':
    'Not open to {passport} passport holders.',
  'fit.visa.route.whTooOld':
    'Open to {passport} passports, but capped at age {max} (below your age band).',
  'fit.visa.route.whTooYoung':
    'Open to {passport} passports, but requires age {min}+.',
  'fit.visa.route.whLimited':
    'Only open to select partner nationalities with age limits.',
  'fit.visa.route.closed': 'Not offered in this country.',
  'fit.visa.route.unknown': 'Not yet confirmed on official guidance.',
  'fit.visa.route.fallbackDifficulty':
    'No route-specific data yet (general visa difficulty: {difficulty}).',
  'fit.visa.labelSettlement': 'Long-term settlement',
  'fit.visa.settle.closed':
    'No standard pathway to permanent residence or citizenship for foreign workers.',
  'fit.visa.settle.prClearYears':
    'Clear permanent-residence pathway after ~{years} years.',
  'fit.visa.settle.prClearLongYears':
    'Clear permanent-residence pathway, though it takes ~{years} years.',
  'fit.visa.settle.prClearFast':
    'Clear permanent-residence pathway after ~{years} years (~{fast} years fast-track).',
  'fit.visa.settle.prClearDirect':
    'Clear permanent-residence pathway via points or qualifying skilled routes.',
  'fit.visa.settle.prSelective':
    'Permanent residence is highly selective or quota-capped with no automatic timeline.',
  'fit.visa.settle.prSelectiveYears':
    'Permanent residence (~{years} years) is highly selective or quota-capped.',
  'fit.visa.settle.prOkButNoDualYears':
    'You can get PR (~{years} years) and keep your passport, though naturalizing requires renouncing prior citizenship.',
  'fit.visa.settle.prOkButNoDualFast':
    'You can get PR (~{years} years, ~{fast} yr fast-track) and keep your passport, though naturalizing requires renouncing prior citizenship.',
  'fit.visa.settle.noDual':
    'Naturalization requires renouncing your prior citizenship.',
  'fit.visa.settle.noDualYears':
    'Naturalization (~{years} years) requires renouncing your prior citizenship.',
  'fit.visa.settle.restrictedDual':
    'Dual citizenship is restricted to narrow legal exceptions.',
  'fit.visa.settle.restrictedDualYears':
    'Naturalization takes ~{years} years, with dual citizenship restricted to narrow exceptions.',
  'fit.visa.settle.selectiveDualAllowedYears':
    'PR is selective or quota-capped; naturalization takes ~{years} years and allows dual citizenship.',
  'fit.visa.settle.selectiveGeneral':
    'Permanent residence and naturalization are highly selective or quota-capped.',
  'fit.visa.settle.citDualOk':
    'Offers a naturalization pathway and allows dual citizenship.',
  'fit.visa.settle.citDualOkYears':
    'Naturalization after ~{years} years, with dual citizenship allowed.',
  'fit.visa.settle.citDualLongYears':
    'Allows dual citizenship, though naturalization takes ~{years} years.',
  'fit.visa.settle.citRenounceOk':
    'Naturalization pathway available (requires renouncing prior citizenship).',
  'fit.visa.settle.citRenounceOkYears':
    'Naturalization after ~{years} years (requires renouncing prior citizenship, as you accepted).',
  'fit.visa.settle.citRenounceLongYears':
    'Long naturalization timeline (~{years} years) and requires renouncing prior citizenship.',
  'fit.visa.settle.dualUnknown':
    'Dual-citizenship rules are not yet confirmed.',
  'fit.visa.settle.citYearsGeneric':
    'Naturalization takes ~{years} years of residence.',
  'fit.visa.settle.unknown':
    'Long-term settlement rules are not yet confirmed.',
  'fit.visa.labelLanguage': 'Settlement language',
  'fit.visa.lang.none':
    'No formal local-language exam certificate required for this settlement stage.',
  'fit.visa.lang.needBasicForEn':
    'Requires a basic {level} local-language exam (you selected English only).',
  'fit.visa.lang.needHighForEn':
    'Requires {level} local language for PR/citizenship (you selected English only).',
  'fit.visa.lang.fitsBasic':
    'Requires {level}, within the basic A1–A2 level you are comfortable learning.',
  'fit.visa.lang.needHighForBasic':
    'Requires {level} local language, above the A1–A2 level you selected.',
  'fit.visa.lang.fitsIntermediate':
    'Requires {level}, within the B1–B2 level you are willing to study.',
  'fit.visa.lang.needC1':
    'Requires C1 proficiency, above your selected B1–B2 level.',
  'fit.visa.labelPartner': 'Partner work rights',
  'fit.visa.partner.open':
    'Accompanying partners generally receive open work rights.',
  'fit.visa.partner.conditional':
    'Accompanying partners need a separate work permit or must meet conditions to work.',
  'fit.visa.partner.closed':
    'Main routes generally bar dependents or do not allow accompanying partners to work.',
  'fit.priority.safety': 'Safety (Your top priority)',
  'fit.priority.foodie': 'Food scene (Your top priority)',
  'fit.priority.wlb': 'Work-life balance (Your top priority)',
  'fit.priority.nature': 'Nature access (Your top priority)',
  'fit.priority.warmth': 'Community warmth (Your top priority)',

  // Dossier (country panel content)
  'badge.transit.walkableRail': 'Walkable Towns & Rail',
  'badge.transit.motorbikeActive': 'Scooters & Active Street',
  'badge.transit.carDependent': 'Car-Dependent Highways',
  'badge.transit.default': 'Mixed Urban Transit',
  'badge.convenience.max': '24/7 Delivery & Convenience',
  'badge.convenience.high': 'High Convenience Services',
  'badge.convenience.standard': 'Standard Balanced Services',
  'badge.convenience.low': 'High-Wage DIY & Self-Reliance',
  'badge.rights.tier5': 'Full Legal Protection',
  'badge.rights.tier4': 'Strong Protections',
  'badge.rights.tier3': 'Partial & Uneven',
  'badge.rights.tier2': 'Heavily Restricted',
  'badge.rights.tier1': 'Severely Restricted',
  'badge.climate.tropical': 'Tropical Warmth & Sun',
  'badge.climate.warmSun': 'Sunny Warm Climate',
  'badge.climate.fourSeasons': 'Distinct Four Seasons',
  'badge.climate.coldWinter': 'Crisp Sub-Zero Winters',
  'badge.climate.mildCoastal': 'Temperate Coastal Air',
  'badge.climate.default': 'Temperate Climate',
  'badge.weekend.vibrant': '7-Day Vibrant / Open Sundays',
  'badge.weekend.quiet': 'Sacred Sunday Rest (Stores Shut)',
  'badge.weekend.default': 'Standard Weekend Rhythm',
  'dossier.notSourced': 'Not sourced',
  'dossier.scorecardTitle': 'Lifestyle & Living Factor Scorecard',
  'dossier.scorecardNote': 'Real-World Rhythms',
  'dossier.mobility': 'Mobility',
  'dossier.dailyConvenience': 'Daily Convenience',
  'dossier.climateReality': 'Climate Reality',
  'dossier.weekendSunday': 'Weekend & Sunday',
  'dossier.socialRights': 'Social Rights & Safety',
  'dossier.rights.lgbtq': 'LGBTQ+ Rights',
  'dossier.rights.gender': 'Gender Equality',
  'dossier.rights.expression': 'Freedom of Expression',
  'dossier.rights.religious': 'Religious Freedom',
  'dossier.rights.racialEthnic': 'Racial & Ethnic Equality',
  'dossier.rights.reproductive': 'Reproductive Rights',
  'dossier.rightsDisclaimer':
    'Tiering reflects legal status and major rights indices; not legal advice.',
  'dossier.rightsOverall': 'Overall',
  'dossier.practicalTitle': 'Practical relocation factors',
  'dossier.checked': 'Checked {date}',
  'dossier.dataNeedsSourcing': 'Data needs sourcing',
  'dossier.practicalDisclaimer':
    'Country-level screening information only. Eligibility, costs, services, and environmental conditions can vary by person and location; confirm details for your situation and destination.',
  'dossier.visaRoutes': 'Visa routes',
  'dossier.healthcare': 'Healthcare',
  'dossier.englishIndependence': 'English independence',
  'dossier.tapWater': 'Tap water',
  'dossier.airQuality': 'Air quality',
  'dossier.naturalHazards': 'Natural hazards',
  'dossier.taxProfile': 'Tax profile',
  'dossier.sourceN': 'Source {n}',
  'dossier.realityCheckTitle': 'The Reality Check & Trade-offs:',
  'dossier.realityCheckFallback':
    'Paperwork, language adjustments, and regional cultural customs require patience and local learning.',
  'dossier.upsidesTitle': 'The Upsides',
  'dossier.downsidesTitle': 'The Downsides',
  'dossier.workdayTitle': 'What a Typical Workday is Like',
  'dossier.eveningTitle': 'What a Typical Evening is Like',
  'dossier.cultureTitle': 'The Culture',
  'dossier.peopleTitle': 'The People & Social Vibe',
  'dossier.socialFabricLabel': 'Social Fabric:',
  'dossier.costOfLivingTitle': 'Cost of Living Breakdown',
  'dossier.learnMore': 'Learn more about {name}',
  'dossier.onWikipedia': '{name} on Wikipedia',
  'dossier.readFullGuide': 'Read the full country guide',

  // Study abroad profile card (docs/plan-study-abroad-high-school.md Phase 3)
  'study.cardTitle': 'Study abroad',
  'study.readBlogCta': 'Read the full {name} study guide (in Vietnamese)',
  'study.metricCost': 'Total cost per year',
  'study.metricProof': 'Year-1 proof of funds',
  'study.metricWork': 'Part-time work',
  'study.metricStay': 'Stay after studying',
  'study.perYear': '{range} per year',
  'study.amount': '{range}',
  'study.hoursPerWeek': 'Up to {n} h/week',
  'study.noWork': 'Not allowed',
  'study.months': '{n} months',
  'study.noStay': 'No open permit',
  'study.unknown': 'Not confirmed',
  'study.afterGradLink': 'After graduation: visa and settlement ↓',
  'study.row.entry': 'Entry from high school',
  'study.row.english': 'English-taught programs',
  'study.row.scholarships': 'Scholarships',
  'study.row.vocational': 'Vocational / paid training',
  'study.entry.direct': 'Direct',
  'study.entry.prep-year': 'Prep year first',
  'study.entry.one-year-vn-uni': '1 year of Vietnamese uni first',
  'study.entry.language-bridge': 'Language school first',
  'study.entry.mixed': 'Depends on school',
  'study.entry.unknown': 'Unknown',
  'study.english.wide': 'Wide choice',
  'study.english.limited': 'Limited',
  'study.english.rare': 'Rare',
  'study.english.unknown': 'Unknown',
  'study.scholarship.available': 'Available',
  'study.scholarship.competitive': 'Competitive',
  'study.scholarship.limited': 'Very few',
  'study.scholarship.unknown': 'Unknown',
  'study.vocational.available': 'Available',
  'study.vocational.limited': 'Limited',
  'study.vocational.closed': 'Not open',
  'study.vocational.unknown': 'Unknown',

  // Visa & Settlement profile card (docs/plan-visa-profiles-and-quiz.md Phase 3)
  'visa.cardTitle': 'Visa and settlement',
  'visa.readBlogCta': 'Read the full {name} visa guide (in Vietnamese)',
  'visa.route.sponsored': 'Employer-sponsored job',
  'visa.route.unsponsored': 'Job-seeker / talent visa',
  'visa.route.remote': 'Remote work',
  'visa.route.postgradBridge': 'Stay to work after studying',
  'visa.route.vocational': 'Paid vocational / skilled trade',
  'visa.route.workingHoliday': 'Working holiday',
  'visa.status.available': 'Yes',
  'visa.status.limited': 'Yes (restricted)',
  'visa.status.closed': 'No',
  'visa.status.unknown': 'Unknown',
  'visa.metricPr': 'Permanent residence',
  'visa.metricCitizenship': 'Citizenship',
  'visa.metricDual': 'Dual citizenship',
  'visa.metricLanguageSpouse': 'Language and partner',
  'visa.years': '{n} yrs',
  'visa.fastTrack': '{n} yrs fast-track',
  'visa.prSelective': 'Selective / quota-capped',
  'visa.prClosed': 'No direct path',
  'visa.prUnknown': 'Not confirmed',
  'visa.dual.allowed': 'Can keep old passport',
  'visa.dual.restricted': 'Restricted, few exceptions',
  'visa.dual.not-allowed': 'Must renounce old passport',
  'visa.dual.unknown': 'Unknown',
  'visa.langNone': 'No exam needed',
  'visa.spouse.open': 'Partner can work freely',
  'visa.spouse.conditional': 'Partner work conditional',
  'visa.spouse.no-work-or-no-dependents': 'No dependents / no work',
  'visa.spouse.unknown': 'Partner work rights unknown',
  'visa.apostille.accepted': 'Apostille accepted',
  'visa.apostille.objected': 'VN Apostille objected',
  'visa.apostille.non-member': 'Consular legalization',

  // Search
  'search.noResults': 'No matching country found',

  // Map
  'map.loading': 'Loading World Atlas...',
  'map.loadError': 'Unable to load map geometry. Please check your connection.',
  'map.legendAriaLabel': 'Quiz match map legend',
  'map.legendTitle': 'Your country matches',
  'map.legendTop5': 'Top 5 matches',
  'map.legend80': '80%+ matches',
  'map.legendNeutral': 'Neutral / filtered',
  'map.tooltipFallback': 'Country Name',

  // App-level toasts and fallbacks
  'app.unknownTerritory': 'Unknown Territory',
  'app.toast.zooming': 'Zooming into {name}...',
  'app.toast.showingProfile': 'Showing profile for {name}',

  // Author modal + attribution pill
  'author.activeProjectTitle': 'Active Project',
  'author.byPrefix': 'By',
  'author.viewProfileTitle': 'View Author Profile',
  'author.website': 'Website',
  'author.websiteTitle': 'Visit Personal Website (nghihua.io.vn)',
  'author.contact': 'Contact',
  'author.emailTitle': 'Send Email (huanhatgianghi@gmail.com)',
  'author.modalTitle': 'About the Creator',
  'author.modalSubtitle': 'Author & Project Details',
  'author.closeTitle': 'Close',
  'author.close': 'Close',
  'author.emailLabel': 'Email',
  'author.copyEmailTitle': 'Copy email address',
  'author.copy': 'Copy',
  'author.openMailTitle': 'Open Mail Client',
  'author.feedbackHeading': 'Have feedback or suggestions?',
  'author.feedbackBody':
    'Whether you want to suggest new destination features, update cost-of-living metrics, or share your own relocation story, your input is always welcome!',
  'author.copiedToast': 'Email address copied to clipboard!',
  'author.emailFallbackToast': 'Email: {email}',

  // Toast default placeholder (overwritten by JS before display)
  'toast.default': 'Notification',

  // Country guide pages (docs/seo-plan.md Phase 1)
  'guide.docTitle':
    'Living in {name}: costs, work-life & honest pros and cons — Tui đi đâu',
  'guide.backToMap': 'Interactive map',
  'guide.allCountries': 'All country guides',
  'guide.indexTitle': 'Country Guides',
  'guide.indexSubtitle':
    'Living costs, work-life balance, and honest pros and cons for {count} destinations — the same dossiers the app uses.',
  'guide.climateTitle': 'Climate',
  'guide.neighbors': 'More countries in {region}',
  'guide.exploreOnMap': 'Explore {name} on the interactive map',
  'guide.ctaBody':
    'Compare {name} against every other destination on the map, or take the quiz to see how well it fits your lifestyle.',
  'guide.faqTitle': 'Frequently asked questions',
  'guide.faqCostQ': 'How much does it cost to live in {name} per month?',
  'guide.faqCostA':
    "A modest single-person budget in {name} is estimated at {cost} per month.",
  'guide.faqSafetyQ': 'Is {name} safe for foreigners and solo expats?',
  'guide.faqSafetyA':
    "On this site's 10-point safety scale, {name} scores {safety}.",
  'guide.faqWlbQ': 'How is the work-life balance in {name}?',
  'guide.faqWlbA': '{name} scores {wlb} out of 10 for work-life balance.',
  'guide.faqVisaQ': 'What are the main visa and settlement options in {name}?',

  // Blog (docs/seo-plan.md Phase 2)
  'blog.indexTitle': 'Blog',
  'blog.indexSubtitle':
    'Short, practical notes on visas and common terms for young people thinking about moving abroad.',
  'blog.backToBlog': 'All posts',
  'blog.published': 'Published {date}',
  'blog.pageTitle': 'Blog — Page {page}',
  'blog.paginationLabel': 'Blog pagination',
  'blog.prevPage': 'Previous',
  'blog.nextPage': 'Next',
  'blog.pageOf': 'Page {current} of {total}',
  'blog.searchLabel': 'Search blog posts',
  'blog.searchPlaceholder': 'Search by country, visa, or topic…',
  'blog.searchClear': 'Clear search',
  'blog.searchNoResults': 'No posts match “{query}”.',
  'blog.countryCardTitle': 'Living profile for {name}',
  'blog.countryCardBody': 'Compare living costs, safety, work-life balance, climate, and your quiz match.',
  'blog.countryCardGuideCta': 'View {name} profile',
  'blog.countryCardMapCta': 'Open on map',
  'blog.searchResultCountOne': '1 matching post',
  'blog.searchResultCount': '{count} matching posts',
  'blog.searchError': 'Could not load search index. Please try again.',

  // About page (docs/seo-plan.md Phase 2)
  'about.docTitle': 'About | Tui đi đâu',
  'about.title': 'About',
  'about.subtitle':
    'An interactive map and practical notes on 200 countries for anyone thinking about studying, working, or living abroad.',
  'about.projectTitle': 'What Tui đi đâu is',
  'about.projectBody':
    'Tui đi đâu brings together a world map, a lifestyle quiz, dossiers for 200 countries, and visa guides in one place. The goal is simple: give you a clear, realistic picture before you invest time and money into choosing a new country.',
  'about.methodTitle': 'Where the information comes from',
  'about.methodBody':
    'Living costs reflect a modest monthly budget for one person. Safety and work-life scores are simple reference scales created by this site, not official rankings. Practical notes on English, air quality, hazards, tap water, and visa routes draw from public sources including EF EPI, IQAir, ThinkHazard, CDC, and official immigration websites. When something cannot be verified, the page says so directly instead of guessing.',
  'about.authorTitle': 'Who builds this',
  'about.authorBio':
    'Nghi Hua builds and updates Tui đi đâu, from the map and quiz to the country dossiers and visa posts.',
  'about.contactTitle': 'Contact',

  // Landing / home page
  'home.docTitle': 'Tui đi đâu | Living map, quiz & visa notes',
  'home.docDescription':
    'Take a 2-minute relocation quiz, explore an interactive map of 200 countries, and compare solo living costs, climate, safety, and sourced visa routes.',
  'home.navLabel': 'Main navigation',
  'home.navQuizCta': 'Take quiz',
  'home.navMap': 'Map',
  'home.heroTitle': 'Thinking of moving abroad, not sure where?',
  'home.heroBody':
    'I put a quick quiz, a map of 200 countries, and short visa notes in one place so you can get your bearings before deciding.',
  'home.heroQuizCta': 'Take the quiz (about 2 min)',
  'home.heroMapCta': 'Open the map',
  'home.quizShortcutNote':
    'Only here for the quiz? Click the button above to jump straight in, no account needed.',
  'home.previewLabel': 'Preview a profile',
  'home.previewRealityCheck': 'Reality check',
  'home.previewReadGuide': 'Read full {name} guide',
  'home.previewOpenMap': 'Open on map',
  'home.pathsTitle': 'Three parts on this site',
  'home.pathQuizTitle': '1. The quiz',
  'home.pathQuizBody':
    'Pick your budget, climate, safety, and visa needs to see your closest matches.',
  'home.pathQuizAction': 'Take the quiz',
  'home.pathMapTitle': '2. Interactive map',
  'home.pathMapBody':
    'Click any country to check solo living costs, weather, and practical notes.',
  'home.pathMapAction': 'Open the map',
  'home.pathGuidesTitle': '3. Country profiles',
  'home.pathGuidesBody': '{count} separate pages spelling out the upsides and trade-offs.',
  'home.pathGuidesAction': 'Browse all countries',
  'home.honestTitle': 'Where does the data come from?',
  'home.honestBody':
    'Living costs reflect a modest monthly solo budget. English access, air quality, hazards, tap water, and visa routes draw from public sources (EF EPI, IQAir, ThinkHazard, CDC, and official immigration pages). Anything unverified is marked unknown.',
  'home.featuredTitle': 'Three popular profiles',
  'home.featuredAll': 'See all {count} countries',
  'home.blogTitle': 'Recent guides',
  'home.blogAll': 'See all posts',
  'home.closingTitle': 'Short version if you skipped ahead',
  'home.closingBody':
    'Not sure where you fit? Take the 2-minute quiz first. Already have a few countries in mind? Open the map to compare costs and trade-offs.',
  'home.closingQuizCta': 'Take the quiz',
  'home.closingMapCta': 'Open the map',
  'home.footerHome': 'Home',
  'home.footerPrivacy': 'Privacy Policy',
  'home.footerTerms': 'Terms of Service',
} as const;

export type UIStrings = typeof en;
export type UIKey = keyof UIStrings;
