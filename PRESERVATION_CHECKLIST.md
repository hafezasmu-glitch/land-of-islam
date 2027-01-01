# Land of Islam — Pre-Upgrade Audit & Preservation Checklist

Audited on 2026-09-11 from `landofislamupdated21.zip`. This document lists every
existing feature found in the project, its implementation location, and the
rule applied while upgrading: **never delete, shorten, or break any of this.**

## 1. Project shape

| File | Role | Size |
|---|---|---|
| `index.html` | The entire application: markup, CSS, and ~5,700 lines of JS in one inline `<script>` | 8,045 lines / 1.5 MB |
| `landofislam-original-backup.html` | An earlier snapshot, kept as a recovery copy | 6,961 lines |
| `service-worker.js` | PWA app-shell caching (network-first shell, cache-first static, stale-while-revalidate fonts/logo) | 176 lines |
| `offline-db.js` | Dependency-free IndexedDB wrapper (`window.LOIOfflineDB`), DB `LandOfIslamOfflineDB` v1, stores: `quran`, `hadith`, `duas`, `offlineSections`, `contentVersions`, `downloads`, `settings` | 273 lines |
| `offline-manager.js` | Offline Library UI/download manager built on `offline-db.js` | 634 lines |
| `manifest.webmanifest` | PWA manifest (name, icons, theme colors, standalone display) | 28 lines |
| `icons/` | Full icon set incl. maskable + favicons | 12 files |

**Action taken:** the original `index.html` and `landofislam-original-backup.html`
are preserved byte-for-byte as `_original_backup/` inside the delivered project
and are excluded from the deployable `dist/` build.

## 2. Live data sources already wired in (confirmed non-fabricated)

| Content | Source | Function |
|---|---|---|
| Quran Arabic/English/Bengali | api.alquran.cloud — editions `quran-uthmani`, `en.sahih`, `bn.bengali` | `fetchSurahAyahs()` (~line 3054) |
| Hadith (Bukhari, Abu Dawud) incl. scholarly grading | `cdn.jsdelivr.net/gh/fawazahmed0/hadith-api` | `fetchHadith()` (~line 3100) |
| Dua (Hisn al-Muslim, 268 duas / 132 categories) | `api.islamic.app/v1/dhikr` | `fetchDuas()` (~line 3143) |
| Quiz questions, 99 Names, History timeline, Prophets bios, Knowledge articles | Hand-authored in-file data arrays with source citations in each record | `QUIZ_QUESTIONS`, `NAMES99`, `HISTORY`, `PROPHETS`, `KNOWLEDGE_ARTICLES` |

Every fetch function is already **offline-first**: in-memory cache → IndexedDB
(`window.LOIOfflineDB`) → network, with successful network reads written back
to IndexedDB. This pattern is preserved unmodified; new features read from the
same cache rather than duplicating fetch logic.

## 3. Feature inventory (all confirmed present, all preserved)

- Quran reader with Arabic/English/Bengali, surah list (`SURAHS`), audio, bookmarks
- Hadith cards by category (`HADITH_CATS`, `HADITH_REFS`) with live grading
- Dua & Amal by category (`DUA_CATS`, `DUA_SHORTCUTS`)
- Islamic History timeline (`HISTORY`)
- Prophets & Messengers biographies + modal (`PROPHETS`, `#prophetModal`)
- Islamic Knowledge articles (`KNOWLEDGE_CATS`, `KNOWLEDGE_ARTICLES`)
- Islamic Quiz Arena: categories, difficulties, modes, achievements, questions,
  XP/level system (`LEVEL_TITLES`), streaks, mistake-practice, history —
  storage keys `loi_quiz_progress`, `loi_quiz_history`, `loi_quiz_achievements`,
  `loi_quiz_streak`, `loi_quiz_reports`
- Digital Tasbih with count/target/sound/vibration/stats — `loi_tasbih`
- 99 Names of Allah: search, categories (`NAMES_CAT`), detail modal, quiz,
  bookmarks, progress — `loi_names_progress`
- Offline Library (IndexedDB-backed download manager) — `offline-manager.js`
- PWA: manifest, service worker, install prompt, versioned cache upgrade
- Bangla / English / Arabic language system — `I18N_UI` object (~line 2372),
  `applyLanguage()` (~line 2591), `t()` (~line 2408), persisted in `loi_lang`
- Arabic RTL layout — `[dir="rtl"]` rules (~line 1324+)
- Light/dark theme — `data-theme` attribute, persisted in `loi_theme`
- Global bookmarks — `loi_bookmarks`
- Global search — `#searchModal`, `buildSearchIndex()`, `SEARCH_INDEX` (~line 7888)
- Contact form + WhatsApp hand-off (no server storage, by design)
- Reduced-motion support — multiple `@media(prefers-reduced-motion:reduce)` rules
- Responsive layouts, hero mosque animation, brand/logo/typography (Amiri, Reem Kufi, Outfit, Hind Siliguri, Scheherazade New)
- Existing SEO: `<title>`, meta description, favicons, theme-color

## 4. Every localStorage / IndexedDB key found (must never be renamed or dropped)

`loi_lang`, `loi_theme`, `loi_bookmarks`, `loi_names_progress`, `loi_tasbih`,
`loi_quiz_progress`, `loi_quiz_history`, `loi_quiz_achievements`,
`loi_quiz_streak`, `loi_quiz_reports`, plus IndexedDB DB `LandOfIslamOfflineDB`
(stores listed above). New features add **new, separate** keys
(`loi_learn_progress`, `loi_reports_queue`, `loi_auth_session_cache`,
`loi_recent_searches`, `loi_quran_reader_prefs`, `loi_daily_routine`) — nothing
existing is renamed, restructured, or migrated destructively.

## 5. Dependency map used while editing

- `index.html`'s single inline `<script>` (line 2363–8041) declares everything
  with `const`/`function` at top level. Because all page scripts are classic
  (non-module) scripts sharing one global scope, later `<script src="...">`
  tags **can** reference identifiers declared earlier (this is how
  `offline-db.js`/`offline-manager.js` already cooperate with the inline
  script via `window.LOIOfflineDB`). New feature files follow the same
  pattern instead of duplicating data or logic.
- `service-worker.js` explicitly passes through `api.alquran.cloud`,
  `cdn.jsdelivr.net`, `api.islamic.app`, `cdn.islamic.network` (data APIs) and
  only caches the app shell + fonts/logo. New static assets (new CSS/JS files)
  are added to `SHELL_URLS` and the cache version is bumped so the update
  ships safely to existing installs.
- `manifest.webmanifest` and icon set are unchanged.

## 6. What the upgrade does NOT touch

No existing `id`, function name, data array, translation key, or storage key
is renamed or removed. No Quran/Hadith/Dua text is regenerated. No existing
section is deleted — secondary destinations are additionally reachable from a
new "Explore" navigation grouping while remaining at their existing anchors
(`#history`, `#prophets`, `#knowledge`, `#quiz`, `#tasbih`, `#names`, `#about`,
`#contact`), so existing deep links and bookmarks keep working.
