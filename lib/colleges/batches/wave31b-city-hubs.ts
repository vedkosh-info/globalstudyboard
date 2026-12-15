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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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

  // ───────────── India — Roorkee, Uttarakhand (2 -> unlocks Roorkee, UK [Uttarakhand's 2nd city hub]) ─────────────
  {
    id: 'coer-university-roorkee',
    slug: 'coer-university-roorkee',
    nameEn: 'COER University, Roorkee',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Roorkee',
    established: 1998,
    admissionExams: [
      'JEE Main (valid score with 75% Class 12 science stream required for B.Tech. per COER FAQ)',
      'COER University Entrance & Merit-Based Online/Offline Admission (INR 1,000 registration fee)',
    ],
    applicationPlatform: 'COER University Online & Campus Admission Office (coeruniversity.ac.in/admissions)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://coeruniversity.ac.in/about-us/overview',
    descriptionEn: 'COER University, Roorkee is a private university in Roorkee, Uttarakhand, India, established in 1998.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1998 as College of Engineering Roorkee (COER) and approved by the Government of Uttarakhand as a state private university in 2021 (renamed COER University in 2023), the UGC-recognised 75-acre Roorkee campus delivers diploma, undergraduate, postgraduate, and Ph.D. programmes across 13 constituent colleges.',
      sourceUrl: 'https://coeruniversity.ac.in/about-us/overview',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Engineering (CoE)',
        specialization: 'engineering',
        sourceUrl: 'https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Smart Computing',
        specialization: 'computing',
        sourceUrl: 'https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Business Studies',
        specialization: 'business',
        sourceUrl: 'https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Legal Studies',
        specialization: 'law',
        sourceUrl: 'https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Smart Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://coeruniversity.ac.in/about-us/overview',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Media Studies',
        specialization: 'media-communication',
        sourceUrl: 'https://coeruniversity.ac.in/about-us/overview',
        readOn: '2026-12-15',
      },
      {
        name: 'Colleges of Nursing, Pharmacy, Health Sciences, Allied & Healthcare Sciences, and Ayurveda & Hospital',
        specialization: 'medicine-health',
        sourceUrl: 'https://coeruniversity.ac.in/about-us/overview',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Candidates apply either online (completing the admission form, choosing college and course, uploading documents, and paying the online registration fee) or offline at the Roorkee–Haridwar Road campus Admission Office with an INR 1,000 registration fee.',
        sourceUrl: 'https://coeruniversity.ac.in/admissions',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'COER’s FAQ specifies English as the medium of instruction, merit- and entrance-based selection with zero donation seats, and valid JEE Main scores plus a minimum 75% Class 12 science aggregate for B.Tech. admission.',
        sourceUrl: 'https://coeruniversity.ac.in/admissions/faq',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'COER University — Overview, 1998–2023 History & 13 Constituent Colleges', url: 'https://coeruniversity.ac.in/about-us/overview' , readOn: '2026-12-15' },
      { label: 'COER University — Online & Offline Admission Process', url: 'https://coeruniversity.ac.in/admissions' , readOn: '2026-12-15' },
      { label: 'COER University — Course Eligibility & Fee Structure', url: 'https://coeruniversity.ac.in/admissions/course-eligibility-fee-structure' , readOn: '2026-12-15' },
      { label: 'COER University — Admissions FAQ (JEE Main & Medium of Instruction)', url: 'https://coeruniversity.ac.in/admissions/faq' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'quantum-university-roorkee',
    slug: 'quantum-university-roorkee',
    nameEn: 'Quantum University, Roorkee',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Roorkee',
    admissionExams: [
      'Q-CARE (Quantum Entrance cum Scholarship Exam — 60-minute aptitude test)',
      'Quantum University Online Application (INR 1,200 registration fee)',
    ],
    applicationPlatform: 'Quantum University Online Admissions & Q-CARE Slot Portal (quantumuniversity.edu.in/admissions)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://quantumuniversity.edu.in/discover/recognitions-approvals',
    descriptionEn:
      'Quantum University, Roorkee is a private university in Roorkee, Uttarakhand, India.',
    courses: [],
    instructionNote: {
      text: 'Located on the Roorkee–Dehradun Highway (NH-73) at Mandawar, Roorkee, Quantum University is recognised by the University Grants Commission (UGC) under Section 2(f) of the UGC Act, 1956, holds Association of Indian Universities (AIU) membership, and maintains statutory approvals from the Bar Council of India (BA LLB / BBA LLB), Pharmacy Council of India (D.Pharma / B.Pharma), and Paramedical Council of Uttarakhand (BMLT / BMRIT / BPT).',
      sourceUrl: 'https://quantumuniversity.edu.in/discover/recognitions-approvals',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Technology (B.Tech., M.Tech. & Engineering Diplomas)',
        specialization: 'engineering',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Applications (BCA, BCA Hons. & MCA)',
        specialization: 'computing',
        sourceUrl: 'https://quantumuniversity.edu.in/admissions',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Business & School of Hospitality & Tourism (BBA, B.Com., MBA, M.Com., BHM)',
        specialization: 'business',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Graduate Studies — Sciences (B.Sc. Hons. & M.Sc.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Graduate Studies — Humanities & Social Sciences (BA Hons. & MA)',
        specialization: 'social-sciences',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Agricultural Studies (B.Sc. Hons. Agriculture & M.Sc. Agronomy)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Health Sciences (Pharmacy, Physiotherapy, Optometry, MLT & Nutrition)',
        specialization: 'medicine-health',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Media Studies & Design (Journalism & Mass Communication, Animation & VFX)',
        specialization: 'media-communication',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Law (BA LLB Hons. & BBA LLB Hons.)',
        specialization: 'law',
        sourceUrl: 'https://quantumuniversity.edu.in/programs/undergraduate',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants follow a four-step workflow: complete the online application form with an INR 1,200 registration fee, book and sit the 60-minute Q-CARE (Quantum Entrance cum Scholarship Exam), receive a Provision Letter of Admission (PLA) with 15 days to pay the first fee instalment, and submit documents to receive the Confirmation Letter of Admission (CLA).',
        sourceUrl: 'https://quantumuniversity.edu.in/admissions',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Quantum University — UGC Section 2(f), BCI, PCI & AIU Recognitions', url: 'https://quantumuniversity.edu.in/discover/recognitions-approvals' , readOn: '2026-12-15' },
      { label: 'Quantum University — Vision & Mission', url: 'https://quantumuniversity.edu.in/discover/vision-mission' , readOn: '2026-12-15' },
      { label: 'Quantum University — Undergraduate Programs & Schools', url: 'https://quantumuniversity.edu.in/programs/undergraduate' , readOn: '2026-12-15' },
      { label: 'Quantum University — Postgraduate Programs', url: 'https://quantumuniversity.edu.in/programs/postgraduate' , readOn: '2026-12-15' },
      { label: 'Quantum University — Admissions & Q-CARE 4-Step Process', url: 'https://quantumuniversity.edu.in/admissions' , readOn: '2026-12-15' },
      { label: 'Quantum University — Roorkee NH-73 Campus Contact', url: 'https://quantumuniversity.edu.in/contacts' , readOn: '2026-12-15' },
    ],
  },

  // ───────────── India — Palakkad, Kerala (2 -> unlocks Palakkad, KL [Kerala's 4th city hub]) ─────────────
  {
    id: 'government-victoria-college-palakkad',
    slug: 'government-victoria-college-palakkad',
    nameEn: 'Government Victoria College, Palakkad',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Kerala',
    city: 'Palakkad',
    established: 1866,
    admissionExams: [
      'University of Calicut Centralised Admission Process (UG CUFYUGP & PG CAP)',
    ],
    applicationPlatform: 'University of Calicut CAP & GVC Palakkad Admission Dashboard (gvc.ac.in/admission/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.gvc.ac.in/college-profile/',
    descriptionEn:
      'Government Victoria College, Palakkad is a public university in Palakkad, Kerala, India, established in 1866.',
    courses: [],
    instructionNote: {
      text: 'Affiliated to the University of Calicut and accredited by NAAC with Grade A (CGPA 3.2, 4th Cycle), Government Victoria College, Palakkad delivers 31 programmes across three tiers (15 undergraduate, 11 postgraduate, and 5 doctoral) under semester and choice-based credit curricula.',
      sourceUrl: 'https://www.gvc.ac.in/academics/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Science Departments (Botany, Chemistry, Mathematics, Physics, Statistics & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gvc.ac.in/departments/',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.gvc.ac.in/departments/',
        readOn: '2026-12-15',
      },
      {
        name: 'Arts & Humanities (History, Political Science, Psychology & Economics)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.gvc.ac.in/departments/',
        readOn: '2026-12-15',
      },
      {
        name: 'Languages (Arabic, English, Hindi, Malayalam, Sanskrit & Tamil)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gvc.ac.in/departments/',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Commerce',
        specialization: 'business',
        sourceUrl: 'https://www.gvc.ac.in/departments/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Four-year undergraduate (CUFYUGP) admission follows University of Calicut allotments; allotted candidates report on campus with their CAP ID, original certificates, photocopies, and three passport-size photographs for QR registration, nodal verification, Principal approval, and fee payment.',
        sourceUrl: 'https://www.gvc.ac.in/ug-admission-2026/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate admissions follow University of Calicut PG CAP circulars and department-wise allotments, requiring original admit cards, CAP application printouts, mandatory fee receipts, qualifying degree/mark lists, Transfer Certificate, Conduct Certificate, and percentage certificates for non-Calicut University graduates.',
        sourceUrl: 'https://www.gvc.ac.in/pg-admission-2026/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Government Victoria College, Palakkad — 1866–1888 College Profile & History', url: 'https://www.gvc.ac.in/college-profile/' , readOn: '2026-12-15' },
      { label: 'Government Victoria College, Palakkad — About & NAAC 4th Cycle A (3.2)', url: 'https://www.gvc.ac.in/about/' , readOn: '2026-12-15' },
      { label: 'Government Victoria College, Palakkad — Academics (31 UG/PG/PhD Programmes)', url: 'https://www.gvc.ac.in/academics/' , readOn: '2026-12-15' },
      { label: 'Government Victoria College, Palakkad — Academic Departments', url: 'https://www.gvc.ac.in/departments/' , readOn: '2026-12-15' },
      { label: 'Government Victoria College, Palakkad — 2026–27 Admissions Hub', url: 'https://www.gvc.ac.in/admission/' , readOn: '2026-12-15' },
      { label: 'Government Victoria College, Palakkad — CUFYUGP UG Admission Process', url: 'https://www.gvc.ac.in/ug-admission-2026/' , readOn: '2026-12-15' },
      { label: 'Government Victoria College, Palakkad — PG CAP Admission Process & Documents', url: 'https://www.gvc.ac.in/pg-admission-2026/' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'government-engineering-college-palakkad',
    slug: 'government-engineering-college-palakkad',
    nameEn: 'Government Engineering College, Sreekrishnapuram, Palakkad (GEC Palakkad)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    region: 'india',
    country: 'india',
    state: 'Kerala',
    city: 'Palakkad',
    admissionExams: [
      'Kerala Government & APJ Abdul Kalam Technological University (KTU) B.Tech. / M.Tech. Admissions & Spot Admission',
    ],
    applicationPlatform: 'GEC Sreekrishnapuram Palakkad Admissions & KTU Portal (gecskp.ac.in/admission.php)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.gecskp.ac.in/affiliation.php',
    descriptionEn:
      'Government Engineering College, Sreekrishnapuram, Palakkad (GEC Palakkad) is an institute of technology in Palakkad, Kerala, India.',
    courses: [],
    instructionNote: {
      text: 'Government Engineering College, Sreekrishnapuram, Palakkad holds AICTE Extension of Approval through 2026–27, APJ Abdul Kalam Kerala Technological University (KTU) affiliation, and National Board of Accreditation (NBA) accreditation for UG Electrical & Electronics Engineering through June 30, 2027 alongside prior NBA accreditations for CSE, ECE, Mechanical, and Information Technology.',
      sourceUrl: 'https://www.gecskp.ac.in/affiliation.php',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Computer Science & Engineering and Information Technology (B.Tech., M.Tech. Computational Linguistics / AI & Data Science, Ph.D.)',
        specialization: 'computing',
        sourceUrl: 'https://www.gecskp.ac.in/courses.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Civil, Mechanical, Electrical & Electronics, and Electronics & Communication Engineering (B.Tech. & M.Tech.)',
        specialization: 'engineering',
        sourceUrl: 'https://www.gecskp.ac.in/courses.php',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Four-year full-time B.Tech. branches span CSE, ECE (60 + 6 lateral entry), IT (63 + 6 lateral entry), Mechanical, EEE, and Civil Engineering under KTU affiliation (with IT listing University of Calicut affiliation on the courses page).',
        sourceUrl: 'https://www.gecskp.ac.in/courses.php',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Two-year full-time M.Tech. programmes under KTU span Computational Linguistics, Robotics, Electrical Drives and Control, Artificial Intelligence and Data Science, and IoT, alongside Ph.D. research in Computer Science and Engineering.',
        sourceUrl: 'https://www.gecskp.ac.in/courses.php',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'GEC Sreekrishnapuram, Palakkad — B.Tech., M.Tech. & Ph.D. Courses', url: 'https://www.gecskp.ac.in/courses.php' , readOn: '2026-12-15' },
      { label: 'GEC Sreekrishnapuram, Palakkad — AICTE, KTU & NBA Affiliations', url: 'https://www.gecskp.ac.in/affiliation.php' , readOn: '2026-12-15' },
      { label: 'GEC Sreekrishnapuram, Palakkad — 2026–27 Admission Notices', url: 'https://www.gecskp.ac.in/admission.php' , readOn: '2026-12-15' },
      { label: 'GEC Sreekrishnapuram, Palakkad — Campus Address (Palakkad 678633)', url: 'https://www.gecskp.ac.in/contact.php' , readOn: '2026-12-15' },
    ],
  },

  // ───────────── India — Vellore, Tamil Nadu (2 -> unlocks Vellore, TN [Tamil Nadu's 4th city hub]) ─────────────
  {
    id: 'tpgit-vellore',
    slug: 'tpgit-vellore',
    nameEn: 'Thanthai Periyar Government Institute of Technology (TPGIT), Vellore',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    region: 'india',
    country: 'india',
    state: 'Tamil Nadu',
    city: 'Vellore',
    established: 1990,
    admissionExams: [
      'TNEA Counselling (Counselling Code 1516, affiliated to Anna University, Chennai)',
      'Anna University / Tamil Nadu Postgraduate & Part-Time Engineering Admissions (M.E. & M.C.A.)',
    ],
    applicationPlatform: 'Tamil Nadu Engineering Admissions — TNEA Code 1516 (tpgit.edu.in/programs-offered)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://tpgit.edu.in/programs-offered',
    descriptionEn:
      'Thanthai Periyar Government Institute of Technology (TPGIT), Vellore is an institute of technology in Vellore, Tamil Nadu, India, established in 1990.',
    courses: [],
    instructionNote: {
      text: 'Located in Vellore (PIN 632002) and affiliated to Anna University, Chennai under TNEA Counselling Code 1516, TPGIT began its first B.E. branches in 1990 and lists 10 academic programmes with 576 total intake seats across full-time B.E., M.E., M.C.A., and part-time B.E. tracks.',
      sourceUrl: 'https://tpgit.edu.in/programs-offered',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Engineering Departments (Civil, Mechanical, ECE, EEE & Robotics and Automation — B.E., M.E. & Part-Time)',
        specialization: 'engineering',
        sourceUrl: 'https://tpgit.edu.in/programs-offered',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science & Engineering (B.E.) and Master of Computer Applications (M.C.A.)',
        specialization: 'computing',
        sourceUrl: 'https://tpgit.edu.in/programs-offered',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate B.E. admissions use TNEA Counselling Code 1516 across six branches: Civil Engineering (60 seats), Mechanical Engineering (120 seats), Electronics & Communication Engineering (120 seats), Electrical & Electronics Engineering (60 seats), Computer Science & Engineering (60 seats), and Robotics & Automation Engineering (60 seats, started 2025), plus part-time B.E. Mechanical (40 seats) and ECE (30 seats).',
        sourceUrl: 'https://tpgit.edu.in/programs-offered',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate intakes under Anna University affiliation cover M.E. Manufacturing Engineering (18 seats), M.E. Applied Electronics Engineering (18 seats), M.E. Structural Engineering (18 seats), and Master of Computer Applications (M.C.A., 60 seats).',
        sourceUrl: 'https://tpgit.edu.in/programs-offered',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'TPGIT Vellore — Programs Offered, Intake Seats & TNEA Code 1516', url: 'https://tpgit.edu.in/programs-offered' , readOn: '2026-12-15' },
      { label: 'TPGIT Vellore — Organisation Structure & Anna University Affiliation', url: 'https://tpgit.edu.in/organisation-structure' , readOn: '2026-12-15' },
      { label: 'TPGIT Vellore — Bagayam, Vellore Campus Contact', url: 'https://tpgit.edu.in/contact-us' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'muthurangam-government-arts-college-vellore',
    slug: 'muthurangam-government-arts-college-vellore',
    nameEn: 'Muthurangam Government Arts College (MGAC), Vellore',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Tamil Nadu',
    city: 'Vellore',
    established: 1965,
    admissionExams: [
      'Tamil Nadu Government Arts & Science / Thiruvalluvar University Autonomous College Admissions',
    ],
    applicationPlatform: 'MGAC Vellore Autonomous College Admissions (mgacvlr.edu.in/courses.html)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.mgacvlr.edu.in/about.html',
    descriptionEn:
      'Muthurangam Government Arts College (MGAC), Vellore is a public university in Vellore, Tamil Nadu, India, established in 1965.',
    courses: [],
    instructionNote: {
      text: 'Inaugurated on November 1, 1965 in Vellore, Muthurangam Government Arts College is affiliated to Thiruvalluvar University, Vellore, recognised under UGC Sections 2(f) and 12(B), approved by AICTE, granted UGC Autonomous status on January 27, 2005, and accredited by NAAC.',
      sourceUrl: 'https://www.mgacvlr.edu.in/about.html',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Science Departments (Chemistry, Mathematics, Physics, Zoology & Nutrition and Dietetics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.mgacvlr.edu.in/courses.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science (B.Sc., M.Sc., M.Phil. & Ph.D.)',
        specialization: 'computing',
        sourceUrl: 'https://www.mgacvlr.edu.in/courses.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Commerce & Business Administration (B.Com., BBA, M.Com., AICTE-Approved MBA & Ph.D.)',
        specialization: 'business',
        sourceUrl: 'https://www.mgacvlr.edu.in/courses.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Arts & Languages (English Literature, Tamil Literature & History)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.mgacvlr.edu.in/courses.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Economics (BA, MA, M.Phil. & Ph.D.)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.mgacvlr.edu.in/courses.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate Shift I and Shift II programmes span BA (Economics, English Literature, History, Tamil Literature), BBA, BCom, and BSc (Chemistry, Computer Science, Mathematics, Nutrition & Dietetics, Physics, Zoology) in English and Tamil media where listed, with published fee schedules (effective 2021–22) showing grand totals of INR 1,736–2,336.',
        sourceUrl: 'https://www.mgacvlr.edu.in/courses.html',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Postgraduate and research tracks include MA (Economics, English, History, Tamil), MCom, AICTE-approved MBA, MSc (Chemistry, Computer Science, Mathematics, Physics, Zoology, Foods & Nutrition), plus nine MPhil and nine PhD tracks (eight shared disciplines, plus MPhil History and PhD Management).',
        sourceUrl: 'https://www.mgacvlr.edu.in/courses.html',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'MGAC Vellore — About Us, 1965 History & UGC Autonomous Status', url: 'https://www.mgacvlr.edu.in/about.html' , readOn: '2026-12-15' },
      { label: 'MGAC Vellore — UG, PG, Research Courses & Fee Structure', url: 'https://www.mgacvlr.edu.in/courses.html' , readOn: '2026-12-15' },
      { label: 'MGAC Vellore — Otteri Road, Vellore Campus Contact', url: 'https://www.mgacvlr.edu.in/contact.html' , readOn: '2026-12-15' },
    ],
  },

  // ───────────── India — Tezpur, Assam (2 -> unlocks Tezpur, AS [Assam's 3rd city hub]) ─────────────
  {
    id: 'lgbrimh-tezpur',
    slug: 'lgbrimh-tezpur',
    nameEn: 'Lokopriya Gopinath Bordoloi Regional Institute of Mental Health (LGBRIMH), Tezpur',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'india',
    country: 'india',
    state: 'Assam',
    city: 'Tezpur',
    established: 1876,
    admissionExams: [
      'GU-PGET / Gauhati University Merit List & LGBRIMH Admission Counselling (Clinical Psychology, Psychiatric Social Work, Psychiatric Nursing & MLS)',
      'LGBRIMH MD Psychiatry, Ph.D. & Post-Doctoral Fellowship Admissions',
    ],
    applicationPlatform: 'LGBRIMH Tezpur Academic Office & Gauhati University Merit Counselling (lgbrimh.gov.in/admission.html)',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.lgbrimh.gov.in/history.html',
    descriptionEn:
      'Lokopriya Gopinath Bordoloi Regional Institute of Mental Health (LGBRIMH), Tezpur is a specialist school in Tezpur, Assam, India, established in 1876.',
    courses: [],
    instructionNote: {
      text: 'Tracing its origins to April 1876 in Tezpur, renamed in 1989 and upgraded to a regional institute in 1999, LGBRIMH was taken over on June 1, 2007 by the Ministry of Health and Family Welfare, Government of India as a tertiary care psychiatric institute serving the North Eastern region.',
      sourceUrl: 'https://www.lgbrimh.gov.in/history.html',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Psychiatry, Psychiatric Nursing, Clinical Psychology, Psychiatric Social Work & Medical Laboratory Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.lgbrimh.gov.in/courses.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Master’s admissions for Clinical Psychology, Psychiatric Social Work, Psychiatric Nursing, and Medical Laboratory Sciences use Gauhati University (GU-PGET) merit lists and LGBRIMH on-campus counselling with separate North Eastern Region (NER) deputed/sponsored and open-category rounds.',
        sourceUrl: 'https://www.lgbrimh.gov.in/admission.html',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'LGBRIMH Tezpur — 1876–2007 History & MoHFW Status', url: 'https://www.lgbrimh.gov.in/history.html' , readOn: '2026-12-15' },
      { label: 'LGBRIMH Tezpur — Location & Connectivity (Tezpur, Assam)', url: 'https://www.lgbrimh.gov.in/location.html' , readOn: '2026-12-15' },
      { label: 'LGBRIMH Tezpur — Courses Offered & Seat Intakes', url: 'https://www.lgbrimh.gov.in/courses.html' , readOn: '2026-12-15' },
      { label: 'LGBRIMH Tezpur — 2026–27 Admission Counselling Notifications', url: 'https://www.lgbrimh.gov.in/admission.html' , readOn: '2026-12-15' },
      { label: 'LGBRIMH Tezpur — 2026–27 Admission Seat Matrix & Academic Office', url: 'https://www.lgbrimh.gov.in/Admission-seat-matrix.html' , readOn: '2026-12-15' },
    ],
  },

  {
    id: 'tezpur-college',
    slug: 'tezpur-college',
    nameEn: 'Tezpur College',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Assam',
    city: 'Tezpur',
    established: 1965,
    admissionExams: [
      'Assam SAMARTH Unified Admission Portal (merit-based FYUGP 1st-semester admissions)',
      'Gauhati University One-Time Registration (ABC ID required after admission)',
    ],
    applicationPlatform: 'SAMARTH Unified Admission Portal & Tezpur College Merit Lists (tezpurcollege.com/admission.php)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.tezpurcollege.com/about.php',
    descriptionEn: 'Tezpur College is a public university in Tezpur, Assam, India, established in 1965.',
    courses: [],
    instructionNote: {
      text: 'Established in 1965 in Tezpur, Assam and affiliated to Gauhati University since December 1, 1972, Tezpur College holds NAAC Grade B+ (3rd cycle) and offers BA, BSc, BCom, BBA, Travel and Tourism Management (TTM), and music (B.Muse and postgraduate M.Muse) programmes alongside a Krishna Kanta Handique State Open University (KKHSOU) study centre.',
      sourceUrl: 'https://www.tezpurcollege.com/about.php',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Arts & Humanities (Assamese, Bengali, Bodo, English, Hindi, Nepali, History, Philosophy, Art & Music)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.tezpurcollege.com/prospectus.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Social Sciences (Economics, Education, Geography & Political Science)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.tezpurcollege.com/prospectus.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Science Departments (Botany, Chemistry, Mathematics, Physics & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tezpurcollege.com/prospectus.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Commerce, Business Administration (BBA) & Travel and Tourism Management',
        specialization: 'business',
        sourceUrl: 'https://www.tezpurcollege.com/prospectus.php',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants who have passed Class 12 or equivalent apply to 1st-semester BA, BSc, BCom, and BBA programmes under the Four-Year Undergraduate Programme (FYUGP) through the SAMARTH Unified Admission Portal; selection is strictly merit-based under Government of Assam reservation norms, and admitted students must obtain an Academic Bank of Credits (ABC) ID for Gauhati University registration.',
        sourceUrl: 'https://www.tezpurcollege.com/admission.php',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    sources: [
      { label: 'Tezpur College — About Us, 1965 Founding, Gauhati University Affiliation & NAAC B+', url: 'https://www.tezpurcollege.com/about.php' , readOn: '2026-12-15' },
      { label: 'Tezpur College — Mission & Vision', url: 'https://www.tezpurcollege.com/mission.php' , readOn: '2026-12-15' },
      { label: 'Tezpur College — Departments & Academic Prospectus', url: 'https://www.tezpurcollege.com/prospectus.php' , readOn: '2026-12-15' },
      { label: 'Tezpur College — SAMARTH FYUGP Admission Procedures & Criteria', url: 'https://www.tezpurcollege.com/admission.php' , readOn: '2026-12-15' },
      { label: 'Tezpur College — Fees Reference & Tezpur Campus Address', url: 'https://www.tezpurcollege.com/fees.php' , readOn: '2026-12-15' },
    ],
  },
];
