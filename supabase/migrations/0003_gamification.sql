-- ============================================================
-- LAND OF ISLAM — PHASE-1 UPGRADE
-- Migration 0003: quiz history + achievements (owner-scoped)
-- ============================================================

create table if not exists public.quiz_attempts (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  category    text,
  score       integer not null default 0,
  total       integer not null default 0,
  xp_earned   integer not null default 0,
  created_at  timestamptz not null default now()
);

create index if not exists idx_quiz_attempts_user on public.quiz_attempts(user_id, created_at desc);

alter table public.quiz_attempts enable row level security;

drop policy if exists "quiz_attempts_owner_select" on public.quiz_attempts;
create policy "quiz_attempts_owner_select" on public.quiz_attempts
  for select using (auth.uid() = user_id);

drop policy if exists "quiz_attempts_owner_insert" on public.quiz_attempts;
create policy "quiz_attempts_owner_insert" on public.quiz_attempts
  for insert with check (auth.uid() = user_id);

-- Quiz history is an append-only log by design (matches the existing
-- localStorage history feature) — no update/delete policy is granted.

create table if not exists public.achievements (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  achievement_id  text not null,
  earned_at       timestamptz not null default now(),
  unique (user_id, achievement_id)
);

create index if not exists idx_achievements_user on public.achievements(user_id);

alter table public.achievements enable row level security;

drop policy if exists "achievements_owner_select" on public.achievements;
create policy "achievements_owner_select" on public.achievements
  for select using (auth.uid() = user_id);

drop policy if exists "achievements_owner_insert" on public.achievements;
create policy "achievements_owner_insert" on public.achievements
  for insert with check (auth.uid() = user_id);
