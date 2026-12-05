# GlobalStudyBoard — Accounts (login + user management): owner runbook

**Production schema update — 29 October 2026 (plus 2 December 2026 `0006` catalogue sync note):** migration
`0008_scholarship_tracker.sql` was applied in the authenticated SQL Editor to
`globalstudyboard` (`xrfcxocqqshfilseojau`). Both tables and all three RPCs resolve
in SQL and the live REST schema. **On the next production deploy (Wave 3C / Wave 4C exam additions), re-run `supabase/migrations/0006_test_scores.sql` in the authenticated Supabase SQL Editor as `postgres` under `contact@globalstudyboard.com` so the named `test_scores_exam_slug_check` constraint updates to the current exam catalogue (`check-tools.ts` + local `PGlite` verified idempotent re-application).** A rollback-only live test passed own-row RLS,
anonymous-write revocation, creation/default checklist, retry preservation,
stale-edit refusal, duplicate-safe funding, cross-account isolation and
password-session refusal. All synthetic test data was rolled back. Existing
0003–0006 tool tables and `save_test_score` are present. The saved-pages advisory
lock and anonymous-write revocations from 0007 were observed; this is not a full
reverification of every historical migration or real OTP/OAuth delivery.

The September statuses below are historical, including their old PENDING labels;
use this dated update for current observations. Real student task studies,
assistive-technology tests and sign-in delivery remain separate checks.

**Status (19 Sep 2026, later):** code complete, independently reviewed (63-agent adversarial
QA, 57 fixes), verified end-to-end locally and on the live site; Supabase project provisioned
and configured; **accounts are LIVE in production (owner decision) in e-mail-LINK mode on the
built-in mailer** — Gate A (custom SMTP) is the one gate that now affects real visitors. Release
gates are listed in order — each one is a policy or reliability requirement, not a nicety.

**Where each gate stands (19 Sep 2026) and why the rest is yours:** every remaining step is
either an *account you must own* (Resend, Google Cloud, Supabase ownership — GSB services must
live under contact@globalstudyboard.com, and only you can create or sign into that identity), a
*credential paste* (the Resend API key into Supabase SMTP, the Google client secret into
Supabase) or a *terms acceptance* (Play Console) — all three are things the assistant will not
do on your behalf, by design.

| Gate | State | What is left, exactly |
|---|---|---|
| A — SMTP + code template | **owner** | Resend account under contact@globalstudyboard.com (none exists — resend.com showed no session), add domain, publish the DNS records at GoDaddy (the domain's nameservers are `ns01/ns02.domaincontrol.com`; the existing Google Workspace SPF on the root stays — Resend uses its own `send.` subdomain), create API key, paste into Supabase SMTP, edit the template, then raise "emails per hour" (the field is disabled until SMTP exists). |
| B — Play Console | **owner** | The console is blocked behind a *new Play Console Terms of Service* screen for the developer account — accept it, then do the Data-safety / deletion-URL / app-access steps below. |
| C — AdSense exclusions | **blocked by AdSense** | globalstudyboard.com is still "Needs attention — Low value content" (10 Jul 2026), so it is absent from Ads → By site and page exclusions cannot be set yet. The code already skips the four routes, so nothing is exposed; add the exclusions once the site is approved. |
| D — Vercel env | **done — accounts are ON (owner decision, 19 Sep 2026, ahead of Gate A)** | All six variables are set in Production + Development (Preview deliberately unset). The owner chose to switch the feature on before custom SMTP exists so it can be validated on the live site. **Until Gate A is done, sign-in e-mails come from Supabase's built-in mailer, capped at about 2 per hour project-wide** — the third visitor in an hour sees "Please wait a moment before asking for another e-mail" and must retry later. Complete Gate A soon; then flip `NEXT_PUBLIC_EMAIL_OTP_CODE=true` and redeploy. |
| E — Google Sign-In | **done 19 Sep 2026** | Project `globalstudyboard-gsb` + published consent screen + web client created under contact@vedkosh.com (owner of the contact@globalstudyboard.com alias); provider enabled in Supabase; flag on in Vercel. See Gate E below. |

Everything account-related for GSB uses **contact@globalstudyboard.com** (admin identity,
SMTP sender, OAuth consent screen, Play Console). Never the VedKosh addresses.

---

## 0. What exists

| Layer | Where |
|---|---|
| Supabase project | `globalstudyboard`, ref `xrfcxocqqshfilseojau`, AWS ap-south-1 (Mumbai), org `vedkosh-info` (Free) — a **separate** project from VedKosh's |
| Dashboard config (done) | Site URL `https://www.globalstudyboard.com`; redirect URLs `…/auth/callback` (+ `**` wildcards) for www, `localhost:5000`, `localhost:5050`; e-mail OTP length **6**, expiry **900 s**; access-token (JWT) expiry **900 s**; Custom Access Token hook → `public.custom_access_token_hook` (refuses password sessions) **enabled** |
| Schema (applied 18 Sep) | `supabase/migrations/0001_accounts.sql` — `profiles`, `saved_items`, `admin_actions`, RLS + guards; verified with `to_regclass`/`to_regprocedure`. `0002_retention_cron.sql` — daily `pg_cron` purge of moderation records older than 12 months (`gsb-purge-admin-actions`, verified active in `cron.job`) + a CHECK that `consent_version` is never a future date |
| Schema — **0003 PENDING (owner step)** | `supabase/migrations/0003_planner.sql` — `planner_applications` + `planner_tasks` for the Application Planner (`/tools/application-planner`): RLS own-row + passwordless guard, a task may only reference the caller's own application, https-only links, caps 100 / 1,000 whose guard triggers refuse a row aimed at another account (or from a password-authenticated session, or a signed-out request) BEFORE counting — so the cap error never tells anyone how many rows another account holds; for a caller holding only the public key that is true because the signed-out (`anon`) role has no INSERT/UPDATE on either table (the file revokes Supabase's default grant on every run), so its write is refused before any trigger runs — and that serialise each count with a transaction-scoped advisory lock per account, so two requests in flight at once cannot both pass a cap; the destination list as a NAMED constraint (`planner_applications_region_check`) dropped and re-added on every run, so a re-run after a new destination is added updates the live list, `set_updated_at` triggers, service_role grants. **Until it is run, a signed-in visitor sees "The planner is being switched on for your account right now" and the college-page "Add to planner" button answers "Could not add it" (verified locally 22 Sep 2026).** Covered by the 0001–0007 PGlite run (261 checks, see the 0007 row). Run it in the SQL editor as `postgres`, then the two verify queries at its foot (four non-null values; then every value false). |
| Schema — **0004 PENDING (owner step)** | `supabase/migrations/0004_cost_planner.sql` — `budget_plans` + `budget_items` for the Cost & Funding Planner (`/tools/cost-planner`): RLS own-row + passwordless guard, an item may only reference the caller's own plan, one ISO currency per plan, `numeric(12,2)` amounts (exact cents, bounded), caps 12 budgets / 60 lines per budget (the line cap also holds when a line is moved to another of the student's budgets) whose guard triggers refuse a row aimed at another account (or from a password-authenticated session, or a signed-out request) BEFORE counting and serialise the count per account / per budget (a transaction-scoped advisory lock), no INSERT/UPDATE for the signed-out role, the destination list as a NAMED constraint (`budget_plans_region_check`) dropped and re-added on every run, `set_updated_at` triggers, service_role grants. **Covered by the 0001–0007 PGlite run (261 checks — see the 0007 row)**, which includes the cap-on-move guard, the signed-out refusal and the serialised counts added on 29 Sep 2026. (History: the first run, in a WebAssembly Postgres (PGlite 18) on 22 Sep 2026 together with 0003, passed 38 behavioural checks — RLS isolation between two users, password-session refusal, every CHECK, both caps, cascade on plan and on user deletion, idempotent re-run.) Until it is run in Supabase, a signed-in visitor sees "The budget planner is being switched on for your account right now". Run it in the SQL editor as `postgres` after 0003, then the two verify queries at its foot (four non-null values; then every value false). |
| Schema — **0005 PENDING (owner step)** | `supabase/migrations/0005_compare_universities.sql` — `compare_sets` + `compare_criteria` + `compare_entries` + `compare_scores` for Compare Universities (`/tools/compare-universities`): RLS own-row + passwordless guard, a criterion/entry may only reference the caller's own comparison, a score may only join an entry and a criterion of the same comparison, caps 20 comparisons / 8 criteria / 4 universities / 8 scores per university (the criteria and university caps also fire when a row is moved to another comparison; the score cap keeps the 640-scores-per-account bound for a university moved between comparisons, which keeps its old scores, and never counts a cell that is already scored, so the tool's one-request upsert still re-scores a fully scored university) whose guard triggers refuse a row aimed at another account (or from a password-authenticated session, or a signed-out request) BEFORE counting and serialise the count per account / comparison / university (a transaction-scoped advisory lock), no INSERT/UPDATE for the signed-out role, the destination list as a NAMED constraint (`compare_sets_region_check`) dropped and re-added on every run, `set_updated_at` triggers, service_role grants. **Covered by the 0001–0007 PGlite run (261 checks — see the 0007 row)**, which includes the refuse-before-counting guards, the named region constraints, the per-university score cap, the signed-out refusal and the serialised counts of 0003–0005 added on 29 Sep 2026. (History: the first run, in PGlite (Postgres 18) on 23 Sep 2026 together with 0003 + 0004, passed 59 behavioural checks.) Until it is run in Supabase, a signed-in visitor sees "The comparison tool is being switched on for your account right now" and the profile-page "Add to compare" button answers "Could not add it". Run it in the SQL editor as `postgres` after 0004, then the two verify queries at its foot (seven non-null values; then every value false). |
| Schema — **0006 PENDING (owner step)** | `supabase/migrations/0006_test_scores.sql` — `test_scores` + `test_score_sections` for the Test Score Tracker (`/tools/test-score-tracker`): RLS own-row + passwordless guard, a section may only reference the caller's own score, `exam_slug` restricted to the site's exam catalogue by a NAMED CHECK (kept in step with `lib/admission-guides.ts` by the prebuild `check-tools`), the score stored only as the text received (1–200 chars — no numeric copy), and a test date that has already been sat: a NAMED CHECK allows 1 Jan 1990 up to today + 1 day (the day of slack is for students east of UTC — the form itself stops at the visitor's local today and sends booked sittings to the Application Planner). Caps 100 scores / 6 sections per score (the section cap also fires when a section is moved to another score); both guard triggers refuse another account's row, a password-authenticated session or a signed-out request BEFORE counting and serialise the count per account / per attempt (a transaction-scoped advisory lock), so a cap error never reveals another account's count; for a caller holding only the public key that is true because the signed-out (`anon`) role has no INSERT/UPDATE on either table (the file revokes Supabase's default grant on every run), so its write is refused before any trigger runs. `set_updated_at` trigger, service_role grants, and `save_test_score(uuid, boolean, text, text, date, text, jsonb)` (SECURITY INVOKER, so RLS still applies), through which the tool saves an attempt and its sections in ONE transaction — a failed section rolls the whole save back. It is retry-safe for a new attempt: the tool mints the attempt's id when the form opens, so a retry after a lost response updates the row it already created instead of adding a duplicate; an edit of an attempt deleted meanwhile is refused as not found rather than re-created; an id belonging to another account collides and changes nothing. Safe to re-run: the exam list and the date rule are named constraints dropped and re-added (running the file again after the catalogue grows updates the list; it fails loudly, by design, if a score already on record uses an exam being removed), and a database that ran an earlier draft has its `score_numeric` column and the numeric-score signature of `save_test_score()` dropped. **Covered by the 0001–0007 PGlite run (261 checks — see the 0007 row)**, which includes the signed-out-write and serialised-count checks for this file. (History: an earlier run the same day, 29 Sep 2026, in a local Postgres 18 (PGlite) with stubbed `auth` together with 0003–0005, passed 130 behavioural checks — RLS isolation between two users, password-session refusal, every CHECK (including the future-date refusal, today and the one-day slack), both caps and cap-on-move, no cross-account cap oracle, the same-owner section guard, atomic rollback, the retry-safe create and not-found edit, no numeric copy stored, idempotent re-run.) Until it is run in Supabase, a signed-in visitor sees "The score tracker is being switched on for your account right now" and the exam-page "Record your score" link lands on that notice. Run it in the SQL editor as `postgres` after 0005, then the two verify queries at its foot (five non-null values; then every value false). |
| Schema — **0007 PENDING (owner step)** | `supabase/migrations/0007_accounts_hardening.sql` — brings 0001's live `saved_items` and `profiles` up to the 0003–0006 posture without editing 0001: `guard_saved_items_cap()` now refuses another account's row, a password-authenticated session or a signed-out request BEFORE counting (0001's version let any caller — even one holding only the public key — read "does that account hold 500 saved pages?" off the cap error) and serialises the count per account like the 0003–0006 guards; the signed-out (`anon`) role loses INSERT/UPDATE on `saved_items` and `profiles` (Supabase's default grant — RLS refused those writes anyway, but only after the cap trigger had run; SELECT and DELETE stay, so a signed-out read still answers with an empty list); and the destination lists on `profiles.preferred_region` and `saved_items.region` (the nine destinations, plus `global` on saved pages) become NAMED constraints — `profiles_preferred_region_check`, `saved_items_region_check`, the names Postgres gave 0001's inline CHECKs, so they are replaced, not duplicated — dropped and re-added on every run, so a new destination goes live on a re-run. Nullability unchanged; no new table, column or data. Executed in PGlite on 29 Sep 2026 after 0001–0006 with 0001's real `amr`-reading `session_is_passwordless()`, and re-run on 30 Sep 2026 against the unchanged files: **261 behavioural checks passed** across 0001–0007 (including the same refusal below and at another account's 500-page cap, the password-session refusal, the own-account cap, every destination accepted and a 10th refused on both columns, NULL still allowed, idempotent re-run, and a removal in use failing loudly with the old list intact; and, added the same day, on all 11 capped tables: a signed-out insert refused with the same "permission denied" one row below the cap and at it — and by the guard itself if the grant is ever restored — while a service-role or SQL-editor write still reaches the cap; each guard taking the advisory lock on exactly its own scope's key and holding it until commit, and a many-row statement still stopped whole at a per-account and a per-budget cap (the lock is re-entrant); compare_scores' 8-per-university cap, which never counts a re-score; every file's footer verify queries run as written). PGlite has one backend and cannot run two transactions at once, so the run proves the locks are taken, on the right keys, for the right span — that two concurrent requests cannot both pass a cap rests on PostgreSQL's advisory locks and READ COMMITTED snapshots (Supabase's default isolation), not on a test. Run it in the SQL editor as `postgres` after 0006, as one script (the editor's single transaction rolls a failed re-add back), then the verify queries at its foot (the anon query: both false). **Re-run it after any re-run of 0001**, which re-creates its own, weaker guard. |
| Schema — **0008 APPLIED — 29 Oct 2026** | `supabase/migrations/0008_scholarship_tracker.sql` — `scholarship_entries` + `scholarship_tasks`, passwordless own-row RLS, account-deletion cascades, anonymous-write revocation, serialized caps (100 scholarships, 20 tasks per scholarship, 1,000 tasks per account), retry-safe save functions with stale-edit checks, and atomic confirmed-funding transfer into the student's existing same-destination, same-currency budget. Local database harness: 74 checks passed over migrations 0001–0008. Live SQL/REST schema and rollback-only access/save checks passed on 29 Oct 2026 (see dated update above); real sign-in delivery remains separate. See the rollout checklist below. |
| Env (local, gitignored) | `.env.local` in root + worktree: URL, publishable key, secret key, `ADMIN_EMAILS=contact@globalstudyboard.com`, `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=false`, `NEXT_PUBLIC_EMAIL_OTP_CODE=false` — see `.env.example` |
| Inbox-free QA | `node scripts/auth-qa.mjs create|otp|show|delete <a REAL mailbox you own, plus-tagged — e.g. contact+qa1@globalstudyboard.com>`. **Never an invented address**: the form's send step e-mails it, a non-existent mailbox bounces, and Supabase warned on 19 Sep 2026 that bounce-backs put the project's sending privileges at risk (the script now refuses such addresses). |

### Scholarship Tracker — 0008 rollout checklist

1. With deployment authorised for this turn, confirm the selected repository is
   GlobalStudyBoard and the Supabase project is **`globalstudyboard`, ref
   `xrfcxocqqshfilseojau`**. Use the project's own account,
   **contact@globalstudyboard.com**. Do not use another project's database or
   copy credentials into a document, command output or commit.
2. Inspect the live schema before applying anything. Migrations **0001–0007**
   are prerequisites; the historical pending rows above must be checked against
   the actual project. Apply any missing migrations in numeric order using the
   procedure in `supabase/migrations/README.md`. Re-run 0007 after any re-run of
   0001, which restores its older cap guard.
3. Run the complete `0008_scholarship_tracker.sql` in the SQL Editor as
   `postgres`, with no partial text selection. Run its footer verification
   queries: both tables and all three save/transfer functions must resolve
   (five non-null values), and the anonymous insert/update checks must both be
   false. Confirm own-row passwordless policies and grants in the live schema.
4. Before pushing the website, require a full passing production build and the
   independent QA sign-off. Include account export, privacy and deletion copy
   in the same release as the tool. Set `SITE_LASTMOD` to the actual deploy date
   only at that release. Consolidate only GSB's authorised changes according to
   the repository's deploy rules.
5. With a controlled GSB test account and a real mailbox you own, verify the
   configured sign-in method, sign-out, save/edit/reload, checklist dates,
   Planner-to-tracker record links, destination switching, and CSV/PDF download.
   Use a second controlled account to confirm isolation. Check full account
   export and deletion using disposable test records, and verify that the
   confirmed-funding action adds exactly one line to a matching test budget.
   Do not create test accounts with invented mailboxes.
6. Record migration results, release revision and test outcomes here and in the
   implementation/QA reports. If the migration is unavailable, the tracker must
   show its setup state; do not describe it as live or fully verified. Do not
   delete populated tables as a rollback: retain student records and use a
   reviewed corrective migration or hide the unavailable interface.

The tracker needs no new API key, AI service, storage bucket, document upload or
notification provider. See
`docs/SCHOLARSHIP_TRACKER_IMPLEMENTATION_2026-10-28.md` for scope, local evidence
and the student-validation plan.

## 1. Release gates — do these BEFORE setting the Vercel env vars

### Gate A — custom SMTP + one-time-code template (required for real users — NOW URGENT)
**19 Sep 2026: Supabase e-mailed twice ("Email Sending Privileges … at risk due to Bounce
Backs")** — the bounces were the QA throwaway addresses, which are now banned (see the QA row
above), but the warning means the built-in mailer can be restricted at any time, and accounts
are already live. Custom SMTP takes the project off the shared mailer entirely: do this gate
first.
Supabase's built-in mailer sends **~2 e-mails per hour** and its template can only be
edited once custom SMTP exists. Until then the e-mail carries a **link** that only works on
the same device/browser that asked for it (PKCE) — fine for testing, not for the public.
1. Resend (or another SMTP provider) → add domain `globalstudyboard.com` → publish the SPF
   + DKIM DNS records it shows → create an API key.
2. Supabase → Authentication → Emails → **SMTP Settings**: host `smtp.resend.com`, port
   `465`, user `resend`, password = the API key, sender **contact@globalstudyboard.com**,
   sender name `GlobalStudyBoard`.
3. Authentication → Emails → Templates → **Magic link or OTP**: subject
   `Your GlobalStudyBoard sign-in code`; body must print `{{ .Token }}` (the 6-digit code)
   and may keep `{{ .ConfirmationURL }}` as a secondary link. Save.
4. Authentication → Rate Limits: set "emails per hour" deliberately (e.g. 60) — this is the
   only brake on a script walking an e-mail list.
5. Set `NEXT_PUBLIC_EMAIL_OTP_CODE=true` in Vercel (Production) with the other vars in Gate D.
   Never before step 3 — the form's copy would promise a code the e-mail does not contain.
6. DMARC on `globalstudyboard.com`: start `v=DMARC1; p=none; rua=mailto:contact@globalstudyboard.com`.
7. **`/privacy` currently says sign-in e-mail is sent by Supabase's own service and that we are
   moving it to Resend** (section "Your account → Where and who processes it" + "International
   transfers"). The moment custom SMTP goes live, change those two sentences to name Resend as
   the sender, in the SAME deploy (constitution §9.4) — and if you choose a different provider,
   name that one instead. A legal page that names the wrong processor is a false statement.

### Gate B — Google Play (the Android app renders the live site)
The moment accounts are live on the web, the Play app "allows account creation". In Play
Console → App content, BEFORE the web env flips:
1. **Data safety** — re-declare: Personal info → E-mail address, Name (display name), User IDs;
   App activity → other user-generated content (saved pages, and — once the applicable
   migrations 0003–0008 run — tool records: planner entries, budgets, comparisons, test
   scores, scholarship entries and checklists). Decide deliberately whether the Cost & Funding Planner's amounts belong under
   Financial info → Other financial info as well; the declaration must match what `/privacy`
   says the account stores. Purposes: App functionality, Account management. Collected,
   encrypted in transit, not shared, user can request deletion.
2. **Data deletion** → account-deletion URL `https://www.globalstudyboard.com/delete-account`
   (public, logged-out, in the sitemap and footer).
3. **App access** → if any functionality is restricted to signed-in users, provide reviewer
   sign-in instructions (a throwaway address you control on the site's domain + the
   inbox-free code from `scripts/auth-qa.mjs otp`).
4. Sequence this against resubmission #3 (in review since 12 Sep) — file the changes after it
   resolves, or note them in the resubmission; do not change declarations mid-review.
5. Android developer verification is due **30 Sep 2026** regardless.

### Gate C — AdSense page exclusions
The loader already skips `/login`, `/account`, `/admin`, `/auth/` in code (`components/AdsLoader.tsx`).
Mirror it: AdSense → Ads → By site → www.globalstudyboard.com → Page exclusions → add the same four.

### Gate D — Vercel environment (Production + Development only, NEVER Preview)
Preview builds would otherwise reach production data with a working delete endpoint.
```
NEXT_PUBLIC_SUPABASE_URL=https://xrfcxocqqshfilseojau.supabase.co      # set 19 Sep 2026 (accounts ON)
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_zlsn99QaKkrwGJ2X_EwMDA_4QLZwsSQ   # set 19 Sep 2026
SUPABASE_SECRET_KEY=<set 19 Sep 2026, Production + Development>
ADMIN_EMAILS=contact@globalstudyboard.com                                # set 19 Sep 2026
NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true                                     # set 19 Sep 2026 (Gate E done)
NEXT_PUBLIC_EMAIL_OTP_CODE=false                                         # set 19 Sep 2026; 'true' only after Gate A step 3
```
To switch accounts OFF again in an emergency: `npx vercel env rm NEXT_PUBLIC_SUPABASE_URL production` (and `development`) + redeploy — every account surface returns to its dormant state (no sign-in control, routes answer 503) and the CSP drops the Supabase origin. After Gate A: `npx vercel env rm NEXT_PUBLIC_EMAIL_OTP_CODE production && printf '%s' 'true' | npx vercel env add NEXT_PUBLIC_EMAIL_OTP_CODE production` (and `development`), then redeploy.
`NEXT_PUBLIC_*` values are inlined at build time — **redeploy** after setting them. The CSP
gains `https://xrfcxocqqshfilseojau.supabase.co` in `connect-src` automatically at build.

Function regions (changed November 2026 — do NOT re-pin the whole project to Mumbai): only the
five routes that talk to the Mumbai database from Vercel run in **Mumbai (bom1)**, pinned per
route in `vercel.json` `functions` (`app/auth/callback`, `app/api/account/**`,
`app/api/admin/**`). The project default is **Washington, D.C. (iad1)**. The default region is
also where Vercel keeps the ISR cache that serves every prerendered page, and Fast Origin
Transfer is billed at that region's rate: $0.25/GB in bom1 against $0.06/GB in iad1. Pinning
the whole project to bom1 (30 Sep → Nov 2026) roughly doubled GSB's bill with no gain, because
planner/tracker/compare saves go browser → Supabase directly and never touch a Vercel function.
`/privacy` already discloses Vercel as the host and the United States as a possible processing
location, so this is a cost/performance choice, not a compliance one.

Auth audit rows are NOT written to `auth.audit_log_entries` on this project (verified 0 rows on
19 Sep 2026 after a full day of sign-ins and deletions — the provider keeps them in its own log
store under the plan's retention). If a future dashboard setting turns database audit logging
on, add a purge for that table to migration 0002 first, or `/privacy`'s "days, not months" stops
being true.

### Gate E — Google Sign-In — DONE 19 Sep 2026 (same redirect flow as VedKosh)
The code was already complete and flag-gated: `LoginForm` renders "Continue with Google" and
calls `supabase.auth.signInWithOAuth({ provider: 'google', redirectTo: <origin>/auth/callback?next=… })`
— identical to VedKosh. No CSP change was needed (a full-page redirect to Google, nothing embedded).

What exists now (created under **contact@vedkosh.com**, the Workspace account that owns the
`contact@globalstudyboard.com` alias — the Google side has no separate contact@globalstudyboard.com
login; an alias cannot sign in on its own):

| Item | Value |
|---|---|
| Google Cloud project | **globalstudyboard** — ID `globalstudyboard-gsb`, number `80120558635`, org `vedkosh.com` |
| Consent screen (Google Auth Platform) | app name `GlobalStudyBoard`; audience **External**, publishing status **In production** (basic scopes only → no Google verification needed, no 100-user cap); support e-mail `contact@vedkosh.com` (the dropdown offers only the account's primary address or a Google Group — to show contact@globalstudyboard.com, create a Google Group of that name in the Workspace admin console and pick it); developer contact `contact@globalstudyboard.com`; authorised domain `globalstudyboard.com`; home `https://www.globalstudyboard.com`, privacy `/privacy`, terms `/terms` |
| OAuth client | **GlobalStudyBoard web** (Web application) — Client ID `80120558635-joomd27tk0974vc2977075ahd7dpa4p8.apps.googleusercontent.com`; JavaScript origin `https://www.globalstudyboard.com`; redirect URI `https://xrfcxocqqshfilseojau.supabase.co/auth/v1/callback` (Supabase's, not ours). The client secret lives only in Supabase (pasted by the owner) and in Google Cloud → Clients; it is nowhere in this repo. |
| Supabase | Authentication → Sign In / Providers → Google **Enabled**, Client ID + secret set, nonce checks ON, users-without-e-mail OFF |
| Vercel | `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true` (Production + Development), set 19 Sep 2026 |

To switch Google off again: remove/`false` that variable + redeploy — the button disappears
(an enabled button with a disabled provider would show visitors raw JSON, so never the reverse).

Verified live 19 Sep 2026: /login → "Continue with Google" → Google's sign-in page loads with no
provider error. Cosmetic note: Google's screen says "to continue to
xrfcxocqqshfilseojau.supabase.co" rather than "GlobalStudyBoard" — Google shows the app NAME only
after brand verification (Verification Center → submit; needs the logo + the same privacy/terms
URLs), and the Supabase host can be replaced by a custom auth domain (Supabase paid add-on, e.g.
`auth.globalstudyboard.com`). Neither affects whether sign-in works.

## 2. Bootstrap the owner account (once, after Gate D)
1. Sign in on the live site with **contact@globalstudyboard.com** (e-mail code).
2. Supabase → Authentication → Users: exactly ONE row for that address; note its UUID.
3. Open `https://www.globalstudyboard.com/admin` — the console loads for any allowlisted,
   passwordless session. **Ban, unban and delete additionally need a sign-in from the last
   24 hours**; with an older session the console opens read-only and shows a banner saying so —
   sign out and back in before acting.

## 3. Keep-alive and monitoring
- Free-tier projects **pause after ~7 days with zero API activity**. Any signed-in visitor keeps
  it alive; with zero users, open the dashboard weekly or sign in yourself.
- Supabase → Authentication → Audit Logs after enabling Google: a spike of failed callbacks
  means the OAuth client is misconfigured (the site logs only a fixed reason per failure).
- Retention: a `pg_cron` job (`gsb-purge-admin-actions`, 03:17 UTC daily, migration 0002) purges
  `admin_actions` rows older than 12 months; opening the console also triggers the same purge.
  A second job (`gsb-purge-inactive-tool-data`, 03:27 UTC daily, migration 0009) deletes every
  tool record and saved page of an account with no activity for 12 months (no sign-in, session
  refresh or saved change). It keeps the account itself. `/privacy`, `/delete-account`, `/account`
  and each tool page say so; keep them in step if the period changes.
  Check it is still scheduled after any Supabase plan/region change:
  `select jobname, active from cron.job where jobname like 'gsb-%';`
- Provider security logs (Auth → Logs) are retained by Supabase under the plan's log retention
  (1 day on Free) — `/privacy` describes them as provider-held, "days, not months".

## 4. Project ownership — contact@globalstudyboard.com (owner decision)
The project was created in the only Supabase account signed in during setup (`vedkosh-info`,
vedkosh.info@gmail.com). To keep GSB's infrastructure under its own identity:
1. Sign up to Supabase with contact@globalstudyboard.com (GitHub SSO or e-mail — an account
   creation only you can do).
2. In the `vedkosh-info` org → Organization settings → Members: invite contact@globalstudyboard.com
   as **Owner**; or create a new org from the new account and use Project → Settings → General →
   **Transfer project** (the ref, URL and keys are unchanged, so no env change is needed).
3. Optionally remove vedkosh.info@gmail.com from the GSB org afterwards.

## 5. Phase 2 (not built — decide from usage)
- GSB-AI per-user daily allowance (counts only; §9.4 forbids storing prompts) and chat history
  (requires amending §9.4 + /privacy first).
- Cloudflare Turnstile on the sign-in form (needs `challenges.cloudflare.com` in `script-src`
  + `frame-src` — a security-header change; ship the site key first, enable in Supabase second).
- Application-deadline reminders (needs verified deadline data + an e-mail provider).
- Turning the "Report an issue" chips on content pages into a real, optionally signed-in report.
