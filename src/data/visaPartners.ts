// Working-holiday partner matrices (passport-aware mobility scoring).
//
// One entry per destination country that actually operates a working-holiday
// scheme, sourced from official immigration pages (the same bar as the
// practical-factors pass). Countries checked but with no verifiable scheme
// are deliberately absent — absence means unknown, and scoring must degrade
// to the generic status-based path instead of excluding anyone.
//
// `partners` lists passport country names that match the internal catalog
// naming (same keys as COUNTRY_DATABASE / GLOBAL_COUNTRY_METADATA) so the quiz
// dropdown and localized names work without mapping layers. Only mark a scheme
// `official-complete` when an official page enumerates every partner
// nationality — that flag is what licenses a "closed to your passport" verdict.
// A wrong exclusion is the worst failure mode in this dataset.

/** TEMPORARY product switch: hides the passport/age/income quiz questions and
 *  disables the personalized visa gates (passport/age exclusions, income
 *  floors, nomad-career demotion) until the feature ships. Flip to `true` to
 *  re-enable; see docs/plan-passport-visa-scoring.md. Gating scoring too (not
 *  just the questions) keeps stale saved answers from silently personalizing
 *  results while the questions are hidden. */
export const VISA_PERSONALIZATION_ENABLED = true;

export interface WorkingHolidayScheme {
  /** Passport countries with an agreement, only for official-complete lists. */
  partners?: string[];
  listStatus: 'official-complete' | 'unknown';
  /** Age band applied to ALL partners uniformly. Omitted when the band varies
   *  by nationality (common: 18–30 with 18–35 extensions for some passports) —
   *  a per-partner band cannot be scored without per-passport data. */
  ageMin?: number;
  ageMax?: number;
  sources: string[];
  verifiedAt: string;
}

export const WORKING_HOLIDAY_SCHEMES: Record<string, WorkingHolidayScheme> = {
  'Andorra': {
    partners: ['Canada', 'Germany', 'Iceland', 'Ireland', 'South Korea', 'United Kingdom'],
    listStatus: 'official-complete',
    sources: ['https://www.govern.ad/en/ministries-and-secretaries-of-state/ministry-of-foreign-affairs/citizen-information/programmes-for-youth/mobility-programme-for-a-joves-work-holiday/foreigners-wishing-to-participate-in-the-work-holiday-programme-in-andorra'],
    verifiedAt: '2026-12-03',
  },
  'Argentina': {
    partners: ['Australia', 'Denmark', 'France', 'Germany', 'Ireland', 'Netherlands', 'New Zealand', 'Poland', 'Portugal', 'South Korea', 'Sweden'],
    listStatus: 'official-complete',
    sources: ['http://cancilleria.gob.ar/en/service/services/work-holiday-programme'],
    verifiedAt: '2026-12-03',
  },
  'Armenia': {
    listStatus: 'unknown',
    sources: ['https://www.mfa.am/en/visa/'],
    verifiedAt: '2026-12-03',
  },
  'Australia': {
    // Union of subclass 417 (18 partners) and subclass 462 (31 partners; Hong Kong
    // from 417 is omitted because it is not a catalog country). Vietnam, China,
    // India, Indonesia, and the Philippines participate via 462 pre-application ballot.
    partners: ['Argentina', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Cyprus', 'Czech Republic', 'Denmark', 'Ecuador', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'India', 'Indonesia', 'Ireland', 'Israel', 'Italy', 'Japan', 'Luxembourg', 'Malaysia', 'Malta', 'Mongolia', 'Netherlands', 'Norway', 'Papua New Guinea', 'Peru', 'Philippines', 'Poland', 'Portugal', 'San Marino', 'Singapore', 'Slovakia', 'Slovenia', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Taiwan', 'Thailand', 'Turkey', 'United Kingdom', 'United States', 'Uruguay', 'Vietnam'],
    listStatus: 'official-complete',
    sources: ['https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-417/first-working-holiday-417', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-and-holiday-462/first-work-and-holiday-462', 'https://immi.homeaffairs.gov.au/what-we-do/whm-program/'],
    verifiedAt: '2026-12-25',
  },
  'Austria': {
    partners: ['Argentina', 'Australia', 'Canada', 'Chile', 'India', 'Israel', 'Japan', 'New Zealand', 'South Korea', 'Taiwan', 'United States'],
    listStatus: 'official-complete',
    sources: ['https://www.bmeia.gv.at/en/travel-stay/entrance-and-residence-in-austria/working-holiday-programmes', 'https://www.bmeia.gv.at/en/austrian-embassy-ottawa/travel-information-on-austria/working-holiday-programme/'],
    verifiedAt: '2026-12-03',
  },
  'Azerbaijan': {
    listStatus: 'unknown',
    sources: ['https://www.migration.gov.az/en/useful/8'],
    verifiedAt: '2026-12-03',
  },
  'Belgium': {
    partners: ['Australia', 'Canada', 'New Zealand', 'South Korea', 'Taiwan'],
    listStatus: 'official-complete',
    sources: ['https://employment.belgium.be/en/themes/international/foreign-workers/employment-foreign-workers-special-residence-situation', 'https://canada.diplomatie.belgium.be/en/working-holiday-program-belgium'],
    verifiedAt: '2026-12-03',
  },
  'Brazil': {
    listStatus: 'unknown',
    sources: ['https://concordia.itamaraty.gov.br/detalhamento-acordo/13079', 'https://www.legislation.gov.au/F2026L00883/asmade', 'https://www.legislation.gov.au/F2026L01612/asmade'],
    verifiedAt: '2026-12-03',
  },
  'Canada': {
    partners: ['Andorra', 'Australia', 'Austria', 'Belgium', 'Chile', 'Costa Rica', 'Croatia', 'Czech Republic', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Iceland', 'Ireland', 'Italy', 'Japan', 'Latvia', 'Lithuania', 'Luxembourg', 'Netherlands', 'New Zealand', 'Norway', 'Poland', 'Portugal', 'San Marino', 'Slovakia', 'Slovenia', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Taiwan', 'United Kingdom'],
    listStatus: 'official-complete',
    sources: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec/eligibility/eligibility-by-country.html', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec.html'],
    verifiedAt: '2026-12-03',
  },
  'Chile': {
    partners: ['Australia', 'Austria', 'Canada', 'Colombia', 'Czech Republic', 'Denmark', 'France', 'Germany', 'Hungary', 'Iceland', 'Ireland', 'Japan', 'Luxembourg', 'Mexico', 'New Zealand', 'Peru', 'Poland', 'Portugal', 'South Korea', 'Sweden', 'Switzerland'],
    listStatus: 'official-complete',
    sources: ['https://serviciomigraciones.cl/residencia-temporal/subcategorias/acuerdos-internacionales/'],
    verifiedAt: '2026-12-03',
  },
  'Croatia': {
    listStatus: 'unknown',
    sources: ['https://mup.gov.hr/aliens-281621/stay-and-work/temporary-stay-of-third-country-nationals/281661', 'https://mup.gov.hr/aliens-281621/281621'],
    verifiedAt: '2026-12-03',
  },
  'Czech Republic': {
    partners: ['Australia', 'Canada', 'Chile', 'Israel', 'Japan', 'New Zealand', 'Peru', 'South Korea', 'Taiwan'],
    listStatus: 'official-complete',
    sources: ['https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-visa/visa-for-a-stay-longer-than-90-days-for-the-purpose-of-a-working-holiday/'],
    verifiedAt: '2026-12-03',
  },
  'Denmark': {
    partners: ['Argentina', 'Australia', 'Canada', 'Chile', 'Japan', 'New Zealand', 'South Korea'],
    listStatus: 'official-complete',
    sources: ['https://www.nyidanmark.dk/en-GB/You-want-to-apply/Working-Holiday', 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Working-Holiday/Working-Holiday', 'https://www.nyidanmark.dk/en-GB/News-Front-Page/2026/09/Working-holiday---Chile-og-Argentina'],
    verifiedAt: '2026-12-03',
  },
  'Dominican Republic': {
    listStatus: 'unknown',
    sources: ['https://migracion.gob.do/en/servicio/labor-temporary-residence-rt-3'],
    verifiedAt: '2026-12-03',
  },
  'Estonia': {
    listStatus: 'unknown',
    sources: ['https://vm.ee/en/news/youth-mobility-agreement-between-estonia-and-canada-enter-force', 'https://www.politsei.ee/en'],
    verifiedAt: '2026-12-03',
  },
  'Finland': {
    partners: ['Australia', 'Canada', 'Japan', 'New Zealand'],
    listStatus: 'official-complete',
    sources: ['https://www.suomi.fi/services/residence-permit-application-for-working-holiday-finnish-immigration-service/19da6250-8f7b-4a09-8d95-df67c6e3151f'],
    verifiedAt: '2026-12-03',
  },
  'France': {
    // 'Hong Kong' is a France-Visas partner but not a catalog country; scoring
    // only consumes catalog names, so it is intentionally omitted here.
    partners: ['Argentina', 'Australia', 'Brazil', 'Canada', 'Chile', 'Colombia', 'Ecuador', 'Japan', 'Mexico', 'New Zealand', 'Peru', 'Russia', 'South Korea', 'Taiwan', 'Uruguay'],
    listStatus: 'official-complete',
    sources: ['https://www.france-visas.gouv.fr/en/web/france-visas/jeunes-voyageurs'],
    verifiedAt: '2026-12-03',
  },
  'Germany': {
    partners: ['Argentina', 'Australia', 'Brazil', 'Chile', 'Israel', 'Japan', 'New Zealand', 'South Korea', 'Taiwan', 'Uruguay'],
    listStatus: 'official-complete',
    sources: ['https://www.auswaertiges-amt.de/en/visa-service/buergerservice/faq/06-workingholiday/606672'],
    verifiedAt: '2026-12-03',
  },
  'Greece': {
    partners: ['Australia'],
    listStatus: 'official-complete',
    sources: ['https://minscfa.gov.gr/en/demographic-policy/youth/work-and-holiday-visa/', 'https://minscfa.gov.gr/en/demographic-policy/youth/'],
    verifiedAt: '2026-12-03',
  },
  'Hungary': {
    partners: ['Argentina', 'Australia', 'Chile', 'Colombia', 'Ecuador', 'Japan', 'New Zealand', 'South Korea', 'Taiwan'],
    listStatus: 'official-complete',
    sources: ['https://oif.gov.hu/en/list-of-agreements-concluded-on-working-holiday-scheme', 'https://hongkong.mfa.gov.hu/en/working-holiday-whs-visas'],
    verifiedAt: '2026-12-03',
  },
  'Iceland': {
    partners: ['Andorra', 'Canada', 'Chile', 'Japan', 'United Kingdom'],
    listStatus: 'official-complete',
    sources: ['https://island.is/en/permit-for-working-holiday', 'https://island.is/en/apply-for-a-work-permit'],
    verifiedAt: '2026-12-03',
  },
  'Ireland': {
    partners: ['Andorra', 'Argentina', 'Australia', 'Canada', 'Chile', 'Japan', 'New Zealand', 'South Korea', 'Taiwan', 'United States'],
    listStatus: 'official-complete',
    sources: ['https://www.ireland.ie/en/dfa/visas-for-ireland/working-holiday-authorisation/'],
    verifiedAt: '2026-12-03',
  },
  'Israel': {
    listStatus: 'unknown',
    sources: ['https://embassies.gov.il/australia/en/services/foreign-citizens/application-working-holiday-visa-israel', 'https://immi.homeaffairs.gov.au/what-we-do/whm-program/working-holidays-for-australians/work-and-holidays'],
    verifiedAt: '2026-12-03',
  },
  'Italy': {
    listStatus: 'unknown',
    sources: ['https://vistoperitalia.esteri.it/infovisto?code=23_0_D', 'https://constoronto.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/visti-nazionali/vacanze-lavoro/'],
    verifiedAt: '2026-12-03',
  },
  'Japan': {
    partners: ['Argentina', 'Australia', 'Austria', 'Brazil', 'Canada', 'Chile', 'Czech Republic', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Hungary', 'Iceland', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands', 'New Zealand', 'Norway', 'Panama', 'Poland', 'Portugal', 'Slovakia', 'South Korea', 'Spain', 'Sweden', 'Taiwan', 'United Kingdom', 'Uruguay'],
    listStatus: 'official-complete',
    // MOFA states one band for every partner: 18–30 inclusive at application.
    ageMin: 18,
    ageMax: 30,
    sources: ['https://www.mofa.go.jp/j_info/visit/w_holiday/index.html'],
    verifiedAt: '2026-12-03',
  },
  'Latvia': {
    listStatus: 'unknown',
    sources: ['https://www.pmlp.gov.lv/en/information-young-citizens-japan', 'https://www.pmlp.gov.lv/en/information-new-citizens-republic-korea', 'https://www.pmlp.gov.lv/en/information-new-citizens-canada-and-new-zealand'],
    verifiedAt: '2026-12-03',
  },
  'Lithuania': {
    listStatus: 'unknown',
    sources: ['https://ca.mfa.lt/dvisalis-bendradarbiavimas/studijos-lietuvoje/lietuvos-kanados-jaunimo-mainu-programa/59', 'https://socmin.lrv.lt/lt/veiklos-sritys/tarptautinis-bendradarbiavimas-ir-es/tarptautines-sutartys/naujoji-zelandija/', 'https://www.lt.emb-japan.go.jp/itpr_lt/visa_workingholiday.html'],
    verifiedAt: '2026-12-03',
  },
  'Luxembourg': {
    partners: ['Australia', 'Canada', 'Chile', 'Japan', 'New Zealand', 'South Korea', 'Taiwan'],
    listStatus: 'official-complete',
    sources: ['https://guichet.public.lu/en/citoyens/loisirs/tourisme/voyages/work-and-travel.html', 'https://mae.gouvernement.lu/en/services-aux-citoyens/work-travel.html'],
    verifiedAt: '2026-12-03',
  },
  'Malaysia': {
    partners: ['Australia'],
    listStatus: 'official-complete',
    sources: ['https://www.imi.gov.my/index.php/en/main-services/special-programme/'],
    verifiedAt: '2026-12-03',
  },
  'Malta': {
    partners: ['Andorra', 'Australia', 'Japan', 'New Zealand'],
    listStatus: 'official-complete',
    sources: ['https://identita.gov.mt/central-visa-unit-sec-page-working-holiday-visa/', 'https://identita.gov.mt/central-visa-unit-working-holiday-visa-new-zealand/', 'https://identita.gov.mt/central-visa-unit-working-holiday-visa-australia/'],
    verifiedAt: '2026-12-03',
  },
  'Mexico': {
    listStatus: 'unknown',
    sources: ['https://embamex.sre.gob.mx/nuevazelandia/programavacacionestrabajo', 'https://www.immigration.govt.nz/visas/mexico-working-holiday-visa/'],
    verifiedAt: '2026-12-03',
  },
  'Mongolia': {
    listStatus: 'unknown',
    sources: ['https://canberra.embassy.mn/page/804', 'https://immigration.gov.mn/en/vizijn-zvshrl/', 'https://montsame.mn/en/article/mpost-293700'],
    verifiedAt: '2026-12-03',
  },
  'Netherlands': {
    partners: ['Argentina', 'Australia', 'Canada', 'Japan', 'New Zealand', 'South Korea', 'Taiwan', 'Uruguay'],
    listStatus: 'official-complete',
    sources: ['https://www.netherlandsworldwide.nl/visa-the-netherlands/whp', 'https://ind.nl/en/residence-permits/au-pair-and-exchange/working-holiday-residence-permit'],
    verifiedAt: '2026-12-03',
  },
  'New Zealand': {
    partners: ['Argentina', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Croatia', 'Czech Republic', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Hungary', 'Ireland', 'Israel', 'Italy', 'Japan', 'Latvia', 'Lithuania', 'Luxembourg', 'Malaysia', 'Malta', 'Mexico', 'Netherlands', 'Norway', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Singapore', 'Slovakia', 'Slovenia', 'South Korea', 'Spain', 'Sweden', 'Taiwan', 'Thailand', 'Turkey', 'United Kingdom', 'United States', 'Uruguay', 'Vietnam'],
    listStatus: 'official-complete',
    sources: ['https://www.immigration.govt.nz/work/working-holiday-visas/who-can-apply-for-a-working-holiday-visa/'],
    verifiedAt: '2026-12-03',
  },
  'Norway': {
    partners: ['Andorra', 'Argentina', 'Australia', 'Canada', 'Japan', 'New Zealand'],
    listStatus: 'official-complete',
    sources: ['https://www.udi.no/en/want-to-apply/work-immigration/exchange-programmes-culture-and-organisational-work/'],
    verifiedAt: '2026-12-03',
  },
  'Peru': {
    listStatus: 'unknown',
    sources: ['https://www.gob.pe/114423-solicitar-visa-por-acuerdo-de-programa-vacaciones-y-trabajo-peru-francia', 'https://www.gob.pe/institucion/rree/noticias/1347004-peruanos-ya-pueden-aplicar-al-programa-de-vacaciones-y-trabajo-con-republica-checa', 'https://www.gob.pe/37306-carta-de-presentacion-del-ministerio-de-relaciones-exteriores-programa-vacaciones-y-trabajo-peru-australia'],
    verifiedAt: '2026-12-03',
  },
  'Philippines': {
    listStatus: 'unknown',
    sources: ['https://philippines.embassy.gov.au/mnla/WorkHolidayVisa_301126.html', 'https://www.legislation.gov.au/F2026L00883/asmade', 'https://www.legislation.gov.au/F2026L01612/asmade'],
    verifiedAt: '2026-12-03',
  },
  'Poland': {
    partners: ['Argentina', 'Australia', 'Chile', 'Japan', 'New Zealand', 'Peru', 'South Korea', 'Taiwan'],
    listStatus: 'official-complete',
    sources: ['https://www.gov.pl/web/family/working-holiday-agreements'],
    verifiedAt: '2026-12-03',
  },
  'Portugal': {
    partners: ['Argentina', 'Australia', 'Canada', 'Chile', 'Japan', 'New Zealand', 'Peru', 'South Korea', 'United States', 'Uruguay'],
    listStatus: 'official-complete',
    sources: ['https://vistos.mne.gov.pt/en/national-visas/general-information/youth-mobility', 'https://vistos.mne.gov.pt/en/national-visas/necessary-documentation/youth-mobility'],
    verifiedAt: '2026-12-03',
  },
  'Romania': {
    listStatus: 'unknown',
    sources: ['https://whic.mofa.go.kr/contents.do?contentsNo=38&menuNo=90', 'https://mae.ro/en/node/20910'],
    verifiedAt: '2026-12-03',
  },
  'San Marino': {
    listStatus: 'unknown',
    sources: ['https://www.gov.sm/pub1/GovSM/Situazioni-di-vita/Ottenere-il-permesso-di-soggiorno.html', 'https://immi.homeaffairs.gov.au/what-we-do/whm-program/working-holidays-for-australians/work-and-holidays'],
    verifiedAt: '2026-12-03',
  },
  'Slovakia': {
    partners: ['Argentina', 'Australia', 'Canada', 'Japan', 'New Zealand', 'Taiwan'],
    listStatus: 'official-complete',
    sources: ['https://employment.gov.sk/sk/ministerstvo/medzinarodna-spolupraca/europska-unia/zmluvy-mobilite-mladych', 'https://www.mzv.sk/en/web/gksydney-en/services/working-holiday-visa-in-slovakia', 'https://www.mzv.sk/en/web/ottawa-en/discover-slovakia/youth-mobility-program'],
    verifiedAt: '2026-12-03',
  },
  'Slovenia': {
    partners: ['Argentina', 'Australia', 'Canada', 'New Zealand'],
    listStatus: 'official-complete',
    sources: ['https://cancilleria.gob.ar/es/servicios/programas-de-vacaciones-y-trabajo/extranjeros', 'https://immi.homeaffairs.gov.au/what-we-do/whm-program/working-holidays-for-australians/work-and-holidays', 'https://www.immigration.govt.nz/visas/slovenia-working-holiday-visa'],
    verifiedAt: '2026-12-03',
  },
  'South Korea': {
    partners: ['Andorra', 'Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'Czech Republic', 'Denmark', 'Finland', 'France', 'Germany', 'Hungary', 'Ireland', 'Israel', 'Italy', 'Japan', 'Latvia', 'Luxembourg', 'Netherlands', 'New Zealand', 'Poland', 'Portugal', 'Spain', 'Sweden', 'Taiwan', 'United Kingdom', 'United States'],
    listStatus: 'official-complete',
    sources: ['https://whic.mofa.go.kr/contents.do?contentsNo=38'],
    verifiedAt: '2026-12-03',
  },
  'Spain': {
    partners: ['Argentina', 'Australia', 'Canada', 'Japan', 'New Zealand'],
    listStatus: 'official-complete',
    sources: ['https://www.exteriores.gob.es/es/ServiciosAlCiudadano/TratadosInternacionales/Documents/GUIA%20TRATADOS%20CON%20ESTADOS.pdf', 'https://www.exteriores.gob.es/Consulados/melbourne/en/ServiciosConsulares/Paginas/Consular/Working-Holiday-visa.aspx'],
    verifiedAt: '2026-12-03',
  },
  'Sweden': {
    partners: ['Australia', 'Canada', 'Japan', 'New Zealand', 'South Korea'],
    listStatus: 'official-complete',
    sources: ['https://www.migrationsverket.se/en/you-want-to-apply/work/temporary-work-in-sweden/working-holiday-visa-for-young-people.html'],
    verifiedAt: '2026-12-03',
  },
  'Taiwan': {
    partners: ['Australia', 'Austria', 'Belgium', 'Canada', 'Czech Republic', 'France', 'Germany', 'Hungary', 'Ireland', 'Israel', 'Japan', 'Luxembourg', 'Netherlands', 'New Zealand', 'Poland', 'Slovakia', 'South Korea', 'United Kingdom'],
    listStatus: 'official-complete',
    sources: ['https://youthtaiwan.mofa.gov.tw/WorkingholidayEN/cp.aspx?n=6426'],
    verifiedAt: '2026-12-03',
  },
  'Turkey': {
    listStatus: 'unknown',
    sources: ['https://www.legislation.gov.au/F2026L00883/asmade', 'https://www.legislation.gov.au/F2026L01612/asmade'],
    verifiedAt: '2026-12-03',
  },
  'United Kingdom': {
    partners: ['Andorra', 'Australia', 'Canada', 'Iceland', 'Japan', 'Monaco', 'New Zealand', 'San Marino', 'South Korea', 'Taiwan', 'Uruguay'],
    listStatus: 'official-complete',
    sources: ['https://www.gov.uk/youth-mobility/eligibility'],
    verifiedAt: '2026-12-03',
  },
  'Uruguay': {
    partners: ['Australia', 'France', 'Germany', 'Japan', 'Netherlands', 'New Zealand', 'Portugal', 'United Kingdom'],
    listStatus: 'official-complete',
    sources: ['https://www.gub.uy/tramites/vacaciones-trabajo-working-holiday-vacaciones-trabajo-working-holiday-ciudadanos-extranjeros'],
    verifiedAt: '2026-12-03',
  },
};

/** Passport options for the quiz dropdown: the union of partner names across
 *  all officially enumerated schemes. Empty until the matrix pass fills in. */
export function getPassportOptions(): string[] {
  const names = new Set<string>();
  for (const scheme of Object.values(WORKING_HOLIDAY_SCHEMES)) {
    for (const p of scheme.partners ?? []) names.add(p);
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}
