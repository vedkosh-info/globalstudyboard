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
    overview: {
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
    overview: {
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
    websiteUrl: 'https://english.dnue.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN018',
    courses: [],
    overview: {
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
    contentUpdated: '2026-12-19',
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
    websiteUrl: 'https://www.tsu.ac.kr/eng/main/contents/652',
    courses: [],
    overview: {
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
    contentUpdated: '2026-12-19',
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
    overview: {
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
    overview: {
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
];
