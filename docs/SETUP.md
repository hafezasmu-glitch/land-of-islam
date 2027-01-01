# Land of Islam — Setup Guide (Phase-1 Upgrade)

This project is still a single static site: `index.html` + `assets/` +
`service-worker.js` + `offline-db.js` + `offline-manager.js`. There is no
build tool, no `npm install`, no bundler. You can open `index.html` directly
or serve the folder with any static file server.

## 1. Run it locally, with zero configuration

The whole site — Quran, Hadith, Dua, History, Prophets, Knowledge, Quiz,
Tasbih, 99 Names, Offline Library, and every Phase-1 addition (Learning
Paths, source-verification badges, search, the auth/dashboard UI) — works
out of the box in **guest mode**, with no Supabase project at all:

```bash
cd land-of-islam
python3 -m http.server 8080
# open http://localhost:8080/
```

Guest mode means: no cloud sign-in, no cross-device sync — but every
feature still works using the browser's own `localStorage`/`IndexedDB`,
exactly like the original site did. The auth modal will say plainly that
cloud sign-in isn't configured; it never pretends to sign anyone in.

## 2. Turn on real cloud accounts (optional)

If you want real email/password + Google sign-in and cross-device sync:

1. Follow `docs/SUPABASE_SETUP.md` to create a Supabase project and run
   the SQL migrations in `supabase/migrations/`.
2. Follow `docs/AUTH_AND_OAUTH.md` to configure email auth and (optionally)
   Google OAuth.
3. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` (and optionally
   `GOOGLE_OAUTH_ENABLED=true`) either:
   - directly in `assets/js/env.js` for local testing (copy
     `assets/js/env.template.js` → `assets/js/env.js` and fill in the two
     values), or
   - as Netlify environment variables if deploying via `netlify.toml` (see
     `docs/NETLIFY_DEPLOYMENT.md`), which generates `env.js` at build time
     so the real keys never need to be committed to git.

`SUPABASE_ANON_KEY` is the public/publishable key — it is meant to be
visible in browser code. **The service-role key must never be used
anywhere in this project's frontend or committed anywhere.**

## 3. Assign the first admin / reviewer roles

Roles (`user`, `editor`, `scholar_reviewer`, `admin`) live in
`public.user_roles` and are enforced entirely server-side via RLS — see
`docs/SUPABASE_SETUP.md` § "Granting the first admin".

## 4. Folder structure (Phase-1 additions highlighted)

```
land-of-islam/
├── index.html                      (edited — nav, homepage, new <script> tags)
├── service-worker.js               (edited — cache version bump, new files added to shell)
├── offline-db.js                   (untouched)
├── offline-manager.js              (untouched)
├── manifest.webmanifest            (untouched)
├── netlify.toml                    ★ new — build-time env substitution + headers
├── .env.example                    ★ new
├── assets/
│   ├── css/
│   │   └── upgrade.css             ★ new — all Phase-1 component styles
│   └── js/
│       ├── env.template.js         ★ new
│       ├── env.js                  ★ new (ships with blank/guest defaults)
│       ├── i18n-extend.js          ★ new
│       ├── supabase-client.js      ★ new
│       ├── source-verification.js  ★ new
│       ├── report-modal.js         ★ new
│       ├── learning-paths.js       ★ new
│       ├── learn-ui.js             ★ new
│       ├── auth-dashboard.js       ★ new
│       ├── quran-hadith-upgrade.js ★ new
│       ├── homepage-widgets.js     ★ new
│       ├── nav-upgrade.js          ★ new
│       └── search-upgrade.js       ★ new
├── supabase/
│   └── migrations/                 ★ new — 0001…0005, run in filename order
├── docs/                           ★ new — this file and the rest below
└── _original_backup/               (kept OUTSIDE the deploy package — see docs/MIGRATION_NOTES.md)
```

## 5. Documentation index

- `docs/SUPABASE_SETUP.md` — create the project, run migrations, grant roles.
- `docs/AUTH_AND_OAUTH.md` — email auth, verification, password reset, Google OAuth.
- `docs/SOURCE_VERIFICATION.md` — the 7 statuses, badges, Report-an-Error, review workflow.
- `docs/ADMIN_REVIEWER_GUIDE.md` — day-to-day workflow for editors/scholar reviewers/admins.
- `docs/NETLIFY_DEPLOYMENT.md` — deploying this static site + env substitution.
- `docs/MIGRATION_NOTES.md` — exactly what changed, and how existing user data is preserved.
- `docs/CHANGELOG.md` — file-by-file changelog for this upgrade.
- `docs/REGRESSION_TEST_REPORT.md` — what was tested and how, on this upgrade.
- `docs/CREDENTIALS_NEEDED.md` — the honest list of what still needs real credentials, licenses, datasets, or scholar sign-off before certain features are "real" in production.
