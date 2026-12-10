// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { AstroPWAIntegration as AstroPWA } from '@vite-pwa/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://tuididau.com',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi' } } }),
    // Service worker only — the web app manifest stays hand-maintained in
    // public/site.webmanifest (linked from Layout.astro), so manifest: false.
    AstroPWA({
      registerType: 'autoUpdate',
      manifest: false,
      workbox: {
        // App shell only: hashed build assets + /en/ as the offline fallback;
        // visited HTML pages are runtime-cached below, so guide pages the user
        // has seen keep working offline. The 425 pre-rendered guide pages are
        // deliberately NOT precached (that would be ~20 MB). PNG icons are
        // listed by name so the heavy images (og-image, logo.png,
        // thumbnail.png) stay out of the precache.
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
        // Matches the precache key `en` (from en/index.html); workbox's
        // createHandlerBoundToURL does NOT strip the trailing slash, so '/en/'
        // here would throw "URL is not precached" when the SW evaluates.
        navigateFallback: '/en',
        runtimeCaching: [
          {
            // Visited pages work offline: serve from cache when the network
            // is slow or unreachable.
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'navigations',
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            // Google Fonts CSS, font binaries and Font Awesome live on CDNs;
            // cache them so the offline shell keeps its typography and icons.
            // Status 0 = opaque cross-origin responses (no-cors font fetches).
            urlPattern: /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)\//,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'cdn-fonts',
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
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
