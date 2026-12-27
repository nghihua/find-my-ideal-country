// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync, readdirSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { AstroPWAIntegration as AstroPWA } from '@vite-pwa/astro';

// Build-time metadata for clean sitemap <lastmod> and hreflang parity.
const enBlogSlugs = new Set(
  readdirSync('./src/content/blog/en')
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.slice(0, -3)),
);
const EN_BLOG_PAGES = Math.max(1, Math.ceil(enBlogSlugs.size / 10));

const blogLastmod = new Map();
for (const loc of ['en', 'vi']) {
  for (const file of readdirSync(`./src/content/blog/${loc}`)) {
    if (!file.endsWith('.md')) continue;
    const raw = readFileSync(`./src/content/blog/${loc}/${file}`, 'utf8');
    const updated = raw.match(/^updatedDate:\s*([^\n]+)/m)?.[1];
    const pub = raw.match(/^pubDate:\s*([^\n]+)/m)?.[1];
    const dateStr = (updated ?? pub ?? '').trim().replace(/^["']|["']$/g, '');
    const parsed = dateStr ? new Date(dateStr) : null;
    if (parsed && !Number.isNaN(parsed.valueOf())) {
      blogLastmod.set(`/${loc}/blog/${file.slice(0, -3)}/`, parsed.toISOString());
    }
  }
}

const DEFAULT_LASTMOD = new Date().toISOString();

// https://astro.build/config
export default defineConfig({
  site: 'https://tuididau.com',
  integrations: [
    sitemap({
      // Exclude redirecting noindex root URL (vercel.json 301s / -> /en/).
      filter: (page) => page !== 'https://tuididau.com/',
      i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi' } },
      serialize(item) {
        const url = new URL(item.url);
        const path = url.pathname;
        // Attach accurate <lastmod>.
        if (blogLastmod.has(path)) {
          item.lastmod = blogLastmod.get(path);
        } else {
          item.lastmod = DEFAULT_LASTMOD;
        }
        // Strip nonexistent EN hreflang alternates on VI-only blog posts & extra pagination pages.
        const blogPostMatch = path.match(/^\/vi\/blog\/([^/]+)\/$/);
        if (blogPostMatch && !enBlogSlugs.has(blogPostMatch[1]) && Array.isArray(item.links)) {
          item.links = item.links.filter((link) => link.lang !== 'en');
        }
        const blogPageMatch = path.match(/^\/vi\/blog\/page\/(\d+)\/$/);
        if (blogPageMatch && Number(blogPageMatch[1]) > EN_BLOG_PAGES && Array.isArray(item.links)) {
          item.links = item.links.filter((link) => link.lang !== 'en');
        }
        return item;
      },
    }),
    // Service worker only — the web app manifest stays hand-maintained in
    // public/site.webmanifest (linked from Layout.astro), so manifest: false.
    //
    // buildSW: the SW source is src/sw.ts (TypeScript, bundled by the
    // plugin), NOT workbox generateSW. Route order matters and generateSW
    // hardcodes its navigateFallback NavigationRoute FIRST, which then
    // shadows every other navigation route — on the live site every
    // guide/blog/language link loaded the app shell instead of its page.
    // src/sw.ts registers network → cache → precached-shell in the right
    // order. (vite-pwa v1 renamed the API: a TS SW source must use
    // strategies: 'buildSW'; 'injectManifest' is only for injecting a
    // manifest into an already-built service worker.)
    AstroPWA({
      registerType: 'autoUpdate',
      manifest: false,
      strategies: 'buildSW',
      buildSW: {
        swSrc: 'src/sw.ts',
        // App shell only: hashed build assets + named icons + the /en shell;
        // visited HTML pages are runtime-cached by src/sw.ts, the 425
        // pre-rendered guide pages are deliberately NOT precached (~20 MB).
        // PNG icons are listed by name so the heavy images (og-image,
        // logo.png, thumbnail.png) stay out of the precache.
        globPatterns: [
          '**/*.{js,css,svg,woff2}',
          'en/index.html',
          'favicon.ico',
          'apple-touch-icon.png',
          'favicon-16x16.png',
          'favicon-32x32.png',
          'android-chrome-192x192.png',
          'android-chrome-512x512.png',
          'maskable-icon-512x512.png',
        ],
        // Keep the 200 vendored country flags (~1.3 MB raw) out of the initial
        // app-shell precache; src/sw.ts runtime-caches visited flags instead.
        globIgnores: ['flags/**'],
      },
      // Registration is done by src/scripts/sw-register.ts via a plain
      // navigator.serviceWorker.register('/sw.js'); do not let the plugin
      // inject its own registerSW helper.
      injectRegister: false,
      devOptions: { enabled: false },
    }),
  ],
  // Native i18n routing: /en/ and /vi/ are pre-rendered from
  // src/pages/[locale]/index.astro (see docs/i18n-plan.md, Phase 0).
  // The root redirect is NOT delegated to redirectToDefaultLocale: that mode
  // makes the i18n route claim "/" and PrerenderRouteConflict-warns against
  // the required src/pages/index.astro. Instead index.astro itself is a
  // static meta-refresh redirect page to /en/, which works on every static
  // host (the site deploys without an SSR adapter).
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
});
