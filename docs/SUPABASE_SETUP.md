# Supabase Setup

This project uses Supabase only for: authentication (email/password +
optional Google OAuth) and a handful of small Postgres tables for personal
progress, bookmarks, source-verification metadata, and error reports.
**Nothing about this is simulated in the code** — `assets/js/supabase-client.js`
either talks to a real Supabase project or, if unconfigured, clearly tells
the user cloud features are off and leaves everything else (all Islamic
content, Quran/Hadith/Dua, Quiz, Tasbih, 99 Names, offline library) working
exactly as before.

## 1. Create a project

1. Go to https://supabase.com, create a new project.
2. Note your **Project URL** and **anon/public API key** (Project Settings
   → API). You will use these as `SUPABASE_URL` / `SUPABASE_ANON_KEY`.
3. Do **not** copy the `service_role` key anywhere in this repository. It
   is never used by this project's frontend.

## 2. Run the migrations

In the Supabase dashboard, open **SQL Editor**, and run the files in
`supabase/migrations/` **in filename order** (0001 → 0005), or use the
Supabase CLI:

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

What each migration creates:

| File | Tables | Purpose |
|---|---|---|
| `0001_core_schema.sql` | `profiles`, `user_roles` | Account profile + role-based access control |
| `0002_learning_progress.sql` | `course_enrollments`, `lesson_progress`, `bookmarks`, `notes`, `quran_progress` | Personal learning/reading data, owner-scoped |
| `0003_gamification.sql` | `quiz_attempts`, `achievements` | Quiz history and unlocked achievements |
| `0004_preferences.sql` | `notification_preferences` | Notification/reminder settings |
| `0005_content_verification.sql` | `content_sources`, `content_reviews`, `content_reports`, `audit_logs` | Source-verification badges, scholar reviews, error reports, tamper-resistant audit trail |

Every table has Row Level Security **enabled**, and every policy is
declared in the migration itself — nothing is left to "remember to also
configure this in the dashboard." Re-running a migration is safe (every
`create table`/`create policy`/`create trigger` statement is written to be
idempotent with `if not exists` / `drop ... if exists`).

## 3. Enable email auth

Authentication → Providers → Email is enabled by default on new Supabase
projects. Recommended settings for this project:

- **Confirm email**: ON (the app's register flow tells the user to check
  their inbox and does not sign them in until they confirm — see
  `docs/AUTH_AND_OAUTH.md`).
- Authentication → URL Configuration → **Site URL**: your deployed URL
  (e.g. `https://your-site.netlify.app`). This is what confirmation and
  password-reset emails link back to.

## 4. Granting the first admin

`user_roles` has no client-facing insert policy for a reason: nobody
(including a brand-new signed-up user) can grant themselves `admin`,
`editor`, or `scholar_reviewer` through the app. The **first** admin must
be created directly in the SQL editor, once, after that person has signed
up normally through the app:

```sql
insert into public.user_roles (user_id, role)
values ('<their-auth-user-uuid-from-auth.users>', 'admin')
on conflict (user_id) do update set role = excluded.role;
```

You can find their UUID in **Authentication → Users**. From then on, an
admin can grant `editor`/`scholar_reviewer`/`admin` to other accounts the
same way (or through an admin screen you build later — see
`docs/CREDENTIALS_NEEDED.md`, this project does not ship one yet).

## 5. Verify RLS is doing its job (recommended before going live)

In the SQL editor, `set role authenticated;` and try, as a non-admin, to:

```sql
insert into public.user_roles (user_id, role) values (auth.uid(), 'admin');
-- should fail: no INSERT policy matches for a non-admin
```

```sql
select * from public.notes where user_id <> auth.uid();
-- should return zero rows, never another user's notes
```

Reset with `reset role;` when done.

## 6. What this project deliberately does NOT set up

- A server-side admin dashboard UI (role management, bulk content-source
  import, reviewer queues). The SQL above and `docs/ADMIN_REVIEWER_GUIDE.md`
  describe how to do these operations directly for now.
- Storage buckets (no user file uploads exist in this app).
- Realtime subscriptions (not needed — all data here is pulled on demand).
