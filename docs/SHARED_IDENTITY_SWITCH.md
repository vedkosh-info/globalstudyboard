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

### 1. Shared project — done by the sites-identity session
1. Back up, then run `globalstudyboard_site_schema.sql` as `postgres`.
2. API settings → Exposed schemas: add `globalstudyboard`.
3. `update identity.sites set notice_version = '2026-12-18' where id = 'globalstudyboard';`
4. Auth → Redirect URLs: `https://www.globalstudyboard.com/auth/callback`,
   `https://globalstudyboard.com/auth/callback`, `http://localhost:5000/auth/callback`,
   `http://localhost:5050/auth/callback`, plus the Preview host once known.
5. Google OAuth client `318917374238-…`: JavaScript origins `https://www.globalstudyboard.com`,
   `https://globalstudyboard.com`; authorised domain `globalstudyboard.com`.
6. API keys: create secret key `globalstudyboard` (owner copies it into Vercel).

### 2. GSB side — each needs the owner's OK
1. **CSP — approved and coded (18 Dec).** `next.config.js` adds `https://challenges.cloudflare.com` to
   `script-src` and `frame-src` only when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set; without it the header is
   unchanged. The Supabase origin in `connect-src` follows `NEXT_PUBLIC_SUPABASE_URL` automatically.
2. Turnstile widget hostnames: add `globalstudyboard.com`, `www.globalstudyboard.com` and the Preview host.
3. Resend: verify `globalstudyboard.com` with the `send.` subdomain records only. Do not touch the Google
   Workspace MX records on the root.
4. Vercel env — Preview (branch-scoped) first, then Production. Write down the old values for rollback.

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

5. Redeploy. Play Console Data safety: add year of birth (account management, required) before or at the
   switch.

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
