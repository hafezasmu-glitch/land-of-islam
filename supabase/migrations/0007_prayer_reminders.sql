-- ============================================================
-- LAND OF ISLAM
-- Migration 0007: prayer reminders on the visitor's phone (Web Push)
--
-- The visitor's own device works out the prayer times and sends only the
-- moments at which it wants a reminder, for the next 30 days
-- (assets/js/reminders.js). Every minute a job looks for reminders that
-- are due and lets the Edge Function salah-push send them.
-- Nobody can read these tables through the API; devices use the functions below.
-- ============================================================
create extension if not exists pg_cron;
create extension if not exists pg_net;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- The keys are made by salah-push on its first run and never leave the server.
create table if not exists private.push_config (
  one          boolean primary key default true check (one),
  public_key   text,
  private_key  text,
  job_secret   text not null default encode(extensions.gen_random_bytes(32), 'hex')
);
insert into private.push_config default values on conflict do nothing;

create table if not exists private.push_devices (
  id          uuid primary key default gen_random_uuid(),
  -- Only the push services of the browsers, so the server can never be told to call another address.
  endpoint    text not null unique check (length(endpoint) <= 1000 and endpoint ~ '^https://([a-z0-9-]+\.)*(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)/'),
  p256dh      text not null check (p256dh ~ '^[A-Za-z0-9_-]{80,100}$'),
  auth        text not null check (auth ~ '^[A-Za-z0-9_-]{20,30}$'),
  lang        text not null check (lang in ('bn','en','ar')),
  user_id     uuid references auth.users(id) on delete cascade,
  -- [[unix seconds, prayer, kind, day], ...] in order of time
  queue       jsonb not null check (jsonb_typeof(queue) = 'array' and length(queue::text) <= 30000),
  next_at     timestamptz,
  updated_at  timestamptz not null default now()
);
create index if not exists push_devices_next on private.push_devices (next_at);
create index if not exists push_devices_user on private.push_devices (user_id);

-- ---------- Called by the visitor's browser ----------
create or replace function public.loi_push_key() returns text
language sql security definer stable set search_path = ''
as $$ select public_key from private.push_config $$;

create or replace function public.loi_push_save(p_endpoint text, p_p256dh text, p_auth text, p_lang text, p_queue jsonb) returns void
language plpgsql security definer set search_path = ''
as $$
declare q jsonb;
begin
  if jsonb_typeof(p_queue) <> 'array' or jsonb_array_length(p_queue) > 400 then raise exception 'bad queue'; end if;
  if not exists (select 1 from private.push_devices where endpoint = p_endpoint)
     and (select count(*) from private.push_devices) >= 20000 then raise exception 'full'; end if;
  -- Keep only well-formed entries between now and 40 days ahead.
  select coalesce(jsonb_agg(e order by (e->>0)::bigint), '[]') into q from jsonb_array_elements(p_queue) e
   where jsonb_typeof(e->0) = 'number' and e->>0 ~ '^\d{10}$' and e->>1 in ('fajr','dhuhr','asr','maghrib','isha','')
     and e->>2 in ('begin','late','on','end') and e->>3 ~ '^\d{4}-\d\d-\d\d$'
     and (e->>0)::bigint between extract(epoch from now()) - 120 and extract(epoch from now()) + 40 * 86400;
  -- A reminder that has just become due but is not sent yet must survive this update.
  select coalesce(jsonb_agg(e), '[]') || q into q from private.push_devices d, jsonb_array_elements(d.queue) e
   where d.endpoint = p_endpoint and e->>2 = 'begin' and (e->>0)::bigint between extract(epoch from now()) - 120 and extract(epoch from now());
  insert into private.push_devices as d (endpoint, p256dh, auth, lang, user_id, queue, next_at)
  values (p_endpoint, p_p256dh, p_auth, p_lang, auth.uid(), q, to_timestamp((q->0->>0)::bigint))
  on conflict (endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth, lang = excluded.lang,
    user_id = excluded.user_id, queue = excluded.queue, next_at = excluded.next_at, updated_at = now();
end $$;

create or replace function public.loi_push_remove(p_endpoint text) returns void
language sql security definer set search_path = ''
as $$ delete from private.push_devices where endpoint = p_endpoint $$;

-- "I have prayed" on the notification itself: no second reminder for that prayer.
create or replace function public.loi_push_done(p_endpoint text, p_day text, p_prayer text) returns void
language sql security definer set search_path = ''
as $$
  update private.push_devices d set
    queue = coalesce((select jsonb_agg(e order by (e->>0)::bigint) from jsonb_array_elements(d.queue) e where not (e->>1 = p_prayer and e->>3 = p_day)), '[]'),
    next_at = (select to_timestamp(min((e->>0)::bigint)) from jsonb_array_elements(d.queue) e where not (e->>1 = p_prayer and e->>3 = p_day))
  where endpoint = p_endpoint
$$;

-- ---------- Called by salah-push with the service role ----------
create or replace function public.loi_push_config() returns table (public_key text, private_key text, job_secret text)
language sql security definer stable set search_path = ''
as $$ select public_key, private_key, job_secret from private.push_config $$;

create or replace function public.loi_push_set_keys(p_public text, p_private text) returns void
language sql security definer set search_path = ''
as $$ update private.push_config set public_key = p_public, private_key = p_private where public_key is null $$;

-- Hands out what is due and moves every device on to its next reminder, so nothing is sent twice.
-- Reminders that could not be sent within 20 minutes are dropped.
create or replace function public.loi_push_take(p_max int default 200)
returns table (id uuid, endpoint text, p256dh text, auth text, lang text, entry jsonb)
language sql security definer set search_path = ''
as $$
  with due as (
    select d.id, d.queue from private.push_devices d where d.next_at <= now() order by d.next_at limit p_max for update skip locked
  ), cut as (
    select due.id,
      (select e from jsonb_array_elements(due.queue) e where (e->>0)::bigint between extract(epoch from now()) - 1200 and extract(epoch from now()) order by (e->>0)::bigint desc limit 1) as entry,
      coalesce((select jsonb_agg(e order by (e->>0)::bigint) from jsonb_array_elements(due.queue) e where (e->>0)::bigint > extract(epoch from now())), '[]') as rest
    from due
  ), moved as (
    update private.push_devices d set queue = cut.rest, next_at = to_timestamp((cut.rest->0->>0)::bigint) from cut where d.id = cut.id
    returning d.id, d.endpoint, d.p256dh, d.auth, d.lang, d.user_id, cut.entry
  )
  select m.id, m.endpoint, m.p256dh, m.auth, m.lang, m.entry from moved m
  where m.entry is not null and not exists ( -- already marked as prayed on another device
    select 1 from public.user_items i where i.user_id = m.user_id and i.kind = 'salah' and i.item_id = m.entry->>3 and i.value ? (m.entry->>1))
$$;

create or replace function public.loi_push_gone(p_ids uuid[]) returns void
language sql security definer set search_path = ''
as $$ delete from private.push_devices where id = any(p_ids) $$;

-- ---------- Every minute ----------
create or replace function private.push_tick() returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if exists (select 1 from private.push_devices where next_at <= now()) then
    perform net.http_post(
      url := 'https://gvfdklqlwnsrhynylhcn.supabase.co/functions/v1/salah-push',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-job-secret', (select job_secret from private.push_config)),
      body := '{}'::jsonb, timeout_milliseconds := 5000);
  end if;
end $$;
select cron.schedule('salah-push', '* * * * *', 'select private.push_tick()');
-- Devices with nothing left to send, and the job's own log, are cleared once a day.
select cron.schedule('salah-push-clean', '17 21 * * *', $$
  delete from private.push_devices where next_at is null and updated_at < now() - interval '2 days';
  delete from cron.job_run_details where end_time < now() - interval '3 days'; $$);

-- ---------- Who may call what ----------
revoke all on all tables in schema private from public, anon, authenticated;
revoke execute on function private.push_tick() from public, anon, authenticated;
revoke execute on function public.loi_push_key(), public.loi_push_save(text, text, text, text, jsonb), public.loi_push_remove(text), public.loi_push_done(text, text, text) from public;
grant execute on function public.loi_push_key(), public.loi_push_save(text, text, text, text, jsonb), public.loi_push_remove(text), public.loi_push_done(text, text, text) to anon, authenticated;
revoke execute on function public.loi_push_config(), public.loi_push_set_keys(text, text), public.loi_push_take(int), public.loi_push_gone(uuid[]) from public, anon, authenticated;
grant execute on function public.loi_push_config(), public.loi_push_set_keys(text, text), public.loi_push_take(int), public.loi_push_gone(uuid[]) to service_role;
