-- ============================================================
-- LAND OF ISLAM
-- Migration 0003: everything a visitor saves, so it follows the account
-- (bookmarks, notes, quiz history, badges, streak, last-read surah, ...)
--
-- One row per saved thing. assets/js/sync.js decides what each kind holds
-- and merges the changes of several devices. Owner-only, like 0002.
-- ============================================================
create table if not exists public.user_items (
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind        text not null check (length(kind) between 1 and 30),
  item_id     text not null check (length(item_id) between 1 and 200),
  value       jsonb not null check (length(value::text) <= 50000),
  updated_at  timestamptz not null default now(),
  primary key (user_id, kind, item_id)
);

drop trigger if exists trg_user_items_updated_at on public.user_items;
create trigger trg_user_items_updated_at
  before update on public.user_items
  for each row execute function public.loi_set_updated_at();

alter table public.user_items enable row level security;

drop policy if exists "user_items_owner_all" on public.user_items;
create policy "user_items_owner_all" on public.user_items
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
