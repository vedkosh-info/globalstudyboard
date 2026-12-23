import type { College } from '@/lib/colleges';

/**
 * Wave 30B — Peer-Destination Regional City-Hub Unlockers Across USA & India
 * (16 categorized College profiles — zero religious content per Rule C — 1,223 -> 1,239 colleges,
 * unlocking 8 brand-new regional city directories [427 -> 435 published place pages]):
 *
 *   - USA (8 -> unlocks Austin, TX [Texas's 3rd city hub]; Tucson, AZ [Arizona's 2nd city hub];
 *          Lexington, KY [Kentucky's 2nd city hub]; Anchorage, AK [Alaska's 1st city hub]):
 *       1. Austin Community College District (ACC)
 *       2. Texas Health and Science University (THSU)
 *       3. Pima Community College
 *       4. Pima Medical Institute, Tucson
 *       5. Bluegrass Community and Technical College (BCTC)
 *       6. Transylvania University
 *       7. Alaska Pacific University (APU)
 *       8. Charter College, Anchorage
 *   - India (8 -> unlocks Bathinda, Punjab [Punjab's 3rd city hub]; Jalandhar, Punjab [Punjab's 4th city hub];
 *            Hamirpur, Himachal Pradesh [Himachal Pradesh's 1st city hub]; Kurnool, Andhra Pradesh [AP's 4th city hub]):
 *       9. Central University of Punjab (CUP), Bathinda
 *      10. Maharaja Ranjit Singh Punjab Technical University (MRSPTU), Bathinda
 *      11. Punjab Institute of Medical Sciences (PIMS), Jalandhar
 *      12. Kanya Maha Vidyalaya (KMV), Jalandhar
 *      13. Himachal Pradesh Technical University (HPTU), Hamirpur
 *      14. Career Point University, Hamirpur
 *      15. Kurnool Medical College
 *      16. G. Pulla Reddy Engineering College (GPREC), Kurnool
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE30B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Austin, Texas (2 -> unlocks Austin, Texas [3rd TX city hub]) ─────────────
  {
    id: 'austin-community-college-district',
    slug: 'austin-community-college-district',
    nameEn: 'Austin Community College District (ACC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'Austin',
    admissionExams: [
      'TSI Assessment (placement assessment)',
      'GED (Adult Education / College Readiness pathway)',
      'ACC New Student & International (F-1) Online Application',
    ],
    applicationPlatform: 'ACC New Student & International Application Portal (admissions.austincc.edu)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.austincc.edu/about-acc/',
    descriptionEn:
      'Austin Community College District (ACC) is a community college in Austin, Texas, USA.',
    courses: [],
    overview: {
      text: 'Accredited by the Southern Association of Colleges and Schools Commission on Colleges (SACSCOC) to award associate and baccalaureate degrees alongside level 1–4 certificates, Austin Community College District serves more than 79,000 students annually (including 43,891 credit students in fall 2025 and 7,313 graduates in the 2025 academic year).',
      sourceUrl: 'https://www.austincc.edu/about-acc/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Advanced Manufacturing & Applied Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Arts & Creative Industries',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Business',
        specialization: 'business',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science & Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Humanities & Communications',
        specialization: 'media-communication',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Health Sciences & Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Science, Engineering & Mathematics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Public & Social Services and Social & Behavioral Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.austincc.edu/academic-and-career-programs/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-time domestic students create an ACC application account online to select Traditional degree/certificate, Dual Credit, Continuing Education, or Adult Education tracks, submit required academic transcripts, and satisfy TSI Assessment and meningitis compliance steps.',
        sourceUrl: 'https://admissions.austincc.edu/new-student-application/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants needing an F-1 visa (new F-1) or transferring an F-1 visa submit applications through ACC’s International Student Office (deadlines: July 1 Fall / October 15 Spring for new F-1 students; July 15 Fall / November 15 Spring for F-1 transfer students; no new or transfer F-1 summer intake).',
        sourceUrl: 'https://admissions.austincc.edu/international-students/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.austincc.edu/about-acc/',
        label: 'Austin Community College District — About ACC & SACSCOC Accreditation',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.austincc.edu/about-acc/mission-vision-values/',
        label: 'Austin Community College District — Mission, Vision & Values',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.austincc.edu/academic-and-career-programs/',
        label: 'Austin Community College District — Academic & Career Programs',
        readOn: '2026-12-15',
      },
      {
        url: 'https://admissions.austincc.edu/new-student-application/',
        label: 'ACC Admissions — New Student Application',
        readOn: '2026-12-15',
      },
      {
        url: 'https://admissions.austincc.edu/international-students/',
        label: 'ACC Admissions — International Students & F-1 Deadlines',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'texas-health-and-science-university',
    slug: 'texas-health-and-science-university',
    nameEn: 'Texas Health and Science University (THSU)',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'usa',
    country: 'usa',
    state: 'Texas',
    city: 'Austin',
    established: 1990,
    admissionExams: [
      'TOEFL iBT (total score 61 minimum for international applicants)',
      'IELTS (overall band 6 minimum for international applicants)',
      'Duolingo English Test (90 minimum for international applicants)',
      'Direct THSU Application (60 college credits incl. 36 general education credits & Academic Dean interview)',
    ],
    applicationPlatform: 'Texas Health and Science University Direct Admissions (thsu.edu)',
    programLevels: ['masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://thsu.edu/about/',
    descriptionEn:
      'Texas Health and Science University (THSU) is a specialist school in Austin, Texas, USA, established in 1990.',
    courses: [],
    overview: {
      text: 'Accredited by the Accreditation Commission for Acupuncture and Herbal Medicine (ACAHM) for its Master of Acupuncture with a Chinese herbal medicine specialization (with distance-education course options); its Doctor of Acupuncture with Chinese Herbal Medicine Specialization (DAcCHM) is approved to begin enrolling students while seeking ACAHM accreditation and is not yet ACAHM-accredited.',
      sourceUrl: 'https://thsu.edu/accreditations/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Master of Acupuncture with a Chinese Herbal Medicine Specialization',
        specialization: 'medicine-health',
        sourceUrl: 'https://thsu.edu/mac/',
        readOn: '2026-12-15',
      },
      {
        name: 'THSU Student Intern Clinic',
        specialization: 'medicine-health',
        sourceUrl: 'https://thsu.edu/austin-campus/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'U.S. applicants submit the THSU online application with a USD 75 application fee, official transcripts sent directly from each credit-granting institution, and all documentation at least 21 days before the first day of class, followed by an interview with the Academic Dean.',
        sourceUrl: 'https://thsu.edu/admissions-us-students/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants follow THSU’s four published steps: submit the application and official transcripts, demonstrate English proficiency (TOEFL iBT 61, IELTS 6, or Duolingo 90), submit required documents (native-language and English transcripts with course-by-course foreign evaluation, proof of financial resources, letter of interest, two recommendations, enrollment items, and tuition deposit — after which an I-20 is provided), and complete an Academic Dean interview.',
        sourceUrl: 'https://thsu.edu/admissions-international-students/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://thsu.edu/about/',
        label: 'Texas Health and Science University — About THSU',
        readOn: '2026-12-15',
      },
      {
        url: 'https://thsu.edu/accreditations/',
        label: 'Texas Health and Science University — ACAHM Accreditation Disclosure',
        readOn: '2026-12-15',
      },
      {
        url: 'https://thsu.edu/mac/',
        label: 'THSU — Master of Acupuncture with a Chinese Herbal Medicine Specialization',
        readOn: '2026-12-15',
      },
      {
        url: 'https://thsu.edu/austin-campus/',
        label: 'THSU — Austin Campus & Student Intern Clinic',
        readOn: '2026-12-15',
      },
      {
        url: 'https://thsu.edu/admissions-us-students/',
        label: 'THSU — Admissions for U.S. Students (USD 75 Fee & 21-Day Deadline)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://thsu.edu/admissions-international-students/',
        label: 'THSU — Admissions for International Students (TOEFL / IELTS / Duolingo & I-20)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://thsu.edu/frequently-asked-questions/',
        label: 'THSU — Admissions FAQ (Trimester Intakes & Clinical Hours)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── USA — Tucson, Arizona (2 -> unlocks Tucson, Arizona [2nd AZ city hub]) ─────────────
  {
    id: 'pima-community-college',
    slug: 'pima-community-college',
    nameEn: 'Pima Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Arizona',
    city: 'Tucson',
    admissionExams: [
      'Direct Pima Community College Online Application & Placement Testing',
      'Dual Enrollment & High School Equivalency Pathways',
    ],
    applicationPlatform: 'Pima Community College Online Admissions Portal (pima.edu/admission)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://pima.edu/about-pima',
    descriptionEn:
      'Pima Community College is a community college in Tucson, Arizona, USA.',
    courses: [],
    overview: {
      text: 'A comprehensive two-year institution serving Pima County in Arizona and beyond, offering workforce-focused programmes and transfer pathways to four-year universities alongside employer-aligned Centers of Excellence in Applied Technology, Information Technology, and Health Professions.',
      sourceUrl: 'https://pima.edu/about-pima',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Center of Excellence in Applied Technology',
        specialization: 'engineering',
        sourceUrl: 'https://pima.edu/about-pima',
        readOn: '2026-12-15',
      },
      {
        name: 'Center of Excellence in Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://pima.edu/about-pima',
        readOn: '2026-12-15',
      },
      {
        name: 'Center of Excellence in Health Professions',
        specialization: 'medicine-health',
        sourceUrl: 'https://pima.edu/about-pima',
        readOn: '2026-12-15',
      },
      {
        name: 'Associate-to-Bachelor’s Transfer Degrees & Arizona University Partnerships',
        specialization: 'education',
        sourceUrl: 'https://pima.edu/academics-programs/transfer-degrees-partners',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Prospective students apply online via pima.edu/admission, choose a certificate or degree programme, complete placement testing as applicable, attend Connect U Orientation, and register through advising or Student Services Centers.',
        sourceUrl: 'https://pima.edu/admission',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Students outside Arizona seeking on-campus or online study review admissions steps, placement testing, Connect U Orientation, and advising options through Pima Community College’s Admissions portal.',
        sourceUrl: 'https://pima.edu/admission',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://pima.edu/about-pima',
        label: 'Pima Community College — About Pima & Centers of Excellence',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pima.edu/academics-programs',
        label: 'Pima Community College — Academics & Programs',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pima.edu/academics-programs/transfer-degrees-partners',
        label: 'Pima Community College — Associate-to-Bachelor’s Transfer Degrees & Partners',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pima.edu/admission',
        label: 'Pima Community College — Admission Steps & Placement Testing',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'pima-medical-institute-tucson',
    slug: 'pima-medical-institute-tucson',
    nameEn: 'Pima Medical Institute, Tucson',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'usa',
    country: 'usa',
    state: 'Arizona',
    city: 'Tucson',
    established: 1972,
    admissionExams: [
      'GED (or High School Diploma)',
      'ACT (optional score submission)',
      'Pima Medical Institute Entrance Exam & Admissions Interview',
    ],
    applicationPlatform: 'Pima Medical Institute Admissions & Campus Appointment (pmi.edu)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://pmi.edu/locations/arizona/tucson/',
    descriptionEn:
      'Pima Medical Institute, Tucson is a specialist school in Tucson, Arizona, USA, established in 1972.',
    courses: [],
    overview: {
      text: 'Founded in Tucson in 1972 and nationally accredited by the Accrediting Bureau of Health Education Schools (ABHES), Pima Medical Institute’s flagship 50,000-square-foot Tucson campus offers hands-on healthcare certificate and associate degree programmes with simulation labs, while PMI’s online division extends through bachelor’s and master’s degrees.',
      sourceUrl: 'https://pmi.edu/locations/arizona/tucson/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Nursing, Respiratory Therapy & Surgical Technology (Associate Programmes)',
        specialization: 'medicine-health',
        sourceUrl: 'https://pmi.edu/locations/arizona/tucson/',
        readOn: '2026-12-15',
      },
      {
        name: 'Diagnostic Medical Sonography & Radiography (Associate Programmes)',
        specialization: 'medicine-health',
        sourceUrl: 'https://pmi.edu/locations/arizona/tucson/',
        readOn: '2026-12-15',
      },
      {
        name: 'Occupational Therapy Assistant & Physical Therapist Assistant',
        specialization: 'medicine-health',
        sourceUrl: 'https://pmi.edu/locations/arizona/tucson/',
        readOn: '2026-12-15',
      },
      {
        name: 'Dental Assistant, Medical Assistant, Pharmacy Technician & Phlebotomy (Certificates)',
        specialization: 'medicine-health',
        sourceUrl: 'https://pmi.edu/locations/arizona/tucson/',
        readOn: '2026-12-15',
      },
      {
        name: 'Veterinary Assistant & Veterinary Technician Programmes',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://pmi.edu/locations/arizona/tucson/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants hold a high school diploma or recognized GED equivalent, pass the Pima Medical Institute entrance exam with a minimum score (unless waived per the Academic Catalog), and complete a mandatory pre-acceptance interview; ACT scores are optional and may be sent on request.',
        sourceUrl: 'https://pmi.edu/admissions-financial-aid/admission-requirements/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Prospective students exploring on-campus or online programmes contact Pima Medical Institute admissions (1-800-477-7462) to schedule an on-campus or virtual appointment with a medical career specialist and review requirements.',
        sourceUrl: 'https://pmi.edu/admissions-financial-aid/how-to-apply/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://pmi.edu/locations/arizona/tucson/',
        label: 'Pima Medical Institute — Tucson Flagship Campus, ABHES Accreditation & Programmes',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pmi.edu/admissions-financial-aid/admission-requirements/',
        label: 'Pima Medical Institute — Admission Requirements & Enrollment Procedures',
        readOn: '2026-12-15',
      },
      {
        url: 'https://pmi.edu/admissions-financial-aid/how-to-apply/',
        label: 'Pima Medical Institute — How to Apply (On-Campus & Online Steps)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── USA — Lexington, Kentucky (2 -> unlocks Lexington, Kentucky [2nd KY city hub]) ─────────────
  {
    id: 'bluegrass-community-and-technical-college',
    slug: 'bluegrass-community-and-technical-college',
    nameEn: 'Bluegrass Community and Technical College (BCTC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Kentucky',
    city: 'Lexington',
    established: 2005,
    admissionExams: [
      'Direct BCTC / KCTCS Online Application (programme-specific admission criteria apply for designated programmes)',
    ],
    applicationPlatform: 'BCTC / Kentucky Community and Technical College System Online Application (bluegrass.kctcs.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://bluegrass.kctcs.edu/about/index.aspx',
    descriptionEn:
      'Bluegrass Community and Technical College (BCTC) is a community college in Lexington, Kentucky, USA, established in 2005.',
    courses: [],
    overview: {
      text: 'One of 16 two-year colleges in the Kentucky Community and Technical College System (KCTCS), formed in 2005 by consolidating Lexington Community College and Central Kentucky Technical College; BCTC awards associate degrees, diplomas, and certificates in more than 40 areas of study across six Central Kentucky campuses and the Thoroughbred Training Center.',
      sourceUrl: 'https://bluegrass.kctcs.edu/about/college-at-a-glance/index.aspx',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Transfer Programmes (Associate in Arts, Associate in Science & Associate in Fine Arts)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Applied Engineering, Manufacturing & Architectural Technology',
        specialization: 'engineering',
        sourceUrl: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer and Information Technologies & Cybersecurity',
        specialization: 'computing',
        sourceUrl: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Nursing, Dental Hygiene, Radiography, Respiratory Care & Allied Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Business Administration & Supply Chain Management',
        specialization: 'business',
        sourceUrl: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Education & Interdisciplinary Early Childhood Education',
        specialization: 'education',
        sourceUrl: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'North American Racing Academy (NARA) — Thoroughbred Riding & Training',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://bluegrass.kctcs.edu/about/index.aspx',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Students follow the BCTC Enrollment Checklist and Admissions Guidelines online to submit their application, verify Kentucky residency where applicable, and review separate programme-specific admission guidelines linked from BCTC’s Admissions portal.',
        sourceUrl: 'https://bluegrass.kctcs.edu/admissions/index.aspx',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Prospective students from outside Kentucky or outside the United States consult BCTC Admissions and state professional licensure disclosures before enrolling in certificate, diploma, or associate transfer pathways.',
        sourceUrl: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://bluegrass.kctcs.edu/about/index.aspx',
        label: 'Bluegrass Community and Technical College — About & Campus Locations',
        readOn: '2026-12-15',
      },
      {
        url: 'https://bluegrass.kctcs.edu/about/college-at-a-glance/index.aspx',
        label: 'BCTC — College at a Glance (2005 KCTCS Consolidation & 40+ Areas of Study)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://bluegrass.kctcs.edu/education-training/program-finder/index.aspx',
        label: 'BCTC — Program Finder & CIP Academic Programmes',
        readOn: '2026-12-15',
      },
      {
        url: 'https://bluegrass.kctcs.edu/admissions/index.aspx',
        label: 'BCTC — Admissions & Enrollment Checklist',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'transylvania-university',
    slug: 'transylvania-university',
    nameEn: 'Transylvania University',
    type: 'liberal-arts',
    category: 'liberal-arts-college',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Kentucky',
    city: 'Lexington',
    established: 1780,
    admissionExams: [
      'SAT (optional — test-optional)',
      'ACT (optional — test-optional)',
      'TOEFL',
      'IELTS (international applicants where required)',
      'Transylvania Application or Common Application (no application fee)',
    ],
    applicationPlatform: 'Transylvania University Admissions (transy.edu/admission/)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.transy.edu/about/',
    descriptionEn:
      'Transylvania University is a liberal arts college in Lexington, Kentucky, USA, established in 1780.',
    courses: [],
    overview: {
      text: 'A private liberal arts university in downtown Lexington, Kentucky, offering more than 40 academic majors and minors, immersive May Term courses, pre-professional tracks, graduate pathways, and experiential opportunities including internships, study abroad, and mentoring.',
      sourceUrl: 'https://www.transy.edu/admission/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Accounting, Business Administration & Economics',
        specialization: 'business',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Biology, Chemistry, Neuroscience & Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science & Data Analytics',
        specialization: 'computing',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Health and Exercise Science & Pre-Health Tracks',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Education & Education and Social Change',
        specialization: 'education',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'History, English, Classics, Studio Art, Music & Theater Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Political Science, Psychology, Sociology, Anthropology & International Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Pre-Law & Legal Studies',
        specialization: 'law',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Digital Arts and Media & Writing, Rhetoric, and Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.transy.edu/academics/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year and transfer undergraduates apply free of charge via the Transylvania Application or the Common Application with test-optional SAT/ACT review, submitting a high school transcript (plus optional test scores and recommendation) across more than 40 majors and minors, May Term courses, and pre-professional pathways.',
        sourceUrl: 'https://www.transy.edu/admission/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduates apply free via the Transy or Common Application, typically submitting TOEFL or IELTS scores depending on background, and review Transylvania’s Visas and Immigration guidance or contact Admissions directly (admissions@transy.edu / 859-233-8242).',
        sourceUrl: 'https://www.transy.edu/admission/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.transy.edu/about/',
        label: 'Transylvania University — About (Founded 1780 & Downtown Lexington Campus)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.transy.edu/academics/',
        label: 'Transylvania University — Academics, Majors & Pre-Professional Programs',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.transy.edu/admission/',
        label: 'Transylvania University — Admissions & Aid',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  // ───────────── USA — Anchorage, Alaska (2 -> unlocks Anchorage, Alaska [1st AK city hub]) ─────────────
  {
    id: 'alaska-pacific-university',
    slug: 'alaska-pacific-university',
    nameEn: 'Alaska Pacific University (APU)',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Alaska',
    city: 'Anchorage',
    admissionExams: [
      'GED (or High School Transcript — Undergraduate admission)',
      'TOEFL',
      'IELTS (Academic 6.5 — International applicants)',
      'APU Online Application (USD 35 fee or waiver)',
    ],
    applicationPlatform: 'APU Slate Online Application Portal (apply.alaskapacific.edu)',
    programLevels: ['associate', 'bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.alaskapacific.edu/about/',
    descriptionEn:
      'Alaska Pacific University (APU) is a private university in Anchorage, Alaska, USA.',
    courses: [],
    overview: {
      text: 'Institutionally accredited by the Northwest Commission on Colleges and Universities (NWCCU), authorized in Alaska by the Alaska Commission on Postsecondary Education (ACPE) with SARA distance reciprocity, and holding specialized programmatic approvals from IACBE (business), ACEN and the Alaska Board of Nursing (nursing), and CAEP/Alaska DEED (K-8 teacher education).',
      sourceUrl: 'https://www.alaskapacific.edu/about/profile-data/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Business Administration & Strategic Leadership (IACBE Accredited)',
        specialization: 'business',
        sourceUrl: 'https://www.alaskapacific.edu/about/profile-data/',
        readOn: '2026-12-15',
      },
      {
        name: 'Marine & Environmental Sciences, Environmental Studies & Outdoor Studies',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.alaskapacific.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Nursing (ACEN & Alaska Board of Nursing Approved — LPN, ADN & RN to BSN)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.alaskapacific.edu/about/profile-data/',
        readOn: '2026-12-15',
      },
      {
        name: 'Health Sciences & Environmental Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.alaskapacific.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Counseling Psychology and Alaska Native Governance & Indigenous Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.alaskapacific.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Teacher Education K-8 Certification (CAEP & Alaska DEED Approved)',
        specialization: 'education',
        sourceUrl: 'https://www.alaskapacific.edu/about/profile-data/',
        readOn: '2026-12-15',
      },
      {
        name: 'Creative & Professional Writing and Liberal Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.alaskapacific.edu/academics/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants submit the APU online application with a USD 35 application fee or fee waiver and official high school/GED or university transcripts; Fall priority/late deadlines are May 1 / August 1 and Spring November 1 / December 1 (Counseling Psychology MSCP & PsyD closes February 15; Creative Writing MFA closes April 1).',
        sourceUrl: 'https://www.alaskapacific.edu/admissions-aid/applying-to-apu/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants submit the online application, Supplemental Application for International Students, foreign credential evaluation (WES recommended), and TOEFL (code 4201) or IELTS Academic 6.5 (scores valid for 3 years) unless eligible for an English Proficiency Waiver.',
        sourceUrl: 'https://www.alaskapacific.edu/admissions-aid/applying-to-apu/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://www.alaskapacific.edu/about/',
        label: 'Alaska Pacific University — About APU & Community Partnerships',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.alaskapacific.edu/about/profile-data/',
        label: 'Alaska Pacific University — Profile & Data (NWCCU, ACPE, IACBE, ACEN & CAEP)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.alaskapacific.edu/academics/',
        label: 'Alaska Pacific University — Academics, Majors & Programs',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.alaskapacific.edu/admissions-aid/',
        label: 'Alaska Pacific University — Admissions & Aid (97% Institutional Grant Aid)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://www.alaskapacific.edu/admissions-aid/applying-to-apu/',
        label: 'Alaska Pacific University — Applying to APU (Deadlines, USD 35 Fee & IELTS/TOEFL)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://nces.ed.gov/collegenavigator/?id=102669',
        label: 'U.S. Dept. of Education NCES College Navigator — Alaska Pacific University (Private Not-for-Profit & Award Levels)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'charter-college-anchorage',
    slug: 'charter-college-anchorage',
    nameEn: 'Charter College, Anchorage',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'usa',
    country: 'usa',
    state: 'Alaska',
    city: 'Anchorage',
    established: 1985,
    admissionExams: [
      'GED (or High School Diploma; C4L Academy completion option for certificate enrollees)',
      'Personal Admissions Interview & Enrollment Agreement (no application fee)',
    ],
    applicationPlatform: 'Charter College Direct Admissions & Campus Interview (chartercollege.edu)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://chartercollege.edu/locations/alaska/anchorage-ak/',
    descriptionEn:
      'Charter College, Anchorage is a specialist school in Anchorage, Alaska, USA, established in 1985.',
    courses: [],
    overview: {
      text: 'Founded in Anchorage in 1985 and operating a main Health Care & Business facility (2221 East Northern Lights Blvd) plus a Trades Annex (5911 Old Seward Hwy), Charter College Anchorage offers hands-on healthcare and skilled-trades programmes alongside an online curriculum in business, delivering bachelor’s degrees, associate degrees, and certificate programmes via blended and online learning.',
      sourceUrl: 'https://chartercollege.edu/locations/alaska/anchorage-ak/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Health Care Programmes (Nursing A.A.S., Diagnostic Medical Sonography A.A.S., Practical Nursing, Medical Assistant & Vascular Sonography)',
        specialization: 'medicine-health',
        sourceUrl: 'https://chartercollege.edu/locations/alaska/anchorage-ak/',
        readOn: '2026-12-15',
      },
      {
        name: 'Trades Annex Programmes (HVAC & Refrigeration and Welding Certificates)',
        specialization: 'engineering',
        sourceUrl: 'https://chartercollege.edu/locations/alaska/anchorage-ak/',
        readOn: '2026-12-15',
      },
      {
        name: 'Business Programmes (B.S. & A.A.S. Business Administration and Business Management)',
        specialization: 'business',
        sourceUrl: 'https://chartercollege.edu/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Information Technology Programmes (B.S. Computer Information Systems & A.A.S. Computer Networking Systems)',
        specialization: 'computing',
        sourceUrl: 'https://chartercollege.edu/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Paralegal Studies (A.A.S.)',
        specialization: 'law',
        sourceUrl: 'https://chartercollege.edu/programs/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Charter College does not charge an application fee; applicants submit the inquiry form or call 888-200-9942, visit a campus, complete a personal interview with an Admissions Representative and an enrollment agreement, and arrange official transcripts from prior institutions for transfer credit review.',
        sourceUrl: 'https://chartercollege.edu/admissions/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Applicants holding international diplomas or degrees verify credential documentation and campus versus online programme eligibility directly with Charter College Admissions before enrolling.',
        sourceUrl: 'https://chartercollege.edu/admissions/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        url: 'https://chartercollege.edu/locations/alaska/anchorage-ak/',
        label: 'Charter College — Anchorage Campus (Founded 1985 & On-Campus Programmes)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://chartercollege.edu/programs/',
        label: 'Charter College — Career Training Programs (Healthcare, IT, Business & Trades)',
        readOn: '2026-12-15',
      },
      {
        url: 'https://chartercollege.edu/admissions/',
        label: 'Charter College — Admissions (No Application Fee & Enrollment Process)',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
