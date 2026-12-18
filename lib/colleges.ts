import type { RegionSlug } from './regions';
import {
  deriveSpecializations,
  type CollegeCategory,
  type CollegeControl,
  type CollegeSystem,
  type Specialization,
} from './college-taxonomy';
import { USA_BATCH } from './colleges/batches/usa';
import { INDIA_BATCH } from './colleges/batches/india';
import { INDIA_STATE_COVERAGE_BATCH } from './colleges/batches/india-state-coverage';
import { INDIA_INI_WAVE2_BATCH } from './colleges/batches/india-ini-wave2';
import { INDIA_AIIMS_NLU_STATES_WAVE2_BATCH } from './colleges/batches/india-aiims-nlu-states-wave2';
import { AUSTRALIA_NZ_BATCH } from './colleges/batches/australia-nz';
import { ANZ_EXPANSION_BATCH } from './colleges/batches/anz-expansion';
import { UK_IRELAND_BATCH } from './colleges/batches/uk-ireland';
import { EUROPE_BATCH } from './colleges/batches/europe';
import { EUROPE_PLACES_BATCH } from './colleges/batches/europe-places';
import { EUROPE_METRO_EXPANSION_BATCH } from './colleges/batches/europe-metro-expansion';
import { EAST_SOUTHEAST_ASIA_BATCH } from './colleges/batches/east-southeast-asia';
import { ASIA_METRO_EXPANSION_BATCH } from './colleges/batches/asia-metro-expansion';
import { CANADA_BATCH } from './colleges/batches/canada';
import { MIDDLE_EAST_BATCH } from './colleges/batches/middle-east';
import { RUSSIA_BATCH } from './colleges/batches/russia';
import { WAVE7C_CITY_HUBS_BATCH } from './colleges/batches/wave7c-city-hubs';
import { WAVE8C_UNBACKED_AND_HUBS_BATCH } from './colleges/batches/wave8c-unbacked-and-hubs';
import { WAVE9C_CITY_HUBS_BATCH } from './colleges/batches/wave9c-city-hubs';
import { WAVE10C_CITY_HUBS_BATCH } from './colleges/batches/wave10c-city-hubs';
import { WAVE11C_CITY_HUBS_BATCH } from './colleges/batches/wave11c-city-hubs';
import { WAVE12C_CITY_HUBS_BATCH } from './colleges/batches/wave12c-city-hubs';
import { WAVE13B_CITY_HUBS_BATCH } from './colleges/batches/wave13b-city-hubs';
import { WAVE14B_CITY_HUBS_BATCH } from './colleges/batches/wave14b-city-hubs';
import { WAVE15B_CITY_HUBS_BATCH } from './colleges/batches/wave15b-city-hubs';
import { WAVE16B_CITY_HUBS_BATCH } from './colleges/batches/wave16b-city-hubs';
import { WAVE17B_CITY_HUBS_BATCH } from './colleges/batches/wave17b-city-hubs';
import { WAVE18B_CITY_HUBS_BATCH } from './colleges/batches/wave18b-city-hubs';
import { WAVE19B_CITY_HUBS_BATCH } from './colleges/batches/wave19b-city-hubs';
import { WAVE20B_CITY_HUBS_BATCH } from './colleges/batches/wave20b-city-hubs';
import { WAVE21B_CITY_HUBS_BATCH } from './colleges/batches/wave21b-city-hubs';
import { WAVE22B_CITY_HUBS_BATCH } from './colleges/batches/wave22b-city-hubs';
import { WAVE23B_CITY_HUBS_BATCH } from './colleges/batches/wave23b-city-hubs';
import { WAVE24B_CITY_HUBS_BATCH } from './colleges/batches/wave24b-city-hubs';
import { WAVE25B_CITY_HUBS_BATCH } from './colleges/batches/wave25b-city-hubs';
import { WAVE26B_CITY_HUBS_BATCH } from './colleges/batches/wave26b-city-hubs';
import { WAVE27B_CITY_HUBS_BATCH } from './colleges/batches/wave27b-city-hubs';
import { WAVE28B_CITY_HUBS_BATCH } from './colleges/batches/wave28b-city-hubs';
import { WAVE29B_CITY_HUBS_BATCH } from './colleges/batches/wave29b-city-hubs';
import { WAVE30B_CITY_HUBS_BATCH } from './colleges/batches/wave30b-city-hubs';
import { WAVE31B_CITY_HUBS_BATCH } from './colleges/batches/wave31b-city-hubs';
import { WAVE32B_CITY_HUBS_BATCH } from './colleges/batches/wave32b-city-hubs';
import { WAVE33B_CITY_HUBS_BATCH } from './colleges/batches/wave33b-city-hubs';
import { WAVE34B_CITY_HUBS_BATCH } from './colleges/batches/wave34b-city-hubs';
import { WAVE35B_CITY_HUBS_BATCH } from './colleges/batches/wave35b-city-hubs';
import { WAVE36B_CITY_HUBS_BATCH } from './colleges/batches/wave36b-city-hubs';
import { WAVE37B_CITY_HUBS_BATCH } from './colleges/batches/wave37b-city-hubs';
import { WAVE38B_CITY_HUBS_BATCH } from './colleges/batches/wave38b-city-hubs';
import { applyWave4BExamEnrichments } from './colleges/batches/wave4b-exam-enrichment';
import { applyWave5CExamEnrichments } from './colleges/batches/wave5c-exam-enrichment';
import { applyWave6AExamNormalization } from './colleges/batches/wave6a-exam-normalization';
import { applyWave11CExamEnrichment } from './colleges/batches/wave11c-exam-enrichment';
import { applyWave13CExamEnrichment } from './colleges/batches/wave13c-exam-enrichment';
import { applyWave14CExamEnrichment } from './colleges/batches/wave14c-exam-enrichment';
import { applyWave15CExamEnrichment } from './colleges/batches/wave15c-exam-enrichment';
import { applyWave16CExamEnrichment } from './colleges/batches/wave16c-exam-enrichment';
import { applyWave17CExamEnrichment } from './colleges/batches/wave17c-exam-enrichment';

export type {
  CollegeCategory,
  CollegeControl,
  CollegeSystem,
  Specialization,
} from './college-taxonomy';

export type CollegeType =
  | 'research-university'
  | 'liberal-arts'
  | 'institute-of-technology'
  | 'business-school'
  | 'medical-school'
  | 'law-school'
  | 'public-university'
  | 'private-university'
  | 'community-college'
  | 'iit'
  | 'nit'
  | 'iim'
  | 'aiims'
  | 'nlu'
  | 'iisc';

export type CollegeCountry =
  | 'usa'
  | 'canada'
  | 'uk'
  | 'ireland'
  | 'germany'
  | 'france'
  | 'netherlands'
  | 'switzerland'
  | 'sweden'
  | 'denmark'
  | 'norway'
  | 'finland'
  | 'austria'
  | 'poland'
  | 'italy'
  | 'spain'
  | 'belgium'
  | 'czechia'
  | 'hungary'
  | 'portugal'
  | 'romania'
  | 'bulgaria'
  | 'georgia'
  | 'australia'
  | 'new-zealand'
  | 'russia'
  | 'kazakhstan'
  | 'kyrgyzstan'
  | 'uzbekistan'
  | 'armenia'
  | 'uae'
  | 'qatar'
  | 'saudi-arabia'
  | 'oman'
  | 'bahrain'
  | 'kuwait'
  | 'jordan'
  | 'israel'
  | 'singapore'
  | 'hong-kong'
  | 'japan'
  | 'south-korea'
  | 'malaysia'
  | 'taiwan'
  | 'china'
  | 'philippines'
  | 'thailand'
  | 'india';

export type ProgramLevel = 'associate' | 'bachelors' | 'masters' | 'phd' | 'research-doctorate' | 'professional';

/** Human label + ISO 3166-1 alpha-2 code for each country a college can sit in. */
export const COLLEGE_COUNTRY_INFO: Record<CollegeCountry, { label: string; iso: string }> = {
  usa: { label: 'USA', iso: 'US' },
  canada: { label: 'Canada', iso: 'CA' },
  uk: { label: 'UK', iso: 'GB' },
  ireland: { label: 'Ireland', iso: 'IE' },
  germany: { label: 'Germany', iso: 'DE' },
  france: { label: 'France', iso: 'FR' },
  netherlands: { label: 'Netherlands', iso: 'NL' },
  switzerland: { label: 'Switzerland', iso: 'CH' },
  sweden: { label: 'Sweden', iso: 'SE' },
  denmark: { label: 'Denmark', iso: 'DK' },
  norway: { label: 'Norway', iso: 'NO' },
  finland: { label: 'Finland', iso: 'FI' },
  austria: { label: 'Austria', iso: 'AT' },
  poland: { label: 'Poland', iso: 'PL' },
  italy: { label: 'Italy', iso: 'IT' },
  spain: { label: 'Spain', iso: 'ES' },
  belgium: { label: 'Belgium', iso: 'BE' },
  czechia: { label: 'Czechia', iso: 'CZ' },
  hungary: { label: 'Hungary', iso: 'HU' },
  portugal: { label: 'Portugal', iso: 'PT' },
  romania: { label: 'Romania', iso: 'RO' },
  bulgaria: { label: 'Bulgaria', iso: 'BG' },
  georgia: { label: 'Georgia', iso: 'GE' },
  australia: { label: 'Australia', iso: 'AU' },
  'new-zealand': { label: 'New Zealand', iso: 'NZ' },
  russia: { label: 'Russia', iso: 'RU' },
  kazakhstan: { label: 'Kazakhstan', iso: 'KZ' },
  kyrgyzstan: { label: 'Kyrgyzstan', iso: 'KG' },
  uzbekistan: { label: 'Uzbekistan', iso: 'UZ' },
  armenia: { label: 'Armenia', iso: 'AM' },
  uae: { label: 'UAE', iso: 'AE' },
  qatar: { label: 'Qatar', iso: 'QA' },
  'saudi-arabia': { label: 'Saudi Arabia', iso: 'SA' },
  oman: { label: 'Oman', iso: 'OM' },
  bahrain: { label: 'Bahrain', iso: 'BH' },
  kuwait: { label: 'Kuwait', iso: 'KW' },
  jordan: { label: 'Jordan', iso: 'JO' },
  israel: { label: 'Israel', iso: 'IL' },
  singapore: { label: 'Singapore', iso: 'SG' },
  'hong-kong': { label: 'Hong Kong', iso: 'HK' },
  japan: { label: 'Japan', iso: 'JP' },
  'south-korea': { label: 'South Korea', iso: 'KR' },
  malaysia: { label: 'Malaysia', iso: 'MY' },
  taiwan: { label: 'Taiwan', iso: 'TW' },
  china: { label: 'China', iso: 'CN' },
  philippines: { label: 'Philippines', iso: 'PH' },
  thailand: { label: 'Thailand', iso: 'TH' },
  india: { label: 'India', iso: 'IN' },
};

export interface CollegeOrganisationUnit {
  /** Official name, as the university’s site prints it. Not a translation we invented. */
  name: string;
  specialization: Specialization;
  /** Specific faculty/school page, or the organisation page that lists this unit. https. */
  sourceUrl: string;
  /** Optional ISO date when this unit page was read if different from sources[]. */
  readOn?: string;
}

/** Home student of this destination, or a student arriving from any other country. */
export type CollegeApplicantStatus = 'domestic' | 'international';

/** Set only when the official site uses a different page for that degree level. */
export type CollegeApplyLevel = 'undergraduate' | 'postgraduate' | 'all';

export interface CollegeApplyLine {
  audience: CollegeApplicantStatus;
  level?: CollegeApplyLevel;
  text: string;
  sourceUrl: string;
  readOn?: string;
}

export interface CollegeSource {
  url: string;
  /** What this page is: "About", "Faculties", "Undergraduate admission". */
  label: string;
  /** ISO date that page was read. */
  readOn: string;
  /** Surface this source alongside the relevant profile content. */
  section?: 'admission-tests' | 'admission-planning';
}

export interface College {
  id: string;
  slug: string;
  nameEn: string;
  type: CollegeType;
  /** Primary home region (where the institution physically sits). */
  region: RegionSlug;
  /**
   * Extra regions this unit is ALSO relevant to, beyond `region`. Universities
   * usually sit in one place, so this is rarely needed; when present, the unit
   * also surfaces under every listed region. See `resolveDisplayRegions()`.
   */
  regions?: RegionSlug[];
  country: CollegeCountry;
  /** Campus locality used in the directory and other student-facing locations. */
  city: string;
  /** Official mailing locality when it differs from the campus locality. */
  postalCity?: string;
  state?: string;
  /** Omit when the profile does not cite an institutional founding milestone. */
  established?: number;
  /** Use when the source identifies the founding date as the date of a charter. */
  establishmentLabel?: 'Chartered';
  /**
   * QS, THE, or NIRF only. A band (for example 801–1000) is not a number and
   * stays out of this field. `qsYear` / `theYear` and the tied flags are set
   * only when that edition was read on the publisher’s own page.
   */
  ranking?: {
    nirf?: number;
    qs?: number;
    the?: number;
    qsYear?: number;
    theYear?: number;
    qsTied?: boolean;
    theTied?: boolean;
  };
  admissionExams: string[];
  applicationPlatform?: string;
  programLevels: ProgramLevel[];
  /** Omit when this profile has no verified instruction-language detail. */
  englishTaught?: boolean;
  websiteUrl?: string;
  descriptionEn: string;
  courses: string[];
  /**
   * Day the facts in this profile were read on the university’s own pages.
   * Profiles without it keep the site review date. Never a fee, a rank, or a
   * deadline that was not on those pages.
   */
  lastVerified?: string;
  category?: CollegeCategory;
  /** Official institution type when the directory category is broader. */
  institutionLabel?: 'public polytechnic university' | 'private career college';
  system?: CollegeSystem;
  /** Only for institute / liberal-arts / specialist. See taxonomy notes. */
  control?: CollegeControl;
  /**
   * Official academic units. The only input to specializations.
   * Omit the whole array rather than store an empty one.
   */
  organisation?: CollegeOrganisationUnit[];
  /**
   * Derived at the module boundary by deriveSpecializations().
   * Authors do not hand-maintain a second list.
   * Absent on legacy records. Never computed from `courses`.
   */
  specializations?: Specialization[];
  /**
   * One sourced clause when instruction is not "all English" or "not English".
   * Omit rather than reuse descriptionEn.
   */
  instructionNote?: { text: string; sourceUrl: string; readOn?: string };
  /**
   * Undergraduate and postgraduate routes, each one short line, only when
   * the admissions page states them. No dates here.
   */
  applyLines?: CollegeApplyLine[];
  sources?: CollegeSource[];
  /** Same meaning as Guide.contentUpdated / EntranceExam.contentUpdated. */
  contentUpdated?: string;
}

export function withDerived(c: College): College {
  if (!c.organisation?.length) return c;
  return { ...c, specializations: deriveSpecializations(c.organisation) };
}

export function collegeModified(c: Pick<College, 'lastVerified' | 'contentUpdated'>): string | undefined {
  if (c.contentUpdated && c.lastVerified && c.contentUpdated > c.lastVerified) {
    return c.contentUpdated;
  }
  return c.lastVerified;
}

const LEGACY_COLLEGES: College[] = [
/* ==EASTASIA_COLLEGES_START== */
  {
    id: 'ntu-sg',
    slug: 'nanyang-technological-university',
    nameEn: 'Nanyang Technological University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'singapore',
    city: 'Singapore',
    established: 1991,
    admissionExams: ['Singapore-Cambridge GCE A-Level / Polytechnic Diploma / IB / SAT / ACT', 'UCAT (Medicine)', 'TOEFL / IELTS', 'GRE / GMAT (selected graduate programmes)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.ntu.edu.sg',
    descriptionEn:
      'Nanyang Technological University is a public research university in Singapore, established in 1991.',
    courses: [],
    organisation: [
      {
        name: 'College of Business (Nanyang Business School)',
        specialization: 'business',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'College of Computing and Data Science',
        specialization: 'computing',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'College of Engineering (Chemical, Civil & Environmental, Electrical & Electronic, Mechanical & Aerospace, Materials Science)',
        specialization: 'engineering',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'College of Humanities, Arts and Social Sciences (Art, Design & Media; Humanities; Social Sciences; Wee Kim Wee School of Communication and Information)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'Wee Kim Wee School of Communication and Information',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'Lee Kong Chian School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'College of Science (Biological Sciences, Physical and Mathematical Sciences, Asian School of the Environment)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'National Institute of Education (NIE)',
        specialization: 'education',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
      {
        name: 'S. Rajaratnam School of International Studies (RSIS)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ntu.edu.sg/about-us/history',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Singapore Citizens and Permanent Residents apply online for undergraduate programmes at NTU Singapore with Singapore-Cambridge GCE A-Levels, a local polytechnic diploma, NUS High School Diploma or IB Diploma.',
        sourceUrl: 'https://www.ntu.edu.sg/admissions',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly online through NTU Singapore’s undergraduate and graduate admissions portals using recognised international school-leaving or university qualifications and English proficiency scores.',
        sourceUrl: 'https://www.ntu.edu.sg/admissions/undergraduate/admission-guide/international-qualifications',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.ntu.edu.sg/about-us/history',
        label: 'Our History and Colleges — Nanyang Technological University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.ntu.edu.sg/education',
        label: 'Education at NTU — Nanyang Technological University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.ntu.edu.sg/admissions',
        label: 'Admissions — Nanyang Technological University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.ntu.edu.sg/admissions/undergraduate/admission-guide/international-qualifications',
        label: 'Undergraduate Admissions: International Qualifications — Nanyang Technological University',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {"id":"nus","slug":"national-university-of-singapore","nameEn":"National University of Singapore","type":"research-university","region":"east-southeast-asia","country":"singapore","city":"Singapore","established":1905,"admissionExams":["SAT / ACT","A-Levels / IB Diploma (or equivalent national qualification)","TOEFL / IELTS (English proficiency)"],"applicationPlatform":"Direct via university (NUS online application portal)","programLevels":["bachelors","masters","phd"],"englishTaught":true,"websiteUrl":"https://www.nus.edu.sg","descriptionEn":"The National University of Singapore (NUS) is a comprehensive public research university in Singapore, with institutional origins tracing back to a medical school founded in 1905. It offers a broad range of undergraduate, graduate and doctoral programmes across disciplines such as engineering, computing, medicine, business, law and the sciences, with English as the medium of instruction. Its main campus is at Kent Ridge in Singapore.","courses":["Computer Science & Computing","Engineering","Medicine","Business Administration","Law","Life Sciences"]},
  {
    id: 'kyoto-u',
    slug: 'kyoto-university',
    nameEn: 'Kyoto University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kyoto',
    established: 1897,
    admissionExams: ['Common Test for University Admissions + Kyoto University exam', 'EJU (Japanese-taught international undergraduate)', 'SAT / ACT / IB / A-Levels + TOEFL / IELTS (Kyoto iUP and English-taught Civil Engineering)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.kyoto-u.ac.jp/en',
    descriptionEn:
      'Kyoto University is a public research university in Kyoto, Japan, established in 1897.',
    courses: [],
    organisation: [
      {
        name: 'Undergraduate Faculties and Graduate Schools (Integrated Human Studies, Letters, Education, Law, Economics, Science, Medicine, Pharmaceutical Sciences, Engineering, Agriculture)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/undergraduate-degree-programs',
      },
      {
        name: 'Faculty of Engineering and Undergraduate International Course Program of Civil Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/undergraduate-degree-programs',
      },
      {
        name: 'Kyoto University International Undergraduate Program (Kyoto iUP)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/english-taught-degree-programs',
      },
      {
        name: 'English-Taught Master’s, Doctoral and Professional Degree Programs',
        specialization: 'engineering',
        sourceUrl: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/english-taught-degree-programs',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants apply for Kyoto University’s 10 undergraduate faculties through Japan’s national Common Test and second-stage Kyoto University examinations, and directly to each graduate school.',
        sourceUrl: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/undergraduate-degree-programs',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply for the Kyoto iUP bilingual pathway, the English-taught Civil Engineering undergraduate programme, EJU-based Japanese-taught faculties or English-taught graduate degree programmes (with AAO screening where required).',
        sourceUrl: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/english-taught-degree-programs',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.kyoto-u.ac.jp/en/about/history',
        label: 'History (Founded in 1897) — Kyoto University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/undergraduate-degree-programs',
        label: 'Undergraduate Degree Programs — Kyoto University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/english-taught-degree-programs',
        label: 'English-Taught Degree Programs — Kyoto University',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'osaka-u',
    slug: 'osaka-university',
    nameEn: 'Osaka University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Osaka',
    established: 1931,
    admissionExams: ['Common Test for University Admissions (Japanese-taught)', 'EJU (International Japanese-taught undergraduate)', 'SAT / ACT / IB / A-Levels + TOEFL / IELTS (English-taught degree programmes)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.osaka-u.ac.jp/en',
    descriptionEn:
      'Osaka University is a public research university in Osaka, Japan, established in 1931.',
    courses: [],
    organisation: [
      {
        name: 'Undergraduate Schools (Letters, Human Sciences, Foreign Studies, Law, Economics, Science, Medicine, Dentistry, Pharmaceutical Sciences, Engineering, Engineering Science)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.osaka-u.ac.jp/en/schools',
      },
      {
        name: 'Graduate Schools (Humanities, Human Sciences, Law and Politics, Economics, Science, Medicine, Dentistry, Pharmaceutical Sciences, Engineering, Engineering Science, Information Science and Technology, Frontier Biosciences)',
        specialization: 'engineering',
        sourceUrl: 'https://www.osaka-u.ac.jp/en/schools',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants apply for Osaka University’s 11 undergraduate schools through Japan’s Common Test and university entrance examinations, and directly to each graduate school.',
        sourceUrl: 'https://www.osaka-u.ac.jp/en/admissions',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly to Osaka University for English-taught undergraduate (Human Sciences and Chemistry-Biology Combined Major) and graduate programmes or EJU-based Japanese-taught degree programmes.',
        sourceUrl: 'https://www.osaka-u.ac.jp/en/admissions',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.osaka-u.ac.jp/en/guide/about/history.html',
        label: 'History of The University of Osaka (Founded in 1931) — Osaka University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.osaka-u.ac.jp/en/schools',
        label: 'Schools & Centers — Osaka University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.osaka-u.ac.jp/en/admissions',
        label: 'Study at UOsaka (Admissions) — Osaka University',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'u-tokyo',
    slug: 'university-of-tokyo',
    nameEn: 'The University of Tokyo',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Tokyo',
    established: 1877,
    admissionExams: ['Common Test for University Admissions + UTokyo second-stage exam', 'EJU (Special Selection for International Applicants)', 'SAT / ACT / IB / A-Levels + TOEFL / IELTS (PEAK and GSC English-medium undergraduate)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.u-tokyo.ac.jp/en/',
    descriptionEn:
      'The University of Tokyo is a public research university in Tokyo, Japan, established in 1877.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'Faculty of Medicine and Faculty of Pharmaceutical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'Faculty of Letters',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'Faculty of Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'Faculty of Economics',
        specialization: 'business',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'College of Arts and Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants enter the Junior Division at the College of Arts and Sciences through Japan’s Common Test and UTokyo’s second-stage entrance examinations, and apply directly to each of the 15 graduate schools.',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online for English-medium undergraduate programmes (PEAK at Komaba and the Global Science Course transfer track), Japanese-medium undergraduate special selection or English- and Japanese-medium graduate school programmes.',
        sourceUrl: 'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.u-tokyo.ac.jp/en/about/about.html',
        label: 'About UTokyo (Established in 1877) — The University of Tokyo',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.u-tokyo.ac.jp/en/academics/faculties.html',
        label: 'Faculties — The University of Tokyo',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.u-tokyo.ac.jp/en/academics/graduate_schools.html',
        label: 'Graduate Schools — The University of Tokyo',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.u-tokyo.ac.jp/en/prospective-students/undergraduate_english.html',
        label: 'Undergraduate Programs in English (PEAK and GSC) — The University of Tokyo',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {"id":"smu","slug":"singapore-management-university","nameEn":"Singapore Management University","type":"research-university","region":"east-southeast-asia","country":"singapore","city":"Singapore","established":2000,"admissionExams":["High-school qualification (Singapore-Cambridge A-Levels / IB Diploma / SAT / recognised national qualifications)","English proficiency (TOEFL / IELTS) where required"],"applicationPlatform":"Direct via university (admissions.smu.edu.sg)","programLevels":["bachelors","masters","phd"],"englishTaught":true,"websiteUrl":"https://www.smu.edu.sg","descriptionEn":"Singapore Management University (SMU), established in 2000, is a publicly funded university in central Singapore with seminar-style teaching and a focus on business, economics, law, computing and the social sciences. It is organised into specialist schools and colleges and describes itself as a research-intensive institution addressing Asian issues of global relevance. Programmes are taught in English, and international applicants apply directly through the university's admissions portals.","courses":["Business Management","Accountancy","Economics","Law","Computing and Information Systems","Social Sciences"]},
  {
    id: 'hku',
    slug: 'university-of-hong-kong',
    nameEn: 'The University of Hong Kong',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'hong-kong',
    city: 'Hong Kong',
    established: 1911,
    admissionExams: ['HKDSE (JUPAS)', 'A-Levels / IB / SAT / ACT / Gaokao (Non-JUPAS / International)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.hku.hk',
    descriptionEn:
      'The University of Hong Kong is a public research university in Hong Kong, established in 1911.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'Faculty of Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'HKU Business School (Faculty of Business and Economics)',
        specialization: 'business',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'Faculty of Dentistry and Li Ka Shing Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'Faculty of Engineering and School of Computing and Data Science',
        specialization: 'engineering',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://admissions.hku.hk/our-faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Local Hong Kong secondary school students taking the HKDSE apply for undergraduate admission to HKU through JUPAS, while local students taking international qualifications apply via the Non-JUPAS Admissions Scheme.',
        sourceUrl: 'https://admissions.hku.hk/apply/overview',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-local and international applicants apply directly online through the HKU Admissions Office portal for undergraduate programmes and through the Graduate School or faculty portals for taught and research postgraduate degrees.',
        sourceUrl: 'https://admissions.hku.hk/apply/international-qualifications',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.hku.hk/en/about-hku/history',
        label: 'History (Established in 1911) — The University of Hong Kong',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.hku.hk/our-faculties',
        label: 'Our Faculties — The University of Hong Kong',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.hku.hk/apply/overview',
        label: 'Apply Overview — The University of Hong Kong',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.hku.hk/apply/international-qualifications',
        label: 'International Qualifications — The University of Hong Kong',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'snu',
    slug: 'seoul-national-university',
    nameEn: 'Seoul National University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Seoul',
    established: 1946,
    admissionExams: ['CSAT / Suneung or Early Admission (Domestic)', 'TOPIK (Korean proficiency)', 'TOEFL / IELTS / TEPS (English proficiency)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://en.snu.ac.kr',
    descriptionEn:
      'Seoul National University is a public research university in Seoul, South Korea, established in 1946.',
    courses: [],
    organisation: [
      {
        name: 'College of Humanities and College of Fine Arts and College of Music',
        specialization: 'arts-humanities',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'College of Social Sciences and Graduate School of International Studies and Graduate School of Public Administration',
        specialization: 'social-sciences',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'College of Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'College of Business Administration and Graduate School of Business',
        specialization: 'business',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'College of Engineering and Graduate School of Engineering Practice',
        specialization: 'engineering',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'Graduate School of Data Science and Graduate School of Convergence Science and Technology',
        specialization: 'computing',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'College of Agriculture and Life Sciences and Graduate School of Environmental Studies',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'College of Medicine, College of Nursing, College of Pharmacy, College of Veterinary Medicine, School of Dentistry and Graduate School of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Korean domestic applicants apply for undergraduate admission through SNU’s early (Susi) and CSAT-based regular (Jeongsi) admissions and directly to SNU’s graduate and professional graduate schools.',
        sourceUrl: 'https://en.snu.ac.kr/admission/undergraduate/application',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online for Spring or Fall admission through the SNU Office of Admissions portal for undergraduate and graduate programmes (International Admissions I & II) with TOPIK or TOEFL/IELTS/TEPS scores.',
        sourceUrl: 'https://en.snu.ac.kr/admission/graduate/application',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://en.snu.ac.kr/academics/programs/snucollege',
        label: 'Academics: SNU College and Undergraduate Programs — Seoul National University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://en.snu.ac.kr/admission/undergraduate/application',
        label: 'Undergraduate International Admissions and Colleges — Seoul National University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://en.snu.ac.kr/admission/graduate/application',
        label: 'Graduate International Admissions — Seoul National University',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'um-malaya',
    slug: 'universiti-malaya',
    nameEn: 'Universiti Malaya (University of Malaya)',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Kuala Lumpur',
    established: 1949,
    admissionExams: ['STPM / Matriculation / PASUM + MUET (Domestic)', 'A-Levels / IB / Recognised Pre-University Qualification + IELTS / TOEFL / PTE (International)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.um.edu.my',
    descriptionEn:
      'Universiti Malaya (University of Malaya) is a public research university in Kuala Lumpur, Malaysia, established in 1949.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Built Environment',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Languages and Linguistics and Faculty of Arts and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Medicine, Faculty of Dentistry and Faculty of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Business and Economics',
        specialization: 'business',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Computer Science and Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.um.edu.my/faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Malaysian citizens apply for undergraduate programmes via UPUOnline or UM’s Open Channel (SATU) and apply online via `apply.um.edu.my` for postgraduate programmes.',
        sourceUrl: 'https://study.um.edu.my/how-to-apply',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly online for bachelor’s, master’s and doctoral programmes through the Universiti Malaya application portal (`apply.um.edu.my`).',
        sourceUrl: 'https://study.um.edu.my/how-to-apply',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.um.edu.my/history',
        label: 'Our History — Universiti Malaya',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.um.edu.my/faculties',
        label: 'Faculties — Universiti Malaya',
        readOn: '2026-11-23',
      },
      {
        url: 'https://study.um.edu.my/how-to-apply',
        label: 'How to Apply — Universiti Malaya',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'kaist',
    slug: 'kaist',
    nameEn: 'KAIST (Korea Advanced Institute of Science and Technology)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Daejeon',
    established: 1971,
    admissionExams: ['Korean High School / CSAT tracks (Domestic)', 'SAT / ACT / IB / A-Levels / AP (International Undergraduate)', 'TOEFL / IELTS / TEPS / TOEIC'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.kaist.ac.kr/en/',
    descriptionEn:
      'KAIST (Korea Advanced Institute of Science and Technology) is an institute of technology in Daejeon, South Korea, established in 1971.',
    courses: [],
    organisation: [
      {
        name: 'College of Natural Sciences (Physics, Mathematical Sciences, Chemistry)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
      },
      {
        name: 'College of Life Science and Bioengineering',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
      },
      {
        name: 'College of Engineering (Mechanical, Aerospace, Electrical, Civil & Environmental, Bio & Brain, Industrial Design, Industrial & Systems, Chemical & Biomolecular, Materials Science, Nuclear & Quantum)',
        specialization: 'engineering',
        sourceUrl: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
      },
      {
        name: 'School of Computing and Kim Jaechul Graduate School of AI',
        specialization: 'computing',
        sourceUrl: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
      },
      {
        name: 'College of Business (School of Business and Technology Management)',
        specialization: 'business',
        sourceUrl: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
      },
      {
        name: 'College of Liberal Arts and Convergence Science',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Korean citizens apply for major-undeclared undergraduate admission and graduate degree programmes directly through the KAIST Admissions portal (admission.kaist.ac.kr).',
        sourceUrl: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online directly through KAIST’s International Undergraduate and Graduate Admissions portals (admission.kaist.ac.kr) for Early, Regular or Late/Fall tracks.',
        sourceUrl: 'https://admission.kaist.ac.kr/intl-undergraduate',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.kaist.ac.kr/site/historyen/',
        label: 'KAIST History (Founded in 1971) — KAIST',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.kaist.ac.kr/en/html/admission/0201.html',
        label: 'Admissions Information and Academic Colleges — KAIST',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admission.kaist.ac.kr/intl-undergraduate',
        label: 'International Undergraduate Admissions — KAIST',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'hkust',
    slug: 'hong-kong-university-of-science-and-technology',
    nameEn: 'The Hong Kong University of Science and Technology',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'hong-kong',
    city: 'Hong Kong',
    established: 1991,
    admissionExams: ['HKDSE (JUPAS)', 'A-Levels / IB / SAT / ACT / AP / Gaokao (International / Non-JUPAS)', 'IELTS / TOEFL', 'GRE / GMAT (selected postgraduate programmes)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://hkust.edu.hk',
    descriptionEn:
      'The Hong Kong University of Science and Technology is a public research university in Hong Kong, established in 1991.',
    courses: [],
    organisation: [
      {
        name: 'School of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://hkust.edu.hk/academics',
      },
      {
        name: 'School of Engineering (incl. Computer Science and Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://hkust.edu.hk/academics',
      },
      {
        name: 'Department of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://hkust.edu.hk/academics',
      },
      {
        name: 'School of Business and Management (HKUST Business School)',
        specialization: 'business',
        sourceUrl: 'https://hkust.edu.hk/academics',
      },
      {
        name: 'School of Humanities and Social Science',
        specialization: 'social-sciences',
        sourceUrl: 'https://hkust.edu.hk/academics',
      },
      {
        name: 'School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://hkust.edu.hk/academics',
      },
      {
        name: 'Academy of Interdisciplinary Studies',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://hkust.edu.hk/academics',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Local Hong Kong applicants taking the HKDSE apply for undergraduate admission via JUPAS, while local non-JUPAS applicants apply directly through HKUST’s online application system.',
        sourceUrl: 'https://join.hkust.edu.hk/admissions/international-qualifications',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly online through the HKUST Undergraduate Admissions portal (`join.hkust.edu.hk`) or the Fok Ying Tung Graduate School online admissions system.',
        sourceUrl: 'https://join.hkust.edu.hk/admissions/international-qualifications',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://hkust.edu.hk/about/milestones',
        label: 'Milestones (Established in 1991) — The Hong Kong University of Science and Technology',
        readOn: '2026-11-23',
      },
      {
        url: 'https://hkust.edu.hk/academics',
        label: 'Academics and Schools — The Hong Kong University of Science and Technology',
        readOn: '2026-11-23',
      },
      {
        url: 'https://join.hkust.edu.hk/admissions/international-qualifications',
        label: 'Undergraduate Admissions: International Qualifications — HKUST',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'ntu-tw',
    slug: 'national-taiwan-university',
    nameEn: 'National Taiwan University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Taipei',
    established: 1928,
    admissionExams: ['GSAT / AST (Domestic Taiwan)', 'TOCFL (Chinese-taught international)', 'TOEFL / IELTS (English-taught international)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ntu.edu.tw/english/',
    descriptionEn:
      'National Taiwan University is a public research university in Taipei, Taiwan, established in 1928.',
    courses: [],
    organisation: [
      {
        name: 'College of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Science and College of Life Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Social Sciences and School of Political Science and Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Medicine and College of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Engineering and Graduate School of Advanced Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Bio-Resources & Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Management',
        specialization: 'business',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Electrical Engineering & Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
      {
        name: 'College of Design and Innovation (D-School)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic Taiwan applicants apply for undergraduate admission through Taiwan’s GSAT and AST admission channels and directly to NTU for master’s and doctoral entrance examinations.',
        sourceUrl: 'https://www.ntu.edu.tw/english/academics/academics.html',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Overseas and international degree students apply online for bachelor’s, master’s and PhD programmes through the NTU Office of International Affairs admissions portal (`admissions.ntu.edu.tw`).',
        sourceUrl: 'https://admissions.ntu.edu.tw/overseas-students/',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.ntu.edu.tw/english/about/history.html',
        label: 'Brief History (Established in 1928) — National Taiwan University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.ntu.edu.tw/english/academics/academics.html',
        label: 'Academics: 17 Colleges and Academic Units — National Taiwan University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.ntu.edu.tw/overseas-students/',
        label: 'Overseas Student Admissions — National Taiwan University',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'peking',
    slug: 'peking-university',
    nameEn: 'Peking University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Beijing',
    established: 1898,
    admissionExams: ['Gaokao (Domestic undergraduate) / National Postgraduate Entrance Exam', 'CSCA / PKU entrance exam + HSK (International undergraduate)', 'TOEFL / IELTS or HSK (International graduate)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://english.pku.edu.cn',
    descriptionEn:
      'Peking University is a public research university in Beijing, China, established in 1898.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://english.pku.edu.cn/about.html',
      },
      {
        name: 'Faculty of Information and Engineering Sciences',
        specialization: 'computing',
        sourceUrl: 'https://english.pku.edu.cn/about.html',
      },
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://english.pku.edu.cn/about.html',
      },
      {
        name: 'Faculty of Social Sciences (incl. Guanghua School of Management, Law School, School of Economics, School of International Studies)',
        specialization: 'social-sciences',
        sourceUrl: 'https://english.pku.edu.cn/about.html',
      },
      {
        name: 'Peking University Health Science Center (Medicine, Public Health, Pharmaceutical Sciences, Nursing, Stomatology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://english.pku.edu.cn/about.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic Chinese applicants apply for undergraduate admission via the National College Entrance Examination (Gaokao) and for postgraduate admission via the National Postgraduate Entrance Examination.',
        sourceUrl: 'https://english.pku.edu.cn/admissions.html',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online for bachelor’s, master’s and doctoral programmes (including English-taught flagship programmes) through the Peking University International Students Division (`isd.pku.edu.cn`).',
        sourceUrl: 'https://english.pku.edu.cn/admissions.html',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://english.pku.edu.cn/about.html',
        label: 'About PKU (Founded in 1898) — Peking University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://english.pku.edu.cn/admissions.html',
        label: 'Admissions — Peking University',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'tsinghua',
    slug: 'tsinghua-university',
    nameEn: 'Tsinghua University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Beijing',
    established: 1911,
    admissionExams: ['Gaokao (Domestic undergraduate) / National Postgraduate Entrance Exam', 'CSCA / HSK (Chinese-taught international)', 'IELTS / TOEFL (English-taught international)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.tsinghua.edu.cn/en/',
    descriptionEn:
      'Tsinghua University is a public research university in Beijing, China, established in 1911.',
    courses: [],
    organisation: [
      {
        name: 'School of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'Civil Engineering, Mechanical Engineering, Aerospace Engineering, Chemical Engineering, Materials Science and Environment Schools',
        specialization: 'engineering',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'School of Information Science and Technology (Electronic Engineering, Computer Science and Technology, Automation, Software)',
        specialization: 'computing',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'School of Sciences (Mathematical Sciences, Physics, Chemistry, Earth System Science) and School of Life Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'School of Economics and Management and PBC School of Finance',
        specialization: 'business',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'School of Public Policy and Management and School of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'School of Humanities, Academy of Arts & Design, and School of Journalism and Communication',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
      {
        name: 'School of Medicine and School of Pharmaceutical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic Chinese applicants apply for undergraduate admission via the National College Entrance Examination (Gaokao) and for graduate admission via the National Postgraduate Entrance Examination.',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Admissions.htm',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly online for undergraduate, master’s and doctoral programmes through the Tsinghua University Online Application System.',
        sourceUrl: 'https://www.tsinghua.edu.cn/en/Admissions.htm',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://www.tsinghua.edu.cn/en/About/History.htm',
        label: 'History (Established in 1911) — Tsinghua University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
        label: 'Schools & Departments — Tsinghua University',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.tsinghua.edu.cn/en/Admissions.htm',
        label: 'Admissions — Tsinghua University',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {
    id: 'up',
    slug: 'university-of-the-philippines',
    nameEn: 'University of the Philippines',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'philippines',
    city: 'Quezon City',
    established: 1908,
    admissionExams: ['UPCAT (UP College Admission Test)', 'SAT / GCE A-Levels / IB Diploma (Automatic/International Freshman Route)', 'LAE (UP College of Law) / NMAT (UP College of Medicine)', 'TOEFL (Non-native English international applicants)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://up.edu.ph',
    descriptionEn:
      'University of the Philippines is a public research university in Quezon City, Philippines, established in 1908.',
    courses: [],
    organisation: [
      {
        name: 'Engineering, Architecture, and Industrial Design Colleges across Constituent Universities (UP Diliman and UP System)',
        specialization: 'engineering',
        sourceUrl: 'https://up.edu.ph/admissions/',
      },
      {
        name: 'Science, Statistics, Mathematics and Computer Science Colleges and Institutes',
        specialization: 'natural-sciences',
        sourceUrl: 'https://up.edu.ph/admissions/',
      },
      {
        name: 'Medicine, Public Health, Nursing, Pharmacy, Dentistry and Allied Medical Professions (UP Manila)',
        specialization: 'medicine-health',
        sourceUrl: 'https://up.edu.ph/admissions/',
      },
      {
        name: 'Agriculture, Forestry, Veterinary Medicine and Environmental Science (UP Los Baños) and Fisheries and Ocean Sciences (UP Visayas)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://up.edu.ph/admissions/',
      },
      {
        name: 'Virata School of Business and School of Economics',
        specialization: 'business',
        sourceUrl: 'https://up.edu.ph/admissions/',
      },
      {
        name: 'UP College of Law',
        specialization: 'law',
        sourceUrl: 'https://up.edu.ph/admissions/',
      },
      {
        name: 'Arts and Letters, Fine Arts, Music, Mass Communication, Education and Social Sciences and Philosophy Colleges',
        specialization: 'arts-humanities',
        sourceUrl: 'https://up.edu.ph/admissions/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Filipino senior high school graduates apply for first-year undergraduate admission across the UP Constituent Universities through the UP College Admission Test (UPCAT).',
        sourceUrl: 'https://up.edu.ph/admissions/',
        readOn: '2026-11-23',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Graduates of foreign high schools apply via UPCAT or via automatic admission using qualifying SAT, GCE A-Level or IB Diploma scores, while graduate applicants apply directly to the relevant UP constituent college.',
        sourceUrl: 'https://up.edu.ph/graduate-admissions/',
        readOn: '2026-11-23',
      },
    ],
    sources: [
      {
        url: 'https://up.edu.ph/university-history/',
        label: 'University History (Founded in 1908) — University of the Philippines',
        readOn: '2026-11-23',
      },
      {
        url: 'https://up.edu.ph/admissions/',
        label: 'Undergraduate Admissions and UPCAT — University of the Philippines',
        readOn: '2026-11-23',
      },
      {
        url: 'https://up.edu.ph/graduate-admissions/',
        label: 'Graduate Admissions — University of the Philippines',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-23',
  },
  {"id":"chula","slug":"chulalongkorn-university","nameEn":"Chulalongkorn University","type":"research-university","region":"east-southeast-asia","country":"thailand","city":"Bangkok","established":1917,"admissionExams":["English proficiency: IELTS / TOEFL","SAT (required by many international undergraduate programs)","High school transcripts / diploma (undergraduate); bachelor's degree + transcripts (graduate)"],"applicationPlatform":"Direct via university (each international program)","programLevels":["bachelors","masters","phd"],"englishTaught":true,"websiteUrl":"https://www.chula.ac.th/en/","descriptionEn":"Chulalongkorn University is a public research university in Bangkok, Thailand, and the country's oldest institution of higher education, established in 1917. It offers undergraduate, master's and doctoral programs across faculties spanning engineering, medicine, science, arts, law and business, including a range of international (English-taught) programs open to overseas students. Admission requirements, English-proficiency thresholds and tuition for international applicants are set by each individual program and should be verified on the official university website.","courses":["Engineering","Medicine","Science","Commerce and Accountancy (Business)","Arts and Humanities","Law"]},
/* ==EASTASIA_COLLEGES_END== */
  // ─────────────────────────── USA (20) ───────────────────────────
  {
    id: 'mit',
    slug: 'massachusetts-institute-of-technology',
    nameEn: 'Massachusetts Institute of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'private',
    region: 'usa',
    country: 'usa',
    city: 'Cambridge',
    state: 'Massachusetts',
    established: 1861,
    establishmentLabel: 'Chartered',
    admissionExams: ['SAT / ACT (required for first-year applicants)', 'TOEFL / IELTS / PTE Academic / Duolingo English Test / Cambridge C1 or C2 (first-year applicants: strongly recommended for some non-native English speakers); graduate applicants: IELTS Academic / TOEFL iBT / Duolingo English Test / Cambridge C1 or C2'],
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.mit.edu',
    descriptionEn:
      'Massachusetts Institute of Technology is an institute of technology in Cambridge, Massachusetts, USA, chartered in 1861.',
    courses: [],
    organisation: [
      {
        name: 'School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.mit.edu/education/',
      },
      {
        name: 'MIT Schwarzman College of Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.mit.edu/education/',
      },
      {
        name: 'School of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.mit.edu/education/',
      },
      {
        name: 'MIT Sloan School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.mit.edu/education/',
      },
      {
        name: 'School of Architecture and Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.mit.edu/education/',
      },
      {
        name: 'School of Humanities, Arts, and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.mit.edu/education/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply under Early Action or Regular Action and must submit SAT or ACT scores.',
        sourceUrl: 'https://mitadmissions.org/apply/firstyear/deadlines-requirements/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants also submit SAT or ACT scores. MIT strongly recommends an English proficiency exam for non-native speakers who have used English for fewer than five years or do not speak it at home or in school.',
        sourceUrl: 'https://mitadmissions.org/apply/firstyear/international/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants apply online to a specific MIT degree programme; each department oversees its own admissions process, and most use a unified application portal while the Sloan School of Management uses a separate one.',
        sourceUrl: 'https://oge.mit.edu/graduate-admissions/applications/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants follow the same application process as domestic applicants and, unless exempt, submit English proficiency scores from IELTS Academic, TOEFL iBT, the Duolingo English Test or Cambridge C1 Advanced or C2 Proficiency.',
        sourceUrl: 'https://oge.mit.edu/graduate-admissions/applications/international-applicants/',
      },
    ],
    sources: [
      { url: 'https://corporation.mit.edu/about-corporation/charter/', label: 'MIT charter', readOn: '2026-11-26' },
      {
        url: 'https://mitadmissions.org/apply/firstyear/deadlines-requirements/',
        label: 'First-year Deadlines & Requirements',
        readOn: '2026-11-24',
      },
      {
        url: 'https://mitadmissions.org/apply/firstyear/international/',
        label: 'International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://mitadmissions.org/apply/firstyear/tests-scores/',
        label: 'First-year Tests & Scores',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.mit.edu/education/',
        label: 'Education — Schools and College',
        readOn: '2026-11-23',
      },
      {
        url: 'https://mitadmissions.org/apply/',
        label: 'MIT Undergraduate Admissions — How to Apply',
        readOn: '2026-11-23',
      },
      {
        url: 'https://oge.mit.edu/graduate-admissions/applications/',
        label: 'MIT Graduate Admissions — Applications',
        readOn: '2026-11-24',
      },
      {
        url: 'https://oge.mit.edu/graduate-admissions/applications/international-applicants/',
        label: 'MIT Graduate Admissions — International Applicants',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'harvard',
    slug: 'harvard-university',
    nameEn: 'Harvard University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Cambridge',
    state: 'Massachusetts',
    established: 1636,
    admissionExams: ['SAT / ACT (required for first-year applicants)', 'TOEFL / IELTS / Duolingo (optional English proficiency scores for first-year applicants)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.harvard.edu',
    descriptionEn:
      'Harvard University is a private research university in Cambridge, Massachusetts, USA, established in 1636.',
    courses: [],
    organisation: [
      {
        name: 'Harvard College',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
      {
        name: 'Harvard John A. Paulson School of Engineering and Applied Sciences',
        specialization: 'engineering',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
      {
        name: 'Computer Science (Harvard School of Engineering and Applied Sciences)',
        specialization: 'computing',
        sourceUrl: 'https://seas.harvard.edu/computer-science',
      },
      {
        name: 'Harvard Business School',
        specialization: 'business',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
      {
        name: 'Harvard Law School',
        specialization: 'law',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
      {
        name: 'Harvard Medical School',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
      {
        name: 'Harvard John F. Kennedy School of Government',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
      {
        name: 'Harvard Graduate School of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
      {
        name: 'Harvard Graduate School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.harvard.edu/academics/schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Harvard College through the Common Application under Restrictive Early Action or Regular Decision and submit required SAT or ACT scores.',
        sourceUrl: 'https://college.harvard.edu/admissions',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants complete the Common Application with the same application requirements as domestic applicants, including the SAT or ACT, and are not required to take an English proficiency exam.',
        sourceUrl: 'https://college.harvard.edu/admissions/apply/international-applicants',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate and professional admissions are handled by each individual Harvard school; applicants visit the school offering their degree programme for admissions information.',
        sourceUrl: 'https://www.harvard.edu/admissions-aid/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate and professional applicants visit the admissions information of the individual Harvard school offering their degree programme.',
        sourceUrl: 'https://www.harvard.edu/admissions-aid/',
      },
    ],
    sources: [
      { url: 'https://www.harvard.edu/about/history/', label: 'History of Harvard', readOn: '2026-11-26' },
      {
        url: 'https://www.harvard.edu/academics/schools/',
        label: 'Harvard Schools',
        readOn: '2026-11-23',
      },
      {
        url: 'https://college.harvard.edu/admissions',
        label: 'Harvard College Admissions',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.harvard.edu/admissions-aid/',
        label: 'Harvard Admissions & Aid',
        readOn: '2026-11-23',
      },
      {
        url: 'https://college.harvard.edu/admissions/apply/international-applicants',
        label: 'Harvard College International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://seas.harvard.edu/computer-science',
        label: 'Harvard SEAS Computer Science',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'stanford',
    slug: 'stanford-university',
    nameEn: 'Stanford University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Stanford',
    state: 'California',
    established: 1885,
    admissionExams: ['SAT / ACT (required for first-year applicants)', 'TOEFL iBT / IELTS Academic (graduate applicants who are not exempt; English proficiency exams are not required for first-year applicants)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.stanford.edu',
    descriptionEn:
      'Stanford University is a private research university in Stanford, California, USA, established in 1885.',
    courses: [],
    organisation: [
      {
        name: 'School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.stanford.edu/academics/schools/',
      },
      {
        name: 'Computer Science Department',
        specialization: 'computing',
        sourceUrl: 'https://www.cs.stanford.edu/about',
      },
      {
        name: 'School of Humanities and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.stanford.edu/academics/schools/',
      },
      {
        name: 'Stanford Doerr School of Sustainability',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.stanford.edu/academics/schools/',
      },
      {
        name: 'Graduate School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.stanford.edu/academics/schools/',
      },
      {
        name: 'Graduate School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.stanford.edu/academics/schools/',
      },
      {
        name: 'Stanford Law School',
        specialization: 'law',
        sourceUrl: 'https://www.stanford.edu/academics/schools/',
      },
      {
        name: 'School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.stanford.edu/academics/schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Stanford University through the Common Application under Restrictive Early Action or Regular Decision and submit ACT or SAT scores.',
        sourceUrl: 'https://admission.stanford.edu/apply/first-year/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants apply through the Common App and must submit ACT or SAT scores; Stanford does not require an English proficiency exam, though applicants may self-report scores from one.',
        sourceUrl: 'https://admission.stanford.edu/apply/international/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants submit one application through the Stanford online application system to a single graduate degree programme; the graduate programme reviews the application and communicates the decision.',
        sourceUrl: 'https://gradadmissions.stanford.edu/apply',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants who do not meet an exemption submit an official TOEFL iBT or IELTS Academic score that meets the university minimum; each graduate programme may set a higher minimum.',
        sourceUrl: 'https://gradadmissions.stanford.edu/apply/test-scores',
      },
    ],
    sources: [
      { url: 'https://www.stanford.edu/about/history', label: 'History of Stanford', readOn: '2026-11-26' },
      {
        url: 'https://www.stanford.edu/academics/schools/',
        label: 'Stanford Seven Schools',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.stanford.edu/apply/first-year/',
        label: 'First-Year Applicants — Requirements and Deadlines',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.stanford.edu/apply/international/',
        label: 'International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://gradadmissions.stanford.edu/apply',
        label: 'Graduate Admissions — Apply',
        readOn: '2026-11-24',
      },
      {
        url: 'https://gradadmissions.stanford.edu/apply/test-scores',
        label: 'Graduate Admissions — Test scores',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admission.stanford.edu/apply/first-year/testing.html',
        label: 'First-year applicants — Standardized testing',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.cs.stanford.edu/about',
        label: 'Computer Science Department',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'caltech',
    slug: 'california-institute-of-technology',
    nameEn: 'California Institute of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'private',
    region: 'usa',
    country: 'usa',
    city: 'Pasadena',
    state: 'California',
    admissionExams: ['SAT / ACT (required for first-year applicants)', 'Duolingo English Test / IELTS / TOEFL (English proficiency for international first-year applicants who are not exempt)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.caltech.edu',
    descriptionEn:
      'California Institute of Technology is an institute of technology in Pasadena, California, USA.',
    courses: [],
    organisation: [
      {
        name: 'Biology and Biological Engineering',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.caltech.edu/about/at-a-glance',
      },
      {
        name: 'Chemistry and Chemical Engineering',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.caltech.edu/about/at-a-glance',
      },
      {
        name: 'Engineering & Applied Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.caltech.edu/about/at-a-glance',
      },
      {
        name: 'Bridget and William Coughran Department of Computing + Mathematical Sciences',
        specialization: 'computing',
        sourceUrl: 'https://www.cms.caltech.edu/',
      },
      {
        name: 'Geological & Planetary Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.caltech.edu/about/at-a-glance',
      },
      {
        name: 'Humanities and Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.caltech.edu/about/at-a-glance',
      },
      {
        name: 'Physics, Mathematics and Astronomy',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.caltech.edu/about/at-a-glance',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply through the Common Application or QuestBridge and submit either SAT or ACT scores.',
        sourceUrl: 'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants apply in the same way. English proficiency scores (Duolingo English Test, IELTS or TOEFL) are required unless English is the native language of the applicant or English is the primary language of instruction at their secondary school.',
        sourceUrl: 'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants apply online through the Graduate Studies Office; application deadlines are set by each academic program.',
        sourceUrl: 'https://www.gradoffice.caltech.edu/admissions/applyonline',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'English proficiency scores are not required for admission. Applicants whose native language is not English, or who have no degree from an institution where English is the primary language of instruction, are expected to show strong English; Caltech recognises TOEFL, Pearson PTE, IELTS and other certified English-language tests such as Duolingo.',
        sourceUrl: 'https://www.gradoffice.caltech.edu/admissions/faq-applicants',
      },
    ],
    sources: [
      {
        url: 'https://www.caltech.edu/about/at-a-glance',
        label: 'Caltech at a Glance',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements',
        label: 'First-Year Application Requirements',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/standardized-tests',
        label: 'Standardized Tests',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/international-applicants',
        label: 'International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.gradoffice.caltech.edu/admissions/applyonline',
        label: 'Graduate Studies Office — Apply Online',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.gradoffice.caltech.edu/admissions/faq-applicants',
        label: 'Graduate Studies Office — FAQ for Applicants',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'princeton',
    slug: 'princeton-university',
    nameEn: 'Princeton University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Princeton',
    state: 'New Jersey',
    established: 1746,
    establishmentLabel: 'Chartered',
    admissionExams: ['SAT / ACT (optional for fall 2027 entry; required for fall 2028 entry, with an exception for active military personnel)', 'TOEFL / IELTS Academic / Duolingo / PTE Academic (English proficiency for applicants who are not exempt)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.princeton.edu',
    descriptionEn:
      'Princeton University is a private research university in Princeton, New Jersey, USA, chartered in 1746.',
    courses: [],
    organisation: [
      {
        name: 'School of Engineering and Applied Science',
        specialization: 'engineering',
        sourceUrl: 'https://engineering.princeton.edu/about',
      },
      {
        name: 'Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.cs.princeton.edu/',
      },
      {
        name: 'Princeton School of Public and International Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://spia.princeton.edu/about',
      },
      {
        name: 'School of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://admission.princeton.edu/academics/degrees-departments',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply online through the Common Application and also submit the Princeton-specific questions and a graded written paper. Check Princeton’s separate testing policy for your entry year.',
        sourceUrl: 'https://admission.princeton.edu/apply/application-checklist',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants are reviewed in the same manner as other applicants. Those whose native language is not English and who attend a school where English is not the language of instruction submit TOEFL, IELTS Academic, Duolingo English Test or PTE Academic scores.',
        sourceUrl: 'https://admission.princeton.edu/apply/international-students',
      },
    ],
    sources: [
      {
        url: 'https://www.princeton.edu/meet-princeton/history',
        label: 'Our History',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.princeton.edu/apply/application-checklist',
        label: 'First-Year Application Checklist',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admission.princeton.edu/apply/standardized-testing',
        label: 'Standardized Testing',
        readOn: '2026-11-26',
        section: 'admission-tests',
      },
      {
        url: 'https://admission.princeton.edu/apply/international-students',
        label: 'International Students',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admission.princeton.edu/academics/degrees-departments',
        label: 'Degrees & Departments',
        readOn: '2026-11-23',
      },
      {
        url: 'https://engineering.princeton.edu/about',
        label: 'School of Engineering and Applied Science — About',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'yale',
    slug: 'yale-university',
    nameEn: 'Yale University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'New Haven',
    state: 'Connecticut',
    admissionExams: ['SAT / ACT (required for first-year and transfer applicants; AP or IB scores optional)', 'TOEFL / IELTS / Cambridge English / Duolingo English Test / InitialView (first-year applicants who are non-native English speakers without two years of secondary education in English); TOEFL iBT / IELTS Academic (most Graduate School of Arts and Sciences applicants whose native language is not English)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.yale.edu',
    descriptionEn:
      'Yale University is a private research university in New Haven, Connecticut, USA.',
    courses: [],
    organisation: [
      {
        name: 'Yale College',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.yale.edu/academics',
      },
      {
        name: 'Yale School of Engineering & Applied Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.yale.edu/academics/graduate-professional-study',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://cpsc.yale.edu/about',
      },
      {
        name: 'Yale School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.yale.edu/academics/graduate-professional-study',
      },
      {
        name: 'Yale Law School',
        specialization: 'law',
        sourceUrl: 'https://www.yale.edu/academics/graduate-professional-study',
      },
      {
        name: 'Yale School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.yale.edu/academics/graduate-professional-study',
      },
      {
        name: 'Yale School of the Environment',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.yale.edu/academics/graduate-professional-study',
      },
      {
        name: 'Yale School of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.yale.edu/academics/graduate-professional-study',
      },
      {
        name: 'Yale Jackson School of Global Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.yale.edu/academics/graduate-professional-study',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Yale College through the Common Application, Coalition Application, or QuestBridge and must include ACT or SAT scores; AP or IB scores may be added but are not required.',
        sourceUrl: 'https://admissions.yale.edu/first-year-application-process',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants complete the same applications and meet the same requirements as other applicants, including ACT or SAT scores; non-native English speakers without two years of secondary education in English submit TOEFL, IELTS, Cambridge English, Duolingo English Test or InitialView results.',
        sourceUrl: 'https://admissions.yale.edu/international',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applications to Yale Graduate School of Arts and Sciences PhD and Master\'s programmes are submitted entirely online; each Yale professional school has its own policies, requirements and admissions practices.',
        sourceUrl: 'https://gsas.yale.edu/admissions',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants to Yale Graduate School of Arts and Sciences PhD and Master\'s programmes meet the same general requirements as other applicants; TOEFL or IELTS is required of almost all applicants whose native language is not English, unless exempt.',
        sourceUrl: 'https://gsas.yale.edu/admissions/phdmasters-application-process/guidance-international-students',
      },
    ],
    sources: [
      {
        url: 'https://admissions.yale.edu/standardized-testing',
        label: 'Standardized Testing',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.yale.edu/international',
        label: 'International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.yale.edu/academics',
        label: 'Academic Schools and Programs',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.yale.edu/first-year-application-process',
        label: 'Yale College — First-Year Application Process',
        readOn: '2026-11-23',
      },
      {
        url: 'https://gsas.yale.edu/admissions/phdmasters-application-process/guidance-international-students',
        label: 'GSAS Guidance for International Students',
        readOn: '2026-11-24',
      },
      {
        url: 'https://cpsc.yale.edu/about',
        label: 'Yale Department of Computer Science',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.yale.edu/academics/graduate-professional-study',
        label: 'Yale Graduate and Professional Study',
        readOn: '2026-11-24',
      },
      {
        url: 'https://gsas.yale.edu/admissions',
        label: 'Graduate School of Arts and Sciences — Admissions',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'columbia',
    slug: 'columbia-university',
    nameEn: 'Columbia University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'New York',
    state: 'New York',
    admissionExams: ['SAT / ACT (test-optional for the 2026-27 admissions cycle; required from the 2027-28 cycle)', 'TOEFL iBT / IELTS Academic / Duolingo English Test / Cambridge English (international applicants who meet no other proficiency criterion)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.columbia.edu',
    descriptionEn:
      'Columbia University is a private research university in New York, USA.',
    courses: [],
    organisation: [
      {
        name: 'Columbia College',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.college.columbia.edu/',
      },
      {
        name: 'Columbia Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://undergrad.admissions.columbia.edu/apply/firstyear',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.cs.columbia.edu/',
      },
      {
        name: 'Columbia Law School',
        specialization: 'law',
        sourceUrl: 'https://www.law.columbia.edu/',
      },
      {
        name: 'Vagelos College of Physicians and Surgeons',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cuimc.columbia.edu/about-us',
      },
      {
        name: 'Mailman School of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cuimc.columbia.edu/about-us',
      },
      {
        name: 'School of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cuimc.columbia.edu/about-us',
      },
      {
        name: 'College of Dental Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cuimc.columbia.edu/about-us',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Columbia College or Columbia Engineering through the Common Application, the Coalition Application on Scoir or QuestBridge, and also answer the Columbia-specific questions. SAT or ACT scores are optional for the 2026-27 admissions cycle and required from 2027-28.',
        sourceUrl: 'https://undergrad.admissions.columbia.edu/apply/firstyear',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'The application process is largely the same for international applicants. Unless English is their home language, English has been their language of instruction throughout secondary school, or they meet the stated SAT or ACT section scores, they submit a TOEFL iBT, IELTS Academic, Duolingo English Test or Cambridge English score.',
        sourceUrl: 'https://undergrad.admissions.columbia.edu/apply/international/english-proficiency',
      },
    ],
    sources: [
      {
        url: 'https://undergrad.admissions.columbia.edu/apply/international/english-proficiency',
        label: 'English Proficiency Requirements',
        readOn: '2026-11-24',
      },
      {
        url: 'https://undergrad.admissions.columbia.edu/apply/firstyear',
        label: 'First-Year Applicants',
        readOn: '2026-11-23',
      },
      {
        url: 'https://undergrad.admissions.columbia.edu/apply/process/testing',
        label: 'Testing Policy',
        readOn: '2026-11-23',
      },
      {
        url: 'https://undergrad.admissions.columbia.edu/apply/international',
        label: 'International Applicants',
        readOn: '2026-11-23',
      },
      {
        url: 'https://undergrad.admissions.columbia.edu/apply',
        label: 'How to Apply',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.cuimc.columbia.edu/about-us',
        label: 'Columbia University Irving Medical Center — About Us',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'upenn',
    slug: 'university-of-pennsylvania',
    nameEn: 'University of Pennsylvania',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Philadelphia',
    state: 'Pennsylvania',
    established: 1740,
    admissionExams: ['SAT / ACT (required for first-year applicants; hardship waiver available)', 'TOEFL / IELTS Academic / Duolingo (English proficiency for international applicants who are not exempt)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.upenn.edu',
    descriptionEn:
      'University of Pennsylvania is a private research university in Philadelphia, Pennsylvania, USA, established in 1740.',
    courses: [],
    organisation: [
      {
        name: 'School of Arts & Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sas.upenn.edu/',
      },
      {
        name: 'Penn Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://admissions.upenn.edu/academics/four-schools',
      },
      {
        name: 'Department of Computer and Information Science',
        specialization: 'computing',
        sourceUrl: 'https://www.cis.upenn.edu/',
      },
      {
        name: 'The Wharton School',
        specialization: 'business',
        sourceUrl: 'https://www.wharton.upenn.edu/',
      },
      {
        name: 'Carey Law School',
        specialization: 'law',
        sourceUrl: 'https://www.law.upenn.edu/',
      },
      {
        name: 'Perelman School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.med.upenn.edu/',
      },
      {
        name: 'Penn Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://admissions.upenn.edu/academics/four-schools',
      },
      {
        name: 'School of Dental Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.dental.upenn.edu/',
      },
      {
        name: 'School of Social Policy & Practice',
        specialization: 'social-sciences',
        sourceUrl: 'https://sp2.upenn.edu/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply through the Common App, the Coalition Application or the QuestBridge Application. Penn applicants are required to submit the SAT or ACT, and applicants who face hardship in meeting this requirement can submit a waiver instead.',
        sourceUrl: 'https://admissions.upenn.edu/how-to-apply/first-year-applicants/application-requirements',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants use the same Common App, Coalition App or QuestBridge application. Those without English as a native language, or without at least three years of English-medium instruction, submit TOEFL, IELTS Academic or Duolingo English Test scores.',
        sourceUrl: 'https://admissions.upenn.edu/how-to-apply/international-applicants',
      },
    ],
    sources: [
      {
        url: 'https://www.upenn.edu/about/history',
        label: 'Penn’s History',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.upenn.edu/how-to-apply/first-year-applicants/application-requirements',
        label: 'First-Year Application Requirements',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.upenn.edu/how-to-apply/preparing-your-application/testing',
        label: 'Testing',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.upenn.edu/how-to-apply/international-applicants',
        label: 'International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.upenn.edu/academics/four-schools',
        label: 'The Four Schools',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'uchicago',
    slug: 'university-of-chicago',
    nameEn: 'University of Chicago',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Chicago',
    state: 'Illinois',
    admissionExams: ['SAT / ACT (test-optional for first-year applicants)', 'English proficiency scores (optional for first-year applicants; any English proficiency exam); TOEFL iBT / IELTS Academic only for graduate applicants without a waiver (Duolingo is not accepted)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.uchicago.edu',
    descriptionEn:
      'University of Chicago is a private research university in Chicago, Illinois, USA.',
    courses: [],
    organisation: [
      {
        name: 'The College',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
      },
      {
        name: 'Pritzker School of Molecular Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://cs.uchicago.edu/about/',
      },
      {
        name: 'Physical Sciences Division',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
      },
      {
        name: 'Social Sciences Division',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
      },
      {
        name: 'Chicago Booth School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
      },
      {
        name: 'Law School',
        specialization: 'law',
        sourceUrl: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
      },
      {
        name: 'Pritzker School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to the College at the University of Chicago through the Common Application or Apply Coalition, Powered by Scoir under Early Action, Early Decision I, Early Decision II, or Regular Decision; submitting SAT or ACT scores is optional.',
        sourceUrl: 'https://collegeadmissions.uchicago.edu/apply/application/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants submit the same required materials and follow the same deadlines as all first-year applicants; English proficiency exam scores may be submitted but are not required.',
        sourceUrl: 'https://collegeadmissions.uchicago.edu/apply/international-applicants/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'PhD applicants apply directly to each programme of interest through the website of its school or division; master\'s applicants apply to participating programmes through the University of Chicago Master\'s Application Portal or the school or division website.',
        sourceUrl: 'https://grad.uchicago.edu/admissions/apply/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Graduate applicants, regardless of citizenship, either meet a published waiver criterion or submit TOEFL iBT or IELTS Academic scores as proof of English proficiency.',
        sourceUrl: 'https://grad.uchicago.edu/admissions/apply/english-language-proficiency/',
      },
    ],
    sources: [
      {
        url: 'https://www.uchicago.edu/en/academics/schools-and-divisions',
        label: 'Schools and Divisions',
        readOn: '2026-11-24',
      },
      {
        url: 'https://collegeadmissions.uchicago.edu/apply/application/',
        label: 'College Admissions — Application',
        readOn: '2026-11-24',
      },
      {
        url: 'https://collegeadmissions.uchicago.edu/apply/international-applicants/',
        label: 'College Admissions — International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://grad.uchicago.edu/admissions/apply/',
        label: 'Graduate Admissions — How to Apply',
        readOn: '2026-11-24',
      },
      {
        url: 'https://grad.uchicago.edu/admissions/apply/english-language-proficiency/',
        label: 'Graduate Admissions — English Language Proficiency',
        readOn: '2026-11-24',
      },
      {
        url: 'https://cs.uchicago.edu/about/',
        label: 'UChicago Department of Computer Science',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'cornell',
    slug: 'cornell-university',
    nameEn: 'Cornell University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Ithaca',
    state: 'New York',
    admissionExams: ['SAT / ACT (required for first-year applicants)', 'TOEFL / IELTS / Duolingo English Test / Cambridge C1 Advanced or C2 Proficiency (undergraduate applicants who do not meet an English proficiency exemption)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.cornell.edu',
    descriptionEn:
      'Cornell University is a private research university in Ithaca, New York, USA.',
    courses: [],
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
      {
        name: 'Cornell Ann S. Bowers College of Computing and Information Science',
        specialization: 'computing',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
      {
        name: 'College of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
      {
        name: 'College of Agriculture and Life Sciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
      {
        name: 'College of Architecture, Art and Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
      {
        name: 'Cornell SC Johnson College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
      {
        name: 'Cornell Law School',
        specialization: 'law',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
      {
        name: 'Weill Cornell Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cornell.edu/academics/colleges.cfm',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply directly to one of Cornell’s undergraduate colleges or schools through the Common Application under Early Decision or Regular Decision.',
        sourceUrl: 'https://admissions.cornell.edu/how-to-apply/first-year-applicants',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants apply to a specific Cornell undergraduate college or school via the Common Application, must also demonstrate English language proficiency, and may be required to submit scores from an approved English proficiency exam.',
        sourceUrl: 'https://admissions.cornell.edu/how-to-apply/first-year-applicants',
      },
    ],
    sources: [
      {
        url: 'https://www.cornell.edu/academics/colleges.cfm',
        label: 'Colleges and Schools',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.cornell.edu/how-to-apply/first-year-applicants',
        label: 'Undergraduate Admissions — First-Year Applicants',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.cornell.edu/policies/standardized-testing-policy',
        label: 'Undergraduate Admissions — Standardized Testing Policy',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'brown',
    slug: 'brown-university',
    nameEn: 'Brown University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Providence',
    state: 'Rhode Island',
    admissionExams: ['SAT / ACT (required for first-year applicants)', 'TOEFL / IELTS / Duolingo English Test / Pearson Test of English / Cambridge English (undergraduate; highly recommended for international applicants whose first language is not English); TOEFL / TOEFL ITP Plus for China / IELTS (graduate international applicants whose native language is not English)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.brown.edu',
    descriptionEn:
      'Brown University is a private research university in Providence, Rhode Island, USA.',
    courses: [],
    organisation: [
      {
        name: 'The College',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.brown.edu/academics',
      },
      {
        name: 'School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.brown.edu/academics',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://cs.brown.edu/about/',
      },
      {
        name: 'School of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.brown.edu/academics',
      },
      {
        name: 'The Warren Alpert Medical School',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.brown.edu/academics',
      },
      {
        name: 'School of Professional Studies',
        specialization: 'business',
        sourceUrl: 'https://www.brown.edu/academics',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Brown University by completing the Common Application and the Brown Member section online, under Early Decision or Regular Decision.',
        sourceUrl: 'https://admission.brown.edu/first-year',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants complete the Common Application; documents must be in English or accompanied by official translations, and Brown highly recommends an English proficiency test result for applicants whose first language is not English.',
        sourceUrl: 'https://admission.brown.edu/international/application-process',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The Graduate School manages applications for all MFA and doctoral programmes through Brown\'s online application; master\'s (non-MFA) programme inquiries and applications are handled through masters.brown.edu.',
        sourceUrl: 'https://graduateschool.brown.edu/admissions',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants whose native language is not English ensure the Graduate School receives an official TOEFL score (or TOEFL ITP Plus for China) or IELTS score.',
        sourceUrl: 'https://graduateschool.brown.edu/admissions',
      },
    ],
    sources: [
      {
        url: 'https://www.brown.edu/academics',
        label: 'Academic Schools and Programs',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admission.brown.edu/first-year',
        label: 'Undergraduate Admission — First-Year Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.brown.edu/first-year/standardized-tests',
        label: 'Undergraduate Admission — Standardized Tests',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.brown.edu/international/application-process',
        label: 'Undergraduate Admission — International Application Process',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.brown.edu/international/english-proficiency',
        label: 'Undergraduate Admission — English Proficiency',
        readOn: '2026-11-24',
      },
      {
        url: 'https://cs.brown.edu/about/',
        label: 'Brown Department of Computer Science',
        readOn: '2026-11-24',
      },
      {
        url: 'https://graduateschool.brown.edu/admissions',
        label: 'Graduate School Admissions',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'dartmouth',
    slug: 'dartmouth-college',
    nameEn: 'Dartmouth College',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Hanover',
    state: 'New Hampshire',
    admissionExams: ['SAT / ACT (standardized testing is required; applicants who attended high school outside the United States may alternatively use AP, IB, A-Level or national exam results)', 'English proficiency exam (first-year applicants whose first language is not English and whose curriculum was not delivered in English for at least two years); TOEFL / IELTS / Duolingo (graduate applicants who do not meet an exemption)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://home.dartmouth.edu',
    descriptionEn:
      'Dartmouth College is a private research university in Hanover, New Hampshire, USA.',
    courses: [],
    organisation: [
      {
        name: 'School of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://home.dartmouth.edu/education',
      },
      {
        name: 'Thayer School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://home.dartmouth.edu/education',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://web.cs.dartmouth.edu/graduate/overview',
      },
      {
        name: 'Tuck School of Business',
        specialization: 'business',
        sourceUrl: 'https://home.dartmouth.edu/education',
      },
      {
        name: 'Geisel School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://home.dartmouth.edu/education',
      },
      {
        name: 'Guarini School of Graduate and Advanced Studies',
        specialization: 'natural-sciences',
        sourceUrl: 'https://home.dartmouth.edu/education',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Dartmouth College through the Common App under Early Decision or Regular Decision; QuestBridge Finalists may use the QuestBridge application.',
        sourceUrl: 'https://admissions.dartmouth.edu/apply/apply-dartmouth',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants also apply through the Common App under Early Decision or Regular Decision; applicants whose first language is not English and whose curriculum has not been delivered in English for at least two years must submit an English proficiency exam score.',
        sourceUrl: 'https://admissions.dartmouth.edu/apply/apply-dartmouth',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants to Guarini School of Graduate and Advanced Studies programmes apply through its online application system; a complete application also needs recommendation letters, any required test scores, and the application fee or a fee waiver.',
        sourceUrl: 'https://graduate.dartmouth.edu/admissions/applying-dartmouth/admissions-information',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Non-U.S. citizens applying to Guarini School programmes submit TOEFL, IELTS or Duolingo scores unless they hold or are earning a degree from a U.S. institution, or from a non-U.S. institution where English was the sole primary language of instruction.',
        sourceUrl: 'https://graduate.dartmouth.edu/admissions/applying-dartmouth/admissions-information',
      },
    ],
    sources: [
      {
        url: 'https://home.dartmouth.edu/education',
        label: 'Education and Schools',
        readOn: '2026-11-23',
      },
      {
        url: 'https://web.cs.dartmouth.edu/graduate/overview',
        label: 'Dartmouth Department of Computer Science',
        readOn: '2026-11-24',
      },
      {
        url: 'https://graduate.dartmouth.edu/admissions/applying-dartmouth/admissions-information',
        label: 'Guarini School — Admissions Information',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.dartmouth.edu/apply/testing-policy',
        label: 'Undergraduate Admissions — Standardized Testing Policy',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.dartmouth.edu/apply/apply-dartmouth',
        label: 'Undergraduate Admissions — Apply to Dartmouth',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'uc-berkeley',
    slug: 'uc-berkeley',
    nameEn: 'University of California, Berkeley',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Berkeley',
    state: 'California',
    admissionExams: ['SAT / ACT (not used in any part of the admission process; UC Berkeley is test-free)', 'TOEFL', 'IELTS', 'Duolingo English Test (undergraduate applicants only; graduate applicants submit TOEFL or IELTS)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.berkeley.edu',
    descriptionEn:
      'University of California, Berkeley is a public research university in Berkeley, California, USA.',
    courses: [],
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'College of Computing, Data Science, and Society',
        specialization: 'computing',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'College of Letters & Science',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'College of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'Haas School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'College of Environmental Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'Rausser College of Natural Resources',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
      {
        name: 'School of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.berkeley.edu/academics/schools-colleges/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year and transfer applicants complete the UC application, one application that can be sent to as many UC campuses as the applicant chooses; UC Berkeley does not participate in early action or early decision.',
        sourceUrl: 'https://admissions.berkeley.edu/apply-to-berkeley/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Applicants who need a visa to study in the United States should follow Berkeley’s international instructions. Berkeley treats U.S. citizens and permanent residents finishing high school abroad as domestic applicants with foreign credentials. Check the first-year requirements for how to demonstrate English proficiency.',
        sourceUrl: 'https://admissions.berkeley.edu/apply-to-berkeley/international-students/',
        readOn: '2026-11-26',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants choose a degree programme from the list of over 200 and apply through the Graduate Division application; applicants may apply to only one degree or one concurrent degree programme per admissions cycle, and each programme sets its own application requirements.',
        sourceUrl: 'https://grad.berkeley.edu/admissions/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Graduate applicants with a bachelor\'s degree from a country or region where English is not the primary language of daily life and instruction submit official TOEFL or IELTS scores unless they qualify for an exemption; Duolingo is not accepted.',
        sourceUrl: 'https://grad.berkeley.edu/admissions/application-process/requirements/',
      },
    ],
    sources: [
      {
        url: 'https://www.berkeley.edu/academics/schools-colleges/',
        label: 'Schools and Colleges',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.berkeley.edu/apply-to-berkeley/',
        label: 'Office of Undergraduate Admissions — Apply to Berkeley',
        readOn: '2026-11-23',
      },
      {
        url: 'https://grad.berkeley.edu/admissions/',
        label: 'Graduate Division — Admissions',
        readOn: '2026-11-24',
      },
      {
        url: 'https://grad.berkeley.edu/admissions/application-process/requirements/',
        label: 'Graduate Division — Admissions Requirements',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.berkeley.edu/apply-to-berkeley/international-students/requirements-for-international-students/',
        label: 'Office of Undergraduate Admissions — Requirements for International Students',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.berkeley.edu/apply-to-berkeley/first-year-applicants-uc-berkeley/first-year-policy-changes/',
        label: 'Office of Undergraduate Admissions — First-Year Policies (test-free)',
        readOn: '2026-11-24',
      },
      { url: 'https://admissions.berkeley.edu/apply-to-berkeley/international-students/', label: 'Applicant classification and foreign school credentials', readOn: '2026-11-26' },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'ucla',
    slug: 'ucla',
    nameEn: 'University of California, Los Angeles',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Los Angeles',
    state: 'California',
    admissionExams: ['SAT / ACT (not considered for admission or scholarship purposes)', 'TOEFL / IELTS / Duolingo English Test (undergraduate English proficiency, depending on secondary schooling)', 'TOEFL iBT / IELTS Academic (graduate applicants who do not hold a degree from an institution where English is the sole language of instruction)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.ucla.edu',
    descriptionEn:
      'University of California, Los Angeles is a public research university in Los Angeles, California, USA.',
    courses: [],
    organisation: [
      {
        name: 'The College',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
      {
        name: 'Samueli School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
      {
        name: 'Computer Science Department',
        specialization: 'computing',
        sourceUrl: 'https://www.cs.ucla.edu/mission-statement-and-accreditation/',
      },
      {
        name: 'Anderson School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
      {
        name: 'School of Theater, Film and Television',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
      {
        name: 'School of the Arts & Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
      {
        name: 'School of Education & Information Studies',
        specialization: 'education',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
      {
        name: 'David Geffen School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ucla.edu/academics/college-and-schools',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year and transfer applicants apply through the University of California (UC) application.',
        sourceUrl: 'https://admission.ucla.edu/apply',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'UCLA says applicants whose secondary schooling was entirely in English meet its undergraduate English requirement. If some or all secondary schooling was in a country where English was not the language of instruction, UCLA requires proof of proficiency for applicants with under three years of instruction in English. Check its international admissions page.',
        sourceUrl: 'https://admission.ucla.edu/apply/international-applicants',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants apply online to one program per application period; candidates for the DDS, MD, JD, LLM, SJD and MBA degrees apply through the relevant professional school websites.',
        sourceUrl: 'https://grad.ucla.edu/admissions/steps-to-apply/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants upload unofficial transcripts from all academic institutions attended into the Application for Graduate Admission, and submit official final academic records if admitted.',
        sourceUrl: 'https://grad.ucla.edu/admissions/international-applicants/',
      },
    ],
    sources: [
      {
        url: 'https://www.ucla.edu/academics/college-and-schools',
        label: 'College and Professional Schools',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.cs.ucla.edu/mission-statement-and-accreditation/',
        label: 'UCLA Samueli Computer Science Department',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.ucla.edu/apply/first-year/first-year-requirements',
        label: 'UCLA Undergraduate Admission — First-Year Requirements',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.ucla.edu/apply/international-applicants',
        label: 'UCLA Undergraduate Admission — International Applicants',
        readOn: '2026-11-26',
        section: 'admission-tests',
      },
      {
        url: 'https://admission.ucla.edu/apply',
        label: 'UCLA Undergraduate Admission — Apply',
        readOn: '2026-11-23',
      },
      {
        url: 'https://grad.ucla.edu/admissions/steps-to-apply/',
        label: 'UCLA Division of Graduate Education — Steps to Apply',
        readOn: '2026-11-24',
      },
      {
        url: 'https://grad.ucla.edu/admissions/international-applicants/',
        label: 'UCLA Division of Graduate Education — International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://grad.ucla.edu/admissions/english-requirements/',
        label: 'UCLA Division of Graduate Education — English Language Requirements',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'cmu',
    slug: 'carnegie-mellon-university',
    nameEn: 'Carnegie Mellon University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Pittsburgh',
    state: 'Pennsylvania',
    admissionExams: ['SAT / ACT (required by the Griffin School of Computer Science; test flexible in the other colleges named on the testing page, where SAT, ACT, IB, AP, A-Level or French Baccalaureate results may be submitted; the College of Fine Arts is test optional)', 'TOEFL / IELTS / Duolingo English Test / Cambridge English (international applicants whose native language is not English)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.cmu.edu',
    descriptionEn:
      'Carnegie Mellon University is a private research university in Pittsburgh, Pennsylvania, USA.',
    courses: [],
    organisation: [
      {
        name: 'Kenneth C. Griffin School of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.cmu.edu/academics/index.html',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.cmu.edu/academics/index.html',
      },
      {
        name: 'Mellon College of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.cmu.edu/academics/index.html',
      },
      {
        name: 'Tepper School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.cmu.edu/academics/index.html',
      },
      {
        name: 'College of Fine Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cmu.edu/academics/index.html',
      },
      {
        name: 'Dietrich College of Humanities & Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.cmu.edu/academics/index.html',
      },
      {
        name: 'Heinz College of Information Systems and Public Policy',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.cmu.edu/academics/index.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Carnegie Mellon through the Common Application, which the university uses exclusively; applications are submitted online.',
        sourceUrl: 'https://www.cmu.edu/admission/admission/apply',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants whose native language is not English submit official TOEFL, IELTS (or IELTS Online), Duolingo English Test or Cambridge English results; documents not written in English must come with an official translation.',
        sourceUrl: 'https://www.cmu.edu/admission/admission/international-applicants',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Each Carnegie Mellon graduate programme manages its own admissions process, including deadlines and requirements; applicants visit the website of the department they are interested in.',
        sourceUrl: 'https://www.cmu.edu/graduate/admissions/index.html',
      },
    ],
    sources: [
      {
        url: 'https://www.cmu.edu/admission/admission/standardized-testing',
        label: 'Standardized Testing Policy',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.cmu.edu/admission/admission/international-applicants',
        label: 'International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.cmu.edu/academics/index.html',
        label: 'Academics — Colleges and Schools',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.cmu.edu/admission/admission/apply',
        label: 'Undergraduate Admission',
        readOn: '2026-11-23',
      },
      {
        url: 'https://www.cmu.edu/graduate/admissions/index.html',
        label: 'Graduate Admissions',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'georgia-tech',
    slug: 'georgia-tech',
    nameEn: 'Georgia Institute of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'usa',
    country: 'usa',
    city: 'Atlanta',
    state: 'Georgia',
    admissionExams: ['SAT / ACT (all first-year applicants must submit at least one SAT or ACT result)', 'English proficiency by a University System of Georgia approved method (international undergraduate applicants; the Duolingo English Test does not meet it); TOEFL iBT / IELTS Academic (graduate applicants who do not qualify through a degree from an approved country; Duolingo and PTE are not accepted)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.gatech.edu',
    descriptionEn:
      'Georgia Institute of Technology is an institute of technology in Atlanta, Georgia, USA.',
    courses: [],
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.gatech.edu/academics/colleges-and-schools',
      },
      {
        name: 'College of Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.gatech.edu/academics/colleges-and-schools',
      },
      {
        name: 'College of Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gatech.edu/academics/colleges-and-schools',
      },
      {
        name: 'Scheller College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.gatech.edu/academics/colleges-and-schools',
      },
      {
        name: 'College of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.gatech.edu/academics/colleges-and-schools',
      },
      {
        name: 'Ivan Allen College of Liberal Arts',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.gatech.edu/academics/colleges-and-schools',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Georgia Tech uses only the Common App for first-year admission.',
        sourceUrl: 'https://admission.gatech.edu/first-year',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants follow the same process as all other applicants and show English proficiency by a University System of Georgia approved method; the Duolingo English Test is considered in review but does not meet that requirement.',
        sourceUrl: 'https://admission.gatech.edu/international/first-year',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants start their application through Georgia Tech Graduate Education, which publishes separate admissions checklists for domestic and international applicants.',
        sourceUrl: 'https://grad.gatech.edu/admissions',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants meet the English proficiency requirement through a post-secondary degree from an approved country or an approved test (TOEFL iBT or IELTS Academic); Duolingo and PTE are not accepted.',
        sourceUrl: 'https://grad.gatech.edu/english-proficiency',
      },
    ],
    sources: [
      {
        url: 'https://admission.gatech.edu/international/first-year',
        label: 'International First-Year Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.gatech.edu/academics/colleges-and-schools',
        label: 'Colleges and Schools',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admission.gatech.edu/first-year',
        label: 'First-Year Admission',
        readOn: '2026-11-23',
      },
      {
        url: 'https://grad.gatech.edu/english-proficiency',
        label: 'Graduate Education — English Proficiency',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admission.gatech.edu/first-year/standardized-tests',
        label: 'Undergraduate Admission — Standardized Tests',
        readOn: '2026-11-24',
      },
      {
        url: 'https://grad.gatech.edu/admissions',
        label: 'Graduate Education — Admissions',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'umich',
    slug: 'university-of-michigan-ann-arbor',
    nameEn: 'University of Michigan, Ann Arbor',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Ann Arbor',
    state: 'Michigan',
    admissionExams: ['SAT / ACT (optional for fall 2027 entry)', 'TOEFL / IELTS / PTE Academic / MET / ECPE / Cambridge C1 Advanced or C2 Proficiency (first-year applicants whose second language is English, unless exempt)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://umich.edu',
    descriptionEn:
      'University of Michigan, Ann Arbor is a public research university in Ann Arbor, Michigan, USA.',
    courses: [],
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines/application-changes',
      },
      {
        name: 'Computer Science (College of Engineering and College of Literature, Science, and the Arts)',
        specialization: 'computing',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines/application-changes',
      },
      {
        name: 'College of Literature, Science, and the Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines/application-changes',
      },
      {
        name: 'Ross School of Business',
        specialization: 'business',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines',
      },
      {
        name: 'Taubman College of Architecture and Urban Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines',
      },
      {
        name: 'Marsal Family School of Education',
        specialization: 'education',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines',
      },
      {
        name: 'School of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines/application-changes',
      },
      {
        name: 'School of Social Work',
        specialization: 'social-sciences',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines/application-changes',
      },
      {
        name: 'Law',
        specialization: 'law',
        sourceUrl: 'https://umich.edu/schools-colleges/',
      },
      {
        name: 'Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://umich.edu/schools-colleges/',
      },
      {
        name: 'Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://umich.edu/schools-colleges/',
      },
      {
        name: 'Public Policy',
        specialization: 'social-sciences',
        sourceUrl: 'https://umich.edu/schools-colleges/',
      },
      {
        name: 'Environment and Sustainability',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://umich.edu/schools-colleges/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply through the Common Application. The university is test-optional for fall 2027 entry, so SAT or ACT scores are considered only when the applicant chooses to submit them.',
        sourceUrl: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines/application-changes',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants apply through the Common Application. If English is their second language they submit a TOEFL, IELTS, ECPE, Cambridge C1 Advanced or C2 Proficiency, PTE Academic or MET score, unless they meet the stated SAT or ACT section scores and have recently completed at least four years of study in a listed English-speaking country.',
        sourceUrl: 'https://admissions.umich.edu/apply/international-applicants/exams-visas',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants to Rackham degree programmes (doctoral, master’s, dual degree and certificate) apply online through the Rackham Graduate School; these programmes are taught in nearly every school and college on the Ann Arbor campus.',
        sourceUrl: 'https://rackham.umich.edu/admissions/applying/',
      },
    ],
    sources: [
      {
        url: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines/application-changes',
        label: 'Application Changes — 2026-2027 cycle',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.umich.edu/apply/first-year-applicants/requirements-deadlines',
        label: 'First-year Requirements & Deadlines',
        readOn: '2026-11-24',
      },
      {
        url: 'https://admissions.umich.edu/apply/international-applicants/exams-visas',
        label: 'International Applicants — Exams & Visas',
        readOn: '2026-11-24',
      },
      {
        url: 'https://umich.edu/schools-colleges/',
        label: 'Schools & Colleges',
        readOn: '2026-11-24',
      },
      {
        url: 'https://rackham.umich.edu/admissions/applying/',
        label: 'Rackham Graduate School — Applying',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'northwestern',
    slug: 'northwestern-university',
    nameEn: 'Northwestern University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Evanston',
    state: 'Illinois',
    admissionExams: ['SAT / ACT (optional for first-year and transfer applicants)', 'TOEFL iBT / IELTS / Duolingo English Test (undergraduate applicants whose first language is not English or whose secondary schooling was not in English); TOEFL / IELTS (graduate applicants without a degree taught in English)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.northwestern.edu',
    descriptionEn:
      'Northwestern University is a private research university in Evanston, Illinois, USA.',
    courses: [],
    organisation: [
      {
        name: 'Weinberg College of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'McCormick School of Engineering and Applied Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.mccormick.northwestern.edu/computer-science/',
      },
      {
        name: 'Medill School of Journalism, Media, Integrated Marketing Communications',
        specialization: 'media-communication',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'School of Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'Bienen School of Music',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'School of Education and Social Policy',
        specialization: 'education',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'Kellogg School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'Pritzker School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
      {
        name: 'Feinberg School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.northwestern.edu/academics/index.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply to Northwestern University through the Common Application or Apply Coalition with Scoir, or as QuestBridge applicants, under Early Decision or Regular Decision.',
        sourceUrl: 'https://admissions.northwestern.edu/apply/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants use the same applications and submit official proof of English proficiency (Duolingo English Test, IELTS or TOEFL iBT) if their first language is not English or their secondary schooling has not been in English.',
        sourceUrl: 'https://admissions.northwestern.edu/apply/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The Graduate School at Northwestern University offers PhD and master\'s degrees in more than 70 disciplines; applicants confirm requirements with the individual program.',
        sourceUrl: 'https://www.tgs.northwestern.edu/admission/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'The Graduate School accepts TOEFL and IELTS scores taken no more than two years before the entry term, and does not require English test scores from applicants with a degree from an accredited institution where the language of instruction is English.',
        sourceUrl: 'https://www.tgs.northwestern.edu/admission/international/',
      },
    ],
    sources: [
      {
        url: 'https://www.northwestern.edu/academics/index.html',
        label: 'Academic Schools and Programs',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.northwestern.edu/apply/',
        label: 'Undergraduate Admissions — Apply',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.tgs.northwestern.edu/admission/international/',
        label: 'The Graduate School — International Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.mccormick.northwestern.edu/computer-science/',
        label: 'Northwestern Engineering — Computer Science',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.tgs.northwestern.edu/admission/',
        label: 'The Graduate School — Admission',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'duke',
    slug: 'duke-university',
    nameEn: 'Duke University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'Durham',
    state: 'North Carolina',
    established: 1924,
    admissionExams: ['SAT / ACT (test-optional for first-year and transfer applicants in the 2026-2027 admissions cycle)', 'TOEFL / IELTS / Duolingo / PTE Academic / Cambridge C1 Advanced or C2 Proficiency (undergraduate: recommended but not required for non-native English speakers); TOEFL / IELTS / Duolingo English Test (graduate applicants whose first language is not English, unless a waiver applies)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://duke.edu',
    descriptionEn:
      'Duke University is a private research university in Durham, North Carolina, USA, established in 1924.',
    courses: [],
    organisation: [
      {
        name: 'Trinity College of Arts & Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://duke.edu/academics/',
      },
      {
        name: 'Pratt School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://duke.edu/academics/',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://cs.duke.edu/about',
      },
      {
        name: 'Sanford School of Public Policy',
        specialization: 'social-sciences',
        sourceUrl: 'https://duke.edu/academics/',
      },
      {
        name: 'Nicholas School of the Environment',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://duke.edu/academics/',
      },
      {
        name: 'Fuqua School of Business',
        specialization: 'business',
        sourceUrl: 'https://duke.edu/academics/',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://duke.edu/academics/',
      },
      {
        name: 'Duke University School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://duke.edu/academics/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants choose Trinity College of Arts & Sciences or the Pratt School of Engineering and apply through the Common Application or, if eligible, the QuestBridge Application, under Early Decision or Regular Decision.',
        sourceUrl: 'https://admissions.duke.edu/apply/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International first-year applicants use the same applications; transcripts that need translation into English come with the original documents, and an English proficiency test is recommended but not required for non-native English speakers.',
        sourceUrl: 'https://admissions.duke.edu/apply/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The Duke University Graduate School is home to more than 80 PhD and master\'s programmes and an online application is available for it.',
        sourceUrl: 'https://gradschool.duke.edu/admissions/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Graduate applicants whose first language is not English submit TOEFL, IELTS or Duolingo English Test scores unless they qualify for a waiver; transcripts that are not in English need the original and a translation.',
        sourceUrl: 'https://gradschool.duke.edu/admissions/admissions-faqs/',
      },
    ],
    sources: [
      { url: 'https://www.duke.edu/about/', label: 'Duke University history in Durham', readOn: '2026-11-26' },
      {
        url: 'https://duke.edu/academics/',
        label: 'Academic Schools and Divisions',
        readOn: '2026-11-23',
      },
      {
        url: 'https://admissions.duke.edu/apply/',
        label: 'Undergraduate Admissions — Apply',
        readOn: '2026-11-24',
      },
      {
        url: 'https://gradschool.duke.edu/admissions/admissions-faqs/',
        label: 'The Graduate School — Admissions FAQs',
        readOn: '2026-11-24',
      },
      {
        url: 'https://cs.duke.edu/about',
        label: 'Duke Department of Computer Science',
        readOn: '2026-11-24',
      },
      {
        url: 'https://gradschool.duke.edu/admissions/',
        label: 'The Graduate School — Admissions',
        readOn: '2026-11-23',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'nyu',
    slug: 'new-york-university',
    nameEn: 'New York University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    city: 'New York',
    state: 'New York',
    admissionExams: ['SAT / ACT (optional through the 2027-28 application cycle)', 'TOEFL iBT / Duolingo English Test / IELTS Academic / PTE Academic / Cambridge C1 Advanced or C2 Proficiency (applicants whose first language is not English, unless exempt)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://www.nyu.edu',
    descriptionEn:
      'New York University is a private research university in New York, USA.',
    courses: [],
    organisation: [
      {
        name: 'College of Arts & Science',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Courant Institute School of Mathematics, Computing, and Data Science',
        specialization: 'computing',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Tandon School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Leonard N. Stern School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Grossman School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'College of Dentistry',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Rory Meyers College of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'School of Global Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Steinhardt School of Culture, Education, and Human Development',
        specialization: 'education',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Tisch School of the Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Robert F. Wagner Graduate School of Public Service',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
      {
        name: 'Silver School of Social Work',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.nyu.edu/academics/schools-and-colleges.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply through the Common Application. Standardized testing is optional, and some programmes in the Steinhardt School and the Tisch School of the Arts require an audition or portfolio.',
        sourceUrl: 'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants follow the same process. Applicants whose first language is not English generally submit a TOEFL iBT, Duolingo English Test, IELTS Academic, PTE Academic, or Cambridge C1 Advanced or C2 Proficiency result taken within the last two years; it is not required when their schooling for the three previous full academic years was taught entirely in English without English-language-support coursework.',
        sourceUrl: 'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests/english-language-testing.html',
      },
    ],
    sources: [
      {
        url: 'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html',
        label: 'First-Year Applicants',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests.html',
        label: 'Standardized Tests',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests/english-language-testing.html',
        label: 'English Language Testing',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.nyu.edu/academics/schools-and-colleges.html',
        label: 'Schools and Colleges',
        readOn: '2026-11-24',
      },
      {
        url: 'https://www.nyu.edu/about.html',
        label: 'About NYU',
        readOn: '2026-11-24',
      },
    ],
    lastVerified: '2026-11-24',
    contentUpdated: '2026-11-26',
  },

  // ─────────────────────────── Canada (8 existing, upgraded) ───────────────────────────
  {
    id: 'u-toronto',
    slug: 'university-of-toronto',
    nameEn: 'University of Toronto',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Toronto',
    state: 'Ontario',
    established: 1827,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'CAEL',
      'Cambridge English',
      'Duolingo English Test (undergraduate)',
      'PTE Academic (undergraduate)',
    ],
    applicationPlatform: 'OUAC (undergraduate) / School of Graduate Studies (graduate)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.utoronto.ca/',
    descriptionEn: 'University of Toronto is a public research university in Toronto, Ontario, Canada, established in 1827.',
    courses: [],
    organisation: [
      { name: 'Applied Science & Engineering', specialization: 'engineering', sourceUrl: 'https://www.utoronto.ca/academics/academic-units' },
      { name: 'Department of Computer Science', specialization: 'computing', sourceUrl: 'https://web.cs.toronto.edu/welcome-from-the-chair' },
      { name: 'Arts & Science', specialization: 'arts-humanities', sourceUrl: 'https://www.utoronto.ca/academics/academic-units' },
      { name: 'Architecture, Landscape & Design', specialization: 'architecture-design', sourceUrl: 'https://www.utoronto.ca/academics/academic-units' },
      { name: 'Management', specialization: 'business', sourceUrl: 'https://www.utoronto.ca/academics/academic-units' },
      { name: 'Law', specialization: 'law', sourceUrl: 'https://www.utoronto.ca/academics/academic-units' },
      { name: 'Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.utoronto.ca/academics/academic-units' },
      { name: 'Education', specialization: 'education', sourceUrl: 'https://www.utoronto.ca/academics/academic-units' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Submit your initial undergraduate application through the Ontario Universities’ Application Centre (OUAC), then complete follow-up steps in the Join U of T or Engineering applicant portal.',
        sourceUrl: 'https://future.utoronto.ca/how-to-apply',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Apply through the OUAC and check whether you need to submit an accepted English proficiency test (including IELTS, TOEFL, Duolingo, CAEL, PTE, or Cambridge) or qualify for an exemption.',
        sourceUrl: 'https://future.utoronto.ca/english-language-requirements',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Check the School of Graduate Studies minimum degree and average requirements alongside the specific requirements set by your target graduate unit.',
        sourceUrl: 'https://www.sgs.utoronto.ca/future-students/admission-application-requirements/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Applicants from universities outside Canada where English is not the primary language of instruction submit an accepted graduate English test such as TOEFL, IELTS, CAEL, or Cambridge.',
        sourceUrl: 'https://www.sgs.utoronto.ca/future-students/admission-application-requirements/english-language-proficiency-testing/',
      },
    ],
    sources: [
      { url: 'https://www.utoronto.ca/about-u-of-t', label: 'Institutional overview and 1827 founding', readOn: '2026-11-25' },
      { url: 'https://www.utoronto.ca/academics/academic-units', label: 'Faculties and academic divisions', readOn: '2026-11-25' },
      { url: 'https://future.utoronto.ca/english-language-requirements', label: 'Undergraduate English language requirements', readOn: '2026-11-25' },
      { url: 'https://www.sgs.utoronto.ca/future-students/admission-application-requirements/english-language-proficiency-testing/', label: 'School of Graduate Studies English proficiency testing', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'mcgill',
    slug: 'mcgill-university',
    nameEn: 'McGill University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Montreal',
    state: 'Quebec',
    established: 1821,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'Duolingo English Test',
      'PTE Academic',
      'CAEL (undergraduate)',
      'Cambridge English (undergraduate)',
    ],
    applicationPlatform: 'Direct via McGill',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.mcgill.ca/',
    descriptionEn: 'McGill University is a public research university in Montreal, Quebec, Canada, established in 1821.',
    courses: [],
    organisation: [
      { name: 'Faculty of Engineering', specialization: 'engineering', sourceUrl: 'https://www.mcgill.ca/faculties/' },
      { name: 'School of Computer Science', specialization: 'computing', sourceUrl: 'https://www.cs.mcgill.ca/about/' },
      { name: 'Faculty of Science', specialization: 'natural-sciences', sourceUrl: 'https://www.mcgill.ca/faculties/' },
      { name: 'Faculty of Medicine and Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.mcgill.ca/faculties/' },
      { name: 'Desautels Faculty of Management', specialization: 'business', sourceUrl: 'https://www.mcgill.ca/faculties/' },
      { name: 'Faculty of Law', specialization: 'law', sourceUrl: 'https://www.mcgill.ca/faculties/' },
      { name: 'Faculty of Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.mcgill.ca/faculties/' },
      { name: 'Faculty of Agricultural and Environmental Sciences', specialization: 'agriculture-environment', sourceUrl: 'https://www.mcgill.ca/faculties/' },
      { name: 'Faculty of Education', specialization: 'education', sourceUrl: 'https://www.mcgill.ca/faculties/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply directly through McGill Undergraduate Admissions, checking eligibility and deadlines for your educational background and chosen programme.',
        sourceUrl: 'https://www.mcgill.ca/undergraduate-admissions/apply',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Apply directly through McGill and confirm whether you qualify for an English exemption or must submit an accepted test such as IELTS, TOEFL, Duolingo, CAEL, PTE, or Cambridge.',
        sourceUrl: 'https://www.mcgill.ca/undergraduate-admissions/apply/english-proficiency',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply directly through McGill Future Graduate Students after checking programme-specific requirements and department deadlines.',
        sourceUrl: 'https://www.mcgill.ca/gradapplicants/how-apply',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Review international credential equivalencies and check whether your graduate programme requires an accepted English test such as TOEFL, IELTS, Duolingo, or PTE.',
        sourceUrl: 'https://www.mcgill.ca/gradapplicants/how-apply/you-apply-mcgill/proficiency',
      },
    ],
    sources: [
      { url: 'https://www.mcgill.ca/about/', label: 'About McGill and 1821 public university founding', readOn: '2026-11-25' },
      { url: 'https://www.mcgill.ca/faculties/', label: 'Faculties and schools directory', readOn: '2026-11-25' },
      { url: 'https://www.mcgill.ca/undergraduate-admissions/apply/english-proficiency', label: 'Undergraduate English language proficiency requirements', readOn: '2026-11-25' },
      { url: 'https://www.mcgill.ca/gradapplicants/how-apply/you-apply-mcgill/proficiency', label: 'Graduate English language proficiency requirements', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'ubc',
    slug: 'university-of-british-columbia',
    nameEn: 'University of British Columbia',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Vancouver',
    state: 'British Columbia',
    established: 1908,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'Duolingo English Test',
      'CAEL',
      'PTE Academic',
      'Cambridge English (undergraduate)',
    ],
    applicationPlatform: 'EducationPlannerBC (undergraduate) / Direct via UBC (graduate)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ubc.ca/',
    descriptionEn: 'University of British Columbia is a public research university in Vancouver, British Columbia, Canada, established in 1908.',
    courses: [],
    organisation: [
      { name: 'Faculty of Applied Science', specialization: 'engineering', sourceUrl: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html' },
      { name: 'Department of Computer Science', specialization: 'computing', sourceUrl: 'https://www.cs.ubc.ca/about' },
      { name: 'Faculty of Science', specialization: 'natural-sciences', sourceUrl: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html' },
      { name: 'Faculty of Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html' },
      { name: 'Sauder School of Business', specialization: 'business', sourceUrl: 'https://www.sauder.ubc.ca/about-ubc-sauder' },
      { name: 'Peter A. Allard School of Law', specialization: 'law', sourceUrl: 'https://allard.ubc.ca/about-us' },
      { name: 'Faculty of Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html' },
      { name: 'Faculty of Forestry & Environmental Stewardship', specialization: 'agriculture-environment', sourceUrl: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html' },
      { name: 'School of Architecture and Landscape Architecture', specialization: 'architecture-design', sourceUrl: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html' },
      { name: 'Faculty of Education', specialization: 'education', sourceUrl: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Submit your undergraduate application through EducationPlannerBC, choosing from programmes at UBC’s Vancouver and Okanagan campuses.',
        sourceUrl: 'https://you.ubc.ca/applying-ubc/how-to-apply/application/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Meet UBC’s English Language Admission Standard through qualifying study or an accepted test such as IELTS, TOEFL, Duolingo, CAEL, PTE, or Cambridge.',
        sourceUrl: 'https://you.ubc.ca/applying-ubc/requirements/english-language-competency/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Complete the online UBC Graduate and Postdoctoral Studies application after reviewing the pre-application checklist for your target campus and programme.',
        sourceUrl: 'https://www.grad.ubc.ca/prospective-students/application-admission/apply-online',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Applicants from universities outside Canada where English is not the primary language of instruction submit an accepted test such as TOEFL, IELTS, CAEL, PTE, or Duolingo.',
        sourceUrl: 'https://www.grad.ubc.ca/prospective-students/application-admission/english-language-test',
      },
    ],
    sources: [
      { url: 'https://vancouver.calendar.ubc.ca/establishment-and-constitution/introduction', label: 'UBC Academic Calendar: 1908 establishment Act and 1915 opening', readOn: '2026-11-25' },
      { url: 'https://www.ubc.ca/our-campuses/vancouver/directories/faculties-schools.html', label: 'Faculties and schools directory', readOn: '2026-11-25' },
      { url: 'https://you.ubc.ca/applying-ubc/requirements/english-language-competency/', label: 'Undergraduate English language competency requirements', readOn: '2026-11-25' },
      { url: 'https://www.grad.ubc.ca/prospective-students/application-admission/english-language-test', label: 'Graduate English language test requirements', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'waterloo',
    slug: 'university-of-waterloo',
    nameEn: 'University of Waterloo',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Waterloo',
    state: 'Ontario',
    established: 1957,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'PTE Academic',
      'Cambridge English',
      'Duolingo English Test (undergraduate)',
      'CAEL (graduate)',
    ],
    applicationPlatform: 'OUAC (undergraduate) / Direct via Waterloo (graduate)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://uwaterloo.ca/',
    descriptionEn: 'University of Waterloo is a public research university in Waterloo, Ontario, Canada, established in 1957.',
    courses: [],
    organisation: [
      { name: 'Faculty of Engineering', specialization: 'engineering', sourceUrl: 'https://uwaterloo.ca/faculties-academics' },
      { name: 'David R. Cheriton School of Computer Science', specialization: 'computing', sourceUrl: 'https://cs.uwaterloo.ca/about' },
      { name: 'Faculty of Mathematics', specialization: 'mathematics', sourceUrl: 'https://uwaterloo.ca/faculties-academics' },
      { name: 'Faculty of Science', specialization: 'natural-sciences', sourceUrl: 'https://uwaterloo.ca/faculties-academics' },
      { name: 'Faculty of Arts', specialization: 'arts-humanities', sourceUrl: 'https://uwaterloo.ca/faculties-academics' },
      { name: 'Faculty of Environment', specialization: 'agriculture-environment', sourceUrl: 'https://uwaterloo.ca/faculties-academics' },
      { name: 'Faculty of Health', specialization: 'medicine-health', sourceUrl: 'https://uwaterloo.ca/faculties-academics' },
      { name: 'School of Architecture', specialization: 'architecture-design', sourceUrl: 'https://uwaterloo.ca/faculties-academics' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply for full-time undergraduate admission through the Ontario Universities’ Application Centre (OUAC), selecting the co-op option where offered.',
        sourceUrl: 'https://uwaterloo.ca/future-students/admissions/how-to-apply',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'If your four most recent years of full-time education were not in an English-language school system, submit an accepted test such as IELTS, TOEFL, Duolingo, PTE, or Cambridge.',
        sourceUrl: 'https://uwaterloo.ca/future-students/admissions/english-language-requirements',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Review minimum academic requirements and supervisor expectations for your target programme, then submit your graduate application online.',
        sourceUrl: 'https://uwaterloo.ca/future-graduate-students/admissions/how-to-apply',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Check international degree equivalencies and graduate English proficiency options (including TOEFL, IELTS, CAEL, PTE, or Cambridge) unless exempt.',
        sourceUrl: 'https://uwaterloo.ca/future-graduate-students/admissions/admission-and-english-language-proficiency-requirements',
      },
    ],
    sources: [
      { url: 'https://uwaterloo.ca/about/', label: 'About Waterloo and 1957 opening', readOn: '2026-11-25' },
      { url: 'https://uwaterloo.ca/faculties-academics', label: 'Faculties, schools, and academic departments', readOn: '2026-11-25' },
      { url: 'https://uwaterloo.ca/future-students/admissions/english-language-requirements', label: 'Undergraduate English language requirements', readOn: '2026-11-25' },
      { url: 'https://uwaterloo.ca/future-graduate-students/admissions/admission-and-english-language-proficiency-requirements', label: 'Graduate admission and English language proficiency requirements', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'mcmaster',
    slug: 'mcmaster-university',
    nameEn: 'McMaster University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Hamilton',
    state: 'Ontario',
    established: 1887,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'Duolingo English Test (undergraduate)',
      'CAEL (undergraduate)',
      'PTE Academic (undergraduate)',
      'Cambridge English (undergraduate)',
    ],
    applicationPlatform: 'OUAC (undergraduate) / Direct via McMaster (graduate)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.mcmaster.ca/',
    descriptionEn: 'McMaster University is a public research university in Hamilton, Ontario, Canada, established in 1887.',
    courses: [],
    organisation: [
      { name: 'Faculty of Engineering', specialization: 'engineering', sourceUrl: 'https://www.eng.mcmaster.ca/cas/' },
      { name: 'Department of Computing and Software', specialization: 'computing', sourceUrl: 'https://www.eng.mcmaster.ca/cas/' },
      { name: 'Faculty of Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://gs.mcmaster.ca/programs/' },
      { name: 'DeGroote School of Business', specialization: 'business', sourceUrl: 'https://gs.mcmaster.ca/programs/' },
      { name: 'Faculty of Science', specialization: 'natural-sciences', sourceUrl: 'https://gs.mcmaster.ca/programs/' },
      { name: 'Faculty of Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://gs.mcmaster.ca/programs/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Compare direct-entry undergraduate programme requirements and follow McMaster’s step-by-step application process before the posted deadlines.',
        sourceUrl: 'https://future.mcmaster.ca/apply/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Apply through OUAC and submit an accepted English proficiency test (including IELTS, TOEFL, Duolingo, CAEL, PTE, or Cambridge) unless granted an exemption.',
        sourceUrl: 'https://future.mcmaster.ca/apply/requirements/english-proficiency/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Complete the online School of Graduate Studies application and check programme-specific academic and document requirements.',
        sourceUrl: 'https://gs.mcmaster.ca/how-to-apply/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Apply through the online School of Graduate Studies portal and confirm international credential and English test thresholds directly with your target graduate department.',
        sourceUrl: 'https://gs.mcmaster.ca/how-to-apply/',
      },
    ],
    sources: [
      { url: 'https://provost.mcmaster.ca/teaching-learning/history-of-teaching-innovation/', label: 'Office of the Provost: McMaster founding in 1887', readOn: '2026-11-25' },
      { url: 'https://gs.mcmaster.ca/programs/', label: 'Graduate programmes by faculty and school', readOn: '2026-11-25' },
      { url: 'https://future.mcmaster.ca/apply/requirements/english-proficiency/', label: 'Undergraduate English proficiency requirements', readOn: '2026-11-25' },
      { url: 'https://gs.mcmaster.ca/how-to-apply/', label: 'School of Graduate Studies application guide', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'queens',
    slug: 'queens-university',
    nameEn: 'Queen\'s University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Kingston',
    state: 'Ontario',
    established: 1841,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'Duolingo English Test',
      'CAEL',
      'PTE Academic',
      'Cambridge English',
    ],
    applicationPlatform: 'OUAC / Common App / Queen\'s International Portal (undergraduate) / Direct (graduate)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.queensu.ca/',
    descriptionEn: 'Queen\'s University is a public research university in Kingston, Ontario, Canada, established in 1841.',
    courses: [],
    organisation: [
      { name: 'Smith Engineering', specialization: 'engineering', sourceUrl: 'https://www.queensu.ca/academics' },
      { name: 'School of Computing', specialization: 'computing', sourceUrl: 'https://www.cs.queensu.ca/about/' },
      { name: 'Arts and Science', specialization: 'arts-humanities', sourceUrl: 'https://www.queensu.ca/academics' },
      { name: 'Smith Business', specialization: 'business', sourceUrl: 'https://www.queensu.ca/academics' },
      { name: 'Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.queensu.ca/academics' },
      { name: 'Law', specialization: 'law', sourceUrl: 'https://www.queensu.ca/academics' },
      { name: 'Education', specialization: 'education', sourceUrl: 'https://www.queensu.ca/academics' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants from within Canada apply through the Ontario Universities’ Application Centre (OUAC); international applicants outside Canada may use OUAC, Common App, or Queen’s International Application Portal.',
        sourceUrl: 'https://www.queensu.ca/admission/applying/how-to-apply',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'If you did not study in an English-speaking country or English is not your first language, demonstrate proficiency via an accepted test (IELTS, TOEFL, Duolingo, CAEL, PTE, or Cambridge) or a QBridge pathway unless waived.',
        sourceUrl: 'https://www.queensu.ca/admission/applicants/english-proficiency',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Choose a graduate programme through the School of Graduate Studies and Postdoctoral Affairs and submit your online application with required documents.',
        sourceUrl: 'https://www.queensu.ca/grad-postdoc/grad-studies/apply',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Apply through the School of Graduate Studies and Postdoctoral Affairs and check accepted graduate English tests (including IELTS, TOEFL, Duolingo, CAEL, PTE, and Cambridge).',
        sourceUrl: 'https://www.queensu.ca/grad-postdoc/grad-studies/apply',
      },
    ],
    sources: [
      { url: 'https://www.queensu.ca/about', label: 'About Queen’s University and 1841 establishment', readOn: '2026-11-25' },
      { url: 'https://www.queensu.ca/academics', label: 'Academic faculties and schools', readOn: '2026-11-25' },
      { url: 'https://www.queensu.ca/admission/applying/how-to-apply', label: 'Undergraduate application channels (OUAC, Common App, direct)', readOn: '2026-11-25' },
      { url: 'https://www.queensu.ca/admission/applicants/english-proficiency', label: 'Undergraduate English proficiency requirements', readOn: '2026-11-25' },
      { url: 'https://www.queensu.ca/grad-postdoc/grad-studies/apply', label: 'Graduate application steps and English tests', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'u-alberta',
    slug: 'university-of-alberta',
    nameEn: 'University of Alberta',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Edmonton',
    state: 'Alberta',
    established: 1908,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'Duolingo English Test',
      'CAEL',
      'PTE Academic',
      'Cambridge English',
    ],
    applicationPlatform: 'Direct via University of Alberta',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ualberta.ca/en/about/index.html',
    descriptionEn: 'University of Alberta is a public research university in Edmonton, Alberta, Canada, established in 1908.',
    courses: [],
    instructionNote: {
      text: 'Instruction is primarily in English, alongside French-language degree programmes offered at Campus Saint-Jean in Edmonton.',
      sourceUrl: 'https://www.ualberta.ca/en/about/index.html',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'Faculty of Engineering', specialization: 'engineering', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
      { name: 'Department of Computing Science', specialization: 'computing', sourceUrl: 'https://www.ualberta.ca/en/computing-science/index.html' },
      { name: 'Faculty of Science', specialization: 'natural-sciences', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
      { name: 'Faculty of Medicine + Dentistry', specialization: 'medicine-health', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
      { name: 'Alberta School of Business', specialization: 'business', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
      { name: 'Faculty of Law', specialization: 'law', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
      { name: 'Faculty of Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
      { name: 'Faculty of Agricultural, Life + Environmental Sciences', specialization: 'agriculture-environment', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
      { name: 'Faculty of Education', specialization: 'education', sourceUrl: 'https://www.ualberta.ca/en/faculties/index.html' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Submit your undergraduate application directly to the University of Alberta, reporting completed and planned secondary courses.',
        sourceUrl: 'https://www.ualberta.ca/en/admissions/how-to-apply/index.html',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'All undergraduate applicants must meet language proficiency requirements through qualifying schooling or an accepted test such as IELTS, TOEFL, Duolingo, CAEL, PTE, or Cambridge.',
        sourceUrl: 'https://www.ualberta.ca/en/admissions/how-to-apply/admission-requirements/language-requirements/index.html',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Select a graduate programme, review entrance requirements, prepare documents, and apply online through the Faculty of Graduate & Postdoctoral Studies.',
        sourceUrl: 'https://www.ualberta.ca/en/graduate-studies/admissions-programs/apply/index.html',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants demonstrate English proficiency at application via recognized English-medium study or accepted tests such as IELTS, TOEFL, Duolingo, CAEL, PTE, or Cambridge.',
        sourceUrl: 'https://www.ualberta.ca/en/graduate-studies/admissions-programs/apply/international-academic-requirements/english-language-proficiency/index.html',
      },
    ],
    sources: [
      { url: 'https://www.ualberta.ca/en/engineering/about/history-governance/centenary-celebration.html', label: 'University of Alberta 1908 founding history', readOn: '2026-11-25' },
      { url: 'https://www.ualberta.ca/en/faculties/index.html', label: 'Colleges and faculties directory', readOn: '2026-11-25' },
      { url: 'https://www.ualberta.ca/en/admissions/how-to-apply/admission-requirements/language-requirements/index.html', label: 'Undergraduate language requirements', readOn: '2026-11-25' },
      { url: 'https://www.ualberta.ca/en/graduate-studies/admissions-programs/apply/international-academic-requirements/english-language-proficiency/index.html', label: 'Graduate English language proficiency requirements', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'u-montreal',
    slug: 'university-of-montreal',
    nameEn: 'Université de Montréal',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    city: 'Montreal',
    state: 'Quebec',
    established: 1878,
    admissionExams: [
      'TCF (French proficiency)',
      'TEF (French proficiency)',
      'DELF / DALF (French proficiency)',
    ],
    applicationPlatform: 'Direct via Université de Montréal',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.umontreal.ca/en/udem/',
    descriptionEn: 'Université de Montréal is a public research university in Montreal, Quebec, Canada, established in 1878.',
    courses: [],
    instructionNote: {
      text: 'Université de Montréal is a French-language university; most degree programmes require French proficiency, while selected graduate programmes are open to English-speaking students.',
      sourceUrl: 'https://admission.umontreal.ca/en/graduate-programs/programs-open-to-english-speaking-students/',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'Faculty of Arts and Science', specialization: 'arts-humanities', sourceUrl: 'https://www.umontreal.ca/en/faculties-and-schools/' },
      { name: 'Département d\'informatique et de recherche opérationnelle', specialization: 'computing', sourceUrl: 'https://diro.umontreal.ca/english/home/' },
      { name: 'Faculty of Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.umontreal.ca/en/faculties-and-schools/' },
      { name: 'Faculty of Law', specialization: 'law', sourceUrl: 'https://www.umontreal.ca/en/faculties-and-schools/' },
      { name: 'Faculty of Environmental Design', specialization: 'architecture-design', sourceUrl: 'https://www.umontreal.ca/en/faculties-and-schools/' },
      { name: 'Faculty of Education', specialization: 'education', sourceUrl: 'https://www.umontreal.ca/en/faculties-and-schools/' },
      { name: 'School of Public Health', specialization: 'medicine-health', sourceUrl: 'https://www.umontreal.ca/en/faculties-and-schools/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Select your programme, verify eligibility conditions and official deadlines, and submit your undergraduate application online directly to Université de Montréal.',
        sourceUrl: 'https://admission.umontreal.ca/en/admissions/submitting-your-application/submit-an-application/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Check country-specific academic eligibility and meet the university’s French proficiency requirement using an accepted French test such as TCF, TEF, DELF, or DALF where required.',
        sourceUrl: 'https://admission.umontreal.ca/futur-etudiant/article/tests-de-francais-udem/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Verify graduate programme prerequisites and deadlines, then submit your application directly online to Université de Montréal.',
        sourceUrl: 'https://admission.umontreal.ca/en/admissions/submitting-your-application/submit-an-application/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Check whether your intended graduate programme requires French proficiency or is listed among Université de Montréal’s graduate programmes open to English-speaking students.',
        sourceUrl: 'https://admission.umontreal.ca/en/graduate-programs/programs-open-to-english-speaking-students/',
      },
    ],
    sources: [
      { url: 'https://www.umontreal.ca/en/udem/', label: 'About Université de Montréal and 1878 founding', readOn: '2026-11-25' },
      { url: 'https://www.umontreal.ca/en/faculties-and-schools/', label: '13 faculties and schools directory', readOn: '2026-11-25' },
      { url: 'https://admission.umontreal.ca/futur-etudiant/article/tests-de-francais-udem/', label: 'Accepted French proficiency tests (TCF, TEF, DELF, DALF)', readOn: '2026-11-25' },
      { url: 'https://admission.umontreal.ca/en/graduate-programs/programs-open-to-english-speaking-students/', label: 'Graduate programmes open to English-speaking students', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },

  // ─────────────────────────── UK & Ireland (12) ───────────────────────────
  {
    id: 'oxford',
    slug: 'university-of-oxford',
    nameEn: 'University of Oxford',
    type: 'research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Oxford',
    state: 'England',
    established: 1096,
    // 2027 entry (ox.ac.uk admissions tests page, read 30 Sep 2026): UCAT for
    // Medicine and Graduate-entry Medicine, LNAT for Law, and the UAT-UK tests —
    // ESAT, TMUA or TARA — for other listed courses; not every course has a test.
    // Neither the BMAT nor the TSA is on that list any more.
    admissionExams: ['A-Levels / IB', 'UCAT (Medicine)', 'LNAT (Law)', 'ESAT / TMUA / TARA (UAT-UK tests, by course)', 'IELTS', 'TOEFL'],
    applicationPlatform: 'UCAS',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.ox.ac.uk',
    descriptionEn:
      'The oldest English-speaking university in the world. Oxford uses a tutorial system where students meet weekly in groups of one to three with their tutor. Depending on the course, applicants may also need to take an admissions test or send written work, and shortlisted applicants are interviewed online in December.',
    courses: ['Philosophy, Politics & Economics (PPE)', 'Mathematics', 'Computer Science', 'Medicine', 'Classics', 'Law'],
  },
  {
    id: 'cambridge',
    slug: 'university-of-cambridge',
    nameEn: 'University of Cambridge',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Cambridge',
    state: 'England',
    established: 1209,
    // 2027 entry (undergraduate.study.cam.ac.uk admission tests and STEP pages):
    // UCAT for Medicine, LNAT for Law, ESAT or TMUA for the courses that set them;
    // STEP is part of almost all Mathematics offers.
    admissionExams: ['A-Levels / IB', 'UCAT (Medicine)', 'LNAT (Law)', 'ESAT / TMUA (by course)', 'STEP (Mathematics offers)', 'IELTS', 'TOEFL'],
    applicationPlatform: 'UCAS + My Cambridge Application (undergraduate); Applicant Portal (postgraduate)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.cam.ac.uk',
    descriptionEn:
      'University of Cambridge is a public research university in Cambridge, England, UK, established in 1209.',
    courses: [],
    organisation: [
      {
        name: 'School of Arts and Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'Faculty of Architecture and History of Art',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'School of the Humanities and Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'School of the Biological Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'Faculty of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'School of Clinical Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'Department of Engineering (School of Technology)',
        specialization: 'engineering',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'Department of Computer Science and Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
      {
        name: 'Cambridge Judge Business School',
        specialization: 'business',
        sourceUrl: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants submit a UCAS application by the October Cambridge deadline, complete the My Cambridge Application questionnaire, and sit any required admissions assessment before college interviews.',
        sourceUrl: 'https://www.cst.cam.ac.uk/admissions/undergraduate',
        readOn: '2026-11-29',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'UK postgraduate taught and research applicants apply directly online to the University of Cambridge by the course and funding deadlines.',
        sourceUrl: 'https://www.cst.cam.ac.uk/admissions/postgraduate',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate applicants apply through UCAS by the October deadline, submit the My Cambridge Application form, and meet course-specific admissions test and English requirements.',
        sourceUrl: 'https://www.cst.cam.ac.uk/admissions/undergraduate',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International postgraduate applicants apply directly through Cambridge’s online postgraduate application system, providing transcripts, references, and English proficiency evidence where required.',
        sourceUrl: 'https://www.cst.cam.ac.uk/admissions/postgraduate',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.cam.ac.uk/about-the-university/history',
        label: 'History (Established in 1209) — University of Cambridge',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.cam.ac.uk/colleges-and-departments/department-a-z',
        label: 'Schools, Faculties and Departments A–Z — University of Cambridge',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.cst.cam.ac.uk/admissions/undergraduate',
        label: 'Undergraduate admissions — Department of Computer Science and Technology, Cambridge',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.cst.cam.ac.uk/admissions/postgraduate',
        label: 'Postgraduate admissions — Department of Computer Science and Technology, Cambridge',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'imperial',
    slug: 'imperial-college-london',
    nameEn: 'Imperial College London',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'London',
    state: 'England',
    established: 1907,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Medicine)', 'ESAT / TMUA (by course)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.imperial.ac.uk',
    descriptionEn:
      'Imperial College London is a public research university in London, England, UK, established in 1907.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.imperial.ac.uk/faculties-and-departments/',
      },
      {
        name: 'Department of Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.imperial.ac.uk/faculties-and-departments/',
      },
      {
        name: 'Dyson School of Design Engineering',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.imperial.ac.uk/faculties-and-departments/',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.imperial.ac.uk/faculties-and-departments/',
      },
      {
        name: 'Faculty of Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.imperial.ac.uk/faculties-and-departments/',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.imperial.ac.uk/faculties-and-departments/',
      },
      {
        name: 'Imperial Business School',
        specialization: 'business',
        sourceUrl: 'https://www.imperial.ac.uk/faculties-and-departments/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply online for bachelor’s and integrated master’s degrees at Imperial College London through UCAS.',
        sourceUrl: 'https://www.imperial.ac.uk/study/apply/undergraduate/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and doctoral programmes register for a My Imperial account and apply directly online to Imperial College London.',
        sourceUrl: 'https://www.imperial.ac.uk/study/apply/postgraduate-taught/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate courses and directly through the My Imperial application portal for postgraduate degrees, meeting course academic, admissions test and English language requirements.',
        sourceUrl: 'https://www.imperial.ac.uk/study/international-students/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.imperial.ac.uk/about/',
        label: 'About Imperial (Founded in 1907) — Imperial College London',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.imperial.ac.uk/faculties-and-departments/',
        label: 'Faculties and departments — Imperial College London',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.imperial.ac.uk/study/apply/undergraduate/',
        label: 'Apply undergraduate — Imperial College London',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.imperial.ac.uk/study/apply/postgraduate-taught/',
        label: 'Apply postgraduate taught — Imperial College London',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'ucl',
    slug: 'university-college-london',
    nameEn: 'University College London',
    type: 'research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'London',
    state: 'England',
    established: 1826,
    admissionExams: ['A-Levels / IB', 'IELTS', 'TOEFL'],
    applicationPlatform: 'UCAS',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ucl.ac.uk',
    descriptionEn:
      'UCL is a multidisciplinary public research university in Bloomsbury, central London, and a constituent college of the University of London, offering undergraduate, master\'s, and doctoral programmes across the sciences, engineering, medicine, architecture, law, and the humanities.',
    courses: ['Computer Science', 'Architecture (Bartlett)', 'Economics', 'Medicine', 'Law'],
  },
  {
    id: 'lse',
    slug: 'london-school-of-economics',
    nameEn: 'London School of Economics and Political Science',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'London',
    state: 'England',
    established: 1895,
    admissionExams: ['A-Levels / IB (UCAS)', 'LNAT (Law)', 'TMUA (Economics & Mathematics courses)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.lse.ac.uk',
    descriptionEn:
      'London School of Economics and Political Science is a public research university in London, England, UK, established in 1895.',
    courses: [],
    organisation: [
      {
        name: 'Department of Accounting',
        specialization: 'business',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Data Science Institute',
        specialization: 'computing',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Economic History',
        specialization: 'arts-humanities',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Finance',
        specialization: 'business',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Geography and Environment',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Government',
        specialization: 'social-sciences',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Health Policy',
        specialization: 'medicine-health',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of International Relations',
        specialization: 'social-sciences',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'LSE Law School',
        specialization: 'law',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Management',
        specialization: 'business',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Media and Communications',
        specialization: 'media-communication',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
      {
        name: 'Department of Statistics',
        specialization: 'mathematics',
        sourceUrl: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'LSE receives all applications for undergraduate degree study online via UCAS and does not consider undergraduate applications made directly to the School.',
        sourceUrl: 'https://www.lse.ac.uk/study-at-lse/Undergraduate/Prospective-Students/How-to-Apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for taught master’s and graduate research programmes apply directly online to LSE through the Graduate Admissions online application system.',
        sourceUrl: 'https://www.lse.ac.uk/study-at-lse/Graduate/Prospective-students/How-to-Apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate programmes and directly online through LSE Graduate Admissions for master’s and doctoral programmes, meeting country-specific academic and English language requirements.',
        sourceUrl: 'https://www.lse.ac.uk/study-at-lse/international-students',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.lse.ac.uk/about-lse/our-history',
        label: 'LSE history — London School of Economics and Political Science',
        readOn: '2026-11-22',
      },
      {
        url: 'https://info.lse.ac.uk/Staff/Departments-and-Institutes',
        label: 'Departments and Institutes — London School of Economics and Political Science',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.lse.ac.uk/study-at-lse/Undergraduate/Prospective-Students/How-to-Apply',
        label: 'Undergraduate: How to apply — London School of Economics and Political Science',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.lse.ac.uk/study-at-lse/Graduate/Prospective-students/How-to-Apply',
        label: 'Graduate: How to apply — London School of Economics and Political Science',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'edinburgh',
    slug: 'university-of-edinburgh',
    nameEn: 'University of Edinburgh',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Edinburgh',
    state: 'Scotland',
    established: 1583,
    admissionExams: ['Scottish Highers / A-Levels / IB (UCAS)', 'UCAT (Medicine)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ed.ac.uk',
    descriptionEn:
      'University of Edinburgh is a public research university in Edinburgh, Scotland, UK, established in 1583.',
    courses: [],
    organisation: [
      {
        name: 'College of Arts, Humanities & Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'University of Edinburgh Business School',
        specialization: 'business',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'Edinburgh College of Art',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'Moray House School of Education and Sport',
        specialization: 'education',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'Edinburgh Law School',
        specialization: 'law',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'School of Social and Political Science',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'College of Medicine & Veterinary Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'Edinburgh Medical School',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'Royal (Dick) School of Veterinary Studies',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'College of Science & Engineering',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'School of Informatics',
        specialization: 'computing',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
      {
        name: 'School of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applications for full-time undergraduate degrees at the University of Edinburgh are submitted online through UCAS (part-time undergraduate applicants apply directly to the University).',
        sourceUrl: 'https://study.ed.ac.uk/undergraduate/applying',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and postgraduate research degrees apply directly online via the University of Edinburgh degree finder.',
        sourceUrl: 'https://study.ed.ac.uk/postgraduate/applying',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through UCAS for full-time undergraduate study (or directly for the International Foundation Programme) and online via the University of Edinburgh degree finder for postgraduate programmes.',
        sourceUrl: 'https://study.ed.ac.uk/undergraduate/entry-requirements/international-qualifications',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.ed.ac.uk/about/our-history',
        label: 'Our history — The University of Edinburgh',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.ed.ac.uk/schools-departments/colleges-schools',
        label: 'Colleges and schools — The University of Edinburgh',
        readOn: '2026-11-22',
      },
      {
        url: 'https://study.ed.ac.uk/undergraduate/applying',
        label: 'Undergraduate: Applying — The University of Edinburgh',
        readOn: '2026-11-22',
      },
      {
        url: 'https://study.ed.ac.uk/postgraduate/applying',
        label: 'Postgraduate: Applying — The University of Edinburgh',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'manchester',
    slug: 'university-of-manchester',
    nameEn: 'University of Manchester',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Manchester',
    state: 'England',
    established: 2004,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Medicine & Dentistry)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.manchester.ac.uk',
    descriptionEn:
      'University of Manchester is a public research university in Manchester, England, UK, established in 2004.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Biology, Medicine and Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'School of Biological Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'School of Medical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'School of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'Faculty of Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'The School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'School of Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'Alliance Manchester Business School',
        specialization: 'business',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'School of Environment, Education and Development',
        specialization: 'education',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
      {
        name: 'School of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Completed applications for full-time undergraduate study at The University of Manchester are submitted online through UCAS.',
        sourceUrl: 'https://www.manchester.ac.uk/study/undergraduate/applying/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for master’s and postgraduate research degrees apply directly online through The University of Manchester postgraduate application portal.',
        sourceUrl: 'https://www.manchester.ac.uk/study/masters/admissions/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate degrees and directly online through The University of Manchester postgraduate application portal for master’s and PhD study.',
        sourceUrl: 'https://www.manchester.ac.uk/study/international/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.manchester.ac.uk/about/history-heritage/history/',
        label: 'Our history — The University of Manchester',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.manchester.ac.uk/about/structure/faculties-schools/',
        label: 'Faculties and Schools — The University of Manchester',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.manchester.ac.uk/study/undergraduate/applying/',
        label: 'Applying for undergraduate study — The University of Manchester',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.manchester.ac.uk/study/masters/admissions/',
        label: 'Master’s admissions — The University of Manchester',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'kings-college-london',
    slug: 'kings-college-london',
    nameEn: 'King\'s College London',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'London',
    state: 'England',
    established: 1829,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Medicine & Dentistry)', 'LNAT (Law)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.kcl.ac.uk',
    descriptionEn:
      'King\'s College London is a public research university in London, England, UK, established in 1829.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts & Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'King\'s Business School',
        specialization: 'business',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Faculty of Dentistry, Oral & Craniofacial Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'The Dickson Poon School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Faculty of Life Sciences & Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Faculty of Natural, Mathematical & Engineering Sciences',
        specialization: 'engineering',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Department of Informatics',
        specialization: 'computing',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Florence Nightingale Faculty of Nursing, Midwifery & Palliative Care',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Institute of Psychiatry, Psychology & Neuroscience',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
      {
        name: 'Faculty of Social Science & Public Policy',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.kcl.ac.uk/faculties-departments',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applications for full-time undergraduate courses at King’s College London are submitted online through UCAS.',
        sourceUrl: 'https://www.kcl.ac.uk/study/undergraduate/how-to-apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and postgraduate research courses submit their applications directly online via the King’s Apply portal.',
        sourceUrl: 'https://www.kcl.ac.uk/study/postgraduate-taught/how-to-apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through UCAS for undergraduate degrees (or via King’s Apply for the International Foundation Programme) and directly through the King’s Apply portal for postgraduate programmes.',
        sourceUrl: 'https://www.kcl.ac.uk/study/international',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.kcl.ac.uk/about/about-kings',
        label: 'About us (Founded in 1829) — King’s College London',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.kcl.ac.uk/faculties-departments',
        label: 'Faculties and departments — King’s College London',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.kcl.ac.uk/study/undergraduate/how-to-apply',
        label: 'Applying to King’s College London (Undergraduate) — King’s College London',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.kcl.ac.uk/study/postgraduate-taught/how-to-apply',
        label: 'How to apply: Postgraduate taught courses — King’s College London',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'warwick',
    slug: 'university-of-warwick',
    nameEn: 'University of Warwick',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Coventry',
    state: 'England',
    established: 1965,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Graduate Entry Medicine)', 'TMUA (Economics, Mathematics & Computer Science)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://warwick.ac.uk',
    descriptionEn:
      'University of Warwick is a public research university in Coventry, England, UK, established in 1965.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Faculty of Science, Engineering and Medicine',
        specialization: 'natural-sciences',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Mathematics Institute',
        specialization: 'mathematics',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Warwick Medical School',
        specialization: 'medicine-health',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Warwick Business School',
        specialization: 'business',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Warwick Law School',
        specialization: 'law',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
      {
        name: 'Centre for Teacher Education',
        specialization: 'education',
        sourceUrl: 'https://warwick.ac.uk/fac/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply online for bachelor’s and integrated master’s courses at the University of Warwick through UCAS.',
        sourceUrl: 'https://warwick.ac.uk/study/undergraduate/applying/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for taught postgraduate, research postgraduate and teacher training (PGCE) courses apply online through the University of Warwick postgraduate application portal (or UCAS for MBChB Graduate Entry Medicine and DfE Apply for PGCE).',
        sourceUrl: 'https://warwick.ac.uk/study/postgraduate/apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate courses and directly online through the University of Warwick postgraduate application portal for master’s and doctoral degrees.',
        sourceUrl: 'https://warwick.ac.uk/study/international/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://warwick.ac.uk/about/history/',
        label: 'History of The University of Warwick — University of Warwick',
        readOn: '2026-11-22',
      },
      {
        url: 'https://warwick.ac.uk/fac/',
        label: 'Faculties at the University of Warwick — University of Warwick',
        readOn: '2026-11-22',
      },
      {
        url: 'https://warwick.ac.uk/study/undergraduate/applying/',
        label: 'Applying for courses at University of Warwick (Undergraduate) — University of Warwick',
        readOn: '2026-11-22',
      },
      {
        url: 'https://warwick.ac.uk/study/postgraduate/apply/',
        label: 'Applying for Postgraduate Study at Warwick — University of Warwick',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'st-andrews',
    slug: 'university-of-st-andrews',
    nameEn: 'University of St Andrews',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'St Andrews',
    state: 'Scotland',
    established: 1413,
    admissionExams: ['Scottish Highers / A-Levels / IB (UCAS)', 'UCAT (Medicine)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.st-andrews.ac.uk',
    descriptionEn:
      'University of St Andrews is a public research university in St Andrews, Scotland, UK, established in 1413.',
    courses: [],
    organisation: [
      {
        name: 'School of Art History',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of Biology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'University of St Andrews Business School',
        specialization: 'business',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of Earth and Environmental Sciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of History',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of International Relations',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of Mathematics and Statistics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
      {
        name: 'School of Physics and Astronomy',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.st-andrews.ac.uk/about/schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply online for degree programmes at the University of St Andrews through UCAS.',
        sourceUrl: 'https://www.st-andrews.ac.uk/study/apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and research programmes apply directly online to the University of St Andrews.',
        sourceUrl: 'https://www.st-andrews.ac.uk/study/apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through UCAS, the Common Application, or the St Andrews direct undergraduate application route for undergraduate study, and directly online to the University of St Andrews for postgraduate study.',
        sourceUrl: 'https://www.st-andrews.ac.uk/subjects/entry/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.st-andrews.ac.uk/about/history/',
        label: 'History and heritage — University of St Andrews',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.st-andrews.ac.uk/about/schools/',
        label: 'Academic Schools, Institutes, and Centres — University of St Andrews',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.st-andrews.ac.uk/study/apply/',
        label: 'Apply for undergraduate and postgraduate study — University of St Andrews',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.st-andrews.ac.uk/subjects/entry/',
        label: 'Entry requirements — University of St Andrews',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'trinity-college-dublin',
    slug: 'trinity-college-dublin',
    nameEn: 'Trinity College Dublin',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Dublin',
    established: 1592,
    admissionExams: ['Irish Leaving Certificate / A-Levels / IB (CAO)', 'HPAT (Medicine)', 'IELTS / TOEFL / PTE / Duolingo'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.tcd.ie',
    descriptionEn:
      'Trinity College Dublin is a public research university in Dublin, Ireland, established in 1592.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts, Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'Trinity Business School',
        specialization: 'business',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'School of Social Sciences and Philosophy',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'Faculty of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'Faculty of Science, Technology, Engineering and Mathematics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'School of Computer Science and Statistics',
        specialization: 'computing',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
      {
        name: 'School of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.tcd.ie/structure/faculties-and-schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Irish and EU applicants apply for undergraduate degree courses at Trinity College Dublin through the Central Applications Office (CAO).',
        sourceUrl: 'https://www.tcd.ie/study/apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and research courses apply directly online to Trinity College Dublin via the course listing pages.',
        sourceUrl: 'https://www.tcd.ie/courses/postgraduate/how-to-apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international applicants apply directly online to Trinity College Dublin for both undergraduate and postgraduate courses.',
        sourceUrl: 'https://www.tcd.ie/study/international/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.tcd.ie/about/history/',
        label: 'History — About Trinity — Trinity College Dublin',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.tcd.ie/structure/faculties-and-schools/',
        label: 'Faculties and Schools — Trinity College Dublin',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.tcd.ie/study/apply/',
        label: 'How to Apply — Study — Trinity College Dublin',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.tcd.ie/courses/postgraduate/how-to-apply/',
        label: 'Postgraduate: How to Apply — Trinity College Dublin',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'university-college-dublin',
    slug: 'university-college-dublin',
    nameEn: 'University College Dublin',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Dublin',
    established: 1854,
    admissionExams: ['Irish Leaving Certificate / A-Levels / IB', 'HPAT-Ireland (Medicine)', 'IELTS', 'TOEFL'],
    applicationPlatform: 'CAO (Irish & EU undergraduate); UCD Online Applications (non-EU & graduate)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.ucd.ie',
    descriptionEn:
      'University College Dublin is a public research university in Dublin, Ireland, established in 1854.',
    courses: [],
    organisation: [
      {
        name: 'UCD College of Arts and Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD College of Engineering and Architecture',
        specialization: 'engineering',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD School of Architecture, Planning and Environmental Policy',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD College of Health and Agricultural Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD School of Agriculture and Food Science',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD College of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD School of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD School of Mathematics and Statistics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD College of Social Sciences and Law',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD Sutherland School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
      {
        name: 'UCD School of Information and Communication Studies',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ucd.ie/collegesandschools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Irish and EU school-leaver and FET/mature undergraduate applicants apply to University College Dublin through the Central Applications Office (CAO).',
        sourceUrl: 'https://www.ucd.ie/registry/prospectivestudents/admissions/',
        readOn: '2026-11-29',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate taught and research applicants apply directly online through UCD Applications.',
        sourceUrl: 'https://www.ucd.ie/registry/prospectivestudents/admissions/',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU undergraduate and graduate applicants apply directly online through UCD Global / UCD Applications using country-specific entry and English proficiency criteria.',
        sourceUrl: 'https://www.ucd.ie/global/study-at-ucd/',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.ucd.ie/about-ucd/',
        label: 'About UCD (Founded in 1854) — University College Dublin',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.ucd.ie/collegesandschools/',
        label: 'Colleges & Schools — University College Dublin',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.ucd.ie/registry/prospectivestudents/admissions/',
        label: 'Prospective Students Admissions — UCD Registry',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.ucd.ie/global/study-at-ucd/',
        label: 'Study at UCD (International) — UCD Global',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },

  // ─────────────────────────── Europe (25) ───────────────────────────
  {
    id: 'eth-zurich',
    slug: 'eth-zurich',
    nameEn: 'ETH Zürich',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'switzerland',
    city: 'Zürich',
    established: 1855,
    admissionExams: ['Swiss Matura / ETH entrance examination (Bachelor’s)', 'German C1 (Bachelor’s)', 'IELTS / TOEFL (Master’s)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://ethz.ch',
    descriptionEn:
      'ETH Zürich is an institute of technology in Zürich, Switzerland, established in 1855.',
    courses: [],
    organisation: [
      {
        name: 'Department of Architecture (D-ARCH)',
        specialization: 'architecture-design',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Civil, Environmental and Geomatic Engineering (D-BAUG)',
        specialization: 'engineering',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Biosystems Science and Engineering (D-BSSE)',
        specialization: 'engineering',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Computer Science (D-INFK)',
        specialization: 'computing',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Information Technology and Electrical Engineering (D-ITET)',
        specialization: 'engineering',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Materials (D-MATL)',
        specialization: 'engineering',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Mechanical and Process Engineering (D-MAVT)',
        specialization: 'engineering',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Biology (D-BIOL)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Chemistry and Applied Biosciences (D-CHAB)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Mathematics (D-MATH)',
        specialization: 'mathematics',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Physics (D-PHYS)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Earth and Planetary Sciences (D-EAPS)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Health Sciences and Technology (D-HEST)',
        specialization: 'medicine-health',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Environmental Systems Science (D-USYS)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Management, Technology and Economics (D-MTEC)',
        specialization: 'business',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
      {
        name: 'Department of Humanities, Social and Political Sciences (D-GESS)',
        specialization: 'social-sciences',
        sourceUrl: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants holding a Swiss Matura or Swiss qualification apply online to the ETH Zurich Admissions Office for first-semester bachelor’s degree programmes.',
        sourceUrl: 'https://ethz.ch/en/studies/bachelor/application.html',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online to ETH Zurich under the Admissions Ordinance for bachelor’s degrees and through the eApply portal for master’s degree programmes.',
        sourceUrl: 'https://ethz.ch/en/studies/master/application.html',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://ethz.ch/en/the-eth-zurich/portrait/history.html',
        label: 'History of ETH Zurich: Leading the way since 1855 — ETH Zürich',
        readOn: '2026-11-22',
      },
      {
        url: 'https://ethz.ch/en/the-eth-zurich/organisation.html',
        label: 'Organisation: Sixteen departments — ETH Zürich',
        readOn: '2026-11-22',
      },
      {
        url: 'https://ethz.ch/en/studies/bachelor/application.html',
        label: 'Bachelor’s degree application — ETH Zürich',
        readOn: '2026-11-22',
      },
      {
        url: 'https://ethz.ch/en/studies/master/application.html',
        label: 'Application Master — ETH Zürich',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'epfl',
    slug: 'epfl',
    nameEn: 'École Polytechnique Fédérale de Lausanne',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'switzerland',
    city: 'Lausanne',
    established: 1853,
    admissionExams: ['Swiss Matura / CMS / EPFL admission exam', 'French B2–C1 (Bachelor’s)', 'IELTS / TOEFL (Master’s)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.epfl.ch',
    descriptionEn:
      'École Polytechnique Fédérale de Lausanne is an institute of technology in Lausanne, Switzerland, established in 1853.',
    courses: [],
    organisation: [
      {
        name: 'School of Architecture, Civil and Environmental Engineering (ENAC)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.epfl.ch/schools/',
      },
      {
        name: 'School of Computer and Communication Sciences (IC)',
        specialization: 'computing',
        sourceUrl: 'https://www.epfl.ch/schools/',
      },
      {
        name: 'School of Basic Sciences (SB)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.epfl.ch/schools/',
      },
      {
        name: 'School of Engineering (STI)',
        specialization: 'engineering',
        sourceUrl: 'https://www.epfl.ch/schools/',
      },
      {
        name: 'School of Life Sciences (SV)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.epfl.ch/schools/',
      },
      {
        name: 'College of Management of Technology (CDM)',
        specialization: 'business',
        sourceUrl: 'https://www.epfl.ch/schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants holding a Swiss Matura or Swiss university degree register online directly with EPFL for Bachelor’s, Master’s and Doctoral (EDOC) programmes.',
        sourceUrl: 'https://www.epfl.ch/education/admission/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants holding foreign upper-secondary or university diplomas apply online directly to EPFL in accordance with the published admission criteria and deadlines.',
        sourceUrl: 'https://www.epfl.ch/education/admission/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.epfl.ch/about/overview/history-of-epfl/',
        label: 'EPFL History (1853–present) — EPFL',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.epfl.ch/schools/',
        label: 'Schools & Colleges — EPFL',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.epfl.ch/education/admission/',
        label: 'Admission conditions — EPFL',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'tu-munich',
    slug: 'tu-munich',
    nameEn: 'Technical University of Munich',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'germany',
    city: 'Munich',
    established: 1868,
    admissionExams: ['Abitur / HZB', 'VPD via uni-assist (international)', 'DSH / TestDaF (German)', 'IELTS / TOEFL (English-taught programmes)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.tum.de',
    descriptionEn:
      'Technical University of Munich is an institute of technology in Munich, Germany, established in 1868.',
    courses: [],
    organisation: [
      {
        name: 'Computation, Information and Technology (Informatics, Mathematics, Electrical Engineering)',
        specialization: 'computing',
        sourceUrl: 'https://www.tum.de/en/studies/from-school-to-university/offers-for-prospective-students/offers-by-tum-schools',
      },
      {
        name: 'Engineering and Design',
        specialization: 'engineering',
        sourceUrl: 'https://www.tum.de/en/studies/from-school-to-university/offers-for-prospective-students/offers-by-tum-schools',
      },
      {
        name: 'Natural Sciences (Chemistry and Physics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tum.de/en/studies/from-school-to-university/offers-for-prospective-students/offers-by-tum-schools',
      },
      {
        name: 'Life Sciences (Biotechnology and Sustainability)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.tum.de/en/studies/from-school-to-university/offers-for-prospective-students/offers-by-tum-schools',
      },
      {
        name: 'Social Sciences and Technology (Educational Sciences)',
        specialization: 'education',
        sourceUrl: 'https://www.tum.de/en/studies/from-school-to-university/offers-for-prospective-students/offers-by-tum-schools',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants holding German qualifications apply for bachelor’s and master’s degree programmes online exclusively through TUMonline.',
        sourceUrl: 'https://www.tum.de/en/studies/application',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants holding non-German qualifications apply online through TUMonline and request Preliminary Documentation (VPD) from uni-assist where required.',
        sourceUrl: 'https://www.tum.de/en/studies/application',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.tum.de/en/about-tum/facts-and-figures',
        label: 'Facts and Figures (Since 1868) — Technical University of Munich',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.tum.de/en/studies/from-school-to-university/offers-for-prospective-students/offers-by-tum-schools',
        label: 'Offers at the TUM Schools — Technical University of Munich',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.tum.de/en/studies/application',
        label: 'Application and Enrollment — Technical University of Munich',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'lmu-munich',
    slug: 'lmu-munich',
    nameEn: 'Ludwig Maximilian University of Munich',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Munich',
    established: 1472,
    admissionExams: ['Abitur / HZB', 'DSH / TestDaF (German)', 'IELTS / TOEFL (English-taught Master’s)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.lmu.de',
    descriptionEn:
      'Ludwig Maximilian University of Munich is a public research university in Munich, Germany, established in 1472.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Business Administration – Munich School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Economics',
        specialization: 'business',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Veterinary Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of History and the Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Philosophy and Philosophy of Science',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Psychology and Educational Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty for the Study of Culture and Faculty of Languages and Literatures',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Mathematics, Informatics and Statistics',
        specialization: 'computing',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Chemistry and Pharmacy and Faculty of Biology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
      {
        name: 'Faculty of Geosciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'German applicants apply for LMU Munich’s degree programmes through the university’s online admissions portal (and Hochschulstart for nationally or locally restricted undergraduate subjects).',
        sourceUrl: 'https://www.lmu.de/en/study/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through the LMU International Office (and to the relevant academic department for master’s programmes) with recognised entrance and language certificates.',
        sourceUrl: 'https://www.lmu.de/en/study/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.lmu.de/en/about-lmu/lmu-at-a-glance/history/',
        label: 'History of LMU (Founded in 1472) — LMU Munich',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.lmu.de/en/about-lmu/structure/faculties/',
        label: 'Faculties — LMU Munich',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.lmu.de/en/study/',
        label: 'Study at LMU — LMU Munich',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'heidelberg',
    slug: 'heidelberg-university',
    nameEn: 'Heidelberg University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Heidelberg',
    established: 1386,
    admissionExams: ['Abitur / HZB', 'DSH / TestDaF (German)', 'IELTS / TOEFL (English-taught Master’s)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-heidelberg.de',
    descriptionEn:
      'Heidelberg University is a public research university in Heidelberg, Germany, established in 1386.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Biosciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Chemistry and Earth Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Engineering Sciences',
        specialization: 'engineering',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Mathematics and Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Physics and Astronomy',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Philosophy and Faculty of Modern Languages',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Behavioural and Cultural Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Faculty of Economics and Social Sciences',
        specialization: 'business',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
      {
        name: 'Medical Faculty Heidelberg and Medical Faculty Mannheim',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uni-heidelberg.de/en/institutions/faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'German and EU/EEA applicants for bachelor’s, master’s and State Examination programmes apply online through Heidelberg University’s heiCO portal (and Hochschulstart where required).',
        sourceUrl: 'https://www.uni-heidelberg.de/en/study',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU/EEA international applicants apply online through Heidelberg University’s heiCO campus management portal with recognised entrance qualifications and language proficiency certificates.',
        sourceUrl: 'https://www.uni-heidelberg.de/en/study',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.uni-heidelberg.de/en/university/history',
        label: 'History (Established in 1386) — Heidelberg University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.uni-heidelberg.de/en/institutions/faculties',
        label: 'Institutions: Faculties — Heidelberg University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.uni-heidelberg.de/en/study',
        label: 'Study: Application & Enrollment — Heidelberg University',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'sorbonne',
    slug: 'sorbonne-university',
    nameEn: 'Sorbonne University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'france',
    city: 'Paris',
    established: 2018,
    admissionExams: ['Baccalauréat / international secondary equivalent', 'DELF / DALF / TCF (French)', 'IELTS / TOEFL (English-taught programmes)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.sorbonne-universite.fr',
    descriptionEn:
      'Sorbonne University is a public research university in Paris, France, established in 2018.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts and Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sorbonne-universite.fr/en/university/about-us',
      },
      {
        name: 'Faculty of Health Sciences (Medicine)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sorbonne-universite.fr/en/university/about-us',
      },
      {
        name: 'Faculty of Science and Engineering',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.sorbonne-universite.fr/en/university/about-us',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'French and EU/EEA applicants apply for first-year undergraduate entry via Parcoursup and for master’s or later-year entry via Mon Master or eCandidat at Sorbonne University.',
        sourceUrl: 'https://www.sorbonne-universite.fr/en/education/study-sorbonne-university/enrolment-procedures-and-tuition-fees',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international applicants apply through the Études en France (Campus France) procedure or Sorbonne University’s faculty admissions portals according to their country of residence and study level.',
        sourceUrl: 'https://www.sorbonne-universite.fr/en/education/study-sorbonne-university/enrolment-procedures-and-tuition-fees',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.sorbonne-universite.fr/en/university/about-us',
        label: 'About us — Sorbonne University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.sorbonne-universite.fr/en/education/study-sorbonne-university/our-academic-programs',
        label: 'Our Academic Programs — Sorbonne University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.sorbonne-universite.fr/en/education/study-sorbonne-university/enrolment-procedures-and-tuition-fees',
        label: 'Enrolment procedures and tuition fees — Sorbonne University',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'sciences-po',
    slug: 'sciences-po',
    nameEn: 'Sciences Po',
    type: 'law-school',
    category: 'specialist-school',
    region: 'europe',
    country: 'france',
    city: 'Paris',
    established: 1872,
    admissionExams: [],
    applicationPlatform: 'Sciences Po admissions portal',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.sciencespo.fr',
    descriptionEn:
      'Sciences Po is a specialist school in Paris, France, established in 1872.',
    courses: [],
    organisation: [
      {
        name: 'School of Public Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        name: 'Paris School of International Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        name: 'Law School',
        specialization: 'law',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        name: 'Urban School',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        name: 'School of Management and Impact',
        specialization: 'business',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        name: 'Journalism School',
        specialization: 'media-communication',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        name: 'School of Research',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        name: 'Paris Climate School',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
    ],
    instructionNote: {
      text: 'Undergraduate College tracks and Master’s programmes across the eight Paris Graduate Schools are offered in French and English, with full English-taught Master’s tracks available without prior French proficiency.',
      sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
    },
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Candidates completing a French Baccalaureate apply to the three-year Sciences Po Undergraduate College across its seven campuses according to first-year admission rules.',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/undergraduate-college/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Students holding a foreign secondary-school equivalent to the Baccalaureate apply to the three-year Undergraduate College or four-year dual degrees through Sciences Po’s admissions procedure.',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/undergraduate-college/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduates holding a French licence or three-year undergraduate degree apply to two-year Master’s degrees across the eight Paris Graduate Schools or to the five PhD tracks in the School of Research.',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/graduate-schools/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduates apply for English- or French-taught Master’s programmes across the eight Graduate Schools or for doctoral theses in law, economics, history, political science, or sociology in the School of Research.',
        sourceUrl: 'https://www.sciencespo.fr/en/academics/phd-programmes/',
      },
    ],
    sources: [
      { url: 'https://www.sciencespo.fr/en/about/history/', label: 'History — Sciences Po (founded 1872)', readOn: '2026-11-26' },
      { url: 'https://www.sciencespo.fr/en/academics/undergraduate-college/', label: 'Undergraduate College — Sciences Po', readOn: '2026-11-26' },
      { url: 'https://www.sciencespo.fr/en/academics/graduate-schools/', label: 'Graduate Schools (Eight Schools) — Sciences Po', readOn: '2026-11-26' },
      { url: 'https://www.sciencespo.fr/en/academics/phd-programmes/', label: 'PhD Programmes (School of Research) — Sciences Po', readOn: '2026-11-26' },
    ],
    lastVerified: '2026-11-26',
  },
  {
    id: 'tu-delft',
    slug: 'tu-delft',
    nameEn: 'Delft University of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'netherlands',
    city: 'Delft',
    established: 1842,
    admissionExams: ['VWO / IB / international secondary diploma', 'Numerus Fixus selection (Aerospace, CSE)', 'GRE (selected MSc)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.tudelft.nl',
    descriptionEn:
      'Delft University of Technology is an institute of technology in Delft, Netherlands, established in 1842.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Aerospace Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
      {
        name: 'Faculty of Applied Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
      {
        name: 'Faculty of Architecture and the Built Environment',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
      {
        name: 'Faculty of Civil Engineering and Geosciences',
        specialization: 'engineering',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
      {
        name: 'Faculty of Electrical Engineering, Mathematics and Computer Science (EEMCS)',
        specialization: 'computing',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
      {
        name: 'Faculty of Industrial Design Engineering',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
      {
        name: 'Faculty of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
      {
        name: 'Faculty of Technology, Policy and Management',
        specialization: 'business',
        sourceUrl: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants holding a Dutch VWO, HBO or university diploma apply for BSc and MSc programmes at TU Delft through Studielink.',
        sourceUrl: 'https://www.tudelft.nl/en/education/admission-and-application',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants holding an international secondary school or BSc diploma register in Studielink and upload their required application documents in TU Delft’s OSIRIS portal.',
        sourceUrl: 'https://www.tudelft.nl/en/education/admission-and-application',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.tudelft.nl/en/about-tu-delft',
        label: 'About TU Delft — Delft University of Technology',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.tudelft.nl/en/research/faculties-and-institutes',
        label: 'Faculties and institutes — Delft University of Technology',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.tudelft.nl/en/education/admission-and-application',
        label: 'Admission and Application — Delft University of Technology',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'university-of-amsterdam',
    slug: 'university-of-amsterdam',
    nameEn: 'University of Amsterdam',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'netherlands',
    city: 'Amsterdam',
    established: 1632,
    admissionExams: ['VWO / IB / international secondary diploma', 'OMPT / GMAT / GRE (selected programmes)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uva.nl',
    descriptionEn:
      'University of Amsterdam is a public research university in Amsterdam, Netherlands, established in 1632.',
    courses: [],
    organisation: [
      {
        name: 'Economics and Business',
        specialization: 'business',
        sourceUrl: 'https://www.uva.nl/en/organisation',
      },
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uva.nl/en/organisation',
      },
      {
        name: 'Amsterdam Law School',
        specialization: 'law',
        sourceUrl: 'https://www.uva.nl/en/organisation',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uva.nl/en/organisation',
      },
      {
        name: 'Faculty of Social and Behavioural Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.uva.nl/en/organisation',
      },
      {
        name: 'Faculty of Dentistry (ACTA)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uva.nl/en/organisation',
      },
      {
        name: 'Faculty of Medicine (Amsterdam UMC)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uva.nl/en/organisation',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Dutch and EU/EEA applicants for Dutch- and English-taught bachelor’s programmes register in Studielink and complete their application in the University of Amsterdam SIS/MyInfo portal.',
        sourceUrl: 'https://www.uva.nl/en/bachelors',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants for the University of Amsterdam’s English-taught bachelor’s and master’s programmes register via Studielink and submit their dossier through MyInfo.',
        sourceUrl: 'https://www.uva.nl/en/masters',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.uva.nl/en/about-the-university/history',
        label: 'From Athenaeum Illustre to University (1632) — University of Amsterdam',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.uva.nl/en/organisation',
        label: 'Organisation and faculties — University of Amsterdam',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.uva.nl/en/bachelors',
        label: 'Doing a Bachelor’s — University of Amsterdam',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.uva.nl/en/masters',
        label: 'Doing a Master’s — University of Amsterdam',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'ku-leuven',
    slug: 'ku-leuven',
    nameEn: 'KU Leuven',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'belgium',
    city: 'Leuven',
    established: 1425,
    admissionExams: ['Secondary / Bachelor diploma', 'SAT / GMAT / GRE (selected English-taught programmes)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.kuleuven.be',
    descriptionEn:
      'KU Leuven is a public research university in Leuven, Belgium, established in 1425.',
    courses: [],
    organisation: [
      {
        name: 'Humanities and Social Sciences Group',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Faculty of Law and Criminology',
        specialization: 'law',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Faculty of Economics and Business',
        specialization: 'business',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Faculty of Arts and Institute of Philosophy',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Faculty of Psychology and Educational Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Science, Engineering and Technology Group (Science, Engineering Science, Bioscience Engineering, Engineering Technology, Architecture)',
        specialization: 'engineering',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Faculty of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
      {
        name: 'Biomedical Sciences Group (Medicine, Pharmaceutical Sciences, Movement and Rehabilitation Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.kuleuven.be/english/faculties_schools',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants holding a qualifying degree from the Flemish Community of Belgium register directly for their chosen bachelor’s or master’s programme at KU Leuven.',
        sourceUrl: 'https://www.kuleuven.be/english/apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants holding a secondary or higher education diploma from outside the Flemish Community apply online through KU Leuven’s Admissions Web App.',
        sourceUrl: 'https://www.kuleuven.be/english/apply',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.kuleuven.be/english/about-kuleuven/history/history-timeline',
        label: 'KU Leuven: History Timeline (1425) — KU Leuven',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.kuleuven.be/english/faculties_schools',
        label: 'KU Leuven Faculties, Departments and Schools — KU Leuven',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.kuleuven.be/english/apply',
        label: 'Admission and application — KU Leuven',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'kth',
    slug: 'kth-royal-institute',
    nameEn: 'KTH Royal Institute of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'sweden',
    city: 'Stockholm',
    established: 1827,
    admissionExams: ['Upper-secondary / Bachelor qualification', 'IELTS / TOEFL (English 6)'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.kth.se',
    descriptionEn:
      'KTH Royal Institute of Technology is an institute of technology in Stockholm, Sweden, established in 1827.',
    courses: [],
    organisation: [
      {
        name: 'School of Architecture and the Built Environment',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.kth.se/en/om',
      },
      {
        name: 'School of Electrical Engineering and Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.kth.se/en/om',
      },
      {
        name: 'School of Engineering Sciences',
        specialization: 'engineering',
        sourceUrl: 'https://www.kth.se/en/om',
      },
      {
        name: 'School of Engineering Sciences in Chemistry, Biotechnology and Health',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kth.se/en/om',
      },
      {
        name: 'School of Industrial Engineering and Management',
        specialization: 'business',
        sourceUrl: 'https://www.kth.se/en/om',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Swedish and EU/EEA applicants for KTH bachelor’s and master’s programmes submit their applications online through Antagning.se or Universityadmissions.se.',
        sourceUrl: 'https://www.kth.se/en/studies',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants for KTH’s English-taught bachelor’s and master’s programmes apply online through Sweden’s central admissions portal Universityadmissions.se.',
        sourceUrl: 'https://www.kth.se/en/studies',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.kth.se/en/om',
        label: 'About KTH — KTH Royal Institute of Technology',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.kth.se/en/om/organisation',
        label: 'KTH’s Organisation — KTH Royal Institute of Technology',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.kth.se/en/studies',
        label: 'Study at KTH — KTH Royal Institute of Technology',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'karolinska',
    slug: 'karolinska-institute',
    nameEn: 'Karolinska Institute',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'sweden',
    city: 'Stockholm',
    established: 1810,
    admissionExams: ['Upper-secondary / Bachelor qualification', 'IELTS / TOEFL (English 6)', 'Swedish 3 / TISUS (Swedish-taught programmes)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://ki.se',
    descriptionEn:
      'Karolinska Institute is a specialist school in Stockholm, Sweden, established in 1810.',
    courses: [],
    organisation: [
      {
        name: 'Faculty Board and 21 Academic Departments in Medicine, Biomedicine and Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://ki.se/en/about/organisation-and-management',
      },
      {
        name: 'Life Sciences and Biomedicine Education Programmes',
        specialization: 'natural-sciences',
        sourceUrl: 'https://education.ki.se/bachelors-masters-studies/apply',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Swedish and EU/EEA applicants for Karolinska Institutet’s medical, health sciences and biomedicine programmes apply online through Antagning.se or Universityadmissions.se.',
        sourceUrl: 'https://education.ki.se/bachelors-masters-studies/apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants for the Bachelor’s Programme in Biomedicine, 11 global master’s programmes and freestanding courses apply online via Sweden’s central portal Universityadmissions.se.',
        sourceUrl: 'https://education.ki.se/bachelors-masters-studies/apply',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://ki.se/en/about',
        label: 'About Karolinska Institutet — Karolinska Institutet',
        readOn: '2026-11-22',
      },
      {
        url: 'https://ki.se/en/about/organisation-and-management',
        label: 'Organisation and management — Karolinska Institutet',
        readOn: '2026-11-22',
      },
      {
        url: 'https://education.ki.se/bachelors-masters-studies/apply',
        label: 'Apply for bachelor’s and master’s studies — Karolinska Institutet',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'bocconi',
    slug: 'bocconi-university',
    nameEn: 'Bocconi University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'europe',
    country: 'italy',
    city: 'Milan',
    established: 1902,
    admissionExams: ['Bocconi Online Test / SAT / ACT (Bachelor’s)', 'Bocconi Test / GMAT / GRE (MSc)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.unibocconi.it',
    descriptionEn:
      'Bocconi University is a private research university in Milan, Italy, established in 1902.',
    courses: [],
    organisation: [
      {
        name: 'Undergraduate School (Economics, Management, Finance, Political Science, Data Science)',
        specialization: 'business',
        sourceUrl: 'https://www.unibocconi.it/en/applying-bocconi',
      },
      {
        name: 'Graduate School (Master of Science and Specialized Master Programs)',
        specialization: 'business',
        sourceUrl: 'https://www.unibocconi.it/en/applying-bocconi',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.unibocconi.it/en/applying-bocconi',
      },
      {
        name: 'SDA Bocconi School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.unibocconi.it/en/about-us',
      },
      {
        name: 'Data, Computer Science and Artificial Intelligence Programs',
        specialization: 'computing',
        sourceUrl: 'https://www.unibocconi.it/en/applying-bocconi',
      },
      {
        name: 'Political Science Programs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.unibocconi.it/en/applying-bocconi',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Italian applicants for Bachelor of Science, Law and Master of Science programmes apply directly online through the MyApplication portal at Bocconi University.',
        sourceUrl: 'https://www.unibocconi.it/en/applying-bocconi',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly online through Bocconi University’s MyApplication portal using the Bocconi Online Test, SAT/ACT or GMAT/GRE according to programme level.',
        sourceUrl: 'https://www.unibocconi.it/en/applying-bocconi',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.unibocconi.it/en/about-us',
        label: 'About Us (Established 1902) — Bocconi University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.unibocconi.it/en/about-us/organization',
        label: 'Organization — Bocconi University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.unibocconi.it/en/applying-bocconi',
        label: 'Applying to Bocconi — Bocconi University',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'universidad-complutense',
    slug: 'complutense-university-of-madrid',
    nameEn: 'Complutense University of Madrid',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'spain',
    city: 'Madrid',
    established: 1499,
    admissionExams: [
      'PAU / EvAU (Selectividad)',
      'UNED Official Credential (foreign secondary systems)',
    ],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    instructionNote: {
      text: 'Spanish is the primary language of instruction; Complutense also offers courses taught in languages other than Spanish and international combined and Erasmus Mundus degree programmes.',
      sourceUrl: 'https://www.ucm.es/english/study-with-us',
    },
    websiteUrl: 'https://www.ucm.es/english',
    descriptionEn:
      'Complutense University of Madrid is a public research university in Madrid, Spain, established in 1499.',
    courses: [],
    organisation: [
      { name: 'Fine Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Biological Science', specialization: 'natural-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Chemical Science', specialization: 'natural-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Commerce and Tourism', specialization: 'business', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Computer Science and Engineering', specialization: 'computing', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Dentistry', specialization: 'medicine-health', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Economics and Business Administration', specialization: 'business', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Education – Teaching and Learning Centre', specialization: 'education', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Geography and History', specialization: 'arts-humanities', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Geological Science', specialization: 'natural-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Language Studies', specialization: 'arts-humanities', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Law', specialization: 'law', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Library Science', specialization: 'social-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Mathematical Science', specialization: 'mathematics', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Media & Communication Science', specialization: 'media-communication', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Nursing, Physiotherapy and Podiatry', specialization: 'medicine-health', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Optics and Optometry', specialization: 'medicine-health', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Pharmacy', specialization: 'medicine-health', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Philosophy', specialization: 'arts-humanities', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Physical Science', specialization: 'natural-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Political and Social Science', specialization: 'social-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Psychology', specialization: 'social-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Social Work', specialization: 'social-sciences', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Statistical Studies', specialization: 'mathematics', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { name: 'Veterinary Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.ucm.es/english/faculties-departments-faculties' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic undergraduate applicants apply through the Madrid public-university pre-enrolment process using PAU/EvAU (Selectividad), Formación Profesional, or other Spanish statutory access routes.',
        sourceUrl: 'https://www.ucm.es/admision-a-grado',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Applicants from foreign secondary systems obtain Spanish Ministry of Education recognition or an official UNED credential and submit attested transcripts and identity documents to the UCM Admission Department.',
        sourceUrl:
          'https://www.ucm.es/english/eu-students-and-non-eu-international-students-from-coutnries-with-bilateral-agreement-with-spain',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Master’s and doctoral applicants hold an EHEA bachelor’s or master’s degree (including at least 300 ECTS with 60 master’s ECTS for PhD entry) or pass UCM equivalence verification of a non-EHEA degree.',
        sourceUrl: 'https://www.ucm.es/english/pg-entry-requirements',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.ucm.es/english/History',
        label: 'UCM History (founded 13 April 1499) — Complutense University of Madrid',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ucm.es/english/faculties-departments-faculties',
        label: 'Faculties — Complutense University of Madrid',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ucm.es/english/study-with-us',
        label: 'Study with Us — Complutense University of Madrid',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ucm.es/english/international-degree-programmes',
        label: 'International Degree Programmes — Complutense University of Madrid',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ucm.es/admision-a-grado',
        label: 'Admisión a Grado Universitario — Universidad Complutense de Madrid',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ucm.es/english/eu-students-and-non-eu-international-students-from-coutnries-with-bilateral-agreement-with-spain',
        label: 'Foreign Educational Systems (Undergraduate Entry) — Complutense University of Madrid',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ucm.es/english/pg-entry-requirements',
        label: 'Postgraduate Entry Requirements — Complutense University of Madrid',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'aarhus',
    slug: 'aarhus-university',
    nameEn: 'Aarhus University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'denmark',
    city: 'Aarhus',
    established: 1928,
    admissionExams: ['Danish upper-secondary / international equivalent', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://international.au.dk',
    descriptionEn:
      'Aarhus University is a public research university in Aarhus, Denmark, established in 1928.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts (Culture and Society, Danish School of Education, Communication and Culture)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://international.au.dk/about/organisation/',
      },
      {
        name: 'Aarhus BSS (School of Business and Social Sciences — Economics, Management, Law, Political Science, Psychology)',
        specialization: 'business',
        sourceUrl: 'https://international.au.dk/about/organisation/',
      },
      {
        name: 'Faculty of Health (Biomedicine, Public Health, Clinical Medicine, Dentistry and Oral Health)',
        specialization: 'medicine-health',
        sourceUrl: 'https://international.au.dk/about/organisation/',
      },
      {
        name: 'Faculty of Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://international.au.dk/about/organisation/',
      },
      {
        name: 'Faculty of Technical Sciences',
        specialization: 'engineering',
        sourceUrl: 'https://international.au.dk/about/organisation/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Danish and international applicants for bachelor’s degree programmes at Aarhus University apply online through Denmark’s national undergraduate admissions portal Optagelse.dk.',
        sourceUrl: 'https://international.au.dk/education/admissions/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Domestic and international applicants for master’s degree programmes apply online through Aarhus University’s digital application system by the published deadline for EU/EEA and non-EU/EEA citizens.',
        sourceUrl: 'https://international.au.dk/education/admissions/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://international.au.dk/about',
        label: 'About Aarhus University (Established in 1928) — Aarhus University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://international.au.dk/about/organisation/',
        label: 'Organisation and Faculties — Aarhus University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://international.au.dk/education/admissions/',
        label: 'International admissions at AU — Aarhus University',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'uio',
    slug: 'university-of-oslo',
    nameEn: 'University of Oslo',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'norway',
    city: 'Oslo',
    established: 1811,
    ranking: { qs: 131, qsYear: 2027, qsTied: true, the: 118, theYear: 2027, theTied: true },
    admissionExams: ['Norwegian proficiency (Norwegian-taught degrees)', 'IELTS / TOEFL (English-taught Master’s)'],
    applicationPlatform: 'Samordna opptak (Norwegian-taught undergraduate); Søknadsweb (international & Master’s)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uio.no/english/',
    descriptionEn:
      'University of Oslo is a public research university in Oslo, Norway, established in 1811.',
    courses: [],
    instructionNote: {
      text: 'UiO offers Master’s programmes and one Bachelor’s programme taught in English; all other Bachelor’s programmes are taught in Norwegian and require documented Norwegian proficiency.',
      sourceUrl: 'https://www.uio.no/english/studies/admission/',
      readOn: '2026-11-29',
    },
    organisation: [
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Department of Media and Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Faculty of Mathematics and Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Department of Informatics',
        specialization: 'computing',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Department of Technology Systems',
        specialization: 'engineering',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Faculty of Dentistry',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
      {
        name: 'Faculty of Educational Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.uio.no/english/about/organisation/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Norwegian and Nordic/EU/EEA applicants apply to Norwegian-taught Bachelor’s programmes with documented Norwegian proficiency and to Master’s programmes through Søknadsweb under their citizenship deadline group.',
        sourceUrl: 'https://www.uio.no/english/studies/admission/',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants outside the EU/EEA and Switzerland apply online via Søknadsweb in the earlier international admission round and are liable for tuition fees unless exempt.',
        sourceUrl: 'https://www.uio.no/english/studies/admission/',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.uio.no/english/about/facts/',
        label: 'UiO in numbers and facts (Established 1811) — University of Oslo',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.uio.no/english/about/organisation/',
        label: 'Units at the University of Oslo — Faculties and departments',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.uio.no/english/studies/admission/',
        label: 'Admission to the University of Oslo',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'helsinki',
    slug: 'university-of-helsinki',
    nameEn: 'University of Helsinki',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'finland',
    city: 'Helsinki',
    established: 1640,
    ranking: { qs: 123, qsYear: 2027, qsTied: true, the: 118, theYear: 2027, theTied: true },
    admissionExams: ['Finnish Matriculation / IB / EB or SAT / ACT (English-taught Bachelor’s)', 'IELTS / TOEFL (International Master’s)'],
    applicationPlatform: 'Studyinfo.fi (Opintopolku)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.helsinki.fi/en',
    descriptionEn:
      'University of Helsinki is a public research university in Helsinki, Finland, established in 1640.',
    courses: [],
    instructionNote: {
      text: 'Degree programmes are taught in Finnish, Swedish, and English, including English-language Bachelor’s and International Master’s programmes.',
      sourceUrl: 'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
      readOn: '2026-11-29',
    },
    organisation: [
      {
        name: 'Faculty of Agriculture and Forestry',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Biological and Environmental Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Educational Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Science',
        specialization: 'computing',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
      {
        name: 'Faculty of Veterinary Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.helsinki.fi/en/faculties-and-units',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Finnish and EU/EEA/Swiss applicants apply through Finland’s national Studyinfo portal for Finnish-, Swedish- or English-taught Bachelor’s (including Admission Group 2 via Finnish matriculation, IB or EB) and Master’s programmes.',
        sourceUrl: 'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU/EEA applicants apply in January for English-language Bachelor’s (including the SAT/ACT Admission Group 1 route) and International Master’s programmes starting in autumn.',
        sourceUrl: 'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.helsinki.fi/en/about-us',
        label: 'About us (Founded in 1640) — University of Helsinki',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.helsinki.fi/en/faculties-and-units',
        label: 'Faculties and units — University of Helsinki',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes',
        label: 'Apply to bachelor’s and master’s programmes — University of Helsinki',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'univie',
    slug: 'university-of-vienna',
    nameEn: 'University of Vienna',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'austria',
    city: 'Vienna',
    established: 1365,
    ranking: { qs: 140, qsYear: 2027, qsTied: true, the: 95, theYear: 2027 },
    admissionExams: ['German proficiency (German-taught degrees)', 'English B2 / C1 (English-taught Master’s)', 'Programme aptitude / entrance test where applicable'],
    applicationPlatform: 'u:space (studieren.univie.ac.at)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.univie.ac.at/en/',
    descriptionEn:
      'University of Vienna is a public research university in Vienna, Austria, established in 1365.',
    courses: [],
    instructionNote: {
      text: 'Many Bachelor’s and Diploma programmes are taught in German, alongside Master’s and Doctoral programmes taught in English.',
      sourceUrl: 'https://studieren.univie.ac.at/en/applying-for-a-programme',
      readOn: '2026-11-29',
    },
    organisation: [
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Business, Economics and Statistics',
        specialization: 'business',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Historical and Cultural Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Philological and Cultural Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Philosophy and Education',
        specialization: 'education',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Psychology',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Department of Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Earth Sciences, Geography and Astronomy',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Faculty of Life Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Centre for Microbiology and Environmental Systems Science',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
      {
        name: 'Centre for Teacher Education',
        specialization: 'education',
        sourceUrl: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Austrian and EU/EEA/Swiss applicants submit degree applications through u:space within the EU/EEA deadline window (and register earlier if the chosen programme conducts an entrance or aptitude procedure).',
        sourceUrl: 'https://studieren.univie.ac.at/en/applying-for-a-programme',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU/EEA applicants apply online via u:space by the non-EU/EEA deadline for their chosen programme, uploading required translations, legalisations and language certificates.',
        sourceUrl: 'https://studieren.univie.ac.at/en/applying-for-a-programme',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.univie.ac.at/en/about-us/organisation-and-structure',
        label: 'Organisation and structure — University of Vienna',
        readOn: '2026-11-29',
      },
      {
        url: 'https://studieren.univie.ac.at/en/applying-for-a-programme',
        label: 'Applying for a programme — Studying at the University of Vienna',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'uw',
    slug: 'university-of-warsaw',
    nameEn: 'University of Warsaw',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'poland',
    city: 'Warsaw',
    established: 1816,
    ranking: { qs: 289, qsYear: 2027, qsTied: true },
    admissionExams: ['Polish Matura / recognised secondary diploma', 'English / Polish language proficiency by programme'],
    applicationPlatform: 'Internet Registration of Candidates (irk.uw.edu.pl)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://en.uw.edu.pl/',
    descriptionEn:
      'University of Warsaw is a public research university in Warsaw, Poland, established in 1816.',
    courses: [],
    instructionNote: {
      text: 'Degree programmes are taught in Polish and in English across first-cycle, second-cycle, uniform master’s and doctoral schools.',
      sourceUrl: 'https://irk.uw.edu.pl/en-gb/',
      readOn: '2026-11-29',
    },
    organisation: [
      {
        name: 'Faculty of Applied Linguistics',
        specialization: 'arts-humanities',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Biology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Economic Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Geology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of History',
        specialization: 'arts-humanities',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Journalism, Information and Book Studies',
        specialization: 'media-communication',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Law and Administration',
        specialization: 'law',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Management',
        specialization: 'business',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Mathematics, Informatics and Mechanics',
        specialization: 'computing',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Mathematics, Informatics and Mechanics (Mathematics)',
        specialization: 'mathematics',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Political Science and International Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Psychology',
        specialization: 'social-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
      {
        name: 'Faculty of Sociology',
        specialization: 'social-sciences',
        sourceUrl: 'https://en.uw.edu.pl/about-university/faculties/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Polish and EU/EFTA applicants register and apply online through the University of Warsaw’s Internet Registration of Candidates (IRK) system by each programme’s recruitment schedule.',
        sourceUrl: 'https://irk.uw.edu.pl/en-gb/',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International candidates apply online through the IRK recruitment system for first-cycle, second-cycle, long-cycle and Doctoral School programmes, uploading required diploma recognition and language documents.',
        sourceUrl: 'https://irk.uw.edu.pl/en-gb/',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://en.uw.edu.pl/about-university/faculties/',
        label: 'Faculties and Doctoral Schools — University of Warsaw',
        readOn: '2026-11-29',
      },
      {
        url: 'https://irk.uw.edu.pl/en-gb/',
        label: 'Internet Registration of Candidates (IRK) — University of Warsaw',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'charles',
    slug: 'charles-university',
    nameEn: 'Charles University',
    type: 'research-university',
    region: 'europe',
    country: 'czechia',
    city: 'Prague',
    established: 1348,
    admissionExams: ['Each programme page states the documents and any test it asks for'],
    applicationPlatform: 'Direct via the university',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://cuni.cz/UKEN-106.html',
    descriptionEn:
      'Charles University is in Prague. Its history page states that it was founded in 1348 and became the first studium generale north of the Alps and east of Paris, and that its original faculties included liberal arts, law, and medicine. Its tuition page, last changed 16 February 2026, states that studies in English and in other foreign languages (German, French, or Russian) carry a fee, and that those fees range from 40 EUR to 30,620 EUR per year depending on the programme. That range is not one fee for the university. The same page states that studies in Czech are free of charge unless the student exceeds the standard length of study by more than one year. Its example is General Medicine: a standard length of 6 years, with one further year before a fee is charged.',
    courses: ['Programmes in Czech', 'Programmes in English and other foreign languages'],
    lastVerified: '2026-10-04',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'elte',
    slug: 'eotvos-lorand-university',
    nameEn: 'Eötvös Loránd University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'hungary',
    city: 'Budapest',
    established: 1635,
    admissionExams: ['Hungarian Érettségi (Hungarian-taught degrees)', 'IELTS / TOEFL and programme entrance exam (English-taught degrees)'],
    applicationPlatform: 'Felvi.hu (Hungarian domestic); ELTE Online Application / Stipendium Hungaricum (international)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.elte.hu/en',
    descriptionEn:
      'Eötvös Loránd University is a public research university in Budapest, Hungary, established in 1635.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Economics',
        specialization: 'business',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Faculty of Education and Psychology',
        specialization: 'education',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Faculty of Informatics',
        specialization: 'computing',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Faculty of Primary and Pre-School Education',
        specialization: 'education',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
      {
        name: 'Bárczi Gusztáv Faculty of Special Needs Education',
        specialization: 'education',
        sourceUrl: 'https://www.elte.hu/en/faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants for Hungarian-language state-funded and self-funded programmes apply through Hungary’s central higher-education admission system, while international English-language tracks accept direct online applications.',
        sourceUrl: 'https://www.elte.hu/en/how-to-apply',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Self-funded international applicants apply directly via ELTE’s online application system (typically November to April–July by programme), and Stipendium Hungaricum scholarship applicants apply earlier during the November–mid-January window.',
        sourceUrl: 'https://www.elte.hu/en/how-to-apply',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.elte.hu/en/history',
        label: 'History (Founded in 1635) — Eötvös Loránd University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.elte.hu/en/faculties',
        label: 'Faculties — Eötvös Loránd University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.elte.hu/en/how-to-apply',
        label: 'How to apply — Eötvös Loránd University',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'ulisboa',
    slug: 'university-of-lisbon',
    nameEn: 'University of Lisbon',
    type: 'research-university',
    region: 'europe',
    country: 'portugal',
    city: 'Lisbon',
    established: 2013,
    admissionExams: ['Each programme page states the documents and any test it asks for'],
    applicationPlatform: 'Direct via the university',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.ulisboa.pt/en/info/university',
    descriptionEn:
      'The University of Lisbon (ULisboa) is in Lisbon. Its university page states that it is heir to a university tradition spanning over seven centuries, and that it acquired its current status in July 2013 after the merger of the former Universidade Técnica de Lisboa and Universidade de Lisboa. The same page names science, technology, arts and humanities among the areas it brings together. Its tuition page states that the fee is set each year by the General Council. For 2026/2027 it sets the fee for cycles leading to a bachelor’s degree, and to a master’s degree within an integrated master’s programme, at 697 EUR. The same page states that second-cycle master’s fees and doctorate fees vary by school, and that international-student fees are a separate General Council decision listed on each course page. The 697 EUR figure is not the international-student fee and it is not one fee for every programme.',
    courses: ['Science', 'Technology', 'Arts', 'Humanities'],
    lastVerified: '2026-10-04',
  },
  {
    id: 'unibuc',
    slug: 'university-of-bucharest',
    nameEn: 'University of Bucharest',
    type: 'research-university',
    region: 'europe',
    country: 'romania',
    city: 'Bucharest',
    established: 1864,
    admissionExams: ['Each programme page states the documents and any test it asks for'],
    applicationPlatform: 'Direct via the university',
    programLevels: [],
    englishTaught: false,
    websiteUrl: 'https://unibuc.ro/despre-ub/istoric/repere-istorice/?lang=en',
    descriptionEn:
      'The University of Bucharest is in Bucharest. Its English history page states that on 4/16 July 1864 it was created by bringing together the Faculties of Law, Sciences and Letters. The page gives two different decree numbers for that date, so neither number is repeated here. The same page dates an earlier Academy of Saint Sava to 1694. That is not the year used here for the university. A line on the page for the year 2000 lists 19 faculties and over 30,000 students. That line is a snapshot for that year, not a current figure. The page does not state a tuition fee.',
    courses: [],
    lastVerified: '2026-10-04',
  },
  {
    id: 'sofia',
    slug: 'sofia-university',
    nameEn: 'Sofia University St. Kliment Ohridski',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'bulgaria',
    city: 'Sofia',
    established: 1888,
    admissionExams: ['Bulgarian Matura / Sofia University entrance exams', 'English / Bulgarian language certificate by programme'],
    applicationPlatform: 'Direct via Sofia University admissions',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-sofia.bg/index.php/eng',
    descriptionEn:
      'Sofia University St. Kliment Ohridski is a public research university in Sofia, Bulgaria, established in 1888.',
    courses: [],
    instructionNote: {
      text: 'Sofia University teaches in Bulgarian alongside Bachelor’s and Master’s degree programmes offered in English and other foreign languages.',
      sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/admission/international_students',
      readOn: '2026-11-29',
    },
    organisation: [
      {
        name: 'Faculty of History',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Philosophy',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Classical and Modern Philology',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Slavic Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Educational Studies and the Arts',
        specialization: 'education',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Journalism and Mass Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Economics and Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Mathematics and Informatics',
        specialization: 'computing',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Mathematics and Informatics (Mathematics)',
        specialization: 'mathematics',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Chemistry and Pharmacy',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Biology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Geology and Geography',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Bulgarian and EU/EEA applicants apply directly to Sofia University under the EU-member admission rules; graduates of non-Bulgarian secondary schools submit a NACID recognition certificate recalculating secondary grades.',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/admission/international_students',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU applicants apply under Sofia University’s non-EU international student procedure, submitting legalised and translated diplomas, NACID secondary-education recognition (for first-cycle/integrated degrees), and language certificates.',
        sourceUrl: 'https://www.uni-sofia.bg/index.php/eng/admission/international_students',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.uni-sofia.bg/index.php/eng/the_university/history/academic_history',
        label: 'Academic History (Founded 1888) — Sofia University St. Kliment Ohridski',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
        label: 'Faculties — Sofia University St. Kliment Ohridski',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.uni-sofia.bg/index.php/eng/admission/international_students',
        label: 'International Students Admission — Sofia University St. Kliment Ohridski',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'tsu',
    slug: 'tbilisi-state-university',
    nameEn: 'Ivane Javakhishvili Tbilisi State University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'georgia',
    city: 'Tbilisi',
    established: 1918,
    admissionExams: [],
    applicationPlatform: 'Unified National Examinations (NAEC) / TSU International Student Admission',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.tsu.ge/en',
    descriptionEn:
      'Ivane Javakhishvili Tbilisi State University is a public research university in Tbilisi, Georgia, established in 1918.',
    courses: [],
    instructionNote: {
      text: 'Delivers degree programmes primarily in Georgian alongside foreign-language (including English-taught) programmes requiring an English proficiency certificate, plus a Georgian language preparatory course.',
      sourceUrl: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
      readOn: '2026-11-29',
    },
    organisation: [
      {
        name: 'Faculty of Exact and Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tsu.ge/en/faculty/%E1%83%96%E1%83%A3%E1%83%A1%E1%83%A2%20%E1%83%93%E1%83%90%20%E1%83%A1%E1%83%90%E1%83%91%E1%83%A3%E1%83%9C%E1%83%94%E1%83%91%E1%83%98%E1%83%A1%E1%83%9B%E1%83%94%E1%83%A2%E1%83%A7%E1%83%95%E1%83%94%E1%83%9A%E1%83%9D%20%E1%83%9B%E1%83%94%E1%83%AA%E1%83%9C%E1%83%98%E1%83%94%E1%83%A0%E1%83%94%E1%83%91%E1%83%90%E1%83%97%E1%83%90%20%E1%83%A4%E1%83%90%E1%83%99%E1%83%A3%E1%83%9A%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98/2',
      },
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.tsu.ge/en/faculty/%E1%83%B0%E1%83%A3%E1%83%9B%E1%83%90%E1%83%9C%E1%83%98%E1%83%A2%E1%83%90%E1%83%A0%E1%83%A3%E1%83%9A%20%E1%83%9B%E1%83%94%E1%83%AA%E1%83%9C%E1%83%98%E1%83%94%E1%83%A0%E1%83%94%E1%83%91%E1%83%90%E1%83%97%E1%83%90%20%E1%83%A4%E1%83%90%E1%83%99%E1%83%A3%E1%83%9A%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98/4',
      },
      {
        name: 'Faculty of Social and Political Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.tsu.ge/en/faculty/%E1%83%A1%E1%83%9D%E1%83%AA%E1%83%98%E1%83%90%E1%83%9A%E1%83%A3%E1%83%A0%20%E1%83%93%E1%83%90%20%E1%83%9E%E1%83%9D%E1%83%9A%E1%83%98%E1%83%A2%E1%83%98%E1%83%99%E1%83%A3%E1%83%A0%20%E1%83%9B%E1%83%94%E1%83%AA%E1%83%9C%E1%83%98%E1%83%94%E1%83%A0%E1%83%94%E1%83%91%E1%83%90%E1%83%97%E1%83%90%20%E1%83%A4%E1%83%90%E1%83%99%E1%83%A3%E1%83%9A%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98/5',
      },
      {
        name: 'Faculty of Psychology and Educational Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.tsu.ge/en/faculty/%E1%83%A4%E1%83%A1%E1%83%98%E1%83%A5%E1%83%9D%E1%83%9A%E1%83%9D%E1%83%92%E1%83%98%E1%83%98%E1%83%A1%E1%83%90%20%E1%83%93%E1%83%90%20%E1%83%92%E1%83%90%E1%83%9C%E1%83%90%E1%83%97%E1%83%9A%E1%83%94%E1%83%91%E1%83%98%E1%83%A1%20%E1%83%9B%E1%83%94%E1%83%AA%E1%83%9C%E1%83%98%E1%83%94%E1%83%A0%E1%83%94%E1%83%91%E1%83%90%E1%83%97%E1%83%90%20%E1%83%A4%E1%83%90%E1%83%99%E1%83%A3%E1%83%9A%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98/6',
      },
      {
        name: 'Faculty of Economics and Business',
        specialization: 'business',
        sourceUrl: 'https://www.tsu.ge/en/faculty/%E1%83%94%E1%83%99%E1%83%9D%E1%83%9C%E1%83%9D%E1%83%9B%E1%83%98%E1%83%99%E1%83%98%E1%83%A1%20%E1%83%93%E1%83%90%20%E1%83%91%E1%83%98%E1%83%96%E1%83%9C%E1%83%94%E1%83%A1%E1%83%98%E1%83%A1%20%E1%83%A4%E1%83%90%E1%83%99%E1%83%A3%E1%83%9A%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98/7',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tsu.ge/en/faculty/%E1%83%9B%E1%83%94%E1%83%93%E1%83%98%E1%83%AA%E1%83%98%E1%83%9C%E1%83%98%E1%83%A1%20%E1%83%A4%E1%83%90%E1%83%99%E1%83%A3%E1%83%9A%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98/8',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.tsu.ge/en/faculty/%E1%83%98%E1%83%A3%E1%83%A0%E1%83%98%E1%83%93%E1%83%98%E1%83%A3%E1%83%9A%E1%83%98%20%E1%83%A4%E1%83%90%E1%83%99%E1%83%A3%E1%83%9A%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98/9',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Georgian domestic applicants enter bachelor’s and master’s programmes through Georgia’s Unified National Examinations and Common Master’s Examination.',
        sourceUrl: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign citizens (and eligible Georgian citizens educated abroad) apply without the Unified National or Common Master’s Examination by submitting documents to TSU, completing any faculty exam or interview (plus an English certificate for English-taught programmes), obtaining credential recognition from the National Center for Educational Quality Enhancement, and enrolling following the Ministry of Education, Science and Youth of Georgia decree.',
        sourceUrl: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
      },
    ],
    sources: [
      {
        url: 'https://www.tsu.ge/en/page/%E1%83%A3%E1%83%9C%E1%83%98%E1%83%95%E1%83%94%E1%83%A0%E1%83%A1%E1%83%98%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98%E1%83%A1-%E1%83%A8%E1%83%94%E1%83%A1%E1%83%90%E1%83%AE%E1%83%94%E1%83%91',
        label: 'About the University and History (founded 1918) — Ivane Javakhishvili Tbilisi State University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.tsu.ge/en/page/university-structure',
        label: 'University Structure and Faculties — Ivane Javakhishvili Tbilisi State University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
        label: 'Study at TSU: Admission Procedures & Required Documents — Ivane Javakhishvili Tbilisi State University',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },

  // ─────────────────────────── Australia & NZ (6) ───────────────────────────
  {
    id: 'u-melbourne',
    slug: 'university-of-melbourne',
    nameEn: 'University of Melbourne',
    type: 'research-university',
    region: 'australia-nz',
    country: 'australia',
    city: 'Melbourne',
    state: 'Victoria',
    established: 1853,
    admissionExams: ['IELTS / TOEFL / PTE'],
    applicationPlatform: 'Direct via Melbourne',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.unimelb.edu.au',
    descriptionEn:
      'Public research university in Melbourne, Australia, established in 1853. Uses the "Melbourne Model": broad three-year undergraduate degrees followed by specialised graduate study (such as the JD for law and MD for medicine). A member of the Group of Eight (Go8).',
    courses: ['Commerce', 'Engineering', 'Medicine (Doctor of Medicine)', 'Law (JD)', 'Arts'],
  },
  {
    id: 'u-sydney',
    slug: 'university-of-sydney',
    nameEn: 'University of Sydney',
    type: 'public-university',
    category: 'public-research-university',
    region: 'australia-nz',
    country: 'australia',
    city: 'Sydney',
    state: 'New South Wales',
    established: 1850,
    admissionExams: ['ATAR / HSC / IB (UAC)', 'GAMSAT / UCAT ANZ (medicine and dental pathways)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.sydney.edu.au',
    descriptionEn:
      'University of Sydney is a public research university in Sydney, New South Wales, Australia, established in 1850.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
      {
        name: 'Sydney School of Architecture, Design and Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
      {
        name: 'University of Sydney Business School',
        specialization: 'business',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
      {
        name: 'Sydney Law School',
        specialization: 'law',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
      {
        name: 'Faculty of Medicine and Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
      {
        name: 'Sydney Conservatorium of Music',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic applicants (Australian and New Zealand citizens, Australian permanent residents, permanent humanitarian visa holders, and Pacific Engagement visa holders) apply for bachelor’s degrees through the Universities Admissions Centre (UAC), except for Sciences Po Dual Degrees, which also require a direct application.',
        sourceUrl: 'https://www.sydney.edu.au/study/applying/how-to-apply/undergraduate.html',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Domestic applicants for graduate certificates, graduate diplomas, and master’s degrees by coursework apply directly to the University of Sydney from the relevant course page, completing any required supplementary forms.',
        sourceUrl: 'https://www.sydney.edu.au/study/applying/how-to-apply/postgraduate-coursework.html',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants for undergraduate and postgraduate coursework apply directly to the University of Sydney through the course page or via an authorised agent, meeting academic entry requirements, English language requirements, and the Australian Government Genuine Student (GS) requirement (or through UAC if completing a recognised Australian Year 12 qualification).',
        sourceUrl: 'https://www.sydney.edu.au/study/applying/how-to-apply/international-students.html',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.sydney.edu.au/about-us/our-story/our-history.html',
        label: 'Our history — The University of Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.sydney.edu.au/about-us/faculties-and-schools.html',
        label: 'Faculties and schools — The University of Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.sydney.edu.au/study/applying/how-to-apply/undergraduate.html',
        label: 'How to apply for undergraduate courses (Domestic) — The University of Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.sydney.edu.au/study/applying/how-to-apply/postgraduate-coursework.html',
        label: 'How to apply for postgraduate courses (Domestic) — The University of Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.sydney.edu.au/study/applying/how-to-apply/international-students.html',
        label: 'How to apply as an international student — The University of Sydney',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'unsw',
    slug: 'unsw-sydney',
    nameEn: 'UNSW Sydney',
    type: 'public-university',
    category: 'public-research-university',
    region: 'australia-nz',
    country: 'australia',
    city: 'Sydney',
    state: 'New South Wales',
    established: 1949,
    admissionExams: ['ATAR / HSC / IB (UAC)', 'UCAT ANZ (Bachelor of Medical Studies / Doctor of Medicine)', 'LAT (Law Admission Test)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.unsw.edu.au',
    descriptionEn:
      'UNSW Sydney is a public research university in Sydney, New South Wales, Australia, established in 1949.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts, Design & Architecture',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
      },
      {
        name: 'UNSW Business School',
        specialization: 'business',
        sourceUrl: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
      },
      {
        name: 'UNSW Law & Justice',
        specialization: 'law',
        sourceUrl: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
      },
      {
        name: 'UNSW Medicine & Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
      },
      {
        name: 'UNSW Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
      },
      {
        name: 'UNSW Canberra',
        specialization: 'engineering',
        sourceUrl: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic undergraduate applicants (Australian and New Zealand citizens, Australian permanent residents, and permanent Australian humanitarian visa holders) apply through the Universities Admissions Centre (UAC).',
        sourceUrl: 'https://www.unsw.edu.au/study/how-to-apply/undergraduate',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Domestic applicants for most postgraduate coursework degrees apply directly through the UNSW Applicant Portal, while Juris Doctor, Master of Teaching (Primary and Secondary), and School of Population Health programs are processed through the Universities Admissions Centre (UAC).',
        sourceUrl: 'https://www.unsw.edu.au/study/how-to-apply/postgraduate',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online directly through the UNSW Applicant Portal, except international undergraduate applicants currently completing an Australian Year 12, an International Baccalaureate Diploma, or NCEA Level 3, who apply through the Universities Admissions Centre (UAC).',
        sourceUrl: 'https://www.unsw.edu.au/study/how-to-apply/international',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.unsw.edu.au/about-us/our-story/history',
        label: 'History — UNSW Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.unsw.edu.au/about-us/excellence/faculties-schools',
        label: 'Our faculties & schools — UNSW Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.unsw.edu.au/study/how-to-apply/undergraduate',
        label: 'Applying for undergraduate study — UNSW Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.unsw.edu.au/study/how-to-apply/postgraduate',
        label: 'Applying for postgraduate study — UNSW Sydney',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.unsw.edu.au/study/how-to-apply/international',
        label: 'Applying as an international student — UNSW Sydney',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'anu',
    slug: 'australian-national-university',
    nameEn: 'Australian National University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'australia-nz',
    country: 'australia',
    city: 'Canberra',
    state: 'Australian Capital Territory',
    established: 1946,
    admissionExams: ['ATAR / IB (ANU Direct / UAC)', 'GAMSAT (Doctor of Medicine and Surgery)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.anu.edu.au',
    descriptionEn:
      'Australian National University is a public research university in Canberra, Australian Capital Territory, Australia, established in 1946.',
    courses: [],
    organisation: [
      {
        name: 'ANU College of Arts & Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.anu.edu.au/about/academic-colleges',
      },
      {
        name: 'ANU College of Asia & the Pacific',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.anu.edu.au/about/academic-colleges',
      },
      {
        name: 'ANU College of Business & Economics',
        specialization: 'business',
        sourceUrl: 'https://www.anu.edu.au/about/academic-colleges',
      },
      {
        name: 'ANU College of Law, Governance & Policy',
        specialization: 'law',
        sourceUrl: 'https://www.anu.edu.au/about/academic-colleges',
      },
      {
        name: 'ANU College of Science & Medicine',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.anu.edu.au/about/academic-colleges',
      },
      {
        name: 'ANU College of Systems & Society',
        specialization: 'engineering',
        sourceUrl: 'https://www.anu.edu.au/about/academic-colleges',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic undergraduate applicants apply either directly to the Australian National University during the direct application window or through the Universities Admissions Centre (UAC).',
        sourceUrl: 'https://study.anu.edu.au/apply/domestic-undergraduate',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Domestic postgraduate coursework applicants apply online through ANU’s postgraduate application pathways or UAC depending on program requirements, while Doctor of Medicine and Surgery applicants follow the graduate medical admissions process.',
        sourceUrl: 'https://study.anu.edu.au/apply/domestic-postgraduate',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International undergraduate and postgraduate applicants apply online directly to the Australian National University or through an authorised ANU education agent, providing academic transcripts and evidence of English language proficiency.',
        sourceUrl: 'https://study.anu.edu.au/apply/international-applications',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.anu.edu.au/about/our-history',
        label: 'Our history — Australian National University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.anu.edu.au/about/academic-colleges',
        label: 'Academic Colleges — Australian National University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://study.anu.edu.au/apply/domestic-undergraduate',
        label: 'Domestic undergraduate applications — Australian National University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://study.anu.edu.au/apply/domestic-postgraduate',
        label: 'Domestic postgraduate applications — Australian National University',
        readOn: '2026-11-22',
      },
      {
        url: 'https://study.anu.edu.au/apply/international-applications',
        label: 'International undergraduate & postgraduate applications — Australian National University',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'u-auckland',
    slug: 'university-of-auckland',
    nameEn: 'University of Auckland',
    type: 'public-university',
    category: 'public-research-university',
    region: 'australia-nz',
    country: 'new-zealand',
    city: 'Auckland',
    established: 1883,
    admissionExams: ['NCEA Level 3 University Entrance / CIE / IB', 'UCAT ANZ (Bachelor of Medicine and Bachelor of Surgery)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.auckland.ac.nz',
    descriptionEn:
      'University of Auckland is a public research university in Auckland, New Zealand, established in 1883.',
    courses: [],
    organisation: [
      {
        name: 'Auckland Law School',
        specialization: 'law',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
      {
        name: 'Faculty of Arts and Education',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
      {
        name: 'Business School',
        specialization: 'business',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
      {
        name: 'Faculty of Engineering and Design',
        specialization: 'engineering',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
      {
        name: 'Faculty of Medical and Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
      {
        name: 'Liggins Institute',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
      {
        name: 'Auckland Bioengineering Institute',
        specialization: 'engineering',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic undergraduate, postgraduate, and doctoral applicants register via the University Single Sign-On portal and submit an online Application for Admission directly to the University of Auckland, providing their National Student Number (NSN) or prior qualification records.',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/undergraduate-admission.html',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants submit an online Application for Admission directly to the University of Auckland or apply through an official University of Auckland overseas representative, uploading academic transcripts and English proficiency documentation.',
        sourceUrl: 'https://www.auckland.ac.nz/en/study/international-students/how-to-apply.html',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.auckland.ac.nz/en/about-us/about-the-university.html',
        label: 'About the University — University of Auckland',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.auckland.ac.nz/en/study/our-faculties.html',
        label: 'Our faculties — University of Auckland',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/undergraduate-admission.html',
        label: 'Undergraduate application guide — University of Auckland',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.auckland.ac.nz/en/study/international-students/how-to-apply.html',
        label: 'How to apply (international students) — University of Auckland',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'otago',
    slug: 'university-of-otago',
    nameEn: 'University of Otago',
    type: 'research-university',
    region: 'australia-nz',
    country: 'new-zealand',
    city: 'Dunedin',
    established: 1869,
    admissionExams: ['IELTS / TOEFL / PTE'],
    applicationPlatform: 'Direct via Otago',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.otago.ac.nz',
    descriptionEn:
      'New Zealand\'s oldest university, founded in 1869 and offering programmes across medicine, dentistry, health sciences, sciences, humanities, and business. Located in Dunedin on the South Island with a residential college system.',
    courses: ['Medicine', 'Dentistry', 'Health Sciences', 'Marine Science'],
  },

  // ─────────────────────────── Russia & CIS (11) ───────────────────────────
  {
    id: 'msu',
    slug: 'lomonosov-moscow-state-university',
    nameEn: 'Lomonosov Moscow State University',
    type: 'research-university',
    region: 'russia',
    country: 'russia',
    city: 'Moscow',
    established: 1755,
    admissionExams: ['Russian language test (TORFL) / IELTS / TOEFL for English-taught'],
    // NOT Russia.Study — that is a private consultancy (UniBase), not an official
    // portal. Same correction as lib/regions.ts; see the 2026-06-14 audit-log row.
    applicationPlatform: 'Direct via MSU / official government admission portal',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.msu.ru',
    descriptionEn:
      'Public research university in Moscow, founded in 1755 and named after Mikhail Lomonosov. Most programmes are taught in Russian, alongside English-taught master\'s tracks; the Open Doors scholarship covers tuition for selected international applicants.',
    courses: ['Mathematics', 'Physics', 'Computer Science', 'International Relations'],
  },
  {
    id: 'mipt',
    slug: 'moscow-institute-of-physics-and-technology',
    nameEn: 'Moscow Institute of Physics and Technology',
    type: 'institute-of-technology',
    region: 'russia',
    country: 'russia',
    city: 'Dolgoprudny',
    established: 1946,
    admissionExams: ['MIPT entrance exam / IELTS / TOEFL'],
    applicationPlatform: 'Direct via MIPT',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://mipt.ru',
    descriptionEn:
      'Public institute of technology in Dolgoprudny (Moscow Region) focused on physics, mathematics, and theoretical computer science. The "Phystech" model combines theoretical training with partner research-institute integration, alongside English-taught master\'s tracks.',
    courses: ['Physics', 'Mathematics', 'Computer Science', 'Applied Mathematics'],
  },
  {
    id: 'hse',
    slug: 'higher-school-of-economics',
    nameEn: 'HSE University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'russia',
    country: 'russia',
    city: 'Moscow',
    established: 1992,
    admissionExams: [
      'HSE University International Olympiad',
      'Open Doors: Russian Scholarship Project',
      'Portfolio competition (graduate)',
    ],
    applicationPlatform: 'Direct via HSE University Admissions / Sodruzhestvo platform',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.hse.ru/en/',
    descriptionEn: 'HSE University is a public research university in Moscow, Russia, established in 1992.',
    courses: [],
    instructionNote: {
      text: 'HSE University delivers bachelor’s, master’s, and doctoral programmes in both Russian and English across its Moscow and regional campuses, alongside an International Preparatory Year for Russian language training.',
      sourceUrl: 'https://admissions.hse.ru/en/undergraduate-apply',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'Faculty of Mathematics', specialization: 'mathematics', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Economic Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'HSE Tikhonov Moscow Institute of Electronics and Mathematics (MIEM HSE)', specialization: 'engineering', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Computer Science', specialization: 'computing', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Graduate School of Business', specialization: 'business', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Law', specialization: 'law', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Humanities', specialization: 'arts-humanities', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Creative Industries', specialization: 'media-communication', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of World Economy and International Affairs', specialization: 'social-sciences', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Physics', specialization: 'natural-sciences', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Chemistry', specialization: 'natural-sciences', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
      { name: 'Faculty of Urban and Regional Development', specialization: 'architecture-design', sourceUrl: 'https://www.hse.ru/en/education/faculty/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply to HSE University bachelor’s programmes in Russian or English under fee-paying or competitive scholarship tracks published through HSE Admissions.',
        sourceUrl: 'https://admissions.hse.ru/en/undergraduate-apply',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply for fee-paying places or tuition-free admission tracks via the HSE University International Olympiad, Open Doors Russian Scholarship, or Rossotrudnichestvo quota (registering via the Sodruzhestvo platform for Olympiad selection).',
        sourceUrl: 'https://admissions.hse.ru/en/undergraduate-apply',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply for master’s programmes (portfolio selection or tuition-based entry) or doctoral schools (including combined master’s–PhD tracks) through HSE Graduate and Doctoral Admissions.',
        sourceUrl: 'https://aspirantura.hse.ru/en/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International master’s and doctoral candidates apply via portfolio competition, the HSE International Olympiad, Rossotrudnichestvo quota, or fee-paying admission in Russian or English.',
        sourceUrl: 'https://admissions.hse.ru/en/graduate-apply',
      },
    ],
    sources: [
      { url: 'https://www.hse.ru/en/info/hist/', label: 'HSE University History (established 1992)', readOn: '2026-11-25' },
      { url: 'https://www.hse.ru/en/education/faculty/', label: 'Faculties and institutes at HSE University', readOn: '2026-11-25' },
      { url: 'https://admissions.hse.ru/en/undergraduate-apply', label: 'Undergraduate admission tracks (Olympiads, Open Doors, Rossotrudnichestvo, fee-paying)', readOn: '2026-11-25' },
      { url: 'https://admissions.hse.ru/en/graduate-apply', label: 'Graduate admission tracks and portfolio selection', readOn: '2026-11-25' },
      { url: 'https://aspirantura.hse.ru/en/', label: 'HSE Doctoral Programmes and admission procedures', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'itmo',
    slug: 'itmo-university',
    nameEn: 'ITMO University',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'russia',
    country: 'russia',
    city: 'Saint Petersburg',
    established: 1900,
    admissionExams: [
      'ITMO University Entrance Exams',
      'University admission competitions (exam/tuition-waiver tracks)',
    ],
    applicationPlatform: 'Direct via ITMO University Admissions / Russian Government Scholarship',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://en.itmo.ru/en/',
    descriptionEn: 'ITMO University is an institute of technology in Saint Petersburg, Russia, established in 1900.',
    courses: [],
    instructionNote: {
      text: 'ITMO University teaches bachelor’s programmes and the foundation programme in Russian, while offering master’s and PhD programmes in both Russian and English.',
      sourceUrl: 'https://en.itmo.ru/en/page/295/Programs.htm',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'School of Computer Technologies and Control', specialization: 'computing', sourceUrl: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm' },
      { name: 'School of Translational Information Technologies', specialization: 'computing', sourceUrl: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm' },
      { name: 'School of Physics and Engineering', specialization: 'engineering', sourceUrl: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm' },
      { name: 'School of Life Sciences', specialization: 'natural-sciences', sourceUrl: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm' },
      { name: 'Faculty of Technological Management and Innovations', specialization: 'business', sourceUrl: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm' },
      { name: 'Institute of Design & Urban Studies', specialization: 'architecture-design', sourceUrl: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm' },
      { name: 'Center of Social Sciences and Humanities', specialization: 'social-sciences', sourceUrl: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply to ITMO University bachelor’s programmes (taught in Russian) through ITMO Admissions via standard entrance exams or qualifying competitions.',
        sourceUrl: 'https://en.itmo.ru/en/page/295/Programs.htm',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate applicants enter Russian-taught bachelor’s degrees directly or via ITMO’s Russian Foundation Program, with visa and accommodation support coordinated by ITMO’s International Office.',
        sourceUrl: 'https://en.itmo.ru/en/page/288/Overview.htm',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply to master’s or PhD programmes (taught in Russian or English) on ITMO’s admissions website, selecting a research supervisor and completing entrance exams.',
        sourceUrl: 'https://en.itmo.ru/en/page/151/Postgraduate.htm',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants can apply to English-taught international master’s or PhD tracks on a tuition-fee basis (passing entrance exams after contacting a supervisor for PhD) or via the Russian Government Scholarship.',
        sourceUrl: 'https://en.itmo.ru/en/page/151/Postgraduate.htm',
      },
    ],
    sources: [
      { url: 'https://en.itmo.ru/en/page/42/Facts_&_Figures.htm', label: 'ITMO University Facts & Figures (established 1900)', readOn: '2026-11-25' },
      { url: 'https://en.itmo.ru/en/department_list/Academic_Structure.htm', label: 'Academic Structure — schools, faculties, and institutes at ITMO', readOn: '2026-11-25' },
      { url: 'https://en.itmo.ru/en/page/295/Programs.htm', label: 'Majors & Courses (Foundation, Bachelor’s, International Master’s, PhD)', readOn: '2026-11-25' },
      { url: 'https://en.itmo.ru/en/page/151/Postgraduate.htm', label: 'Postgraduate PhD admissions (entrance exams and Russian Government Scholarship)', readOn: '2026-11-25' },
      { url: 'https://en.itmo.ru/en/page/288/Overview.htm', label: 'International overview, visa support, and accommodation', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'skoltech',
    slug: 'skoltech',
    nameEn: 'Skolkovo Institute of Science and Technology (Skoltech)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'private',
    region: 'russia',
    country: 'russia',
    city: 'Moscow',
    established: 2011,
    admissionExams: [
      'Skoltech competitive selection (application review and entrance testing)',
    ],
    applicationPlatform: 'Direct via Skoltech Admissions',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.skoltech.ru/en/',
    descriptionEn: 'Skolkovo Institute of Science and Technology (Skoltech) is an institute of technology in Moscow, Russia, established in 2011.',
    courses: [],
    organisation: [
      { name: 'Artificial Intelligence and Machine Learning', specialization: 'computing', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Advanced Computational Science', specialization: 'computing', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Engineering Systems: Aerospace, Robotics, and Digital Engineering', specialization: 'engineering', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Materials Science', specialization: 'engineering', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Digital Electrical Energy', specialization: 'engineering', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Petroleum Engineering', specialization: 'engineering', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Mathematical and Theoretical Physics', specialization: 'natural-sciences', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Life Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.skoltech.ru/en/education' },
      { name: 'Photonics & Quantum Materials', specialization: 'natural-sciences', sourceUrl: 'https://www.skoltech.ru/en/education' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply directly online to Skoltech’s English-taught MSc or PhD programmes in STEM fields through Skoltech’s competitive selection process.',
        sourceUrl: 'https://www.skoltech.ru/en/admissions',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants apply directly to Skoltech’s English-medium MSc or PhD tracks and complete foreign-degree legalization and recognition procedures published by Skoltech Admissions.',
        sourceUrl: 'https://www.skoltech.ru/en/postuplenie-v-magistraturu',
      },
    ],
    sources: [
      { url: 'https://www.skoltech.ru/en/about', label: 'About Skoltech (established 2011)', readOn: '2026-11-25' },
      { url: 'https://www.skoltech.ru/en/education', label: 'English-taught MSc and PhD STEM programmes at Skoltech', readOn: '2026-11-25' },
      { url: 'https://www.skoltech.ru/en/admissions', label: 'Skoltech Admissions overview (English language of instruction and competitive selection)', readOn: '2026-11-25' },
      { url: 'https://www.skoltech.ru/en/postuplenie-v-magistraturu', label: 'Apply for MSc Programs (application process and legalization/recognition)', readOn: '2026-11-25' },
      { url: 'https://www.skoltech.ru/en/postuplenie-v-aspiranturu', label: 'Apply for PhD Programs (application process and legalization/recognition)', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'nazarbayev-university',
    slug: 'nazarbayev-university',
    nameEn: 'Nazarbayev University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'russia',
    country: 'kazakhstan',
    city: 'Astana',
    established: 2010,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'GRE (graduate, programme-dependent)',
      'GMAT (graduate, programme-dependent)',
    ],
    applicationPlatform: 'Direct via Nazarbayev University (admissions.nu.edu.kz)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://nu.edu.kz/',
    descriptionEn: 'Nazarbayev University is a public research university in Astana, Kazakhstan, established in 2010.',
    courses: [],
    organisation: [
      { name: 'School of Engineering', specialization: 'engineering', sourceUrl: 'https://nu.edu.kz/academics/schools/' },
      { name: 'School of Computing and Artificial Intelligence', specialization: 'computing', sourceUrl: 'https://nu.edu.kz/academics/schools/' },
      { name: 'School of Sciences and Humanities', specialization: 'natural-sciences', sourceUrl: 'https://nu.edu.kz/academics/schools/' },
      { name: 'School of Medicine', specialization: 'medicine-health', sourceUrl: 'https://nu.edu.kz/academics/schools/' },
      { name: 'Graduate School of Business', specialization: 'business', sourceUrl: 'https://nu.edu.kz/academics/schools/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Create a personal account on the admissions.nu.edu.kz portal in English to apply for Foundation or Undergraduate admission and submit official IELTS or TOEFL certificates.',
        sourceUrl: 'https://nu.edu.kz/admissions/how-to-apply/foundation-undergraduate/regular-admissions/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply in English via admissions.nu.edu.kz for Foundation or Undergraduate study across STEM, humanities, business, and social sciences, submitting IELTS or TOEFL scores.',
        sourceUrl: 'https://nu.edu.kz/admissions/international-admission/international-admission_general/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply via admissions.nu.edu.kz for Master’s, Doctoral (PhD), or medical residency tracks and submit official IELTS or TOEFL scores along with GRE or GMAT results where required.',
        sourceUrl: 'https://nu.edu.kz/admissions/how-to-apply/masters/regular-admissions-masters/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International master’s and PhD applicants register on admissions.nu.edu.kz, upload required credentials, and send official IELTS, TOEFL, GRE, or GMAT scores as specified by the programme.',
        sourceUrl: 'https://nu.edu.kz/admissions/how-to-apply/doctoral_programs/regular-admissions-phd/',
      },
    ],
    sources: [
      { url: 'https://nu.edu.kz/about/history-of-the-university/', label: 'History of Nazarbayev University (founded 2010; autonomous research university)', readOn: '2026-11-25' },
      { url: 'https://nu.edu.kz/academics/schools/', label: 'Academic schools and Center for Preparatory Studies at NU', readOn: '2026-11-25' },
      { url: 'https://nu.edu.kz/admissions/how-to-apply/foundation-undergraduate/regular-admissions/', label: 'Foundation and Undergraduate regular admissions (portal, IELTS/TOEFL)', readOn: '2026-11-25' },
      { url: 'https://nu.edu.kz/admissions/how-to-apply/masters/regular-admissions-masters/', label: 'Master’s regular admissions (IELTS, TOEFL, GRE, GMAT)', readOn: '2026-11-25' },
      { url: 'https://nu.edu.kz/admissions/how-to-apply/doctoral_programs/regular-admissions-phd/', label: 'PhD regular admissions (IELTS, TOEFL, GRE, GMAT)', readOn: '2026-11-25' },
      { url: 'https://nu.edu.kz/admissions/international-admission/international-admission_general/', label: 'International Admissions general overview', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'kaznu',
    slug: 'al-farabi-kazakh-national-university',
    nameEn: 'Al-Farabi Kazakh National University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'russia',
    country: 'kazakhstan',
    city: 'Almaty',
    established: 1934,
    admissionExams: [
      'KazNU admissions interview (international applicants)',
    ],
    applicationPlatform: 'Direct via Al-Farabi Kazakh National University portal',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://farabi.university/?lang=en',
    descriptionEn: 'Al-Farabi Kazakh National University is a public research university in Almaty, Kazakhstan, established in 1934.',
    courses: [],
    instructionNote: {
      text: 'Al-Farabi Kazakh National University delivers degree programmes across Kazakh, Russian, and English depending on programme track, plus a Faculty of Pre-Higher Education for international preparatory students.',
      sourceUrl: 'https://farabi.university/programs?lang=en',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'Information Technologies and Artificial Intelligence', specialization: 'computing', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Mechanics and Mathematics', specialization: 'mathematics', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Physics and Technology', specialization: 'natural-sciences', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Chemistry and Chemical Technology', specialization: 'natural-sciences', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Biology and Biotechnology', specialization: 'natural-sciences', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Geography and Environmental Management', specialization: 'agriculture-environment', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Medicine and Healthcare', specialization: 'medicine-health', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Graduate School of Economics and Business', specialization: 'business', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Law', specialization: 'law', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Journalism', specialization: 'media-communication', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'International Relations', specialization: 'social-sciences', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'History', specialization: 'arts-humanities', sourceUrl: 'https://farabi.university/programs?lang=en' },
      { name: 'Philology', specialization: 'arts-humanities', sourceUrl: 'https://farabi.university/programs?lang=en' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Apply through Al-Farabi Kazakh National University for Bachelor’s, Master’s, Doctorate, Internship, or Residency study across KazNU’s faculties.',
        sourceUrl: 'https://farabi.university/programs?lang=en',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants register online on the KazNU portal, upload scanned education documents, and complete an admissions interview assessing subject readiness and language of instruction prior to contract signing and visa invitation.',
        sourceUrl: 'https://farabi.university/foreign-applicants/',
      },
    ],
    sources: [
      { url: 'https://farabi.university/university/about?lang=en', label: 'About Al-Farabi Kazakh National University (research university status, Almaty)', readOn: '2026-11-25' },
      { url: 'https://farabi.university/programs?lang=en', label: 'Educational programmes and faculties across Bachelor’s, Master’s, Doctorate, and Residency', readOn: '2026-11-25' },
      { url: 'https://farabi.university/foreign-applicants/', label: 'Admissions for foreign applicants (online portal, interview, and visa invitation)', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'nuu',
    slug: 'national-university-of-uzbekistan',
    nameEn: 'National University of Uzbekistan named after Mirzo Ulugbek',
    type: 'public-university',
    category: 'public-research-university',
    region: 'russia',
    country: 'uzbekistan',
    city: 'Tashkent',
    established: 1918,
    admissionExams: [],
    applicationPlatform: 'Study in Uzbekistan portal / daraja.ilmiy.uz (doctoral) / National admissions',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://nuu.uz/en/',
    descriptionEn:
      'National University of Uzbekistan named after Mirzo Ulugbek is a public research university in Tashkent, Uzbekistan, established in 1918.',
    courses: [],
    organisation: [
      { name: 'Mathematics', specialization: 'mathematics', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Applied Mathematics and Intelligent Technologies faculty', specialization: 'computing', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Physics', specialization: 'natural-sciences', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Chemistry', specialization: 'natural-sciences', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Biology and Ecology', specialization: 'agriculture-environment', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Geology and Engineering Geology', specialization: 'engineering', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Geography and geoinformation systems', specialization: 'natural-sciences', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Economy', specialization: 'business', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'History', specialization: 'arts-humanities', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Social studies', specialization: 'social-sciences', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Foreign philology', specialization: 'arts-humanities', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
      { name: 'Journalism and uzbek philology', specialization: 'media-communication', sourceUrl: 'https://nuu.uz/en/fakultet-va-kafedralar/' },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign citizens review degree programmes, contract tuition details, student housing, and visa rules via NUU’s profile on the official Study in Uzbekistan portal, and register for PhD or DSc doctoral admission through daraja.ilmiy.uz.',
        sourceUrl: 'https://nuu.uz/en/study-in-uzbekistan/',
      },
    ],
    sources: [
      {
        url: 'https://nuu.uz/en/universitet/universitet-tarixi/',
        label: 'University history (founded 1918) — National University of Uzbekistan',
        readOn: '2026-11-29',
      },
      {
        url: 'https://nuu.uz/en/fakultet-va-kafedralar/',
        label: 'Faculties and academic departments — National University of Uzbekistan',
        readOn: '2026-11-29',
      },
      {
        url: 'https://nuu.uz/en/study-in-uzbekistan/',
        label: 'Study in Uzbekistan and foreign doctoral (daraja.ilmiy.uz) guidance — National University of Uzbekistan',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'knu',
    slug: 'kyrgyz-national-university',
    nameEn: 'Kyrgyz National University named after Jusup Balasagyn',
    type: 'research-university',
    region: 'russia',
    country: 'kyrgyzstan',
    city: 'Bishkek',
    established: 1925,
    admissionExams: ['Each programme page states the documents and any test it asks for'],
    applicationPlatform: 'Direct via the university',
    programLevels: [],
    englishTaught: false,
    websiteUrl: 'https://www.knu.kg/ky/archives/795',
    descriptionEn:
      'Kyrgyz National University named after Jusup Balasagyn publishes its general-information page in Kyrgyz. That page gives the full name as Жусуп Баласагын атындагы Кыргыз улуттук университети and an opening date of October 1925. It states that in October 1925 the Kyrgyz Institute of Education opened in Pishpek, that in 1927 it became the Central Pedagogical Technical School, that on 13 January 1932 a decision was taken to open the Kyrgyz State Pedagogical Institute in Pishpek, and that on 24 May 1951 the Council of Ministers created the Kyrgyz State University on that base, with a ceremonial opening on 31 August 1951. A short history on the same page states that in May 2002 the university received the name above. The page does not state a tuition fee. Fact files for 2025 and 2026 are linked there and were not read for this profile.',
    courses: [],
    lastVerified: '2026-10-04',
  },
  {
    id: 'sechenov',
    slug: 'sechenov-university',
    nameEn: 'Sechenov University (First Moscow State Medical University)',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'public',
    region: 'russia',
    country: 'russia',
    city: 'Moscow',
    established: 1758,
    admissionExams: [
      'Sechenov University entrance exams',
      'Preparatory Department (optional for Russian-taught programmes)',
    ],
    applicationPlatform: 'Direct via Sechenov University (abiturient.sechenov.ru)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.sechenov.ru/eng/',
    descriptionEn: 'Sechenov University (First Moscow State Medical University) is a specialist school in Moscow, Russia, established in 1758.',
    courses: [],
    instructionNote: {
      text: 'Sechenov University delivers General Medicine, Dentistry, and Pharmacy fully in English alongside broader Bachelor’s and Specialist programmes in Russian, and offers Clinical Medicine PhD study in Russian or English.',
      sourceUrl: 'https://www.sechenov.ru/eng/education-study/undergraduate/',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'Institute of Dentistry', specialization: 'medicine-health', sourceUrl: 'https://www.sechenov.ru/eng/study/' },
      { name: 'Institute of Molecular Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.sechenov.ru/eng/study/' },
      { name: 'Institute of Translational Medicine & Biotechnology', specialization: 'medicine-health', sourceUrl: 'https://www.sechenov.ru/eng/study/' },
      { name: 'Institute of Bionic Technology & Engineering', specialization: 'engineering', sourceUrl: 'https://www.sechenov.ru/eng/study/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply via abiturient.sechenov.ru or in person in Moscow for Bachelor’s and Specialist medical programmes (including General Medicine, Pediatrics, Dentistry, and Pharmacy).',
        sourceUrl: 'https://www.sechenov.ru/eng/education-study/admission/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply through abiturient.sechenov.ru under the separate competition for foreign citizens for Specialist degrees in General Medicine, Dentistry, or Pharmacy.',
        sourceUrl: 'https://www.sechenov.ru/eng/education-study/admission/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Submit an online application via the applicant personal account for Master’s, Clinical Residency, or full-time Clinical Medicine PhD study.',
        sourceUrl: 'https://www.sechenov.ru/eng/education-study/postgraduate/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International doctoral candidates apply through the applicant personal account for Sechenov’s Clinical Medicine PhD programme, where study and dissertation defence are available in Russian or English.',
        sourceUrl: 'https://www.sechenov.ru/eng/education-study/postgraduate/',
      },
    ],
    sources: [
      { url: 'https://www.sechenov.ru/eng/about/', label: 'About Sechenov University (origins in 1758; Ministry of Health of the Russian Federation)', readOn: '2026-11-25' },
      { url: 'https://www.sechenov.ru/eng/study/', label: 'Institutes and degree levels at Sechenov University', readOn: '2026-11-25' },
      { url: 'https://www.sechenov.ru/eng/education-study/undergraduate/', label: 'English-taught General Medicine, Dentistry, Pharmacy, and Russian undergraduate degrees', readOn: '2026-11-25' },
      { url: 'https://www.sechenov.ru/eng/education-study/admission/', label: 'Admissions portal (abiturient.sechenov.ru) and international competition', readOn: '2026-11-25' },
      { url: 'https://www.sechenov.ru/eng/education-study/postgraduate/', label: 'Postgraduate Clinical Medicine PhD programmes (Russian/English)', readOn: '2026-11-25' },
      { url: 'https://www.sechenov.ru/eng/education-study/preparatory-department/preparatory-department.php', label: 'Preparatory Department for foreign citizens (Russian, biology, chemistry, physics)', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'ysmu',
    slug: 'yerevan-state-medical-university',
    nameEn: 'Yerevan State Medical University',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'public',
    region: 'russia',
    country: 'armenia',
    city: 'Yerevan',
    established: 1920,
    admissionExams: [
      'Unified State Examinations of the Republic of Armenia (domestic)',
      'YSMU entrance tests — two subjects chosen from Physics, Chemistry, Biology (international)',
    ],
    applicationPlatform: 'dimord.am (Armenian citizens) / fs.emis.am (foreign citizens)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://ysmu.am/en/',
    descriptionEn: 'Yerevan State Medical University is a specialist school in Yerevan, Armenia, established in 1920.',
    courses: [],
    instructionNote: {
      text: 'Yerevan State Medical University conducts instruction in Armenian, Russian, and English; its trilingual MD Physician programme holds World Federation for Medical Education (WFME) international accreditation.',
      sourceUrl: 'https://ysmu.am/en/wfme/',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'Faculty of General Medicine', specialization: 'medicine-health', sourceUrl: 'https://ysmu.am/en/faculties/' },
      { name: 'Faculty of Stomatology', specialization: 'medicine-health', sourceUrl: 'https://ysmu.am/en/faculties/' },
      { name: 'Faculty of Pharmacy', specialization: 'medicine-health', sourceUrl: 'https://ysmu.am/en/faculties/' },
      { name: 'Faculty of Public Health', specialization: 'medicine-health', sourceUrl: 'https://ysmu.am/en/faculties/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Citizens of the Republic of Armenia apply through the national Unified State Examinations system published at dimord.am.',
        sourceUrl: 'https://ysmu.am/en/admission/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign citizens submit applications via fs.emis.am with secondary or secondary professional credentials and pass two entrance exams chosen from Physics, Chemistry, and Biology (or enter via the Preparatory Education Department).',
        sourceUrl: 'https://ysmu.am/en/admission-foreign-citizens/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply to clinical residency, Master’s, PhD, or doctorate research programmes under Republic of Armenia postgraduate admission procedures administered by YSMU.',
        sourceUrl: 'https://ysmu.am/en/research/doktorakan-krtutyun/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduates can pursue clinical residency, Master’s, or PhD research programmes at YSMU subject to Republic of Armenia postgraduate admission rules.',
        sourceUrl: 'https://ysmu.am/en/research/doktorakan-krtutyun/',
      },
    ],
    sources: [
      { url: 'https://ysmu.am/en/about-us/', label: 'About Yerevan State Medical University (100+ year history, clinical residency, international students)', readOn: '2026-11-25' },
      { url: 'https://ysmu.am/en/faculties/', label: 'Faculties at Yerevan State Medical University', readOn: '2026-11-25' },
      { url: 'https://ysmu.am/en/admission/', label: 'Domestic admission via Unified State Examinations (dimord.am)', readOn: '2026-11-25' },
      { url: 'https://ysmu.am/en/admission-foreign-citizens/', label: 'Admission for foreign citizens (fs.emis.am; Physics, Chemistry, Biology exams; trilingual instruction)', readOn: '2026-11-25' },
      { url: 'https://ysmu.am/en/wfme/', label: 'WFME international accreditation of trilingual MD Physician programme', readOn: '2026-11-25' },
      { url: 'https://ysmu.am/en/research/doktorakan-krtutyun/', label: 'Doctoral education (PhD and doctorate programmes)', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },

  // ─────────────────────────── Middle East (13) ───────────────────────────
  {
    id: 'nyu-abu-dhabi',
    slug: 'nyu-abu-dhabi',
    nameEn: 'NYU Abu Dhabi',
    type: 'private-university',
    category: 'private-research-university',
    region: 'middle-east',
    country: 'uae',
    city: 'Abu Dhabi',
    established: 2010,
    admissionExams: [
      'SAT / ACT (test-optional, undergraduate)',
      'English Language Proficiency test (undergraduate, if applicable)',
    ],
    applicationPlatform: 'Common App (undergraduate) / Direct via NYUAD (graduate)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://nyuad.nyu.edu/en/',
    descriptionEn: 'NYU Abu Dhabi is a private research university in Abu Dhabi, UAE, established in 2010.',
    courses: [],
    organisation: [
      { name: 'Engineering', specialization: 'engineering', sourceUrl: 'https://nyuad.nyu.edu/en/academics/divisions.html' },
      { name: 'Computer Science', specialization: 'computing', sourceUrl: 'https://nyuad.nyu.edu/en/academics/divisions.html' },
      { name: 'Science', specialization: 'natural-sciences', sourceUrl: 'https://nyuad.nyu.edu/en/academics/divisions.html' },
      { name: 'Mathematics', specialization: 'mathematics', sourceUrl: 'https://nyuad.nyu.edu/en/academics/divisions.html' },
      { name: 'Stern at NYUAD', specialization: 'business', sourceUrl: 'https://nyuad.nyu.edu/en/academics/divisions.html' },
      { name: 'Social Science', specialization: 'social-sciences', sourceUrl: 'https://nyuad.nyu.edu/en/academics/divisions.html' },
      { name: 'Arts and Humanities', specialization: 'arts-humanities', sourceUrl: 'https://nyuad.nyu.edu/en/academics/divisions.html' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply to NYU Abu Dhabi through the Common App and submit your academic record through the Self-reported Transcript and Academic Record System (STARS); standardized testing is test-optional.',
        sourceUrl: 'https://nyuad.nyu.edu/en/apply/undergraduate/apply.html',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Submit the Common App and STARS academic record; applicants whose native language is not English must submit an accepted English language proficiency test unless exempt under NYU’s curriculum rules.',
        sourceUrl: 'https://nyuad.nyu.edu/en/apply/undergraduate/apply.html',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Review programme-specific admissions steps, funding details, and deadlines for NYU Abu Dhabi’s master’s, MBA/EMBA, and Global PhD programmes.',
        sourceUrl: 'https://nyuad.nyu.edu/en/apply/graduate.html',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Apply directly through each graduate programme’s admissions portal across Arts and Humanities, Engineering, Science, Social Science, or Stern at NYUAD.',
        sourceUrl: 'https://nyuad.nyu.edu/en/apply/graduate.html',
      },
    ],
    sources: [
      { url: 'https://nyuad.nyu.edu/en/about/facts-and-figures.html', label: 'NYU Abu Dhabi Facts and Figures (opened 2010)', readOn: '2026-11-25' },
      { url: 'https://nyuad.nyu.edu/en/academics/divisions.html', label: 'Academic divisions and programmes', readOn: '2026-11-25' },
      { url: 'https://nyuad.nyu.edu/en/apply/undergraduate/apply.html', label: 'Undergraduate application, Common App, and testing policy', readOn: '2026-11-25' },
      { url: 'https://nyuad.nyu.edu/en/apply/graduate.html', label: 'Graduate programme admissions directory', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'kaust',
    slug: 'kaust',
    nameEn: 'King Abdullah University of Science and Technology',
    type: 'private-university',
    category: 'private-research-university',
    region: 'middle-east',
    country: 'saudi-arabia',
    city: 'Thuwal',
    established: 2009,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'PTE Academic',
      'Cambridge C1 Advanced / C2 Proficiency',
      'GRE (optional)',
      'PGAT (optional)',
    ],
    applicationPlatform: 'Direct via KAUST Admissions',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.kaust.edu.sa/en/',
    descriptionEn: 'King Abdullah University of Science and Technology is a private research university in Thuwal, Saudi Arabia, established in 2009.',
    courses: [],
    organisation: [
      { name: 'Physical Science and Engineering', specialization: 'engineering', sourceUrl: 'https://www.kaust.edu.sa/en/study/division-programs' },
      { name: 'Computer, Electrical and Mathematical Science and Engineering', specialization: 'computing', sourceUrl: 'https://www.kaust.edu.sa/en/study/division-programs' },
      { name: 'Biological and Environmental Science and Engineering', specialization: 'agriculture-environment', sourceUrl: 'https://www.kaust.edu.sa/en/study/division-programs' },
      { name: 'Biomedical Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.kaust.edu.sa/en/study/division-programs' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply directly online to KAUST for MS, MS/PhD, or PhD study with transcripts, CV, statement of purpose, and academic references; GRE or PGAT scores are optional.',
        sourceUrl: 'https://admissions.kaust.edu.sa/how-to-apply/entry-requirements',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Submit an accepted English proficiency score — IELTS Academic, TOEFL iBT, PTE Academic, or Cambridge C1 Advanced/C2 Proficiency (Duolingo is not accepted for MS/PhD degree admission) — unless exempt under KAUST’s degree-country rules.',
        sourceUrl: 'https://admissions.kaust.edu.sa/how-to-apply/entry-requirements',
      },
    ],
    sources: [
      { url: 'https://www.kaust.edu.sa/en/about', label: 'About KAUST (established 2009)', readOn: '2026-11-25' },
      { url: 'https://www.kaust.edu.sa/en/study/division-programs', label: 'KAUST academic divisions and degree programmes', readOn: '2026-11-25' },
      { url: 'https://admissions.kaust.edu.sa/how-to-apply/entry-requirements', label: 'Graduate entry requirements, English tests, and GRE/PGAT policy', readOn: '2026-11-25' },
      { url: 'https://admissions.kaust.edu.sa/info-and-contact/faqs', label: 'KAUST Admissions FAQs', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'khalifa',
    slug: 'khalifa-university',
    nameEn: 'Khalifa University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'middle-east',
    country: 'uae',
    city: 'Abu Dhabi',
    established: 2007,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'SAT (undergraduate math option)',
      'GRE (graduate)',
      'EmSAT (graduate / Medicine)',
    ],
    applicationPlatform: 'Direct via Khalifa University',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ku.ac.ae/',
    descriptionEn: 'Khalifa University is a public research university in Abu Dhabi, UAE, established in 2007.',
    courses: [],
    organisation: [
      { name: 'College of Engineering and Physical Sciences', specialization: 'engineering', sourceUrl: 'https://www.ku.ac.ae/colleges' },
      { name: 'College of Computing and Mathematical Sciences', specialization: 'computing', sourceUrl: 'https://www.ku.ac.ae/colleges' },
      { name: 'College of Medicine and Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.ku.ac.ae/colleges' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply directly through Khalifa University’s undergraduate portal with qualifying high school transcripts, subject prerequisites, and IELTS Academic or TOEFL iBT (SAT Math, AP, IB, or A-Level Math can satisfy math testing).',
        sourceUrl: 'https://www.ku.ac.ae/undergraduate-admissions',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply directly online and submit recognized secondary credentials, subject prerequisites, and IELTS Academic or TOEFL iBT scores.',
        sourceUrl: 'https://www.ku.ac.ae/undergraduate-admissions',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Submit your master’s, PhD, or MD application online with degree transcripts, references, statement of purpose, and required GRE, EmSAT, or English scores.',
        sourceUrl: 'https://www.ku.ac.ae/postgraduate-admissions',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Meet graduate English proficiency via IELTS Academic or test-centre TOEFL iBT (TOEFL iBT Home Edition and GRE Home Edition are not accepted) and programme-specific GRE requirements.',
        sourceUrl: 'https://www.ku.ac.ae/postgraduate-admissions',
      },
    ],
    sources: [
      { url: 'https://www.ku.ac.ae/history', label: 'Khalifa University history (established 2007; 2017 merger)', readOn: '2026-11-25' },
      { url: 'https://www.ku.ac.ae/colleges', label: 'Khalifa University colleges', readOn: '2026-11-25' },
      { url: 'https://www.ku.ac.ae/undergraduate-admissions', label: 'Undergraduate admission requirements and accepted tests', readOn: '2026-11-25' },
      { url: 'https://www.ku.ac.ae/postgraduate-admissions', label: 'Postgraduate admission requirements, GRE, and English tests', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'qatar-university',
    slug: 'qatar-university',
    nameEn: 'Qatar University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'middle-east',
    country: 'qatar',
    city: 'Doha',
    established: 1977,
    admissionExams: [
      'IELTS Academic / TOEFL iBT / ACCUPLACER ESL (English-track colleges)',
      'SAT / ACT / QU-Placer Math Test (STEM & Health Cluster colleges)',
    ],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    instructionNote: {
      text: 'Instruction at Qatar University varies by college and track: Engineering, Science tracks, Secondary Mathematics/Science Education, and the Health Cluster colleges require English and Mathematics competency (or the Foundation Program where eligible), alongside Arabic-medium tracks in other colleges.',
      sourceUrl: 'https://www.qu.edu.qa/en-us/testing-center/rules',
    },
    websiteUrl: 'https://www.qu.edu.qa/en-us',
    descriptionEn:
      'Qatar University is a public research university in Doha, Qatar, established in 1977.',
    courses: [],
    organisation: [
      { name: 'College of Education', specialization: 'education', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Engineering', specialization: 'engineering', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Business and Economics', specialization: 'business', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Arts and Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Law', specialization: 'law', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Pharmacy', specialization: 'medicine-health', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Dental Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Nursing', specialization: 'medicine-health', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
      { name: 'College of Sport Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.qu.edu.qa/en-us/colleges' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Qatari and resident first-year applicants apply online through Qatar University with a certified Qatari Secondary School Certificate or recognised private/international high school credentials, plus Foundation Program placement or competency test scores where required.',
        sourceUrl:
          'https://www.qu.edu.qa/en-us/students/admission/undergraduate/admission-requirements',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Applicants from outside Qatar submit an online application, passport copy, and certified 12-year secondary transcripts; non-Qatari applicants to Health Cluster colleges must meet IELTS/TOEFL iBT and SAT/ACT/QU-Placer Math thresholds at application.',
        sourceUrl: 'https://www.qu.edu.qa/en-us/testing-center/rules',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Certificate, master’s, PharmD, and doctoral applicants apply online through Graduate Admissions with certified university transcripts and programme-specific competency test scores.',
        sourceUrl: 'https://www.qu.edu.qa/en-us/students/admission/graduate',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.qu.edu.qa/en-us/about',
        label: 'About Us (inception 1977) — Qatar University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.qu.edu.qa/en-us/colleges',
        label: 'Our Colleges — Qatar University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.qu.edu.qa/en-us/students/admission/undergraduate/admission-requirements',
        label: 'Undergraduate Admission Requirements — Qatar University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.qu.edu.qa/en-us/testing-center/rules',
        label: 'Exemption and Placement Rules — Qatar University Testing Center',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.qu.edu.qa/en-us/students/admission/graduate',
        label: 'Graduate Admissions — Qatar University',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'technion',
    slug: 'technion-israel-institute',
    nameEn: 'Technion — Israel Institute of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'middle-east',
    country: 'israel',
    city: 'Haifa',
    established: 1912,
    admissionExams: [
      'Israeli Psychometric Entrance Test (undergraduate)',
      'SAT (undergraduate)',
      'ACT (undergraduate)',
    ],
    applicationPlatform: 'Direct via Technion / Technion International',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.technion.ac.il/en/',
    descriptionEn: 'Technion — Israel Institute of Technology is an institute of technology in Haifa, Israel, established in 1912.',
    courses: [],
    instructionNote: {
      text: 'Undergraduate degrees are taught primarily in Hebrew, with Technion International offering a first-year English track in Engineering or Science that transitions into Hebrew; graduate degrees are offered in English through the Irwin & Joan Jacobs Graduate School.',
      sourceUrl: 'https://int.technion.ac.il/programs/bsc-in-engineering-1st-year-in-english/',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'Faculty of Computer Science', specialization: 'computing', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Andrew and Erna Viterbi Faculty of Electrical and Computer Engineering', specialization: 'engineering', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Faculty of Aerospace Engineering', specialization: 'engineering', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Faculty of Data and Decision Sciences', specialization: 'computing', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Faculty of Architecture and Town Planning', specialization: 'architecture-design', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Faculty of Mathematics', specialization: 'mathematics', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Faculty of Physics', specialization: 'natural-sciences', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Faculty of Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.technion.ac.il/en/about/' },
      { name: 'Department of Humanities and Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.technion.ac.il/en/about/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Review undergraduate study tracks across Technion’s science, engineering, architecture, and medical faculties and register directly through Technion Admissions.',
        sourceUrl: 'https://www.technion.ac.il/en/admission/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Apply to Technion International’s BSc first-year-in-English track with recognized high school credentials and an Israeli Psychometric Entrance Test, SAT, or ACT score.',
        sourceUrl: 'https://int.technion.ac.il/programs/bsc-in-engineering-1st-year-in-english/admission-and-costs/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Identify a research field and faculty advisor, then submit your master’s or doctoral registration online through the Irwin & Joan Jacobs Graduate School.',
        sourceUrl: 'https://graduate.technion.ac.il/en/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Contact a prospective faculty advisor in your research area and apply online to English-taught graduate programmes through Technion International and the Graduate School.',
        sourceUrl: 'https://int.technion.ac.il/programs/graduate-school/',
      },
    ],
    sources: [
      { url: 'https://int.technion.ac.il/about-technion/', label: 'About Technion (founded 1912)', readOn: '2026-11-25' },
      { url: 'https://www.technion.ac.il/en/about/', label: 'Technion faculties and institutional overview', readOn: '2026-11-25' },
      { url: 'https://int.technion.ac.il/programs/bsc-in-engineering-1st-year-in-english/admission-and-costs/', label: 'International undergraduate admission requirements (SAT, ACT, Psychometric)', readOn: '2026-11-25' },
      { url: 'https://int.technion.ac.il/programs/graduate-school/', label: 'English-taught graduate programmes and advisor steps', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'aus',
    slug: 'american-university-of-sharjah',
    nameEn: 'American University of Sharjah',
    type: 'private-university',
    category: 'private-research-university',
    region: 'middle-east',
    country: 'uae',
    city: 'Sharjah',
    established: 1997,
    admissionExams: [
      'IELTS Academic',
      'TOEFL iBT',
      'SAT Math (American / SABIS curricula, undergraduate)',
      'EmSAT Achieve-English (graduate)',
      'GMAT (MBA / doctoral, programme-dependent)',
      'GRE (doctoral, programme-dependent)',
    ],
    applicationPlatform: 'Direct via AUS',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.aus.edu/',
    descriptionEn: 'American University of Sharjah is a private research university in Sharjah, UAE, established in 1997.',
    courses: [],
    organisation: [
      { name: 'College of Engineering', specialization: 'engineering', sourceUrl: 'https://www.aus.edu/admissions/masters-degrees' },
      { name: 'Department of Computer Science and Engineering', specialization: 'computing', sourceUrl: 'https://www.aus.edu/cen/department-of-computer-science-and-engineering' },
      { name: 'College of Architecture, Art and Design', specialization: 'architecture-design', sourceUrl: 'https://www.aus.edu/admissions/masters-degrees' },
      { name: 'College of Arts and Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.aus.edu/admissions/masters-degrees' },
      { name: 'School of Business Administration', specialization: 'business', sourceUrl: 'https://www.aus.edu/admissions/masters-degrees' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply directly to AUS with secondary school transcripts, IELTS Academic or TOEFL (only TOEFL and IELTS are accepted; Home Edition, IELTS Indicator, and Linguaskill are not accepted), and SAT Math for American/SABIS curricula.',
        sourceUrl: 'https://www.aus.edu/admissions/bachelors-degrees/application-requirements',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants submit secondary credentials for UAE equivalency alongside valid IELTS Academic or TOEFL scores (plus SAT Math where required by curriculum).',
        sourceUrl: 'https://www.aus.edu/admissions/bachelors-degrees/application-requirements',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply directly for master’s study with undergraduate transcripts, references, IELTS Academic, TOEFL, or EmSAT Achieve-English, plus GMAT (or the AUS MBA Admission Test) for MBA applicants.',
        sourceUrl: 'https://www.aus.edu/admissions/masters-degrees/application-requirements',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Submit recognized degree transcripts, English proficiency via IELTS Academic or TOEFL (Home Edition and IELTS Indicator are not accepted), and programme-specific GRE or GMAT scores for doctoral and MBA routes.',
        sourceUrl: 'https://www.aus.edu/admissions/doctoral-degrees/application-requirements',
      },
    ],
    sources: [
      { url: 'https://www.aus.edu/about/aus-at-a-glance', label: 'AUS at a Glance (founded 1997)', readOn: '2026-11-25' },
      { url: 'https://www.aus.edu/cen/department-of-computer-science-and-engineering', label: 'Department of Computer Science and Engineering', readOn: '2026-11-25' },
      { url: 'https://www.aus.edu/admissions/bachelors-degrees/application-requirements', label: 'Undergraduate application, SAT Math, and English requirements', readOn: '2026-11-25' },
      { url: 'https://www.aus.edu/admissions/masters-degrees/application-requirements', label: 'Master’s application requirements', readOn: '2026-11-25' },
      { url: 'https://www.aus.edu/admissions/doctoral-degrees/application-requirements', label: 'Doctoral application requirements (GRE/GMAT/English)', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'mbzuai',
    slug: 'mbzuai',
    nameEn: 'Mohamed bin Zayed University of Artificial Intelligence',
    type: 'research-university',
    region: 'middle-east',
    country: 'uae',
    city: 'Abu Dhabi',
    established: 2019,
    admissionExams: ['IELTS / TOEFL', 'GRE (optional)'],
    applicationPlatform: 'Direct via MBZUAI',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://mbzuai.ac.ae',
    descriptionEn:
      'A research university in Abu Dhabi focused entirely on artificial intelligence, offering degrees in fields such as machine learning, computer vision, and natural language processing. All instruction is in English, and the university is known for funded graduate study.',
    courses: ['Machine Learning', 'Computer Vision', 'Natural Language Processing', 'Computer Science', 'Robotics'],
  },
  {
    id: 'kfupm',
    slug: 'king-fahd-university',
    nameEn: 'King Fahd University of Petroleum and Minerals',
    type: 'public-university',
    category: 'public-research-university',
    region: 'middle-east',
    country: 'saudi-arabia',
    city: 'Dhahran',
    established: 1963,
    admissionExams: [
      'SAT (undergraduate SAT Track)',
      'Qiyas GAT / Qudrat (undergraduate)',
      'Qiyas Tahsili (undergraduate)',
      'STEP (undergraduate)',
      'IELTS Academic',
      'TOEFL iBT',
      'Duolingo English Test',
      'GRE (optional, graduate)',
      'GMAT (optional, graduate)',
    ],
    applicationPlatform: 'Direct via KFUPM Admissions',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.kfupm.edu.sa/',
    descriptionEn: 'King Fahd University of Petroleum and Minerals is a public research university in Dhahran, Saudi Arabia, established in 1963.',
    courses: [],
    organisation: [
      { name: 'College of Engineering & Physics', specialization: 'engineering', sourceUrl: 'https://www.kfupm.edu.sa/study/colleges' },
      { name: 'College of Computing and Mathematics', specialization: 'computing', sourceUrl: 'https://www.kfupm.edu.sa/study/colleges' },
      { name: 'College of Petroleum Engineering & Geosciences', specialization: 'natural-sciences', sourceUrl: 'https://www.kfupm.edu.sa/study/colleges' },
      { name: 'College of Chemicals and Materials', specialization: 'natural-sciences', sourceUrl: 'https://www.kfupm.edu.sa/study/colleges' },
      { name: 'College of Design and Built Environment', specialization: 'architecture-design', sourceUrl: 'https://www.kfupm.edu.sa/study/colleges' },
      { name: 'KFUPM Business School', specialization: 'business', sourceUrl: 'https://www.kfupm.edu.sa/study/colleges' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply electronically via KFUPM’s Regular Undergraduate Admission track using the General Aptitude Test (Qudrat), Achievement Test (Tahsili), high school performance, and an accepted English score (STEP, IELTS, TOEFL, or Duolingo).',
        sourceUrl: 'https://apply.kfupm.edu.sa/undergraduate-regular-admissions/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International high school graduates in the natural sciences track can apply via KFUPM’s SAT Track by sending official SAT scores through College Board and completing KFUPM’s math assessment.',
        sourceUrl: 'https://www.kfupm.edu.sa/study/international-students/apply-as-an-international-student',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply directly through the College of Graduate and Interdisciplinary Studies (CGIS) for MS, PhD, or Direct PhD tracks; GRE and GMAT are optional.',
        sourceUrl: 'https://cgis.kfupm.edu.sa/admission/admissionrequirement',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Submit official transcripts, references, and an accepted English test score — TOEFL, IELTS, or Duolingo — through CGIS (waived for graduates of qualifying English-speaking-country institutions); GRE/GMAT are optional.',
        sourceUrl: 'https://cgis.kfupm.edu.sa/admission/admissionrequirement',
      },
    ],
    sources: [
      { url: 'https://www.kfupm.edu.sa/about-us/our-story/history', label: 'KFUPM history (established 1963)', readOn: '2026-11-25' },
      { url: 'https://www.kfupm.edu.sa/study/colleges', label: 'KFUPM colleges and departments', readOn: '2026-11-25' },
      { url: 'https://www.kfupm.edu.sa/study/international-students/apply-as-an-international-student', label: 'International student admissions (SAT Track and graduate English tests)', readOn: '2026-11-25' },
      { url: 'https://apply.kfupm.edu.sa/undergraduate-regular-admissions/', label: 'Undergraduate admission tracks (Qudrat, Tahsili, STEP/IELTS/TOEFL/Duolingo)', readOn: '2026-11-25' },
      { url: 'https://cgis.kfupm.edu.sa/admission/admissionrequirement', label: 'College of Graduate and Interdisciplinary Studies admission requirements', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'king-saud-university',
    slug: 'king-saud-university',
    nameEn: 'King Saud University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'middle-east',
    country: 'saudi-arabia',
    city: 'Riyadh',
    established: 1957,
    admissionExams: [
      'Qiyas GAT / Qudurat (domestic / Saudi resident undergraduate)',
      'Qiyas Tahsili (domestic / Saudi resident undergraduate)',
      'SAT (international non-resident undergraduate)',
    ],
    applicationPlatform: 'Direct via KSU / Study in Saudi (international)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://ksu.edu.sa/en/',
    descriptionEn: 'King Saud University is a public research university in Riyadh, Saudi Arabia, established in 1957.',
    courses: [],
    instructionNote: {
      text: 'King Saud University offers programmes in Arabic and English across its science, health, and humanities colleges; verify the language of instruction and any department-specific language requirements on each college page.',
      sourceUrl: 'https://dar.ksu.edu.sa/en/ksu-admission',
      readOn: '2026-11-25',
    },
    organisation: [
      { name: 'College of Engineering', specialization: 'engineering', sourceUrl: 'https://ksu.edu.sa/en/science-colleges' },
      { name: 'College of Computer and Information Sciences', specialization: 'computing', sourceUrl: 'https://ksu.edu.sa/en/science-colleges' },
      { name: 'College of Sciences', specialization: 'natural-sciences', sourceUrl: 'https://ksu.edu.sa/en/science-colleges' },
      { name: 'College of Medicine', specialization: 'medicine-health', sourceUrl: 'https://ksu.edu.sa/en/health-colleges' },
      { name: 'College of Business Administration', specialization: 'business', sourceUrl: 'https://ksu.edu.sa/en/science-colleges' },
      { name: 'College of Architecture and Planning', specialization: 'architecture-design', sourceUrl: 'https://ksu.edu.sa/en/science-colleges' },
      { name: 'College of Food and Agricultural Sciences', specialization: 'agriculture-environment', sourceUrl: 'https://ksu.edu.sa/en/science-colleges' },
      { name: 'College of Law and Political Sciences', specialization: 'law', sourceUrl: 'https://ksu.edu.sa/en/humanities-colleges' },
      { name: 'College of Education', specialization: 'education', sourceUrl: 'https://ksu.edu.sa/en/humanities-colleges' },
      { name: 'College of Humanities and Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://ksu.edu.sa/en/humanities-colleges' },
      { name: 'College of Arts', specialization: 'arts-humanities', sourceUrl: 'https://ksu.edu.sa/en/humanities-colleges' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Saudi undergraduate applicants apply through KSU’s Deanship of Admission and Registration Affairs with valid Qiyas General Aptitude Test (Qudurat) and Achievement Test (Tahsili) scores.',
        sourceUrl: 'https://dar.ksu.edu.sa/en/ksu-admission',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Non-Saudi applicants residing outside Saudi Arabia apply via the Study in Saudi platform with attested secondary credentials and SAT scores; Saudi-resident non-Saudi applicants submit Qiyas Qudurat and Tahsili scores.',
        sourceUrl: 'https://dar.ksu.edu.sa/en/overseas',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply electronically through the Deanship of Graduate Studies for master’s and doctoral programmes and check departmental exam or interview requirements.',
        sourceUrl: 'https://graduatestudies.ksu.edu.sa/en/node/650',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Review master’s and doctoral eligibility, scholarship tracks, and departmental admission requirements through KSU’s Deanship of Graduate Studies.',
        sourceUrl: 'https://graduatestudies.ksu.edu.sa/en/node/650',
      },
    ],
    sources: [
      { url: 'https://ksu.edu.sa/en/history', label: 'King Saud University history (established 1957)', readOn: '2026-11-25' },
      { url: 'https://ksu.edu.sa/en/science-colleges', label: 'Science, engineering, computing, and business colleges', readOn: '2026-11-25' },
      { url: 'https://ksu.edu.sa/en/health-colleges', label: 'Health colleges directory', readOn: '2026-11-25' },
      { url: 'https://ksu.edu.sa/en/humanities-colleges', label: 'Humanities, law, education, and arts colleges', readOn: '2026-11-25' },
      { url: 'https://dar.ksu.edu.sa/en/overseas', label: 'Admission for non-Saudi students (Study in Saudi and SAT/Qiyas)', readOn: '2026-11-25' },
      { url: 'https://graduatestudies.ksu.edu.sa/en/node/650', label: 'Deanship of Graduate Studies Admission Unit', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'hbku',
    slug: 'hamad-bin-khalifa-university',
    nameEn: 'Hamad Bin Khalifa University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'middle-east',
    country: 'qatar',
    city: 'Doha',
    established: 2010,
    admissionExams: [
      'IELTS Academic (undergraduate)',
      'TOEFL iBT (undergraduate)',
      'SAT / ACT (test-optional, undergraduate)',
    ],
    applicationPlatform: 'Direct via HBKU',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.hbku.edu.qa/en',
    descriptionEn: 'Hamad Bin Khalifa University is a private research university in Doha, Qatar, established in 2010.',
    courses: [],
    organisation: [
      { name: 'College of Science and Engineering', specialization: 'engineering', sourceUrl: 'https://www.hbku.edu.qa/en/academics' },
      { name: 'Information and Computing Technology', specialization: 'computing', sourceUrl: 'https://www.hbku.edu.qa/en/admissions' },
      { name: 'College of Health and Life Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.hbku.edu.qa/en/academics' },
      { name: 'School of Economics and Management', specialization: 'business', sourceUrl: 'https://www.hbku.edu.qa/en/academics' },
      { name: 'College of Law', specialization: 'law', sourceUrl: 'https://www.hbku.edu.qa/en/academics' },
      { name: 'College of Public Policy', specialization: 'social-sciences', sourceUrl: 'https://www.hbku.edu.qa/en/academics' },
      { name: 'College of Humanities and Social Sciences', specialization: 'arts-humanities', sourceUrl: 'https://www.hbku.edu.qa/en/academics' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Create an account and submit an online undergraduate application directly to HBKU with transcripts, references, and IELTS or TOEFL scores (SAT and ACT are test-optional).',
        sourceUrl: 'https://www.hbku.edu.qa/en/undergraduate-admissions',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate applicants apply directly online to HBKU with mandatory IELTS or TOEFL scores; SAT and ACT are test-optional.',
        sourceUrl: 'https://www.hbku.edu.qa/en/undergraduate-admissions',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Submit up to two graduate applications per academic year online to HBKU with academic transcripts, supporting documents, and referee details.',
        sourceUrl: 'https://www.hbku.edu.qa/en/graduate-admissions',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Apply directly online to your chosen HBKU college and verify college-specific graduate entry and language requirements before the international deadline.',
        sourceUrl: 'https://www.hbku.edu.qa/en/graduate-admissions',
      },
    ],
    sources: [
      { url: 'https://www.hbku.edu.qa/en/about', label: 'About HBKU (founded 2010, Qatar Foundation)', readOn: '2026-11-25' },
      { url: 'https://www.hbku.edu.qa/en/academics', label: 'HBKU colleges and schools', readOn: '2026-11-25' },
      { url: 'https://www.hbku.edu.qa/en/undergraduate-admissions', label: 'Undergraduate admissions (IELTS/TOEFL mandatory; SAT/ACT test-optional)', readOn: '2026-11-25' },
      { url: 'https://www.hbku.edu.qa/en/graduate-admissions', label: 'Graduate admissions process', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'sultan-qaboos-university',
    slug: 'sultan-qaboos-university',
    nameEn: 'Sultan Qaboos University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'middle-east',
    country: 'oman',
    city: 'Muscat',
    established: 1986,
    admissionExams: ['English Proficiency Test Certificate (postgraduate)'],
    applicationPlatform: 'HEAC (Omani undergraduate) / Direct via SQU',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.squ.edu.om/',
    descriptionEn: 'Sultan Qaboos University is a public research university in Muscat, Oman, established in 1986.',
    courses: [],
    organisation: [
      { name: 'College of Engineering', specialization: 'engineering', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'Department of Computer Science', specialization: 'computing', sourceUrl: 'https://www.squ.edu.om/science/Departments/Computer-Science' },
      { name: 'College of Science', specialization: 'natural-sciences', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'College of Medicine and Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'College of Nursing', specialization: 'medicine-health', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'College of Agricultural and Marine Science', specialization: 'agriculture-environment', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'College of Economic and Political Science', specialization: 'business', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'College of Law', specialization: 'law', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'College of Education', specialization: 'education', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
      { name: 'College of Arts and Social Sciences', specialization: 'arts-humanities', sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Omani students holding the General Education Diploma or equivalent apply for undergraduate admission through Oman’s Higher Education Admission Center (HEAC).',
        sourceUrl: 'https://www.squ.edu.om/admissions/Admissions/ADMISSION-THROUGH-HEAC',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Review non-Omani fee-based admission tracks, scholarships, and visiting/exchange options through SQU’s Deanship of Admissions and Registration.',
        sourceUrl: 'https://www.squ.edu.om/admissions/Admissions/ADMISSIONS-WITH-FEES',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Submit postgraduate applications electronically to the Deanship of Postgraduate Studies with academic certificates, required English proficiency test documentation, and any college exams or interviews.',
        sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Apply online through the Deanship of Postgraduate Studies and submit recognized academic certificates plus an English Proficiency Test Certificate meeting the target college’s criteria.',
        sourceUrl: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements',
      },
    ],
    sources: [
      { url: 'https://www.squ.edu.om/About', label: 'About Sultan Qaboos University (first students enrolled 1986)', readOn: '2026-11-25' },
      { url: 'https://www.squ.edu.om/science/Departments/Computer-Science', label: 'Department of Computer Science', readOn: '2026-11-25' },
      { url: 'https://www.squ.edu.om/admissions/Admissions/ADMISSION-THROUGH-HEAC', label: 'Undergraduate admission via HEAC', readOn: '2026-11-25' },
      { url: 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements', label: 'Postgraduate admission procedures and English requirement', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },
  {
    id: 'kuwait-university',
    slug: 'kuwait-university',
    nameEn: 'Kuwait University',
    type: 'public-university',
    region: 'middle-east',
    country: 'kuwait',
    city: 'Kuwait City',
    established: 1966,
    admissionExams: ['Kuwait University Aptitude Test', 'IELTS / TOEFL'],
    applicationPlatform: 'Direct via Kuwait University',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.ku.edu.kw',
    descriptionEn:
      'Kuwait\'s main public research university, established in 1966 and spanning around 15 colleges including engineering and petroleum, medicine, pharmacy, business, law, and the sciences. Technical and health programs are commonly taught in English, while many humanities and social-science programs are taught in Arabic.',
    courses: ['Engineering and Petroleum', 'Medicine', 'Pharmacy', 'Business Administration', 'Law', 'Science'],
  },
  {
    id: 'university-of-bahrain',
    slug: 'university-of-bahrain',
    nameEn: 'University of Bahrain',
    type: 'public-university',
    category: 'public-research-university',
    region: 'middle-east',
    country: 'bahrain',
    city: 'Sakhir',
    established: 1986,
    admissionExams: ['IELTS Academic', 'TOEFL iBT'],
    applicationPlatform: 'Bahrain National Portal (bahrain.bh) / UoB Electronic Admission System',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uob.edu.bh/',
    descriptionEn: 'University of Bahrain is a public research university in Sakhir, Bahrain, established in 1986.',
    courses: [],
    organisation: [
      { name: 'College of Engineering', specialization: 'engineering', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
      { name: 'College of Information Technology', specialization: 'computing', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
      { name: 'College of Science', specialization: 'natural-sciences', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
      { name: 'College of Business Administration', specialization: 'business', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
      { name: 'College of Law', specialization: 'law', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
      { name: 'College of Health and Sport Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
      { name: 'College of Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
      { name: 'Bahrain Teachers College', specialization: 'education', sourceUrl: 'https://www.uob.edu.bh/colleges-2/' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Public high school graduates in Bahrain apply via the Kingdom of Bahrain’s National Portal (bahrain.bh), while private-school graduates apply via the UoB Electronic Admission System; valid IELTS or TOEFL scores can exempt students from the Preparatory Program.',
        sourceUrl: 'https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Graduates of schools outside Bahrain apply online through the University of Bahrain Electronic Admission System and can submit IELTS or TOEFL scores for English Preparatory Program exemption.',
        sourceUrl: 'https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Submit master’s and doctoral applications online via the University of Bahrain Electronic Admission System under the Deanship of Graduate Studies and Scientific Research.',
        sourceUrl: 'https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Review master’s and doctoral programmes and apply through the University of Bahrain Electronic Admission System in accordance with the Deanship of Graduate Studies and Scientific Research.',
        sourceUrl: 'https://www.uob.edu.bh/deanship-of-graduate-studies-scientific-research/',
      },
    ],
    sources: [
      { url: 'https://www.uob.edu.bh/study/', label: 'University of Bahrain overview (established 1986)', readOn: '2026-11-25' },
      { url: 'https://www.uob.edu.bh/colleges-2/', label: 'University of Bahrain colleges directory', readOn: '2026-11-25' },
      { url: 'https://www.uob.edu.bh/study/undergraduate-programs/useful-resources/', label: 'Admission portal routes (Bahrain.bh and UoB SIS) and IELTS/TOEFL exemption', readOn: '2026-11-25' },
      { url: 'https://www.uob.edu.bh/deanship-of-graduate-studies-scientific-research/', label: 'Deanship of Graduate Studies and Scientific Research', readOn: '2026-11-25' },
    ],
    lastVerified: '2026-11-25',
  },

  // ─────────────────────────── India (10) ───────────────────────────
  {
    id: 'iit-bombay',
    slug: 'iit-bombay',
    nameEn: 'Indian Institute of Technology Bombay',
    type: 'iit',
    category: 'institute-of-technology',
    system: 'iit',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'Mumbai',
    state: 'Maharashtra',
    established: 1958,
    admissionExams: ['JEE Advanced', 'GATE', 'IIT JAM', 'CAT'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.iitb.ac.in',
    descriptionEn:
      'Indian Institute of Technology Bombay is an institute of technology in Mumbai, Maharashtra, India, established in 1958.',
    courses: [],
    organisation: [
      {
        name: 'Department of Aerospace Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Biosciences and Bioengineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Civil Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Earth Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Humanities and Social Sciences (HSS)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Department of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'IDC School of Design (IDC SoD)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
      {
        name: 'Shailesh J. Mehta School of Management (SJMSoM)',
        specialization: 'business',
        sourceUrl: 'https://www.iitb.ac.in/divisions',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate admission to B.Tech., B.S. and five-year Dual Degree programmes is managed through the Academic Office following JEE (Advanced) and UCEED for B.Des.',
        sourceUrl: 'https://acad.iitb.ac.in/admissions/bachelors',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate admission to M.Tech., M.Sc., M.Des., MBA and M.S. by Research programmes is administered through the Academic Office.',
        sourceUrl: 'https://acad.iitb.ac.in/admissions/masters',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign nationals apply for undergraduate admission through JEE (Advanced) once a year, and for postgraduate and Ph.D. programmes through IIT Bombay’s international admissions channel.',
        sourceUrl: 'https://acad.iitb.ac.in/admissions/international',
      },
    ],
    sources: [
      {
        url: 'https://www.iitb.ac.in/about',
        label: 'About IIT Bombay',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitb.ac.in/divisions',
        label: 'Academic Divisions — Departments, Centres and Schools',
        readOn: '2026-11-21',
      },
      {
        url: 'https://acad.iitb.ac.in/admissions/bachelors',
        label: 'Academic Office — Bachelors Programmes',
        readOn: '2026-11-21',
      },
      {
        url: 'https://acad.iitb.ac.in/admissions/international',
        label: 'Academic Office — International Students',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  {
    id: 'iit-delhi',
    slug: 'iit-delhi',
    nameEn: 'Indian Institute of Technology Delhi',
    type: 'iit',
    category: 'institute-of-technology',
    system: 'iit',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'New Delhi',
    state: 'Delhi',
    established: 1961,
    admissionExams: ['JEE Advanced', 'GATE', 'IIT JAM', 'CAT'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://home.iitd.ac.in',
    descriptionEn:
      'Indian Institute of Technology Delhi is an institute of technology in New Delhi, India, established in 1961.',
    courses: [],
    organisation: [
      {
        name: 'Department of Applied Mechanics',
        specialization: 'engineering',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Biochemical Engineering and Biotechnology',
        specialization: 'engineering',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Civil and Environmental Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Management Studies',
        specialization: 'business',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Department of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://home.iitd.ac.in/departments.php',
      },
      {
        name: 'Kusuma School of Biological Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://home.iitd.ac.in/schools.php',
      },
      {
        name: 'School of Artificial Intelligence',
        specialization: 'computing',
        sourceUrl: 'https://home.iitd.ac.in/schools.php',
      },
      {
        name: 'School of Public Policy',
        specialization: 'social-sciences',
        sourceUrl: 'https://home.iitd.ac.in/schools.php',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate entrants join B.Tech., B.Tech. + M.Tech. Dual Degree, B.S. and B.Des. programmes through JEE (Advanced) and UCEED.',
        sourceUrl: 'https://academics.iitd.ac.in/ug-admissions/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate and doctoral admissions (M.Tech., M.S.(R), M.Sc., MBA, M.Des. and Ph.D.) are processed through IIT Delhi’s postgraduate admissions portal.',
        sourceUrl: 'https://home.iitd.ac.in/pg-admissions.php',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Foreign nationals apply for Ph.D. and M.S. (Research) programmes through the foreign nationals admission portal on IIT Delhi’s postgraduate admissions page.',
        sourceUrl: 'https://home.iitd.ac.in/pg-admissions.php',
      },
    ],
    sources: [
      {
        url: 'https://home.iitd.ac.in/about.php',
        label: 'About Us — IIT Delhi',
        readOn: '2026-11-21',
      },
      {
        url: 'https://home.iitd.ac.in/departments.php',
        label: 'Departments — IIT Delhi',
        readOn: '2026-11-21',
      },
      {
        url: 'https://home.iitd.ac.in/schools.php',
        label: 'Schools — IIT Delhi',
        readOn: '2026-11-21',
      },
      {
        url: 'https://academics.iitd.ac.in/ug-admissions/',
        label: 'UG Admissions — Academics, IIT Delhi',
        readOn: '2026-11-21',
      },
      {
        url: 'https://home.iitd.ac.in/pg-admissions.php',
        label: 'PG and Foreign National Admissions — IIT Delhi',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'iit-madras',
    slug: 'iit-madras',
    nameEn: 'Indian Institute of Technology Madras',
    type: 'iit',
    category: 'institute-of-technology',
    system: 'iit',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'Chennai',
    state: 'Tamil Nadu',
    established: 1959,
    admissionExams: ['JEE Advanced', 'GATE', 'IIT JAM', 'CAT'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.iitm.ac.in',
    descriptionEn:
      'Indian Institute of Technology Madras is an institute of technology in Chennai, Tamil Nadu, India, established in 1959.',
    courses: [],
    organisation: [
      {
        name: 'Department of Aerospace Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-aerospace-engineering',
      },
      {
        name: 'Department of Applied Mechanics and Biomedical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-applied-mechanics',
      },
      {
        name: 'Department of Biotechnology',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-biotechnology',
      },
      {
        name: 'Department of Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-chemical-engineering',
      },
      {
        name: 'Department of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-chemistry',
      },
      {
        name: 'Department of Civil Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-civil-engineering',
      },
      {
        name: 'Department of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-computer-science-engineering',
      },
      {
        name: 'Department of Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-electrical-engineering',
      },
      {
        name: 'Department of Engineering Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-engineering-design',
      },
      {
        name: 'Department of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-humanities-and-social-sciences',
      },
      {
        name: 'Department of Management Studies',
        specialization: 'business',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-management-studies',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-mathematics',
      },
      {
        name: 'Department of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-mechanical-engineering',
      },
      {
        name: 'Department of Metallurgical and Materials Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitm.ac.in/academics/departments/department-of-metallurgical-and-materials-engineering',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Entry to the four-year B.Tech. and five-year Dual Degree programmes is through JEE (Main) and JEE (Advanced).',
        sourceUrl: 'https://www.iitm.ac.in/academics/study-at-iitm/undergraduate-programmes',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Admission to M.Tech. and two-year M.A. programmes is through GATE, and admission to two-year M.Sc. programmes is through JAM.',
        sourceUrl: 'https://www.iitm.ac.in/academics/study-at-iitm/postgraduate-programmes',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants apply for M.Tech., the International Interdisciplinary Masters Program (I2MP), M.A., M.Sc., MS and Ph.D. programmes through the Office of Global Engagement.',
        sourceUrl: 'https://ge.iitm.ac.in/programs/student-inbound',
      },
    ],
    sources: [
      {
        url: 'https://www.iitm.ac.in/the-institute/about-iit-madras/overview',
        label: 'About IIT Madras — Overview',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitm.ac.in/academics/study-at-iitm/undergraduate-programmes',
        label: 'Study at IITM — Undergraduate Programmes',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitm.ac.in/academics/study-at-iitm/postgraduate-programmes',
        label: 'Study at IITM — Postgraduate Programmes',
        readOn: '2026-11-21',
      },
      {
        url: 'https://ge.iitm.ac.in/programs/student-inbound',
        label: 'Office of Global Engagement — Inbound Student Programs',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  {
    id: 'iit-kanpur',
    slug: 'iit-kanpur',
    nameEn: 'Indian Institute of Technology Kanpur',
    type: 'iit',
    category: 'institute-of-technology',
    system: 'iit',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    established: 1959,
    admissionExams: ['JEE Advanced', 'GATE', 'IIT JAM', 'CAT'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.iitk.ac.in',
    descriptionEn:
      'Indian Institute of Technology Kanpur is an institute of technology in Kanpur, Uttar Pradesh, India, established in 1959.',
    courses: [],
    organisation: [
      {
        name: 'Department of Aerospace Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Biological Sciences and Bioengineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Civil Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Earth Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Economic Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Management Sciences',
        specialization: 'business',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Materials Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Mathematics and Statistics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Department of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
      {
        name: 'Wadhwani School of AI and Intelligent Systems (WSAIS)',
        specialization: 'computing',
        sourceUrl: 'https://www.iitk.ac.in/department',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate admissions to B.Tech. and B.S. degree programmes are through the Joint Entrance Examination (JEE Advanced).',
        sourceUrl: 'https://www.iitk.ac.in/admissions',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate admissions to M.Tech., M.S. (by Research), M.Des. and Ph.D. programmes are managed through the Dean of Academic Affairs postgraduate admission portal.',
        sourceUrl: 'https://www.iitk.ac.in/doaa/pgadmission/',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Candidates who are not citizens of India apply for postgraduate and doctoral programmes through the Office of International Relations portal, and for undergraduate programmes through JEE (Advanced).',
        sourceUrl: 'https://www.iitk.ac.in/oir/how-to-apply',
      },
    ],
    sources: [
      {
        url: 'https://www.iitk.ac.in/institute-overview',
        label: 'Institute Overview — IIT Kanpur',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitk.ac.in/department',
        label: 'Departments and Schools — IIT Kanpur',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitk.ac.in/admissions',
        label: 'Admissions — IIT Kanpur',
        readOn: '2026-11-28',
      },
      {
        url: 'https://www.iitk.ac.in/doaa/pgadmission/',
        label: 'Dean of Academic Affairs — PG Admissions',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitk.ac.in/oir/how-to-apply',
        label: 'Office of International Relations — How to Apply',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'iit-kharagpur',
    slug: 'iit-kharagpur',
    nameEn: 'Indian Institute of Technology Kharagpur',
    type: 'iit',
    category: 'institute-of-technology',
    system: 'iit',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'Kharagpur',
    state: 'West Bengal',
    established: 1951,
    admissionExams: ['JEE Advanced', 'GATE', 'IIT JAM', 'CAT'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.iitkgp.ac.in',
    descriptionEn:
      'Indian Institute of Technology Kharagpur is an institute of technology in Kharagpur, West Bengal, India, established in 1951.',
    courses: [],
    organisation: [
      {
        name: 'Department of Aerospace Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Agricultural and Food Engineering',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Architecture and Regional Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Artificial Intelligence',
        specialization: 'computing',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Bioscience and Biotechnology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Civil Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Education',
        specialization: 'education',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Electronics and Electrical Communication Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Geology and Geophysics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Department of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Rajiv Gandhi School of Intellectual Property Law',
        specialization: 'law',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
      {
        name: 'Vinod Gupta School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/academics',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate admission to B.Tech., B.Arch. and Dual Degree programmes is through the Joint Entrance Examination (Advanced).',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/admissions',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate admissions include M.Sc. through JAM, M.Tech. and MCP through GATE, MBA and MHRM, LLB and LLM, MMST, and Ph.D. programmes.',
        sourceUrl: 'https://www.iitkgp.ac.in/navpage/admissions',
      },
    ],
    sources: [
      {
        url: 'https://www.iitkgp.ac.in/about-iitkgp',
        label: 'About IIT Kharagpur',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitkgp.ac.in/navpage/academics',
        label: 'Academic Units — Departments, Centres and Schools',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iitkgp.ac.in/navpage/admissions',
        label: 'Admissions — Undergraduate, Postgraduate and Ph.D.',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  {
    id: 'nit-trichy',
    slug: 'nit-trichy',
    nameEn: 'National Institute of Technology Tiruchirappalli',
    type: 'nit',
    category: 'institute-of-technology',
    system: 'nit',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    established: 1964,
    admissionExams: ['JEE Main', 'GATE', 'IIT JAM', 'CAT'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.nitt.edu',
    descriptionEn:
      'National Institute of Technology Tiruchirappalli is an institute of technology in Tiruchirappalli, Tamil Nadu, India, established in 1964.',
    courses: [],
    organisation: [
      {
        name: 'Department of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Civil Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Computer Applications',
        specialization: 'computing',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Electrical and Electronics Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Electronics and Communication Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Energy and Environment',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Instrumentation and Control Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Management Studies',
        specialization: 'business',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Metallurgical and Materials Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
      {
        name: 'Department of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.nitt.edu/home/academics/departments/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Admission to B.Tech. and B.Arch. programmes is based on JEE (Main) through JoSAA and CSAB counselling, and B.Sc. B.Ed. admission is based on NCET.',
        sourceUrl: 'https://www.nitt.edu/home/about/ataglance/',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Admission to M.Tech., M.Arch. and M.Plan. programmes is based on GATE through Centralized Counselling for M.Tech./M.Arch./M.Plan. Admissions (CCMT).',
        sourceUrl: 'https://www.nitt.edu/home/about/ataglance/',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign nationals, Persons of Indian Origin (PIOs) and Non-Resident Indians (NRIs) apply for undergraduate programmes through DASA, ICCR or Study in India (SII).',
        sourceUrl: 'https://www.nitt.edu/home/admissions/btech/',
      },
    ],
    sources: [
      {
        url: 'https://www.nitt.edu/home/about/ataglance/',
        label: 'NITT at a Glance — Academic Programmes and Admissions',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.nitt.edu/home/academics/departments/',
        label: 'Academic Departments — NIT Tiruchirappalli',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.nitt.edu/home/admissions/btech/',
        label: 'B.Tech. / B.Arch. Admissions — NIT Tiruchirappalli',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  {
    id: 'iim-ahmedabad',
    slug: 'iim-ahmedabad',
    nameEn: 'Indian Institute of Management Ahmedabad',
    type: 'iim',
    category: 'specialist-school',
    system: 'iim',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'Ahmedabad',
    state: 'Gujarat',
    established: 1961,
    admissionExams: ['CAT', 'GMAT', 'GRE'],
    programLevels: ['masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.iima.ac.in',
    descriptionEn:
      'Indian Institute of Management Ahmedabad is a specialist school in Ahmedabad, Gujarat, India, established in 1961.',
    courses: [],
    organisation: [
      {
        name: 'Centre for Management in Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Communication Area',
        specialization: 'media-communication',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Economics Area',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Finance and Accounting Area',
        specialization: 'business',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Human Resources Management Area',
        specialization: 'business',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Information Systems Area',
        specialization: 'computing',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Marketing Area',
        specialization: 'business',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Operations and Decision Sciences Area',
        specialization: 'business',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Organisational Behaviour Area',
        specialization: 'business',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Public Systems Group',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Ravi J. Matthai Centre for Educational Innovation',
        specialization: 'education',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
      {
        name: 'Strategy Area',
        specialization: 'business',
        sourceUrl: 'https://www.iima.ac.in/faculty-research/areas',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Domestic applicants for the two-year Post Graduate Programme in Management (MBA) apply through the Common Admission Test (CAT), followed by an Analytical Writing Test and Personal Interview for shortlisted candidates.',
        sourceUrl: 'https://www.iima.ac.in/academics/mba/admissions',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Overseas Indian applicants and foreign nationals (supernumerary quota) apply for the two-year MBA using GMAT scores, followed by the Analytical Writing Test and Personal Interview.',
        sourceUrl: 'https://www.iima.ac.in/academics/mba/admissions',
      },
    ],
    sources: [
      {
        url: 'https://www.iima.ac.in/the-institute/about-iima',
        label: 'About IIMA — Indian Institute of Management Ahmedabad',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iima.ac.in/faculty-research/areas',
        label: 'Academic Areas — IIM Ahmedabad',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iima.ac.in/academics/mba/admissions',
        label: 'MBA Admissions — Domestic, Overseas and Supernumerary Quota',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  {
    id: 'iim-bangalore',
    slug: 'iim-bangalore',
    nameEn: 'Indian Institute of Management Bangalore',
    type: 'iim',
    category: 'specialist-school',
    system: 'iim',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'Bengaluru',
    state: 'Karnataka',
    established: 1973,
    admissionExams: ['CAT', 'GMAT', 'GRE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.iimb.ac.in',
    descriptionEn:
      'Indian Institute of Management Bangalore is a specialist school in Bengaluru, Karnataka, India, established in 1973.',
    courses: [],
    organisation: [
      {
        name: 'Decision Sciences Area',
        specialization: 'mathematics',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Economics Area',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Entrepreneurship Area',
        specialization: 'business',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Finance and Accounting Area',
        specialization: 'business',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Information Systems Area',
        specialization: 'computing',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Management Communication Area',
        specialization: 'media-communication',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Marketing Area',
        specialization: 'business',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Organizational Behavior and Human Resources Management Area',
        specialization: 'business',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Production and Operations Management Area',
        specialization: 'business',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Public Policy Area',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
      {
        name: 'Strategy Area',
        specialization: 'business',
        sourceUrl: 'https://www.iimb.ac.in/areas',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Domestic candidates for the two-year MBA (PGP) apply through the Common Admission Test (CAT), followed by a Writing Ability Test, Personal Interview and reference letters for shortlisted applicants.',
        sourceUrl: 'https://www.iimb.ac.in/programmes/pgp/admissions-domestic',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Foreign passport holders and qualifying overseas Indian applicants apply directly to IIM Bangalore for the PGP using a valid GMAT or GRE score, followed by a Writing Ability Test and remote video interview.',
        sourceUrl: 'https://www.iimb.ac.in/programmes/pgp/admissions-international',
      },
    ],
    sources: [
      {
        url: 'https://www.iimb.ac.in/about-institute',
        label: 'About IIMB — Indian Institute of Management Bangalore',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iimb.ac.in/areas',
        label: 'IIMB Academic Areas and Programmes',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iimb.ac.in/programmes/pgp/admissions-domestic',
        label: 'PGP Domestic Admissions — IIM Bangalore',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.iimb.ac.in/programmes/pgp/admissions-international',
        label: 'PGP International Admissions — IIM Bangalore',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  {
    id: 'aiims-delhi',
    slug: 'aiims-delhi',
    nameEn: 'All India Institute of Medical Sciences Delhi',
    type: 'aiims',
    category: 'specialist-school',
    system: 'aiims',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'New Delhi',
    state: 'Delhi',
    established: 1956,
    admissionExams: ['NEET UG', 'INI-CET (MD / MS / DM / MCh / MDS)'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.aiims.edu',
    descriptionEn:
      'All India Institute of Medical Sciences Delhi is a specialist school in New Delhi, India, established in 1956.',
    courses: [],
    organisation: [
      {
        name: 'Department of Anaesthesiology, Pain Medicine and Critical Care',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Anatomy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Biochemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Biomedical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Biophysics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Biostatistics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Biotechnology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Cardiology',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Centre for Community Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'College of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Pediatrics',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Pathology',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Pharmacology',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Physiology',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
      {
        name: 'Department of Surgical Disciplines',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Indian nationals are admitted to the MBBS programme on merit through the National Eligibility cum Entrance Test (NEET UG) conducted by the National Testing Agency.',
        sourceUrl: 'https://www.aiims.edu/index.php/en/about-us/teaching',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Admission to MD, MS, MDS, DM, MCh, M.Sc., M.Biotech and Ph.D. programmes is through AIIMS’s All-India Entrance Examination system administered by the Examination Section.',
        sourceUrl: 'https://www.aiims.edu/index.php/en/about-us/teaching',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign national seats are allocated for MBBS and B.Sc. Nursing, and foreign nationals seeking postgraduate courses apply under the sponsored category through the All-India Entrance Examination.',
        sourceUrl: 'https://www.aiims.edu/index.php/en/about-us/teaching',
      },
    ],
    sources: [
      {
        url: 'https://www.aiims.edu/index.php/en/about-us',
        label: 'About Us — AIIMS New Delhi',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.aiims.edu/index.php/en/about-us/teaching',
        label: 'Teaching — Undergraduate and Postgraduate Education at AIIMS',
        readOn: '2026-11-21',
      },
      {
        url: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments',
        label: 'Departments and Centers — AIIMS New Delhi',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  {
    id: 'nlu-delhi',
    slug: 'nlu-delhi',
    nameEn: 'National Law University Delhi',
    type: 'nlu',
    category: 'specialist-school',
    system: 'nlu',
    control: 'public',
    region: 'india',
    country: 'india',
    city: 'New Delhi',
    state: 'Delhi',
    established: 2008,
    admissionExams: ['AILET'],
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://nludelhi.ac.in',
    descriptionEn:
      'National Law University Delhi is a specialist school in New Delhi, India, established in 2008.',
    courses: [],
    organisation: [
      {
        name: 'Centre for Post Graduate Legal Studies',
        specialization: 'law',
        sourceUrl: 'https://nludelhi.ac.in/nlud-committees/centre-for-post-graduate-legal-studies/',
      },
      {
        name: 'Centre for Constitutional Law, Policy and Governance',
        specialization: 'law',
        sourceUrl: 'https://nludelhi.ac.in/research/centre-for-constitutional-law-policy-and-governance/',
      },
      {
        name: 'Centre for Criminology and Victimology',
        specialization: 'law',
        sourceUrl: 'https://nludelhi.ac.in/research/centre-for-criminology-and-victimology/',
      },
      {
        name: 'Centre for Innovation, Intellectual Property and Competition (CIIPC)',
        specialization: 'law',
        sourceUrl: 'https://nludelhi.ac.in/research/centre-for-innovation-intellectual-property-and-competition-ciipc/',
      },
      {
        name: 'Centre for Communication Governance',
        specialization: 'law',
        sourceUrl: 'https://nludelhi.ac.in/research/centre-for-communication-governance-at-nlu-delhi/',
      },
      {
        name: 'Centre for Transnational Commercial Law (CTCL)',
        specialization: 'law',
        sourceUrl: 'https://nludelhi.ac.in/research/centre-for-transnational-commercial-law-ctcl/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Indian nationals apply for the five-year B.A.LL.B. (Hons.), one-year LL.M. and Ph.D. programmes through the All India Law Entrance Test (AILET) on NLU Delhi’s admission portal.',
        sourceUrl: 'https://nationallawuniversitydelhi.in/notification/Admision%20Notice_AILET%202027.pdf',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign nationals and OCI/PIO candidates are exempt from AILET and apply directly on NLU Delhi’s admission portal for the foreign-national and OCI/PIO seats in B.A.LL.B. (Hons.) and LL.M.',
        sourceUrl: 'https://nationallawuniversitydelhi.in/notification/Admision%20Notice_AILET%202027.pdf',
      },
    ],
    sources: [
      {
        url: 'https://nludelhi.ac.in/about/vision-mission/',
        label: 'Vision and Mission — National Law University Delhi',
        readOn: '2026-11-21',
      },
      {
        url: 'https://nludelhi.ac.in/nlud-committees/centre-for-post-graduate-legal-studies/',
        label: 'Centre for Post Graduate Legal Studies — NLU Delhi',
        readOn: '2026-11-21',
      },
      {
        url: 'https://nationallawuniversitydelhi.in/notification/Admision%20Notice_AILET%202027.pdf',
        label: 'NLU Delhi — AILET 2027 Admission Notice (PDF)',
        readOn: '2026-11-21',
      },
    ],
    lastVerified: '2026-11-21',
  },
  // ───────────── UK & Ireland top-100 build — 9 web-verified additions (region: 'uk-ireland') ─────────────
  {
    id: 'bristol',
    slug: 'university-of-bristol',
    nameEn: 'University of Bristol',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Bristol',
    state: 'England',
    established: 1909,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Medicine & Dentistry)', 'LNAT (Law)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.bristol.ac.uk',
    descriptionEn:
      'University of Bristol is a public research university in Bristol, England, UK, established in 1909.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts, Law and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'University of Bristol Business School',
        specialization: 'business',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'University of Bristol Law School',
        specialization: 'law',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'Faculty of Health and Life Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'Bristol Medical School',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'Faculty of Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'School of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'School of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
      {
        name: 'School of Earth Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.bristol.ac.uk/faculties/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Home undergraduate applicants apply online for bachelor’s and integrated master’s courses at the University of Bristol through UCAS.',
        sourceUrl: 'https://www.bristol.ac.uk/study/undergraduate/apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and research programmes apply directly online through the University of Bristol postgraduate application portal.',
        sourceUrl: 'https://www.bristol.ac.uk/study/postgraduate/apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate degrees (or directly for the International Foundation Programme) and online through the University of Bristol postgraduate application portal for master’s and doctoral study.',
        sourceUrl: 'https://www.bristol.ac.uk/study/undergraduate/apply/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.bristol.ac.uk/university/history/',
        label: 'History of the University — University of Bristol',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.bristol.ac.uk/faculties/',
        label: 'Schools and faculties — University of Bristol',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.bristol.ac.uk/study/undergraduate/apply/',
        label: 'Undergraduate: How to apply — University of Bristol',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.bristol.ac.uk/study/postgraduate/apply/',
        label: 'Postgraduate: How to apply — University of Bristol',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'glasgow',
    slug: 'university-of-glasgow',
    nameEn: 'University of Glasgow',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Glasgow',
    state: 'Scotland',
    established: 1451,
    admissionExams: ['Scottish Highers / A-Levels / IB (UCAS)', 'UCAT (Medicine & Dentistry)', 'LNAT (Law)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.gla.ac.uk',
    descriptionEn:
      'University of Glasgow is a public research university in Glasgow, Scotland, UK, established in 1451.',
    courses: [],
    organisation: [
      {
        name: 'College of Arts & Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'College of Medical, Veterinary & Life Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'College of Science & Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'School of Computing Science',
        specialization: 'computing',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'School of Mathematics & Statistics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'School of Chemistry',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'College of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'Adam Smith Business School',
        specialization: 'business',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.gla.ac.uk/colleges/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply online for degree programmes at the University of Glasgow through UCAS.',
        sourceUrl: 'https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and research degrees apply directly online through the University of Glasgow application system.',
        sourceUrl: 'https://www.gla.ac.uk/postgraduate/how-to-apply-for-a-postgraduate-taught-degree/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International undergraduate applicants apply via UCAS or the Common Application, and international postgraduate applicants apply directly online through the University of Glasgow postgraduate application portal.',
        sourceUrl: 'https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.gla.ac.uk/explore/history/',
        label: 'Our history — University of Glasgow',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.gla.ac.uk/colleges/',
        label: 'Colleges — University of Glasgow',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/',
        label: 'How to apply for an undergraduate degree — University of Glasgow',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.gla.ac.uk/postgraduate/how-to-apply-for-a-postgraduate-taught-degree/',
        label: 'How to apply for a postgraduate taught degree — University of Glasgow',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'leeds',
    slug: 'university-of-leeds',
    nameEn: 'University of Leeds',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Leeds',
    state: 'England',
    established: 1904,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Medicine & Dentistry)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.leeds.ac.uk',
    descriptionEn:
      'University of Leeds is a public research university in Leeds, England, UK, established in 1904.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts, Humanities and Cultures',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'Leeds University Business School',
        specialization: 'business',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'Faculty of Engineering and Physical Sciences',
        specialization: 'engineering',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'School of Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'School of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'Faculty of Environment and Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
      {
        name: 'Faculty of Health and Life Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.leeds.ac.uk/our-faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply online for bachelor’s and integrated master’s courses at the University of Leeds through UCAS.',
        sourceUrl: 'https://www.leeds.ac.uk/undergraduate',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for master’s and postgraduate research degrees apply directly online through the University of Leeds postgraduate application portal.',
        sourceUrl: 'https://www.leeds.ac.uk/masters',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate courses and directly online through the University of Leeds application portal for master’s and postgraduate research degrees.',
        sourceUrl: 'https://www.leeds.ac.uk/international-students',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.leeds.ac.uk/about/doc/about-history',
        label: 'Our history — University of Leeds',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.leeds.ac.uk/our-faculties',
        label: 'Faculties — University of Leeds',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.leeds.ac.uk/undergraduate',
        label: 'Undergraduate courses — University of Leeds',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.leeds.ac.uk/masters',
        label: 'Masters courses — University of Leeds',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'durham',
    slug: 'durham-university',
    nameEn: 'Durham University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Durham',
    state: 'England',
    established: 1832,
    admissionExams: ['A-Levels / IB', 'LNAT (Law)', 'TMUA (selected Mathematics / Computer Science offers)', 'IELTS / TOEFL (international applicants)'],
    applicationPlatform: 'UCAS (undergraduate); Durham Postgraduate Portal (postgraduate)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.durham.ac.uk/',
    descriptionEn:
      'Durham University is a public research university in Durham, England, UK, established in 1832.',
    courses: [],
    organisation: [
      {
        name: 'Durham University Business School',
        specialization: 'business',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'Faculty of Arts and Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'Department of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'Department of Mathematical Sciences',
        specialization: 'mathematics',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'Durham Law School',
        specialization: 'law',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.durham.ac.uk/departments/academic/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply through UCAS (institution code D86) by the January UCAS Equal Consideration Date (or October for Oxford/Cambridge-deadline pathways where applicable).',
        sourceUrl: 'https://www.durham.ac.uk/study/undergraduate/how-to-apply/',
        readOn: '2026-11-29',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'UK applicants for postgraduate taught and research degrees apply directly online through Durham University’s postgraduate application portal.',
        sourceUrl: 'https://www.durham.ac.uk/study/postgraduate/',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate applicants apply via UCAS (code D86), checking Durham’s country-specific qualification tables and English language requirements.',
        sourceUrl: 'https://www.durham.ac.uk/study/international/',
        readOn: '2026-11-29',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International postgraduate taught and research applicants apply directly via Durham’s online portal and submit academic transcripts and English proficiency evidence.',
        sourceUrl: 'https://www.durham.ac.uk/study/postgraduate/',
        readOn: '2026-11-29',
      },
    ],
    sources: [
      {
        url: 'https://www.durham.ac.uk/about-us/',
        label: 'About us — Durham University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.durham.ac.uk/departments/academic/',
        label: 'Our Faculties, Schools and Academic Departments — Durham University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.durham.ac.uk/study/undergraduate/how-to-apply/',
        label: 'Undergraduate: How to Apply — Durham University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.durham.ac.uk/study/postgraduate/',
        label: 'Postgraduate study — Durham University',
        readOn: '2026-11-29',
      },
      {
        url: 'https://www.durham.ac.uk/study/international/',
        label: 'International study — Durham University',
        readOn: '2026-11-29',
      },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'birmingham',
    slug: 'university-of-birmingham',
    nameEn: 'University of Birmingham',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Birmingham',
    state: 'England',
    established: 1900,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Medicine & Dentistry)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.birmingham.ac.uk',
    descriptionEn:
      'University of Birmingham is a public research university in Birmingham, England, UK, established in 1900.',
    courses: [],
    organisation: [
      {
        name: 'College of Arts and Law',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'Birmingham Law School',
        specialization: 'law',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'Birmingham Business School',
        specialization: 'business',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'Birmingham Medical School',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'School of Dentistry',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'School of Biosciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'School of Chemical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
      {
        name: 'School of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'All undergraduate applications to the University of Birmingham are submitted online through UCAS using campus code B32.',
        sourceUrl: 'https://www.birmingham.ac.uk/study/undergraduate/apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and research programmes apply directly online through the University of Birmingham course pages.',
        sourceUrl: 'https://www.birmingham.ac.uk/study/postgraduate/taught/apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate courses and directly online through the University of Birmingham postgraduate portal for master’s and doctoral programmes.',
        sourceUrl: 'https://www.birmingham.ac.uk/study/international',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.birmingham.ac.uk/about/our-history-and-heritage',
        label: 'Our history and heritage — University of Birmingham',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
        label: 'Colleges, Schools and Departments — University of Birmingham',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.birmingham.ac.uk/study/undergraduate/apply',
        label: 'How to apply for an undergraduate course — University of Birmingham',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.birmingham.ac.uk/study/postgraduate/taught/apply',
        label: 'How to apply to our taught courses — University of Birmingham',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'sheffield',
    slug: 'university-of-sheffield',
    nameEn: 'The University of Sheffield',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'uk',
    city: 'Sheffield',
    state: 'England',
    established: 1905,
    admissionExams: ['A-Levels / IB (UCAS)', 'UCAT (Medicine & Dentistry)', 'IELTS / TOEFL / PTE'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.sheffield.ac.uk',
    descriptionEn:
      'The University of Sheffield is a public research university in Sheffield, England, UK, established in 1905.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Arts and Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://sheffield.ac.uk/departments/faculties',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://sheffield.ac.uk/departments/faculties',
      },
      {
        name: 'Faculty of Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://sheffield.ac.uk/departments/faculties',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://sheffield.ac.uk/departments/faculties',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://sheffield.ac.uk/departments/faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK undergraduate applicants apply online for bachelor’s and integrated master’s courses at The University of Sheffield through UCAS.',
        sourceUrl: 'https://sheffield.ac.uk/undergraduate/apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and research programmes apply directly online to The University of Sheffield using its Postgraduate Online Application Form.',
        sourceUrl: 'https://sheffield.ac.uk/postgraduate/taught/apply',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via UCAS for undergraduate study and directly online to The University of Sheffield for postgraduate taught and research programmes, meeting country-specific academic and English language requirements.',
        sourceUrl: 'https://sheffield.ac.uk/international',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://sheffield.ac.uk/about/our-heritage',
        label: 'Our heritage — The University of Sheffield',
        readOn: '2026-11-22',
      },
      {
        url: 'https://sheffield.ac.uk/departments/faculties',
        label: 'Faculties — The University of Sheffield',
        readOn: '2026-11-22',
      },
      {
        url: 'https://sheffield.ac.uk/undergraduate/apply',
        label: 'Undergraduate: Applying essentials — The University of Sheffield',
        readOn: '2026-11-22',
      },
      {
        url: 'https://sheffield.ac.uk/postgraduate/taught/apply',
        label: 'Postgraduate taught: Applying essentials — The University of Sheffield',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'ucc',
    slug: 'university-college-cork',
    nameEn: 'University College Cork',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Cork',
    established: 1845,
    admissionExams: ['Irish Leaving Certificate / A-Levels / IB (CAO)', 'HPAT (Undergraduate Medicine)', 'GAMSAT (Graduate Entry Medicine)', 'IELTS / TOEFL / PTE / Duolingo'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ucc.ie',
    descriptionEn:
      'University College Cork is a public research university in Cork, Ireland, established in 1845.',
    courses: [],
    organisation: [
      {
        name: 'College of Arts, Celtic Studies and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'School of Applied Social Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'Cork University Business School',
        specialization: 'business',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'College of Medicine and Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'College of Science, Engineering and Food Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'School of Computer Science and Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
      {
        name: 'School of Engineering and Architecture',
        specialization: 'engineering',
        sourceUrl: 'https://www.ucc.ie/en/schoolsdepartments/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Irish and EU applicants apply online for undergraduate degree programmes at University College Cork through the Central Applications Office (CAO).',
        sourceUrl: 'https://www.ucc.ie/en/study/undergrad/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for taught and research postgraduate programmes apply online directly to University College Cork.',
        sourceUrl: 'https://www.ucc.ie/en/study/postgrad/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international applicants apply directly online to University College Cork’s International Office for both undergraduate and postgraduate degree programmes.',
        sourceUrl: 'https://www.ucc.ie/en/international/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.ucc.ie/en/discover/history/',
        label: 'Discover the History of UCC — University College Cork',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.ucc.ie/en/schoolsdepartments/',
        label: 'Schools & Departments — University College Cork',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.ucc.ie/en/study/undergrad/',
        label: 'Undergraduate Admissions Office — University College Cork',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.ucc.ie/en/study/postgrad/',
        label: 'Graduate Studies Office — University College Cork',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'galway',
    slug: 'university-of-galway',
    nameEn: 'University of Galway',
    type: 'public-university',
    category: 'public-research-university',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Galway',
    established: 1845,
    admissionExams: ['Irish Leaving Certificate / A-Levels / IB (CAO)', 'HPAT (Medicine)', 'IELTS / TOEFL / PTE / Duolingo'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.universityofgalway.ie',
    descriptionEn:
      'University of Galway is a public research university in Galway, Ireland, established in 1845.',
    courses: [],
    organisation: [
      {
        name: 'College of Arts, Social Sciences, & Celtic Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.universityofgalway.ie/colleges-and-schools/',
      },
      {
        name: 'College of Business, Public Policy and Law',
        specialization: 'business',
        sourceUrl: 'https://www.universityofgalway.ie/colleges-and-schools/',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.universityofgalway.ie/colleges-and-schools/',
      },
      {
        name: 'College of Medicine, Nursing and Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.universityofgalway.ie/colleges-and-schools/',
      },
      {
        name: 'College of Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.universityofgalway.ie/colleges-and-schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Irish, UK and EU undergraduate applicants apply online for bachelor’s degrees at the University of Galway through the Central Applications Office (CAO).',
        sourceUrl: 'https://www.universityofgalway.ie/courses/how-to-apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught and research (PhD and Research Master’s) courses apply directly online to the University of Galway.',
        sourceUrl: 'https://www.universityofgalway.ie/courses/how-to-apply/',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international applicants apply directly online to the University of Galway across undergraduate and postgraduate degree programmes.',
        sourceUrl: 'https://www.universityofgalway.ie/international-students/',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.universityofgalway.ie/about-us/',
        label: 'About Us (Founded in 1845) — University of Galway',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.universityofgalway.ie/colleges-and-schools/',
        label: 'Colleges & Schools — University of Galway',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.universityofgalway.ie/courses/how-to-apply/',
        label: 'How to Apply — University of Galway',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.universityofgalway.ie/international-students/',
        label: 'International Students — University of Galway',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
  {
    id: 'rcsi',
    slug: 'rcsi-university',
    nameEn: 'RCSI University of Medicine and Health Sciences',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Dublin',
    established: 1784,
    admissionExams: ['Irish Leaving Certificate / A-Levels / IB (CAO)', 'HPAT (EU Undergraduate Medicine)', 'GAMSAT / MCAT (Graduate Entry Medicine)', 'IELTS / TOEFL'],
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.rcsi.com',
    descriptionEn:
      'RCSI University of Medicine and Health Sciences is a specialist school in Dublin, Ireland, established in 1784.',
    courses: [],
    organisation: [
      {
        name: 'School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
      {
        name: 'School of Pharmacy and Biomolecular Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
      {
        name: 'School of Physiotherapy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
      {
        name: 'School of Population Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
      {
        name: 'School of Nursing and Midwifery',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
      {
        name: 'School of Dentistry',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
      {
        name: 'School of Postgraduate Studies',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
      {
        name: 'Graduate School of Healthcare Management',
        specialization: 'business',
        sourceUrl: 'https://www.rcsi.com/dublin/about',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Irish and EU applicants apply for undergraduate Medicine, Pharmacy, Physiotherapy, Dentistry and Advanced Therapeutic Technologies at RCSI Dublin through the Central Applications Office (CAO).',
        sourceUrl: 'https://www.rcsi.com/dublin/undergraduate/application-information',
        readOn: '2026-11-22',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for postgraduate taught, research and professional healthcare programmes apply directly online to RCSI University of Medicine and Health Sciences.',
        sourceUrl: 'https://www.rcsi.com/dublin/postgraduate',
        readOn: '2026-11-22',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international applicants apply directly online to RCSI Dublin (or via an authorised RCSI pathway or representative) for undergraduate and postgraduate health sciences programmes.',
        sourceUrl: 'https://www.rcsi.com/dublin/undergraduate/application-information',
        readOn: '2026-11-22',
      },
    ],
    sources: [
      {
        url: 'https://www.rcsi.com/dublin/about',
        label: 'About RCSI (Established in 1784) — RCSI University of Medicine and Health Sciences',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.rcsi.com/dublin/undergraduate/application-information',
        label: 'Undergraduate Application information — RCSI University of Medicine and Health Sciences',
        readOn: '2026-11-22',
      },
      {
        url: 'https://www.rcsi.com/dublin/postgraduate',
        label: 'Postgraduate study — RCSI University of Medicine and Health Sciences',
        readOn: '2026-11-22',
      },
    ],
    lastVerified: '2026-11-22',
  },
];

export const COLLEGES: College[] = [
  ...LEGACY_COLLEGES,
  ...USA_BATCH,
  ...INDIA_BATCH,
  ...INDIA_STATE_COVERAGE_BATCH,
  ...INDIA_INI_WAVE2_BATCH,
  ...INDIA_AIIMS_NLU_STATES_WAVE2_BATCH,
  ...AUSTRALIA_NZ_BATCH,
  ...ANZ_EXPANSION_BATCH,
  ...UK_IRELAND_BATCH,
  ...EUROPE_BATCH,
  ...EUROPE_PLACES_BATCH,
  ...EUROPE_METRO_EXPANSION_BATCH,
  ...EAST_SOUTHEAST_ASIA_BATCH,
  ...ASIA_METRO_EXPANSION_BATCH,
  ...CANADA_BATCH,
  ...MIDDLE_EAST_BATCH,
  ...RUSSIA_BATCH,
  ...WAVE7C_CITY_HUBS_BATCH,
  ...WAVE8C_UNBACKED_AND_HUBS_BATCH,
  ...WAVE9C_CITY_HUBS_BATCH,
  ...WAVE10C_CITY_HUBS_BATCH,
  ...WAVE11C_CITY_HUBS_BATCH,
  ...WAVE12C_CITY_HUBS_BATCH,
  ...WAVE13B_CITY_HUBS_BATCH,
  ...WAVE14B_CITY_HUBS_BATCH,
  ...WAVE15B_CITY_HUBS_BATCH,
  ...WAVE16B_CITY_HUBS_BATCH,
  ...WAVE17B_CITY_HUBS_BATCH,
  ...WAVE18B_CITY_HUBS_BATCH,
  ...WAVE19B_CITY_HUBS_BATCH,
  ...WAVE20B_CITY_HUBS_BATCH,
  ...WAVE21B_CITY_HUBS_BATCH,
  ...WAVE22B_CITY_HUBS_BATCH,
  ...WAVE23B_CITY_HUBS_BATCH,
  ...WAVE24B_CITY_HUBS_BATCH,
  ...WAVE25B_CITY_HUBS_BATCH,
  ...WAVE26B_CITY_HUBS_BATCH,
  ...WAVE27B_CITY_HUBS_BATCH,
  ...WAVE28B_CITY_HUBS_BATCH,
  ...WAVE29B_CITY_HUBS_BATCH,
  ...WAVE30B_CITY_HUBS_BATCH,
  ...WAVE31B_CITY_HUBS_BATCH,
  ...WAVE32B_CITY_HUBS_BATCH,
  ...WAVE33B_CITY_HUBS_BATCH,
  ...WAVE34B_CITY_HUBS_BATCH,
  ...WAVE35B_CITY_HUBS_BATCH,
  ...WAVE36B_CITY_HUBS_BATCH,
  ...WAVE37B_CITY_HUBS_BATCH,
  ...WAVE38B_CITY_HUBS_BATCH,
]
  .map(applyWave4BExamEnrichments)
  .map(applyWave5CExamEnrichments)
  .map(applyWave6AExamNormalization)
  .map(applyWave11CExamEnrichment)
  .map(applyWave13CExamEnrichment)
  .map(applyWave14CExamEnrichment)
  .map(applyWave15CExamEnrichment)
  .map(applyWave16CExamEnrichment)
  .map(applyWave17CExamEnrichment)
  .map(withDerived);

/** Lookup helpers */
export const COLLEGES_BY_TYPE = (type: CollegeType) =>
  COLLEGES.filter((c) => c.type === type);

export const COLLEGES_BY_COUNTRY = (country: CollegeCountry) =>
  COLLEGES.filter((c) => c.country === country);

export const COLLEGES_BY_REGION = (region: string) =>
  COLLEGES.filter((c) => c.region === region);

export const getCollegeBySlug = (slug: string) =>
  COLLEGES.find((c) => c.slug === slug);
