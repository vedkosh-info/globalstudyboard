// PGlite test of the shared-identity site schema. Run from the sites-identity repo (it
// provides the identity schema + harness):
//   cd ../sites-identity && ../globalstudyboard/node_modules/.bin/tsx ../globalstudyboard/supabase/shared-identity/site-schema.test.mts
import { readFileSync } from 'node:fs';
import {
  createDb, createUser, createSession, callAs, asUser, scalar, makeMember, NOTICE,
} from '../../../sites-identity/tests/sql/harness.ts';

const SQL = readFileSync(new URL('./globalstudyboard_site_schema.sql', import.meta.url), 'utf8');
let pass = 0, fail = 0;
async function t(name: string, fn: () => Promise<void>) {
  try { await fn(); pass++; console.log('  ✓', name); } catch (e) { fail++; console.log('  ✗', name, '—', (e as Error).message); }
}
function eq(a: unknown, b: unknown) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); }
async function throws(p: Promise<unknown>, re?: RegExp) {
  try { await p; } catch (e) { if (re && !re.test((e as Error).message)) throw new Error('wrong error: ' + (e as Error).message); return; }
  throw new Error('expected an error');
}

const db = await createDb({ sites: ['bharatboard'] });

await t('join_site(globalstudyboard) refuses before the schema exists', async () => {
  const uid = await createUser(db, { meta: { birth_year: '1990' } });
  const sid = await createSession(db, uid);
  await throws(callAs(db, uid, `select identity.join_site('globalstudyboard', $1, '{}'::text[])`, [NOTICE], { sessionId: sid }), /site_not_ready/);
});

await t('schema applies', async () => { await db.exec(SQL); });
await t('schema re-applies (idempotent)', async () => { await db.exec(SQL); });

const a = await makeMember(db, ['globalstudyboard']);
const b = await makeMember(db, ['globalstudyboard']);
const bbOnly = await makeMember(db, ['bharatboard']);

const insApp = (uid: string, sid: string, opts = {}) =>
  callAs(db, uid, `insert into globalstudyboard.planner_applications (user_id, name, region) values ($1, 'MIT', 'usa') returning id`, [uid], { sessionId: sid, ...opts });

await t('member inserts and reads own planner row', async () => {
  await insApp(a.uid, a.sid);
  eq(await callAs(db, a.uid, `select count(*)::int from globalstudyboard.planner_applications`, [], { sessionId: a.sid }), 1);
});
await t('another member sees none of it', async () => {
  eq(await callAs(db, b.uid, `select count(*)::int from globalstudyboard.planner_applications`, [], { sessionId: b.sid }), 0);
});
await t('member cannot write a row for someone else', async () => {
  await throws(callAs(db, b.uid, `insert into globalstudyboard.planner_applications (user_id, name, region) values ($1, 'X', 'usa')`, [a.uid], { sessionId: b.sid }));
});
await t('bharatboard-only user cannot read or write GSB data', async () => {
  eq(await callAs(db, bbOnly.uid, `select count(*)::int from globalstudyboard.planner_applications`, [], { sessionId: bbOnly.sid }), 0);
  await throws(insApp(bbOnly.uid, bbOnly.sid));
});
await t('password session refused', async () => {
  await throws(insApp(a.uid, a.sid, { amr: [{ method: 'password', timestamp: 1 }] }));
});
await t('anon has no access', async () => {
  await throws(callAs(db, null, `select count(*) from globalstudyboard.planner_applications`, [], { role: 'anon' }));
});
await t('budget + item, compare set, profile, saved item', async () => {
  await asUser(db, a.uid, async (tx) => {
    const p = await tx.query<{ id: string }>(`insert into globalstudyboard.budget_plans (user_id, region, label, currency_code) values ($1,'usa','Plan','USD') returning id`, [a.uid]);
    await tx.query(`insert into globalstudyboard.profiles (id, display_name) values ($1, 'A')`, [a.uid]);
    await tx.query(`insert into globalstudyboard.saved_items (user_id, kind, slug, title, region) values ($1,'guide','x','X','usa')`, [a.uid]);
    await tx.query(`insert into globalstudyboard.compare_sets (user_id, region, label) values ($1,'usa','Set')`, [a.uid]);
    void p;
  }, { sessionId: a.sid });
});
await t('save_test_score RPC works for a member', async () => {
  const r = await callAs<Record<string, unknown>>(db, a.uid, `select globalstudyboard.save_test_score(gen_random_uuid(), true, 'gre', '320', current_date - 10, null, '[]'::jsonb)`, [], { sessionId: a.sid });
  if (!r) throw new Error('no result');
});
await t('save_scholarship_entry RPC works for a member', async () => {
  await callAs(db, a.uid, `select (globalstudyboard.save_scholarship_entry(gen_random_uuid(), true, 'Fulbright', 'usa')).id`, [], { sessionId: a.sid });
});
await t('save_test_score refused for a non-member', async () => {
  await throws(callAs(db, bbOnly.uid, `select globalstudyboard.save_test_score(gen_random_uuid(), true, 'gre', '320', current_date - 10, null, '[]'::jsonb)`, [], { sessionId: bbOnly.sid }));
});
await t('signed-in users cannot run export_user / erase_user', async () => {
  await throws(callAs(db, a.uid, `select globalstudyboard.erase_user($1)`, [b.uid], { sessionId: a.sid }));
  await throws(callAs(db, a.uid, `select globalstudyboard.export_user($1)`, [b.uid], { sessionId: a.sid }));
});
await t('export_user lists the data', async () => {
  const j = await scalar<Record<string, unknown[]>>(db, `select globalstudyboard.export_user($1)`, [a.uid]);
  eq([j.planner_applications.length >= 1, j.budget_plans.length, j.test_scores.length, j.scholarship_entries.length], [true, 1, 1, 1]);
});
const counts = (uid: string) => scalar<number>(db, `select (
  (select count(*) from globalstudyboard.planner_applications where user_id=$1)+(select count(*) from globalstudyboard.budget_plans where user_id=$1)+
  (select count(*) from globalstudyboard.test_scores where user_id=$1)+(select count(*) from globalstudyboard.scholarship_entries where user_id=$1)+
  (select count(*) from globalstudyboard.profiles where id=$1)+(select count(*) from globalstudyboard.saved_items where user_id=$1)+
  (select count(*) from globalstudyboard.compare_sets where user_id=$1))::int`, [uid]);
await t('leave_site erases GSB data at once', async () => {
  await insApp(b.uid, b.sid);
  await callAs(db, b.uid, `select identity.leave_site('globalstudyboard')`, [], { sessionId: b.sid });
  eq(await counts(b.uid), 0);
});
await t('erase_all_sites leaves nothing (erase_user count = 0)', async () => {
  if ((await counts(a.uid)) === 0) throw new Error('fixture empty');
  await scalar(db, `select identity.erase_all_sites($1)`, [a.uid]);
  eq(await counts(a.uid), 0);
});
await t('erase_user is a no-op for a never-joined user', async () => {
  await scalar(db, `select globalstudyboard.erase_user($1)`, [bbOnly.uid]);
});
await t('deleting the auth user cascades', async () => {
  const c = await makeMember(db, ['globalstudyboard']);
  await insApp(c.uid, c.sid);
  await db.query(`delete from auth.users where id = $1`, [c.uid]);
  eq(await counts(c.uid), 0);
});
await t('under-18 correction blocks access', async () => {
  const d = await makeMember(db, ['globalstudyboard']);
  await insApp(d.uid, d.sid);
  await db.query(`update identity.people set birth_year = extract(year from now())::int - 10, birth_date = null where user_id = $1`, [d.uid]).catch(async () => {
    await db.query(`update identity.people set birth_year = extract(year from now())::int - 10 where id = $1`, [d.uid]);
  });
  eq(await callAs(db, d.uid, `select count(*)::int from globalstudyboard.planner_applications`, [], { sessionId: d.sid }), 0);
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
