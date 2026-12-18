/**
 * Shared identity switch (sites-identity design v2, Phase 5: GlobalStudyBoard).
 * OFF by default: with NEXT_PUBLIC_SHARED_IDENTITY unset, every page, sign-in,
 * tool and account flow behaves exactly as before (GSB's own Supabase project).
 *
 * With it on, the site signs in through the SHARED Supabase project (the env
 * vars point there), reads and writes its tables in the `globalstudyboard`
 * schema (lib/supabase/client.ts + server.ts set it as the default schema),
 * asks for the year of birth (18+ only) and shows a Join screen once per site.
 *
 * TODO(sites-identity): once @sites/auth is released, take the site id, notice
 * version and site list from it instead of these local values.
 */
export const SHARED_IDENTITY_ENABLED = process.env.NEXT_PUBLIC_SHARED_IDENTITY === 'true';

/** Final site id and schema name (design D3). Never change it. */
export const IDENTITY_SITE_ID = 'globalstudyboard';

/** The Postgres schema GSB's tables live in on the shared project (same as the site id). */
export const SITE_DB_SCHEMA = IDENTITY_SITE_ID;

/**
 * The privacy notice version. The Join screen always uses the version the server
 * returns from touch_site, because join_site refuses any other; this is only the
 * date printed on /privacy. It must equal identity.sites.notice_version for
 * globalstudyboard on the shared project.
 */
export const NOTICE_VERSION = process.env.NEXT_PUBLIC_IDENTITY_NOTICE_VERSION || '2026-12-18';

/** Sites on the shared account system, named in the privacy notice (design §11.1). Matches @sites/auth ACCOUNT_SYSTEM_SITES. */
export const SHARED_ACCOUNT_SITES = ['vedkosh.com', 'globalstudyboard.com', 'bharatboard.com'];

/**
 * Optional consents shown unticked on the Join screen (§11.4). GSB sends no
 * marketing e-mail or WhatsApp, so it asks for none. Add one only with a real use.
 */
export const JOIN_OPTIONAL_CONSENTS: Array<{ purpose: string; label: string }> = [];
