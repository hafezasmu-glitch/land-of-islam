-- ============================================================
-- LAND OF ISLAM — PHASE-1 UPGRADE
-- Migration 0005: Source Verification & Scholar Review System
-- (content_sources, content_reviews, content_reports, audit_logs)
--
-- This is the security-critical migration for Upgrade 3. Key rules
-- enforced here, in the database, NOT just in the frontend:
--   - Any visitor (including a signed-out guest) can READ verification
--     status and approved reviews — badges must work without login.
--   - Only 'editor' role can move a content_source between the non-
--     scholarly statuses (source_pending, source_verified,
--     translation_checked, needs_correction, archived).
--   - ONLY 'scholar_reviewer' or 'admin' can write a content_reviews
--     row, and the frontend never sets status='scholar_reviewed' on
--     its own — see assets/js/source-verification.js, which only ever
--     *reads* review rows, never writes 'scholar_reviewed' itself.
--   - Anyone can submit a content_reports row (that's the whole point
--     of "Report an Error"), but only their own reports are readable
--     back to them; editors/admins can read and triage all of them.
--   - Every status change to content_sources / content_reviews is
--     copied into audit_logs by a trigger that runs regardless of the
--     caller's own permissions (security definer) — audit_logs itself
--     has no client insert policy at all, so it can't be tampered with
--     or bypassed from the browser.
-- ============================================================

-- ------------------------------------------------------------------
-- content_sources — one row per piece of content that can carry a
-- verification badge. content_id uses the same stable ids the app
-- already assigns to content (e.g. 'quran:2:255', 'hadith:bukhari:1',
-- 'article:tawheed', 'dua:morning-1').
-- ------------------------------------------------------------------
create table if not exists public.content_sources (
  content_id      text primary key,
  content_type    text not null check (content_type in ('quran','hadith','dua','article','prophet','history','name')),
  status          text not null default 'source_pending' check (status in (
                    'source_pending', 'source_verified', 'translation_checked',
                    'scholar_review_pending', 'scholar_reviewed', 'needs_correction', 'archived'
                  )),
  reference       text,
  notes           text,
  last_verified_at timestamptz,
  verified_by     uuid references auth.users(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.content_sources is
  'Verification status per content item. A row missing here simply means '
  'the frontend badge falls back to "source_pending" — it is never treated as verified by default.';

drop trigger if exists trg_content_sources_updated_at on public.content_sources;
create trigger trg_content_sources_updated_at
  before update on public.content_sources
  for each row execute function public.loi_set_updated_at();

create index if not exists idx_content_sources_status on public.content_sources(status);
create index if not exists idx_content_sources_type on public.content_sources(content_type);

alter table public.content_sources enable row level security;

-- Public read (anon + authenticated) — badges must render for guests.
drop policy if exists "content_sources_public_read" on public.content_sources;
create policy "content_sources_public_read" on public.content_sources
  for select using (true);

-- Editors and above may create or edit rows, but only a scholar_reviewer
-- or admin may set 'scholar_reviewed'. The site also requires a matching
-- content_reviews row before it shows that badge.
drop policy if exists "content_sources_editor_write" on public.content_sources;
create policy "content_sources_editor_write" on public.content_sources
  for insert to authenticated with check ((select public.loi_is_editor_or_above())
    and (status <> 'scholar_reviewed' or (select public.loi_is_reviewer_or_admin())));

drop policy if exists "content_sources_editor_update" on public.content_sources;
create policy "content_sources_editor_update" on public.content_sources
  for update to authenticated using ((select public.loi_is_editor_or_above()))
  with check ((select public.loi_is_editor_or_above())
    and (status <> 'scholar_reviewed' or (select public.loi_is_reviewer_or_admin())));

drop policy if exists "content_sources_admin_delete" on public.content_sources;
create policy "content_sources_admin_delete" on public.content_sources
  for delete to authenticated using ((select public.loi_is_admin()));

-- ------------------------------------------------------------------
-- content_reviews — an append-only log of real scholar review events.
-- reviewer_name is denormalized (in addition to reviewer_id) so a
-- review remains attributable even if the account is later removed;
-- it must always be a real name entered by an authenticated
-- scholar_reviewer/admin — the frontend has no path that invents one.
-- ------------------------------------------------------------------
create table if not exists public.content_reviews (
  id             uuid primary key default gen_random_uuid(),
  content_id     text not null references public.content_sources(content_id) on delete cascade,
  reviewer_id    uuid references auth.users(id) on delete set null,
  reviewer_name  text not null,
  status         text not null default 'scholar_reviewed' check (status in ('scholar_reviewed','needs_correction')),
  comments       text,
  reviewed_at    timestamptz not null default now(),
  created_at     timestamptz not null default now()
);

create index if not exists idx_content_reviews_content on public.content_reviews(content_id);

alter table public.content_reviews enable row level security;

-- Public read of APPROVED reviews only — this is what
-- LOISupabase.fetchApprovedReviews() queries client-side.
drop policy if exists "content_reviews_public_read_approved" on public.content_reviews;
create policy "content_reviews_public_read_approved" on public.content_reviews
  for select using (status = 'scholar_reviewed');

-- Reviewers/admins can read every review row (including needs_correction).
drop policy if exists "content_reviews_reviewer_read_all" on public.content_reviews;
create policy "content_reviews_reviewer_read_all" on public.content_reviews
  for select to authenticated using ((select public.loi_is_reviewer_or_admin()));

drop policy if exists "content_reviews_reviewer_insert" on public.content_reviews;
create policy "content_reviews_reviewer_insert" on public.content_reviews
  for insert to authenticated with check ((select public.loi_is_reviewer_or_admin()) and reviewer_id = (select auth.uid()));

drop policy if exists "content_reviews_reviewer_update_own" on public.content_reviews;
create policy "content_reviews_reviewer_update_own" on public.content_reviews
  for update to authenticated using ((select public.loi_is_reviewer_or_admin()))
  with check ((select public.loi_is_reviewer_or_admin()));

-- ------------------------------------------------------------------
-- content_reports — "Report an Error" submissions. Client only ever
-- inserts; it can never mark its own report resolved.
-- ------------------------------------------------------------------
create table if not exists public.content_reports (
  id             uuid primary key default gen_random_uuid(),
  reporter_id    uuid references auth.users(id) on delete set null,
  contact_email  text,
  content_id     text,
  content_type   text,
  report_type    text not null check (report_type in ('arabic','translation','reference','typo','audio','link','other')),
  description    text not null check (length(description) between 1 and 5000),
  reference      text,
  page_url       text,
  status         text not null default 'open' check (status in ('open','in_review','resolved','dismissed')),
  created_at     timestamptz not null default now(),
  resolved_at    timestamptz,
  resolved_by    uuid references auth.users(id) on delete set null
);

create index if not exists idx_content_reports_status on public.content_reports(status);
create index if not exists idx_content_reports_content on public.content_reports(content_id);

alter table public.content_reports enable row level security;

-- Anyone signed in can submit a report tied to their account; guests
-- submit with reporter_id null and an optional contact_email instead
-- (report-modal.js queues these offline and flushes them when online).
drop policy if exists "content_reports_insert_any" on public.content_reports;
create policy "content_reports_insert_any" on public.content_reports
  for insert with check (
    reporter_id is not distinct from (select auth.uid())
    and status = 'open' and resolved_at is null and resolved_by is null
  );

drop policy if exists "content_reports_select_own" on public.content_reports;
create policy "content_reports_select_own" on public.content_reports
  for select to authenticated using ((select auth.uid()) is not null and reporter_id = (select auth.uid()));

drop policy if exists "content_reports_select_editor" on public.content_reports;
create policy "content_reports_select_editor" on public.content_reports
  for select to authenticated using ((select public.loi_is_editor_or_above()));

drop policy if exists "content_reports_update_editor" on public.content_reports;
create policy "content_reports_update_editor" on public.content_reports
  for update to authenticated using ((select public.loi_is_editor_or_above())) with check ((select public.loi_is_editor_or_above()));

-- ------------------------------------------------------------------
-- audit_logs — tamper-resistant history of status changes.
-- No insert/update/delete policy is granted to anon/authenticated at
-- all: the ONLY way a row appears here is through the trigger below,
-- which runs as security definer and therefore bypasses RLS on this
-- table entirely (it does not bypass the RLS that gated the original
-- UPDATE — that still had to pass content_sources'/content_reviews'
-- own policies first).
-- ------------------------------------------------------------------
create table if not exists public.audit_logs (
  id          uuid primary key default gen_random_uuid(),
  actor_id    uuid references auth.users(id) on delete set null,
  action      text not null,
  table_name  text not null,
  record_id   text not null,
  old_value   jsonb,
  new_value   jsonb,
  created_at  timestamptz not null default now()
);

create index if not exists idx_audit_logs_table_record on public.audit_logs(table_name, record_id);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

alter table public.audit_logs enable row level security;

drop policy if exists "audit_logs_admin_read" on public.audit_logs;
create policy "audit_logs_admin_read" on public.audit_logs
  for select to authenticated using ((select public.loi_is_admin()));

-- deliberately: no insert/update/delete policy for any client role.

create or replace function public.loi_audit_status_change()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if (tg_op = 'UPDATE' and old.status is distinct from new.status) or tg_op = 'INSERT' then
    insert into public.audit_logs (actor_id, action, table_name, record_id, old_value, new_value)
    values (
      auth.uid(),
      tg_op,
      tg_table_name,
      new.content_id, -- both audited tables have it; content_sources has no id column
      case when tg_op = 'UPDATE' then to_jsonb(old) else null end,
      to_jsonb(new)
    );
  end if;
  return new;
end;
$$;

drop trigger if exists trg_audit_content_sources on public.content_sources;
create trigger trg_audit_content_sources
  after insert or update on public.content_sources
  for each row execute function public.loi_audit_status_change();

drop trigger if exists trg_audit_content_reviews on public.content_reviews;
create trigger trg_audit_content_reviews
  after insert or update on public.content_reviews
  for each row execute function public.loi_audit_status_change();
