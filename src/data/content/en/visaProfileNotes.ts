import type { VisaSettlementLocalizedNotes } from '../../countries';

/**
 * English display summaries for VISA_PROFILES (src/data/visaProfiles.ts).
 */
export const VISA_PROFILE_NOTES_EN: Record<string, VisaSettlementLocalizedNotes> = {
  "Albania": {
    "headline": "Outside the EU and Schengen, with remote worker permits counting toward 5-year PR (no language test), 7-year citizenship, and dual nationality.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Unique Permit (Leje Unike) filed via e-Albania; 2026 gross minimum wage is 50,000 ALL/month (~$597 USD) and counts toward 5-year PR.",
      "unsponsored": "Foreigners can register a Person Fizik sole proprietorship (0% income tax up to 14M ALL/year through 2029) or hold ≥50% real estate ownership for a renewable 1-year permit.",
      "remote": "Digital Mobile Worker Unique Permit (Art. 68) grants an initial 1-year renewable stay for remote workers with foreign contracts; official baseline is 32,000 ALL/month or 300,000 ALL/year deposit and counts toward PR.",
      "postgradBridge": "Students may work part-time after year one, with an EU-aligned post-study stay (typically 9 months) to seek work and switch to a Unique Permit."
    },
    "settlementNote": "Permanent residence (Type C) opens after 5 consecutive years of lawful stay with no language test under Law No. 79/2021. Naturalization requires 7 years of continuous stay, a basic Albanian language test, and allows dual citizenship.",
    "spouseNote": "Sponsors holding a ≥1-year permit can reunite spouses without a multi-year wait, but spouses generally need separate work authorization or a Unique Permit to take local employment."
  },
  "Algeria": {
    "headline": "No Digital Nomad or Working Holiday visa. Work requires employer sponsorship; both the 10-year resident card and citizenship require 7 years of residence.",
    "routeNotes": {
      "sponsored": "Permis de travail (Law 81-10) requires a labor-market test proving no qualified Algerian is available. Valid up to 2 years, renewable, and counts toward PR.",
      "unsponsored": "Investment Law 22-18 removed the 51/49 cap in non-strategic sectors, allowing 100% foreign company ownership. No standalone remote-work or job-seeker visa exists."
    },
    "settlementNote": "After 7 years of continuous legal residence, foreigners may apply for a 10-year resident card (Law 08-11) or naturalization (Art. 10, decree and assimilation check); dual citizenship is allowed.",
    "spouseNote": "A family residence card authorizes stay only. To take salaried local employment, a spouse must obtain their own employer-sponsored work permit."
  },
  "Andorra": {
    "headline": "Outside the EU/Schengen with tight quotas, a €50,000 non-refundable fee for founders or passive stays, and 20 years to citizenship.",
    "routeNotes": {
      "sponsored": "Local employment requires staying at least 183 days/year, paying CASS insurance, and clearing government quota rounds.",
      "unsponsored": "Opening a company requires over 34% ownership plus a €50,000 AFA fee; passive residency takes €1,000,000 (€400,000 in housing funds) plus €50,000.",
      "remote": "The D.3 Digital Nomad visa waives the €50,000 fee and needs 90 days/year, but has tight quotas, Ministry approval, and €4,706/month income (300% minimum wage).",
      "workingHoliday": "Andorra only runs Youth Mobility with select partner countries and has no Working Holiday for Vietnamese citizens."
    },
    "settlementNote": "Renewals step through 1+2+2+3 years (5 years for Spanish, French, or Portuguese citizens) to reach a 10-year card with A1 Catalan. Citizenship takes 20 continuous years (10 if educated locally or born to 10-year resident parents), a Catalan exam, and renouncing prior nationality.",
    "spouseNote": "Spouses of active residents (usually applying after 3 months) can work if their contract fits the quota; passive-residency dependents cannot take local paid work."
  },
  "Antigua and Barbuda": {
    "headline": "No active digital nomad visa after NDR closed in Nov 2025; 4-year work-based PR, 7-year naturalization, or direct CIP from $230,000, dual citizenship allowed.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Work Permit via the Ministry of Labour requires a labour market test, annual renewal, and counts toward 4-year PR.",
      "unsponsored": "CIP grants direct citizenship from $230,000 (NDF), $260,000 (UWI, family of 6+), or $300,000 (real estate held 5 years), plus government and due-diligence fees."
    },
    "settlementNote": "Four continuous years of lawful stay qualify for a renewable 3-year Resident Permit; naturalization follows a 7-year frame (5 of 7 years) with dual citizenship allowed.",
    "spouseNote": "Dependents of work permit holders do not receive automatic work rights and must obtain their own employer-sponsored Work Permit to work locally."
  },
  "Argentina": {
    "headline": "Fast settlement with 3-year PR, 2-year citizenship, and dual nationality, though DNU 366/2025 resets the 2-year clock if you leave even once.",
    "routeNotes": {
      "sponsored": "Trabajador Migrante requires a contract with an ARCA- and RENURE-registered sponsor; renewable 1-year permit counting toward 3-year PR.",
      "unsponsored": "Rentista needs foreign passive income of ~2,032,000 ARS/month (~$1,228 USD) remitted via banks and counts toward PR.",
      "remote": "Digital Nomad stay is capped at 180+180 days, issues no DNI or PR credit, and only covers visa-exempt tourist nationalities.",
      "postgradBridge": "Student residency allows legal work (Art. 51) and counts toward 3-year PR, though there is no separate post-study job-seeker visa.",
      "workingHoliday": "Argentina runs Working Holiday deals with Australia, New Zealand, France, Germany, South Korea, and others, not Vietnam."
    },
    "settlementNote": "Non-Mercosur nationals qualify for PR after 3 years of temporary residency (over 50% presence) with no Spanish exam. Citizenship takes 2 continuous legal years and allows dual nationality, though under DNU 366/2025 leaving Argentina resets the administrative clock.",
    "spouseNote": "Legally married spouses or registered partners get family residency and can work freely starting from the initial precaria certificate."
  },
  "Armenia": {
    "headline": "No standalone digital nomad or working holiday visa; since Nov 2026 Armenia abolished new 10-year special residency and moved filings to mcs-permits.am.",
    "routeNotes": {
      "sponsored": "Employers file on mcs-permits.am (replacing workpermit.am from Nov 2026). Annual quotas may apply; the 1-year temporary residence fee is 150,000 AMD.",
      "unsponsored": "Business TRP via LLC (AMD 2M charter capital) or Individual Entrepreneur (AMD 1M threshold). New 10-year special residency permits ended Nov 2026.",
      "remote": "No standalone digital nomad visa. Remote IT contractors register an Individual Entrepreneur under the 1% turnover tax (up to AMD 115M) and apply for TRP."
    },
    "settlementNote": "5-year PR (250,000 AMD) after 3 years of legal stay, no PR language test; citizenship at 3 years with Constitution test and basic Armenian, dual allowed.",
    "spouseNote": "Spouses get a 1-year family TRP. Work-permit exempt if sponsoring a PR holder; spouses of standard temporary workers need their own work permit."
  },
  "Australia": {
    "headline": "Australia still offers the 462 Working Holiday, post-study 485, and points-tested PR for young applicants, though 2026–2027 raised age, English, and pay floors.",
    "routeNotes": {
      "sponsored": "The 2026–2027 Skills in Demand (482) employer-sponsored visa requires at least 79,423 AUD/year gross for Core Skills or 146,576 AUD/year for Specialist Skills.",
      "unsponsored": "Points-tested 189/190 direct PR (or 5-year regional 491 to 191) sets a 65 EOI floor, under-45 age limit, and IELTS 6.0 each band, though actual invites run much higher.",
      "postgradBridge": "Student visa 500 requires 29,710 AUD/year living funds; graduates ≤35 with IELTS 6.5 get 485 stays of 18 months (diploma/trade), 2 years (bachelor/coursework master’s), or 3 years (research/PhD).",
      "workingHoliday": "Subclass 462 awards 1,500 spots/year via ballot to Vietnamese citizens aged 18–30 with a degree/diploma or 2 years of uni, IELTS 4.5 (PTE 30), and ~5,000 AUD."
    },
    "settlementNote": "189/190 grants direct PR through competitive SkillSelect rounds, while 491 transitions to 191 once regional time and income targets are met. Citizenship takes 4 lawful years (at least 12 months on PR) and allows dual nationality.",
    "spouseNote": "Spouses or legal partners included on 485, 482, or 189/190/491 visas get full work rights with no employer or occupation restrictions."
  },
  "Austria": {
    "headline": "Austria offers low public tuition and a clear points-based Red-White-Red Card, but eventually requires German, restricts dual citizenship, and rejects Vietnamese Apostilles.",
    "routeNotes": {
      "sponsored": "The Red-White-Red Card needs 55/90 points and 3,465 EUR/month gross (shortage jobs follow sector pay and skip AMS checks); 2026 EU Blue Card starts at 55,678 EUR/year.",
      "unsponsored": "Very highly qualified workers scoring 70/100 get a 6-month job-seeker visa (no side work), alongside a self-employed route for businesses bringing economic value.",
      "postgradBridge": "Public tuition is ~726.72 EUR/semester; 2026 proof of funds is 8,671 EUR/year (under 24) or 15,701 EUR/year (24+), with up to 12 months post-study to job-hunt or launch.",
      "workingHoliday": "Austria runs Working Holiday agreements with select partners, not with Vietnam."
    },
    "settlementNote": "EU permanent residency takes 5 continuous years with steady income and B1 German. Citizenship takes 10 years (6 with strong integration and B2 German) and generally bans dual nationality.",
    "spouseNote": "Spouses of Red-White-Red Card or EU Blue Card holders get a Red-White-Red Card Plus, allowing free employment or self-employment without a separate work permit."
  },
  "Azerbaijan": {
    "headline": "ASAN e-Visa for Vietnam ($29); 2-year PR option on qualifying grounds, Apostille accepted, no remote-work visa or dual citizenship.",
    "routeNotes": {
      "sponsored": "Employers apply for a Work Permit and TRP via the State Migration Service after a local labor-market check. Typically issued for 1 year and renewable; qualifying roles count toward PR.",
      "unsponsored": "Capital-based TRP requires 100,000 AZN in real estate, bank deposit, or securities (~$58,824), or 500,000 AZN invested in the economy; PR raises the property/deposit floor to 200,000 AZN."
    },
    "settlementNote": "Two years of qualifying TRP leads to a 5-year renewable PR permit with an Azerbaijani language and law exam. Citizenship requires 5 years of PR; dual citizenship is not allowed.",
    "spouseNote": "Spouses may hold a dependent Family TRP (Art. 45.1.5) for residence only; working locally requires a separate employer-sponsored Work Permit."
  },
  "Bahamas": {
    "headline": "BEATS allows 1-year remote stays (up to 3 years) with no PR credit; work permits face >20 years to PR and naturalization bars dual citizenship.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Work Permit renews annually after a 3-day newspaper ad and Department of Labour vacancy certificate; general PR eligibility takes over 20 consecutive years.",
      "unsponsored": "Economic Permanent Residence requires at least $1,000,000 USD/BSD (since January 2025) in real estate or Central Bank Zero Coupon Bonds held for 10 years, subject to discretionary review.",
      "remote": "BEATS charges a $25 application fee plus $1,000/year ($500 per dependent), renewable up to 3 years, with foreign-income proof and medical insurance; it grants no PR credit."
    },
    "settlementNote": "General work-permit holders qualify to apply for PR only after more than 20 consecutive years (10 years for select roles like teachers and nurses) with no language exam. Naturalization requires 10 years of PR (6 years physical residence) and renouncing prior nationality.",
    "spouseNote": "Dependents of work-permit holders receive a Permit to Reside with no work rights and must obtain their own Work Permit; spouses of Bahamian citizens receive a Resident Spouse Permit with work rights."
  },
  "Bahrain": {
    "headline": "LMRA employer sponsorship offers 0% personal income tax; no digital nomad or working holiday visa. Long-term stay centers on the 10-year Golden Residency.",
    "routeNotes": {
      "sponsored": "Employer-sponsored via LMRA with 0% personal income tax and Bahrainization quotas; workers may transfer employers after 12 months with proper notice.",
      "unsponsored": "10-year renewable Golden Residency: BHD 2,000/mo avg basic salary (5 yrs), BHD 130,000 property (reduced from 200k), or BHD 4,000/mo retiree pension.",
      "postgradBridge": "Student residence prohibits work, with no post-study job-seeker visa or PR credit; graduates need an LMRA employer sponsor to transition to work."
    },
    "settlementNote": "No standard PR card beyond the 10-year renewable Golden Residency. Citizenship requires 25 years continuous stay, fluent Arabic, Royal decree, no dual status.",
    "spouseNote": "Family sponsorship needs BHD 400/mo SIO-registered salary; spouses need a separate LMRA work permit to work locally (including Golden Residency dependents)."
  },
  "Bangladesh": {
    "headline": "No standalone digital nomad or working holiday visa; work requires a BIDA E-Visa, while USD 75,000+ non-repatriable investment opens discretionary PR.",
    "routeNotes": {
      "sponsored": "BIDA E-Visa recommendation plus a 1-year work permit (up to 5 years total); employers must meet 5:1 commercial or 10:1–20:1 industrial local-to-foreign ratios.",
      "unsponsored": "Private Investor (PI) visa via BIDA; USD 75,000 non-repatriable investment is the baseline cited for PR review, and USD 500,000 for citizenship rules."
    },
    "settlementNote": "No standard PR from salaried work; PR requires USD 75,000+ non-repatriable investment. Citizenship is discretionary after 5 years; Vietnam is outside dual-nationality rules.",
    "spouseNote": "Dependent FE visa holders are barred from paid or unpaid work in Bangladesh; a working spouse needs their own employer-sponsored E-Visa and work permit."
  },
  "Barbados": {
    "headline": "Tax-free 12-month Welcome Stamp with zero PR credit; long-term settlement requires 5-year work-permit residency, citizenship takes 5/7 years, and dual nationality is allowed.",
    "routeNotes": {
      "sponsored": "Employer files Form C-1/C-2 (long-term, up to 3 years) or C-3 (short-term, up to 11 months); BDS $300 filing fee plus category grant fee. Long-term requires proving no qualified Barbadian/CARICOM candidate is available.",
      "unsponsored": "No general job-seeker visa. Special Entry Permit (SERP) targets high-net-worth investors ($5M net worth plus $2M local investment) or unencumbered property owners ($300,000+).",
      "remote": "Barbados Welcome Stamp grants 12 months (renewable) for remote workers earning $50,000 USD/yr (~$4,167/mo); $2,000 solo / $3,000 family fee, 0% Barbadian income tax, barred from local work, zero PR credit."
    },
    "settlementNote": "Immigrant Status (PR) requires 5 years of continuous legal residence (Welcome Stamp excluded). Naturalization requires 5 years out of the preceding 7 plus 12 months continuous stay prior, no formal language test, and allows dual citizenship.",
    "spouseNote": "Welcome Stamp dependents may reside and study locally but cannot work in Barbados. Work Permit dependents have no open work rights and must secure their own employer-sponsored work permit."
  },
  "Belarus": {
    "headline": "30-day visa-free entry for Vietnam (since Jan 2025); HTP work exemptions, 15,000 basic-unit investor PR, 5-year PR track, and no dual citizenship.",
    "routeNotes": {
      "sponsored": "Requires an employer-obtained special work permit after a labor-market check plus temporary residence via MVD; Hi-Tech Park residents are exempt from standard work permits.",
      "unsponsored": "Qualifying investments of 15,000 basic units (675,000 BYN in 2026, replacing the old EUR 150,000 rule) grant direct PR. No standalone remote-work visa exists."
    },
    "settlementNote": "Five continuous years of temporary residence qualify for PR (no language test). Naturalization requires 5 years on PR, Belarusian or Russian proficiency, and renouncing prior citizenship.",
    "spouseNote": "Dependent spouses receive temporary residence (with income proof) but need their own special work permit to take local employment unless otherwise exempt."
  },
  "Belgium": {
    "headline": "Belgium splits Single Permit pay floors across 3 regions (discounted under 30 in Flanders and Wallonia), with a clear 5-year path to PR, citizenship, and dual nationality.",
    "routeNotes": {
      "sponsored": "2026 pay floors: Flanders €48,912/year (under 30: €39,129.60; Blue Card €63,586), Wallonia €53,220 (€42,576; Blue Card €68,815), Brussels €3,703.44/month (Blue Card €4,748).",
      "unsponsored": "Independent self-employment requires a Professional Card, and approvals face strict scrutiny.",
      "postgradBridge": "For 2026/2027 study, show €12,744/year (or a sponsor earning €3,235.28/month net); graduates can take up to a 12-month Search Year to find work or start a business.",
      "workingHoliday": "Belgium has Working Holiday deals with a few partner countries, not Vietnam."
    },
    "settlementNote": "After 5 continuous years (study and Search Year do not count 100% toward EU long-term PR), you can apply for a B/K/L card without a civic test. Citizenship also takes 5 years with 468 workdays, B1 Dutch/French/German, a €1,030 fee, and allows dual nationality.",
    "spouseNote": "Once issued an A card, spouses of Single Permit or EU Blue Card holders can work or run a business freely without limits."
  },
  "Belize": {
    "headline": "Permanent residence takes just 1 continuous year (max 14 days outside), followed by citizenship after 5 years with dual nationality allowed.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Temporary Employment Permit filed via the Labour Department; employer proves no qualified Belizean is available, renewed annually, and supports the 1-year PR clock.",
      "unsponsored": "Qualified Retired Persons (QRP) program for ages 40+ with $2,000 USD/month foreign income; prohibits local employment and does not count toward PR or citizenship.",
      "remote": "Work Where You Vacation grants up to 6 months (500 BZD fee) with $75,000 USD/year solo ($100,000 family) foreign remote income; no PR or citizenship credit."
    },
    "settlementNote": "One continuous year of legal stay (including renewed visitor extensions, with no more than 14 days absent total) qualifies for PR with no language exam. Citizenship opens after 5 years as a PR with strict presence rules and dual citizenship allowed.",
    "spouseNote": "Dependents of Temporary Employment Permit or QRP holders cannot take local salaried jobs without their own work permit, and local work can jeopardize QRP status."
  },
  "Bhutan": {
    "headline": "No standard PR from work; in 2026 Bhutan’s GMC zone launched a remote-work visa requiring a $10,000 refundable gold-token deposit and $2,800 annual fee.",
    "routeNotes": {
      "sponsored": "Employer-sponsored via the Dept. of Labour and DoI with strict localization checks; 1-year renewable permits do not accrue standard PR.",
      "unsponsored": "No general job-seeker visa; Gelephu Mindfulness City (GMC) offers phased investor and company-formation residency without standard PR.",
      "remote": "GMC’s Mindfulness Digital Nomad Visa (2026) waives the SDF and income floor; requires a $10,000 refundable TER gold-token deposit and $2,800/year fee."
    },
    "settlementNote": "No standard PR track from work; citizenship under the 1985 Act requires 20 years’ registered residence, Dzongkha fluency, Royal approval, and renunciation.",
    "spouseNote": "Dependent permits grant residence only with no automatic work rights; spouses need independent employer sponsorship, labour clearance, and a work permit."
  },
  "Bolivia": {
    "headline": "Offers employer-sponsored work, self-employed/investor residency, 3-year PR, and dual citizenship; no standalone digital nomad or working holiday visa.",
    "routeNotes": {
      "sponsored": "Enter on a 30-day Visa de Objeto Determinado and convert to 1–3 year work residency at DIGEMIG. Contracts need Ministry of Labor endorsement and face a 15% foreign-staff cap.",
      "unsponsored": "No standalone remote-work visa exists. Self-employed, investor, or passive-income applicants use DIGEMIG temporary residency with proof of solvency and lawful activity."
    },
    "settlementNote": "Three continuous years of temporary residency lead to permanent residency without a CEFR exam. Citizenship takes 3 years (2 with Bolivian spouse/children) and dual citizenship is allowed.",
    "spouseNote": "Spouses must obtain their own family-tie temporary residency and SEGIP CIE card before working legally; once regularized, Ley 370 grants equal work rights."
  },
  "Bosnia and Herzegovina": {
    "headline": "No standalone digital nomad or working holiday visa. Employer-sponsored work permits under regional quotas are the main route.",
    "routeNotes": {
      "sponsored": "Employers apply under the 7,427 annual quota (FBiH, RS, Brčko). Renewable 1-year TRP counts fully toward 5-year PR.",
      "unsponsored": "Forming a d.o.o. requires 1,000 BAM (FBiH) or 1 BAM (RS) share capital. Individual property buying requires reciprocity.",
      "postgradBridge": "Student TRP grants no automatic work rights and no post-study job-seeker visa. Study years count at 50% toward 5-year PR."
    },
    "settlementNote": "PR after 5 continuous years (max 10 months absent total, 6 months single trip). Citizenship after 8 years requires renouncing prior nationality.",
    "spouseNote": "Sponsors need a TRP of 1 year or longer with PR prospects. Spouses need their own work permit unless holding PR or married to a citizen."
  },
  "Botswana": {
    "headline": "Pre-arranged e-Visa required for tourists, with no Working Holiday or Digital Nomad visa; discretionary 5-year PR, 10-in-12-year citizenship, and restricted dual nationality.",
    "routeNotes": {
      "sponsored": "Work and Residence Permit (up to 5 years) is scored under the Points-Based System (PBS) with strict localization proving no qualified Motswana is available; counts toward 5-year PR.",
      "unsponsored": "No job-seeker or standalone remote-work visa. Foreign investors and company directors apply for a PBS Work and Residence Permit (typically 50% pass mark, up to 5 years) with proof of capital and local hiring."
    },
    "settlementNote": "Permanent residence opens after 5 continuous lawful years under the Immigration Act 2010 (discretionary, no PR language test). Naturalization requires 10 aggregate years in 12 plus 12 continuous months, Setswana knowledge, and restricted dual citizenship (2024–2025 reforms lifted bans mainly for birth/descent).",
    "spouseNote": "Accompanying dependent spouses of foreign permit holders receive residence only and cannot work automatically; they must qualify for their own separate work permit."
  },
  "Brazil": {
    "headline": "Brazil offers an accessible $1,500/mo Digital Nomad visa (VITEM XIV, no direct PR track), open spouse work rights on VITEM XI, and 4-year dual citizenship.",
    "routeNotes": {
      "sponsored": "VITEM V (RN 02/2017) requires a local Brazilian CLT sponsor and prior MigranteWeb approval, granting up to 2 years renewable or convertible under RN 30/2018.",
      "unsponsored": "No general job-seeker visa exists; RN 13 investor residency requires R$500,000 (~$88,500) in a business or R$150,000 (~$26,550) in an approved innovation startup.",
      "remote": "VITEM XIV (RN 45/2021) requires $1,500/mo foreign income or $18,000 savings for 1+1 years of remote work for non-Brazilian payers, with no direct PR track.",
      "postgradBridge": "VITEM IV postgrad students may work hours compatible with study; under RN 50/2024, graduates with a local job offer switch inside Brazil to a 2-year work permit.",
      "workingHoliday": "Brazil operates VITEM VI Working Holiday agreements with 6 partner countries (DE, AU, KR, FR, NZ, JP), excluding Vietnamese passport holders."
    },
    "settlementNote": "Indefinite residency (Prazo Indeterminado) needs no language test (2–4 yrs on VITEM V; immediate for Brazilian spouses). Citizenship takes 4 yrs on PR (1 yr with a Brazilian spouse/child), intermediate Celpe-Bras Portuguese, and allows dual nationality; Vietnam Apostilles are accepted.",
    "spouseNote": "Spouses or registered partners under VITEM XI family reunification hold full open work rights on their CRNM to take CLT jobs, freelance, or open a business."
  },
  "Brunei": {
    "headline": "0% personal income tax but tightly controlled: requires LPA and Employment Pass sponsorship, with no remote or Working Holiday visa.",
    "routeNotes": {
      "sponsored": "Employers secure a Foreign Worker License (LPA) after JobCentre Brunei clearance before sponsoring an Employment Pass; 0% personal income tax.",
      "unsponsored": "No job-seeker or freelance visa; registering a Sdn Bhd company requires at least one local resident director and labor quotas."
    },
    "settlementNote": "Red IC PR is strictly discretionary (typically 10–15+ years). Citizenship requires 20 years in 25, a Malay language exam, and no dual citizenship.",
    "spouseNote": "Dependent Pass holders cannot work automatically; a spouse must secure an independent employer-sponsored LPA and Employment Pass."
  },
  "Bulgaria": {
    "headline": "Full Schengen (Jan 2025) and euro area (Jan 2026) member offering a 2-year Digital Nomad stay (no PR credit) and 5-year EU Blue Card.",
    "routeNotes": {
      "sponsored": "EU Blue Card (up to 5 years) needs 1.5× NSI average gross salary (~€2,020–€2,150/mo; IT waiver: 3 of 7 yrs’ experience); ERPR runs up to 3 years.",
      "unsponsored": "Startup Visa (Art. 24p) waives the 10-local-hire rule if scored ≥8/14; freelance permits need Employment Agency approval and B1 Bulgarian.",
      "remote": "Digital Nomad (non-EU/EEA clients only) needs 50× minimum wage (~€31,010/yr at 2026 MW, €27,533 at 2025 MW), max 1+1 years, no PR credit.",
      "postgradBridge": "Students work 20 hrs/week (unrestricted during holidays), get a 9-month post-study job-seeker stay, and study years count 50% toward PR.",
      "vocational": "Seasonal permits (agriculture, tourism): ≤90 days via 3-day AZ registration; 90 days–9 months require a Seasonal Worker Permit and Visa D."
    },
    "settlementNote": "National PR and EU long-term residence take 5 continuous years (no language test). Citizenship adds 5 years on PR, a 20-question Bulgarian/civics exam, and usually renouncing prior nationality.",
    "spouseNote": "EU Blue Card spouses apply immediately; ERPR waits 1 year with conditional work access. Digital Nomad dependents cannot work for Bulgarian employers."
  },
  "Cabo Verde": {
    "headline": "Vietnamese passports need a prior visa; Remote Working is limited to EU/North America/CPLP/ECOWAS, while property Green Card starts at €80,000.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Autorização de Residência requires a DGT-approved contract; temporary permits renew periodically and count toward the 5-year PR mark.",
      "unsponsored": "Permanent residence Green Card via real estate starts at €80,000 (below-average GDP areas) or €120,000 (average/above), with no minimum stay.",
      "remote": "6+6 months with a €1,500 solo (€2,700 family) 6-month average bank balance; restricted to Europe/North America/CPLP/ECOWAS citizens or residents, no PR credit."
    },
    "settlementNote": "Both PR and citizenship require 5 years of legal residence; naturalization requires Portuguese proficiency and Cabo Verde allows dual citizenship.",
    "spouseNote": "Dependent spouses on family reunification permits don’t get automatic work rights and must obtain separate work authorization."
  },
  "Cambodia": {
    "headline": "No standard PR card or digital nomad visa; long-term work uses the EB extension plus MLVT work permit.",
    "routeNotes": {
      "sponsored": "6- or 12-month multiple-entry EB extension paired with an annual MLVT work permit under a 10% foreign-staff quota.",
      "unsponsored": "Register a local company for an EB extension, apply for ER retirement at 55+, or invest USD 100,000 via the 10-year CM2H program."
    },
    "settlementNote": "No standard PR card for ordinary workers; naturalization takes 7 years with Khmer language/history tests, and dual citizenship is allowed.",
    "spouseNote": "Dependent spouses can obtain an EB stay extension but need their own MLVT work permit to work formally."
  },
  "Canada": {
    "headline": "Canada ended SDS, tightened college PGWP eligibility, and keeps Express Entry scores high, though French proficiency and provincial nominations (PNP) remain solid openings.",
    "routeNotes": {
      "sponsored": "Closed Work Permits run through LMIA (TFWP), ~2-week Global Talent Stream processing, or LMIA-exempt Francophone Mobility outside Quebec with NCLC 5 French.",
      "unsponsored": "Express Entry scores out of 1,200 CRS with general draws often 500+; French category draws and provincial nominations (+600 points) offer much stronger odds.",
      "postgradBridge": "With SDS gone, prove 23,448 CAD/year outside Quebec from Sep 1, 2026, work 24 hrs/week; PGWP covers degree grads (CLB/NCLC 7) and shortage-field college grads (CLB/NCLC 5).",
      "workingHoliday": "Canada runs an IEC Working Holiday program, but Vietnam is not on the partner list."
    },
    "settlementNote": "PR depends on Express Entry draws or PNP quotas. Once a permanent resident, spend 1,095 days (3 years) inside 5 years in Canada, pass basic language and citizenship tests to naturalize, and keep dual citizenship.",
    "spouseNote": "Spouses of Closed Work Permit or PGWP holders qualify for an open work permit only if the principal works in TEER 0/1 or shortage TEER 2/3 with 16+ months left; for students, only 16+ month master’s or PhDs."
  },
  "Chile": {
    "headline": "Fast 2-year PR, 5-year citizenship, and dual nationality, but no Digital Nomad visa, no WHV for Vietnam, and almost all permits require applying abroad.",
    "routeNotes": {
      "sponsored": "Actividades Lícitas Remuneradas requires a Chilean contract (≥3 months, notarized in Chile and signed at a consulate) paying at least 553,553 CLP/mo (~$547 USD).",
      "unsponsored": "No job-seeker visa; Rentista requires steady passive income, Start-Up Chile offers 15M–75M CLP equity-free grants, and Investor starts at $500,000 USD via InvestChile.",
      "postgradBridge": "Student residency allows 30 hrs/week of work automatically and counts toward 2-year PR, with no separate post-study visa (must switch subcategory in-country).",
      "workingHoliday": "Chile runs Working Holiday agreements with 21 partner countries (Australia, Canada, New Zealand, Japan, South Korea, etc.), but Vietnam isn’t eligible."
    },
    "settlementNote": "Permanent residency (Residencia Definitiva) takes 24 months with ≤2 months’ absence (scaling to 30, 36, or 48 months for longer absences). Citizenship takes 5 years from first temporary residency (2 years via Chilean spouse/family), with no formal Spanish exam and full dual citizenship; Chile accepts Vietnamese Apostilles.",
    "spouseNote": "Spouses on Dependiente (with temporary residents) or Reunificación Familiar (with Chileans/PR holders) hold open work rights without a separate work permit."
  },
  "China": {
    "headline": "China is accessible for study or multi-year work via the Z visa and new STEM K visa, but its 5-star permanent residency is strictly vetted and dual citizenship is banned.",
    "routeNotes": {
      "sponsored": "Legal work needs a Z visa (Category A/B/C): standard Category B requires a bachelor’s and 2 years’ relevant experience; Category A (85+ points or 450,000+ RMB/year) gets 5–10 year permits.",
      "unsponsored": "From Oct 1, 2025, the K visa lets young STEM grads from recognized universities (or STEM teachers/researchers) visit for academic exchange or startup scouting without a sponsor."
    },
    "settlementNote": "The 10-year 5-star PR card has two strict paths: senior roles or high pay/tax for 4 straight years (3+ years physical stay), or 5 years of marriage (9+ months/year in China plus funds). Naturalization is exceedingly rare and bans dual citizenship.",
    "spouseNote": "Spouses on Q1 or S1 dependent permits cannot automatically work and must qualify for their own separate work permit."
  },
  "Colombia": {
    "headline": "Colombia offers a 5-year Visa M-to-PR path and dual citizenship, though its 3-SMMLV Digital Nomad visa skips PR and carries a Vietnamese passport catch.",
    "routeNotes": {
      "sponsored": "Visa M Trabajador (up to 3 years) sets no fixed worker pay floor, but the Colombian employer must prove 100 SMMLV/month average revenue (175,090,500 COP).",
      "unsponsored": "M Socio/Propietario requires 100 SMMLV (~$51,500 USD) in company capital and counts toward PR; STEM M Fomento also counts, while 10-SMMLV V Rentista does not.",
      "remote": "Visa V Nómadas Digitales (up to 2 years, 5,252,715 COP/month or 3 SMMLV, ~$1,545 USD) gives zero PR credit and requires short-stay visa-exempt status (conditional for Vietnam via US/Schengen visas).",
      "postgradBridge": "Visa V Estudiante (10 SMMLV/month proof) lets postgrad students work 20 hrs/week once reported to Migración/MinTrabajo, accrues no PR, and offers no post-study job-seeker visa.",
      "workingHoliday": "Colombia runs Vacaciones y Trabajo with Pacific Alliance partners (Chile, Mexico, Peru), France, and Hungary, not Vietnam."
    },
    "settlementNote": "Visa R permanent residency takes 5 continuous years on eligible M visas (3 years if married to a Colombian) with no Spanish test, plus a routine 5-year traspaso. Citizenship under Law 2332/2023 takes 5 years on Visa R (2 if married to or parenting a Colombian), functional Spanish and civic exams, and allows dual nationality.",
    "spouseNote": "Dependent spouses on a Beneficiario visa under M or V holders cannot work and must qualify for their own principal visa; a Visa M Cónyuge married to a Colombian citizen gets open work rights."
  },
  "Costa Rica": {
    "headline": "Digital Nomad ($3k/mo) does not count toward PR; Rentista ($2.5k) or Investor ($150k) open 3-yr PR and 7-yr dual citizenship.",
    "routeNotes": {
      "sponsored": "Requires employer sponsorship via DGME; Costa Rica’s Constitution favors local workers when equally qualified, with exceptions for specialists.",
      "unsponsored": "No job-seeker visa. Rentista requires $2,500/mo passive income (2 yrs) or Investor $150,000 (Law 9996); both count toward PR.",
      "remote": "Estancia Nómada Digital (Law 10008): $3,000/mo solo ($4,000 with family) for 1+1 yrs; non-resident stay, does not count toward PR.",
      "workingHoliday": "Youth Mobility/Working Holiday is limited to bilateral partners (e.g. Canada); Vietnamese passport holders are ineligible."
    },
    "settlementNote": "3 yrs on eligible temporary residency unlocks PR with open work rights; 7 yrs total for citizenship plus MEP Spanish and civics exams, allowing dual nationality.",
    "spouseNote": "Spouses on Digital Nomad, Rentista, or Investor permits cannot take local salaried jobs; full open work rights start upon Permanent Residency."
  },
  "Croatia": {
    "headline": "Croatia offers an 18-month Digital Nomad stay (no PR accrual), a 4-year EU Blue Card with an IT track, 3-year work permits, and restricted dual citizenship.",
    "routeNotes": {
      "sponsored": "EU Blue Card (up to 4 years) needs €3,024/month gross (IT grads or 3 of 7 years’ experience); standard 3-year work permits start at €1,050/month.",
      "unsponsored": "No unsponsored job-seeker visa; self-employment via a d.o.o. requires €26,544.56 capital and hiring at least 3 local/EEA full-time staff.",
      "remote": "Digital Nomad stay needs €3,622.50/month (or €43,470/12m, €65,205/18m), runs up to 18 months with a 6-month gap before reapplying, and skips PR.",
      "postgradBridge": "Prove €362.25/month plus €869.40 return fare, work 20 hrs/week, and get 12 months post-study to job-hunt; study years count 50% toward PR.",
      "vocational": "Shortage trades (construction, hospitality, manufacturing) skip the HZZ labor test with HZZ approval, starting at €1,050/month for up to 3 years.",
      "workingHoliday": "Croatia runs Working Holiday deals with select partner countries, not with Vietnam."
    },
    "settlementNote": "Long-term PR takes 5 continuous years (study counts 50%, Digital Nomad 0%) plus B1 Croatian. Citizenship takes 8 years, B1 Croatian, a civic exam, and usually renouncing prior nationality.",
    "spouseNote": "EU Blue Card spouses join immediately with open work rights; standard work-permit holders usually wait 1–2 years; Digital Nomad dependents cannot work for Croatian employers."
  },
  "Cyprus": {
    "headline": "Outside Schengen for now (EU Commission green light Dec 2026); BCS jobs from €2,500/mo offer 3–4 yr citizenship and dual nationality.",
    "routeNotes": {
      "sponsored": "Foreign Interest Firms (BCS) require €2,500/mo gross and skip labor tests; EU Blue Card requires €43,632/yr.",
      "unsponsored": "No job-seeker visa; Startup Visa (150 cap) needs €10,000 capital, 25%+ equity, and 10%+ R&D spend.",
      "remote": "Digital Nomad (500 cap) requires €3,500/mo net (+20% spouse, +15% child); 3 yrs max, no PR accrual.",
      "postgradBridge": "Students work 20 hrs/wk in designated sectors; only Master’s/PhD grads (EQF 7+) get a 12-mo job-seeker stay.",
      "workingHoliday": "Cyprus only runs a Working Holiday deal with Australia, not Vietnam."
    },
    "settlementNote": "Long-term PR takes 5 continuous years plus A2 Greek. Citizenship takes 7 years (B1 Greek), or 4 yrs (A2) and 3 yrs (B1) for highly skilled staff, allowing dual citizenship.",
    "spouseNote": "BCS and Blue Card spouses get immediate paid-work access; standard permits wait 2 years, and Digital Nomad spouses cannot work locally."
  },
  "Czech Republic": {
    "headline": "Czechia offers an accessible Employee Card pay floor, Živnostenský list freelancing, and dual citizenship, but study years count 50% toward PR and Vietnamese Apostilles are rejected.",
    "routeNotes": {
      "sponsored": "The Employee Card (up to 2 years) requires a listed vacancy and 22,400+ CZK/month; the 2026 EU Blue Card (up to 3 years) needs a 3+ year degree and 73,823+ CZK/month gross.",
      "unsponsored": "Freelancers can get a long-term business visa via a Živnostenský list trade license, proving at least 156,500 CZK, housing, and a clean criminal record.",
      "workingHoliday": "Czechia only has Working Holiday agreements with select partners, not Vietnam."
    },
    "settlementNote": "PR takes 5 continuous years (study time counts 50%) plus A2 Czech. Citizenship usually takes 5 years on PR (~10 years total), B1 Czech, a civic exam, and allows dual nationality.",
    "spouseNote": "Long-term family-reunion spouses of Employee Card or EU Blue Card holders can work freely in Czechia without a separate work permit."
  },
  "Denmark": {
    "headline": "Denmark welcomes high earners (Pay Limit) and shortage-list talent (Positive List), but PR sets an 8-year baseline (4 fast-track) and 9-year citizenship requires B2 Danish.",
    "routeNotes": {
      "sponsored": "Denmark skips the EU Blue Card in favor of Pay Limit (552,000 DKK/year, ~46,000/month), a 446,000 DKK/year supplementary track (Jobnet/EURES posting), and Positive List shortage tracks.",
      "unsponsored": "Without an employer sponsor, the main self-directed route is Start-up Denmark, which requires expert panel approval.",
      "workingHoliday": "Denmark has Working Holiday deals with a few partner countries, not Vietnam."
    },
    "settlementNote": "PR takes 8 years by default (4 years if you meet continuous work, high-income, and Prøve i Dansk 2 criteria). Citizenship takes 9 lawful years, active PR, self-sufficiency, Prøve i Dansk 3 (B2), a civic test, and allows dual nationality.",
    "spouseNote": "Spouses or legal partners of Pay Limit or Positive List workers get full rights to take employment or run a business in Denmark."
  },
  "Dominica": {
    "headline": "Dominica grants 21-day visa-free tourist entry, offers the 18-month WIN remote visa, and runs a 200,000 USD CBI program.",
    "routeNotes": {
      "sponsored": "Employer-sponsored work permits through the Labour Division renew annually at 800 XCD (non-CARICOM), require local labor checks, and count toward PR.",
      "unsponsored": "Citizenship by Investment requires a 200,000 USD EDF contribution or 200,000 USD approved real estate purchase plus mandatory government fees.",
      "remote": "Work in Nature (WIN) permits up to 18 months of remote stay with 50,000 USD/year income, a 100 USD application fee, and 800 USD solo fee; no PR credit."
    },
    "settlementNote": "Permanent residence is eligible after 5 years of legal stay and naturalization after 7 years of ordinary residence (or directly via CBI); dual citizenship is allowed.",
    "spouseNote": "Accompanying dependents receive stay rights but must obtain their own employer-sponsored work permit to work legally in Dominica."
  },
  "Dominican Republic": {
    "headline": "No standalone digital nomad or working holiday visa; stands out for its $2,000/mo Rentista route, $200k investor direct PR, and fast-track citizenship.",
    "routeNotes": {
      "sponsored": "Residencia Temporal Laboral renews annually and counts toward PR. Employers must follow the 80/20 quota (max 20% foreign headcount and payroll).",
      "unsponsored": "Rentista requires $2,000/mo foreign passive income (+$250/dependent) and Pensionado $1,500/mo. A $200,000 USD investment grants direct permanent residency."
    },
    "settlementNote": "5 years temporary residency to PR (direct PR for $200k investors). Citizenship after 2 years of PR (6 months for investors or spouses); dual citizenship allowed.",
    "spouseNote": "Dependent spouses receive residency and a foreigner Cédula to live and bank locally, but do not gain automatic open local work rights without separate authorization."
  },
  "Ecuador": {
    "headline": "Uses USD with multiple temporary routes counting toward 21-month PR (no language test) and dual citizenship, but ordinary Vietnamese passports need a tourist visa.",
    "routeNotes": {
      "sponsored": "Residencia Temporal por Trabajo requires a local contract and IESS registration; issued for 2 years and counts toward 21-month PR.",
      "unsponsored": "Includes Profesional (SENESCYT-registered degree), Rentista (3× SBU, $1,446/mo passive income), or Inversionista (100× SBU, $48,200); all count toward PR.",
      "remote": "Rentista para Trabajo Remoto grants 2 years for remote workers earning 3× SBU ($1,446/mo) from abroad and counts toward 21-month PR.",
      "postgradBridge": "Student residency (up to 2 years) limits work to required internships with no post-study job-seeker visa, though study residency counts toward PR."
    },
    "settlementNote": "PR opens after 21 continuous months of temporary stay (≤90 days/yr absent), no language test. Citizenship takes 3 years on PR with Spanish/civics exams; dual nationality is allowed.",
    "spouseNote": "Legally married spouses or registered partners receive an Amparo residency visa granting full local employment and self-employment rights after getting a cédula."
  },
  "Egypt": {
    "headline": "No standard work-to-PR path, digital nomad visa, or working holiday; naturalization opens after 10 legal years, with dual citizenship allowed on approval.",
    "routeNotes": {
      "sponsored": "Employers file annually with the Ministry of Labour under Labor Law 14/2025, subject to a labor test and a 10% foreign staff cap (up to 20% under GAFI).",
      "unsponsored": "Property or bank deposits of $50k to $200k+ grant renewable 1-, 3-, or 5-year residency; citizenship by investment starts at $250k donation or $300k real estate."
    },
    "settlementNote": "No standard work-to-PR card exists; residents renew temporary permits. Citizenship opens after 10 continuous legal years with Arabic knowledge, and dual nationality needs Interior Ministry permission.",
    "spouseNote": "Dependent residency grants stay only and no automatic work rights. Spouses must secure their own employer-sponsored Ministry of Labour work permit to work locally."
  },
  "El Salvador": {
    "headline": "No dedicated digital nomad or working holiday visa; most practical routes are Rentista ($1,635/mo, 90 days/yr presence) or employer-sponsored work.",
    "routeNotes": {
      "sponsored": "Requires a local employer within the 90/10 staff quota (max 10% foreign) and 85/15 payroll cap. Issued for 1–2 years, renewable, and counts toward PR.",
      "unsponsored": "Investor residency or the Freedom Visa ($1M BTC/USDT contribution for direct citizenship, capped at 1,000/yr). No independent job-seeker visa.",
      "remote": "No standalone nomad visa; remote earners use Rentista (4× minimum wage, $1,635/mo foreign income). Only 90 days/yr presence required since Mar 2026."
    },
    "settlementNote": "Permanent residence after 1 yr (Rentista) or 3 yrs (general); citizenship after 5 yrs total residence with basic Spanish; dual citizenship is allowed.",
    "spouseNote": "Dependent spouses on accompaniment residency cannot automatically work locally; they need their own work permit or independent work residency."
  },
  "Estonia": {
    "headline": "Estonia welcomes tech talent and founders via the EU Blue Card and Startup Visa (plus an 18-month max Digital Nomad visa that skips PR), though it restricts dual citizenship.",
    "routeNotes": {
      "sponsored": "2026 work TRPs and EU Blue Cards require a 6+ month contract, degree or experience, and €37,152/year gross (€35,664/year for shortage MINT fields).",
      "unsponsored": "Scalable tech ventures approved by the Startup Committee qualify for a Startup Visa (€880/month living funds) and can convert to a founder TRP for up to 5 years.",
      "remote": "The Digital Nomad D visa runs 1 year (plus one 6-month extension) with €3,960/month gross over the past 6 months, but does not count toward PR or citizenship.",
      "workingHoliday": "Estonia has no Working Holiday agreement with Vietnam."
    },
    "settlementNote": "Long-term PR takes 5 continuous years on a work TRP, Blue Card, or Startup TRP (excluding Digital Nomad D visas). Citizenship takes 8 lawful years with B1 Estonian and restricts dual nationality.",
    "spouseNote": "Spouses on work TRP, Blue Card, or Startup TRP can work freely (under a Startup D visa, employers must register with PPA); Digital Nomad dependents get no automatic local work rights."
  },
  "Ethiopia": {
    "headline": "No digital nomad visa or standard work-based PR; main options are 1-year employer-sponsored work permits (MoLS/ICS) or EIC investment from $200k.",
    "routeNotes": {
      "sponsored": "Employer secures a 1-year renewable MoLS work permit (skills-gap and localization check), followed by an ICS residence permit; no PR credit.",
      "unsponsored": "Foreign investors register with EIC: $200,000 USD minimum sole capital or $150,000 USD joint venture (lower in select consultancy sectors)."
    },
    "settlementNote": "No standard work-based PR. Citizenship (Proc. 378/2003) needs 4 years’ residence, an Ethiopian language, and renouncing prior nationality.",
    "spouseNote": "Dependents qualify for family residence permits with authenticated civil documents, but spouses must obtain their own work permit to work locally."
  },
  "Fiji": {
    "headline": "No digital nomad or working holiday visa. Work requires employer sponsorship; unsponsored routes start at FJD 50,000 investment or age 45+ savings.",
    "routeNotes": {
      "sponsored": "Short-term (up to 1 yr) or long-term (up to 3 yrs, renewable) Work Permit. Employer must prove no local Fijian is available and submit a training plan.",
      "unsponsored": "Investor Permit starts at FJD 50,000 (3 yrs) to FJD 250,000+ (7 yrs). Assured Income Permit requires age 45+ and FJD 100,000 local bank deposit.",
      "postgradBridge": "Student Permit bars employment and offers no post-study job-seeker visa. Graduates need a separate employer-sponsored Work Permit to stay."
    },
    "settlementNote": "PR is discretionary after 5 yrs lawful residence (Reg. 51). Citizenship requires 5 of the last 10 yrs residence, English, and allows dual citizenship.",
    "spouseNote": "Spouses on a co-extensive dependent permit may reside in Fiji only; local employment requires their own separate Work Permit."
  },
  "Finland": {
    "headline": "Finland stays welcoming for students (A permit plus a 2-year post-study visa), though 2024–2026 laws raised PR to 6 years, citizenship to 8, and tightened financial rules.",
    "routeNotes": {
      "sponsored": "2026 A-type work permits start at 1,600 EUR/month (matching TES sector agreements) for general TTOL workers, or 3,937 EUR/month for Specialists and EU Blue Cards.",
      "unsponsored": "Without an employer sponsor, you need an entrepreneur residence permit or a Startup Permit endorsed by Business Finland.",
      "postgradBridge": "Degree students get an A permit (9,600 EUR/year proof of funds, 30 hrs/week average part-time work) and up to 2 years post-study to job-hunt or start a business.",
      "workingHoliday": "Finland only has Working Holiday agreements with Australia, Canada, New Zealand, and Japan, not Vietnam."
    },
    "settlementNote": "From Jan 8, 2026, P permanent residency requires 6 years on an A permit, 2 years of work, and B1 Finnish/Swedish (4 years if taxable income exceeds 40,000 EUR/year, or faster for local degree grads at A2). Citizenship takes 8 years (5 with YKI 3), under 3 months of benefits in 2 years, and allows dual nationality.",
    "spouseNote": "Spouses or partners of workers, specialists, or EU Blue Card holders get unrestricted rights to take employment or run a business in Finland."
  },
  "France": {
    "headline": "France pairs low public tuition with a 2-year fast track to citizenship after a master’s and dual nationality, though naturalization now requires B2 French.",
    "routeNotes": {
      "sponsored": "Qualified Passeport Talent needs ~€39,582/year gross and the EU Blue Card €59,373+/year (labor-market exempt); standard salarié permits require proving no local/EU hire was found.",
      "unsponsored": "Independent workers must apply under Entrepreneur / Profession libérale and prove income at least equal to the SMIC minimum wage.",
      "postgradBridge": "Students can work up to 964 hours/year on payroll (no micro-entrepreneur status); master’s grads can get a RECE permit to stay for job-hunting or a startup.",
      "workingHoliday": "France has Working Holiday deals with select partner countries, not Vietnam."
    },
    "settlementNote": "The 10-year PR card takes 5 continuous years (excluding student stays) with SMIC-level income, B1 French, and a civic exam. Citizenship takes 5 years (2 years after a 2-year French degree/master’s), a stable contract, B2 French in all 4 skills, a 40-question civic exam, and allows dual nationality.",
    "spouseNote": "Legal spouses of Passeport Talent or EU Blue Card holders get a multi-year famille permit with full rights to work or open a business."
  },
  "Georgia": {
    "headline": "Vietnam is not on Georgia’s 1-year visa-free list. Since March 2026, work permits are mandatory and property residency rose to $150,000, though 1% IE tax and the IT permit remain.",
    "routeNotes": {
      "sponsored": "Since March 1, 2026, employers must run a 10-working-day Worknet check, obtain a Right to Work (200/400 GEL), and show 50,000 GEL/year turnover per foreign worker before a D1 visa.",
      "unsponsored": "Individual Entrepreneurs (IE) pay 1% turnover tax up to 500,000 GEL/year (3% excess). Property residency rose to $150,000 USD in March 2026; the 5-year investment permit needs $300,000 USD.",
      "remote": "Remotely from Georgia is discontinued. Non-visa-free nationals can apply for the C5 e-Visa ($300 USD, up to 365 days) or the 3-year IT permit ($25,000/year income and 2 years’ experience).",
      "postgradBridge": "Study permits do not automatically include work rights, Georgia offers no standalone post-study job-seeker visa, and study years do not count toward the 10-year PR clock."
    },
    "settlementNote": "PR takes 10 continuous years on qualifying permits (study, medical, and diplomatic excluded). Citizenship takes 10 years (5 via marriage), passing Georgian language (~A2/B1), history, and law tests; dual citizenship is only by Presidential exception.",
    "spouseNote": "Spouses join on a D4 family reunification visa. Under the March 2026 law, local work or self-employment still requires an independent Right to Work permit, while remote work for foreign clients is exempt."
  },
  "Germany": {
    "headline": "Germany offers the widest options for young Vietnamese, from paid Ausbildung training to Chancenkarte, EU Blue Card, and 5-year dual citizenship, though German and document legalization are required.",
    "routeNotes": {
      "sponsored": "The EU Blue Card needs a 3+ year degree, a 6+ month contract, and €50,700/year gross (or €45,934.20/year for shortage roles and graduates within 3 years).",
      "unsponsored": "Chancenkarte gives up to 1 year to job-hunt (20 hrs/week part-time, €13,092/year blocked account); independent specialists with German clients can apply as Freiberufler.",
      "postgradBridge": "Public universities are usually tuition-free or low-fee with an €11,904/year blocked account; graduates get up to 18 months to find a job in their field.",
      "vocational": "Paid Ausbildung vocational training needs B1 German (B2 for nursing), pays from ~€1,048/month (€1,300–€1,500+/month in nursing), and leads smoothly to work permits and PR.",
      "workingHoliday": "Germany only has Working Holiday agreements with select countries like Australia, New Zealand, Canada, Japan, and South Korea, not Vietnam."
    },
    "settlementNote": "EU Blue Card holders get PR after 27 months (A1 German) or 21 months (B1), while other skilled workers take ~3 years with B1. Citizenship takes 5 years (the 3-year fast track ended Oct 30, 2025), financial self-sufficiency, B1 German, a civic test, and allows dual nationality.",
    "spouseNote": "Spouses of EU Blue Card or skilled workers can take employment or self-employment freely (Blue Card spouses are also exempt from the entry A1 German requirement)."
  },
  "Ghana": {
    "headline": "No digital nomad or working holiday visa; Vietnamese travelers need a pre-approved visa and yellow fever certificate, with PR and citizenship after 5/7 years.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Work and Residence Permit via GIS requires proving no qualified Ghanaian can fill the role; renewable annually and counts toward 5/7-year PR.",
      "unsponsored": "GIPA Act 2026 (Act 1173) repealed Act 865’s $200k/$500k non-trading equity floors; $50k unlocks 2 automatic quotas, while trading firms need $500k cash equity."
    },
    "settlementNote": "Indefinite Residence (Act 573) requires 5 of the preceding 7 years (continuous final 12 months) with no language test. Naturalization (Act 591) takes 5/7 years, an indigenous Ghanaian language, and allows dual citizenship.",
    "spouseNote": "Dependent Residence Permits grant no automatic work rights; spouses must secure an employer sponsor and their own GIS Work Permit to work locally."
  },
  "Greece": {
    "headline": "Suits high-earning remote workers (€3,500/mo net) or Blue Card hires with the 50% Article 5C tax cut, though study years barely count toward 7-year citizenship.",
    "routeNotes": {
      "sponsored": "EU Blue Card needs a 6+ month contract, a degree (or 5 yrs experience, 3 yrs in IT), and ~€31,919/yr gross, with a 50% income tax cut for 7 years.",
      "remote": "Digital Nomad Visa requires €3,500/mo net from abroad (+20% spouse, +15% per child); get a 12-month D visa at a consulate, then switch to a 2-year card.",
      "postgradBridge": "Students can work 20 hrs/wk and get 12 months after graduating to job-hunt. Study years count 50% toward 5-year PR but barely count toward 7-year citizenship.",
      "workingHoliday": "Greece has a Work and Holiday program, but it isn’t open to Vietnamese passports."
    },
    "settlementNote": "EU PR takes 5 continuous years (study years count 50%), while citizenship needs 7 qualifying years (183+ days/yr), tax records, and passing the PEGP B1 Greek exam. Dual citizenship is allowed and Vietnam Apostilles work after 11/9/2026.",
    "spouseNote": "Spouses of Blue Card or qualifying work-permit holders can work or run a business right away without a separate permit, while Digital Nomad dependents can’t work for Greek employers."
  },
  "Grenada": {
    "headline": "Vietnamese passports require a prior visa; employer-sponsored work permits and CBI lead, while the remote-work permit rollout stays limited.",
    "routeNotes": {
      "sponsored": "Employers must advertise locally for three weeks before applying to the Ministry of Labour; annual permits count toward lawful residence.",
      "unsponsored": "Grenada’s CBI requires a $235,000 NTF donation or $270,000 approved real estate share, granting direct citizenship with US E-2 treaty eligibility.",
      "remote": "The Remote Employment Act 2021 sets EC$100,000/yr income (about $3,086/mo) and a $1,500 fee for 12 months, though operational rollout remains limited."
    },
    "settlementNote": "Under Immigration Act practice, permanent residence generally needs 2 years’ lawful stay; naturalization needs 5 of 7 years and allows dual citizenship.",
    "spouseNote": "Dependent spouses do not get automatic work rights and must obtain their own Ministry of Labour work permit sponsored by a local employer."
  },
  "Guatemala": {
    "headline": "Category C tourist entry, yet workable remote-worker residency (since Oct 2025, PR-eligible) and direct-PR Rentista at $1,250/mo.",
    "routeNotes": {
      "sponsored": "Requires local sponsorship, a guarantor, and a MINTRAB work permit under Guatemala’s 90/10 headcount and 85/15 payroll quotas.",
      "unsponsored": "Rentista grants direct PR at $1,250/month passive income (+$300/dependent). Investor starts as temporary residency from $100,000 USD.",
      "remote": "No standalone DNV label, but Acuerdo IGM-016-2025 offers 1–5 year remote-worker residency at $2,000/month ($3,000 with dependents), counting toward PR."
    },
    "settlementNote": "Five years of continuous temporary residency leads to PR with no language exam. Naturalization takes 5 years (or 10 cumulative) with Spanish exams; dual citizenship is restricted.",
    "spouseNote": "Dependent spouses receive temporary residency but must secure their own MINTRAB work permit before taking local employment."
  },
  "Honduras": {
    "headline": "Residency via employer sponsorship (90/10 quota) or Rentista/Investor options; no standalone remote-work visa and restricted dual citizenship.",
    "routeNotes": {
      "sponsored": "Employer-sponsored STSS work permit and residency are capped at 10% foreign headcount and 15% of payroll under Labor Code Art. 11.",
      "unsponsored": "Rentista requires $2,500/mo passive income, Pensionado $1,500/mo pension, or Inversionista $50,000 minimum investment."
    },
    "settlementNote": "PR after 5 years of temporary residence. Citizenship after over 3 years’ continuous residence requires Spanish and usually renouncing prior citizenship.",
    "spouseNote": "Dependent residency allows spouses to live in Honduras, but working locally requires a separate STSS work permit and employer sponsorship."
  },
  "Hungary": {
    "headline": "Clear 3-year National PR path via the EU Blue Card (from 1,001,048 HUF/mo gross), while the White Card and Guest Worker permits don’t count toward settlement.",
    "routeNotes": {
      "sponsored": "EU Blue Card needs a 6+ month contract, a 3+ year degree (or 5+ yrs experience), and at least 1,001,048 HUF/mo gross (800,838 HUF/mo in shortage/health roles).",
      "remote": "White Card requires €3,000/mo net for 6 months before applying. It’s capped at 2 years total (1+1), bars family sponsorship, and doesn’t count toward PR.",
      "vocational": "Guest Worker permits for factory or seasonal jobs are capped at 35,000/yr, bar regular family sponsorship, and never lead to PR.",
      "workingHoliday": "Hungary has a Working Holiday program, but it isn’t open to Vietnamese passports."
    },
    "settlementNote": "National PR takes 3 continuous years on an eligible permit like the EU Blue Card. Citizenship requires 8 years on PR plus a written and oral constitutional exam in Hungarian (roughly B1 to B2). Dual citizenship is allowed and Vietnam Apostilles are accepted after 11/9/2026.",
    "spouseNote": "Spouses joining an EU Blue Card holder through Enter Hungary’s combined filing can work without a labor-market test, while White Card and Guest Worker holders can’t sponsor regular dependents."
  },
  "Iceland": {
    "headline": "High union pay for specialists (900,000–1.4M+ ISK/mo), though non-EEA hiring is tight; studying locally for the 18-month job-seeker permit is the clearest bridge.",
    "routeNotes": {
      "sponsored": "Specialist permits pay union-scale 900,000–1,200,000+ ISK/mo (1.1M–1.4M+ in IT/health), with some experts taxed on only 75% of initial income.",
      "remote": "Iceland’s long-stay remote work visa only covers temporary stays and never counts toward PR or settlement.",
      "postgradBridge": "Students can work up to 15 hrs/wk (with a student work permit) and get up to 18 months after an Icelandic degree to job-hunt; study time counts up to ~2 years toward PR.",
      "workingHoliday": "Iceland runs a Working Holiday program, but it isn’t open to Vietnamese passports."
    },
    "settlementNote": "PR requires continuous qualifying residence (study time capped at ~2 years) and financial self-sufficiency. Citizenship takes 7 continuous years (max 90 days/yr abroad) plus an Icelandic test around A2. Dual citizenship has been allowed since 2003 and Vietnam Apostilles work after 11/9/2026.",
    "spouseNote": "Spouses of expert-knowledge permit holders can work freely once they get their residence card, while spouses on shortage or general permits need a job offer and a separate work permit."
  },
  "India": {
    "headline": "Work sponsorship above $25,000/yr is the main route; no remote visa and no standard work-to-PR path.",
    "routeNotes": {
      "sponsored": "E visa requires an Indian sponsor and $25,000+/yr gross (exempt: ethnic cooks, language teachers, embassy staff). FRRO within 14 days; no PR clock.",
      "unsponsored": "No job-seeker or freelance visa. 10-yr PRS requires FDI of INR 10 crore (18 mo) or INR 25 crore (36 mo) creating 20 Indian jobs annually."
    },
    "settlementNote": "No work-to-PR path; PRS is investor-only. Citizenship needs 11 of 14 yrs plus 12 mo stay (7 yrs if married). No dual citizenship; OCI excludes non-PIO.",
    "spouseNote": "Dependents on X-1/E-X entry visas cannot work locally or remotely without converting to their own E visa meeting the $25,000/yr floor."
  },
  "Indonesia": {
    "headline": "Great for Bali remote stays via E33G ($60,000/yr) or sponsored E23 jobs, but E33G never leads to KITAP, dual citizenship is banned, and there is no WHV.",
    "routeNotes": {
      "sponsored": "E23 needs an employer to secure RPTKA approval and pay $100/month DKP-TKA; roles usually expect a bachelor’s degree and 5 years’ experience.",
      "unsponsored": "Second Home E33 grants 5–10 years for a 2B IDR or $130,000 bank deposit (or $1M property), with no local work rights or KITAP path.",
      "remote": "E33G (1 year, renewable online) needs $60,000/year foreign income and $2,000 savings; no local work and no KITAP credit."
    },
    "settlementNote": "Converting to a KITAP permanent permit takes 3 consecutive years on E23 with the same sponsor (or 2 years married to an Indonesian citizen) and requires immigration approval. Citizenship needs 5 continuous or 10 cumulative years, Indonesian language ability, and renouncing your old passport; Vietnamese Apostilles apply from 11/9/2026.",
    "spouseNote": "Spouses on an E31B dependent KITAS cannot work locally without getting their own E23 + RPTKA permit (even E31A spouses of Indonesian citizens need RPTKA for corporate jobs)."
  },
  "Ireland": {
    "headline": "English-speaking EU hub where Critical Skills (CSEP) reaches Stamp 4 in 21 months and citizenship in 5 years, though it sits outside Schengen and has no Digital Nomad visa.",
    "routeNotes": {
      "sponsored": "From 1/3/2026, CSEP needs €40,904/yr gross (€36,848 for Irish grads; €68,911 non-shortage) for Stamp 4 in 21 months; GEP starts at €36,605/yr for Stamp 4 in 5 years.",
      "postgradBridge": "Stamp 2 requires €10,000 living-cost proof plus tuition and allows 20 hrs/wk (40 in breaks); grads get 12–24 months on Stamp 1G, though Stamp 2 years don’t count toward citizenship.",
      "workingHoliday": "Ireland runs a Working Holiday program, but Vietnam has no agreement."
    },
    "settlementNote": "Stamp 4 takes 21 months via CSEP (or 5 years via GEP). Citizenship needs 5 years (60 months) of reckonable stay within the last 9 years (excluding Stamp 2), with no non-English exam, dual citizenship allowed, and Apostille documents accepted.",
    "spouseNote": "CSEP holders can bring a spouse right away on Stamp 1G with open work rights (excluding self-employment), while GEP holders usually wait around 12 months and meet income rules before sponsoring Stamp 1G."
  },
  "Israel": {
    "headline": "B-1 Foreign Expert requires 27,132 ILS/mo (~$8,200 USD) and caps at 63 months; no digital nomad visa and no standard work-to-PR pathway.",
    "routeNotes": {
      "sponsored": "B-1 Expert requires 27,132 ILS/mo (~$8,200 USD) for up to 5 years 3 months; Hi-Tech fast-track runs 6–10 business days, with no PR accrual.",
      "unsponsored": "Innovation Visa (B-2) lasts up to 24 months via an IIA-approved incubator; no local wage employment and no PR credit."
    },
    "settlementNote": "No standard work-to-PR route exists. Non-Law-of-Return naturalization (§5) needs 3 of 5 years on PR, Hebrew knowledge, and renouncing prior citizenship.",
    "spouseNote": "Hi-Tech B-1 spouses can obtain open EAS work authorization; standard B-1 spouses do not receive automatic local work rights."
  },
  "Italy": {
    "headline": "Quota-exempt EU Blue Card and Digital Nomad (~€25,000–€28,000+/yr) routes plus low-tuition study, though citizenship takes 10 years and Italian B1.",
    "routeNotes": {
      "sponsored": "EU Blue Card runs year-round outside quotas from ~€35,000/yr (~€28,000–€29,000 in IT/health), while standard work permits compete for Decreto Flussi quotas (164,850 slots in 2026).",
      "remote": "The quota-exempt Digital Nomad visa needs ~€25,000–€28,000+/yr in income, health insurance, housing, and at least 6 months of prior experience.",
      "postgradBridge": "Students can work up to 20 hrs/wk (max 1,040 hrs/yr) and convert their study permit to a work permit once they land a qualifying job.",
      "workingHoliday": "Italy has bilateral Working Holiday agreements, but not with Vietnam."
    },
    "settlementNote": "EU PR takes 5 continuous years plus Italian A2, while citizenship takes 10 continuous years plus Italian B1. Dual citizenship is allowed under Law 91/1992 and Vietnam Apostilles are accepted.",
    "spouseNote": "Spouses joining on family reunification can work as employees or be self-employed immediately once they hold a valid postal filing receipt, with no separate work permit."
  },
  "Jamaica": {
    "headline": "Jamaica offers MLSS work permits and self-employed routes, with no digital nomad or working holiday visa; PR and citizenship both open around 5 years.",
    "routeNotes": {
      "sponsored": "Employers file MLSS work permits showing local recruitment efforts; annual fee is JMD 195,500 plus JMD 17,250 processing, and time counts toward PR.",
      "unsponsored": "Self-employed applicants and investors still require an MLSS work permit via JAMPRO rather than an automatic exemption, with no job-seeker visa."
    },
    "settlementNote": "PR is generally reviewed after 5 years of continuous legal stay (JMD 100,000 fee); naturalisation requires 5 aggregate years plus the prior 12 months, allowing dual citizenship.",
    "spouseNote": "Dependent spouses may stay via PICA Dependency extensions but carry no automatic work rights; working locally requires their own MLSS work permit."
  },
  "Japan": {
    "headline": "Clear paths from Ikusei Shuro/SSW or Gijinkoku engineer visas to fast 1–3 year PR via HSP points, though Japan doesn’t allow dual citizenship.",
    "routeNotes": {
      "sponsored": "Gijinkoku covers university or senmon grads with a Japanese job offer; hitting HSP points (pay from ~¥3M/yr) cuts PR to 3 years (70 pts) or 1 year (80+ pts).",
      "unsponsored": "J-Find gives graduates within 5 years from top-100 global universities (in 2+ rankings) up to 2 years to job-hunt or start a business, with ¥200,000 in savings.",
      "remote": "Japan’s 6-month Digital Nomad visa (¥10M/yr, non-renewable, no PR credit) only covers visa-exempt tax-treaty nationalities, so Vietnamese passports aren’t eligible.",
      "postgradBridge": "Students typically show ¥1.5M–¥2M+ in funds, can work 28 hrs/wk (40 hrs in long breaks) with permission, and switch to Gijinkoku once hired.",
      "vocational": "From 1/4/2027, 3-year Ikusei Shuro (N5/A1 entry, job switch after 1–2 yrs) leads to SSW 1 (5-yr cap, no dependents) and SSW 2 (unlimited renewal, family sponsorship, PR).",
      "workingHoliday": "Japan runs a wide Working Holiday scheme, but has no agreement with Vietnam."
    },
    "settlementNote": "Standard PR takes 10 years (5+ taxpaying years), or 3 years / 1 year via 70/80 HSP points with clean on-time tax, insurance, and Nenkin records. Citizenship takes 5 years with everyday Japanese, requires renouncing original nationality, and Japan accepts Apostille documents.",
    "spouseNote": "Spouses on Gijinkoku or HSP dependent visas can get permission to work up to 28 hrs/wk year-round (or switch to a work visa for full-time). SSW 1 holders can’t bring dependents at all, unlike SSW 2."
  },
  "Jordan": {
    "headline": "Tightly restricted work sponsorship, no digital nomad or working holiday visa, no standard PR track, and Jordan does not accept Vietnamese Apostilles.",
    "routeNotes": {
      "sponsored": "Employer-sponsored via mol.gov.jo with annual renewal; closed-profession rules reserve admin, accounting, sales, and many trades for Jordanians.",
      "unsponsored": "No job-seeker or freelance visa. 5-year residency starts at JOD 150,000 real estate outside Amman; CBI requires active projects from JOD 500,000.",
      "postgradBridge": "Student residence bars working, offers no post-study job-seeker visa, and earns no PR credit; graduates need a separate employer-sponsored permit."
    },
    "settlementNote": "No standard work-to-PR route (5-year cards are investor-only). Under Law No. 6/1954, naturalization requires Arabic, Cabinet approval, and renunciation (Art. 13).",
    "spouseNote": "Spouses receive dependent residency to live in Jordan but no automatic work rights; local employment requires an independent MoL work permit."
  },
  "Kazakhstan": {
    "headline": "Vietnamese passports get 30-day visa-free entry, a $3,000/mo Neo Nomad visa (no PR credit), and a 10-year IT PR track via Astana Hub.",
    "routeNotes": {
      "sponsored": "C3 work visa uses a 4-category quota and permit; AIFC and Astana Hub employers are quota-exempt with visas up to 5 years.",
      "unsponsored": "Astana Hub IT specialists (B9-1) and scarce-skill professionals (B9) get direct PR tracks; the A6 Golden Visa requires $300,000 USD.",
      "remote": "Neo Nomad B12-1 requires $3,000/mo foreign income for 1+1 years, prohibits local work, and accrues zero PR credit.",
      "postgradBridge": "C9 student visas restrict work; there is no post-study job-seeker visa and study time does not count toward PR."
    },
    "settlementNote": "PR takes 5 years plus 1,320 MCI (~5.71M KZT) or direct entry via IT/scarce skills; citizenship bans dual nationality and requires a Kazakh exam.",
    "spouseNote": "Dependent C3 spouses cannot work automatically and must obtain their own employer-sponsored work permit or exempt status."
  },
  "Kenya": {
    "headline": "Requires an eTA ($30), no working holiday, and non-Apostille; offers Class N Digital Nomad and Class D employer-sponsored permits.",
    "routeNotes": {
      "sponsored": "Class D requires proof no qualified Kenyan is available plus a Kenyan understudy plan; KES 500,000/yr issuance fee and KES 20,000 processing fee.",
      "unsponsored": "Class G requires USD 100,000 invested capital (KES 250,000/yr fee); Class K is for age 35+ with USD 24,000/yr assured foreign passive income.",
      "remote": "Class N runs 1-2 yrs (USD 1,000/yr fee, no local work); original USD 55,000/yr floor was later reported at USD 24,000/yr so verify on eFNS.",
      "postgradBridge": "Student Pass does not grant open work rights, there is no post-study job-seeker visa, and study years do not count directly toward PR."
    },
    "settlementNote": "Category B PR requires 7 yrs on work permits and 3 yrs continuous residence (3 yrs married for spouses); citizenship takes 7 yrs, basic Kiswahili, dual allowed.",
    "spouseNote": "Dependant Pass grants residence only and does not allow automatic employment; partners must obtain an independent Class D or Class G permit to work."
  },
  "Kuwait": {
    "headline": "Residency relies on employer-sponsored Article 18 work permits; no standard PR, digital nomad visa, or Apostille.",
    "routeNotes": {
      "sponsored": "Article 18 requires a local employer sponsor and PAM permit matching your degree; job transfer is allowed after 1 year with consent or 3 years, with no PR credit.",
      "unsponsored": "Article 24 self-sponsorship (KWD 500/yr fee) and investor routes under Law 114/2024 are strictly screened and require independent income or major capital."
    },
    "settlementNote": "No standard PR from work; citizenship is highly discretionary after 20 years (15 for Arab nationals), requiring Arabic, Islam, and no dual citizenship.",
    "spouseNote": "Article 22 family sponsorship requires a KWD 800/month salary (approx. $2,570 USD); spouses cannot work automatically and need a separate permit."
  },
  "Kyrgyzstan": {
    "headline": "No remote-work route for Vietnamese passports; sponsored work runs through Kyrgyzstan’s quota-capped Single Permit.",
    "routeNotes": {
      "sponsored": "The Single/Uniform Permit replaced separate W1/W2 work visas in 2025, issued for 1 year under annual national quotas via evisa.e-gov.kg.",
      "unsponsored": "No job-seeker visa. The 5-year Type I Investment Visa needs 10M KGS (~$114,350) in priority sectors; residential property alone does not qualify."
    },
    "settlementNote": "PR and standard citizenship require 5 years of continuous residence (3 years fast-track by marriage/investment), Kyrgyz or Russian, and no dual citizenship.",
    "spouseNote": "Dependent FF family visas grant residence only; non-EAEU spouses need their own employer-sponsored Single Permit to work locally."
  },
  "Laos": {
    "headline": "Laos offers no digital nomad or Working Holiday visa; formal employment requires an LA-B2 labor visa, MoLSW work permit, and foreign labor quota.",
    "routeNotes": {
      "sponsored": "Multiple-entry LA-B2 visa (3, 6, or 12 months) with an MoLSW work permit and stay permit; quotas cap foreign staff at 15-20% unskilled and 25% skilled of Lao staff.",
      "unsponsored": "NI-B2/IB-B2 investor visa (1-5 yr renewals); registered capital varies by sector (1.2B LAK ~ USD 53k incentive benchmark). No job-seeker or freelance visa."
    },
    "settlementNote": "Permanent residence is rare (8-10 yrs). Naturalization under the Law on Lao Nationality requires 10 continuous yrs, Lao literacy, and renouncing prior citizenship.",
    "spouseNote": "Dependent spouses (family stay/SP-B3) cannot work automatically; legal employment requires an employer sponsor and separate MoLSW work permit."
  },
  "Latvia": {
    "headline": "One of the EU’s lowest Blue Card floors (€2,178/mo shortage, €2,723/mo standard) with 10-day processing, while the OECD-only Digital Nomad visa doesn’t count toward PR.",
    "routeNotes": {
      "sponsored": "From 1/4/2026, the EU Blue Card needs €2,723/mo gross standard or €2,178/mo for shortage roles (IT, engineering, health), processes in ~10 days, and counts toward PR.",
      "remote": "Digital Nomad Visa requires €4,538/mo and a 6+ month contract with an OECD-registered employer, lasts up to 2 years total, and doesn’t count toward PR.",
      "workingHoliday": "Latvia has a Working Holiday scheme, but it isn’t open to Vietnamese passports."
    },
    "settlementNote": "PR takes 5 continuous years on an eligible permit like the EU Blue Card plus Latvian A2. Citizenship typically takes 5–10 years total with Latvian language, constitution, history, and anthem exams; dual citizenship is restricted for non-EU nationals, and Apostilles are accepted.",
    "spouseNote": "Spouses on family reunification tied to an EU Blue Card or work permit can work freely without a labor-market test, while Digital Nomad dependents get no automatic local work rights."
  },
  "Lebanon": {
    "headline": "No standard PR, working holiday, or digital nomad visa; Vietnamese nationals need an advance visa and employer sponsorship to work.",
    "routeNotes": {
      "sponsored": "Employer obtains Ministry of Labor pre-approval before arrival plus a 1-year renewable General Security residence permit; many professions are reserved for citizens.",
      "unsponsored": "No job-seeker visa; non-sponsored stays are limited to discretionary investor or independent-means permits backed by a cash deposit guarantee."
    },
    "settlementNote": "No standard PR from work; naturalization is discretionary by presidential decree (5-year statutory floor or marriage for foreign women), and dual citizenship is allowed.",
    "spouseNote": "Dependent spouses receive residence only with a notarized non-work attestation and must obtain their own Ministry of Labor work permit to work."
  },
  "Liechtenstein": {
    "headline": "No Digital Nomad or Working Holiday visas. Entry relies on ultra-scarce quota Permit B sponsorship; Permit C takes 5 years (A2) and citizenship takes 30 years with renunciation required.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Permit B for indispensable managers/specialists under strict annual quotas; requires labor-market priority test (no local/EEA/Swiss hire). Counts toward PR.",
      "postgradBridge": "Student Permit L allows study-related work up to 35% of study load with prior approval. No post-study job-seeker visa; temporary L-permit years generally do not count toward Permit C."
    },
    "settlementNote": "Permit C requires 5 continuous years on Permit B (Art. 27 Abs. 3 AuG), German A2, and a civics exam. Citizenship takes 30 years ordinary residence (or 10 years via municipal ballot vote), German B1, and mandatory renunciation of prior citizenship.",
    "spouseNote": "Family reunification for third-country sponsors is tightly vetted (housing, income, insurance). Work rights depend on the sponsor’s permit status and APA approval."
  },
  "Lithuania": {
    "headline": "EU Blue Card from €2,893.68/mo, 2+3-year Startup Visa, and 40 hr/wk student work rights, though there is no Digital Nomad visa and dual citizenship is restricted.",
    "routeNotes": {
      "sponsored": "Quota-exempt Blue Card starts at €3,617.10/mo (1.5x BDU) or €2,893.68/mo (1.2x BDU) in shortage fields; standard work TRPs share a 24,706 annual quota.",
      "unsponsored": "Startup Visa requires Startup Lithuania approval, grants a 2-year TRP (extendable to 5 years), requires €13,836/yr in funds (1x 2026 MMA), and counts toward PR.",
      "postgradBridge": "Degree students may work 40 hrs/wk and show €6,918/yr in funds; graduates get a 12-month job-seeker TRP, and study years count 100% toward PR upon graduation.",
      "workingHoliday": "Lithuania has bilateral youth-mobility schemes with Canada, New Zealand, and Japan, but none with Vietnam."
    },
    "settlementNote": "PR opens after 5 continuous years plus Lithuanian A2 (€57) and Constitution (€21) exams. Citizenship takes 10 continuous years, the same exams, and generally renouncing prior nationality; Vietnam Apostilles are accepted.",
    "spouseNote": "EU Blue Card and Startup Visa holders bypass the 2-year family-reunification wait, and spouses on reunion TRPs can work freely without a separate work permit."
  },
  "Luxembourg": {
    "headline": "High salaries and a 5-year path to dual citizenship, though the EU Blue Card sets a single €65,652/yr floor across all sectors and Vietnam has no DNV or WHV.",
    "routeNotes": {
      "sponsored": "2026 EU Blue Card starts at €65,652/yr (ADEM-exempt, IT discount abolished); standard salaried permits need a 3-week ADEM check and €2,771.33/mo (€3,325.59 skilled).",
      "unsponsored": "No offshore job-seeker visa; self-employed permits (travailleur indépendant) require a business plan, Ministry authorization, and proof of economic interest.",
      "postgradBridge": "Show 80% REVIS (€1,555.52/mo) and work up to 15h/wk; master’s/PhD grads get 12 months to job-hunt or launch (study counts 50% toward PR, 100% toward citizenship).",
      "workingHoliday": "Luxembourg runs a 12-month Working Holiday with 7 partners (AU, CA, CL, JP, NZ, KR, TW), not Vietnam."
    },
    "settlementNote": "EU long-term PR takes 5 years (study counts 50%) with an €80 fee and no language exam. Citizenship takes 5 years (study counts 100%) with €0 filing fee, Sproochentest (A2 speaking/B1 listening), the free Vivre ensemble course, and allows dual nationality.",
    "spouseNote": "Spouses or registered partners joining an EU Blue Card or salaried permit holder get direct labor-market access to work or be self-employed without a separate work permit."
  },
  "Madagascar": {
    "headline": "No standalone nomad or working holiday visa; long stays rely on employer-sponsored work permits or EDBM investor residency.",
    "routeNotes": {
      "sponsored": "Requires a transformable visa, labor-approved contract, and work permit via EDBM; renewable 1–2 year residence cards count toward long-term stay.",
      "unsponsored": "Investor residency via EDBM company setup (SARL/SARLU) has no fixed statutory capital minimum, but authorities review viability and local job creation."
    },
    "settlementNote": "Resident cards scale up to 5–10 years; naturalization requires 5 years’ continuous residence, Malagasy proficiency, and restricts dual citizenship.",
    "spouseNote": "Family-reunification spouses receive residency only and must obtain their own labor-approved work permit to take local employment."
  },
  "Malaysia": {
    "headline": "Easy near-home base for remote workers via DE Rantau ($24,000/yr tech) or Employment Pass work, though Malaysia doubled EP salary floors from 1/6/2026 and PR is tough.",
    "routeNotes": {
      "sponsored": "From 1/6/2026, Employment Pass base floors doubled to 5,000 MYR/mo for Cat III (7,000 MYR in manufacturing, now eligible to bring dependents), 10,000 MYR for Cat II, and 20,000 MYR for Cat I.",
      "remote": "MDEC’s DE Rantau Nomad Pass requires $24,000/yr for tech/digital roles or $60,000/yr for non-tech roles, letting remote workers live locally without a PR track."
    },
    "settlementNote": "MyPR permanent residence is strictly vetted with no automatic upgrade after holding an EP. Citizenship takes at least 10 of 12 years, Malay fluency, and renouncing prior nationality; Malaysia isn’t in Apostille, so Vietnamese documents still need consular legalization.",
    "spouseNote": "Dependant Pass holders under EP Cat I–III and DE Rantau dependents have no automatic work rights and need an employer to sponsor a separate EP or qualifying pass."
  },
  "Maldives": {
    "headline": "Free 30-day tourist arrival with IMUGA, but no standalone digital nomad visa, non-Apostille, and no permanent residence path from work.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Work Visa via Xpat requires quota slots, nationality deposit, and MVR 350/month fee, centered on resorts with no PR credit.",
      "unsponsored": "Business Visa needs pre-approval (MVR 750 per 3 months). Corporate Resident Visa requires USD 250,000 deposit or approved investment for 5 years."
    },
    "settlementNote": "No standard PR from work. Citizenship under Law No. 4/69 takes 12 years, Sunni Muslim adherence, Dhivehi fluency, and renouncing prior citizenship.",
    "spouseNote": "A Dependent Visa grants residence only with no automatic work rights; a spouse must secure an independent Work Visa through Xpat to work."
  },
  "Malta": {
    "headline": "English-speaking EU/Schengen state: €42,000/yr Nomad (4-yr cap, no PR), €45,000 KEI and €30,000 SEI, but 5-yr EU PR requires A2 Maltese.",
    "routeNotes": {
      "sponsored": "Since Aug 2025, SEI requires €30,000/yr gross, EU Blue Card ~€38,100–€38,600+, and KEI €45,000/yr. Standard Single Permit first-time fee is €600.",
      "unsponsored": "No general job-seeker visa without a local degree; Startup Residence requires €25,000 paid-up capital, an innovative business, and 183+ days/yr.",
      "remote": "Nomad Residence Permit requires €42,000/yr gross, 5+ months/yr in Malta to renew up to 4 years total, and does not count toward PR.",
      "postgradBridge": "Prove 75% of minimum wage (~€9,000/yr) and work 20 hrs/wk after 90 days; grads get 9 months to job-hunt, and study years do not count toward PR.",
      "workingHoliday": "Malta runs Working Holiday agreements only with Australia, New Zealand, Japan, and Andorra, not Vietnam."
    },
    "settlementNote": "EU Long-Term Residence takes 5 continuous years on qualifying work permits (excluding study and Nomad), the I Belong course, and MQF Level 2 (A2) Maltese. Statutory naturalization is 5 years in 7 (English or Maltese) with dual citizenship allowed, though ministerial discretion makes approval uncertain and often slower.",
    "spouseNote": "Standard Single Permit holders usually wait 1 year and need ~€22,728/yr net (€50,000+ gross for KEI/SEI fast-track) to sponsor a spouse, who still needs a separate work permit. Nomad dependents cannot work locally."
  },
  "Mauritius": {
    "headline": "MUR 50,000/month unlocks the Professional Occupation Permit; the free 1-year Premium Visa covers remote work but gives zero PR credit.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Occupation Permit (Professional) requires MUR 50,000/month (~$1,069) basic salary after 2025/2026 reforms and counts toward the 20-year PRP.",
      "unsponsored": "Self-Employed OP requires $50,000 initial transfer (MUR 2M turnover by yr 3); Investor OP requires $100,000 (MUR 5M by yr 3). Both count toward PR.",
      "remote": "Premium Travel Visa is free for 1 year (renewable) with $1,500/month foreign income; no local labor-market work and zero credit toward Permanent Residence.",
      "postgradBridge": "Local graduates apply for YPOP within 6 months of results with MUR 25,000/month (~$535) salary; up to 3 years validity and transitions to standard OP."
    },
    "settlementNote": "2025/2026 reforms extended the 20-year PRP wait from 3 to 5 years (no language test). Naturalisation takes 5 to 7 years, English or French, dual allowed.",
    "spouseNote": "Dependent spouses do not get automatic work rights; they must obtain their own Occupation Permit or an employer-sponsored Work Permit before working."
  },
  "Mexico": {
    "headline": "No standalone Digital Nomad visa; remote workers use Residente Temporal (4-year PR, no exam), though naturalizing requires renouncing your old passport.",
    "routeNotes": {
      "sponsored": "A registered Mexican employer secures an INM NUT authorization, then you interview in Hanoi and exchange for your card within 30 days of arrival.",
      "unsponsored": "No job-seeker visa exists; MXN 1,344,373 in savings qualifies for residency, though local Mexican employment still requires INM permission.",
      "remote": "Remote earners use Residente Temporal with MXN 79,771/month net over 6 months (or MXN 1,344,373 saved); 4 straight years lead to PR.",
      "postgradBridge": "No open post-study job-seeker visa and study years don’t count toward PR, though graduates with a job offer can switch inside Mexico.",
      "workingHoliday": "Mexico only runs Vacaciones y Trabajo with New Zealand, France, Chile, Colombia, and Peru, not Vietnam."
    },
    "settlementNote": "Four consecutive years on non-student Residente Temporal lead straight to PR with no language exam. Citizenship takes 5 years (2 via a Mexican spouse or child) plus ~A2 Spanish and history exams; naturalized citizens must renounce their prior citizenship.",
    "spouseNote": "Spouses under Unidad Familiar get 50% off INM card fees but must apply separately to INM for permission to work or run a business locally."
  },
  "Moldova": {
    "headline": "Offers an e-Visa, a 2025 digital nomad permit, a 7% IT Park single tax, open spouse work rights, and dual citizenship; no post-study job-seeker visa.",
    "routeNotes": {
      "sponsored": "Type D/AM visa plus an IGM work residence permit; 2026 minimum wage is 6,300 MDL/month (~$335 USD), valid 1–2 years and counting toward PR.",
      "unsponsored": "Invest 522,000 MDL (~$27,796 USD) in an SRL or create one average-wage job for a 2-year PR-eligible permit; MITP offers a 7% single tax and IT permits up to 4 years.",
      "remote": "Article 37² (effective Sept 2025) grants a renewable 2-year remote-work permit for foreign-entity work requiring 52,200 MDL/month (~$2,780 USD) over the prior 6 months."
    },
    "settlementNote": "Permanent residence opens after 5 continuous years (3 if married to a citizen) with Romanian proficiency. Under Law No. 253/2025, citizenship takes 10 years (8 stateless, 3 marriage), B2 Romanian, a Constitution exam, and allows dual nationality.",
    "spouseNote": "Under Article 40 of Law No. 200/2010, family-reunification spouses may work, freelance, or run a business in Moldova without a separate work permit."
  },
  "Monaco": {
    "headline": "Zero personal income tax, no remote or WHV route; residency requires strict employer sponsorship or a €500,000+ bank deposit.",
    "routeNotes": {
      "sponsored": "Employers must clear statutory hiring priority at Service de l’Emploi; permits progress from 1-year to 3-year and 10-year cards.",
      "unsponsored": "Requires a French long-stay Type D visa first, local housing, and bank reference (commonly €500,000+ deposit, €1M+ at major banks).",
      "postgradBridge": "1-year student residency tied to study; no post-study job-seeker visa exists, so working requires a separate sponsored permit."
    },
    "settlementNote": "10 years of continuous stay unlocks the 10-year card; citizenship needs 10 years after age 18, French, Prince’s decree, no dual nationality.",
    "spouseNote": "Dependent spouses of foreign residents do not get automatic work rights and must obtain a separate employer-sponsored work permit."
  },
  "Mongolia": {
    "headline": "No remote visa; Vietnamese get 30-day visa-free entry. Work requires HG/C sponsorship (2x min-wage employer fee) and PR faces a strict 0.5% population cap.",
    "routeNotes": {
      "sponsored": "HG (C-class) work visa, 1-year renewable; employer runs a 14-day local ad and pays 1,584,000 MNT/mo (~$437 USD, 2x 792,000 MNT min wage). Counts toward PR.",
      "unsponsored": "No job-seeker visa. Investor (T/B1) route requires $100,000 USD capital and ≥25% equity; 1-year initial permit, up to 3-year renewals. Counts toward PR.",
      "workingHoliday": "Mongolia runs a bilateral Work and Holiday pact with Australia only (capped, ages 18–30); it is not open to Vietnamese passports."
    },
    "settlementNote": "PR requires 5 legal years under a strict 0.5% population cap (0.17% per country). Citizenship needs 5 years, Mongolian exam, and renouncing prior nationality.",
    "spouseNote": "Dependents on family (F) visas can reside locally but lack open work rights; taking a local job requires their own employer-sponsored work permit."
  },
  "Montenegro": {
    "headline": "Outside EU and Schengen with strict single-citizenship rules; Digital Nomad (2+2 yrs) and €150k property permits exist but exclude PR.",
    "routeNotes": {
      "sponsored": "Employer-sponsored work permit or d.o.o. director (>51% owners must show €5,000/yr in taxes and contributions since Jan 2026); counts toward PR.",
      "unsponsored": "Property TRP requires €150,000 municipal tax-base value (since Jan 17, 2026), grants no work rights, and is excluded from PR.",
      "remote": "Digital Nomad permit requires 3× minimum wage (€1,800–€2,400/mo net), 0% tax on foreign income, 2+2 yrs max, and zero PR credit."
    },
    "settlementNote": "PR after 5 yrs qualifying TRP (max 10 mo total absence) and basic language test; citizenship after 10 yrs requires renouncing prior citizenship.",
    "spouseNote": "Spouses can join via family reunification (except seasonal workers), but work access depends on the sponsor’s status and labor authorization."
  },
  "Morocco": {
    "headline": "Vietnamese passports qualify for direct e-Visa on acces-maroc.ma; long-term stay runs via ANAPEC/CTE work contracts, SARL setup, or visitor cards.",
    "routeNotes": {
      "sponsored": "Employers file a CTE contract on Taechir after a 30-day ANAPEC labor test; managers, shareholders, and CFC firms are exempt from ANAPEC.",
      "unsponsored": "No job-seeker visa exists; you can open a 100% foreign-owned SARL or seek a non-working visitor card with proof of means, subject to local review."
    },
    "settlementNote": "4 continuous legal years qualify for a 10-year residence card under Law 02-03; 5 years plus Arabic allow discretionary citizenship with dual status.",
    "spouseNote": "Spouses of foreign workers need their own ANAPEC-approved CTE contract to work locally; spouses of Moroccan citizens are exempt and work freely."
  },
  "Namibia": {
    "headline": "Namibia offers a 6-month remote visa with no PR credit; work permits are renewable, and citizenship requires 10 years plus renunciation.",
    "routeNotes": {
      "sponsored": "Employer must advertise locally, prove no qualified Namibian is available, and nominate a local understudy; permits last 1 to 2 years and renew.",
      "unsponsored": "Business investor permit via NIPDB lasts up to 5 years with no fixed capital floor, judged on job creation, skills transfer, and priority sectors.",
      "remote": "Digital Nomad Visa requires USD 2,000/mo solo (plus USD 1,000 spouse, USD 500 child), lasts 6 months, cannot renew for 12 months, and gives no PR credit."
    },
    "settlementNote": "Permanent residence is typically sought after 5 years of continuous work stay on a discretionary basis; citizenship takes 10 years and requires renouncing prior nationality.",
    "spouseNote": "Dependent permits cover legally married opposite-sex spouses only; local employment requires separate work authorization or explicit endorsement."
  },
  "Nepal": {
    "headline": "No live digital nomad visa, working holiday, or work-based PR; naturalization is restricted, dual citizenship is barred, and non-Apostille.",
    "routeNotes": {
      "sponsored": "Employers must clear a labor-market check and obtain a Department of Labor permit plus MoHA approval; annual Working Visa ($75/mo private) gives no PR credit.",
      "unsponsored": "Business Visa via DoI requires NPR 20M (~$134,517) minimum FDI (waived for eligible IT industries); the $20,000/yr Residential route is typically for retirees."
    },
    "settlementNote": "Nepal offers no standard permanent residence from work visas. Naturalization is largely restricted to marriage or rare discretion, requires Nepali literacy, and bars dual citizenship.",
    "spouseNote": "Dependent or relationship visas let spouses reside in Nepal but grant no automatic work rights; paid employment requires their own employer-sponsored work permit."
  },
  "Netherlands": {
    "headline": "English-friendly job market with a 12-month Zoekjaar permit (Dutch or top-200 grads) and 5-year PR, though study/Zoekjaar years don’t count toward PR and dual citizenship is restricted.",
    "routeNotes": {
      "sponsored": "2026 IND thresholds (excl. 8% holiday pay) via a recognized sponsor: €4,357/mo under 30, €5,942 at 30+ or standard Blue Card (€4,754 shortage/recent grad), and €3,122 after Zoekjaar.",
      "unsponsored": "Grads from Dutch or top-200 global universities (in 2 of QS, THE, ARWU) within 3 years can take the 12-month unsponsored Zoekjaar permit, which doesn’t count toward national PR.",
      "postgradBridge": "Dutch university grads get a 12-month Zoekjaar stay and a reduced €3,122/mo Kennismigrant threshold, though study and Zoekjaar years don’t count toward 5-year PR.",
      "workingHoliday": "The Netherlands has a Working Holiday program, but Vietnam isn’t a partner country."
    },
    "settlementNote": "Both PR and citizenship require 5 continuous years on non-temporary permits plus the Dutch A2 integration exam. Naturalization usually requires renouncing prior nationality with narrow exceptions, and Vietnam Apostilles are accepted.",
    "spouseNote": "Registered partners or spouses of Kennismigrant or EU Blue Card holders get free labor-market access and can work or be self-employed without a separate work permit."
  },
  "New Zealand": {
    "headline": "Offers a 200/yr Working Holiday quota for Vietnam, up to 3-year Post-Study Work Visas, and a clear 6-point SMC or Green List path to Resident Visa and 5-year citizenship.",
    "routeNotes": {
      "sponsored": "From 10/3/2025, AEWV dropped its rigid median-wage rule (market pay applies), while the 35.00 NZD/hr median (from 9/3/2026) still governs 6-point SMC and Green List PR.",
      "postgradBridge": "Students show 20,000 NZD/yr in living funds, can work 25 hrs/wk during term, and qualify for an open Post-Study Work Visa of up to 3 years depending on degree level.",
      "workingHoliday": "Open to Vietnamese citizens aged 18–30 with a 3+ year degree, IELTS 4.5+, and 4,200 NZD (200 spots/yr, 12-month stay, max 3 months per employer)."
    },
    "settlementNote": "Holding a Resident Visa for 2 years with conditions met upgrades to an indefinite PRV. Citizenship takes 5 resident years (240+ days/yr, 1,350+ days total) with no non-English exam, dual citizenship allowed, and Apostilles accepted.",
    "spouseNote": "AEWV holders in ANZSCO 1–3 jobs earning 80% of the median wage (28.00 NZD/hr) can sponsor an open partner work visa (levels 4–5 are tighter), and spouses get full-time work rights on SMC or Green List filings."
  },
  "Nicaragua": {
    "headline": "Vietnamese ordinary passports require prior Category C Visa Consultada; 90/10 quota, no remote visa, automatic 3-yr PR repealed, and dual citizenship banned from Jan 2026.",
    "routeNotes": {
      "sponsored": "One-year renewable temporary work residency requires a MITRAB-certified contract under Article 14’s 90% Nicaraguan / 10% foreign staff quota unless an exception applies.",
      "unsponsored": "Rentista ($750 historic floor, up to $1,250 cited in practice), Pensionado (age 45+), and Inversionista ($30,000 minimum) now run as temporary residency under DGME."
    },
    "settlementNote": "Law 1228 ended automatic permanent residency after 3 temporary years. Since Jan 16, 2026, Law 1268 bans dual citizenship except for Central Americans by birth.",
    "spouseNote": "Dependent residency grants stay rights only, not automatic work authorization; spouses need their own MITRAB-certified contract and work permit to work locally."
  },
  "Nigeria": {
    "headline": "Nigeria has no digital nomad or working holiday visa; long-term work requires an employer-held Expatriate Quota slot and e-CERPAC.",
    "routeNotes": {
      "sponsored": "Employers must hold an Interior Ministry Expatriate Quota slot to sponsor an STR visa and renewable 1–2 year e-CERPAC, with local understudy rules.",
      "unsponsored": "Foreign-owned firms need a Business Permit with ₦100M minimum share capital (~$71,400); N3A investor permanent residence starts at $250,000."
    },
    "settlementNote": "Permanent residence runs through investor tiers or 5-year spousal residency; naturalization requires 15 years, community assimilation, and renouncing prior citizenship.",
    "spouseNote": "Dependent spouses on an R2B e-CERPAC cannot work locally; employment requires an employer-sponsored quota slot and their own work e-CERPAC."
  },
  "North Macedonia": {
    "headline": "No digital nomad or working holiday visa; Vietnamese nationals mainly use quota-bound work permits or a EUR 5,000 DOO/DOOEL company.",
    "routeNotes": {
      "sponsored": "Requires an employer sponsor under the annual quota and labor market test; 1-year renewable TRP counts toward the 5-year PR clock.",
      "unsponsored": "Form a DOO/DOOEL with EUR 5,000 minimum capital and appoint yourself manager for a TRP; the EUR 40,000 property route is EU/OECD only.",
      "postgradBridge": "Full-time students at approved programs may work up to 90 hours/month in term and full-time in summer; no post-study job-seeker visa exists."
    },
    "settlementNote": "PR takes 5 years continuous stay (max 6m single / 10m total absence); citizenship takes 7 years (was 8), basic Macedonian, and usually renunciation.",
    "spouseNote": "Sponsor generally needs 1 year legal residence for family reunification; the spouse must obtain a separate work permit to work locally."
  },
  "Norway": {
    "headline": "Fast 3-year PR on a Skilled Worker permit (from 545,400 NOK/yr), though public universities now charge tuition, study/job-hunt years don’t count toward PR, and there’s no Digital Nomad visa.",
    "routeNotes": {
      "sponsored": "Skilled Worker needs a bachelor’s (or 3-year trade qualification) plus an offer from 545,400 NOK/yr (624,700 NOK for master’s), counting straight toward 3-year PR.",
      "postgradBridge": "Students pay 50,000–300,000+ NOK/yr in tuition, show 170,368 NOK/yr living funds, work 20 hrs/wk, and get 12 months to job-hunt, though none counts toward PR.",
      "workingHoliday": "Norway only runs Working Holiday agreements with a few countries like Australia, Canada, Japan, New Zealand, and Argentina, excluding Vietnam."
    },
    "settlementNote": "PR takes 3 qualifying years, self-supporting income (~341,373 NOK/yr), A2 spoken Norwegian, and a social studies test. Citizenship takes 8 of 11 years (or 6 of 10 with high income) plus Norwegian B1, and dual citizenship has been allowed since 1/1/2020.",
    "spouseNote": "Once granted family reunification linked to a Skilled Worker meeting the 3.2G income floor, a spouse can work in any industry without a separate work permit."
  },
  "Oman": {
    "headline": "0% personal income tax until 2028 (then 5% above OMR 42,000/year), but no digital nomad visa, no standard PR, and 15 years to citizenship.",
    "routeNotes": {
      "sponsored": "Requires employer sponsorship for an Employment Visa and Resident Card; tight Omanisation quotas reserve 200+ job titles for citizens, expanding into IT through 2027.",
      "unsponsored": "No job-seeker or freelance visa. The 10-year Golden Residency (updated Sept 2025) requires at least OMR 200,000 (~USD 520,000) in ITC property, equity, bonds, or a 5-year deposit.",
      "postgradBridge": "Licensed institutions sponsor 1–2 year Student Visas with no automatic work rights, no post-study job-seeker permit, and no credit toward settlement."
    },
    "settlementNote": "No standard work-to-PR path exists. Royal Decree 17/2025 cut naturalization from 20 to 15 years of continuous residence, requiring Arabic fluency and no dual citizenship.",
    "spouseNote": "ROP’s English portal lists an OMR 600/month salary floor (reportedly lowered to OMR 300 in some categories) plus a lease; spouses need a separate work permit to work."
  },
  "Pakistan": {
    "headline": "Pakistan offers free prior-arrival tourist and business visas to Vietnam, accepts Apostilles, but has no standard work-to-PR path.",
    "routeNotes": {
      "sponsored": "Work Visa requires an SECP-registered employer, sponsorship letter, and BOI/security clearance; issued up to 2 years (renewable) with no PR credit.",
      "unsponsored": "Vietnam qualifies for Pakistan’s fee-waived 126-country Business Visa Prior to Arrival; 5-year multi-entry needs a local invite, no job-seeker visa."
    },
    "settlementNote": "No standard PR from work. Naturalization under the 1951 Act needs 5 years’ residence (12 mo + 4 of 7 yrs), is discretionary, and bars dual citizenship with Vietnam.",
    "spouseNote": "Dependent or family visas grant stay only and do not authorize local work; a spouse must qualify for an independent sponsored Work Visa."
  },
  "Palau": {
    "headline": "No work-based PR or naturalization for non-Palauans; RNS.id Digital Residency is a digital ID only, not a visa or physical residency permit.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Foreign Worker Permit via the Ministry of Human Resources requires a local labor check, annual renewal, and earns no PR credit.",
      "unsponsored": "No standalone digital nomad visa; investors may pursue a Foreign Investment Approval Certificate (FIAC) via the FIB for an Investor Visa, with no PR credit."
    },
    "settlementNote": "Palau has no standard work-based PR, and Article III restricts citizenship to Palauan ancestry; dual citizenship has been allowed for Palauans since 2008.",
    "spouseNote": "Dependents on a dependent permit cannot automatically work locally and must obtain their own work permit under Palau’s labor and foreign investment laws."
  },
  "Panama": {
    "headline": "Vietnam is excluded from Friendly Nations and Working Holiday; Remote Worker visa needs $36k/year (9+9 mo, no PR credit), and naturalization bans dual citizenship.",
    "routeNotes": {
      "sponsored": "Requires a separate MITRADEL work permit under Decree 6/2023. Firms face 10% ordinary and 15% specialist quotas, and many professions are reserved for citizens.",
      "unsponsored": "Qualified Investor grants direct PR: $300k new-build property, $500k resale or securities, or $750k private-bank CD. Forestry starts at $100k.",
      "remote": "Short-Stay Visa for Remote Workers requires $36,000/year foreign income, lasts 9+9 months, forbids local work, and does not count toward residency.",
      "postgradBridge": "No standalone post-study job-seeker visa exists, and students cannot hold general jobs. Only 6+ consecutive years of study unlocks a long-term PR path."
    },
    "settlementNote": "PR takes 2 years under Self-Economic Solvency or is direct for Qualified Investors. Citizenship requires 5 years of PR (3 via marriage), Spanish, civics, and renouncing origin nationality.",
    "spouseNote": "Dependents must obtain a separate MITRADEL work permit. Spouses of Panamanian citizens receive local-labor treatment; others face standard quota rules."
  },
  "Papua New Guinea": {
    "headline": "PNG offers employer-sponsored work and IPA-certified investor visas, with no digital nomad or working holiday route and dual citizenship closed to Vietnam.",
    "routeNotes": {
      "sponsored": "Employers obtain a DLIR Work Permit (1–3 yrs, renewable) with a Training and Localisation Plan, plus an ICA Working Resident Visa; time counts toward PR eligibility.",
      "unsponsored": "Requires IPA company registration and Foreign Enterprise Certification before ICA investor entry; no standalone freelancer or digital nomad visa exists."
    },
    "settlementNote": "PR needs 5 yrs lawful residence in qualifying executive or investor classes; citizenship takes 8 yrs (s.67) with Tok Pisin/Hiri Motu, and Vietnam isn’t on the dual list.",
    "spouseNote": "Spouses on a Dependent Visa don’t receive automatic work rights; they need an independent job offer and their own DLIR Work Permit to work locally."
  },
  "Paraguay": {
    "headline": "No standalone digital nomad visa, but 2-year Temporary Residency gives full work rights and leads to PR with no language exam.",
    "routeNotes": {
      "sponsored": "Under Law 6984/2022, in-country Temporary Residency lasts 2 years with no large bank deposit required, issuing a Paraguayan Cédula with full work rights.",
      "unsponsored": "The SUACE investor track (minimum USD 70,000 investment plan over 10 years) grants direct Permanent Residency without waiting 2 years.",
      "remote": "There is no standalone remote-worker visa; remote earners obtain Temporary Residency, register an RUC tax ID, and pay 0% IRP on foreign-source income.",
      "postgradBridge": "Students hold 2-year Temporary Residency under Law 6984/2022; no separate job-seeker visa exists, though this time counts toward Permanent Residency."
    },
    "settlementNote": "After 2 years of Temporary Residency, PR requires no language test (visit once every 3 years to keep it). Citizenship takes 3 years of PR; dual nationality is treaty-restricted.",
    "spouseNote": "Accompanying spouses obtain full, open work rights once their own residency and Paraguayan Cédula are issued."
  },
  "Peru": {
    "headline": "Peru requires tourist visas for Vietnamese passports, but work, passive-income, and investor routes lead to 3-year permanent residency.",
    "routeNotes": {
      "sponsored": "Trabajador Residente requires an MTPE-approved contract under 20% headcount and 30% payroll caps; issued for 1 year and counts toward PR.",
      "unsponsored": "Rentista requires USD 1,000/month passive income (+USD 500/dependent). Inversionista requires PEN 500,000 (~USD 143,184) and hiring 5 locals.",
      "remote": "Nómada Digital was legislated in Nov 2023 (DL 1582, 365 days) but still lacks implementing regulations and TUPA filing procedures in 2026.",
      "postgradBridge": "Formación Residente bars regular work outside academic internships, offers no post-study job-seeker visa, and generally excludes PR credit."
    },
    "settlementNote": "3 years legal residence for PR (no language test). Citizenship is 2 years under Ley 26574 (rising to 5 under Ley 32421 once enacted); dual allowed.",
    "spouseNote": "Spouses on Familiar de Residente may work for local employers or self-employ once registered for a Peruvian RUC tax ID with SUNAT."
  },
  "Philippines": {
    "headline": "ASEAN 30-day visa-free stays can extend up to 36 months without work rights; EO 86’s Digital Nomad Visa is not live yet, and PR requires reciprocity.",
    "routeNotes": {
      "sponsored": "A 9(g) work visa requires a prior DOLE AEP, PhilJobNet/PESO labor-market posting (newspaper ad mandate dropped), and an Understudy Training Program.",
      "unsponsored": "SIRV requires a $75,000 equity investment (age 21+); SRRV lowered its minimum age to 40 in Sep 2025 ($50k deposit, or $25k with a $1k lifetime pension).",
      "remote": "EO 86 (signed Apr 2025) authorized a 1-year renewable DNV with reciprocity, but no application portal, IRR, or income floor is live as of late 2026."
    },
    "settlementNote": "Both 13(a) marriage and 13 quota (50/nationality/year) require reciprocity, often routing Vietnamese spouses to TRV. CA 473 naturalization takes 10 years (5 fast-track).",
    "spouseNote": "9(g) dependents cannot work automatically and need their own AEP/9(g); 13(a) spouses of Filipinos are AEP-exempt, though Vietnam’s reciprocity status is restricted."
  },
  "Poland": {
    "headline": "Attainable 2026 EU Blue Card floor (13,355.34 PLN/mo gross), 5-year EU PR, and dual citizenship allowed, though students must pick a Ministry-approved university to keep work rights.",
    "routeNotes": {
      "sponsored": "The 2026 EU Blue Card requires 13,355.34 PLN/mo gross, a 6+ month contract, and a degree (or 3 yrs IT / 5 yrs other experience); lower-paid roles use standard Karta Pobytu permits.",
      "postgradBridge": "Full-time students at Ministry-approved universities can work without a permit, and grads can apply for a temporary residence card to job-hunt or start a business.",
      "workingHoliday": "Poland has bilateral Working Holiday agreements, but not for Vietnamese passports."
    },
    "settlementNote": "Workers usually target the 5-year EU Long-Term Resident card (rather than Karta Stałego Pobytu for Polish ancestry or marriage). Citizenship via voivode recognition takes 2–3 more years on PR plus a state Polish B1 exam; dual citizenship is allowed and Vietnam Apostilles work after 11/9/2026.",
    "spouseNote": "Spouses joining an EU Blue Card or qualifying residence-permit holder (2+ years or research) can work freely without a separate work permit."
  },
  "Portugal": {
    "headline": "Portugal still offers 5-year PR via D8, D7, D4, or sponsored work, while citizenship rose to 10 years in May 2026.",
    "routeNotes": {
      "sponsored": "Work visas now require consular approval before arrival: D1 starts at €920/month, D3 at €1,074–€1,611/month, and EU Blue Card around €2,100–€2,200+/month.",
      "unsponsored": "General job-seeker visas closed in October 2025 (leaving a tricky high-skill track), while D7 passive income stays open from €920/month.",
      "remote": "The D8 Digital Nomad visa requires remote income from outside Portugal of at least €3,680/month gross (4x the 2026 minimum wage), averaged over 3 months.",
      "postgradBridge": "D4 students pay €1,500–€3,500/year at public universities, show €11,040/year in funds, and may work part-time; after graduation you need an employer sponsor.",
      "workingHoliday": "Portugal runs a youth mobility scheme with select partner countries, not Vietnam."
    },
    "settlementNote": "Permanent residence stays at 5 legal years with A2 Portuguese and steady income. Since May 19, 2026, citizenship takes 10 years from residence-card issuance, with dual nationality allowed.",
    "spouseNote": "Spouses joining D8, D7, D1, D3, or EU Blue Card holders can work or self-employ freely once they get an AIMA card, though AIMA reunion waits can be long."
  },
  "Qatar": {
    "headline": "Zero income tax and no-NOC job switching, but no digital nomad or job-seeker visa and permanent residency is capped at 100 approvals per year.",
    "routeNotes": {
      "sponsored": "Employer sponsor required for QID. Minimum wage is QAR 1,000 plus 500 housing and 300 food; no NOC is needed to switch jobs and salary PIT is 0%.",
      "unsponsored": "No general job-seeker or freelance visa. Property residency starts at USD 200,000 (renewable temporary) or USD 1M (permanent residency privileges).",
      "postgradBridge": "Universities sponsor student residency without open off-campus work rights or a post-study job-seeker visa. You must secure an employer before graduating."
    },
    "settlementNote": "Permanent Residency Card requires 20 consecutive years (10 if born in Qatar), Arabic proficiency, and a 100/year quota. Citizenship takes 25 years; dual banned.",
    "spouseNote": "Family sponsors need QAR 10,000/month (or 6,000 with employer housing) in a specialized role. Spouses need a separate work permit to work legally."
  },
  "Romania": {
    "headline": "Full Schengen since Jan 2025 with EU Blue Card from 9,192 RON/mo, while Digital Nomad demands 27,576 RON/mo and skips PR.",
    "routeNotes": {
      "sponsored": "EU Blue Card (D/AM1, up to 3 yrs) needs 9,192 RON/mo gross (IT accepts 3/7 yrs’ experience) and sits outside annual quotas.",
      "unsponsored": "No job-seeker visa; Commercial Activity (D/AC) needs €50,000 capital and 10 jobs (€70,000 and 15 jobs for SA shareholders).",
      "remote": "Digital Nomad (D/AS) requires 27,576 RON/mo gross over 6 months (3× avg wage), a 3+ yr foreign firm, and skips PR.",
      "postgradBridge": "Prove 4,325 RON/mo (6+ mos) and work up to 6 hrs/day; graduates get 9 months to job-hunt, with study counting 50% toward PR.",
      "vocational": "D/AM2 permits (via workinromania.gov.ro) share a 90,000/yr quota, Shortage List only, from 4,325 RON/mo gross.",
      "workingHoliday": "Romania has Working Holiday agreements with select partners such as South Korea, not Vietnam."
    },
    "settlementNote": "Long-term PR takes 5 continuous years (study 50%, Digital Nomad 0%) plus A2 Romanian from Jan 1, 2027. Citizenship takes 8 years (5 married to a Romanian), B1 Romanian, and allows dual nationality.",
    "spouseNote": "Blue Card spouses join immediately and work freely; standard work-permit holders wait 1 year to sponsor, while Digital Nomad dependents lack automatic work rights."
  },
  "Russia": {
    "headline": "Russia’s cleanest paths are HQS/VKS employer sponsorship (facing a sharp March 2027 salary hike) or graduating with a red diploma straight to VNZh.",
    "routeNotes": {
      "sponsored": "VKS bypasses quotas, grants up to 3 years, and leads straight to VNZh; the floor stays 750,000 RUB/quarter through February 2027, jumping to 717,000 RUB/month (358,500 in priority fields) on March 1, 2027.",
      "unsponsored": "Standard RVP temporary residence relies on annual regional quotas, and Decree 702 does not apply to Vietnamese citizens.",
      "postgradBridge": "Full-time public university students can work without a separate permit; red-diploma grads apply straight for VNZh skipping RVP, while regular grads need work or quota RVP."
    },
    "settlementNote": "Standard applicants hold quota RVP for at least 8 months before VNZh (VKS and red-diploma grads skip this step), then stay 5 continuous years on VNZh (under 90 days abroad/year) and pass Russian, history, and law exams for citizenship; dual nationality is allowed.",
    "spouseNote": "VKS spouses get simplified work permits exempt from quotas and VKS salary floors, while RVP holders may work freely only inside their issuing region."
  },
  "Rwanda": {
    "headline": "Free 30-day entry waiver via La Francophonie, no digital nomad or Working Holiday visa; 10-year Class L-1 PR and 15-year citizenship.",
    "routeNotes": {
      "sponsored": "Employer-sponsored H1/H2 permits filed via IremboGov cost 150,000 RWF (~$102 USD), run 1 to 3 years, and count toward 10-year PR.",
      "unsponsored": "Sector-based investor and entrepreneur permits (RDB setup plus office inspection) and a 90-day job-search visa exist, with no points-based route.",
      "postgradBridge": "U1 student permits carry no open work rights; the P2 permit (50,000 RWF, up to 1 year) requires a job contract, with no standalone job-seeker visa."
    },
    "settlementNote": "Class L-1 permanent residence requires 10 years of legal stay with no language exam. Citizenship takes 15 continuous years, an official-language oath (Kinyarwanda, English, or French), and allows dual nationality.",
    "spouseNote": "Spouses receive an M2 dependent permit matching the principal’s validity, but need their own separate work permit to take paid local employment."
  },
  "Saint Kitts and Nevis": {
    "headline": "No active digital nomad visa; annual Work Permits count toward ~7-year PR, with 14-year naturalization or direct CBI from $250,000 USD.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Work Permits require a local labour market test (typically 3 weeks of ads), renew annually, and count toward long-term residence.",
      "unsponsored": "The CBI programme grants direct citizenship from $250,000 USD (SISC), $325,000 USD (approved real estate), or $600,000 USD (private home), plus fees."
    },
    "settlementNote": "Permanent residence typically opens after 7 years of continuous lawful stay. Citizenship under the 1984 Act takes 14 years of ordinary residence (or direct CBI) and allows dual nationality.",
    "spouseNote": "Spouses may hold dependent residency, but employment rights are not automatic; taking local work requires their own Work Permit and labour market test."
  },
  "Saint Lucia": {
    "headline": "Remote workers get Live It for 12 months (EC$190 fee), while long-term settlement relies on work permits or CIP from $240,000 USD.",
    "routeNotes": {
      "sponsored": "Employers apply for a work permit through the Department of Labour after proving local recruitment efforts; renewed annually.",
      "unsponsored": "CIP grants direct citizenship from $240,000 USD (NEF donation) or $300,000 USD in approved real estate or bonds plus fees.",
      "remote": "Live It allows up to 12 months for EC$190 with no fixed income floor, bars local employment, and does not count toward PR."
    },
    "settlementNote": "Permanent residence typically requires 5 years of legal stay and citizenship 7 years (or direct via CIP); dual citizenship is allowed.",
    "spouseNote": "Dependent spouses do not get automatic work rights and must obtain their own employer-sponsored work permit."
  },
  "Saint Vincent and the Grenadines": {
    "headline": "90-day visa-free entry for Vietnam; no standalone nomad visa or live CBI yet, with PR and citizenship aligned around 7 years.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Work Permit via the Prime Minister’s Office with Cabinet approval and local job-ad proof; stays over 6 months require Temporary Residence.",
      "unsponsored": "No live CBI program yet (listed as coming soon). Self-Employed Work Permit or an Alien’s Land-Holding Licence for property buyers exist via PMO."
    },
    "settlementNote": "PMO guidance sets 7 consecutive years of Temporary Residence (or an Alien’s Land-Holding Licence) for PR; citizenship also tracks 7 years, and dual nationality is allowed.",
    "spouseNote": "Dependents declared on the permit must hold matching Temporary Residence and have no automatic work rights; working locally requires a separate Work Permit."
  },
  "Samoa": {
    "headline": "Free 90-day visitor visa on arrival, no digital nomad or working holiday visa; long-term stay relies on employer sponsorship or investment.",
    "routeNotes": {
      "sponsored": "Samoan employer sponsors Form MPMC101 with MCIL labor-market checks; fee is SAT 900 offshore or SAT 1,800 onshore, renewable and counts toward residency.",
      "unsponsored": "Business and Investment TRP requires an MCIL Investment Certificate, company registration, and business license; capital is reviewed case-by-case outside restricted sectors."
    },
    "settlementNote": "Cabinet governs permanent residence quotas; 5 years of continuous PR qualifies for citizenship with no statutory language test, and dual citizenship is allowed.",
    "spouseNote": "Accompanying spouses receive dependent permits (SAT 200 to SAT 450) but need their own sponsored Employment Permit to work locally in Samoa."
  },
  "San Marino": {
    "headline": "San Marino offers no standalone digital-nomad visa or working-holiday access for Vietnam, leaving quota-based work permits or high-capital elective residency.",
    "routeNotes": {
      "sponsored": "Requires an employer sponsor and Labour Office approval under annual flow quotas; temporary and seasonal permits are capped at 12 months and can accrue toward residency.",
      "unsponsored": "Elective residency requires €500,000 in property or a €600,000 10-year deposit; atypical residency sets a €10,000 minimum substitute tax (6% flat tax for eligible retirees)."
    },
    "settlementNote": "Apply for ordinary residency after 5 years of continuous permits; naturalization takes 20 years (10 for spouses) with B1 Italian, and Law 27/2026 allows dual citizenship.",
    "spouseNote": "Spouses can join via family reunification with adequate income and housing; local employment requires separate clearance and Labour Office registration."
  },
  "Saudi Arabia": {
    "headline": "Zero personal income tax on salaries, no remote-work or post-study job-seeker visa, and paid Premium Residency as the only clear permanent-stay path.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Iqama managed via Qiwa with 0% salary income tax. Job transfers open after 12 months with notice, though Nitaqat Saudization quotas limit hiring.",
      "unsponsored": "Premium Residency offers 7 tracks: Special Talent (SAR 14k-80k/mo), Gifted, Entrepreneur (SAR 400k-15M), Investor (SAR 7M), Real Estate (SAR 4M), Limited (SAR 100k/yr), and Unlimited (SAR 800k one-off).",
      "postgradBridge": "Student Iqama bars open off-campus work, allowing only on-campus roles such as RA/TA. There is no post-study job-seeker visa and no PR credit."
    },
    "settlementNote": "Standard Iqama earns no automatic PR; permanent stay is via Unlimited Premium Residency (SAR 800,000 one-off, no language exam). Citizenship requires 10+ years, fluent Arabic, points review, Royal approval, and bans dual nationality.",
    "spouseNote": "Dependent Iqama spouses incur a SAR 400/month levy and need separate employer sponsorship or an Ajeer work permit. Premium Residency spouses are levy-exempt and can work freely in the private sector."
  },
  "Senegal": {
    "headline": "No standalone digital nomad or working holiday visa; long-term stay runs through an approved work contract or SUARL/SARL company, with 10-year citizenship and dual nationality.",
    "routeNotes": {
      "sponsored": "Employers must get the written contract approved by the Direction du Travail before work starts; the 5-year renewable CIE accrues toward 10-year naturalization.",
      "unsponsored": "No job-seeker or passive investor visa; foreigners can own 100% of a SUARL/SARL via APIX (no OHADA minimum capital; ~100,000 XOF advised) to apply for a 5-year CIE."
    },
    "settlementNote": "Senegal issues no standalone permanent residence card; the 5-year renewable Carte d’identité d’étranger serves as long-term stay. Citizenship requires 10 years (5 years via marriage or public service), integration, and allows dual citizenship.",
    "spouseNote": "Dependent spouses receive a family-based Carte d’identité d’étranger for residence, but need their own Direction du Travail-approved contract to work locally."
  },
  "Serbia": {
    "headline": "Serbia lacks a standalone Digital Nomad or Working Holiday visa, but the 3-year Single Permit cuts PR to 3 years with no language test and open spouse work rights.",
    "routeNotes": {
      "sponsored": "The unified Single Permit combines work and residence for up to 3 years via welcometoserbia.gov.rs after a 10-day NES test, paying at least 88,265 RSD gross/month (176 hrs, 2026).",
      "unsponsored": "Register a sole proprietorship (Preduzetnik) or LLC (d.o.o.) for a self-employed Single Permit; university graduates may also use the 1-year non-renewable Talent permit.",
      "remote": "No dedicated Digital Nomad visa is implemented in 2026; remote workers commonly register a flat-tax Preduzetnik (paušal) capped at 6M RSD/year for a Single Permit.",
      "postgradBridge": "Students may work part-time (~20 hrs/week) without a separate work permit, but there is no standalone post-study job-seeker visa; study time counts at 50% toward PR after switching status."
    },
    "settlementNote": "PR (stalno nastanjenje) takes 3 years of continuous temporary residence with no language test. Citizenship takes 3 more years on PR (6 total) and generally requires renouncing prior citizenship.",
    "spouseNote": "Spouses on family reunification tied to a Single Permit holder receive automatic free access to the Serbian labor market without a separate work permit or labor market test."
  },
  "Seychelles": {
    "headline": "Remote stays up to 1 year are simple via Workcation (€45), but long-term settlement is very selective (GOP or $1M+ investment).",
    "routeNotes": {
      "sponsored": "Employer secures Ministry of Employment clearance before ICS issues a GOP (1–2 yrs, renewable); SCR 1,000 processing plus SCR 700/month.",
      "unsponsored": "Direct investment of $1M+ supports permanent residence after 5 years; self-employed GOPs still require strict Ministry of Employment approval.",
      "remote": "Workcation Retreat Program covers 30 days to 1 year for €45 with proof of sufficient funds, no fixed income floor, and zero PR credit."
    },
    "settlementNote": "PR is very selective after 5 years on a qualifying permit; citizenship takes 5 years PR or 10–15 years total residence, 80% exam, dual allowed.",
    "spouseNote": "A Dependent Permit does not grant local work rights; spouses or partners must obtain their own separate GOP to work."
  },
  "Singapore": {
    "headline": "Singapore is great for earning via S Pass and Employment Pass (COMPASS), but PR has no public formula and citizenship bans dual nationality.",
    "routeNotes": {
      "sponsored": "You need a Singapore sponsor: S Pass starts at SGD 3,300/month (with quotas); EP starts at SGD 5,600 (SGD 6,200 in finance), rising to SGD 6,000 (SGD 6,600) on January 1, 2027 plus 40 COMPASS points.",
      "workingHoliday": "Singapore runs a Working Holiday Pass, though Vietnam is not on the eligible list."
    },
    "settlementNote": "EP and S Pass holders usually apply for PR after 1–2 years of steady work, but ICA assesses holistically with no published score. Citizenship typically opens 2 years after PR and requires renouncing Vietnamese nationality.",
    "spouseNote": "You need SGD 6,000/month to sponsor a Dependant’s Pass, which carries no automatic work rights; spouses need their own employer-sponsored EP, S Pass, or Work Permit (LOC applies only to qualifying business owners or ONE Pass)."
  },
  "Slovakia": {
    "headline": "Single Permits from €915, Blue Cards at €1,944 (€1,620 for recent grads), and VN Apostilles accepted, though 2025 capped business TRPs and added A2 for PR.",
    "routeNotes": {
      "sponsored": "Single Permits run up to 5 years from €915/mo; 2026 EU Blue Cards need €1,944/mo gross (€1,620 for grads within 3 years).",
      "unsponsored": "Since July 2025, živnosť business TRPs require embassy filing abroad (700/yr quota) and €3,543 personal + €5,904 business funds.",
      "postgradBridge": "Students prove €3,543/yr, work 20 hrs/wk, and get 9 months to job-hunt (no labor-market test); study counts 50% toward PR.",
      "vocational": "Shortage jobs (drivers, factories) skip the 20-day wait or use 1-year National D visas via embassy quotas.",
      "workingHoliday": "Slovakia runs Working Holiday deals with Australia, Canada, Japan, New Zealand, Taiwan, and Argentina, not Vietnam."
    },
    "settlementNote": "EU long-term PR takes 5 continuous years (study counts 50%) plus an A2 Slovak certificate (since July 2025). Citizenship takes 8 years of PR (or 10 total years while holding PR), a Slovak reading/summary exam, and does not force renouncing your old passport.",
    "spouseNote": "EU Blue Card spouses get immediate open work rights; spouses of standard work or business TRP holders must wait 9 months."
  },
  "Slovenia": {
    "headline": "Slovenia pairs a 1-year Digital Nomad permit (no PR credit) and a lowered 1× average-wage EU Blue Card with Vietnam Apostille acceptance, though citizenship restricts dual nationality.",
    "routeNotes": {
      "sponsored": "Standard Single Permits start at €1,481.88/month gross; the reformed EU Blue Card now needs 1× average gross salary (~€2,711+/month), a 6+ month contract, and accepts 3+ years’ IT experience.",
      "unsponsored": "Standard sole-trader (s.p.) self-employment normally requires 1 year of prior legal stay; new d.o.o. companies under 6 months old must invest €50,000 or hire an EU worker.",
      "remote": "Effective Nov 21, 2025, the Digital Nomad permit requires ≥2× average net salary (~€3,398/month), runs 1 year non-renewable with a 6-month cool-off, and accrues 0% PR credit.",
      "postgradBridge": "Students show €507.43/month (€6,089.16/year) and work via študentski servis (€8.98/hr floor); graduates get a 9-month job-seeker stay (no work allowed), with study counting 50% toward PR.",
      "vocational": "19 official shortage trades (including software developers, welders, cooks, truck drivers, nurses) skip the ZRSZ labor-market test (capped at 100 hires/employer/year) from €1,481.88/month.",
      "workingHoliday": "Slovenia only runs Working Holiday schemes with Australia, Canada, New Zealand, and Argentina, not Vietnam."
    },
    "settlementNote": "Permanent residency (dovoljenje za stalno prebivanje) takes 5 continuous years (study counts 50%, Digital Nomad 0%) plus A2 Slovenian. Citizenship takes 10 total years (5 continuous), basic Slovenian (A2–B1), and usually renouncing prior citizenship.",
    "spouseNote": "EU Blue Card and Digital Nomad holders can reunify immediately, whereas regular permit holders wait 1 year (shortened from 2 years under ZTuj-2H). Dependent spouses work via a ZRSZ informativni list; Digital Nomad dependents cannot work locally."
  },
  "South Africa": {
    "headline": "South Africa offers a 3-year remote work visa and a 100-point skilled work system, with no Working Holiday scheme for Vietnam.",
    "routeNotes": {
      "sponsored": "General Work uses a 100-point grid (R650,976/yr gives 20 salary points; >R976,194 gives 50). Critical Skills grants 100 points and counts toward PR.",
      "unsponsored": "Business Visa requires R5M (~USD 282k) capital and 60% local staff. The offer-free 12-month Critical Skills job-seeker option is heavily restricted.",
      "remote": "Remote Work Visitor runs up to 36 months at R650,976/yr gross (~USD 3,060/mo), with no PR credit. Vietnam has no DTA, so SARS registration applies.",
      "postgradBridge": "Higher-education Study Visa allows 20 hrs/wk part-time work, but there is no open post-study job-seeker visa; grads must qualify for a work visa."
    },
    "settlementNote": "Five years on a work visa (or direct via Critical Skills plus 5 yrs experience) opens PR with no language test; 5 yrs on PR opens citizenship with dual nationality.",
    "spouseNote": "Spouses and permanent life partners (s11(6)) do not get automatic open work rights; a separate work endorsement tied to a job offer is required."
  },
  "South Korea": {
    "headline": "South Korea splits blue-collar EPS E-9 to E-7-4 from the D-2/D-10/E-7-1 study-to-pro ladder, both feeding into F-2-7 and F-5 PR.",
    "routeNotes": {
      "sponsored": "E-7-1 sponsorship needs around KRW 31.12M/year; E-9 workers with 4+ years, 200/300 K-points, and KRW 25M–26M/year can upgrade to E-7-4.",
      "unsponsored": "D-10 job-seeking lasts up to 3 years (annual renewal checks points or TOPIK/KIIP); scoring 80/170 for F-2-7 lets you switch employers freely.",
      "remote": "F-1-D Workation lasts up to 3 years with 1+ year experience, KRW 100M insurance, and ~KRW 52.4M–104.8M/year income (1x–2x GNI), with zero credit toward F-5.",
      "postgradBridge": "D-2 graduates from Korean colleges or higher switch to D-10 for up to 3 years, exempt from points and financial proof on the first switch.",
      "vocational": "EPS E-9 recruits via EPS-TOPIK and COLAB into manufacturing, construction, farming, and fishing for up to 4 years 10 months, with an upgrade path to E-7-4.",
      "workingHoliday": "South Korea offers H-1 working holidays to partner nations, excluding Vietnam."
    },
    "settlementNote": "Moving from F-2-7 to F-5-16 PR takes 3 continuous years on F-2-7, KIIP Level 5, and income around 2x GNI (~KRW 104M/year); standard naturalization restricts dual citizenship.",
    "spouseNote": "E-9 workers cannot bring family. E-7 spouses on F-3 lack automatic work rights and need separate permission or their own E-7, whereas F-2-7 dependents have far more flexibility."
  },
  "Spain": {
    "headline": "Spain offers an easy Digital Nomad path (€2,849/month), 30-hour student work rights, and 5-year PR, though citizenship takes 10 years without dual nationality.",
    "routeNotes": {
      "sponsored": "Employer sponsorship runs via a standard work permit or EU Blue Card, with salary floors typically above €41,000/year depending on the sector.",
      "unsponsored": "Updated rules cut Arraigo Sociolaboral and Social presence to 2 years, though student-stay holders cannot simply wait 2 years to switch directly.",
      "remote": "The Digital Nomad Visa requires €2,849/month gross in 2026 (200% of SMI), issued as a 1-year consular visa or up to a 3-year card in Spain.",
      "postgradBridge": "Since May 2025, students get full-course permits, may work up to 30 hours/week, and convert more smoothly after graduation; study years count 50% toward 5-year PR.",
      "vocational": "Arraigo Socioformativo lets residents with 2 years of stay join approved vocational training for a 1-year permit that converts to work afterward.",
      "workingHoliday": "Spain runs working-holiday schemes with select partners, not Vietnam."
    },
    "settlementNote": "Long-term PR comes after 5 continuous years. Vietnamese citizens need 10 continuous years for citizenship, DELE A2 and CCSE exams, and must sign a renunciation of prior nationality.",
    "spouseNote": "Spouses joining Digital Nomad or EU Blue Card holders get residence cards with full rights to work, self-employ, or work remotely without a separate permit."
  },
  "Sri Lanka": {
    "headline": "No standard work-to-PR path: the Digital Nomad Visa is live at $2,000/month but gives no PR credit, and sponsored work renews annually.",
    "routeNotes": {
      "sponsored": "Employer secures a line-ministry or BOI recommendation; renewed annually with no direct PR clock.",
      "unsponsored": "Investor Visa requires $100,000 (5 yrs) or $200,000 (10 yrs); My Dream Home (55+) needs a $15,000 deposit plus $1,500/month.",
      "remote": "Digital Nomad Visa is live: $2,000/month foreign remittance, ~$500/year fee, renewable annually, no local work, and zero PR credit."
    },
    "settlementNote": "No standard work-to-PR route; PR targets descent, spouses of citizens, or legacy investors. Citizenship is discretionary and dual status is for former Sri Lankans only.",
    "spouseNote": "Dependents of foreign workers or students cannot work unless they obtain their own employer-sponsored employment residence visa."
  },
  "Sweden": {
    "headline": "Sweden raised its work-permit salary floor to SEK 34,470/month (90% of median) and extended citizenship to 8 years with language and civics tests.",
    "routeNotes": {
      "sponsored": "Work permits require at least SEK 34,470/month (or SEK 28,725/month in select shortage exceptions), plus insurance and kollektivavtal terms.",
      "unsponsored": "Master’s and PhD grads (60–330 credits) can get a 3–9 month job-seeker permit with SEK 13,000/month; self-employment needs 50%+ ownership and ~SEK 200,000 capital.",
      "postgradBridge": "Students face no fixed weekly hour cap if study stays on track; Master’s and PhD grads can stay 3–9 months to find a job or launch a business.",
      "workingHoliday": "Sweden runs a working-holiday visa for select partners, excluding Vietnam."
    },
    "settlementNote": "Permanent residence (PUT) remains open after 4 qualifying work years within 7 years with self-support. Under 2026 rules, citizenship takes 8 years plus Swedish exams (B1 reading/listening, A2 speaking/writing) and civics, with dual nationality allowed.",
    "spouseNote": "Spouses or sambo partners joining work-permit or EU Blue Card holders can work or self-employ freely; the 3–9 month job-seeker permit does not allow dependents from abroad initially."
  },
  "Switzerland": {
    "headline": "Switzerland has low tuition at top schools like ETH Zurich, but non-EU work permits face an 8,500/year quota and both C permits and citizenship take 10 years.",
    "routeNotes": {
      "sponsored": "You need a Swiss sponsor within an 8,500/year federal quota (4,500 B, 4,000 L permits), and employers must prove no Swiss or EU/EFTA candidate fits.",
      "unsponsored": "No unsponsored work visa exists; self-employment is extremely narrow and must prove lasting economic value to the host canton.",
      "postgradBridge": "Public tuition is modest (ETH Zurich ~CHF 4,540/year), though Zurich requires CHF 21,000/year in funds; students may work 15 hours/week after 6 months and get a non-renewable 6-month L job-seeker permit."
    },
    "settlementNote": "Standard C permanent residence takes 10 years (5 only for exceptional integration). Citizenship also takes 10 years with a C permit and local language (B1 spoken, A2 written), or 5 years if married 3 years to a Swiss citizen; dual nationality is allowed.",
    "spouseNote": "Spouses of B, C, or Swiss citizens can work or self-employ freely nationwide after notifying the canton; short-term L holders lack automatic sponsorship and need cantonal approval."
  },
  "Taiwan": {
    "headline": "Taiwan gives graduates a 2-year open stay that shaves 1–3 years off APRC permanent residence, plus a sponsor-free Gold Card for earners above TWD 160,000/month.",
    "routeNotes": {
      "sponsored": "Standard white-collar sponsorship starts at TWD 47,971/month and requires a bachelor’s plus 2 years of experience (waived with a master’s); Taiwan grads also have a points route.",
      "unsponsored": "The Employment Gold Card bundles open work rights, visa, and residency with no employer sponsor, most commonly requiring TWD 160,000/month in gross salary.",
      "remote": "The up-to-2-year Digital Nomad visa (USD 20,000/year at ages 20–29, USD 40,000 at 30+, plus USD 10,000 savings) covers visa-exempt passports only, excluding Vietnam.",
      "postgradBridge": "Graduates from Taiwanese schools get up to 2 years of open job-seeking and deduct 1 year (associate/bachelor’s), 2 years (master’s), or 3 years (PhD) from 5-year APRC.",
      "workingHoliday": "Taiwan runs working-holiday deals with partner countries, excluding Vietnam."
    },
    "settlementNote": "APRC permanent residence takes 5 continuous years (183+ days/year), cut to 3 years on a Gold Card (1 year for ultra-high earners) or reduced by 1–3 years for Taiwan degrees. Naturalization after 5 years usually requires renouncing prior nationality.",
    "spouseNote": "Spouses of Gold Card holders can apply for an open work permit without an employer sponsor, while spouses of standard white-collar workers still need a separate company-sponsored permit."
  },
  "Tanzania": {
    "headline": "Offers a 90-day e-Visa but no digital nomad visa; Class B work permits cap at 8 years total, no standard PR, non-Apostille, and no dual citizenship.",
    "routeNotes": {
      "sponsored": "Employer must obtain a Class B work permit with a local succession plan before residence approval; issued for 2 years, capped at 8 years total since the 2021 amendment.",
      "unsponsored": "Class A covers self-employed investors (typically $500,000 mainland TIC threshold); Zanzibar offers C-11 property residency from $100,000 without local work rights."
    },
    "settlementNote": "No statutory permanent residence exists from temporary Class B work. Naturalisation requires 7 of 10 years plus 12 continuous months, Swahili or English, and renouncing prior citizenship.",
    "spouseNote": "A Dependent Pass grants residence only with no work rights; spouses must secure an independent work permit and residence permit (Class A, B, or C) to work."
  },
  "Thailand": {
    "headline": "Thailand makes long stays easy with the 5-year DTV (THB 500,000 savings), but neither DTV nor LTR leads to PR, which is capped at 100 slots per nationality/year.",
    "routeNotes": {
      "sponsored": "Regular Non-B jobs require THB 2M company capital and a 4:1 Thai-to-foreign staff ratio (Asian salaries ~THB 25,000–35,000+/month); BOI firms waive 4:1 with floors of THB 35,000–75,000+.",
      "unsponsored": "BOI’s 10-year LTR targets high earners (from USD 80,000/year) or senior specialists with tax perks, but carries zero credit toward PR.",
      "remote": "The 5-year DTV grants up to 180 days per entry (plus one 180-day extension) with THB 500,000 held for 3 months; local Thai work is banned and years do not count toward PR."
    },
    "settlementNote": "PR requires 3+ continuous taxed years on Non-B work or Non-O marriage, a Thai interview, and a tight 100/nationality/year quota. Citizenship usually takes 5 more years on PR, fluent Thai reading/writing, and a declaration of intent to renounce prior nationality.",
    "spouseNote": "Spouses on Non-O under a Non-B worker cannot work automatically and need their own Non-B and Work Permit; DTV dependents are also barred from Thai employers or local clients."
  },
  "Timor-Leste": {
    "headline": "No digital nomad or working holiday visa; employer-sponsored work visas and Class II business residency lead to PR, dual citizenship allowed, non-Apostille.",
    "routeNotes": {
      "sponsored": "1-year renewable multiple-entry Work Visa (VTB) with employer sponsorship and SEFOPE labor approval; USD 100 official fee, counts toward residency.",
      "unsponsored": "Class II Business Visa starts at 6 months and extends in 2-year blocks via a SERVE-registered company; TradeInvest incentives need USD 500k."
    },
    "settlementNote": "Law No. 11/2017 sets PR after 6 yrs of temporary residence (or 10 yrs legal stay). Citizenship takes 10 yrs, Tetum or Portuguese; dual citizenship allowed.",
    "spouseNote": "Dependent spouses receive temporary stay tied to the principal holder without automatic work rights; local employment needs an independent Work Visa."
  },
  "Tonga": {
    "headline": "No tourist visa-free entry; annual sponsored work or business investment routes; citizenship eligible after 5 years with dual nationality.",
    "routeNotes": {
      "sponsored": "Employment Visa requires a local employer sponsor, MLCI support letter, and a repatriation clause or TOP 1,000 bond; renewed annually.",
      "unsponsored": "Business Visa targets genuine company formation or investment with a business plan, MLCI support letter, bank proof, and inspections."
    },
    "settlementNote": "Nationality Act Cap. 59 allows naturalization after 5 years’ lawful residence with Tongan language knowledge; dual citizenship is allowed since 2007.",
    "spouseNote": "Dependent spouses do not get automatic work rights; they must qualify independently for a separate employer-sponsored Employment Visa."
  },
  "Trinidad and Tobago": {
    "headline": "Employer-sponsored work permit is the main route; no digital nomad, working holiday, or post-study job-seeker visa. Apostille accepted for Vietnam.",
    "routeNotes": {
      "sponsored": "Work permits are filed online via TTBizLink with labor-market justification, renewed annually up to 3 years, and count toward Resident Status.",
      "unsponsored": "No job-seeker visa exists; sole-trader or investor work permits require business registration, BIR tax number, and declared capital injection."
    },
    "settlementNote": "Resident Status requires 5 years of continuous legal stay; naturalisation needs 5 of 7 prior years plus 12 continuous months, with renunciation rules.",
    "spouseNote": "Dependent spouses may reside with a work permit holder but have no automatic work rights; they must obtain their own sponsored work permit."
  },
  "Tunisia": {
    "headline": "Embassy visa required for ordinary Vietnamese passports; only employer-sponsored work and company formation remain, with no nomad or post-study visa.",
    "routeNotes": {
      "sponsored": "Employers need Ministry of Employment approval proving no local candidate fits; Investment Law exporting firms hold quota exemptions (30% then 10%).",
      "unsponsored": "No job-seeker visa exists; founders can form a SUARL/SARL, apply for the Startup Act label, or seek a non-working passive-income residence card."
    },
    "settlementNote": "Five years of continuous legal stay qualifies for a renewable 2-year ordinary card or naturalization with Arabic proficiency; dual citizenship is allowed.",
    "spouseNote": "Dependent carte de séjour holders do not get open work rights; they need their own approved Tunisian employment contract to work locally."
  },
  "Turkey": {
    "headline": "Ordinary Vietnamese passports got direct e-Visa access in Sept 2025, but Digital Nomad excludes Vietnam; work permits offer a 5-year citizenship track.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Çalışma İzni uses a 5:1 Turkish-to-foreign staff ratio (exempt up to 5 staff if TRY 50M net sales) and 1×–5× of TRY 33,030 gross minimum wage.",
      "unsponsored": "Property ikamet requires a USD 200,000 residential home in an open neighborhood; Citizenship by Investment requires USD 400,000 real estate held 3 years.",
      "postgradBridge": "Postgrads can seek a work permit immediately while undergrads wait 1 year; graduates can apply within 6 months for a 1-year non-working job-seeker permit."
    },
    "settlementNote": "Long-term PR requires 8 continuous years (study counts 50%, no social aid 3 years); citizenship requires 5 years (3 via marriage), basic Turkish, dual allowed.",
    "spouseNote": "A family residence permit (aile ikamet) does not grant automatic work rights; the spouse must obtain a separate employer-sponsored Çalışma İzni to work."
  },
  "Uganda": {
    "headline": "No standalone remote or working-holiday visa; Class G2 work or Class D investor permits cost $2,500/yr, with 10-year residence to PR.",
    "routeNotes": {
      "sponsored": "Class G2 requires a Ugandan sponsor and labor-market check, costs $2,500/yr ($400/yr in priority sectors), and counts toward 10-year PR.",
      "unsponsored": "Class D Business & Trade requires $100,000 USD capital and a $2,500/yr fee ($400/yr in priority sectors); counts toward residence."
    },
    "settlementNote": "Certificate of Residence at 10 years (3-year marriage fast-track). Naturalization at 20 aggregate years with English or local language; dual allowed.",
    "spouseNote": "Dependant Pass is tied to the principal holder and grants no automatic work rights; spouses must obtain a separate work permit to work."
  },
  "Ukraine": {
    "headline": "No standalone digital nomad or working holiday visa; Vietnamese passports need a Type C visa. D-04 work uses the 2026 minimum wage; $100k investment accesses PR.",
    "routeNotes": {
      "sponsored": "Type D-04 visa plus employer work permit and TRP, valid 1–3 years renewable. The old 10× minimum-wage rule was abolished; 2026 floor is 8,647 UAH/month.",
      "unsponsored": "A registered $100,000 USD investment qualifies for an Immigration Permit (PR). A separate 5,000-person quota supports highly skilled IT specialists."
    },
    "settlementNote": "Law 3180-IX allows PR after 5 continuous TRP years (excluding study). Citizenship takes 5 years plus language and Constitution exams; Vietnam is off the 34-country dual list.",
    "spouseNote": "Spouses on family-reunification TRPs (D-14, D-15) do not get open work rights; local employment requires their own work permit until they hold PR."
  },
  "United Arab Emirates": {
    "headline": "The UAE offers 0% personal income tax via employer sponsorship, 5-year Green Visas, or 1-year Virtual Work, but has no standard PR or citizenship path.",
    "routeNotes": {
      "sponsored": "Standard 2-year work visas require an employer sponsor via MOHRE; a bachelor’s degree and AED 15,000/month qualify for a self-sponsored 5-year Green Visa.",
      "unsponsored": "The 10-year Golden Visa requires AED 30,000/month basic salary or AED 2M property; the 60–120-day Job-Seeker visa covers MOHRE levels 1–3 or top-500 grads.",
      "remote": "The 1-year Virtual Work Visa (ICP or GDRFA Dubai) requires remote work outside the UAE, USD 3,500/month income, UAE health insurance, and grants zero PR credit.",
      "postgradBridge": "No automatic post-study work permit exists; graduates must secure an employer sponsor, apply for a 60–120-day Job-Seeker visa, or qualify for a Golden Visa."
    },
    "settlementNote": "The UAE has no traditional PR system; even the 10-year Golden Visa remains a renewable fixed-term residency. Citizenship is practically closed outside rare sovereign nominations (which allow dual nationality).",
    "spouseNote": "Earning AED 4,000/month (or AED 3,000 plus housing) allows sponsoring a spouse, who cannot work automatically and needs an employer-filed MOHRE Relative Work Permit plus a sponsor NOC."
  },
  "United Kingdom": {
    "headline": "The UK keeps 5-year ILR via Skilled Worker (GBP 41,700/year standard, GBP 33,400 new-entrant), while the Graduate visa drops to 18 months from January 1, 2027.",
    "routeNotes": {
      "sponsored": "Skilled Worker requires a licensed sponsor’s CoS and at least GBP 41,700/year; applicants under 26 or switching from Student/Graduate qualify for a GBP 33,400/year floor.",
      "unsponsored": "HPI gives recent non-UK top-50 grads 2 years (3 for PhDs, GBP 1,270 savings, zero ILR credit); Global Talent needs no job offer and unlocks ILR in 3 years.",
      "postgradBridge": "The Graduate visa allows open work for 18 months from January 1, 2027 (24 months through 2026; 36 for PhDs), though neither Student nor Graduate years count toward 5-year ILR.",
      "workingHoliday": "The UK’s Youth Mobility Scheme excludes Vietnamese passport holders."
    },
    "settlementNote": "ILR takes 5 qualifying years on Skilled Worker (3 years on qualifying Global Talent). Citizenship usually opens 12 months after ILR (about 6 years total) with a civics test, and dual nationality is allowed.",
    "spouseNote": "Spouses joining RQF 6+ Skilled Workers, HPI, or Global Talent holders can work freely (except pro sport); RQF 3–5 roles restrict dependents and spouses still need 5 years for ILR."
  },
  "United States": {
    "headline": "The US offers no years-worked path to a green card, relying instead on F-1 OPT (up to 36 months for STEM), wage-weighted H-1B lotteries, or L-1 transfers.",
    "routeNotes": {
      "sponsored": "H-1B stays capped at 85,000/year and shifts in FY 2027 to wage-weighted draws (1 entry at Level I up to 4 at Level IV); L-1A/L-1B intracompany transfers after 1 year abroad skip the lottery.",
      "unsponsored": "Strong profiles can self-petition for EB-1A or EB-2 NIW green cards; EB-5 investment requires USD 800,000 (TEA) or USD 1,050,000 and at least 10 full-time jobs.",
      "postgradBridge": "F-1 graduates get 12 months of OPT in their major, and STEM grads at E-Verify employers get a 24-month extension (36 months total) before needing sponsorship."
    },
    "settlementNote": "Time alone does not grant a green card; most workers need employer sponsorship (EB-1/EB-2/EB-3), and Vietnam-born applicants are barred from the DV Lottery. Citizenship opens 5 years after a green card (3 if married to a US citizen), with dual nationality allowed.",
    "spouseNote": "H-4 spouses of H-1B workers cannot work by default and only qualify for an H-4 EAD after I-140 approval (or a 6-year AC21 extension); L-2S spouses of L-1 holders can work right away."
  },
  "Uruguay": {
    "headline": "Uruguay lets applicants file directly for Residencia Legal Permanente with no language test and 5-year dual citizenship (3 yrs with family), though its 6+6m Digital Nomad permit accrues no residency credit.",
    "routeNotes": {
      "sponsored": "Employer-sponsored Legal Residency requires a Uruguayan contract, BPS registration, and proven income (medios de vida); provisional Cédula holders can work immediately.",
      "unsponsored": "Remote workers or rentistas with sufficient foreign income can apply directly for Residencia Legal Permanente with no rigid statutory USD floor, starting the citizenship clock right away.",
      "remote": "The Digital Nomad permit (Decree 238/022) runs 6+6 months with a self-sufficiency affidavit only, but accrues zero PR or citizenship credit.",
      "postgradBridge": "Student temporary residency runs 1 year at a time (course length + 2 yrs max) with no post-study job-seeker visa; graduates must switch to Residencia Legal.",
      "workingHoliday": "Uruguay runs bilateral Working Holiday deals with 9 countries (DE, AU, FR, JP, NL, NZ, PT, SE, UK), not Vietnam."
    },
    "settlementNote": "Residencia Permanente is applied for directly with no Spanish exam. Ciudadanía Legal takes 5 years (3 years with spouse/family in Uruguay) and allows dual nationality; verify current DNIC passport nationality/place-of-birth formatting following the 2025–2026 changes.",
    "spouseNote": "Legally married spouses or court-registered partners (concubino) receive open work rights as soon as their residency filing and provisional Cédula are issued."
  },
  "Uzbekistan": {
    "headline": "Offers a $20 30-day e-Visa and a 3-year IT Visa ($30k/yr via IT Park), with no post-study job-seeker visa and strictly no dual citizenship.",
    "routeNotes": {
      "sponsored": "Employers secure a work confirmation via my.gov.uz before a Type E work visa (1-year standard); IT Park resident employers are exempt from standard permits.",
      "unsponsored": "3-year IT Visa ($30k/yr IT income via IT Park) or new-build property residency: $300k Tashkent, $200k select regions, $100k Karakalpakstan and others.",
      "remote": "No standalone foreign-only nomad visa; remote tech earners ($30k/yr) must link with an IT Park resident entity to qualify for the 3-year multiple-entry IT Visa."
    },
    "settlementNote": "5-year PR card via continuous legal stay or new-build property; citizenship takes 5 years on PR, everyday Uzbek test, and renouncing prior citizenship.",
    "spouseNote": "Dependents of IT Visa or work visa holders get residence, not automatic work rights; spouses need their own work permit or an IT Park resident employer."
  },
  "Vanuatu": {
    "headline": "Vietnamese passports require a visitor visa in advance; no standalone digital nomad visa, 10-year standard naturalization or DSP from $130,000, dual citizenship allowed.",
    "routeNotes": {
      "sponsored": "Annual Work Permit (Dept. of Labour, 4-year cap) plus Employee Residence Visa requires a labour market test, reserved-job check, and local training plan; counts toward 10-year citizenship.",
      "unsponsored": "DSP starts at $130,000 single ($150,000 couple, $180,000 family of 4) and CIIP at $165,000; EU revoked Schengen visa-free access from Feb 2025. Self-Funded Resident needs 250,000 VUV/mo (~$2,025 USD) certified via a Vanuatu bank."
    },
    "settlementNote": "Residence visas scale up to 10 years (511,200 VUV adult fee). Standard naturalization takes 10 years’ continuous legal stay under Citizenship Act Cap. 112 (or direct via DSP/CIIP); dual citizenship is allowed.",
    "spouseNote": "Dependent spouses receive matching residence permission but no automatic work rights; working locally requires their own separate Work Permit and employment authorization."
  },
  "Zambia": {
    "headline": "Vietnamese nationals need an e-Visa before travel. Zambia has no digital nomad or working holiday visa, leaving employer sponsorship or capital-heavy investment.",
    "routeNotes": {
      "sponsored": "The Employment Permit covers roles over six months, can be renewed up to 10 years total, requires a local succession plan, and counts toward permanent residence.",
      "unsponsored": "The Investor’s Permit requires at least US$150,000 to join an existing company or US$250,000 for a new business. There is no standalone digital nomad visa."
    },
    "settlementNote": "Residence Permit eligibility starts after 10 continuous years on an Employment Permit or over 3 years as an investor. Citizenship needs 10 years’ residence (5 by marriage) and allows dual citizenship.",
    "spouseNote": "A Spouse Permit grants residence rights only. Working locally requires a separate Employment Permit or official variation."
  },
  "Zimbabwe": {
    "headline": "No remote-work or Working Holiday visa. Employment needs a TEP (max 5 years), investors need ~$100,000 via ZIDA; 5-year PR, 10-year citizenship.",
    "routeNotes": {
      "sponsored": "TEP runs 1 to 3 years (5-year cap) with a local job ad, understudy plan, and $500 main plus $300 dependent fees.",
      "unsponsored": "Investor Residence Permit requires ZIDA licensing and roughly $100,000 minimum capital, issued for 12 months renewable and counting toward 5-year PR."
    },
    "settlementNote": "5 continuous years qualify for PR on eligible permits (TEP is generally excluded). Citizenship takes 10 years, with dual citizenship barred on naturalization.",
    "spouseNote": "Dependent spouses do not get automatic work rights; working locally requires separate authorization or their own TEP."
  },
  Tajikistan: {
    headline: "No digital nomad or working holiday visa exists; Type M work requires a local sponsor and citizenship needs 5 years after permanent residence.",
    routeNotes: {
      sponsored: "Type M work visa requires a local sponsoring employer, a Ministry of Labour work permit, and annual quota approval; renewed annually and counts toward PR.",
      unsponsored: "Type C (Cyrillic С) investor visa targets major foreign investors, typically referencing USD 500,000 for 3 years or USD 1,000,000 for 5 years.",
    },
    settlementNote: "Under Tajikistan’s 2015 Citizenship Law, naturalization requires 5 years of continuous PR (max 3 months/year absent), conversational Tajik, and single nationality except with Russia.",
    spouseNote: "Accompanying spouses may reside legally with a Type M principal but must secure their own Type M work visa and separate work permit to work locally.",
  },
  Suriname: {
    headline: "Visa-free 90 days for Vietnam (USD 58 Entry Fee required); accepts Apostille, 5-year PR and citizenship path, no dual citizenship.",
    routeNotes: {
      sponsored: "Requires both a Ministry of Labour work permit (werkvergunning) and MKV residence permit after a labour-market test; renewed annually and counts toward PR.",
      unsponsored: "No Golden Visa exists; self-directed founders register a company (such as an N.V.) via KKF, obtain sector licenses, and then apply for temporary residence.",
    },
    settlementNote: "Permanent residence requires 5 years of continuous legal stay without a CEFR exam; naturalization requires 5 years, Dutch or Sranan Tongo, and renouncing prior nationality.",
    spouseNote: "Dependent spouses of foreign workers receive residence only and must obtain their own separate work permit to work locally.",
  },
  Cuba: {
    headline: "eVisa USD 30 plus D’Viajeros replaces the paper card; no Apostille, no remote visa, and work stays depend on state or JV sponsorship.",
    routeNotes: {
      sponsored: "Requires pre-approval by MTSS and MININT through a Cuban state entity, joint venture, or Law 118 foreign-investment project for a D-1 visa; does not automatically count toward PR.",
    },
    settlementNote: "Permanent residence is tightly restricted mainly to close family of Cuban citizens; Law 172 (effective Nov 2026) sets 5 years of PR for naturalization and enforces effective citizenship.",
    spouseNote: "Dependent temporary residence carries no automatic work rights; spouses must obtain separate authorization through MININT and MTSS to work locally.",
  },
  Guyana: {
    headline: "Guyana has no digital nomad or working holiday visa; legal stays center on employer-sponsored work permits, GO-Invest business routes, and naturalisation.",
    routeNotes: {
      sponsored: "Employer-sponsored work permits via the Ministry of Home Affairs require local labor checks, tax compliance, and renewals up to 3 years.",
      unsponsored: "No job-seeker or Golden Visa exists; investors register a local company with GO-Invest to seek an employer or investor work permit.",
    },
    settlementNote: "No standalone PR card exists; renew temporary permits toward naturalisation (5 of 7 years plus 12 continuous months). Dual citizenship carries restrictions.",
    spouseNote: "Dependent status does not grant local work rights; an accompanying spouse must obtain their own independent employment visa and work permit.",
  },
  Kosovo: {
    headline: "No standalone digital nomad or working holiday visa; long-term stay runs mainly through work sponsorship or an active local business.",
    routeNotes: {
      sponsored: "Employer-sponsored temporary residence via MPB and EARK, issued for 1 year and renewable; subject to labor-market rules and counts toward PR.",
      unsponsored: "No job-seeker visa; forming an active Sh.P.K. company supports self-employed residence, while buying property alone does not grant residency.",
    },
    settlementNote: "PR requires 5 years of continuous temporary stay plus an official-language test; citizenship takes 5 more years on PR and allows dual nationality.",
    spouseNote: "Family reunification permits allow qualifying spouses to work subject to local permit procedures; confirm EARK clearance before starting a job.",
  },
  Mozambique: {
    headline: "No digital nomad or working holiday visa; Vietnam needs an e-Visa and consular legalization, with 10-year PR, 10-year citizenship, and no dual nationality.",
    routeNotes: {
      sponsored: "Employer-sponsored work permit under MITESS foreign-labour quotas (5–15% by headcount) plus an annual renewable DIRE card; counts toward 10-year PR.",
      unsponsored: "No standalone passive visa; APIEX-approved investor projects under Law 8/2023 typically start around USD 500,000 and grant residence counting toward PR.",
    },
    settlementNote: "Law 23/2022 grants permanent DIRE after 10 continuous years of legal stay (card renewed every 5 years). Naturalization requires 10 years, Portuguese or a local language, and renouncing prior nationality.",
    spouseNote: "Dependent DIRE status authorizes residence only; spouses must obtain their own separate MITESS work permit within labour quotas to work locally.",
  },
  Myanmar: {
    headline: "Myanmar gives Vietnamese passports 30 days visa-free; long-term work requires a sponsored Business Visa and stay permit.",
    routeNotes: {
      sponsored: "Business e-Visa is USD 70; 3, 6, or 12-month eStay renewals and re-entry visas require MyCO company, MIC, or ministry sponsorship.",
      unsponsored: "DICA MyCO foreign company setup has no statutory minimum capital, though MIC permits and tax incentives carry strict cash-capital and banking checks.",
    },
    settlementNote: "Renewable 5-year PR is selective (3 consecutive years’ stay, USD 500 application, USD 1,000/yr); the 1982 Citizenship Law bars dual citizenship.",
    spouseNote: "Dependent stay permits carry no automatic work rights; a spouse must secure their own sponsored Business Visa and stay permit to work locally.",
  },
  Cameroon: {
    headline: "No Digital Nomad or Working Holiday visa. Work requires MINEFOP approval; 10-year resident card takes 6 years, citizenship 5 years, no dual nationality.",
    routeNotes: {
      sponsored: "Employment contract must be endorsed by MINEFOP under the 1992 Labour Code (fee equals 2 months’ gross pay for non-Africans); 2-year renewable, counts toward PR.",
      unsponsored: "Company formation via CFCE (SARL/SA) plus tax and business licenses unlocks a renewable 2-year independent Carte de Séjour through DGSN; no job-seeker visa.",
    },
    settlementNote: "Six continuous years of lawful stay qualify for the 10-year Carte de Résident (no language test). Naturalization requires 5 consecutive years under the 1968 Nationality Code, assimilation, and renouncing prior citizenship.",
    spouseNote: "Dependent spouses receive a renewable Carte de Séjour for stay only; working locally requires their own employer-sponsored contract endorsed by MINEFOP.",
  },
  "Côte d'Ivoire": {
    headline: "No standalone digital nomad or working holiday visa; work requires AEJ contract approval. Renewable 5-year resident card, 5-year naturalization, and restricted dual citizenship.",
    routeNotes: {
      sponsored: "Employers must pass a local labor-market test and obtain work-contract approval via AEJ (formerly AGEPE), paired with a 5-year ONECI biometric resident card (300,000 XOF for non-ECOWAS nationals).",
      unsponsored: "Foreigners can form a SARL or SASU via CEPICI’s single window (no statutory minimum capital for a SARL; 100% foreign ownership generally permitted). No job-seeker or digital nomad visa exists.",
    },
    settlementNote: "ONECI issues a renewable 5-year biometric resident card with no language exam. Naturalization by decree requires 5 years of habitual residence (2 years if married to an Ivorian or born locally) and French integration; Article 48 restricts voluntary dual citizenship.",
    spouseNote: "A dependent resident card (conjoint pris en charge) covers stay only. Spouses must obtain their own employment contract and AEJ work permit to work locally.",
  },
  Angola: {
    headline: "Vietnam needs an e-Visa and consular legalization; work uses a 70/30 quota, PR and citizenship take 10 years, and dual citizenship is allowed.",
    routeNotes: {
      sponsored: "Work Visa (Visto de Trabalho) via SME runs 1 year renewable; employers face a 70% Angolan workforce quota and sectoral ministry clearance.",
      unsponsored: "Investor Visa via AIPEX under Law 10/18 has no statutory capital floor, but approval is discretionary on viability; no standalone digital nomad visa exists.",
    },
    settlementNote: "Permanent residence requires 10 consecutive years of temporary residence (Law 13/19); citizenship takes 10 years with Portuguese, and dual citizenship is allowed.",
    spouseNote: "Accompanying spouses on a Temporary Stay Visa do not get open work rights; local employment requires their own employer-sponsored Work Visa.",
  },
  Benin: {
    headline: "No digital nomad or working holiday visa; Vietnam needs an e-Visa and consular legalization, with 9-year PR, 5-year citizenship, and dual nationality allowed.",
    routeNotes: {
      sponsored: "Employers apply online via DGT for a 12-month work permit (50,000 XOF, subject to labor-market suitability) paired with a DEI resident card (100,000–250,000 XOF); counts toward settlement.",
      unsponsored: "No job-seeker or passive visa exists; incorporating a SARL via APIEx’s MonEntreprise.bj (17,000 XOF fee, no statutory capital floor) or investing in a ZES unlocks a 1–5 year resident card.",
    },
    settlementNote: "Law 2025-15 grants a 10-year privileged resident card (800,000 XOF, no language exam) after two renewals of the 3-year ordinary card (9 years). Under Law 2022-32, naturalization takes 5 years (same 5-year rule for spouses), requires language integration, and allows dual citizenship.",
    spouseNote: "Dependent resident cards authorize stay only; an accompanying spouse must secure their own employer-sponsored DGT work permit and endorsed contract to work locally.",
  },
  Togo: {
    headline: "Vietnamese passports need a pre-approved e-Visa and consular legalization (non-Apostille); no digital nomad, job-seeker, or working holiday visa exists.",
    routeNotes: {
      sponsored: "Employer-sponsored hires require prior hiring authorization and a DGT-vetted work contract (up to 2 years, renewable once, with a local-training plan and ~45% combined payroll fees) plus a DGDN Carte de séjour (200,000 XOF/yr).",
      unsponsored: "Foreigners can register a 100%-owned SARL/SARLU via CFE (33,250 XOF non-ECOWAS fee; capital set freely) and apply for a 1-year Carte de séjour (200,000 XOF) with tax/social clearance; no job-seeker or passive-income visa exists.",
    },
    settlementNote: "A 3-year Carte de séjour ordinaire (500,000 XOF) opens after 3 years of stay with no language test, and a 5-year Carte privilégiée (800,000 XOF) after 12 years. Naturalization takes 5 years (Ord. 78-34 Art. 11), knowledge of a Togolese language, and express renunciation of prior citizenship.",
    spouseNote: "Spouses may reside via family ties or a Carte privilégiée if married to a Togolese citizen, but Loi 2021-012 requires an employer’s hiring authorization and DGT-approved contract to take salaried local work.",
  },
  'The Gambia': {
    headline: "No e-Visa, digital nomad, or working holiday visa; no general PR permit exists under current law, naturalisation takes 15 years, and applicants must renounce prior citizenship.",
    routeNotes: {
      sponsored: "Employers must clear an Expatriate Quota (general 20% foreign workforce cap), pay the annual GRA Payroll Tax (GMD 100,000/yr, doubling to GMD 200,000/yr in the 2027 Budget), and sponsor an annually renewable Residential Permit B.",
      unsponsored: "No job-seeker or passive-income PR exists; founders can register a local company via GIEPA (Special Investment Certificate incentives start at USD 250,000 foreign fixed-asset investment) to hold Permit B or Permit C.",
    },
    settlementNote: "The operative Immigration Act (Cap. 16:02) provides annual permits only with no general PR tier (the pending 2026 Immigration Bill proposes indefinite stay only for Gambians’ foreign spouses). Naturalisation takes 15 continuous years (7 years by marriage), adequate English or a local language, and renouncing prior nationality under Section 12(4).",
    spouseNote: "Dependent spouses hold residence-only status (plus an Alien ID Card if 18+) with no open work rights; local employment requires their own employer-sponsored Permit B.",
  },
  Malawi: {
    headline: "Vietnamese travelers need a $75 e-Visa; Apostille is accepted, no remote-work or Working Holiday visa exists, PR opens at 5 years, and naturalized citizens cannot keep dual nationality.",
    routeNotes: {
      sponsored: "Employer-sponsored TEP via epermit.gov.mw requires local recruitment proof and a Malawian understudy plan; costs $1,000 ($500 NGO), runs up to 2 years (max 2 renewals), and requires waiting outside Malawi for initial approval.",
      unsponsored: "Business Residence Permit (BRP) runs 5 years renewable with at least $50,000 USD invested from abroad plus a $2,500 MITC fee ($3,750 non-MITC), counting toward 5-year PR; no job-seeker visa exists.",
    },
    settlementNote: "Discretionary Permanent Residence ($5,000 fee, no language test) opens after 5 years of lawful ordinary residence. Naturalization requires 7 years (5 for Commonwealth citizens or eligible spouses) plus adequate English or a prescribed vernacular such as Chichewa; Malawi’s 2019 dual-citizenship reform covers birth/descent only.",
    spouseNote: "Endorsed dependent spouses ($100 fee) receive residence rights only and cannot work automatically; local employment requires qualifying for a separate TEP or BRP.",
  },
  Djibouti: {
    headline: "No digital nomad visa, Working Holiday, or permanent residence track; long-term work relies on renewable 1-year ANEFIP or DPFZA permits, with discretionary citizenship after 10 years and dual nationality allowed.",
    routeNotes: {
      sponsored: "Requires an ANEFIP work permit (or DPFZA approval in Free Zones) after a national-priority hiring check; long-stay visas run 90 days to 12 months, paired with an annual biometric residence card (35,000 DJF/year for Asian nationals).",
      unsponsored: "No job-seeker or points visa exists; foreign investors or company directors registered via ANPI or DPFZA Free Zones can obtain a renewable annual residence card marked Investisseur or Dirigeant (no statutory SARL capital floor).",
    },
    settlementNote: "Djibouti has no statutory permanent residence card for ordinary workers, relying on annual renewals. Naturalization takes 10 years of habitual residence (5 years for major service) by discretionary decree, requires knowledge of a local language, and allows dual citizenship.",
    spouseNote: "Spouses of residents or citizens can hold a family carte de séjour for residence, but taking salaried work requires their own employer-sponsored ANEFIP work authorization.",
  },
  Gabon: {
    headline: "No digital nomad or Working Holiday visa; 2025 work quotas add a 500,000 XAF fee, standard PR is closed outside a 10B XAF investor card, and 2026 law doubled citizenship to 10 years.",
    routeNotes: {
      sponsored: "Decree 0150/PR/MTLCC (2025) caps foreign hires at 10% managers, 15% technicians, and 2% general staff with a 500,000 XAF dossier fee (~$816), paired with a 2-year carte de séjour (150,000 XAF).",
      unsponsored: "Foreigners may own 100% of a SARL via ANPI-Gabon (100,000 XAF OHADA minimum capital; small retail reserved for nationals), while the 10-year Permanent Resident Card requires at least 10 billion XAF (~$16.3M USD).",
    },
    settlementNote: "Ordinary workers hold renewable 2-year cartes de séjour with no standard time-based PR card; only 10 billion XAF investors get 10-year PR. Ordinance 0004/PR/2026 doubled naturalization to 10 years (6 years via marriage) with an integration certificate and discretionary approval; dual citizenship is allowed with top-office bans.",
    spouseNote: "Dependent spouses qualify for a family carte de séjour for residence only; local employment requires an employer-sponsored autorisation d’emploi subject to national priority and the 2025 quotas.",
  },
  Eswatini: {
    headline: "Vietnamese nationals need a $30 embassy visa; no digital nomad, Working Holiday, or standard work-based PR exists, with 5-in-7-year registration citizenship barring dual nationality.",
    routeNotes: {
      sponsored: "Employers must sponsor a Class A Temporary Residence Permit (Form 3) with strict localization proof that no citizen fits the role; issued up to 2 years, renewable, with no standard PR track.",
      unsponsored: "No job-seeker or remote-work visa exists. EIPA facilitates up to 5-year TRP permits for company directors (project-vetted, no fixed USD floor), alongside Class I assured-income permits (21+).",
    },
    settlementNote: "The 1982 Immigration Act lacks a standard standalone PR card for salaried workers (an Investor PR bill remains pending). Section 45(2) citizenship by registration requires 5 years in 7 (12 months continuous) plus siSwati or English and renouncing prior nationality.",
    spouseNote: "Dependent TRP holders receive residence rights only and cannot work automatically; local employment requires a separate job offer and an independent Class A work permit.",
  },
  Lesotho: {
    headline: "Vietnam needs a pre-arranged visa via email (e-Visa portal suspended) and uses Apostilles; no nomad or working holiday visa, 5-year citizenship, dual nationality allowed.",
    routeNotes: {
      sponsored: "Employers obtain a Ministry of Labour Work Permit (up to 2 yrs; M500 application, M1,500–M3,000 permit, M350 card) with local advertising and counterpart-training proof, paired with a 2-yr Residence Permit (M2,800 RPFC fee); counts toward settlement.",
      unsponsored: "No job-seeker or passive visa. Foreign-owned Business Permits require at least M2,000,000 capital (~USD 112,360), employing 6+ locals, and exclude 16 retail trades reserved strictly for Basotho citizens, plus Work and Residence Permits.",
    },
    settlementNote: "Under the Aliens Control Act 1966, an Indefinite Permit is discretionary on economic or expert value with no language exam. Citizenship opens after 5 lawful years (adequate Sesotho or English, M70,000 naturalisation fee) and allows dual nationality under Lesotho’s 2018 Constitutional Eighth Amendment.",
    spouseNote: "A 2-year Spouse Joining Spouse residence permit authorizes stay only; spouses have no automatic open work rights and must obtain a separate Work Permit or Business Permit to work locally.",
  },
  Kiribati: {
    headline: "Vietnamese passports need an advance Visitor Visa (AUD 40); no remote-work, post-study bridge, or Working Holiday exists, with 7-year discretionary PR, 10-year citizenship, and single nationality only.",
    routeNotes: {
      sponsored: "Employer-sponsored Work Permit and Work Visa require a local labour-market test, localization plan, AUD 150 new visa fee (AUD 90 renewal), and an AUD 1,000 security bond (~AUD 1,190 / ~$776 USD total); lawful residence accrues toward PR.",
      unsponsored: "No job-seeker, points, or startup-talent visa exists; founders must secure a Foreign Investment Certificate from MTCIC (AUD 500–1,500 fee, Cabinet approval above AUD 250,000, citizen-reserved sectors excluded) before applying for an Investment Visa.",
    },
    settlementNote: "Permanent Residence (AUD 1,000 fee) is discretionary via the Residency Visa Commission; MFAI guidance requires 7+ years’ ordinary residence, local ties, and conversational Kiribati (though Immigration Act 2019 s. 48 sets a 3-year filing floor). Citizenship requires PR plus 10 years’ residence under the 2022 amendment, conversational Kiribati, and renouncing prior nationality.",
    spouseNote: "Accompanying spouses apply separately for dependent stay with no automatic work rights and must obtain their own employer-sponsored Work Permit and Work Visa to work locally.",
  },
  'Solomon Islands': {
    headline: "No digital nomad, post-study, or working holiday visa; 5-year discretionary PR, 10-year naturalization since the 2023 amendment, dual citizenship allowed, and consular legalisation required for Vietnam.",
    routeNotes: {
      sponsored: "Employers obtain a Commissioner of Labour Work Permit (up to 2 years, labour-market check plus localization training plan) paired with an offshore Working Resident Visa; long-term employment time counts toward 5-year PR.",
      unsponsored: "No job-seeker visa exists; investors must secure an InvestSolomons FIRC outside Reserved List sectors, pass the Provisional Investor (Form 6, Schedule 6 points test) and Established Investor (Form 7) track, and still hold a Work Permit to manage operations.",
    },
    settlementNote: "Five consecutive years of lawful stay qualify for discretionary Long-Term Resident PR ($1,500 USD plus $50 online fee, local sponsor required, no language exam). Under the Citizenship (Amendment) Act 2023, naturalization requires 10 years’ ordinary residence (up from 5-in-10), conversational English, Pijin, or a local vernacular, and permits dual citizenship (though dual citizens cannot sit in Parliament).",
    spouseNote: "Accompanying spouses on a Foreign National Dependant Visa (Form 9) hold residence rights only and must independently secure an employer-sponsored Work Permit from the Commissioner of Labour to work locally.",
  },
  Comoros: {
    headline: "Vietnamese passports get a 30 EUR Visa on Arrival (up to 45 days) and need consular legalisation; no remote, post-study, or working holiday route exists, and Law 26-012/AU was promulgated on 22 December 2026.",
    routeNotes: {
      sponsored: "Under Article 150 of the Labour Code (Law 12-012/AU), employers cannot hire or keep a foreign national without a carte spéciale de travailleur étranger, paired with a 1-year renewable carte de séjour via DGPSN (long-stay visa conversion ~240 EUR; medical certificate and residence proof required).",
      unsponsored: "No job-seeker, points, or passive-income visa exists; founders can incorporate a 100%-foreign OHADA SARL through ANPI Comores (100,000 KMF / ~203 EUR / ~$217 USD minimum capital) to apply for an entrepreneur carte de séjour, while Comoros’s 2008 economic-citizenship scheme was halted after 2018.",
    },
    settlementNote: "DGPSN issues a 10-year renewable carte de résident with no published CEFR exam, historically decided case-by-case in the Council of Ministers under Law 88-025 (replaced on 22 December 2026 by Law 26-012/AU, implementing decrees pending). Law 79-12 requires 10 years’ habitual residence for naturalization (5 years if born locally, married to a Comorian with 10 years’ marital cohabitation per the 2017 amendment, or for major service) plus community assimilation; Article 51 restricts voluntary dual citizenship.",
    spouseNote: "Dependent family residence status covers stay only; because Labour Code Article 150 bars employing any foreigner without a carte spéciale de travailleur étranger, a spouse needs a separate employer-sponsored work permit to work locally.",
  },
  'Sao Tome and Principe': {
    headline: "Ordinary Vietnamese passports need an e-Visa (€20) unless holding a valid US/Schengen/Canadian visa (15 days visa-free). No DN visa, but 5-year PR, 5-year citizenship, CBI ($90k), and Vietnamese Apostilles apply.",
    routeNotes: {
      sponsored: "Employer-sponsored work residence (Law No. 5/2008 Art. 35) requires a written contract (initial max 3 years), prior Labour Ministry approval, and a work visa (1,470 STN / €60; 5,000 STN residence card); tourist and student visas cannot convert locally.",
      unsponsored: "Independent professional or business residence (Law No. 5/2008 Art. 36) counts toward PR upon company, tax, and social-security setup; Decree-Law No. 07/2025 also grants direct CBI citizenship from a $90,000 FNT donation ($95,000 family up to 4) without residency.",
    },
    settlementNote: "Permanent residence (Art. 53) and naturalization (Law No. 7/2022 Art. 10) both require 5 years of lawful residence and sufficient Portuguese (no CEFR tier set). Recognized de facto partners qualify in 3 years (spouses in 5); dual citizenship is allowed up to 2 foreign nationalities.",
    spouseNote: "Family reunification (Law No. 5/2008 Art. 39) normally requires the sponsor to hold 1+ year of legal residence, adequate housing, and income. Dependent status allows stay only; spouses need separate Labour Ministry authorization and an employer-sponsored permit to work locally.",
  },
  'Guinea-Bissau': {
    headline: "Ordinary Vietnamese passports need a pre-approved e-Visa or embassy visa plus Yellow Fever vaccination, and Guinea-Bissau is outside the Apostille Convention; no nomad, post-study, or Working Holiday visa exists, while citizenship opens after 6 years with dual nationality allowed.",
    routeNotes: {
      sponsored: "Under the 2022 Labour Code (Law 7/2022), employers must justify hiring non-ECOWAS staff and get the written contract pre-approved by the Labour Inspectorate (IGT) before work starts, paired with a work visa and renewable DGMF Cartão de Residência.",
      unsponsored: "No job-seeker or passive visa exists; foreign founders can incorporate a 100%-owned OHADA SARL or SUARL at the CFE one-stop shop (no statutory minimum capital for standard SARLs) to apply for a renewable DGMF residence card.",
    },
    settlementNote: "Ordinary immigration law issues renewable temporary Cartão de Residência cards with no published statutory PR timeline in primary texts. Under Law 6/2010 and Decree-Law 6/2011, naturalisation requires 6 years’ legal residence (or 3 years’ marriage plus 1 year of residence), minimal Portuguese or Creole, and allows dual citizenship.",
    spouseNote: "Dependent spouses under family reunification receive a residence-only Cartão de Residência with no automatic open work rights; local employment requires their own employer-sponsored contract approved by IGT (or an independent business registration).",
  },
  'Equatorial Guinea': {
    headline: "Vietnamese tourists apply online via e-Visa ($75 subtotal, Yellow Fever proof mandatory), while long-term settlement is steep: 20-year PR, 40-year citizenship, and no dual nationality.",
    routeNotes: {
      sponsored: "Foreign employees need a registered contract and Ministry of Labor work permit (Type A short-term, Type B 1–2 years, or Type C 3 years) under Law 4/2021 (amended by Law 6/2026) and Ley Orgánica 3/2010, subject to local-hire priority and sector quotas.",
      unsponsored: "No job-seeker visa exists; self-employed professionals (cuenta propia) and foreign investors must obtain Ministry of Labor work authorization and residence approval alongside local commercial registration.",
    },
    settlementNote: "Permanent residence under Ley Orgánica 3/2010 (Art. 29) requires 20 years of uninterrupted habitual residence (or 30 years of continuous temporary residence) with no language test. Under Law No. 3/2011, citizenship takes 40 years of continuous residence (10 years for spouses married and cohabiting, or locally born children at age 18), knowledge of Spanish and a national language, and renunciation of prior nationality.",
    spouseNote: "Legal residents may sponsor spouses for family reunification with proof of housing and income, but under Ley Orgánica 3/2010 (Art. 32) spouses must still obtain their own separate Ministry of Labor work permit to take paid employment.",
  },
  'Sierra Leone': {
    headline: "No digital nomad, post-study work, or Working Holiday visa; Vietnamese citizens enter via evisa.sl (~$80–$85), work permits cost SLE 15,000/year, and ordinary naturalization takes 15 years.",
    routeNotes: {
      sponsored: "Employer-sponsored Work and Residence Permits run via the Unified Permit Portal and require NCRA non-national ID registration; the 2024 Regulations set formal non-ECOWAS work permits at SLE 15,000 (~$636 USD/year), renewable annually with no time-based PR track.",
      unsponsored: "Approved business founders can seek a renewable Investor Permit (up to 5 years) through NIB and SLID, while Go-for-Gold (rebranded Go-for-Growth) investment PR/citizenship tracks lack published fee schedules on official .gov.sl portals.",
    },
    settlementNote: "Sierra Leone’s 1965 Non-Citizens Act offers only annual temporary permits rather than a standard time-accrued PR card. Under the 1973 Citizenship Act, ordinary naturalization takes 15 years for non-African-descent applicants (8 years if of Negro African descent) with knowledge of a local language in current use; dual citizenship is allowed under the 2006 Amendment Act, though Sierra Leone is outside the Hague Apostille Convention.",
    spouseNote: "Dependent spouses can hold a family residence permit after NCRA registration, but residency does not grant automatic work rights; spouses need their own employer-sponsored Work Permit via MOELSS.",
  },
  Liberia: {
    headline: "Vietnamese travelers use Liberia’s $102.50 e-VOA with mandatory yellow fever proof; formal work permits jumped to $3,000/yr, with no general PR and citizenship barred to non-Negro applicants.",
    routeNotes: {
      sponsored: "Employers must pass a local labor-market test for a Ministry of Labour Work Permit (formal-sector Category A fees rose to $3,000/year in Sept 2025; NGO/charity Category D stays $200) plus an LIS Resident Permit ($750 first issue).",
      unsponsored: "No job-seeker visa exists. Under Liberia’s Investment Act of 2010, 100% foreign enterprises face a $500,000 capital floor ($300,000 for joint ventures with ≥25% Liberian equity), while small retail trades are reserved for citizens.",
    },
    settlementNote: "Foreign residents remain on annual renewable Resident Permits under Chapter 6 of the Aliens and Nationality Law with no standard work-based PR card. Article 27(b) of the Constitution bars non-Negro nationals from naturalizing; the 2022 amendment allows dual citizenship for natural-born Liberians, and Liberia accepts Vietnam’s Apostille.",
    spouseNote: "Dependent Resident Permits grant stay only; spouses must secure an employer sponsor and their own Ministry of Labour Work Permit to work locally (spouses of Liberian citizens qualify for a reduced $200 Category D fee).",
  },
  Mauritania: {
    headline: "Vietnamese passports need a pre-approved ANRPTS e-Visa (55 EUR / 60 USD cash on arrival) and consular legalization; no remote-work, post-study, or standard PR card exists, though citizenship opens after 10 years with dual nationality allowed.",
    routeNotes: {
      sponsored: "Employers file via Rokhsa under Decree No. 2022-022 after a Mauritanisation labor-market check; Permis A runs up to 1 year (renewable once), paired with a 1–5 year biometric Carte de Résident (Decree 2024-042), while Permis B (4 years) and Permis C require 5+ years of legal stay or reciprocity.",
      unsponsored: "No job-seeker, points, or passive-income visa exists; foreign founders can register a 100%-owned SARL or SUARL via the Guichet Unique under Investment Code Law No. 2025-006 (or Nouadhibou Free Zone) and apply for work clearance plus a renewable Carte de Résident.",
    },
    settlementNote: "Mauritania has no statutory permanent residence card; Decree No. 2024-042 caps the renewable biometric Carte de Résident at 1–5 years without indefinite PR status. Naturalization under Law No. 61-112 (as amended by Law 2010-023) requires 10 years of habitual residence (5 years if born locally, married under Sharia to a citizen, or for exceptional service) plus fluency in Arabic, Pulaar, Soninke, or Wolof; Law No. 2021-016 allows dual citizenship outside top sovereign offices.",
    spouseNote: "Accompanying spouses qualify for a family Carte de Résident for residence only; local salaried employment requires an independent employer-sponsored work permit via Rokhsa under Decree No. 2022-022.",
  },
  'Marshall Islands': {
    headline: "Vietnamese passports are listed for fee-exempt Visa on Arrival (up to 90 days) and Apostille is accepted; no remote-work, post-study, Working Holiday, or general PR track exists, with 10-year capped naturalization barring dual nationality.",
    routeNotes: {
      sponsored: "Employers must first secure a Labor Division Work Permit (via Local First recruitment or the Occupational Shortages List) and pay the $250/quarter ($1,000/yr) Non-Resident Worker Fee, paired with an offshore E-1 Employment Visa now renewable up to 5 years under P.L. 2025-42; it does not lead to PR.",
      unsponsored: "No job-seeker or passive-income visa exists; founders must obtain a Foreign Investment Business License ($250 fee, 10% paid-in capital for domestic corporations, citizen-only Reserved List sectors excluded) plus a Foreign Investor Work Permit and B-1 Business Visa (up to 2 years, $300 processing fee plus bond).",
    },
    settlementNote: "The Immigration Act 2006 grants no general permanent residence card for workers or investors (R-1 visas under 43 MIRC § 132 apply only to Certificate of Actual Residence holders and non-passported citizens). Discretionary naturalization requires 10 years’ ordinary residence (capped at 10 persons/year, conversational Marshallese, non-resident worker stays generally excluded) and renouncing prior citizenship; Constitution Art. XI § 2 offers a 3-year registration track only for parents of RMI citizens.",
    spouseNote: "Accompanying spouses of E-1 or B-1 holders receive a G-1 General Visa for residence only and must obtain their own Labor Division Work Permit and E-1 visa to work; non-citizens married to an RMI citizen for 1+ year qualify for a dedicated Spouse Work Permit.",
  },
  Micronesia: {
    headline: "Vietnamese passports enter 30 days visa-free, but FSM rejects Apostilles, offers no remote visa or general PR, and limits naturalization to FSM family or nationals.",
    routeNotes: {
      sponsored: "Employers obtain a Title 51 Nonresident Worker clearance (local labor test and 2+ years’ experience affidavit) plus a 50 FSMC § 103(6) Alien Worker’s Permit ($50 non-gov / $5 gov, max 1 year, renewable); time does not accrue toward PR.",
      unsponsored: "No job-seeker or freelance visa. Investors need a Title 32 National Foreign Investment Permit and separate state permits (Pohnpei, Chuuk, Kosrae, or Yap) plus a 50 FSMC § 103(7) entry permit ($100), subject to local-equity rules and no PR track.",
    },
    settlementNote: "50 FSMC §§ 103–104 provides no general permanent resident permit (standard permits cap at 1 year). 7 FSMC § 204 limits naturalization (5 years’ residence, indigenous FSM language exam, Congress bill, and Presidential approval) to spouses or children of FSM citizens and FSM nationals; dual citizenship is allowed under the 2023 amendment and Public Law 23-140.",
    spouseNote: "Spouses of noncitizen principals receive a 50 FSMC § 103(12) Dependent Entry Permit ($10) for residence only; local paid work requires their own Title 51 clearance, Alien Worker’s Permit ($50), and a $1,000 in-country change-of-status fee if switching.",
  },
  Tuvalu: {
    headline: "Vietnamese passports get a 30-day Visitor’s Permit on arrival (AUD 100) and Tuvalu requires consular legalisation; no remote, post-study, or Working Holiday route exists, and there is no standalone PR card before 7-year naturalization (AUD 250,000 assets, dual citizenship allowed).",
    routeNotes: {
      sponsored: "Employers sponsor a Permit to Enter and Reside (AUD 20 processing, AUD 200 adult fee) valid up to 1 year and capped at 3 extensions in 5 years unless certified in the national interest; time does not yield a standalone PR card.",
      unsponsored: "No job-seeker or passive visa exists; foreign founders must obtain Foreign Investment Facilitation Board approval outside citizen-reserved Schedule 1 trades, a business licence, and a Permit to Enter and Reside.",
    },
    settlementNote: "Tuvalu’s Immigration Act provides no standalone permanent residence card, capping residence permits at 4 years unless extended in the national interest. Citizenship by naturalization requires 7 years’ ordinary residence, AUD 250,000 in personal assets (2009 amendment), familiarity with laws and customs (no formal language test), and permits dual nationality under s. 9(1); marriage to a citizen entitles registration under s. 46 of the 2023 Constitution.",
    spouseNote: "Spouses may join a permit holder on a dependant Permit to Enter and Reside (or enter for 1 year renewable if married to a Tuvalu citizen), but have no automatic work rights and need separate employment authorization.",
  },
  'Republic of the Congo': {
    headline: "Vietnamese passports need an advance visa (€55–€110 in Paris or $200 via Washington) plus mandatory Yellow Fever proof, and Congo requires consular legalization; no remote-work or post-study route exists, with 10-year privileged residence, 10-year citizenship, and dual nationality allowed.",
    routeNotes: {
      sponsored: "Employers must post the vacancy with ACPE (Law 7-2019) before obtaining an APE/work authorization and contract visa (100,000 XAF visa plus 10,000 XAF card fee per Unicongo/ACPE schedules), paired with a long-stay visa and renewable Carte de Résident.",
      unsponsored: "No job-seeker or passive-income visa exists; foreigners can own 100% of an OHADA SARL via ACPCE (no 1M XAF floor since Decree 2017-41), but Law 19-2005 bars petty retail, baking, and road transport and Law 17-2025 enforces a 70% local-hiring floor in SEZs.",
    },
    settlementNote: "Under Law 23-96 (amended by Law 29-2017), ordinary residents hold 1-year renewable cards, while the 5-year Carte de Résident Privilégié requires 10 years of uninterrupted stay and entering before age 35 (no language exam). Law 35-61 sets 10-year naturalization (5 years by marriage under Art. 18) with a French assimilation inquiry, and Constitution Art. 19 plus Law 32-2011 allow dual citizenship.",
    spouseNote: "Dependent spouses may obtain a family Carte de Résident for stay only; local paid employment requires a separate employer-sponsored ACPE contract visa and work authorization.",
  },
  'Democratic Republic of the Congo': {
    headline: "No digital nomad, post-study bridge, or working holiday visa; work uses strict sector quotas (2%–6.5%), PR takes 15 years, citizenship 7+ years, and dual nationality is banned.",
    routeNotes: {
      sponsored: "Employers secure an ONEM-endorsed contract, CNEE Carte de travail pour étranger, and a 1–2 year DGM Visa d’établissement de travail ($653), subject to a labor-market test, local-training plan, and 2025 sector quotas (2%–6.5%, 15% placement).",
      unsponsored: "No job-seeker or passive visa exists; foreigners can set up a SARL/SARLU via GUCE ($70–$80 fee, no OHADA minimum capital) or apply under the Investment Code ($200k general / $10k SMEs) for a 3-year VEO ($700) or 5–10 year Spécial visa ($653–$700).",
    },
    settlementNote: "Under Ordinance 87-281, a permanent Visa d’établissement permanent ($1,500, no language exam) requires 15 uninterrupted years of lawful stay, active business or work, and tax clearance. Law 04/024 requires 7 years’ permanent residence, speaking a Congolese language, National Assembly assent, and renouncing prior citizenship.",
    spouseNote: "Dependent spouses receive a family establishment visa for stay only; taking local employment requires their own ONEM-endorsed contract, CNEE Carte de travail, and DGM work-status alignment.",
  },
  Guinea: {
    headline: "Ordinary Vietnamese passports use Guinea’s $100 paf.gov.gn e-Visa with mandatory Yellow Fever proof, and Guinea is outside the Apostille Convention; AGUIPE work permits cost $1,200–$3,000/yr with a 4-year contract cap, while 5-year citizenship allows dual nationality.",
    routeNotes: {
      sponsored: "Employers must obtain prior AGUIPE authorization and contract approval under Labour Code L/2014/072/CNT (foreign contracts capped at 4 years total, renewals included), pay annual biometric permit fees of $3,000 (Type A), $2,000 (Type B), or $1,200 (Type C), and meet Law L/2022/0010/CNT local-content quotas.",
      unsponsored: "No job-seeker or remote-work visa exists; under Investment Code Law L/2015/008/CNT, foreign founders can incorporate a 100%-owned SARL via APIP-Guinée (~450,000–530,000 GNF registration, free minimum capital, media/broadcasting capped at 40%) alongside a $500/yr VLS and renewable Carte de résident.",
    },
    settlementNote: "Ordinary Carte de résident permits under Law L/94/019/CTRN run 1–3 years renewable, while a Carte de Résident Privilégié requires an administrative inquiry and 10+ years’ residence for economic promoters (or marriage to a citizen). Under the 2019 Civil Code (L/2019/035/AN), naturalization requires 5 years’ habitual residence (3 years if born in Guinea, for important service, or marriage with a child; 5 years married with 3 years’ residence otherwise), knowledge of at least one national language, and allows dual citizenship.",
    spouseNote: "Accompanying spouses hold a dependent Carte de séjour or Carte de résident for residence only and must secure their own employer-sponsored AGUIPE work permit to take salaried employment (spouses of Guinean citizens qualify for a Carte de Résident Privilégié).",
  },
  'Burkina Faso': {
    headline: "Vietnamese passports need an e-Visa (visaburkina.bf), yellow fever card, and consular legalization; active Level 4 security risks restrict most stays.",
    routeNotes: {
      sponsored: "Employers must advertise locally via ANPE, get the >3-month contract endorsed by the Labour Ministry, and file for an ANPE Carte de travail plus ONI Carte de séjour; counts toward 5-year permanent residence.",
      unsponsored: "No job-seeker or remote visa exists; foreigners can register a 100%-owned SARL via CEFORE (no statutory minimum capital under OHADA) to seek a long-stay permit, subject to strict Police/ONI vetting.",
    },
    settlementNote: "Law 001-2024/ALT and the 2025 Family Code (Law 012-2025/ALT) require 5 uninterrupted years for permanent residence (no language exam), then naturalization at 10 years overall (5 years if married/stateless, no appeal on refusal), with dual citizenship allowed.",
    spouseNote: "A dependent family residence permit covers stay only; accompanying spouses must secure their own employer-sponsored, Labour-Ministry-visaed contract and ANPE Carte de travail to work locally.",
  },
  Burundi: {
    headline: "No Digital Nomad, Working Holiday, or post-study work visa; employer sponsorship and business establishment lead to a 2-year Establishment Visa, while PR is selective and citizenship takes 10 years (5 by marriage) with dual nationality allowed.",
    routeNotes: {
      sponsored: "Employers secure a Labour Ministry Work Permit (typically up to 2 years, subject to a 4% gross-salary employer levy) before workers apply via CGM for a 2-year Establishment Visa ($500 fee, after ≥6 months in Burundi).",
      unsponsored: "Self-employed founders with a local tax ID (NIF) and commercial register (RCCM) can apply for a 2-year Establishment Visa ($500 fee plus a $1,500 individual or $5,000 family bank guarantee); Investment Code incentives require $500,000 in Bujumbura or $250,000 in provinces.",
    },
    settlementNote: "Law No. 1/25 (2021) restricts Permanent Resident status ($1,200 fee, 5-year secure card) to Consultative Commission (CCER) approval for major investors, job creators, or 5-year spouses of citizens owning property. Naturalization under Law No. 1/013 requires 10 years of permanent residence (5 if married to a Burundian or for exceptional service), Kirundi assimilation, and allows dual citizenship.",
    spouseNote: "Dependent family residency allows stay only and does not grant automatic work authorization; spouses must obtain their own employer-sponsored Work Permit to work locally.",
  },
  Nauru: {
    headline: "Vietnamese passports need a pre-arrival Visitor’s Visa (AUD 50–250) and consular legalisation; no remote, post-study, or work-based PR route exists, while ECRCP offers direct citizenship from USD 90,000.",
    routeNotes: {
      sponsored: "Local Business (Employment) Visas cover 100%-Nauruan-owned employers up to 12 months (AUD 300 single / AUD 400 family), while the 2025 Public Service Employment Visa waives fees for government contracts; neither leads to PR.",
      unsponsored: "No job-seeker visa exists. Business Visas (General) cost AUD 3,000 (3 mo) or AUD 6,000 (12 mo) outside citizen-reserved sectors, while ECRCP grants direct citizenship for USD 90,000 promotional (USD 115,000 standard) through June 2027 plus USD 11,000 in fees.",
    },
    settlementNote: "Nauru offers no general work-based PR (Reg 10 Residence Visas cover only dependants of citizens) and no general residence naturalization under the Naoero Citizenship Act 2017 (20 years if born in Nauru to non-citizens; 7 years via marriage; no language test). Dual citizenship is allowed under s. 16.",
    spouseNote: "Spouses may reside on a Reg 7 Dependant’s Visa (AUD 1,000 standard, or AUD 400 combined under Local Business sponsorship), which expires on separation and grants no work rights without a separate Business or Employment Visa.",
  },
  'New Caledonia': {
    headline: "A French overseas territory outside Schengen with local-employment protection on every job, 5-year PR (B1 French), and 5-year or 2-year French dual citizenship (B2).",
    routeNotes: {
      sponsored: "Employers must pass local-employment priority (Loi du pays 2010-9) and get a DTENC work authorization before a long-stay visa; pay must meet at least the 169,014 XPF/month SMG (~$1,516 USD), or qualify under local Carte Talent tracks.",
      unsponsored: "CESEDA Art. L.446-3 allows independent Entrepreneur or Profession libérale permits with proven self-supporting income, alongside Carte Talent for innovative or direct investments, though no overseas job-seeker visa exists.",
      postgradBridge: "Students at UNC need DTENC work authorization even for part-time jobs; CESEDA’s adapted 12-month RECE job-seeker bridge still faces local-employment rules, and study years do not count toward PR.",
    },
    settlementNote: "A 10-year carte de résident opens after 5 uninterrupted years (3 years for French spouses) with B1 French and a 40-question civic exam since Jan 2026. French naturalization takes 5 years (2 years after a 2-year French degree), B2 French in oral and written skills, and allows dual citizenship.",
    spouseNote: "Spouses join on a family permit, but New Caledonia requires a prior DTENC work authorization subject to local-employment protection unless married or PACS-linked for 2+ years with a locally established resident.",
  },
  Greenland: {
    headline: "Outside the EU and Schengen with separate SIRI permits, 7-year work-based PR, 9-year Danish citizenship, and dual nationality allowed.",
    routeNotes: {
      sponsored: "Employer-sponsored GL1 or certified Fast Track GL5 permits require Greenlandic collective-agreement terms and usually a municipal labor-market permit after a 14-day suli.gl posting, with SIRI fees taking effect 1 Jan 2027.",
    },
    settlementNote: "Work-based PR takes 7 continuous years in the same sector (3 years for family reunification) with conversational Danish or Greenlandic; Danish citizenship takes 9 Kingdom years, 2 years on PR, effortless Danish/Greenlandic conversation, and allows dual nationality.",
    spouseNote: "Spouses on GL2 accompanying-family permits do not receive mainland Denmark’s automatic open work rights and generally need separate work authorization under Greenlandic labor rules.",
  },
  'Puerto Rico': {
    headline: "US federal immigration law applies identically in Puerto Rico: no Digital Nomad visa or local residency decree exists, so entry relies on US B-1/B-2, F-1 OPT (up to 36 months STEM), wage-weighted H-1B, or L-1.",
    routeNotes: {
      sponsored: "Federal US rules apply: H-1B stays capped at 85,000/year with FY 2027 wage-weighted draws (1 entry at Level I to 4 at Level IV, and the proposed $100k fee remains court-blocked in late 2026); L-1 transfers after 1 year abroad skip the lottery.",
      unsponsored: "Puerto Rico’s Act 60 is strictly a tax decree and grants zero visa status; self-sponsorship requires federal EB-1A, EB-2 NIW, or EB-5 ($800,000 TEA or $1,050,000 standard plus 10 jobs), while Vietnam is not an E-2 treaty country.",
      postgradBridge: "SEVP-certified Puerto Rico universities issue F-1 I-20s with identical federal benefits: 12 months of OPT after graduation, plus a 24-month STEM OPT extension (36 months total) at E-Verify employers before needing work sponsorship.",
    },
    settlementNote: "US Green Card rules govern Puerto Rico: time on temporary visas does not auto-convert to PR, and Vietnam-born applicants are barred from the DV Lottery. Residence in Puerto Rico counts fully toward US citizenship (5 years after PR, or 3 if married to a US citizen; dual nationality allowed) via the English and 2025 Civics tests.",
    spouseNote: "Federal dependent rules apply: H-4 spouses cannot work until the H-1B holder has an approved I-140 (or 6-year AC21 extension), F-2 dependents cannot work, and L-2S spouses of L-1 holders can work right away.",
  },
  Turkmenistan: {
    headline: "Tourists use the Oct 2026 e-Visa portal (e-TU USD 40 + border fees), but work requires a 10%-capped WP permit, no Apostille applies, and PR needs Presidential approval.",
    routeNotes: {
      sponsored: "Employer-sponsored WP work visas and annual work permits (iş rugsatnamasy) face a strict 90% local / 10% foreign staff quota and do not create an automatic PR timeline.",
      unsponsored: "No standardized Golden Visa exists; foreign founders may apply for an IN investment visa on a case-by-case basis, while permanent residence still requires Presidential approval.",
    },
    settlementNote: "Under Article 14 of the Law on Migration, permanent residence requires a petition to the President (mainly Turkmen ethnicity, marriage, or close citizen family); the 2013 Citizenship Law sets 5 years of PR, conversational Turkmen, and bans dual citizenship.",
    spouseNote: "Accompanying spouses on dependent FM or PR visas have stay rights only and must secure their own employer-sponsored WP visa and work permit under the 10% foreign-worker quota to work.",
  },
  Venezuela: {
    headline: "VN passports need a $50 embassy tourist visa; work stays face a 90% local-hiring quota, though 1-year PR, 10-year citizenship, dual nationality, and Apostilles apply.",
    routeNotes: {
      sponsored: "Transeúnte Laboral (TR-L) requires prior Ministry of Labour and Interior authorization before consular filing; LOTTT Art. 27 caps foreign staff at 10% (20% of payroll) for 10+ worker firms, and counts toward PR.",
      unsponsored: "No job-seeker visa exists; Transeúnte Inversionista (TR-I, 3-year) requires an approved productive investment (real estate alone does not qualify), while Rentista (TR-RE) needs $1,200/month in foreign passive income.",
      remote: "Venezuela has no dedicated digital nomad visa; only remote recipients of lawful foreign rental or pension income ($1,200/month plus $500/dependent) can use TR-RE, which bars local salaried work.",
    },
    settlementNote: "Qualifying Transeúnte holders can apply to SAIME for 5-year renewable Residente status after 1 continuous year with no language exam, though processing is discretionary; citizenship takes 10 years (5 via marriage to a Venezuelan) and allows dual nationality.",
    spouseNote: "Spouses receive a Transeúnte Familiar (TR-F) residence visa with no automatic work rights; taking local employment requires separate Ministry of Labour approval and a switch to TR-L.",
  },
  Haiti: {
    headline: "No digital nomad, post-study work, or working holiday routes, and severe 2026 gang security warnings; stays over 90 days require an annual Permis de séjour, with 5-year naturalization and dual citizenship allowed.",
    routeNotes: {
      sponsored: "Employers must sponsor a MAST Permis d’emploi (Labour Code Arts. 306–315; 50% of 1 month’s salary fee, 5% foreign staff cap, 45% DGI foreigner license tax) plus an annual DIE Permis de séjour (HTG 5,000/yr).",
      unsponsored: "Investors (2002 Investment Code Art. 11) and independent professionals (MAST Permis de travail, HTG 1,000) can apply for an annual Permis de séjour (HTG 5,000/yr, $200 bank floor), though Port-au-Prince in-person filing faces severe security disruption.",
    },
    settlementNote: "Haiti has no separate permanent residence card; foreigners renew an annual fiscal-year Permis de séjour (Oct 1–Sep 30). Naturalization opens after 5 continuous years (2 years for useful professions) via MJSP; 2012 Constitution allows dual nationality.",
    spouseNote: "Dependent spouses may obtain a Permis de séjour with a local guarantor, but taking local paid employment requires their own MAST Permis d’emploi unless exempt through qualifying marriage to a Haitian citizen.",
  },
  Iran: {
    headline: "Vietnam passports get 15-day visa-free tourism (non-extendable); no Apostille, no remote or post-study work route, and 5-year discretionary PR or citizenship with no dual nationality.",
    routeNotes: {
      sponsored: "Employers need advance Ministry of Labour (MCLS) work-permit clearance under Labour Law Arts. 120–121 (proving no qualified Iranian is available) before a Type F work visa on evisa.mfa.ir; sanctions also block international banking.",
      unsponsored: "No job-seeker visa exists; OIETAI’s 5-year renewable residency framework requires at least $100,000 USD deposited in an authorized Iranian bank or approved capital investment (originally $250,000 under the 2019 decree).",
    },
    settlementNote: "Under the 1973 Executive Regulations (Art. 5), 5 years of lawful non-student residence (2 years in special cases) allows applying for discretionary Permanent Residence with no statutory CEFR test. Civil Code Art. 979 sets 5 years for naturalization (exemptions under Arts. 976/980), and Iran does not recognize dual citizenship.",
    spouseNote: "Dependent family residency grants stay only; spouses need their own MCLS work permit under Labour Law Art. 120 unless exempt via marriage to an Iranian citizen (Art. 122) or covered under FIPPA investor bylaws.",
  },
  Iraq: {
    headline: "Severe security advisories, no digital nomad, post-study, or working holiday visas, and no standard PR track; work requires separate Federal Iraq or Kurdistan Region sponsorship, and Iraq rejects Apostilles.",
    routeNotes: {
      sponsored: "Federal Iraq (MOLSA Instructions No. 1/2026) and the Kurdistan Region run separate 1-year employer-sponsored work permits with a 50% foreign-worker cap, labor-market checks, and no automatic PR.",
      unsponsored: "No job-seeker or freelance visa exists; only licensed Investment Law No. 13/2006 projects grant 3-year renewable investor residency, accruing no PR status.",
    },
    settlementNote: "Residence Law No. 76/2017 offers no civilian permanent residence card. Nationality Law No. 26/2006 sets 10 consecutive lawful years for naturalization (5 years via Iraqi spouse) with no statutory Arabic test and allows dual citizenship (except senior state roles).",
    spouseNote: "Dependent family residency grants stay only with zero automatic work rights; spouses must secure an independent employer-sponsored work permit under Labour Law No. 37/2015.",
  },
  Syria: {
    headline: "Vietnam needs advance security clearance and a $50 cash visa under Decision 128; e-Visa is offline, no PR/nomad/WHV exists, and Syria is outside Apostille.",
    routeNotes: {
      sponsored: "Employers must secure prior Ministry of Social Affairs and Labour (MoSAL) contract approval under Law No. 17/2010 before obtaining a 1-year renewable Work Residence under Law No. 2/2014; security vetting is strict and transitional rules remain fluid.",
      unsponsored: "No job-seeker or freelance visa exists. Legislative Decree No. 114/2025 allows 100% foreign-owned projects via the Syrian Investment Authority with investor residency, though banking, compliance, and transitional administrative risks remain high.",
    },
    settlementNote: "Law No. 2/2014 offers no unconditional PR, capping long stays at 3-year Regular (5-year stay) or 5-year renewable Special Residence (15-year stay, or 5 years for valued service). Discretionary citizenship takes 5 years with Arabic literacy (2 years for wives of Syrians); Art. 10 restricts dual nationality without prior permission.",
    spouseNote: "Dependent spouses receive derivative family residency under Art. 24 of Law No. 2/2014 upon financial and security checks, but taking local employment still requires an employer-sponsored MoSAL work permit under Law No. 17/2010.",
  },
  Libya: {
    headline: "No permanent residency, remote visa, or working holiday; work requires employer sponsorship under divided governance, with 10-year discretionary naturalization and restricted dual citizenship.",
    routeNotes: {
      sponsored: "Employers must secure prior Ministry of Labour approval via wafed.gov.ly and a work visa under Law No. 12/2010 (Art. 9), subject to localization quotas (75% Libyan staff baseline); split Tripoli/Benghazi authority creates uneven recognition and no PR credit.",
      unsponsored: "No job-seeker visa exists; under Investment Law No. 9/2010, approved non-oil investors and key managers can obtain renewable 5-year residency via the Privatization and Investment Board, though practical access is constrained by security and split governance.",
    },
    settlementNote: "Law No. 6/1987 grants renewable temporary stay only (automatically lost after >3 months abroad) with no standard work-to-PR path. Naturalization under Law No. 24/2010 requires 10 continuous years (under age 50), or 2 years for foreign women married to Libyan men, with restricted dual citizenship.",
    spouseNote: "Family joining permits under Law No. 6/1987 (Art. 10) cover residence only; spouses cannot work automatically and must obtain their own Ministry of Labour work permit and employer sponsorship under Law No. 12/2010.",
  },
  Afghanistan: {
    headline: "Vietnamese passports need a pre-arranged visa (~$80–$133, 30 days) with no Hanoi embassy, no Apostille, no remote or PR track, and Level 4 Do Not Travel advisories.",
    routeNotes: {
      sponsored: "Requires prior MoFA Kabul clearance for a Work/Entry Visa followed by an annual MoLSA Work Permit (ages 18–65); de facto governance and security advisories severely restrict civilian hiring.",
      unsponsored: "No overseas job-seeker visa exists; founders register an ACBR company (typically AFN 1,000,000 declared capital, ~$14,919 USD) for renewable Business Visas that do not lead to PR.",
    },
    settlementNote: "The 2015 Foreigners Travel and Residence Law provides only renewable temporary stays with no open civilian PR program. The 2000 Citizenship Law sets a 5-year residence rule (Art. 15) with Islamic-tenet conditions, bars dual citizenship (Art. 7), and lacks verified naturalization practice under de facto rule.",
    spouseNote: "MoLSA work permits and MoFA clearances apply strictly to individual sponsored workers; dependent accompaniment is exceptional and grants no local work authorization without separate sponsorship.",
  },
  Yemen: {
    headline: "Vietnamese passports need an advance visa ($50–$65 consular or agency-arranged Socotra permit) and consular legalization; Level 4 conflict splits Aden and Sana’a rules, with no remote, post-study, or working holiday routes and dual citizenship disallowed.",
    routeNotes: {
      sponsored: "Employers must secure a Ministry of Social Affairs and Labour work permit (Tasreeh Amal) under Labour Code Law 5/1995 (10% foreign-staff cap and local-availability test) plus IPNA security clearance and a 1-year renewable Iqamah (up to 3 years in oil or banking), though missions heavily restrict issuance amid ongoing conflict.",
      unsponsored: "No job-seeker or passive Golden Visa exists; Investment Law 15/2010 (and Sana’a Law 3/2025) allows 100% foreign ownership outside restricted sectors (trade, banking, oil, mining) with GIA-facilitated 1–3 year project residence, though split governance and Level 4 instability severely limit viability.",
    },
    settlementNote: "Ordinary work permits do not convert to PR; under Law 47/1991, 5-year Ordinary and most 10-year Special Residence tiers applied to pre-1991 residents, leaving only discretionary Ministerial Special Residence for notable contributors (no language test). Law 6/1990 sets 10-year naturalization (5 years for Yemeni origin/experts; 4 years’ marriage for foreign wives of citizens) with Arabic proficiency and requires renouncing prior nationality.",
    spouseNote: "Dependent family residence under Law 47/1991 covers stay only (up to 5 years renewable for foreign wives of Yemeni citizens under Art. 13 of Decree 4/1994); accompanying spouses must obtain their own employer-sponsored MOSAL work permit to work legally.",
  },
  Sudan: {
    headline: "Vietnamese passports need a pre-approved Embassy visa (~$154), consular legalisation (non-Apostille), and face severe war disruption; employer or $250k investor permits renew temporarily with 10-year citizenship.",
    routeNotes: {
      sponsored: "Under the Employment of Non-Sudanese Act 2001, employers must pass a local labor-market test for a Ministry of Labour work permit and Ministry of Interior clearance (plus HAC approval for NGOs); ongoing war severely disrupts issuance.",
      unsponsored: "No job-seeker or passive visa exists; under the Investment Encouragement Act 2021 (Arts. 21–22), foreign investors depositing at least USD 250,000 for an approved project get project-duration residence permits.",
    },
    settlementNote: "Sudan offers no automatic work-to-PR ladder, so foreign residents renew temporary permits. Under the Sudanese Nationality Act 1994 (as amended 2011), naturalization requires 10 continuous legal years (2 years for a foreign woman married to a Sudanese man) with no formal CEFR exam, and dual nationality is allowed except with South Sudan.",
    spouseNote: "A dependent family residence permit authorizes stay only; accompanying spouses must secure their own Ministry of Labour work permit under local labor-market rules to take formal employment.",
  },
  'South Sudan': {
    headline: "No digital nomad visa, standalone PR, or working holiday; employer work permits face 80% local quotas and high fees amid 2026 Level 4 security warnings.",
    routeNotes: {
      sponsored: "Under Labour Act 2017 s.46, employers apply via workpermit.eservices.gov.ss ($100 form plus $500–$4,000/yr by skill tier) after proving local unavailability and meeting South Sudan’s 80% national-staff rule.",
      unsponsored: "No job-seeker visa exists; registered investors under the Investment Promotion Act 2009 (via OSSIC) or Individual freelancers on workpermit.eservices.gov.ss still require Ministry of Labour work permits.",
    },
    settlementNote: "The Passports and Immigration Act 2011 offers no standalone PR—only renewable 1-year Temporary, 2-year Ordinary, or 5-year Special Residence Permits. Naturalization under Nationality Act 2011 takes 10 continuous years (5 via marriage), has no statutory language exam, and allows dual citizenship.",
    spouseNote: "Passports and Immigration Act 2011 s.23 extends residence permits to spouses and dependents, but Labour Act 2017 s.46(3) still requires a separate employer-sponsored Ministry of Labour work permit to work locally.",
  },
  Somalia: {
    headline: "Vietnamese passports need Somalia’s $64 federal eTAS (while Somaliland separately charges $60 on arrival), consular legalisation (non-Apostille), and face Level 4 advisories, with no remote, post-study, or working holiday routes.",
    routeNotes: {
      sponsored: "Employers must obtain a MoLSA Work Permit ($320 for 3 months, $490 for 6 months, or $780 for 12 months) before work begins plus an ICA Permit of Stay (passport ≥1 year, approved contract, security guarantee); Level 4 security risks and federal/Somaliland splits heavily limit civilian roles.",
      unsponsored: "No job-seeker or passive visa exists; foreign investors register with the Ministry of Commerce and SOMINVEST for an ICA Investor Permit of Stay (plus a MoLSA Work Permit if actively managing operations), though security and split governance constrain viability.",
    },
    settlementNote: "ICA administers temporary and discretionary permanent residence under Law No. 6/2023, but ordinary work permits have no automatic statutory PR ladder or CEFR test. Citizenship Law No. 28/1962 sets 7 years for naturalization (2 years for a child of a Somali mother); Provisional Constitution Art. 8(3) protects dual citizenship for Somali citizens, while unrepealed 1962 Art. 4(c) still textually asks naturalization applicants to renounce prior nationality.",
    spouseNote: "Dependent stay permits authorize residence only and grant no automatic work rights; accompanying spouses must secure their own employer-sponsored MoLSA work permit and ICA authorization to work locally.",
  },
  Chad: {
    headline: "Vietnamese passports must use the mandatory evisa.td portal (~$150, Yellow Fever proof) and consular legalization; Chad has no remote, post-study, or standalone PR track, takes 15 years for citizenship (dual nationality allowed), and carries 2026 Level 4 security warnings.",
    routeNotes: {
      sponsored: "Under Labour Code Law 038/PR/96 and Decree 0128/2024, employers must secure prior ONAPE employment authorization and a visaed contract (1/12 annual salary fee) before work starts, paired with an ANATS 1-year renewable Carte de résident; Level 4 security risks sharply limit formal hiring.",
      unsponsored: "No job-seeker or passive visa exists; under Investment Charter Law 006/PR/2008 and OHADA rules, foreigners can register a 100%-owned SARL via ANIE’s Guichet Unique (100,000 XAF minimum capital, ~$163) to seek a 1-year renewable Carte de résident, subject to strict vetting.",
    },
    settlementNote: "Decree 0128/PR/PM/MSPI/2024 Art. 48 provides 1-year renewable residence permits for stays over 90 days with no standalone PR tier. Under Nationality Ordinance 33/PG-INT (1962), naturalization requires 15 years of habitual residence (or a marriage declaration option with a 1-year government opposition window) with no statutory language test, and dual citizenship is allowed (subject to Art. 7 domicile rules).",
    spouseNote: "Accompanying spouses of foreign workers hold dependent stay only and must obtain their own employer-sponsored ONAPE work authorization and visaed contract to work legally; legal spouses of Chadian citizens receive a special stay regime under Decree 0128/2024 Art. 48.",
  },
  Mali: {
    headline: "VN needs a pre-approved visa, Yellow Fever proof, and consular legalization; no remote or WHV route, 5-year resident card, 10-year citizenship, dual nationality allowed, severe 2026 travel warnings.",
    routeNotes: {
      sponsored: "Under Law No. 2017-021 (Art. L.26), employers must clear a local labor-market check and obtain Direction Nationale du Travail contract approval plus a Permis de travail (up to 2 years initially), paired with a 5-year Carte de résident.",
      unsponsored: "No job-seeker or passive-income visa exists; foreigners can incorporate a SARL or SAS via API-Mali with no statutory SARL capital floor (5,000 XOF min per share), though residence still requires immigration approval.",
    },
    settlementNote: "Law No. 04-058 (Art. 16) provides a 5-year renewable Carte de résident with no language test, voided after >6 continuous months abroad. Naturalization under Law No. 2011-087 takes 10 years (1-year opposition window via marriage), requires community integration, and permits dual citizenship.",
    spouseNote: "Dependent spouses receive stay authorization under Law No. 04-058, but salaried local work requires their own DNT-approved employment contract and Permis de travail under Art. L.26.",
  },
  Niger: {
    headline: "Vietnamese passports need a pre-arrival embassy visa (€70–€100 or $155), yellow fever card, and consular legalisation; no remote, post-study, or PR card exists amid 2026 AES/Level 4 security warnings.",
    routeNotes: {
      sponsored: "Under Niger’s Labour Code (Law No. 2012-45 Art. 48 & Decree No. 2017-682), employers must secure prior Ministry of Labour approval and an ANPE contract visa before entry (capped at 2 years, renewable once for 4 years total with a local-succession plan) before obtaining a permis de séjour.",
      unsponsored: "No job-seeker or passive residency visa exists; foreign founders can register a 100%-owned OHADA SARL/SARLU via Maison de l’Entreprise (free capital floor, 5,000 XOF min share, ~17,500 XOF base filing fee, valid visa required) or seek Investment Code (ANPIPS) incentives, then apply for a permis de séjour.",
    },
    settlementNote: "Ordinance No. 2025-02 (13 Jan 2025) and Decree No. 2025-739 (26 Dec 2025) require foreigners staying over 3 months to hold a renewable permis de séjour or carte de résident, with no statutory PR card. Under Ordinance No. 84-33 and Law No. 2014-60, discretionary naturalization takes 10 years (3 years via marriage to a Nigerien citizen) with no statutory CEFR test and allows dual nationality (subject to 2024 provisional security-revocation ordinances).",
    spouseNote: "Dependent spouses are declared for a family permis de séjour covering residence only; under Labour Code Art. 48 and Decree No. 87-076 Art. 13, spouses must obtain their own employer-sponsored, ANPE-visaed written employment contract to work locally.",
  },
  'Central African Republic': {
    headline: "Vietnamese citizens need a pre-arrival embassy visa and mandatory Yellow Fever shot; no Digital Nomad or standalone PR tier exists, naturalization takes 5 years (no dual citizenship), and 2026 Do Not Travel warnings apply.",
    routeNotes: {
      sponsored: "Loi n° 09.004 requires a local employer contract endorsed by the Ministry of Labor/ACFPE, prior Bangui Foreign Ministry clearance for a long-stay visa, and a renewable 1–2 year carte de séjour.",
      unsponsored: "No job-seeker or passive visa exists; foreign founders can register an OHADA company via GUFE and seek a carte de séjour plus Ministry of Commerce carte de commerçant.",
    },
    settlementNote: "CAR issues renewable 1–2 year cartes de séjour without a general standalone PR permit for third-country nationals (10-year cards after 3 years apply only bilaterally with France). Naturalization requires 5 years of habitual residence by presidential decree (restored in 1984), and Art. 10 of the 2023 Constitution bars dual citizenship.",
    spouseNote: "Accompanying spouses can hold a dependent carte de séjour for residence, but taking local paid employment requires a separate employer-sponsored contract endorsed by the Ministry of Labor.",
  },
  Eritrea: {
    headline: "No Digital Nomad, post-study work, or Working Holiday routes, and no statutory permanent residence; naturalization takes 20 years (3 via marriage) with prior nationality renounced and no Apostille.",
    routeNotes: {
      sponsored: "Under Labour Proclamation No. 118/2001 (Art. 8) and Legal Notice No. 80/2003, non-nationals require an employer-sponsored Ministry of Labour and Human Welfare work permit plus annual registration under Proclamation No. 127/2002; approvals are tightly restricted to unavailable skills (mainly mining, aid, or technical roles) and online procedures are sparse.",
      unsponsored: "Investment Proclamation No. 59/1994 and Legal Notice No. 80/2003 cover foreign investors and private undertakings registered under Proclamation No. 127/2002, though state and PFDJ dominance, strict FX controls, and case-by-case vetting limit independent entry; no points-based or job-seeker visa exists.",
    },
    settlementNote: "Proclamation No. 24/1992 issues renewable residence permits (requiring annual registration under Proclamation No. 127/2002) with no statutory permanent residence track. Under Nationality Proclamation No. 21/1992, naturalization requires 20 years of domicile (3 years if married to and cohabiting in Eritrea with an Eritrean citizen), speaking an Eritrean language, and renouncing prior citizenship; dual nationality is not allowed.",
    spouseNote: "Under Proclamation No. 24/1992 (Art. 15), a residence permit may extend to a spouse and dependents for stay only; taking paid employment requires an independent employer-sponsored work permit under Legal Notice No. 80/2003.",
  },
  'North Korea': {
    headline: "Ordinary VN passports cannot travel independently (2025–2026 general tourism remains largely closed outside Russian groups); no Apostille, remote, post-study, or PR path exists, and only state-sponsored visas apply.",
    routeNotes: {
      sponsored: "Foreign staff in diplomatic missions, UN/NGOs, or approved Foreign-Invested Enterprises and Rason SEZ projects require prior state sponsorship, MFA visa clearance, and local security registration; UN sanctions and border controls strictly limit issuance, with no PR accrual.",
    },
    settlementNote: "DPRK’s Immigration Law and stay rules offer only temporary Stay or Residence Certificates tied to an assignment with no civilian PR card; under Nationality Law Art. 6, foreign naturalization requires a discretionary Presidium of the Supreme People’s Assembly petition with no statutory years or language exam, and dual nationality is restricted.",
    spouseNote: "Dependent accompaniment is tightly limited to diplomatic, UN, or exceptional state-approved enterprise postings; accompanying spouses receive stay-only status and have no automatic right to enter the domestic labor market.",
  },
  Palestine: {
    headline: "Israel/COGAT controls external borders with no independent Palestinian visa regime; Vietnamese passports need an advance Israeli B/2 visa (105 NIS) plus COGAT clearance, no PR or remote route exists, and 2026 Do Not Travel warnings apply.",
    routeNotes: {
      sponsored: "Working in the West Bank requires both a PA Ministry of Labour permit under Labour Law No. 7/2000 and advance Israeli COGAT authorization (usually filed 45+ days ahead, with duration caps and guarantees up to NIS 70,000), while Gaza remains effectively closed outside vetted humanitarian missions; none accrue PR.",
    },
    settlementNote: "Palestine has no independent PR or foreign naturalization track: Oslo II Art. 28 leaves Population Registry changes subject to Israeli/COGAT approval, no sovereign citizenship law is operationalized under Basic Law Art. 7, and Palestine is outside the Apostille Convention.",
    spouseNote: "Dependent stay does not grant automatic open work rights; under COGAT’s West Bank foreigner procedure, spouses of workers or local residents need separate work authorization or approved family-unification/accompanying-relative status.",
  },
  'Vatican City': {
    headline: "No separate Vatican tourist visa (Italian Schengen Type C rules apply); no commercial work, nomad, WHV, or civilian PR track, and non-Apostille.",
    routeNotes: {
      sponsored: "There is no general commercial work permit; employment is limited to Holy See or Governorate appointments under staff regulations, with residence strictly tied to office under Law CXXXI/2011.",
    },
    settlementNote: "Law CXXXI/2011 offers no civilian permanent residence or years-based naturalization; functional citizenship and authorized residence depend on office or service, allow keeping original nationality, and lapse once service ends.",
    spouseNote: "Under Law CXXXI/2011 (Arts. 1–2), spouses and minor children may be authorized to reside with a citizen or resident, but dependent stay grants zero general work rights without a separate Holy See or Italian appointment.",
  },
};
