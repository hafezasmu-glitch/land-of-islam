# Supabase Setup

This project uses Supabase only for: authentication (email/password +
optional Google OAuth) and a handful of small Postgres tables for personal
progress, bookmarks, source-verification metadata, and error reports.
**Nothing about this is simulated in the code** — `assets/js/supabase-client.js`
either talks to a real Supabase project or, if unconfigured, clearly tells
the user cloud features are off and leaves everything else (all Islamic
content, Quran/Hadith/Dua, Quiz, Tasbih, 99 Names, offline library) working
exactly as before.

## 1. The project

The live site uses the Supabase project "Land of Islam" (`gvfdklqlwnsrhynylhcn`,
Mumbai). Its address and publishable key are in `scripts/build.js`; both are
public by design. `SUPABASE_URL` / `SUPABASE_ANON_KEY` in the host's settings
override them. Never put the `service_role` or a secret key in this repository.

## 2. Migrations

`supabase/migrations/` is applied to the live project, in filename order:

| File | Creates | Purpose |
|---|---|---|
| `0001_core_schema.sql` | `profiles`, `user_roles` | Account profile and roles |
| `0002_learning_progress.sql` | `course_enrollments`, `lesson_progress` | Learning paths |
| `0003_user_items.sql` | `user_items` | Bookmarks, notes, quiz results, badges, streak, last-read surah, 99 Names, tasbih, Ramadan planner (`assets/js/sync.js`) |
| `0004_delete_account.sql` | `loi_delete_account()` | Visitors can delete their own account |
| `0005_content_verification.sql` | `content_sources`, `content_reviews`, `content_reports`, `audit_logs` | Badges, scholar reviews, error reports |
| `0006_privileges.sql` | | Table and function privileges |

Every table has row level security. The files can be run again safely.

## 3. Ways to sign in

Both need Authentication > URL Configuration: Site URL
`https://land-of-islam.vercel.app`, Redirect URL `https://land-of-islam.vercel.app/**`.

- **Google:** see `docs/AUTH_AND_OAUTH.md`. The site shows the button as soon as
  the provider is on in Supabase; no deploy is needed.
- **Email and password:** Supabase's own mailer only sends to members of the
  Supabase team, so first set up custom SMTP (Authentication > SMTP). Keep
  "Confirm email" on. Then set `EMAIL_ACCOUNTS=true` and deploy again.

Until one of them is on, the site offers no sign-in and works in guest mode.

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
select * from public.user_items where user_id <> auth.uid();
-- should return zero rows, never another user's items
```

Reset with `reset role;` when done.

## 6. What this project deliberately does NOT set up

- A server-side admin dashboard UI (role management, bulk content-source
  import, reviewer queues). The SQL above and `docs/ADMIN_REVIEWER_GUIDE.md`
  describe how to do these operations directly for now.
- Storage buckets (no user file uploads exist in this app).
- Realtime subscriptions (not needed — all data here is pulled on demand).
