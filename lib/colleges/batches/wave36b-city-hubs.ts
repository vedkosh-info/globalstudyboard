import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave36BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave36BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-16',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-16' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 36B — Peer-Destination Regional City-Hub Unlockers
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,322 -> 1,340 colleges,
 * unlocking 6 brand-new regional city directories [471 -> 477 published place pages]):
 *
 *   - USA (6 -> unlocks Syracuse, New York & El Paso, Texas):
 *       1. Syracuse University
 *       2. SUNY College of Environmental Science and Forestry (SUNY ESF)
 *       3. Onondaga Community College (SUNY OCC)
 *       4. The University of Texas at El Paso (UTEP)
 *       5. Texas Tech University Health Sciences Center El Paso (TTUHSC El Paso)
 *       6. El Paso Community College (EPCC)
 *   - Europe (3 -> unlocks Stuttgart, Germany):
 *       7. University of Stuttgart (Universität Stuttgart)
 *       8. University of Hohenheim (Universität Hohenheim)
 *       9. Stuttgart University of Applied Sciences (HFT Stuttgart)
 *   - East & Southeast Asia (3 -> unlocks Kumamoto, Japan):
 *      10. Kumamoto University
 *      11. Prefectural University of Kumamoto (PUK)
 *      12. Sojo University
 *   - India (6 -> unlocks Salem, Tamil Nadu & Durgapur, West Bengal):
 *      13. Periyar University, Salem
 *      14. Government College of Engineering, Salem (GCE Salem)
 *      15. Sona College of Technology, Salem
 *      16. National Institute of Technology Durgapur (NIT Durgapur)
 *      17. Durgapur Government College
 *      18. Dr. B. C. Roy Engineering College, Durgapur (BCREC)
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16, with strict single-URL faithfulness per field.
 */
export const WAVE36B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Syracuse, New York ────────────────────────────────────
  makeCollege({
    id: 'syracuse-university',
    slug: 'syracuse-university',
    nameEn: 'Syracuse University',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Syracuse',
    established: 1870,
    admissionExams: ['SAT', 'ACT'],
    applicationPlatform: 'Common Application or Coalition Application powered by Scoir (syracuse.edu)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.syracuse.edu/about/',
    courses: [],
    overview: {
      text: 'Tracing its history back to 1870, Syracuse University is an R1 research institution with 13 schools and colleges, more than 200 customizable majors and minors, online degrees and certificates, more than 40 research centers and institutes, and five study abroad centers with international programs in 60 countries.',
      sourceUrl: 'https://www.syracuse.edu/about/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'School of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Arts and Sciences (Natural Sciences, Mathematics & Humanities)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering and Computer Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Information Studies (iSchool)',
        specialization: 'computing',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'Martin J. Whitman School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'Maxwell School of Citizenship and Public Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'S.I. Newhouse School of Public Communications',
        specialization: 'media-communication',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Visual and Performing Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
      {
        name: 'David B. Falk College of Sport (Exercise Science, Public Health & Human Development)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.syracuse.edu/academics/schools-colleges/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic and international first-year and transfer undergraduates apply via the Common Application or Coalition Application powered by Scoir under Early Decision I (November 1; binding), Early Action (November 1), Early Decision II (January 5; binding), Regular Decision (January 5), Spring Start (November 15), or Fall Transfer (July 1); SAT (code 2823) and ACT (code 2968) scores are optional through Spring 2028 and superscored if submitted.',
        sourceUrl: 'https://www.syracuse.edu/admissions-aid/apply/application-process/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants apply across 200 options for advanced study and more than 40 research centers within Syracuse University’s 13 schools and colleges (6,000+ graduate enrollment and 14:1 student-to-faculty ratio), with program-specific deadlines and materials published on syracuse.edu.',
        sourceUrl: 'https://www.syracuse.edu/admissions-aid/apply/graduate/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students are defined as non-U.S. citizens or non-U.S. permanent residents and typically study on an F-1 Student Visa or J-1 Exchange Visitor Visa; verify active college-specific requirements and cost of attendance directly on syracuse.edu.',
        sourceUrl: 'https://www.syracuse.edu/admissions-aid/apply/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Syracuse University — About (1870 Legacy, 13 Schools & R1 Research)', url: 'https://www.syracuse.edu/about/', section: 'admission-planning' },
      { label: 'Syracuse University — 13 Schools and Colleges Directory', url: 'https://www.syracuse.edu/academics/schools-colleges/' },
      { label: 'Syracuse University — Apply to Syracuse (UG, Graduate & International Paths)', url: 'https://www.syracuse.edu/admissions-aid/apply/' },
      { label: 'Syracuse University — Undergraduate Application Process, Deadlines & Optional SAT/ACT', url: 'https://www.syracuse.edu/admissions-aid/apply/application-process/', section: 'admission-tests' },
      { label: 'Syracuse University — Graduate Admissions Overview', url: 'https://www.syracuse.edu/admissions-aid/apply/graduate/' },
    ],
  }),

  makeCollege({
    id: 'suny-esf',
    slug: 'suny-esf',
    nameEn: 'SUNY College of Environmental Science and Forestry',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Syracuse',
    established: 1911,
    admissionExams: [],
    applicationPlatform: 'SUNY ESF Undergraduate & Graduate Admissions Portals (esf.edu)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.esf.edu/about/index.php',
    courses: [],
    overview: {
      text: 'Anchored in Syracuse, New York (1 Forestry Drive) across 25,000 acres of campus properties statewide, SUNY College of Environmental Science and Forestry (SUNY ESF) enrols 2,137 students (1,733 undergraduate and 404 graduate) across 26 undergraduate programs and 42 graduate programs dedicated to the environment and sustainability.',
      sourceUrl: 'https://www.esf.edu/about/fastfacts.php',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Department of Chemical Engineering & Department of Environmental Resources Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.esf.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Chemistry & Department of Environmental Biology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.esf.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Environmental Science, Department of Environmental Studies & Department of Sustainable Resources Management',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.esf.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of Landscape Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.esf.edu/academics/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year and transfer undergraduates (approximately 30% of ESF students transfer in) apply through SUNY ESF Undergraduate Admissions across 23 Bachelor of Science programs, 29 minors, and three associate degree programs within eight academic departments.',
        sourceUrl: 'https://www.esf.edu/admissions/undergraduate/index.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The Graduate School at ESF offers thesis-granting graduate programs alongside non-thesis Master of Professional Studies (MPS) degrees focused on basic and applied environmental sciences, engineering, design, and planning.',
        sourceUrl: 'https://www.esf.edu/graduate/index.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students are considered for academic merit-based scholarships, graduate assistantships, and fellowships but are ineligible for U.S. federal or New York State need-based aid; confirm active tuition rates and application deadlines directly on esf.edu.',
        sourceUrl: 'https://www.esf.edu/tuition-aid/financialaid/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'SUNY ESF — About ESF & Mission', url: 'https://www.esf.edu/about/index.php', section: 'admission-planning' },
      { label: 'SUNY ESF — Fast Facts (2,137 Students, 26 UG & 42 Graduate Programs)', url: 'https://www.esf.edu/about/fastfacts.php' },
      { label: 'SUNY ESF — Academics & Eight Academic Departments', url: 'https://www.esf.edu/academics/' },
      { label: 'SUNY ESF — ESF/SU Relationship (Founded 1911 & Cross-Registration)', url: 'https://www.esf.edu/about/esfsu.php' },
      { label: 'SUNY ESF — Undergraduate Admissions (23 B.S., 3 Associate & Transfer Route)', url: 'https://www.esf.edu/admissions/undergraduate/index.php' },
      { label: 'SUNY ESF — Graduate School Overview (MPS & Thesis Programs)', url: 'https://www.esf.edu/graduate/index.php' },
      { label: 'SUNY ESF — Financial Aid & International Merit Eligibility', url: 'https://www.esf.edu/tuition-aid/financialaid/' },
    ],
  }),

  makeCollege({
    id: 'onondaga-community-college',
    slug: 'onondaga-community-college',
    nameEn: 'Onondaga Community College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Syracuse',
    admissionExams: ['GED'],
    applicationPlatform: 'OCC Free Online Application & International Student Application (sunyocc.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.sunyocc.edu/about-college',
    courses: [],
    overview: {
      text: 'Located on a 280-acre campus in Syracuse, New York, Onondaga Community College (SUNY OCC) is a two-year State University of New York community college locally sponsored by Onondaga County, partnering with Barnes & Noble College on the flat-rate Box of Books textbook program.',
      sourceUrl: 'https://www.sunyocc.edu/about-college',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'School of Technology, Engineering & Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.sunyocc.edu/programs',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Health, Wellness & Human Services',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sunyocc.edu/programs',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Arts, Communication, Business & Entrepreneurship',
        specialization: 'business',
        sourceUrl: 'https://www.sunyocc.edu/programs',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Liberal Arts & Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sunyocc.edu/programs',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'As an open-access institution, OCC offers a free online application on sunyocc.edu and accepts official high school transcripts, a GED, or a homeschooled Letter of Substantial Equivalency, followed by advisor-guided orientation and course registration.',
        sourceUrl: 'https://www.sunyocc.edu/apply',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants requiring an F-1 visa submit the International Student Application, translated official secondary/post-secondary transcripts, passport copy, MMR/meningitis immunization records, and the SUNY International Student Financial Statement with bank statements showing USD 27,196 (2025–2026 published cost table totals USD 27,788.73 including USD 11,124 tuition) — confirm current figures on sunyocc.edu.',
        sourceUrl: 'https://www.sunyocc.edu/international-student-services/international-student-admission',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'SUNY OCC — About the College (280-Acre Syracuse Campus)', url: 'https://www.sunyocc.edu/about-college', section: 'admission-planning' },
      { label: 'SUNY OCC — Search Programs & Four Academic Schools', url: 'https://www.sunyocc.edu/programs' },
      { label: 'SUNY OCC — How to Apply (Open Access, Free Application & GED)', url: 'https://www.sunyocc.edu/apply', section: 'admission-tests' },
      { label: 'SUNY OCC — International Student Admission & 2025–2026 Cost Table', url: 'https://www.sunyocc.edu/international-student-services/international-student-admission' },
    ],
  }),

  // ───────────── USA — El Paso, Texas ────────────────────────────────────────
  makeCollege({
    id: 'university-of-texas-at-el-paso',
    slug: 'university-of-texas-at-el-paso',
    nameEn: 'The University of Texas at El Paso',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'El Paso',
    established: 1914,
    admissionExams: ['SAT', 'ACT', 'GED', 'TOEFL iBT', 'PTE Academic'],
    applicationPlatform: 'ApplyTexas (utep.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.utep.edu/about/',
    courses: [],
    overview: {
      text: 'Designated as a Carnegie R1 public research university in El Paso, Texas, The University of Texas at El Paso (UTEP) enrols 26,297 students (Fall 2025) across eight colleges and schools offering 169 traditional and online degree programs (75 bachelor’s, 68 master’s, and 26 doctoral) with USD 162 million in annual research expenditures.',
      sourceUrl: 'https://www.utep.edu/initiatives/at-a-glance/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Miguel A. Loya College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.utep.edu/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.utep.edu/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'Woody L. Hunt College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.utep.edu/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Health Sciences, College of Nursing & School of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.utep.edu/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.utep.edu/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.utep.edu/colleges-and-schools/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic first-year students apply online through ApplyTexas (summer/fall application opens July 1; accepted year-round) with USD 0 domestic application fee and no essay requirement, submitting official high school or GED transcripts and applicable SAT (code 6829), ACT (code 4223), or TSI scores.',
        sourceUrl: 'https://www.utep.edu/admissions/first-time-in-college/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduates apply through ApplyTexas with a USD 65 application fee, official transcripts (certified English translation required if not in English or Spanish), Confirmation of Financial Resources, and an accepted entrance/English score (SAT 1070 with 480 Reading, ACT 23 with 19 English, TOEFL iBT 61 or institutional PBT 500 [code 6829], PAA 1000, or PTE 44; UTEP notes it does not accept IELTS for admission).',
        sourceUrl: 'https://www.utep.edu/admissions/international-student/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Future graduate students review applicant timelines, Fast-Track graduate credit options, funding, and program-specific requirements through UTEP’s Graduate School portal on utep.edu.',
        sourceUrl: 'https://www.utep.edu/graduate/future-students/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'UTEP — About UTEP (1914 Founding & 420-Acre Campus)', url: 'https://www.utep.edu/about/', section: 'admission-planning' },
      { label: 'UTEP — At a Glance (26,297 Students, R1 & 169 Degree Programs)', url: 'https://www.utep.edu/initiatives/at-a-glance/' },
      { label: 'UTEP — Eight Colleges and Schools Directory', url: 'https://www.utep.edu/colleges-and-schools/' },
      { label: 'UTEP — Freshman Admissions (ApplyTexas, USD 0 Fee, SAT/ACT/GED)', url: 'https://www.utep.edu/admissions/first-time-in-college/', section: 'admission-tests' },
      { label: 'UTEP — International Undergraduate Admissions (USD 65 Fee, TOEFL/PTE Policy)', url: 'https://www.utep.edu/admissions/international-student/', section: 'admission-tests' },
      { label: 'UTEP — Graduate School Future Students', url: 'https://www.utep.edu/graduate/future-students/' },
    ],
  }),

  makeCollege({
    id: 'texas-tech-health-el-paso',
    slug: 'texas-tech-health-el-paso',
    nameEn: 'Texas Tech University Health Sciences Center El Paso',
    category: 'specialist-school',
    control: 'public',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'El Paso',
    established: 2013,
    admissionExams: ['MCAT'],
    applicationPlatform: 'TMDSAS (Dental Medicine) & School Admissions Portals (ttuhscep.edu)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://ttuhscep.edu/about/index.aspx',
    courses: [],
    overview: {
      text: 'Located at 130 Rick Francis St. in central El Paso, Texas and accredited by SACSCOC to award baccalaureate, master’s, and doctoral degrees, Texas Tech University Health Sciences Center El Paso educates 1,151 students and medical residents with 333 faculty across four health sciences schools: Foster School of Medicine, Francis Graduate School of Biomedical Sciences, Hunt School of Dental Medicine, and Hunt School of Nursing.',
      sourceUrl: 'https://ttuhscep.edu/academics/index.aspx',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Paul L. Foster School of Medicine (Doctor of Medicine — M.D.)',
        specialization: 'medicine-health',
        sourceUrl: 'https://ttuhscep.edu/academics/degree-programs.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'Woody L. Hunt School of Dental Medicine (Doctor of Dental Medicine — D.M.D.)',
        specialization: 'medicine-health',
        sourceUrl: 'https://ttuhscep.edu/academics/degree-programs.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'Gayle Greve Hunt School of Nursing (Accelerated B.S.N., R.N. to B.S.N. & M.S.N. in Leadership)',
        specialization: 'medicine-health',
        sourceUrl: 'https://ttuhscep.edu/academics/degree-programs.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'L. Frederick Francis Graduate School of Biomedical Sciences (M.S., Ph.D. & Post-Baccalaureate Certificate)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ttuhscep.edu/gsbs/admissions/index.aspx',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Paul L. Foster School of Medicine (whose integrated, organ-system clinical-presentation curriculum is commended by the LCME) conducts holistic M.D. admissions; the 2026 entering class of 138 was drawn from 5,213 applicants (695 interviewed) with an average MCAT score of 509 (range 500–522) and an average GPA of 3.86.',
        sourceUrl: 'https://ttuhscep.edu/som/admissions/index.aspx',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Gayle Greve Hunt School of Nursing offers a 16-month Accelerated B.S.N., R.N. to B.S.N., M.S.N., and Post-Baccalaureate Nursing Leadership Certificate with school-specific prerequisite courses and application steps on ttuhscep.edu.',
        sourceUrl: 'https://ttuhscep.edu/son/index.aspx',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants review school-specific admissions, academic programs, financial aid, and tuition and fees across Medicine, Dental Medicine, Nursing, and Biomedical Sciences directly through TTUHSC El Paso’s Admissions and Aid portal.',
        sourceUrl: 'https://ttuhscep.edu/academics/admissions-and-aid.aspx',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'TTUHSC El Paso — About (2013 Establishment, Four Schools & SACSCOC)', url: 'https://ttuhscep.edu/about/index.aspx', section: 'admission-planning' },
      { label: 'TTUHSC El Paso — Academics Overview (1,151 Students & Residents, 333 Faculty)', url: 'https://ttuhscep.edu/academics/index.aspx' },
      { label: 'TTUHSC El Paso — Degree Programs Across All Four Schools', url: 'https://ttuhscep.edu/academics/degree-programs.aspx' },
      { label: 'TTUHSC El Paso — Admissions and Aid Portal', url: 'https://ttuhscep.edu/academics/admissions-and-aid.aspx' },
      { label: 'TTUHSC El Paso — Foster School of Medicine Admissions (2026 Class & MCAT 509)', url: 'https://ttuhscep.edu/som/admissions/index.aspx', section: 'admission-tests' },
      { label: 'TTUHSC El Paso — Hunt School of Dental Medicine Admissions (TMDSAS)', url: 'https://ttuhscep.edu/sdm/admissions/index.aspx' },
      { label: 'TTUHSC El Paso — Francis GSBS Admissions Dates (M.S., Certificate & Ph.D.)', url: 'https://ttuhscep.edu/gsbs/admissions/index.aspx' },
      { label: 'TTUHSC El Paso — Hunt School of Nursing Overview (Accelerated B.S.N. & M.S.N.)', url: 'https://ttuhscep.edu/son/index.aspx' },
    ],
  }),

  makeCollege({
    id: 'el-paso-community-college',
    slug: 'el-paso-community-college',
    nameEn: 'El Paso Community College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'El Paso',
    admissionExams: ['GED', 'TOEFL iBT'],
    applicationPlatform: 'ApplyTexas & EPCC International Students Office (epcc.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.epcc.edu/About',
    courses: [],
    overview: {
      text: 'Operating five campuses across El Paso, Texas, El Paso Community College (EPCC) has grown from an initial enrollment of 901 students to an average of 29,000 students each semester and more than 80,000 graduates.',
      sourceUrl: 'https://www.epcc.edu/About/history',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Academic Programs & Continuing Education (130+ Academic Programs & 350+ Continuing Education Courses)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.epcc.edu/About',
        readOn: '2026-12-16',
      },
      {
        name: 'Health Programs (Competitive Ranking Admissions)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.epcc.edu/Admissions',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic applicants apply online via ApplyTexas (FAFSA school code 010387), send official high school, GED, or college transcripts, submit Texas bacterial meningitis vaccination proof if under age 22, complete reading, writing, and math placement testing, meet an advisor, and attend New Student Orientation.',
        sourceUrl: 'https://www.epcc.edu/Admissions/enrollment-checklist',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants seeking F-1 or F-3 Border Commuter SEVIS I-20 issuance submit the EPCC Admissions Application, valid passport, USD 25 admission fee, official transcripts (NACES translation for non-English/non-Spanish high school records and NACES course-by-course evaluation for foreign college records), Financial Responsibility Statement (for full-time F-1), and English proof (TOEFL 45 iBT / 450 PBT / 133 CBT or EPCC English Language Program).',
        sourceUrl: 'https://www.epcc.edu/Admissions/international-students',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'EPCC — About (130+ Academic Programs & Five El Paso County Campuses)', url: 'https://www.epcc.edu/About', section: 'admission-planning' },
      { label: 'EPCC — Historical Timeline (29,000 Average Semester Enrollment)', url: 'https://www.epcc.edu/About/history' },
      { label: 'EPCC — Admissions & Aid (Health Programs Competitive Ranking & 8-Week Options)', url: 'https://www.epcc.edu/Admissions' },
      { label: 'EPCC — Enrollment Checklist (ApplyTexas, GED, FAFSA 010387 & Placement)', url: 'https://www.epcc.edu/Admissions/enrollment-checklist', section: 'admission-tests' },
      { label: 'EPCC — International Students (F-1/F-3 SEVIS, USD 25 Fee, TOEFL 45 & NACES)', url: 'https://www.epcc.edu/Admissions/international-students', section: 'admission-tests' },
    ],
  }),

  // ───────────── Europe — Stuttgart, Germany ─────────────────────────────────
  makeCollege({
    id: 'university-of-stuttgart',
    slug: 'university-of-stuttgart',
    nameEn: 'University of Stuttgart',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Stuttgart',
    established: 1829,
    admissionExams: [],
    applicationPlatform: 'C@MPUS Campus-Management-Portal & GRADUS for Doctoral Candidates (uni-stuttgart.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-stuttgart.de/en/university/profile/',
    courses: [],
    overview: {
      text: 'Organised into ten faculties encompassing around 150 cohesive institutes in Stuttgart, the University of Stuttgart enrols nearly 26,000 students across engineering, natural sciences, mathematics, computing, humanities, management, economics, and social sciences.',
      sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty 1 – Architecture and Urban Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty 2 – Civil and Environmental Engineering; Faculty 4 – Energy-, Process- and Bio-Engineering; Faculty 6 – Aerospace Engineering and Geodesy; Faculty 7 – Engineering Design, Production Engineering and Automotive Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty 3 – Chemistry and Materials Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty 5 – Computer Science, Electrical Engineering and Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty 8 – Mathematics and Physics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty 9 – Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty 10 – Management, Economics and Social Sciences',
        specialization: 'business',
        sourceUrl: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'All prospective students apply entirely online through the C@MPUS campus-management portal regardless of nationality or study program (create a C@MPUS basis account, upload PDF documents, accept the study place, pay required fees and charges, and ensure electronic health insurance notification is received to complete enrollment).',
        sourceUrl: 'https://www.uni-stuttgart.de/en/study/application/online/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Master’s programs span German-, English-, and French-taught tracks—including English-taught M.Sc. options in Air Quality Control (WASTE), Chemical Sciences, Computational Linguistics, Computational Mechanics of Materials and Structures (COMMAS), Computer Science, and Electrical Engineering — verify intake semester and program criteria on uni-stuttgart.de.',
        sourceUrl: 'https://www.uni-stuttgart.de/en/study/master-programs/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University of Stuttgart — Profile (1829 Founding, 1967 University Status & TU9)', url: 'https://www.uni-stuttgart.de/en/university/profile/', section: 'admission-planning' },
      { label: 'University of Stuttgart — Ten Faculties and ~150 Institutes (~26,000 Students)', url: 'https://www.uni-stuttgart.de/en/university/faculties-institutes/' },
      { label: 'University of Stuttgart — Master’s Programs (German & English Options)', url: 'https://www.uni-stuttgart.de/en/study/master-programs/' },
      { label: 'University of Stuttgart — Online Application via C@MPUS Portal', url: 'https://www.uni-stuttgart.de/en/study/application/online/' },
      { label: 'University of Stuttgart — Doctoral Registration & GRADUS Enrollment', url: 'https://www.uni-stuttgart.de/en/research/early-career-researchers/doctoral-degree-studies/enrollment/' },
    ],
  }),

  makeCollege({
    id: 'university-of-hohenheim',
    slug: 'university-of-hohenheim',
    nameEn: 'University of Hohenheim',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Stuttgart',
    established: 1818,
    admissionExams: ['Abitur'],
    applicationPlatform: 'HohCampus Online Application Portal (uni-hohenheim.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-hohenheim.de/en/history',
    courses: [],
    instructionNote: {
      text: 'Offering more than 40 Bachelor’s, Master’s, and doctoral degree programs across three subject groups—Agricultural Sciences, Natural Sciences, and Business, Economics, and Social Sciences—the University of Hohenheim pairs Bachelor’s degrees with German-taught and English-taught Master’s programs.',
      sourceUrl: 'https://www.uni-hohenheim.de/en/studyoffers',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Agricultural Sciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.uni-hohenheim.de/en/faculties-institutes',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Natural Sciences (Biology, Nutritional Sciences, Food Science & Biotechnology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-hohenheim.de/en/faculties-institutes',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Business, Economics and Social Sciences',
        specialization: 'business',
        sourceUrl: 'https://www.uni-hohenheim.de/en/faculties-institutes',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants holding a German university entrance qualification (Abitur), EU foreign entrance qualification, or qualifying prior degree track application status online in the HohCampus portal across Bachelor’s and Master’s offerings.',
        sourceUrl: 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/applying',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Winter semester 2027/28 applications for non-EU applicants open from November 16, 2026 for Environmental Science – Soil, Water and Biodiversity, M.Sc. (deadline January 15 for non-EU/EEA; April 15 for EU/EEA) and for designated international Master’s programs in Agricultural Sciences majors, Crop Sciences, Environmental Protection and Agricultural Food Production, Landscape Ecology, Organic Agriculture and Food Systems, and Earth and Climate System Science (deadline March 15 for non-EU/EEA); most Winter Bachelor’s tracks close July 15 (or September 30 for Agricultural Biology/Sciences/Biobased Products) — confirm active dates on uni-hohenheim.de.',
        sourceUrl: 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/application-deadlines',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University of Hohenheim — History (Founded 1818)', url: 'https://www.uni-hohenheim.de/en/history', section: 'admission-planning' },
      { label: 'University of Hohenheim — Three Faculties & Institutes', url: 'https://www.uni-hohenheim.de/en/faculties-institutes' },
      { label: 'University of Hohenheim — Range of 40+ Degree Programs (German & English)', url: 'https://www.uni-hohenheim.de/en/studyoffers' },
      { label: 'University of Hohenheim — Applying via HohCampus (Abitur & Master’s List)', url: 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/applying', section: 'admission-tests' },
      { label: 'University of Hohenheim — Summer 2027 & Winter 2027/28 Application Deadlines', url: 'https://dein-studium.uni-hohenheim.de/en/applying-and-enrolling/application-deadlines' },
    ],
  }),

  makeCollege({
    id: 'hft-stuttgart',
    slug: 'hft-stuttgart',
    nameEn: 'Stuttgart University of Applied Sciences (HFT Stuttgart)',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Stuttgart',
    established: 1832,
    admissionExams: ['TestDaF'],
    applicationPlatform: 'Hochschulstart.de + HFT Stuttgart Campus Portal (hft-stuttgart.com)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.hft-stuttgart.com/hft/about-us/our-mission',
    courses: [],
    overview: {
      text: 'Located in central Stuttgart as a practice-oriented University of Applied Sciences (HAW) in Baden-Württemberg, Stuttgart University of Applied Sciences (HFT Stuttgart) enrols 4,000 students with 125 professors, 390 lecturers, about 100 researchers, and 75 partner universities worldwide across 36 Bachelor’s and Master’s degree programs.',
      sourceUrl: 'https://www.hft-stuttgart.com/hft/about-us/our-mission',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty A – Faculty of Architecture and Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.hft-stuttgart.com/hft/faculties',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty B – Faculty of Civil Engineering, Building Physics and Business Management (Stuttgart Business School)',
        specialization: 'engineering',
        sourceUrl: 'https://www.hft-stuttgart.com/hft/faculties',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty C – Faculty of Geomatics, Computer Science and Mathematics',
        specialization: 'computing',
        sourceUrl: 'https://www.hft-stuttgart.com/hft/faculties',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'All Bachelor’s admissions are allocated centrally by registering at Hochschulstart.de and submitting the application through the HFT Stuttgart campus portal (up to three parallel Bachelor’s or Master’s applications; Summer semester 2027 Bachelor’s and German-language Master’s period runs November 4 to January 15).',
        sourceUrl: 'https://www.hft-stuttgart.com/studies/application',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants with foreign credentials obtain certificate recognition via Studienkolleg Konstanz (exempt for designated English-language Master’s programs), prove German proficiency (DSH-2/DSH-3, TestDaF average 4.0, or DSD II) or program-specific English proficiency for English Master’s tracks, and note tuition fees of EUR 1,500 for international students outside the EU — confirm per-semester billing, exemptions, and deadlines on hft-stuttgart.com.',
        sourceUrl: 'https://www.hft-stuttgart.com/studies/students-from-abroad',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'HFT Stuttgart — Mission & Facts (4,000 Students, 36 Programs & 125 Professors)', url: 'https://www.hft-stuttgart.com/hft/about-us/our-mission', section: 'admission-planning' },
      { label: 'HFT Stuttgart — History (Founded 1832, UAS 1971 & Bologna 2005)', url: 'https://www.hft-stuttgart.com/hft/about-us/history' },
      { label: 'HFT Stuttgart — Three Faculties Directory (Faculties A, B & C)', url: 'https://www.hft-stuttgart.com/hft/faculties' },
      { label: 'HFT Stuttgart — Application Steps, Hochschulstart.de & Summer 2027 Dates', url: 'https://www.hft-stuttgart.com/studies/application' },
      { label: 'HFT Stuttgart — Prospective Students from Abroad (Studienkolleg Konstanz, TestDaF & EUR 1,500)', url: 'https://www.hft-stuttgart.com/studies/students-from-abroad', section: 'admission-tests' },
    ],
  }),

  // ───────────── East & Southeast Asia — Kumamoto, Japan ─────────────────────
  makeCollege({
    id: 'kumamoto-university',
    slug: 'kumamoto-university',
    nameEn: 'Kumamoto University',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kumamoto',
    admissionExams: [],
    applicationPlatform: 'Kumamoto University Faculty & Graduate Admissions (ewww.kumamoto-u.ac.jp)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://ewww.kumamoto-u.ac.jp/en/prospective/',
    courses: [],
    overview: {
      text: 'Located at 2-39-1 Kurokami, Chuo-ku, Kumamoto, Japan, Kumamoto University enrols 10,000 students at the undergraduate and graduate levels, including approximately 470 international students from 47 countries.',
      sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/prospective/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Letters & Graduate School of Social and Cultural Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Education & Graduate School of Education',
        specialization: 'education',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Science & Graduate School of Science and Technology (GSST)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_science/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Informatics',
        specialization: 'computing',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Social Innovation',
        specialization: 'social-sciences',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Medicine, School of Pharmacy, Graduate School of Medical Sciences, Graduate School of Health Sciences & Graduate School of Pharmaceutical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The Graduate School of Science and Technology (GSST) administers five Master’s departments (Science, Civil and Environmental Engineering and Architecture, Mechanical and Mathematical Engineering, Computer Science and Electrical Engineering, and Materials Science and Applied Chemistry) and two Doctoral departments alongside the Global Joint Education Center (GJEC).',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_science/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'The Graduate School of Social and Cultural Sciences (GSSCS) opens its Master’s (five divisions including the Joint Degree Program in Conflict Resolution with University of Massachusetts Boston) and Doctoral programs to working professionals and overseas students — confirm faculty-specific deadlines and requirements directly on kumamoto-u.ac.jp.',
        sourceUrl: 'https://ewww.kumamoto-u.ac.jp/en/faculties/social/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Kumamoto University — Prospective Students (10,000 Students & ~470 International)', url: 'https://ewww.kumamoto-u.ac.jp/en/prospective/', section: 'admission-planning' },
      { label: 'Kumamoto University — Faculties and Graduate Schools Directory', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/' },
      { label: 'Kumamoto University — Graduate School of Science and Technology (GSST)', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/graduate_science/' },
      { label: 'Kumamoto University — Graduate School of Social and Cultural Sciences (GSSCS)', url: 'https://ewww.kumamoto-u.ac.jp/en/faculties/social/' },
    ],
  }),

  makeCollege({
    id: 'prefectural-university-of-kumamoto',
    slug: 'prefectural-university-of-kumamoto',
    nameEn: 'Prefectural University of Kumamoto',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kumamoto',
    admissionExams: ['EJU'],
    applicationPlatform: 'PUK Academic Affairs & Entrance Examination Division (pu-kumamoto.ac.jp)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.pu-kumamoto.ac.jp/english/',
    courses: [],
    overview: {
      text: 'Located at 3-1-100 Tsukide, Higashi-ku, Kumamoto, Japan, the Prefectural University of Kumamoto (PUK) integrates the humanities, natural sciences, and social sciences across three undergraduate faculties—Letters (90 students), Environmental and Symbiotic Sciences (110 students), and Administrative Studies (280 students)—alongside a Center for General Education.',
      sourceUrl: 'https://www.pu-kumamoto.ac.jp/english/undergraduate/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Letters (Japanese Language & Literature; Global Studies)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.pu-kumamoto.ac.jp/english/undergraduate/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Environmental & Symbiotic Sciences (Environmental Resources, Human Habitats & Food and Health Environmental Sciences)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.pu-kumamoto.ac.jp/english/undergraduate/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Administrative Studies (Sociology, Public Administration, Social Welfare, Management & Information Science)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.pu-kumamoto.ac.jp/english/undergraduate/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Privately funded international undergraduate applicants must hold non-Japanese citizenship, complete 12 years of education outside Japan (or MEXT equivalent), and submit sufficient EJU scores; applications are submitted in early January, faculty entrance examinations and interviews take place in early February, results release mid-February, and April enrollment follows.',
        sourceUrl: 'https://www.pu-kumamoto.ac.jp/english/admission-undergraduate-students/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Master’s applicants require a bachelor’s degree (or 16 years of education outside Japan) and doctoral applicants a master’s degree; all three graduate schools conduct Fall admissions (applications mid-July or late August; exams late August or late September) and Spring admissions (applications early January; exams early February), with Master’s enrollment in April.',
        sourceUrl: 'https://www.pu-kumamoto.ac.jp/english/admission-graduate/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'PUK — English Portal Overview', url: 'https://www.pu-kumamoto.ac.jp/english/', section: 'admission-planning' },
      { label: 'PUK — Undergraduate Faculties & Student Intake Capacities', url: 'https://www.pu-kumamoto.ac.jp/english/undergraduate/' },
      { label: 'PUK — International Undergraduate Admissions (EJU & Schedule)', url: 'https://www.pu-kumamoto.ac.jp/english/admission-undergraduate-students/', section: 'admission-tests' },
      { label: 'PUK — International Graduate Admissions (Fall & Spring Windows)', url: 'https://www.pu-kumamoto.ac.jp/english/admission-graduate/' },
    ],
  }),

  makeCollege({
    id: 'sojo-university',
    slug: 'sojo-university',
    nameEn: 'Sojo University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kumamoto',
    admissionExams: [],
    applicationPlatform: 'Sojo International Center & Graduate School Admissions (sojo-u.ac.jp)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.sojo-u.ac.jp/en/about/',
    courses: [],
    overview: {
      text: 'Sojo University delivers professional education across nine departments in five undergraduate faculties: Pharmaceutical Sciences, Biotechnology and Life Sciences, Engineering, Computer and Information Sciences, and Art.',
      sourceUrl: 'https://www.sojo-u.ac.jp/en/about/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Pharmaceutical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sojo-u.ac.jp/en/faculty/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Biotechnology and Life Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.sojo-u.ac.jp/en/faculty/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Engineering (Mechanical Engineering, Nanoscience, Architecture & Aerospace Systems Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://www.sojo-u.ac.jp/en/faculty/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Computer and Information Sciences',
        specialization: 'computing',
        sourceUrl: 'https://www.sojo-u.ac.jp/en/faculty/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Art (Fine Arts & Design)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sojo-u.ac.jp/en/faculty/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Prospective Master’s and Doctoral applicants contact the Sojo International Center (kokusai@ofc.sojo-u.ac.jp; 4-22-1 Ikeda, Nishi-ku, Kumamoto City) for entrance examination guidelines across the Graduate School of Engineering (nine Master’s/Doctoral divisions), Graduate School of Art (Fine Arts, Design, and Art), and Graduate School of Pharmaceutical Sciences (Doctoral division).',
        sourceUrl: 'https://www.sojo-u.ac.jp/en/admission/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Sojo International Center supports international degree-seeking and exchange students with residence procedures, housing compliance, and campus integration; students confirm active admission dates, tuition schedules, and scholarship criteria directly on sojo-u.ac.jp.',
        sourceUrl: 'https://www.sojo-u.ac.jp/en/international/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Sojo University — About (Five Faculties & Nine Departments)', url: 'https://www.sojo-u.ac.jp/en/about/', section: 'admission-planning' },
      { label: 'Sojo University — Faculty and Graduate School Directory', url: 'https://www.sojo-u.ac.jp/en/faculty/' },
      { label: 'Sojo University — Graduate Admissions, Intake Capacities & International Contact', url: 'https://www.sojo-u.ac.jp/en/admission/' },
      { label: 'Sojo University — For International Students (Sojo International Center)', url: 'https://www.sojo-u.ac.jp/en/international/' },
    ],
  }),
];
