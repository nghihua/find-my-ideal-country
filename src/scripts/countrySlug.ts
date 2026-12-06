// Shared country-slug helper (docs/seo-plan.md Phase 1): the canonical English
// country name becomes the URL slug — ASCII-folded, lowercase, hyphenated.
// The same slug is used in both locales so hreflang alternates stay 1:1 (only
// the /{locale}/ prefix differs) and app deep-links (?country={slug}) resolve
// identically everywhere. Slug changes are frozen once shipped: a rename means
// 301-ing 400 prerendered URLs, so treat this mapping as immutable.
export function countrySlug(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // đ/Đ do not decompose under NFD (same rule as foldDiacritics in search.ts).
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
