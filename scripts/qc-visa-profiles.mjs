#!/usr/bin/env node
/**
 * QC for the blog-backed visa & settlement profile layer
 * (docs/plan-visa-profiles-and-quiz.md Phase 2):
 *
 *  1. `VISA_PROFILES` in src/data/visaProfiles.ts — every key must exist in
 *     COUNTRY_DATABASE or GLOBAL_COUNTRY_METADATA; every `blogSlug` must exist
 *     in BOTH src/content/blog/vi/ and src/content/blog/en/; all 6 route keys
 *     must be present with valid enums and sane numeric bounds.
 *  2. `VISA_PROFILE_NOTES_EN` and `VISA_PROFILE_NOTES_VI` — 1:1 country-key and
 *     active-route (`available`/`limited`) parity, period endings, no banned
 *     placeholder tokens, and quote hygiene.
 *
 * Exits 1 on any error; --json prints a machine summary.
 */
import { existsSync, readFileSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url).pathname;
const asJson = process.argv.includes('--json');

const errors = [];
const warnings = [];
function err(where, msg) { errors.push(`[ERROR] ${where}: ${msg}`); }
function warn(where, msg) { warnings.push(`[WARN] ${where}: ${msg}`); }

function evalBlock(src, startMarker) {
  const startIdx = src.indexOf(startMarker);
  if (startIdx < 0) throw new Error(`marker not found: ${startMarker}`);
  const block = src.slice(startIdx);
  const open = block.indexOf('{', block.indexOf('='));
  let depth = 0, end = -1, inStr = null, esc = false, inLine = false, inBlock = false;
  for (let i = open; i < block.length; i++) {
    const c = block[i], n = block[i + 1];
    if (inLine) { if (c === '\n') inLine = false; continue; }
    if (inBlock) { if (c === '*' && n === '/') { inBlock = false; i++; } continue; }
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === inStr) inStr = null;
      continue;
    }
    if (c === '/' && n === '/') { inLine = true; i++; continue; }
    if (c === '/' && n === '*') { inBlock = true; i++; continue; }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) throw new Error(`unbalanced object after: ${startMarker}`);
  return eval('(' + block.slice(open, end + 1) + ')');
}

// Catalog names (tier-1 + tier-2)
const catalog = new Set();
const db1 = evalBlock(readFileSync(`${ROOT}src/data/countries.ts`, 'utf8'), 'export const COUNTRY_DATABASE');
const db2 = evalBlock(readFileSync(`${ROOT}src/data/globalCountries.ts`, 'utf8'), 'export const GLOBAL_COUNTRY_METADATA');
for (const k of Object.keys(db1)) catalog.add(k);
for (const k of Object.keys(db2)) catalog.add(k);

const profiles = evalBlock(readFileSync(`${ROOT}src/data/visaProfiles.ts`, 'utf8'), 'export const VISA_PROFILES');
const notesEn = evalBlock(readFileSync(`${ROOT}src/data/content/en/visaProfileNotes.ts`, 'utf8'), 'export const VISA_PROFILE_NOTES_EN');
const notesVi = evalBlock(readFileSync(`${ROOT}src/data/content/vi/visaProfileNotes.ts`, 'utf8'), 'export const VISA_PROFILE_NOTES_VI');

const ROUTES = ['sponsored', 'unsponsored', 'remote', 'postgradBridge', 'vocational', 'workingHoliday'];
const STATUS = new Set(['available', 'limited', 'closed', 'unknown']);
const PR_FEAS = new Set(['clear', 'selective-or-quota', 'closed', 'unknown']);
const CEFR = new Set(['none', 'A1', 'A2', 'B1', 'B2', 'C1', 'unknown']);
const DUAL = new Set(['allowed', 'restricted', 'not-allowed', 'unknown']);
const SPOUSE = new Set(['open', 'conditional', 'no-work-or-no-dependents', 'unknown']);
const APOSTILLE = new Set(['accepted', 'objected', 'non-member', 'unknown']);
const BANNED_RE = /\b(TBD|TODO|FIXME|LOREM|PLACEHOLDER)\b/i;

function checkNum(where, val, lo, hi) {
  if (val === undefined) return;
  if (typeof val !== 'number' || !Number.isFinite(val) || val < lo || val > hi) {
    err(where, `number out of range (${lo}–${hi}): ${val}`);
  }
}

function checkText(where, text, locale) {
  if (typeof text !== 'string' || !text.trim()) {
    err(where, 'missing or empty string');
    return;
  }
  if (!text.trim().endsWith('.')) err(where, `must end with a period: "${text.slice(-24)}"`);
  if (BANNED_RE.test(text)) err(where, 'contains banned placeholder token');
  if (locale === 'vi' && text.includes('—')) err(where, 'VI prose must not use em dash (—)');
  if (locale === 'en' && text.includes("'")) warn(where, 'EN prose uses straight apostrophe instead of typographic ’');
}

const profileKeys = Object.keys(profiles).sort();
const enKeys = Object.keys(notesEn).sort();
const viKeys = Object.keys(notesVi).sort();

for (const k of enKeys) if (!profiles[k]) err(`notesEn.${k}`, 'extra key not in VISA_PROFILES');
for (const k of viKeys) if (!profiles[k]) err(`notesVi.${k}`, 'extra key not in VISA_PROFILES');
for (const k of profileKeys) {
  if (!notesEn[k]) err(`notesEn.${k}`, 'missing entry');
  if (!notesVi[k]) err(`notesVi.${k}`, 'missing entry');
}

for (const [country, p] of Object.entries(profiles)) {
  const at = `VISA_PROFILES.${country}`;
  if (!catalog.has(country)) err(at, 'country name not in COUNTRY_DATABASE or GLOBAL_COUNTRY_METADATA');

  if (!p.blogSlug || typeof p.blogSlug !== 'string') {
    err(at, 'missing blogSlug');
  } else {
    if (!existsSync(`${ROOT}src/content/blog/vi/${p.blogSlug}.md`)) {
      err(at, `missing VI blog file: src/content/blog/vi/${p.blogSlug}.md`);
    }
    if (!existsSync(`${ROOT}src/content/blog/en/${p.blogSlug}.md`)) {
      err(at, `missing EN blog file: src/content/blog/en/${p.blogSlug}.md`);
    }
  }

  if (!SPOUSE.has(p.spouseWorkRights)) err(at, `invalid spouseWorkRights: ${p.spouseWorkRights}`);
  if (!APOSTILLE.has(p.apostilleForVietnam)) err(at, `invalid apostilleForVietnam: ${p.apostilleForVietnam}`);
  if (!Array.isArray(p.sources) || p.sources.length === 0) err(at, 'sources must be a non-empty array');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.verifiedAt ?? '')) err(at, `invalid verifiedAt: ${p.verifiedAt}`);

  const s = p.settlement ?? {};
  if (!PR_FEAS.has(s.prFeasibility)) err(at, `invalid settlement.prFeasibility: ${s.prFeasibility}`);
  if (!CEFR.has(s.prLanguageCefr)) err(at, `invalid settlement.prLanguageCefr: ${s.prLanguageCefr}`);
  if (!CEFR.has(s.citizenshipLanguageCefr)) err(at, `invalid settlement.citizenshipLanguageCefr: ${s.citizenshipLanguageCefr}`);
  if (!DUAL.has(s.dualCitizenship)) err(at, `invalid settlement.dualCitizenship: ${s.dualCitizenship}`);
  checkNum(`${at}.settlement.prYearsStandard`, s.prYearsStandard, 1, 25);
  checkNum(`${at}.settlement.prYearsFastTrack`, s.prYearsFastTrack, 0.5, 25);
  checkNum(`${at}.settlement.citizenshipYearsStandard`, s.citizenshipYearsStandard, 1, 30);
  checkNum(`${at}.settlement.citizenshipYearsFastTrack`, s.citizenshipYearsFastTrack, 1, 30);

  const routes = p.routes ?? {};
  const activeRoutes = [];
  for (const r of ROUTES) {
    const d = routes[r];
    if (!d) { err(at, `missing route '${r}'`); continue; }
    if (!STATUS.has(d.status)) err(`${at}.routes.${r}`, `invalid status: ${d.status}`);
    if (d.status === 'available' || d.status === 'limited') activeRoutes.push(r);
    checkNum(`${at}.routes.${r}.incomeFloorUsd`, d.incomeFloorUsd, 100, 25000);
    checkNum(`${at}.routes.${r}.savingsFloorUsd`, d.savingsFloorUsd, 100, 200000);
    checkNum(`${at}.routes.${r}.postStudyMonths`, d.postStudyMonths, 1, 60);
    if (d.countsTowardPr !== undefined && typeof d.countsTowardPr !== 'boolean') {
      err(`${at}.routes.${r}.countsTowardPr`, 'must be boolean');
    }
  }

  for (const [locale, dict] of [['en', notesEn], ['vi', notesVi]]) {
    const n = dict[country];
    if (!n) continue;
    const nat = `notes.${locale}.${country}`;
    checkText(`${nat}.headline`, n.headline, locale);
    checkText(`${nat}.settlementNote`, n.settlementNote, locale);
    checkText(`${nat}.spouseNote`, n.spouseNote, locale);
    const rn = n.routeNotes ?? {};
    for (const r of activeRoutes) {
      if (!rn[r]) err(`${nat}.routeNotes.${r}`, 'missing note for active (available/limited) route');
      else checkText(`${nat}.routeNotes.${r}`, rn[r], locale);
    }
    for (const r of Object.keys(rn)) {
      if (!activeRoutes.includes(r)) err(`${nat}.routeNotes.${r}`, `note exists for inactive route '${routes[r]?.status ?? 'missing'}'`);
    }
  }
}

const pass = errors.length === 0;
if (asJson) {
  console.log(JSON.stringify({ pass, count: profileKeys.length, errors, warnings }, null, 2));
} else {
  console.log(`Checked ${profileKeys.length} visa settlement profiles (EN: ${enKeys.length}, VI: ${viKeys.length}).`);
  for (const w of warnings) console.log(w);
  for (const e of errors) console.log(e);
  console.log(pass ? 'All checks passed.' : `${errors.length} error(s)`);
}
process.exit(pass ? 0 : 1);
