# Moving GlobalStudyBoard to the shared sign-in

Status on 18 December 2026: code is ready behind `NEXT_PUBLIC_SHARED_IDENTITY` (off). Nothing on the live
site changes until the flag is set in Vercel. The steps below follow the bharatboard switch of 17–18 December.

Owner decision (18 Dec): **start fresh, no e-mail**. The 64 accounts on the old GSB Supabase project
(`xrfcxocqqshfilseojau`) and their tool data are not copied. People sign in again on the shared login. The
old project is left untouched; deleting it is a separate owner decision.

## What changed in the code (flag on)

- `lib/supabase/*` point every table and RPC at the `globalstudyboard` schema of the shared project
  (`yqbbcfukbkkabyetrgcl`). Account calls go to the `identity` schema.
- Sign-in (`components/auth/LoginForm.tsx`): year of birth (18+ only; full date only when the year is not
  enough), Turnstile, e-mail code with `emailRedirectTo` to `/auth/callback` (so the shared Send Email hook
  brands the mail as GlobalStudyBoard), Google.
- `/account/join`: first visit to GSB with a shared account shows the join step (notice version
  `2026-12-18`).
- `/account`: "Leave GlobalStudyBoard" (erases GSB data, keeps the account for other sites) and "Delete my
  whole account" (every site). Download includes the shared account record.
- `/privacy` and `/delete-account` show the shared-account text (operator Bcode8 AI Labs, contact
  contact@globalstudyboard.com, no phone, no personal name, no postal address, "accounts are kept until you
  delete them").
- `/admin` answers 503: the owner console would act on users of every site.
- The 12-month inactivity purge of tool data is **not** scheduled on the shared project (the privacy text
  under the flag says data is kept until deleted).

Database: `supabase/shared-identity/globalstudyboard_site_schema.sql`, generated from migrations 0001–0009 by
`node scripts/build-shared-schema.mjs` (`--check` verifies it is current). Tested with PGlite:
`supabase/shared-identity/site-schema.test.mts` (20 checks; run from the sites-identity repo).

## Steps (in order)

### Status, 18 Dec 2026
Done (shared project, verified):
- `globalstudyboard` schema applied (backup first), exposed in the Data API, `notice_version` 2026-12-18.
- Redirect URLs: www and apex `/auth/callback`, plus `localhost:5000` and `localhost:5050`.
- Google OAuth client `318917374238-…`: JavaScript origins www and apex added.
- Secret API key `globalstudyboard` created. Not revealed or copied; the owner copies it.

Done (GSB side):
- CSP for Turnstile coded and live in `ba10cfe` (only active when the Turnstile key is set).
- Resend: domain `globalstudyboard.com` verified (Tokyo region; DKIM `resend._domainkey`, `send` and
  `rsend` CNAMEs at GoDaddy). Google Workspace MX records untouched; no receiving MX added.
- Turnstile widget "VedKosh Login": `globalstudyboard.com` and `www.globalstudyboard.com` added.
  Vercel Preview hosts are not listed, so CAPTCHA (and e-mail sign-in) will fail on a Preview URL unless
  its host is added too.
- Play Console Data safety: Personal info → Other info (year of birth): collected, not shared, not
  ephemeral, optional (only for people who create an account), purpose account management. **Saved, not
  sent for review** — send it from Publishing overview at the switch.

Still to do (owner):
1. Vercel env values (table below). Production still holds the old-project values; note them first for
   rollback. The two keys are pasted by the owner.
2. Redeploy, run the checks below, then send the Play change for review.

| Variable | New value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://yqbbcfukbkkabyetrgcl.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | shared project publishable key (owner pastes) |
| `SUPABASE_SECRET_KEY` | the `globalstudyboard` secret key (owner pastes) |
| `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED` | `true` |
| `NEXT_PUBLIC_EMAIL_OTP_CODE` | `true` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `0x4AAAAAAEJ9NkVhjO0wzylx` |
| `NEXT_PUBLIC_SHARED_IDENTITY` | `true` |
| `NEXT_PUBLIC_IDENTITY_NOTICE_VERSION` | `2026-12-18` |

### 3. Checks after the switch
- E-mail code sign-up with an adult year → join step → `/account`; e-mail shows GlobalStudyBoard branding.
- Under-18 year → refused, no account created.
- Google sign-in on www and apex.
- Each tool saves and reloads (planner, cost planner, compare, test scores, scholarships, saved pages).
- Download my data includes `shared_account`.
- Leave GlobalStudyBoard → tool data gone, still signed in elsewhere (vedkosh/bharatboard).
- A vedkosh-only account signing in on GSB sees the join step, and sees no GSB data before joining.

### Rollback
Set `NEXT_PUBLIC_SHARED_IDENTITY` back to off and restore the old Supabase env values; redeploy. The old
project still has its data.

## Known gaps
- Owner console off under the flag; per-site suspension would need the identity staff tools.
- Preview e-mails are not branded unless the Preview host is in the Send Email hook allow-list.
- Google consent screen shows the Supabase domain until the shared Google app's branding is verified.

### Live, 18 Dec 2026
- Production redeployed with the shared-project values; `/account/join` live, CSP includes Turnstile and the shared project.
- Google sign-in and e-mail code sign-in confirmed by the owner on www.
- Fix applied: the shared project's redirect list needed `https://www.globalstudyboard.com/auth/callback**` and `https://globalstudyboard.com/auth/callback**` (the site adds `?next=`); without them the code e-mail fell back to the VedKosh brand. Confirmed branded GlobalStudyBoard after the fix.
- Rollback values: `~/Documents/supabase-backups/gsb-vercel-prod-env-2026-12-18.env`.
- Pending: send the Play Data safety change for review.
