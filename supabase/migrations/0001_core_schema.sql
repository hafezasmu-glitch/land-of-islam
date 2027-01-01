-- ============================================================
-- LAND OF ISLAM — PHASE-1 UPGRADE
-- Migration 0001: core schema (profiles, roles, helper functions)
--
-- Apply with the Supabase CLI:  supabase db push
-- or paste into the SQL editor in your Supabase project, in
-- filename order (0001, 0002, 0003, ...).
--
-- Nothing in this file (or any migration in this folder) contains
-- a real secret. RLS policies here are the ONLY place authorization
-- is enforced for these tables — the frontend never assumes a role,
-- it just reflects what the database allows a signed-in user to do.
-- ============================================================

-- gen_random_uuid() ships enabled by default on Supabase (pgcrypto),
-- but this is safe/idempotent if it is not.
create extension if not exists pgcrypto;

-- ------------------------------------------------------------------
-- Generic "touch updated_at" trigger, reused by every table below
-- that has an updated_at column.
-- ------------------------------------------------------------------
create or replace function public.loi_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ------------------------------------------------------------------
-- profiles — one row per authenticated user, 1:1 with auth.users.
-- Holds only display/preference data. Never store secrets here.
-- ------------------------------------------------------------------
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text,
  display_name  text,
  avatar_url    text,
  language      text not null default 'bn' check (language in ('bn','en','ar')),
  theme         text not null default 'dark' check (theme in ('dark','light')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

comment on table public.profiles is 'One row per signed-in user. Created automatically on sign-up by handle_new_user().';

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.loi_set_updated_at();

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Row creation happens via the trigger below (security definer), so no
-- client-facing insert policy is needed; if you ever want users to be
-- able to (re)create their own missing profile row from the client,
-- uncomment:
-- create policy "profiles_insert_own" on public.profiles
--   for insert with check (auth.uid() = id);

-- Auto-create a profile row whenever a new auth user is created.
create or replace function public.loi_handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists trg_on_auth_user_created on auth.users;
create trigger trg_on_auth_user_created
  after insert on auth.users
  for each row execute function public.loi_handle_new_user();

-- ------------------------------------------------------------------
-- user_roles — separate table (not a column on profiles) so a user
-- can never grant themselves a higher role through profiles_update_own.
-- Roles: user (default) | editor | scholar_reviewer | admin
-- ------------------------------------------------------------------
create table if not exists public.user_roles (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  role        text not null default 'user' check (role in ('user','editor','scholar_reviewer','admin')),
  granted_by  uuid references auth.users(id),
  granted_at  timestamptz not null default now()
);

comment on table public.user_roles is
  'Server-side role assignment. No client insert/update policy is granted to plain users — '
  'the FIRST admin must be created directly in the SQL editor (see docs/SUPABASE_SETUP.md), '
  'after which admins can promote others through the app''s own (to-be-built) admin screen '
  'or the SQL editor.';

alter table public.user_roles enable row level security;

-- Helper: does the current user have one of the given roles?
-- security definer + fixed search_path so it can read user_roles even
-- though the caller's own RLS on user_roles only allows reading their
-- own row (this function is what every other policy below calls).
create or replace function public.loi_has_role(required_roles text[])
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = any(required_roles)
  );
$$;

create or replace function public.loi_is_admin()
returns boolean language sql security definer set search_path = public stable
as $$ select public.loi_has_role(array['admin']); $$;

create or replace function public.loi_is_reviewer_or_admin()
returns boolean language sql security definer set search_path = public stable
as $$ select public.loi_has_role(array['scholar_reviewer','admin']); $$;

create or replace function public.loi_is_editor_or_above()
returns boolean language sql security definer set search_path = public stable
as $$ select public.loi_has_role(array['editor','scholar_reviewer','admin']); $$;

drop policy if exists "user_roles_select_own_or_admin" on public.user_roles;
create policy "user_roles_select_own_or_admin" on public.user_roles
  for select using (auth.uid() = user_id or public.loi_is_admin());

drop policy if exists "user_roles_admin_write" on public.user_roles;
create policy "user_roles_admin_write" on public.user_roles
  for insert with check (public.loi_is_admin());

drop policy if exists "user_roles_admin_update" on public.user_roles;
create policy "user_roles_admin_update" on public.user_roles
  for update using (public.loi_is_admin()) with check (public.loi_is_admin());

drop policy if exists "user_roles_admin_delete" on public.user_roles;
create policy "user_roles_admin_delete" on public.user_roles
  for delete using (public.loi_is_admin());
