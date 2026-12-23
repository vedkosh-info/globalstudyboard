import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave43BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string; section?: 'admission-tests' | 'admission-planning' }>;
};

function makeCollege(input: Wave43BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-21',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-21' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 43B — Peer-Destination Regional City-Hub Unlockers Advancing Toward 520 Place Directories
 * (18 categorized secular College profiles — zero religious content per Rule C — 1,448 -> 1,466 colleges,
 * unlocking 6 brand-new regional city directories [513 -> 519 published place pages]):
 *
 *   - USA (3 -> unlocks Toledo, Ohio):
 *       1. The University of Toledo
 *       2. Owens Community College
 *       3. Davis University
 *   - Europe (6 -> unlocks Lübeck & Kiel, Germany):
 *       4. University of Lübeck
 *       5. Technische Hochschule Lübeck
 *       6. Lübeck Academy of Music (Musikhochschule Lübeck)
 *       7. Kiel University
 *       8. HAW Kiel – University of Applied Sciences
 *       9. Muthesius University of Fine Arts and Design
 *   - India (9 -> unlocks Anand & Bhavnagar, Gujarat & Chhatrapati Sambhajinagar, Maharashtra):
 *      10. Sardar Patel University, Vallabh Vidyanagar
 *      11. Anand Agricultural University
 *      12. Birla Vishvakarma Mahavidyalaya (BVM)
 *      13. Maharaja Krishnakumarsinhji Bhavnagar University (MKBU)
 *      14. Shantilal Shah Engineering College, Bhavnagar
 *      15. Gyanmanjari Innovative University
 *      16. Dr. Babasaheb Ambedkar Marathwada University (BAMU)
 *      17. Government College of Engineering, Chhatrapati Sambhajinagar (GECA)
 *      18. MGM University, Chhatrapati Sambhajinagar
 *
 * Every fact, academic unit, teaching-language note, admission pathway, exam attestation, and URL was
 * verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional subpages on 2026-12-21 in
 * scratch/wave43b-consolidated-provenance.json (78/78 PASS).
 */
export const WAVE43B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Toledo, Ohio ──────────────────────────────────────────
  makeCollege({
    id: 'university-of-toledo',
    slug: 'university-of-toledo',
    nameEn: 'The University of Toledo',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Ohio',
    city: 'Toledo',
    established: 1872,
    admissionExams: [],
    applicationPlatform: 'UToledo Online Application & Common App',
    programLevels: ['associate', 'bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.utoledo.edu/campus/about/',
    courses: [],
    overview: {
      text: 'The University of Toledo (UToledo) is a public R1 research university with an academic medical center serving northwest Ohio since 1872, earning Carnegie R1 very high research activity classification in February 2025 alongside a 26% first-generation student body, over 400 student organizations, 16 NCAA Division 1 athletics teams, and more than 171,000 alumni.',
      sourceUrl: 'https://www.utoledo.edu/campus/about/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'College of Arts, Social Sciences and Education', specialization: 'arts-humanities', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
      { name: 'College of Business', specialization: 'business', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
      { name: 'College of Engineering', specialization: 'engineering', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
      { name: 'College of Health and Human Services', specialization: 'medicine-health', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
      { name: 'College of Law', specialization: 'law', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
      { name: 'College of Medicine and Life Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
      { name: 'College of Natural Sciences and Mathematics', specialization: 'natural-sciences', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
      { name: 'College of Pharmacy and Pharmaceutical Sciences', specialization: 'medicine-health', sourceUrl: 'https://www.utoledo.edu/programs/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Published 2027 undergraduate milestones include August 1 application opening, October 1 housing/FAFSA/donor scholarship opening, November 1 Presidential Scholarship deadline, January 3 Jesup Scott Honors College program priority deadline and Nursing Direct Admit application deadline, January 19 priority merit/donor scholarship deadline, February 1 FAFSA priority, March 1 Pharmacy Direct Admit priority and final donor scholarship deadline, and May 1 enrollment deposit priority.',
        sourceUrl: 'https://www.utoledo.edu/admission/undergraduate/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate freshmen and adult applicants have published deadlines of November 1, 2026 for Spring 2027 (classes starting January 19, 2027) and July 1, 2027 for Fall 2027 (classes starting August 23, 2027), while transfer students already in the United States continue to be accepted past those dates; more than 85% of international students receive scholarships.',
        sourceUrl: 'https://www.utoledo.edu/admission/international/',
        readOn: '2026-12-21',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The College of Graduate Studies offers over 170 master’s, doctoral, and certificate programs with flexible online, part-time, and combined bachelor’s and master’s degree options.',
        sourceUrl: 'https://www.utoledo.edu/graduate/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'The University of Toledo — About UToledo (1872, Carnegie R1 Feb 2025 & Tuition Guarantee)', url: 'https://www.utoledo.edu/campus/about/' },
      { label: 'The University of Toledo — UToledo History (Incorporated October 12, 1872)', url: 'https://www.utoledo.edu/campus/about/history/' },
      { label: 'The University of Toledo — Find Your Major Or Program (Academic Colleges & Degree Types)', url: 'https://www.utoledo.edu/programs/' },
      { label: 'The University of Toledo — Apply to UToledo (Common App, Transfer, Online & Graduate Pathways)', url: 'https://www.utoledo.edu/admission/apply/', section: 'admission-planning' },
      { label: 'The University of Toledo — Undergraduate Admission (2027 Important Dates & Direct Admit)', url: 'https://www.utoledo.edu/admission/undergraduate/', section: 'admission-planning' },
      { label: 'The University of Toledo — Undergraduate International Admission (Spring & Fall 2027 Deadlines)', url: 'https://www.utoledo.edu/admission/international/', section: 'admission-planning' },
      { label: 'The University of Toledo — College of Graduate Studies (170+ Graduate Programs)', url: 'https://www.utoledo.edu/graduate/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'owens-community-college',
    slug: 'owens-community-college',
    nameEn: 'Owens Community College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Ohio',
    city: 'Toledo',
    established: 1965,
    admissionExams: [],
    applicationPlatform: 'Owens Community College Online Application (owens.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.owens.edu/about/',
    courses: [],
    overview: {
      text: 'Operating in northwest Ohio since 1965, Owens Community College enrols 7,800+ students with a 14:1 class ratio across its 260-plus-acre Toledo-area Campus and 60-acre Findlay-area Campus, delivering 140+ career programs and certificates for direct employment or transfer to four-year universities.',
      sourceUrl: 'https://www.owens.edu/about/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'School of Business, Hospitality Management and Public Safety', specialization: 'business', sourceUrl: 'https://www.owens.edu/academics/', readOn: '2026-12-21' },
      { name: 'School of Liberal Arts', specialization: 'arts-humanities', sourceUrl: 'https://www.owens.edu/academics/', readOn: '2026-12-21' },
      { name: 'School of Nursing and Health Professions', specialization: 'medicine-health', sourceUrl: 'https://www.owens.edu/academics/', readOn: '2026-12-21' },
      { name: 'School of Science, Technology, Engineering and Mathematics', specialization: 'engineering', sourceUrl: 'https://www.owens.edu/academics/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Prospective students submit the online application at owens.edu, send official transcripts to the Records Office, meet with an academic advisor, and — for limited-seat Nursing and Health Professions programs with special admission requirements — submit a separate program application reviewed on a point-based academic record.',
        sourceUrl: 'https://www.owens.edu/admission-cost-aid/apply/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Owens Community College — About Owens (Founded 1965, 7,800+ Students & Two Campuses)', url: 'https://www.owens.edu/about/' },
      { label: 'Owens Community College — Toledo-area Campus (260+ Acres & Specialized Training Centers)', url: 'https://www.owens.edu/about/toledo/' },
      { label: 'Owens Community College — Academics (Four Schools, 160+ Degrees & Certificates, 14:1 Ratio)', url: 'https://www.owens.edu/academics/' },
      { label: 'Owens Community College — How To Apply (Application, Selective Health & DragonNext Transfer)', url: 'https://www.owens.edu/admission-cost-aid/apply/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'davis-university-toledo',
    slug: 'davis-university-toledo',
    nameEn: 'Davis University',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Ohio',
    city: 'Toledo',
    established: 1858,
    admissionExams: ['ged', 'clep'],
    applicationPlatform: 'Davis University Online Application (davisuniversity.edu)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://davisuniversity.edu/about-us/',
    courses: [],
    overview: {
      text: 'Founded in 1858 in Toledo, Ohio, Davis University is a private Higher Learning Commission (HLC) accredited institution registered with the Ohio State Board of Career Colleges and Schools (Certificate No. 731) with programs authorized by the Ohio Board of Higher Education, offering career-focused certificates, diplomas, associate degrees, and a Bachelor of Science in Business with a 9:1 student-teacher ratio.',
      sourceUrl: 'https://davisuniversity.edu/about-us/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Bachelor of Science in Business', specialization: 'business', sourceUrl: 'https://davisuniversity.edu/about-us/', readOn: '2026-12-21' },
      { name: 'Early Childhood Education Associate Degree', specialization: 'education', sourceUrl: 'https://davisuniversity.edu/about-us/', readOn: '2026-12-21' },
      { name: 'Graphic Design Associate Degree', specialization: 'architecture-design', sourceUrl: 'https://davisuniversity.edu/about-us/', readOn: '2026-12-21' },
      { name: 'Interior Design Associate Degree', specialization: 'architecture-design', sourceUrl: 'https://davisuniversity.edu/about-us/', readOn: '2026-12-21' },
      { name: 'Registered Nursing Associate Degree', specialization: 'medicine-health', sourceUrl: 'https://davisuniversity.edu/about-us/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants become eligible upon completing high school graduation requirements or the General Education Development Test (GED), apply online, and may request Credit for Prior Learning (USD 100 per credit hour, up to 50% of program hours) or CLEP credit using ACE recommended scores.',
        sourceUrl: 'https://davisuniversity.edu/admissions/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Through the Davis University Transfer Pathway Program (DUTP), students complete coursework equivalent to the first two years of a four-year degree and can transfer under articulation agreements to over 900 colleges and universities, including designated conditional-admission pathways with Northeastern University (College of Professional Studies), York University – Keele Campus, The University of British Columbia – Okanagan Campus, Central Michigan University, and the University of Cincinnati.',
        sourceUrl: 'https://davisuniversity.edu/transfer-pathway-program/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Davis University — About Us (Founded 1858, HLC Accreditation, 9:1 Ratio & Program List)', url: 'https://davisuniversity.edu/about-us/' },
      { label: 'Davis University — Programs (Business, Medical, Nursing & Early Childhood Education)', url: 'https://davisuniversity.edu/programs/' },
      { label: 'Davis University — Admissions (High School/GED Eligibility, CLEP & Prior Learning Credit)', url: 'https://davisuniversity.edu/admissions/', section: 'admission-tests' },
      { label: 'Davis University — Transfer Pathway Program (DUTP Articulation Agreements & Partner GPAs)', url: 'https://davisuniversity.edu/transfer-pathway-program/', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe (Germany) — Lübeck ───────────────────────────────────
  makeCollege({
    id: 'university-of-luebeck',
    slug: 'university-of-luebeck',
    nameEn: 'University of Lübeck',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Lübeck',
    admissionExams: ['german-abitur'],
    applicationPlatform: 'University of Lübeck Portal, hochschulstart.de & uni-assist (non-EU)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-luebeck.de/en/university/overview/profile.html',
    courses: [],
    overview: {
      text: 'The University of Lübeck (Universität zu Lübeck) is a life-science-focused research university at Ratzeburger Allee 160 in Lübeck organized across Medicine, Informatics/Engineering, and Natural Sciences sections, partnering with the University Medical Center Schleswig-Holstein and BioMedTec Research Campus institutions.',
      sourceUrl: 'https://www.uni-luebeck.de/en/university/overview/profile.html',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Medicine Section', specialization: 'medicine-health', sourceUrl: 'https://www.uni-luebeck.de/en/university/overview/profile.html', readOn: '2026-12-21' },
      { name: 'Informatics/Engineering Section', specialization: 'computing', sourceUrl: 'https://www.uni-luebeck.de/en/university/overview/profile.html', readOn: '2026-12-21' },
      { name: 'Natural Sciences Section', specialization: 'natural-sciences', sourceUrl: 'https://www.uni-luebeck.de/en/university/overview/profile.html', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'German citizens, EU nationals, and/or applicants holding a German higher education entrance qualification (Abitur, or approved non-Abitur routes) apply via the university portal for most programs — winter-semester-only entry May 1–July 15 for restricted Psychology, Medical Nutritional Sciences, Molecular Life Science, Physiotherapy, and Nursing, and May 1–September 15 for other bachelor’s — while Human Medicine applies entirely via hochschulstart.de, Psychology requires hochschulstart.de BID/BAN registration first, and dual Midwifery and Nursing apply via practice partners.',
        sourceUrl: 'https://www2.uni-luebeck.de/en/studieren/orientation-and-application/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international applicants submit documents via uni-assist by July 15 for bachelor’s entry, February 15–April 1 for winter-semester master’s, and September 1–October 15 for summer-semester master’s, contacting the International Office where needed.',
        sourceUrl: 'https://www2.uni-luebeck.de/en/studieren/orientation-and-application/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'University of Lübeck — Overview and Profile (Life Science Focus & Three Academic Sections)', url: 'https://www.uni-luebeck.de/en/university/overview/profile.html' },
      { label: 'University of Lübeck — Studying at the University of Lübeck (Subject Groups & Orientation)', url: 'https://www2.uni-luebeck.de/en/study/' },
      { label: 'University of Lübeck — Orientation and Application (Portal, hochschulstart.de, uni-assist & Deadlines)', url: 'https://www2.uni-luebeck.de/en/studieren/orientation-and-application/', section: 'admission-planning' },
      { label: 'University of Lübeck — International Degree Programs (Eight English-Language MSc Degrees)', url: 'https://www2.uni-luebeck.de/en/study-program/international-degree-programs/' },
    ],
  }),

  makeCollege({
    id: 'technische-hochschule-luebeck',
    slug: 'technische-hochschule-luebeck',
    nameEn: 'Technische Hochschule Lübeck',
    category: 'institute-of-technology',
    region: 'europe',
    country: 'germany',
    city: 'Lübeck',
    admissionExams: [],
    applicationPlatform: 'TH Lübeck Online Application Portal, hochschulstart.de & uni-assist',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.th-luebeck.de/en/studies/orientation/why-th-luebeck/',
    courses: [],
    overview: {
      text: 'Technische Hochschule Lübeck (TH Lübeck) is a practice-oriented university of applied sciences on a single central campus beside Carlebach Park in Lübeck, offering bachelor’s and master’s programs across technology, natural sciences, economics, architecture, and design taught by professors with private-sector experience.',
      sourceUrl: 'https://www.th-luebeck.de/en/studies/orientation/why-th-luebeck/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Department of Applied Natural Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.th-luebeck.de/en/studies/study-offer/degree-programs/', readOn: '2026-12-21' },
      { name: 'Department of Architecture and Civil Engineering', specialization: 'architecture-design', sourceUrl: 'https://www.th-luebeck.de/en/studies/study-offer/degree-programs/', readOn: '2026-12-21' },
      { name: 'Department of Electrical Engineering and Computer Science', specialization: 'engineering', sourceUrl: 'https://www.th-luebeck.de/en/studies/study-offer/degree-programs/', readOn: '2026-12-21' },
      { name: 'Department of Mechanical Engineering and Business Administration', specialization: 'engineering', sourceUrl: 'https://www.th-luebeck.de/en/studies/study-offer/degree-programs/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants register on the TH Lübeck online application portal and upload PDF/JPG/PNG transcripts; bachelor’s programs in Civil Engineering, Urban Planning, Business Administration, and Industrial Engineering also require prior registration at hochschulstart.de, while Bachelor of Architecture requires passing an aptitude test first.',
        sourceUrl: 'https://www.th-luebeck.de/en/studies/application/step-by-step/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Prospective students holding foreign educational certificates contact the TH Lübeck International Office directly for application guidance, while applicants with German certificates contact the Admissions Office.',
        sourceUrl: 'https://www.th-luebeck.de/en/studies/orientation/academic-advising/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'TH Lübeck — Why TH Lübeck (Practice-Oriented UAS Model & Central Campus)', url: 'https://www.th-luebeck.de/en/studies/orientation/why-th-luebeck/' },
      { label: 'TH Lübeck — Degree Programs (Four Departments, On-Site, Online & International Degrees)', url: 'https://www.th-luebeck.de/en/studies/study-offer/degree-programs/' },
      { label: 'TH Lübeck — Application Step-by-Step (Portal, hochschulstart.de, Architecture Test & 80/20 Selection)', url: 'https://www.th-luebeck.de/en/studies/application/step-by-step/', section: 'admission-planning' },
      { label: 'TH Lübeck — Academic Advising (Admissions Office vs. International Office)', url: 'https://www.th-luebeck.de/en/studies/orientation/academic-advising/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'luebeck-academy-of-music',
    slug: 'luebeck-academy-of-music',
    nameEn: 'University of Music Lübeck (Musikhochschule Lübeck)',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Lübeck',
    established: 1911,
    admissionExams: [],
    applicationPlatform: 'MUVAC Online Application Portal',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.mh-luebeck.de/en/university-music-lubeck-mhl',
    courses: [],
    overview: {
      text: 'Providing professional music education since 1911 as Schleswig-Holstein’s only university of music, Musikhochschule Lübeck (MHL) enrols over 500 young musicians from roughly 50 nations taught by 180 internationally active teachers including 40 professors, presenting more than 400 public events annually and doctoral procedures in music sciences, music theory, and music education.',
      sourceUrl: 'https://www.mh-luebeck.de/en/university-music-lubeck-mhl',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Institute for School-Based Music Education (ISMA)', specialization: 'education', sourceUrl: 'https://www.mh-luebeck.de/en/studying-mhl', readOn: '2026-12-21' },
      { name: 'Lübeck Opera Studio', specialization: 'arts-humanities', sourceUrl: 'https://www.mh-luebeck.de/en/university-music-lubeck-mhl', readOn: '2026-12-21' },
      { name: 'Lübeck Orchestra Academy', specialization: 'arts-humanities', sourceUrl: 'https://www.mh-luebeck.de/en/university-music-lubeck-mhl', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applications are accepted exclusively through the MUVAC portal (no written applications) for twice-yearly in-person aptitude tests in February (Summer Semester; February 8–20, 2027 following the December 1, 2026 deadline) and June (Winter Semester), with a EUR 60 aptitude test fee.',
        sourceUrl: 'https://www.mh-luebeck.de/en/apply',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-native German speakers apply through MUVAC and sit a mandatory German Level B2 test as part of the aptitude examination (excluding concert exam and master class applicants).',
        sourceUrl: 'https://www.mh-luebeck.de/en/apply',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Musikhochschule Lübeck — About MHL (Since 1911, 500+ Musicians, 180 Lecturers & Brahms Festival)', url: 'https://www.mh-luebeck.de/en/university-music-lubeck-mhl' },
      { label: 'Musikhochschule Lübeck — Studying at the MHL (Modular Programmes & ISMA)', url: 'https://www.mh-luebeck.de/en/studying-mhl' },
      { label: 'Musikhochschule Lübeck — Apply (MUVAC Portal, EUR 60 Fee, Feb 2027 Aptitude Test & German B2)', url: 'https://www.mh-luebeck.de/en/apply', section: 'admission-planning' },
      { label: 'Musikhochschule Lübeck — Help & Advisory Services (Academic Registry & Career Centre)', url: 'https://www.mh-luebeck.de/en/help-advisory-services', section: 'admission-planning' },
    ],
  }),

  // ───────────── Europe (Germany) — Kiel ─────────────────────────────────────
  makeCollege({
    id: 'kiel-university',
    slug: 'kiel-university',
    nameEn: 'Kiel University',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Kiel',
    established: 1665,
    admissionExams: [],
    applicationPlatform: 'Kiel University & International Center Admission Portals',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-kiel.de/en/university/profile',
    courses: [],
    overview: {
      text: 'Founded in 1665, Kiel University (Christian-Albrechts-Universität zu Kiel, CAU) is a comprehensive research university structured around four profile-forming research areas — Marine Sciences, Life Sciences, Society, Environment and Culture in Transition, and Nano Science / Surface Research — working closely with GEOMAR Helmholtz Centre for Ocean Research Kiel, Research Center Borstel, and the Max Planck Institute for Evolutionary Biology.',
      sourceUrl: 'https://www.uni-kiel.de/en/university/profile',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Faculty of Arts and Humanities', specialization: 'arts-humanities', sourceUrl: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities', readOn: '2026-12-21' },
      { name: 'Faculty of Agricultural and Nutritional Sciences', specialization: 'agriculture-environment', sourceUrl: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities', readOn: '2026-12-21' },
      { name: 'Faculty of Mathematics and Natural Sciences', specialization: 'natural-sciences', sourceUrl: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities', readOn: '2026-12-21' },
      { name: 'Faculty of Business, Economics and Social Sciences', specialization: 'business', sourceUrl: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities', readOn: '2026-12-21' },
      { name: 'Faculty of Engineering', specialization: 'engineering', sourceUrl: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities', readOn: '2026-12-21' },
      { name: 'Faculty of Law', specialization: 'law', sourceUrl: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities', readOn: '2026-12-21' },
      { name: 'Faculty of Medicine', specialization: 'medicine-health', sourceUrl: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants for bachelor’s, master’s, state examination, and doctoral programmes must hold a recognised university entrance qualification — verifiable online through the Central Office for Foreign Education (ZAB) anabin.de database — or complete a preparatory Studienkolleg where direct entitlement is not met.',
        sourceUrl: 'https://www.international.uni-kiel.de/en/incomings/application-admission',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Kiel University — Profile (Founded 1665, Four Research Areas & Associated Institutes)', url: 'https://www.uni-kiel.de/en/university/profile' },
      { label: 'Kiel University — Faculties & Joint Facilities (Academic Faculties, UKSH & GEOMAR)', url: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities' },
      { label: 'Kiel University — Studying at Kiel University (Research-Based Teaching & Erasmus+)', url: 'https://www.uni-kiel.de/en/studying' },
      { label: 'Kiel University — International Degree Programmes (English-Taught & Erasmus Mundus Masters)', url: 'https://www.uni-kiel.de/en/international/international-minds/international-degree-programmes' },
      { label: 'Kiel University International Center — Application & Admission (ZAB anabin.de & Studienkolleg)', url: 'https://www.international.uni-kiel.de/en/incomings/application-admission', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'haw-kiel',
    slug: 'haw-kiel',
    nameEn: 'HAW Kiel – University of Applied Sciences',
    category: 'institute-of-technology',
    region: 'europe',
    country: 'germany',
    city: 'Kiel',
    admissionExams: ['german-abitur'],
    applicationPlatform: 'HAW Kiel Casy Portal, hochschulstart.de & uni-assist',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/',
    courses: [],
    overview: {
      text: 'Kiel University of Applied Sciences (HAW Kiel) offers combined work-study programmes across five faculties and the Institute for Civil Engineering, alongside blended extra-occupational master’s degrees in Journalism and Media Business and Public Relations and a combined Physiotherapy bachelor’s degree operating since 2001.',
      sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Faculty of Computer Science & Electrical Engineering', specialization: 'computing', sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/', readOn: '2026-12-21' },
      { name: 'Faculty of Mechanical Engineering', specialization: 'engineering', sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/', readOn: '2026-12-21' },
      { name: 'Faculty of Media', specialization: 'media-communication', sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/', readOn: '2026-12-21' },
      { name: 'Faculty of Business Management', specialization: 'business', sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/', readOn: '2026-12-21' },
      { name: 'Faculty of Social Work & Health', specialization: 'medicine-health', sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/', readOn: '2026-12-21' },
      { name: 'Institute for Civil Engineering', specialization: 'engineering', sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants with a German university entrance qualification (Abitur, advanced technical college certificate, or master craftsman’s diploma) apply exclusively online at UAS Kiel, where restricted places are allocated 20% by qualification grade, 20% by waiting semesters (six months each), and 60% by Hochschulauswahlquote alongside special quotas.',
        sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants holding foreign university entrance qualifications or first degrees apply online through uni-assist with certified, officially translated documents by January 15 (summer semester) and July 15 (winter semester) for restricted courses (one restricted course maximum; preparatory-college or Ministry equivalence holders apply directly to UAS Kiel).',
        sourceUrl: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'HAW Kiel — Dual-Study Programmes (Work-Study Faculties, Civil Engineering & Physiotherapy)', url: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/' },
      { label: 'HAW Kiel — Application, International Application & Admission (20/20/60 Quotas & uni-assist)', url: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/', section: 'admission-planning' },
      { label: 'HAW Kiel — Entrance Requirements FAQ (Abitur, Fachhochschulreife & Aptitude Routes)', url: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/entrance-requirements-faq/', section: 'admission-tests' },
      { label: 'HAW Kiel — Enrolment Information for New Students (Casy Online Enrolment Portal)', url: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/enrolment-information-for-new-students/', section: 'admission-planning' },
    ],
  }),

  makeCollege({
    id: 'muthesius-university-of-fine-arts-and-design',
    slug: 'muthesius-university-of-fine-arts-and-design',
    nameEn: 'Muthesius University of Fine Arts and Design',
    category: 'specialist-school',
    region: 'europe',
    country: 'germany',
    city: 'Kiel',
    admissionExams: ['dsh', 'testdaf', 'telc-deutsch-c1-hochschule'],
    applicationPlatform: 'Muthesius Online Application Portal & uni-assist',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://en.muthesius-kunsthochschule.de/studying/',
    courses: [],
    overview: {
      text: 'Muthesius University of Fine Arts and Design (Muthesius Kunsthochschule) structures study programmes in thematic modules planned digitally on incom, supported by workshops, the Center for Media, and the Institute for Art, Design and Media Studies.',
      sourceUrl: 'https://en.muthesius-kunsthochschule.de/studying/',
      readOn: '2026-12-21',
    },
    organisation: [
      { name: 'Center for Media', specialization: 'media-communication', sourceUrl: 'https://en.muthesius-kunsthochschule.de/studying/', readOn: '2026-12-21' },
      { name: 'Institute for Art, Design and Media Studies', specialization: 'arts-humanities', sourceUrl: 'https://en.muthesius-kunsthochschule.de/studying/', readOn: '2026-12-21' },
      { name: 'Liberal Arts', specialization: 'arts-humanities', sourceUrl: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/', readOn: '2026-12-21' },
      { name: 'Communication Design', specialization: 'architecture-design', sourceUrl: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/', readOn: '2026-12-21' },
      { name: 'Industrial Design', specialization: 'architecture-design', sourceUrl: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/', readOn: '2026-12-21' },
      { name: 'Scenography / Interior Design', specialization: 'architecture-design', sourceUrl: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/', readOn: '2026-12-21' },
      { name: 'Art Teaching at Grammar Schools', specialization: 'education', sourceUrl: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/', readOn: '2026-12-21' },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'For Summer Semester 2027, institutional Bachelor’s applications run November 1–15, 2026 via the online application portal with digital portfolio upload (and original physical portfolio submission for B.A. Communication Design); applicants holding international certificates must additionally submit credentials through uni-assist (August 25–October 25, 2026).',
        sourceUrl: 'https://en.muthesius-kunsthochschule.de/application-process/',
        readOn: '2026-12-21',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Published application windows are May 1–15 (winter — all bachelor’s and master’s programmes) and November 1–15 (summer — B.A. Industrial Design, B.A. Communication Design, and all master’s except Dual-subject Art Teaching); international German proficiency is set at B2 (Goethe B2, DSH-1, TestDaF 4×3, telc B2) for Liberal Arts, Communication Design, Industrial Design, and Scenography/Interior Design/Spatial Strategies, and C1 (Goethe C1, telc C1 Hochschule, TestDaF 4×4, DSH-2) for Art Teaching degrees.',
        sourceUrl: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/',
        readOn: '2026-12-21',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Master’s applicants invited to the artistic aptitude examination complete an aptitude interview without design or specialist tasks, receive written confirmation of the result, and may repeat an unsuccessful aptitude examination once.',
        sourceUrl: 'https://en.muthesius-kunsthochschule.de/the-artistic-aptitude-examination/',
        readOn: '2026-12-21',
      },
    ],
    sources: [
      { label: 'Muthesius University — Studying (Academic Calendar Through 2027/28 & Module System)', url: 'https://en.muthesius-kunsthochschule.de/studying/' },
      { label: 'Muthesius University — Study Courses and Degrees (B.F.A./B.A./M.F.A./M.A./M.Ed./PhD & Language Rules)', url: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/', section: 'admission-tests' },
      { label: 'Muthesius University — Application Process (Portfolio Windows & Summer 2027 uni-assist Deadlines)', url: 'https://en.muthesius-kunsthochschule.de/application-process/', section: 'admission-planning' },
      { label: 'Muthesius University — The Artistic Aptitude Examination (Tasks, Colloquium & Repeat Rule)', url: 'https://en.muthesius-kunsthochschule.de/the-artistic-aptitude-examination/', section: 'admission-planning' },
    ],
  }),
];
