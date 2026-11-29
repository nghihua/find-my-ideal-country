#!/usr/bin/env node
/**
 * Content QC for the social-rights tiers (gender, expression, religious,
 * racialEthnic, reproductive) across the 200-country catalog.
 *
 * Always fails on:
 *  - a socialRights block with wrong keys, non-integer or out-of-range tiers;
 *  - a Tier-1 entry whose tiers drifted from the pinned snapshot below;
 *  - worksheet ⇄ code parity (stale or missing worksheet rows).
 *
 * With --require-full, also fails unless coverage is 200/200 (final
 * acceptance). Without it, partial coverage is reported but exits 0.
 *
 * Usage:
 *   node scripts/qc-social-rights.mjs
 *   node scripts/qc-social-rights.mjs --require-full
 *   node scripts/qc-social-rights.mjs --json
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const requireFull = process.argv.includes('--require-full');
const json = process.argv.includes('--json');

const KEYS = ['gender', 'expression', 'religious', 'racialEthnic', 'reproductive'];

/** Pinned first-batch Tier-1 tiers (src/data/countries.ts). Changes here must be deliberate. */
const TIER1_GOLDEN = {
  Japan: { gender: 3, expression: 4, religious: 4, racialEthnic: 3, reproductive: 4 },
  Vietnam: { gender: 3, expression: 1, religious: 2, racialEthnic: 3, reproductive: 4 },
  Portugal: { gender: 4, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 },
  Netherlands: { gender: 5, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 },
  Mexico: { gender: 3, expression: 3, religious: 4, racialEthnic: 3, reproductive: 4 },
  Norway: { gender: 5, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 },
  Spain: { gender: 5, expression: 5, religious: 4, racialEthnic: 4, reproductive: 5 },
  'South Korea': { gender: 3, expression: 4, religious: 5, racialEthnic: 3, reproductive: 4 },
  Canada: { gender: 5, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 },
  Thailand: { gender: 3, expression: 3, religious: 3, racialEthnic: 3, reproductive: 4 },
  'New Zealand': { gender: 5, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 },
  Germany: { gender: 4, expression: 5, religious: 4, racialEthnic: 4, reproductive: 4 },
  Italy: { gender: 3, expression: 4, religious: 4, racialEthnic: 3, reproductive: 3 },
  France: { gender: 4, expression: 5, religious: 3, racialEthnic: 3, reproductive: 5 },
  'United Kingdom': { gender: 4, expression: 5, religious: 4, racialEthnic: 4, reproductive: 4 },
  Australia: { gender: 4, expression: 5, religious: 4, racialEthnic: 4, reproductive: 4 },
  Switzerland: { gender: 4, expression: 5, religious: 4, racialEthnic: 3, reproductive: 4 },
  'Costa Rica': { gender: 4, expression: 5, religious: 3, racialEthnic: 3, reproductive: 3 },
  Greece: { gender: 3, expression: 4, religious: 3, racialEthnic: 3, reproductive: 4 },
  Taiwan: { gender: 5, expression: 5, religious: 5, racialEthnic: 3, reproductive: 4 },
  Colombia: { gender: 3, expression: 3, religious: 4, racialEthnic: 3, reproductive: 4 },
  Indonesia: { gender: 3, expression: 2, religious: 2, racialEthnic: 3, reproductive: 3 },
};

/** Defensible spot-invariants; a failure usually means a transcription error. */
const INVARIANTS = [
  ['Netherlands', { gender: 5, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 }],
  ['Norway', { gender: 5, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 }],
  ['Canada', { gender: 5, expression: 5, religious: 5, racialEthnic: 4, reproductive: 5 }],
  ['North Korea', { expression: 1, religious: 1 }],
  ['Saudi Arabia', { gender: 2, expression: 1, religious: 1 }],
  ['Afghanistan', { gender: 1, expression: 1, religious: 1 }],
  ['Poland', { reproductive: 1 }],
  ['Indonesia', { expression: 2, religious: 2 }],
  ['Vietnam', { expression: 1 }],
];

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') { quoted = false; }
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (ch === '\r') { /* skip */ }
    else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const errors = [];
const notes = [];

// ---- Parse src/data/countries.ts (Tier-1) ----
const countriesTs = readFileSync(path.join(root, 'src/data/countries.ts'), 'utf8');
function extractEntries(src, marker) {
  const start = src.indexOf(marker);
  if (start < 0) { errors.push(`Cannot locate ${marker}`); return []; }
  const bodyStart = src.indexOf('{', start) + 1;
  const end = src.indexOf('\n};', bodyStart);
  const meta = src.slice(bodyStart, end);
  const entries = [];
  const headerRe = /^  "((?:[^"\\]|\\.)*)": \{/gm;
  const heads = [...meta.matchAll(headerRe)].map(m => ({ name: m[1].replace(/\\"/g, '"'), start: m.index, bodyStart: m.index + m[0].length }));
  for (let i = 0; i < heads.length; i++) {
    const end2 = i + 1 < heads.length ? heads[i + 1].start : meta.length;
    entries.push({ name: heads[i].name, body: meta.slice(heads[i].start, end2) });
  }
  return entries;
}

const tier1Entries = extractEntries(countriesTs, 'COUNTRY_DATABASE: Record<string, FlagshipCountryMetadata> = {');
for (const e of tier1Entries) {
  const golden = TIER1_GOLDEN[e.name];
  if (!golden) { errors.push(`Tier-1 entry "${e.name}" missing from TIER1_GOLDEN snapshot`); continue; }
  const m = e.body.match(/socialRights: \{([^}]*)\}/);
  if (!m) { errors.push(`Tier-1 "${e.name}" lost its socialRights block`); continue; }
  for (const k of KEYS) {
    const vm = m[1].match(new RegExp(`\\b${k}: (\\d+)`));
    if (!vm) { errors.push(`Tier-1 "${e.name}" missing key ${k}`); continue; }
    if (Number(vm[1]) !== golden[k]) errors.push(`Tier-1 "${e.name}" ${k} drifted from pinned ${golden[k]} to ${vm[1]}`);
  }
}

// ---- Parse src/data/globalCountries.ts (Tier-2) ----
const globalTs = readFileSync(path.join(root, 'src/data/globalCountries.ts'), 'utf8');
const tier2Entries = extractEntries(globalTs, 'GLOBAL_COUNTRY_METADATA: Record<string, CountryMetadata> = {');

function socialRightsOf(body) {
  const m = body.match(/socialRights: \{([^}]*)\}/);
  if (!m) return null;
  const tiers = {};
  for (const k of KEYS) {
    const vm = m[1].match(new RegExp(`\\b${k}: (\\d+)`));
    if (!vm) { return { __invalid: `missing key ${k}` }; }
    const v = Number(vm[1]);
    if (!Number.isInteger(v) || v < 1 || v > 5) return { __invalid: `${k} = ${vm[1]}` };
    tiers[k] = v;
  }
  // no extra keys with values
  const extra = m[1].match(/\b[a-zA-Z]+: \d+/g) ?? [];
  const unexpected = extra.map(x => x.split(':')[0]).filter(k => !KEYS.includes(k));
  if (unexpected.length) return { __invalid: `unexpected keys ${unexpected.join(', ')}` };
  return tiers;
}

const codeRights = new Map();
for (const e of tier2Entries) {
  const sr = socialRightsOf(e.body);
  if (sr) {
    if (sr.__invalid) errors.push(`Tier-2 "${e.name}": invalid socialRights (${sr.__invalid})`);
    else codeRights.set(e.name, sr);
  }
}

// ---- Worksheet parity ----
const csvPath = path.join(root, 'scripts/data/social-rights-worksheet.csv');
const raw = parseCsv(readFileSync(csvPath, 'utf8'));
const header = raw[0];
const idx = Object.fromEntries(header.map((h, i) => [h, i]));
const wsRows = raw.slice(1).filter(r => r[idx.country]);
const wsByCountry = new Map(wsRows.map(r => [r[idx.country], r]));
const wsComplete = new Set(wsRows.filter(r => KEYS.every(k => r[idx[k]] !== '')).map(r => r[idx.country]));

for (const r of wsRows) {
  if (!KEYS.some(k => r[idx[k]] !== '')) continue; // empty row: not yet sourced
  if (!tier2Entries.some(e => e.name === r[idx.country])) { errors.push(`Worksheet country "${r[idx.country]}" not in Tier-2 catalog`); continue; }
  const code = codeRights.get(r[idx.country]);
  if (!code) { errors.push(`Worksheet "${r[idx.country]}" is populated but absent from globalCountries.ts — run merge-social-rights.mjs`); continue; }
  for (const k of KEYS) {
    if (r[idx[k]] !== '' && Number(r[idx[k]]) !== code[k]) {
      errors.push(`Parity mismatch "${r[idx.country]}.${k}": worksheet ${r[idx[k]]} vs code ${code[k]}`);
    }
  }
}
for (const [name] of codeRights) {
  const r = wsByCountry.get(name);
  if (!r || !KEYS.some(k => r[idx[k]] !== '')) errors.push(`Code has socialRights for "${name}" but its worksheet row is empty — stale code, fix worksheet or remove block`);
}

// ---- Invariants ----
for (const [name, expect] of INVARIANTS) {
  const all = codeRights.get(name) ?? socialRightsOf((tier1Entries.find(e => e.name === name) ?? {}).body ?? '') ?? null;
  if (!all || all.__invalid) continue; // missing data handled above / not yet sourced
  for (const [k, v] of Object.entries(expect)) {
    if (all[k] !== undefined && all[k] !== v) errors.push(`Invariant failed: ${name}.${k} = ${all[k]}, expected ${v}`);
  }
}

// ---- Coverage ----
const expectedTotal = tier1Entries.length + tier2Entries.length;
const covered = tier1Entries.filter(e => e.body.includes('socialRights')).length + codeRights.size;
notes.push(`Coverage: ${covered}/${expectedTotal} countries carry social-rights tiers`);

const failing = errors.length > 0 || (requireFull && covered < expectedTotal);
if (requireFull && covered < expectedTotal) {
  errors.push(`--require-full: coverage incomplete (${covered}/${expectedTotal})`);
  const missing = [...wsComplete.size ? tier2Entries.filter(e => !wsComplete.has(e.name)).map(e => e.name) : tier2Entries.map(e => e.name)];
  errors.push(`Missing Tier-2: ${missing.join(', ')}`);
}

if (json) {
  console.log(JSON.stringify({ ok: !failing, coverage: { covered, total: expectedTotal }, errors, notes }, null, 2));
} else {
  for (const n of notes) console.log(n);
  for (const e of errors) console.error(`ERROR: ${e}`);
  console.log(failing ? 'FAIL' : 'OK' + (requireFull ? '' : ' (partial coverage accepted; use --require-full for final gate)'));
}
process.exit(failing ? 1 : 0);
