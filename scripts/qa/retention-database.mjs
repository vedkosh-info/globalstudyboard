/** Local-only check of migration 0009 (one-year inactivity purge). No network, no real accounts.
 * PGLITE_MODULE=<path to @electric-sql/pglite/dist/index.js> node scripts/qa/retention-database.mjs
 * (install pglite outside the repo, as scripts/qa/scholarship-database.mjs describes)
 */
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const runtime = process.env.PGLITE_MODULE ?? resolve('image-pipeline/raw/scholarship-qa-runtime/node_modules/@electric-sql/pglite/dist/index.js');
const { PGlite } = await import(pathToFileURL(runtime).href);
const db = new PGlite();
const q = async (sql, p = []) => (await db.query(sql, p)).rows;
const uid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const [A, B, C, D, E, F] = [1, 2, 3, 4, 5, 6].map(uid);
await db.exec(`
  create role anon; create role authenticated; create role service_role bypassrls; create role supabase_auth_admin;
  create schema auth;
  create table auth.users(id uuid primary key, created_at timestamptz not null default now(), last_sign_in_at timestamptz);
  create table auth.sessions(id uuid primary key default gen_random_uuid(), user_id uuid, created_at timestamptz, updated_at timestamptz, refreshed_at timestamp);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
  create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb $$;
  grant usage on schema public,auth to anon,authenticated,service_role,supabase_auth_admin;
  grant execute on all functions in schema auth to anon,authenticated,service_role,supabase_auth_admin;
  create schema cron;
  create table cron.jobs(name text, schedule text, command text);
  create function cron.schedule(text,text,text) returns bigint language sql as $$ insert into cron.jobs values ($1,$2,$3); select 1::bigint $$;
`);
const files = (await readdir('supabase/migrations')).filter((f) => /^\d{4}_.*\.sql$/.test(f)).sort();
for (const f of files) await db.exec((await readFile(`supabase/migrations/${f}`, 'utf8')).replace('create extension if not exists pg_cron;', ''));
// Re-run 0009 to prove it is re-runnable.
await db.exec(await readFile('supabase/migrations/0009_inactive_tool_data_retention.sql', 'utf8'));

const old = "now() - interval '400 days'";
await q(`insert into auth.users(id, created_at, last_sign_in_at) values
  ($1, now()-interval '800 days', ${old}),   -- A: inactive with data -> purged
  ($2, now()-interval '800 days', ${old}),   -- B: session refreshed 10 days ago -> kept
  ($3, now()-interval '800 days', ${old}),   -- C: test score changed 30 days ago -> kept
  ($4, now()-interval '800 days', now()-interval '5 days'), -- D: signed in recently -> kept
  ($5, now()-interval '800 days', ${old}),   -- E: inactive, no data -> not counted
  ($6, now()-interval '800 days', now()-interval '300 days')`, [A, B, C, D, E, F]); // F: 300 days -> kept
await db.exec('set session_replication_role = replica'); // backdate timestamps without triggers
async function seed(u, at) {
  const ts = `now() - interval '${at} days'`;
  await q(`insert into public.profiles(id, created_at, updated_at) values ($1, ${ts}, ${ts})`, [u]);
  await q(`insert into public.saved_items(user_id, kind, slug, title, created_at) values ($1,'guide','g','G', ${ts})`, [u]);
  const [app] = await q(`insert into public.planner_applications(user_id,name,region,created_at,updated_at) values ($1,'Uni','usa',${ts},${ts}) returning id`, [u]);
  await q(`insert into public.planner_tasks(user_id,application_id,title,created_at,updated_at) values ($1,$2,'Task',${ts},${ts}),($1,null,'GRE date',${ts},${ts})`, [u, app.id]);
  const [plan] = await q(`insert into public.budget_plans(user_id,region,label,currency_code,created_at,updated_at) values ($1,'usa','B','USD',${ts},${ts}) returning id`, [u]);
  const [item] = await q(`insert into public.budget_items(user_id,plan_id,kind,category,label,amount,created_at,updated_at) values ($1,$2,'funding','scholarship','S',100,${ts},${ts}) returning id`, [u, plan.id]);
  const [set] = await q(`insert into public.compare_sets(user_id,region,label,created_at,updated_at) values ($1,'usa','C',${ts},${ts}) returning id`, [u]);
  const [cr] = await q(`insert into public.compare_criteria(user_id,set_id,label,created_at,updated_at) values ($1,$2,'Cost',${ts},${ts}) returning id`, [u, set.id]);
  const [en] = await q(`insert into public.compare_entries(user_id,set_id,name,created_at,updated_at) values ($1,$2,'Uni',${ts},${ts}) returning id`, [u, set.id]);
  await q(`insert into public.compare_scores(user_id,entry_id,criterion_id,score,created_at,updated_at) values ($1,$2,$3,3,${ts},${ts})`, [u, en.id, cr.id]);
  const [sc] = await q(`insert into public.test_scores(user_id,exam_slug,score_text,test_date,created_at,updated_at) values ($1,'gre','320',current_date-500,${ts},${ts}) returning id`, [u]);
  await q(`insert into public.test_score_sections(user_id,score_id,label,value,created_at) values ($1,$2,'Quant','165',${ts})`, [u, sc.id]);
  const [se] = await q(`insert into public.scholarship_entries(user_id,name,region,application_id,budget_item_id,created_at,updated_at) values ($1,'Award','usa',$2,$3,${ts},${ts}) returning id`, [u, app.id, item.id]);
  await q(`insert into public.scholarship_tasks(user_id,scholarship_id,title,created_at,updated_at) values ($1,$2,'Essay',${ts},${ts})`, [u, se.id]);
}
for (const u of [A, B, C, D, F]) await seed(u, 400);
await q(`insert into auth.sessions(user_id, created_at, updated_at, refreshed_at) values ($1, now()-interval '400 days', now()-interval '400 days', now()-interval '10 days')`, [B]);
await q(`update public.test_scores set updated_at = now()-interval '30 days' where user_id = $1`, [C]);
await db.exec('set session_replication_role = origin');

const tables = ['saved_items','planner_applications','planner_tasks','budget_plans','budget_items','compare_sets','compare_criteria','compare_entries','compare_scores','test_scores','test_score_sections','scholarship_entries','scholarship_tasks'];
const count = async (u) => { let n = 0; for (const t of tables) n += Number((await q(`select count(*)::int n from public.${t} where user_id=$1`, [u]))[0].n); return n; };
const before = { B: await count(B), C: await count(C), D: await count(D), F: await count(F) };
assert.equal(await count(A), 14, 'A seeded (14 rows across 13 tables)');

// A signed-in student cannot run the purge.
await q("select set_config('request.jwt.claim.sub',$1,false)", [D]);
await db.exec('set role authenticated');
await assert.rejects(q('select public.purge_inactive_tool_data(365)'), /permission denied/);
await db.exec('reset role');

// The floor: a shorter window still means 365 days (F, inactive 300 days, survives).
const purged = (await q('select public.purge_inactive_tool_data(30) n'))[0].n;
assert.equal(purged, 1, 'exactly one account purged');
assert.equal(await count(A), 0, 'A: all tool data and saved pages deleted');
assert.equal((await q('select count(*)::int n from public.profiles where id=$1', [A]))[0].n, 1, 'A: account profile kept');
assert.equal((await q('select count(*)::int n from auth.users where id=$1', [A]))[0].n, 1, 'A: sign-in kept');
assert.equal(await count(B), before.B, 'B kept (recent session refresh)');
assert.equal(await count(C), before.C, 'C kept (recent change in a tool)');
assert.equal(await count(D), before.D, 'D kept (recent sign-in)');
assert.equal(await count(F), before.F, 'F kept (300 days < 365 floor)');
assert.equal((await q('select public.purge_inactive_tool_data(365) n'))[0].n, 0, 'second run removes nothing');
const jobs = await q("select * from cron.jobs where name='gsb-purge-inactive-tool-data'");
assert.ok(jobs.length >= 1 && /purge_inactive_tool_data\(365\)/.test(jobs[0].command), 'cron job scheduled');
console.log('retention-database: all checks passed');
