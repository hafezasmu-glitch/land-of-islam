/* ============================================================
   LAND OF ISLAM — OFFLINE / PWA SYSTEM
   service-worker.js
   Added without modifying existing visual/content architecture.

   Scope: application-shell caching + safe cache-version upgrades.
   This file deliberately does NOT cache the Quran/Hadith/Dua API
   responses (api.alquran.cloud, cdn.jsdelivr.net hadith-api,
   api.islamic.app) — those are resolved offline-first through
   IndexedDB by the page's own JS (see offline-db.js /
   offline-manager.js / the fetch* functions in index.html), which
   is the correct place for large structured, resumable, versioned
   Islamic datasets. This service worker only ever handles:
     - the app shell (this single HTML page + the two new JS files
       + the manifest + the local icon set)
     - Google Fonts + the site's existing remote logo, via a
       stale-while-revalidate runtime cache (best-effort; the site
       still renders correctly if these are unavailable)
   ============================================================ */

/* Bump these version suffixes to force old caches to be replaced —
   NOT to delete unrelated caches, only caches this file itself owns. */
const SHELL_CACHE = 'land-of-islam-shell-v2';
const ASSET_CACHE = 'land-of-islam-assets-v2';
const OWNED_CACHES = [SHELL_CACHE, ASSET_CACHE];
// v1 -> v2: PHASE-1 UPGRADE added assets/css/upgrade.css and the
// assets/js/*.js files below to the app shell. Bumping the cache name
// (not just adding URLs) guarantees every existing installed PWA
// discards its old shell cache on next activate and fetches the new
// files, rather than silently keeping a stale shell forever.

// Base scope this SW controls, e.g. "/" or "/some/subpath/" — derived at
// runtime so this works whether the site is deployed at a domain root or
// a Netlify sub-path, without hardcoding an absolute path.
const SCOPE = self.registration ? self.registration.scope : self.location.origin + '/';

const SHELL_URLS = [
  '', 'index.html', 'manifest.webmanifest', 'offline-db.js', 'offline-manager.js',
  'icons/icon-72.png', 'icons/icon-96.png', 'icons/icon-128.png', 'icons/icon-144.png',
  'icons/icon-152.png', 'icons/icon-192.png', 'icons/icon-384.png', 'icons/icon-512.png',
  'icons/icon-192-maskable.png', 'icons/icon-512-maskable.png', 'icons/apple-touch-icon.png',
  'icons/favicon-32.png', 'icons/favicon-16.png',
  /* PHASE-1 UPGRADE additions */
  'assets/css/upgrade.css',
  'assets/js/env.js', 'assets/js/i18n-extend.js', 'assets/js/supabase-client.js',
  'assets/js/source-verification.js', 'assets/js/report-modal.js',
  'assets/js/learning-paths.js', 'assets/js/learn-ui.js', 'assets/js/auth-dashboard.js',
  'assets/js/quran-hadith-upgrade.js', 'assets/js/homepage-widgets.js',
  'assets/js/nav-upgrade.js', 'assets/js/search-upgrade.js',
  'assets/data/hadith-index.js', 'assets/js/hadith-library.js'
].map(function (p) { return new URL(p, SCOPE).toString(); });

const RUNTIME_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'i.postimg.cc'];
// External data/media APIs the page already resolves offline-first via
// IndexedDB (or, for audio, intentionally requires a live connection —
// see AUDIO POLICY in the project brief). Never intercepted here.
const PASSTHROUGH_HOSTS = ['api.alquran.cloud', 'cdn.jsdelivr.net', 'api.islamic.app', 'cdn.islamic.network'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(function (cache) {
        // Cache each shell URL individually so one bad/missing file
        // (e.g. an icon not yet deployed) can't fail the whole install.
        return Promise.all(SHELL_URLS.map(function (url) {
          return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
        }));
      })
      .then(function () { return self.skipWaiting(); })
      .catch(function () { /* never block install on cache errors */ })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (names) {
        return Promise.all(
          names
            .filter(function (n) { return n.indexOf('land-of-islam-') === 0 && OWNED_CACHES.indexOf(n) === -1; })
            .map(function (n) { return caches.delete(n); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

function isNavigationRequest(request) {
  return request.mode === 'navigate' ||
    (request.method === 'GET' && request.headers.get('accept') && request.headers.get('accept').indexOf('text/html') !== -1);
}

// Network-first (with a timeout) for the HTML shell so users online
// always get the latest deployed page, falling back to the cached copy
// the instant the network is slow/unavailable — this is what makes
// "reopen the site with Wi-Fi off" work instead of showing the
// browser's generic offline error.
function networkFirstShell(request) {
  return new Promise(function (resolve) {
    let settled = false;
    const timeout = setTimeout(function () {
      if (settled) return;
      caches.match(request).then(function (cached) {
        if (cached) { settled = true; resolve(cached); }
      });
    }, 3000);

    fetch(request).then(function (response) {
      clearTimeout(timeout);
      if (settled) return;
      settled = true;
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
      }
      resolve(response);
    }).catch(function () {
      clearTimeout(timeout);
      if (settled) return;
      caches.match(request).then(function (cached) {
        settled = true;
        resolve(cached || caches.match(new URL('index.html', SCOPE).toString()));
      });
    });
  });
}

// Cache-first for this project's own static assets (JS/manifest/icons) —
// versioned by the cache name itself, refreshed in the background.
function cacheFirstStatic(request) {
  return caches.match(request).then(function (cached) {
    const network = fetch(request).then(function (response) {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
      }
      return response;
    }).catch(function () { return null; });
    return cached || network;
  });
}

// Stale-while-revalidate for Google Fonts + the existing remote logo —
// best-effort offline availability for branding/typography without
// ever blocking on them.
function staleWhileRevalidate(request) {
  return caches.open(ASSET_CACHE).then(function (cache) {
    return cache.match(request).then(function (cached) {
      const network = fetch(request).then(function (response) {
        // Cache successful (incl. opaque cross-origin) responses only.
        if (response && (response.ok || response.type === 'opaque')) {
          cache.put(request, response.clone()).catch(function () {});
        }
        return response;
      }).catch(function () { return cached; });
      return cached || network;
    });
  });
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return; // never intercept writes

  let url;
  try { url = new URL(request.url); } catch (e) { return; }

  // Let the site's own offline-first (IndexedDB) data layer handle these —
  // do not cache/intercept at the service-worker level.
  if (PASSTHROUGH_HOSTS.indexOf(url.hostname) !== -1) return;

  if (isNavigationRequest(request)) {
    event.respondWith(networkFirstShell(request));
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirstStatic(request));
    return;
  }

  if (RUNTIME_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // Any other cross-origin GET we don't specifically know about: leave
  // it to the network exactly as before this upgrade (no behavior change).
});
