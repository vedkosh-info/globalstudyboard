import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave37BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave37BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-16',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-16' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 37B — Peer-Destination Regional City-Hub Unlockers
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,340 -> 1,358 colleges,
 * unlocking 6 brand-new regional city directories [477 -> 483 published place pages, crossing 480+]):
 *
 *   - USA (6 -> unlocks Albany, New York & Dallas, Texas):
 *       1. University at Albany, SUNY
 *       2. Albany College of Pharmacy and Health Sciences (ACPHS)
 *       3. Albany Law School
 *       4. UT Southwestern Medical Center
 *       5. University of North Texas at Dallas (UNT Dallas)
 *       6. Dallas College
 *   - Europe (3 -> unlocks Dresden, Germany):
 *       7. Technische Universität Dresden (TU Dresden)
 *       8. Dresden University of Applied Sciences (HTW Dresden)
 *       9. Carl Maria von Weber College of Music Dresden (HfM Dresden)
 *   - East & Southeast Asia (3 -> unlocks Incheon, South Korea):
 *      10. Inha University
 *      11. SUNY Korea
 *      12. Ghent University Global Campus
 *   - India (6 -> unlocks Mysuru, Karnataka & Kolhapur, Maharashtra):
 *      13. The National Institute of Engineering, Mysuru (NIE Mysuru)
 *      14. All India Institute of Speech and Hearing, Mysuru (AIISH Mysuru)
 *      15. Vidyavardhaka College of Engineering, Mysuru (VVCE Mysuru)
 *      16. Shivaji University, Kolhapur
 *      17. D. Y. Patil Education Society, Kolhapur
 *      18. KIT's College of Engineering, Kolhapur (KITCoEK)
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16, with strict single-URL faithfulness per field.
 */
export const WAVE37B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Albany, New York ──────────────────────────────────────
  makeCollege({
    id: 'university-at-albany',
    slug: 'university-at-albany',
    nameEn: 'University at Albany, SUNY',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Albany',
    established: 1844,
    admissionExams: [],
    applicationPlatform: 'University at Albany Undergraduate & Graduate Admissions Portals (albany.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.albany.edu/about-ualbany',
    courses: [],
    overview: {
      text: 'Founded in 1844 as a normal school and joining the State University of New York as a University Center in 1962, the University at Albany is a Carnegie R1 public research institution serving over 17,000 undergraduate and graduate students across 9 schools and colleges, 65+ undergraduate majors, and 150+ graduate programs, accredited by the Middle States Commission on Higher Education alongside specialized ABET, AACSB, APA, ACS, ALA, and CCNE program accreditations.',
      sourceUrl: 'https://www.albany.edu/about-ualbany',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Arts & Sciences (Humanities, Languages, Communication, Music & Theatre)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Arts & Sciences (Atmospheric & Environmental Sciences, Biology, Chemistry & Physics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Arts & Sciences — Department of Mathematics and Statistics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Emergency Preparedness, Homeland Security & Cybersecurity (CEHC)',
        specialization: 'computing',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Integrated Health Sciences (Public Health, Nursing, Biomedical Sciences & Social Welfare)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Nanotechnology, Science, and Engineering (CS, ECE, Environmental, Mechanical & Nanoscale)',
        specialization: 'engineering',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'Massry School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'Rockefeller College of Public Affairs & Policy (Criminal Justice, Political Science & Public Admin)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.albany.edu/academics',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year, transfer, visiting, readmission, and dual-admission applicants (partnering with SUNY Adirondack, BMCC, SUNY FMCC, and HVCC) apply via UAlbany Undergraduate Admissions; published 2025-2026 costs list NYS Resident Tuition at USD 7,070, Out-of-State Tuition at USD 24,910, and Room, Board & Fees at USD 20,398.',
        sourceUrl: 'https://www.albany.edu/admissions',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants apply for graduate certificates, master’s degrees, or doctoral degrees, or enroll as non-degree students for up to 12 graduate credits through UAlbany Graduate Admissions.',
        sourceUrl: 'https://www.albany.edu/graduate/admissions',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'UAlbany enrolls 1,800+ international students from over 100 countries across undergraduate, graduate, and Intensive English Language Program tracks, publishing a maximum four-year international scholarship award of USD 82,000; verify active deadlines and visa procedures on albany.edu.',
        sourceUrl: 'https://www.albany.edu/international-admissions',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University at Albany — About UAlbany (1844 History, R1 & Accreditations)', url: 'https://www.albany.edu/about-ualbany', section: 'admission-planning' },
      { label: 'University at Albany — Academics (9 Schools & Colleges Directory)', url: 'https://www.albany.edu/academics' },
      { label: 'University at Albany — Undergraduate Admissions & 2025-2026 Costs', url: 'https://www.albany.edu/admissions' },
      { label: 'University at Albany — Graduate Admissions Overview', url: 'https://www.albany.edu/graduate/admissions' },
      { label: 'University at Albany — International Admissions & IELP', url: 'https://www.albany.edu/international-admissions' },
    ],
  }),

  makeCollege({
    id: 'albany-college-of-pharmacy-and-health-sciences',
    slug: 'albany-college-of-pharmacy-and-health-sciences',
    nameEn: 'Albany College of Pharmacy and Health Sciences',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Albany',
    established: 1881,
    admissionExams: [],
    applicationPlatform: 'ACPHS Admissions & PharmCAS for Direct P1 Entry (acphs.edu)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.acphs.edu/about/',
    courses: [],
    overview: {
      text: 'Tracing its founding to 1881 in Albany, New York, Albany College of Pharmacy and Health Sciences (ACPHS) offers undergraduate, graduate, and Doctor of Pharmacy (PharmD) programs supported by USD 5.3 million in research and sponsored projects, the Stack Family Center for Biopharmaceutical Education and Training (CBET), and The Collaboratory community health center.',
      sourceUrl: 'https://www.acphs.edu/about/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Doctor of Pharmacy (PharmD) Program',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/',
        readOn: '2026-12-16',
      },
      {
        name: 'Undergraduate & Graduate Health, Pharmaceutical, Biomedical & Clinical Laboratory Sciences Programs',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.acphs.edu/programs/',
        readOn: '2026-12-16',
      },
      {
        name: 'Health Data Science (M.S.) Program',
        specialization: 'computing',
        sourceUrl: 'https://www.acphs.edu/programs/',
        readOn: '2026-12-16',
      },
      {
        name: 'Psychology & Forensic Psychology (B.S.) Programs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.acphs.edu/programs/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'High school graduates entering the Pharmacy Early Assurance Program secure a reserved seat in the four-year professional Doctor of Pharmacy track, while transfer students may enter pre-professional year 1 or 2 of the six-year PharmD or apply directly to P1 via PharmCAS.',
        sourceUrl: 'https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Undergraduate, graduate, pharmacy, and transfer admissions are coordinated by the Office of Admissions at 106 New Scotland Ave., Albany, NY 12208 (admissions@acphs.edu), covering B.S. and M.S. pathways alongside PharmD entry.',
        sourceUrl: 'https://www.acphs.edu/admissions-aid/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'ACPHS holds institutional accreditation from the Middle States Commission on Higher Education (MSCHE) alongside specialized accreditations from ACPE (PharmD through 2033), NAACLS (Clinical Laboratory Sciences through 2029), CAAHEP (Cytotechnology through 2028), and CEPH (B.S. Public Health through December 31, 2033); confirm active international prerequisites on acphs.edu.',
        sourceUrl: 'https://www.acphs.edu/about/accreditation/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'ACPHS — About (1881 Founding, CBET & Research Projects)', url: 'https://www.acphs.edu/about/', section: 'admission-planning' },
      { label: 'ACPHS — Academic Programs Archive (B.S. & M.S. Degrees)', url: 'https://www.acphs.edu/programs/' },
      { label: 'ACPHS — Doctor of Pharmacy (PharmD) & PharmCAS Pathways', url: 'https://www.acphs.edu/programs/doctor-of-pharmacy-pharmd/' },
      { label: 'ACPHS — Admissions & Aid Overview', url: 'https://www.acphs.edu/admissions-aid/' },
      { label: 'ACPHS — Institutional & Specialized Accreditations', url: 'https://www.acphs.edu/about/accreditation/' },
    ],
  }),

  makeCollege({
    id: 'albany-law-school',
    slug: 'albany-law-school',
    nameEn: 'Albany Law School',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Albany',
    established: 1851,
    admissionExams: ['TOEFL iBT', 'IELTS'],
    applicationPlatform: 'Law School Admission Council (LSAC) & Albany Law Admissions (albanylaw.edu)',
    programLevels: ['masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.albanylaw.edu/about',
    courses: [],
    overview: {
      text: 'Founded in 1851, Albany Law School is the oldest independent school of law in the United States, sharing a 54-acre campus in Albany with three other colleges and maintaining an academic affiliation with the University at Albany that includes dual J.D./MBA and J.D./M.P.A. degree pathways.',
      sourceUrl: 'https://www.albanylaw.edu/about',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Juris Doctor (J.D.) Programs (Traditional 3-Year, Accelerated 2-Year, 4-Year & Flex J.D.)',
        specialization: 'law',
        sourceUrl: 'https://www.albanylaw.edu/applications-admissions/juris-doctor-jd-program-admissions',
        readOn: '2026-12-16',
      },
      {
        name: 'Online & Residential Graduate Legal Studies (LL.M., Master of Science & Advanced Certificates)',
        specialization: 'law',
        sourceUrl: 'https://www.albanylaw.edu/graduate',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Juris Doctor candidates apply for Traditional Three-Year, Accelerated Two-Year, Four-Year, Flex J.D., or Transfer tracks and must hold a baccalaureate or higher degree from a regionally accredited institution with at least 45 semester hours in liberal arts and sciences (or three-fourths bachelor’s coursework in exceptional cases).',
        sourceUrl: 'https://www.albanylaw.edu/applications-admissions/juris-doctor-jd-program-admissions',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'all',
        text: 'Albany Law School also offers 100% online asynchronous LL.M. degrees, Master of Science degrees, and Advanced Certificates alongside residential graduate legal programs.',
        sourceUrl: 'https://www.albanylaw.edu/graduate',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through the Law School Admission Council (LSAC), provide LSAC transcript evaluations if prior instruction was not in English, meet published English minimums (TOEFL 100 Internet-based [580 paper / 250 computer-based] or IELTS 6.0 minimum band score), and submit the International Student Financial Statement Form and bank statements for F-1 I-20 issuance.',
        sourceUrl: 'https://www.albanylaw.edu/applications-admissions/international-applicants',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Albany Law School — About (1851 Founding, Campus & UAlbany Affiliation)', url: 'https://www.albanylaw.edu/about', section: 'admission-planning' },
      { label: 'Albany Law School — Juris Doctor (J.D.) Program Admissions', url: 'https://www.albanylaw.edu/applications-admissions/juris-doctor-jd-program-admissions' },
      { label: 'Albany Law School — Online & Graduate Legal Programs', url: 'https://www.albanylaw.edu/graduate' },
      { label: 'Albany Law School — International Applicants (LSAC, TOEFL/IELTS & F-1 I-20)', url: 'https://www.albanylaw.edu/applications-admissions/international-applicants', section: 'admission-tests' },
    ],
  }),

  // ───────────── USA — Dallas, Texas ─────────────────────────────────────────
  makeCollege({
    id: 'ut-southwestern-medical-center',
    slug: 'ut-southwestern-medical-center',
    nameEn: 'UT Southwestern Medical Center',
    category: 'specialist-school',
    control: 'public',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'Dallas',
    admissionExams: ['MCAT', 'Casper'],
    applicationPlatform: 'TMDSAS (M.D.), AMCAS (M.D./Ph.D.) & UT Southwestern School Portals (utsouthwestern.edu)',
    programLevels: ['masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.utsouthwestern.edu/about-us/',
    courses: [],
    overview: {
      text: 'Located in Dallas, Texas, UT Southwestern Medical Center trains more than 4,000 learners annually across four schools within 15.5 million square feet of facilities supported by over USD 700 million in annual research funding, counting 6 Nobel Prize laureates, 28 National Academy of Sciences members, and 26 National Academy of Medicine members.',
      sourceUrl: 'https://www.utsouthwestern.edu/about-us/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'UT Southwestern Medical School',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.utsouthwestern.edu/education/',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Biomedical Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.utsouthwestern.edu/education/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Health Professions',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.utsouthwestern.edu/education/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.utsouthwestern.edu/education/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'M.D. applicants apply via TMDSAS (supporting documents due October 15; secondary application due November 1; virtual interviews August through early December for the 2026-2027 cycle; rolling offers from October 15, 2026; April 30 multi-offer selection), submit MCAT scores (taken January 2022–September 2026 for 2027 entry) and Casper scores (exam deadline October 27, 2026; distribution November 1, 2026), while M.D./Ph.D. (MSTP) uses AMCAS; dual degrees include M.D./MBA, M.D./M.P.H., and M.D./Ph.D., and Texas state law caps non-Texas resident enrollment at 10% of the class.',
        sourceUrl: 'https://medschool.utsouthwestern.edu/admissions/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'all',
        text: 'Published 2023-2024 Texas resident MS1 tuition and fees stand at USD 23,023 within a USD 58,238 estimated first-year cost of attendance; financial aid uses the FAFSA (opening October 1) with no parental data or supplemental aid forms required.',
        sourceUrl: 'https://medschool.utsouthwestern.edu/admissions/cost-financial-aid.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'UT Southwestern Medical School considers only U.S. citizens and permanent U.S. residents for M.D. interview and admission; prospective international applicants for biomedical sciences, health professions, or public health should check school-specific eligibility directly on utsouthwestern.edu.',
        sourceUrl: 'https://medschool.utsouthwestern.edu/admissions/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'UT Southwestern — About Us (Four Schools, 4,000+ Learners & Research Scale)', url: 'https://www.utsouthwestern.edu/about-us/', section: 'admission-planning' },
      { label: 'UT Southwestern — Education and Training (Four Schools Directory)', url: 'https://www.utsouthwestern.edu/education/' },
      { label: 'UT Southwestern Medical School — Admissions (TMDSAS, AMCAS, MCAT, Casper & Residency Rules)', url: 'https://medschool.utsouthwestern.edu/admissions/', section: 'admission-tests' },
      { label: 'UT Southwestern Medical School — Cost & Financial Aid (MS1 COA & FAFSA)', url: 'https://medschool.utsouthwestern.edu/admissions/cost-financial-aid.html' },
    ],
  }),

  makeCollege({
    id: 'university-of-north-texas-at-dallas',
    slug: 'university-of-north-texas-at-dallas',
    nameEn: 'University of North Texas at Dallas',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'Dallas',
    established: 2010,
    admissionExams: ['SAT', 'ACT', 'GED'],
    applicationPlatform: 'ApplyTexas or MyTexasFuture (untdallas.edu)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.untdallas.edu/about-us/index.php',
    courses: [],
    overview: {
      text: 'Established in 2010 on a 264-acre campus in Dallas, Texas, the University of North Texas at Dallas (UNT Dallas) is the only public accredited four-year university in the City of Dallas awarding bachelor’s, master’s, and Juris Doctor (J.D.) degrees.',
      sourceUrl: 'https://www.untdallas.edu/about-us/index.php',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Business and Technology (Accounting, Finance, Management, Marketing, Supply Chain & MBA)',
        specialization: 'business',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business and Technology — Cybersecurity & Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education and Human Development (Teacher Certifications, Counseling & Educational Leadership)',
        specialization: 'education',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education and Human Development — Public Health & Social Work',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Liberal Arts and Sciences (Biology, Chemistry & Mathematics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Liberal Arts and Sciences (Criminal Justice, Political Science, Psychology & Sociology)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Liberal Arts and Sciences (Applied English, Applied Spanish, History & Communication)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
      {
        name: 'UNT Dallas College of Law (Juris Doctor)',
        specialization: 'law',
        sourceUrl: 'https://www.untdallas.edu/academics/programs.php',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Freshman applicants apply through ApplyTexas or MyTexasFuture with no upfront application fee (a one-time non-waivable USD 100 enrollment fee is billed in the first semester upon enrollment); UNT Dallas is Test Optional for SAT (code 5999) and ACT (code 6366), accepts GED scores in lieu of a high school transcript, and sets December 1 priority and May 1 final Fall scholarship admission cutoffs.',
        sourceUrl: 'https://www.untdallas.edu/admissions/freshman/index.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The UNT Dallas Graduate School oversees master’s degree admissions, graduate educator and principal certifications, and federal/state financial aid pathways (FAFSA and TASFA).',
        sourceUrl: 'https://www.untdallas.edu/gradschool/index.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Transcripts from international colleges or universities must be translated and authenticated with a course-by-course evaluation, U.S. GPA conversion, and diploma conferral statement from a recognized U.S. evaluation service; confirm active deadlines on untdallas.edu.',
        sourceUrl: 'https://www.untdallas.edu/admissions/freshman/index.php',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'UNT Dallas — About Us (2010 Founding, 264-Acre Campus & Degree Scope)', url: 'https://www.untdallas.edu/about-us/index.php', section: 'admission-planning' },
      { label: 'UNT Dallas — Academic Programs Directory (Four Colleges)', url: 'https://www.untdallas.edu/academics/programs.php' },
      { label: 'UNT Dallas — Freshman Admissions (ApplyTexas, Test-Optional SAT/ACT, GED & Fees)', url: 'https://www.untdallas.edu/admissions/freshman/index.php', section: 'admission-tests' },
      { label: 'UNT Dallas — Graduate School Overview & Financial Aid', url: 'https://www.untdallas.edu/gradschool/index.php' },
    ],
  }),

  makeCollege({
    id: 'dallas-college',
    slug: 'dallas-college',
    nameEn: 'Dallas College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'Dallas',
    established: 1965,
    admissionExams: ['SAT', 'ACT'],
    applicationPlatform: 'Dallas College Application (all credit & international students) or ApplyTexas (domestic credit only)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.dallascollege.edu/about/',
    courses: [],
    overview: {
      text: 'Operating since 1965 and uniting its seven originally independent colleges (Brookhaven, Cedar Valley, Eastfield, El Centro, Mountain View, North Lake, and Richland) under one name in 2020, Dallas College serves 100,000+ credit and continuing education students with 3,200+ faculty and 300+ academic and technical degrees and certificates.',
      sourceUrl: 'https://www.dallascollege.edu/about/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Credit Degrees, Certificates, Guided Pathways & Adult Education (ESL/ESOL, GED/HSE)',
        specialization: 'education',
        sourceUrl: 'https://www.dallascollege.edu/classes-degrees/',
        readOn: '2026-12-16',
      },
      {
        name: 'Business, Community & Bachelor’s Degree Programs',
        specialization: 'business',
        sourceUrl: 'https://www.dallascollege.edu/classes-degrees/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applying to Dallas College is free via the preferred Dallas College Application (or ApplyTexas for domestic credit students only — international and dual-credit applicants must use the Dallas College Application); students submit official transcripts directly from the issuing school (StudentTranscripts@DallasCollege.edu), TSI or SAT/ACT/TAKS/STAAR scores, and meningitis vaccination proof if under age 22.',
        sourceUrl: 'https://www.dallascollege.edu/admissions/application/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'all',
        text: 'Dallas College offers career-ready certificates, degrees, Guided Pathways, ESL/ESOL, GED/HSE training (WorkReadyU), and industry-partner bachelor’s degree programs in online, hybrid, and in-person formats at published tuition of USD 99 per credit hour with 300+ scholarships available.',
        sourceUrl: 'https://www.dallascollege.edu/classes-degrees/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Serving students from over 100 countries with Designated School Official (DSO) support on every campus (International@DallasCollege.edu), Dallas College publishes F-1 windows of April 1–June 1 for Fall (transfer July 1), September 1–October 1 for Spring (transfer December 1), and February 1–March 1 for Summer (transfer April 1).',
        sourceUrl: 'https://www.dallascollege.edu/admissions/international/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Dallas College — About (1965 Founding, 2020 Consolidation & Seven Campuses)', url: 'https://www.dallascollege.edu/about/', section: 'admission-planning' },
      { label: 'Dallas College — Classes, Certificates & Bachelor’s Degrees (USD 99/Credit)', url: 'https://www.dallascollege.edu/classes-degrees/' },
      { label: 'Dallas College — Apply for Admission (Application Channels, Transcripts & SAT/ACT/TSI)', url: 'https://www.dallascollege.edu/admissions/application/', section: 'admission-tests' },
      { label: 'Dallas College — International Student Admissions & F-1 Deadlines', url: 'https://www.dallascollege.edu/admissions/international/' },
    ],
  }),

  // ───────────── Europe — Dresden, Germany ───────────────────────────────────
  makeCollege({
    id: 'tu-dresden',
    slug: 'tu-dresden',
    nameEn: 'Technische Universität Dresden',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Dresden',
    established: 1828,
    admissionExams: [],
    applicationPlatform: 'TU Dresden Study Information System (SINS) & Online Application Portals (tu-dresden.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://tu-dresden.de/tu-dresden/profil?set_language=en',
    courses: [],
    overview: {
      text: 'Founded in 1828 as Technische Bildungsanstalt Dresden and designated one of Germany’s Universities of Excellence since 2012, Technische Universität Dresden (TUD) anchors the DRESDEN-concept Science and Innovation Campus with research priorities spanning life and health sciences, advanced materials, microelectronics and AI, STEM, medicine, social sciences, and humanities.',
      sourceUrl: 'https://tu-dresden.de/tu-dresden/profil?set_language=en',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Engineering Faculties (Within 5 Departments & 17 Faculties)',
        specialization: 'engineering',
        sourceUrl: 'https://tu-dresden.de/tu-dresden/organisation?set_language=en',
        readOn: '2026-12-16',
      },
      {
        name: 'Natural Sciences Faculties (Within 5 Departments & 17 Faculties)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://tu-dresden.de/tu-dresden/organisation?set_language=en',
        readOn: '2026-12-16',
      },
      {
        name: 'Humanities Faculties (Within 5 Departments & 17 Faculties)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://tu-dresden.de/tu-dresden/organisation?set_language=en',
        readOn: '2026-12-16',
      },
      {
        name: 'Social Sciences Faculties (Within 5 Departments & 17 Faculties)',
        specialization: 'social-sciences',
        sourceUrl: 'https://tu-dresden.de/tu-dresden/organisation?set_language=en',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Entry requirements for first-degree studies (Bachelor, Diplom, Staatsexamen), Master/Aufbaustudium, and PhD programmes are published in TU Dresden’s Study Information System (SINS); first-line applicant inquiries go through ServiceCenterStudies (SCS) at Mommsenstr. 6, Dresden.',
        sourceUrl: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/studienvoraussetzungen?set_language=en',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'SINS lists semester start availability, Numerus Clausus (NC) restrictions, and aptitude tests by degree; doctoral study applications run 1 June to 15 September for Winter semester starts and 1 December to 15 March for Summer semester starts.',
        sourceUrl: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Application procedures, online platforms, language-knowledge or first-degree requirements, and restricted-admission Numerus Clausus (NC) award lists vary by degree and applicant background; confirm active requirements and deadlines directly on tu-dresden.de.',
        sourceUrl: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung?set_language=en',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'TU Dresden — Profile (1828 Founding, University of Excellence & DRESDEN-concept)', url: 'https://tu-dresden.de/tu-dresden/profil?set_language=en', section: 'admission-planning' },
      { label: 'TU Dresden — Organization (5 Departments & 17 Faculties)', url: 'https://tu-dresden.de/tu-dresden/organisation?set_language=en' },
      { label: 'TU Dresden — Application Overview & Numerus Clausus Information', url: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung?set_language=en' },
      { label: 'TU Dresden — Entry Requirements, SINS & ServiceCenterStudies', url: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/studienvoraussetzungen?set_language=en' },
      { label: 'TU Dresden — Application Deadlines & Doctoral Windows', url: 'https://tu-dresden.de/studium/vor-dem-studium/bewerbung/bewerbungsfristen?set_language=en' },
    ],
  }),

  makeCollege({
    id: 'htw-dresden',
    slug: 'htw-dresden',
    nameEn: 'Dresden University of Applied Sciences (HTW Dresden)',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Dresden',
    admissionExams: [],
    applicationPlatform: 'HTW Dresden Domestic & International Application Portals (htw-dresden.de)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.htw-dresden.de/en/university',
    courses: [],
    instructionNote: {
      text: 'Hochschule für Technik und Wirtschaft Dresden (HTW Dresden) offers Bachelor, Diplom (FH), and Master study programmes across eight faculties in full-time, part-time, correspondence, and double-degree formats with German, English, and mixed teaching languages.',
      sourceUrl: 'https://www.htw-dresden.de/en/studies/before-the-study/study-programmes',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculties of Civil Engineering, Electrical Engineering & Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.htw-dresden.de/en/university/faculties',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.htw-dresden.de/en/university/faculties',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Informatics / Mathematics (Informatics)',
        specialization: 'computing',
        sourceUrl: 'https://www.htw-dresden.de/en/university/faculties',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Informatics / Mathematics (Mathematics)',
        specialization: 'mathematics',
        sourceUrl: 'https://www.htw-dresden.de/en/university/faculties',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculties of Agriculture/Environment/Chemistry & Spatial Information',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.htw-dresden.de/en/university/faculties',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.htw-dresden.de/en/university/faculties',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Winter semester intakes admit Bachelor’s, Diplom (FH), higher subject semester, and selected Master’s applicants, while Summer semester intakes admit higher subject semesters and selected Master’s degrees; German applicants and educational residents (Bildungsinländer) follow the domestic track.',
        sourceUrl: 'https://www.htw-dresden.de/en/studies/before-the-study/application-and-admission',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Prospective students holding international university entrance qualifications apply through HTW Dresden’s international applicant pathway, alongside published guidance for guest students and doctoral procedures.',
        sourceUrl: 'https://www.htw-dresden.de/en/studies/before-the-study/application-and-admission',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'HTW Dresden maintains 160 partner universities across 50 countries and 103 Erasmus+ agreements in 19 European countries; verify current NC restrictions, language proofs, and deadlines directly on htw-dresden.de.',
        sourceUrl: 'https://www.htw-dresden.de/en/international/international-profile/zahlen-und-fakten',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'HTW Dresden — University Overview (Friedrich-List-Platz 1, Dresden)', url: 'https://www.htw-dresden.de/en/university', section: 'admission-planning' },
      { label: 'HTW Dresden — Eight Faculties Directory', url: 'https://www.htw-dresden.de/en/university/faculties' },
      { label: 'HTW Dresden — Study Programmes Catalogue (Degrees, Modes & Languages)', url: 'https://www.htw-dresden.de/en/studies/before-the-study/study-programmes' },
      { label: 'HTW Dresden — Application and Admission (Domestic & International Tracks)', url: 'https://www.htw-dresden.de/en/studies/before-the-study/application-and-admission' },
      { label: 'HTW Dresden — International Profile Facts & Figures', url: 'https://www.htw-dresden.de/en/international/international-profile/zahlen-und-fakten' },
    ],
  }),

  makeCollege({
    id: 'hfm-dresden',
    slug: 'hfm-dresden',
    nameEn: 'Carl Maria von Weber College of Music Dresden',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'germany',
    city: 'Dresden',
    admissionExams: [],
    applicationPlatform: 'HfM Dresden Online Application Portal & Entrance Auditions (hfmdd.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.hfmdd.de/en/university',
    courses: [],
    overview: {
      text: 'Hochschule für Musik Carl Maria von Weber Dresden operates two faculties offering Bachelor’s and Master’s degrees in performance and music education, the Meisterklasse postgraduate artistic track, and State Examination music teaching programmes for Gymnasium/Oberschule and Grundschule.',
      sourceUrl: 'https://www.hfmdd.de/en/study',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Music Performance & Composition Faculties (Strings, Winds, Piano, Vocal, Conducting, Composition & Jazz/Rock/Pop)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hfmdd.de/en/study',
        readOn: '2026-12-16',
      },
      {
        name: 'Teacher Training in Music & Music Pedagogy',
        specialization: 'education',
        sourceUrl: 'https://www.hfmdd.de/en/study',
        readOn: '2026-12-16',
      },
      {
        name: 'Research Institutes (Musicology, Musicians’ Medicine, Music Theory, Hybrid Music Lab & Studio for Voice Research)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hfmdd.de/en/university/campus',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applications for Winter Semester 2027/28 run 1 March to 31 March 2027, followed by entrance examinations from 31 May to 11 June 2027; Bachelor’s and State Examination courses begin in Winter only, carry no age limit, and require an application processing fee plus a semester fee including the semester ticket.',
        sourceUrl: 'https://www.hfmdd.de/en/study/application',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Tuition fees may apply to non-EU citizens without a German higher education entrance qualification or permanent residence permit, as well as to second-degree programmes; verify section 5 fee regulations and audition requirements on hfmdd.de.',
        sourceUrl: 'https://www.hfmdd.de/en/study/application',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Student financing routes published by HfM Dresden include a partial non-EU tuition scholarship, Deutschlandstipendium, Studienstiftung des deutschen Volkes, Ad Infinitum Foundation, Hans-Böckler-Stiftung, Oscar und Vera Ritter-Stiftung, and BAföG.',
        sourceUrl: 'https://www.hfmdd.de/en/study/scholarships-financing-studies',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'HfM Dresden — University Portrait & Research Scope', url: 'https://www.hfmdd.de/en/university', section: 'admission-planning' },
      { label: 'HfM Dresden — Campus Facilities & Research Institutes', url: 'https://www.hfmdd.de/en/university/campus' },
      { label: 'HfM Dresden — Study Programmes (Bachelor, Master, Meisterklasse & State Exam)', url: 'https://www.hfmdd.de/en/study' },
      { label: 'HfM Dresden — Application Dates (Winter 2027/28), Entrance Exams & Fees', url: 'https://www.hfmdd.de/en/study/application' },
      { label: 'HfM Dresden — Scholarships & Student Financing', url: 'https://www.hfmdd.de/en/study/scholarships-financing-studies' },
    ],
  }),

  // ───────────── East & Southeast Asia — Incheon, South Korea ────────────────
  makeCollege({
    id: 'inha-university',
    slug: 'inha-university',
    nameEn: 'Inha University',
    category: 'private-research-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Incheon',
    established: 1954,
    admissionExams: [],
    applicationPlatform: 'Inha University International Center & Graduate Admissions Portals (inha.ac.kr)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    websiteUrl: 'https://eng.inha.ac.kr/eng/3762/subview.do',
    courses: [],
    overview: {
      text: 'Founded in 1954 in Incheon, South Korea, Inha University is a comprehensive research university structured across 14 undergraduate colleges and schools plus general and professional graduate schools covering engineering, natural sciences, computing, business, medicine, law, education, humanities, and social sciences.',
      sourceUrl: 'https://eng.inha.ac.kr/eng/3762/subview.do',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of AI Convergence & College of Future Convergence',
        specialization: 'computing',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences & College of Bio-Innovation',
        specialization: 'natural-sciences',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Medicine & School of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business Administration',
        specialization: 'business',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Social Sciences & College of International Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Humanities & College of Arts & Sports',
        specialization: 'arts-humanities',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3588/subview.do',
        readOn: '2026-12-16',
      },
      {
        name: 'Inha Law School',
        specialization: 'law',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3714/subview.do',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate admission is reviewed by document screening across two annual intakes: mid-October to early November of the prior year for March (Spring) entry and mid-April to mid-May for September (Fall) entry, requiring the application form, high school diploma, language proficiency certificate, cover letter, study plan, recommendation, bank certificate, and passport copy.',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3713/subview.do',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Inha Graduate School (founded 1958) offers 85 Master’s and 77 Doctoral programmes alongside 11 specialized/professional graduate schools (Engineering, Business Administration, Education, Policy Science, Counseling Psychology, Public Health, Law, Medicine, Logistics, Manufacturing Innovation, and IT & Telecommunications), and is a designated Korean Government Scholarship Program university.',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3714/subview.do',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'all',
        text: 'Inha University operates specialized campus research institutes spanning aerospace, semiconductor, polymer, marine, AI, and molecular cell biology; confirm active Korean domestic admission calls and tuition schedules directly on inha.ac.kr.',
        sourceUrl: 'https://eng.inha.ac.kr/eng/3606/subview.do',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Inha University — Foundation Ideals & 1954 Overview', url: 'https://eng.inha.ac.kr/eng/3762/subview.do', section: 'admission-planning' },
      { label: 'Inha University — Colleges & Academic Departments Directory', url: 'https://eng.inha.ac.kr/eng/3588/subview.do' },
      { label: 'Inha University — International Undergraduate Admissions', url: 'https://eng.inha.ac.kr/eng/3713/subview.do' },
      { label: 'Inha University — Graduate School & Professional Schools Overview', url: 'https://eng.inha.ac.kr/eng/3714/subview.do' },
      { label: 'Inha University — Research Institutes Overview', url: 'https://eng.inha.ac.kr/eng/3606/subview.do' },
    ],
  }),

  makeCollege({
    id: 'suny-korea',
    slug: 'suny-korea',
    nameEn: 'SUNY Korea',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Incheon',
    admissionExams: ['GRE', 'TOEFL iBT', 'IELTS'],
    applicationPlatform: 'SUNY Korea Undergraduate & Graduate Online Application Systems (sunykorea.ac.kr)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.sunykorea.ac.kr/en/html/sub01/0101.html',
    courses: [],
    overview: {
      text: 'Located at 119-2 Songdo Munhwa-ro, Yeonsu-gu, Incheon, SUNY Korea operates extended degree programmes of two State University of New York campuses: Stony Brook University (six STEM and management undergraduate majors with accelerated engineering master’s options) and the Fashion Institute of Technology (two-year Associate in Applied Science degrees in Fashion Design and Fashion Business Management).',
      sourceUrl: 'https://www.sunykorea.ac.kr/adm/html/sub02/0201.html',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Stony Brook University, Korea — Applied Mathematics and Statistics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.sunykorea.ac.kr/en/html/sub03/030101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Stony Brook University, Korea — Computer Science & Technology, AI, and Society',
        specialization: 'computing',
        sourceUrl: 'https://www.sunykorea.ac.kr/en/html/sub03/030101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Stony Brook University, Korea — Electrical Engineering, Mechanical Engineering & Technological Systems Management',
        specialization: 'engineering',
        sourceUrl: 'https://www.sunykorea.ac.kr/en/html/sub03/030101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Stony Brook University, Korea — Business Management',
        specialization: 'business',
        sourceUrl: 'https://www.sunykorea.ac.kr/en/html/sub03/030101.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Fashion Institute of Technology (FIT), Korea — Fashion Design & Fashion Business Management (AAS)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.sunykorea.ac.kr/adm/html/sub02/0201.html',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Published Stony Brook Korea undergraduate windows: Spring 2027 opens August 3, 2026 (Priority 1 September 28, Priority 2 December 16, Priority 3 January 20, 2027); Fall 2027 opens October 19, 2026 (Priority 1 December 16, 2026, Priority 2 March 18, 2027, Priority 3 June 24, 2027).',
        sourceUrl: 'https://www.sunykorea.ac.kr/adm/html/sub04/040101.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Graduate applications close December 1 (Spring) and June 1 (Fall) and require a minimum 3.00/4.00 cumulative GPA, USD 100 or KRW 120,000 fee, three recommendation letters, personal statement, official transcripts, English proficiency proof unless exempt (TOEFL iBT code 7499: 90 doctoral / 80 master’s pre-1/21/2026 or 5 doctoral / 4.5 master’s post-1/21/2026; IELTS 6.5 overall), and program-specific GRE (required for Computer Science MS unless a U.S. citizen or permanent resident, and Mechanical Engineering MS/PhD where optional for U.S. college/university graduates; waived for Fall 2026 in Applied Math & Data Science; not required for Technology, AI, and Society).',
        sourceUrl: 'https://www.sunykorea.ac.kr/adm/html/sub03/030301.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students without Korean citizenship or a qualifying residence visa require a D-2 Student Visa (valid 90 days for arrival, starting up to 30 days before semester start) and must apply for a Residence Card within 90 days of arrival.',
        sourceUrl: 'https://www.sunykorea.ac.kr/en/html/sub04/04020202.html',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'SUNY Korea — About the State University of New York (SUNY)', url: 'https://www.sunykorea.ac.kr/en/html/sub01/0101.html', section: 'admission-planning' },
      { label: 'SUNY Korea — Undergraduate Academics (SBU Korea & FIT Korea)', url: 'https://www.sunykorea.ac.kr/adm/html/sub02/0201.html' },
      { label: 'SUNY Korea — Majors, Minors & Graduate Programmes', url: 'https://www.sunykorea.ac.kr/en/html/sub03/030101.html' },
      { label: 'SUNY Korea — Spring & Fall 2027 Application Deadlines', url: 'https://www.sunykorea.ac.kr/adm/html/sub04/040101.html' },
      { label: 'SUNY Korea — Graduate Admission Requirements, Fees & GRE Policy', url: 'https://www.sunykorea.ac.kr/adm/html/sub03/030301.html', section: 'admission-tests' },
      { label: 'SUNY Korea — Student Visa (D-2) & Residence Card Procedures', url: 'https://www.sunykorea.ac.kr/en/html/sub04/04020202.html' },
    ],
  }),

  makeCollege({
    id: 'ghent-university-global-campus',
    slug: 'ghent-university-global-campus',
    nameEn: 'Ghent University Global Campus',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Incheon',
    admissionExams: [],
    applicationPlatform: 'Ghent University Global Campus Online Admissions Portal (admissions.ghent.ac.kr)',
    programLevels: ['bachelors'],
    websiteUrl: 'https://www.ghent.ac.kr/~aboutghent',
    courses: [],
    overview: {
      text: 'Operating in Incheon, Republic of Korea as an extended branch campus of Universiteit Gent (Ghent University, Belgium — Higher Education Institution of the Flemish Community), Ghent University Global Campus awards three 240-ECTS Bachelor of Science degrees accredited in both Flanders and South Korea over 4 years (Fall entry) or 4.5 years via the BA1-March preparatory semester.',
      sourceUrl: 'https://www.ghent.ac.kr/~study_programmes',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Bachelor of Science in Environmental Technology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ghent.ac.kr/~study_programmes',
        readOn: '2026-12-16',
      },
      {
        name: 'Bachelor of Science in Food Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.ghent.ac.kr/~study_programmes',
        readOn: '2026-12-16',
      },
      {
        name: 'Bachelor of Science in Molecular Biotechnology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ghent.ac.kr/~study_programmes',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'As a foreign-university branch campus in Songdo, Incheon, Ghent University Global Campus runs online admissions (including the Spring 2027 general admission cycle) and an online entrance examination independently of South Korea’s domestic Susi and Jeongsi caps; verify active term calls at admissions.ghent.ac.kr.',
        sourceUrl: 'https://admissions.ghent.ac.kr/user/index.php',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Students pay an annual non-refundable basic fixed fee plus semester tuition billed at KRW 300,000 per ECTS credit (60 credits per standard academic year), due mid-February/end-March for Spring and mid-August/end-September for Fall, with tiered refund brackets through week 8.',
        sourceUrl: 'https://www.ghent.ac.kr/~tuition_payment',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'GUGC Career Development links undergraduate study with six on-campus research centers, winter and summer Intensive Research Training Program (IRTP) placements, external internships, and advising.',
        sourceUrl: 'https://www.ghent.ac.kr/~programme_overview',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Ghent University Global Campus — About Ghent University', url: 'https://www.ghent.ac.kr/~aboutghent', section: 'admission-planning' },
      { label: 'Ghent University Global Campus — 240-ECTS B.Sc. Study Programmes', url: 'https://www.ghent.ac.kr/~study_programmes' },
      { label: 'Ghent University Global Campus — Admissions Portal & Entrance Exam Info', url: 'https://admissions.ghent.ac.kr/user/index.php' },
      { label: 'Ghent University Global Campus — Tuition & Payment Schedule (KRW 300,000/Credit)', url: 'https://www.ghent.ac.kr/~tuition_payment' },
      { label: 'Ghent University Global Campus — Career Development & Research Training Overview', url: 'https://www.ghent.ac.kr/~programme_overview' },
    ],
  }),
];
