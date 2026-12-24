# Plan: Country Flag SVGs & Blog Media Hosting

> **Status: Part 1 implemented and verified** (2026-12-24). Part 2 (Cloudflare R2 blog
> media) remains proposed for when blog posts start including raster photos.

## Goals

1. Show crisp, cross-platform country flags across country dossiers, pre-rendered country
   guides, search results, and quiz cards — including on **Windows** (where Chromium/Segoe
   UI Emoji renders Unicode flag emojis as two-letter codes like `VN` or `US`) and for
   **Kosovo** (`xk`).
2. Keep the initial PWA app-shell precache small (do **not** force first-time visitors to
   precache 200 flag SVGs on boot).
3. Establish a zero-Git-bloat path for future blog photos and cover images so binary
   edits/crops never accumulate permanently in `.git` history.

---

## Architectural Split: What Lives Where

| Asset class | Storage | Why |
|---|---|---|
| **200 country flags** (`4×3` SVGs) & UI vectors | **In Git** at `public/flags/<code>.svg` | SVGs are plain XML text (~350–400 KB raw for all 200 flags combined, ~100 KB in Git packfiles), diff cleanly, need no raster resizing, rarely change, and can be referenced dynamically by client TS (`/flags/${code}.svg`) without bundling 200 imports. |
| **App-shell icons & site OG fallback** | **In Git** at `public/` | Fixed tiny set required at build/PWA-install time (`logo.svg`, `favicon*`, `maskable-icon-512x512.png`, `og-image-*.png`). |
| **Future blog photos & post covers** (`JPG`/`PNG`/`WebP`) | **Cloudflare R2** (`https://media.tuididau.com/...`) | Compressed raster binaries do not delta-compress in Git; replacing or re-cropping photos bloats `.git` forever. Git LFS is also avoided (bandwidth billing + Vercel pointer-file pitfalls). |

---

## Part 1 — Country Flag SVGs (200 Catalog Countries)

### Current state (verified)

Every country in `COUNTRY_DATABASE` (`src/data/countries.ts`) and `GLOBAL_COUNTRY_METADATA`
(`src/data/globalCountries.ts`) currently carries a decorative Font Awesome class in `icon`
(e.g. `fa-solid fa-torii-gate`, `fa-solid fa-flag-usa`, `fa-solid fa-flag` for Kosovo).

Current `.icon` render sites across the app:

| Surface | File | Current markup |
|---|---|---|
| Interactive dossier header | `src/components/CountryPanel.astro` (L16) + `src/scripts/dossier.ts` (L21–22) | `<span id="panel-icon" class="w-7 h-7 rounded-full bg-[#e8f0fe] ..."><i class="${data.icon}"></i></span>` |
| Search dropdown | `src/scripts/app.ts` (L112) → `src/scripts/search.ts` (L121) | `<i class="${entry.icon || 'fa-solid fa-location-dot'} text-xs"></i>` |
| Quiz result / runner-up / fit cards | `src/scripts/quiz.ts` (L1366, L1474, L1481, L1498) | `<i class="${c.icon}"></i>` (keep `opt.icon` at L137 untouched — those are quiz answer icons, not countries) |
| Landing page featured countries | `src/pages/[locale]/index.astro` (L39, L210) | `<i class={`${country.icon} text-[#1a73e8]`} aria-hidden="true"></i>` |
| All-countries directory (`/[locale]/countries/`) | `src/pages/[locale]/countries/index.astro` (L71) | `<i class={`${country.icon} text-[#5f6368] text-xs shrink-0`} aria-hidden="true"></i>` |
| Pre-rendered country guide (`/[locale]/countries/[slug]/`) | `src/pages/[locale]/countries/[slug].astro` (L108 header, L241 neighbors) | `<i class={`${country.icon} ...`} aria-hidden="true"></i>` (keep `metric.icon` at L120 untouched) |

### Phase 1.1 — ISO 3166-1 alpha-2 mapping (`src/data/countryCodes.ts`)

Create `src/data/countryCodes.ts` mapping all 200 canonical English country keys to
lowercase 2-letter codes:

```ts
export const COUNTRY_ISO_CODES: Record<string, string> = {
  Afghanistan: 'af',
  Albania: 'al',
  // ...
  "Côte d'Ivoire": 'ci',
  Kosovo: 'xk', // user-assigned code; flag-icons includes xk.svg
  // ...all 200 keys
};

export function getCountryFlagUrl(countryName: string): string | undefined {
  const code = COUNTRY_ISO_CODES[countryName];
  return code ? `/flags/${code}.svg` : undefined;
}
```

- Keys must match `COUNTRY_DATABASE` + `GLOBAL_COUNTRY_METADATA` 1:1 (including
  `"Côte d'Ivoire"`).
- Keep `icon` on `CountryData` intact initially (either as fallback if a flag fails to
  load or until all call sites are migrated).

### Phase 1.2 — Vendor only the 200 needed SVGs into `public/flags/`

Source SVGs from [`flag-icons`](https://github.com/lipis/flag-icons) (MIT license, clean
`4×3` viewBox `0 0 640 480` vectors, includes `xk.svg` for Kosovo):

1. Extract only the 200 codes present in `COUNTRY_ISO_CODES` from `flag-icons/flags/4x3/`
   into `public/flags/<code>.svg` via a small one-off/repeatable script (no need to ship
   `flag-icons` CSS or unused territory flags in the runtime bundle).
2. Record MIT attribution for `flag-icons` (e.g. in `public/flags/LICENSE` or the about
   page credits, alongside existing data attributions; remember to exclude any non-SVG
   file from precache if placed in `public/`).

### Phase 1.3 — Flag rendering helper & visual rules

Render flags as standard `<img>` elements with explicit `4:3` dimensions so there is zero
Cumulative Layout Shift (CLS) and clean styling against white surfaces:

```html
<img
  src="/flags/jp.svg"
  width="24"
  height="18"
  alt=""
  aria-hidden="true"
  loading="lazy"
  decoding="async"
  class="inline-block w-6 h-[18px] rounded-[3px] object-cover ring-1 ring-black/10 shrink-0"
/>
```

Key UI rules:
- **Border ring (`ring-1 ring-black/10`):** Mandatory so flags with white edges or fields
  (Japan, South Korea, Indonesia, Poland, Finland, Vatican City) stay crisp on white cards.
- **Accessibility (`alt=""` + `aria-hidden="true"`):** Every render site sits immediately
  adjacent to the visible country name; empty `alt` prevents screen readers from reading
  `"Japan Japan"`.
- **Loading:** Omit `loading="lazy"` on above-the-fold hero headers
  (`[slug].astro` L108, dossier `#panel-icon`); keep `loading="lazy"` on list/grid items
  (directory, search results, neighbors, quiz cards).
- **Dossier `#panel-icon` container (`CountryPanel.astro` L16):** Replace the `w-7 h-7
  rounded-full bg-[#e8f0fe]` circle treatment with a clean rectangular flag slot (or keep
  the pill only as a fallback when no flag URL exists) so `4×3` flags aren't clipped into
  circles.

### Phase 1.4 — PWA & Service Worker (`astro.config.mjs` + `src/sw.ts`)

`astro.config.mjs` currently precaches `'**/*.{js,css,svg,woff2}'`. Without an exclusion,
Workbox would add all 200 files under `public/flags/*.svg` to `__WB_MANIFEST` and download
200 requests during initial SW install.

1. **`astro.config.mjs` (`buildSW`):** Add `globIgnores: ['flags/**']` so the precache
   remains strictly the app shell + top-level brand SVGs (`logo.svg`, `long-logo.svg`,
   `favicon.svg`).
2. **`src/sw.ts` (optional offline polish):** Register a lightweight runtime cache route
   for visited flags so countries a user has already viewed still show flags offline:

   ```ts
   registerRoute(
     ({ url }) => url.origin === self.location.origin && url.pathname.startsWith('/flags/'),
     new StaleWhileRevalidate({
       cacheName: 'country-flags',
       plugins: [
         new ExpirationPlugin({ maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 90 }),
         new CacheableResponsePlugin({ statuses: [200] }),
       ],
     }),
     'GET',
   );
   ```

### Phase 1.5 — QC & Verification Gates

1. **`scripts/qc-country-flags.mjs`:** Assert that:
   - Every country in `COUNTRY_DATABASE` + `GLOBAL_COUNTRY_METADATA` (all 200) has an
     entry in `COUNTRY_ISO_CODES`.
   - No duplicate ISO codes exist across distinct countries.
   - Every mapped `public/flags/<code>.svg` file exists, is non-empty valid SVG, and no
     orphan SVGs sit in `public/flags/`.
2. **Build & SW manifest check:** Run `npm run build` and inspect `dist/sw.js` to confirm
   `flags/` URLs do **not** appear in the precache manifest (`__WB_MANIFEST`).
3. **Runtime smoke test:** Because Vite strips TypeScript types without checking imports,
   open `/en/`, `/vi/`, `/en/countries/`, and a country dossier in the browser (`npx astro
   dev --background`) to verify search, quiz results, and dossier headers render cleanly.

---

## Part 2 — Future Blog & Editorial Images (Cloudflare R2)

When blog posts in `src/content/blog/{en,vi}/` begin including photography, diagrams, or
per-post social preview covers:

### Storage & Delivery

- **Host:** Cloudflare R2 bucket bound to a custom subdomain (`https://media.tuididau.com`).
  - Free egress, 10 GB free storage, edge-cached globally by Cloudflare.
  - Suggested object key layout:
    - `blog/<slug>/<name>.webp` — in-article and hero display images (shared by both
      `en/<slug>.md` and `vi/<slug>.md`).
    - `blog/<slug>/og-<YYYY-MM>.jpg` — `1200×630` social share image when a post needs a
      custom `og:image` (JPG/PNG preferred over WebP for maximum social scraper
      compatibility; bump filename suffix whenever bytes change, matching the repo's
      social-preview caching rule).

### Local Upload Workflow (`scripts/upload-media.mjs`)

Rather than committing raw images or fetching remote originals on every Vercel cold build:

1. Keep raw source photos outside Git (or in a gitignored `.media-staging/` folder).
2. Add a small CLI script `scripts/upload-media.mjs` using `sharp` (already present via
   Astro) + S3-compatible R2 credentials from `.env.local` (gitignored):
   - Resizes body images (e.g. max `1600px` wide, WebP quality ~82).
   - Optionally exports a `1200×630` center-cropped JPG for `og:image`.
   - Uploads to R2 with `Cache-Control: public, max-age=31536000, immutable`.
   - Prints ready-to-paste Markdown (`![alt](https://media.tuididau.com/blog/<slug>/...)`)
     with intrinsic dimensions.

### Astro Blog Schema & Template Wiring (when needed)

1. **`src/content.config.ts`:** Extend the `blog` schema with optional fields:
   ```ts
   cover: z.string().url().optional(),     // WebP hero image on media.tuididau.com
   coverAlt: z.string().optional(),
   ogImage: z.string().url().optional(),   // 1200×630 JPG/PNG for social scrapers
   ```
2. **`src/pages/[locale]/blog/[slug].astro` & `src/layouts/Layout.astro`:**
   - If `post.data.ogImage` is set, pass it to `Layout.astro` (`ogImage` prop — widening
     it to accept a full `https://` URL or relative public filename) and to
     `BlogPosting.image` in JSON-LD so both stay in sync.
   - Otherwise fall back to the site-wide `og-image-<YYYY-MM>.png`.
