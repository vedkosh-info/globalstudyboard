import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave32BCollegeInput = Omit<College, 'type' | 'descriptionEn'> & {
  category: CollegeCategory;
};

function makeCollege(input: Wave32BCollegeInput): College {
  return {
    ...input,
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 32B — Peer-Destination Regional City-Hub Unlockers Crossing 450+ Place Directories
 * (16 categorized secular College profiles — zero religious content per Rule C — 1,255 -> 1,271 colleges,
 * unlocking 8 brand-new regional city directories [443 -> 451 published place pages]):
 *
 *   - Middle East (2 -> unlocks Kuwait City, Kuwait [Kuwait's 1st city hub]):
 *       1. Abdullah Al Salem University (AASU)
 *       2. Public Authority for Applied Education and Training (PAAET)
 *   - East & Southeast Asia (4 -> unlocks Daegu, South Korea [South Korea's 3rd city hub]
 *                            & Dumaguete, Philippines [Philippines's 3rd city hub]):
 *       3. Daegu National University of Education (DNUE)
 *       4. Taegu Science University (TSU)
 *       5. Negros Oriental State University (NORSU)
 *       6. Foundation University
 *   - India (10 -> unlocks Rourkela, Odisha [Odisha's 4th city hub]; Mandi, Himachal Pradesh [HP's 2nd city hub];
 *            Shimla, Himachal Pradesh [HP's 3rd city hub]; Udaipur, Rajasthan [Rajasthan's 3rd city hub];
 *            Amritsar, Punjab [Punjab's 4th city hub]):
 *       7. Biju Patnaik University of Technology (BPUT), Rourkela
 *       8. Government Autonomous College, Rourkela
 *       9. Sardar Patel University, Mandi
 *      10. Vallabh Government College, Mandi
 *      11. Centre of Excellence, Government College, Sanjauli, Shimla
 *      12. Rajkiya Kanya Mahavidyalaya (RKMV), Shimla
 *      13. Mohanlal Sukhadia University (MLSU), Udaipur
 *      14. Sir Padampat Singhania University (SPSU), Udaipur
 *      15. Guru Nanak Dev University (GNDU), Amritsar
 *      16. Government Medical College, Amritsar
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE32B_CITY_HUBS_BATCH: College[] = [
  // ───────────── Middle East — Kuwait City, Kuwait (unlocks Kuwait's 1st city hub) ─────────────
  makeCollege({
    id: 'abdullah-al-salem-university',
    slug: 'abdullah-al-salem-university',
    nameEn: 'Abdullah Al Salem University (AASU)',
    category: 'public-university',
    region: 'middle-east',
    country: 'kuwait',
    city: 'Kuwait City',
    established: 2019,
    admissionExams: [
      'AASU Online Admission System (Kuwait Mobile ID authentication; secondary certificate & Private Education Department equivalency where issued abroad)',
      'IELTS (accepted as alternative to AASU English Language Academic Aptitude Test)',
      'TOEFL iBT / TOEFL PBT (accepted as alternative to AASU English Language Academic Aptitude Test)',
      'AASU Graduate Admission Exams & English Language Proficiency Test (valid within 2 years; 3.0/4.0 minimum bachelor GPA)',
    ],
    applicationPlatform: 'AASU Online Admission System & Graduate Portal (aasu.edu.kw)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://aasu.edu.kw/pages/about-aasu',
    courses: [],
    instructionNote: {
      text: 'Established under Law No. 76 issued on August 4, 2019 (with its Founding Administrative Board established under Amiri Decree No. 182 of 2021), Abdullah Al Salem University is the second public university in the State of Kuwait, located at Firdous Street, Block 3, Khaldiya, Kuwait.',
      sourceUrl: 'https://aasu.edu.kw/pages/about-aasu',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Systems and Computer Engineering',
        specialization: 'computing',
        sourceUrl: 'https://aasu.edu.kw/colleges/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Engineering and Energy',
        specialization: 'engineering',
        sourceUrl: 'https://aasu.edu.kw/colleges/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Business and Entrepreneurship',
        specialization: 'business',
        sourceUrl: 'https://aasu.edu.kw/colleges/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Integrative Studies (Mathematics, Sciences, English & Humanities)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://aasu.edu.kw/colleges/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Medicine and Health Sciences (Doctor of Medicine in partnership with King’s College London)',
        specialization: 'medicine-health',
        sourceUrl: 'https://aasu.edu.kw/colleges/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Kuwaiti citizens and eligible non-Kuwaiti applicants (including GCC citizens graduating from Kuwait’s Unified Secondary School System, academically outstanding students with 95%+ in the Unified system, and children/spouses of AASU staff) apply online via Kuwait Mobile ID authentication (Spring 2026/2027 window: 27–30 December 2026, excluding the College of Medicine and Health Sciences); IELTS, TOEFL iBT, or TOEFL PBT may substitute for the English Language Academic Aptitude Test, and foreign secondary certificates require originals plus Private Education Department equivalency at Shuwaikh Campus Building 1B.',
        sourceUrl: 'https://aasu.edu.kw/pages/undergraduate-admissions',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Master’s programmes (FinTech and Risk Management, Cybersecurity Engineering, Data Science and Artificial Intelligence, Biomedical & Instruments Engineering, and Energy Systems Engineering) require an ABET- or recognised-body accredited bachelor’s degree (minimum 3.0/4.0 GPA; distance/open university degrees are not accepted), a valid English test within two years, and programme-specific admission exams.',
        sourceUrl: 'https://aasu.edu.kw/pages/postgraduate-admissions',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'AASU — About Abdullah Al Salem University',
        url: 'https://aasu.edu.kw/pages/about-aasu',
        readOn: '2026-12-15',
      },
      {
        label: 'AASU — Colleges & Degree Fields',
        url: 'https://aasu.edu.kw/colleges/',
        readOn: '2026-12-15',
      },
      {
        label: 'AASU — Undergraduate Admissions (AY 2026/2027)',
        url: 'https://aasu.edu.kw/pages/undergraduate-admissions',
        readOn: '2026-12-15',
      },
      {
        label: 'AASU — Postgraduate Admissions (AY 2026/2027)',
        url: 'https://aasu.edu.kw/pages/postgraduate-admissions',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'paaet-kuwait',
    slug: 'paaet-kuwait',
    nameEn: 'Public Authority for Applied Education and Training (PAAET)',
    category: 'institute-of-technology',
    region: 'middle-east',
    country: 'kuwait',
    city: 'Kuwait City',
    established: 1982,
    admissionExams: [
      'PAAET Main Office of Registration Online Application (twice yearly: September & January)',
      'Secondary School Academic Percentage (minimum 85% science-track high school score for College of Health Sciences)',
    ],
    applicationPlatform: 'PAAET Main Office of Registration Portal (paaet.edu.kw)',
    programLevels: ['bachelors', 'associate'],
    englishTaught: true,
    websiteUrl: 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
    courses: [],
    instructionNote: {
      text: 'Established by Amiri Decree No. 63 of 1982 under the supervision of Kuwait’s Minister of Education, PAAET integrates Kuwait’s public Applied Education Sector and Training Sector — initially structured into four colleges in 1986 and expanded to five colleges including the College of Nursing, alongside specialised training institutes including the Shuwaikh training centres.',
      sourceUrl: 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Nursing (English-Medium, Shuwaikh)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.paaet.edu.kw/en/college-of-nursing/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.paaet.edu.kw/en/healthsecience/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Technological Studies',
        specialization: 'engineering',
        sourceUrl: 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
        readOn: '2026-12-15',
      },
      {
        name: 'Higher Institute for Energy (Shuwaikh Technological Complex)',
        specialization: 'engineering',
        sourceUrl: 'https://www.paaet.edu.kw/en/higher-institute-for-energy/',
        readOn: '2026-12-15',
      },
      {
        name: 'Higher Institute for Communications and Navigation (ABET-Accredited Tracks)',
        specialization: 'computing',
        sourceUrl: 'https://www.paaet.edu.kw/en/higher-institute-for-communications-and-navigation/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Business Studies',
        specialization: 'business',
        sourceUrl: 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Basic Education',
        specialization: 'education',
        sourceUrl: 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applications across PAAET colleges are submitted online on the main PAAET portal and processed centrally through the Main Office of Registration twice a year (September and January); for example, the College of Health Sciences requires high school completion in the science track with a minimum 85% score.',
        sourceUrl: 'https://www.paaet.edu.kw/en/healthsecience/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'PAAET — Overview of the Public Authority for Applied Education and Training',
        url: 'https://www.paaet.edu.kw/en/main/overview-the-public-authority/',
        readOn: '2026-12-15',
      },
      {
        label: 'PAAET — College of Nursing (Shuwaikh, ACEN Accreditation Review)',
        url: 'https://www.paaet.edu.kw/en/college-of-nursing/',
        readOn: '2026-12-15',
      },
      {
        label: 'PAAET — College of Health Sciences Admissions & Eligibility',
        url: 'https://www.paaet.edu.kw/en/healthsecience/',
        readOn: '2026-12-15',
      },
      {
        label: 'PAAET — Higher Institute for Communications and Navigation',
        url: 'https://www.paaet.edu.kw/en/higher-institute-for-communications-and-navigation/',
        readOn: '2026-12-15',
      },
      {
        label: 'PAAET — Higher Institute for Energy (Shuwaikh Technological Complex)',
        url: 'https://www.paaet.edu.kw/en/higher-institute-for-energy/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── East & SE Asia — Daegu, South Korea (unlocks South Korea's 3rd city hub) ─────────────
  makeCollege({
    id: 'daegu-national-university-of-education',
    slug: 'daegu-national-university-of-education',
    nameEn: 'Daegu National University of Education (DNUE)',
    category: 'specialist-school',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Daegu',
    established: 1950,
    admissionExams: [
      'DNUE Undergraduate Elementary Teacher Education Admissions (4-year national university track)',
      'DNUE Graduate School of Education Master’s & Doctoral Admissions',
    ],
    applicationPlatform: 'Daegu National University of Education Admissions (english.dnue.ac.kr)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN018',
    courses: [],
    instructionNote: {
      text: 'Founded in 1950 at 219 Jungang-daero, Nam-gu, Daegu, Daegu National University of Education (DNUE) is the sole national university focusing on educating elementary school teachers in the Daegu and Gyeongsangbuk-do area, operating graduate schools, education and training centers, and lifelong education centers.',
      sourceUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN018',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Undergraduate Elementary Education Specialisations (13 Departments including Moral Education, Korean, English, Social Studies & Inclusive Education)',
        specialization: 'education',
        sourceUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN056',
        readOn: '2026-12-15',
      },
      {
        name: 'Elementary Mathematics & Science Education',
        specialization: 'natural-sciences',
        sourceUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN056',
        readOn: '2026-12-15',
      },
      {
        name: 'Elementary Computer Education & Artificial Intelligence Education',
        specialization: 'computing',
        sourceUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN156',
        readOn: '2026-12-15',
      },
      {
        name: 'Graduate School of Education (Master’s & Doctoral Programmes)',
        specialization: 'education',
        sourceUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN156',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'DNUE operates a four-year national undergraduate elementary teacher training curriculum (published attending enrollment 1,620 against a 1,677 quota across Years 1–4) alongside two attached elementary schools in Daegu and Andong.',
        sourceUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN023',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The Graduate School of Education offers Master’s programmes across elementary and educational specialisations including Early Childhood and Elementary Education, Educational Administration and Educational Policy, Artificial Intelligence Education, Multicultural Education, Counseling Psychology, and IB Leadership.',
        sourceUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN069',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'DNUE — About DNUE & Overview (Founded 1950)',
        url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN018',
        readOn: '2026-12-15',
      },
      {
        label: 'DNUE — University Staff, Student & Alumni Status',
        url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN023',
        readOn: '2026-12-15',
      },
      {
        label: 'DNUE — Undergraduate Specializations',
        url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN056',
        readOn: '2026-12-15',
      },
      {
        label: 'DNUE — Graduate School of Education Master’s Programs',
        url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN069',
        readOn: '2026-12-15',
      },
      {
        label: 'DNUE — Graduate School of Education Doctoral Programs',
        url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN156',
        readOn: '2026-12-15',
      },
      {
        label: 'DNUE — International Exchange Program Partner Institutions',
        url: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN024',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'taegu-science-university',
    slug: 'taegu-science-university',
    nameEn: 'Taegu Science University (TSU)',
    category: 'institute-of-technology',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Daegu',
    established: 1960,
    admissionExams: [
      'TOPIK (Level 3 or higher required for international applicants)',
      'TSU International Admissions Document Review & Applicant Interview',
    ],
    applicationPlatform: 'Taegu Science University Admissions & International Office (tsu.ac.kr)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: false,
    websiteUrl: 'https://www.tsu.ac.kr/eng/main/contents/652',
    courses: [],
    instructionNote: {
      text: 'Established in 1960 at 47 Yeongsong-ro, Buk-gu, Daegu, Taegu Science University’s published history records the Ministry of Education’s 2nd-cycle Higher Vocational Education Quality Certification (2018–2021), Nursing Education Certification (2017–2021, certified three times in Daegu and Gyeongsangbuk-do), nutritionist training course certification (2021–2025), and 51,394 total alumni at its 58th degree conferment ceremony; verify current certification cycles on tsu.ac.kr.',
      sourceUrl: 'https://www.tsu.ac.kr/eng/main/contents/652',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Natural Sciences (College of Nursing, Dental Hygiene, Physical Therapy, Ophthalmic Optics, Medical Administration & Food/Nutrition)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tsu.ac.kr/eng/main/contents/654',
        readOn: '2026-12-15',
      },
      {
        name: 'Engineering (Computer Application [Big Data / Media Creator], Geodetic & Cadastral Information, Semiconductor Electronics & Architecture/Interior Design)',
        specialization: 'engineering',
        sourceUrl: 'https://www.tsu.ac.kr/eng/main/contents/654',
        readOn: '2026-12-15',
      },
      {
        name: 'Humanities and Social Sciences (Early Childhood Education, Finance & Real Estate, Child & Youth Guidance, Police & Security Administration, Social Welfare Counseling)',
        specialization: 'education',
        sourceUrl: 'https://www.tsu.ac.kr/eng/main/contents/654',
        readOn: '2026-12-15',
      },
      {
        name: 'Art and Physical Education (College of Broadcasting and Arts — Broadcast Visual Arts Production, Musical Acting, Beauty & Hair Design)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.tsu.ac.kr/eng/main/contents/658',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign nationals (both applicant and parents holding foreign citizenship without Korean or dual citizenship) who completed a regular foreign elementary and secondary curriculum (qualification exams, homeschooling, and cyber/online learning are not accepted) and hold TOPIK Level 3 or higher are eligible to apply for admission and the D-2-1 student visa.',
        sourceUrl: 'https://www.tsu.ac.kr/eng/main/contents/665',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants follow an eight-step sequence: application and required documents, applicant interview, announcement of successful applications, tuition payment, Standard Letter of Admission, visa application and issuance, final visa approval, and arrival in Korea.',
        sourceUrl: 'https://www.tsu.ac.kr/eng/main/contents/666',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'TSU — University History & Certifications',
        url: 'https://www.tsu.ac.kr/eng/main/contents/652',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — Organization Chart & Academic Divisions',
        url: 'https://www.tsu.ac.kr/eng/main/contents/654',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — Natural Sciences (Nursing, Dental Hygiene, Physical Therapy)',
        url: 'https://www.tsu.ac.kr/eng/main/contents/655',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — Humanities & Social Sciences (Est. 1960)',
        url: 'https://www.tsu.ac.kr/eng/main/contents/656',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — Engineering Departments',
        url: 'https://www.tsu.ac.kr/eng/main/contents/657',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — Art & Physical Education',
        url: 'https://www.tsu.ac.kr/eng/main/contents/658',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — Advanced Courses to Confer a Bachelor’s Degree',
        url: 'https://www.tsu.ac.kr/eng/main/contents/659',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — International Application Eligibility (TOPIK Level 3, D-2-1)',
        url: 'https://www.tsu.ac.kr/eng/main/contents/665',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — International Admissions Process (8 Steps)',
        url: 'https://www.tsu.ac.kr/eng/main/contents/666',
        readOn: '2026-12-15',
      },
      {
        label: 'TSU — International Required Documents',
        url: 'https://www.tsu.ac.kr/eng/main/contents/667',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── East & SE Asia — Dumaguete, Philippines (unlocks Philippines's 3rd city hub) ─────────────
  makeCollege({
    id: 'negros-oriental-state-university',
    slug: 'negros-oriental-state-university',
    nameEn: 'Negros Oriental State University (NORSU)',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'philippines',
    city: 'Dumaguete',
    established: 1907,
    admissionExams: [
      'NORSU Admission Services & University Registrar Enrollment',
      'NORSU Graduate School Admission (Official Transcript of Records, Honorable Dismissal & Good Moral Certificate)',
    ],
    applicationPlatform: 'NORSU Admission Services & Graduate School (norsu.edu.ph)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://norsu.edu.ph/1',
    courses: [],
    instructionNote: {
      text: 'Tracing its origins to 1907 and converted from Central Visayas Polytechnic College into Negros Oriental State University on June 25, 2004 under Republic Act No. 9299 (integrating three provincial colleges in Bais, Siaton, and Mabinay), NORSU operates its main campus on Kagawasan Avenue, Capitol Area, Dumaguete City.',
      sourceUrl: 'https://norsu.edu.ph/3',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Statutory Undergraduate & Professional Curricular Areas (Arts & Sciences, Engineering & Architecture, Industrial & IT, Business & Accountancy, Agriculture/Forestry/Fishery, Law, Public Health & Teacher Education)',
        specialization: 'engineering',
        sourceUrl: 'https://norsu.edu.ph/1',
        readOn: '2026-12-15',
      },
      {
        name: 'Graduate School — Master of Arts, Doctor of Philosophy & Doctor of Education',
        specialization: 'education',
        sourceUrl: 'https://norsu.edu.ph/71',
        readOn: '2026-12-15',
      },
      {
        name: 'Graduate School — MBA, Doctor of Management & Master of Public Management',
        specialization: 'business',
        sourceUrl: 'https://norsu.edu.ph/71',
        readOn: '2026-12-15',
      },
      {
        name: 'Graduate School — Master of Public Health (MPH)',
        specialization: 'medicine-health',
        sourceUrl: 'https://norsu.edu.ph/71',
        readOn: '2026-12-15',
      },
      {
        name: 'Graduate School — M.S. Information Technology & Master of Technological Education',
        specialization: 'computing',
        sourceUrl: 'https://norsu.edu.ph/71',
        readOn: '2026-12-15',
      },
      {
        name: 'Graduate School — M.S. Agriculture, Agronomy & Animal Science',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://norsu.edu.ph/71',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'NORSU Graduate School admission requires an original and two photocopies of the Transcript of Records (TOR) and Honorable Dismissal (HD), two photocopies of the Birth Certificate, Good Moral certificate, recent 2x2 ID photos, two long brown envelopes, and a marriage contract where applicable (inquiries via graduateschool@norsu.edu.ph).',
        sourceUrl: 'https://norsu.edu.ph/71',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign and international applicants are assisted through NORSU Foreign/International Student Services (norsu.fiss@norsu.edu.ph) for academic onboarding, cultural integration, and Philippine student-immigration coordination alongside the University Registrar.',
        sourceUrl: 'https://norsu.edu.ph/86',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'NORSU — About NORSU & Republic Act No. 9299 Mandate',
        url: 'https://norsu.edu.ph/1',
        readOn: '2026-12-15',
      },
      {
        label: 'NORSU — University History (1907 Origins to RA 9299 Conversion in 2004)',
        url: 'https://norsu.edu.ph/3',
        readOn: '2026-12-15',
      },
      {
        label: 'NORSU — Graduate Studies Programs & Admission Requirements',
        url: 'https://norsu.edu.ph/71',
        readOn: '2026-12-15',
      },
      {
        label: 'NORSU — Foreign/International Student Services',
        url: 'https://norsu.edu.ph/86',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'foundation-university-dumaguete',
    slug: 'foundation-university-dumaguete',
    nameEn: 'Foundation University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'philippines',
    city: 'Dumaguete',
    established: 1949,
    admissionExams: [
      'Foundation University Online Enrollment & College Academic Counseling Process',
    ],
    applicationPlatform: 'Foundation University Online Enrollment (foundationu.edu.ph/how-to-enroll)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.foundationu.edu.ph/about',
    courses: [],
    instructionNote: {
      text: 'Founded on July 4, 1949 as Foundation College and granted a university charter on January 28, 1969, Foundation University operates on Dr. Miciano Road in Dumaguete City, Negros Oriental as a non-stock, non-profit, non-sectarian Philippine university (member of the International Association of Universities since 1963) under an ISO 21001:2025 Educational Organization Management System policy.',
      sourceUrl: 'https://www.foundationu.edu.ph/about',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Business Administration & College of Hospitality Management',
        specialization: 'business',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Computer Studies',
        specialization: 'computing',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Education & Graduate School (MAED, EDD, MPA, MBA)',
        specialization: 'education',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Law & Jurisprudence & College of Criminology',
        specialization: 'law',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Architecture and Fine Arts',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Industrial Engineering & Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Prospective Foundation College students follow a five-step enrollment workflow: submit the initial online inquiry form, speak with admissions staff for requirements and academic counseling, submit the official enrollment form and seat-reservation deposit, finalize the course load with the chosen college, and pay course tuition.',
        sourceUrl: 'https://www.foundationu.edu.ph/how-to-enroll',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Foundation University — About (Non-Profit, Non-Sectarian Mission & Campuses)',
        url: 'https://www.foundationu.edu.ph/about',
        readOn: '2026-12-15',
      },
      {
        label: 'Foundation University — Academic Colleges, Departments & Graduate School',
        url: 'https://www.foundationu.edu.ph/academics',
        readOn: '2026-12-15',
      },
      {
        label: 'Foundation University — How to Enroll (Five-Step Process)',
        url: 'https://www.foundationu.edu.ph/how-to-enroll',
        readOn: '2026-12-15',
      },
      {
        label: 'Foundation University — Contact & Dumaguete City Campus Address',
        url: 'https://www.foundationu.edu.ph/contact',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Rourkela, Odisha (unlocks Odisha's 4th city hub) ─────────────
  makeCollege({
    id: 'bput-rourkela',
    slug: 'bput-rourkela',
    nameEn: 'Biju Patnaik University of Technology (BPUT), Rourkela',
    category: 'institute-of-technology',
    region: 'india',
    country: 'india',
    state: 'Odisha',
    city: 'Rourkela',
    established: 2002,
    admissionExams: [
      'BPUT Undergraduate & Postgraduate Technical Admissions (167 constituent & affiliated colleges across Odisha)',
      'BPUT Ph.D. Regulations 2023 Enrollment & Coursework Examination',
    ],
    applicationPlatform: 'BPUT Rourkela & Centre for UG & PG Studies (bput.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.bput.ac.in/history.html',
    courses: [],
    instructionNote: {
      text: 'Established in November 2002 through an Act of the Government of Odisha with its headquarters at Chhend, Rourkela, Biju Patnaik University of Technology (BPUT) governs 167 constituent and affiliated colleges serving more than 150,000 students through a common curriculum and uniform evaluation, alongside its in-campus Centre for UG & PG Studies (CUPGS).',
      sourceUrl: 'https://www.bput.ac.in/history.html',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Deanship of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.bput.ac.in/organisation-structure.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Deanship of Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.bput.ac.in/organisation-structure.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Deanship of Management',
        specialization: 'business',
        sourceUrl: 'https://www.bput.ac.in/organisation-structure.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Deanship of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.bput.ac.in/organisation-structure.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Deanship of Computer Application & Sciences',
        specialization: 'computing',
        sourceUrl: 'https://www.bput.ac.in/organisation-structure.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Across its 167 colleges, BPUT offers undergraduate, master’s, and Ph.D. degrees in engineering, management, architecture, planning, and related technical disciplines, paired with its Digital BPUT ICT training initiatives and Public-Private-Industry-Partnership (PPIP) curriculum model.',
        sourceUrl: 'https://www.bput.ac.in/journey-of-bput.html',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Doctoral enrollment follows BPUT Ph.D. Regulations, 2023 (and prior 2019 regulations) across BPUT and approved NCR and other institutes for enrollment, including doctoral coursework registration and examination.',
        sourceUrl: 'https://www.bput.ac.in/phd.html',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'BPUT — History (Established November 2002, 167 Colleges & 150,000+ Students)',
        url: 'https://www.bput.ac.in/history.html',
        readOn: '2026-12-15',
      },
      {
        label: 'BPUT — Journey of BPUT (Degree Spectrum & PPIP Model)',
        url: 'https://www.bput.ac.in/journey-of-bput.html',
        readOn: '2026-12-15',
      },
      {
        label: 'BPUT — Organisation Structure, Faculties & Rourkela Headquarters',
        url: 'https://www.bput.ac.in/organisation-structure.html',
        readOn: '2026-12-15',
      },
      {
        label: 'BPUT — Ph.D. Regulations 2023 & Doctoral Programmes',
        url: 'https://www.bput.ac.in/phd.html',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'government-autonomous-college-rourkela',
    slug: 'government-autonomous-college-rourkela',
    nameEn: 'Government Autonomous College, Rourkela',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Odisha',
    city: 'Rourkela',
    established: 1961,
    admissionExams: [
      'Government of Odisha UG & PG Merit Admission (Phase-1, Phase-2 & Spot Admission Lists for 2026–27)',
    ],
    applicationPlatform: 'Government Autonomous College, Rourkela Admissions (gacrkl.ac.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.gacrkl.ac.in/history.php',
    courses: [],
    instructionNote: {
      text: 'Started on 16 August 1961 as Rourkela Science College, taken over by the Government of Odisha on 1 July 1963, bifurcated into Government Autonomous College, Rourkela in 2001–2002, and conferred autonomous status in 2002, the college delivers regular and self-financing UG, Master’s (17 subjects), and M.Phil. (3 subjects) programmes alongside Odisha State Open University and IGNOU study-centre courses.',
      sourceUrl: 'https://www.gacrkl.ac.in/history.php',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Science Departments (Biotechnology, Botany, Chemistry, Geology, Mathematics, Physics, Statistics & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gacrkl.ac.in/department.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science, BCA & Electronics and Telecommunication (ETC)',
        specialization: 'computing',
        sourceUrl: 'https://www.gacrkl.ac.in/department.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Commerce Stream (UG & Self-Financing M.Com.)',
        specialization: 'business',
        sourceUrl: 'https://www.gacrkl.ac.in/history.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Arts & Humanities (English, Hindi, History, Odia, Philosophy & Sanskrit)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gacrkl.ac.in/department.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Social Sciences (Anthropology, Economics, Geography, Home Science, Industrial Sociology, Political Science, Psychology, Public Administration & Sociology)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.gacrkl.ac.in/department.php',
        readOn: '2026-12-15',
      },
      {
        name: 'Education, Library & Information Science and Journalism & Mass Communication',
        specialization: 'education',
        sourceUrl: 'https://www.gacrkl.ac.in/department.php',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate and postgraduate admissions operate through published annual schedules including 2026–27 Phase-1 and Phase-2 merit lists, waiting lists, and spot-admission rounds alongside regular and self-financing readmission notices on gacrkl.ac.in/noticeadmission.htm.',
        sourceUrl: 'https://www.gacrkl.ac.in/noticeadmission.htm',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Government Autonomous College, Rourkela — Brief History (Est. 1961, Autonomous 2002)',
        url: 'https://www.gacrkl.ac.in/history.php',
        readOn: '2026-12-15',
      },
      {
        label: 'Government Autonomous College, Rourkela — Department Profile',
        url: 'https://www.gacrkl.ac.in/department.php',
        readOn: '2026-12-15',
      },
      {
        label: 'Government Autonomous College, Rourkela — Courses of Studies (UG & PG)',
        url: 'https://www.gacrkl.ac.in/coursesofstudies.php',
        readOn: '2026-12-15',
      },
      {
        label: 'Government Autonomous College, Rourkela — 2026–27 Admission Notices',
        url: 'https://www.gacrkl.ac.in/noticeadmission.htm',
        readOn: '2026-12-15',
      },
      {
        label: 'Government Autonomous College, Rourkela — Admission Committee',
        url: 'https://www.gacrkl.ac.in/committees/admission-committee.php',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Mandi, Himachal Pradesh (unlocks Himachal Pradesh's 2nd city hub) ─────────────
  makeCollege({
    id: 'sardar-patel-university-mandi',
    slug: 'sardar-patel-university-mandi',
    nameEn: 'Sardar Patel University, Mandi',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Himachal Pradesh',
    city: 'Mandi',
    established: 2022,
    admissionExams: [
      'SPU Mandi Campus UG, PG & Research Admissions (spumandi.ac.in)',
    ],
    applicationPlatform: 'Sardar Patel University, Mandi Admissions Portal (spumandi.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.spumandi.ac.in/about-spu-mandi',
    courses: [],
    instructionNote: {
      text: 'Established on April 1, 2022 as the second State Government University in Himachal Pradesh (vide Notification No. EDN-A-Ka(1)-17/2021 dated February 28, 2022) with UGC Section 2(f) status, Sardar Patel University, Mandi operates as a residential-cum-affiliating university overseeing 119 colleges across Mandi, Kullu, Lahaul and Spiti, Chamba, and Kangra districts.',
      sourceUrl: 'https://www.spumandi.ac.in/about-spu-mandi',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Science Departments (Botany, Chemistry, Physics & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.spumandi.ac.in/faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Management Studies',
        specialization: 'business',
        sourceUrl: 'https://www.spumandi.ac.in/faculties',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of History',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.spumandi.ac.in/faculties',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Sardar Patel University, Mandi offers U.G., P.G., and Research programmes on its university campus in Mandi alongside its affiliating jurisdiction across 119 colleges and institutions in five Himachal Pradesh districts.',
        sourceUrl: 'https://www.spumandi.ac.in/about-spu-mandi',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'SPU Mandi — About Sardar Patel University, Mandi (UGC 2(f), 119 Affiliated Colleges)',
        url: 'https://www.spumandi.ac.in/about-spu-mandi',
        readOn: '2026-12-15',
      },
      {
        label: 'SPU Mandi — University Faculties & Campus Departments',
        url: 'https://www.spumandi.ac.in/faculties',
        readOn: '2026-12-15',
      },
      {
        label: 'SPU Mandi — Vision and Mission',
        url: 'https://www.spumandi.ac.in/vision-and-mission',
        readOn: '2026-12-15',
      },
      {
        label: 'SPU Mandi — Contact Us & Paddal Campus Address',
        url: 'https://www.spumandi.ac.in/contact-us',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'vallabh-government-college-mandi',
    slug: 'vallabh-government-college-mandi',
    nameEn: 'Vallabh Government College, Mandi',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Himachal Pradesh',
    city: 'Mandi',
    established: 1948,
    admissionExams: [
      'Senior Secondary (10+2) Merit-Based Online Admission via vgcmandi.co.in (INR 50 registration/prospectus fee)',
    ],
    applicationPlatform: 'Vallabh Government College, Mandi Online Admission Portal (vgcmandi.co.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.vgcmandi.co.in/About_us.aspx',
    courses: [],
    instructionNote: {
      text: 'Vallabh Government College, Mandi is affiliated to Sardar Patel University, Mandi for all undergraduate and postgraduate courses, recognised by the UGC under Sections 2(f) and 12(B) of the UGC Act 1956, recognised by the NCTE for its 100-seat annual B.Ed. programme, and accredited NAAC Grade B in 2023 during its third accreditation cycle.',
      sourceUrl: 'https://www.vgcmandi.co.in/Affiliation_accreditation.aspx',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Govt.-Aided Arts & Humanities (B.A. & M.A.)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.vgcmandi.co.in/Govt_aided_courses.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Govt.-Aided Sciences (B.Sc. & M.Sc.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.vgcmandi.co.in/Govt_aided_courses.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Govt.-Aided Commerce & Vocational Streams (B.Com., M.Com. & B.Voc. Retail Management / Hospitality and Tourism)',
        specialization: 'business',
        sourceUrl: 'https://www.vgcmandi.co.in/Govt_aided_courses.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Self-Financing Management & Computer Applications (BBA, BCA & PGDCA)',
        specialization: 'computing',
        sourceUrl: 'https://www.vgcmandi.co.in/Self_financing_courses.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Self-Financing Bachelor of Education (B.Ed., NCTE-Recognised 100 Annual Seats)',
        specialization: 'education',
        sourceUrl: 'https://www.vgcmandi.co.in/Affiliation_accreditation.aspx',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Candidates who passed Senior Secondary Class 10+2 (Academic Stream; candidates with a +2 compartment are ineligible per High Court direction) register online at vgcmandi.co.in, upload documents below 200 KB, pay the INR 50 registration/prospectus fee, and pay course fees online upon Admission Committee approval (provisional admission subject to HPU Shimla or SPU Mandi approval; 2nd- and 3rd-year students enter on a Roll-On basis).',
        sourceUrl: 'https://www.vgcmandi.co.in/Admission_process.aspx',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Vallabh Government College, Mandi — About VGC Mandi (Est. 1948, IGNOU Study Centre)',
        url: 'https://www.vgcmandi.co.in/About_us.aspx',
        readOn: '2026-12-15',
      },
      {
        label: 'Vallabh Government College, Mandi — Affiliation & Accreditation (SPU Mandi, UGC 2(f)/12(B), NCTE, NAAC B)',
        url: 'https://www.vgcmandi.co.in/Affiliation_accreditation.aspx',
        readOn: '2026-12-15',
      },
      {
        label: 'Vallabh Government College, Mandi — Govt.-Aided Courses',
        url: 'https://www.vgcmandi.co.in/Govt_aided_courses.aspx',
        readOn: '2026-12-15',
      },
      {
        label: 'Vallabh Government College, Mandi — Self-Financing Courses (BBA, BCA, B.Ed., PGDCA)',
        url: 'https://www.vgcmandi.co.in/Self_financing_courses.aspx',
        readOn: '2026-12-15',
      },
      {
        label: 'Vallabh Government College, Mandi — Admission Process & Eligibility',
        url: 'https://www.vgcmandi.co.in/Admission_process.aspx',
        readOn: '2026-12-15',
      },
      {
        label: 'Vallabh Government College, Mandi — Annual Fees, Funds & Disability Fee Exemption',
        url: 'https://www.vgcmandi.co.in/Fee_structure.aspx',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Shimla, Himachal Pradesh (unlocks Himachal Pradesh's 3rd city hub) ─────────────
  makeCollege({
    id: 'government-college-sanjauli-shimla',
    slug: 'government-college-sanjauli-shimla',
    nameEn: 'Centre of Excellence, Government College, Sanjauli, Shimla',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Himachal Pradesh',
    city: 'Shimla',
    established: 1969,
    admissionExams: [
      'Merit-Based Online Admission & Counselling (2026–27 BA, B.Sc., B.Com., BCA, BBA, B.Voc., MA & PGDCA)',
    ],
    applicationPlatform: 'CoE Government College Sanjauli Admission Portal (gcsanjauli.edu.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.gcsanjauli.edu.in/about.html',
    courses: [],
    instructionNote: {
      text: 'Established on July 1, 1969 as the first degree college in Shimla and granted Centre of Excellence status by the Himachal Pradesh State Government on January 12, 2006, Government College, Sanjauli (about 2 km from The Ridge) is graded NAAC A+ (after two published assessment cycles) and delivers ten programmes spanning B.A., B.Com., B.Sc. (Life & Physical Sciences), BCA, BBA, B.Voc., PGDCA, and PG degrees in English, Hindi, Public Administration, and Economics.',
      sourceUrl: 'https://www.gcsanjauli.edu.in/about.html',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'DBT Star College Scheme Science Departments (Botany, Chemistry, Computer Science, Mathematics, Physics & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.gcsanjauli.edu.in/dbt_star_college_scheme.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Computer Science, Environmental Science & Geology (with BCA & PGDCA)',
        specialization: 'computing',
        sourceUrl: 'https://www.gcsanjauli.edu.in/departments.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Humanities & Social Sciences (English including MA, Economics, Geography, History, Journalism & Mass Communication, Political Science, Psychology, Public Administration & Sociology)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.gcsanjauli.edu.in/departments.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Commerce, BBA & B.Voc. Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.gcsanjauli.edu.in/about.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Admissions for 2026–27 undergraduate (NEP 2020 curriculum) and postgraduate (MA and PGDCA) sessions operate via annual online application schedules, prospectuses, merit lists, waiting lists, and counselling notices published on gcsanjauli.edu.in/admission.html.',
        sourceUrl: 'https://www.gcsanjauli.edu.in/admission.html',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'CoE Government College, Sanjauli, Shimla — About Us (Est. July 1, 1969; CoE Jan 2006)',
        url: 'https://www.gcsanjauli.edu.in/about.html',
        readOn: '2026-12-15',
      },
      {
        label: 'CoE Government College, Sanjauli, Shimla — Academic Departments',
        url: 'https://www.gcsanjauli.edu.in/departments.html',
        readOn: '2026-12-15',
      },
      {
        label: 'CoE Government College, Sanjauli, Shimla — Admissions & 2026–27 Prospectus/Schedules',
        url: 'https://www.gcsanjauli.edu.in/admission.html',
        readOn: '2026-12-15',
      },
      {
        label: 'CoE Government College, Sanjauli, Shimla — DBT Star College Scheme (6 Science Departments)',
        url: 'https://www.gcsanjauli.edu.in/dbt_star_college_scheme.html',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'rkmv-shimla',
    slug: 'rkmv-shimla',
    nameEn: 'Rajkiya Kanya Mahavidyalaya (RKMV), Shimla',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Himachal Pradesh',
    city: 'Shimla',
    established: 1977,
    admissionExams: [
      'Merit-Based Online Admission via rkmvshimla.edu.in (Subject-wise Merit Lists & DSC-1/DSC-2 Allotment)',
    ],
    applicationPlatform: 'RKMV Shimla Online Admission Portal (rkmvshimla.edu.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.rkmvshimla.edu.in/about/',
    courses: [],
    instructionNote: {
      text: 'Taken over by the Government of Himachal Pradesh in 1977 and designated an exclusively women’s college in 1978 on Elysium Hill near Longwood, Shimla, Rajkiya Kanya Mahavidyalaya (RKMV) holds NAAC Grade B+ accreditation and offers Bachelor’s degrees in Humanities, Sciences, and Commerce, self-financing BCA and B.Sc. (Hons.) Biotechnology/Microbiology, and Master’s degrees introduced in 2024 in Commerce, English, History, and Political Science.',
      sourceUrl: 'https://www.rkmvshimla.edu.in/about/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Science (Non-Medical 200 & Medical 200 seats) & Self-Financing B.Sc. (Hons.) Biotechnology (25 seats) & Microbiology (25 seats)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.rkmvshimla.edu.in/about/courses/',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Arts & Humanities (English, Hindi, History, Philosophy, Sanskrit, Music, Dance, Painting, Applied Art & Journalism/Mass Communication)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.rkmvshimla.edu.in/about/courses/',
        readOn: '2026-12-15',
      },
      {
        name: 'Social Sciences (Political Science, Sociology, Geography, Economics, Public Administration, Psychology & Education)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.rkmvshimla.edu.in/about/courses/',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Commerce (260 B.Com. seats prescribed by Himachal Pradesh University)',
        specialization: 'business',
        sourceUrl: 'https://www.rkmvshimla.edu.in/about/courses/',
        readOn: '2026-12-15',
      },
      {
        name: 'Self-Financing BCA (60 seats: 30 subsidised / 30 non-subsidised) & Himachal Pradesh University PGDCA (40 seats)',
        specialization: 'computing',
        sourceUrl: 'https://www.rkmvshimla.edu.in/about/courses/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Candidates apply online via rkmvshimla.edu.in with uploaded documents; B.A. 1st-year applicants list four subject preferences across the prescribed groups (cannot opt for two practical subjects as DSC-1 and DSC-2) and receive strictly merit-based subject allotment displayed on the college website and notice board.',
        sourceUrl: 'https://www.rkmvshimla.edu.in/studentscorner/admissionguidelines/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'RKMV Shimla — About Us (Est. 1977, Women’s College 1978, NAAC B+)',
        url: 'https://www.rkmvshimla.edu.in/about/',
        readOn: '2026-12-15',
      },
      {
        label: 'RKMV Shimla — Courses & Seat Matrix (Science, Commerce, Arts, BCA, PGDCA, B.Sc. Hons.)',
        url: 'https://www.rkmvshimla.edu.in/about/courses/',
        readOn: '2026-12-15',
      },
      {
        label: 'RKMV Shimla — Admission Guidelines (Merit-Based DSC-1/DSC-2 Allotment)',
        url: 'https://www.rkmvshimla.edu.in/studentscorner/admissionguidelines/',
        readOn: '2026-12-15',
      },
      {
        label: 'RKMV Shimla — BA/B.Sc./B.Com./B.Voc. Annual Fee Structure',
        url: 'https://www.rkmvshimla.edu.in/studentscorner/feestructure/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Udaipur, Rajasthan (unlocks Rajasthan's 3rd city hub) ─────────────
  makeCollege({
    id: 'mohanlal-sukhadia-university-udaipur',
    slug: 'mohanlal-sukhadia-university-udaipur',
    nameEn: 'Mohanlal Sukhadia University (MLSU), Udaipur',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Rajasthan',
    city: 'Udaipur',
    established: 1962,
    admissionExams: [
      'MLSU Online Admission Portal & General Rules for Admission (UG & PG Programmes)',
    ],
    applicationPlatform: 'Mohanlal Sukhadia University Admission Portal (mlsu.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.mlsu.ac.in/about-organisation',
    courses: [],
    instructionNote: {
      text: 'Established by an Act in 1962 as the erstwhile Udaipur University, Mohanlal Sukhadia University (Udaipur 313001, Rajasthan) is a State University serving more than 2.25 lakh students across Southern Rajasthan through its constituent University Colleges (Science, Commerce & Management Studies, Social Sciences & Humanities, Law, and Faculty of Management Studies) and affiliated institutions.',
      sourceUrl: 'https://www.mlsu.ac.in/about-organisation',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Science (Bio-Technology, Botany, Chemistry, Computer Science, Geography, Industrial Chemistry, Mathematics & Statistics, Microbiology, Pharmaceutical Sciences, Physics, Polymer Science, Psychology & Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.mlsu.ac.in/Faculty-of-Science',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Commerce & Faculty of Management Studies (Banking & Business Economics, Business Administration, Commerce & Tourism/Hotel Management)',
        specialization: 'business',
        sourceUrl: 'https://www.mlsu.ac.in/Faculty-of-Commerce',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Law (Department of Law — Core & Self-Finance Law Programmes)',
        specialization: 'law',
        sourceUrl: 'https://www.mlsu.ac.in/Faculty-of-Law',
        readOn: '2026-12-15',
      },
      {
        name: 'Humanities Programmes (B.A. & M.A. in Drawing & Painting, English Literature, Hindi Literature, History, Music Vocal, Philosophy, Rajasthani, Sanskrit Literature & Urdu)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.mlsu.ac.in/Academics-Programmes',
        readOn: '2026-12-15',
      },
      {
        name: 'Social Sciences & Education Programmes (Economics, Geography, Journalism & Mass Communication, Library & Information Science, Political Science, Psychology, Public Administration, Sociology & B.Ed.)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.mlsu.ac.in/Academics-Programmes',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'MLSU delivers CBCS and semester-based undergraduate and postgraduate degrees spanning B.A., B.Sc., B.Com., BBA, BCA, B.Pharm., B.Arch., B.Tech., B.Ed., Bachelor of Arts & Bachelor of Laws, Bachelor of Commerce & Bachelor of Laws, Bachelor of Laws (LL.B.), M.A., M.Sc., and MBA tracks across its constituent University Colleges in Udaipur and affiliated colleges.',
        sourceUrl: 'https://www.mlsu.ac.in/Academics-Programmes',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'MLSU Udaipur — About Organisation (Established 1962, 2.25+ Lakh Students)',
        url: 'https://www.mlsu.ac.in/about-organisation',
        readOn: '2026-12-15',
      },
      {
        label: 'MLSU Udaipur — Academic Programmes Catalogue (UG & PG)',
        url: 'https://www.mlsu.ac.in/Academics-Programmes',
        readOn: '2026-12-15',
      },
      {
        label: 'MLSU Udaipur — Faculty of Science',
        url: 'https://www.mlsu.ac.in/Faculty-of-Science',
        readOn: '2026-12-15',
      },
      {
        label: 'MLSU Udaipur — Faculty of Commerce',
        url: 'https://www.mlsu.ac.in/Faculty-of-Commerce',
        readOn: '2026-12-15',
      },
      {
        label: 'MLSU Udaipur — Faculty of Law',
        url: 'https://www.mlsu.ac.in/Faculty-of-Law',
        readOn: '2026-12-15',
      },
      {
        label: 'MLSU Udaipur — Faculty of Management',
        url: 'https://www.mlsu.ac.in/Faculty-of-Management',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'sir-padampat-singhania-university-udaipur',
    slug: 'sir-padampat-singhania-university-udaipur',
    nameEn: 'Sir Padampat Singhania University (SPSU), Udaipur',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Rajasthan',
    city: 'Udaipur',
    established: 2008,
    admissionExams: [
      'SPSU Online Application (INR 1,200 application fee; Class XII / UG merit scholarships)',
      'CAT (MBA additional 5% tuition scholarship for >85 percentile)',
      'XAT (MBA additional 5% tuition scholarship for >85 percentile)',
      'GMAT',
      'GATE (M.Tech. additional 5% tuition scholarship & Ph.D. entrance test exemption)',
      'UGC NET (Ph.D. entrance examination exemption)',
      'CSIR NET (Ph.D. entrance examination exemption)',
    ],
    applicationPlatform: 'SPSU Online Admission Portal (spsu.ac.in/apply-now/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.spsu.ac.in/accreditations-and-ranking/',
    courses: [],
    instructionNote: {
      text: 'Established by the Sir Padampat Singhania University, Udaipur Act, 2008 (Act No. 4 of 2008) of the Government of Rajasthan as a unitary campus at Bhatewar, Udaipur (with no off-campus study centres), SPSU is recognised by the UGC under Sections 2(f) and 22 and is a member of the Association of Indian Universities (AIU).',
      sourceUrl: 'https://www.spsu.ac.in/accreditations-and-ranking/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Engineering & Sciences — Department of Computing & Informatics and Department of Integrated & Advanced Technology (B.Tech., M.Tech. & Ph.D.)',
        specialization: 'engineering',
        sourceUrl: 'https://www.spsu.ac.in/explore-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Computer Science & Applications (B.Tech. CSE, BCA Hons. & MCA)',
        specialization: 'computing',
        sourceUrl: 'https://www.spsu.ac.in/explore-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Sciences (Applied Engineering Physics, Chemistry, Mathematics & Analytics Ph.D.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Management & Liberal Studies (BBA Hons. & MBA)',
        specialization: 'business',
        sourceUrl: 'https://www.spsu.ac.in/explore-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Design & Liberal Studies (B.Des. Interaction & Game Design; B.Des. Fashion Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.spsu.ac.in/explore-programs/',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Law (5-Year BBA-LL.B. & 2-Year LL.M.)',
        specialization: 'law',
        sourceUrl: 'https://www.spsu.ac.in/apply-now/fee-structure/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Published 2026–27 annual fees (plus INR 1,200 application fee and INR 15,000 one-time registration charge) are B.Tech. CSE/B.Des./MBA-Tech INR 2,00,000, BBA-LL.B. INR 1,80,000, BBA/M.Tech./LL.M./Ph.D. INR 1,50,000, B.Tech. non-CSE/BCA INR 1,20,000, B.Sc. Applied Sciences INR 1,00,000, MBA INR 2,20,000, and MCA INR 1,30,000, with 30%–60% Class XII/UG merit tuition scholarships (CGPA 7.0+ renewal; not applicable to LL.M./Ph.D.) plus additional 5% tuition waivers for MBA (CAT/XAT >85 percentile or GMAT >650) and M.Tech. (GATE).',
        sourceUrl: 'https://www.spsu.ac.in/apply-now/fee-structure/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Ph.D. applicants need a UGC-recognized Master’s degree with at least 55% marks (or 5.5/10 CGPA; foreign Master’s degrees require university equivalence verification), plus the SPSU entrance examination and personal interview / research proposal presentation (entrance test exempt for M.Phil., UGC-CSIR NET, JRF, SLET, or GATE qualifiers).',
        sourceUrl: 'https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'SPSU Udaipur — Accreditations, Act No. 4 of 2008 & UGC 2(f)/22 Recognition',
        url: 'https://www.spsu.ac.in/accreditations-and-ranking/',
        readOn: '2026-12-15',
      },
      {
        label: 'SPSU Udaipur — Explore Undergraduate & Postgraduate Programs',
        url: 'https://www.spsu.ac.in/explore-programs/',
        readOn: '2026-12-15',
      },
      {
        label: 'SPSU Udaipur — 2026–27 Fee Structure & Merit Scholarship Schedule',
        url: 'https://www.spsu.ac.in/apply-now/fee-structure/',
        readOn: '2026-12-15',
      },
      {
        label: 'SPSU Udaipur — Doctoral Programs (Ph.D.) Eligibility & Entrance Exemptions',
        url: 'https://www.spsu.ac.in/research-and-innovation/doctoral-programs-phd/',
        readOn: '2026-12-15',
      },
      {
        label: 'SPSU Udaipur — Apply Online Portal',
        url: 'https://www.spsu.ac.in/apply-now/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Amritsar, Punjab (unlocks Punjab's 4th city hub) ─────────────
  makeCollege({
    id: 'guru-nanak-dev-university-amritsar',
    slug: 'guru-nanak-dev-university-amritsar',
    nameEn: 'Guru Nanak Dev University (GNDU), Amritsar',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Punjab',
    city: 'Amritsar',
    established: 1969,
    admissionExams: [
      'GNDU Online Admissions Portal (gnduadmissions.org — Main Campus UG, FYIP, B.Tech., PG & Ph.D. Entrance Tests)',
      'Punjab Law Admissions Online Centralized Counselling (3-Year & 5-Year Law Courses)',
      'Foreign Student Government of India Sponsorship / NOC & GNDU General Branch Eligibility Certificate',
    ],
    applicationPlatform: 'GNDU Admissions Portal (gnduadmissions.org)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://digital.gndu.ac.in/about-university.aspx',
    courses: [],
    instructionNote: {
      text: 'Established on November 24, 1969 by State Legislature Act No. 21 of 1969 on a 500-acre campus on Grand Trunk Road, Amritsar, Guru Nanak Dev University is a residential-cum-affiliating state university with 46 campus teaching departments, two regional campuses (Jalandhar and Gurdaspur), 170 affiliated/university/constituent colleges, UGC Category-1 and University with Potential for Excellence status, and NAAC 4th-cycle A++ accreditation (3.85/4.00 CGPA, December 2022).',
      sourceUrl: 'https://digital.gndu.ac.in/about-university.aspx',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Engineering & Technology (Computer Science, Computer Engineering & Technology, Electronics Technology, Civil & Mechanical Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://digital.gndu.ac.in/about-university.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Sciences & Life Sciences (Chemistry, Physics, Mathematics, Food Science & Technology, Apparel & Textile Technology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://digital.gndu.ac.in/about-university.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Economics & Business (University Business School, University School of Financial Studies, Punjab School of Economics, Hotel Management & Tourism)',
        specialization: 'business',
        sourceUrl: 'https://digital.gndu.ac.in/about-university.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Laws',
        specialization: 'law',
        sourceUrl: 'https://digital.gndu.ac.in/about-university.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Physical Planning & Architecture (Architecture & Guru Ramdas School of Planning)',
        specialization: 'architecture-design',
        sourceUrl: 'https://digital.gndu.ac.in/about-university.aspx',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Sports Medicine and Physiotherapy & Faculty of Education',
        specialization: 'medicine-health',
        sourceUrl: 'https://digital.gndu.ac.in/about-university.aspx',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Session 2026–27 regular Main Campus (Amritsar), Regional Campus (Jalandhar & Gurdaspur), Constituent/University College, B.Tech. Computer Engineering, UG, PG, ODL/Online, and Ph.D. (July 2026 session) applications run online at gnduadmissions.org, alongside centralized Punjab Law Admissions for 3-year and 5-year law and 3-year integrated B.Ed.–M.Ed. counselling.',
        sourceUrl: 'https://www.gnduadmissions.org/index.html',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign students seeking admission to GNDU must obtain Government of India sponsorship or a No Objection Certificate (NOC), meet minimum course eligibility, obtain an Eligibility Certificate from the University’s General Branch, and hold a Government of India Student Visa (applications close by the Vice-Chancellor-approved cutoff).',
        sourceUrl: 'https://digital.gndu.ac.in/InternationalStudent.aspx',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'GNDU Amritsar — About University (Act No. 21 of 1969, UGC Category-I, NAAC A++ 3.85)',
        url: 'https://digital.gndu.ac.in/about-university.aspx',
        readOn: '2026-12-15',
      },
      {
        label: 'GNDU Amritsar — Admissions Portal 2026–27 (Main, Regional Campuses, Law & Ph.D.)',
        url: 'https://www.gnduadmissions.org/index.html',
        readOn: '2026-12-15',
      },
      {
        label: 'GNDU Amritsar — Courses Offered After 10+2 (FYIP & B.Tech./Bachelor)',
        url: 'https://gnduadmissions.org/campusAdmissions/coursesoffered.aspx',
        readOn: '2026-12-15',
      },
      {
        label: 'GNDU Amritsar — International Students Admission Policy (NOC, Eligibility Certificate & Visa)',
        url: 'https://digital.gndu.ac.in/InternationalStudent.aspx',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'government-medical-college-amritsar',
    slug: 'government-medical-college-amritsar',
    nameEn: 'Government Medical College, Amritsar',
    category: 'specialist-school',
    region: 'india',
    country: 'india',
    state: 'Punjab',
    city: 'Amritsar',
    established: 1864,
    admissionExams: [
      'NEET UG (MBBS admissions conducted under BFUHS Faridkot guidelines)',
      'NEET PG (3-year MD/MS postgraduate residency admissions under BFUHS Faridkot guidelines)',
    ],
    applicationPlatform: 'Baba Farid University of Health Sciences (bfuhs.ac.in) & GMC Amritsar (gmc.edu.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.gmc.edu.in/history',
    courses: [],
    instructionNote: {
      text: 'Originating as a Medical School in Lahore in 1864, relocating to Amritsar in 1920, and upgraded to a Medical College in 1943 on Circular Road, Amritsar, Government Medical College, Amritsar is attached to Sri Guru Teg Bahadur Hospital and Guru Nanak Dev Hospital (built 1974), providing 951 beds for undergraduate, postgraduate, and paramedical teaching and training.',
      sourceUrl: 'https://www.gmc.edu.in/history',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'MBBS Undergraduate Medical Programme (Pre-Clinical, Para-Clinical & Clinical Phases)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.gmc.edu.in/courses',
        readOn: '2026-12-15',
      },
      {
        name: 'Postgraduate MD & MS Clinical Residencies (3-Year Junior Resident Programmes) & Post-MBBS Diplomas',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.gmc.edu.in/courses',
        readOn: '2026-12-15',
      },
      {
        name: 'Allied Healthcare Sciences & Nursing College (B.Sc. Allied & Healthcare Sciences, BMLS/APB & M.Sc. Nursing)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.gmc.edu.in/admission',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'MBBS and postgraduate admissions follow prevailing guidelines of Baba Farid University of Health Sciences & Research, Faridkot (bfuhs.ac.in), with All India and State Quota MBBS reporting, bond execution, B.Sc. Allied & Healthcare Sciences, BMLS/APB, and M.Sc. Nursing counselling notices published on gmc.edu.in/admission.',
        sourceUrl: 'https://www.gmc.edu.in/admission',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'MBBS entry relies on NEET-UG and three-year MD/MS Junior Resident entry relies on NEET-PG under National Medical Council guidelines, with MD/MS final written, clinical/practical, and oral examinations following thesis acceptance and three years of residency.',
        sourceUrl: 'https://www.gmc.edu.in/courses',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'GMC Amritsar — College History (1864 Origins, 1920 Relocation, 1943 Upgrade)',
        url: 'https://www.gmc.edu.in/history',
        readOn: '2026-12-15',
      },
      {
        label: 'GMC Amritsar — Medical & Paramedical Courses (MBBS, MD, MS, Diplomas, B.Sc./M.Sc.)',
        url: 'https://www.gmc.edu.in/courses',
        readOn: '2026-12-15',
      },
      {
        label: 'GMC Amritsar — Admissions (BFUHS Faridkot Guidelines, MBBS Bond & Nursing/Allied Notices)',
        url: 'https://www.gmc.edu.in/admission',
        readOn: '2026-12-15',
      },
      {
        label: 'GMC Amritsar — Fee Payment & Circular Road Campus Contact',
        url: 'https://www.gmc.edu.in/fees',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),
];
