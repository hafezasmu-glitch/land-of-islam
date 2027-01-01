# Migration Notes — what changed, and how existing data survives it

## Nothing existing was deleted, renamed, or restructured

This upgrade is additive. `PRESERVATION_CHECKLIST.md` at the project root
is the full audit that was done before any edit was made — every existing
feature, every `localStorage`/`IndexedDB` key, every route/anchor, and
every external data source was catalogued first specifically so this
upgrade would not collide with any of it.

## localStorage / IndexedDB — nothing renamed, nothing migrated-away-from

All pre-existing keys keep their exact names and shapes:

- `loi_bookmarks`, quiz progress/streak/achievement keys, theme/language
  preference, and every other original key are read and written exactly
  as before by the original code. The Phase-1 upgrade only ever *adds new*
  keys alongside them (`loi_learn_progress`, `loi_learn_notes`,
  `loi_quran_reader_prefs`, `loi_quran_last_read`, `loi_quran_ayah_notes`,
  `loi_daily_routine_<date>`, `loi_recent_searches`, `loi_reports_queue`),
  and the new dashboard/homepage widgets *read* the original keys (e.g.
  bookmark counts, quiz XP/streak) rather than duplicating or replacing
  them — see `assets/js/auth-dashboard.js`'s `bookmarkCounts()` /
  `safeJSON()` helpers and `assets/js/homepage-widgets.js`.
- IndexedDB (`offline-db.js`) is untouched — no schema version bump, no
  new object stores, no changed key paths.

## Guest data → cloud account: safe, opt-in, non-destructive

When Supabase is configured and a guest signs in for the first time,
`learning-paths.js`'s `offerGuestMerge()` (triggered by the Supabase
`SIGNED_IN` event in `auth-dashboard.js`) asks for confirmation before
`syncProgressCloud()` uploads local learning progress. Declining leaves
local data exactly as it was and does not touch the new (empty) account.
Nothing is ever silently overwritten in either direction. Bookmarks/notes/
quiz history remain local-only (localStorage) even for signed-in users in
this phase — the dashboard reads them directly rather than requiring a
cloud round-trip, so they display identically whether or not Supabase is
configured at all.

## Service worker cache version bump

`SHELL_CACHE`/`ASSET_CACHE` moved from `-v1` to `-v2`. This is required
because the app shell now includes `assets/css/upgrade.css` and 12 new JS
files — without a version bump, a browser with the site already installed
as a PWA would keep serving the old shell indefinitely and never fetch the
new files. The bump only affects which cache bucket the *shell* lives in;
it does not touch `PASSTHROUGH_HOSTS` (the live Quran/Hadith/Dua APIs),
which continue to be resolved offline-first through IndexedDB exactly as
before.

## The `_original_backup/` folder

Verbatim copies of `index.html`, `landofislam-original-backup.html`, and
`service-worker.js` as they existed before this upgrade began, kept for
recovery. **This folder should be excluded from the production deploy**
(it roughly doubles the deploy size and serves no purpose live) — see
`docs/CHANGELOG.md` and the packaging note in the delivered zip's root
README. Keep it somewhere safe outside the deploy target, not inside it.

## Anything that could theoretically look like a regression

Two real UI bugs were found and fixed during this upgrade's own testing
(not reported by a user — this is a from-scratch build with automated
QA), both isolated to newly-added UI and confirmed not to affect any
pre-existing feature:

1. The Explore mega-menu button briefly reused the same house icon as the
   Home link (cosmetic only, fixed before delivery).
2. On phones ≤760px wide, the new header "Sign in" pill combined with the
   pre-existing icon buttons overflowed the header row, which visually
   pushed the theme-toggle/hamburger buttons out of the visible area.
   Fixed by hiding that specific header button below 760px, since the
   pre-existing hamburger drawer and the new mobile bottom nav both
   already surface the same "Sign in / Dashboard" action at that width.

See `docs/REGRESSION_TEST_REPORT.md` for the full test matrix that caught
these and confirmed no pre-existing feature was affected.
