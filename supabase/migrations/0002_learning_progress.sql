-- ============================================================
-- LAND OF ISLAM — PHASE-1 UPGRADE
-- Migration 0002: personal learning data
-- (course_enrollments, lesson_progress)
--
-- Every table here is strictly owner-scoped: a user can only ever
-- see or write their own rows (auth.uid() = user_id). There is no
-- "admin can read everyone's private notes" policy — that data is
-- personal, full stop.
-- ============================================================

-- ------------------------------------------------------------------
-- course_enrollments — which Learning Paths a user has started
-- ------------------------------------------------------------------
create table if not exists public.course_enrollments (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  path_id      text not null,
  enrolled_at  timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (user_id, path_id)
);

drop trigger if exists trg_course_enrollments_updated_at on public.course_enrollments;
create trigger trg_course_enrollments_updated_at
  before update on public.course_enrollments
  for each row execute function public.loi_set_updated_at();

create index if not exists idx_course_enrollments_user on public.course_enrollments(user_id);

alter table public.course_enrollments enable row level security;

drop policy if exists "course_enrollments_owner_all" on public.course_enrollments;
create policy "course_enrollments_owner_all" on public.course_enrollments
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- ------------------------------------------------------------------
-- lesson_progress — per-step completion inside a Learning Path
-- ------------------------------------------------------------------
create table if not exists public.lesson_progress (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  path_id       text not null,
  step_index    integer not null check (step_index >= 0),
  lesson_id     text,
  completed     boolean not null default false,
  completed_at  timestamptz default now(),
  updated_at    timestamptz not null default now(),
  unique (user_id, path_id, step_index)
);

drop trigger if exists trg_lesson_progress_updated_at on public.lesson_progress;
create trigger trg_lesson_progress_updated_at
  before update on public.lesson_progress
  for each row execute function public.loi_set_updated_at();

create index if not exists idx_lesson_progress_user on public.lesson_progress(user_id);
create index if not exists idx_lesson_progress_user_path on public.lesson_progress(user_id, path_id);

alter table public.lesson_progress enable row level security;

drop policy if exists "lesson_progress_owner_all" on public.lesson_progress;
create policy "lesson_progress_owner_all" on public.lesson_progress
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
