-- ============================================================
-- LAND OF ISLAM — PHASE-1 UPGRADE
-- Migration 0004: notification / display preferences (one row/user)
-- ============================================================

create table if not exists public.notification_preferences (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid not null unique references auth.users(id) on delete cascade,
  daily_reminder     boolean not null default true,
  prayer_reminders   boolean not null default false,
  email_updates      boolean not null default true,
  updated_at         timestamptz not null default now()
);

drop trigger if exists trg_notification_prefs_updated_at on public.notification_preferences;
create trigger trg_notification_prefs_updated_at
  before update on public.notification_preferences
  for each row execute function public.loi_set_updated_at();

alter table public.notification_preferences enable row level security;

drop policy if exists "notification_prefs_owner_all" on public.notification_preferences;
create policy "notification_prefs_owner_all" on public.notification_preferences
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
