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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    englishTaught: false,
    websiteUrl: 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
    descriptionEn:
      'Hefei University of Technology (HFUT) is a public research university in Hefei, China.',
    courses: [],
    instructionNote: {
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
    englishTaught: false,
    websiteUrl: 'https://www.hfuu.edu.cn/english/zy/list.htm',
    descriptionEn:
      'Hefei University (HFU) is a public university in Hefei, China.',
    courses: [],
    instructionNote: {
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
  },

  // ───────────── India — Jammu, Jammu and Kashmir (2 -> unlocks Jammu, J&K) ─────────────
  {
    id: 'university-of-jammu',
    slug: 'university-of-jammu',
    nameEn: 'University of Jammu',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Jammu and Kashmir',
    city: 'Jammu',
    admissionExams: [
      'University of Jammu UG, PG, MBA, BA LLB & Ph.D. admissions (confirm active national/institutional criteria on jammuuniversity.ac.in)',
    ],
    applicationPlatform: 'University of Jammu Admissions Portal (jammuuniversity.ac.in/academics/academics-ju)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.jammuuniversity.ac.in/university/about-university',
    descriptionEn:
      'University of Jammu is a public university in Jammu, Jammu and Kashmir, India.',
    courses: [],
    instructionNote: {
      text: 'Established in 1969 under the Kashmir and Jammu Universities Act 1969 following bifurcation of the erstwhile University of Jammu and Kashmir, the University of Jammu holds NAAC A++ accreditation and confers degrees across its Jammu Tawi campus, offsite campuses, and affiliated colleges.',
      sourceUrl: 'https://www.jammuuniversity.ac.in/university/about-university',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Sciences & Faculty of Life Sciences (Biotechnology, Botany, Chemistry, Environmental Science, Geography, Geology, Human Genetics, Physics, Electronics, Remote Sensing & GIS, Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Mathematical Science (Mathematics, Statistics & Computer Science & IT)',
        specialization: 'mathematics',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Engineering (University Institute of Engineering and Technology, Kathua)',
        specialization: 'engineering',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Business Studies (The Business School, School of Hospitality & Tourism Management, Commerce & ICCCR & HRM)',
        specialization: 'business',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Law (Department of Law & The Law School)',
        specialization: 'law',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Social Science, Faculty of Arts/Oriental Languages, Faculty of Education, Faculty of Medicine & Faculty of Music and Fine Arts',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/faculties',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants use the University of Jammu’s official UG Admission, PG Admission, MBA Admission (2026–27), BA LLB, B.Ed., and Ph.D. portals linked under Academics (helpdesk@jammuuniversity.ac.in), alongside NEP and Academic Bank of Credits (ABC) registration.',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/academics-ju',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants follow the dedicated Admission: International Students section on jammuuniversity.ac.in and verify equivalence, visa, and programme eligibility directly with the university.',
        sourceUrl: 'https://www.jammuuniversity.ac.in/academics/academics-ju',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.jammuuniversity.ac.in/university/about-university',
        label: 'University of Jammu — About University (1969 Act & NAAC A++)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.jammuuniversity.ac.in/academics/faculties',
        label: 'University of Jammu — Faculties & Academic Departments',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.jammuuniversity.ac.in/academics/academics-ju',
        label: 'University of Jammu — Academics, Admissions & International Student Links',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'cluster-university-of-jammu',
    slug: 'cluster-university-of-jammu',
    nameEn: 'Cluster University of Jammu',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Jammu and Kashmir',
    city: 'Jammu',
    admissionExams: [
      'CLUJET (Cluster University of Jammu Entrance Test for PG & Integrated programmes)',
      '10+2 Merit-Based Admission via Samarth eGov (FYUGP 2026–27; confirm active cycle notices on clujammu.ac.in)',
    ],
    applicationPlatform: 'Cluster University of Jammu & Samarth eGov portal (clujammu.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://clujammu.ac.in/v1/about-us.php',
    descriptionEn:
      'Cluster University of Jammu is a public university in Jammu, Jammu and Kashmir, India.',
    courses: [],
    instructionNote: {
      text: 'Established under the Srinagar and Jammu Cluster Universities Act 2016 (assent 8 July 2016; set up 1 March 2017) under the Centrally Sponsored RUSA scheme and recognized under UGC Section 2(f), Cluster University of Jammu brings together five constituent colleges across university schools.',
      sourceUrl: 'https://clujammu.ac.in/v1/about-us.php',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Sciences (Mathematics, Chemistry, Physics, Geology, Botany & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://clujammu.ac.in/v1/science-school.php',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Humanities and Liberal Arts (4-Year NEP UG Honours & 2-Year PG in English and Linguistics & Literature)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://clujammu.ac.in/v1/arts-school.php',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Teacher Education (3-Year NCTE-Framed B.Ed.–M.Ed. Integrated Programme at Govt. College of Education)',
        specialization: 'education',
        sourceUrl: 'https://clujammu.ac.in/v1/education-school.php',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Engineering and Computer Technology (established 2017 at Govt. P.G. College for Women, Gandhi Nagar)',
        specialization: 'engineering',
        sourceUrl: 'https://clujammu.ac.in/v1/eng-school.php',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Four-Year Undergraduate Programme (FYUGP 2026–27) admissions in Jammu & Kashmir Government Degree Colleges use the Non-CUET (10+2 Merit-Based) admission system via the Samarth eGov portal alongside ABC ID registration on DigiLocker.',
        sourceUrl: 'https://clujammu.ac.in/v1/about-us.php',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate and Integrated programme admissions run through the university’s CLUJET entrance test (clujet@clujammu.ac.in), alongside separate ITEP and Ph.D. selection notifications published on clujammu.ac.in.',
        sourceUrl: 'https://clujammu.ac.in/v1/about-us.php',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://clujammu.ac.in/v1/about-us.php',
        label: 'Cluster University of Jammu — About Us (2016 Act, RUSA, UGC 2(f) & 2026–27 Admission Notices)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://clujammu.ac.in/v1/science-school.php',
        label: 'Cluster University of Jammu — School of Sciences',
        readOn: '2026-12-15',
      },
      {
        url: 'https://clujammu.ac.in/v1/arts-school.php',
        label: 'Cluster University of Jammu — School of Humanities and Liberal Arts',
        readOn: '2026-12-15',
      },
      {
        url: 'https://clujammu.ac.in/v1/education-school.php',
        label: 'Cluster University of Jammu — School of Teacher Education',
        readOn: '2026-12-15',
      },
      {
        url: 'https://clujammu.ac.in/v1/eng-school.php',
        label: 'Cluster University of Jammu — School of Engineering and Computer Technology',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── India — Srinagar, Jammu and Kashmir (2 -> unlocks Srinagar, J&K) ─────────────
  {
    id: 'cluster-university-srinagar',
    slug: 'cluster-university-srinagar',
    nameEn: 'Cluster University Srinagar',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Jammu and Kashmir',
    city: 'Srinagar',
    admissionExams: [
      'Class 12 Merit & Cluster University Srinagar General Aptitude Test (confirm active NEP UG/PG/Integrated notices on cusrinagar.edu.in)',
    ],
    applicationPlatform: 'Cluster University Srinagar Admissions Portal (cusrinagar.edu.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.cusrinagar.edu.in/Home/AboutCUS',
    descriptionEn:
      'Cluster University Srinagar is a public university in Srinagar, Jammu and Kashmir, India.',
    courses: [],
    instructionNote: {
      text: 'Established as an independent state university under the Srinagar and Jammu Cluster Universities Act 2016 (passed 8 July 2016) with RUSA funding, Cluster University Srinagar pools five constituent colleges — Amar Singh College, Sri Pratap College, Govt. College for Women (M. A. Road), Govt. Degree College (Bemina), and Govt. College of Education.',
      sourceUrl: 'https://www.cusrinagar.edu.in/Home/AboutCUS',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Social Sciences (SSS — Abdul Ahad Azad Memorial Degree College: Integrated Political Science, Business Administration BBA/MBA, History & Commerce; Professional BBA; Honours Political Science, History & Commerce)',
        specialization: 'business',
        sourceUrl: 'https://www.cusrinagar.edu.in/Course/CUSCourses',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Sciences (SSC — Sri Pratap College: Chemistry, Botany, Bio-Chemistry, Environmental Science, IT, Physics, Geography & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.cusrinagar.edu.in/Course/CUSCourses',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Humanities and Liberal Arts (SHA — Amar Singh College: Integrated Economics, Geography & English; Professional BCA; Honours History, Geography, English, Commerce & Economics)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cusrinagar.edu.in/Course/CUSCourses',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Engineering & Technology (SET — Govt. College for Women: BCA/MCA Integrated, BCA & Journalism and Mass Communication)',
        specialization: 'computing',
        sourceUrl: 'https://www.cusrinagar.edu.in/Course/CUSCourses',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Education (STE — Institute of Advanced Studies in Education: B.A. B.Ed., B.Sc. B.Ed., B.Ed.–M.Ed., B.Ed. & M.Ed.)',
        specialization: 'education',
        sourceUrl: 'https://www.cusrinagar.edu.in/Course/CUSCourses',
        readOn: '2026-12-15',
      },
      {
        name: 'Postgraduate Departments (AI & Machine Learning, Bio-Chemistry, Botany, Business Management, Chemistry, Commerce, Computer Application, Data Science, Economics, Education, English, Environmental Science, Geography, History, IT, Journalism & Mass Communication, Music, Physics, Political Science & Zoology)',
        specialization: 'computing',
        sourceUrl: 'https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'CUS’s About page notes undergraduate admission based on Class 12 marks and integrated-programme admission weighted 50% on combined Class 10 and Class 12 marks plus 50% on the General Aptitude Test (General English, Reasoning, and Basic Mathematics); confirm active 2026 NEP UG/Integrated notices on cusrinagar.edu.in.',
        sourceUrl: 'https://www.cusrinagar.edu.in/Home/AboutCUS',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate and Ph.D. applicants apply through the Directorate of Admissions (P.G. Admissions-2026) on cusrinagar.edu.in across CUS’s 20 listed postgraduate departments.',
        sourceUrl: 'https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.cusrinagar.edu.in/Home/AboutCUS',
        label: 'Cluster University Srinagar — About CUS, Constituent Colleges & Admission Criteria',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.cusrinagar.edu.in/Course/CUSCourses',
        label: 'Cluster University Srinagar — Schools, Constituent Colleges & Courses',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments',
        label: 'Cluster University Srinagar — Postgraduate Departments Directory',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'skims-srinagar',
    slug: 'skims-srinagar',
    nameEn: 'Sher-i-Kashmir Institute of Medical Sciences (SKIMS), Srinagar',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Jammu and Kashmir',
    city: 'Srinagar',
    admissionExams: [
      'SKIMS statutory medical, postgraduate, super-specialty, nursing & allied-health admissions (confirm active national/UT counselling rules on skims.ac.in)',
    ],
    applicationPlatform: 'SKIMS Academics & Admissions portal (skims.ac.in/index.php/academics/admissions.html)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.skims.ac.in/index.php/home/about-us.html',
    descriptionEn:
      'Sher-i-Kashmir Institute of Medical Sciences (SKIMS), Srinagar is a specialist school in Srinagar, Jammu and Kashmir, India.',
    courses: [],
    instructionNote: {
      text: 'Construction at Soura, Srinagar began in 1976, the institute was partially commissioned on 5 December 1982, and Sher-i-Kashmir Institute of Medical Sciences (SKIMS) received Deemed University status by an Act of Legislature on 19 August 1983 for postgraduate medical training, research, and patient care.',
      sourceUrl: 'https://www.skims.ac.in/index.php/home/about-us.html',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Graduate Medical, Nursing & Allied Technology Courses (M.B.B.S., B.Sc. Nursing & B.Sc. Radiation, Radiology & Imaging, Anesthesia/OT, Medical Lab, Medical & Perfusionist Technology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.skims.ac.in/index.php/academics/training/graduate-courses.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Post Graduate (MD / MS) Specialties (General Medicine, General Surgery, Anesthesiology, Microbiology, Pathology, Radiotherapy, Radio-Diagnosis, Pediatrics, Community Medicine, OB-GYN, Hospital Administration, Orthopedics & Ophthalmology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.skims.ac.in/index.php/academics/training/post-graduate.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Post-Doctoral (DM / M.Ch.) Specialties (Cardiology, Gastroenterology, Endocrinology, Medical Oncology, Neurology, CVTS, Neurosurgery, Plastic & Reconstructive Surgery, Pediatric Surgery & Urology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.skims.ac.in/index.php/academics/training/post-doctoral.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Diplomat of National Board (DNB) Specialties (Radio-Diagnosis & Imaging & Nuclear Medicine)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.skims.ac.in/index.php/academics/training/dnb.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Doctoral (Ph.D.) Specialties (Clinical Biochemistry, Clinical Pharmacology, Immunology & Molecular Medicine & Nuclear Medicine)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.skims.ac.in/index.php/academics/training/doctoral.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'SKIMS publishes admission and joining notices for 4-year B.Sc. Nursing, 3-year B.Sc. Technology, and Paramedical Internship programmes under Academics Admissions on skims.ac.in; verify active cycle notices before applying.',
        sourceUrl: 'https://www.skims.ac.in/index.php/academics/admissions.html',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate admission, registration, and joining notices for MD/MS/Diploma, DM/M.Ch./DrNB, M.Sc. Nursing, and M.Sc. Technology programmes are issued under SKIMS Academics Admissions.',
        sourceUrl: 'https://www.skims.ac.in/index.php/academics/admissions.html',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.skims.ac.in/index.php/home/about-us.html',
        label: 'SKIMS Srinagar — About Us (1982 Commissioning & 1983 Deemed University Act)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.skims.ac.in/index.php/academics/training/graduate-courses.html',
        label: 'SKIMS Srinagar — Graduate Courses (MBBS, B.Sc. Nursing & Technology)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.skims.ac.in/index.php/academics/training/post-graduate.html',
        label: 'SKIMS Srinagar — Post Graduate (MD/MS) Courses',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.skims.ac.in/index.php/academics/training/post-doctoral.html',
        label: 'SKIMS Srinagar — Post-Doctoral (DM/M.Ch.) Courses',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.skims.ac.in/index.php/academics/training/doctoral.html',
        label: 'SKIMS Srinagar — Doctoral (Ph.D.) Courses',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.skims.ac.in/index.php/academics/training/dnb.html',
        label: 'SKIMS Srinagar — DNB Courses',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.skims.ac.in/index.php/academics/admissions.html',
        label: 'SKIMS Srinagar — Admissions Notices Portal',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── India — Berhampur, Odisha (2 -> unlocks Berhampur, Odisha) ─────────────
  {
    id: 'khallikote-unitary-university-berhampur',
    slug: 'khallikote-unitary-university-berhampur',
    nameEn: 'Khallikote Unitary University, Berhampur',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Odisha',
    city: 'Berhampur',
    admissionExams: [
      'Khallikote Unitary University UG, PG & Self-Financing online admissions (confirm active Odisha SAMS/university cycle notices on kuu.ac.in)',
    ],
    applicationPlatform: 'Khallikote Unitary University Online Portal (kuu.ac.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://kuu.ac.in/history/',
    descriptionEn:
      'Khallikote Unitary University, Berhampur is a public university in Berhampur, Odisha, India.',
    courses: [],
    instructionNote: {
      text: 'Tracing its origins to a Zilla School founded in 1856 (Intermediate Union College in 1878, Khallikote College in August 1893, degree classes in 1944, government management in 1971, autonomy in 1990, UGC CPE in 2006, and NAAC A Grade in January 2017), Khallikote Unitary University operates in Berhampur, Odisha.',
      sourceUrl: 'https://kuu.ac.in/history/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Science Departments (Biotechnology, Botany, Chemistry, Geology, Computer Science, Mathematics, Physics, Zoology & EVS)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://kuu.ac.in/syllabus-ug/',
        readOn: '2026-12-15',
      },
      {
        name: 'Arts & Humanities Departments (English, Education, Hindi, History, Odia, Philosophy, Political Science, Economics, Anthropology & Statistics)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://kuu.ac.in/syllabus-ug/',
        readOn: '2026-12-15',
      },
      {
        name: 'Undergraduate Commerce & Self-Financing Programmes (Commerce Honours, BBA, B.Sc. ETC & B.Ed.)',
        specialization: 'business',
        sourceUrl: 'https://kuu.ac.in/syllabus-ug/',
        readOn: '2026-12-15',
      },
      {
        name: 'Postgraduate Commerce & Self-Financing Programmes (PG Commerce, MBA-FM, MFA, MCA & M.Sc. ETC)',
        specialization: 'computing',
        sourceUrl: 'https://kuu.ac.in/syllabus-pg/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate syllabi span Science, Arts, Commerce Honours, and Self-Financing (B.Ed., B.Sc. ETC, BBA) subjects; confirm active regular undergraduate admission notifications on kuu.ac.in.',
        sourceUrl: 'https://kuu.ac.in/syllabus-ug/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'For Self-Financing programmes (2026–27), applicants follow the online application procedure on kuu.ac.in/admission-for-self-finance/ — reviewing the prospectus, depositing the prescribed application fee, uploading documents, and retaining the confirmation receipt before the published deadline.',
        sourceUrl: 'https://kuu.ac.in/admission-for-self-finance/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://kuu.ac.in/history/',
        label: 'Khallikote Unitary University — History (1856–2017) & Campus Overview',
        readOn: '2026-12-15',
      },
      {
        url: 'https://kuu.ac.in/syllabus-ug/',
        label: 'Khallikote Unitary University — Undergraduate Subjects & Syllabi',
        readOn: '2026-12-15',
      },
      {
        url: 'https://kuu.ac.in/syllabus-pg/',
        label: 'Khallikote Unitary University — Postgraduate & Self-Financing Subjects',
        readOn: '2026-12-15',
      },
      {
        url: 'https://kuu.ac.in/admission-for-self-finance/',
        label: 'Khallikote Unitary University — 2026–27 Self-Financing Admission Steps',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'parala-maharaja-engineering-college-berhampur',
    slug: 'parala-maharaja-engineering-college-berhampur',
    nameEn: 'Parala Maharaja Engineering College (PMEC), Berhampur',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Odisha',
    city: 'Berhampur',
    admissionExams: [
      'JEE Main (B.Tech. regular undergraduate admission)',
      'OJEE (B.Tech. lateral entry; OJEE counselling brochure)',
    ],
    applicationPlatform: 'OJEE Counselling & BPUT Odisha affiliation norms (pmec.ac.in/admission-2/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://pmec.ac.in/academic-programmes/',
    descriptionEn:
      'Parala Maharaja Engineering College (PMEC), Berhampur is an institute of technology in Berhampur, Odisha, India.',
    courses: [],
    instructionNote: {
      text: 'Located at Sitalapalli, Brahmapur (Berhampur), Odisha, PMEC offers eight AICTE-approved full-time B.Tech. branches (726 total sanctioned intake including TFW and lateral entry), seven 2-year M.Tech. specializations (117 seats, including 2026–27 CSE AI & ML and ETC Embedded System & VLSI Design), and serves as a Ph.D. Nodal Center of Research of BPUT, Odisha.',
      sourceUrl: 'https://pmec.ac.in/academic-programmes/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Computer Science & Engineering (B.Tech. & 2026–27 M.Tech. in AI & Machine Learning)',
        specialization: 'computing',
        sourceUrl: 'https://pmec.ac.in/academic-programmes/',
        readOn: '2026-12-15',
      },
      {
        name: 'Core Engineering Departments (Automobile, Chemical, Civil, Electrical, Electronics & Telecommunication, Mechanical, Metallurgical & Materials & Production Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://pmec.ac.in/academic-programmes/',
        readOn: '2026-12-15',
      },
      {
        name: 'Basic Science & Humanities and Social Sciences (BPUT Ph.D. Nodal Research in Physics, Chemistry, Mathematics & Management)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://pmec.ac.in/academic-programmes/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Regular undergraduate B.Tech. admissions are conducted through JEE Main only and Lateral Entry through OJEE, following BPUT Odisha and OJEE brochure eligibility and reservation rules.',
        sourceUrl: 'https://pmec.ac.in/admission-2/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Academic progression follows BPUT’s 10-point SGPA/CGPA grading system across two semesters per year (85 net instruction days per semester), requiring at least 75% attendance in theory and practical classes and two internal tests.',
        sourceUrl: 'https://pmec.ac.in/academic-regulation/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://pmec.ac.in/welcome-to-pmec/',
        label: 'PMEC Berhampur — Welcome to PMEC (2009 Founding, Govt. Engineering College & Autonomous BPUT Affiliation)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pmec.ac.in/academic-programmes/',
        label: 'PMEC Berhampur — AICTE-Approved B.Tech., M.Tech. & BPUT Ph.D. Programmes',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pmec.ac.in/admission-2/',
        label: 'PMEC Berhampur — JEE Main / OJEE Admission Criteria & Fee Structure',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pmec.ac.in/academic-regulation/',
        label: 'PMEC Berhampur — BPUT Academic & Examination Regulations',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── India — Kharagpur, West Bengal (2 -> unlocks Kharagpur, West Bengal) ─────────────
  {
    id: 'kharagpur-college',
    slug: 'kharagpur-college',
    nameEn: 'Kharagpur College',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'West Bengal',
    city: 'Kharagpur',
    admissionExams: [
      'Kharagpur College merit-based UG & PG admissions under Vidyasagar University norms (confirm active cycle portal on kharagpurcollege.ac.in)',
    ],
    applicationPlatform: 'Kharagpur College & Vidyasagar University admission portals (kharagpurcollege.ac.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://kharagpurcollege.ac.in/About-us.aspx',
    descriptionEn:
      'Kharagpur College is a public university in Kharagpur, West Bengal, India.',
    courses: [],
    instructionNote: {
      text: 'Founded on 29 August 1949 and relocated to its permanent Inda, Kharagpur campus (construction started 2 July 1951), Kharagpur College is affiliated with Vidyasagar University and offers undergraduate Arts, Science, Commerce, and BCA degrees alongside postgraduate courses.',
      sourceUrl: 'https://kharagpurcollege.ac.in/About-us.aspx',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Arts Departments — UG Honours & PG (Bengali, English, History) plus UG Hindi, Philosophy, Physical Education, Political Science, Sanskrit & Sociology',
        specialization: 'arts-humanities',
        sourceUrl: 'https://kharagpurcollege.ac.in/UG-course.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Science Departments (Botany, Chemistry, Economics, Geography, Mathematics, Physics, Physiology & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://kharagpurcollege.ac.in/UG-course.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science / BCA Department (B.Sc. / BCA Honours & Pure Science Computer Science General)',
        specialization: 'computing',
        sourceUrl: 'https://kharagpurcollege.ac.in/UG-course.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Commerce Department (B.Com. Accountancy Honours & B.Com. General)',
        specialization: 'business',
        sourceUrl: 'https://kharagpurcollege.ac.in/UG-course.aspx',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate offerings span 16 Honours subjects across B.A., B.Sc., BCA, and B.Com. Accountancy plus B.A., B.Sc. (Pure & Bio Science), and B.Com. General streams under Vidyasagar University norms.',
        sourceUrl: 'https://kharagpurcollege.ac.in/UG-course.aspx',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Kharagpur College conducts 2-year postgraduate courses in Bengali (58 seats), English (60 seats), and History (55 seats) with NPTEL/UGC MOOC elective integration.',
        sourceUrl: 'https://kharagpurcollege.ac.in/PG-course.aspx',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://kharagpurcollege.ac.in/About-us.aspx',
        label: 'Kharagpur College — About the College (1949 Founding & Vidyasagar University Affiliation)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://kharagpurcollege.ac.in/College-history.aspx',
        label: 'Kharagpur College — College History & Inda Campus Location',
        readOn: '2026-12-15',
      },
      {
        url: 'https://kharagpurcollege.ac.in/UG-course.aspx',
        label: 'Kharagpur College — Undergraduate Honours & General Courses and Intake Capacity',
        readOn: '2026-12-15',
      },
      {
        url: 'https://kharagpurcollege.ac.in/PG-course.aspx',
        label: 'Kharagpur College — Postgraduate Courses (Bengali, English & History)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'hijli-college-kharagpur',
    slug: 'hijli-college-kharagpur',
    nameEn: 'Hijli College, Kharagpur',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'West Bengal',
    city: 'Kharagpur',
    admissionExams: [
      'Hijli College online merit-based UG admissions (B.A., B.Sc., BCA under Vidyasagar University regulations)',
    ],
    applicationPlatform: 'Hijli College Online Admission Portal (hijlicollege.ac.in/admission/index.aspx)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://hijlicollege.ac.in/College-history.aspx',
    descriptionEn:
      'Hijli College, Kharagpur is a public university in Kharagpur, West Bengal, India.',
    courses: [],
    instructionNote: {
      text: 'Functioning since August 1995 at Kuchlachati (Hijli Co-operative, Kharagpur, Paschim Medinipur, PIN 721306), Hijli College is affiliated with Vidyasagar University, Midnapore.',
      sourceUrl: 'https://hijlicollege.ac.in/College-history.aspx',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Humanities & Social Sciences Honours & General Streams (Bengali, English, Sanskrit, Education, Philosophy, Sociology, History & Geography)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://hijlicollege.ac.in/Admission-norms.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Natural Sciences Honours & General Streams (Physics, Chemistry & Mathematics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://hijlicollege.ac.in/Admission-norms.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science Honours & Bachelor of Computer Applications (BCA)',
        specialization: 'computing',
        sourceUrl: 'https://hijlicollege.ac.in/Admission-norms.aspx',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate admissions follow Vidyasagar University regulations via online application on the college admission portal, published subject merit lists, government reservation rules, and mandatory original document verification.',
        sourceUrl: 'https://hijlicollege.ac.in/Admission-norms.aspx',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://hijlicollege.ac.in/College-history.aspx',
        label: 'Hijli College — College History (1995) & Vidyasagar University Affiliation',
        readOn: '2026-12-15',
      },
      {
        url: 'https://hijlicollege.ac.in/Admission-norms.aspx',
        label: 'Hijli College — Subjects Offered & Vidyasagar University Admission Norms',
        readOn: '2026-12-15',
      },
      {
        url: 'https://hijlicollege.ac.in/admission/index.aspx',
        label: 'Hijli College — Online Admission Portal (Notices, Seat Capacity & Merit Lists)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
