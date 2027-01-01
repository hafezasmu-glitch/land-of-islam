-- ============================================================
-- LAND OF ISLAM — PHASE-1 UPGRADE
-- Migration 0002: personal learning data
-- (course_enrollments, lesson_progress, bookmarks, notes, quran_progress)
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
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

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
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------------
-- bookmarks — verses / hadith / duas / names / lessons / articles
-- content_id mirrors the same prefixed ids already used client-side
-- in localStorage (e.g. "q-2:255", "hadith-...", "lesson-...").
-- ------------------------------------------------------------------
create table if not exists public.bookmarks (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  content_id   text not null,
  content_type text,
  created_at   timestamptz not null default now(),
  unique (user_id, content_id)
);

create index if not exists idx_bookmarks_user on public.bookmarks(user_id);

alter table public.bookmarks enable row level security;

drop policy if exists "bookmarks_owner_all" on public.bookmarks;
create policy "bookmarks_owner_all" on public.bookmarks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------------
-- notes — personal notes attached to an ayah, hadith, or lesson
-- ------------------------------------------------------------------
create table if not exists public.notes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  content_id  text not null,
  note        text not null default '',
  updated_at  timestamptz not null default now(),
  unique (user_id, content_id)
);

drop trigger if exists trg_notes_updated_at on public.notes;
create trigger trg_notes_updated_at
  before update on public.notes
  for each row execute function public.loi_set_updated_at();

create index if not exists idx_notes_user on public.notes(user_id);

alter table public.notes enable row level security;

drop policy if exists "notes_owner_all" on public.notes;
create policy "notes_owner_all" on public.notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------------
-- quran_progress — last-read position + reading stats (one row/user)
-- ------------------------------------------------------------------
create table if not exists public.quran_progress (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null unique references auth.users(id) on delete cascade,
  last_surah     integer,
  last_ayah      integer,
  last_edition   text,
  ayahs_read     integer not null default 0,
  updated_at     timestamptz not null default now()
);

drop trigger if exists trg_quran_progress_updated_at on public.quran_progress;
create trigger trg_quran_progress_updated_at
  before update on public.quran_progress
  for each row execute function public.loi_set_updated_at();

alter table public.quran_progress enable row level security;

drop policy if exists "quran_progress_owner_all" on public.quran_progress;
create policy "quran_progress_owner_all" on public.quran_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
