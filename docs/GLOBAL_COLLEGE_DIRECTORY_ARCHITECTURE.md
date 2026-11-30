# Global college directory: places, scale and the review behind them

| | |
|---|---|
| Date | 22 November 2026, updated 30 November 2026 |
| Status | Place hierarchy live. URL scheme settled and list payload reduced on 30 November 2026 (§8). Scale plan in §5. |
| Builds on | [COLLEGE_PROFILE_ARCHITECTURE.md](COLLEGE_PROFILE_ARCHITECTURE.md) (taxonomy, key-point profile, scannable rows) |
| Read-only reference | `/Users/pratap88bhanu/Documents/gitprojects/bharatboard` (nothing there was changed) |

The owner asked for a directory that can hold the world's high-value universities, browsed by destination, country, state and city, with pages that stay readable and rank well. This document records an independent review of the earlier analysis, a review of BharatBoard, what was built, and what is still a decision.

## 1. Review of the earlier analysis

The earlier review (pasted in the request) was right on these points:

- Keep GSB's architecture. Do not bring BharatBoard's school model across.
- The India-only JoSAA/DASA paragraph was false on IIM, AIIMS and NLU pages. The two-slot Domestic / International "How to apply" block that replaced it is the right template for all nine destinations.
- Ship colleges in verified batches with sources, not bulk generation.

It missed or overstated these:

1. **"100% ready" was not true.** The directory had no place level below the destination. `country` was a code, `state` was free text, and 18 UK and Australian records had no state at all. "Universities in Karnataka" or "Universities in London" could not be a page.
2. **A big destination would become one long list.** `/regions/india/universities` printed every Indian college in one block. At 300 to 500 colleges that is a wall, however good each row is.
3. **One file will not hold thousands of records.** `lib/colleges.ts` is 3,670 lines for 142 profiles. Thousands of records need one file per country, each typed `College[]`, so type-checking stays linear.
4. **"Most famous" is not a rule we can publish.** The site may not call a university famous (Rule A, §4.5). Which universities get a profile has to follow a list someone else publishes (see §5.1).
5. **The India batch did not pass its own gate.** `npm run colleges:check` failed on `iisc-bangalore`: one source was the site root `https://oir.iisc.ac.in/`. Fixing it turned up a real error: the profile said B.Tech admission runs through the IISc portal, and IISc's own B.Tech page says it is JoSAA only. Both are fixed (22 November). The 12 new and 10 upgraded India records still need an independent pass before they ship.
6. **Verification, not code, sets the pace.** About 12 profiles per batch is the honest rate. 2,000 profiles is roughly 170 batches. The architecture should make each batch cheap to add and safe to check; it cannot make reading official pages faster.

## 2. Review of BharatBoard (read-only)

**Worth copying, from its government-jobs section:**

- A canonical place registry with one slug per state (`JOB_STATES` in `lib/jobs/taxonomy.ts`).
- Real path routes (`/jobs/state/[state]/[wing]/[exam]`) with `dynamicParams = false`.
- Records can exist without a page. A planned exam gets no page, link or sitemap entry until it has content.
- Data split by home (`guides/state/<state>.ts`) and a README that says how to add a record.

**Not worth copying, from its school section:**

- Location is free text ("Pan-India (HQ: New Delhi)", "All States & UTs") and is turned back into states and cities by regular expressions in `getSchoolLocationMeta()`. A typo becomes a new place, silently.
- State and city filters are query strings (`?state=…&city=…`). That gives many crawlable URLs for one page, and the listing page reads `searchParams`, so it renders on every request.
- One 2.8 MB catalogue file, plus a 57 KB client accordion on every school page.
- Admission stages and documents written from shared templates rather than each school's own page.

GSB now uses the jobs pattern for places (§3). BharatBoard's school filter links are a BharatBoard issue; they should be changed from a BharatBoard session.

## 3. What was built

### URLs

The place pages hang off the destination spine, so the URL reads like the breadcrumb:

| Page | URL |
|---|---|
| Destination | `/regions/india/universities` (existing) |
| State (one-country destination) | `/regions/india/universities/karnataka` |
| City | `/regions/india/universities/karnataka/bengaluru` |
| Country (multi-country destination) | `/regions/uk-ireland/universities/uk` |
| Nation, then city | `/regions/uk-ireland/universities/uk/england/london` |
| City straight under a country | `/regions/europe/universities/germany/munich` |

India, the USA and Canada are one-country destinations, so their paths start at the state. There are no query strings, and the profile URL stays `/colleges/{slug}`.

### Data

- `lib/place-registry.ts`: pure data. Full and in-sentence names for all 47 countries, subdivision lists for India (states and union territories), the USA, Canada (provinces and territories), the UK (nations) and Australia (states and territories), and a city alias table (Bangalore → Bengaluru, St Petersburg → Saint Petersburg). Names are administrative names with no claim about status (§4.D).
- `lib/college-places.ts`: builds the tree from `COLLEGES` at build time. It is server-only and imports no client code.
- The 18 UK and Australian records got a `state`. Each comes from the city already on the record: Glasgow → Scotland, Canberra → Australian Capital Territory, and so on. No other field changed.

### When a place gets a page

A place gets its own page only when all three are true:

1. It has at least 3 profiles (`MIN_PLACE_PROFILES`).
2. It narrows its parent. Delhi has 3 colleges, all in New Delhi, so Delhi gets a page and New Delhi does not.
3. Its parent has a page too, so a published URL never has a missing page above it.

Today that is 21 pages: California, New York, Ontario, Karnataka, Delhi, Uttar Pradesh, the United Kingdom, England, London, Scotland, Ireland, Dublin, Germany, Australia, Russia, Moscow, Saudi Arabia, the UAE, Abu Dhabi, Japan and Singapore. New pages appear on their own as profiles are added. Nothing has to be configured per place.

A place below the threshold still appears as a heading on its parent's page. The directory is grouped by place from the first profile.

### Pages

- The university list on destination and place pages is one client component, `components/CollegeDirectory.tsx`. The server passes compact rows (`lib/college-directory.ts`); the first render shows every row, so the static HTML still holds the full list. See §8.3 for why.
- Place page: one H1 ("Universities in London, England"), a factual count, "listed alphabetically; the order is not a ranking", the last-updated date, links to child places that have pages, rows grouped by child place, the category and field filter (only when the list has more than 8 rows), links to sibling places, a link up, and `CollectionPage` + `ItemList` JSON-LD. The title is capped at 70 characters, with the "Institution Profiles" suffix dropped first.
- Destination universities page: now grouped by country or state, with "Browse by state or union territory" (or country) links above the list.
- Breadcrumbs: a profile now reads Home › India › Colleges › Karnataka › IISc. The trail includes only places that have a page, and the `BreadcrumbList` JSON-LD changes with it.
- Sitemap: every published place page, dated by the newest college on it.

### Build gate

`npm run places:check`, now part of `prebuild`, fails the build when:

- A college in India, the USA, Canada, the UK or Australia has no state, or a state the registry does not know.
- A one-country destination holds a college from another country.
- One country's colleges sit in two destinations.
- Two spellings of one city would make two city pages.
- Two places resolve to one URL.

A note in brackets in `city` ("Dolgoprudny (near Moscow)") is a warning only.

### One rule to keep

Adding a subdivision level to a country changes that country's city URLs. Decide it before the country's first city page exists, never after. Germany, Japan and China have no subdivision level today, so their cities sit directly under the country.

## 4. Readability and SEO choices

- **Grouping replaces scrolling.** Rows under place headings are easier to scan than one alphabetical list. Empty groups hide with the existing filter.
- **No thin pages.** The three-profile threshold and the narrows-its-parent rule mean no page lists one name or repeats its parent.
- **One canonical URL per place.** Filters stay in the fragment (`#cat=`, `#field=`), as before.
- **Titles match search phrasing.** "Universities in Germany", "Colleges in Karnataka", "Universities in London, England".
- **No invented copy.** Place pages carry a count and the rows. There is no paragraph about the city, nothing to verify, and nothing that can go stale.

## 5. What scale needs next (proposed, not built)

### 5.1 An inclusion rule instead of "famous"

Profile a university when it appears on a list someone else publishes and we can cite:

- The current QS World University Rankings or THE World University Rankings, up to an agreed rank, per destination.
- National official lists. For India: Institutes of National Importance, and the NIRF overall and category lists. Other destinations: the government's own register of recognised universities, as the pool to choose from.
- The universities our guides already name, which is how the USA batch was chosen.

The page never says why a university was chosen. It lists facts.

### 5.2 Data files by country

Move records to `lib/colleges/<country>.ts`, one typed `College[]` per country, about 300 records at most per file. The aggregator in `lib/colleges.ts` spreads them. Do the move in a quiet window, not while a batch is open in the same file.

### 5.3 Listing limits

- When a destination passes about 300 profiles, its universities page should show place groups with counts and the first rows of each, linking to the place pages, instead of every row.
- Rows are compact records rendered by a client list (§8.3). When a page passes about 400 rows, it should show each place's first rows and a link to that place's page, and the category and field filters should fetch the destination's rows as a cached JSON file on first use. Do not page lists as page 2, page 3; split them by child place.
- `/colleges` worldwide switches to destination sections with counts at 800 profiles or 300 KB of HTML (already specified).

### 5.4 Useful links on place pages (completed 29 November 2026)

State and country place pages now link reviewed entrance and proficiency exams via `PLACE_EXAM_SLUGS` in `lib/place-registry.ts` (for example Karnataka → KCET and COMEDK UGET, Maharashtra → MHT CET, Germany → TestAS and TestDaF, Japan → EJU and JLPT, Ireland → HPAT and GAMSAT). Nothing is inferred; `scripts/check-places.ts` validates every key and exam slug at build time.

### 5.5 The profile's place line (completed 29 November 2026)

The place line under a profile's H1 ("Bengaluru, Karnataka, India") now links each published place level (`city`, `state`, `country`, or the single-country destination directory) via `collegePlaceTrail()` and `IntentLink` in `app/colleges/[slug]/page.tsx`.

## 6. Decisions for the owner

1. **Directory entries without a page.** Should a place page also list universities that have no full profile yet? Recommendation: not yet. Grow profiles first. The rules for when it is built are in §8.4.
2. **The inclusion rule in §5.1**, including the rank cut-off per destination.
3. **Subdivision levels for more countries.** Decided 30 November 2026: none (§8.2).
4. **Technion on the Middle East pages.** This is still open from September. The Covers line lists six Gulf states, and the university list includes Israel (§4.D).

## 7. Status

- Place hierarchy: built locally across **643 colleges (`626` categorized, `17` gated/non-English legacy)** and **165 published place pages** across all nine study destinations, including reviewed `PLACE_EXAM_SLUGS` place-to-exam links (§5.4) and clickable H1 place trails (§5.5).
- Whole-project 9-region IQA + 4-Priority Expansion (including the India batch and 12 dedicated flagship Indian institution guides): completed and signed off by Independent QA in `.claude/rules/content-audit-log.md` on 29 November 2026.
- BharatBoard: reviewed only, no changes.

## 8. URL and directory decisions (30 November 2026)

The owner proposed country and state codes in URLs, dropping `colleges` and `regions` from paths, and a region code before the country (`/in/in/mh`). The proposal was reviewed here and by a second AI (Grok). The owner accepted the result below.

### 8.1 URLs

| Decision | Reason |
|---|---|
| Readable names in paths, never codes | Two-letter country codes read as language folders on an English-only site (`de`, `fr`, `uk` is Ukrainian). The same codes mean different places at different levels: IN is India and Indiana, CA is Canada and California, GA is Gabon and Georgia, DE is Germany and Delaware. Subdivision codes follow no single format (GB-ENG, AU-NSW, JP-13), and `ma` is not Maharashtra (IN-MH). |
| Keep `/colleges/{slug}` | A type folder keeps profiles apart from places and fixed pages. Renaming to `/universities/` would redirect about 700 URLs for a synonym. Headings can say "university". |
| Keep `/regions/` | The menus already say "Destinations". The rename is cosmetic, and a rename gets dearer as URLs age, so it is not deferred to "later": it is not done. |
| No place pages at the site root | A fixed page (`/about`, `/sitemap.xml`) takes priority over a place page with the same name, so a clash hides the place page with no error. One folder also keeps sitemaps, Search Console filters and the analytics allowlist simple. |
| No region codes | They have no standard, and `me` (Montenegro) and `ru` (Russia) are real country codes. |

A country's URL includes its destination, so moving a country to another destination changes its URL. That needs a one-step 301 for each moved page. Israel under the Middle East (§6, item 4) is the live case.

### 8.2 Subdivision levels

A country gets a state level only where the state changes how students apply or what they pay across the country:

- India (state universities, state entrance tests and counselling)
- The USA (public state systems, in-state tuition)
- Canada (provincial application centres: OUAC, EducationPlannerBC, ApplyAlberta)
- Australia (state admission centres: UAC, VTAC, QTAC, SATAC, TISC)
- The UK nations (fees and funding differ by nation)

No level for Germany, Japan, China or any other country. Cities sit directly under the country, as Munich and Berlin already do. A difference that applies in one state only (non-EU tuition in Baden-Württemberg) belongs in that country's content, not in its URLs.

### 8.3 List weight

The App Router puts every server-rendered element in the page twice: as HTML, and again in the React payload used for hydration and client navigation. A university row cost about 0.8 KB of HTML and 2 KB of payload. With 197 rows, `/regions/usa/universities` was 898 KB.

The list is now a client component fed compact rows, so the payload carries the record (slug, name, place line, category, labels, fields, first three tests) rather than the rendered tree. The HTML, the links and the crawlable content are unchanged. Filters work on the records in memory, and the category and field chips show only values that occur in the list.

Measured on the production build of 30 November 2026 (uncompressed HTML, which is what Vercel bills as origin transfer):

| Page | Before | After |
|---|---|---|
| `/regions/usa/universities` (197 rows) | 898 KB | 507 KB |
| `/regions/india/universities` (119 rows) | 627 KB | 360 KB |
| `/regions/europe/universities` | 521 KB | 309 KB |
| `/regions/uk-ireland/universities` | 401 KB | 249 KB |
| `/regions/usa/universities/california` | 259 KB | 198 KB |

Most of what remains on the USA page is the row HTML itself, which search engines need. The next step at about 400 rows is in §5.3.

### 8.4 Directory entries (rules for when they are built)

A directory entry is a university listed on a place page without a profile of its own. When this is built:

- Each entry comes from an official register (for example the UGC list, IPEDS, the Office for Students register, the TEQSA register), with the register named and its read date stored.
- Check each register's reuse terms before copying its data.
- An entry shows name, place, type, public or private, and the official website. It never shows a fee, a rank or an admission route.
- An entry has no URL of its own until someone has read the institution's own site and written a profile.
- Entries are refreshed on a schedule and removed when the register drops them.
- Whether India's affiliated colleges (about 40,000) belong on the site at all is a scope decision to make before any import.

