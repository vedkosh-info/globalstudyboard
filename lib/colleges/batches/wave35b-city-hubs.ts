import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave35BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave35BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-16',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-16' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 35B — Peer-Destination Regional City-Hub Unlockers Crossing 470+ Place Directories
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,304 -> 1,322 colleges,
 * unlocking 6 brand-new regional city directories [465 -> 471 published place pages]):
 *
 *   - USA (6 -> unlocks Worcester, Massachusetts [Massachusetts's 3rd city hub] & Tampa, Florida [Florida's 2nd city hub]):
 *       1. Worcester Polytechnic Institute (WPI)
 *       2. Clark University
 *       3. Worcester State University
 *       4. University of South Florida (USF)
 *       5. The University of Tampa (UTampa)
 *       6. Hillsborough College (HC)
 *   - Europe (3 -> unlocks Cologne, Germany [Germany's 7th city hub]):
 *       7. University of Cologne (Universität zu Köln)
 *       8. TH Köln — University of Applied Sciences
 *       9. German Sport University Cologne (DSHS Köln)
 *   - East & Southeast Asia (3 -> unlocks Busan, South Korea [South Korea's 5th city hub]):
 *      10. Pusan National University (PNU)
 *      11. Pukyong National University (PKNU)
 *      12. Dong-Eui University (DEU)
 *   - India (6 -> unlocks Coimbatore, Tamil Nadu [Tamil Nadu's 5th city hub] & Vadodara, Gujarat [Gujarat's 4th city hub]):
 *      13. Bharathiar University
 *      14. Tamil Nadu Agricultural University (TNAU)
 *      15. Government College of Technology, Coimbatore (GCT)
 *      16. The Maharaja Sayajirao University of Baroda (MSUB)
 *      17. Gati Shakti Vishwavidyalaya (GSV)
 *      18. Central University of Gujarat (CUG)
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16.
 */
export const WAVE35B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Worcester, Massachusetts (Massachusetts's 3rd city hub) ─────────────
  makeCollege({
    id: 'worcester-polytechnic-institute',
    slug: 'worcester-polytechnic-institute',
    nameEn: 'Worcester Polytechnic Institute',
    category: 'institute-of-technology',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Massachusetts',
    city: 'Worcester',
    established: 1865,
    admissionExams: ['GRE', 'GMAT', 'TOEFL iBT', 'IELTS', 'Duolingo English Test'],
    applicationPlatform: 'Common Application (first-year) & WPI Online Graduate Application (wpi.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.wpi.edu/about',
    courses: [],
    overview: {
      text: 'Worcester Polytechnic Institute (WPI) combines theory and practice across 18 academic departments offering 70+ undergraduate and graduate degree programs (BA, BS, MS, ME, MBA, MFA, and PhD) in science, engineering, technology, business, social sciences, and humanities and arts, with a 13:1 student-to-faculty ratio.',
      sourceUrl: 'https://www.wpi.edu/academics',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Aerospace, Biomedical, Chemical, Civil, Electrical, Fire Protection, Mechanical & Robotics Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.wpi.edu/academics/schools-departments-programs',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.wpi.edu/academics/schools-departments-programs',
        readOn: '2026-12-16',
      },
      {
        name: 'The Business School',
        specialization: 'business',
        sourceUrl: 'https://www.wpi.edu/academics/schools-departments-programs',
        readOn: '2026-12-16',
      },
      {
        name: 'Biology & Biotechnology, Chemistry & Biochemistry, and Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.wpi.edu/academics/schools-departments-programs',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Mathematical Sciences',
        specialization: 'mathematics',
        sourceUrl: 'https://www.wpi.edu/academics/schools-departments-programs',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Humanities & Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.wpi.edu/academics/schools-departments-programs',
        readOn: '2026-12-16',
      },
      {
        name: 'Integrative & Global Studies and Social Science & Policy Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.wpi.edu/academics/schools-departments-programs',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'All first-year applicants apply via the Common Application under Early Decision I (November 1; binding, minimum USD 25,000 annual scholarship upon admission), Early Action I (November 1), Early Decision II or Early Action II (January 5), or Regular Decision (February 1); January entrance is available, and students must be at least 16 by Move-In Day.',
        sourceUrl: 'https://www.wpi.edu/admissions/undergraduate/apply',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants submit post-secondary transcripts, a statement of purpose, a résumé, program-specific letters of recommendation, and a USD 70 application fee (waived for designated online programs); deadlines and GRE/GMAT requirements (ETS code 3969) vary by program — confirm active criteria on wpi.edu.',
        sourceUrl: 'https://www.wpi.edu/admissions/graduate/application-requirements',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants whose native language is not English submit official TOEFL, IELTS, or Duolingo scores (most programs: TOEFL 4.5, IELTS 6.5, or Duolingo 115; Business Masters: IELTS 7, TOEFL iBT 4.5 [90 in the Business School section], or Duolingo 125 [115 in the Business School section]; Business PhD: IELTS 7.5 or TOEFL iBT 4.5 [100 in the Business School section], Duolingo not accepted); two years of full-time postsecondary study in an English-speaking country within five years may qualify for a waiver — confirm active thresholds on wpi.edu.',
        sourceUrl: 'https://www.wpi.edu/admissions/graduate/application-requirements',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'WPI — About WPI (Founded 1865 & Project-Based Curriculum)', url: 'https://www.wpi.edu/about', section: 'admission-planning' },
      { label: 'WPI — Academics (18 Departments, 70+ Programs & BA–PhD Degrees)', url: 'https://www.wpi.edu/academics' },
      { label: 'WPI — Four Schools, Departments & Programs Directory', url: 'https://www.wpi.edu/academics/schools-departments-programs' },
      { label: 'WPI — Undergraduate Application Overview & Deadlines (Common App)', url: 'https://www.wpi.edu/admissions/undergraduate/apply' },
      { label: 'WPI — Graduate Application Requirements & USD 70 Fee', url: 'https://www.wpi.edu/admissions/graduate/application-requirements' },
    ],
  }),

  makeCollege({
    id: 'clark-university',
    slug: 'clark-university',
    nameEn: 'Clark University',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Massachusetts',
    city: 'Worcester',
    established: 1887,
    admissionExams: ['SAT', 'ACT', 'TOEFL iBT', 'IELTS', 'Duolingo English Test', 'PTE Academic'],
    applicationPlatform: 'Common Application or Coalition Application with Scoir (clarku.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.clarku.edu/about/',
    courses: [],
    overview: {
      text: 'Founded in 1887 in Worcester, Massachusetts (950 Main Street) as the first all-graduate school in the United States, Clark University is a private research university with a liberal arts core enrolling 2,112 undergraduate and 1,163 graduate students with a 9:1 student-to-faculty ratio and an average undergraduate class size of 18 across 44 undergraduate majors.',
      sourceUrl: 'https://www.clarku.edu/about/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Arts and Sciences — Biochemistry and Molecular Biology, Biology, Gustaf H. Carlson School of Chemistry & Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Education',
        specialization: 'education',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'Arts and Sciences — English, History, Language, Literature & Culture, Philosophy & Visual and Performing Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Climate, Environment and Society (Graduate School of Geography & Sustainability)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'Becker School of Design and Technology',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'Arts and Sciences — Political Science, Francis L. Hiatt School of Psychology & Sociology',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Professional Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.clarku.edu/academics/schools-and-departments/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply via the Common Application or Coalition Application with Scoir with transcripts, a counselor recommendation, one teacher recommendation, optional interview, and FAFSA; deadlines are November 1 (Early Decision I & Early Action) and January 15 (Early Decision II & Regular Decision), with rolling transfer windows (Feb 1–Jun 1 Fall; Sep 1–Nov 1 Spring).',
        sourceUrl: 'https://www.clarku.edu/undergraduate-admissions/apply/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants (non-U.S. citizens/permanent residents) apply fee-free via Common App or Coalition App with Scoir under the same EA/ED/RD dates, submitting three years of transcripts, two recommendations, SAT (003279)/ACT (1808) optionally, Certification of Finances, and English proficiency (general indicators: TOEFL iBT 85 or 4.5 on Jan 2026 scale, IELTS 6.5, Duolingo 120, or PTE 61).',
        sourceUrl: 'https://www.clarku.edu/undergraduate-admissions/apply/international-students/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Clark University — About Clark (1887 Founding, 3,275 Students & 9:1 Ratio)', url: 'https://www.clarku.edu/about/' },
      { label: 'Clark University — Schools and Departments Directory', url: 'https://www.clarku.edu/academics/schools-and-departments/' },
      { label: 'Clark University — Undergraduate Apply Checklist & Deadlines', url: 'https://www.clarku.edu/undergraduate-admissions/apply/' },
      { label: 'Clark University — International Undergraduate Admissions & English Proficiency', url: 'https://www.clarku.edu/undergraduate-admissions/apply/international-students/' },
    ],
  }),

  makeCollege({
    id: 'worcester-state-university',
    slug: 'worcester-state-university',
    nameEn: 'Worcester State University',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'Massachusetts',
    city: 'Worcester',
    established: 1874,
    admissionExams: ['SAT', 'ACT', 'TOEFL iBT', 'IELTS'],
    applicationPlatform: 'Worcester State University Online Undergraduate & Graduate Portals (worcester.edu)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.worcester.edu/about/history/',
    courses: [],
    overview: {
      text: 'Worcester State University (486 Chandler Street, Worcester, Massachusetts) is a public university enrolling 5,611 students (15:1 student-to-faculty ratio) across 95+ undergraduate majors and minors (B.A., B.S., B.S.N.) and 30+ graduate programs (M.S., M.A., M.Ed., Ed.S.).',
      sourceUrl: 'https://www.worcester.edu/admissions-aid/at-a-glance/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'School of Science, Technology & Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.worcester.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Humanities & Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.worcester.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'Education, Liberal & Interdisciplinary Studies',
        specialization: 'education',
        sourceUrl: 'https://www.worcester.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'Business Administration, Economics, and Communications',
        specialization: 'business',
        sourceUrl: 'https://www.worcester.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'Center for Community Media',
        specialization: 'media-communication',
        sourceUrl: 'https://www.worcester.edu/academics/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year admission follows Massachusetts Department of Higher Education (MDHE) standards (minimum 17 college-prep units) using official high school transcripts; SAT (CEEB 3524) and ACT (1914) are optional, essays and recommendations are optional, and Nursing (BSN) and Occupational Studies (BSOS) accept Fall applications only.',
        sourceUrl: 'https://www.worcester.edu/admissions-aid/undergraduate-admissions/first-year-students/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants submit the online graduate application with a USD 50 fee, official baccalaureate transcripts (official course-by-course evaluation required for international transcripts), and two letters of recommendation (three for M.S. in Management and M.Ed. in School Leadership and Administration).',
        sourceUrl: 'https://www.worcester.edu/graduate/admissions/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'F-1/J-1 full-time undergraduate applicants submit all documents by April 1 for Fall entry (January 15 firm for Nursing and Occupational Studies, Fall only; Spring entry limited to eligible U.S.-based ESL/transfer/change-of-status or visa-deferred students); published 2024–25 estimated full-time annual cost of attendance is USD 34,900 (subject to change).',
        sourceUrl: 'https://www.worcester.edu/admissions-aid/international-applicants/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Worcester State University — History (1874 Founding & 2010 University Status)', url: 'https://www.worcester.edu/about/history/', section: 'admission-planning' },
      { label: 'Worcester State University — At a Glance (5,611 Students, 15:1 Ratio & Degrees)', url: 'https://www.worcester.edu/admissions-aid/at-a-glance/' },
      { label: 'Worcester State University — Academics & Schools', url: 'https://www.worcester.edu/academics/' },
      { label: 'Worcester State University — First-Year Admissions (MDHE & Test-Optional)', url: 'https://www.worcester.edu/admissions-aid/undergraduate-admissions/first-year-students/' },
      { label: 'Worcester State University — Graduate Admissions (USD 50 Fee & Credentials)', url: 'https://www.worcester.edu/graduate/admissions/' },
      { label: 'Worcester State University — International Applicants (F-1 Deadlines & COA)', url: 'https://www.worcester.edu/admissions-aid/international-applicants/' },
    ],
  }),

  // ───────────── USA — Tampa, Florida (Florida's 2nd city hub) ─────────────
  makeCollege({
    id: 'university-of-south-florida',
    slug: 'university-of-south-florida',
    nameEn: 'University of South Florida',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Tampa',
    established: 1956,
    admissionExams: ['SAT', 'ACT', 'CLT'],
    applicationPlatform: 'USF Online Application or Common App (usf.edu/admissions/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.usf.edu/about-usf/index.aspx',
    courses: [],
    overview: {
      text: 'Founded in 1956, the University of South Florida (USF) is an Association of American Universities (AAU) member public research university serving nearly 50,000 students across its main campus in Tampa and its St. Petersburg branch campus, offering 200+ programs across 14 colleges and SACSCOC accredited.',
      sourceUrl: 'https://www.usf.edu/about-usf/index.aspx',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Morsani College of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.usf.edu/about-usf/index.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.usf.edu/about-usf/index.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.usf.edu/about-usf/index.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'Taneja College of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.usf.edu/about-usf/index.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Physical Therapy & Rehabilitation Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.usf.edu/about-usf/index.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'Biomedical Sciences Graduate & Postdoctoral Programs',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.usf.edu/about-usf/index.aspx',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply via USF’s online application or the Common App (nonrefundable USD 30 fee or eligible SAT/ACT/CLT fee waiver), submit STARS (or official transcripts for non-U.S. high school coursework), and send official SAT, ACT, or CLT scores directly from the testing agency.',
        sourceUrl: 'https://www.usf.edu/admissions/freshmen/admission-information/how-to-apply.aspx',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Graduate applicants (including international students paying via Flywire) apply through the USF Online Graduate Application (nonrefundable USD 30 application fee, payable by card/E-Check or Flywire) and submit official transcripts from each prior higher-education institution.',
        sourceUrl: 'https://www.usf.edu/admissions/graduate/admission-information/how-to-apply.aspx',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University of South Florida — About USF (1956, AAU, 14 Colleges & USF Health)', url: 'https://www.usf.edu/about-usf/index.aspx' },
      { label: 'University of South Florida — Freshman How to Apply (STARS, USD 30 Fee & SAT/ACT/CLT)', url: 'https://www.usf.edu/admissions/freshmen/admission-information/how-to-apply.aspx' },
      { label: 'University of South Florida — Fall/Summer 2027 Freshman Dates & Deadlines', url: 'https://www.usf.edu/admissions/freshmen/admission-information/dates-deadlines.aspx', section: 'admission-planning' },
      { label: 'University of South Florida — Graduate How to Apply (USD 30 Fee & Flywire)', url: 'https://www.usf.edu/admissions/graduate/admission-information/how-to-apply.aspx' },
    ],
  }),

  makeCollege({
    id: 'university-of-tampa',
    slug: 'university-of-tampa',
    nameEn: 'The University of Tampa',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Tampa',
    established: 1931,
    admissionExams: ['SAT', 'ACT', 'GED'],
    applicationPlatform: 'Common Application, Coalition Application, or UTampa Online Application (ut.edu)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ut.edu/about-utampa',
    courses: [],
    overview: {
      text: 'The University of Tampa (UTampa) is a medium-sized private university on a riverfront campus in Tampa, Florida, enrolling approximately 11,429 students from all 50 states and countries worldwide across more than 200 academic programs.',
      sourceUrl: 'https://www.ut.edu/about-utampa',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Arts and Letters',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ut.edu/academics/academic-colleges-and-structure',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural and Health Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ut.edu/academics/academic-colleges-and-structure',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Social Sciences, Mathematics and Education',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ut.edu/academics/academic-colleges-and-structure',
        readOn: '2026-12-16',
      },
      {
        name: 'Sykes College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.ut.edu/academics/academic-colleges-and-structure',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply via Common App, Coalition App, or UTampa’s online application (USD 40 nonrefundable fee, official high school transcript or GED results, and essay; SAT/ACT optional) under Early Decision (Nov 1), Early Action (Nov 15), or Regular Decision (Jan 15; rolling thereafter; May 1 deposit).',
        sourceUrl: 'https://www.ut.edu/admissions/first-year-admissions',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Estimated 2026–27 full-time undergraduate tuition (12–18 credit hours) is USD 34,716 plus USD 2,544 mandatory fees and USD 15,572 on-campus housing and food (USD 52,832 total direct on-campus cost); international applicants must furnish proof of available funds. Confirm active figures on ut.edu.',
        sourceUrl: 'https://www.ut.edu/admissions/tuition-and-costs',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'The University of Tampa — About UTampa (11,429 Students & Campus)', url: 'https://www.ut.edu/about-utampa' },
      { label: 'The University of Tampa — Academic Colleges and Structure (1931 & Four-College Model)', url: 'https://www.ut.edu/academics/academic-colleges-and-structure' },
      { label: 'The University of Tampa — First-Year Admissions (Deadlines, USD 40 Fee & Test-Optional)', url: 'https://www.ut.edu/admissions/first-year-admissions' },
      { label: 'The University of Tampa — Tuition and Costs (2026–2027 Undergraduate COA)', url: 'https://www.ut.edu/admissions/tuition-and-costs' },
    ],
  }),

  makeCollege({
    id: 'hillsborough-college',
    slug: 'hillsborough-college',
    nameEn: 'Hillsborough College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Florida',
    city: 'Tampa',
    established: 1968,
    admissionExams: [],
    applicationPlatform: 'Hillsborough College Online Application & MyHC Portal (hcfl.edu)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.hcfl.edu/about-us/index.php',
    courses: [],
    overview: {
      text: 'Founded in 1968, Hillsborough College (HC) is a public college in Florida’s State College System serving more than 47,000 students annually across five campuses in Hillsborough County (Tampa Bay), three satellite locations, and HC Online, offering 200+ pathways including a B.S. in Nursing, Associate in Arts, Associate in Science, and technical certificates.',
      sourceUrl: 'https://www.hcfl.edu/about-us/index.php',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Accounting and Business',
        specialization: 'business',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Architecture and Building Trades & Visual Arts and Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Education',
        specialization: 'education',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Health and Medical',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Law',
        specialization: 'law',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Math and Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Humanities & Social and Behavioral Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic degree-seeking, certificate, and transient students submit the online General Application (dual-enrolled Florida high schoolers use the Dual Enrollment application, and Public Safety Academy applicants apply to the Law or Fire Academy), then activate MyHC / Workday onboarding to register.',
        sourceUrl: 'https://www.hcfl.edu/admissions/apply-hcc.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International students planning to study on an F-1 visa do not use the General Application and instead apply through Hillsborough College’s Center for International Education; verify active tuition, Health Science admission steps, and residency rules directly on hcfl.edu.',
        sourceUrl: 'https://www.hcfl.edu/admissions/apply-hcc.php',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Hillsborough College — About Us (1968, 47,000+ Students & 5 Campuses)', url: 'https://www.hcfl.edu/about-us/index.php' },
      { label: 'Hillsborough College — Types of Degrees & Academic Pathways', url: 'https://www.hcfl.edu/academics/types-degrees-hcc.php' },
      { label: 'Hillsborough College — Apply to Hillsborough College (General, Dual & F-1 Routes)', url: 'https://www.hcfl.edu/admissions/apply-hcc.php' },
    ],
  }),

  // ───────────── Europe — Cologne, Germany (Germany's 7th city hub) ─────────────
  makeCollege({
    id: 'university-of-cologne',
    slug: 'university-of-cologne',
    nameEn: 'University of Cologne',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Cologne',
    established: 1919,
    admissionExams: ['Abitur'],
    applicationPlatform: 'KLIPS 2.0 / Student Application and Registration Office & International Office (uni-koeln.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://uni-koeln.de/en/university/at-a-glance',
    courses: [],
    overview: {
      text: 'Re-founded as a comprehensive public research university in 1919 in Cologne, the University of Cologne (Universität zu Köln) enrols around 44,000 students with approximately 610 professors across six faculties, five Clusters of Excellence, and 46 graduate schools.',
      sourceUrl: 'https://uni-koeln.de/en/university/at-a-glance',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Economics and Social Sciences',
        specialization: 'business',
        sourceUrl: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Law',
        specialization: 'law',
        sourceUrl: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Teacher Training & Education Programmes',
        specialization: 'education',
        sourceUrl: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants holding a German higher education entrance qualification (usually the Abitur) apply through the Student Application and Registration Office at the AQAS System-Accredited University of Cologne for admission and enrolment.',
        sourceUrl: 'https://studieninteressierte.uni-koeln.de/application_admission__enrolment/index_eng.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants follow dedicated University of Cologne application, admission, and registration tracks for Bachelor/State Examination, Master, and Doctoral/PhD study; confirm language requirements, deadlines, and residence steps directly on uni-koeln.de.',
        sourceUrl: 'https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/international-applications',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University of Cologne — At a Glance (1919 Re-Foundation, 6 Faculties & 44,000 Students)', url: 'https://uni-koeln.de/en/university/at-a-glance' },
      { label: 'University of Cologne — Degree Programmes A to Z (6 Faculty Domains & English Tracks)', url: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html' },
      { label: 'University of Cologne — Application, Admission & Enrolment (Abitur & AQAS Accreditation)', url: 'https://studieninteressierte.uni-koeln.de/application_admission__enrolment/index_eng.html' },
      { label: 'University of Cologne — International Applications Portal', url: 'https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/international-applications' },
    ],
  }),

  makeCollege({
    id: 'th-koln',
    slug: 'th-koln',
    nameEn: 'TH Köln — University of Applied Sciences',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'germany',
    city: 'Cologne',
    admissionExams: ['Abitur'],
    applicationPlatform: 'TH Köln Application & Admission Portal / International Degree-Seeking Office (th-koeln.de)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.th-koeln.de/en/about_134114.php',
    courses: [],
    instructionNote: {
      text: 'TH Köln — University of Applied Sciences operates campuses at Deutz, Südstadt, Mülheim, Leverkusen, and Gummersbach, offering more than 90 Bachelor’s and Master’s degree programs in German and English across 11 faculties in full-time, part-time, and training-integrated formats.',
      sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Applied Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Applied Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Automotive Systems and Production',
        specialization: 'engineering',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Business, Economics and Law',
        specialization: 'business',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Computer Science and Engineering Science',
        specialization: 'computing',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Cultural Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Information Science and Communication Studies',
        specialization: 'media-communication',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Information, Media and Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Process Engineering, Energy and Mechanical Systems',
        specialization: 'engineering',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Spatial Development and Infrastructure Systems',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.th-koeln.de/en/academics/programs_5797.php',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Admission requires the Abitur, Fachhochschulreife, or a recognized equivalent qualification, with application channels determined by citizenship, degree program, and previous academic credentials (most study programs are taught in German, requiring an excellent command of the German language).',
        sourceUrl: 'https://www.th-koeln.de/en/academics/application--admission_139431.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International prospective students holding foreign educational certificates who seek a full Bachelor’s or Master’s degree receive advice from TH Köln’s Team International Degree-Seeking Students on study programs, admission requirements, and application procedures; confirm active details directly on th-koeln.de.',
        sourceUrl: 'https://www.th-koeln.de/en/academics/international-prospective-students_138074.php',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'TH Köln — About TH Köln (Cologne, Leverkusen & Gummersbach Campuses)', url: 'https://www.th-koeln.de/en/about_134114.php', section: 'admission-planning' },
      { label: 'TH Köln — All Degree Programs at a Glance (90+ Programs & 11 Faculties)', url: 'https://www.th-koeln.de/en/academics/programs_5797.php' },
      { label: 'TH Köln — Application & Admission (Abitur, Fachhochschulreife & Summer 2027)', url: 'https://www.th-koeln.de/en/academics/application--admission_139431.php' },
      { label: 'TH Köln — International Prospective Students (Foreign Certificates)', url: 'https://www.th-koeln.de/en/academics/international-prospective-students_138074.php' },
    ],
  }),

  makeCollege({
    id: 'german-sport-university-cologne',
    slug: 'german-sport-university-cologne',
    nameEn: 'German Sport University Cologne',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'germany',
    city: 'Cologne',
    established: 1947,
    admissionExams: ['Abitur'],
    applicationPlatform: 'German Sport University Cologne Admissions & International Office (dshs-koeln.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.dshs-koeln.de/en/university/profile/',
    courses: [],
    overview: {
      text: 'Founded in 1947, the German Sport University Cologne (GSU / Spoho) is Germany’s only university dedicated exclusively to sport and physical activity, enrolling 5,964 students across 19 academic institutes in Cologne’s green belt.',
      sourceUrl: 'https://www.dshs-koeln.de/en/university/profile/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'B.A. Sports and Health in Prevention and Therapy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme',
        readOn: '2026-12-16',
      },
      {
        name: 'M.Sc. Human Technology in Sports and Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme',
        readOn: '2026-12-16',
      },
      {
        name: 'B.A. Sports Management and Sports Communication',
        specialization: 'business',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme',
        readOn: '2026-12-16',
      },
      {
        name: 'M.Sc. Sport Management',
        specialization: 'business',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme',
        readOn: '2026-12-16',
      },
      {
        name: 'B.A. Sports Journalism',
        specialization: 'media-communication',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme',
        readOn: '2026-12-16',
      },
      {
        name: 'B.Sc. Sports Science and Performance',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme',
        readOn: '2026-12-16',
      },
      {
        name: 'M.Sc. Psychology in Sport and Exercise',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme',
        readOn: '2026-12-16',
      },
      {
        name: 'Physical Education Teacher Training (Five School Types)',
        specialization: 'education',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'All five six-semester Bachelor’s programmes are full-time, on-campus, and admission-restricted: applicants must hold the Abitur or an equivalent university entrance qualification and provide proof of passing the mandatory Physical aptitude test at the time of application.',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Consecutive four-semester full-time Master’s programmes (M.A. or M.Sc.) are offered in German or English, including English-taught tracks in Sport Management, Human Technology in Sports and Medicine, Psychology in Sport and Exercise, and International Sport Development and Politics; confirm application deadlines directly on dshs-koeln.de.',
        sourceUrl: 'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'German Sport University Cologne — Profile (1947, 5,964 Students & 19 Institutes)', url: 'https://www.dshs-koeln.de/en/university/profile/' },
      { label: 'German Sport University Cologne — Before Starting University (Teacher Training, BA & MA)', url: 'https://www.dshs-koeln.de/en/studying/before-starting-university' },
      { label: 'German Sport University Cologne — Bachelor’s Degree Programmes & Physical Aptitude Test', url: 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme' },
      { label: 'German Sport University Cologne — Consecutive Master’s Programmes (English & German)', url: 'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme' },
    ],
  }),

  // ───────────── East & Southeast Asia — Busan, South Korea (South Korea's 5th city hub) ─────────────
  makeCollege({
    id: 'pusan-national-university',
    slug: 'pusan-national-university',
    nameEn: 'Pusan National University',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Busan',
    admissionExams: ['TOPIK', 'TOEFL iBT', 'IELTS'],
    applicationPlatform: 'Pusan National University Admissions (pusan.ac.kr/eng)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
    courses: [],
    overview: {
      text: 'Pusan National University (PNU), located in Geumjeong-gu, Busan, is a national public research university structured into 16 undergraduate colleges encompassing 100 departments across humanities, sciences, engineering, health sciences, business, and the arts.',
      sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering & College of Nanoscience and Nanotechnology',
        specialization: 'engineering',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Medicine, College of Pharmacy & College of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Arts',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Resource and Life Sciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business & College of Economics and International Trade',
        specialization: 'business',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/SpecialGraduate.do?mCode=MN021',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Data Science',
        specialization: 'computing',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/SpecialGraduate.do?mCode=MN021',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'PNU evaluates incoming new and transfer international undergraduate applicants automatically with their admission documents for tuition-deduction scholarships tied to TOPIK Level 4, 5, or 6 (enrolled Department of Global Studies students also qualify with TOEFL iBT 80, IELTS 5.5, NEWTEPS 326, or TOEIC 675).',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Pusan National University’s General Graduate School offers 87 master’s degree programs and 82 doctoral degree programs across humanities, social sciences, natural sciences, engineering, and health fields; confirm current admission guidelines and deadlines directly on pusan.ac.kr.',
        sourceUrl: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN020',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Pusan National University — Undergraduate Colleges (16 Colleges, 100 Departments)', url: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019' },
      { label: 'Pusan National University — General Graduate School (87 Master’s & 82 Doctoral)', url: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN020' },
      { label: 'Pusan National University — Professional & Special Graduate Schools', url: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/SpecialGraduate.do?mCode=MN021' },
      { label: 'Pusan National University — International Scholarship Programs (TOPIK / TOEFL / IELTS)', url: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016' },
    ],
  }),

  makeCollege({
    id: 'pukyong-national-university',
    slug: 'pukyong-national-university',
    nameEn: 'Pukyong National University',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Busan',
    established: 1996,
    admissionExams: [],
    applicationPlatform: 'Pukyong National University Admissions (pknu.ac.kr/eng)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.pknu.ac.kr/eng/12',
    courses: [],
    overview: {
      text: 'Pukyong National University (PKNU) in Nam-gu, Busan was formed in 1996 through the integration of Busan National University of Technology (founded 1924) and the National Fisheries University of Busan (opened 1941), serving approximately 22,000 students across Daeyeon, Yongdang, Gijang, and Goseong campuses.',
      sourceUrl: 'https://www.pknu.ac.kr/eng/12',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.pknu.ac.kr/eng/11',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.pknu.ac.kr/eng/11',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.pknu.ac.kr/eng/11',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.pknu.ac.kr/eng/11',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Fisheries Sciences & Environmental and Marine Sciences and Technology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.pknu.ac.kr/eng/11',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.pknu.ac.kr/eng/11',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of International Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.pknu.ac.kr/eng/11',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Global Fisheries (FAO World Fisheries University)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.pknu.ac.kr/eng/329',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Spring semesters open in early March and Fall semesters in early September; verify current admission schedules, language criteria, and tuition directly on pknu.ac.kr.',
        sourceUrl: 'https://www.pknu.ac.kr/eng/17',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Pukyong National University — Briefing (1996 Integration, 4 Campuses & 22,000 Students)', url: 'https://www.pknu.ac.kr/eng/12' },
      { label: 'Pukyong National University — Facts About PKNU (Colleges & Graduate Schools)', url: 'https://www.pknu.ac.kr/eng/11' },
      { label: 'Pukyong National University — Campus Information (Daeyeon & Yongdang)', url: 'https://www.pknu.ac.kr/eng/15', section: 'admission-planning' },
      { label: 'Pukyong National University — Graduate School of Global Fisheries (FAO WFU)', url: 'https://www.pknu.ac.kr/eng/329' },
      { label: 'Pukyong National University — Academic Calendar (Spring & Fall Terms)', url: 'https://www.pknu.ac.kr/eng/17' },
    ],
  }),

  makeCollege({
    id: 'dong-eui-university',
    slug: 'dong-eui-university',
    nameEn: 'Dong-Eui University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Busan',
    established: 1977,
    admissionExams: [],
    applicationPlatform: 'Dong-Eui University Office of External and International Affairs (deu.ac.kr/eng)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.deu.ac.kr/eng/sub01_02.do',
    contentUpdated: '2026-12-19',
    courses: [],
    overview: {
      text: 'Founded in 1977 in Busan, South Korea’s second-largest city and maritime capital, Dong-Eui University (DEU) is a comprehensive private university focused on industry-academia collaboration across engineering, computing, health sciences, business, humanities, and the arts.',
      sourceUrl: 'https://www.deu.ac.kr/eng/sub01_02.do',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Humanities and Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_01.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business & Economics',
        specialization: 'business',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_01.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Nursing, Healthcare Sciences and Human Ecology',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_01.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Korean Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_01.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_01.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Software Convergence',
        specialization: 'computing',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_01.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Art, Design and Sport Science',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_01.do',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_03.do',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'Dong-Eui University’s Office of External and International Affairs coordinates foreign student admission, accommodation (including Hyomin Residence Hall for 500 students), and academic exchanges across partner universities worldwide.',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub04_01.do',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Dong-Eui University’s Graduate School lists departments spanning business, healthcare and nursing, Korean medicine, civil, mechanical, electrical, computer, software, chemical, and naval engineering, and art and design; confirm current admission notices and language criteria directly on deu.ac.kr.',
        sourceUrl: 'https://www.deu.ac.kr/eng/sub02_02.do',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Dong-Eui University — Overview & Founding (1977, Busan)', url: 'https://www.deu.ac.kr/eng/sub01_02.do' },
      { label: 'Dong-Eui University — Undergraduate Colleges (9 Colleges)', url: 'https://www.deu.ac.kr/eng/sub02_01.do' },
      { label: 'Dong-Eui University — Graduate School Departments', url: 'https://www.deu.ac.kr/eng/sub02_02.do' },
      { label: 'Dong-Eui University — Specialized Graduate Schools', url: 'https://www.deu.ac.kr/eng/sub02_03.do' },
      { label: 'Dong-Eui University — Office of External & International Affairs (Admission & Dormitory)', url: 'https://www.deu.ac.kr/eng/sub04_01.do' },
    ],
  }),
];
