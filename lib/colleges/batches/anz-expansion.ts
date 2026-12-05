import type { College } from '@/lib/colleges';

/**
 * Phase 6 (Australia & New Zealand) expansion — Batch 6A.
 *
 * Adds 4 live-verified TEQSA/ASQA/NZQA-registered secular institutions:
 * - Academy of Interactive Entertainment (Canberra, ACT — unlocks `australia/australian-capital-territory`)
 * - North Metropolitan TAFE (Perth, WA) & South Regional TAFE (Albany, WA — narrows WA & unlocks `australia/western-australia/perth`)
 * - Yoobee College of Creative Innovation (Auckland, New Zealand)
 *
 * Per `docs/COLLEGE_PROFILE_ARCHITECTURE.md` §2 and Row-251/Row-252 precedent,
 * vocational institutes without academic faculties/schools omit `organisation`
 * and declare `specializations` directly from their `/courses` catalogue, while
 * Yoobee lists its four official faculties verbatim from `/yoobee-faculties`.
 */
export const ANZ_EXPANSION_BATCH: College[] = [
  {
    id: 'academy-of-interactive-entertainment',
    slug: 'academy-of-interactive-entertainment',
    nameEn: 'Academy of Interactive Entertainment (AIE)',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'australia-nz',
    country: 'australia',
    state: 'Australian Capital Territory',
    city: 'Canberra',
    established: 1996,
    admissionExams: [],
    applicationPlatform: 'AIE Direct Application Portal',
    programLevels: ['bachelors', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://aie.edu.au/',
    descriptionEn:
      'Academy of Interactive Entertainment (AIE) is a specialist school in Canberra, Australian Capital Territory, Australia, established in 1996.',
    courses: [],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Australian and New Zealand residents apply directly online through AIE’s application portal for three-year Bachelor Degrees, two-year Advanced Diplomas, Graduate Diplomas, and Certificates.',
        sourceUrl: 'https://aie.edu.au/apply/',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants aged 18 or older apply under AIE’s CRICOS registration (02406F) directly or via education agents, demonstrating IELTS 6.0 overall (minimum 5.5 Writing and 6.0 Listening for Diploma/Advanced Diploma) or an exempt English-study category.',
        sourceUrl: 'https://aie.edu.au/student-information/international-students/',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://aie.edu.au/about-us/about-aie/',
        label: 'About AIE (Founded 1996; RTO 88021 & CRICOS 02406F) — Academy of Interactive Entertainment',
        readOn: '2026-12-01',
      },
      {
        url: 'https://aie.edu.au/courses/',
        label: 'Courses & Specialisations — Academy of Interactive Entertainment',
        readOn: '2026-12-01',
      },
      {
        url: 'https://aie.edu.au/apply/',
        label: 'Apply to Study at AIE — Academy of Interactive Entertainment',
        readOn: '2026-12-01',
      },
      {
        url: 'https://aie.edu.au/student-information/international-students/',
        label: 'International Students Entry Requirements — Academy of Interactive Entertainment',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'north-metropolitan-tafe',
    slug: 'north-metropolitan-tafe',
    nameEn: 'North Metropolitan TAFE',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'australia-nz',
    country: 'australia',
    state: 'Western Australia',
    city: 'Perth',
    admissionExams: [],
    applicationPlatform: 'WA TAFE Admissions / TAFE International WA (TIWA)',
    programLevels: ['professional'],
    englishTaught: true,
    websiteUrl: 'https://www.northmetrotafe.wa.edu.au/',
    descriptionEn:
      'North Metropolitan TAFE is an institute of technology in Perth, Western Australia, Australia.',
    courses: [],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Local Western Australian applicants submit full-time, part-time, and online course applications through WA TAFE Admissions (or directly on the course page where indicated) with a Unique Student Identifier (USI).',
        sourceUrl: 'https://www.northmetrotafe.wa.edu.au/apply-and-enrol',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International student visa applicants apply for Western Australian TAFE courses centrally through TAFE International Western Australia (TIWA) or an approved TIWA education agent.',
        sourceUrl: 'https://www.tafeinternational.wa.edu.au/about-tiwa',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.northmetrotafe.wa.edu.au/about-us',
        label: 'About Us — North Metropolitan TAFE',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.northmetrotafe.wa.edu.au/courses',
        label: 'Courses & Industry Training Areas — North Metropolitan TAFE',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.northmetrotafe.wa.edu.au/apply-and-enrol',
        label: 'Apply and Enrol — North Metropolitan TAFE',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.tafeinternational.wa.edu.au/about-tiwa',
        label: 'About TIWA & International TAFE Admissions — TAFE International WA',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'south-regional-tafe',
    slug: 'south-regional-tafe',
    nameEn: 'South Regional TAFE',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'australia-nz',
    country: 'australia',
    state: 'Western Australia',
    city: 'Albany',
    admissionExams: [],
    applicationPlatform: 'WA TAFE Admissions / TAFE International WA (TIWA)',
    programLevels: ['professional'],
    englishTaught: true,
    websiteUrl: 'https://www.southregionaltafe.wa.edu.au/',
    descriptionEn:
      'South Regional TAFE is an institute of technology in Albany, Western Australia, Australia.',
    courses: [],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants apply online via South Regional TAFE’s Apply and Enrol portal with a Unique Student Identifier (USI) and check VET Student Loan eligibility for qualifying diplomas.',
        sourceUrl: 'https://www.southregionaltafe.wa.edu.au/apply-and-enrol',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants seeking regional Western Australian TAFE study apply through TAFE International Western Australia (TIWA) and verify CRICOS campus availability.',
        sourceUrl: 'https://www.tafeinternational.wa.edu.au/about-tiwa',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.southregionaltafe.wa.edu.au/info/about-us',
        label: 'About Us — South Regional TAFE',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.southregionaltafe.wa.edu.au/courses',
        label: 'Courses & Industry Training Areas — South Regional TAFE',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.southregionaltafe.wa.edu.au/apply-and-enrol',
        label: 'Apply and Enrol — South Regional TAFE',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.tafeinternational.wa.edu.au/about-tiwa',
        label: 'About TIWA & International TAFE Admissions — TAFE International WA',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'yoobee-colleges',
    slug: 'yoobee-colleges',
    nameEn: 'Yoobee College of Creative Innovation',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'australia-nz',
    country: 'new-zealand',
    city: 'Auckland',
    admissionExams: [],
    applicationPlatform: 'Yoobee Direct Enrolment',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.yoobee.ac.nz/',
    descriptionEn:
      'Yoobee College of Creative Innovation is a specialist school in Auckland, New Zealand.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Animation',
        specialization: 'media-communication',
        sourceUrl: 'https://www.yoobee.ac.nz/yoobee-faculties',
      },
      {
        name: 'Faculty of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.yoobee.ac.nz/yoobee-faculties',
      },
      {
        name: 'Faculty of Film',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.yoobee.ac.nz/yoobee-faculties',
      },
      {
        name: 'Faculty of Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.yoobee.ac.nz/yoobee-faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'New Zealand citizens and resident-visa holders complete Yoobee’s online enrolment form for Certificate, Diploma, Bachelor’s, and Postgraduate programmes across Auckland, Wellington, Christchurch, or online.',
        sourceUrl: 'https://www.yoobee.ac.nz/about/enrolment',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online or via authorised agents for Yoobee’s NZQA-accredited creative and technology qualifications with academic transcripts and NZQA-aligned English proficiency.',
        sourceUrl: 'https://www.yoobee.ac.nz/international-students',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.yoobee.ac.nz/about',
        label: 'About Yoobee College of Creative Innovation',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.yoobee.ac.nz/yoobee-faculties',
        label: 'Yoobee Faculties — Yoobee College of Creative Innovation',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.yoobee.ac.nz/about/enrolment',
        label: 'Start Your Enrolment — Yoobee College of Creative Innovation',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.yoobee.ac.nz/international-students',
        label: 'Information for International Students — Yoobee College of Creative Innovation',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
];
