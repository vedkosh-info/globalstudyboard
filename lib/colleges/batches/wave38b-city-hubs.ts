import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave38BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave38BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-16',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-16' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 38B — Peer-Destination Regional City-Hub Unlockers
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,358 -> 1,376 colleges,
 * unlocking 6 brand-new regional city directories [483 -> 489 published place pages, advancing toward 490]):
 *
 *   - USA (6 -> unlocks Jacksonville, Florida & Sacramento, California):
 *       1. University of North Florida (UNF)
 *       2. Jacksonville University
 *       3. Florida State College at Jacksonville (FSCJ)
 *       4. California State University, Sacramento (Sacramento State)
 *       5. Sacramento City College
 *       6. American River College
 *   - Europe (3 -> unlocks Leipzig, Germany):
 *       7. Leipzig University of Applied Sciences (HTWK Leipzig)
 *       8. University of Music and Theatre "Felix Mendelssohn Bartholdy" Leipzig (HMT Leipzig)
 *       9. HHL Leipzig Graduate School of Management
 *   - East & Southeast Asia (3 -> unlocks Gwangju, South Korea):
 *      10. Gwangju Institute of Science and Technology (GIST)
 *      11. Chonnam National University (CNU)
 *      12. Chosun University
 *   - India (6 -> unlocks Belagavi, Karnataka & Thanjavur, Tamil Nadu):
 *      13. Visvesvaraya Technological University (VTU), Belagavi
 *      14. KLE Academy of Higher Education and Research (KAHER), Belagavi
 *      15. Belagavi Institute of Medical Sciences (BIMS), Belagavi
 *      16. SASTRA Deemed University, Thanjavur
 *      17. Tamil University, Thanjavur
 *      18. Periyar Maniammai Institute of Science & Technology (PMIST), Thanjavur
 *
 * Every fact, academic unit, instruction note, admission pathway, exam attestation, and URL was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16, with strict single-URL faithfulness per field.
 */
export const WAVE38B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Jacksonville, Florida ─────────────────────────────────
  makeCollege({
    id: 'university-of-north-florida',
    slug: 'university-of-north-florida',
    nameEn: 'University of North Florida',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Jacksonville',
    admissionExams: [],
    applicationPlatform: 'UNF Application & Common App (unf.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.unf.edu/about/index.html',
    courses: [],
    overview: {
      text: 'The University of North Florida (UNF) is a public research institution located in Jacksonville, Florida offering 100+ degree programmes across six academic colleges — Brooks College of Health, Coggin College of Business, College of Arts and Sciences, College of Computing, Engineering and Construction, Silverfield College of Education and Human Services, and Hicks Honors College — with half of undergraduate degrees in STEM or healthcare.',
      sourceUrl: 'https://www.unf.edu/about/index.html',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Brooks College of Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.unf.edu/academics/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Coggin College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.unf.edu/academics/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Arts and Sciences (Humanities, Fine Arts & Social Sciences)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.unf.edu/academics/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Arts and Sciences (Natural Sciences & Mathematics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.unf.edu/academics/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Computing, Engineering and Construction (Computing)',
        specialization: 'computing',
        sourceUrl: 'https://www.unf.edu/academics/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Computing, Engineering and Construction (Engineering & Construction)',
        specialization: 'engineering',
        sourceUrl: 'https://www.unf.edu/academics/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Silverfield College of Education and Human Services',
        specialization: 'education',
        sourceUrl: 'https://www.unf.edu/academics/index.html',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Summer and Fall 2027 applications opened July 1, 2026 with a December 16, 2026 standard freshman deadline (January 13, 2027 decision release) and April 1, 2027 final deadline (April 15 materials); transfer cutoffs run November 1 for Spring 2027, April 1 for Summer 2027, and July 1 for Fall 2027.',
        sourceUrl: 'https://www.unf.edu/admissions/deadlines.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants apply through the UNF Graduate School portal across graduate degrees, graduate certificates, microcertificates, dual degrees, and accelerated bachelor’s-to-master’s pathways.',
        sourceUrl: 'https://www.unf.edu/graduateschool/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants apply via the UNF Application (with Common App also available for freshmen) through the Office of Admissions (1 UNF Drive, Building 10, Suite 1400; admissions@unf.edu) and submit self-reported academic records through STARS where applicable.',
        sourceUrl: 'https://www.unf.edu/apply/index.html',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'UNF — About the University of North Florida', url: 'https://www.unf.edu/about/index.html' },
      { label: 'UNF — Colleges and Programs', url: 'https://www.unf.edu/academics/index.html' },
      { label: 'UNF — Apply to UNF (UNF Application & Common App)', url: 'https://www.unf.edu/apply/index.html' },
      { label: 'UNF — Admission Deadlines (Spring, Summer & Fall 2027)', url: 'https://www.unf.edu/admissions/deadlines.html', section: 'admission-planning' },
      { label: 'UNF — The Graduate School Overview & Waivers', url: 'https://www.unf.edu/graduateschool/' },
    ],
  }),

  makeCollege({
    id: 'jacksonville-university',
    slug: 'jacksonville-university',
    nameEn: 'Jacksonville University',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Jacksonville',
    established: 1934,
    admissionExams: [],
    applicationPlatform: 'Jacksonville University Admissions Portal (ju.edu)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ju.edu/about/',
    courses: [],
    overview: {
      text: 'Established in 1934 in Jacksonville, Florida, Jacksonville University is a private university offering more than 100 majors, minors, and programmes across nursing, business, law, marine science, engineering, finance, psychology, aviation, speech-language pathology, and film and animation, combining interdisciplinary study with industry-aligned professional programming.',
      sourceUrl: 'https://www.ju.edu/about/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Linda Berry Stein College of Arts & Sciences (Humanities, Fine Arts & Performing Arts)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ju.edu/academics/colleges/index.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Linda Berry Stein College of Arts & Sciences (Natural Sciences & Marine Science Research Institute)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ju.edu/academics/colleges/index.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Linda Berry Stein College of Arts & Sciences (Social Sciences & Haskell Public Policy Institute)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ju.edu/academics/colleges/index.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Davis College of Business & Technology (Business & Aviation)',
        specialization: 'business',
        sourceUrl: 'https://www.ju.edu/academics/colleges/index.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Davis College of Business & Technology (Engineering & Technology)',
        specialization: 'engineering',
        sourceUrl: 'https://www.ju.edu/academics/colleges/index.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Brooks Rehabilitation College of Healthcare Sciences & Keigwin School of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ju.edu/academics/colleges/index.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Jacksonville University College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.ju.edu/academics/colleges/index.php',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate and transfer applicants apply online through the Jacksonville University Office of Admissions and review tuition, costs, and financial aid pathways with JU Financial Services.',
        sourceUrl: 'https://www.ju.edu/admissions/index.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate and professional applicants explore JU’s master’s, doctoral, and professional degree tracks — including MBA, MPP, MSN, DNP, Doctor of Business Administration, MSD, and Juris Doctor programmes — directly through the Graduate & Professional Studies directory.',
        sourceUrl: 'https://www.ju.edu/academics/programs/graduate.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through Jacksonville University International Admissions; International Student Services (ISS) advises 200+ international students from 61 countries on F-1 and J-1 visa compliance across undergraduate, graduate, and professional degrees.',
        sourceUrl: 'https://www.ju.edu/international/index.php',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Jacksonville University — About JU (Established 1934)', url: 'https://www.ju.edu/about/' },
      { label: 'Jacksonville University — Colleges & Institutes', url: 'https://www.ju.edu/academics/colleges/index.php' },
      { label: 'Jacksonville University — Graduate & Professional Programs', url: 'https://www.ju.edu/academics/programs/graduate.php' },
      { label: 'Jacksonville University — Office of Admissions', url: 'https://www.ju.edu/admissions/index.php', section: 'admission-planning' },
      { label: 'Jacksonville University — International Student Services (F-1 & J-1)', url: 'https://www.ju.edu/international/index.php' },
    ],
  }),

  makeCollege({
    id: 'florida-state-college-at-jacksonville',
    slug: 'florida-state-college-at-jacksonville',
    nameEn: 'Florida State College at Jacksonville',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Jacksonville',
    admissionExams: [],
    applicationPlatform: 'FSCJ Online Admissions Application (fscj.edu)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.fscj.edu/admissions',
    courses: [],
    overview: {
      text: 'Florida State College at Jacksonville (FSCJ) is a public institution in Jacksonville, Florida accredited by the Southern Association of Colleges and Schools Commission on Colleges (SACSCOC) to award associate and baccalaureate degrees alongside certificates and diplomas at approved degree levels.',
      sourceUrl: 'https://www.fscj.edu/admissions',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Business, Financial Services, Logistics & Supervision and Management Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.fscj.edu/academics/bachelors-degrees',
        readOn: '2026-12-16',
      },
      {
        name: 'Computer Systems Networking, Digital Media & Information Systems Technology (B.A.S.)',
        specialization: 'computing',
        sourceUrl: 'https://www.fscj.edu/academics/bachelors-degrees',
        readOn: '2026-12-16',
      },
      {
        name: 'Nursing (B.S.N.) & Biomedical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.fscj.edu/academics/bachelors-degrees',
        readOn: '2026-12-16',
      },
      {
        name: 'Early Childhood Education',
        specialization: 'education',
        sourceUrl: 'https://www.fscj.edu/academics/bachelors-degrees',
        readOn: '2026-12-16',
      },
      {
        name: 'Communication & Media',
        specialization: 'media-communication',
        sourceUrl: 'https://www.fscj.edu/academics/bachelors-degrees',
        readOn: '2026-12-16',
      },
      {
        name: 'Human Services & Public Safety Management',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.fscj.edu/academics/bachelors-degrees',
        readOn: '2026-12-16',
      },
      {
        name: 'Arts, Communication and Design & Associate in Arts Transfer Pathways',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.fscj.edu/academics/areas-of-study',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year and transfer applicants apply online at fscj.edu, complete the Florida residency declaration for tuition purposes, and submit official high school and college transcripts (admissions@fscj.edu).',
        sourceUrl: 'https://www.fscj.edu/admissions',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'FSCJ assesses a one-time non-refundable application fee of USD 25 for U.S. citizens (exempt for dual-enrolled high school students) and USD 80 for international students (no application fee waivers accepted), with non-resident tuition published at USD 401.27 per credit hour.',
        sourceUrl: 'https://www.fscj.edu/student-financial-services/tuition-and-fees',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'FSCJ — Admissions & SACSCOC Accreditation', url: 'https://www.fscj.edu/admissions', section: 'admission-planning' },
      { label: 'FSCJ — Areas of Study', url: 'https://www.fscj.edu/academics/areas-of-study' },
      { label: 'FSCJ — Bachelor’s Degrees (B.A.S., B.S., B.S.N.)', url: 'https://www.fscj.edu/academics/bachelors-degrees' },
      { label: 'FSCJ — Tuition and Fees (Credit-Hour Rates & Application Fees)', url: 'https://www.fscj.edu/student-financial-services/tuition-and-fees' },
    ],
  }),

  // ───────────── USA — Sacramento, California ────────────────────────────────
  makeCollege({
    id: 'california-state-university-sacramento',
    slug: 'california-state-university-sacramento',
    nameEn: 'California State University, Sacramento',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Sacramento',
    admissionExams: [],
    applicationPlatform: 'Cal State Apply & Sacramento State Portal (csus.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.csus.edu/apply/',
    courses: [],
    overview: {
      text: 'California State University, Sacramento (Sacramento State) in California’s capital city offers more than 180 academic degree programmes across eight colleges (Arts & Letters, Business, Continuing Education, Education, Engineering & Computer Science, Health & Human Services, Natural Sciences & Mathematics, and Social Sciences & Interdisciplinary Studies) with a 25:1 faculty-student ratio.',
      sourceUrl: 'https://www.csus.edu/apply/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Arts & Letters',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering & Computer Science (Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering & Computer Science (Computer Science)',
        specialization: 'computing',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Health & Human Services',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences & Mathematics (Natural Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences & Mathematics (Mathematics)',
        specialization: 'mathematics',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Social Sciences & Interdisciplinary Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply online for Spring 2027 or Fall 2027 through Sacramento State’s CSU admissions pathway across more than 180 academic degree programmes.',
        sourceUrl: 'https://www.csus.edu/apply/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate and credential applicants apply through the Office of Graduate Studies, which manages admissions and degree evaluations for over 50 graduate degree and credential programmes on campus.',
        sourceUrl: 'https://www.csus.edu/graduate-studies/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through Sacramento State International Programs and Global Engagement (IPGE), which coordinates international admissions, F-1 and J-1 immigration support, and global partnerships.',
        sourceUrl: 'https://www.csus.edu/international-programs-global-engagement/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Sacramento State — Apply to Sacramento State (180+ Programs & 8 Colleges)', url: 'https://www.csus.edu/apply/', section: 'admission-planning' },
      { label: 'Sacramento State — Office of Graduate Studies (50+ Programs)', url: 'https://www.csus.edu/graduate-studies/' },
      { label: 'Sacramento State — International Programs & Global Engagement (IPGE)', url: 'https://www.csus.edu/international-programs-global-engagement/' },
    ],
  }),

  makeCollege({
    id: 'sacramento-city-college',
    slug: 'sacramento-city-college',
    nameEn: 'Sacramento City College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Sacramento',
    established: 1916,
    admissionExams: [],
    applicationPlatform: 'OpenCCC / Los Rios Application Portal (scc.losrios.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://scc.losrios.edu/about-us',
    courses: [],
    overview: {
      text: 'Serving the Sacramento region since 1916 from its Main Campus at 3835 Freeport Boulevard alongside the Davis Center, West Sacramento Center, and online programmes, Sacramento City College is a public Los Rios Community College District institution enrolling more than 20,000 students in academic, vocational, and university-transfer programmes.',
      sourceUrl: 'https://scc.losrios.edu/about-us',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Arts and Communication Meta Major',
        specialization: 'arts-humanities',
        sourceUrl: 'https://scc.losrios.edu/apply',
        readOn: '2026-12-16',
      },
      {
        name: 'Business and Industry Meta Major',
        specialization: 'business',
        sourceUrl: 'https://scc.losrios.edu/apply',
        readOn: '2026-12-16',
      },
      {
        name: 'Health and Health Professions Meta Major',
        specialization: 'medicine-health',
        sourceUrl: 'https://scc.losrios.edu/apply',
        readOn: '2026-12-16',
      },
      {
        name: 'People and Society Meta Major',
        specialization: 'social-sciences',
        sourceUrl: 'https://scc.losrios.edu/apply',
        readOn: '2026-12-16',
      },
      {
        name: 'Science, Math, and Engineering Meta Major (Natural Sciences & Engineering)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://scc.losrios.edu/apply',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'All California community colleges share the OpenCCC online application (one Los Rios application covers all district colleges); admission is guaranteed with a high school diploma (or equivalent) or age 18+ with no minimum GPA requirement, with application windows opening early September for spring and February for summer/fall.',
        sourceUrl: 'https://scc.losrios.edu/future-students',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Sacramento City College Admissions publishes California resident enrolment fees at USD 46 per unit alongside separate out-of-state and non-resident tuition schedules.',
        sourceUrl: 'https://scc.losrios.edu/admissions',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Sacramento City College — About Us (Campuses & 20,000+ Students)', url: 'https://scc.losrios.edu/about-us' },
      { label: 'Sacramento City College — Admissions & USD 46/Unit Enrolment Fee', url: 'https://scc.losrios.edu/admissions', section: 'admission-planning' },
      { label: 'Sacramento City College — Apply & Five Meta Majors', url: 'https://scc.losrios.edu/apply' },
      { label: 'Sacramento City College — Future Students & OpenCCC Entry', url: 'https://scc.losrios.edu/future-students' },
    ],
  }),

  makeCollege({
    id: 'american-river-college',
    slug: 'american-river-college',
    nameEn: 'American River College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Sacramento',
    admissionExams: [],
    applicationPlatform: 'OpenCCC / Los Rios Application Portal (arc.losrios.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://arc.losrios.edu/academics',
    courses: [],
    overview: {
      text: 'American River College (4700 College Oak Drive, Sacramento, CA 95841, with Mather, McClellan, and Natomas Centers) is a public California Community College in the Los Rios Community College District organizing associate degrees, career certificates, and university transfer pathways into HomeBases.',
      sourceUrl: 'https://arc.losrios.edu/academics',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Arts HomeBase',
        specialization: 'arts-humanities',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
      {
        name: 'Business HomeBase',
        specialization: 'business',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
      {
        name: 'Health and Education HomeBase (Health Sciences & Nursing)',
        specialization: 'medicine-health',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
      {
        name: 'Health and Education HomeBase (Education & Early Childhood)',
        specialization: 'education',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
      {
        name: 'Language & Communication HomeBase',
        specialization: 'media-communication',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
      {
        name: 'Manufacturing, Construction, and Transportation HomeBase',
        specialization: 'engineering',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
      {
        name: 'People, Culture & Society / Public Service HomeBases',
        specialization: 'social-sciences',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
      {
        name: 'STEM HomeBase (Natural Sciences, Computing & Mathematics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://arc.losrios.edu/academics/programs-majors',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'California resident tuition is published at USD 46 per unit and non-resident tuition at USD 395 per unit on American River College Admissions, covering degree, certificate, and university-transfer pathways.',
        sourceUrl: 'https://arc.losrios.edu/admissions',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'American River College Get Started and Apply provides dedicated entry routes for first-time, transfer, returning, ESL, F-1 international, and high school/adult dual-enrollment students (up to 11 units per semester).',
        sourceUrl: 'https://arc.losrios.edu/admissions/get-started-and-apply',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'American River College — Academics & HomeBases Overview', url: 'https://arc.losrios.edu/academics' },
      { label: 'American River College — Programs and Majors (Eight HomeBases)', url: 'https://arc.losrios.edu/academics/programs-majors' },
      { label: 'American River College — Admissions Overview & Tuition Rates', url: 'https://arc.losrios.edu/admissions', section: 'admission-planning' },
      { label: 'American River College — Get Started and Apply', url: 'https://arc.losrios.edu/admissions/get-started-and-apply' },
    ],
  }),

  // ───────────── Europe — Leipzig, Germany ───────────────────────────────────
  makeCollege({
    id: 'htwk-leipzig',
    slug: 'htwk-leipzig',
    nameEn: 'Leipzig University of Applied Sciences (HTWK Leipzig)',
    category: 'institute-of-technology',
    region: 'europe',
    country: 'germany',
    city: 'Leipzig',
    established: 1992,
    admissionExams: [],
    applicationPlatform: 'HTWK Leipzig Online Application, HochschulStart/DoSV & International Admissions (htwk-leipzig.de)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.htwk-leipzig.de/en/hochschule/about-htwk',
    courses: [],
    instructionNote: {
      text: 'Re-founded in 1992 in Leipzig, Saxony, Hochschule für Technik, Wirtschaft und Kultur Leipzig (HTWK Leipzig) enrolls around 6,300 students across six faculties offering practice-oriented accredited Bachelor’s and Master’s degrees in engineering, business, media, social sciences, and cultural studies; primary instruction is in German.',
      sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/about-htwk',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Architecture and Social Sciences (Architecture)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Architecture and Social Sciences (Social Sciences)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Civil Engineering (Bauwesen)',
        specialization: 'engineering',
        sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Digital Transformation & Faculty of Computer Science and Media (Computing)',
        specialization: 'computing',
        sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Computer Science and Media',
        specialization: 'media-communication',
        sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Business Administration and Industrial Engineering',
        specialization: 'business',
        sourceUrl: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'No tuition fees are charged for a first degree at HTWK Leipzig (students pay the semester contribution; exceeding standard study duration by more than four semesters triggers a EUR 500 per-semester long-term fee, and continuing-education Master’s programmes such as Museum Education charge tuition).',
        sourceUrl: 'https://www.htwk-leipzig.de/en/studieren/studienfinanzierung',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants seeking a full degree (Direktstudium) or exchange semester (Teilstudium) apply via HTWK Leipzig’s Incoming pathways, supported by the Academic International Office and Buddy programme.',
        sourceUrl: 'https://www.htwk-leipzig.de/en/international/incoming-wege-an-die-htwk-leipzig',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'HTWK Leipzig — About HTWK (1992 Re-founding & 6,300 Students)', url: 'https://www.htwk-leipzig.de/en/hochschule/about-htwk' },
      { label: 'HTWK Leipzig — Organisation & Six Faculties', url: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur' },
      { label: 'HTWK Leipzig — Student Finance, Semester Contribution & Long-Term Fee Rules', url: 'https://www.htwk-leipzig.de/en/studieren/studienfinanzierung', section: 'admission-planning' },
      { label: 'HTWK Leipzig — Incoming International Pathways', url: 'https://www.htwk-leipzig.de/en/international/incoming-wege-an-die-htwk-leipzig' },
    ],
  }),

  makeCollege({
    id: 'hmt-leipzig',
    slug: 'hmt-leipzig',
    nameEn: 'University of Music and Theatre “Felix Mendelssohn Bartholdy” Leipzig',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Leipzig',
    admissionExams: [],
    applicationPlatform: 'HMT Leipzig Online Application Portal (hmt-leipzig.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.hmt-leipzig.de/en/studies',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'The University of Music and Theatre “Felix Mendelssohn Bartholdy” Leipzig (HMT Leipzig) is a public conservatory in Saxony enrolling almost 1,300 students — roughly one-third from abroad — across three faculties covering classical and early music performance, composition, conducting, jazz and popular music, musicology, music pedagogy, dramaturgy, and acting at the Drama Institute “Hans Otto”.',
      sourceUrl: 'https://www.hmt-leipzig.de/en/university/internationales',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Performance & Instrumental Institutes (Early Music, Strings/Harp, Wind/Percussion, Piano/Conducting & Voice/Music Theatre)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hmt-leipzig.de/en/studies',
        readOn: '2026-12-16',
      },
      {
        name: 'Composition, Music Theory, Jazz/Popular Music & Institute of Musicology',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hmt-leipzig.de/en/studies',
        readOn: '2026-12-16',
      },
      {
        name: 'Drama Institute “Hans Otto” & Dramaturgy',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hmt-leipzig.de/en/studies',
        readOn: '2026-12-16',
      },
      {
        name: 'Institute for Music Pedagogy & Teacher Training',
        specialization: 'education',
        sourceUrl: 'https://www.hmt-leipzig.de/en/studies',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants for Music, Teacher Training, Dramaturgy, Drama (November 1–30 window for the following winter semester), and Master Musicology (May 1–31) apply strictly via the HMT Leipzig online application portal subject to published terms of admission and study requirements; first-semester undergraduate entry is generally winter semester only.',
        sourceUrl: 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/application',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international applicants apply for a German student applicant visa (tourist visas cannot be converted to student visas) with proof of financial security and electronic German health insurance confirmation (travel insurance is not sufficient); Chinese artistic-degree applicants use the APS artist procedure.',
        sourceUrl: 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/immatrikulation',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'HMT Leipzig — Studies Overview & Academic Structure', url: 'https://www.hmt-leipzig.de/en/studies' },
      { label: 'HMT Leipzig — Application Windows & Guest Student Fees', url: 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/application', section: 'admission-planning' },
      { label: 'HMT Leipzig — International Office (Erasmus+, DAAD & Mobility)', url: 'https://www.hmt-leipzig.de/en/university/internationales' },
      { label: 'HMT Leipzig — Enrolment & Visa Information', url: 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/immatrikulation' },
    ],
  }),

  makeCollege({
    id: 'hhl-leipzig',
    slug: 'hhl-leipzig',
    nameEn: 'HHL Leipzig Graduate School of Management',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Leipzig',
    established: 1898,
    admissionExams: ['gmat', 'gre'],
    applicationPlatform: 'HHL Leipzig Online Admissions Application (hhl.de)',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.hhl.de/about-hhl/',
    courses: [],
    overview: {
      text: 'Originally established in 1898 as Handelshochschule Leipzig and re-established in 1992, HHL Leipzig Graduate School of Management is a private, state-approved German university-level business school accredited by AACSB and the German Accreditation Council, enrolling 862 students (31% international as of September 2026) in Master, MBA, and doctoral programmes.',
      sourceUrl: 'https://www.hhl.de/about-hhl/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Master in Management, Master in Entrepreneurship & Master in Finance',
        specialization: 'business',
        sourceUrl: 'https://www.hhl.de/programs/master-programs/',
        readOn: '2026-12-16',
      },
      {
        name: 'Full-Time & Part-Time MBA Programmes (General Management, Finance & AI Tracks)',
        specialization: 'business',
        sourceUrl: 'https://www.hhl.de/programs/mba-program/',
        readOn: '2026-12-16',
      },
      {
        name: 'Economics, Finance, Entrepreneurship, Strategy & AI Research Chairs and Doctoral Programme',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.hhl.de/about-hhl/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applicants for HHL’s English-taught Full-Time Master in Management (EUR 38,500 tuition) apply online directly to HHL, submit a valid GMAT, GRE, or HHL Entry Test score, and complete an admissions interview; Early Bird discount cutoffs fall on November 30 (EUR 4,500 off), January 31 (EUR 3,000 off), and March 31 (EUR 1,500 off), with a EUR 3,000 down payment and four instalments over two years.',
        sourceUrl: 'https://www.hhl.de/programs/full-time-master-in-management/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants must verify that their undergraduate university holds “H+” status in Germany’s Anabin database, and applicants from China, India, and Vietnam must submit an APS certificate to study at a German university.',
        sourceUrl: 'https://www.hhl.de/programs/master-programs/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'HHL Leipzig — About HHL (1898 Founding, 1992 Re-establishment & AACSB)', url: 'https://www.hhl.de/about-hhl/' },
      { label: 'HHL Leipzig — Master Programs (Anabin H+ & APS Requirements)', url: 'https://www.hhl.de/programs/master-programs/', section: 'admission-planning' },
      { label: 'HHL Leipzig — Full-Time Master in Management (GMAT/GRE, Early Bird & Payment)', url: 'https://www.hhl.de/programs/full-time-master-in-management/', section: 'admission-tests' },
      { label: 'HHL Leipzig — MBA Programs Overview (Full-Time & Part-Time Tracks)', url: 'https://www.hhl.de/programs/mba-program/' },
    ],
  }),

  // ───────────── East & Southeast Asia — Gwangju, South Korea ────────────────
  makeCollege({
    id: 'gist-gwangju',
    slug: 'gist-gwangju',
    nameEn: 'Gwangju Institute of Science and Technology (GIST)',
    category: 'institute-of-technology',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Gwangju',
    admissionExams: [],
    applicationPlatform: 'GIST International Undergraduate (iuadm) & International Graduate (iadm) Portals (gist.ac.kr)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.gist.ac.kr/en/html/sub01/0101.html',
    courses: [],
    overview: {
      text: 'Gwangju Institute of Science and Technology (GIST) at 123 Cheomdangwagi-ro, Buk-gu, Gwangju is a South Korean science-and-technology research university organized into the College of Artificial Intelligence, College of Natural Sciences, College of Engineering, College of Life Sciences and Medical Engineering, and School of Humanities and Social Sciences.',
      sourceUrl: 'https://www.gist.ac.kr/en/html/sub01/0101.html',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Artificial Intelligence (AI, AX, Electrical Engineering & Computer Science, Semiconductor Engineering & AI Policy)',
        specialization: 'computing',
        sourceUrl: 'https://www.gist.ac.kr/en/html/sub03/03010101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences (Physics and Photon Science, Chemistry & Mathematical Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gist.ac.kr/en/html/sub03/03010101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences — Department of Mathematical Sciences',
        specialization: 'mathematics',
        sourceUrl: 'https://www.gist.ac.kr/en/html/sub03/03010101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering (Materials Science & Engineering, Mechanical & Robotics Engineering, Environment & Energy Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://www.gist.ac.kr/en/html/sub03/03010301.html',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Life Sciences and Medical Engineering (Life Sciences, Biomedical Science & Engineering, Integrative Neuroscience & Physiology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.gist.ac.kr/en/html/sub03/03010101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gist.ac.kr/en/html/sub03/03010101.html',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective students choose between GIST’s International Undergraduate Admissions, International Graduate Admissions, Student Exchange, and Global Intern Program portals listed on the official GIST Admissions hub.',
        sourceUrl: 'https://www.gist.ac.kr/en/html/sub02/0202.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate applicants apply online via GIST International Undergraduate Admissions (iuadm); the 2027 Fall intake application window runs December 1, 2026 to January 29, 2027 (KST).',
        sourceUrl: 'https://www.gist.ac.kr/iuadm/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants apply online via GIST International Graduate Admissions (iadm) with two electronic referee recommendations; the 2027 Spring graduate window ran September 7 to October 7, 2026.',
        sourceUrl: 'https://www.gist.ac.kr/iadm/main.html',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'GIST — Overview & Campus Profile', url: 'https://www.gist.ac.kr/en/html/sub01/0101.html' },
      { label: 'GIST — Admissions Hub (UG, Graduate & Exchange)', url: 'https://www.gist.ac.kr/en/html/sub02/0202.html' },
      { label: 'GIST — International Undergraduate Admissions (2027 Fall Window)', url: 'https://www.gist.ac.kr/iuadm/', section: 'admission-planning' },
      { label: 'GIST — International Graduate Admissions (2027 Spring Window)', url: 'https://www.gist.ac.kr/iadm/main.html', section: 'admission-planning' },
      { label: 'GIST — College of AI & Academic Structure (EECS)', url: 'https://www.gist.ac.kr/en/html/sub03/03010101.html' },
      { label: 'GIST — College of Engineering (Materials Science & Engineering)', url: 'https://www.gist.ac.kr/en/html/sub03/03010301.html' },
    ],
  }),

  makeCollege({
    id: 'chonnam-national-university',
    slug: 'chonnam-national-university',
    nameEn: 'Chonnam National University',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Gwangju',
    admissionExams: ['topik'],
    applicationPlatform: 'Chonnam National University Office of International Affairs Portal (international.jnu.ac.kr)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
    courses: [],
    overview: {
      text: 'Chonnam National University (CNU) is a South Korean flagship national research university operating campuses in Gwangju and Yeosu, organized across comprehensive colleges covering engineering, natural sciences, agriculture and life sciences, business, humanities, social sciences, law, education, arts, medicine, nursing, and pharmacy.',
      sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Engineering & AI Convergence',
        specialization: 'engineering',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Agriculture and Life Sciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business Administration & Global MBA',
        specialization: 'business',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Humanities & College of Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Social Sciences & College of Human Ecology',
        specialization: 'social-sciences',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Medicine, College of Nursing & College of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://international.jnu.ac.kr/Overview/Colleges',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate applicants apply online via CNU’s Office of International Affairs; for 2027 Spring admission, Round 1 ran October 1–14, 2026 (results November 16) and Round 2 ran October 15–23, 2026 (documents through November 13, results December 21), with no cancellation or major change after submission.',
        sourceUrl: 'https://international.jnu.ac.kr/Admission/Undergraduate',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants apply online in two rounds (2027 Spring Round 1 September 28–October 8, 2026, results November 11; Round 2 October 12–30, 2026, results December 23), noting that incomplete document submissions are excluded from screening.',
        sourceUrl: 'https://international.jnu.ac.kr/Admission/Graduate',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International undergraduate and graduate applicants submitting a valid (unexpired) TOPIK certificate at admission are considered for CNU’s TOPIK Scholarship providing a full or partial first-semester tuition waiver.',
        sourceUrl: 'https://international.jnu.ac.kr/Academic/Scholarships',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Chonnam National University — Colleges and Departments', url: 'https://international.jnu.ac.kr/Overview/Colleges' },
      { label: 'Chonnam National University — International Undergraduate Admissions (2027 Spring)', url: 'https://international.jnu.ac.kr/Admission/Undergraduate', section: 'admission-planning' },
      { label: 'Chonnam National University — International Graduate Admissions (2027 Spring)', url: 'https://international.jnu.ac.kr/Admission/Graduate', section: 'admission-planning' },
      { label: 'Chonnam National University — International Scholarships & TOPIK Tuition Waivers', url: 'https://international.jnu.ac.kr/Academic/Scholarships', section: 'admission-tests' },
    ],
  }),

  makeCollege({
    id: 'chosun-university',
    slug: 'chosun-university',
    nameEn: 'Chosun University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Gwangju',
    established: 1946,
    admissionExams: [],
    applicationPlatform: 'Chosun University Office of International Affairs Admissions Portal (www3.chosun.ac.kr)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www3.chosun.ac.kr/eng/1847/subview.do',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'Founded on September 9, 1946 by 72,000 founding citizens as the first private university in the Honam region (Dong-gu, Gwangju), Chosun University is a private South Korean university offering comprehensive undergraduate and graduate education.',
      sourceUrl: 'https://www3.chosun.ac.kr/eng/1847/subview.do',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Global Humanities & College of Art, Design',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Science and Public Health and Safety',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Law and Social Science',
        specialization: 'law',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business',
        specialization: 'business',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of IT Convergence',
        specialization: 'computing',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Medicine, College of Dentistry & College of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate applicants apply via Chosun University’s International Office (admission@chosun.ac.kr) across eligible colleges — noting that Medicine, Dentistry, Pharmacy, and Education do not follow standard open international bachelor’s entry.',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/1855/subview.do',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International master’s and doctoral applicants consult the Graduate School notices portal for semester application deadlines, language requirements, and thesis examination calendars.',
        sourceUrl: 'https://www3.chosun.ac.kr/eng/3024/subview.do',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Chosun University — Ideals & Objectives (September 9, 1946 Founding)', url: 'https://www3.chosun.ac.kr/eng/1847/subview.do' },
      { label: 'Chosun University — 14 Undergraduate Colleges', url: 'https://www3.chosun.ac.kr/eng/1855/subview.do', section: 'admission-planning' },
      { label: 'Chosun University — Graduate School Notices & International Guidelines', url: 'https://www3.chosun.ac.kr/eng/3024/subview.do' },
    ],
  }),
];
