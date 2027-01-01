# Authentication & Google OAuth Guide

All authentication in this project goes through `assets/js/supabase-client.js`
and the UI in `assets/js/auth-dashboard.js`. There is no mock/simulated auth
path anywhere. If no way of signing in is open, the site does not offer it.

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
Once enabled, `assets/js/auth-dashboard.js` shows the "Continue with
Google" button, wired to `LOISupabase.signInWithGoogle()`, which calls
`supabase.auth.signInWithOAuth({ provider: 'google' })`.

## Guest data, several devices, signing out

- The first sign-in on a device moves the guest's data into the account. If the
  account already holds data, the visitor is asked first (`LOIModals.confirmMerge`).
  After "no", the guest's data comes back when they sign out.
- `assets/js/sync.js` compares this device, the account and the last agreed state,
  so additions and removals from several devices are both kept. Quiz points are
  added together and two versions of a note are joined.
- Signing out first saves everything to the account, then removes it from the device.

## Row Level Security is the real authorization boundary

The frontend never assumes it's "safe" because a button is hidden. Every
table a signed-in user can touch is scoped by `auth.uid()` in Postgres RLS
policies (see `supabase/migrations/`). A user with dev tools open and a
forged request still cannot read or write another user's rows, and cannot
grant themselves a role — see `docs/SUPABASE_SETUP.md` § 4-5.
