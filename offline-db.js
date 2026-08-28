/* ============================================================
   LAND OF ISLAM — OFFLINE / PWA SYSTEM
   offline-db.js
   Added without modifying existing visual/content architecture.

   A small, dependency-free IndexedDB wrapper used by the offline
   reading system. Exposes a single global: window.LOIOfflineDB

   Database: LandOfIslamOfflineDB
   Stores:
     - quran            (key: surah number)            -> merged ar/en/bn ayahs for a surah
     - hadith           (key: "collection-number")      -> a single verified hadith record
     - hadithMeta       (key: collection key)            -> [v2, HADITH LIBRARY UPGRADE] cached real
                                                             book/chapter map + last_hadithnumber for a
                                                             downloaded collection (see hadith-library.js)
     - duas             (key: category shortcut)        -> a dua category's items
     - offlineSections  (key: section id)                -> download/progress state per section
     - contentVersions  (key: data-type key)             -> version bookkeeping for "check updates"
     - downloads        (key: "manifest")                -> the overall resumable download manifest
     - settings         (key: setting name)               -> small technical flags (NOT theme/lang —
                                                             those remain in localStorage untouched)

   Every public method fails soft: if IndexedDB is unavailable
   (private/incognito mode in some browsers, disabled storage,
   quota errors, etc.) methods resolve to null / false instead of
   throwing, so the rest of the site never crashes because of this
   file. No existing localStorage key used by the site is ever
   touched from here.

   [HADITH LIBRARY UPGRADE] DB_VERSION bumped 1 -> 2 to add the
   'hadithMeta' store ONLY. The upgrade loop below only ever CREATES
   a missing store (`if (!db.objectStoreNames.contains(name))`) — it
   never drops or rewrites an existing one, so every already-downloaded
   quran/hadith/dua record, every bookmark-independent offline state,
   and the whole 'hadith' store's existing curated records survive
   this migration untouched. This is a safe, additive IndexedDB
   migration per the Hadith Library upgrade brief.
   ============================================================ */
(function () {
  'use strict';

  const DB_NAME = 'LandOfIslamOfflineDB';
  const DB_VERSION = 2;
  const STORES = ['quran', 'hadith', 'hadithMeta', 'duas', 'offlineSections', 'contentVersions', 'downloads', 'settings'];

  let dbPromise = null;
  let idbSupported = true;
  try {
    idbSupported = !!window.indexedDB;
  } catch (e) {
    idbSupported = false;
  }

  function openDB() {
    if (!idbSupported) return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      let req;
      try {
        req = window.indexedDB.open(DB_NAME, DB_VERSION);
      } catch (e) {
        resolve(null);
        return;
      }
      req.onupgradeneeded = function (ev) {
        const db = ev.target.result;
        STORES.forEach((name) => {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, { keyPath: 'id' });
          }
        });
      };
      req.onsuccess = function () {
        const db = req.result;
        db.onversionchange = function () { try { db.close(); } catch (e) {} };
        resolve(db);
      };
      req.onerror = function () { resolve(null); };
      req.onblocked = function () { /* another tab holding an old version — ignore, will retry later */ };
    });
    return dbPromise;
  }

  function tx(storeName, mode) {
    return openDB().then((db) => {
      if (!db) return null;
      try {
        return db.transaction(storeName, mode).objectStore(storeName);
      } catch (e) {
        return null;
      }
    });
  }

  function idbGet(storeName, id) {
    return tx(storeName, 'readonly').then((store) => {
      if (!store) return null;
      return new Promise((resolve) => {
        try {
          const r = store.get(id);
          r.onsuccess = () => resolve(r.result || null);
          r.onerror = () => resolve(null);
        } catch (e) { resolve(null); }
      });
    }).catch(() => null);
  }

  function idbPut(storeName, value) {
    return tx(storeName, 'readwrite').then((store) => {
      if (!store) return false;
      return new Promise((resolve) => {
        try {
          const r = store.put(value);
          r.onsuccess = () => resolve(true);
          r.onerror = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    }).catch(() => false);
  }

  function idbDelete(storeName, id) {
    return tx(storeName, 'readwrite').then((store) => {
      if (!store) return false;
      return new Promise((resolve) => {
        try {
          const r = store.delete(id);
          r.onsuccess = () => resolve(true);
          r.onerror = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    }).catch(() => false);
  }

  function idbGetAll(storeName) {
    return tx(storeName, 'readonly').then((store) => {
      if (!store) return [];
      return new Promise((resolve) => {
        try {
          const r = store.getAll();
          r.onsuccess = () => resolve(r.result || []);
          r.onerror = () => resolve([]);
        } catch (e) { resolve([]); }
      });
    }).catch(() => []);
  }

  // [HADITH LIBRARY UPGRADE] Prefix-range helpers, used to scope queries to
  // one Hadith collection (e.g. all keys "hadith-bukhari-*") without a
  // dedicated secondary index and without loading the WHOLE hadith store
  // into memory. Safe for any key scheme using a stable "<prefix>-" lead-in.
  function prefixRange(prefix) {
    try { return IDBKeyRange.bound(prefix, prefix + '￿'); } catch (e) { return null; }
  }
  function idbGetAllByPrefix(storeName, prefix) {
    const range = prefixRange(prefix);
    return tx(storeName, 'readonly').then((store) => {
      if (!store || !range) return [];
      return new Promise((resolve) => {
        try {
          const r = store.getAll(range);
          r.onsuccess = () => resolve(r.result || []);
          r.onerror = () => resolve([]);
        } catch (e) { resolve([]); }
      });
    }).catch(() => []);
  }
  function idbCountByPrefix(storeName, prefix) {
    const range = prefixRange(prefix);
    return tx(storeName, 'readonly').then((store) => {
      if (!store || !range) return 0;
      return new Promise((resolve) => {
        try {
          const r = store.count(range);
          r.onsuccess = () => resolve(r.result || 0);
          r.onerror = () => resolve(0);
        } catch (e) { resolve(0); }
      });
    }).catch(() => 0);
  }
  function idbDeleteByPrefix(storeName, prefix) {
    const range = prefixRange(prefix);
    return tx(storeName, 'readwrite').then((store) => {
      if (!store || !range) return false;
      return new Promise((resolve) => {
        try {
          const r = store.delete(range);
          r.onsuccess = () => resolve(true);
          r.onerror = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    }).catch(() => false);
  }

  function idbClear(storeName) {
    return tx(storeName, 'readwrite').then((store) => {
      if (!store) return false;
      return new Promise((resolve) => {
        try {
          const r = store.clear();
          r.onsuccess = () => resolve(true);
          r.onerror = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    }).catch(() => false);
  }

  /* ---------- Quran ---------- */
  function getQuranSurah(surahNum) {
    return idbGet('quran', 'surah-' + surahNum).then((rec) => (rec && rec.ayahs) ? rec : null);
  }
  function putQuranSurah(surahNum, ayahs) {
    return idbPut('quran', {
      id: 'surah-' + surahNum,
      surahNum: surahNum,
      ayahs: ayahs,
      source: 'Al Quran Cloud (api.alquran.cloud)',
      editions: { ar: 'quran-uthmani', en: 'en.sahih', bn: 'bn.bengali' },
      downloadedAt: Date.now()
    });
  }
  function getAllQuranSurahs() { return idbGetAll('quran'); }

  /* ---------- Hadith ---------- */
  function hadithKey(collection, number) { return 'hadith-' + collection + '-' + number; }
  function getHadith(collection, number) {
    return idbGet('hadith', hadithKey(collection, number));
  }
  function putHadith(collection, number, record) {
    return idbPut('hadith', Object.assign({}, record, {
      id: hadithKey(collection, number),
      collection: collection,
      number: number,
      source: 'hadith-api (fawazahmed0)',
      downloadedAt: Date.now()
    }));
  }
  function getAllHadith() { return idbGetAll('hadith'); }

  /* ---------- [HADITH LIBRARY UPGRADE] Collection-scoped Hadith access ----------
     Every bulk-downloaded hadith is still stored through putHadith() above,
     under the SAME "hadith-{collection}-{number}" id scheme already used by
     the pre-existing single-hadith fetchHadith() path — so a curated
     HADITH_REFS lookup and a full-collection download can never disagree
     about where a given hadith lives, and nothing here duplicates a record. */
  function getHadithsByCollection(collection) {
    return idbGetAllByPrefix('hadith', 'hadith-' + collection + '-');
  }
  function countHadithByCollection(collection) {
    return idbCountByPrefix('hadith', 'hadith-' + collection + '-');
  }
  // Removes only this collection's bulk hadith records (and its cached book
  // metadata) — never touches other collections, the curated featured set,
  // or (since bookmarks live in localStorage, not here) any bookmark.
  function deleteHadithCollection(collection) {
    return Promise.all([
      idbDeleteByPrefix('hadith', 'hadith-' + collection + '-'),
      idbDelete('hadithMeta', collection)
    ]).then(() => true).catch(() => false);
  }

  /* ---------- [HADITH LIBRARY UPGRADE] Collection metadata cache ----------
     Real, source-derived book/chapter map + total hadith count for one
     collection, captured from the source's own metadata the first time a
     collection is downloaded (see downloadHadithCollection in
     hadith-library.js). Never estimated, never hand-typed. */
  function getHadithCollectionMeta(collection) { return idbGet('hadithMeta', collection); }
  function putHadithCollectionMeta(collection, meta) {
    return idbPut('hadithMeta', Object.assign({}, meta, { id: collection, cachedAt: Date.now() }));
  }
  function getAllHadithCollectionMeta() { return idbGetAll('hadithMeta'); }

  /* ---------- Duas ---------- */
  function getDuaCategory(shortcut) {
    return idbGet('duas', 'dua-' + shortcut).then((rec) => (rec && rec.items) ? rec : null);
  }
  function putDuaCategory(shortcut, cat, items) {
    return idbPut('duas', {
      id: 'dua-' + shortcut,
      shortcut: shortcut,
      cat: cat,
      items: items,
      source: 'api.islamic.app /v1/dhikr',
      downloadedAt: Date.now()
    });
  }
  function getAllDuas() { return idbGetAll('duas'); }

  /* ---------- Section progress state (Quran / Hadith / Dua bulk downloads) ---------- */
  function getSectionState(section) { return idbGet('offlineSections', section); }
  function putSectionState(section, state) {
    return idbPut('offlineSections', Object.assign({}, state, { id: section, updatedAt: Date.now() }));
  }
  function getAllSectionStates() { return idbGetAll('offlineSections'); }

  /* ---------- Content version bookkeeping ---------- */
  function getContentVersion(key) { return idbGet('contentVersions', key); }
  function putContentVersion(key, version, meta) {
    return idbPut('contentVersions', Object.assign({ id: key, version: version, checkedAt: Date.now() }, meta || {}));
  }

  /* ---------- Resumable download manifest ---------- */
  function getManifest() {
    return idbGet('downloads', 'manifest').then((m) => m || {
      id: 'manifest',
      version: 1,
      quran: { completed: [], total: 114, status: 'not-downloaded' },
      hadith: { completed: [], total: 0, status: 'not-downloaded' },
      duas: { completed: [], total: 0, status: 'not-downloaded' },
      updatedAt: null
    });
  }
  function putManifest(manifest) {
    return idbPut('downloads', Object.assign({}, manifest, { id: 'manifest', updatedAt: Date.now() }));
  }

  /* ---------- Settings (technical flags only — never theme/lang/bookmarks) ---------- */
  function getSetting(key) { return idbGet('settings', key).then((r) => r ? r.value : null); }
  function setSetting(key, value) { return idbPut('settings', { id: key, value: value }); }

  /* ---------- Storage management ---------- */
  function estimateStorage() {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        return navigator.storage.estimate().catch(() => null);
      }
    } catch (e) {}
    return Promise.resolve(null);
  }
  function requestPersistentStorage() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        return navigator.storage.persist().catch(() => false);
      }
    } catch (e) {}
    return Promise.resolve(false);
  }

  /* Remove ONLY the downloadable Islamic-library datasets. Never touches
     localStorage (bookmarks, tasbih, quiz progress, theme, language). */
  function clearOfflineLibrary() {
    return Promise.all([
      idbClear('quran'),
      idbClear('hadith'),
      idbClear('hadithMeta'),
      idbClear('duas'),
      idbClear('offlineSections'),
      idbClear('contentVersions'),
      idbClear('downloads')
    ]).then(() => true).catch(() => false);
  }

  window.LOIOfflineDB = {
    isSupported: () => idbSupported,
    openDB,
    idbGet, idbPut, idbDelete, idbGetAll, idbClear,
    idbGetAllByPrefix, idbCountByPrefix, idbDeleteByPrefix,
    getQuranSurah, putQuranSurah, getAllQuranSurahs,
    getHadith, putHadith, getAllHadith, hadithKey,
    getHadithsByCollection, countHadithByCollection, deleteHadithCollection,
    getHadithCollectionMeta, putHadithCollectionMeta, getAllHadithCollectionMeta,
    getDuaCategory, putDuaCategory, getAllDuas,
    getSectionState, putSectionState, getAllSectionStates,
    getContentVersion, putContentVersion,
    getManifest, putManifest,
    getSetting, setSetting,
    estimateStorage, requestPersistentStorage,
    clearOfflineLibrary
  };
})();
