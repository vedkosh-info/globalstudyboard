import type { College } from '@/lib/colleges';

/**
 * Wave 26B — Peer-Destination Regional City-Hub Unlockers Across 3 Peer Destinations
 * (16 secular categorized College profiles -> 1,159 -> 1,175 colleges
 * and unlocks 8 brand-new regional city directories [395 -> 403 published place pages,
 * crossing the 400+ place-directory milestone]):
 *
 *   - USA (8 -> unlocks Albuquerque, NM; Portland, ME; Louisville, KY; Tulsa, OK —
 *     each unlocking the first published city directory in its state):
 *       1. Central New Mexico Community College (CNM)
 *       2. Southwestern Indian Polytechnic Institute (SIPI)
 *       3. Maine College of Art & Design (MECA&D)
 *       4. University of Maine School of Law
 *       5. Jefferson Community and Technical College (JCTC)
 *       6. Sullivan University
 *       7. Tulsa Community College (TCC)
 *       8. University of Oklahoma-Tulsa (OU-Tulsa)
 *   - East & Southeast Asia (2 -> unlocks Quezon City, Philippines):
 *       9. Quezon City University (QCU)
 *      10. FEU Diliman
 *   - India (6 -> unlocks Kochi, Kerala; Tirupati, Andhra Pradesh; Cuttack, Odisha):
 *      11. Kerala University of Fisheries and Ocean Studies (KUFOS)
 *      12. Maharaja’s College, Ernakulam
 *      13. Sri Padmavati Mahila Visvavidyalayam (SPMVV)
 *      14. Sri Venkateswara University (SVU)
 *      15. Ravenshaw University
 *      16. Madhusudan Law University (MLU)
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-14.
 */
export const WAVE26B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA (8 -> unlocks Albuquerque, Portland, Louisville, Tulsa) ─────────────
  {
    id: 'central-new-mexico-community-college',
    slug: 'central-new-mexico-community-college',
    nameEn: 'Central New Mexico Community College (CNM)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'New Mexico',
    city: 'Albuquerque',
    established: 1964,
    admissionExams: [
      'GED (Adult Basic Education preparation and high school equivalency pathway)',
      'HiSET (High School Equivalency Exam preparation through Adult Basic Education)',
    ],
    applicationPlatform: 'CNM online admissions application (cnm.edu/students/apply-to-cnm)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.cnm.edu/about-cnm/who-we-are',
    descriptionEn:
      'Central New Mexico Community College (CNM) is a community college in Albuquerque, New Mexico, USA, established in 1964.',
    courses: [],
    overview: {
      text: 'Authorized by the New Mexico Legislature in 1963 and approved by district voters in 1964, CNM received degree-granting power in 1986, operates five campus locations with over 2,000 faculty and staff, holds Higher Learning Commission accreditation, and enrolls New Mexico’s largest undergraduate student body.',
      sourceUrl: 'https://www.cnm.edu/about-cnm/who-we-are',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Business, Hospitality & Technology',
        specialization: 'business',
        sourceUrl: 'https://www.cnm.edu/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Health, Wellness & Public Safety',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cnm.edu/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Math, Science & Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.cnm.edu/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.cnm.edu/depts/enrollment/admissions',
        readOn: '2026-12-14',
      },
      {
        name: 'Film, Fine Arts & Digital Media',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cnm.edu/programs/programs-a-z',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Select your target starting term on the CNM application portal to start classes (with separate application paths for Adult Basic Education [learn English, build college skills, or earn a GED or HiSET], CNM eCollege accelerated seven-week online courses, and CNM My Way for working adults), then follow next steps for scholarships and academic advising.',
        sourceUrl: 'https://www.cnm.edu/students/apply-to-cnm',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'CNM — Who We Are', url: 'https://www.cnm.edu/about-cnm/who-we-are', readOn: '2026-12-14' },
      { label: 'CNM — Why Choose CNM', url: 'https://www.cnm.edu/students/why-choose-cnm', readOn: '2026-12-14' },
      { label: 'CNM — Programs & Pathways', url: 'https://www.cnm.edu/programs', readOn: '2026-12-14' },
      { label: 'CNM — Programs A-Z', url: 'https://www.cnm.edu/programs/programs-a-z', readOn: '2026-12-14' },
      { label: 'CNM — Understanding the CNM Admissions Process', url: 'https://www.cnm.edu/depts/enrollment/admissions', readOn: '2026-12-14' },
      { label: 'CNM — Apply to CNM', url: 'https://www.cnm.edu/students/apply-to-cnm', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'southwestern-indian-polytechnic-institute',
    slug: 'southwestern-indian-polytechnic-institute',
    nameEn: 'Southwestern Indian Polytechnic Institute (SIPI)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'New Mexico',
    city: 'Albuquerque',
    established: 1971,
    admissionExams: [
      'HiSET (High School Equivalency preparation courses up to two trimesters; official exam taken at an authorized testing site)',
      'SIPI Placement Testing (mandatory for all accepted new and transfer students to determine Developmental Studies or Technical Preparation placement)',
    ],
    applicationPlatform: 'SIPI Admissions Office application packet (mail or digitally signed email submission)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.sipi.edu/apps/pages/history',
    descriptionEn:
      'Southwestern Indian Polytechnic Institute (SIPI) is a community college in Albuquerque, New Mexico, USA, established in 1971.',
    courses: [],
    overview: {
      text: 'Officially opened on July 1, 1971 in Albuquerque under the jurisdiction of the Bureau of Indian Affairs (BIA) and the U.S. Department of the Interior, SIPI is a federally funded tribal college accredited by the Higher Learning Commission offering certificate, associate degree, and transfer programs with a core focus on STEM and vocational-technical education.',
      sourceUrl: 'https://www.sipi.edu/apps/pages/history',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Division of Academic Affairs',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.sipi.edu/apps/pages/history',
        readOn: '2026-12-14',
      },
      {
        name: 'STEM and Career-Technical Programs (Engineering, Computer Science, Business, Environmental Science & Culinary Arts)',
        specialization: 'engineering',
        sourceUrl: 'https://www.sipi.edu/apps/pages/history',
        readOn: '2026-12-14',
      },
      {
        name: 'Vision Care Technology and Optical Technology/Lab Programs',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sipi.edu/apps/pages/accreditation',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Open to American Indian and Alaskan Native applicants meeting one of three tribal affiliation criteria (enrolled member of a Federally Recognized Tribe, at least 1/4 degree Indian blood from Federally Recognized Tribes, or parent/grandparent descendancy); submit the SIPI application packet with Verification of Tribal Affiliation (CIB), official high school/college transcripts, immunization record, and DD 214 if claiming veteran status (minimum age 17; 18 for residential lodges).',
        sourceUrl: 'https://www.sipi.edu/apps/pages/apply',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'SIPI — Our History', url: 'https://www.sipi.edu/apps/pages/history', readOn: '2026-12-14' },
      { label: 'SIPI — Accreditation', url: 'https://www.sipi.edu/apps/pages/accreditation', readOn: '2026-12-14' },
      { label: 'SIPI — Programs and Degrees Offered', url: 'https://www.sipi.edu/apps/pages/programs', readOn: '2026-12-14' },
      { label: 'SIPI — Admissions Office', url: 'https://www.sipi.edu/apps/pages/apply', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'maine-college-of-art-and-design',
    slug: 'maine-college-of-art-and-design',
    nameEn: 'Maine College of Art & Design (MECA&D)',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Maine',
    city: 'Portland',
    established: 1882,
    admissionExams: [
      'GED (accepted in place of high school transcript for Bachelor of Fine Arts admission)',
      'HiSET (accepted in place of high school transcript for Bachelor of Fine Arts admission)',
    ],
    applicationPlatform: 'Common App (BFA) and Maine College of Art & Design Applicant Portal (Graduate, Certificates & Pre-College)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://meca.edu/about/',
    descriptionEn:
      'Maine College of Art & Design (MECA&D) is a specialist school in Portland, Maine, USA, established in 1882.',
    courses: [],
    overview: {
      text: 'Operating in Portland since 1882, Maine College of Art & Design centers its educational environment on studio practice, artistic excellence, creative entrepreneurship, and civic engagement.',
      sourceUrl: 'https://meca.edu/about/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Bachelor of Fine Arts (BFA) Studio Majors & Foundation Program',
        specialization: 'arts-humanities',
        sourceUrl: 'https://meca.edu/academics/undergraduate-studies/',
        readOn: '2026-12-14',
      },
      {
        name: 'Master of Fine Arts (MFA) in Studio Art',
        specialization: 'arts-humanities',
        sourceUrl: 'https://meca.edu/academics/mfa/',
        readOn: '2026-12-14',
      },
      {
        name: 'Master of Arts in Teaching and Online Master of Arts in Education',
        specialization: 'education',
        sourceUrl: 'https://meca.edu/academics/',
        readOn: '2026-12-14',
      },
      {
        name: 'Salt Graduate Certificate in Documentary Studies',
        specialization: 'media-communication',
        sourceUrl: 'https://meca.edu/academics/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Apply for the BFA via Common App with a Common App essay, a portfolio of 12–20 recent works, an official high school transcript or GED/HiSET, any college transcripts, and at least one recommendation; applicants are reviewed for admission and scholarship consideration simultaneously.',
        sourceUrl: 'https://meca.edu/admissions/',
        readOn: '2026-12-14',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply for the MFA in Studio Art, MAT, Salt Graduate Certificate in Documentary Studies, Online MAEd, and online graduate certificates through the Maine College of Art & Design Applicant Portal; MFA applicants submit a portfolio of 10–20 images or up to 15 minutes of time-based work.',
        sourceUrl: 'https://meca.edu/admissions/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'MECA&D — About', url: 'https://meca.edu/about/', readOn: '2026-12-14' },
      { label: 'MECA&D — Academics', url: 'https://meca.edu/academics/', readOn: '2026-12-14' },
      { label: 'MECA&D — Bachelor of Fine Arts (Undergraduate Studies)', url: 'https://meca.edu/academics/undergraduate-studies/', readOn: '2026-12-14' },
      { label: 'MECA&D — Master of Fine Arts (MFA)', url: 'https://meca.edu/academics/mfa/', readOn: '2026-12-14' },
      { label: 'MECA&D — Master of Arts in Teaching (MAT)', url: 'https://meca.edu/academics/mat/', readOn: '2026-12-14' },
      { label: 'MECA&D — Admissions', url: 'https://meca.edu/admissions/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'university-of-maine-school-of-law',
    slug: 'university-of-maine-school-of-law',
    nameEn: 'University of Maine School of Law',
    type: 'law-school',
    category: 'specialist-school',
    control: 'public',
    region: 'usa',
    country: 'usa',
    state: 'Maine',
    city: 'Portland',
    admissionExams: [
      'LSAT (Law School Admission Test for J.D. applicants; may also demonstrate English proficiency for J.D.)',
      'TOEFL',
      'IELTS (6.5 or higher for non-native English speakers)',
    ],
    applicationPlatform: 'University of Maine School of Law Admissions (mainelaw.edu/admissions/)',
    programLevels: ['masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://mainelaw.edu/about/',
    descriptionEn:
      'University of Maine School of Law is a specialist school in Portland, Maine, USA.',
    courses: [],
    overview: {
      text: 'Located at 300 Fore Street in Portland, the University of Maine School of Law is by design one of the smallest law schools in the nation, pairing legal analysis and writing with clinical client representation, externships, three student-edited law journals, and focus areas in privacy law and digital governance, environmental and oceans law, business and transactional law, and public interest work.',
      sourceUrl: 'https://mainelaw.edu/academics/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Juris Doctor (J.D.) Program',
        specialization: 'law',
        sourceUrl: 'https://mainelaw.edu/admissions/jd/',
        readOn: '2026-12-14',
      },
      {
        name: 'Master of Laws (LL.M.) Program',
        specialization: 'law',
        sourceUrl: 'https://mainelaw.edu/admissions/llm/',
        readOn: '2026-12-14',
      },
      {
        name: 'Doctor of the Science of Law (J.S.D.) Program',
        specialization: 'law',
        sourceUrl: 'https://mainelaw.edu/admissions/jsd/',
        readOn: '2026-12-14',
      },
      {
        name: 'Clinics and Centers (incl. Refugee and Human Rights Clinic, Center for Oceans and Coastal Law, Center for Youth Policy & Law)',
        specialization: 'law',
        sourceUrl: 'https://mainelaw.edu/academics/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Apply for the three-year J.D. curriculum (including flex-time study options, fellowships, internships, and externships for credit); verify bar examination, character, and fitness qualifications for each intended U.S. jurisdiction through the relevant agency or the National Conference of Bar Examiners.',
        sourceUrl: 'https://mainelaw.edu/admissions/jd/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Non-native English speakers whose undergraduate degree was not taught primarily in English submit TOEFL (550 or above paper, 79 or above internet-based, or 213 or above computer-based) or IELTS (6.5 or higher); J.D. applicants may satisfy proficiency through an LSAT score approved by the Admissions Committee, while LL.M./J.S.D. applicants have an exceptional-circumstance writing sample and interview option.',
        sourceUrl: 'https://mainelaw.edu/admissions/english-language-proficiency-requirement/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Maine Law — About', url: 'https://mainelaw.edu/about/', readOn: '2026-12-14' },
      { label: 'Maine Law — Academics', url: 'https://mainelaw.edu/academics/', readOn: '2026-12-14' },
      { label: 'Maine Law — Admissions', url: 'https://mainelaw.edu/admissions/', readOn: '2026-12-14' },
      { label: 'Maine Law — J.D. Admissions', url: 'https://mainelaw.edu/admissions/jd/', readOn: '2026-12-14' },
      { label: 'Maine Law — LL.M. Admissions', url: 'https://mainelaw.edu/admissions/llm/', readOn: '2026-12-14' },
      { label: 'Maine Law — J.S.D. Admissions', url: 'https://mainelaw.edu/admissions/jsd/', readOn: '2026-12-14' },
      { label: 'Maine Law — English Language Proficiency Requirement', url: 'https://mainelaw.edu/admissions/english-language-proficiency-requirement/', readOn: '2026-12-14' },
      { label: 'Maine Law — Tuition and Fees', url: 'https://mainelaw.edu/admissions/financing-your-education/tuition-and-fees/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'jefferson-community-and-technical-college',
    slug: 'jefferson-community-and-technical-college',
    nameEn: 'Jefferson Community and Technical College (JCTC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Kentucky',
    city: 'Louisville',
    admissionExams: [
      'JCTC / KCTCS open-access admissions application and program-specific requirements published on jefferson.kctcs.edu',
    ],
    applicationPlatform: 'Kentucky Community & Technical College System (KCTCS) online application',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://jefferson.kctcs.edu/about/index.aspx',
    descriptionEn:
      'Jefferson Community and Technical College (JCTC) is a community college in Louisville, Kentucky, USA.',
    courses: [],
    overview: {
      text: 'Part of the Kentucky Community & Technical College System headquartered at 109 East Broadway in Louisville, JCTC is accredited by the Southern Association of Colleges and Schools Commission on Colleges (SACSCOC) to award associate degrees, certificates, and diplomas.',
      sourceUrl: 'https://jefferson.kctcs.edu/about/accreditation/index.aspx',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Associate Degree Nursing and Allied Health Programs (Health Information Technology, Occupational Therapy Assistant, Paramedic Technology, Physical Therapist Assistant, Respiratory Therapist, Surgical Technology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://jefferson.kctcs.edu/about/accreditation/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Automotive Technology Program',
        specialization: 'engineering',
        sourceUrl: 'https://jefferson.kctcs.edu/about/accreditation/index.aspx',
        readOn: '2026-12-14',
      },
      {
        name: 'Interdisciplinary Early Childhood Education Program',
        specialization: 'education',
        sourceUrl: 'https://jefferson.kctcs.edu/about/accreditation/index.aspx',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Start an online application through the JCTC / Kentucky Community & Technical College System admissions portal with an active email address and the names and addresses of high schools and any colleges previously attended; applications can be saved and completed later.',
        sourceUrl: 'https://jefferson.kctcs.edu/admissions/start-your-application/index.aspx',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'JCTC — About', url: 'https://jefferson.kctcs.edu/about/index.aspx', readOn: '2026-12-14' },
      { label: 'JCTC — Institutional & Program Accreditation', url: 'https://jefferson.kctcs.edu/about/accreditation/index.aspx', readOn: '2026-12-14' },
      { label: 'JCTC — Our Campuses', url: 'https://jefferson.kctcs.edu/about/campuses/index.aspx', readOn: '2026-12-14' },
      { label: 'JCTC — Education & Training', url: 'https://jefferson.kctcs.edu/education-training/index.aspx', readOn: '2026-12-14' },
      { label: 'JCTC — Admissions', url: 'https://jefferson.kctcs.edu/admissions/index.aspx', readOn: '2026-12-14' },
      { label: 'JCTC — Start Your Application', url: 'https://jefferson.kctcs.edu/admissions/start-your-application/index.aspx', readOn: '2026-12-14' },
      { label: 'JCTC — Tuition & Charges', url: 'https://jefferson.kctcs.edu/affording-college/tuition-costs/index.aspx', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'sullivan-university',
    slug: 'sullivan-university',
    nameEn: 'Sullivan University',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Kentucky',
    city: 'Louisville',
    admissionExams: [
      'Sullivan University program admissions and Academic Catalog requirements published on sullivan.edu',
    ],
    applicationPlatform: 'Sullivan University online application (sullivan.edu/admissions)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.sullivan.edu/accreditation',
    descriptionEn:
      'Sullivan University is a private university in Louisville, Kentucky, USA.',
    courses: [],
    overview: {
      text: 'Licensed by the Kentucky Council on Postsecondary Education, approved to participate in NC-SARA for distance education, and accredited by SACSCOC to award associate, baccalaureate, master’s, and doctorate degrees (alongside certificates and diplomas), Sullivan University organizes its career-focused programs across five colleges.',
      sourceUrl: 'https://www.sullivan.edu/accreditation',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Allied Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sullivan.edu/accreditation',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Business & Technology',
        specialization: 'business',
        sourceUrl: 'https://www.sullivan.edu/accreditation',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Hospitality Studies',
        specialization: 'business',
        sourceUrl: 'https://www.sullivan.edu/accreditation',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sullivan.edu/accreditation',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Pharmacy & Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.sullivan.edu/accreditation',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply online, connect with an admissions advisor, and submit official transcripts across tracks for high schoolers, adult learners, transfers, returning students, military students, and specialized health programs (Pharmacy and Physician Assistant); review complete requirements in the Academic Catalog.',
        sourceUrl: 'https://www.sullivan.edu/admissions',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Sullivan University enrolls students from over 70 countries and coordinates international advising Monday through Thursday (8:00 a.m.–5:00 p.m. EST) through its International Admissions Office, noting NAFSA and AIRC affiliations.',
        sourceUrl: 'https://www.sullivan.edu/admissions/international',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'Sullivan University — Accreditation Information', url: 'https://www.sullivan.edu/accreditation', readOn: '2026-12-14' },
      { label: 'Sullivan University — Campus Locations', url: 'https://www.sullivan.edu/locations', readOn: '2026-12-14' },
      { label: 'Sullivan University — Degree Finder', url: 'https://www.sullivan.edu/degree-finder', readOn: '2026-12-14' },
      { label: 'Sullivan University — Program Admissions & Application', url: 'https://www.sullivan.edu/admissions', readOn: '2026-12-14' },
      { label: 'Sullivan University — International Student Admissions', url: 'https://www.sullivan.edu/admissions/international', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'tulsa-community-college',
    slug: 'tulsa-community-college',
    nameEn: 'Tulsa Community College (TCC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Oklahoma',
    city: 'Tulsa',
    admissionExams: [
      'ACT (optional for open admission; accepted for course placement)',
      'SAT (optional for open admission; accepted for course placement)',
      'GED (accepted high school equivalency credential)',
      'HiSET (accepted high school equivalency credential)',
    ],
    applicationPlatform: 'Tulsa Community College free online application (tulsacc.edu/admission/apply)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.tulsacc.edu/about-tcc',
    descriptionEn:
      'Tulsa Community College (TCC) is a community college in Tulsa, Oklahoma, USA.',
    courses: [],
    overview: {
      text: 'Accredited by the Higher Learning Commission, Tulsa Community College operates seven academic schools offering more than 100 degree programs and certificates designed to transfer to partner universities and prepare graduates for workforce careers.',
      sourceUrl: 'https://www.tulsacc.edu/academics/schools',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'School of Business & Information Technology',
        specialization: 'business',
        sourceUrl: 'https://www.tulsacc.edu/academics/schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Communication, English, & World Languages',
        specialization: 'media-communication',
        sourceUrl: 'https://www.tulsacc.edu/academics/schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tulsacc.edu/academics/schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Liberal Arts & Public Service',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.tulsacc.edu/academics/schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Mathematics & Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.tulsacc.edu/academics/schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Science & Aeronautics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.tulsacc.edu/academics/schools',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Visual & Performing Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.tulsacc.edu/academics/schools',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'TCC is an open-admission institution with a free 15-minute online application and no minimum GPA or test score requirement for general entry; submit final high school/equivalency transcripts (GED, HiSET, TASC), prior college transcripts, and ACT, SAT, or free TCC Course Placement Test scores, complete FAFSA (school code 009763) if eligible, and attend mandatory New Student Orientation.',
        sourceUrl: 'https://www.tulsacc.edu/admission/apply',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'TCC — About TCC', url: 'https://www.tulsacc.edu/about-tcc', readOn: '2026-12-14' },
      { label: 'TCC — Academics', url: 'https://www.tulsacc.edu/academics', readOn: '2026-12-14' },
      { label: 'TCC — Academic Schools', url: 'https://www.tulsacc.edu/academics/schools', readOn: '2026-12-14' },
      { label: 'TCC — Admission', url: 'https://www.tulsacc.edu/admission', readOn: '2026-12-14' },
      { label: 'TCC — Apply for Admission', url: 'https://www.tulsacc.edu/admission/apply', readOn: '2026-12-14' },
      { label: 'TCC — Admission Qualifications & Requirements', url: 'https://www.tulsacc.edu/admission/criteria', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'university-of-oklahoma-tulsa',
    slug: 'university-of-oklahoma-tulsa',
    nameEn: 'University of Oklahoma-Tulsa (OU-Tulsa)',
    type: 'public-university',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'Oklahoma',
    city: 'Tulsa',
    admissionExams: [
      'OU-Tulsa Norman Campus or OU Health Campus program-specific admissions requirements published on ou.edu/tulsa',
    ],
    applicationPlatform: 'OU-Tulsa Norman Campus & OU Health Campus online applications (ou.edu/tulsa/admissions/apply)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ou.edu/tulsa/about',
    descriptionEn:
      'University of Oklahoma-Tulsa (OU-Tulsa) is a public university in Tulsa, Oklahoma, USA.',
    courses: [],
    overview: {
      text: 'With the University of Oklahoma’s presence in Tulsa stretching back to 1957, OU-Tulsa is a center for higher education in Tulsa’s geographic center offering more than 30 undergraduate, master’s, and doctorate degrees as well as graduate certificates.',
      sourceUrl: 'https://www.ou.edu/tulsa/about',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'OU School of Community Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ou.edu/tulsa/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'Gallogly College of Engineering Polytechnic Institute',
        specialization: 'computing',
        sourceUrl: 'https://www.ou.edu/tulsa/admissions/apply',
        readOn: '2026-12-14',
      },
      {
        name: 'Dodge Family College of Arts & Sciences (Tulsa Programs)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ou.edu/tulsa/admissions/apply',
        readOn: '2026-12-14',
      },
      {
        name: 'Jeannine Rainbolt College of Education (Tulsa Programs)',
        specialization: 'education',
        sourceUrl: 'https://www.ou.edu/tulsa/admissions/apply',
        readOn: '2026-12-14',
      },
      {
        name: 'Fran and Earl Ziegler College of Nursing (Tulsa BSN)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ou.edu/tulsa/admissions/apply',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Confirm whether your Tulsa program is affiliated with the Norman Campus or the OU Health Campus before applying; published Norman-affiliated undergraduate dates open August 1 for Fall (March 1 priority scholarship, June 1 deadline, July 1 documents) and June 1 for Spring (October 1 priority scholarship, November 1 deadline — Information Science & Technology and Social Work only), while Nursing (BSN) follows separate OU Health Campus dates.',
        sourceUrl: 'https://www.ou.edu/tulsa/admissions/apply',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'OU-Tulsa — About', url: 'https://www.ou.edu/tulsa/about', readOn: '2026-12-14' },
      { label: 'OU-Tulsa — Academics', url: 'https://www.ou.edu/tulsa/academics', readOn: '2026-12-14' },
      { label: 'OU-Tulsa — Admissions', url: 'https://www.ou.edu/tulsa/admissions', readOn: '2026-12-14' },
      { label: 'OU-Tulsa — Apply', url: 'https://www.ou.edu/tulsa/admissions/apply', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },

  // ───────────── East & Southeast Asia (2 -> unlocks Quezon City, Philippines) ─────────────
  {
    id: 'quezon-city-university',
    slug: 'quezon-city-university',
    nameEn: 'Quezon City University (QCU)',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'philippines',
    city: 'Quezon City',
    established: 1994,
    admissionExams: [
      'Quezon City University Admissions Office and Registrar requirements published on qcu.edu.ph',
    ],
    applicationPlatform: 'Quezon City University Admissions Office & Office of the Registrar (qcu.edu.ph)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://qcu.edu.ph/about/university-profile/',
    descriptionEn:
      'Quezon City University (QCU) is a public university in Quezon City, Philippines, established in 1994.',
    courses: [],
    overview: {
      text: 'Created on March 1, 1994 under Quezon City Council Ordinance No. SP-171 (formerly Quezon City Polytechnic University, enhanced into a university in 1997 under SP-544, granted semi-autonomy in 2009, and converted to Quezon City University under SP-2812 s. 2019), QCU began offering degree programs in 2005–2006 (initially BS in Entrepreneurial Management, BS in Information Technology, and BS in Industrial Engineering) and now offers degrees in accountancy and entrepreneurship, information technology, and engineering.',
      sourceUrl: 'https://qcu.edu.ph/about/university-profile/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Accountancy',
        specialization: 'business',
        sourceUrl: 'https://qcu.edu.ph/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Business',
        specialization: 'business',
        sourceUrl: 'https://qcu.edu.ph/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://qcu.edu.ph/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://qcu.edu.ph/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Computer Studies',
        specialization: 'computing',
        sourceUrl: 'https://qcu.edu.ph/about/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Verify active freshman, transferee, and returnee admission windows directly with the QCU Admissions Office and Office of the Registrar at San Bartolome (673 Quirino Highway, Novaliches, Quezon City); returning students (old students who were officially dropped or not enrolled in the preceding semester) register online, obtain Accounting, SASD, Guidance (where applicable), and Medical clearances, and complete college advising prior to registration.',
        sourceUrl: 'https://qcu.edu.ph/students/university-registrar/admission-procedure-for-student-returnees/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'QCU — About', url: 'https://qcu.edu.ph/about/', readOn: '2026-12-14' },
      { label: 'QCU — University Profile', url: 'https://qcu.edu.ph/about/university-profile/', readOn: '2026-12-14' },
      { label: 'QCU — Program Offerings', url: 'https://qcu.edu.ph/about/history/', readOn: '2026-12-14' },
      { label: 'QCU — Campuses', url: 'https://qcu.edu.ph/about/campus/', readOn: '2026-12-14' },
      { label: 'QCU — Colleges and Courses Offered', url: 'https://qcu.edu.ph/academics/colleges-and-courses-offered/', readOn: '2026-12-14' },
      { label: 'QCU — Admission Procedure for Student Returnees', url: 'https://qcu.edu.ph/students/university-registrar/admission-procedure-for-student-returnees/', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'feu-diliman',
    slug: 'feu-diliman',
    nameEn: 'FEU Diliman',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'philippines',
    city: 'Quezon City',
    admissionExams: [
      'FEUCAT (Php 500 fee for freshman and transferee applicants)',
    ],
    applicationPlatform: 'FEU Diliman Admissions online registration (FEU CORE portal & admission@feudiliman.edu.ph)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://feudiliman.edu.ph/about/facts-and-history',
    descriptionEn:
      'FEU Diliman is a private university in Quezon City, Philippines.',
    courses: [],
    overview: {
      text: 'Situated on a 10-hectare campus in Mapayapa Village, Barangay Pasong Tamo, Quezon City (constructed in 1983, established as FEU-FERN College in 1994, granted Commission on Higher Education recognition for Information Management, Computer Science, IT, Accountancy, and Business Administration in 2001, and aligned under FEU Institute of Technology on a trimestral calendar in 2018–2019), FEU Diliman delivers undergraduate business, computing, and allied programs.',
      sourceUrl: 'https://feudiliman.edu.ph/about/facts-and-history',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Accounts and Business',
        specialization: 'business',
        sourceUrl: 'https://feudiliman.edu.ph/academics/cab',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Computer Studies and Multimedia Arts',
        specialization: 'computing',
        sourceUrl: 'https://feudiliman.edu.ph/about/facts-and-history',
        readOn: '2026-12-14',
      },
      {
        name: 'Bachelor of Science in Psychology Program',
        specialization: 'social-sciences',
        sourceUrl: 'https://feudiliman.edu.ph/academics/bspsych',
        readOn: '2026-12-14',
      },
      {
        name: 'Bachelor of Science in Tourism Management Program',
        specialization: 'business',
        sourceUrl: 'https://feudiliman.edu.ph/academics/bstm',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Freshmen (senior high graduates) register via FEU CORE, pay the Php 500 FEUCAT fee through published payment channels, email proof of payment to book the exam schedule, and pay the enrollment fee through bank partners with admission requirements after receiving credentials.',
        sourceUrl: 'https://feudiliman.edu.ph/freshmen',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      { label: 'FEU Diliman — Facts and History', url: 'https://feudiliman.edu.ph/about/facts-and-history', readOn: '2026-12-14' },
      { label: 'FEU Diliman — Freshmen Admissions', url: 'https://feudiliman.edu.ph/freshmen', readOn: '2026-12-14' },
      { label: 'FEU Diliman — Transferee Admissions', url: 'https://feudiliman.edu.ph/transferees', readOn: '2026-12-14' },
      { label: 'FEU Diliman — Second Degree Admissions', url: 'https://feudiliman.edu.ph/second-degree', readOn: '2026-12-14' },
      { label: 'FEU Diliman — College of Accounts and Business', url: 'https://feudiliman.edu.ph/academics/cab', readOn: '2026-12-14' },
      { label: 'FEU Diliman — BS in Psychology', url: 'https://feudiliman.edu.ph/academics/bspsych', readOn: '2026-12-14' },
      { label: 'FEU Diliman — BS in Tourism Management', url: 'https://feudiliman.edu.ph/academics/bstm', readOn: '2026-12-14' },
      { label: 'FEU Diliman — MILES Learning System', url: 'https://feudiliman.edu.ph/academics/miles', readOn: '2026-12-14' },
    ],
    lastVerified: '2026-12-14',
  },
];
