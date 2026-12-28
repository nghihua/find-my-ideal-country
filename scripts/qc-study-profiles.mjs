#!/usr/bin/env node
/**
 * QC for the blog-backed study-abroad profile layer
 * (docs/plan-study-abroad-high-school.md Phase 2):
 *
 *  1. `STUDY_PROFILES` in src/data/studyProfiles.ts — every key must exist in
 *     COUNTRY_DATABASE or GLOBAL_COUNTRY_METADATA; every `blogSlug` must exist
 *     in src/content/blog/vi/; valid enums and sane numeric bounds.
 *  2. `STUDY_PROFILE_NOTES_EN` and `STUDY_PROFILE_NOTES_VI` — 1:1 country-key
 *     and optional-field parity, period endings, no banned placeholder tokens,
 *     and quote hygiene.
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

const catalog = new Set();
const db1 = evalBlock(readFileSync(`${ROOT}src/data/countries.ts`, 'utf8'), 'export const COUNTRY_DATABASE');
const db2 = evalBlock(readFileSync(`${ROOT}src/data/globalCountries.ts`, 'utf8'), 'export const GLOBAL_COUNTRY_METADATA');
for (const k of Object.keys(db1)) catalog.add(k);
for (const k of Object.keys(db2)) catalog.add(k);

const profiles = evalBlock(readFileSync(`${ROOT}src/data/studyProfiles.ts`, 'utf8'), 'export const STUDY_PROFILES');
const notesEn = evalBlock(readFileSync(`${ROOT}src/data/content/en/studyProfileNotes.ts`, 'utf8'), 'export const STUDY_PROFILE_NOTES_EN');
const notesVi = evalBlock(readFileSync(`${ROOT}src/data/content/vi/studyProfileNotes.ts`, 'utf8'), 'export const STUDY_PROFILE_NOTES_VI');

const ENTRY = new Set(['direct', 'prep-year', 'one-year-vn-uni', 'language-bridge', 'mixed', 'unknown']);
const ENG = new Set(['wide', 'limited', 'rare', 'unknown']);
const SCHOL = new Set(['available', 'competitive', 'limited', 'unknown']);
const VOC = new Set(['available', 'limited', 'closed', 'unknown']);
const NOTE_FIELDS = ['headline', 'tuitionNote', 'entryNote', 'englishNote', 'scholarshipNote', 'partTimeNote', 'vocationalNote', 'proofOfFundsNote'];
const BANNED_RE = /\b(TBD|TODO|FIXME|LOREM|PLACEHOLDER)\b/i;

function checkNum(where, val, lo, hi) {
  if (val === undefined) return;
  if (typeof val !== 'number' || !Number.isFinite(val) || val < lo || val > hi) {
    err(where, `number out of range (${lo}–${hi}): ${val}`);
  }
}

function checkRange(where, val, lo, hi) {
  if (val === undefined) return;
  if (!Array.isArray(val) || val.length !== 2) {
    err(where, `expected [min, max] tuple, got ${JSON.stringify(val)}`);
    return;
  }
  checkNum(`${where}[0]`, val[0], lo, hi);
  checkNum(`${where}[1]`, val[1], lo, hi);
  if (val[0] > val[1]) err(where, `min > max: ${val[0]} > ${val[1]}`);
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

for (const k of enKeys) if (!profiles[k]) err(`notesEn.${k}`, 'extra key not in STUDY_PROFILES');
for (const k of viKeys) if (!profiles[k]) err(`notesVi.${k}`, 'extra key not in STUDY_PROFILES');
for (const k of profileKeys) {
  if (!notesEn[k]) err(`notesEn.${k}`, 'missing entry');
  if (!notesVi[k]) err(`notesVi.${k}`, 'missing entry');
}

for (const [country, p] of Object.entries(profiles)) {
  const at = `STUDY_PROFILES.${country}`;
  if (!catalog.has(country)) err(at, 'country name not in COUNTRY_DATABASE or GLOBAL_COUNTRY_METADATA');

  if (!p.blogSlug || typeof p.blogSlug !== 'string') {
    err(at, 'missing blogSlug');
  } else if (!existsSync(`${ROOT}src/content/blog/vi/${p.blogSlug}.md`)) {
    err(at, `missing VI blog file: src/content/blog/vi/${p.blogSlug}.md`);
  }

  checkRange(`${at}.tuitionLocalUsd`, p.tuitionLocalUsd, 0, 120000);
  checkRange(`${at}.tuitionEnglishUsd`, p.tuitionEnglishUsd, 0, 120000);
  checkRange(`${at}.totalAnnualUsd`, p.totalAnnualUsd, 0, 180000);
  checkNum(`${at}.proofOfFundsUsd`, p.proofOfFundsUsd, 0, 120000);
  checkNum(`${at}.partTimeHoursPerWeek`, p.partTimeHoursPerWeek, 0, 60);
  checkNum(`${at}.postStudyMonths`, p.postStudyMonths, 0, 72);

  if (!ENTRY.has(p.entryPath)) err(at, `invalid entryPath: ${p.entryPath}`);
  if (!ENG.has(p.englishAvailability)) err(at, `invalid englishAvailability: ${p.englishAvailability}`);
  if (!p.scholarships || !SCHOL.has(p.scholarships.status)) err(at, `invalid scholarships.status: ${p.scholarships?.status}`);
  if (!p.vocational || !VOC.has(p.vocational.status)) err(at, `invalid vocational.status: ${p.vocational?.status}`);

  if (p.spokeSlugs !== undefined) {
    if (!Array.isArray(p.spokeSlugs)) err(at, 'spokeSlugs must be an array');
    else {
      for (const s of p.spokeSlugs) {
        if (!existsSync(`${ROOT}src/content/blog/vi/${s}.md`)) {
          err(at, `missing spoke blog file: src/content/blog/vi/${s}.md`);
        }
      }
    }
  }

  if (!Array.isArray(p.sources) || p.sources.length === 0) err(at, 'sources must be a non-empty array');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.verifiedAt ?? '')) err(at, `invalid verifiedAt: ${p.verifiedAt}`);

  const ne = notesEn[country];
  const nv = notesVi[country];
  if (ne && nv) {
    for (const f of NOTE_FIELDS) {
      const hasE = ne[f] !== undefined;
      const hasV = nv[f] !== undefined;
      if (f === 'headline') {
        checkText(`notesEn.${country}.headline`, ne.headline, 'en');
        checkText(`notesVi.${country}.headline`, nv.headline, 'vi');
      } else if (hasE !== hasV) {
        err(`notes.${country}.${f}`, `EN/VI parity mismatch (en=${hasE}, vi=${hasV})`);
      } else if (hasE) {
        checkText(`notesEn.${country}.${f}`, ne[f], 'en');
        checkText(`notesVi.${country}.${f}`, nv[f], 'vi');
      }
    }
  }
}

if (asJson) {
  console.log(JSON.stringify({ profiles: profileKeys.length, errors, warnings }, null, 2));
} else {
  for (const w of warnings) console.warn(w);
  for (const e of errors) console.error(e);
  if (errors.length === 0) {
    console.log(`study-profiles QC: OK — ${profileKeys.length} profiles (${warnings.length} warnings)`);
  } else {
    console.error(`study-profiles QC: FAIL — ${errors.length} error(s), ${warnings.length} warning(s)`);
  }
}
process.exit(errors.length > 0 ? 1 : 0);
