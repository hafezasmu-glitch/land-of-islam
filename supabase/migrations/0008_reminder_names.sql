-- ============================================================
-- LAND OF ISLAM
-- Migration 0008: reminders address signed-in visitors by name.
-- The name is read when a reminder is sent (loi_profile: call, then name, then the name from Google),
-- so a changed name counts at once. Each device can leave it out.
-- ============================================================
alter table private.push_devices add column if not exists named boolean not null default true;

drop function if exists public.loi_push_save(text, text, text, text, jsonb);
create function public.loi_push_save(p_endpoint text, p_p256dh text, p_auth text, p_lang text, p_queue jsonb, p_named boolean default true) returns void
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
  insert into private.push_devices as d (endpoint, p256dh, auth, lang, user_id, queue, next_at, named)
  values (p_endpoint, p_p256dh, p_auth, p_lang, auth.uid(), q, to_timestamp((q->0->>0)::bigint), coalesce(p_named, true))
  on conflict (endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth, lang = excluded.lang,
    user_id = excluded.user_id, queue = excluded.queue, next_at = excluded.next_at, named = excluded.named, updated_at = now();
end $$;

drop function if exists public.loi_push_take(int);
create function public.loi_push_take(p_max int default 200)
returns table (id uuid, endpoint text, p256dh text, auth text, lang text, entry jsonb, who text)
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
    returning d.id, d.endpoint, d.p256dh, d.auth, d.lang, d.user_id, d.named, cut.entry
  )
  select m.id, m.endpoint, m.p256dh, m.auth, m.lang, m.entry,
    case when m.named then left(coalesce(nullif(trim(p.value->>'call'), ''), nullif(trim(p.value->>'name'), ''), nullif(trim(u.raw_user_meta_data->>'full_name'), ''), trim(u.raw_user_meta_data->>'name')), 40) end
  from moved m
  left join auth.users u on u.id = m.user_id
  left join public.user_items p on p.user_id = m.user_id and p.kind = 'state' and p.item_id = 'profile'
  where m.entry is not null and not exists ( -- already marked as prayed on another device
    select 1 from public.user_items i where i.user_id = m.user_id and i.kind = 'salah' and i.item_id = m.entry->>3 and i.value ? (m.entry->>1))
$$;

revoke execute on function public.loi_push_save(text, text, text, text, jsonb, boolean), public.loi_push_take(int) from public, anon, authenticated;
grant execute on function public.loi_push_save(text, text, text, text, jsonb, boolean) to anon, authenticated;
grant execute on function public.loi_push_take(int) to service_role;
