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
     - the app shell (HTML, CSS, JS, fonts, manifest and icons)
     - the site's existing remote logo, via a
       stale-while-revalidate runtime cache (best-effort; the site
       still renders correctly if these are unavailable)
   ============================================================ */

/* scripts/build.js fills in the version (a hash of all files) and the file list, so every
   new deployment replaces the old cache by itself. */
const VERSION = 'dev';
const SHELL_CACHE = 'land-of-islam-shell-' + VERSION;
const ASSET_CACHE = 'land-of-islam-assets-v3';
const OWNED_CACHES = [SHELL_CACHE, ASSET_CACHE];

// Base scope this SW controls, e.g. "/" or "/some/subpath/" — derived at
// runtime so this works whether the site is deployed at a domain root or
// a Netlify sub-path, without hardcoding an absolute path.
const SCOPE = self.registration ? self.registration.scope : self.location.origin + '/';

const SHELL_URLS = [/*FILES*/].map(function (p) { return new URL(p, SCOPE).toString(); });

const RUNTIME_HOSTS = ['i.postimg.cc'];
// External data/media APIs the page already resolves offline-first via
// IndexedDB (or, for audio, intentionally requires a live connection —
// see AUDIO POLICY in the project brief). Never intercepted here.
const PASSTHROUGH_HOSTS = ['api.alquran.cloud', 'cdn.jsdelivr.net', 'api.islamic.app', 'cdn.islamic.network', 'api.quran.com', 'audio.qurancdn.com'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(function (cache) {
        // Cache each shell URL individually so one bad/missing file
        // (e.g. an icon not yet deployed) can't fail the whole install.
        return Promise.all(SHELL_URLS.map(function (url) {
          return cache.add(new Request(url, { cache: 'no-cache' })).catch(function () {});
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
        resolve(cached || caches.match(new URL('', SCOPE).toString()));
      });
    });
  });
}

// Cache-first for this project's own static assets. The cache belongs to one version of the
// site, so a file found in it is never out of date and is not asked for again.
function cacheFirstStatic(request) {
  return caches.match(request).then(function (cached) {
    return cached || fetch(request).then(function (response) {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
      }
      return response;
    });
  });
}

// Stale-while-revalidate for the existing remote logo —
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

  // Word-by-word data is stored by the reader itself.
  if (url.pathname.indexOf('/api/') === 0) return;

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

/* ---------- Prayer reminders (assets/js/reminders.js, supabase/functions/salah-push) ---------- */
importScripts('/assets/js/env.js', '/assets/js/salah-words.js');

self.addEventListener('push', function (event) {
  let d = {};
  try { d = event.data.json(); } catch (e) {}
  const l = Math.max(0, ['bn', 'en', 'ar'].indexOf(d.l)), n = self.LOISalahWords.note(d.k, d.n, d.d, l, d.p), prayer = d.n === 'begin' || d.n === 'late';
  event.waitUntil(self.registration.showNotification(n.title, {
    body: n.body, lang: ['bn', 'en', 'ar'][l], dir: l === 2 ? 'rtl' : 'ltr', icon: '/icons/icon-192.png', badge: '/icons/badge-96.png',
    tag: 'loi-salah', renotify: true, timestamp: Date.now(), data: { k: prayer ? d.k : '', d: d.d },
    actions: prayer ? [{ action: 'done', title: self.LOISalahWords.done[l] }] : []
  }));
});

// "I have prayed": remembered for the dashboard (which reads it on the next visit) and no second reminder for that prayer.
function prayed(d) {
  const env = self.LOI_ENV;
  return Promise.all([
    caches.open('loi-prayed').then(function (c) { return c.put('/prayed/' + d.d + '/' + d.k, new Response('1')); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); }).then(function (all) { all.forEach(function (c) { c.postMessage('loi-prayed'); }); }),
    self.registration.pushManager.getSubscription().then(function (s) {
      return s && fetch(env.SUPABASE_URL + '/rest/v1/rpc/loi_push_done', { method: 'POST', headers: { apikey: env.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_endpoint: s.endpoint, p_day: d.d, p_prayer: d.k }) });
    }).catch(function () {})
  ]);
}
self.addEventListener('notificationclick', function (event) {
  const d = event.notification.data || {};
  event.notification.close();
  if (event.action === 'done' && d.k) { event.waitUntil(prayed(d)); return; }
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (all) {
    const open = all.filter(function (c) { return new URL(c.url).pathname === '/dashboard'; })[0];
    return open ? open.focus() : self.clients.openWindow('/dashboard');
  }));
});
