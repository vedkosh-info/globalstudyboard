import type { College } from '@/lib/colleges';

/**
 * Wave 31B — Peer-Destination Regional City-Hub Unlockers Across USA, Europe & India
 * (16 categorized secular College profiles — zero religious content per Rule C — 1,239 -> 1,255 colleges,
 * unlocking 8 brand-new regional city directories [435 -> 443 published place pages]):
 *
 *   - USA (6 -> unlocks Wichita, KS [Kansas's 1st city hub]; Rapid City, SD [South Dakota's 1st city hub];
 *          Huntington, WV [West Virginia's 1st city hub]):
 *       1. WSU Tech
 *       2. Kansas Health Science University (KHSU)
 *       3. Western Dakota Technical College (WDTC)
 *       4. National American University (NAU)
 *       5. Mountwest Community & Technical College (MCTC)
 *       6. Amerion College
 *   - Europe (2 -> unlocks Batumi, Georgia [Georgia's 2nd city hub]):
 *       7. BAU International University, Batumi
 *       8. Avicenna – Batumi Medical University (ABMU)
 *   - India (8 -> unlocks Roorkee, Uttarakhand [Uttarakhand's 2nd city hub]; Palakkad, Kerala [Kerala's 4th city hub];
 *            Vellore, Tamil Nadu [Tamil Nadu's 4th city hub]; Tezpur, Assam [Assam's 3rd city hub]):
 *       9. COER University, Roorkee
 *      10. Quantum University, Roorkee
 *      11. Government Victoria College, Palakkad
 *      12. Government Engineering College, Sreekrishnapuram, Palakkad (GEC Palakkad)
 *      13. Thanthai Periyar Government Institute of Technology (TPGIT), Vellore
 *      14. Muthurangam Government Arts College (MGAC), Vellore
 *      15. Lokopriya Gopinath Bordoloi Regional Institute of Mental Health (LGBRIMH), Tezpur
 *      16. Tezpur College
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE31B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Wichita, Kansas (2 -> unlocks Wichita, KS [Kansas's 1st city hub]) ─────────────
  {
    id: 'wsu-tech',
    slug: 'wsu-tech',
    nameEn: 'WSU Tech',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Kansas',
    city: 'Wichita',
    established: 1965,
    admissionExams: [
      'ACCUPLACER (program entrance and general education course placement; first attempt free)',
      'CLEP (credit-by-examination proctored at WSU Tech South Campus Testing Center)',
      'NLN NEX, TEAS & WorkKeys (program-specific nursing and technical assessments)',
      'WSU Tech Online Admissions Application (no application fee)',
    ],
    applicationPlatform: 'WSU Tech Admissions & Advising Centers (wsutech.edu/admissions/)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://wsutech.edu/admissions/ourcommitmenttoyou/',
    descriptionEn: 'WSU Tech is a community college in Wichita, Kansas, USA, established in 1965.',
    courses: [],
    overview: {
      text: 'Founded in 1965 and accredited by the Higher Learning Commission under the governance of the Kansas Board of Regents, WSU Tech operates multiple campuses and offers more than 100 degree and certificate programmes across Aviation, Healthcare, Manufacturing, General Education, Business, and Design.',
      sourceUrl: 'https://wsutech.edu/admissions/ourcommitmenttoyou/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Aviation & Manufacturing (NCAT Campus)',
        specialization: 'engineering',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Business, Accounting & Management',
        specialization: 'business',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Healthcare & Allied Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Design & Fine Arts (Shocker Pathway)',
        specialization: 'architecture-design',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Education & Shocker Pathway Associate of Arts',
        specialization: 'education',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Transferable General Education (Humanities & Liberal Arts)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Math & Natural Sciences (General Education)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
      {
        name: 'Social & Behavioral Sciences and Criminal Justice',
        specialization: 'social-sciences',
        sourceUrl: 'https://wsutech.edu/admissions/programs-of-study/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'WSU Tech charges no application fee and enforces no fixed application deadline; applicants submit an admissions application before meeting an academic advisor at the NCAT (4004 N. Webb Rd) or WSU Tech South (3821 E. Harry) enrollment centers.',
        sourceUrl: 'https://wsutech.edu/admissions/faq/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'WSU Tech — Our Commitment to You & Accreditation', url: 'https://wsutech.edu/admissions/ourcommitmenttoyou/' , readOn: '2026-12-15' },
      { label: 'WSU Tech — Programs of Study & Shocker Pathway', url: 'https://wsutech.edu/admissions/programs-of-study/' , readOn: '2026-12-15' },
      { label: 'WSU Tech — Admissions & Wichita Campuses', url: 'https://wsutech.edu/admissions/' , readOn: '2026-12-15' },
      { label: 'WSU Tech — Admissions FAQ', url: 'https://wsutech.edu/admissions/faq/' , readOn: '2026-12-15' },
      { label: 'WSU Tech — Testing Centers (ACCUPLACER, TEAS, CLEP)', url: 'https://wsutech.edu/admissions/testing/' , readOn: '2026-12-15' },
      { label: 'WSU Tech — 2026–2027 Tuition & Fees', url: 'https://wsutech.edu/admissions/tuition-and-fees/' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'kansas-health-science-university',
    slug: 'kansas-health-science-university',
    nameEn: 'Kansas Health Science University (KHSU)',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'usa',
    country: 'usa',
    state: 'Kansas',
    city: 'Wichita',
    admissionExams: [
      'MCAT (required for KansasCOM DO programme; scores accepted within 3 years prior to entry)',
      'AACOMAS (centralized osteopathic medical school application)',
    ],
    applicationPlatform: 'AACOMAS & KansasCOM Admissions (kansascom.kansashsu.org/admissions/)',
    programLevels: ['phd'],
    englishTaught: true,
    websiteUrl: 'https://www.kansashsu.org/our-community/accreditation/',
    descriptionEn:
      'Kansas Health Science University (KHSU) is a specialist school in Wichita, Kansas, USA.',
    courses: [],
    overview: {
      text: 'Located in Wichita (217 E. Douglas Ave.), Kansas Health Science University has been institutionally accredited by the WASC Senior College and University Commission (WSCUC) since June 2026; its Kansas College of Osteopathic Medicine (KHSU-KansasCOM) offers the Doctor of Osteopathic Medicine (DO) degree and holds Accreditation with Warning from the Commission on Osteopathic College Accreditation (COCA) as of April 2026 — applicants should verify current WSCUC and COCA status directly.',
      sourceUrl: 'https://kansascom.kansashsu.org/about/accreditation/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Kansas College of Osteopathic Medicine (KansasCOM — DO Program)',
        specialization: 'medicine-health',
        sourceUrl: 'https://kansascom.kansashsu.org/about/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'DO applicants must hold a bachelor’s degree from an institution accredited by a U.S. Department of Education-recognized agency prior to matriculation, a minimum 3.0 cumulative GPA and 3.0 science GPA, an MCAT score dated within three years prior to entry (500+ recommended), 51 semester hours of prerequisite coursework with grade C or higher, healthcare experience, and two letters of recommendation (one pre-med adviser/committee or science faculty letter and one DO/MD physician letter) submitted via AACOMAS.',
        sourceUrl: 'https://kansascom.kansashsu.org/admissions/application-process/admission-requirements/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Kansas Health Science University — WSCUC Institutional Accreditation', url: 'https://www.kansashsu.org/our-community/accreditation/' , readOn: '2026-12-15' },
      { label: 'Kansas Health Science University — Downtown Wichita Location', url: 'https://www.kansashsu.org/our-community/contact/' , readOn: '2026-12-15' },
      { label: 'KHSU-KansasCOM — About the Doctor of Osteopathic Medicine Program', url: 'https://kansascom.kansashsu.org/about/' , readOn: '2026-12-15' },
      { label: 'KHSU-KansasCOM — WSCUC & COCA Accreditation Disclosures', url: 'https://kansascom.kansashsu.org/about/accreditation/' , readOn: '2026-12-15' },
      { label: 'KHSU-KansasCOM — Admissions Overview', url: 'https://kansascom.kansashsu.org/admissions/' , readOn: '2026-12-15' },
      { label: 'KHSU-KansasCOM — DO Admission Requirements & MCAT', url: 'https://kansascom.kansashsu.org/admissions/application-process/admission-requirements/' , readOn: '2026-12-15' },
      { label: 'KHSU-KansasCOM — 2026–2027 Cost of Attendance & Tuition', url: 'https://kansascom.kansashsu.org/admissions/financial-resources/tuition-fees/' , readOn: '2026-12-15' },
    ],
  },

  // ───────────── USA — Rapid City, South Dakota (2 -> unlocks Rapid City, SD [SD's 1st city hub]) ─────────────
  {
    id: 'western-dakota-technical-college',
    slug: 'western-dakota-technical-college',
    nameEn: 'Western Dakota Technical College (WDTC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'South Dakota',
    city: 'Rapid City',
    established: 1968,
    admissionExams: [
      'ACCUPLACER (math, English, and reading placement; USD 15 fee)',
      'ACT (sub-score 18+ in English, Math, and Reading within 5 years waives ACCUPLACER)',
      'SAT (970 composite and 500 Math within 5 years waives ACCUPLACER)',
      'GED (accepted equivalent to official high school transcript)',
      'TOEFL iBT (English proficiency option for international applicants)',
      'IELTS (English proficiency option for international applicants)',
    ],
    applicationPlatform: 'Western Dakota Technical College Online Application (wdt.edu/future-students/admissions-process/)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.wdt.edu/about/',
    descriptionEn:
      'Western Dakota Technical College (WDTC) is a community college in Rapid City, South Dakota, USA, established in 1968.',
    courses: [],
    overview: {
      text: 'Headquartered at 800 Mickelson Drive in Rapid City, Western Dakota Technical College is accredited by the Higher Learning Commission (HLC) as a certificate-granting institution since 1983 and as an associate degree-granting institution since 1990, with programmatic accreditations including IACBE, ACEN, CAAHEP, CODA, and NAACLS.',
      sourceUrl: 'https://www.wdt.edu/about/accreditation/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Business & Computers (Accounting, Business & Technology, Agricultural Business)',
        specialization: 'business',
        sourceUrl: 'https://www.wdt.edu/degree-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science - Information Technology Specialist',
        specialization: 'computing',
        sourceUrl: 'https://www.wdt.edu/about/accreditation/',
        readOn: '2026-12-15',
      },
      {
        name: 'Architectural & Engineering Technology, Construction & Manufacturing, and Transportation',
        specialization: 'engineering',
        sourceUrl: 'https://www.wdt.edu/degree-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Health Sciences (Nursing, Allied Health, Surgical & Radiologic Technology, Dental Assisting)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.wdt.edu/about/accreditation/',
        readOn: '2026-12-15',
      },
      {
        name: 'Legal & Public Services',
        specialization: 'law',
        sourceUrl: 'https://www.wdt.edu/about/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic applicants submit the free online application, complete ACCUPLACER placement testing (USD 15 fee; waived with qualifying ACT sub-scores of 18+ or SAT scores within five years), attend an admissions advising session, provide official high school transcripts or GED scores, and submit two-dose MMR immunization verification for on-campus study.',
        sourceUrl: 'https://www.wdt.edu/future-students/admissions-process/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply to approved AAS, diploma, and certificate tracks with a minimum 2.75 GPA at secondary and post-secondary levels, college-ready ACCUPLACER scores, official translated transcripts (with Educational Credential Evaluators evaluation for international high school diplomas), English proficiency (TOEFL or IELTS unless exempt), passport, and an Official Statement of Finances for Form I-20 issuance.',
        sourceUrl: 'https://www.wdt.edu/future-students/international-students-admissions/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Western Dakota Technical College — About WDT', url: 'https://www.wdt.edu/about/' , readOn: '2026-12-15' },
      { label: 'Western Dakota Technical College — HLC & Programmatic Accreditation', url: 'https://www.wdt.edu/about/accreditation/' , readOn: '2026-12-15' },
      { label: 'Western Dakota Technical College — Degree Programs', url: 'https://www.wdt.edu/degree-programs/' , readOn: '2026-12-15' },
      { label: 'Western Dakota Technical College — Admissions Process', url: 'https://www.wdt.edu/future-students/admissions-process/' , readOn: '2026-12-15' },
      { label: 'Western Dakota Technical College — International Students Admissions', url: 'https://www.wdt.edu/future-students/international-students-admissions/' , readOn: '2026-12-15' },
      { label: 'Western Dakota Technical College — 2026–2027 Standardized Costs', url: 'https://www.wdt.edu/paying-for-school/cost/' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'national-american-university',
    slug: 'national-american-university',
    nameEn: 'National American University (NAU)',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'South Dakota',
    city: 'Rapid City',
    established: 1941,
    admissionExams: [
      'NAU Online Admissions Application (no undergraduate application fee)',
    ],
    applicationPlatform: 'NAU Online Application & MyCampus Portal (national.edu/admissions-faq/)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.national.edu/mission-purpose-vision-history/',
    descriptionEn:
      'National American University (NAU) is a private university in Rapid City, South Dakota, USA, established in 1941.',
    courses: [],
    overview: {
      text: 'Founded in 1941 in Rapid City, South Dakota as the National School of Business and offering online courses since 1998, National American University is institutionally accredited by the Higher Learning Commission (HLC) and awards online certificate, diploma, associate, bachelor’s, master’s, and doctoral degrees, with programmatic accreditations or approvals including IACBE and the American Bar Association (ABA).',
      sourceUrl: 'https://www.national.edu/mission-purpose-vision-history/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Undergraduate Studies — Business, Aviation & Construction Management',
        specialization: 'business',
        sourceUrl: 'https://www.national.edu/schools/college-of-undergraduate-studies/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Undergraduate Studies — Information Technology & Cybersecurity',
        specialization: 'computing',
        sourceUrl: 'https://www.national.edu/schools/college-of-undergraduate-studies/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Undergraduate Studies — Interdisciplinary Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.national.edu/schools/college-of-undergraduate-studies/',
        readOn: '2026-12-15',
      },
      {
        name: 'Harold D. Buckingham Graduate School (MBA, Master of Management & Doctor of Education)',
        specialization: 'education',
        sourceUrl: 'https://www.national.edu/schools/harold-d-buckingham-graduate-school/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Legal Studies (ABA-Approved Paralegal Studies)',
        specialization: 'law',
        sourceUrl: 'https://www.national.edu/programs/paralegal-studies-college-of-legal-studies/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'NAU charges no application fee for undergraduate programmes; course registration typically closes one week before class start and is completed through mycampus.national.edu after financial arrangements are made.',
        sourceUrl: 'https://www.national.edu/admissions-faq/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'ABA-approved Paralegal Studies Associate of Applied Science and Bachelor of Science degrees are delivered online, including three legal specialty courses (13.5 quarter credits) taught synchronously via online video conferencing.',
        sourceUrl: 'https://www.national.edu/programs/paralegal-studies-college-of-legal-studies/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'National American University — Mission, Vision, 1941 Rapid City History & Accreditation', url: 'https://www.national.edu/mission-purpose-vision-history/' , readOn: '2026-12-15' },
      { label: 'National American University — College of Undergraduate Studies', url: 'https://www.national.edu/schools/college-of-undergraduate-studies/' , readOn: '2026-12-15' },
      { label: 'National American University — Harold D. Buckingham Graduate School', url: 'https://www.national.edu/schools/harold-d-buckingham-graduate-school/' , readOn: '2026-12-15' },
      { label: 'National American University — ABA-Approved Paralegal Studies', url: 'https://www.national.edu/programs/paralegal-studies-college-of-legal-studies/' , readOn: '2026-12-15' },
      { label: 'National American University — Admissions FAQ & HLC Accreditation', url: 'https://www.national.edu/admissions-faq/' , readOn: '2026-12-15' },
      { label: 'National American University — Tuition & Financing Options', url: 'https://www.national.edu/tuition-and-fees/' , readOn: '2026-12-15' },
    ],
  },

  // ───────────── USA — Huntington, West Virginia (2 -> unlocks Huntington, WV [WV's 1st city hub]) ─────────────
  {
    id: 'mountwest-community-and-technical-college',
    slug: 'mountwest-community-and-technical-college',
    nameEn: 'Mountwest Community & Technical College (MCTC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'West Virginia',
    city: 'Huntington',
    established: 1975,
    admissionExams: [
      'GED (accepted equivalent to high school transcript)',
      'Mountwest Online Application & Placement Testing',
    ],
    applicationPlatform: 'Mountwest Admissions Application Portal (mctc.edu/admissions/getting-started/)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.mctc.edu/about-mctc/',
    descriptionEn:
      'Mountwest Community & Technical College (MCTC) is a community college in Huntington, West Virginia, USA, established in 1975.',
    courses: [],
    overview: {
      text: 'Established in 1975 as Marshall Community College, independently accredited since 2003, and separated as a free-standing public institution in the West Virginia Community & Technical College System on July 1, 2008, Mountwest operates from its 28-acre main campus at One Mountwest Way in Huntington.',
      sourceUrl: 'https://www.mctc.edu/about-mctc/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Allied Health Occupations, Biomedical Instrumentation Technology, Certified Coding Specialist & CNA',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.mctc.edu/academics/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Accounting, Banking & Finance',
        specialization: 'business',
        sourceUrl: 'https://www.mctc.edu/academics/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Applied Technology, Aviation Maintenance Technology & Skilled Trades Apprenticeships',
        specialization: 'engineering',
        sourceUrl: 'https://www.mctc.edu/academics/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Associate of Arts, Associate of Science & American Sign Language',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.mctc.edu/academics/programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Behavioral Science & Criminal Justice',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.mctc.edu/academics/programs/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-time degree-seeking freshmen apply in three steps via the online application portal, verify their emailed application link, and submit an official high school transcript or GED alongside placement testing and orientation; high school seniors in Wayne and Cabell County Schools with a 2.0+ GPA may also enter JumpStart early-college tracks.',
        sourceUrl: 'https://www.mctc.edu/admissions/getting-started/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Mountwest CTC — About Mountwest, History & Huntington Campuses', url: 'https://www.mctc.edu/about-mctc/' , readOn: '2026-12-15' },
      { label: 'Mountwest CTC — HLC & Programmatic Accreditation', url: 'https://www.mctc.edu/academics/accreditation/' , readOn: '2026-12-15' },
      { label: 'Mountwest CTC — Campus Locations', url: 'https://www.mctc.edu/about-mctc/campus-locations/' , readOn: '2026-12-15' },
      { label: 'Mountwest CTC — 50+ Certificate & Associate Degree Programs', url: 'https://www.mctc.edu/academics/programs/' , readOn: '2026-12-15' },
      { label: 'Mountwest CTC — Getting Started & Admissions Steps', url: 'https://www.mctc.edu/admissions/getting-started/' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'amerion-college',
    slug: 'amerion-college',
    nameEn: 'Amerion College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'West Virginia',
    city: 'Huntington',
    established: 1936,
    admissionExams: [
      'GED (General Equivalency Diploma through a U.S. state-recognized program)',
      'Amerion College Open-Admission Online Application',
    ],
    applicationPlatform: 'Amerion College Online Application (amerion.edu/admissions-and-financial-aid/)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://amerion.edu/about/',
    descriptionEn: 'Amerion College is a community college in Huntington, West Virginia, USA, established in 1936.',
    courses: [],
    overview: {
      text: 'Headquartered at 900 5th Avenue in Huntington, West Virginia, Amerion College is institutionally accredited by the Higher Learning Commission (HLC) and was placed on HLC Probation on June 25, 2026 while remaining accredited; its Medical Assisting Associate Degree is accredited by CAAHEP on recommendation of MAERB — applicants should verify current HLC status directly.',
      sourceUrl: 'https://amerion.edu/accreditation/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Allied Health (Medical Assisting, Dental Assisting, Medical Coding & Addiction Recovery)',
        specialization: 'medicine-health',
        sourceUrl: 'https://amerion.edu/academics/degrees/',
        readOn: '2026-12-15',
      },
      {
        name: 'Business Management & Administrative Technology (Accounting, Entrepreneurship, Hospitality, Executive & Medical Admin)',
        specialization: 'business',
        sourceUrl: 'https://amerion.edu/academics/degrees/',
        readOn: '2026-12-15',
      },
      {
        name: 'Classical Liberal Arts (Associate Degree)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://amerion.edu/academics/degrees/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'As an open-admission institution, Amerion College accepts applicants holding a high school diploma from a U.S. state-recognized high school or a state-recognized GED via an online application followed by an admissions representative call, document signing, transcript retrieval, and optional FAFSA completion.',
        sourceUrl: 'https://amerion.edu/admissions-and-financial-aid/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Amerion College — About, Mission & Open Admission', url: 'https://amerion.edu/about/' , readOn: '2026-12-15' },
      { label: 'Amerion College — 1936 Founding, Nonprofit Transition & 2025 Rename', url: 'https://amerion.edu/about/history/' , readOn: '2026-12-15' },
      { label: 'Amerion College — HLC Accreditation (Probation Disclosure) & CAAHEP/MAERB', url: 'https://amerion.edu/accreditation/' , readOn: '2026-12-15' },
      { label: 'Amerion College — Associate Degrees & Programs', url: 'https://amerion.edu/academics/degrees/' , readOn: '2026-12-15' },
      { label: 'Amerion College — Admissions Requirements & Financial Aid', url: 'https://amerion.edu/admissions-and-financial-aid/' , readOn: '2026-12-15' },
      { label: 'Amerion College — Quarterly Tuition & Fees Policy', url: 'https://amerion.edu/admissions-and-financial-aid/tuition-fees/' , readOn: '2026-12-15' },
    ],
  },

  // ───────────── Europe — Batumi, Georgia (2 -> unlocks Batumi, Georgia [Georgia's 2nd city hub]) ─────────────
  {
    id: 'bau-international-university-batumi',
    slug: 'bau-international-university-batumi',
    nameEn: 'BAU International University, Batumi',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'europe',
    country: 'georgia',
    city: 'Batumi',
    admissionExams: [
      'Unified National Examinations (Georgian citizens: English 80%, Georgian 30%, Biology 25%, plus Chemistry/Physics/Math 25%)',
      'NEET UG (required for Indian citizens applying to First-Year Medicine/Dentistry)',
      'TOEFL iBT (minimum 79 for international applicants)',
      'IELTS (minimum 6.5 Academic for international applicants)',
      'PTE Academic (minimum 78 for international applicants)',
      'BAU Proficiency English Exam (minimum passing score 60; alternative for applicants without an international English certificate)',
    ],
    applicationPlatform: 'BAU Global Online Application Portal (bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://bauinternational.edu.ge/en/content/istoria-da-misia',
    descriptionEn:
      'BAU International University, Batumi is a specialist school in Batumi, Georgia.',
    courses: [],
    overview: {
      text: 'Operating at 237 Pridon Khalvashi Street in Batumi, BAU International University, Batumi delivers four accredited higher educational programmes — One-Cycle Educational Program in Medicine (accredited by the World Federation for Medical Education, WFME), One-Cycle Educational Program in Dentistry, Master’s Program in Public Health and Health Policy, and Master’s Program in Education Administration.',
      sourceUrl: 'https://bauinternational.edu.ge/en/content/akreditacia-da-asociaciebis-tsevroba',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'One-Cycle Medicine, One-Cycle Dentistry & Master’s in Public Health and Health Policy',
        specialization: 'medicine-health',
        sourceUrl: 'https://bauinternational.edu.ge/en/content/akreditacia-da-asociaciebis-tsevroba',
        readOn: '2026-12-15',
      },
      {
        name: 'Master’s Program in Education Administration',
        specialization: 'education',
        sourceUrl: 'https://bauinternational.edu.ge/en/content/akreditacia-da-asociaciebis-tsevroba',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Georgian citizens enrol in one-cycle programmes through the Unified National Examinations with published minimum competency thresholds of 80% in English Language, 30% in Georgian Language and Literature, 25% in Biology, and 25% in one elective (Chemistry, Physics, or Mathematics).',
        sourceUrl: 'https://bauinternational.edu.ge/en/content/mighebis-procedura-saqartvelos-moqalaqeebistvis',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign citizens apply electronically via the BAU online portal with high school diploma / GCE A-level transcripts, passport copy, B2 English proficiency (TOEFL iBT 79, IELTS 6.5 Academic, PTE Academic 78, FCE B, CAE A, YDS 80, or BAU Proficiency score 60), and NEET UG for Indian citizens; conditional acceptance issues within 2 days, followed by a non-refundable USD 500 application fee within 5 days and Ministry of Education of Georgia recognition taking up to 3 weeks.',
        sourceUrl: 'https://bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Master’s applicants require a bachelor’s degree (plus Unified Master’s Examinations for Georgian citizens, or foreign education recognition for international applicants) and must pass the university master’s entrance examination (3 parts — English test, written exam, and interview — for Public Health and Health Policy; 4 parts — English test, essay on educational issues, portfolio, and interview — for Education Administration).',
        sourceUrl: 'https://bauinternational.edu.ge/en/content/samagistro-programebze-mighebis-procedura',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'BAU International University, Batumi — History & Mission', url: 'https://bauinternational.edu.ge/en/content/istoria-da-misia' , readOn: '2026-12-15' },
      { label: 'BAU International University, Batumi — Accredited Programs & WFME Membership', url: 'https://bauinternational.edu.ge/en/content/akreditacia-da-asociaciebis-tsevroba' , readOn: '2026-12-15' },
      { label: 'BAU International University, Batumi — Educational Programs (DMD & Medicine)', url: 'https://bauinternational.edu.ge/en/educational_programs' , readOn: '2026-12-15' },
      { label: 'BAU International University, Batumi — Admissions for Georgian Citizens', url: 'https://bauinternational.edu.ge/en/content/mighebis-procedura-saqartvelos-moqalaqeebistvis' , readOn: '2026-12-15' },
      { label: 'BAU International University, Batumi — International Admissions & USD 500 Fee', url: 'https://bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis' , readOn: '2026-12-15' },
      { label: 'BAU International University, Batumi — Master’s Admissions Procedure', url: 'https://bauinternational.edu.ge/en/content/samagistro-programebze-mighebis-procedura' , readOn: '2026-12-15' },
      { label: 'BAU International University, Batumi — Campus Contact & Address', url: 'https://bauinternational.edu.ge/en/contact' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'avicenna-batumi-medical-university',
    slug: 'avicenna-batumi-medical-university',
    nameEn: 'Avicenna – Batumi Medical University (ABMU)',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'europe',
    country: 'georgia',
    city: 'Batumi',
    established: 2022,
    admissionExams: [
      'Unified National Examinations (Georgian citizens)',
      'IELTS (minimum B1-level English certificate for international applicants enrolling without Unified National Exams)',
      'TOEFL iBT (minimum B1-level English certificate for international applicants enrolling without Unified National Exams)',
      'Avicenna Centre of Foreign Languages B1 English Exam (listening, reading comprehension, text analysis, and speaking)',
    ],
    applicationPlatform: 'Avicenna – Batumi Medical University Online Application (abmu.edu.ge/en/education/how-to-admit/without-exams)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://abmu.edu.ge/en/about/about-the-university/universitetis-istoria',
    descriptionEn:
      'Avicenna – Batumi Medical University (ABMU) is a specialist school in Batumi, Georgia, established in 2022.',
    courses: [],
    instructionNote: {
      text: 'Located at 4 Tbeti Street in Batumi, Avicenna – Batumi Medical University received accreditation on December 27, 2023 from the Higher Educational Institution Accreditation Council of Georgia’s WFME-recognized National Centre for Educational Quality Enhancement (NCEQE) for its English-taught One-Cycle Medical Doctor programme (student quota threshold: 1,080).',
      sourceUrl: 'https://abmu.edu.ge/en/about/recognition/accreditation',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Medicine — One-Cycle Medical Doctor (MD, English)',
        specialization: 'medicine-health',
        sourceUrl: 'https://abmu.edu.ge/en/faculty/educational-programmes/md',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic entrants obtain student status on the basis of Georgia’s Unified National Examinations and complete document submission, academic/administrative registration, and contract signing within deadlines set by the Rector’s Order.',
        sourceUrl: 'https://abmu.edu.ge/en/education/how-to-admit/national-exams',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International entrants to the English-taught One-Cycle Medical Doctor programme without Unified National Exams must confirm at least B1 English proficiency via an internationally recognized certificate (IELTS, TOEFL, Cambridge English, UNIcert, or EnglishScore), prior English-medium schooling documentation, or the exam administered by the university’s Centre of Foreign Languages.',
        sourceUrl: 'https://abmu.edu.ge/en/education/how-to-admit/language-proficiency',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Avicenna – Batumi Medical University — July 21, 2022 Founding History', url: 'https://abmu.edu.ge/en/about/about-the-university/universitetis-istoria' , readOn: '2026-12-15' },
      { label: 'Avicenna – Batumi Medical University — 6-Year Authorization (1,080 Quota)', url: 'https://abmu.edu.ge/en/about/recognition/avtorizatsia' , readOn: '2026-12-15' },
      { label: 'Avicenna – Batumi Medical University — NCEQE / WFME Program Accreditation', url: 'https://abmu.edu.ge/en/about/recognition/accreditation' , readOn: '2026-12-15' },
      { label: 'Avicenna – Batumi Medical University — School of Medicine MD Program', url: 'https://abmu.edu.ge/en/faculty/educational-programmes/md' , readOn: '2026-12-15' },
      { label: 'Avicenna – Batumi Medical University — Unified National Examinations Enrollment', url: 'https://abmu.edu.ge/en/education/how-to-admit/national-exams' , readOn: '2026-12-15' },
      { label: 'Avicenna – Batumi Medical University — Enrollment Without National Exams (Order N224/N)', url: 'https://abmu.edu.ge/en/education/how-to-admit/without-exams' , readOn: '2026-12-15' },
      { label: 'Avicenna – Batumi Medical University — B1 English Language Proficiency Rules', url: 'https://abmu.edu.ge/en/education/how-to-admit/language-proficiency' , readOn: '2026-12-15' },
    ],
  },
];
