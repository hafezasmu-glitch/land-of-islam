-- ============================================================
-- LAND OF ISLAM
-- Migration 0004: visitors can delete their own account.
-- All their rows go with it (on delete cascade).
-- ============================================================
create or replace function public.loi_delete_account()
returns void
language sql
security definer set search_path = ''
as $$ delete from auth.users where id = (select auth.uid()); $$;

revoke execute on function public.loi_delete_account() from public, anon;
grant execute on function public.loi_delete_account() to authenticated;
