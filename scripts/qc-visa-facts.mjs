#!/usr/bin/env node
/**
 * QC for the personalized-visa data layer (plan-passport-visa-scoring.md):
 *
 *  1. `visaRouteFacts` in src/data/practicalFactors.ts — structured eligibility
 *     facts must only exist on sourced routes, stay in sane numeric ranges, and
 *     never contradict the stored status.
 *  2. `WORKING_HOLIDAY_SCHEMES` in src/data/visaPartners.ts — destinations must
 *     exist in the practical data with a sourced mobility route, partner names
 *     must match the internal catalog naming, and `official-complete` schemes
 *     must carry a non-empty partner list.
 *
 * Exits 1 on any error; --json prints a machine summary.
 */
import { readFileSync } from 'node:fs';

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
  // Depth-count to the matching close so later `};` occurrences in the same
  // file (functions after the const) can't truncate the object.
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
function evalArray(src, startMarker) {
  const startIdx = src.indexOf(startMarker);
  const block = src.slice(startIdx);
  const eq = block.indexOf('= [');
  return eval('(' + block.slice(eq + 2, block.lastIndexOf('];') + 1) + ')');
}

const pf = evalBlock(readFileSync(`${ROOT}src/data/practicalFactors.ts`, 'utf8'), 'export const PRACTICAL_FACTORS');
const schemes = evalBlock(readFileSync(`${ROOT}src/data/visaPartners.ts`, 'utf8'), 'export const WORKING_HOLIDAY_SCHEMES');

// Catalog names (tier-1 + tier-2) for partner-name validation.
const catalog = new Set();
for (const marker of ['export const COUNTRY_DATABASE', 'export const GLOBAL_COUNTRY_METADATA']) {
  try {
    const obj = evalBlock(readFileSync(`${ROOT}src/data/countries.ts`, 'utf8'), marker)
      ?? evalBlock(readFileSync(`${ROOT}src/data/globalCountries.ts`, 'utf8'), marker);
    for (const k of Object.keys(obj)) catalog.add(k.replace(/^['"]|['"]$/g, ''));
  } catch {
    // country files: countries.ts has COUNTRY_DATABASE; globalCountries.ts the rest.
  }
}
try {
  const g = evalBlock(readFileSync(`${ROOT}src/data/globalCountries.ts`, 'utf8'), 'export const GLOBAL_COUNTRY_METADATA');
  for (const k of Object.keys(g)) catalog.add(k.replace(/^['"]|['"]$/g, ''));
} catch (e) {
  warn('globalCountries.ts', `could not evaluate catalog (${e.message})`);
}

const ROUTES = ['remote', 'mobility', 'sponsored'];
const RANGES = { incomeFloorUsd: [100, 20000], ageMin: [16, 40], ageMax: [16, 65], durationMonths: [1, 120] };

// ---------- visaRouteFacts ----------
let factCount = 0;
for (const [country, entry] of Object.entries(pf)) {
  const facts = entry.visaRouteFacts;
  if (!facts) continue;
  const status = entry.visaRoutes ?? {};
  for (const route of ROUTES) {
    const fact = facts[route];
    if (!fact) continue;
    const at = `${country}.visaRouteFacts.${route}`;
    if (!['available', 'limited'].includes(status[route])) {
      err(at, `fact exists but route status is '${status[route] ?? 'absent'}'`);
      continue;
    }
    for (const [field, [lo, hi]] of Object.entries(RANGES)) {
      const v = fact[field];
      if (v === undefined) continue;
      if (typeof v !== 'number' || !Number.isFinite(v) || v < lo || v > hi) {
        err(at, `${field} out of range or not a finite number: ${v} (expected ${lo}–${hi})`);
      }
    }
    if (fact.ageMin !== undefined && fact.ageMax !== undefined && fact.ageMin > fact.ageMax) {
      err(at, `ageMin ${fact.ageMin} > ageMax ${fact.ageMax}`);
    }
    factCount++;
  }
}

// ---------- working-holiday schemes ----------
let schemeCount = 0;
for (const [dest, scheme] of Object.entries(schemes)) {
  const at = `visaPartners.${dest}`;
  const status = pf[dest]?.visaRoutes?.mobility;
  if (!['available', 'limited'].includes(status)) {
    err(at, `scheme recorded but destination mobility status is '${status ?? 'absent'}'`);
  }
  if (scheme.listStatus === 'official-complete') {
    if (!Array.isArray(scheme.partners) || scheme.partners.length === 0) {
      err(at, 'official-complete requires a non-empty partners list');
    } else {
      const unknown = scheme.partners.filter((p) => !catalog.has(p));
      if (unknown.length) err(at, `partner names not in the country catalog: ${unknown.join(', ')}`);
      const dupes = scheme.partners.filter((p, i) => scheme.partners.indexOf(p) !== i);
      if (dupes.length) err(at, `duplicate partners: ${[...new Set(dupes)].join(', ')}`);
      schemeCount += scheme.partners.length;
    }
  } else if (scheme.partners && scheme.partners.length) {
    warn(at, 'partners listed while listStatus is unknown — partners are display-only until the list is official-complete');
  }
  if (!Array.isArray(scheme.sources) || scheme.sources.length === 0) err(at, 'missing sources');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(scheme.verifiedAt ?? '')) err(at, `bad verifiedAt: ${scheme.verifiedAt}`);
  if (scheme.ageMin !== undefined && (typeof scheme.ageMin !== 'number' || scheme.ageMin < 16 || scheme.ageMin > 40)) {
    err(at, `ageMin out of range: ${scheme.ageMin}`);
  }
  if (scheme.ageMax !== undefined && (typeof scheme.ageMax !== 'number' || scheme.ageMax < 16 || scheme.ageMax > 65)) {
    err(at, `ageMax out of range: ${scheme.ageMax}`);
  }
  if (scheme.ageMin !== undefined && scheme.ageMax !== undefined && scheme.ageMin > scheme.ageMax) {
    err(at, `ageMin ${scheme.ageMin} > ageMax ${scheme.ageMax}`);
  }
}

// ---------- report ----------
const pass = errors.length === 0;
if (asJson) {
  console.log(JSON.stringify({ pass, factCount, schemeCount, destinations: Object.keys(schemes).length, errors, warnings }, null, 2));
} else {
  console.log(`Checked ${Object.keys(pf).length} practical entries (${factCount} route facts), ${Object.keys(schemes).length} WH scheme destinations (${schemeCount} partner pairs).`);
  for (const w of warnings) console.log(w);
  for (const e of errors) console.log(e);
  console.log(pass ? 'All checks passed.' : `${errors.length} error(s)`);
}
process.exit(pass ? 0 : 1);
