# Changelog — Phase-1 World-Class Learning Platform Upgrade

All entries are additive/non-destructive unless explicitly noted (see
`docs/MIGRATION_NOTES.md` for the two small UI fixes made during this
upgrade's own testing).

## Offline library on phones, dua icon, journey line (2 January 2027)
- Offline library window: on phones the text has the full width, with the status and button below it. Before, they covered each other and the main button ran out of the window. What is always offline is now one list under one heading, and the progress line no longer shows `&middot;`.
- The offline badge and the short messages appear above the phone's bottom menu, not on it.
- One dua icon everywhere: two raised open hands, `#i-dua` at the top of `index.html`.
- "Our journey began" in the footer is a slim line with a crescent instead of a card.

## Actions for life, not for one day (2 January 2027)
- The line under the daily ayah and hadith is now “আজকে থেকে করণীয়” (from today on). All 75 actions were reworded in the three languages as habits to keep for life.

## Share images are simple posters (2 January 2027)
- The image of an ayah, hadith or dua is a flat poster: one colour world per prayer, one sun or moon and one small mosque, Arabic from the right edge and the translation from the left. The first version, with a rendered scene and a gold frame, was too busy and is gone.
- Headings and translation are in Hind Siliguri, which loads only when a poster is opened. Asr has its own colours now.
- The window opens with the colours of the prayer time it is now at the visitor's place, not always Isha.
- Long texts get smaller letters and a smaller picture, and are never shortened. All 75 days were tried in all sizes; one long hadith does not fit the square and the window then suggests Story.
- The image window opens above the hadith library, and Escape closes only the image window.
## The clock no longer runs hours ahead (2 January 2027)
- The site compares the device clock with the server's `Date`. It also added `Age`, but Vercel already sends the current time in `Date`, so the clock ran ahead by the age of the cached file (about 4 hours on 2 January). The current and next prayer, countdown, sky, dashboard and "since Maghrib" date were wrong; the prayer times themselves were right. Reminders due in the skipped hours could be left out.
- `Age` is no longer used, and a correction needs two answers whose `Date` moves on.
- `times.js` is now `prayer-times.js`, so that devices with the old offline copy get the new code at their first online visit.
- On the homepage, the sky of another prayer that a visitor taps goes back to the real one after 8 seconds.

## Share images are posters (2 January 2027)
- The image of an ayah, hadith or dua is now a poster: the rendered mosque by the lake seen through a gold arch with a girih border, in the light of the chosen prayer time. Translation and headings are in Anek Bangla. The daily ayah and hadith also carry their theme.
- The image window now opens above the hadith library, not behind it, and Escape closes only the image window.
- Three layouts in `share-image.js` (`LAYOUTS`): long texts get a smaller picture and smaller letters. The text is never shortened. All 75 days were tried in all sizes; three long hadiths do not fit the square and the window then suggests Story.

## Share images work again (2 January 2027)
- In the image window, any click other than on a sky was also read as a choice of sky, because `<html>` carries `data-theme` too. The image then failed, and a download was an empty file. Only the buttons are read now.

## A daily ayah and hadith for everyday life (2 January 2027)
- The homepage ayah and hadith are no longer picked by position. Each day has a theme from everyday life, with an ayah, a hadith from Bukhari or Muslim, and a small step for the day: 75 themes in `assets/data/daily.js`. How they were chosen and checked: `docs/DAILY.md`.
- The reference opens the ayah or the full hadith on the site. The day now changes at the visitor's midnight, also for the daily dua.

## Surah openings (2 January 2027)
- Every surah on `/quran` opens with one box (`surahOpening` in `assets/js/site.js`): Arabic and Bangla name, number, ayah count, Meccan or Medinan, and the Bismillah. The ayahs start below the box. In al-Fatihah the Bismillah in the box is ayah 1 itself, with its buttons, and the list goes on from ayah 2. At-Tawbah has none.
- The text source writes the Bismillah into ayah 1 of the other 112 surahs. `withoutBasmala` takes it out, also from text already saved on a device, so ayah 1 is also right when it is copied, shared or made into an image.
- The names of the sources moved to the end of the surah. Ayah counts and places of revelation were compared with the Quran.com data: all 114 agree.

## Duas with Bangla, sources and search (1 January 2027)
- 215 duas in 25 categories instead of 8 lists fetched from another site. Each has Arabic, Bangla and Latin pronunciation, Bangla and English meaning, and its source. A source opens the verse or hadith on this site. Hadith from the four Sunan show their grade.
- The duas are our own file, `assets/data/duas.js`, so they also work offline. Where they come from, how they were checked, and what still needs a scholar: `docs/DUAS.md`.
- A search box on the page, and single duas in the site search. The homepage dua now has its Bangla meaning.
- Saved duas have a new id (`dua-id-<number>`). Duas saved before this by their place in a list (`dua-<category>-<n>`) are no longer marked.

## Prayer reminders (1 January 2027)
- Visitors can turn on notifications for the prayers they choose, on the dashboard (`assets/js/reminders.js`). One when the time begins, and a second before it ends unless the prayer is marked: 30 minutes before the end, 20 for Fajr, and two and a half hours after Isha begins. The words are in `assets/js/salah-words.js`.
- The device works out the times and sends the moments of the next 30 days; every visit renews them. After 30 days without a visit one last notification asks to open the site.
- Signed-in visitors are called by their name, or by the name they choose for it (`call` in `loi_profile`); each device can turn this off (migration 0008).
- Supabase: migration 0007 (tables in the schema `private`, a job every minute) and the Edge Function `supabase/functions/salah-push`, which makes its own keys on its first run. To deploy it again: `supabase functions deploy salah-push --no-verify-jwt`.

## Dashboard as a profile page (1 January 2027)
- `/dashboard` replaces the dashboard window (`assets/js/dashboard.js`, `assets/css/dashboard.css`): name and picture before the homepage mosque, today's five prayers as doorways that light up, the last seven days, what to go on with, saved items, badges and the account. Kept out of search engines.
- `assets/js/profile.js`: name and picture, saved as `loi_profile`. The picture is made small in the browser and kept with the saved items, so there is no public file. Without an own picture the one from Google is shown.
- `assets/js/salah.js`: the prayer record (`loi_salah`) and the words of the reminders. Prayers that are not marked are never shown as missed.

## Speed, phones, and the khatm and hifz planners (1 January 2027)
- `/khatm`: choose a finishing day and get a share to read each day; missed pages are spread over the days left. `/hifz`: memorised portions come back for revision after 1, 2, 4, 7, 14, 30 and 60 days. Page and juz starts are in `assets/data/mushaf.js` (Madinah mushaf, compared in two sources). Saved as `loi_khatm` and `loi_hifz`, also in the account.
- English and Arabic article texts moved to `assets/data/translations.js` and load only for those languages; the Bangla articles moved to `assets/data/articles.js` and load after the first screen.
- Scripts for the first screen come first in `index.html`. The Quran, hadith and dua lists are fetched only when their page is opened. The headline font holds one weight, and phones get a smaller cloud picture.
- The service worker no longer downloads every file twice, and fonts and scene pictures are cached by the browser.
- Phones: text is at least 13px, targets are larger, form fields do not make iPhones zoom, the footer is shorter, and pages move less while loading.

## Visitor accounts (1 January 2027)
- Privacy policy and terms at `/privacy` and `/terms` (`assets/js/legal.js`). Update them when the site starts to store or send something else.
- Without `WHATSAPP_NUMBER`, the contact form saves the message in `content_reports` (content_type `contact`).
- The site is connected to its own Supabase project. Error reports are stored there.
- Bookmarks, notes, quiz results, badges, streak, last-read surah, 99 Names, tasbih and the Ramadan planner follow the account (`assets/js/sync.js`, table `user_items`, which replaces the unused tables of the old 0002 to 0004 migrations).
- Sign-in appears once Google is on in Supabase, or email with custom SMTP. Visitors can delete their account.
- The Supabase library is served from `assets/vendor` and only loads for visitors who sign in.

## Homepage scene, prayer times and Hijri calendar (1 January 2027)
- Homepage: a rendered Sixty Dome style mosque by a lake, one picture per prayer time and screen size (`assets/scene`), with live clouds, stars, sun and moon. The drawn scene stays as the fallback when a picture cannot load.
- Bangla headline in Noto Serif Bengali; the Bismillah is calligraphy from the Amiri Quran font, as wide as the headline.
- Prayer times: all 64 districts and 89 cities, method and Asr rule by country, Umm al-Qura Isha in Ramadan, Isha after midnight in far northern summers, the server's clock when the device clock is wrong, and a prompt until the visitor confirms the area.
- Bangladesh: Maghrib is 2 minutes after sunset and suhoor ends 1 minute before Fajr, which follows the Islamic Foundation timetable.
- Hijri: for Bangladesh, India and Pakistan the month start is worked out from when the crescent can be seen (`assets/js/moon.js`). The visibility limit was set with 30 month starts announced in Bangladesh, 2022 to 2026, and fits all of them. Coming dates are still predictions.

## New design and features, 2027-01-01

- Every section has its own page and address (`assets/js/routes.js`, `pages.js`);
  `scripts/build.js` writes one HTML file per page, the sitemap and the offline list.
- New home page: a mosque scene whose sky follows the prayer times (`sky.js`).
- Prayer times, countdown, monthly table and qibla (`prayer-times.js`, `prayer-page.js`, adhan library).
- Hijri calendar, date converter and Ramadan planner (`hijri.js`); zakat calculator (`zakat.js`).
- Quran: word by word meaning and tajweed colours from api.quran.com, whole-surah
  listening, five reciters (`quran-plus.js`).
- Ayah, hadith and dua images (`share-image.js`).
- Quiz: the visitor types a name and gets a badge with it (`quiz-badge.js`).
- Video page: channel uploads, plus an optional list in `assets/data/videos.js`.
- Prophets timeline and history map (`timeline-map.js`, Natural Earth outlines).

## Corrections, 2027-01-01

- Badges start as "Source Pending" and only change when `content_sources` or
  `content_reviews` holds a record. The older "VERIFIED SOURCE/SET" tags now
  read "SOURCE CITED".
- Error reports open in WhatsApp when Supabase is not connected. With Supabase,
  a report leaves the device only after the database has accepted it. Quiz
  question reports use the same form.
- Learning progress is saved in `course_enrollments` and `lesson_progress`.
  Accounts sharing a device are kept apart.
- Password reset works, with a screen for setting the new password.
- Guests can open the dashboard.
- Migration 0005: the audit trigger no longer breaks inserts, only reviewers
  and admins can set `scholar_reviewed`, and reports store `reference` and
  `page_url`. Migration 0002: `completed_at` defaults to now.
- Lessons show their English and Arabic text instead of always Bangla.

## Six hadith books, 2027-01-01

- `assets/js/hadith-library.js` and `assets/data/hadith-index.js`: Bukhari,
  Muslim, Abu Dawud, Tirmidhi, Nasai and Ibn Majah, by chapter, in Arabic,
  Bangla and English. Text comes from hadith-api. The Bangla and Arabic chapter
  names in the index have not been checked by a scholar.
- The WhatsApp number moved out of the code. Set `WHATSAPP_NUMBER` where the
  site is hosted. `scripts/build.js` writes it to `dist/`.
- The contact form no longer opens WhatsApp twice.

## Edited files (existing files, changed in place)

- **`index.html`**
  - `<head>`: added canonical link, robots meta, Open Graph/Twitter meta,
    Organization + WebSite JSON-LD, `assets/css/upgrade.css` stylesheet.
  - `<body>`: added a skip-to-content link.
  - Primary nav restructured: Home / Learn (new) / Quran / Hadith / Dua /
    **Explore** (new mega-menu: History, Prophets, Knowledge, Quiz,
    Tasbih, 99 Names, Offline Library, About, Contact) / auth button.
  - Replaced the "library is growing" banner (previously above the hero)
    with a mobile bottom nav (Home/Learn/Quran/Search/Dashboard); the
    notice itself was relocated, not removed, to a subtler spot near the
    Knowledge/Updates area of the homepage.
  - Homepage reordered per spec: hero → Continue Learning → Learning Paths
    → Quran shortcut/Daily widget/Daily routine → Popular lessons → Quiz
    challenge → Recently added/verified → existing About/Contact/Footer
    (all pre-existing sections below this point are untouched).
  - 12 new `<script src>` tags added at the end of `<body>`, after all
    existing scripts.
- **`service-worker.js`** — `SHELL_CACHE`/`ASSET_CACHE` bumped `v1`→`v2`;
  `SHELL_URLS` extended with `assets/css/upgrade.css` and the 12 new JS
  files. `PASSTHROUGH_HOSTS` unchanged.

## New files

- `assets/css/upgrade.css` — every new component's styling, built entirely
  on the existing CSS custom properties (theme/RTL/dark-light continue to
  work automatically).
- `assets/js/env.template.js`, `assets/js/env.js` — runtime config for
  optional Supabase/Google OAuth, ships with blank/guest defaults.
- `assets/js/i18n-extend.js` — ~150 new Bangla/English/Arabic UI strings
  merged into the existing `I18N_UI` object without overwriting any
  existing key.
- `assets/js/supabase-client.js` — thin wrapper around the Supabase JS SDK
  (lazy-loaded only when configured); no service-role key anywhere.
- `assets/js/source-verification.js` — the 7-status badge system, popover,
  and progressive-enhancement scan of the Quran reader / Hadith / Dua
  grids.
- `assets/js/report-modal.js` — "Report an Error" form with an offline
  queue.
- `assets/js/learning-paths.js` — the 8 Learning Path definitions (built
  only from real, existing verified content — see
  `PRESERVATION_CHECKLIST.md`), progress tracking, guest-to-cloud merge.
- `assets/js/learn-ui.js` — the Learning Path hub/course/lesson modal UI.
- `assets/js/auth-dashboard.js` — sign-in/register/reset modal and the
  personal dashboard.
- `assets/js/quran-hadith-upgrade.js` — reader toolbar (fonts, translation
  toggles, reciter/speed/repeat/sleep timer, memorization mode, per-ayah
  notes, last-read tracking), hadith filter bar.
- `assets/js/homepage-widgets.js` — Continue Learning, Learning Paths
  preview, Quran shortcut, Daily Ayah/Hadith/Dua, Daily Routine, Popular
  Lessons, Quiz Challenge, and Recently Added widgets.
- `assets/js/nav-upgrade.js` — Explore mega-menu, mobile bottom nav,
  drawer additions.
- `assets/js/search-upgrade.js` — synonyms, transliteration, typo
  tolerance, diacritic/numeral normalization, exact-reference detection,
  recent searches, filters, highlighting for the existing global search.
- `supabase/migrations/0001–0005*.sql` — full schema + RLS for every
  table listed in the brief.
- `netlify.toml`, `.env.example` — deployment configuration.
- `docs/*.md` — this document and the rest of the documentation set.

## Unchanged (verified, not just assumed)

Quran reader/translations/audio/bookmarks, Hadith library, Dua/Amal
content, Islamic History, Prophets biographies, Islamic Knowledge
articles, Quiz Arena (questions/XP/levels/achievements/streaks/history),
Digital Tasbih, 99 Names of Allah, Offline Library + IndexedDB, PWA
installability, Bangla/English/Arabic i18n + RTL, light/dark theme,
responsive layouts, reduced-motion support, the pre-existing global
search's core matching, the contact form/WhatsApp link, and all
pre-existing internal links. See `docs/REGRESSION_TEST_REPORT.md` for how
each of these was checked after the upgrade.
