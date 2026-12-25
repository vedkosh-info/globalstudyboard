// Single source of truth for the site's freshness signals.
//
// GlobalStudyBoard intentionally does NOT advertise a company "established" /
// "founded" / "launched" year ANYWHERE on the site — not on utility, listing or
// content pages, not in the header/footer, and not on /about (it adds no SEO
// value and can bias a new site's perceived authority). Instead we surface
// *freshness*: the admissions cycle the content targets, plus a "last updated"
// date on each page. The /about page may carry the mission/origin story, but
// must NOT state a founding/establishment/launch year.
//
// Per-content units (guides, and exams with a `lastVerified`) display their own
// truthful date — `lastVerified`, or a later `contentUpdated` via
// `guideModified()` / `examModified()` when their content changed without a
// full re-check (the page then also prints "Content updated <date>, without a
// full re-check." beside "Last verified"). Pages without a per-unit date
// (listings, region and college pages, static pages, unstamped exams) display
// SITE_REVIEWED.
// Update SITE_REVIEWED whenever the catalogue is broadly re-reviewed — never
// back-date it or fake a date you did not actually review.

import { splitSentences } from './readable';

/** Admissions cycle the site currently targets (shown in the global footer). */
export const ADMISSIONS_CYCLE = '2026–2027';

/**
 * The site's one-sentence description, naming ALL eight destinations so that no
 * site-level snippet, social card or manifest can quietly omit a destination
 * again (three were missing from the previous copy). ≤160 chars.
 */
export const SITE_DESCRIPTION =
  'Official-source guides to universities, exams, scholarships and student visas: USA, UK & Ireland, Canada, Europe, Australia & NZ, Asia, the Gulf, and Russia.';

/**
 * The eight destinations on one line, for surfaces with no room for a sentence
 * (the site social card, the web-app manifest). Same rule as SITE_DESCRIPTION:
 * every destination named, none left to "and more".
 */
export const DESTINATION_LINE =
  'USA · UK & Ireland · Canada · Europe · Australia & NZ · East & SE Asia · Middle East · Russia & CIS';

/**
 * The site's official contact address — single source of truth. Used by the
 * contact page, the About CTA, the correction/copyright channel and the
 * Organization structured data, so the address can never drift out of sync
 * across surfaces. A branded, domain-based address (not a personal inbox) is
 * the professional, trust-building choice for the public site.
 */
export const CONTACT_EMAIL = 'contact@globalstudyboard.com';

/** Date the site was last broadly reviewed (ISO 'YYYY-MM' or 'YYYY-MM-DD'). */
// 2026-12-25: whole-site check of every built page (links, structure, dates,
// accessibility). It is not a re-check of each guide's facts: guides, exams and
// colleges keep their own dates.
// 2026-12: 9-region catalogue & Wave 2 / Wave 3A–3C / Wave 4A–4C / Wave 5–45C
// expansion and independent QA review across 1,152 colleges, 299 exams, 406 place
// directories, 3,597 guides, 8 regions and 6 tools (see the audit log).
export const SITE_REVIEWED = '2026-12-25';

/**
 * Sitemap <lastmod> for every URL that has no per-unit date (home, listings,
 * region hubs / category / track pages, colleges, topic hubs, static pages).
 * BUMP THIS TO THE DEPLOY DATE in the same commit as ANY change that alters
 * those pages (template, chrome, metadata or data). Google only trusts lastmod
 * when it verifiably tracks real changes; a frozen date (it sat at 2026-07-09
 * through eight later deploys) makes Google stop believing it. Guides and
 * stamped exams keep their own truthful `lastVerified`, or a later
 * `contentUpdated` when their content changed without a full re-check
 * (`guideModified()` / `examModified()`).
 */
export const SITE_LASTMOD = '2026-12-25';

/**
 * The publisher logo for Organization / Article structured data. Google's
 * Organization guidelines want a logo of at least 112×112 px; the 64×64 SVG
 * glyph used before was below that floor. This is the 512×512 PNG that also
 * backs the PWA manifest.
 */
export const ORG_LOGO = {
  url: 'https://www.globalstudyboard.com/icons/icon-512.png',
  width: 512,
  height: 512,
};

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/**
 * Truncate a description for the meta/OpenGraph/Twitter `description` on a WORD
 * boundary (never mid-word) and append a single ellipsis ONLY when the text was
 * actually shortened. Search snippets are ~150–160 chars, so `max` defaults to
 * 160; a raw `.slice(0, 160)` produces broken partial words like "…admit car"
 * which read as low quality in the SERP. Never throws.
 */
export function metaDescription(text: string, max = 160): string {
  const t = (text ?? '').trim().replace(/\s+/g, ' ');
  if (t.length <= max) return t;
  // 1. Whole sentences that fit: a complete thought reads better in a search
  //    snippet than a cut one (Bing/Google review, November 2026: 2,146 pages
  //    ended mid-sentence).
  let whole = '';
  for (const sentence of splitSentences(t)) {
    const next = whole ? `${whole} ${sentence}` : sentence;
    if (next.length > max) break;
    whole = next;
  }
  if (whole.length >= 70) return whole;
  // 2. Otherwise end at the last clause break (a comma, semicolon or dash),
  //    so the snippet never stops inside a name or a phrase.
  const cut = t.slice(0, max - 1);
  const clause = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf('; '), cut.lastIndexOf(' — '), cut.lastIndexOf(' – '));
  if (clause >= 90) return `${cut.slice(0, clause).replace(/[\s,.;:—–-]+$/, '')}…`;
  // 3. Last resort: a word boundary.
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:—-]+$/, '')}…`;
}

/**
 * Format an ISO date ('YYYY-MM-DD' or 'YYYY-MM') into a human label plus a
 * machine-readable value for `<time dateTime>`. Falls back to the raw input if
 * it is not a recognised ISO date (never throws). Avoids `new Date()` so the
 * label is timezone-stable.
 */
export function formatReviewed(input: string): { display: string; iso: string } {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(input.trim());
  if (!m) return { display: input, iso: input };
  const year = Number(m[1]);
  const monthName = MONTHS[Number(m[2]) - 1] ?? '';
  const day = m[3] ? Number(m[3]) : null;
  if (!monthName) return { display: input, iso: input };
  return {
    display: day ? `${day} ${monthName} ${year}` : `${monthName} ${year}`,
    iso: input,
  };
}

/**
 * The site-wide disclaimer, verbatim. The global Footer renders this wording on
 * every page and it must NEVER change without the owner's approval (CLAUDE.md).
 * Reports and PDFs generated by the tools print it on every page too, so this
 * constant exists for them; `scripts/check-tools.ts` fails the build if the
 * Footer's text and this constant ever drift apart.
 */
export const SITE_DISCLAIMER =
  'Disclaimer: Information provided on GlobalStudyBoard is for guidance only. Tuition fees, application deadlines, rankings, and eligibility requirements change every academic year. Always verify all details with the official university, the examination website, or the official representative of that country before applying.';

/**
 * The non-affiliation notice the Footer carries on every page (the second half
 * of Google Play's Misleading-Claims remedy), verbatim minus the link.
 */
export const NON_AFFILIATION_NOTICE =
  'GlobalStudyBoard is an independent publisher and does not represent a government entity. It is not affiliated with, endorsed by, or acting on behalf of any government, government agency, university, examination board or scholarship provider.';
