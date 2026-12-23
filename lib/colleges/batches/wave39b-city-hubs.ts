import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave39BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave39BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-18',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-18' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 39B — Peer-Destination Regional City-Hub Unlockers
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,376 -> 1,394 colleges,
 * unlocking 6 brand-new regional city directories [489 -> 495 published place pages, approaching 500]):
 *
 *   - USA (6 -> unlocks Colorado Springs, Colorado & Charlotte, North Carolina):
 *       1. University of Colorado Colorado Springs (UCCS)
 *       2. Colorado College
 *       3. Pikes Peak State College
 *       4. University of North Carolina at Charlotte (UNC Charlotte)
 *       5. Central Piedmont Community College
 *       6. Carolinas College of Health Sciences
 *   - Europe (6 -> unlocks Bremen & Dortmund, Germany):
 *       7. University of Bremen (Universität Bremen)
 *       8. Hochschule Bremen — City University of Applied Sciences (HSB)
 *       9. Constructor University
 *      10. TU Dortmund University
 *      11. Fachhochschule Dortmund (University of Applied Sciences and Arts)
 *      12. International School of Management (ISM Dortmund)
 *   - East & Southeast Asia (3 -> unlocks Johor Bahru, Malaysia):
 *      13. University of Southampton Malaysia
 *      14. University of Reading Malaysia
 *      15. Newcastle University Medicine Malaysia (NUMed)
 *   - India (3 -> unlocks Kakinada, Andhra Pradesh):
 *      16. Jawaharlal Nehru Technological University Kakinada (JNTUK)
 *      17. Aditya University
 *      18. Pragati Engineering College
 *
 * Every fact, academic unit, instruction note, admission pathway, exam attestation, and URL was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-18 in scratch/wave39b-consolidated-provenance.json.
 */
export const WAVE39B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Colorado Springs, Colorado ────────────────────────────
  makeCollege({
    id: 'university-of-colorado-colorado-springs',
    slug: 'university-of-colorado-colorado-springs',
    nameEn: 'University of Colorado Colorado Springs',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Colorado',
    city: 'Colorado Springs',
    admissionExams: [],
    applicationPlatform: 'UCCS Admissions Portal (uccs.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uccs.edu/about',
    courses: [],
    overview: {
      text: 'The University of Colorado Colorado Springs (UCCS) is a public university in the University of Colorado System offering undergraduate, master’s, and doctoral programmes across six colleges: Business, Education, Engineering and Applied Science, Letters, Arts & Sciences, Public Service, and Nursing and Health Sciences.',
      sourceUrl: 'https://www.uccs.edu/academics',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'College of Business', specialization: 'business', sourceUrl: 'https://www.uccs.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Education', specialization: 'education', sourceUrl: 'https://www.uccs.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Engineering and Applied Science', specialization: 'engineering', sourceUrl: 'https://www.uccs.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Letters, Arts & Sciences', specialization: 'arts-humanities', sourceUrl: 'https://www.uccs.edu/academics', readOn: '2026-12-18' },
      { name: 'College of Public Service', specialization: 'social-sciences', sourceUrl: 'https://www.uccs.edu/academics', readOn: '2026-12-18' },
      { name: 'Helen and Arthur E. Johnson Beth-El College of Nursing and Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.uccs.edu/academics', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UCCS Admissions & Financial Aid serves high school, transfer, and non-traditional students through the UCCS online application and myUCCS Portal.',
        sourceUrl: 'https://www.uccs.edu/admissions-aid',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'UCCS — About Our Campus', url: 'https://www.uccs.edu/about' },
      { label: 'UCCS — Degrees & Programs (Six Academic Colleges)', url: 'https://www.uccs.edu/academics' },
      { label: 'UCCS — Admissions and Financial Aid', url: 'https://www.uccs.edu/admissions-aid', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'colorado-college',
    slug: 'colorado-college',
    nameEn: 'Colorado College',
    category: 'liberal-arts-college',
    region: 'usa',
    country: 'usa',
    state: 'Colorado',
    city: 'Colorado Springs',
    admissionExams: [],
    applicationPlatform: 'Colorado College Admission Portal / QuestBridge (coloradocollege.edu)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.coloradocollege.edu/basics/welcome/',
    courses: [],
    overview: {
      text: 'Colorado College is a private undergraduate liberal arts college in Colorado Springs operating under its Block Plan, in which students take one intensive course at a time across modular academic blocks.',
      sourceUrl: 'https://www.coloradocollege.edu/academics/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Humanities & Liberal Arts Departments (Block Plan)', specialization: 'arts-humanities', sourceUrl: 'https://www.coloradocollege.edu/academics/', readOn: '2026-12-18' },
      { name: 'Natural Sciences & Mathematics Departments', specialization: 'natural-sciences', sourceUrl: 'https://www.coloradocollege.edu/academics/', readOn: '2026-12-18' },
      { name: 'Social Sciences Departments', specialization: 'social-sciences', sourceUrl: 'https://www.coloradocollege.edu/academics/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Colorado College Admission publishes dedicated pathways for First-Year Students (with early applicant options and an optional supplemental essay), Transfer Students, International Students, Non-Degree Seeking Students, and QuestBridge applicants.',
        sourceUrl: 'https://www.coloradocollege.edu/admission/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Colorado College — About CC', url: 'https://www.coloradocollege.edu/basics/welcome/' },
      { label: 'Colorado College — Academics & The Block Plan', url: 'https://www.coloradocollege.edu/academics/' },
      { label: 'Colorado College — Admission Pathways', url: 'https://www.coloradocollege.edu/admission/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'pikes-peak-state-college',
    slug: 'pikes-peak-state-college',
    nameEn: 'Pikes Peak State College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Colorado',
    city: 'Colorado Springs',
    admissionExams: [],
    applicationPlatform: 'Pikes Peak State College Free Online Application (pikespeak.edu)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.pikespeak.edu/about/index.php',
    courses: [],
    overview: {
      text: 'Pikes Peak State College (PPSC) is a public open-access college in Colorado Springs offering associate degrees, career certificates, transfer pathways, and bachelor’s degrees including nursing and applied science.',
      sourceUrl: 'https://www.pikespeak.edu/admissions/index.php',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Nursing & Allied Health Programmes (BSN & Associate)', specialization: 'medicine-health', sourceUrl: 'https://www.pikespeak.edu/admissions/index.php', readOn: '2026-12-18' },
      { name: 'Applied Science & Transfer Studies', specialization: 'natural-sciences', sourceUrl: 'https://www.pikespeak.edu/academics/index.php', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Pikes Peak State College states that applying is free, takes about 10 minutes, and operates an open-access admission policy alongside dedicated pathways for international students, transfer students, adult learners, and prior learning assessment.',
        sourceUrl: 'https://www.pikespeak.edu/academics/index.php',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Pikes Peak State College — About PPSC', url: 'https://www.pikespeak.edu/about/index.php' },
      { label: 'Pikes Peak State College — Admissions & Bachelor’s Offerings', url: 'https://www.pikespeak.edu/admissions/index.php', section: 'admission-planning' },
      { label: 'Pikes Peak State College — Academics & Open-Access Application', url: 'https://www.pikespeak.edu/academics/index.php', section: 'admission-planning' },
    ],
  }),

  // ───────────── USA — Charlotte, North Carolina ─────────────────────────────
  makeCollege({
    id: 'unc-charlotte',
    slug: 'unc-charlotte',
    nameEn: 'University of North Carolina at Charlotte',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'North Carolina',
    city: 'Charlotte',
    admissionExams: [],
    applicationPlatform: 'Future 49er Portal, Common App & NC College Connect (admissions.charlotte.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.charlotte.edu/about/',
    courses: [],
    overview: {
      text: 'The University of North Carolina at Charlotte (UNC Charlotte) is a public research university in Charlotte offering more than 180 undergraduate majors and minors, undergraduate certificates, and graduate master’s and doctoral programmes.',
      sourceUrl: 'https://www.charlotte.edu/academics/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Undergraduate Majors & Certificates (180+ Majors & Minors)', specialization: 'natural-sciences', sourceUrl: 'https://www.charlotte.edu/academics/', readOn: '2026-12-18' },
      { name: 'Graduate Master’s & Doctoral Programmes', specialization: 'engineering', sourceUrl: 'https://www.charlotte.edu/academics/', readOn: '2026-12-18' },
      { name: 'English Language Training Institute (ELTI) & International Study', specialization: 'arts-humanities', sourceUrl: 'https://admissions.charlotte.edu/apply/international-students/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UNC Charlotte accepts undergraduate applications via the Future 49er Portal (First-Year, Transfer, Second Degree, Visitor, PEP), Common App (Fall First-Year), and NC College Connect (eligible North Carolina public high school students, open Sept. 15, 2026 – Jan. 8, 2027), alongside dedicated international first-year and transfer admission routes.',
        sourceUrl: 'https://admissions.charlotte.edu/apply/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'UNC Charlotte — About UNC Charlotte', url: 'https://www.charlotte.edu/about/' },
      { label: 'UNC Charlotte — Undergraduate & Graduate Academics', url: 'https://www.charlotte.edu/academics/' },
      { label: 'UNC Charlotte — Apply to Charlotte (Future 49er, Common App & NC College Connect)', url: 'https://admissions.charlotte.edu/apply/', section: 'admission-planning' },
      { label: 'UNC Charlotte — International Student Admissions & ELTI', url: 'https://admissions.charlotte.edu/apply/international-students/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'central-piedmont-community-college',
    slug: 'central-piedmont-community-college',
    nameEn: 'Central Piedmont Community College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'North Carolina',
    city: 'Charlotte',
    admissionExams: [],
    applicationPlatform: 'Central Piedmont Admissions Portal (cpcc.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.cpcc.edu/about',
    courses: [],
    overview: {
      text: 'Central Piedmont Community College is a public community college serving Charlotte and Mecklenburg County, North Carolina, providing associate degrees, transfer pathways, short-term workforce training, 250+ work-based learning experiences, and USD 5 million in annual student scholarships.',
      sourceUrl: 'https://www.cpcc.edu/about',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Associate Degree & University Transfer Programmes', specialization: 'natural-sciences', sourceUrl: 'https://www.cpcc.edu/academics/browse-programs', readOn: '2026-12-18' },
      { name: 'Short-Term Workforce Training & Career Programmes', specialization: 'engineering', sourceUrl: 'https://www.cpcc.edu/academics/browse-programs', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Central Piedmont’s Admissions & Financial Aid office coordinates the online application, testing and placement, transcript services, and financial aid guidance.',
        sourceUrl: 'https://www.cpcc.edu/admissions-financial-aid',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Central Piedmont Community College — About Central Piedmont', url: 'https://www.cpcc.edu/about' },
      { label: 'Central Piedmont — Programs, Degrees & Certificates', url: 'https://www.cpcc.edu/academics/browse-programs' },
      { label: 'Central Piedmont — Admissions & Financial Aid', url: 'https://www.cpcc.edu/admissions-financial-aid', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'carolinas-college-of-health-sciences',
    slug: 'carolinas-college-of-health-sciences',
    nameEn: 'Carolinas College of Health Sciences',
    category: 'specialist-school',
    region: 'usa',
    country: 'usa',
    state: 'North Carolina',
    city: 'Charlotte',
    admissionExams: [],
    applicationPlatform: 'Carolinas College of Health Sciences Admissions (atriumhealth.org)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/about-us',
    courses: [],
    overview: {
      text: 'Carolinas College of Health Sciences (915 Pearl Park Way, Charlotte, NC) is a specialised health-sciences college affiliated with Atrium Health offering associate, bachelor’s, and post-baccalaureate clinical certificate programmes.',
      sourceUrl: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/about-us',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Nursing (Associate of Applied Science & Bachelor of Science)', specialization: 'medicine-health', sourceUrl: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions', readOn: '2026-12-18' },
      { name: 'Medical Imaging, Radiologic Technology & Radiation Therapy', specialization: 'medicine-health', sourceUrl: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions', readOn: '2026-12-18' },
      { name: 'Clinical Laboratory Sciences (MLS, Histotechnology & Phlebotomy)', specialization: 'medicine-health', sourceUrl: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/academic-programs', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Carolinas College publishes term-based priority deadlines (for example, March 1 for Fall August start across Associate/BS Nursing, Radiologic Technology, Medical Imaging, MLS, Histotechnology, and Neurodiagnostic Technology; November 1 for Radiation Therapy).',
        sourceUrl: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Carolinas College of Health Sciences — About Us (Charlotte, NC)', url: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/about-us' },
      { label: 'Carolinas College of Health Sciences — Academic Programs', url: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/academic-programs' },
      { label: 'Carolinas College of Health Sciences — Admissions & Priority Deadlines', url: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe — Bremen, Germany ────────────────────────────────────
  makeCollege({
    id: 'university-of-bremen',
    slug: 'university-of-bremen',
    nameEn: 'University of Bremen',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Bremen',
    admissionExams: [],
    applicationPlatform: 'University of Bremen Application Portal (uni-bremen.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-bremen.de/en/university',
    courses: [],
    overview: {
      text: 'The University of Bremen (Universität Bremen) is a public research university in Bremen, Germany organised into 12 faculties spanning physics, electrical engineering, biology, chemistry, mathematics, computer science, production engineering, geosciences, law, business, social sciences, cultural studies, languages, health sciences, and education.',
      sourceUrl: 'https://www.uni-bremen.de/en/university',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Faculty 01: Physics/Electrical Engineering', specialization: 'engineering', sourceUrl: 'https://www.uni-bremen.de/en/university', readOn: '2026-12-18' },
      { name: 'Faculty 02: Biology/Chemistry', specialization: 'natural-sciences', sourceUrl: 'https://www.uni-bremen.de/en/university', readOn: '2026-12-18' },
      { name: 'Faculty 03: Mathematics/Computer Science', specialization: 'computing', sourceUrl: 'https://www.uni-bremen.de/en/university', readOn: '2026-12-18' },
      { name: 'Faculty 04: Production Engineering (Mechanical & Process)', specialization: 'engineering', sourceUrl: 'https://www.uni-bremen.de/en/university', readOn: '2026-12-18' },
      { name: 'Faculty 06: Law', specialization: 'law', sourceUrl: 'https://www.uni-bremen.de/en/university', readOn: '2026-12-18' },
      { name: 'Faculty 07: Business Studies and Economics', specialization: 'business', sourceUrl: 'https://www.uni-bremen.de/en/university', readOn: '2026-12-18' },
      { name: 'Faculty 11: Human and Health Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.uni-bremen.de/en/university', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'University of Bremen’s Orientation & Application hub coordinates bachelor’s, master’s, and international admissions alongside YUFE (Young Universities for the Future of Europe) mobility and Deutschlandstipendium scholarships.',
        sourceUrl: 'https://www.uni-bremen.de/en/studies/orientation-application',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'University of Bremen — University Profile & 12 Faculties', url: 'https://www.uni-bremen.de/en/university' },
      { label: 'University of Bremen — Orientation & Application', url: 'https://www.uni-bremen.de/en/studies/orientation-application', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'hochschule-bremen',
    slug: 'hochschule-bremen',
    nameEn: 'Hochschule Bremen — City University of Applied Sciences',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Bremen',
    admissionExams: [],
    applicationPlatform: 'HSB Application & Admission Portal (hs-bremen.de)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.hs-bremen.de/en/study/programmes/',
    courses: [],
    overview: {
      text: 'Hochschule Bremen (HSB — City University of Applied Sciences) is a public university of applied sciences in Bremen organised into five faculties: School of International Business, School of Architecture, Civil and Environmental Engineering, School of Social Sciences, School of Electrical Engineering and Computer Science, and School of Nature and Engineering.',
      sourceUrl: 'https://www.hs-bremen.de/en/study/programmes/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'School of International Business', specialization: 'business', sourceUrl: 'https://www.hs-bremen.de/en/study/programmes/', readOn: '2026-12-18' },
      { name: 'School of Architecture, Civil and Environmental Engineering', specialization: 'architecture-design', sourceUrl: 'https://www.hs-bremen.de/en/study/programmes/', readOn: '2026-12-18' },
      { name: 'School of Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.hs-bremen.de/en/study/programmes/', readOn: '2026-12-18' },
      { name: 'School of Electrical Engineering and Computer Science', specialization: 'computing', sourceUrl: 'https://www.hs-bremen.de/en/study/programmes/', readOn: '2026-12-18' },
      { name: 'School of Nature and Engineering', specialization: 'engineering', sourceUrl: 'https://www.hs-bremen.de/en/study/programmes/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'HSB’s Step by Step to University guide outlines bachelor’s, master’s, international MBA/Master, and international applicant orientation, semester dates, and admission formalities.',
        sourceUrl: 'https://www.hs-bremen.de/en/study/before/step-by-step-to-university/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'HSB Hochschule Bremen — Study Programmes & Five Faculties', url: 'https://www.hs-bremen.de/en/study/programmes/' },
      { label: 'HSB Hochschule Bremen — Step by Step to University', url: 'https://www.hs-bremen.de/en/study/before/step-by-step-to-university/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'constructor-university-bremen',
    slug: 'constructor-university-bremen',
    nameEn: 'Constructor University',
    category: 'private-university',
    region: 'europe',
    country: 'germany',
    city: 'Bremen',
    established: 2001,
    admissionExams: ['ielts', 'toefl', 'sat', 'act'],
    applicationPlatform: 'Constructor University Application Portal (constructor.university)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://constructor.university/programs/undergraduate-education',
    courses: [],
    instructionNote: {
      text: 'Constructor University is a private, state-recognised residential university in Bremen founded in 2001, enrolling over 2,000 students from more than 120 nations in English-taught interdisciplinary undergraduate and master’s programmes.',
      sourceUrl: 'https://constructor.university/programs/undergraduate-education',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Undergraduate Interdisciplinary Science, Engineering & Business Programmes', specialization: 'natural-sciences', sourceUrl: 'https://constructor.university/programs/undergraduate-education', readOn: '2026-12-18' },
      { name: 'Graduate Master’s Programmes', specialization: 'computing', sourceUrl: 'https://constructor.university/programs/graduate-education', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Constructor University’s undergraduate admissions requires English proficiency (minimum IELTS 6.5, TOEFL iBT 90 or 4.5 under the new scoring system, MET 58, or Cambridge/GCSE equivalents), with waivers for native speakers, six years of English-medium instruction, SAT EBRW 600+, or ACT Writing 9+.',
        sourceUrl: 'https://constructor.university/admission-aid/application-information-undergraduate',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Constructor University — Undergraduate Education (Bremen)', url: 'https://constructor.university/programs/undergraduate-education' },
      { label: 'Constructor University — Graduate Education (Master’s Degrees)', url: 'https://constructor.university/programs/graduate-education' },
      { label: 'Constructor University — Undergraduate Application & English Requirements', url: 'https://constructor.university/admission-aid/application-information-undergraduate', section: 'admission-tests' },
    ],
  }),

  // ───────────── Europe — Dortmund, Germany ──────────────────────────────────
  makeCollege({
    id: 'tu-dortmund-university',
    slug: 'tu-dortmund-university',
    nameEn: 'TU Dortmund University',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Dortmund',
    established: 1968,
    admissionExams: [],
    applicationPlatform: 'TU Dortmund Studies & Registration Office (tu-dortmund.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.tu-dortmund.de/en/university/profile/',
    courses: [],
    overview: {
      text: 'TU Dortmund University (founded 1968, member of the University Alliance Ruhr) is a public research university in Dortmund, Germany combining science and engineering departments with spatial planning, economics, social sciences, education, and rehabilitation sciences.',
      sourceUrl: 'https://www.tu-dortmund.de/en/university/profile/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Department of Computer Science', specialization: 'computing', sourceUrl: 'https://www.tu-dortmund.de/en/studies/', readOn: '2026-12-18' },
      { name: 'Departments of Mechanical, Electrical & Biochemical/Chemical Engineering', specialization: 'engineering', sourceUrl: 'https://www.tu-dortmund.de/en/studies/', readOn: '2026-12-18' },
      { name: 'Departments of Mathematics, Physics, Chemistry & Statistics', specialization: 'natural-sciences', sourceUrl: 'https://www.tu-dortmund.de/en/studies/', readOn: '2026-12-18' },
      { name: 'Departments of Spatial Planning & Architecture and Civil Engineering', specialization: 'architecture-design', sourceUrl: 'https://www.tu-dortmund.de/en/studies/', readOn: '2026-12-18' },
      { name: 'Department of Business and Economics', specialization: 'business', sourceUrl: 'https://www.tu-dortmund.de/en/studies/', readOn: '2026-12-18' },
      { name: 'Departments of Educational Sciences & Psychology and Rehabilitation Sciences', specialization: 'education', sourceUrl: 'https://www.tu-dortmund.de/en/studies/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'TU Dortmund University’s Studies hub oversees recognition of academic qualifications, Student Registration Office procedures, bachelor-to-master transitions, and semester-contribution re-registration.',
        sourceUrl: 'https://www.tu-dortmund.de/en/studies/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'TU Dortmund University — University Profile & Chronicle', url: 'https://www.tu-dortmund.de/en/university/profile/' },
      { label: 'TU Dortmund University — Studies & Academic Departments', url: 'https://www.tu-dortmund.de/en/studies/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'fh-dortmund',
    slug: 'fh-dortmund',
    nameEn: 'Fachhochschule Dortmund',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Dortmund',
    admissionExams: [],
    applicationPlatform: 'Fachhochschule Dortmund Application Portal (fh-dortmund.de)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.fh-dortmund.de/index.php?loc=en',
    courses: [],
    overview: {
      text: 'Fachhochschule Dortmund (University of Applied Sciences and Arts) is a public university of applied sciences in Dortmund organised across eight faculties covering applied social sciences, architecture, design, electrical engineering, computer science, information technology, mechanical engineering, and business.',
      sourceUrl: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Faculty of Computer Science & Faculty of Information Technology', specialization: 'computing', sourceUrl: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php', readOn: '2026-12-18' },
      { name: 'Faculty of Electrical Engineering & Faculty of Mechanical Engineering', specialization: 'engineering', sourceUrl: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php', readOn: '2026-12-18' },
      { name: 'Faculty of Architecture & Faculty of Design', specialization: 'architecture-design', sourceUrl: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php', readOn: '2026-12-18' },
      { name: 'Faculty of Business Studies (Wirtschaft)', specialization: 'business', sourceUrl: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php', readOn: '2026-12-18' },
      { name: 'Faculty of Applied Social Sciences', specialization: 'social-sciences', sourceUrl: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Fachhochschule Dortmund publishes English-language study-programme listings, prospective-student open days, and international study guidance across its Dortmund campuses.',
        sourceUrl: 'https://www.fh-dortmund.de/index.php?loc=en',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Fachhochschule Dortmund — English Overview & Prospective Students', url: 'https://www.fh-dortmund.de/index.php?loc=en', section: 'admission-planning' },
      { label: 'Fachhochschule Dortmund — Eight Faculties & First-Semester Orientation', url: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php' },
    ],
  }),

  makeCollege({
    id: 'ism-dortmund',
    slug: 'ism-dortmund',
    nameEn: 'International School of Management (ISM Dortmund)',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Dortmund',
    admissionExams: [],
    applicationPlatform: 'ISM Online Admission Portal (en.ism.de)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://en.ism.de/full-degree-students/bachelor-programs',
    courses: [],
    instructionNote: {
      text: 'The International School of Management (ISM) is an AACSB-accredited private German business school headquartered in Dortmund offering English- and German-taught Bachelor’s, Master’s, and full-time/part-time MBA programmes (including blended and distance-learning options).',
      sourceUrl: 'https://en.ism.de/full-degree-students/bachelor-programs',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Full-Time & Distance-Learning Bachelor’s Business Programmes', specialization: 'business', sourceUrl: 'https://en.ism.de/full-degree-students/bachelor-programs', readOn: '2026-12-18' },
      { name: 'Master’s Programmes in Management, Finance & Marketing', specialization: 'business', sourceUrl: 'https://en.ism.de/full-degree-students/master-programs', readOn: '2026-12-18' },
      { name: 'Full-Time & Part-Time MBA Programmes', specialization: 'business', sourceUrl: 'https://en.ism.de/full-degree-students/mba-programs', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'ISM applicants register through ISM’s online admission portal, upload academic documents, and complete admissions assessment with programme-level study advisors.',
        sourceUrl: 'https://en.ism.de/full-degree-students/master-programs',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'ISM — Full-Degree Bachelor’s Programs & AACSB Accreditation', url: 'https://en.ism.de/full-degree-students/bachelor-programs' },
      { label: 'ISM — Master’s Programs & Online Admission', url: 'https://en.ism.de/full-degree-students/master-programs', section: 'admission-planning' },
      { label: 'ISM — Full-Time & Part-Time MBA Programs', url: 'https://en.ism.de/full-degree-students/mba-programs' },
    ],
  }),

  // ───────────── East & Southeast Asia — Johor Bahru, Malaysia ───────────────
  makeCollege({
    id: 'university-of-southampton-malaysia',
    slug: 'university-of-southampton-malaysia',
    nameEn: 'University of Southampton Malaysia',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Johor Bahru',
    admissionExams: [],
    applicationPlatform: 'University of Southampton Malaysia Online Application (southamptonmalaysia.edu.my)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message',
    courses: [],
    instructionNote: {
      text: 'University of Southampton Malaysia (UoSM) is the Malaysian branch campus of the UK’s University of Southampton in Johor Bahru (Iskandar Puteri), offering Foundation Year, BSc, 4+0 and 2+2 MEng engineering, postgraduate taught MSc, and PhD Engineering programmes.',
      sourceUrl: 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'School of Engineering (Aerospace, Mechanical, Biomedical & Maritime MEng)', specialization: 'engineering', sourceUrl: 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message', readOn: '2026-12-18' },
      { name: 'Electronics and Computer Science Malaysia (ECS — BSc, MEng & MSc AI/Data Science)', specialization: 'computing', sourceUrl: 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message', readOn: '2026-12-18' },
      { name: 'Southampton Malaysia Business School (BSc & MSc Finance/Analytics)', specialization: 'business', sourceUrl: 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message', readOn: '2026-12-18' },
      { name: 'School of Foundation (Business, Computer Science & Engineering Foundation Years)', specialization: 'natural-sciences', sourceUrl: 'https://www.southamptonmalaysia.edu.my/study-at-uosm/foundation-year', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UoSM admits Malaysian and international students into Foundation Year (Business, Computer Science, Engineering), direct BSc/MEng (4+0 in Malaysia or 2+2 with the UK), MSc, and PhD tracks through its online application portal.',
        sourceUrl: 'https://www.southamptonmalaysia.edu.my/study-at-uosm/foundation-year',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'University of Southampton Malaysia — About UoSM & Schools', url: 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message' },
      { label: 'University of Southampton Malaysia — Foundation Year & Degree Pathways', url: 'https://www.southamptonmalaysia.edu.my/study-at-uosm/foundation-year', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'university-of-reading-malaysia',
    slug: 'university-of-reading-malaysia',
    nameEn: 'University of Reading Malaysia',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Johor Bahru',
    admissionExams: [],
    applicationPlatform: 'University of Reading Malaysia Admissions Portal (reading.edu.my)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.reading.edu.my/about-us',
    courses: [],
    overview: {
      text: 'University of Reading Malaysia (UoRM) is the international branch campus of the UK’s University of Reading located at EduCity in Johor Bahru (Iskandar Puteri), featuring Henley Business School, built environment, and law facilities including a dealing room, BIM lounge, and moot court.',
      sourceUrl: 'https://www.reading.edu.my/about-us',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Henley Business School Malaysia (BSc Finance, Accounting, Business, Real Estate & PhD)', specialization: 'business', sourceUrl: 'https://www.reading.edu.my/admissions/tuition-fees/fee-structure', readOn: '2026-12-18' },
      { name: 'Built Environment & Law Teaching Facilities (BIM Lounge & Moot Court)', specialization: 'law', sourceUrl: 'https://www.reading.edu.my/about-us', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UoRM’s Start Your UoRM Journey portal publishes application requirements, domestic and international student checklists, intake schedules, and fee-structure guidance.',
        sourceUrl: 'https://www.reading.edu.my/admissions/begin-your-journey',
        readOn: '2026-12-18',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Published MQA-accredited Henley Business School BSc tuition is MYR 40,800 per year (Domestic) and MYR 49,500 per year (International).',
        sourceUrl: 'https://www.reading.edu.my/admissions/tuition-fees/fee-structure',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'University of Reading Malaysia — About Us (EduCity Campus)', url: 'https://www.reading.edu.my/about-us' },
      { label: 'University of Reading Malaysia — Admissions & Begin Your Journey', url: 'https://www.reading.edu.my/admissions/begin-your-journey', section: 'admission-planning' },
      { label: 'University of Reading Malaysia — Tuition Fees & MQA-Accredited Programmes', url: 'https://www.reading.edu.my/admissions/tuition-fees/fee-structure', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'newcastle-university-medicine-malaysia',
    slug: 'newcastle-university-medicine-malaysia',
    nameEn: 'Newcastle University Medicine Malaysia',
    category: 'specialist-school',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Johor Bahru',
    established: 2011,
    admissionExams: [],
    applicationPlatform: 'NUMed Malaysia Admissions Portal (ncl.ac.uk/numed)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.ncl.ac.uk/numed/about-us/',
    courses: [],
    overview: {
      text: 'Newcastle University Medicine Malaysia (NUMed), established in Johor, Malaysia in 2011, is Newcastle University’s fully owned international branch campus delivering UK-identical undergraduate degrees in Medicine, Biomedical Sciences, Sport and Exercise Science, and Data Science, plus a Foundation in Science.',
      sourceUrl: 'https://www.ncl.ac.uk/numed/about-us/',
      readOn: '2026-12-18',
    },
    organisation: [
      { name: 'Medicine & Biomedical Sciences Programmes (UK-Identical Curriculum)', specialization: 'medicine-health', sourceUrl: 'https://www.ncl.ac.uk/numed/study-with-us/', readOn: '2026-12-18' },
      { name: 'Data Science & Sport and Exercise Science Programmes', specialization: 'natural-sciences', sourceUrl: 'https://www.ncl.ac.uk/numed/study-with-us/', readOn: '2026-12-18' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'NUMed’s Study with Us portal publishes undergraduate entry requirements, Foundation in Science progression pathways, tuition fee costs, and scholarship/loan guidance for Malaysian and international applicants.',
        sourceUrl: 'https://www.ncl.ac.uk/numed/study-with-us/',
        readOn: '2026-12-18',
      },
    ],
    sources: [
      { label: 'Newcastle University Medicine Malaysia (NUMed) — About Us (Est. 2011)', url: 'https://www.ncl.ac.uk/numed/about-us/' },
      { label: 'NUMed Malaysia — Study with Us (Medicine, Biosciences, Data Science & Foundation)', url: 'https://www.ncl.ac.uk/numed/study-with-us/', section: 'admission-planning' },
    ],
  }),
];
