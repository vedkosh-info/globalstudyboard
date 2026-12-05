export type RegionSlug =
  | 'usa'
  | 'canada'
  | 'uk-ireland'
  | 'europe'
  | 'australia-nz'
  | 'russia'
  | 'middle-east'
  | 'india'
  | 'east-southeast-asia';

export interface Region {
  slug: RegionSlug;
  displayName: string;
  /**
   * The name as it reads inside a sentence, after a preposition — "Study in the
   * United States", "Scholarships in the Middle East", "Universities in Russia &
   * the CIS". `displayName` is the label form for menus, chips and breadcrumbs;
   * every title, H1, FAQ or meta description that interpolates a region after
   * "in" / "for" / "to" MUST use `proseName` (the article-less "in United States"
   * read as broken English across ~130 pages).
   */
  proseName: string;
  /** Compact form for tight titles — "USA", "UK & Ireland". */
  shortName: string;
  flag: string;
  countries: string[];
  currency: { code: string; symbol: string };
  primaryApplicationPlatform: string;
  educationSystemSummary: string;
  keyExamSlugs: string[];
  popularQueries: string[];
  intakes: string[];
  averageTuitionRangeUsd: { undergrad: [number, number]; grad: [number, number] } | null;
  visaName: string | null;
  worksWhileStudying: string;
  /**
   * Official sources for the government facts this record states (visa name,
   * work rules). Rendered on the region hub next to those facts. Google Play's
   * Misleading Claims policy requires a "clear, official, valid and functional
   * source" for all government information; the hub stated these facts with a
   * text nudge to "verify on the official source" but linked nothing.
   * Verified live 2026-09-12; each is a durable root or long-lived section,
   * never a per-cycle page.
   */
  sources: { label: string; url: string }[];
}

export const REGIONS: Region[] = [
  {
    slug: 'usa',
    displayName: 'United States',
    proseName: 'the United States',
    shortName: 'USA',
    flag: '🇺🇸',
    countries: ['United States'],
    currency: { code: 'USD', symbol: '$' },
    primaryApplicationPlatform: 'Common App',
    educationSystemSummary:
      'Four-year bachelor\'s programs with a flexible major/minor system, two-year master\'s programs, and PhDs that combine coursework and research. Liberal arts colleges focus on undergraduate breadth; research universities emphasize graduate work. Most applicants apply via the Common App or Coalition App to multiple schools at once.',
    keyExamSlugs: ['sat', 'act', 'gre', 'gmat', 'toefl', 'duolingo-english-test'],
    // Real guide slugs — rendered as links to the guides that answer them (a
    // question with no guide falls back to an Ask GSB prefill).
    popularQueries: [
      'how-to-apply-to-us-universities-as-an-international-student',
      'sat-vs-act-which-to-take',
      'how-to-write-the-common-app-essay',
      'f1-visa-interview-preparation',
      'need-blind-for-international-students-usa',
    ],
    intakes: ['Fall (Aug/Sep)', 'Spring (Jan)'],
    averageTuitionRangeUsd: { undergrad: [11000, 65000], grad: [25000, 75000] },
    visaName: 'F-1 Student Visa',
    worksWhileStudying: 'Up to 20 hrs/week on-campus during term; full-time on breaks. OPT after graduation.',
    sources: [
      { label: 'Study in the States — U.S. Department of Homeland Security', url: 'https://studyinthestates.dhs.gov/' },
      { label: 'U.S. Department of State — student visas', url: 'https://travel.state.gov/content/travel/en/us-visas/study.html' },
    ],
  },
  {
    slug: 'canada',
    displayName: 'Canada',
    proseName: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    countries: ['Canada'],
    currency: { code: 'CAD', symbol: 'C$' },
    primaryApplicationPlatform: 'OUAC (Ontario) or direct via university portal',
    educationSystemSummary:
      'Three- or four-year bachelor\'s programs, one- or two-year master\'s, three-to-five-year PhDs. Public universities dominate; the Group of Canadian Research Universities (U15) sets the research benchmark. Ontario applicants use OUAC; other provinces apply directly to each institution.',
    keyExamSlugs: ['cael', 'tef-canada', 'dat-canada', 'casper', 'sat', 'gre', 'gmat', 'ielts', 'toefl', 'duolingo-english-test'],
    popularQueries: [
      'post-graduation-work-permit-pgwp-explained',
      'cost-of-living-in-canada-for-students',
      'best-canadian-universities-and-programs-for-co-op',
      'ielts-for-canada-requirements',
    ],
    intakes: ['Fall (Sep)', 'Winter (Jan)', 'Summer (May)'],
    averageTuitionRangeUsd: { undergrad: [12000, 35000], grad: [10000, 45000] },
    visaName: 'Study Permit',
    worksWhileStudying: 'Up to 24 hrs/week off-campus during term; full-time on breaks. PGWP up to 3 years after graduation.',
    sources: [
      { label: 'EduCanada — Government of Canada', url: 'https://www.educanada.ca/' },
      { label: 'IRCC — study in Canada (Government of Canada)', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html' },
    ],
  },
  {
    slug: 'uk-ireland',
    displayName: 'United Kingdom & Ireland',
    proseName: 'the UK & Ireland',
    shortName: 'UK & Ireland',
    flag: '🇬🇧',
    countries: ['United Kingdom', 'Ireland'],
    currency: { code: 'GBP', symbol: '£' },
    primaryApplicationPlatform: 'UCAS (UK) / CAO (Ireland)',
    educationSystemSummary:
      'Three-year bachelor\'s (or four with placement year/Scotland), one-year master\'s, three-to-four-year PhDs. UK applications go through UCAS with up to five course choices; Ireland uses the CAO points system. Specialist degrees start day one — you apply to the subject, not the school.',
    keyExamSlugs: ['esat', 'tmua', 'step', 'ucat', 'lnat', 'hpat', 'ielts', 'toefl', 'pte-academic'],
    popularQueries: [
      'how-to-study-in-the-uk-complete-guide',
      'ucas-application-process-explained',
      'uk-student-visa-requirements-and-process',
      'uk-graduate-route-visa-explained',
      'ireland-student-visa-and-stamp-2-explained',
      'chevening-scholarship-guide',
    ],
    intakes: ['Autumn (Sep/Oct)'],
    averageTuitionRangeUsd: { undergrad: [12000, 45000], grad: [15000, 55000] },
    visaName: 'Student Visa (UK) / Stamp 2 (Ireland)',
    worksWhileStudying:
      'UK: up to 20 hrs/week in term at degree level, full-time on breaks; Graduate Route grants 2 years if applied on or before 31 Dec 2026, 18 months from 1 Jan 2027 (3 years for a PhD). Ireland (Stamp 2): up to 20 hrs/week in term, 40 hrs/week in designated holiday periods; Stamp 1G post-study. Verify current rules on GOV.UK and irishimmigration.ie.',
    sources: [
      { label: 'GOV.UK — Student visa', url: 'https://www.gov.uk/student-visa' },
      { label: 'GOV.UK — Graduate visa', url: 'https://www.gov.uk/graduate-visa' },
      { label: 'Irish Immigration Service', url: 'https://www.irishimmigration.ie/' },
    ],
  },
  {
    slug: 'europe',
    displayName: 'Europe',
    proseName: 'Europe',
    shortName: 'Europe',
    flag: '🇪🇺',
    countries: [
      'Germany',
      'France',
      'Netherlands',
      'Switzerland',
      'Sweden',
      'Denmark',
      'Norway',
      'Finland',
      'Italy',
      'Spain',
      'Belgium',
      'Austria',
      'Poland',
      'Czechia',
      'Hungary',
      'Portugal',
      'Romania',
      'Bulgaria',
      'Georgia',
    ],
    currency: { code: 'EUR', symbol: '€' },
    primaryApplicationPlatform: 'Uni-Assist (DE) / Campus France / Studielink (NL) / direct',
    educationSystemSummary:
      'The Bologna Process aligns most EU degrees: 3-year bachelor\'s, 2-year master\'s, 3-4 year PhDs. Public universities in most German states charge no tuition (semester fees apply; exceptions include Baden-Württemberg and specific non-EU fee schedules), whereas Nordic countries charge tuition to non-EU/EEA students. English-taught programs are widely available at the master\'s level and expanding at the bachelor\'s level. Erasmus+ supports exchange across Europe.',
    keyExamSlugs: ['ielts', 'toefl', 'testas', 'testdaf', 'tolc', 'cent-s', 'cils', 'celi', 'dele', 'siele', 'gre', 'gmat', 'duolingo-english-test'],
    popularQueries: [
      'free-tuition-universities-europe',
      'english-taught-bachelors-germany',
      'studienkolleg-do-i-need-it',
      'blocked-account-germany',
      'scholarships-eu-students',
      'apply-to-eth-zurich-international',
    ],
    intakes: ['Winter (Sep/Oct)', 'Summer (Mar/Apr) — varies'],
    averageTuitionRangeUsd: { undergrad: [0, 25000], grad: [0, 30000] },
    visaName: 'National Student Visa (Schengen long-stay)',
    worksWhileStudying: 'Typically 20 hrs/week or up to 140 full (280 half) days per year — varies by country; verify on the official source. Post-study work visas: Germany 18 months, Netherlands 1 year, France 1-2 years.',
    sources: [
      { label: 'EU Immigration Portal — European Commission', url: 'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en' },
      { label: 'European Education Area — European Commission', url: 'https://education.ec.europa.eu/' },
    ],
  },
  {
    slug: 'australia-nz',
    displayName: 'Australia & New Zealand',
    proseName: 'Australia & New Zealand',
    shortName: 'Australia & NZ',
    flag: '🇦🇺',
    countries: ['Australia', 'New Zealand'],
    currency: { code: 'AUD', symbol: 'A$' },
    primaryApplicationPlatform: 'Direct via university / UAC (NSW) / VTAC (VIC)',
    educationSystemSummary:
      'Three- or four-year bachelor\'s (honours adds one year), one- or two-year master\'s by coursework or research, three-to-four-year PhDs. Australia\'s Group of Eight (Go8) leads research output. International students apply directly to most universities; New South Wales uses UAC for undergraduate.',
    keyExamSlugs: ['ucat-anz', 'gamsat', 'isat', 'stat', 'lantite', 'amc-mcq', 'ielts', 'toefl', 'pte-academic', 'gre', 'gmat'],
    popularQueries: [
      'australia-student-visa-financial-requirements',
      'temporary-graduate-visa-485',
      'new-zealand-post-study-work',
      'best-universities-australia-engineering',
    ],
    intakes: ['Semester 1 (Feb/Mar)', 'Semester 2 (Jul/Aug)'],
    averageTuitionRangeUsd: { undergrad: [20000, 45000], grad: [22000, 50000] },
    visaName: 'Subclass 500 (AU) / Fee-Paying Student Visa (NZ)',
    worksWhileStudying: 'Australia: 48 hrs per fortnight during term. Post-study work visa 2-6 years depending on degree.',
    sources: [
      { label: 'Department of Home Affairs — Student visa (subclass 500)', url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500' },
      { label: 'Immigration New Zealand — study visas', url: 'https://www.immigration.govt.nz/study/study-visas/' },
    ],
  },
  {
    slug: 'russia',
    displayName: 'Russia & CIS',
    proseName: 'Russia & the CIS',
    shortName: 'Russia & CIS',
    flag: '🇷🇺',
    countries: ['Russia', 'Kazakhstan', 'Uzbekistan', 'Armenia', 'Kyrgyzstan'],
    currency: { code: 'RUB', symbol: '₽' },
    // NOT russia.study — that is a private consultancy (UniBase), not an official
    // portal, and the site's own guide corpus was corrected off it. The official
    // route is the Rossotrudnichestvo state-admission portal; named generically
    // here so no commercial brand is presented as the official platform.
    primaryApplicationPlatform: 'Direct via university / official government admission portal',
    educationSystemSummary:
      'Four-year bachelor\'s, two-year master\'s, three-to-four-year aspirantura (PhD-equivalent). Specialist degrees (5-6 years, integrated) are common in medicine and engineering. The Russian government offers quota scholarships and the Open Doors competition for international students. English-medium programs are offered at research universities including HSE, MIPT, ITMO, and Skoltech.',
    keyExamSlugs: ['torfl', 'unt-kazakhstan', 'ielts', 'toefl'],
    popularQueries: [
      'how-to-study-in-russia-complete-guide',
      'mbbs-in-russia-for-indian-students',
      'mbbs-abroad-eligibility-neet-and-nmc-rules',
      'russian-government-scholarship-and-open-doors',
      'russia-student-visa-guide',
      'english-taught-programs-in-russia',
    ],
    intakes: ['September'],
    averageTuitionRangeUsd: { undergrad: [3000, 12000], grad: [3500, 14000] },
    visaName: 'Russian Student Visa (type O)',
    worksWhileStudying: 'Full-time students at state-accredited universities may work without a separate work permit; verify current rules on the official source.',
    sources: [
      { label: 'Official Russian Government admission portal', url: 'https://education-in-russia.com/' },
      { label: 'Government of Kazakhstan', url: 'https://www.gov.kz/' },
    ],
  },
  {
    slug: 'middle-east',
    displayName: 'Middle East',
    proseName: 'the Middle East',
    shortName: 'Middle East',
    flag: '🇦🇪',
    countries: ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Oman', 'Bahrain', 'Kuwait'],
    currency: { code: 'USD', symbol: '$' },
    primaryApplicationPlatform: 'Direct via university',
    educationSystemSummary:
      'A growing destination with American-style universities (NYU Abu Dhabi, AUS, AUD), branch campuses (Texas A&M Qatar, Carnegie Mellon Qatar), and research institutions (KAUST, Khalifa, Technion). Most programs are taught in English, and merit- or need-based scholarships are offered at several institutions. Hub cities Dubai, Abu Dhabi, and Doha host international campuses.',
    keyExamSlugs: ['emsat', 'pet-israel', 'sat', 'ielts', 'toefl', 'gre', 'gmat'],
    popularQueries: [
      'how-to-study-in-the-gulf-complete-guide',
      'kaust-fellowship-guide',
      'uae-student-visa-guide',
      'qatar-education-city-universities-guide',
      'scholarships-for-international-students-in-the-uae',
      'are-gulf-universities-tuition-free',
    ],
    intakes: ['Fall (Aug/Sep)', 'Spring (Jan)'],
    averageTuitionRangeUsd: { undergrad: [0, 65000], grad: [0, 60000] },
    visaName: 'Student Residence Visa',
    worksWhileStudying: 'Generally restricted; some universities permit on-campus work.',
    sources: [
      { label: 'UAE Ministry of Higher Education and Scientific Research', url: 'https://www.mohesr.gov.ae/' },
      { label: 'Study in Saudi — Saudi Ministry of Education', url: 'https://www.studyinsaudi.sa/' },
    ],
  },
  {
    slug: 'india',
    displayName: 'India',
    proseName: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    countries: ['India'],
    currency: { code: 'INR', symbol: '₹' },
    primaryApplicationPlatform: 'JoSAA / CSAB (engineering), CAT/CAP (MBA), CLAT consortium (law), NEET counselling (medicine)',
    educationSystemSummary:
      'Centralized entrance exams gate admission to public institutions: JEE (engineering — IITs, NITs, IIITs), NEET (medicine — AIIMS, government colleges), CAT (MBA — IIMs), CLAT (law — NLUs). Bachelor\'s programs run three years (arts/sciences/commerce) or four years (engineering, B.Tech). The IITs, IIMs, AIIMS, NLUs, and IISc are federally funded public institutions, while private universities (Ashoka, Manipal, BITS) admit via their own entrance tests.',
    keyExamSlugs: ['jee-main', 'jee-advanced', 'neet-ug', 'cat', 'clat', 'gate'],
    popularQueries: [
      'how-to-get-into-iit',
      'drop-year-for-jee-neet-worth-it',
      'iit-vs-nit-which-is-better',
      'cat-percentile-vs-marks-explained',
      'mbbs-abroad-from-india-guide',
      'how-to-choose-engineering-college',
    ],
    intakes: ['July/August'],
    averageTuitionRangeUsd: { undergrad: [500, 8000], grad: [600, 12000] },
    visaName: 'N/A (domestic) / Student Visa for international applicants',
    worksWhileStudying: 'On-campus only at most institutions; internships standard in summer.',
    sources: [
      { label: 'Study in India — Ministry of Education', url: 'https://www.studyinindia.gov.in/' },
      { label: 'Indian Visa Online — Government of India', url: 'https://indianvisaonline.gov.in/' },
    ],
  },
  {
    slug: 'east-southeast-asia',
    displayName: 'East & Southeast Asia',
    proseName: 'East & Southeast Asia',
    shortName: 'East & SE Asia',
    flag: '🇯🇵',
    countries: [
      'Japan',
      'Singapore',
      'South Korea',
      'Malaysia',
      'Hong Kong',
      'Taiwan',
      'China',
      'Philippines',
      'Thailand',
    ],
    currency: { code: 'USD', symbol: '$' },
    primaryApplicationPlatform:
      'Direct via each university (no single regional platform; Japan via university portals/JASSO, Hong Kong undergraduate via JUPAS for local students)',
    educationSystemSummary:
      "A study region spanning public and private research universities across Singapore, Japan, Hong Kong, South Korea, Taiwan, mainland China, Malaysia, Thailand, and the Philippines. Bachelor's degrees run three to four years, master's one to two, and PhDs three to five. English-taught programs are widely available in Singapore, Hong Kong, Malaysia, and the Philippines and are expanding in Japan (MEXT/SGU), South Korea, Taiwan, Thailand, and mainland China. Most international applicants apply directly to each university, and government scholarships (Japan MEXT, Korea GKS, Taiwan MOE/ICDF, China CSC, and Singapore awards) cover major study tracks. Malaysia hosts branch campuses of UK and Australian universities, while English-medium medical degrees in China and the Philippines draw international applicants (for Indian citizens, eligibility is governed by NEET and NMC rules).",
    keyExamSlugs: ['eju', 'jlpt', 'topik', 'hsk', 'tocfl', 'muet', 'singapore-a-level', 'hkdse', 'nmat-philippines', 'ielts', 'toefl'],
    popularQueries: [
      'how-to-study-in-japan-from-india',
      'mext-scholarship-guide-for-indian-students',
      'how-to-study-in-singapore-from-india',
      'gks-korean-government-scholarship-guide',
      'english-taught-degrees-in-east-and-southeast-asia',
      'mbbs-in-china-and-philippines-for-indian-students',
    ],
    intakes: [
      'Varies by country — Japan: April & Sept/Oct; Singapore & Malaysia: Aug/Sept; South Korea & China: March & Sept',
    ],
    averageTuitionRangeUsd: { undergrad: [3000, 40000], grad: [3000, 45000] },
    visaName: 'Student visa / pass (varies by country)',
    worksWhileStudying:
      'Varies by country — many allow limited part-time work during term (for example Japan up to 28 hrs/week with permission; Singapore restricted); verify current rules on the official source before relying on them.',
    sources: [
      { label: 'Study in Japan — Government of Japan', url: 'https://www.studyinjapan.go.jp/en/' },
      { label: 'Study in Korea — Government of Korea', url: 'https://www.studyinkorea.go.kr/en/main.do' },
      { label: 'Immigration & Checkpoints Authority, Singapore', url: 'https://www.ica.gov.sg/' },
    ],
  },
];

export const getRegionBySlug = (slug: string): Region | undefined =>
  REGIONS.find((r) => r.slug === slug);

export const REGION_SLUGS: RegionSlug[] = REGIONS.map((r) => r.slug);

/** Every region a piece of content can belong to (alias of REGION_SLUGS). */
export const ALL_REGION_SLUGS: readonly RegionSlug[] = REGION_SLUGS;

/**
 * The default study destination. When a visitor has not (yet) chosen one, the
 * whole site is tuned to India — our primary audience — so it always feels
 * tailored from the first paint. Common / cross-region content is filed here too.
 */
export const DEFAULT_REGION: RegionSlug = 'india';

/**
 * Regions in alphabetical order by display name — the canonical order for every
 * user-facing region picker (header dropdown, first-visit modal, region grid,
 * region rail). Sorting lives here so no component re-implements it.
 */
export const REGIONS_ALPHABETICAL: Region[] = [...REGIONS].sort((a, b) =>
  a.displayName.localeCompare(b.displayName),
);

/**
 * Resolve the full set of regions a content unit should DISPLAY under.
 *
 * Content is unique (one canonical page) but can be relevant to several regions
 * (e.g. IELTS is required in the UK, Canada, Australia…). A unit declares a
 * `primary` home region plus an optional `extra` set of additional regions:
 *   - `extra` present  → that explicit set (always including the primary home).
 *   - primary `'global'` (legacy exams) → ALL regions.
 *   - otherwise        → just the primary region.
 * The result is returned in canonical region order.
 */
export function resolveDisplayRegions(
  primary: RegionSlug | 'global',
  extra?: readonly RegionSlug[],
): RegionSlug[] {
  if (extra && extra.length > 0) {
    const set = new Set<RegionSlug>(extra);
    if (primary !== 'global') set.add(primary);
    return REGION_SLUGS.filter((s) => set.has(s));
  }
  if (primary === 'global') return [...REGION_SLUGS];
  return [primary];
}

/** True if `selected` is one of the regions the unit displays under. */
export function matchesRegion(
  selected: RegionSlug,
  primary: RegionSlug | 'global',
  extra?: readonly RegionSlug[],
): boolean {
  return resolveDisplayRegions(primary, extra).includes(selected);
}

/**
 * Destinations we target most heavily. Retained for any priority-ordered
 * surface; user-facing pickers use REGIONS_ALPHABETICAL instead.
 */
export const PRIMARY_REGION_SLUGS: RegionSlug[] = [
  'india',
  'usa',
  'uk-ireland',
  'canada',
  'australia-nz',
  'europe',
  'east-southeast-asia',
];

/** Short, second-person tagline used across the personalised UI. */
export const REGION_TAGLINES: Record<RegionSlug, string> = {
  india: 'IITs, NITs, IIMs, AIIMS & NLUs — cracked exam by exam.',
  usa: 'Common App, the SAT, and need-blind aid — decoded.',
  canada: 'Study permits, co-op terms, and a 3-year work runway.',
  'uk-ireland': 'UCAS, A-Levels, and UK & Irish post-study routes.',
  europe: 'Low-fee, English-taught degrees across the Bologna zone.',
  'australia-nz': 'Go8 universities and generous post-study work visas.',
  russia: 'Affordable English-medium degrees and the Open Doors quota.',
  'middle-east': 'American-style campuses and big merit scholarships.',
  'east-southeast-asia': 'NUS, Tokyo, KAIST & HKU — English-taught degrees and big government scholarships.',
};
