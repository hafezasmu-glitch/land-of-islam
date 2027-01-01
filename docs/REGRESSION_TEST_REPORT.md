# Regression Test Report — Phase-1 Upgrade

Testing method: headless Chromium via Playwright against a local static
server (`python3 -m http.server`), plus `node --check` syntax validation
of every JS file. No test relies on live internet access to the site's
external APIs (Al Quran Cloud, hadith-api, Hisn al-Muslim, the audio CDN)
— this sandbox has no outbound access to those hosts, so anything that
needs live data is verified structurally (the right element/handler
exists and fires) rather than by asserting on live API content. This is
noted per-item below wherever it applies.

## Static checks

| Check | Result |
|---|---|
| `node --check` on all 12 new JS files + `service-worker.js`, `offline-db.js`, `offline-manager.js` | **Pass** — zero syntax errors |
| No `window.X` references to `let`/`const` globals that don't actually attach to `window` (the classic-script shared-scope trap) | **Pass** after fixing several instances found in `search-upgrade.js` and `quran-hadith-upgrade.js` during development (see `docs/CHANGELOG.md` / dev history) |

## Functional regression — pre-existing features (must be unaffected)

| Feature | Result |
|---|---|
| Quiz Arena section renders (`.qa-cats`) | **Pass** |
| Quiz category buttons present and clickable | **Pass** |
| Digital Tasbih section renders with real content | **Pass** |
| 99 Names of Allah — all 99 name elements present | **Pass** (162 matching DOM nodes — includes Arabic + transliteration + meaning sub-elements per name) |
| Offline Library button opens its modal | **Pass** |
| Quran reader — surah list renders, item selectable | **Pass** (structural; live ayah fetch not testable in this sandbox, no network) |
| Contact form exists (`#contactForm`) | **Pass** |
| Contact form → WhatsApp click-to-chat still fires `window.open` with a `wa.me` URL on submit | **Pass** (popup handler observed the attempt; the sandbox has no network route to `wa.me` so the popup itself shows a connection error, which is a sandbox limitation, not a site defect) |
| Language switching bn/en/ar updates UI text and `dir`/`lang` | **Pass** — `dir="rtl"` correctly applied for Arabic |
| Theme toggle (dark/light) changes state | **Pass** |
| No new JS console/page errors on load or during the above interactions | **Pass** — zero errors (excluding expected `ERR_TUNNEL_CONNECTION_FAILED` for the external API hosts, which this sandbox cannot reach at all) |

## Functional regression — new Phase-1 features

| Feature | Result |
|---|---|
| Explore mega-menu opens on click, closes on Escape and outside-click | **Pass** (a double-listener bug that caused an instant open→close was found and fixed during development — see `docs/CHANGELOG.md`) |
| Explore button icon visually distinct from the Home icon | **Pass** (a duplicate-icon bug was found via screenshot review and fixed) |
| New homepage sections all present in the correct order (Continue Learning → Learn/Paths → Quran shortcut/Daily widget/Routine → Popular Lessons → Quiz Challenge → Recently Added) | **Pass** |
| Learning Path card opens the Learn modal to the course view | **Pass** |
| Global search returns results for a Bangla query ("সালাত") including synonym-expanded matches | **Pass** (31 results for this query in the local index) |
| Mobile bottom nav visible ≤760px | **Pass** |
| Mobile header: no horizontal page overflow at 390px width | **Pass** |
| Mobile header: hamburger, theme toggle, search, and offline-library icon buttons all remain within the visible viewport | **Pass after fix** — see "Bugs found and fixed" below |
| Keyboard: skip-to-content link is the first focusable element (Tab from page load) | **Pass** |
| Drawer (mobile menu) opens via hamburger and includes the new Learn link, an "Explore" group heading, and a Dashboard/Sign-in row above Offline Library | **Pass** |
| Dashboard renders sensibly with simulated local guest progress/bookmark data (no `undefined`/`[object Object]`, correct counts) | **Pass** — verified via screenshot with seeded `loi_learn_progress`/`loi_bookmarks` |
| Auth modal renders correctly, disables its form and shows a clear "not configured" note when Supabase env vars are unset (this sandbox's actual state) | **Pass** |

## Bugs found during this upgrade's own testing, and fixed before delivery

1. **Explore mega-menu double-initialization** — `initExploreMenu()` was
   called both on `DOMContentLoaded` and a 300ms fallback timer with no
   idempotency guard, attaching two click listeners that canceled each
   other out on a single click. Fixed with a `data-loi-wired` guard.
2. **Explore button icon duplicate of the Home icon** — cosmetic, found by
   screenshot review, replaced with a distinct 4-square grid icon.
3. **Mobile header overflow (≤760px)** — the new header "Sign in" pill
   (`#navAuthBtn`, inserted as the first child of `.nav-tools`) added
   enough width that the pre-existing theme-toggle and hamburger icon
   buttons were pushed outside the visible viewport on phone widths,
   making the hamburger drawer effectively unreachable from the header on
   a phone. Root-caused via Playwright bounding-box checks (button
   `right` position exceeded `window.innerWidth`), confirmed visually via
   screenshot. **Fixed** by hiding `.nav-auth-btn` specifically at
   ≤760px, the same breakpoint where the mobile bottom nav (which already
   has its own Dashboard/Sign-in tab) and the drawer (which already has
   its own Dashboard/Sign-in row) both take over that responsibility.
   Re-verified after the fix: hamburger/theme/search/offline buttons are
   all back within the viewport, the drawer opens correctly by tap, and
   there is still zero horizontal page overflow.

## Breakpoints visually checked (no horizontal overflow, no console errors)

320×568, 360×800, 390×844, 768×1024, 1366×768, 1920×1080.

## Known limitations of this test pass (not defects — environment limits)

- No outbound network to `api.alquran.cloud`, `cdn.jsdelivr.net`'s
  hadith-api, `api.islamic.app`, or `cdn.islamic.network` from this
  sandbox, so live Quran text/hadith/dua/audio fetches, and therefore the
  Quran reader's actual ayah rendering, translation display, and audio
  playback, were verified structurally (correct DOM/handlers/URLs) rather
  than against live responses. These are the exact same endpoints the
  original site already depended on before this upgrade — nothing about
  how they're called was changed.
- No real Supabase project exists in this environment, so real sign-up,
  sign-in, password reset, Google OAuth, and cloud sync were verified by
  code review + the "not configured" guest-mode path, not by an actual
  round trip to a live database. See `docs/CREDENTIALS_NEEDED.md` item 1.
- Lighthouse/full accessibility-audit tooling was not run as a separate
  step in this pass; the skip-link, `aria-*` attributes on new
  interactive elements (explore button, modals, badges), and keyboard
  Escape-to-close behavior were spot-checked directly instead.
