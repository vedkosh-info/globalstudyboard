---
description: Content Constitution & Editorial Guardrails for GlobalStudyBoard (BINDING)
globs: "**/*"
---

# GlobalStudyBoard — Content Constitution (BINDING, HIGHEST PRIORITY)

This file governs **every piece of content** on GlobalStudyBoard — existing and
future, in every language, on every page, in every data file (`lib/colleges.ts`,
`lib/admission-guides.ts`, `lib/regions.ts`, page copy, metadata).

If any task conflicts with a rule here, **STOP and flag it** — never work around it
silently. These rules outrank convenience, speed, or design preferences.

---

**Indian colleges live on bharatgrad.com, not here (BINDING, owner directive December 2026).** GSB covers eight destinations: the USA, the UK & Ireland, Canada, Europe, Australia & New Zealand, the Middle East, Russia & CIS, and East & Southeast Asia. It carries no pages about colleges, exams, counselling or places in India. BharatGrad (own repo, own site) covers them, and the only link is "Colleges in India: BharatGrad" in the footer. Never add Indian college content back here. Old addresses are permanent redirects built from `lib/bharatgrad-moved.json` in `next.config.js`: never reuse one of those slugs. Guides for Indian students going ABROAD stay on GSB. Government-recruitment guides and exams have `region: null`: they stay at their addresses but in no menu, list or destination until bharatapply.com is open to search engines. `DEFAULT_REGION` is `usa`. Any older rule in this file that names India as a destination is out of date.

## 1. Purpose & Scope (what GlobalStudyBoard IS)
GlobalStudyBoard is an **educational guidance resource** for students choosing
universities, entrance exams, scholarships, and study destinations worldwide.

**It is a GLOBAL resource, not a regional one (BINDING, owner directive September
2026).** Its audience is students **worldwide**, across all eight destinations we
cover — USA, UK & Ireland, Canada, Europe, Australia & New Zealand, the
Middle East, Russia & CIS, and East & Southeast Asia. Colleges in
India are covered by bharatgrad.com, not here. The **site's own voice is global**: never write
site-level copy, metadata, `/about` or home framing that
positions GlobalStudyBoard as "for Indian students". Destination- and
audience-specific *content* is written for its own reader — that is what the §16
personalisation axes exist for — but shared UI, shared copy and new features treat
the eight destinations as peers and are checked on more than one
destination before they are called done.

The site is **English only** — a single-language resource with NO multilingual or
locale-specific architecture (no `/hi`, no `[lang]` segment, no hreflang, no i18n),
now or in future. Content is written in clear English for an international audience.

It is **only** about: universities, courses, entrance/standardized exams,
admissions processes, scholarships, student costs, application timelines, and
official student-visa *facts*.

It is **not**: a news site, an opinion blog, an immigration/legal advisor, a
financial advisor, a political commentator, or a religious/cultural publication.

---

## 2. The Five Core Rules (non-negotiable)

### Rule A — Authentic, Verified, Official Only
- Every fact (fee, ranking, cutoff, deadline, eligibility, exam pattern, visa
  rule) **MUST** be traceable to a **Tier-1 official source** (see §3).
- **No fabrication, no estimation presented as fact, no "approximately" guesses.**
  If it cannot be verified against an official source, it does **not** ship.
- Every content unit carries a **`lastVerified` date** and a **source link**.

### Rule B — Relevant, Clear, Useful Only
- Add only information a student actually needs to make a decision or apply.
- No filler, no padding, no SEO keyword-stuffing, no clickbait.
- Plain, clear language. Define jargon. One idea per sentence where possible.

### Rule C — Zero Religious Content
- **Strictly NO religious content of any kind** — no Islam, Christianity,
  Hinduism, Sikhism, Buddhism, Judaism, or any faith, practice, festival,
  symbol, ruling, or commentary.
- Exception (factual, neutral, non-promotional only): a university's *official*
  name or *official* faith-affiliation may be stated as a plain administrative
  fact **if and only if** it appears in the institution's official profile
  (e.g. "a Catholic-affiliated private university" as the school describes
  itself). Never expand, interpret, promote, or compare faiths.
- No religious holidays as advice, no faith-based scholarships framed in
  religious terms — state only the official, secular eligibility criteria.

### Rule D — No Politics, No Government Criticism, No Geopolitics
- Present visa, immigration, and government **policy as neutral fact only**,
  quoting the official rule and linking the official source.
- **Never** criticize, praise, editorialize, predict, or take sides on any
  government, policy, election, war, sanction, or border dispute.
- For sensitive destinations (e.g. Russia & CIS, Middle East): state only
  practical, official, student-facing facts (visa process, fees, language).
  No political framing whatsoever.
- Always pair any visa/policy fact with: *"Rules change frequently — verify on
  the official government source before acting."*

### Rule E — Respect & Inclusion (zero tolerance)
- **Absolutely no** content that is disrespectful, fake, abusive, controversial,
  defamatory, discriminatory, or hateful.
- **No** content that promotes hate or stereotypes by religion, race, ethnicity,
  nationality, caste, gender, sexuality, disability, or socioeconomic status.
- Gender-neutral, inclusive language. No stereotypes ("students from X are…").
- Never disparage a university, country, or group. Describe, don't judge.

---

## 3. Source Hierarchy (what counts as "official")
Use sources strictly in this priority order. **Tier 1 is required for any hard
number or rule.** Lower tiers may only add neutral colour, never override Tier 1.

| Tier | Source | Use for |
|------|--------|---------|
| **1 (required)** | Official university `.edu`/domain; official exam board (College Board, ETS, NTA, UCAS, etc.); official government `.gov` immigration/education site | Fees, deadlines, eligibility, exam pattern, visa rules, official rankings |
| 2 (corroborate) | Recognized ranking bodies (QS, THE) for *their own* rankings; official statistical agencies | Rankings explicitly attributed to that body |
| 3 (context only) | Established education-reference outlets | Background only, never for hard numbers |
| ❌ Never | Forums, blogs, social media, agent/consultancy sites, AI-generated claims, Wikipedia as primary | — |

- **Cite the source visibly** (link + "Source: …") next to the fact on the page.
- **Date-stamp**: include the academic year the figure applies to.
- Currency/fee figures: show a **range** with year + currency, never false
  precision; never invent exchange rates.

---

## 4. Hard Prohibitions (content that must NEVER ship)
1. Fabricated or unverifiable rankings, cutoffs, fees, salaries, or statistics.
2. Any religious content beyond the narrow Rule C factual exception.
3. Political opinion, government criticism, or geopolitical commentary.
4. Hateful, discriminatory, abusive, or defamatory content about any group or
   institution.
5. Guarantees or misleading claims ("guaranteed admission", "100% visa
   success", "we'll get you into Harvard").
6. Legal, immigration, medical, or financial **advice** — we provide *guidance
   and official facts only*, never personalized professional advice.
7. Content facilitating academic dishonesty (cheating, plagiarism, fake docs,
   proxy exams, essay-writing-for-hire).
8. Plagiarized copy — all prose must be original; sources are cited, not copied.
9. Scraped personal data or any PII about students/staff.
10. Defamation — never state or imply a college/exam/country is "bad",
    "corrupt", "dangerous", etc.

---

## 5. Required Safeguards on Every Page
- **Editorial image standard.** Use only relevant, real photographs with
  file-specific proof of a CC0 1.0 dedication or public-domain status across the
  intended jurisdictions. AI-generated images are prohibited. Record the
  original, photographer, subject, rights evidence and verification date in the
  photo registry. Review the actual crop, applicable third-party rights and
  any identifiable people. Show alt text and visible source and rights credits.
  University profiles may show only the exact named institution. Use the
  text layout without a media slot when no suitable photograph is verified.
- **Site-wide disclaimer** (already global via `Footer` in `app/layout.tsx`) —
  never remove; never alter wording without explicit user approval.
- **Source caption** next to every hard fact (fees, deadlines, visa rules).
- **`lastVerified` date** shown for time-sensitive data.
- **"Verify on the official site"** nudge on visa/policy/fee blocks.
- A standalone `/disclaimer` page, linked in the footer.
- **Freshness signal on every page (BINDING).** Every page shows when it was last
  updated. Content pages display the unit's own truthful `lastVerified` date —
  or, for a guide or exam record whose content changed WITHOUT a full
  re-verification (a dead source repaired, a sentence corrected), its later
  `contentUpdated` date (`guideModified()` / `examModified()`; the same date feeds
  the sitemap `<lastmod>` and `dateModified`), while its "Last verified" line
  keeps `lastVerified` (never bump `lastVerified` for a partial edit — guide and
  exam pages both print "Content updated <date>, without a full re-check."
  beside it, so the verification date is never read as covering the change);
  listing, region, college and static pages display the site review date
  (`SITE_REVIEWED` in `lib/site-meta.ts`, rendered via `components/LastUpdated.tsx`).
  The global footer states the admissions cycle the content targets
  (`ADMISSIONS_CYCLE`). Keep these dates honest — **never back-date or fabricate a
  "last updated" date you did not actually review** (that would breach Rule A).
  When the catalogue is broadly re-reviewed, bump `SITE_REVIEWED`.
- **No site "established / founded / launched" year ANYWHERE on the site —
  including `/about` (BINDING).** A launch year adds no SEO value and can bias a new
  site's perceived authority — present *freshness* instead ("Updated for the
  <cycle> admissions cycle"). This covers utility, listing and content pages, the
  global header/footer, page copy, **and `/about`** (eyebrows, lede, body), as well
  as metadata/OpenGraph descriptions and structured data (no `foundingDate` for the
  site). `/about` may still carry the mission/origin story, but it must **not** state
  a founding/establishment/launch year (e.g. "Established 2026", "We started in
  2026", "We launched in 2026"). This does **not** restrict stating a *university's*
  real founding year, which is legitimate factual content.

---

## 6. USA Content — First Destination (apply all rules above)
When building USA content, the **only** topics in scope:
- Universities (official name, location, official QS/THE rank *attributed*,
  programs, official tuition range + year, official admissions requirements).
- Exams (SAT, ACT, GRE, GMAT, TOEFL, etc.) — official pattern, official fees,
  official registration links.
- Scholarships — official eligibility, official links (state secular criteria only).
- Application process — Common App / Coalition, official deadlines.
- Student visa (F-1) — **factual official USCIS/State Dept rules only**, neutral
  tone, paired with "verify on official .gov" nudge. No commentary on policy.
- Costs — official tuition + official cost-of-attendance ranges, year-stamped.

Out of scope for USA (and all destinations): politics, religion, immigration
opinion, comparisons that disparage, anything not student-decision-relevant.

---

## 7. Independent QA / Editorial Audit (BINDING for ALL content)
**No content ships without passing an independent audit.** "Independent" means
the audit is a **separate pass from the authoring pass** against the checklist in
`.claude/rules/content-qa-checklist.md`, with the result logged.

Process for every new or changed content unit (a college, an exam, a page):
1. **Author pass** — write/update content following this constitution.
2. **Independent QA pass** — a *fresh* review (ideally a separate agent/subagent
   run or a different person) that re-checks **every fact against its Tier-1
   source** and runs the full QA checklist. The auditor must not assume the
   author was right.
3. **Log the result** in `.claude/rules/content-audit-log.md` (date, content
   unit, auditor, pass/fail, sources verified, notes).
4. **Block on fail** — any failed item is fixed and re-audited before shipping.
5. **Existing pages are reviewed too — not only the unit being authored.**
   Whenever ANY change is made (content, component, layout, style, data), the
   independent QA pass MUST also re-review the **existing/affected pages** the
   change touches or renders — a change to a shared component, layout, design
   token, or data shape is a change to *every* page that uses it. Never ship a
   change having reviewed only the new unit. Existing content is additionally
   audited on a rolling basis.
6. **Review continuously, not only at the end.** Review is an ongoing part of
   making a change — check correctness, rendering, readability and
   responsiveness (the §15 standards) as you go *and* again before finishing,
   not as a single final gate. "Keep reviewing whenever we are making changes"
   is a binding working rule.

Audit is **independent of** the author: never self-certify in the same pass.

---

## 8. Corrections & Takedown
- If any fact is found wrong or any prohibited content slips through, **correct
  or remove it immediately**, then log the correction in the audit log.
- Provide the contact email (`contact@globalstudyboard.com`) for correction requests.

---

## 9. Privacy, PII & PHI — Data-Protection Law Compliance (BINDING)
GlobalStudyBoard must **respect and follow all applicable privacy and data-
protection laws at all times**. This applies to content, code, data files,
analytics, site search, and any future form or integration.

### 9.1 Core principle — data minimization
- Collect the **least** data possible. If a feature does not strictly need
  personal data, it must not request, store, or transmit it.
- **Never publish, scrape, or store PII** about students, applicants, or staff
  (names, emails, phone numbers, addresses, IDs, photos, application details).

### 9.2 No PHI / health data (HIPAA posture)
- We are an education resource, **not** a healthcare entity, and must **never**
  collect, store, infer, or display **Protected Health Information (PHI)** or any
  individual health data.
- Even where HIPAA does not technically apply to us, we **adopt its protective
  posture**: no health records, no medical histories, no disability/medical
  details about any individual. Disability *accommodation facts* may only be
  stated as a university's **official, public, non-personal policy** (e.g. "the
  university offers an official disability services office") — never tied to a
  person.

### 9.3 Laws we align with (non-exhaustive)
- **HIPAA** — no PHI/individual health data (see §9.2).
- **FERPA** — never expose individual student **education records**.
- **GDPR / UK-GDPR** — lawful basis, minimization, purpose limitation, user
  rights; treat any EU/UK visitor data accordingly.
- **CCPA/CPRA** — California consumer privacy rights.
- **COPPA / age-appropriate design** — our audience includes minors (school
  students); collect **no** personal data from children and keep content safe.
  **Accounts are 18+** (self-attested at sign-in; matches the Play Console
  target-audience declaration and keeps India DPDP §9 parental consent out of
  scope). Under-18 visitors can read every public page without an account or
  analytics. Optional Google Analytics, when enabled, requires a separate adult
  opt-in before loading its tag. Its pseudonymous cookie identifiers are never
  linked to a GSB account or used to measure private activity. See §17 for
  account consent.
- **India DPDP Act** — applies to our India audience; same minimization rules.
- When in doubt, apply the **strictest** applicable standard.

### 9.4 Practical rules for this codebase
- **No PII in analytics or logs.** Keep analytics anonymous/aggregate; never log
  IPs, emails, or identifiers with personal content.
- **Site search** uses the first-party content catalogue. Exclude all search
  text from analytics and never attach it to a user identity.
- **No third-party trackers** beyond what privacy policy + `next.config.js` CSP
  already permit; never add a tracker without updating the privacy policy.
- **Contact form / email** collects only what is needed to reply
  (`contact@globalstudyboard.com`); state purpose and retention in the privacy policy.
- Keep `/privacy` page accurate and current; if data practices change, update it
  **before** shipping the change.
- Never commit secrets, API keys, or personal data to the repo.

### 9.5 Breach / exposure response
- If any PII/PHI is found exposed in content, code, logs, or data, **remove it
  immediately**, then log the incident in `content-audit-log.md` and notify the
  user.

---

## 10. Suggested Additional Guardrails (adopted)
These were added on top of the user's requirements to further reduce risk:
- **No professional-advice framing** (legal/immigration/medical/financial) — §4.6.
- **Source-tier system + visible citations + date stamps** — §3, §5.
- **Anti-plagiarism / original-prose rule** — §4.8.
- **Anti-defamation rule** for institutions and countries — §4.10.
- **No guarantees / no misleading marketing** — §4.5.
- **Neutral-fact-only treatment of visa & geopolitics** with verify-nudge — §4.D.
- **Privacy & data-protection compliance** (HIPAA posture/no PHI, FERPA, GDPR,
  CCPA, COPPA, India DPDP; data minimization; no PII) — §4.9 + §9.
- **Independent (separate-pass) audit + logged sign-off** — §7.
- **Corrections/takedown policy** — §8.

If the user wants more, candidates to consider later: an editorial style guide,
a banned-words list, automated link-rot checks, and periodic re-verification SLAs.

---

## 11. Content Architecture, De-duplication & Continuity — CMI (BINDING)
All content is managed through a single **Content Master Index (CMI)** — the
authoritative registry of every content unit (college, exam, scholarship,
region, guide, page). **The CMI must be consulted and pass validation BEFORE any
new content is added, and BEFORE anything ships.**

### 11.1 One canonical unit — NO duplicates (zero tolerance)
- Each real-world entity (a university, an exam, a scholarship, a region) has
  **exactly one** canonical content unit and **one** stable slug. Never create a
  second record for the same entity.
- **Before adding anything**, check the CMI for an existing unit by normalized
  name + region + type. If it exists, **update it — do not duplicate**.
- Slugs are **unique within their type** and **stable** (never silently changed;
  a slug change requires a 301/redirect plan). No two units share a slug.
- No near-duplicate prose: do not republish the same description/section under a
  different slug to chase keywords. One source of truth, cross-linked.

#### 11.1a Anti-duplication pre-flight — MANDATORY before adding ANY content (BINDING)
Adding pages that merely re-tweak an existing one is a hard prohibition, not a
style preference. **No new unit ships until this pre-flight passes:**
1. **Search first, write second.** Before authoring, search the existing
   catalogue (`lib/guides.ts`, `lib/colleges.ts`, `lib/admission-guides.ts`,
   `lib/regions.ts`) for the same topic by normalized title + slug stem +
   concept (region/filler words stripped). **Run `npm run find-home "<proposed
   title>"` FIRST** — it names the closest existing guides and lists each one's
   section headings, so you can see whether your material belongs inside an
   existing page/section. Then run **`npm run dup:check`** and read its output —
   it flags: `[1]` duplicate slugs, `[2]` identical titles, `[3]/[3b]` same-concept
   clusters (cross-region AND within-region), `[4]` high **description** similarity,
   `[5]` high **FULL-BODY** similarity (title + every section's prose + FAQs — the
   real minor-tweak signal, with the §11.1a(4) 0.35 same-region / 0.5 cross-region
   thresholds enforced in code), and `[6]` same-entity college/exam name variants.
2. **Club / merge by default.** If the topic already exists, **update or expand
   the existing unit / add a section to it** — do not add a second page. If two
   planned units overlap, **combine them into one** richer canonical unit. A single
   strong page always beats two thin near-identical ones. `find-home` exists to make
   this the path of least resistance: extend the page it points you to.
3. **Minor-tweak copies are forbidden.** Never create a page that is another page
   with a country name, exam name, or a few words swapped and ≥~50% of the body
   shared. That is duplication, harms SEO (keyword cannibalisation / thin
   content), and is blocked.
4. **Destination-specific parallels are allowed ONLY when genuinely different.**
   A per-destination guide (visa, cost, "study in X", apply-to-X, scholarships
   for X) may exist alongside another region's equivalent **only because its body
   carries destination-specific facts** (different government rules, fees,
   providers, deadlines). It must be **substantially original** (target < ~0.35
   full-body token overlap with any sibling), not a templated swap. If the topic
   is destination-NEUTRAL and identical everywhere (e.g. a worldwide test's
   format, generic "how to choose a major"), make it **one** canonical unit
   (`region: 'global'` or a multi-region `regions: [...]` per §16.4) — never one
   copy per region.
5. **Log the check.** The independent QA pass records in the audit log that the
   `find-home` + `dup:check` + manual semantic review were run and what was found
   (0 new dupes, or the club/merge decision taken). **Block on any unresolved
   duplicate.** Before shipping, **`npm run dup:check:strict` MUST exit 0** — it
   fails on any duplicate slug, identical title, or same-region full-body
   near-duplicate. A genuinely-distinct destination parallel that trips `[5]` is
   recorded (reviewed, with a reason) in **`lib/dup-resolutions.json`** so the gate
   stays green; a real duplicate is merged, never allow-listed to silence it.

### 11.2 CMI is the single source of truth
- The content data files (`lib/colleges.ts`, `lib/admission-guides.ts`,
  `lib/regions.ts`, future `lib/scholarships.ts`, guides) are the inputs; the CMI
  **indexes and validates** them and emits a generated registry used by search,
  breadcrumbs, related-content blocks, and the sitemap.
- A validation step (`npm run cmi:validate`) MUST pass with **0 errors** before
  content ships. It enforces: unique/stable slugs, no duplicate entities,
  referential integrity (see §11.3), and required fields.
- If CMI tooling is not yet implemented, the **same checks are performed manually
  and logged** in the audit log until the tooling exists. (Tooling is the
  preferred approach; a manual checklist pass is the interim fallback.)

### 11.3 Relationships & continuity (linked content)
Content is a graph, not islands. Every unit **must declare and render its
relationships** so users can move between related items without dead ends:
- College ↔ Region ↔ Exams it accepts ↔ Scholarships ↔ relevant Guides.
- Every referenced relationship must resolve to a **real, existing unit** in the
  CMI (e.g. a college's `admissionExams` link to real exam pages where we cover
  them; a region's `keyExamSlugs` resolve to real exams). Broken links fail
  validation.
- Relationships should feel **bidirectional**: if A links to B and B is relevant
  to A, B should surface A too (e.g. an exam page lists the universities that
  accept it; a college page links those exams).
- Each content page should end with a **"Related / Next steps"** block drawn from
  these relationships to preserve continuity and a coherent journey.

### 11.4 Region tagging & multi-region display (BINDING)
The site is **personalised by study destination**: a student sees **only the
content relevant to their chosen region**, while every unit stays a single,
non-duplicated source of truth.
- **One canonical unit, many regions.** A unit is authored **once** (one slug,
  one page) and may be relevant to **one, several, or all** regions. NEVER
  duplicate a unit so it can appear under more than one region.
- **Declare the region set on every unit.** Each college, exam and guide carries
  a primary `region` (its home destination) plus an optional
  `regions: RegionSlug[]` listing every additional region it should display under:
  - Relevant to a **specific subset** → list exactly those regions (e.g. an exam
    accepted in the USA and the Middle East → `regions: ['usa', 'middle-east']`).
  - Relevant **everywhere** → `region: 'global'` (exams) or list all regions; it
    then surfaces under every destination.
  - Single-region → leave `regions` unset (it shows under its `region` only).
  Region matching is centralised in `resolveDisplayRegions()` / `matchesRegion()`
  in `lib/regions.ts` — never re-implement it per page.
- **Show only the relevant region by default — on destination-scoped pages.**
  Region-scoped pages (`/regions/{r}/…`, topic hubs, and every content page's
  related blocks) show the selected destination's content only — a topic hub is
  filtered to its OWN destination (its identity), not to the visitor's remembered
  choice. The GLOBAL listings are the exception (September 2026 SEO audit):
  `/colleges` and `/exams` promise "worldwide" in their `<title>`, so they render
  every destination (destination order) with a "Filter to {destination}" control
  instead of hiding 108/118 universities behind the India default; `/guides` is a
  destination-grouped DIRECTORY (each destination's tracks + newest guides,
  linking to `/regions/{r}/guides`), not a card grid — one document of 2,701
  cards was 8.6 MB. The default destination is the **USA** (`DEFAULT_REGION`) until
  the student picks another. Common / cross-region content appears **inside each
  region it is relevant to** — there is NO separate "worldwide" bucket in the
  filtered view.
- **The page's own destination is baked into the server HTML (BINDING).** A
  listing view receives `pageRegion` from its server page (`GuidesView`,
  `CollegesView`, `ExamsView` via `useListingRegion`), and `/regions/{slug}/…`
  URLs resolve their region from the pathname during SSR. Never rely on the
  client-side `<PageRegion>` effect for what a crawler sees: before this rule,
  305 abroad hubs prerendered as the India view — every card `hidden`, "0 of N
  guides", "No guides are tagged to this destination yet".
- **Tag deliberately.** If a unit is genuinely common but a single home is
  needed, tag it on purpose; never leave a region claim implicit or accidental.
- **Review on every change (existing AND new).** Before adding or editing ANY
  unit, the independent QA pass MUST confirm its region set is correct and
  Tier-1-supportable — a unit claims a region only where it is genuinely relevant
  (e.g. an exam that region's universities actually accept). `npm run cmi:validate`
  must pass (every slug in `regions[]` must be a real region). Log the region(s)
  reviewed in the audit log.

---

## 12. Navigation, Search & UX Standards (BINDING)
These apply to **every page — current and future** (like the footer disclaimer,
enforce globally via the root layout so new routes inherit them automatically).

### 12.1 Breadcrumb navigation on every page (top)
- Every page shows a breadcrumb trail at the top reflecting its true position:
  `Home > {category group, if any} > {sub-group, if any} > {current page}`
  (e.g. `Home > Universities > United States > MIT`;
  `Home > Exams > SAT`).
- The current page is the last crumb (not a link); all ancestors are links.
- Emit **`BreadcrumbList` JSON-LD** on every page for SEO.
- Labels come from the CMI/content registry, never hard-coded per page.

### 12.2 Persistent search at the top of every page
- A search box is present at the top of every page (global, via the layout),
  searching the CMI index (universities, exams, scholarships, regions, guides)
  with fast client-side matching. Ask GSB (`/ask`) provides another entry point
  to the same published catalogue.
- Search is keyboard-accessible and works identically on desktop and mobile.

### 12.3 Modern, content-first, fully responsive UI
- UI must be **modern, clean, and content-first** — content is the hero;
  chrome/ads never crowd it out.
- **Fully responsive**: must look and work well on both desktop and mobile
  (and tablet); test both viewports before shipping any UI change.
- Accessible by default: semantic HTML, sufficient contrast (works with the
  forest/cream/stone palette), focus states, alt text, `aria` where needed,
  respects reduced-motion.
- Consistent design language (Fraunces display + Inter body, forest/cream/stone
  palette, rounded cards) — no one-off styles that break consistency.

---

## 13. SEO & Monetization Readiness (BINDING)
### 13.1 SEO baseline on every page
- `generateMetadata()` with title, description, and a **self-referential canonical**
  (the site is single-language English, so **NO hreflang / language alternates**);
  `generateStaticParams()` for every `[slug]` route.
- Appropriate **structured data** (e.g. `CollegeOrUniversity`, `Course`,
  `BreadcrumbList`, `FAQPage` where relevant).
- Every unit is in `sitemap.ts`, has clean slug URLs, and is reachable by
  **internal links** (no orphan pages) — relationships from §11.3 satisfy this.
- Original, useful copy (no keyword-stuffing/duplication — §11.1, Rule B).

### 13.1a Section-level SEO & searchability (BINDING)
Long guides are indexed and discoverable **at the section level**, not just the
page level, so a specific question can rank and be jumped-to directly.
- **Stable section anchors.** Every guide section heading and FAQ renders a stable,
  unique `id` (deep-linkable `/guides/<slug>#<anchor>`), derived once via
  `sectionAnchors()` / `faqAnchor()` in `lib/section-anchors.ts` — the render, the
  "On this page" ToC, the JSON-LD and the site search all use the SAME anchors.
  Add a section's own `id` only for a durable anchor that must survive a heading
  edit; keep it unique within the guide (CMI enforces this).
- **Table of contents.** Guides with ≥3 sections render `components/OnThisPage.tsx`
  (jump links + scrollspy, audience-synced, `prefers-reduced-motion` respected).
- **Section-level structured data.** The Article emits `hasPart` (`WebPageElement`
  per section with a `#anchor` `@id`); FAQ items carry a `#anchor` `@id`. All are
  filtered to the page's default audience so schema never advertises hidden
  content. HowTo markup is **not** emitted (Google removed the How-to rich
  result in September 2023; it only duplicated section prose), and the exam page's
  node is an `Article` — `EducationalTest` is not a schema.org type.
- **Section-aware search.** The CMI indexes section headings, FAQ questions and
  key-facts; `components/SearchClient.tsx` matches a query to a specific section and
  **deep-links the result to that section's `#anchor`**. Keep heavy indexes off the
  global bundle (only `/search` ships the full index; anchors are recomputed
  client-side from headings, never shipped).

### 13.2 Google Ads / AdSense (privacy-first)
- **AdSense is approved and live** (owner, 2 December 2026): Auto ads through
  `components/AdsLoader.tsx`, publisher `ca-pub-5355138646489429`, `public/ads.txt`.
  Ads load only after a scroll or tap, never on `/login`, `/account`, `/admin`
  or `/auth`, and also show in the Android app (it renders the site). The AdSense
  account belongs to a different Google account from Play Console and Search
  Console; keep the Play "Contains ads" and Data-safety answers in step with it.
- Ads must **never** degrade content quality, page speed, or accessibility, and
  must never be placed to cause accidental clicks or to obscure content.
- Ads must comply with privacy law (§9): no PII in ad targeting beyond what the
  privacy policy discloses; update `/privacy` before enabling any ad/tracker.
- Keep ad density tasteful and content-first; content and official-source
  integrity always outrank monetization.

---

## 14. Multi-Jurisdiction Legal Compliance (BINDING — applies to EVERY country & EVERY new content unit)
Legal and regulatory compliance is **not a USA-only concern**. GlobalStudyBoard
covers many destinations (USA, UK & Ireland, Canada, Europe, Australia & New
Zealand, India, and more), and **the laws of each destination apply to the
content we publish about it**. This rule is enforced for **all existing content
and every new content unit, in every language, on every page** — the same way
the footer disclaimer applies site-wide.

### 14.1 Core principle — comply with the law of every jurisdiction we touch
- For **each country/region** we cover, the content about it must comply with
  **that jurisdiction's** applicable laws and the laws that protect our
  audience there — **not** only US law.
- When more than one jurisdiction could apply (e.g. an Indian student reading
  about a UK university), apply the **strictest** applicable standard.
- We provide **official facts and guidance only** — never legal, immigration,
  medical, or financial **advice** for any country (see §4.6). Always pair
  visa/policy/fee facts with the "verify on the official source" nudge (§4.D, §5).

### 14.2 Areas of law to respect per destination (non-exhaustive)
- **Privacy & data protection** — the strictest of: GDPR/UK-GDPR (UK/EU/Ireland),
  PIPEDA (Canada), Privacy Act/APPs (Australia), NZ Privacy Act, India DPDP,
  US HIPAA-posture/FERPA/CCPA/COPPA (§9). Same data-minimization everywhere.
- **Consumer-protection & advertising law** — no misleading/unfair claims, no
  guarantees (§4.5); comply with each market's advertising/disclosure rules
  (e.g. ASA/CAP in the UK, ACCC in Australia, FTC in the US, ASCI in India) for
  any promotional or ad content.
- **Copyright & IP** — original prose only; cite, never copy (§4.8). Respect each
  source's terms of use; no scraping that violates a site's terms or local law.
- **Visa / immigration facts** — neutral official `.gov` facts only, never advice
  or commentary (§4.D); link the official government source for that country.
- **Education-record / student-data law** — never expose individual student
  records anywhere (FERPA-equivalents exist in many countries) (§9).
- **Accessibility law** — meet recognized accessibility standards (WCAG-aligned),
  consistent with §12.3, to respect ADA/EAA/AODA-type obligations across markets.
- **Defamation** — never state/imply a college, exam, or country is "bad",
  "corrupt", "dangerous", etc. (§4.10), in any jurisdiction.

### 14.3 Required workflow for EVERY new or changed content unit
Before any unit (college, exam, scholarship, region, guide, page)
ships, the **independent QA pass** (§7) must confirm:
1. **Identify the jurisdiction(s)** the unit touches (destination country +
   audience country).
2. **Check it against those jurisdictions' applicable laws** in §14.2, applying
   the strictest standard where they overlap.
3. **Confirm facts-and-guidance-only framing** (no advice), Tier-1 sourcing
   (§3), the visa/policy verify-nudge, and no prohibited content (§4).
4. **Log the jurisdiction(s) reviewed** in `.claude/rules/content-audit-log.md`
   alongside the normal sign-off; **block on any fail** until fixed.

### 14.4 Standing obligations
- **New destinations**: before adding a new country/region, confirm the above
  areas of law are accounted for; if a destination has rules we cannot meet for
  certain content, **do not publish that content** — flag it to the user.
- **Law changes**: laws change frequently; whenever a rule we rely on is known to
  have changed, correct or remove the affected content immediately and log it
  (§8). Keep `/privacy`, `/terms`, and `/disclaimer` accurate and current.
- **We are not lawyers**: this constitution encodes a protective compliance
  posture, not legal advice. If a genuine legal question exceeds these rules,
  **STOP and flag it to the user** — never guess or work around it.

---

## 15. Premium UI, Content Rendering & Readability (BINDING — supreme priority)
A **beautiful, premium, modern UI** and **highly readable content rendering** are
a **supreme, first-class priority** on GlobalStudyBoard — co-equal with content
accuracy and *above* convenience, decoration, and monetization. Every page must
both *be* correct (§2–§14) and *look and read* like a premium product. The
**content is the hero**: design exists to render it clearly and make it effortless
to read — never to crowd it, decorate over it, or compete with it.

> **English-only (§1) stands.** These are *readability* standards for GSB's single
> **English** language — clear typography, layout and legibility. They are **NOT**
> a multi-language mandate: do **not** add i18n, `[lang]`, hreflang, a language
> switcher, or non-English content "to improve readability." (Multi-language
> belongs to other projects, never GSB.)

### 15.1 Content rendering & readability (highest weight)
- **Readable measure & rhythm.** Body text sits in a comfortable measure
  (~60–75 characters per line — never full-bleed walls of text), with generous
  line-height (~1.6–1.75 for body) and clear paragraph spacing. Long content is
  broken into sections, short paragraphs, lists, tables and cards — never a slab.
- **Clear typographic hierarchy.** A distinct, consistent scale for H1/H2/H3,
  body, captions and labels (Fraunces display for headings, Inter for body —
  §12.3). One clear H1 per page; scannable, meaningful headings.
- **Legibility first.** Minimum body size ~16px (larger where it aids reading);
  strong text/background contrast — **WCAG AA minimum, aim AAA for body**. Never
  trade contrast or size for decoration.
- **Scannability.** Key facts (fees, deadlines, eligibility, sources) are easy to
  find — bold labels, structured fields, tables, and the §5 source captions — not
  buried in prose.

### 15.2 Premium, modern, consistent visual design
- **Modern & premium feel** — clean spacing, balanced whitespace, clear visual
  hierarchy, tasteful rounded cards, subtle depth, and a polished, trustworthy
  look appropriate to an education resource.
- **One design language, no one-offs.** Reuse the established tokens and
  components — Fraunces + Inter and the project brand palette / forest-cream-stone
  + brand-navy-gold tokens in `tailwind.config` and `styles/globals.css` (see
  §12.3 and CLAUDE.md "Color Palette"). No ad-hoc colors, fonts, or spacing that
  break consistency.
- **Subtle, optional motion** — respect `prefers-reduced-motion`; animation never
  blocks or distracts from reading.

### 15.3 Fully responsive & accessible by default
- **Desktop, tablet AND mobile** must each look and read beautifully — verify all
  three viewports before finishing any UI change (§12.3). Mobile is never an
  afterthought.
- **Accessible by default** — semantic HTML, visible focus states, keyboard
  operability, alt text, adequate touch targets, nothing hidden behind hover-only;
  aligns with the §14.2 accessibility-law obligations.
- **Fast & stable** — content-first loading, no avoidable layout shift; chrome,
  ads (once approved) and scripts never degrade speed, readability or
  accessibility (§13.2).

### 15.4 Reviewed on every change — existing pages + continuously (ties to §7.5–§7.6)
- These standards are **acceptance criteria for every UI or content change** —
  apply them to the page you touch **and** re-review the **existing pages** the
  change affects (a shared layout, component, token or data change → every page
  that uses it), per §7.5.
- **Keep reviewing as you go** (§7.6) — check rendering, readability and
  responsiveness continuously while changing and again before finishing, on
  desktop and mobile. A change is not done until it both verifies correct and
  looks/reads premium on all viewports.

---

## 16. Region-First Personalization (BINDING — the site's organizing principle)
GlobalStudyBoard is **personalised by study destination ("region")** end to end.
Every page behaves as if tuned to the visitor's chosen destination; region is the
site's primary organizing axis. (Adopted June 2026.)

### 16.1 One axis — study destination only
- "Region" means **where the student wants to study** (the destination), **never**
  the student's home country. The **primary** personalization axis is destination.
  A **second, binary axis** — Domestic vs International *status relative to the
  destination* — was added (owner decision, June 2026): a single low-friction toggle
  with a smart default, **not** a "where are you from" / home-country selector (which
  remains forbidden — it has no content to serve and would double onboarding
  friction). See **§16.7**.
- The canonical region set + helpers live in `lib/regions.ts` (`RegionSlug`,
  `DEFAULT_REGION = 'usa'`, `resolveDisplayRegions`, `matchesRegion`,
  `REGION_TAGLINES`). Never re-implement region logic per component.

### 16.2 The region engine (client-only; SSG-safe)
- Region is held in `components/RegionProvider.tsx` as a **remembered cookie**
  `gsb_region`, written with `max-age` of one year (owner decision, September 2026 —
  it replaces the original session cookie, which forgot the choice when the browser
  closed and therefore had to re-ask on every visit). **What the student selects is
  used and kept**; nothing is written until they select — with one exception:
  a device with no choice adopts a signed-in account's remembered destination
  at sign-in (§17), which is the student's own earlier selection. Read it **only
  client-side**. NEVER read the region cookie in a server component or middleware —
  `cookies()` would force dynamic rendering and break the static build.
- `effectiveRegion = chosen region ?? current page's own region ?? DEFAULT_REGION`.
  Every personalised surface reads `effectiveRegion`; it is always a real region.
- Destination-specific pages render the invisible `<PageRegion slug={...}>` marker
  (`components/PageRegion.tsx`) so a visitor landing deep from search sees the whole
  site skin to that page's destination.

### 16.3 Default shown, never asked; ONE control (SEO-critical)
- **A destination is always already shown — the site never asks before it serves.**
  The USA (`DEFAULT_REGION`) is the default view for a visitor who has chosen nothing;
  a destination-specific page shows its own. There is **no** welcome modal and no
  onboarding interstitial (owner decision, September 2026 — the once-per-session
  `DestinationPicker` dialog was removed). NEVER gate or hide content behind a region
  wall: crawlers and direct-link visitors must always receive the content (protects
  SEO + avoids Google's intrusive-interstitial penalty). Region filtering on listings
  is **visual/client-side only** (cards toggle a `hidden` class; the full set stays in
  the crawlable server HTML).
- **Exactly ONE control changes the destination** — `components/RegionSwitcher.tsx`
  in the (sticky) header, so it is reachable at any scroll position. It used to be
  offered three ways at once — that control, a "Change destination" button in the
  context bar, and the modal — in three different shapes. Do not add a second one:
  the page chrome shows the destination once and changes it in one place.
- **One list of values.** Both the control's panel and any future surface that offers
  the choice render `components/DestinationMenu.tsx` — same order
  (`REGIONS_ALPHABETICAL`), same flags, same selected state. The home page's
  `HomeRegionGrid` is the *browsing* surface (a content section, not chrome) and
  reads the same source.
- The panel is keyboard-complete (opens onto the destination in use; Up/Down/Home/End
  rove; Escape closes and returns focus to the trigger). Region changes are announced
  to screen readers via `aria-live` (`RegionAnnouncer`).

- **Chrome is destination-neutral in the prerendered HTML until the destination
  is known (September 2026).** The header nav, mobile menu and the footer's two
  tuned columns link to the global sections (`/colleges`, `/exams`, `/guides`,
  `/scholarships`, worldwide tests) in the static HTML of any page whose URL does
  not name a destination, and re-point to `/regions/{slug}/…` once the client has
  read the preference (`chromeCategoryPath()` in `lib/region-nav.ts`). Labels are
  unchanged, so nothing flickers. Before this, India's section pages and exams
  were baked into the nav and footer of all ~3,480 pages — Harvard's included.
  `/regions/{slug}/…` URLs are the exception: their region is read from the
  pathname at SSR time, so they prerender tuned.

### 16.4 Three content scopes (use `regions[]`; never duplicate)
- **Single-region** (default): one `region`. The overwhelming majority. Each
  destination's guides are authored self-contained; a destination-SPECIFIC guide
  (visa, cost, "study in X", application platform) must **never** be cross-tagged to
  another region — that would be factually wrong.
- **Multi-region subset**: a genuinely destination-NEUTRAL guide (e.g. statement of
  purpose, letter of recommendation) may set `regions: [...]` to also surface under
  destinations that lack their own equivalent — **only** after independent QA
  confirms it is accurate there AND non-redundant. Verified examples:
  `how-to-write-statement-of-purpose`, `letter-of-recommendation-guide`.
- **Global**: worldwide tests use `region: 'global'` (shown under every destination)
  — the existing shared layer (IELTS, TOEFL, GRE, GMAT, etc.).

### 16.5 Every shared surface is region-aware
Home (`HomeSpotlight`), `Footer`, `SiteSearch`, `TopicsMenu`, region hubs and the
listing Views all react to `effectiveRegion`. When adding a shared surface, make it
region-aware **and** keep heavy catalogues OFF the client bundle — pass compact
server-computed projections as props (as `HomeSpotlight`/`Footer` do for exams).
Region personalization is **NOT** i18n — the site stays English-only (§1, §15).

### 16.6 Region-scoped section pages (the navigable spine)
Beyond the hub (`/regions/[region]`), every destination has server-rendered
**category pages** at `/regions/[region]/[category]` (universities, exams, guides,
scholarships), defined once in `lib/region-nav.ts` (the taxonomy single-source-of-
truth) and statically generated for every region × category. They are the
region-first navigation spine: the primary nav (`RegionNav` + `MobileMenu`) and the
detail-page breadcrumb category crumb point to them via `regionCategoryPath()`, the
hub previews each category and links through, and each carries a self-referential
canonical + `CollectionPage`/`ItemList` JSON-LD (no hreflang). Individual content
(a college/exam/guide) keeps exactly ONE canonical URL (`/colleges/…`, `/exams/…`,
`/guides/…`) — the region category pages are curated region-filtered *collections*
of it (via `matchesRegion`), never duplicated prose; `/colleges` and `/exams`
remain the "all destinations" view and `/guides` is the destination directory. To add a
category, edit `lib/region-nav.ts` only; never read the region cookie in these
server routes (keeps them static).

### 16.7 Audience-status axis — Domestic vs International (BINDING)
A **second personalization axis**, orthogonal to destination: every visitor is a
**domestic** student (a citizen/resident of the destination they're viewing) or an
**international** student. Most content is **`common`** (shown to both); only a
focused set of blocks — admission route, fees, and student-visa — is
audience-specific. (Owner decision, June 2026.)
- **One binary toggle, smart default, NO popup.** `Audience = 'common' | 'domestic'
  | 'international'` (`lib/audience.ts`). The toggle lives in the context bar; there
  is **no** identity prompt/modal. The default is **per the page's own region**:
  every destination → `international`
  (`defaultAudienceFor(region)`).
- **Client-only + SSG-safe, exactly like the region engine (§16.2–§16.3).** Held in
  `AudienceProvider` as the remembered cookie `gsb_audience`, `max-age` one year, so
  a deliberate choice survives closing the browser (the explicit choice only;
  null = use the page default). **NEVER** read it in a server component. Every block
  renders into the server HTML; `AudienceGate` hides a non-matching block with a
  `hidden` class — content is **never** server-gated (crawler-safe, no intrusive
  interstitial). A block's active audience = `chosenAudience ?? pageDefault`, where
  `pageDefault` is computed by the server page from its region — so the static HTML
  bakes the correct default and there is **no hydration flash**.
- **Same slug, one canonical unit (no duplication, §11.1).** The toggle never
  changes the URL, the canonical, or creates a second page. Tag blocks with
  `audience` (`GuideSection.audience`, `GuideFaq.audience`, `Guide.audience`, or an
  `<AudienceGate>` in a page) — never fork the page.
- **Structured data matches the DEFAULT view.** Article/FAQPage/HowTo JSON-LD
  includes only `common` + the page-default audience (`isAudienceVisible(audience,
  pageDefault)`), so it never advertises content a default visitor cannot see.
- **All content rules still apply (§2–§14).** Audience blocks are Tier-1 sourced,
  neutral, no fabricated fees/cutoffs (defer to official + verify-nudge), no
  guarantees. India: domestic = citizen route (JEE/JoSAA/NEET/CUET); international =
  foreign-national/NRI/OCI route (DASA, supernumerary/international quotas, student
  visa for India) — all deferred to official.
- **India-first; abroad is the LIGHT form.** India serves both audiences with real
  content. Abroad regions are international-by-default; their domestic view = common
  info + a pointer to the official home-student/finance source (no deep domestic
  layer — strong incumbents, out of focus).

---

## 17. Accounts — Login & User Management (BINDING, September 2026)
An OPTIONAL, free account (Supabase Auth, project `globalstudyboard` — never
VedKosh's) exists for saved pages and cross-device preferences. Every page stays
readable without one. Rules:
- **Passwordless only.** E-mail one-time code/link and (flag-gated) Google. There
  is no password UI, and the database + API refuse any password-authenticated
  session (`session_is_passwordless()` in every RLS policy; `getClaims()` `amr`
  check in every account/admin route; the Custom Access Token hook refuses to
  mint one). This closes the pre-registration attack on passwordless sites.
- **Dormant until configured.** With the two public env vars unset nothing
  renders and the account routes answer 503; the CSP is byte-identical. Ship
  the code dormant; flip the env only after the release gates in
  `ACCOUNTS_SETUP.md` (custom SMTP + `{{ .Token }}` template, Play Console
  Data-safety re-declaration + deletion URL, AdSense page exclusions).
- **Static build stays 100%.** Pages are static shells; only route handlers
  read cookies. The chrome decides "Sign in" vs "Account" from cookie PRESENCE
  (`hasAuthCookie()`, keyed to THIS project's ref) — zero Supabase code in the
  layout chunk; the SDK loads lazily (sheet, /account, /admin, Save button).
- **One control per preference (§16.3) still holds:** no destination/audience
  picker on /account. The header control and the toggle write through to the
  profile when signed in; a device with no choice adopts the saved one at sign-in.
- **Sign-out is certain, and "everywhere" is only claimed when confirmed.**
  "Sign out" leaves this device with no session cookie whatever the network
  does (auth-js returns an error without removing the session when an expired
  token cannot be refreshed; `signOutThisDevice()` expires the session and
  every `sb-<ref>-auth-token-*` sign-in verifier itself after every sign-out,
  and offline it does not ask the SDK at all) — /cookies promises the cookie
  "is removed when you sign out" and that a sign-out removes all the
  verifiers. A sign-out that cannot reach the auth server forgets this device
  but leaves the provider's session record, which only "Sign out everywhere"
  or deletion can then end (this device no longer holds that session, so a
  later sign-out here cannot); /privacy must not say otherwise. "Sign
  out everywhere" ends the OTHER
  sessions first (`scope: 'others'`, which keeps this one on any failure), and
  says it worked only after the auth server confirmed; otherwise the student
  stays signed in here with a message to try again.
- **Consent is server-stamped and versioned** (`consent_version` = the date of
  the latest Terms-or-Privacy revision, `CONSENT_VERSION` in `lib/consent.ts`;
  stamps set by trigger only when a consent-gated door sends it; the version
  can only move forward and can never be a future date — a DB CHECK refuses
  one; re-acceptance step on /account when the version moves).
- **Data minimisation (§9.1):** e-mail (auth.users only), display name (typed,
  or seeded from the Google account name), destination, audience, saved pages
  (title snapshot + destination + saved-at time), consent stamps, and — only
  while a suspended account exists — the owner's moderation note. Google
  sign-in additionally leaves Google's identity claims (picture URL, account
  id) inside the auth record; nothing else is asked for — no DOB, gender,
  nationality, phone or photo. `/privacy`, `/cookies`, `/terms` and
  `/delete-account` describe exactly this; change them in the same commit as
  any data change (§9.4). Retention is enforced by a scheduled purge
  (migration 0002), not by whoever happens to open the console. Tool records and
  saved pages are deleted after 12 months without account activity (migration
  0009, daily); the account itself stays until the student deletes it.
- **Owner console** (`/admin`): ADMIN_EMAILS allowlist over the same session,
  passwordless + 24 h step-up for mutations, lookup by POST, no admin-on-admin
  actions, e-mail-scrubbed 12-month audit trail, ban/unban/delete only.
- **Every account surface is noindex** (`/login`, `/account` crawlable-noindex;
  `/admin`, `/auth/`, `/api/` robots-blocked); `/delete-account` is public and in
  the sitemap (Google Play User Data policy).

---

## 18. Tools — account-only interactive tools (BINDING, September 2026)
Interactive tools are the site's second product surface after content (the
owner's monetisation direction: a free account today, a paid tier later). Rules:
- **URL + registry.** Every tool lives at `/tools/<slug>`; `/tools` is the
  public index. One entry per tool in `lib/tools.ts`; adding a tool never adds
  a second navigation mechanism. **The index is reachable from every page at
  every width (owner directive, 30 September 2026):** a "Tools" link in the
  header nav from `lg`, a labelled Tools pill in the strip under the header
  below `lg`, the mobile menu, the quick-actions dock (fixed, so reachable at
  any scroll position) and the footer; the account popover links each tool
  directly. Each of the five index entrances is a `ToolsEntranceLink` /
  `toolsIndexHref()` link and each popover link a `toolPageHref()` link
  (`lib/tool-hint.ts`), all rendered through `ToolLink`: every one carries the
  page's own destination as `#region=` — and the index hands it on to the tool
  picked next (the index cards carry it too, so a new tab keeps it) — and none
  imports the registry into the layout chunk. The site header is genuinely
  sticky on any viewport at least 30rem tall (`overflow-x: clip` on html/body;
  `hidden` made body a scroll container and silently broke `position: sticky`
  until 30 Sep 2026), so there its Tools link stays on screen at any scroll;
  on a shorter viewport (a landscape phone, 400% zoom) the header scrolls away
  and the fixed dock is the always-reachable entrance. `scroll-padding-top`
  (globals.css) keeps focus and #anchors from landing under the pinned header. Re-measure the header at 1024px
  and the strip at 320/360/410/640/680px (signed in and out) before adding
  anything to either row.
- **Signed-in only, crawler-safe.** The tool page is a static, indexable shell
  (name, what it does, privacy note, sign-in card). The interactive part renders
  only for a signed-in visitor — decided in the browser from cookie PRESENCE
  (§17), never by a server cookie read — and its chunk (with the Supabase SDK)
  loads only then; a chunk that cannot be fetched shows a reload card, never a
  crashed page. RLS is the enforcement; the gate is the on-ramp.
- **Student-authored data only (Rule A, §4.5, §5).** A tool records what the
  student enters. It never asserts a deadline, fee, cut-off or admission outcome,
  never predicts admission odds, and pairs every deadline, task or validity date
  it shows with the "confirm on the official site" nudge and a link to that site
  wherever one is known (our profile's official URL, the one the student added,
  or the test body's own page for a validity rule).
- **Application Check (November 2026).** For this tool, GSB may show reviewed
  requirements for the specific programme and scope stated on a Tier-1 source.
  Display that source and its review date with the requirement. Comparisons may
  describe only the stated criterion. Leave unknown conditions, admissions
  decisions, equivalencies and exemptions for the university to resolve.
  Answers stay in page memory. A student may add selected actions to the
  Application Planner, whose normal privacy and reporting rules then apply.
- **Privacy (§9) in the same change.** Each per-user table: cascades from
  `auth.users`, RLS own-row + passwordless guard, a per-user cap, included in the
  `/api/account/export` download, described on `/privacy` and `/delete-account`
  before it ships. The cap guard refuses another account's row, a password
  session and a signed-out request BEFORE it counts (so a cap error never
  answers a question about someone else's data) and serialises the count with
  a transaction-scoped advisory lock; the signed-out `anon` role has no
  INSERT/UPDATE on the table. Free-text fields ask the student not to record
  sensitive personal details. No new cookie or localStorage without a
  `/cookies` update.
- **Bundle guard.** Client tool code never imports the content catalogue; the
  server page passes compact projections. The global layout chunk is unchanged
  by a tool. `scripts/check-tools.ts` enforces this for every module a
  `'use client'` file can reach, following imports transitively (value imports
  only — `import type` ships nothing).
- **Region in context (owner directive, September 2026).** Every tool is
  driven by the destination chosen in the header (`effectiveRegion`): it opens
  on that destination, suggests that destination's structure (categories,
  currency, official sources, exams) and re-tunes in place when the header
  control changes. Entries for other destinations are counted, never mixed in,
  and a tool never adds a second destination control (§16.3). A link into a
  tool from a destination page (a region hub's tool cards, a university
  profile's planner and Compare links) carries that destination as a
  `#region=<slug>` fragment (`toolHref(slug, region)`; `scoreTrackerHref(exam,
  region)` adds it beside `#exam=` for a destination's own test, never for a
  `'global'` one) — never a query string, so each tool keeps one canonical
  URL — which the tool applies as the page's own destination, exactly as
  `<PageRegion>` does on a guide. The hand-off rule: that destination decides
  only while the visitor has no remembered choice — it is never written to the
  destination cookie and never overrides the visitor's own choice; it stays in
  the address bar as a fragment (inert for search), so a reload, Back/Forward
  and a redirect sign-in keep it; and it is carried to the tool's report and
  back, or on to another tool. A same-tab link carrying such a fragment is
  rendered with `components/tools/ToolLink`, never plain `next/link` (Next
  would scroll the site header — and the destination control — out of view).
- **Money is never asserted, never converted.** A tool that handles amounts
  keeps one currency per record (the student's choice, ISO 4217), computes in
  integer minor units, shows the arithmetic and nothing more interpretive —
  never a threshold, an exchange rate, or a verdict that funding "is enough"
  for any visa rule — and carries the not-financial-advice line beside its
  totals.
- **Guarded links.** A tool's per-destination structure may link to our guides
  by slug and to official sources by URL only through data that
  `scripts/check-tools.ts` (prebuild) validates: every guide slug must exist,
  every source must be https, a cost-line or funds-rule source must be the
  specific page it is cited for — never a site's front page (link nothing
  rather than a homepage) — and no hint may state a figure.
- **Reports and PDFs (September 2026).** Every tool offers a printable
  report at `/tools/<slug>/report` (noindex, account-only, `?budget=`/`?set=`
  or the destination's most recent record) and a one-tap PDF. ONE document
  model (`lib/reports/model.ts`; a pure builder per tool) feeds the on-page
  HTML, the print stylesheet and the PDF drawn in the browser by jsPDF
  (`lib/reports/pdf.ts`, lazy chunk, OFL font subsets under
  `public/fonts/report/` so every currency symbol prints). Nothing leaves the
  device; the file never carries the e-mail address; private notes join only
  while the student ticks the box for that report; every page prints
  `SITE_DISCLAIMER` + `NON_AFFILIATION_NOTICE` (guarded against drift from the
  Footer by `check-tools`) and a "prepared by the account holder … not an
  official record" line; the paper size follows the destination (Letter for
  USA/Canada, A4 elsewhere) and can be changed per report.
- **First tool:** the Application Planner (`/tools/application-planner`,
  migration 0003) — shortlist, status, deadlines/checklist/test dates, private
  notes, CSV download; "Add to planner" on every university profile. It shows
  one destination at a time — the header's: that destination's applications
  and the items tied to them, plus the general items tied to no university
  (a test date), which belong to no destination and so appear under every
  one. Its CSV and report follow the same rule (`inDestination()` in
  `lib/planner.ts`); the other destinations' applications are counted ("You
  also have …"), never mixed in, and the whole plan is in the account data
  download. Its test picker offers the header destination's tests first (the
  same order as the Test Score Tracker's), and every test date links its test
  body's official site, where the date must be confirmed.
- **Second tool:** the Cost & Funding Planner (`/tools/cost-planner`, migration
  0004) — per-destination cost and funding lines (with an official page or
  our guide linked on a line only where we have one — an official page on a
  line does not always state the figure, and many lines carry neither, so no
  copy may promise that every line is linked or that a linked page publishes
  the amount; the student-visa financial rule is linked country by country,
  each page shown as what it was found to say — it states the requirement or
  names a proof of funds, it only asks about the applicant's financial
  support, or it lists no financial document — and a country with no page is
  shown as not covered here, never implied by a homepage), one currency per
  budget, per-year × programme length plus one-off totals, private notes, CSV
  download; all tools are linked from every region hub.
- **Third tool:** Compare Universities (`/tools/compare-universities`, migration
  0005) — up to four universities of the chosen destination side by side: OUR
  verified facts (rankings attributed to their bodies with the verify nudge,
  location, admission tests, platform, levels, language, courses, official
  site) kept visibly apart from the STUDENT'S own criteria, weights (1–5) and
  scores (1–5). The site computes the student's weighted result, prints the
  arithmetic in full, never fills a blank with a zero, and names "your top pick
  — by your own weights" only when two or more universities are scored. It
  never ranks, scores or recommends a university, and no shipped default
  criterion may carry an admission-odds meaning (`scripts/check-tools.ts`
  enforces this). "Add to compare" sits beside "Add to planner" on every
  university profile.
- **Fourth tool:** the Test Score Tracker (`/tools/test-score-tracker`,
  migration 0006) — every attempt the student records, kept as its own row
  (the score exactly as the test body reported it — stored as that text only,
  never a derived numeric copy — up to six section scores, the date the
  student sat the test, a private note). A booked sitting is not a score: the
  form stops at the student's local today and points booked sittings to the
  Application Planner (the database allows one day of time-zone slack), and a
  future-dated row is shown as dated after today (confirm the date; no
  validity period is shown until it has passed) and never displaces an attempt
  already sat as the most recent. Each test's attempts are shown with the
  OFFICIAL validity rule its test body publishes, once per test
  (`lib/test-validity.ts`: a closed set of kinds, a Tier-1 source and a
  verified date per exam). A computed "on or about" date, under each attempt,
  is printed ONLY for the two dated kinds: where
  the body states a fixed period from the test date (`months` — "valid
  until" / "Expired", or the body's own word, "reportable") and where the body
  only RECOMMENDS a maximum age (`recommended-months`, IELTS — the same date
  worded as a recommendation, flagged in the `advisory` tone once past it,
  never "valid until" or "Expired"; each university decides). Every other
  kind is the rule in words plus the verify nudge, never a fabricated
  countdown; where no official page states a rule, the tool says it found
  none. A presence-only readiness view lists, for each university in the
  planner shortlist for the chosen destination, the admission requirements its
  profile names and, for each test the tracker records, whether a score is on
  record; anything else (a test the tracker does not record) is shown as the
  profile words it, to confirm on the university's own page. The tool never
  computes a best or combined score, converts one test's scale into another's,
  or says whether a score meets a requirement; `scripts/check-tools.ts` fails
  the build if a catalogue exam lacks a well-formed validity entry or the 0006
  `exam_slug` CHECK drifts from the catalogue. "Record your score" links from
  every exam page.
- **Fifth tool:** the Scholarship Tracker (`/tools/scholarship-tracker`,
  migration 0008) — a name is the only required input; optional details stay
  collapsed after saving. Reviewed named-programme presets add identity,
  provider and destination only: `sourceReviewed` is not a claim about current
  availability, eligibility, amounts, deadlines or full guide verification.
  The student's original checklist also supplies the Application Planner;
  never create a second editable deadline. Received, unsuccessful and
  withdrawn applications retain history but contribute no active reminders.
  Dates are student-entered calendar reminders with the official-source and
  time-zone nudge. Only an explicit action on an accepted/received award may
  add confirmed funding to an existing same-destination, same-currency budget,
  atomically and without duplicates, conversions or payment guarantees.
  Records use passwordless own-row RLS, deletion cascades, serialized caps,
  retry-safe creation and explicit recovery from concurrent edits; include
  them in account export, privacy and deletion disclosures. Browser CSV/PDF
  downloads keep notes opt-in; the compatibility `/report` route redirects to
  inline download controls. No AI inference, document upload or outbound
  reminder service is required by this workflow. Add those only if student
  evidence supports a defined need, with the applicable privacy and consent
  changes before release.
