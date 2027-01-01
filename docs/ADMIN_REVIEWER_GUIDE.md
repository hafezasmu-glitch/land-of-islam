# Admin / Editor / Scholar Reviewer Guide

There is no admin UI yet (see `docs/CREDENTIALS_NEEDED.md`) — every
operation below is a short, copy-pasteable SQL statement run in the
Supabase SQL editor. All of it is protected by the RLS policies in
`supabase/migrations/`; running it as the project owner in the SQL editor
bypasses RLS by default (Postgres superuser), which is expected for
administration.

## Roles recap

- **user** (default) — normal signed-in visitor; owns only their own
  progress/bookmarks/notes.
- **editor** — can create/update `content_sources` rows (verification
  status other than the scholar-review ones), and triage
  `content_reports`.
- **scholar_reviewer** — everything editor can do, plus can write
  `content_reviews` rows (the only path to a `scholar_reviewed` badge).
- **admin** — everything above, plus can grant/revoke roles and delete
  `content_sources` rows, and is the only role that can read
  `audit_logs`.

## Grant a role

```sql
insert into public.user_roles (user_id, role)
values ('<user-uuid>', 'editor')  -- or scholar_reviewer / admin
on conflict (user_id) do update set role = excluded.role;
```

## Mark a content item verified

```sql
insert into public.content_sources (content_id, content_type, status, reference, notes, last_verified_at, verified_by)
values ('quran:2:255', 'quran', 'source_verified', '2:255', 'Checked against Al Quran Cloud quran-uthmani + en.sahih editions', now(), '<editor-uuid>')
on conflict (content_id) do update set
  status = excluded.status, reference = excluded.reference, notes = excluded.notes,
  last_verified_at = excluded.last_verified_at, verified_by = excluded.verified_by;
```

## Record a real scholar review

Only do this once an actual qualified reviewer has actually reviewed the
content. `reviewer_name` must be their real name.

```sql
insert into public.content_reviews (content_id, reviewer_id, reviewer_name, status, comments)
values ('quran:2:255', '<reviewer-uuid>', 'Sheikh Example Name', 'scholar_reviewed', 'Translation and tafsir reference confirmed.');

update public.content_sources set status = 'scholar_reviewed' where content_id = 'quran:2:255';
```

## Flag content needing correction

```sql
insert into public.content_reviews (content_id, reviewer_id, reviewer_name, status, comments)
values ('hadith:example:12', '<reviewer-uuid>', 'Sheikh Example Name', 'needs_correction', 'Grading citation looks mismatched — recheck source collection.');

update public.content_sources set status = 'needs_correction' where content_id = 'hadith:example:12';
```

## Triage an error report

```sql
-- see open reports
select * from public.content_reports where status = 'open' order by created_at asc;

-- mark one resolved
update public.content_reports
set status = 'resolved', resolved_at = now(), resolved_by = '<editor-uuid>'
where id = '<report-uuid>';
```

## Review the audit trail (admin only)

```sql
select * from public.audit_logs
where table_name in ('content_sources','content_reviews')
order by created_at desc
limit 100;
```

Every status change to `content_sources` or `content_reviews` lands here
automatically (trigger `loi_audit_status_change`, migration `0005`) — you
never need to remember to log anything separately.
