import { COUNTRY_DATABASE } from '../data/countries';
import { getQuizQuestions } from '../data/quiz';
import type { CountryData } from '../data/countries';
import { getCompleteCountryProfile, getAllGlobalCountries, GLOBAL_COUNTRY_METADATA } from '../data/globalCountries';
import {
  initWorldMap,
  zoomToFeature,
  zoomToCountryPoint,
  resetZoomTransform,
  getFallbackRegion,
  resolveDisplayName,
  worldFeatures,
  svg,
} from './map';
import { renderCountryDossier, closeCountryPanel } from './dossier';
import { initQuiz, openQuiz, closeQuiz, restoreQuizResults, openFollowScreenDev } from './quiz';
import { loadQuizAnswers } from './quizStore';
import { initSearch } from './search';
import type { SearchEntry } from './search';
import { showToast } from './toast';
import { countrySlug } from './countrySlug';
import { initAuthorModal } from './author';
import { watchScrollFade } from './scrollAffordance';
import { initWebMcp, showCompareDeepLinkModal } from './webmcp';
import { initLocale, localeFromDocument, getLocale, t } from '../i18n';
import { getLocalizedName } from '../i18n/countryNames';
import { loadContentLocale } from '../data/content';

declare const d3: any;

// Build complete dossier object using global profile engine
function getCountryProfile(feature: any): CountryData {
  const rawName: string = feature.properties.name || t('app.unknownTerritory');
  const name = resolveDisplayName(rawName);
  const centroid = d3.geoCentroid(feature);
  const region = getFallbackRegion(centroid);
  return getCompleteCountryProfile(name, region, centroid, getLocale());
}

function selectCountry(feature: any) {
  zoomToFeature(feature);
  const profile = getCountryProfile(feature);
  renderCountryDossier(profile);
}

/** Map a display name to its catalog key. Keys are the lookup IDs for
 *  COUNTRY_DATABASE and GLOBAL_COUNTRY_METADATA, and one metadata entry
 *  ("Sao Tome and Principe") keys ASCII while displaying with diacritics —
 *  so a profile assembled by display name would silently fall back to the
 *  regional template. Keys and map-territory names pass through unchanged. */
function resolveCatalogKey(name: string): string {
  if (GLOBAL_COUNTRY_METADATA[name] || COUNTRY_DATABASE[name]) return name;
  const hit = Object.entries(GLOBAL_COUNTRY_METADATA).find(([, meta]) => meta.name === name);
  return hit ? hit[0] : name;
}

/**
 * Select a country by display name. Zooms the map when geometry exists; for
 * catalog-only countries missing from the coarse map geometry (e.g. Singapore,
 * Andorra), zooms to their real-world coordinates with a dot marker. Returns
 * whether the map moved.
 */
function selectCountryByName(name: string): boolean {
  const feature = worldFeatures.find((f: any) => resolveDisplayName(f.properties.name || "") === name);
  if (feature) {
    selectCountry(feature);
    return true;
  }
  const didZoom = zoomToCountryPoint(name);
  renderCountryDossier(getCompleteCountryProfile(resolveCatalogKey(name), 'Europe', [0, 0], getLocale()));
  return didZoom;
}

function resetZoom() {
  resetZoomTransform();
  closeCountryPanel();
}

function flyToCountry(countryName: string) {
  closeQuiz();
  const didZoom = selectCountryByName(countryName);
  showToast(didZoom ? t('app.toast.zooming', { name: countryName }) : t('app.toast.showingProfile', { name: countryName }));
}

let searchEntriesCache: { featuresLength: number; entries: SearchEntry[] } | null = null;

/**
 * Searchable names = the full country catalog (Tier 1 + Tier 2) plus any map-only
 * territories, with raw TopoJSON names kept as searchable aliases. Rebuilt once the
 * map finishes loading (worldFeatures grows from [] to its full size).
 */
function getSearchEntries(): SearchEntry[] {
  if (searchEntriesCache?.featuresLength === worldFeatures.length) {
    return searchEntriesCache.entries;
  }

  const rawByDisplayName = new Map<string, string>();
  for (const f of worldFeatures) {
    const rawName: string = f.properties.name || "";
    const displayName = resolveDisplayName(rawName);
    if (displayName && !rawByDisplayName.has(displayName)) {
      rawByDisplayName.set(displayName, rawName);
    }
  }

  const entries: SearchEntry[] = [];
  const seen = new Set<string>();
  for (const country of getAllGlobalCountries(getLocale())) {
    const localized = getLocalizedName(country.name, getLocale());
    entries.push({
      name: country.name,
      displayName: localized === country.name ? undefined : localized,
      icon: country.icon,
      rawName: rawByDisplayName.get(country.name),
      guide: true,
    });
    seen.add(country.name);
  }
  for (const [displayName, rawName] of rawByDisplayName) {
    if (!seen.has(displayName)) {
      entries.push({ name: displayName, rawName });
      seen.add(displayName);
    }
  }

  searchEntriesCache = { featuresLength: worldFeatures.length, entries };
  return entries;
}

window.addEventListener('load', async () => {
  // App boot preload (docs/i18n-plan.md §3.4): resolve the locale and load its
  // dictionary + prose chunk once, before any UI renders, so every later call
  // to getCompleteCountryProfile()/t() stays synchronous in memory.
  const locale = await initLocale(localeFromDocument());
  await loadContentLocale(locale);
  initAuthorModal();

  // Init subsystems
  // Quiz content is locale-selected like the dictionary (runtime chunk for vi);
  // loaded once on boot so quiz rendering stays synchronous afterwards.
  initQuiz(await getQuizQuestions(locale), () => {
    const catalog = getAllGlobalCountries(getLocale());
    const catalogNames = new Set(catalog.map(c => c.name));
    
    // Merge any additional map features loaded from world-atlas
    if (worldFeatures && worldFeatures.length > 0) {
      worldFeatures.forEach((f: any) => {
        const name = resolveDisplayName(f.properties.name || "");
        if (name && !catalogNames.has(name)) {
          catalog.push(getCountryProfile(f));
          catalogNames.add(name);
        }
      });
    }

    return catalog;
  }, flyToCountry);

  initSearch(getSearchEntries, selectCountryByName);

  await initWorldMap(selectCountry, resetZoom);

  // Deep links:
  // - ?country={slug} pre-selects the country in the interactive map (used by
  //   the static country-guide pages).
  // - ?quiz=1 (or ?quiz=true) opens the lifestyle quiz modal right away (used
  //   by the landing page's quiz-first CTAs).
  const params = new URLSearchParams(window.location.search);
  const deepLinkSlug = params.get('country');
  if (deepLinkSlug) {
    const match = getAllGlobalCountries(getLocale()).find(
      (country) => countrySlug(country.name) === deepLinkSlug,
    );
    if (match) selectCountryByName(match.name);
  }
  const openQuizParam = params.get('quiz');
  if (openQuizParam === '1' || openQuizParam === 'true') {
    openQuiz();
  }
  const compareParam = params.get('compare');
  if (compareParam) {
    const catalog = getAllGlobalCountries(getLocale());
    const compareCountries = compareParam
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .map((slug) => catalog.find((c) => countrySlug(c.name) === slug))
      .filter((c): c is CountryData => Boolean(c));
    if (compareCountries.length >= 2) showCompareDeepLinkModal(compareCountries);
  }
  initWebMcp();

  // Event listeners
  document.getElementById('close-panel-btn')!.addEventListener('click', closeCountryPanel);
  document.getElementById('reset-zoom-btn')!.addEventListener('click', resetZoom);
  document.getElementById('open-quiz-btn')!.addEventListener('click', openQuiz);
  document.getElementById('close-quiz-btn')!.addEventListener('click', closeQuiz);

  // Dev-only: floating shortcut that opens the quiz's follow interstitial
  // directly, skipping the question flow. Never ships in a production build.
  if (import.meta.env.DEV) {
    const devBtn = document.createElement('button');
    devBtn.id = 'dev-follow-screen-btn';
    devBtn.textContent = 'DEV: Follow screen';
    devBtn.className = 'fixed bottom-20 left-4 z-40 px-3 py-1.5 rounded-full bg-[#fbbc04] text-[#202124] text-xs font-semibold shadow-[0_2px_6px_rgba(0,0,0,0.3)] hover:bg-[#f9ab00] transition-colors';
    devBtn.addEventListener('click', openFollowScreenDev);
    document.body.appendChild(devBtn);
  }

  // Refresh persistence: re-render the results screen from the last completed
  // quiz (quizStore). Runs after the map loads so world-only extras (scored by
  // the original run) are in the catalog and the restored ranking matches.
  const savedQuiz = loadQuizAnswers();
  if (savedQuiz) restoreQuizResults(savedQuiz.answers);

  // Scroll affordance: faded edges stand in for mobile auto-hiding scrollbars.
  watchScrollFade(document.getElementById('quiz-body')!);
  watchScrollFade(document.getElementById('panel-scroll')!);
  watchScrollFade(document.getElementById('panel-content')!);
  watchScrollFade(document.getElementById('author-body')!);

  // Handle responsive resize
  window.addEventListener('resize', () => {
    const container = document.getElementById('map-container');
    if (svg && container) {
      svg.attr("viewBox", [0, 0, container.clientWidth, container.clientHeight]);
    }
  });
});
