// Custom service worker (built by @vite-pwa/astro in injectManifest mode).
// Hand-written so route ORDER is correct — generateSW hardcodes its
// navigateFallback NavigationRoute FIRST, which then intercepts every
// navigation (online included) and serves the precached shell; on the real
// site that made every guide/blog/language link load the app shell instead
// of its page (see AGENTS.md "PWA").
import { clientsClaim } from 'workbox-core';
import { precacheAndRoute, createHandlerBoundToURL } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { NetworkFirst, StaleWhileRevalidate } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: { url: string; revision: string | null }[];
};

// registerType 'autoUpdate': new SW versions activate immediately.
self.skipWaiting();
clientsClaim();

// App shell: hashed build assets + named icons + the /en shell page
// (precache key `en` → URL /en; trailing slash must NOT be added here,
// workbox does not strip it when matching).
precacheAndRoute(self.__WB_MANIFEST);

// Navigations: live page when online, visited page from cache when offline,
// and the precached /en shell as last resort. NetworkFirst rejects when both
// network and cache fail, so the catch serves the shell — never let a
// NavigationRoute come first: it would shadow this route entirely.
const shellHandler = createHandlerBoundToURL('/en');
registerRoute(
  ({ request }) => request.mode === 'navigate',
  async (options) => {
    try {
      return await new NetworkFirst({
        cacheName: 'navigations',
        networkTimeoutSeconds: 3,
        plugins: [
          new ExpirationPlugin({ maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 }),
          new CacheableResponsePlugin({ statuses: [200] }),
        ],
      }).handle(options);
    } catch {
      return shellHandler(options);
    }
  },
  'GET',
);

// Country flag SVGs in public/flags/ are excluded from the app-shell precache;
// cache visited flags on demand so revisited dossiers still show them offline.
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

// Google Fonts CSS/binaries and Font Awesome live on CDNs; cache them so the
// offline shell keeps its typography and icons. Status 0 = opaque
// cross-origin responses (no-cors font fetches).
registerRoute(
  /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)\//,
  new StaleWhileRevalidate({
    cacheName: 'cdn-fonts',
    plugins: [
      new ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30 }),
      new CacheableResponsePlugin({ statuses: [0, 200] }),
    ],
  }),
  'GET',
);
