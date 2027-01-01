# Netlify Deployment

This is a static site — no framework, no bundler — so the Netlify "build"
is just the environment-variable substitution described in `netlify.toml`.

## Steps

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket), or use
   Netlify's manual deploy (drag-and-drop the folder) if you don't want a
   build step at all — in that case, just hand-edit `assets/js/env.js`
   with your real values before uploading, and skip `netlify.toml`'s
   substitution entirely.
2. In Netlify: **Add new site → Import an existing project**, pick the
   repo.
3. Build settings are already declared in `netlify.toml`:
   - Build command: `node scripts/build.js`, which writes
     `assets/js/env.js`.
   - Publish directory: `.` (the repo root).
4. Site settings → Environment variables, add (all optional — omit any of
   them to stay in guest mode for that feature):
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `EMAIL_ACCOUNTS` (`true` once custom SMTP works)
5. Deploy. Netlify runs the build command, writes the real `env.js`, and
   serves the site.
6. Once you have your live URL, go back to Supabase → Authentication → URL
   Configuration and set **Site URL** to that URL, so confirmation/reset
   emails link back correctly (see `docs/SUPABASE_SETUP.md`).

## HTTPS / PWA

Netlify serves everything over HTTPS by default, which is required for
the service worker (`service-worker.js`) and installability
(`manifest.webmanifest`) to work at all — no extra configuration needed.

## Cache invalidation on redeploy

`service-worker.js` bumps `SHELL_CACHE`/`ASSET_CACHE` to `-v2` in this
upgrade specifically so every already-installed PWA picks up the new
files on next load, without users needing to manually clear anything. If
you make further changes to the app shell in the future, bump those two
constants again.

## Rollbacks

Netlify keeps every previous deploy; use **Deploys → (pick a previous
deploy) → Publish deploy** to roll back instantly. This does not affect
your Supabase project or data — the database is decoupled from the static
frontend's deploy history.
