// ─────────────────────────────────────────────────────────────────────────────
// Place registry — the canonical names behind the university place pages
// (/regions/{region}/universities/{country}/{state}/{city}).
//
// Pure data. It imports no catalogue, so a client file may import it without
// pulling COLLEGES into its chunk.
//
// Rules (docs/GLOBAL_COLLEGE_DIRECTORY_ARCHITECTURE.md):
// - A country, a subdivision and a city each have ONE slug. URLs never change
//   when content grows, so the subdivision level of a country is decided here,
//   once, before any page for that country is published.
// - Names are the administrative names in plain English. They carry no claim
//   about sovereignty or status. Hong Kong and Taiwan appear as places on the
//   same footing as every other entry (content-policy §4.D).
// - A subdivision is listed only where students commonly search by it (US
//   states, Indian states, Canadian provinces, UK nations, Australian states).
//   Everywhere else the city sits directly under the country.
// ─────────────────────────────────────────────────────────────────────────────
import type { CollegeCountry } from './colleges';
import type { RegionSlug } from './regions';

export interface PlaceCountry {
  /** Full English name, used in headings: "United Kingdom". */
  name: string;
  /** Name inside a sentence after "in": "the United Kingdom". */
  proseName: string;
}

export const PLACE_COUNTRIES: Record<CollegeCountry, PlaceCountry> = {
  usa: { name: 'United States', proseName: 'the United States' },
  canada: { name: 'Canada', proseName: 'Canada' },
  uk: { name: 'United Kingdom', proseName: 'the United Kingdom' },
  ireland: { name: 'Ireland', proseName: 'Ireland' },
  germany: { name: 'Germany', proseName: 'Germany' },
  france: { name: 'France', proseName: 'France' },
  netherlands: { name: 'Netherlands', proseName: 'the Netherlands' },
  switzerland: { name: 'Switzerland', proseName: 'Switzerland' },
  sweden: { name: 'Sweden', proseName: 'Sweden' },
  denmark: { name: 'Denmark', proseName: 'Denmark' },
  norway: { name: 'Norway', proseName: 'Norway' },
  finland: { name: 'Finland', proseName: 'Finland' },
  austria: { name: 'Austria', proseName: 'Austria' },
  poland: { name: 'Poland', proseName: 'Poland' },
  italy: { name: 'Italy', proseName: 'Italy' },
  spain: { name: 'Spain', proseName: 'Spain' },
  belgium: { name: 'Belgium', proseName: 'Belgium' },
  czechia: { name: 'Czechia', proseName: 'Czechia' },
  hungary: { name: 'Hungary', proseName: 'Hungary' },
  portugal: { name: 'Portugal', proseName: 'Portugal' },
  romania: { name: 'Romania', proseName: 'Romania' },
  bulgaria: { name: 'Bulgaria', proseName: 'Bulgaria' },
  georgia: { name: 'Georgia', proseName: 'Georgia' },
  australia: { name: 'Australia', proseName: 'Australia' },
  'new-zealand': { name: 'New Zealand', proseName: 'New Zealand' },
  russia: { name: 'Russia', proseName: 'Russia' },
  kazakhstan: { name: 'Kazakhstan', proseName: 'Kazakhstan' },
  kyrgyzstan: { name: 'Kyrgyzstan', proseName: 'Kyrgyzstan' },
  uzbekistan: { name: 'Uzbekistan', proseName: 'Uzbekistan' },
  armenia: { name: 'Armenia', proseName: 'Armenia' },
  uae: { name: 'United Arab Emirates', proseName: 'the United Arab Emirates' },
  qatar: { name: 'Qatar', proseName: 'Qatar' },
  'saudi-arabia': { name: 'Saudi Arabia', proseName: 'Saudi Arabia' },
  oman: { name: 'Oman', proseName: 'Oman' },
  bahrain: { name: 'Bahrain', proseName: 'Bahrain' },
  kuwait: { name: 'Kuwait', proseName: 'Kuwait' },
  jordan: { name: 'Jordan', proseName: 'Jordan' },
  israel: { name: 'Israel', proseName: 'Israel' },
  singapore: { name: 'Singapore', proseName: 'Singapore' },
  'hong-kong': { name: 'Hong Kong', proseName: 'Hong Kong' },
  japan: { name: 'Japan', proseName: 'Japan' },
  'south-korea': { name: 'South Korea', proseName: 'South Korea' },
  malaysia: { name: 'Malaysia', proseName: 'Malaysia' },
  taiwan: { name: 'Taiwan', proseName: 'Taiwan' },
  china: { name: 'China', proseName: 'China' },
  philippines: { name: 'Philippines', proseName: 'the Philippines' },
  thailand: { name: 'Thailand', proseName: 'Thailand' },
};

/**
 * Destinations that are one country. Their region page already IS the country
 * page, so their place paths start at the state: /regions/usa/universities/california.
 */
export const SINGLE_COUNTRY_REGIONS: Partial<Record<RegionSlug, CollegeCountry>> = {
  usa: 'usa',
  canada: 'canada',
};

export interface PlaceSubdivision {
  slug: string;
  name: string;
  /** Other spellings a record may use. Matched case- and accent-insensitively. */
  aliases?: string[];
}

export interface SubdivisionScheme {
  /** Singular noun for headings: "state", "province or territory". */
  noun: string;
  /** Plural noun for "Browse by …": "states", "provinces and territories". */
  plural: string;
  entries: PlaceSubdivision[];
}

const s = (name: string, aliases?: string[]): PlaceSubdivision => ({
  slug: name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, ''),
  name,
  ...(aliases ? { aliases } : {}),
});

/**
 * Countries whose universities are grouped by a subdivision. Every college in
 * one of these countries MUST carry a `state` that resolves here
 * (scripts/check-places.ts fails the build otherwise). Adding a country to this
 * table changes that country's city URLs, so do it before its first city page
 * is published, never after.
 */
export const SUBDIVISIONS: Partial<Record<CollegeCountry, SubdivisionScheme>> = {
  usa: {
    noun: 'state',
    plural: 'states',
    entries: [
      s('Alabama'),
      s('Alaska'),
      s('Arizona'),
      s('Arkansas'),
      s('California'),
      s('Colorado'),
      s('Connecticut'),
      s('Delaware'),
      s('District of Columbia', ['Washington, D.C.', 'Washington DC', 'D.C.']),
      s('Florida'),
      s('Georgia'),
      s('Hawaii'),
      s('Idaho'),
      s('Illinois'),
      s('Indiana'),
      s('Iowa'),
      s('Kansas'),
      s('Kentucky'),
      s('Louisiana'),
      s('Maine'),
      s('Maryland'),
      s('Massachusetts'),
      s('Michigan'),
      s('Minnesota'),
      s('Mississippi'),
      s('Missouri'),
      s('Montana'),
      s('Nebraska'),
      s('Nevada'),
      s('New Hampshire'),
      s('New Jersey'),
      s('New Mexico'),
      s('New York'),
      s('North Carolina'),
      s('North Dakota'),
      s('Ohio'),
      s('Oklahoma'),
      s('Oregon'),
      s('Pennsylvania'),
      s('Rhode Island'),
      s('South Carolina'),
      s('South Dakota'),
      s('Tennessee'),
      s('Texas'),
      s('Utah'),
      s('Vermont'),
      s('Virginia'),
      s('Washington', ['Washington State']),
      s('West Virginia'),
      s('Wisconsin'),
      s('Wyoming'),
    ],
  },
  canada: {
    noun: 'province or territory',
    plural: 'provinces and territories',
    entries: [
      s('Alberta'),
      s('British Columbia'),
      s('Manitoba'),
      s('New Brunswick'),
      s('Newfoundland and Labrador'),
      s('Nova Scotia'),
      s('Ontario'),
      s('Prince Edward Island'),
      s('Quebec', ['Québec']),
      s('Saskatchewan'),
      s('Northwest Territories'),
      s('Nunavut'),
      s('Yukon'),
    ],
  },
  uk: {
    noun: 'nation',
    plural: 'nations',
    entries: [s('England'), s('Scotland'), s('Wales'), s('Northern Ireland')],
  },
  australia: {
    noun: 'state or territory',
    plural: 'states and territories',
    entries: [
      s('New South Wales'),
      s('Victoria'),
      s('Queensland'),
      s('Western Australia'),
      s('South Australia'),
      s('Tasmania'),
      s('Australian Capital Territory'),
      s('Northern Territory'),
    ],
  },
};

/**
 * One spelling per city. A record that uses an older or alternative name is
 * grouped under the canonical one, so "Bangalore" and "Bengaluru" never become
 * two city pages. Keys are `${country}:${normalized name}`.
 */
export const CITY_ALIASES: Record<string, string> = {
  'usa:new york': 'New York City',
  'russia:st petersburg': 'Saint Petersburg',
  'russia:st. petersburg': 'Saint Petersburg',
};

// Census regions group the U.S. directory's links without adding URL levels.
// https://www.census.gov/data/data-tools/survey-explorer/geo.html
export const USA_CENSUS_REGIONS: readonly { label: string; subdivisions: readonly string[] }[] = [
  {
    label: 'Northeast',
    subdivisions: ['connecticut', 'maine', 'massachusetts', 'new-hampshire', 'new-jersey', 'new-york', 'pennsylvania', 'rhode-island', 'vermont'],
  },
  {
    label: 'Midwest',
    subdivisions: ['illinois', 'indiana', 'iowa', 'kansas', 'michigan', 'minnesota', 'missouri', 'nebraska', 'north-dakota', 'ohio', 'south-dakota', 'wisconsin'],
  },
  {
    label: 'South',
    subdivisions: ['alabama', 'arkansas', 'delaware', 'district-of-columbia', 'florida', 'georgia', 'kentucky', 'louisiana', 'maryland', 'mississippi', 'north-carolina', 'oklahoma', 'south-carolina', 'tennessee', 'texas', 'virginia', 'west-virginia'],
  },
  {
    label: 'West',
    subdivisions: ['alaska', 'arizona', 'california', 'colorado', 'hawaii', 'idaho', 'montana', 'nevada', 'new-mexico', 'oregon', 'utah', 'washington', 'wyoming'],
  },
];

/** Minimum university profiles before a place gets its own page. */
export const MIN_PLACE_PROFILES = 3;

/**
 * Reviewed place-to-exam map (docs/GLOBAL_COLLEGE_DIRECTORY_ARCHITECTURE.md §5.4).
 * Keys are either `${country}:${subdivisionSlug}` (for state/nation/province pages)
 * or `${country}` (for country pages in multi-country destinations).
 * Nothing is inferred; scripts/check-places.ts verifies every key and exam slug.
 */
export const PLACE_EXAM_SLUGS: Readonly<Record<string, readonly string[]>> = {

  // U.S. state-approved admission & state-specific statutory assessments
  // DANB explicitly publishes state-specific dental assisting exams for AZ, MD, MO, NJ, NY, OR & WA (danb.org/exams/state-exams)
  'usa:arizona': ['danb-usa'],
  'usa:florida': ['clt'],
  'usa:maryland': ['danb-usa'],
  'usa:missouri': ['danb-usa'],
  'usa:nevada': ['hiset'],
  'usa:new-jersey': ['danb-usa'],
  'usa:new-york': ['danb-usa'],
  'usa:oregon': ['danb-usa'],
  'usa:washington': ['danb-usa'],

  // Canadian provincial admission, language & national regulatory exams
  // Note: nacor-optician-canada, cbeps-canada & cdre-dietetics-canada apply to all non-Quebec Canadian provinces (explicit negative controls on canada:quebec; OAGQ is not a CBEPS member and ODNQ regulates Quebec dietitians independently)
  // Note: carb-tcmpa-pce-canada serves the five participating provinces in the August 2026 Handbook: AB (CAA), BC (CCHPBC), NL (NLCHP), ON (CTCMPAO) & QC (OAQ) (explicit negative controls on canada:manitoba, canada:new-brunswick, canada:nova-scotia & canada:saskatchewan; PEI joined mid-2026 and has no published place directory)
  'canada:alberta': ['alberta-diploma-exams', 'cpnre-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'copr-paramedic-canada', 'cmre-canada', 'vtne-usa-canada', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'carb-tcmpa-pce-canada', 'cdre-dietetics-canada'],
  'canada:british-columbia': ['bc-provincial-assessments', 'rex-pn-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'copr-paramedic-canada', 'cmre-canada', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'carb-tcmpa-pce-canada', 'cdre-dietetics-canada'],
  'canada:manitoba': ['manitoba-provincial-tests', 'cpnre-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'copr-paramedic-canada', 'cmre-canada', 'vtne-usa-canada', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'cdre-dietetics-canada'],
  'canada:new-brunswick': ['cpnre-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'cmre-canada', 'vtne-usa-canada', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'cdre-dietetics-canada'],
  'canada:newfoundland-and-labrador': ['cpnre-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'copr-paramedic-canada', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'carb-tcmpa-pce-canada', 'cdre-dietetics-canada'],
  'canada:nova-scotia': ['cpnre-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'copr-paramedic-canada', 'cmre-canada', 'vtne-usa-canada', 'sonography-canada-exam', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'cdre-dietetics-canada'],
  // Note: fp-canada-cfp-qafp holds explicit Ontario approval under Ontario's Financial Professionals Title Protection Act, 2019, administered by FSRA; cmto-rmt-canada regulates Registered Massage Therapists in Ontario ONLY under Ontario's Massage Therapy Act, 1991 (explicit negative controls on canada:alberta, canada:british-columbia, canada:quebec & all other provinces)
  'canada:ontario': ['ossd', 'rex-pn-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'cmre-canada', 'vtne-usa-canada', 'sonography-canada-exam', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'fp-canada-cfp-qafp', 'carb-tcmpa-pce-canada', 'cdre-dietetics-canada', 'cmto-rmt-canada'],
  'canada:quebec': ['tef-canada', 'tcf', 'delf-dalf', 'dat-canada', 'casper', 'cceb-canada', 'cfpc-em-canada', 'carb-tcmpa-pce-canada'],
  'canada:saskatchewan': ['cpnre-canada', 'nppe-canada', 'cceb-canada', 'camlpr-canada', 'ndaeb-canada', 'copr-paramedic-canada', 'cmre-canada', 'vtne-usa-canada', 'sonography-canada-exam', 'nca-exams-canada', 'nacor-optician-canada', 'cfpc-em-canada', 'cbeps-canada', 'cdre-dietetics-canada'],

  // UK nation & country-level admission & proficiency tests in multi-country destinations
  // Note: fph-dfph-mfph-uk & esegh-ebgh-europe are GMC-approved mandatory UK assessments; icas-ca-uk is UK SCQF Level 11 / FHEQ Level 7 across Scotland, England, Wales & Northern Ireland; ciot-cta-uk & att-tax-uk cover UK taxation (explicit negative controls on ireland)
  'uk:england': ['a-levels', 'btec-nationals', 't-levels', 'access-to-he-diploma', 'sra-sqe', 'gphc-registration-assessment', 'bsb-bar-training-assessments', 'rcvs-statutory-membership-exam', 'arb-prescribed-exam-uk', 'mrcp-uk', 'mrcs-uk', 'mrcgp-uk', 'mrcog-uk', 'mrcpsych-uk', 'mrcpch-uk', 'frcr-uk', 'frcpath-uk', 'mrcem-frcem-uk', 'frcophth-uk', 'icaew-aca-uk', 'ifoa-actuary-uk', 'acca-uk', 'optometry-sfr-uk', 'frcs-jcie-uk', 'fph-dfph-mfph-uk', 'ciot-cta-uk', 'att-tax-uk', 'icas-ca-uk', 'esegh-ebgh-europe'],
  'uk:scotland': ['scottish-highers', 'ucat', 'lnat', 'gphc-registration-assessment', 'rcvs-statutory-membership-exam', 'arb-prescribed-exam-uk', 'mrcp-uk', 'mrcs-uk', 'mrcgp-uk', 'mrcog-uk', 'mrcpsych-uk', 'mrcpch-uk', 'frcr-uk', 'frcpath-uk', 'mrcem-frcem-uk', 'frcophth-uk', 'ifoa-actuary-uk', 'acca-uk', 'optometry-sfr-uk', 'frcs-jcie-uk', 'fph-dfph-mfph-uk', 'ciot-cta-uk', 'att-tax-uk', 'icas-ca-uk', 'esegh-ebgh-europe'],
  'uk:wales': ['welsh-baccalaureate', 'a-levels', 'btec-nationals', 'access-to-he-diploma', 'sra-sqe', 'gphc-registration-assessment', 'bsb-bar-training-assessments', 'rcvs-statutory-membership-exam', 'arb-prescribed-exam-uk', 'mrcp-uk', 'mrcs-uk', 'mrcgp-uk', 'mrcog-uk', 'mrcpsych-uk', 'mrcpch-uk', 'frcr-uk', 'frcpath-uk', 'mrcem-frcem-uk', 'frcophth-uk', 'icaew-aca-uk', 'ifoa-actuary-uk', 'acca-uk', 'optometry-sfr-uk', 'frcs-jcie-uk', 'fph-dfph-mfph-uk', 'ciot-cta-uk', 'att-tax-uk', 'icas-ca-uk', 'esegh-ebgh-europe'],
  uk: ['a-levels', 'btec-nationals', 't-levels', 'access-to-he-diploma', 'welsh-baccalaureate', 'scottish-highers', 'ucat', 'lnat', 'esat', 'tmua', 'tara', 'step', 'sra-sqe', 'gphc-registration-assessment', 'bsb-bar-training-assessments', 'rcvs-statutory-membership-exam', 'arb-prescribed-exam-uk', 'mrcp-uk', 'mrcs-uk', 'mrcgp-uk', 'mrcog-uk', 'mrcpsych-uk', 'mrcpch-uk', 'frcr-uk', 'frcpath-uk', 'mrcem-frcem-uk', 'frcophth-uk', 'icaew-aca-uk', 'ifoa-actuary-uk', 'acca-uk', 'optometry-sfr-uk', 'frcs-jcie-uk', 'fph-dfph-mfph-uk', 'ciot-cta-uk', 'att-tax-uk', 'icas-ca-uk', 'esegh-ebgh-europe'],
  // Note: cai-aca-ireland serves Republic of Ireland & Northern Ireland; dental-council-ireland-exam confers registration solely in Ireland's Register of Dentists (explicit negative controls on uk, uk:england, uk:scotland, uk:wales)
  ireland: ['hpat', 'gamsat', 'irish-leaving-certificate', 'qqi-fet', 'kings-inns-entrance-exam', 'mrcs-uk', 'mrcog-uk', 'mrcpsych-uk', 'frcpath-uk', 'mrcpi-ireland', 'ebo-febo-europe', 'acca-uk', 'frcs-jcie-uk', 'cai-aca-ireland', 'dental-council-ireland-exam'],
  austria: ['austrian-matura-srdp', 'medat-austria', 'edaic-europe', 'febu-urology-europe'],
  // EBEEM Part A is the official theoretical exit exam for EM specialty training in Flanders, Belgium (Malta is not a published place country)
  belgium: ['ebeem-eusem-europe'],
  czechia: ['czech-maturita'],
  finland: ['finnish-matriculation-exam', 'yki-finland', 'edaic-europe', 'edir-europe'],
  france: ['delf-dalf', 'tef-etudes', 'tcf', 'eqe-epo-europe', 'epac-epo-europe', 'ebo-febo-europe'],
  georgia: ['une-georgia'],
  // Note: ebopras-europe & esegh-ebgh-europe are explicitly mandated in the Netherlands & Switzerland (explicit negative controls on germany, france, austria, belgium, poland & ireland for ESEGH)
  netherlands: ['ompt', 'staatsexamen-nt2', 'eqe-epo-europe', 'epac-epo-europe', 'edaic-europe', 'edir-europe', 'ebopras-europe', 'esegh-ebgh-europe'],
  norway: ['norskproven-norway', 'ebo-febo-europe'],
  germany: ['german-abitur', 'testas', 'testdaf', 'tms-germany', 'telc-deutsch-c1-hochschule', 'eqe-epo-europe', 'epac-epo-europe', 'ebo-febo-europe'],
  italy: ['tolc', 'cent-s', 'cils', 'celi', 'plida-italy'],
  poland: ['polish-matura', 'edaic-europe', 'edir-europe', 'febu-urology-europe', 'ebo-febo-europe'],
  spain: ['dele', 'siele'],
  switzerland: ['ems-switzerland', 'edaic-europe', 'febu-urology-europe', 'ebo-febo-europe', 'edrm-hermes-europe', 'ebopras-europe', 'esegh-ebgh-europe'],
  'australia:new-south-wales': ['nsw-hsc'],
  'australia:victoria': ['vce'],
  'australia:south-australia': ['sace'],
  // Note: facrrm-acrrm-australia assesses Australian Rural Generalist practice ONLY (explicit negative control on new-zealand)
  // Note: franzcog-ranzcog-anz, fcicm-cicm-anz, racds-gdp-anz & actuaries-australia-anz (8 accredited universities across Australia & New Zealand) are binational across BOTH Australia and New Zealand
  // Note: eborl-hns-europe & efog-ebcog-europe are pan-European UEMS fellowship exams without national licensing authority (explicit negative controls on austria, germany, france, netherlands, switzerland & ireland)
  australia: ['nsw-hsc', 'vce', 'sace', 'tce-tasmania', 'ucat-anz', 'gamsat', 'isat', 'stat', 'lantite', 'amc-mcq', 'adc-dental-exam', 'ocanz-optometry-exam', 'ave-australasia', 'aaca-ape-australia', 'apc-opra-australia', 'apc-physiotherapy-australia', 'otc-occupational-therapy-australia', 'dsr-dietitians-australia', 'aoac-osteopathy-australia', 'aims-mls-australia', 'racp-anz', 'fracgp-australia', 'facem-acem-anz', 'franzcr-anz', 'fracs-racs-anz', 'franzcp-anz', 'ccea-chiropractic-anz', 'cpa-australia-anz', 'facrrm-acrrm-australia', 'franzcog-ranzcog-anz', 'fcicm-cicm-anz', 'racds-gdp-anz', 'actuaries-australia-anz'],
  // Note: nzlpe-nzcle-nz & msc-nz-exam (HPCA Act 2003 MLS/AT pathway) govern registration in New Zealand ONLY (explicit negative controls on australia)
  'new-zealand': ['ucat-anz', 'nz-scholarship', 'ocanz-optometry-exam', 'ave-australasia', 'apc-opra-australia', 'nzrex-clinical-nz', 'dcnz-rex-nz', 'racp-anz', 'ncnz-iqn-nz', 'facem-acem-anz', 'franzcr-anz', 'fracs-racs-anz', 'franzcp-anz', 'ccea-chiropractic-anz', 'cpa-australia-anz', 'franzcog-ranzcog-anz', 'fcicm-cicm-anz', 'nzlpe-nzcle-nz', 'racds-gdp-anz', 'msc-nz-exam', 'actuaries-australia-anz'],
  russia: ['ege-russia', 'torfl', 'oge-russia', 'vseros-russia'],
  kazakhstan: ['unt-kazakhstan'],
  uae: ['emsat'],
  israel: ['pet-israel', 'meimad-israel'],
  oman: ['omsb-oman'],
  'hong-kong': ['hkdse', 'lmchk-hong-kong', 'dchk-le-hong-kong'],
  japan: ['eju', 'jlpt', 'bjt-japanese', 'common-test-japan', 'j-test-japanese', 'nat-test-japanese', 'jpt-japanese'],
  'south-korea': ['topik', 'teps'],
  china: ['hsk'],
  taiwan: ['tocfl'],
  malaysia: ['stpm-malaysia', 'muet'],
  singapore: ['singapore-a-level', 'singapore-o-level', 'sile-bar-singapore', 'sdc-qe-singapore', 'spc-forensic-singapore', 'snb-licensure-singapore', 'boa-ppe-singapore', 'peb-singapore', 'ahpc-qe-singapore', 'tcmpb-stre-singapore'],
  philippines: ['nmat-philippines'],
};
