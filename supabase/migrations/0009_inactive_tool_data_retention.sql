-- 0009 — delete tool data and saved pages after 12 months of account inactivity
-- Apply AFTER 0001–0008 to project xrfcxocqqshfilseojau as postgres. Re-runnable.
--
-- Owner decision, 2 December 2026: what a signed-in student saves is kept for
-- one year without use, then deleted automatically. The clock is the ACCOUNT's
-- last activity, not each record's age: a test score is often valid for years
-- (GRE five), and a record-age rule would erase it from a student who is still
-- using the site.
--
-- Activity = the latest of:
--   * the account's creation and last sign-in (auth.users);
--   * any session refresh (auth.sessions — refreshed roughly hourly while the
--     site is open, so a student who only reads their data still counts);
--   * any save or change in a tool, a saved page, or the profile.
-- auth.sessions is read through to_jsonb so the job never depends on which
-- timestamp columns a given Auth version keeps.
--
-- Deleted: every Application Planner, Cost & Funding Planner, Compare
-- Universities, Test Score Tracker and Scholarship Tracker record, and every
-- saved page. Kept: the account itself (sign-in, display name, remembered
-- destination and view, consent stamp) — the student can still sign in, and can
-- delete the account at any time from /account.
--
-- Runs daily at 03:27 UTC, ten minutes after gsb-purge-admin-actions (0002).

create or replace function public.purge_inactive_tool_data(p_keep_days integer default 365)
returns integer
language plpgsql
security definer set search_path = public, auth
as $$
declare
  cutoff timestamptz := now() - make_interval(days => greatest(p_keep_days, 365));
  n integer := 0;
  r record;
begin
  -- Floor: never fewer than 365 days, so a careless caller cannot shorten the
  -- retention period the Privacy Policy promises.
  for r in
    select u.id
    from auth.users u
    where greatest(
      u.created_at,
      coalesce(u.last_sign_in_at, u.created_at),
      coalesce((select max(greatest((to_jsonb(s) ->> 'updated_at')::timestamptz,
                                    (to_jsonb(s) ->> 'refreshed_at')::timestamptz,
                                    (to_jsonb(s) ->> 'created_at')::timestamptz))
                from auth.sessions s where s.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.profiles p where p.id = u.id), u.created_at),
      coalesce((select max(created_at) from public.saved_items t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.planner_applications t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.planner_tasks t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.budget_plans t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.budget_items t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.compare_sets t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.compare_criteria t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.compare_entries t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.compare_scores t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.test_scores t where t.user_id = u.id), u.created_at),
      coalesce((select max(created_at) from public.test_score_sections t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.scholarship_entries t where t.user_id = u.id), u.created_at),
      coalesce((select max(updated_at) from public.scholarship_tasks t where t.user_id = u.id), u.created_at)
    ) < cutoff
    and (
      exists (select 1 from public.saved_items t where t.user_id = u.id)
      or exists (select 1 from public.planner_applications t where t.user_id = u.id)
      or exists (select 1 from public.planner_tasks t where t.user_id = u.id)
      or exists (select 1 from public.budget_plans t where t.user_id = u.id)
      or exists (select 1 from public.compare_sets t where t.user_id = u.id)
      or exists (select 1 from public.test_scores t where t.user_id = u.id)
      or exists (select 1 from public.scholarship_entries t where t.user_id = u.id)
    )
  loop
    -- Parents first; their children cascade. Scholarship links to planner
    -- applications and budget lines are ON DELETE SET NULL, so order is safe.
    delete from public.scholarship_entries where user_id = r.id;
    delete from public.planner_applications where user_id = r.id;
    delete from public.planner_tasks where user_id = r.id;
    delete from public.budget_plans where user_id = r.id;
    delete from public.compare_sets where user_id = r.id;
    delete from public.test_scores where user_id = r.id;
    delete from public.saved_items where user_id = r.id;
    n := n + 1;
  end loop;
  return n; -- number of accounts whose saved data was removed
end;
$$;

revoke all on function public.purge_inactive_tool_data(integer) from public, anon, authenticated;
grant execute on function public.purge_inactive_tool_data(integer) to service_role;

select cron.schedule(
  'gsb-purge-inactive-tool-data',
  '27 3 * * *',
  $$select public.purge_inactive_tool_data(365)$$
);

-- Verify (one row, active = true):
--   select jobname, schedule, active from cron.job where jobname = 'gsb-purge-inactive-tool-data';
-- Dry-run on a young project returns 0:
--   select public.purge_inactive_tool_data(365);
