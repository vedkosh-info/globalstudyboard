/**
 * Server-only helpers for Subject / Specialization Hub pages
 * (`/fields`, `/fields/[field]`, `/regions/[region]/fields/[field]`).
 *
 * Derived directly from categorized university `organisation` units
 * (`lib/college-taxonomy.ts`), `ENTRANCE_EXAMS`, and `GUIDES` — zero duplicated
 * prose or disconnected lists. Never import this module in client components
 * (keep client chunks catalogue-free per `scripts/check-tools.ts`).
 */

import { COLLEGES, type College } from '@/lib/colleges';
import {
  SPECIALIZATIONS,
  SPECIALIZATION_LABELS,
  type Specialization,
} from '@/lib/college-taxonomy';
import { ENTRANCE_EXAMS, type EntranceExam, type ExamDomain } from '@/lib/admission-guides';
import { GUIDES, type Guide } from '@/lib/guides';
import { REGION_SLUGS, matchesRegion, type RegionSlug } from '@/lib/regions';

export interface FieldMeta {
  slug: Specialization;
  /** Title-case label for headings and SERP titles ("Medicine & Health"). */
  titleLabel: string;
  /** Sentence-case label from SPECIALIZATION_LABELS ("Medicine & health"). */
  label: string;
  /** Neutral factual summary of what official university units map to this field. */
  summary: string;
  /** Primary ExamDomain values relevant to this field, plus explicit exam slugs. */
  examDomains: readonly ExamDomain[];
  explicitExamSlugs: readonly string[];
  /** Lowercase terms matched against guide titles/tags/keywords. */
  guideTerms: readonly string[];
}

export const FIELD_META: Record<Specialization, FieldMeta> = {
  engineering: {
    slug: 'engineering',
    titleLabel: 'Engineering',
    label: SPECIALIZATION_LABELS.engineering,
    summary:
      'Universities and institutes of technology whose official academic structure includes a faculty, school or college of engineering, applied science or technology.',
    examDomains: ['engineering'],
    explicitExamSlugs: ['esat', 'tara', 'fe-exam', 'tolc', 'cent-s', 'pet-israel', 'unt-kazakhstan', 'jee-main', 'jee-advanced', 'gate', 'bitsat', 'viteee', 'mht-cet', 'kcet', 'wbjee', 'comedk-uget', 'eju', 'testas', 'sat', 'act', 'gre'],
    guideTerms: ['engineering', 'btech', 'mtech', 'stem', 'iit', 'nit', 'jee', 'gate'],
  },
  computing: {
    slug: 'computing',
    titleLabel: 'Computing & Computer Science',
    label: SPECIALIZATION_LABELS.computing,
    summary:
      'Institutions with a dedicated faculty, school, college or division of computer science, computing, informatics, data science or information systems.',
    examDomains: ['engineering'],
    explicitExamSlugs: ['tmua', 'esat', 'tara', 'tolc', 'cent-s', 'jee-main', 'jee-advanced', 'gate', 'bitsat', 'sat', 'act', 'gre', 'cuet-ug'],
    guideTerms: ['computer science', 'computing', 'data science', 'informatics', 'software', 'ai ', 'artificial intelligence'],
  },
  'natural-sciences': {
    slug: 'natural-sciences',
    titleLabel: 'Natural Sciences',
    label: SPECIALIZATION_LABELS['natural-sciences'],
    summary:
      'Universities organised with a faculty, school or college of natural, physical, chemical, biological or life sciences.',
    examDomains: ['science'],
    explicitExamSlugs: ['esat', 'tolc', 'cent-s', 'iit-jam', 'jest', 'cuet-ug', 'cuet-pg', 'csir-net', 'gate', 'eju', 'testas', 'ap-exams', 'a-levels', 'singapore-a-level', 'scottish-highers', 'international-baccalaureate', 'gre'],
    guideTerms: ['science', 'physics', 'chemistry', 'biology', 'bsc', 'msc', 'iisc', 'jam'],
  },
  mathematics: {
    slug: 'mathematics',
    titleLabel: 'Mathematics & Statistics',
    label: SPECIALIZATION_LABELS.mathematics,
    summary:
      'Institutions that list a dedicated faculty, school or department-level division of mathematics, mathematical sciences or statistics on their official organisation page (many other universities house mathematics inside a general faculty of science).',
    examDomains: ['science'],
    explicitExamSlugs: ['step', 'tmua', 'esat', 'iit-jam', 'gate', 'csir-net', 'cuet-ug', 'sat', 'act', 'gre', 'a-levels', 'scottish-highers'],
    guideTerms: ['mathematics', 'maths', 'statistics', 'quantitative', 'tmua', 'step'],
  },
  'medicine-health': {
    slug: 'medicine-health',
    titleLabel: 'Medicine & Health Sciences',
    label: SPECIALIZATION_LABELS['medicine-health'],
    summary:
      'Universities and specialist medical schools whose official structure includes a faculty or school of medicine, dentistry, pharmacy, nursing, public health or allied health sciences.',
    examDomains: ['medicine'],
    explicitExamSlugs: ['neet-ug', 'neet-pg', 'aiapget', 'mcat', 'dat', 'dat-canada', 'oat', 'usmle', 'mccqe', 'nac-osce', 'pebc-qe', 'ucat', 'ucat-anz', 'gamsat', 'isat', 'amc-mcq', 'hpat', 'nmc-toc', 'gdc-ore', 'casper', 'nmat-philippines'],
    guideTerms: ['medicine', 'mbbs', 'medical', 'dentistry', 'dental', 'nursing', 'pharmacy', 'public health', 'neet', 'mcat', 'ucat', 'aiims'],
  },
  business: {
    slug: 'business',
    titleLabel: 'Business & Management',
    label: SPECIALIZATION_LABELS.business,
    summary:
      'Universities and graduate management institutes with an official school, faculty or college of business, management, commerce, finance or economics-and-business.',
    examDomains: ['management'],
    explicitExamSlugs: ['gmat', 'gre', 'tolc', 'cent-s', 'cat', 'xat', 'snap', 'ipmat', 'jipmat', 'cuet-ug', 'cuet-pg', 'tmua', 'tara', 'sat', 'act'],
    guideTerms: ['mba', 'business', 'management', 'finance', 'commerce', 'iim', 'cat ', 'gmat'],
  },
  law: {
    slug: 'law',
    titleLabel: 'Law & Legal Studies',
    label: SPECIALIZATION_LABELS.law,
    summary:
      'Universities and national law schools with an official faculty, school or college of law, jurisprudence or legal studies.',
    examDomains: ['law'],
    explicitExamSlugs: ['lsat', 'lnat', 'fe-1', 'clat', 'ailet', 'cuet-ug', 'cuet-pg'],
    guideTerms: ['law', 'llb', 'llm', 'jd ', 'legal', 'clat', 'lsat', 'lnat', 'nlu'],
  },
  'social-sciences': {
    slug: 'social-sciences',
    titleLabel: 'Social Sciences',
    label: SPECIALIZATION_LABELS['social-sciences'],
    summary:
      'Universities with a faculty, school or division of social sciences, economics, sociology, psychology, anthropology, international relations or public policy.',
    examDomains: ['undergraduate-admission', 'graduate-admission'],
    explicitExamSlugs: ['cuet-ug', 'cuet-pg', 'ugc-net', 'tmua', 'tara', 'eju', 'sat', 'act', 'gre', 'a-levels', 'scottish-highers', 'international-baccalaureate', 'hkdse'],
    guideTerms: ['economics', 'public policy', 'social science', 'psychology', 'international relations', 'sociology'],
  },
  'arts-humanities': {
    slug: 'arts-humanities',
    titleLabel: 'Arts & Humanities',
    label: SPECIALIZATION_LABELS['arts-humanities'],
    summary:
      'Universities and liberal arts colleges with a faculty, school or college of arts, humanities, letters, languages, history, philosophy or fine and performing arts.',
    examDomains: ['language'],
    explicitExamSlugs: ['cuet-ug', 'cuet-pg', 'ugc-net', 'tara', 'tolc', 'sat', 'act', 'a-levels', 'singapore-a-level', 'scottish-highers', 'international-baccalaureate', 'hkdse', 'ielts', 'toefl', 'cael', 'tef-canada', 'cils', 'celi', 'dele', 'siele', 'jlpt', 'topik', 'hsk', 'tocfl', 'muet', 'torfl', 'testdaf'],
    guideTerms: ['liberal arts', 'humanities', 'arts', 'languages', 'literature', 'history'],
  },
  'architecture-design': {
    slug: 'architecture-design',
    titleLabel: 'Architecture & Design',
    label: SPECIALIZATION_LABELS['architecture-design'],
    summary:
      'Institutions with an official school, faculty or college of architecture, urban and regional planning, built environment or industrial and visual design.',
    examDomains: [],
    explicitExamSlugs: ['nata', 'uceed', 'ceed', 'niftee', 'jee-main', 'gate', 'cuet-ug', 'sat', 'act', 'a-levels', 'international-baccalaureate'],
    guideTerms: ['architecture', 'urban planning', 'design', 'nata', 'b.arch'],
  },
  education: {
    slug: 'education',
    titleLabel: 'Education & Teaching',
    label: SPECIALIZATION_LABELS.education,
    summary:
      'Universities with an official faculty, school or college of education, teacher training, pedagogy or educational studies.',
    examDomains: [],
    explicitExamSlugs: ['ctet', 'praxis', 'lantite', 'stat', 'ugc-net', 'cuet-ug', 'cuet-pg', 'casper', 'gre', 'ielts', 'toefl', 'cael', 'tef-canada'],
    guideTerms: ['education', 'teaching', 'teacher', 'ctet', 'b.ed'],
  },
  'agriculture-environment': {
    slug: 'agriculture-environment',
    titleLabel: 'Agriculture & Environment',
    label: SPECIALIZATION_LABELS['agriculture-environment'],
    summary:
      'Universities with a faculty, school or college of agriculture, forestry, veterinary medicine, earth sciences, sustainability or environmental studies.',
    examDomains: ['science'],
    explicitExamSlugs: ['cuet-ug', 'cuet-pg', 'gate', 'kcet', 'ap-eapcet', 'ts-eamcet', 'gre', 'a-levels', 'international-baccalaureate'],
    guideTerms: ['agriculture', 'environment', 'climate', 'sustainability', 'veterinary', 'forestry', 'earth science'],
  },
  'media-communication': {
    slug: 'media-communication',
    titleLabel: 'Media & Communication',
    label: SPECIALIZATION_LABELS['media-communication'],
    summary:
      'Universities with an official school, faculty or college of journalism, media studies, mass communication, film or digital communication.',
    examDomains: [],
    explicitExamSlugs: ['cuet-ug', 'cuet-pg', 'ugc-net', 'sat', 'act', 'gre', 'ielts', 'toefl'],
    guideTerms: ['journalism', 'media', 'communication', 'film'],
  },
};

const FIELD_SET = new Set<string>(SPECIALIZATIONS);

export function isFieldSlug(value: string): value is Specialization {
  return FIELD_SET.has(value);
}

/** Sort colleges deterministically: QS rank ascending when present, then alphabetical. */
function sortColleges(list: College[]): College[] {
  return [...list].sort((a, b) => {
    const qa = a.ranking?.qs ?? Number.POSITIVE_INFINITY;
    const qb = b.ranking?.qs ?? Number.POSITIVE_INFINITY;
    if (qa !== qb) return qa - qb;
    return a.nameEn.localeCompare(b.nameEn);
  });
}

/** Categorized profiles carrying `field` (globally, or matched to `region`). */
export function collegesForField(field: Specialization, region?: RegionSlug): College[] {
  const filtered = COLLEGES.filter(
    (c) =>
      c.specializations?.includes(field) &&
      (region === undefined || matchesRegion(region, c.region, c.regions)),
  );
  return sortColleges(filtered);
}

/** Non-empty fields within a given study destination, in canonical taxonomy order. */
export function fieldsForRegion(
  region: RegionSlug,
): { field: Specialization; label: string; titleLabel: string; count: number }[] {
  return SPECIALIZATIONS.map((field) => ({
    field,
    label: SPECIALIZATION_LABELS[field],
    titleLabel: FIELD_META[field].titleLabel,
    count: collegesForField(field, region).length,
  })).filter((entry) => entry.count > 0);
}

/** All published `(region, field)` pairs (`count > 0`) for static generation and sitemap. */
export function publishedRegionFields(): { region: RegionSlug; field: Specialization }[] {
  const out: { region: RegionSlug; field: Specialization }[] = [];
  for (const region of REGION_SLUGS) {
    for (const entry of fieldsForRegion(region)) {
      out.push({ region, field: entry.field });
    }
  }
  return out;
}

/** Entrance exams relevant to `field` (optionally scoped to `region`). */
export function examsForField(field: Specialization, region?: RegionSlug): EntranceExam[] {
  const meta = FIELD_META[field];
  const explicit = new Set<string>(meta.explicitExamSlugs);
  const domains = new Set<ExamDomain>(meta.examDomains);
  const colleges = collegesForField(field, region);
  const collegeIds = new Set<string>(colleges.map((c) => c.id));

  const matched = ENTRANCE_EXAMS.filter((exam) => {
    if (region && !matchesRegion(region, exam.region, exam.regions)) return false;
    if (explicit.has(exam.slug)) return true;
    if (domains.has(exam.domain)) return true;
    return exam.collegesAccepting.some((cid) => collegeIds.has(cid)) && exam.domain !== 'general';
  });

  // Order explicit field-specific tests ahead of generic language/aptitude tests.
  return matched.sort((a, b) => {
    const ea = meta.explicitExamSlugs.indexOf(a.slug);
    const eb = meta.explicitExamSlugs.indexOf(b.slug);
    const sa = ea === -1 ? 999 : ea;
    const sb = eb === -1 ? 999 : eb;
    if (sa !== sb) return sa - sb;
    return a.shortName.localeCompare(b.shortName);
  });
}

/** Guides matching `field` (optionally scoped to `region`), with a clean admissions fallback when needed. */
export function guidesForField(field: Specialization, region?: RegionSlug, limit = 8): Guide[] {
  const terms = FIELD_META[field].guideTerms;
  const pool = region
    ? GUIDES.filter((g) => matchesRegion(region, g.region, g.regions))
    : GUIDES;

  const scored: { guide: Guide; score: number }[] = [];
  for (const g of pool) {
    const title = ` ${g.titleEn.toLowerCase()} `;
    const kw = ` ${g.keywords.join(' ').toLowerCase()} ${(g.tags ?? []).join(' ').toLowerCase()} `;
    let score = 0;
    for (const term of terms) {
      if (title.includes(term)) score += 3;
      else if (kw.includes(term)) score += 1;
    }
    if (score > 0) scored.push({ guide: g, score });
  }

  scored.sort((a, b) => b.score - a.score || b.guide.lastVerified.localeCompare(a.guide.lastVerified));
  if (scored.length >= Math.min(3, limit) || !region) {
    return scored.slice(0, limit).map((s) => s.guide);
  }

  // Supplement with core admissions guides for this destination when field-specific guides are sparse.
  const seen = new Set(scored.map((s) => s.guide.slug));
  const fallback = pool
    .filter((g) => !seen.has(g.slug) && (g.category === 'admissions' || g.category === 'study-abroad'))
    .slice(0, limit - scored.length);
  return [...scored.map((s) => s.guide), ...fallback];
}

export function fieldHref(field: Specialization): string {
  return `/fields/${field}`;
}

export function regionFieldHref(region: RegionSlug, field: Specialization): string {
  return `/regions/${region}/fields/${field}`;
}
