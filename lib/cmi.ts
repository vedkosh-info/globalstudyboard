// ─────────────────────────────────────────────────────────────────────────────
// Content Master Index (CMI)
//
// The single source of truth that indexes + validates every content unit
// (college, exam, region) and feeds search, breadcrumbs, related-content blocks
// and the sitemap. See `.claude/rules/content-policy.md` §11.
//
// Inputs:  lib/colleges.ts, lib/admission-guides.ts, lib/regions.ts
// Outputs: CONTENT_INDEX (flat registry), validateContent(), breadcrumbsFor()
// ─────────────────────────────────────────────────────────────────────────────

import { COLLEGES } from './colleges';
import {
  BANNED_COLLEGE_PROSE_RE,
  CATEGORY_LABELS,
  COLLEGE_CATEGORIES,
  SPECIALIZATION_LABELS,
  SYSTEM_LABELS,
  deriveSpecializations,
} from './college-taxonomy';
import { ENTRANCE_EXAMS, LISTED_EXAMS } from './admission-guides';
import { GUIDES, LISTED_GUIDES } from './guides';
import { REGIONS, type RegionSlug } from './regions';
import { TOPICS, TOPIC_SLUGS, getTopicBySlug } from './topics';
import { guidesForTopic } from './topic-guides';
import { isRegionCategory, categoryLabel, regionCategoryPath, REGION_CATEGORIES } from './region-nav';
import { tracksForRegion, getTrack } from './tracks';
import { collegePlaceTrail, getPlace, placeHref, publishedPlaces, publishedTrail } from './college-places';
import { sectionAnchors, RESERVED_GUIDE_ANCHORS } from './section-anchors';
import { ADMISSIONS_CALENDARS } from './admissions-calendar';
import { DOMESTIC_REGION_GUIDANCE } from './domestic-routes';

export type ContentType = 'college' | 'exam' | 'region' | 'guide' | 'place';

/** A single indexed content unit — the atom search/breadcrumbs/sitemap consume. */
export interface ContentUnit {
  type: ContentType;
  /** Stable slug, unique within its type. */
  slug: string;
  /** Display title (college name / exam short name / region name). */
  title: string;
  /** Short disambiguating line (place, full exam name, etc.). */
  subtitle: string;
  /** Canonical bare-URL path (English). */
  url: string;
  /** Owning region, or 'global' for worldwide exams. */
  region: RegionSlug | 'global' | null;
  /** Lowercased searchable text blob. */
  keywords: string;
  /**
   * Ordered sections (guides only) so search can match a query to a specific
   * section and deep-link to its #anchor. Each is `{ h: heading, a: anchor }`
   * where `a` is the RESOLVED anchor (id-aware, deduped) — the exact same string
   * the page renders as the section's DOM `id`, so the deep-link never dangles.
   */
  sections?: { h: string; a: string }[];
}

const REGION_SLUGS = new Set<string>(REGIONS.map((r) => r.slug));
const EXAM_SLUGS = new Set<string>(ENTRANCE_EXAMS.map((e) => e.slug));
const COLLEGE_IDS = new Set<string>(COLLEGES.map((c) => c.id));
const COLLEGE_SLUGS = new Set<string>(COLLEGES.map((c) => c.slug));

const regionName = (slug: string): string =>
  REGIONS.find((r) => r.slug === slug)?.displayName ?? slug;

// ─────────────────────────── Build the flat registry ────────────────────────

export function buildContentIndex(): ContentUnit[] {
  const colleges: ContentUnit[] = COLLEGES.map((c) => ({
    type: 'college',
    slug: c.slug,
    title: c.nameEn,
    subtitle: `${c.city}${c.state ? `, ${c.state}` : ''} · ${regionName(c.region)}`,
    url: `/colleges/${c.slug}`,
    region: c.region,
    keywords: [
      c.nameEn,
      c.city,
      c.state ?? '',
      regionName(c.region),
      c.country,
      c.category ? CATEGORY_LABELS[c.category] : '',
      c.system ? `${c.system} ${SYSTEM_LABELS[c.system]}` : '',
      ...(c.organisation ?? []).map((u) => u.name),
      ...(c.specializations ?? []).map((s) => SPECIALIZATION_LABELS[s]),
      ...c.courses,
      ...c.admissionExams,
    ]
      .join(' ')
      .toLowerCase(),
  }));

  const exams: ContentUnit[] = LISTED_EXAMS.map((e) => ({
    type: 'exam',
    slug: e.slug,
    title: e.shortName,
    subtitle: e.fullName,
    url: `/exams/${e.slug}`,
    region: e.region,
    keywords: [e.shortName, e.fullName, e.conductingBody, e.domain, e.descriptionEn]
      .join(' ')
      .toLowerCase(),
  }));

  const regions: ContentUnit[] = REGIONS.map((r) => ({
    type: 'region',
    slug: r.slug,
    title: r.displayName,
    subtitle: `Study in ${r.displayName}`,
    url: `/regions/${r.slug}`,
    region: r.slug,
    keywords: [r.displayName, ...r.countries, r.primaryApplicationPlatform, ...r.popularQueries]
      .join(' ')
      .toLowerCase(),
  }));

  const places: ContentUnit[] = publishedPlaces().map((place) => ({
    type: 'place',
    slug: [place.region, ...place.segments].join('/'),
    title: `Colleges and universities in ${place.prose}`,
    subtitle: `${place.colleges.length} institution profiles · ${regionName(place.region)}`,
    url: placeHref(place),
    region: place.region,
    keywords: [place.label, ...publishedTrail(place).map((node) => node.name), regionName(place.region), 'colleges universities admissions directory']
      .join(' ').toLowerCase(),
  }));

  const guides: ContentUnit[] = LISTED_GUIDES.map((g) => ({
    type: 'guide',
    slug: g.slug,
    title: g.titleEn,
    subtitle: g.descriptionEn,
    url: `/guides/${g.slug}`,
    region: g.region,
    // Page-level match text: title + lede + region + tags + FAQ questions +
    // key-fact labels/values (so an FAQ-phrased or key-fact query surfaces the
    // guide). Section headings live in `sections` for section-level deep-linking.
    keywords: [
      g.titleEn,
      g.descriptionEn,
      g.region ? regionName(g.region) : '',
      ...g.keywords,
      ...g.faqs.map((f) => f.questionEn),
      ...(g.keyFacts ?? []).flatMap((k) => [k.label, k.value]),
    ]
      .join(' ')
      .toLowerCase(),
    // Resolved (id-aware, deduped) anchors — identical to the page's DOM ids.
    sections: (() => {
      const anchors = sectionAnchors(g.sections, RESERVED_GUIDE_ANCHORS);
      return g.sections.map((s, i) => ({ h: s.headingEn, a: anchors[i] }));
    })(),
  }));

  return [...regions, ...places, ...exams, ...guides, ...colleges];
}

/** Precomputed registry — content is static, so this is built once per process. */
export const CONTENT_INDEX: ContentUnit[] = buildContentIndex();

// ─────────────────────────────── Validation ─────────────────────────────────

export interface CmiReport {
  errors: string[];
  warnings: string[];
  counts: { colleges: number; exams: number; regions: number; places: number; guides: number; topics: number; tracks: number; total: number };
}

const norm = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Why a `contentUpdated` stamp (guide, exam, or college) is unusable, or null if
 * it is a real day that has already begun. Date.parse cannot tell: V8 rolls an
 * impossible day over ('2026-09-31' → 1 October) instead of returning NaN, so
 * the string must survive a round trip. A future stamp would print a "Last
 * updated" date that has not happened (§5). "Today" is taken at UTC+14, the
 * earliest time zone, so a stamp made today anywhere passes wherever this runs.
 */
const contentUpdatedProblem = (d: string): string | null => {
  const t = new Date(`${d}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(t.getTime()) || t.toISOString().slice(0, 10) !== d) {
    return 'is not a real calendar date';
  }
  const latestToday = new Date(Date.now() + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return d > latestToday ? 'is in the future' : null;
};

/**
 * Validate the whole catalogue. Errors block shipping; warnings are advisory.
 * Enforces: unique slugs/ids, no duplicate entities, referential integrity,
 * required fields, and bilingual-fallback presence.
 */
export function validateContent(): CmiReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  // — Colleges: unique id + slug, no duplicate entity, required fields, region —
  const collegeSlugs = new Map<string, number>();
  const collegeIds = new Map<string, number>();
  const collegeEntities = new Map<string, string>();
  const collegeNameCountry = new Map<string, { slug: string; city: string }>();
  const collegeWebsites = new Map<string, string>();
  const validCategories = new Set<string>(COLLEGE_CATEGORIES);
  for (const c of COLLEGES) {
    collegeSlugs.set(c.slug, (collegeSlugs.get(c.slug) ?? 0) + 1);
    collegeIds.set(c.id, (collegeIds.get(c.id) ?? 0) + 1);

    const entityKey = `${norm(c.nameEn)}|${c.country}|${norm(c.city)}`;
    if (collegeEntities.has(entityKey)) {
      errors.push(
        `Duplicate college entity: "${c.nameEn}" (${c.country}/${c.city}) — slugs "${collegeEntities.get(
          entityKey,
        )}" and "${c.slug}". One canonical unit only.`,
      );
    } else {
      collegeEntities.set(entityKey, c.slug);
    }

    const nameCountryKey = `${norm(c.nameEn)}|${c.country}`;
    const prevNameCountry = collegeNameCountry.get(nameCountryKey);
    if (prevNameCountry && norm(prevNameCountry.city) !== norm(c.city)) {
      warnings.push(
        `Colleges "${prevNameCountry.slug}" (${prevNameCountry.city}) and "${c.slug}" (${c.city}) share normalized name and country (${c.country}).`,
      );
    } else if (!prevNameCountry) {
      collegeNameCountry.set(nameCountryKey, { slug: c.slug, city: c.city });
    }

    if (c.websiteUrl) {
      const prevWeb = collegeWebsites.get(c.websiteUrl);
      if (prevWeb && prevWeb !== c.slug) {
        warnings.push(`Colleges "${prevWeb}" and "${c.slug}" share identical websiteUrl "${c.websiteUrl}".`);
      } else {
        collegeWebsites.set(c.websiteUrl, c.slug);
      }
    }

    if (!c.slug) errors.push(`College "${c.nameEn}" is missing a slug.`);
    if (!c.nameEn) errors.push(`College id "${c.id}" is missing nameEn.`);
    if (!c.descriptionEn) errors.push(`College "${c.nameEn}" is missing descriptionEn.`);
    if (!REGION_SLUGS.has(c.region)) {
      errors.push(`College "${c.nameEn}" has unknown region "${c.region}".`);
    }
    for (const rs of c.regions ?? []) {
      if (!REGION_SLUGS.has(rs)) {
        errors.push(`College "${c.nameEn}" lists unknown region "${rs}" in regions[].`);
      }
    }
    if (c.contentUpdated !== undefined) {
      const problem = contentUpdatedProblem(c.contentUpdated);
      if (problem) errors.push(`College "${c.slug}": contentUpdated (${c.contentUpdated}) ${problem}.`);
      else if (!c.lastVerified) {
        errors.push(`College "${c.slug}" has contentUpdated but no lastVerified — verify it and stamp lastVerified instead.`);
      } else if (c.contentUpdated <= eOrCVerified(c.lastVerified)) {
        errors.push(`College "${c.slug}": contentUpdated (${c.contentUpdated}) is not after lastVerified (${c.lastVerified}) — drop it.`);
      }
    }
    if (c.category !== undefined) {
      if (!validCategories.has(c.category)) {
        errors.push(`College "${c.slug}" has unknown category "${c.category}".`);
      }
      if (!c.lastVerified) {
        errors.push(`College "${c.slug}" has category "${c.category}" but no lastVerified — a categorized profile requires a full source read.`);
      }
    }
    if (BANNED_COLLEGE_PROSE_RE.test(c.descriptionEn)) {
      errors.push(`College "${c.slug}" descriptionEn contains a banned editorial token.`);
    }
    if (c.ranking && !c.lastVerified) {
      errors.push(`College "${c.slug}" carries a ranking without lastVerified.`);
    }
    if (c.ranking?.qs && !c.ranking.qsYear) {
      errors.push(`College "${c.slug}" carries a QS ranking without qsYear.`);
    }
    if (c.ranking?.the && !c.ranking.theYear) {
      errors.push(`College "${c.slug}" carries a THE ranking without theYear.`);
    }
    if (c.instructionNote && BANNED_COLLEGE_PROSE_RE.test(c.instructionNote.text)) {
      errors.push(`College "${c.slug}" instructionNote.text contains a banned editorial token.`);
    }
    if (c.overview && BANNED_COLLEGE_PROSE_RE.test(c.overview.text)) {
      errors.push(`College "${c.slug}" overview.text contains a banned editorial token.`);
    }
    for (const line of c.applyLines ?? []) {
      if (BANNED_COLLEGE_PROSE_RE.test(line.text)) {
        errors.push(`College "${c.slug}" applyLines[].text contains a banned editorial token.`);
      }
    }
    const expectedSpecs = deriveSpecializations(c.organisation);
    const actualSpecs = c.specializations ?? [];
    if (
      actualSpecs.length !== expectedSpecs.length ||
      actualSpecs.some((s, i) => s !== expectedSpecs[i])
    ) {
      errors.push(
        `College "${c.slug}" specializations (${actualSpecs.join(', ')}) does not match deriveSpecializations(organisation) (${expectedSpecs.join(', ')}).`,
      );
    }
    if (c.admissionExams.length === 0) {
      warnings.push(`College "${c.nameEn}" lists no admissionExams.`);
    }
  }
  for (const [slug, n] of collegeSlugs) {
    if (n > 1) errors.push(`College slug "${slug}" is used ${n} times — slugs must be unique.`);
  }
  for (const [id, n] of collegeIds) {
    if (n > 1) errors.push(`College id "${id}" is used ${n} times — ids must be unique.`);
  }

  // — Exams: unique id + slug, no duplicate entity, region, college references —
  const examSlugs = new Map<string, number>();
  const examIds = new Map<string, number>();
  const examEntities = new Map<string, string>();
  for (const e of ENTRANCE_EXAMS) {
    examSlugs.set(e.slug, (examSlugs.get(e.slug) ?? 0) + 1);
    examIds.set(e.id, (examIds.get(e.id) ?? 0) + 1);

    const entityKey = `${norm(e.shortName)}|${e.region}`;
    if (examEntities.has(entityKey)) {
      errors.push(
        `Duplicate exam entity: "${e.shortName}" (${e.region}) — slugs "${examEntities.get(
          entityKey,
        )}" and "${e.slug}". One canonical unit only.`,
      );
    } else {
      examEntities.set(entityKey, e.slug);
    }

    if (!e.slug) errors.push(`Exam "${e.shortName}" is missing a slug.`);
    if (!e.descriptionEn) errors.push(`Exam "${e.shortName}" is missing descriptionEn.`);
    // Same rule as guides: contentUpdated marks a content change WITHOUT
    // re-verification, so it needs a real verification date to follow, must be a
    // real calendar date that is not in the future, and must come after
    // lastVerified (else it says nothing).
    if (e.contentUpdated !== undefined) {
      const problem = contentUpdatedProblem(e.contentUpdated);
      if (problem) errors.push(`Exam "${e.slug}": contentUpdated (${e.contentUpdated}) ${problem}.`);
      else if (!e.lastVerified) errors.push(`Exam "${e.slug}" has contentUpdated but no lastVerified — verify it and stamp lastVerified instead.`);
      else if (e.contentUpdated <= e.lastVerified) errors.push(`Exam "${e.slug}": contentUpdated (${e.contentUpdated}) is not after lastVerified (${e.lastVerified}) — drop it.`);
    }
    if (e.region !== null && e.region !== 'global' && !REGION_SLUGS.has(e.region)) {
      errors.push(`Exam "${e.shortName}" has unknown region "${e.region}".`);
    }
    for (const rs of e.regions ?? []) {
      if (!REGION_SLUGS.has(rs)) {
        errors.push(`Exam "${e.shortName}" lists unknown region "${rs}" in regions[].`);
      }
    }
    for (const cid of e.collegesAccepting) {
      if (!COLLEGE_IDS.has(cid)) {
        errors.push(
          `Exam "${e.shortName}" references college id "${cid}" in collegesAccepting, which does not exist.`,
        );
      }
    }
  }
  for (const [slug, n] of examSlugs) {
    if (n > 1) errors.push(`Exam slug "${slug}" is used ${n} times — slugs must be unique.`);
  }
  for (const [id, n] of examIds) {
    if (n > 1) errors.push(`Exam id "${id}" is used ${n} times — ids must be unique.`);
  }

  // — Regions: unique slug, keyExamSlugs resolve to real exams —
  const regionSlugs = new Map<string, number>();
  for (const r of REGIONS) {
    regionSlugs.set(r.slug, (regionSlugs.get(r.slug) ?? 0) + 1);
    for (const exSlug of r.keyExamSlugs) {
      if (!EXAM_SLUGS.has(exSlug)) {
        errors.push(
          `Region "${r.displayName}" lists keyExamSlug "${exSlug}", which is not a real exam slug.`,
        );
      }
    }
  }
  for (const [slug, n] of regionSlugs) {
    if (n > 1) errors.push(`Region slug "${slug}" is used ${n} times — slugs must be unique.`);
  }

  // — Guides: unique slug, region, related references resolve to real units —
  const guideSlugs = new Map<string, number>();
  for (const g of GUIDES) {
    guideSlugs.set(g.slug, (guideSlugs.get(g.slug) ?? 0) + 1);

    if (!g.slug) errors.push(`Guide "${g.titleEn}" is missing a slug.`);
    if (!g.titleEn) errors.push(`Guide "${g.slug}" is missing titleEn.`);
    if (!g.descriptionEn) errors.push(`Guide "${g.titleEn}" is missing descriptionEn.`);
    if (g.sections.length === 0) errors.push(`Guide "${g.titleEn}" has no sections.`);
    // contentUpdated marks a content change WITHOUT re-verification; it must be a
    // real calendar date that is not in the future, and one after the
    // verification date (else it says nothing).
    if (g.contentUpdated !== undefined) {
      const problem = contentUpdatedProblem(g.contentUpdated);
      if (problem) errors.push(`Guide "${g.slug}": contentUpdated (${g.contentUpdated}) ${problem}.`);
      else if (g.contentUpdated <= g.lastVerified) errors.push(`Guide "${g.slug}": contentUpdated (${g.contentUpdated}) is not after lastVerified (${g.lastVerified}) — drop it.`);
    }
    // Authored section ids (optional) must be unique within a guide so #anchors
    // don't collide. Derived anchors (from headings) are auto-deduped elsewhere.
    const sectionIds = new Map<string, number>();
    for (const s of g.sections) {
      if (s.id && s.id.trim()) {
        const id = s.id.trim();
        sectionIds.set(id, (sectionIds.get(id) ?? 0) + 1);
      }
    }
    for (const [id, n] of sectionIds) {
      if (n > 1) {
        errors.push(`Guide "${g.titleEn}" has duplicate section id "${id}" — section ids must be unique within a guide.`);
      }
    }
    if (g.region !== null && !REGION_SLUGS.has(g.region)) {
      errors.push(`Guide "${g.titleEn}" has unknown region "${g.region}".`);
    }
    for (const rs of g.regions ?? []) {
      if (!REGION_SLUGS.has(rs)) {
        errors.push(`Guide "${g.titleEn}" lists unknown region "${rs}" in regions[].`);
      }
    }
    if (g.sources.length === 0) {
      warnings.push(`Guide "${g.titleEn}" lists no Tier-1 sources.`);
    }
    const sourceUrls = new Set(g.sources.map((source) => source.url));
    for (const part of [...g.sections, ...g.faqs]) {
      for (const url of part.sourceUrls ?? []) {
        if (!sourceUrls.has(url)) {
          errors.push(`Guide "${g.slug}" cites "${url}" inline but does not list it in sources.`);
        }
      }
    }
    for (const exSlug of g.relatedExamSlugs) {
      if (!EXAM_SLUGS.has(exSlug)) {
        errors.push(`Guide "${g.titleEn}" references exam slug "${exSlug}", which does not exist.`);
      }
    }
    for (const cSlug of g.relatedCollegeSlugs) {
      if (!COLLEGE_SLUGS.has(cSlug)) {
        errors.push(`Guide "${g.titleEn}" references college slug "${cSlug}", which does not exist.`);
      }
    }
    for (const tag of g.tags ?? []) {
      if (!TOPIC_SLUGS.has(tag)) {
        errors.push(`Guide "${g.titleEn}" lists unknown topic tag "${tag}" — add it to lib/topics.ts or fix the slug.`);
      }
    }
  }
  for (const [slug, n] of guideSlugs) {
    if (n > 1) errors.push(`Guide slug "${slug}" is used ${n} times — slugs must be unique.`);
  }
  // Cross-guide references are validated after the slug set is known.
  for (const g of GUIDES) {
    for (const rel of g.relatedGuideSlugs) {
      if (!guideSlugs.has(rel)) {
        errors.push(`Guide "${g.titleEn}" references guide slug "${rel}", which does not exist.`);
      }
    }
  }

  // — Topics (hub pages): unique slug, curated refs resolve, hub not empty —
  const topicSlugs = new Map<string, number>();
  for (const t of TOPICS) {
    topicSlugs.set(t.slug, (topicSlugs.get(t.slug) ?? 0) + 1);
    if (!t.title) errors.push(`Topic "${t.slug}" is missing a title.`);
    if (!t.description) errors.push(`Topic "${t.slug}" is missing a description.`);
    if (t.region && !REGION_SLUGS.has(t.region)) {
      errors.push(`Topic "${t.slug}" has unknown region "${t.region}".`);
    }
    for (const gs of t.guideSlugs) {
      if (!guideSlugs.has(gs)) {
        errors.push(`Topic "${t.slug}" curates guide slug "${gs}", which does not exist.`);
      }
    }
    for (const es of t.examSlugs ?? []) {
      if (!EXAM_SLUGS.has(es)) {
        errors.push(`Topic "${t.slug}" lists exam slug "${es}", which does not exist.`);
      }
    }
    if (guidesForTopic(t.slug).length === 0) {
      warnings.push(`Topic "${t.slug}" has no guides — its hub page would be empty.`);
    }
  }
  for (const [slug, n] of topicSlugs) {
    if (n > 1) errors.push(`Topic slug "${slug}" is used ${n} times — slugs must be unique.`);
  }

  // — Tracks (region-shaped hub groups): refs resolve, unique + non-colliding
  //   slugs per region, region matches, and every topic hub is reachable from
  //   at least one track (no orphan hub hidden from the region navigation) —
  const regionCategorySet = new Set<string>(REGION_CATEGORIES);
  const topicsInSomeTrack = new Set<string>();
  let trackCount = 0;
  for (const r of REGIONS) {
    const trackSlugs = new Map<string, number>();
    for (const track of tracksForRegion(r.slug)) {
      trackCount += 1;
      trackSlugs.set(track.slug, (trackSlugs.get(track.slug) ?? 0) + 1);
      if (track.region !== r.slug) {
        errors.push(`Track "${track.slug}" claims region "${track.region}" but is listed under "${r.slug}".`);
      }
      if (regionCategorySet.has(track.slug)) {
        errors.push(`Track slug "${track.slug}" (${r.slug}) collides with a region category — choose a distinct slug.`);
      }
      if (track.topicSlugs.length === 0) {
        errors.push(`Track "${track.slug}" (${r.slug}) lists no topic hubs.`);
      }
      for (const ts of track.topicSlugs) {
        if (!TOPIC_SLUGS.has(ts)) {
          errors.push(`Track "${track.slug}" (${r.slug}) references topic hub "${ts}", which does not exist.`);
        } else {
          topicsInSomeTrack.add(ts);
        }
      }
    }
    for (const [slug, n] of trackSlugs) {
      if (n > 1) {
        errors.push(`Track slug "${slug}" is used ${n} times in region "${r.slug}" — track slugs must be unique per region.`);
      }
    }
  }
  for (const t of TOPICS) {
    // A hub with no region belongs to no destination, so it has no track.
    if (t.region && !topicsInSomeTrack.has(t.slug)) {
      errors.push(
        `Topic hub "${t.slug}" is not in any track — add it to a track in lib/tracks.ts so it is reachable from the region navigation.`,
      );
    }
  }

  // — Regional Admissions Calendars & Domestic Route Guidance —
  for (const r of REGIONS) {
    const cal = ADMISSIONS_CALENDARS[r.slug];
    if (!cal || cal.milestones.length === 0) {
      errors.push(`Admissions calendar for "${r.slug}" is missing or empty.`);
    } else {
      for (const m of cal.milestones) {
        if (!/^https:\/\//.test(m.sourceUrl)) {
          errors.push(`Admissions calendar (${r.slug}) milestone "${m.title}" must use an https:// sourceUrl.`);
        }
        if (m.examSlug && !EXAM_SLUGS.has(m.examSlug)) {
          errors.push(`Admissions calendar (${r.slug}) milestone "${m.title}" references unknown examSlug "${m.examSlug}".`);
        }
        if (m.guideSlug && !guideSlugs.has(m.guideSlug)) {
          errors.push(`Admissions calendar (${r.slug}) milestone "${m.title}" references unknown guideSlug "${m.guideSlug}".`);
        }
      }
    }
    {
      const dom = DOMESTIC_REGION_GUIDANCE[r.slug];
      if (!dom) {
        errors.push(`DOMESTIC_REGION_GUIDANCE is missing entry for "${r.slug}".`);
      } else {
        for (const gs of dom.guideSlugs) {
          if (!guideSlugs.has(gs)) {
            errors.push(`DOMESTIC_REGION_GUIDANCE["${r.slug}"] references unknown guideSlug "${gs}".`);
          }
        }
        for (const lnk of dom.officialLinks) {
          if (!/^https:\/\//.test(lnk.url)) {
            errors.push(`DOMESTIC_REGION_GUIDANCE["${r.slug}"] portal "${lnk.label}" must use an https:// URL.`);
          }
        }
      }
    }
  }

  return {
    errors,
    warnings,
    counts: {
      colleges: COLLEGES.length,
      exams: ENTRANCE_EXAMS.length,
      regions: REGIONS.length,
      places: publishedPlaces().length,
      guides: GUIDES.length,
      topics: TOPICS.length,
      tracks: trackCount,
      total: CONTENT_INDEX.length,
    },
  };
}

function eOrCVerified(d: string): string {
  return d;
}

// ─────────────────────────────── Breadcrumbs ────────────────────────────────

export interface Crumb {
  label: string;
  /** Bare (English) path; the component prefixes the locale. Omitted on the current page. */
  href?: string;
}

const GROUP_LABELS: Record<string, string> = {
  colleges: 'Universities',
  exams: 'Exams',
  regions: 'Destinations',
  guides: 'Guides',
  topics: 'Topics',
  fields: 'Fields of study',
  calendar: 'Admissions calendar',
  scholarships: 'Scholarships',
  ask: 'Ask GSB',
  'gsb-ai': 'Ask GSB',
  about: 'About',
  contact: 'Contact',
  privacy: 'Privacy',
  terms: 'Terms',
  disclaimer: 'Disclaimer',
  cookies: 'Cookies',
  sources: 'Sources',
  'editorial-policy': 'Editorial policy',
};

const titleCase = (seg: string): string =>
  seg.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());

/**
 * Build the breadcrumb trail for a bare (locale-stripped) pathname.
 * Returns [] for the home page (no breadcrumb shown there).
 */
export function breadcrumbsFor(barePath: string): Crumb[] {
  const segments = barePath.split('/').filter(Boolean);
  if (segments.length === 0) return [];

  const home: Crumb = { label: 'Home', href: '/' };
  const [group, child] = segments;

  // The destination crumb — region-first IA: Home › {Destination} › {Category} › {Item}.
  // The region is the unit's OWN region (from the slug lookup), so the trail is
  // correct in the server-rendered HTML and never depends on the visitor's cookie.
  const regionCrumb = (slug: RegionSlug): Crumb => ({
    label: regionName(slug),
    href: `/regions/${slug}`,
  });

  // College detail → Home > {Region} > Universities > {College}
  if (group === 'colleges' && child) {
    const college = COLLEGES.find((c) => c.slug === child);
    if (college) {
      return [
        home,
        regionCrumb(college.region),
        {
          label: categoryLabel('universities'),
          href: regionCategoryPath(college.region, 'universities'),
        },
        // Published place pages that contain it: Karnataka › Bengaluru.
        ...collegePlaceTrail(college).map((p) => ({ label: p.name, href: placeHref(p) })),
        { label: college.nameEn },
      ];
    }
  }

  // Exam detail → Home > [{Region} >] Exams > {Exam}  (region omitted for worldwide exams)
  if (group === 'exams' && child) {
    const exam = ENTRANCE_EXAMS.find((e) => e.slug === child);
    if (exam) {
      const trail: Crumb[] = [home];
      if (exam.region && exam.region !== 'global') {
        trail.push(regionCrumb(exam.region));
        trail.push({
          label: categoryLabel('exams'),
          href: regionCategoryPath(exam.region, 'exams'),
        });
      } else {
        trail.push({ label: 'Exams', href: '/exams' });
      }
      trail.push({ label: exam.shortName });
      return trail;
    }
  }

  // Guide detail → Home > {Region} > Guides > {Guide}
  if (group === 'guides' && child) {
    const guide = GUIDES.find((g) => g.slug === child);
    if (guide) {
      if (!guide.region) return [home, { label: 'Guides', href: '/guides' }, { label: guide.titleEn }];
      return [
        home,
        regionCrumb(guide.region),
        { label: 'Guides', href: regionCategoryPath(guide.region, 'guides') },
        { label: guide.titleEn },
      ];
    }
  }

  // Global field hub → Home > Fields of study > {Field}
  if (group === 'fields' && child) {
    const fieldLabel = (SPECIALIZATION_LABELS as Record<string, string>)[child];
    if (fieldLabel) {
      return [
        home,
        { label: 'Fields of study', href: '/fields' },
        { label: fieldLabel },
      ];
    }
  }

  // Topic hub → Home > [{Region} >] Topics > {Topic}  (region only for destination-gated hubs)
  if (group === 'topics' && child) {
    const topic = getTopicBySlug(child);
    if (topic) {
      const trail: Crumb[] = [home];
      if (topic.region) trail.push(regionCrumb(topic.region));
      trail.push({ label: 'Topics', href: '/topics' }, { label: topic.title });
      return trail;
    }
  }

  // Region category → Home > {Region} > {Category}  (region-first, like detail pages)
  // Region hub      → Home > Destinations > {Region}
  if (group === 'regions' && child) {
    const region = REGIONS.find((r) => r.slug === child);
    if (region) {
      const sub = segments[2];
      if (sub === 'track' && segments[3]) {
        const track = getTrack(region.slug, segments[3]);
        if (track) {
          // The last crumb is the track's own title (= its H1), so the
          // BreadcrumbList is distinct from the sibling category page's
          // ("Home › United States › Universities") instead of identical to it.
          return [
            home,
            { label: region.displayName, href: `/regions/${region.slug}` },
            { label: track.title },
          ];
        }
      }
      // Place page → Home › {Region} › Universities › {Country} › {State} › {City}
      if (sub === 'universities' && segments.length > 3) {
        const place = getPlace(region.slug, segments.slice(3));
        if (place) {
          const trail = publishedTrail(place);
          return [
            home,
            { label: region.displayName, href: `/regions/${region.slug}` },
            { label: categoryLabel('universities'), href: regionCategoryPath(region.slug, 'universities') },
            ...trail.slice(0, -1).map((p) => ({ label: p.name, href: placeHref(p) })),
            { label: place.name },
          ];
        }
      }
      // Region admissions calendar → Home › {Region} › Admissions calendar
      if (sub === 'calendar' && segments.length === 3) {
        return [
          home,
          { label: region.displayName, href: `/regions/${region.slug}` },
          { label: 'Admissions calendar' },
        ];
      }
      // Region × Field hub → Home › {Region} › Universities › {Field}
      if (sub === 'fields' && segments[3]) {
        const fieldLabel = (SPECIALIZATION_LABELS as Record<string, string>)[segments[3]];
        if (fieldLabel) {
          return [
            home,
            { label: region.displayName, href: `/regions/${region.slug}` },
            {
              label: categoryLabel('universities'),
              href: regionCategoryPath(region.slug, 'universities'),
            },
            { label: fieldLabel },
          ];
        }
      }
      if (sub && isRegionCategory(sub)) {
        return [
          home,
          { label: region.displayName, href: `/regions/${region.slug}` },
          { label: categoryLabel(sub) },
        ];
      }
      return [
        home,
        { label: 'Destinations', href: '/regions' },
        { label: region.displayName },
      ];
    }
  }

  // Single known group page → Home > {Group}
  if (segments.length === 1 && GROUP_LABELS[group]) {
    return [home, { label: GROUP_LABELS[group] }];
  }

  // Generic fallback — build crumbs from the raw segments.
  const crumbs: Crumb[] = [home];
  let acc = '';
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const label = GROUP_LABELS[seg] ?? titleCase(seg);
    crumbs.push(i === segments.length - 1 ? { label } : { label, href: acc });
  });
  return crumbs;
}
