#!/usr/bin/env node
// QC check for country flag SVG coverage and parity:
// - Every catalog country (COUNTRY_DATABASE + GLOBAL_COUNTRY_METADATA) has a unique ISO code
// - Every ISO code has a non-empty valid SVG in public/flags/<code>.svg
// - No orphan SVGs sit in public/flags/
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const FLAGS_DIR = path.join(ROOT, 'public', 'flags');

function extractTopLevelKeys(file, marker) {
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const idx = src.indexOf(marker);
  if (idx === -1) throw new Error(`Marker not found in ${file}: ${marker}`);
  let i = src.indexOf('{', idx);
  let depth = 0;
  const start = i + 1;
  let end = -1;
  for (; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  const body = src.slice(start, end);
  const keys = [];
  for (const line of body.split('\n')) {
    const m = line.match(/^  (?:"([^"]+)"|'([^']+)'|([A-Za-z]+)):\s*\{/);
    if (m) keys.push(m[1] || m[2] || m[3]);
  }
  return keys;
}

function extractIsoMap() {
  const src = fs.readFileSync(path.join(ROOT, 'src/data/countryCodes.ts'), 'utf8');
  const idx = src.indexOf('export const COUNTRY_ISO_CODES');
  if (idx === -1) throw new Error('COUNTRY_ISO_CODES not found');
  const start = src.indexOf('{', idx) + 1;
  const end = src.indexOf('};', start);
  const body = src.slice(start, end);
  const map = new Map();
  for (const line of body.split('\n')) {
    const m = line.match(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z]+)):\s*'([a-z]{2})',/);
    if (m) map.set(m[1] || m[2] || m[3], m[4]);
  }
  return map;
}

const errors = [];
const catalog = new Set([
  ...extractTopLevelKeys('src/data/countries.ts', 'export const COUNTRY_DATABASE'),
  ...extractTopLevelKeys('src/data/globalCountries.ts', 'export const GLOBAL_COUNTRY_METADATA'),
]);
const isoMap = extractIsoMap();

for (const name of catalog) {
  if (!isoMap.has(name)) errors.push(`Missing ISO code for catalog country: ${name}`);
}
for (const name of isoMap.keys()) {
  if (!catalog.has(name)) errors.push(`Extra ISO code not in catalog: ${name}`);
}

const seenCodes = new Map();
for (const [name, code] of isoMap) {
  if (seenCodes.has(code)) {
    errors.push(`Duplicate ISO code "${code}" for "${seenCodes.get(code)}" and "${name}"`);
  }
  seenCodes.set(code, name);

  const svgPath = path.join(FLAGS_DIR, `${code}.svg`);
  if (!fs.existsSync(svgPath)) {
    errors.push(`Missing SVG file for "${name}": public/flags/${code}.svg`);
    continue;
  }
  const content = fs.readFileSync(svgPath, 'utf8');
  if (!content.includes('<svg') || !content.includes('</svg>')) {
    errors.push(`Invalid SVG markup in public/flags/${code}.svg`);
  }
}

const expectedFiles = new Set([...isoMap.values()].map((c) => `${c}.svg`));
for (const file of fs.readdirSync(FLAGS_DIR)) {
  if (file.endsWith('.svg') && !expectedFiles.has(file)) {
    errors.push(`Orphan SVG in public/flags/: ${file}`);
  }
}

if (errors.length > 0) {
  console.error(`qc-country-flags: ${errors.length} error(s):`);
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log(`qc-country-flags: OK (${catalog.size} countries, ${expectedFiles.size} SVGs verified)`);
