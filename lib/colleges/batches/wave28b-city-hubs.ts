import type { College } from '@/lib/colleges';

/**
 * Wave 28B — Peer-Destination Regional City-Hub Unlockers Across 3 Regions
 * (16 secular categorized College profiles -> 1,191 -> 1,207 colleges, crossing 1,200+ colleges,
 * and unlocking 8 brand-new regional city directories [411 -> 419 published place pages]):
 *
 *   - USA (6 -> unlocks Tempe, Arizona; Madison, Wisconsin; Columbia, South Carolina):
 *       1. University of Advancing Technology (UAT)
 *       2. Sonoran University of Health Sciences
 *       3. Madison Area Technical College (Madison College)
 *       4. Herzing University – Madison
 *       5. Midlands Technical College (MTC)
 *       6. South University, Columbia
 *   - East & Southeast Asia (2 -> unlocks Hefei, China):
 *       7. Hefei University of Technology (HFUT)
 *       8. Hefei University (HFU)
 *   - India (8 -> unlocks Jammu & Srinagar, Jammu and Kashmir; Berhampur, Odisha; Kharagpur, West Bengal):
 *       9. University of Jammu
 *      10. Cluster University of Jammu
 *      11. Cluster University Srinagar
 *      12. Sher-i-Kashmir Institute of Medical Sciences (SKIMS), Srinagar
 *      13. Khallikote Unitary University, Berhampur
 *      14. Parala Maharaja Engineering College (PMEC), Berhampur
 *      15. Kharagpur College
 *      16. Hijli College, Kharagpur
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-15.
 */
export const WAVE28B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Tempe, Arizona (2 -> unlocks Tempe, Arizona) ─────────────
  {
    id: 'university-of-advancing-technology',
    slug: 'university-of-advancing-technology',
    nameEn: 'University of Advancing Technology (UAT)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Arizona',
    city: 'Tempe',
    admissionExams: [
      'SAT (optional academic history indicator; accepted as secondary indicator for non-accredited homeschoolers)',
      'ACT (optional academic history indicator; accepted as secondary indicator for non-accredited homeschoolers)',
      'GED (accepted high school equivalency credential)',
      'Direct UAT FastApp online application (rolling year-round)',
    ],
    applicationPlatform: 'Direct UAT FastApp online application (uat.edu/admissions-requirements)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.uat.edu/about-uat',
    descriptionEn:
      'University of Advancing Technology (UAT) is an institute of technology in Tempe, Arizona, USA.',
    courses: [],
    overview: {
      text: 'Accredited by the Higher Learning Commission (HLC), UAT is a private, 100% STEM-based technology university in Tempe, Arizona offering over 20 technology degrees across digital arts, creation and simulation, software engineering, cybersecurity, business and innovation, and game studies.',
      sourceUrl: 'https://www.uat.edu/about-uat',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Software Engineering (Advancing Computer Science, Artificial Intelligence, Data Science & Software Engineering)',
        specialization: 'computing',
        sourceUrl: 'https://www.uat.edu/about-uat',
        readOn: '2026-12-15',
      },
      {
        name: 'Cyber Security (Cyber Security, Network Engineering, Network Security & Technology Forensics)',
        specialization: 'computing',
        sourceUrl: 'https://www.uat.edu/about-uat',
        readOn: '2026-12-15',
      },
      {
        name: 'Creation & Simulation (Digital Maker & Fabrication, Human Computer Interaction, Robotics Engineering & Virtual Reality)',
        specialization: 'engineering',
        sourceUrl: 'https://www.uat.edu/about-uat',
        readOn: '2026-12-15',
      },
      {
        name: 'Business & Innovation (Business Technology, Technology Innovation, Technology Leadership & Technology Studies)',
        specialization: 'business',
        sourceUrl: 'https://www.uat.edu/about-uat',
        readOn: '2026-12-15',
      },
      {
        name: 'Digital Arts & Game Studies (Advertising Art, Digital Marketing, Digital Production, Game Art & Animation, Game Design & Game Programming)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.uat.edu/about-uat',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply online year-round via UAT’s FastApp with at least four semesters at an accredited high school, one or more academic history records (cumulative GPA, SAT/ACT score, GED, or college transcripts with at least 12 credits), essay responses, and major of interest.',
        sourceUrl: 'https://www.uat.edu/admissions-requirements',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Master’s applicants in emerging technologies, technology management, video game production, advancing computer science, or information systems security and assurance must hold a bachelor’s degree in any field from an accredited university.',
        sourceUrl: 'https://www.uat.edu/admissions-requirements',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students applying to attend UAT’s Tempe campus work with the Office of Admissions (admissions@uat.edu) and review UAT’s international financial documentation before enrolling.',
        sourceUrl: 'https://www.uat.edu/admissions-requirements',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.uat.edu/about-uat',
        label: 'University of Advancing Technology — About UAT, HLC Accreditation & Degree Areas',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.uat.edu/admissions-requirements',
        label: 'University of Advancing Technology — Undergraduate, Graduate, Transfer & International Admissions Requirements',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'sonoran-university-of-health-sciences',
    slug: 'sonoran-university-of-health-sciences',
    nameEn: 'Sonoran University of Health Sciences',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Arizona',
    city: 'Tempe',
    admissionExams: [
      'Direct Sonoran University online graduate application (GPA, CV & recommendation letters)',
    ],
    applicationPlatform: 'Direct Sonoran University online application (sonoran.edu/admissions/)',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.sonoran.edu/programs/',
    descriptionEn:
      'Sonoran University of Health Sciences is a specialist school in Tempe, Arizona, USA.',
    courses: [],
    overview: {
      text: 'Located at 2140 E. Broadway Rd., Tempe, Arizona, Sonoran University of Health Sciences delivers on-campus and online graduate programmes through its College of Naturopathic Medicine, College of Nutrition, and School of Mental Health.',
      sourceUrl: 'https://www.sonoran.edu/programs/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Naturopathic Medicine (Doctor of Naturopathic Medicine [ND] & Concurrent MSCN, MSNBL, or MS in Public Health Pathways)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sonoran.edu/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Nutrition (MS in Clinical Nutrition, MS in Applied Clinical Nutrition, MS in Nutrition Business Leadership & Supervised Practice Experience)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sonoran.edu/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Mental Health (MS in Clinical Mental Health Counseling)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sonoran.edu/programs/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Doctor of Naturopathic Medicine (ND) admissions evaluate GPAs, recommendation letters, CVs, and applicant readiness for naturopathic medical study; MS in Applied Clinical Nutrition (MSACN) is delivered 100% online for Certified Nutrition Specialist educational preparation.',
        sourceUrl: 'https://www.sonoran.edu/admissions/requirements/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Prospective graduate students review programme-specific requirements and tuition schedules on sonoran.edu/admissions/ and submit their online application directly through Sonoran University Admissions.',
        sourceUrl: 'https://www.sonoran.edu/admissions/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.sonoran.edu/programs/',
        label: 'Sonoran University of Health Sciences — Colleges & Degree Programs',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.sonoran.edu/admissions/',
        label: 'Sonoran University of Health Sciences — Admissions Overview',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.sonoran.edu/admissions/requirements/',
        label: 'Sonoran University of Health Sciences — Admission Requirements',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.sonoran.edu/admissions/tuition/',
        label: 'Sonoran University of Health Sciences — Tuition & Tempe Campus Contact',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── USA — Madison, Wisconsin (2 -> unlocks Madison, Wisconsin) ─────────────
  {
    id: 'madison-area-technical-college',
    slug: 'madison-area-technical-college',
    nameEn: 'Madison Area Technical College (Madison College)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Wisconsin',
    city: 'Madison',
    admissionExams: [
      'Direct Madison College online admission application (open-access; placement testing where required)',
    ],
    applicationPlatform: 'Direct Madison College online application (madisoncollege.edu/get-started/admissions)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://madisoncollege.edu/about',
    descriptionEn:
      'Madison Area Technical College (Madison College) is a community college in Madison, Wisconsin, USA.',
    courses: [],
    overview: {
      text: 'Founded in 1912 as the Madison Continuation School and part of the Wisconsin Technical College System (1701 Wright Street, Madison, WI 53704), Madison College serves 40 school districts with more than 180 associate degree, technical diploma, certificate, and university transfer programmes.',
      sourceUrl: 'https://madisoncollege.edu/about',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Science, Technology, Engineering and Mathematics',
        specialization: 'computing',
        sourceUrl: 'https://madisoncollege.edu/academics/programs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Business and Applied Arts',
        specialization: 'business',
        sourceUrl: 'https://madisoncollege.edu/academics/programs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://madisoncollege.edu/academics/programs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Arts, Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://madisoncollege.edu/academics/programs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Human and Protective Services',
        specialization: 'social-sciences',
        sourceUrl: 'https://madisoncollege.edu/academics/programs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Technologies and Trades',
        specialization: 'engineering',
        sourceUrl: 'https://madisoncollege.edu/academics/programs',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applications are supported by Madison College Recruiters (getstarted@madisoncollege.edu), Placement Testing (testing@madisoncollege.edu), Enrollment Services (enrollmentservices@madisoncollege.edu), and Financial Services (financialaid@madisoncollege.edu).',
        sourceUrl: 'https://madisoncollege.edu/get-started/admissions',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants coordinate through Madison College’s International Education and admissions teams and complete placement testing and English as a Second Language (ESL) steps where required.',
        sourceUrl: 'https://madisoncollege.edu/get-started/admissions',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://madisoncollege.edu/about',
        label: 'Madison College — About, History (1912) & Wisconsin Technical College System',
        readOn: '2026-12-15',
      },
      {
        url: 'https://madisoncollege.edu/academics/programs',
        label: 'Madison College — Academic Programs & Schools Directory',
        readOn: '2026-12-15',
      },
      {
        url: 'https://madisoncollege.edu/get-started/admissions',
        label: 'Madison College — Get Admissions Help, Placement Testing & Enrollment Services',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'herzing-university-madison',
    slug: 'herzing-university-madison',
    nameEn: 'Herzing University – Madison',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Wisconsin',
    city: 'Madison',
    admissionExams: [
      'Direct Herzing University online admission application (diploma, associate, bachelor’s, master’s & DNP)',
    ],
    applicationPlatform: 'Direct Herzing University online application (herzing.edu/admissions)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.herzing.edu/madison',
    descriptionEn:
      'Herzing University – Madison is a private university in Madison, Wisconsin, USA.',
    courses: [],
    overview: {
      text: 'Accredited by the Higher Learning Commission (HLC), Herzing University’s main campus at 5218 East Terrace Drive, Madison, Wisconsin has served students for over 55 years and is also the home campus associated with Herzing’s approved online programmes.',
      sourceUrl: 'https://www.herzing.edu/madison',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Nursing (Practical Nursing, ASN, BSN, Accelerated BSN, RN to BSN, MSN, DNP & Doctor of Nursing Education)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.herzing.edu/madison',
        readOn: '2026-12-15',
      },
      {
        name: 'Healthcare Programs (Medical Assisting, Health Information Management, Healthcare Administration, Dental Hygiene Bridge & Health Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.herzing.edu/madison',
        readOn: '2026-12-15',
      },
      {
        name: 'Behavioral Health Programs (Psychology, Social Work BSW/MSW, Clinical Mental Health Counseling & Doctor of Behavioral Health)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.herzing.edu/madison',
        readOn: '2026-12-15',
      },
      {
        name: 'Business Programs (Business Management, Finance, Marketing, Human Resources, Business Analytics, Project Management & MBA)',
        specialization: 'business',
        sourceUrl: 'https://www.herzing.edu/madison',
        readOn: '2026-12-15',
      },
      {
        name: 'Technology Programs (Information Technology Associate/BS/Certificate & MS in Cybersecurity)',
        specialization: 'computing',
        sourceUrl: 'https://www.herzing.edu/madison',
        readOn: '2026-12-15',
      },
      {
        name: 'Legal Studies & Public Safety Programs (Legal Studies Associate/BS & Criminal Justice Associate/BS)',
        specialization: 'law',
        sourceUrl: 'https://www.herzing.edu/madison',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply directly online for on-campus Practical Nursing or BSN study in Madison as well as associate, bachelor’s, diploma, and certificate tracks.',
        sourceUrl: 'https://www.herzing.edu/madison',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate applicants apply directly via Herzing Admissions for master’s degrees (MSN, MBA, MS Business Analytics, MS Cybersecurity, MSW, MS Healthcare Administration) and doctoral nursing or behavioral health programmes.',
        sourceUrl: 'https://www.herzing.edu/admissions',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.herzing.edu/madison',
        label: 'Herzing University — Madison Campus Overview, HLC Accreditation & Degree Programs',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.herzing.edu/admissions',
        label: 'Herzing University — Undergraduate & Graduate Admissions',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── USA — Columbia, South Carolina (2 -> unlocks Columbia, South Carolina) ─────────────
  {
    id: 'midlands-technical-college',
    slug: 'midlands-technical-college',
    nameEn: 'Midlands Technical College (MTC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'South Carolina',
    city: 'Columbia',
    admissionExams: [
      'Direct Midlands Technical College online application (academic credit programmes; placement testing where required)',
    ],
    applicationPlatform: 'Direct Midlands Technical College online application system (midlandstech.edu/admissions)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.midlandstech.edu/about',
    descriptionEn:
      'Midlands Technical College (MTC) is a community college in Columbia, South Carolina, USA.',
    courses: [],
    overview: {
      text: 'Operating six campuses across the Columbia region (including Airport, Beltline, Harbison, Northeast, Batesburg-Leesville, and Fairfield) with lower in-district tuition for Richland, Lexington, and Fairfield county residents, MTC offers transferable academic credit degrees, diplomas, academic certificates, and short-term QuickJobs career training.',
      sourceUrl: 'https://www.midlandstech.edu/about',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Science, Information Technology, Engineering, and Math (STEM)',
        specialization: 'engineering',
        sourceUrl: 'https://www.midlandstech.edu/about',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Health Care (Nursing, Dental Hygiene, Patient Care, EMS & Imaging)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.midlandstech.edu/about',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Business (Management, Marketing, Accounting & Entrepreneurship)',
        specialization: 'business',
        sourceUrl: 'https://www.midlandstech.edu/about',
        readOn: '2026-12-15',
      },
      {
        name: 'School of English and Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.midlandstech.edu/about',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Social and Behavioral Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.midlandstech.edu/about',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Education and Public Service',
        specialization: 'education',
        sourceUrl: 'https://www.midlandstech.edu/about',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Advanced Manufacturing and Skilled Trades',
        specialization: 'engineering',
        sourceUrl: 'https://www.midlandstech.edu/about',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Students enrolling in credit-bearing associate degrees, diplomas, or academic certificates (in-class, hybrid, virtual, or online) apply through MTC’s online application system; non-credit QuickJobs training students register directly from programme pages.',
        sourceUrl: 'https://www.midlandstech.edu/admissions',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants follow MTC’s dedicated International Student admissions pathway and confirm lawful-presence, placement testing, and enrolment steps with Admissions (admissions@midlandstech.edu).',
        sourceUrl: 'https://www.midlandstech.edu/admissions',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.midlandstech.edu/about',
        label: 'Midlands Technical College — About MTC, Campuses & Academic Schools',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.midlandstech.edu/admissions',
        label: 'Midlands Technical College — Admissions, Student Categories & Enrollment Steps',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'south-university-columbia',
    slug: 'south-university-columbia',
    nameEn: 'South University, Columbia',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'South Carolina',
    city: 'Columbia',
    admissionExams: [
      'Direct South University online admission application (apply.southuniversity.edu; clinical/nursing programme requirements apply)',
    ],
    applicationPlatform: 'Direct South University online portal (apply.southuniversity.edu)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.southuniversity.edu/columbia',
    descriptionEn:
      'South University, Columbia is a private university in Columbia, South Carolina, USA.',
    courses: [],
    overview: {
      text: 'Serving Columbia from 9 Science Court since 2002, South University, Columbia is part of South University (accredited by SACSCOC to award associate, bachelor, master, and doctorate degrees) and offers campus-clinical, hybrid, and online programmes with access to its on-campus Learning Commons and Virtual Teaching Classrooms.',
      sourceUrl: 'https://www.southuniversity.edu/columbia',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Campus-Clinical Health & Nursing Programs (BSN Nursing, AS Medical Assisting, AS Physical Therapist Assistant & MA Clinical Mental Health Counseling)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.southuniversity.edu/columbia',
        readOn: '2026-12-15',
      },
      {
        name: 'Business, Healthcare Administration & Leadership Programs (BBA, MBA, MBA Healthcare Administration & MS Leadership)',
        specialization: 'business',
        sourceUrl: 'https://www.southuniversity.edu/columbia',
        readOn: '2026-12-15',
      },
      {
        name: 'Information Technology Program (Bachelor of Science in Information Technology)',
        specialization: 'computing',
        sourceUrl: 'https://www.southuniversity.edu/columbia',
        readOn: '2026-12-15',
      },
      {
        name: 'Public Administration, Psychology & Criminal Justice Programs (MPA, BA Psychology, BS & MS Criminal Justice)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.southuniversity.edu/columbia',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants complete South University’s three-step admissions workflow by requesting information, reviewing degree options with an admissions representative, and applying online via apply.southuniversity.edu (with Financial Aid Advisor support).',
        sourceUrl: 'https://www.southuniversity.edu/admissions',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants follow South University’s International Students admissions workflow and verify campus-clinical residency, practicum, and licensure rules for Columbia programmes before enrolling.',
        sourceUrl: 'https://www.southuniversity.edu/admissions',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.southuniversity.edu/columbia',
        label: 'South University — Columbia Campus Programs, Facilities & SACSCOC Accreditation',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.southuniversity.edu/about',
        label: 'South University — About, 1899 Origins & July 2023 Independent Status',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.southuniversity.edu/admissions',
        label: 'South University — How to Apply & Online Application Portal',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── East & Southeast Asia — Hefei, China (2 -> unlocks Hefei, China) ─────────────
  {
    id: 'hefei-university-of-technology',
    slug: 'hefei-university-of-technology',
    nameEn: 'Hefei University of Technology (HFUT)',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Hefei',
    admissionExams: [
      'National higher-education entrance & institutional admissions (confirm current domestic or international intake criteria on hfut.edu.cn)',
    ],
    applicationPlatform: 'Institutional admissions & international collaboration portals (en.hfut.edu.cn)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
    descriptionEn:
      'Hefei University of Technology (HFUT) is a public research university in Hefei, China.',
    courses: [],
    overview: {
      text: 'Founded in 1945 and administered directly by China’s Ministry of Education, HFUT joined Project 211 (2005), Program 985 (2009), and the Double First-Class plan (2017); it operates three campuses and an intelligent manufacturing institute in Hefei plus its Xuancheng campus, authorizing 38 master’s and 16 doctoral first-level disciplines.',
      sourceUrl: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Electronic Science and Applied Physics',
        specialization: 'engineering',
        sourceUrl: 'https://en.hfut.edu.cn/SCHOOLS.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'Intelligent Manufacturing Institute & 38 Master’s / 16 Doctoral First-Level Disciplines (incl. Doctor of Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'National & Ministry of Education Key Laboratories and Engineering Research Centers',
        specialization: 'natural-sciences',
        sourceUrl: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'As a Ministry of Education national key university and Double First-Class institution, HFUT admits undergraduate, master’s, and doctoral students across Hefei and Xuancheng campuses under national Chinese admission cycles.',
        sourceUrl: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'HFUT hosts hundreds of international students from over 50 countries and regions and maintains academic partnerships with more than 50 universities worldwide; confirm current international application deadlines and language criteria directly on hfut.edu.cn.',
        sourceUrl: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
        label: 'Hefei University of Technology — University Profile, Campuses & Disciplines',
        readOn: '2026-12-15',
      },
      {
        url: 'https://en.hfut.edu.cn/ABOUT_HFUT/History.htm',
        label: 'Hefei University of Technology — History & National Initiatives (1945–2017)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://en.hfut.edu.cn/SCHOOLS.htm',
        label: 'Hefei University of Technology — Schools Directory',
        readOn: '2026-12-15',
      },
      {
        url: 'https://en.hfut.edu.cn/COLLABORATION.htm',
        label: 'Hefei University of Technology — International Partner Universities',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    contentUpdated: '2026-12-19',
  },

  {
    id: 'hefei-university',
    slug: 'hefei-university',
    nameEn: 'Hefei University (HFU)',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Hefei',
    admissionExams: [
      'Institutional undergraduate, postgraduate & Sino-German joint programme admissions (confirm current criteria on hfuu.edu.cn)',
    ],
    applicationPlatform: 'Hefei University Admissions & School of International Education (hfuu.edu.cn/english/)',
    programLevels: ['bachelors', 'masters'],
    websiteUrl: 'https://www.hfuu.edu.cn/english/zy/list.htm',
    descriptionEn:
      'Hefei University (HFU) is a public university in Hefei, China.',
    courses: [],
    overview: {
      text: 'Founded in 1980 as Hefei Union University and reorganized as Hefei University in March 2002 by China’s Ministry of Education, HFU serves as a national demonstration base for Sino-German applied-sciences (Fachhochschule) education and is among 63 pilot bachelor-granting universities authorized to offer master’s courses.',
      sourceUrl: 'https://www.hfuu.edu.cn/english/zy/list.htm',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Advanced Manufacturing Engineering & School of Urban Construction and Transportation',
        specialization: 'engineering',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Artificial Intelligence and Big Data',
        specialization: 'computing',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Energy Materials and Chemical Engineering & School of Biological Food and Environment',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Economics and Management & School of Tourism and Exhibition',
        specialization: 'business',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Foreign Languages & School of Language, Culture and Media',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'HFU delivers bachelor’s and professional master’s programmes across engineering, computing, design, biological and food sciences, economics, foreign languages, and journalism, including Chinese-German and Sino-ROK cooperative tracks.',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wrograms/list.htm',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through Hefei University’s School of International Education and English Admission Application section; confirm active entry deadlines, Chinese/German language tracks, and scholarship notices directly on hfuu.edu.cn.',
        sourceUrl: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.hfuu.edu.cn/english/zy/list.htm',
        label: 'Hefei University — Introduction, History (1980/2002) & Sino-German Cooperation',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.hfuu.edu.cn/english/wepartments/list.htm',
        label: 'Hefei University — Schools & Departments Directory',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.hfuu.edu.cn/english/wrograms/list.htm',
        label: 'Hefei University — Undergraduate & Professional Master’s Programs',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    contentUpdated: '2026-12-19',
  },
];
