#!/usr/bin/env node
/**
 * Merges scripts/data/social-rights-worksheet.csv into
 * src/data/globalCountries.ts (Tier-2 socialRights blocks).
 *
 * - Rows with any tier populated are merged; empty rows are skipped.
 * - If a country block already carries socialRights, its tier values are
 *   replaced in place (comments kept).
 * - Handles both one-line and multi-line entry styles.
 *
 * Run from repo root:  node scripts/merge-social-rights.mjs
 * QC after merge:      node scripts/qc-social-rights.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const CSV = path.join(root, 'scripts/data/social-rights-worksheet.csv');
const TS = path.join(root, 'src/data/globalCountries.ts');

const KEYS = ['gender', 'expression', 'religious', 'racialEthnic', 'reproductive'];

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

const raw = parseCsv(readFileSync(CSV, 'utf8'));
const header = raw[0];
const idx = Object.fromEntries(header.map((h, i) => [h, i]));
const entries = raw.slice(1)
  .filter(r => r[idx.country] && KEYS.some(k => r[idx[k]] !== ''))
  .map(r => ({
    country: r[idx.country],
    tiers: Object.fromEntries(KEYS.map(k => [k, Number(r[idx[k]])])),
  }));

for (const e of entries) {
  for (const k of KEYS) {
    if (!Number.isInteger(e.tiers[k]) || e.tiers[k] < 1 || e.tiers[k] > 5) {
      console.error(`FATAL: ${e.country}.${k} = ${JSON.stringify(e.tiers[k])} — worksheet tier must be integer 1-5`);
      process.exit(1);
    }
  }
}
if (!entries.length) { console.error('No populated rows in worksheet; nothing to merge.'); process.exit(1); }

const src = readFileSync(TS, 'utf8');
const metaStart = src.indexOf('GLOBAL_COUNTRY_METADATA: Record<string, CountryMetadata> = {');
const metaBodyStart = src.indexOf('{', metaStart) + 1;
const metaEnd = src.indexOf('\n};', metaBodyStart);
if (metaStart < 0 || metaEnd < 0) { console.error('FATAL: cannot locate GLOBAL_COUNTRY_METADATA block'); process.exit(1); }

const before = src.slice(0, metaBodyStart);
const meta = src.slice(metaBodyStart, metaEnd);
const after = src.slice(metaEnd);

// Find country header offsets inside meta (brace-matched blocks).
const headerRe = /^  "((?:[^"\\]|\\.)*)": \{/gm;
const heads = [...meta.matchAll(headerRe)].map(m => ({ name: m[1], start: m.index, bodyStart: m.index + m[0].length }));
function findBlock(name) {
  const i = heads.findIndex(h => h.name === name);
  if (i < 0) return null;
  const end = i + 1 < heads.length ? heads[i + 1].start : meta.length;
  return { start: heads[i].start, bodyStart: heads[i].bodyStart, end };
}

function makeBlock(tiers) {
  const lines = ['      socialRights: { // sourced tiers; rationale in scripts/data/social-rights-worksheet.csv'];
  for (const k of KEYS) lines.push(`        ${k}: ${tiers[k]},`);
  lines.push('      },');
  return lines.join('\n');
}
function makeInline(tiers) {
  return `socialRights: { gender: ${tiers.gender}, expression: ${tiers.expression}, religious: ${tiers.religious}, racialEthnic: ${tiers.racialEthnic}, reproductive: ${tiers.reproductive} },`;
}

let newMeta = '';
let cursor = 0;
let merged = 0;
for (const e of entries) {
  const b = findBlock(e.country);
  if (!b) { console.error(`FATAL: country "${e.country}" not found in GLOBAL_COUNTRY_METADATA`); process.exit(1); }
  newMeta += meta.slice(cursor, b.start);
  let block = meta.slice(b.start, b.end);
  if (!/lgbtqTier: \d/.test(block)) { console.error(`FATAL: "${e.country}" has no lgbtqTier`); process.exit(1); }
  if (/socialRights:/.test(block)) {
    block = block.replace(/socialRights: \{[^}]*\}/, (m0) => {
      let inner = m0;
      for (const k of KEYS) {
        inner = inner.replace(new RegExp(`\\b${k}: \\d+`), `${k}: ${e.tiers[k]}`);
      }
      return inner;
    });
  } else if (/lgbtqTier: \d+,\n/.test(block)) {
    // multi-line entry: insert as an indented block after the lgbtqTier line
    block = block.replace(/^(.*lgbtqTier: \d+,\n)/m, (m0) => m0 + makeBlock(e.tiers) + '\n');
  } else {
    // one-line entry: insert inline after lgbtqTier
    block = block.replace(/lgbtqTier: (\d+),/, (m0, n) => `lgbtqTier: ${n}, ` + makeInline(e.tiers));
  }
  newMeta += block;
  cursor = b.end;
  merged++;
}
newMeta += meta.slice(cursor);

writeFileSync(TS, before + newMeta + after);
console.log(`Merged ${merged} countries into src/data/globalCountries.ts`);
console.log('Next: node scripts/qc-social-rights.mjs');
