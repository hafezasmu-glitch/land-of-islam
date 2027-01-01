-- ============================================================
-- LAND OF ISLAM
-- Migration 0006: table privileges, spelled out instead of relying on
-- the project's defaults. Row level security still decides which rows.
-- ============================================================
revoke all on all tables in schema public from anon, authenticated;

grant select on public.content_sources, public.content_reviews to anon, authenticated;
grant insert on public.content_reports to anon, authenticated;
grant select, update on public.content_reports to authenticated;
grant insert, update, delete on public.content_sources to authenticated;
grant insert, update on public.content_reviews to authenticated;
grant select on public.audit_logs to authenticated;

grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.user_roles to authenticated;
grant select, insert, update, delete on public.course_enrollments, public.lesson_progress, public.user_items to authenticated;

-- Trigger functions are not meant to be called through the API.
revoke execute on function public.loi_handle_new_user(), public.loi_audit_status_change(), public.loi_set_updated_at() from public, anon, authenticated;
-- Role checks only make sense for a signed-in visitor.
revoke execute on function public.loi_has_role(text[]), public.loi_is_admin(), public.loi_is_reviewer_or_admin(), public.loi_is_editor_or_above() from public, anon;
grant execute on function public.loi_has_role(text[]), public.loi_is_admin(), public.loi_is_reviewer_or_admin(), public.loi_is_editor_or_above() to authenticated;
alter function public.loi_set_updated_at() set search_path = '';
