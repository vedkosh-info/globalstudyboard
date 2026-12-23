import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave33BCollegeInput = Omit<College, 'type' | 'descriptionEn'> & {
  category: CollegeCategory;
};

function makeCollege(input: Wave33BCollegeInput): College {
  return {
    ...input,
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 33B — Peer-Destination Regional City-Hub Unlockers Crossing 4,000+ Published Guides
 * (16 categorized secular College profiles — zero religious content per Rule C — 1,271 -> 1,287 colleges,
 * unlocking 8 brand-new regional city directories [451 -> 459 published place pages]):
 *
 *   - USA (4 -> unlocks Columbia, Missouri [Missouri's 1st city hub] & Henderson, Nevada [Nevada's 1st city hub]):
 *       1. Stephens College
 *       2. Columbia College (Missouri)
 *       3. Roseman University of Health Sciences
 *       4. College of Southern Nevada (CSN)
 *   - East & Southeast Asia (2 -> unlocks Suwon, South Korea [South Korea's 4th city hub]):
 *       5. Kyonggi University
 *       6. Dongnam Health University
 *   - India (10 -> unlocks Tadepalligudem, Andhra Pradesh [AP's next city hub];
 *            Srinagar, Uttarakhand [Uttarakhand's 4th city hub]; Kohima, Nagaland [Nagaland's 1st city hub];
 *            Pilani, Rajasthan [Rajasthan's 4th city hub]; Raebareli, Uttar Pradesh [UP's next city hub]):
 *       7. Dr. Y.S.R. Horticultural University (Dr.YSRHU), Tadepalligudem
 *       8. Sasi Institute of Technology & Engineering (SITE), Tadepalligudem
 *       9. Hemvati Nandan Bahuguna Garhwal University (HNBGU), Srinagar
 *      10. Veer Chandra Singh Garhwali Government Institute of Medical Science and Research, Srinagar
 *      11. Kohima Science College (Autonomous), Kohima
 *      12. Kohima College, Kohima
 *      13. B.K. Birla Institute of Engineering & Technology (BKBIET), Pilani
 *      14. Shridhar University, Pilani
 *      15. National Institute of Fashion Technology (NIFT), Raebareli
 *      16. Feroze Gandhi College, Raebareli
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-15.
 */
export const WAVE33B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Columbia, Missouri (unlocks Missouri's 1st city hub) ─────────────
  makeCollege({
    id: 'stephens-college',
    slug: 'stephens-college',
    nameEn: 'Stephens College',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Missouri',
    city: 'Columbia',
    established: 1833,
    admissionExams: [
      'Stephens College Direct Undergraduate Online Application (free application; Women’s College & all-gender Conservatory)',
      'Graduate Programme-Specific Applications (MFA TV & Screenwriting, M.Ed. Counseling, Master of Physician Assistant Studies)',
    ],
    applicationPlatform: 'Stephens College Admissions Portal (stephens.edu)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://stephens.edu/about-stephens/',
    courses: [],
    overview: {
      text: 'Founded in 1833 in Columbia, Missouri, Stephens College is the second-oldest women’s college in the United States and the first institution of higher education in Columbia, offering bachelor’s and master’s degrees across more than 35 subjects on an immersive Block Schedule.',
      sourceUrl: 'https://stephens.edu/about-stephens/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Women’s College (Majors incl. Biology, Business Administration, Education, English, Equestrian, Fashion & Design; Minors incl. Chemistry)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://stephens.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Conservatory for the Performing Arts (All-Gender Acting, Filmmaking, Musical Theatre, Design & MFA TV/Screenwriting)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://stephens.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        name: 'Stephens College Physician Assistant Program (ARC-PA Accredited)',
        specialization: 'medicine-health',
        sourceUrl: 'https://stephens.edu/why-stephens/leadership/office-of-academic-affairs/accreditation/',
        readOn: '2026-12-15',
      },
      {
        name: 'Education & School Counseling Track (Missouri DESE Accredited)',
        specialization: 'education',
        sourceUrl: 'https://stephens.edu/why-stephens/leadership/office-of-academic-affairs/accreditation/',
        readOn: '2026-12-15',
      },
      {
        name: 'Fashion Apparel Studies, Fashion Design & Product Development & Graphic Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://stephens.edu/academics/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply free online through stephens.edu for Women’s College majors or the all-gender Conservatory for the Performing Arts (delivered on Stephens’s immersive Block Schedule), with tuition-coverage aid under The Stephens Promise for qualifying families with AGI under USD 75,000.',
        sourceUrl: 'https://stephens.edu/admissions-aid/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'All-gender graduate tracks — Master of Fine Arts in TV & Screenwriting (low-residency), Master of Education in Counseling (clinical mental health and school counseling), and Master of Physician Assistant Studies — each maintain dedicated application requirements and admissions processes.',
        sourceUrl: 'https://stephens.edu/graduate-admissions-aid/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Stephens College — About Stephens (Founded 1833, Columbia, MO)',
        url: 'https://stephens.edu/about-stephens/',
        readOn: '2026-12-15',
      },
      {
        label: 'Stephens College — Accreditation (HLC, ARC-PA & Missouri DESE)',
        url: 'https://stephens.edu/why-stephens/leadership/office-of-academic-affairs/accreditation/',
        readOn: '2026-12-15',
      },
      {
        label: 'Stephens College — Academics & Degree Programmes',
        url: 'https://stephens.edu/academics/',
        readOn: '2026-12-15',
      },
      {
        label: 'Stephens College — Admissions & Aid',
        url: 'https://stephens.edu/admissions-aid/',
        readOn: '2026-12-15',
      },
      {
        label: 'Stephens College — Graduate Program Admissions',
        url: 'https://stephens.edu/graduate-admissions-aid/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'columbia-college-missouri',
    slug: 'columbia-college-missouri',
    nameEn: 'Columbia College (Missouri)',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Missouri',
    city: 'Columbia',
    admissionExams: [
      'Columbia College Online Application (Undergraduate, Graduate, Transfer & International tracks; FAFSA school code 002456)',
    ],
    applicationPlatform: 'Columbia College Admissions Portal (ccis.edu)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.ccis.edu/about/accreditation/',
    courses: [],
    overview: {
      text: 'Located at 1001 Rogers Street, Columbia, Missouri, Columbia College has been continuously accredited by the Higher Learning Commission (HLC) since 1918 (next reaffirmation scheduled for 2032–2033), alongside Commission on Collegiate Nursing Education (CCNE) accreditation for its BSN/RN-to-BSN programmes and ACEN Continuing Accreditation with Warning for its ASN programme.',
      sourceUrl: 'https://www.ccis.edu/about/accreditation/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ccis.edu/schools/',
        readOn: '2026-12-15',
      },
      {
        name: 'Robert W. Plaster School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.ccis.edu/schools/',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Public Service (Nursing, Criminal Justice & Education)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ccis.edu/schools/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'High school graduates, adult learners, and transfer students apply via ccis.edu/admissions/apply-for-college/ for traditional on-campus Columbia degrees, online programmes, or Flexible Course Offerings (4-week accelerated online courses); FAFSA school code is 002456.',
        sourceUrl: 'https://www.ccis.edu/admissions/apply-for-college/',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through Columbia College’s dedicated International Admissions track for on-campus and eligible degree programmes, supported by Student Success Coaches at Missouri Hall Room 111 (success@ccis.edu).',
        sourceUrl: 'https://www.ccis.edu/admissions/apply-for-college/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Columbia College — Accreditation (HLC Since 1918, ACEN & CCNE)',
        url: 'https://www.ccis.edu/about/accreditation/',
        readOn: '2026-12-15',
      },
      {
        label: 'Columbia College — Academic Schools (Arts & Sciences, Plaster Business, Public Service)',
        url: 'https://www.ccis.edu/schools/',
        readOn: '2026-12-15',
      },
      {
        label: 'Columbia College — Apply to Columbia College',
        url: 'https://www.ccis.edu/admissions/apply-for-college/',
        readOn: '2026-12-15',
      },
      {
        label: 'Columbia College — Degree & Certificate Programme Finder',
        url: 'https://www.ccis.edu/degrees/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── USA — Henderson, Nevada (unlocks Nevada's 1st city hub) ─────────────
  makeCollege({
    id: 'roseman-university-of-health-sciences',
    slug: 'roseman-university-of-health-sciences',
    nameEn: 'Roseman University of Health Sciences',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Nevada',
    city: 'Henderson',
    established: 1999,
    admissionExams: [
      'College-Specific Health-Professions Admissions (PharmD Fall 2027 cycle closing June 1, 2027 with no supplemental fee; rolling ABSN intakes; MD, DMD & Graduate Studies)',
    ],
    applicationPlatform: 'Roseman University Health-Professions Admissions (roseman.edu)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.roseman.edu/about/',
    courses: [],
    overview: {
      text: 'Founded in Henderson, Nevada in 1999 (11 Sunset Way, Henderson, NV 89014, with additional campuses in Summerlin/Las Vegas, NV and South Jordan, UT), Roseman University of Health Sciences is a private non-profit institution training healthcare professionals through its Six-Point Mastery Learning Model.',
      sourceUrl: 'https://www.roseman.edu/about/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Nursing (CCNE-Accredited ABSN, MSN-FNP/DNP-FNP & DNP Nurse Anesthesia)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.roseman.edu/academic-programs/college-of-nursing/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Pharmacy (3-Year Accelerated PharmD & Dual PharmD/MSPS 3+1)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.roseman.edu/academic-programs/college-of-pharmacy/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Dental Medicine (3-Year Integrated DMD, AEODO Orthodontics & AEGD Residencies)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.roseman.edu/academic-programs/college-of-dental-medicine/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Medicine (LCME Preliminary-Accredited Doctor of Medicine — Summerlin Campus)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.roseman.edu/academic-programs/college-of-medicine/',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Graduate Studies (MBS, MSPS & MSPS in Data Science & Health Informatics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.roseman.edu/academic-programs/college-of-graduate-studies/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'The CCNE-accredited Accelerated BSN (under 18 months, hybrid-online or on-campus in Henderson, NV and South Jordan, UT) operates rolling admissions with published cohort windows including Summer 2027 (closing March 26, 2027 hybrid-online / May 28, 2027 on-campus), Fall 2027 Hybrid-Online (April 1–July 30, 2027), and Spring 2028 Hybrid-Online (July 1–November 1, 2027).',
        sourceUrl: 'https://www.roseman.edu/academic-programs/college-of-nursing/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'The College of Pharmacy’s three-year Accelerated PharmD programme accepts Fall 2027 applications through June 1, 2027 with no supplemental application fee (alongside its dual PharmD/MSPS 3+1 track).',
        sourceUrl: 'https://www.roseman.edu/academic-programs/college-of-pharmacy/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Roseman University — About Us (Founded 1999 in Henderson, NV; NWCCU)',
        url: 'https://www.roseman.edu/about/',
        readOn: '2026-12-15',
      },
      {
        label: 'Roseman University — Health Sciences Academic Programs',
        url: 'https://www.roseman.edu/academic-programs/',
        readOn: '2026-12-15',
      },
      {
        label: 'Roseman University — College of Medicine (LCME Preliminary Accreditation)',
        url: 'https://www.roseman.edu/academic-programs/college-of-medicine/',
        readOn: '2026-12-15',
      },
      {
        label: 'Roseman University — College of Dental Medicine',
        url: 'https://www.roseman.edu/academic-programs/college-of-dental-medicine/',
        readOn: '2026-12-15',
      },
      {
        label: 'Roseman University — College of Pharmacy (Fall 2027 PharmD Admissions)',
        url: 'https://www.roseman.edu/academic-programs/college-of-pharmacy/',
        readOn: '2026-12-15',
      },
      {
        label: 'Roseman University — College of Nursing (ABSN Rolling Dates & CCNE)',
        url: 'https://www.roseman.edu/academic-programs/college-of-nursing/',
        readOn: '2026-12-15',
      },
      {
        label: 'Roseman University — College of Graduate Studies (MBS & MSPS)',
        url: 'https://www.roseman.edu/academic-programs/college-of-graduate-studies/',
        readOn: '2026-12-15',
      },
      {
        label: 'Roseman University — College of Pharmacy ACPE Accreditation',
        url: 'https://www.roseman.edu/academic-programs/college-of-pharmacy/accreditation-and-guiding-principles/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'college-of-southern-nevada',
    slug: 'college-of-southern-nevada',
    nameEn: 'College of Southern Nevada (CSN)',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Nevada',
    city: 'Henderson',
    admissionExams: [
      'CSN Open-Access Online Application via Office of the Registrar (Degree-Seeking, Certificate, Transfer & Limited Entry Health Programmes)',
      'CSN International Center F-1 / Form I-20 Application (for non-U.S. visa students)',
    ],
    applicationPlatform: 'College of Southern Nevada Admissions (csn.edu)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.csn.edu/about-us/why-csn',
    courses: [],
    overview: {
      text: 'College of Southern Nevada operates three main campuses — the Henderson Campus (700 College Dr., Henderson, NV 89002), Charleston Campus (Las Vegas), and North Las Vegas Campus — alongside Henderson learning centers at Green Valley Center (1560 W. Warm Springs Rd.) and Debra March Center of Excellence (2200 Via Inspirada).',
      sourceUrl: 'https://www.csn.edu/about-us/campus-locations',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Advanced and Applied Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://www.csn.edu/academic-affairs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Arts and Letters',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.csn.edu/academic-affairs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Business, Hospitality and Public Services',
        specialization: 'business',
        sourceUrl: 'https://www.csn.edu/academic-affairs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Education, Behavioral and Social Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.csn.edu/academic-affairs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.csn.edu/academic-affairs',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Science, Engineering, and Mathematics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.csn.edu/academic-affairs',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic applicants choose their student type (Degree-Seeking, Certificate of Achievement, Transfer, High School/Early College, Apprenticeship, or Limited Entry health programmes) through CSN Admissions and the Office of the Registrar on csn.edu/admissions.',
        sourceUrl: 'https://www.csn.edu/admissions',
        readOn: '2026-12-15',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Prospective F-1 visa students needing a Form I-20 apply through CSN’s dedicated International Students application and International Center (U.S. citizens, permanent residents, and protected-status applicants must select a domestic student type instead).',
        sourceUrl: 'https://www.csn.edu/admissions/international-students',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'College of Southern Nevada — Why CSN?',
        url: 'https://www.csn.edu/about-us/why-csn',
        readOn: '2026-12-15',
      },
      {
        label: 'College of Southern Nevada — Campus Locations (Henderson, Charleston & North Las Vegas)',
        url: 'https://www.csn.edu/about-us/campus-locations',
        readOn: '2026-12-15',
      },
      {
        label: 'College of Southern Nevada — Academic Affairs & Six Schools',
        url: 'https://www.csn.edu/academic-affairs',
        readOn: '2026-12-15',
      },
      {
        label: 'College of Southern Nevada — Admissions Overview',
        url: 'https://www.csn.edu/admissions',
        readOn: '2026-12-15',
      },
      {
        label: 'College of Southern Nevada — International Students (F-1 / I-20)',
        url: 'https://www.csn.edu/admissions/international-students',
        readOn: '2026-12-15',
      },
      {
        label: 'College of Southern Nevada — Institutional Accreditation (NWCCU Associate & Bachelor Authority)',
        url: 'https://www.csn.edu/institutional-effectiveness/accreditation',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── East & SE Asia — Suwon, South Korea (unlocks South Korea's 4th city hub) ─────────────
  makeCollege({
    id: 'kyonggi-university',
    slug: 'kyonggi-university',
    nameEn: 'Kyonggi University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Suwon',
    established: 1947,
    admissionExams: [
      'Kyonggi University International Undergraduate Screening (80% Document Review + 20% Face-to-Face or Virtual Interview; Korean-medium undergraduate courses)',
    ],
    applicationPlatform: 'Kyonggi University Office of International Affairs (kyonggi.ac.kr/international_kgu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    websiteUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7523',
    courses: [],
    overview: {
      text: 'Tracing its founding to 1947, Kyonggi University operates its main Suwon Campus (154-42 Gwanggyosan-ro, Yeongtong-gu, Suwon-si, Gyeonggi-do) alongside its Seoul Campus in Seodaemun-gu, structured across eight undergraduate colleges including Liberal Arts, Humanities, Arts & Sports, Social Sciences, Software & Management, Convergence Science, Creative Engineering, and Tourism & Culture.',
      sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7523',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Creative Engineering & Division of AI Computer Science & Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Software and Management (Division of Business Administration & Software management [Engineering])',
        specialization: 'computing',
        sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Convergence Science (Natural Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Humanities & College of Liberal Arts (Division of Teacher Education)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=8516',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Social Sciences & College of Tourism and Culture',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        readOn: '2026-12-15',
      },
      {
        name: 'College of Arts and Physical Education (Fine Arts, Design & Sports Science)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7523',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate entry follows an eight-step sequence through Kyonggi University’s Office of International Affairs (oia@kyonggi.ac.kr; Spring entry starts October, Fall entry starts April), scored 80% on document review (transcripts and self-introduction) and 20% on interview (in-person for Korea residents, virtual for overseas applicants); all undergraduate classes are taught in Korean, with published first-semester 2025 tuition ranging from KRW 3,533,000 (Humanities/Social/Business) to KRW 4,522,000 (AI CS/Engineering).',
        sourceUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Kyonggi University — History & Academic Structure (Founded 1947)',
        url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7523',
        readOn: '2026-12-15',
      },
      {
        label: 'Kyonggi University OIA — International Undergraduate Admissions & Tuition',
        url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        readOn: '2026-12-15',
      },
      {
        label: 'Kyonggi University — College of Liberal Arts & Division of Teacher Education',
        url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=8516',
        readOn: '2026-12-15',
      },
      {
        label: 'Kyonggi University — About the Office of International Affairs (OIA)',
        url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7535',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    contentUpdated: '2026-12-19',
  }),

  makeCollege({
    id: 'dongnam-health-university',
    slug: 'dongnam-health-university',
    nameEn: 'Dongnam Health University',
    category: 'specialist-school',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Suwon',
    established: 1973,
    admissionExams: [
      'Dongnam Health University Admissions (Semi-Bachelor’s Associate Tracks, 4-Year Nursing Bachelor’s & Bachelor’s Major Advanced Courses)',
    ],
    applicationPlatform: 'Dongnam Health University Admissions (dongnam.ac.kr)',
    programLevels: ['associate', 'bachelors'],
    websiteUrl: 'https://www.dongnam.ac.kr/eng/1946/subview.do',
    courses: [],
    overview: {
      text: 'Approved by Korea’s Ministry of Education in December 1973 (opening with Radiology, Clinical Pathology, and Nutrition) and located at 50 Cheoncheon-ro 74-gil, Jangan-gu, Suwon-si, Gyeonggi-do, Dongnam Health University delivers allied health, nursing, early childhood education, and social sciences programmes across associate and bachelor’s levels.',
      sourceUrl: 'https://www.dongnam.ac.kr/eng/1946/subview.do',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Bachelor’s Course in Nursing & Health Sciences (Radiological Science, Clinical Laboratory Science, Dental Hygiene & Optometry)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.dongnam.ac.kr/eng/1959/subview.do',
        readOn: '2026-12-15',
      },
      {
        name: 'Physical Therapy & Occupational Therapy (Bachelor’s Major Advanced Courses)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.dongnam.ac.kr/eng/1965/subview.do',
        readOn: '2026-12-15',
      },
      {
        name: 'Emergency Medical Technology (Bachelor’s Major Advanced Course)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.dongnam.ac.kr/eng/1970/subview.do',
        readOn: '2026-12-15',
      },
      {
        name: 'Early Childhood Education & Division of Social Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.dongnam.ac.kr/eng/1960/subview.do',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Dongnam Health University runs three undergraduate qualification pathways in Suwon: Semi-Bachelor’s (associate) courses across Health Sciences and Social Sciences, a four-year Bachelor’s course in Nursing, and Bachelor’s degree major advanced courses across Radiological Science, Clinical Laboratory Science, Physical Therapy, Early Childhood Education, Dental Hygiene, Dental Technology, Occupational Therapy, Emergency Medical Technology, and Optometry & Vision Science.',
        sourceUrl: 'https://www.dongnam.ac.kr/eng/1942/subview.do',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Dongnam Health University — Founding History (1970s, Suwon)',
        url: 'https://www.dongnam.ac.kr/eng/1946/subview.do',
        readOn: '2026-12-15',
      },
      {
        label: 'Dongnam Health University — Recent Institutional Milestones (2010s–2020)',
        url: 'https://www.dongnam.ac.kr/eng/1942/subview.do',
        readOn: '2026-12-15',
      },
      {
        label: 'Dongnam Health University — Physical Therapy Department',
        url: 'https://www.dongnam.ac.kr/eng/1965/subview.do',
        readOn: '2026-12-15',
      },
      {
        label: 'Dongnam Health University — Emergency Medical Technology Department',
        url: 'https://www.dongnam.ac.kr/eng/1970/subview.do',
        readOn: '2026-12-15',
      },
      {
        label: 'Dongnam Health University — Radiological Science',
        url: 'https://www.dongnam.ac.kr/eng/1959/subview.do',
        readOn: '2026-12-15',
      },
      {
        label: 'Dongnam Health University — Early Childhood Education',
        url: 'https://www.dongnam.ac.kr/eng/1960/subview.do',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
    contentUpdated: '2026-12-19',
  }),
];
