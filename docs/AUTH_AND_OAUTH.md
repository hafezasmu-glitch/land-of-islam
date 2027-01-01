# Authentication & Google OAuth Guide

All authentication in this project goes through `assets/js/supabase-client.js`
and the UI in `assets/js/auth-dashboard.js`. There is no mock/simulated auth
path anywhere — if `SUPABASE_URL`/`SUPABASE_ANON_KEY` are unset, the auth
modal disables its own form fields and states plainly that cloud sign-in
isn't configured (`auth_not_configured` i18n key), rather than pretending
to log anyone in.

## Email / password

- **Register**: `LOISupabase.signUp(email, password)` → Supabase sends a
  confirmation email (if "Confirm email" is on, recommended). The UI shows
  `auth_success_check_email` and does not sign the user in until they
  confirm via the emailed link.
- **Login**: `LOISupabase.signInWithPassword(email, password)`.
- **Forgot password**: the "Forgot password?" link switches the modal to
  reset mode, which calls `LOISupabase.resetPassword(email)` — Supabase
  emails a reset link that lands back on your Site URL (see
  `docs/SUPABASE_SETUP.md` § 3) with a recovery token Supabase's client
  library handles automatically.
- **Sign out**: `LOISupabase.signOut()`, wired to the "Sign out" button in
  the dashboard.
- **Persistent session**: handled by the Supabase JS client itself
  (`persistSession: true` is the client default), restored automatically
  via `LOISupabase.getSession()` on page load — this is what lets a signed
  in user reopen the site later and stay signed in.

## Google OAuth (optional)

Google sign-in is **off by default** and the button is hidden unless you
explicitly opt in, because it requires you to have your own Google Cloud
OAuth credentials — this project cannot ship working Google sign-in without
them (see `docs/CREDENTIALS_NEEDED.md`).

To enable it:

1. In Google Cloud Console, create an OAuth 2.0 Client ID (type: Web
   application).
2. Add this Authorized redirect URI (Supabase gives you the exact value
   under Authentication → Providers → Google once you open that panel):
   `https://<your-project-ref>.supabase.co/auth/v1/callback`
3. In Supabase → Authentication → Providers → Google, paste the Client ID
   and Client Secret from step 1, and enable the provider.
4. Set `GOOGLE_OAUTH_ENABLED=true` in your environment (see `.env.example`
   / `netlify.toml`) and redeploy (or edit `assets/js/env.js` directly for
   local testing).

Once enabled, `assets/js/auth-dashboard.js` shows the "Continue with
Google" button, wired to `LOISupabase.signInWithGoogle()`, which calls
`supabase.auth.signInWithOAuth({ provider: 'google' })`.

## Guest-to-account merge

If someone has been using the site as a guest (progress/bookmarks/notes in
`localStorage`) and then signs in for the first time, `learning-paths.js`'s
`offerGuestMerge()` is triggered by the `SIGNED_IN` auth event and shows a
confirmation dialog (`window.LOIModals.confirmMerge`) before uploading any
local data to their new account — nothing is silently overwritten in
either direction, and declining the merge leaves both the local data and
the (empty) cloud account untouched.

## Row Level Security is the real authorization boundary

The frontend never assumes it's "safe" because a button is hidden. Every
table a signed-in user can touch is scoped by `auth.uid()` in Postgres RLS
policies (see `supabase/migrations/`). A user with dev tools open and a
forged request still cannot read or write another user's rows, and cannot
grant themselves a role — see `docs/SUPABASE_SETUP.md` § 4-5.
