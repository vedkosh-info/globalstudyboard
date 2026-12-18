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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    instructionNote: {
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
    englishTaught: false,
    websiteUrl: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7523',
    courses: [],
    instructionNote: {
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
    englishTaught: false,
    websiteUrl: 'https://www.dongnam.ac.kr/eng/1946/subview.do',
    courses: [],
    instructionNote: {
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
  }),

  // ───────────── India — Tadepalligudem, Andhra Pradesh (unlocks AP's next city hub) ─────────────
  makeCollege({
    id: 'dr-ysr-horticultural-university-tadepalligudem',
    slug: 'dr-ysr-horticultural-university-tadepalligudem',
    nameEn: 'Dr. Y.S.R. Horticultural University (Dr.YSRHU), Tadepalligudem',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Andhra Pradesh',
    city: 'Tadepalligudem',
    established: 2007,
    admissionExams: [
      'Andhra Pradesh State & ICAR-Quota Horticultural University Admissions (B.Sc. Hons. Horticulture, M.Sc. Horticulture, Ph.D. Horticulture & 2-Year Diploma)',
    ],
    applicationPlatform: 'Dr. Y.S.R. Horticultural University Portal (drysrhu.ap.gov.in)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://drysrhu.ap.gov.in/Profile.html',
    courses: [],
    instructionNote: {
      text: 'Established by the Government of Andhra Pradesh through G.O.Ms.No.134 dated 26 June 2007 at Venkataramannagudem, near Tadepalligudem, West Godavari District, Dr. Y.S.R. Horticultural University is India’s second dedicated horticultural university.',
      sourceUrl: 'https://drysrhu.ap.gov.in/Profile.html',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'College of Horticulture, Venkataramannagudem & Constituent Colleges (B.Sc. Hons. Horticulture)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://drysrhu.ap.gov.in/CoursesOffered.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Postgraduate & Doctoral Horticulture Schools (Fruit Science, Vegetable Science, Floriculture, Spices & Post Harvest Management)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://drysrhu.ap.gov.in/CoursesOffered.html',
        readOn: '2026-12-15',
      },
      {
        name: 'Horticulture Polytechnics (Two-Year Diploma in Horticulture across AU & SVU Regions)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://drysrhu.ap.gov.in/CoursesOffered.html',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Dr.YSRHU admits B.Sc. (Hons.) Horticulture and two-year Diploma in Horticulture cohorts across Andhra University (AU) and Sri Venkateswara University (SVU) areas through constituent colleges (including Venkataramannagudem, Parvathipuram, Chinnalatarapi, Anantharajupeta, and Pulivendula), affiliated colleges, and Horticulture Polytechnics.',
        sourceUrl: 'https://drysrhu.ap.gov.in/CoursesOffered.html',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'M.Sc. and Ph.D. in Horticulture (31 total Ph.D. seats: 18 regular seats across Venkataramannagudem and Anantharajupeta plus 2 EWS, 4 ICAR 30% SRF quota, 1 INSPIRE fellow, and 6 in-service seats) cover Fruit Science, Vegetable Science, Floriculture & Landscaping, Plantation/Spices/Medicinal & Aromatic Crops, and Post Harvest Management.',
        sourceUrl: 'https://drysrhu.ap.gov.in/CoursesOffered.html',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Dr.YSRHU — University Profile (Established June 26, 2007, Venkataramannagudem/Tadepalligudem)',
        url: 'https://drysrhu.ap.gov.in/Profile.html',
        readOn: '2026-12-15',
      },
      {
        label: 'Dr.YSRHU — Courses Offered, Constituent Colleges & Ph.D. Seat Matrix',
        url: 'https://drysrhu.ap.gov.in/CoursesOffered.html',
        readOn: '2026-12-15',
      },
      {
        label: 'Dr.YSRHU — Academic Regulations (B.Sc. Horticulture & Diploma)',
        url: 'https://drysrhu.ap.gov.in/AcademicRegulations.html',
        readOn: '2026-12-15',
      },
      {
        label: 'Dr.YSRHU — Contact & Admissions Helplines',
        url: 'https://drysrhu.ap.gov.in/ContactUs.html',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'sasi-institute-of-technology-and-engineering-tadepalligudem',
    slug: 'sasi-institute-of-technology-and-engineering-tadepalligudem',
    nameEn: 'Sasi Institute of Technology & Engineering (SITE), Tadepalligudem',
    category: 'institute-of-technology',
    control: 'private',
    region: 'india',
    country: 'india',
    state: 'Andhra Pradesh',
    city: 'Tadepalligudem',
    admissionExams: [
      'AP EAPCET (70% Convenor Quota & Management Quota option for 4-year B.Tech.; counselling code SASI)',
      'GATE / AP PGECET (for M.Tech. admissions)',
      'AP ICET (70% Convenor Quota for MBA; 45% bachelor’s degree aggregate)',
      'AP POLYCET (for Polytechnic Diploma admissions via SBTET Andhra Pradesh)',
    ],
    applicationPlatform: 'APSCHE EAPCET / PGECET / ICET / POLYCET Counselling & SITE Portal (sasi.ac.in)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.sasi.ac.in/programs-offered/',
    courses: [],
    instructionNote: {
      text: 'Located Near Aerodrome, Tadepalligudem, West Godavari District, Andhra Pradesh (PIN 534101), Sasi Institute of Technology & Engineering (SITE) is an autonomous AICTE-approved, NAAC A+ accredited, UGC 2(f) & 12(B) recognised institution permanently affiliated to JNTUK with NBA-accredited programmes and 1,581 approved seats across 25 programmes.',
      sourceUrl: 'https://www.sasi.ac.in/programs-offered/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Computer Science & Engineering, AI & ML, Data Science, IoT/Cybersecurity & IT (B.Tech. & M.Tech.)',
        specialization: 'computing',
        sourceUrl: 'https://www.sasi.ac.in/programs-offered/',
        readOn: '2026-12-15',
      },
      {
        name: 'Electronics & Communication, Electrical & Electronics, Mechanical & Civil Engineering (B.Tech., M.Tech., Ph.D. & Diploma)',
        specialization: 'engineering',
        sourceUrl: 'https://www.sasi.ac.in/programs-offered/',
        readOn: '2026-12-15',
      },
      {
        name: 'Master of Business Administration (MBA)',
        specialization: 'business',
        sourceUrl: 'https://www.sasi.ac.in/admission-procedure/',
        readOn: '2026-12-15',
      },
      {
        name: 'Applied Sciences & Humanities',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.sasi.ac.in/academic-council/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Four-year B.Tech. admissions (10+2 MPC) allocate 70% of seats per branch via AP EAPCET Convenor Quota and 30% under Management Quota (by EAPCET rank or 45% MPC aggregate, 40% reserved categories); Polytechnic diplomas admit SSC candidates via AP POLYCET conducted by SBTET Andhra Pradesh.',
        sourceUrl: 'https://www.sasi.ac.in/admission-procedure/',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'M.Tech. entry requires a B.E./B.Tech. (or UPSC-recognised AMIE/AMIETE) with a valid GATE score or AP PGECET rank (plus supernumerary sponsored seats for permanent employees with 2+ years experience), while MBA entry requires a bachelor’s degree with 45% aggregate and AP ICET qualification (70% Convener / 30% Management & NRI).',
        sourceUrl: 'https://www.sasi.ac.in/admission-procedure/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'SITE Tadepalligudem — Programmes Offered, Counselling Code SASI & Seat Intake',
        url: 'https://www.sasi.ac.in/programs-offered/',
        readOn: '2026-12-15',
      },
      {
        label: 'SITE Tadepalligudem — Admission Procedure (B.Tech., M.Tech., MBA & Polytechnic)',
        url: 'https://www.sasi.ac.in/admission-procedure/',
        readOn: '2026-12-15',
      },
      {
        label: 'SITE Tadepalligudem — Governing Body & Campus Details',
        url: 'https://www.sasi.ac.in/governing-body/',
        readOn: '2026-12-15',
      },
      {
        label: 'SITE Tadepalligudem — Academic Council & Departments',
        url: 'https://www.sasi.ac.in/academic-council/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Srinagar, Uttarakhand (unlocks Uttarakhand's 4th city hub) ─────────────
  makeCollege({
    id: 'hnbgu-srinagar-garhwal',
    slug: 'hnbgu-srinagar-garhwal',
    nameEn: 'Hemvati Nandan Bahuguna Garhwal University (HNBGU), Srinagar',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Srinagar',
    admissionExams: [
      'HNBGU Central University Admissions across Birla (Main & Chauras) Srinagar, BGR Pauri & SRT Tehri Campuses',
    ],
    applicationPlatform: 'Hemvati Nandan Bahuguna Garhwal University Portal (hnbgu.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
    courses: [],
    instructionNote: {
      text: 'A Central University headquartered at Srinagar (PIN 246174), District Garhwal, Uttarakhand along NH 7 (former NH-58) beside the Alaknanda River, HNBGU operates its Birla Campus (bifurcated into Main Campus and Chauras Campus approx. 4.5 km across the river) alongside BGR Campus Pauri and SRT Campus Tehri.',
      sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Engineering & Technology (CSE, ECE, Instrumentation, Mechanical & Information Technology — Srinagar)',
        specialization: 'engineering',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Sciences (Chemistry, Physics, Mathematics, Statistics, Home Science & Pharmaceutical Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Agriculture and Allied Sciences (Forestry, Horticulture, HAPPRC, Rural & Seed Technology)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Earth Sciences (Geology, Geography, Remote Sensing & GIS, Defence & Strategic Studies)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Education (Education, Physical Education, Naturopathy & Yoga)',
        specialization: 'education',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Arts, Communication & Languages and School of Humanities & Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Commerce',
        specialization: 'business',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'As a Central University spanning Birla Main and Chauras campuses in Srinagar alongside BGR Campus Pauri and SRT Campus Tehri, HNBGU operates schools across Engineering & Technology, Sciences, Agriculture & Allied Sciences, Earth Sciences, Education, Commerce, Arts/Communication & Languages, and Humanities & Social Sciences.',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Srinagar teaching departments run undergraduate (B.Sc.), postgraduate (M.Sc.), and doctoral (Ph.D.) research programmes; check active annual admission notifications on hnbgu.ac.in.',
        sourceUrl: 'https://www.hnbgu.ac.in/index.php/school/science/chemistry/srinagar/about-department',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'HNBGU — BCC Campus Srinagar (Main & Chauras Campuses, Schools & Departments)',
        url: 'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        readOn: '2026-12-15',
      },
      {
        label: 'HNBGU — Department of Chemistry (Srinagar: B.Sc., M.Sc. & Ph.D.)',
        url: 'https://www.hnbgu.ac.in/index.php/school/science/chemistry/srinagar/about-department',
        readOn: '2026-12-15',
      },
      {
        label: 'HNBGU — Department of Forestry and Natural Resources (Srinagar: UG, PG & Ph.D.)',
        url: 'https://www.hnbgu.ac.in/index.php/school/agriculturescience/forestry/srinagar/about-department',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'vcsg-government-medical-college-srinagar',
    slug: 'vcsg-government-medical-college-srinagar',
    nameEn: 'Veer Chandra Singh Garhwali Government Institute of Medical Science and Research, Srinagar',
    category: 'specialist-school',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Srinagar',
    admissionExams: [
      'MBBS Seat Allocation under All India Quota (22 Seats) & Uttarakhand State Quota (128 Seats) — NMC Regulated (150 Total Seats)',
    ],
    applicationPlatform: 'All India & Uttarakhand State Medical Counselling (vcsgsrinagar.org)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://vcsgsrinagar.org/page/medical-departments',
    courses: [],
    instructionNote: {
      text: 'Located at Srinagar Garhwal, District Pauri Garhwal, Uttarakhand (PIN 246174), Veer Chandra Singh Garhwali Government Institute of Medical Science and Research is a Uttarakhand State Government medical college regulated under National Medical Commission (NMC) Minimum Standard Requirement norms.',
      sourceUrl: 'https://vcsgsrinagar.org/page/medical-departments',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Pre-Clinical & Para-Clinical Departments (Anatomy, Physiology, Biochemistry, Pharmacology, Microbiology, Pathology, Community & Forensic Medicine)',
        specialization: 'medicine-health',
        sourceUrl: 'https://vcsgsrinagar.org/page/medical-departments',
        readOn: '2026-12-15',
      },
      {
        name: 'Clinical Departments (General Medicine, Surgery, Ophthalmology, Anesthesiology, ENT, Pediatrics, Dental, Obs & Gynae, Orthopedics, Radiotherapy, Dermatology, Psychiatry & Respiratory Medicine)',
        specialization: 'medicine-health',
        sourceUrl: 'https://vcsgsrinagar.org/page/medical-departments',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'The Medical Courses schedule publishes 150 annual MBBS seats divided into 22 All India Quota seats and 128 Uttarakhand State Quota seats under NMC Minimum Standard Requirement disclosures.',
        sourceUrl: 'https://vcsgsrinagar.org/page/medical-courses',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'VCSGGIMS&R Srinagar — Faculty & 21 Medical Departments',
        url: 'https://vcsgsrinagar.org/page/medical-departments',
        readOn: '2026-12-15',
      },
      {
        label: 'VCSGGIMS&R Srinagar — MBBS Course & Seat Distribution (150 Seats)',
        url: 'https://vcsgsrinagar.org/page/medical-courses',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Kohima, Nagaland (unlocks Nagaland's 1st city hub) ─────────────
  makeCollege({
    id: 'kohima-science-college-jotsoma',
    slug: 'kohima-science-college-jotsoma',
    nameEn: 'Kohima Science College (Autonomous), Kohima',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Nagaland',
    city: 'Kohima',
    established: 1961,
    admissionExams: [
      'Kohima Science College (Autonomous) UG, PG (M.Sc.), B.Voc. & Ph.D. Merit/Institutional Admissions',
    ],
    applicationPlatform: 'Kohima Science College (Autonomous) Portal (kscj.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://kscj.ac.in/index.php/kscj/history',
    courses: [],
    instructionNote: {
      text: 'Founded on 15 September 1961 (three years before Nagaland was accorded statehood), Kohima Science College (Autonomous) expanded from undergraduate science into M.Sc. programmes across seven science departments (2016–2018) and Ph.D. programmes across Physics, Mathematics (2019), Botany, Chemistry, and Zoology (2021).',
      sourceUrl: 'https://kscj.ac.in/index.php/kscj/history',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Physical, Chemical & Mathematical Sciences (Physics & Mathematics — B.Sc., M.Sc. & Ph.D.; Chemistry & Geology — UG & PG; Statistics — B.Sc.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://kscj.ac.in/index.php/staff/faculty',
        readOn: '2026-12-15',
      },
      {
        name: 'Life Sciences & Biotech Hub (Botany, Zoology & Anthropology — UG & PG)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://kscj.ac.in/index.php/staff/faculty',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Computer Science (UG, BVoc in Web Development & Networking/CA Diploma)',
        specialization: 'computing',
        sourceUrl: 'https://kscj.ac.in/index.php/staff/faculty',
        readOn: '2026-12-15',
      },
      {
        name: 'Humanities & Social Sciences (English, Geography, Economics & Tenyidie)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://kscj.ac.in/index.php/staff/faculty',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Across 13 profiled departments (Anthropology, Botany, Chemistry, Computer Science, Economics [introduced 2025], English, Geography, Geology, Mathematics, Physics, Statistics, Tenyidie, and Zoology), Kohima Science College (Autonomous) runs B.Sc., B.A. (English and Geography), BVoc (Web Development; English Communication Skill), and Diploma in Networking and Computer Applications tracks.',
        sourceUrl: 'https://kscj.ac.in/index.php/staff/faculty',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Six science disciplines upgraded to M.Sc. postgraduate status in June 2016 followed by Chemistry in 2018, while Ph.D. programmes launched in Physics and Mathematics in 2019 and in Botany, Chemistry, and Zoology in September 2021.',
        sourceUrl: 'https://kscj.ac.in/index.php/kscj/history',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Kohima Science College (Autonomous) — Institutional History & PG/Ph.D. Timeline',
        url: 'https://kscj.ac.in/index.php/kscj/history',
        readOn: '2026-12-15',
      },
      {
        label: 'Kohima Science College (Autonomous) — NAAC (2022–2027) & AAA Accreditation',
        url: 'https://kscj.ac.in/index.php/kscj/accreditation',
        readOn: '2026-12-15',
      },
      {
        label: 'Kohima Science College (Autonomous) — Academic Departments & Faculty Figures',
        url: 'https://kscj.ac.in/index.php/staff/faculty',
        readOn: '2026-12-15',
      },
      {
        label: 'Kohima Science College (Autonomous) — Campus Address & Contact (Jotsoma, Kohima)',
        url: 'https://kscj.ac.in/index.php/kscj/contact-us',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'kohima-college-kohima',
    slug: 'kohima-college-kohima',
    nameEn: 'Kohima College, Kohima',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Nagaland',
    city: 'Kohima',
    established: 1967,
    admissionExams: [
      'Kohima College Admission Committee Selection (Forms & Prospectus issued after NBSE H.S.S.L. Examination results; Nagaland University FYUGP/CBCS)',
    ],
    applicationPlatform: 'Kohima College Office & Portal (kohimacollege.ac.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://kohimacollege.ac.in/about-us/',
    courses: [],
    instructionNote: {
      text: 'Established on 9 August 1967 at Kruoliezou, Kohima, Nagaland (PIN 797003), Kohima College is a co-educational government college affiliated to Nagaland University offering undergraduate Humanities, Social Sciences, and Commerce degrees alongside postgraduate Political Science and History syllabi.',
      sourceUrl: 'https://kohimacollege.ac.in/about-us/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Humanities & Languages (English, Functional English, History & Tenyidie)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://kohimacollege.ac.in/about-us/',
        readOn: '2026-12-15',
      },
      {
        name: 'Social Sciences & Environmental Science (Economics, Political Science, Sociology & Environmental Science)',
        specialization: 'social-sciences',
        sourceUrl: 'https://kohimacollege.ac.in/about-us/',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Commerce (Introduced 2016)',
        specialization: 'business',
        sourceUrl: 'https://kohimacollege.ac.in/about-us/',
        readOn: '2026-12-15',
      },
      {
        name: 'Department of Education',
        specialization: 'education',
        sourceUrl: 'https://kohimacollege.ac.in/about-us/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Admission forms and prospectuses are issued from the college office following declaration of Nagaland Board of School Education (NBSE) H.S.S.L. Examination results; applications are scrutinised by the Admission Committee (requiring photographs, mark sheets/admit cards, original transfer certificate, and original migration certificate for non-NBSE/Nagaland University boards) with selected lists posted on college notice boards.',
        sourceUrl: 'https://kohimacollege.ac.in/admissions/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Kohima College — About Us & Institutional History (Founded 1967)',
        url: 'https://kohimacollege.ac.in/about-us/',
        readOn: '2026-12-15',
      },
      {
        label: 'Kohima College — Academics & FYUGP/CBCS Programmes',
        url: 'https://kohimacollege.ac.in/academics/',
        readOn: '2026-12-15',
      },
      {
        label: 'Kohima College — Admission Information & Required Documents',
        url: 'https://kohimacollege.ac.in/admissions/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Pilani, Rajasthan (unlocks Rajasthan's 4th city hub) ─────────────
  makeCollege({
    id: 'bkbiet-pilani',
    slug: 'bkbiet-pilani',
    nameEn: 'B.K. Birla Institute of Engineering & Technology (BKBIET), Pilani',
    category: 'institute-of-technology',
    region: 'india',
    country: 'india',
    state: 'Rajasthan',
    city: 'Pilani',
    admissionExams: [
      'JEE Main (REAP-2026 Priority 1 — minimum 20 percentile required; REAP Code 049)',
      'REAP Centralized Counselling (70% Rajasthan State Domicile / 15% Out-of-Rajasthan via Class 12 or Diploma merit)',
      'Management Quota (15% of sanctioned B.Tech. intake; minimum 45% Class 12 PCM, 40% reserved categories)',
    ],
    applicationPlatform: 'REAP Rajasthan Centralized Counselling (Code 049) & BKBIET Portal (bkbiet.ac.in)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://bkbiet.ac.in/programmes/',
    courses: [],
    instructionNote: {
      text: 'BKBIET (REAP Code 049) delivers seven four-year B.Tech. streams and two M.Tech. streams across computing, artificial intelligence, electrical, and electronics/VLSI engineering.',
      sourceUrl: 'https://bkbiet.ac.in/programmes/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Computer Science & Engineering, Artificial Intelligence, Data Science & Information Technology (B.Tech. & M.Tech. CSE)',
        specialization: 'computing',
        sourceUrl: 'https://bkbiet.ac.in/programmes/',
        readOn: '2026-12-15',
      },
      {
        name: 'Electrical Engineering & Electronics and Communication Engineering (incl. B.Tech. & M.Tech. VLSI Design & Technology)',
        specialization: 'engineering',
        sourceUrl: 'https://bkbiet.ac.in/programmes/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'B.Tech. Year 1 admissions for 2026–27 run via REAP-2026 centralized counselling (conducted by CEG Jaipur for DTE Rajasthan; REAP Code 049) allocating 70% Rajasthan domicile seats, 15% Out-of-Rajasthan seats, and 15% Management Quota seats; priority order is JEE Main 2026 rank (minimum 20 percentile required for Priority 1), followed by Class 12 percentile and state-approved engineering diploma percentage, with 45% minimum Class 12 marks (40% reserved categories) in Physics, Mathematics, and a prescribed third subject.',
        sourceUrl: 'https://bkbiet.ac.in/admissionprocedureprograms/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'BKBIET Pilani — B.Tech. & M.Tech. Programmes',
        url: 'https://bkbiet.ac.in/programmes/',
        readOn: '2026-12-15',
      },
      {
        label: 'BKBIET Pilani — Admission Procedure, REAP-2026 & Eligibility Criteria',
        url: 'https://bkbiet.ac.in/admissionprocedureprograms/',
        readOn: '2026-12-15',
      },
      {
        label: 'BKBIET Pilani — Academic Departments',
        url: 'https://bkbiet.ac.in/departments/',
        readOn: '2026-12-15',
      },
      {
        label: 'BKBIET Pilani — Admission FAQs & Alumni Overview',
        url: 'https://bkbiet.ac.in/faqs-on-admissions-at-bkbiet/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'shridhar-university-pilani',
    slug: 'shridhar-university-pilani',
    nameEn: 'Shridhar University, Pilani',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Rajasthan',
    city: 'Pilani',
    established: 2010,
    admissionExams: [
      'Shridhar University Direct Eligibility Admissions (Class 12 PCM/PCB for B.Tech./B.Sc./B.A.-LL.B./BBA; Graduation for MBA/LL.B./M.Sc./M.Tech.; Master’s 55% for Ph.D.)',
    ],
    applicationPlatform: 'Shridhar University Admissions Portal (shridharuniversity.ac.in)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.shridharuniversity.ac.in/history',
    courses: [],
    instructionNote: {
      text: 'Established by the Government of Rajasthan via Gazette dated 3 April 2010 and notified by UGC under Section 2(f) of the UGC Act, 1956 (31 May 2010) with Bar Council of India approval for Law courses, Shridhar University occupies a 60-acre campus on Pilani–Chirawa Road, Pilani (PIN 333031) across 11 schools.',
      sourceUrl: 'https://www.shridharuniversity.ac.in/history',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'School of Engineering & Technology (Diploma, B.Tech., B.Tech. CSE, M.Tech., Integrated B.Tech.+M.Tech. & BCA)',
        specialization: 'engineering',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-engineering-and-technology',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Basic and Applied Sciences (B.Sc., Integrated B.Sc.+M.Sc., M.Sc. Microbiology/Biotechnology/Biochemistry/Embryology & Ph.D.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Legal Studies and Governance (5-Year B.A.+LL.B., 3-Year LL.B. & 2-Year LL.M.)',
        specialization: 'law',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-legal-studies-and-governance',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Business Studies and International Trade (BBA, MBA, Integrated BBA+MBA, B.Com. & M.Com.)',
        specialization: 'business',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-business-studies-and-internation-trade',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Agriculture and Veterinary Science',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-agriculture-and-veterinary-science',
        readOn: '2026-12-15',
      },
      {
        name: 'School of Humanities, Social Sciences, Arts and Fine Arts (B.A. & M.A.)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-hunamities-social-sciences-arts-and-fine-arts',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'For the 2026–27 admission cycle, the School of Engineering & Technology publishes direct eligibility and per-annum tuition schedules across Diploma, B.Tech. (INR 81,200/yr; B.Tech. CSE INR 101,200/yr), BCA (INR 61,200/yr), Integrated B.Tech.+M.Tech., and M.Tech. (INR 81,200/yr) tracks.',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-engineering-and-technology',
        readOn: '2026-12-15',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'For the 2026–27 admission cycle, the School of Basic & Applied Sciences publishes B.Sc. (INR 25,200/yr), M.Sc. Microbiology/Biotechnology/Biochemistry (INR 55,000/yr), M.Sc. Embryology (INR 290,000/yr), and Ph.D. tracks (requiring a Master’s degree with 55% marks).',
        sourceUrl: 'https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Shridhar University, Pilani — History, UGC 2(f) & BCI Approvals',
        url: 'https://www.shridharuniversity.ac.in/history',
        readOn: '2026-12-15',
      },
      {
        label: 'Shridhar University — School of Engineering & Technology Programmes & 2026–27 Fees',
        url: 'https://www.shridharuniversity.ac.in/school-of-engineering-and-technology',
        readOn: '2026-12-15',
      },
      {
        label: 'Shridhar University — School of Basic & Applied Sciences Programmes & 2026–27 Fees',
        url: 'https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science',
        readOn: '2026-12-15',
      },
      {
        label: 'Shridhar University — School of Legal Studies & Governance (Law)',
        url: 'https://www.shridharuniversity.ac.in/school-of-legal-studies-and-governance',
        readOn: '2026-12-15',
      },
      {
        label: 'Shridhar University — School of Business Studies & International Trade',
        url: 'https://www.shridharuniversity.ac.in/school-of-business-studies-and-internation-trade',
        readOn: '2026-12-15',
      },
      {
        label: 'Shridhar University — School of Agriculture and Veterinary Science',
        url: 'https://www.shridharuniversity.ac.in/school-of-agriculture-and-veterinary-science',
        readOn: '2026-12-15',
      },
      {
        label: 'Shridhar University — School of Humanities, Social Sciences & Arts',
        url: 'https://www.shridharuniversity.ac.in/school-of-hunamities-social-sciences-arts-and-fine-arts',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  // ───────────── India — Raebareli, Uttar Pradesh (unlocks UP's next city hub) ─────────────
  makeCollege({
    id: 'nift-raebareli',
    slug: 'nift-raebareli',
    nameEn: 'National Institute of Fashion Technology (NIFT), Raebareli',
    category: 'specialist-school',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Raebareli',
    admissionExams: [
      'NIFTEE (NIFT Entrance Examination conducted by NTA, followed by NIC e-Counselling across NIFT campuses)',
    ],
    applicationPlatform: 'NTA NIFTEE Portal & NIC e-Counselling (nift.ac.in/admissions)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.nift.ac.in/raebareli/courses',
    courses: [],
    instructionNote: {
      text: 'NIFT Raebareli delivers four-year Bachelor of Design (B.Des.) programmes across Accessory Design, Fashion Communication, Fashion Design, and Leather Design alongside the four-year Bachelor of Fashion Technology (B.F.Tech.) in Apparel Production.',
      sourceUrl: 'https://www.nift.ac.in/raebareli/ug-programmes',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Bachelor of Design (B.Des.) — Accessory Design, Fashion Communication, Fashion Design & Leather Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.nift.ac.in/raebareli/ug-programmes',
        readOn: '2026-12-15',
      },
      {
        name: 'Bachelor of Fashion Technology (B.F.Tech.) — Apparel Production',
        specialization: 'engineering',
        sourceUrl: 'https://www.nift.ac.in/raebareli/ug-programmes',
        readOn: '2026-12-15',
      },
      {
        name: 'Master of Fashion Management (M.F.M.)',
        specialization: 'business',
        sourceUrl: 'https://www.nift.ac.in/raebareli/pg-programmes',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'All NIFT undergraduate (B.Des., B.F.Tech.), postgraduate (M.F.M.), and doctoral admissions across NIFT’s 20 campuses — including Raebareli — are conducted centrally through the NIFT Entrance Examination (NIFTEE) administered by the National Testing Agency (NTA), followed by online e-Counselling conducted by NIC.',
        sourceUrl: 'https://www.nift.ac.in/admissions',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'NIFT Raebareli — Courses Offered',
        url: 'https://www.nift.ac.in/raebareli/courses',
        readOn: '2026-12-15',
      },
      {
        label: 'NIFT Raebareli — Undergraduate Programmes (B.Des. & B.F.Tech.)',
        url: 'https://www.nift.ac.in/raebareli/ug-programmes',
        readOn: '2026-12-15',
      },
      {
        label: 'NIFT Raebareli — Postgraduate Programmes (Master of Fashion Management)',
        url: 'https://www.nift.ac.in/raebareli/pg-programmes',
        readOn: '2026-12-15',
      },
      {
        label: 'NIFT — Centralized NIFTEE (NTA) & NIC e-Counselling Admissions',
        url: 'https://www.nift.ac.in/admissions',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),

  makeCollege({
    id: 'feroze-gandhi-college-raebareli',
    slug: 'feroze-gandhi-college-raebareli',
    nameEn: 'Feroze Gandhi College, Raebareli',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Raebareli',
    established: 1960,
    admissionExams: [
      'Feroze Gandhi College Merit-Based Online Admissions (University of Lucknow LURN Registration & NEP 2020 4-Year UG Structure)',
    ],
    applicationPlatform: 'Feroze Gandhi College Online Admissions Portal (fgc.edu.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://fgc.edu.in/about/',
    courses: [],
    instructionNote: {
      text: 'Established in 1960 near District Collectorate, Kutchery Road, Rae Bareli (PIN 229001, Uttar Pradesh; AISHE Code C-12613; ISO 9001:2015 & ISO 14001:2015 certified), Feroze Gandhi College is a U.P. Government-aided postgraduate college associated with the University of Lucknow with nearly 4,250 students across 4 faculties and 16 departments.',
      sourceUrl: 'https://fgc.edu.in/about/',
      readOn: '2026-12-15',
    },
    organisation: [
      {
        name: 'Faculty of Arts (B.A., M.A. & Ph.D. across Economics, Political Science, Sociology, Psychology, Hindi, English, Sanskrit, Defence Studies, Physical Education & Mathematics)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://fgc.edu.in/academic-programmes-offerred/',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Science (B.Sc. Maths & Biology Groups, M.Sc. & Ph.D. in Physics, Chemistry, Mathematics, Zoology & Botany)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://fgc.edu.in/academic-programmes-offerred/',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Commerce (B.Com., M.Com. & Ph.D.)',
        specialization: 'business',
        sourceUrl: 'https://fgc.edu.in/academic-programmes-offerred/',
        readOn: '2026-12-15',
      },
      {
        name: 'Faculty of Education (B.Ed.)',
        specialization: 'education',
        sourceUrl: 'https://fgc.edu.in/academic-programmes-offerred/',
        readOn: '2026-12-15',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Undergraduate degrees follow the four-year, 192-credit NEP 2020 framework across eight 24-credit semesters (76 Major-1, 48 Major-2, 16 Minor, and 52 Co-curricular/Vocational/Research credits), awarding Year 1 Certificate, Year 2 Diploma, Year 3 Degree, and Year 4 Research milestones, alongside University of Lucknow LURN online admissions.',
        sourceUrl: 'https://fgc.edu.in/overall-structure-of-the-ug-programme/',
        readOn: '2026-12-15',
      },
    ],
    sources: [
      {
        label: 'Feroze Gandhi College, Raebareli — About the College (Founded 1960, AISHE C-12613)',
        url: 'https://fgc.edu.in/about/',
        readOn: '2026-12-15',
      },
      {
        label: 'Feroze Gandhi College — Academic Programmes Offered (UG, PG, B.Ed. & Ph.D.)',
        url: 'https://fgc.edu.in/academic-programmes-offerred/',
        readOn: '2026-12-15',
      },
      {
        label: 'Feroze Gandhi College — Overall NEP 2020 192-Credit UG Programme Structure',
        url: 'https://fgc.edu.in/overall-structure-of-the-ug-programme/',
        readOn: '2026-12-15',
      },
      {
        label: 'Feroze Gandhi College — Teaching Faculties & 16 Departments',
        url: 'https://fgc.edu.in/teaching-faculties-departments/',
        readOn: '2026-12-15',
      },
    ],
    lastVerified: '2026-12-15',
  }),
];
