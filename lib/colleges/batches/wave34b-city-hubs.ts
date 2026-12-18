import type { College } from '@/lib/colleges';
import type { CollegeCategory } from '@/lib/college-taxonomy';
import { collegeIdentityLine, legacyTypeFor } from '@/lib/college-taxonomy';

type Wave34BCollegeInput = Omit<College, 'type' | 'descriptionEn' | 'sources'> & {
  category: CollegeCategory;
  sources?: Array<{ label: string; url: string; readOn?: string }>;
};

function makeCollege(input: Wave34BCollegeInput): College {
  return {
    ...input,
    lastVerified: '2026-12-16',
    sources: input.sources?.map((s) => ({ ...s, readOn: s.readOn ?? '2026-12-16' })),
    type: legacyTypeFor(input),
    descriptionEn: collegeIdentityLine(input),
  };
}

/**
 * Wave 34B — Peer-Destination Regional City-Hub Unlockers Crossing 1,300+ Colleges
 * (17 categorized secular College profiles — zero religious content per Rule C — 1,287 -> 1,304 colleges,
 * unlocking 6 brand-new regional city directories [459 -> 465 published place pages]):
 *
 *   - USA (6 -> unlocks Denver, Colorado [Colorado's 1st city hub] & Richmond, Virginia [Virginia's 1st city hub]):
 *       1. University of Colorado Denver (CU Denver)
 *       2. Metropolitan State University of Denver (MSU Denver)
 *       3. University of Denver (DU)
 *       4. Virginia Commonwealth University (VCU)
 *       5. University of Richmond
 *       6. Reynolds Community College
 *   - Europe (3 -> unlocks Hamburg, Germany [Germany's 6th city hub]):
 *       7. University of Hamburg (Universität Hamburg)
 *       8. Hamburg University of Technology (TUHH)
 *       9. Hamburg University of Applied Sciences (HAW Hamburg)
 *   - East & Southeast Asia (3 -> unlocks Yokohama, Japan [Japan's 11th city hub]):
 *      10. Yokohama National University (YNU)
 *      11. Yokohama City University (YCU)
 *      12. Kanagawa University
 *   - India (5 -> unlocks Noida, Uttar Pradesh [UP's 8th city hub] & Kashipur, Uttarakhand [Uttarakhand's 5th city hub]):
 *      13. Jaypee Institute of Information Technology (JIIT), Noida
 *      14. Amity University Uttar Pradesh, Noida
 *      15. Footwear Design and Development Institute (FDDI), Noida
 *      16. Radhey Hari Government Postgraduate College, Kashipur
 *      17. Government Polytechnic, Kashipur
 *
 * Every fact, academic unit, instruction note, admission pathway, and URL was verified verbatim
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16.
 */
export const WAVE34B_CITY_HUBS_BATCH: College[] = [
  // ───────────── USA — Denver, Colorado (unlocks Colorado's 1st city hub) ─────────────
  makeCollege({
    id: 'university-of-colorado-denver',
    slug: 'university-of-colorado-denver',
    nameEn: 'University of Colorado Denver',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Colorado',
    city: 'Denver',
    established: 1973,
    admissionExams: ['SAT', 'ACT'],
    applicationPlatform: 'CU Denver Admissions Portal (cudenver.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.cudenver.edu/about-cu-denver',
    courses: [],
    instructionNote: {
      text: 'Located in downtown Denver (1201 Larimer Street), the University of Colorado Denver (CU Denver) is a public urban research university accredited by the Higher Learning Commission across seven schools and colleges, enrolling 13,000 students across 41 bachelor’s, 59 master’s, and 14 doctoral degrees.',
      sourceUrl: 'https://www.cudenver.edu/about-cu-denver/who-we-are',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Architecture and Planning',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.cudenver.edu/about-cu-denver',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Arts & Media',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cudenver.edu/about-cu-denver',
        readOn: '2026-12-16',
      },
      {
        name: 'Business School',
        specialization: 'business',
        sourceUrl: 'https://www.cudenver.edu/about-cu-denver',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Engineering, Design and Computing',
        specialization: 'engineering',
        sourceUrl: 'https://www.cudenver.edu/about-cu-denver',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Liberal Arts and Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.cudenver.edu/about-cu-denver',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Education & Human Development',
        specialization: 'education',
        sourceUrl: 'https://www.cudenver.edu/about-cu-denver',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Public Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.cudenver.edu/about-cu-denver',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'CU Denver publishes undergraduate application deadlines of January 1, 2027 (Spring 2027), May 1, 2027 (Summer 2027), and July 15, 2027 (Fall 2027), alongside first-year, transfer, and online pathways (published profile averages: 3.5 GPA, 23.2 ACT Composite, 554 SAT Math, 559 SAT Verbal).',
        sourceUrl: 'https://www.cudenver.edu/admissions',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Graduate and international applicants apply via dedicated CU Denver admissions categories alongside transfer, online, and non-degree pathways; confirm active checklists, deadlines, and visa requirements with Admissions (admissions@ucdenver.edu).',
        sourceUrl: 'https://www.cudenver.edu/admissions',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'CU Denver — About CU Denver & Seven Schools and Colleges', url: 'https://www.cudenver.edu/about-cu-denver' },
      { label: 'CU Denver — Who We Are & HLC Accreditation', url: 'https://www.cudenver.edu/about-cu-denver/who-we-are' },
      { label: 'CU Denver — History (1912 Extension & 1973 Independent Establishment)', url: 'https://www.cudenver.edu/about-cu-denver/who-we-are/our-history' },
      { label: 'CU Denver — Academics & R1 Research Overview', url: 'https://www.cudenver.edu/academics' },
      { label: 'CU Denver — Admissions & 2027 Undergraduate Deadlines', url: 'https://www.cudenver.edu/admissions' },
    ],
  }),

  makeCollege({
    id: 'metropolitan-state-university-of-denver',
    slug: 'metropolitan-state-university-of-denver',
    nameEn: 'Metropolitan State University of Denver',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'Colorado',
    city: 'Denver',
    admissionExams: [
      'GED',
      'Roadrunner Application & Common Application (2.0+ unweighted HS GPA guaranteed admission)',
    ],
    applicationPlatform: 'MSU Denver Roadrunner Application & Common Application',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.msudenver.edu/about/',
    courses: [],
    instructionNote: {
      text: 'Metropolitan State University of Denver (MSU Denver) offers 195 majors and minors, 42 certificate programmes, 40+ PreK–12 licensure options, and 10+ graduate programmes organised across six major academic colleges and schools in Denver.',
      sourceUrl: 'https://www.msudenver.edu/academics/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Aerospace, Computing, Engineering, and Design',
        specialization: 'engineering',
        sourceUrl: 'https://www.msudenver.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.msudenver.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Letters, Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.msudenver.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Health and Human Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.msudenver.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.msudenver.edu/academics/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Hospitality',
        specialization: 'business',
        sourceUrl: 'https://www.msudenver.edu/academics/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Domestic first-time applicants apply free via the Roadrunner Application or Common Application; guaranteed admission covers candidates with a 2.0+ unweighted high school GPA or learners age 20+ holding a high school diploma or GED score of 145+ on all four sections (Spring 2027 final and Summer/Fall 2027 priority deadlines: January 5, 2027).',
        sourceUrl: 'https://www.msudenver.edu/admissions/student-types/first-time-college-student/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Undergraduate international applicants submit the Roadrunner Application or Common Application with a USD 50 application fee plus official secondary transcripts and certified literal English translations where non-English (first-time deadlines: November 1, 2026 Spring 2027; April 1, 2027 Summer 2027; June 15, 2027 Fall 2027).',
        sourceUrl: 'https://www.msudenver.edu/admissions/student-types/international-student/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'MSU Denver — About MSU Denver', url: 'https://www.msudenver.edu/about/' },
      { label: 'MSU Denver — Higher Learning Commission Accreditation', url: 'https://www.msudenver.edu/accreditation/' },
      { label: 'MSU Denver — Academics & Six Colleges and Schools', url: 'https://www.msudenver.edu/academics/' },
      { label: 'MSU Denver — First-Time College Student Admissions & 2027 Deadlines', url: 'https://www.msudenver.edu/admissions/student-types/first-time-college-student/' },
      { label: 'MSU Denver — Undergraduate International Admissions', url: 'https://www.msudenver.edu/admissions/student-types/international-student/' },
      { label: 'MSU Denver — Office of Graduate Studies', url: 'https://www.msudenver.edu/graduate-studies/' },
    ],
  }),

  makeCollege({
    id: 'university-of-denver',
    slug: 'university-of-denver',
    nameEn: 'University of Denver',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Colorado',
    city: 'Denver',
    established: 1864,
    admissionExams: ['SAT', 'ACT'],
    applicationPlatform: 'Common Application (Undergraduate) & University of Denver Graduate Portal',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.du.edu/about/overview',
    courses: [],
    instructionNote: {
      text: 'The University of Denver is a private university in Denver, Colorado, recognised with Very High Research (R1) classification by the Carnegie Classification of Institutions of Higher Education, combining undergraduate and graduate mentorship with its 4D Experience.',
      sourceUrl: 'https://www.du.edu/about/overview',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Arts, Humanities & Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Natural Sciences & Mathematics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'Daniel Felix Ritchie School of Engineering & Computer Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'Daniels College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'Josef Korbel School of Global and Public Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'Morgridge College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'Sturm College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Professional Psychology & Graduate School of Social Work',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.du.edu/academics/schools-colleges',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply via the Common Application with transcripts and an essay (ACT/SAT scores and additional recommendations optional), choosing November 1 (Early Decision I / Early Action) or January 15 (Early Decision II / Regular Decision); transfer files are reviewed rolling.',
        sourceUrl: 'https://www.du.edu/admission-aid/undergraduate/how-to-apply',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Graduate applicants apply online through DU’s graduate portal with a regionally accredited baccalaureate degree (or international equivalent) and minimum 2.5 undergraduate GPA (or 3.0 graduate GPA), plus programme-specific items and English translations of transcripts for international records.',
        sourceUrl: 'https://www.du.edu/admission-aid/graduate',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University of Denver — About DU & Carnegie R1 Overview', url: 'https://www.du.edu/about/overview' },
      { label: 'University of Denver — History & Traditions (1864 Charter)', url: 'https://www.du.edu/about/history-traditions' },
      { label: 'University of Denver — HLC Accreditation (Open Pathway Since 1914)', url: 'https://www.du.edu/about/our-leadership/office-provost/accreditation' },
      { label: 'University of Denver — Schools & Colleges', url: 'https://www.du.edu/academics/schools-colleges' },
      { label: 'University of Denver — Undergraduate How to Apply & Deadlines', url: 'https://www.du.edu/admission-aid/undergraduate/how-to-apply' },
      { label: 'University of Denver — Graduate Admission Requirements', url: 'https://www.du.edu/admission-aid/graduate' },
    ],
  }),

  // ───────────── USA — Richmond, Virginia (unlocks Virginia's 1st city hub) ─────────────
  makeCollege({
    id: 'virginia-commonwealth-university',
    slug: 'virginia-commonwealth-university',
    nameEn: 'Virginia Commonwealth University',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Virginia',
    city: 'Richmond',
    admissionExams: [
      'Common Application (3.5+ GPA Guaranteed University Admission; optional test scores)',
    ],
    applicationPlatform: 'Common Application (Undergraduate) & VCU Graduate Portal',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.vcu.edu/about-vcu/',
    courses: [],
    instructionNote: {
      text: 'Located in Richmond, Virginia, Virginia Commonwealth University (VCU) is a public urban research university and the only Virginia school offering degrees across dentistry, health professions, medicine, nursing, pharmacy, and public health.',
      sourceUrl: 'https://www.vcu.edu/about-vcu/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.vcu.edu/programs/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Humanities and Sciences & School of Life Sciences and Sustainability',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.vcu.edu/programs/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of the Arts & Richard T. Robertson School of Communication',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.vcu.edu/programs/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.vcu.edu/programs/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'Schools of Medicine, Dentistry, Nursing, Pharmacy, Public Health & College of Health Professions',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.vcu.edu/programs/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.vcu.edu/programs/colleges-and-schools/',
        readOn: '2026-12-16',
      },
      {
        name: 'L. Douglas Wilder School of Government and Public Affairs & School of Social Work',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.vcu.edu/programs/colleges-and-schools/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year applicants apply via the Common Application for one undergraduate degree per term, with a November 1 Fall scholarship / Spring deadline and January 15 Fall regular decision & Guaranteed University Admission deadline (automatic acceptance for 3.5+ GPA applicants; optional test scores).',
        sourceUrl: 'https://admissions.vcu.edu/apply-to-vcu/undergraduate/first-year/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'VCU enrols 29,275 students (21,711 undergraduates, 6,124 graduates, 1,437 first professionals, and 1,018 international students from 98 countries), publishing 2026–27 undergraduate tuition and fees at 30 credit hours of USD 17,963 for Virginia residents and USD 41,127 for nonresidents (excluding major-specific program fees).',
        sourceUrl: 'https://www.vcu.edu/about-vcu/facts-and-rankings/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'VCU — About Virginia Commonwealth University', url: 'https://www.vcu.edu/about-vcu/' },
      { label: 'VCU — Facts & 2026–27 Tuition Schedule', url: 'https://www.vcu.edu/about-vcu/facts-and-rankings/' },
      { label: 'VCU — Colleges and Schools Directory', url: 'https://www.vcu.edu/programs/colleges-and-schools/' },
      { label: 'VCU Admissions — First-Year Application & Deadlines', url: 'https://admissions.vcu.edu/apply-to-vcu/undergraduate/first-year/' },
      { label: 'VCU Admissions — Tuition & Fees Footnotes', url: 'https://admissions.vcu.edu/cost-aid/tuition-fees/' },
    ],
  }),

  makeCollege({
    id: 'university-of-richmond',
    slug: 'university-of-richmond',
    nameEn: 'University of Richmond',
    category: 'liberal-arts-college',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Virginia',
    city: 'Richmond',
    established: 1830,
    admissionExams: ['SAT', 'ACT'],
    applicationPlatform: 'Common Application & Coalition Application',
    programLevels: ['associate', 'bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.richmond.edu/about/',
    courses: [],
    instructionNote: {
      text: 'The University of Richmond is accredited by the Southern Association of Colleges and Schools Commission on Colleges (SACSCOC) to award associate, baccalaureate, master’s, and doctoral degrees, alongside AACSB business accreditation and ABA law approval.',
      sourceUrl: 'https://www.richmond.edu/about/accreditation.html',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'School of Arts & Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.richmond.edu/about/',
        readOn: '2026-12-16',
      },
      {
        name: 'Robins School of Business (AACSB Accredited)',
        specialization: 'business',
        sourceUrl: 'https://www.richmond.edu/about/accreditation.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Jepson School of Leadership Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.richmond.edu/about/',
        readOn: '2026-12-16',
      },
      {
        name: 'University of Richmond School of Law (ABA Accredited)',
        specialization: 'law',
        sourceUrl: 'https://www.richmond.edu/about/accreditation.html',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Professional & Continuing Studies',
        specialization: 'education',
        sourceUrl: 'https://www.richmond.edu/about/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'First-year candidates apply via the Common Application or Coalition Application under Early Decision I (November 1), Early Action (November 1), Richmond Scholars consideration (December 1), Early Decision II (January 1), or Regular Decision (January 1); transfer deadlines are November 1 (Spring) and March 1 (Fall).',
        sourceUrl: 'https://admission.richmond.edu/process/index.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Undergraduate admission is test-optional for SAT and ACT scores for 2027 applicants (ACT science not required; superscoring applies), while international applicants may also report International Baccalaureate, Gaokao, A-Levels, and Cambridge exam credentials for potential credit or exemptions.',
        sourceUrl: 'https://admission.richmond.edu/process/materials/test-optional.html',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University of Richmond — About & Five Schools', url: 'https://www.richmond.edu/about/' },
      { label: 'University of Richmond — SACSCOC, AACSB & ABA Accreditation', url: 'https://www.richmond.edu/about/accreditation.html' },
      { label: 'University of Richmond — Institutional Facts & Richmond Guarantee', url: 'https://www.richmond.edu/about/facts.html' },
      { label: 'University of Richmond — How to Apply & Deadlines', url: 'https://admission.richmond.edu/process/index.html' },
      { label: 'University of Richmond — Minimum Admission Requirements', url: 'https://admission.richmond.edu/process/materials/requirements.html' },
      { label: 'University of Richmond — Testing Requirements (2027 Applicants)', url: 'https://admission.richmond.edu/process/materials/test-optional.html' },
    ],
  }),

  makeCollege({
    id: 'reynolds-community-college',
    slug: 'reynolds-community-college',
    nameEn: 'Reynolds Community College',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Virginia',
    city: 'Richmond',
    established: 1972,
    admissionExams: ['Virginia Community College System (VCCS) Online Application'],
    applicationPlatform: 'VCCS / Reynolds Online Application (reynolds.edu)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.reynolds.edu/who_we_are/about/default.html',
    courses: [],
    instructionNote: {
      text: 'Serving Greater Richmond since 1972 across its Parham Road, Downtown, Kitchens at Reynolds, and Goochland locations, Reynolds Community College offers over 100 transfer degree, career certificate, and workforce programmes with guaranteed admission agreements to more than 50 four-year institutions.',
      sourceUrl: 'https://www.reynolds.edu/who_we_are/about/default.html',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Computer and Information Technology & Science, Math, and Engineering Pathways',
        specialization: 'computing',
        sourceUrl: 'https://www.reynolds.edu/programs/career-pathways.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Healthcare Pathway',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.reynolds.edu/programs/career-pathways.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Business and Hospitality & Logistics and Transportation Pathways',
        specialization: 'business',
        sourceUrl: 'https://www.reynolds.edu/programs/career-pathways.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Arts and Communication & College and University Transfer Pathways',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.reynolds.edu/programs/career-pathways.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Education & Public Service and Safety Pathways',
        specialization: 'education',
        sourceUrl: 'https://www.reynolds.edu/programs/career-pathways.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Advanced Manufacturing and Skilled Trades & Agriculture Pathways',
        specialization: 'engineering',
        sourceUrl: 'https://www.reynolds.edu/programs/career-pathways.html',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'For the 2026–27 federal aid year (effective Fall 2026), Reynolds publishes Virginia in-state tuition and fees of USD 187.60 per semester credit hour (USD 179.10 tuition + USD 8.50 fees) and out-of-state rates of USD 433.20 per credit hour (USD 396.20 tuition + USD 37.00 fees), plus select CTE per-credit course fees.',
        sourceUrl: 'https://www.reynolds.edu/pay_for_college/tuition.html',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Reynolds Community College — About Reynolds & Campuses', url: 'https://www.reynolds.edu/who_we_are/about/default.html' },
      { label: 'Reynolds Community College — VCCS History (1972)', url: 'https://www.reynolds.edu/who_we_are/about/history.html' },
      { label: 'Reynolds Community College — Career Pathways', url: 'https://www.reynolds.edu/programs/career-pathways.html' },
      { label: 'Reynolds Community College — Program Finder (Associate & Certificates)', url: 'https://www.reynolds.edu/programs/program-finder.html' },
      { label: 'Reynolds Community College — 2026–27 Tuition & Fees', url: 'https://www.reynolds.edu/pay_for_college/tuition.html' },
    ],
  }),

  // ───────────── Europe — Hamburg, Germany (unlocks Germany's 6th city hub) ─────────────
  makeCollege({
    id: 'university-of-hamburg',
    slug: 'university-of-hamburg',
    nameEn: 'University of Hamburg',
    category: 'public-research-university',
    region: 'europe',
    country: 'germany',
    city: 'Hamburg',
    admissionExams: [
      'University of Hamburg Online Campus Center Application (Abitur or recognised international entrance qualification)',
    ],
    applicationPlatform: 'Universität Hamburg Campus Center Online Application Portal',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.uni-hamburg.de/en/uhh/profil.html',
    courses: [],
    instructionNote: {
      text: 'One of Germany’s 11 Universities of Excellence (with 4 federal and state research clusters), the University of Hamburg enrols 43,134 students across 8 faculties and 187 degree programmes, supported by 720 professors and 899 doctoral studies.',
      sourceUrl: 'https://www.uni-hamburg.de/en/uhh/profil/fakten.html',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Law (JUR)',
        specialization: 'law',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Economics and Social Sciences (WISO)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Medicine (MED)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Education (EW)',
        specialization: 'education',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Humanities (GW)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Mathematics, Informatics and Natural Sciences (MIN)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Business (Hamburg Business School — BWL) & Faculty of Psychology and Human Movement Science (PB)',
        specialization: 'business',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Bachelor’s and Staatsexamen applications are submitted fully online through Universität Hamburg’s Campus Center with no paper documents mailed (Summer Semester 2027 application window: 1 December 2026 – 15 January 2027); upload documents only when requested by the portal.',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/bewerbung.html',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Prospective students holding secondary or university credentials obtained outside Germany apply under Universität Hamburg’s dedicated International Prospective Students routes for Bachelor’s/Staatsexamen, Master’s, exchange / Free Mover, or doctoral studies.',
        sourceUrl: 'https://www.uni-hamburg.de/en/campuscenter/bewerbung/international.html',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'University of Hamburg — University Profile & Excellence Strategy', url: 'https://www.uni-hamburg.de/en/uhh/profil.html' },
      { label: 'University of Hamburg — Facts and Figures (8 Faculties, 187 Programmes)', url: 'https://www.uni-hamburg.de/en/uhh/profil/fakten.html' },
      { label: 'University of Hamburg — Degree Programs & Eight Faculties Guide', url: 'https://www.uni-hamburg.de/en/campuscenter/studienangebot.html' },
      { label: 'University of Hamburg — Campus Center Applying & Summer 2027 Window', url: 'https://www.uni-hamburg.de/en/campuscenter/bewerbung.html' },
      { label: 'University of Hamburg — International Prospective Students', url: 'https://www.uni-hamburg.de/en/campuscenter/bewerbung/international.html' },
    ],
  }),

  makeCollege({
    id: 'hamburg-university-of-technology',
    slug: 'hamburg-university-of-technology',
    nameEn: 'Hamburg University of Technology (TUHH)',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'germany',
    city: 'Hamburg',
    admissionExams: [
      'TUHH Online Application Portal & Mandatory Pre-Check (International English-Language Master’s)',
    ],
    applicationPlatform: 'TUHH Online Application Portal (tuhh.de)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.tuhh.de/tuhh/en/tu-hamburg/profile',
    courses: [],
    instructionNote: {
      text: 'Located at Am Schwarzenberg-Campus 1 in Hamburg (21073), Hamburg University of Technology (TUHH) offers a German-language Orientation Program, Bachelor’s programmes, Master’s programmes, dual@tuhh, and English-language International Study Programs.',
      sourceUrl: 'https://www.tuhh.de/tuhh/en/studying/before-studying/degree-courses',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Naval Architecture and Ocean Engineering & Engineering Master’s Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://www.tuhh.de/tuhh/en/studying/before-studying/application',
        readOn: '2026-12-16',
      },
      {
        name: 'Electrical Engineering and Information Technology, Informatik-Ingenieurwesen & Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.tuhh.de/tuhh/en/studying/before-studying/application',
        readOn: '2026-12-16',
      },
      {
        name: 'International Industrial Engineering and Management & Technology Management (Double Degree Master/MBA)',
        specialization: 'business',
        sourceUrl: 'https://www.tuhh.de/tuhh/en/studying/before-studying/application',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'For Summer Semester entry, TUHH opens applications from 1 December 2026 through 15 January 2027 across German-taught Master’s and select English Master’s (Electrical Engineering & IT, Informatik-Ingenieurwesen, Computer Science, Naval Architecture & Ocean Engineering).',
        sourceUrl: 'https://www.tuhh.de/tuhh/en/studying/before-studying/application',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'All international English-language Master’s programmes for the upcoming Winter Semester open 1 December 2026 through 1 March 2027 (including the required online pre-check within the same window), while International Industrial Engineering and Management admits for the Winter Semester only.',
        sourceUrl: 'https://www.tuhh.de/tuhh/en/studying/before-studying/application',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'TUHH — University Profile & Guiding Principles', url: 'https://www.tuhh.de/tuhh/en/tu-hamburg/profile' },
      { label: 'TUHH — Application Portal & 2026–2027 Master’s Deadlines', url: 'https://www.tuhh.de/tuhh/en/studying/before-studying/application' },
      { label: 'TUHH — Degree Courses Overview (Bachelor, Master, dual@tuhh, International)', url: 'https://www.tuhh.de/tuhh/en/studying/before-studying/degree-courses' },
      { label: 'TUHH — Doctoral Degrees and Habilitation', url: 'https://www.tuhh.de/tuhh/en/studying/after-graduation/doctoral-degrees' },
    ],
  }),

  makeCollege({
    id: 'haw-hamburg',
    slug: 'haw-hamburg',
    nameEn: 'Hamburg University of Applied Sciences (HAW Hamburg)',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Hamburg',
    admissionExams: [
      'myHAW Online Portal & uni-assist Qualification Evaluation (International Applicants)',
    ],
    applicationPlatform: 'myHAW Portal (Domestic) & uni-assist (International)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.haw-hamburg.de/en/university/about-us/',
    courses: [],
    instructionNote: {
      text: 'Enrolling 16,675 students (including 3,098 international students and 177 doctoral students in Winter Semester 2025/2026), Hamburg University of Applied Sciences (HAW Hamburg) offers 39 Bachelor’s courses (plus 3 joint Shanghai Bachelor’s courses) and 37 Master’s courses.',
      sourceUrl: 'https://www.haw-hamburg.de/en/university/about-us/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Applied Sciences, Engineering, Aviation, Automotive & Sustainable Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/',
        readOn: '2026-12-16',
      },
      {
        name: 'Computer Science, Digital Society & Electrical Engineering, Media and IT',
        specialization: 'computing',
        sourceUrl: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/',
        readOn: '2026-12-16',
      },
      {
        name: 'Design, Communication Design, Illustration & Fashion/Costume Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/',
        readOn: '2026-12-16',
      },
      {
        name: 'Health & Life Sciences (Biotechnology, Biomedical Engineering, Health Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/',
        readOn: '2026-12-16',
      },
      {
        name: 'Management, Governance, International Business & Media',
        specialization: 'business',
        sourceUrl: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/',
        readOn: '2026-12-16',
      },
      {
        name: 'Social Work and Childhood Education',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants must have foreign secondary or university qualifications evaluated by uni-assist (allow up to 8 weeks before the programme deadline; Studienkolleg available where needed); no entrance exams apply except select Design and Electrical Engineering/Media/IT courses.',
        sourceUrl: 'https://www.haw-hamburg.de/en/international/international-students/applying-to-haw-hamburg/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Most HAW Hamburg degree courses charge no tuition fees — students instead pay a semester contribution published at EUR 400.00 for Winter Semester 2026/27 (covering Studierendenwerk EUR 101.00, AStA EUR 22.10, public-transport semester ticket EUR 226.80, hardship fund EUR 0.10, and EUR 50.00 administrative fee).',
        sourceUrl: 'https://www.haw-hamburg.de/en/study/tuition-fees-living-expenses-and-scholarships/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'HAW Hamburg — About Us & 2025/2026 Facts and Figures', url: 'https://www.haw-hamburg.de/en/university/about-us/' },
      { label: 'HAW Hamburg — Study & myHAW Portal Overview', url: 'https://www.haw-hamburg.de/en/study/' },
      { label: 'HAW Hamburg — Degree Courses A–Z & Study Areas', url: 'https://www.haw-hamburg.de/en/study/degree-courses-a-z/' },
      { label: 'HAW Hamburg — Winter 2026/27 Semester Contribution & Funding', url: 'https://www.haw-hamburg.de/en/study/tuition-fees-living-expenses-and-scholarships/' },
      { label: 'HAW Hamburg — Applying as an International Student (uni-assist)', url: 'https://www.haw-hamburg.de/en/international/international-students/applying-to-haw-hamburg/' },
    ],
  }),

  // ───────────── East & Southeast Asia — Yokohama, Japan (unlocks Japan's 11th city hub) ─────────────
  makeCollege({
    id: 'yokohama-national-university',
    slug: 'yokohama-national-university',
    nameEn: 'Yokohama National University',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Yokohama',
    established: 1949,
    admissionExams: [
      'Yokohama Global Education Program (YGEP-N1) & YOKOHAMA Socrates Program',
      'YNU Graduate School Entrance Examinations',
    ],
    applicationPlatform: 'YNU Admissions & Global Promotion Division (ynu.ac.jp)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.ynu.ac.jp/english/about/',
    courses: [],
    instructionNote: {
      text: 'Established in 1949 under Japan’s National School Establishment Law and incorporated as National University Corporation Yokohama National University in 2004, YNU operates undergraduate colleges and Master’s and Doctoral graduate schools in Yokohama.',
      sourceUrl: 'https://www.ynu.ac.jp/english/about/overview/history/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'College & Graduate School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.ynu.ac.jp/english/education/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Economics, College of Business Administration & Graduate School of International Social Sciences',
        specialization: 'business',
        sourceUrl: 'https://www.ynu.ac.jp/english/education/',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Engineering Science (all courses taught in English)',
        specialization: 'engineering',
        sourceUrl: 'https://global.ynu.ac.jp/en/admissions/allenglish/',
        readOn: '2026-12-16',
      },
      {
        name: 'College of Urban Sciences & Graduate School of Urban Innovation',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ynu.ac.jp/english/education/',
        readOn: '2026-12-16',
      },
      {
        name: 'Graduate School of Environment and Information Sciences',
        specialization: 'computing',
        sourceUrl: 'https://www.ynu.ac.jp/english/education/',
        readOn: '2026-12-16',
      },
      {
        name: 'Interfaculty Graduate School of Innovative and Practical Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ynu.ac.jp/english/education/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduates apply through the Yokohama Global Education Program (YGEP-N1 Standard or Pre-arrival Admission for Japanese-taught study; prior JLPT sitting not required to apply) or the bilingual English/Japanese YOKOHAMA Socrates Program in the College of Urban Sciences.',
        sourceUrl: 'https://global.ynu.ac.jp/en/admissions/college_outline/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'All courses at YNU’s Graduate School of Engineering Science are taught in English, complemented by special English-taught Master’s and Doctoral tracks alongside Japanese-medium graduate schools; application periods and screening vary by programme.',
        sourceUrl: 'https://global.ynu.ac.jp/en/admissions/allenglish/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'YNU — About Yokohama National University', url: 'https://www.ynu.ac.jp/english/about/' },
      { label: 'YNU — University History (1949 Establishment & 2004 Corporation)', url: 'https://www.ynu.ac.jp/english/about/overview/history/' },
      { label: 'YNU — Education, Five Colleges & Six Graduate Schools', url: 'https://www.ynu.ac.jp/english/education/' },
      { label: 'YNU — Admissions and Aid Hub', url: 'https://www.ynu.ac.jp/english/admissions/' },
      { label: 'YNU Global — Undergraduate Admissions (YGEP-N1 & YOKOHAMA Socrates)', url: 'https://global.ynu.ac.jp/en/admissions/college_outline/' },
      { label: 'YNU Global — Graduate Student Admissions & Degrees Conferred', url: 'https://global.ynu.ac.jp/en/admissions/graduate_outline/' },
      { label: 'YNU Global — Degree Programs Offered in English', url: 'https://global.ynu.ac.jp/en/admissions/allenglish/' },
    ],
  }),

  makeCollege({
    id: 'yokohama-city-university',
    slug: 'yokohama-city-university',
    nameEn: 'Yokohama City University',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Yokohama',
    established: 1928,
    admissionExams: [
      'Yokohama City University Undergraduate & Graduate Entrance Examinations',
    ],
    applicationPlatform: 'Yokohama City University Admissions Portal (yokohama-cu.ac.jp)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.yokohama-cu.ac.jp/english/about/index.html',
    courses: [],
    instructionNote: {
      text: 'Tracing its recognized founding institution to the 1928 Yokohama Municipal Yokohama Commercial College (celebrating its centennial in 2028), Yokohama City University (YCU) is a municipal public university at 22-2 Seto, Kanazawa-ku, Yokohama, comprising five faculties, six graduate schools, two affiliated research institutes, and two affiliated hospitals.',
      sourceUrl: 'https://www.yokohama-cu.ac.jp/english/about/index.html',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'School of International Liberal Arts & Graduate School of Urban Social and Cultural Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Economics and Business Administration & Graduate School of International Management',
        specialization: 'business',
        sourceUrl: 'https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Science & Graduate School of Nanobioscience',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'School & Graduate School of Data Science (capacity doubling from 60 to 120 in April 2027)',
        specialization: 'computing',
        sourceUrl: 'https://www.yokohama-cu.ac.jp/english/about/index.html',
        readOn: '2026-12-16',
      },
      {
        name: 'School of Medicine (Medical & Nursing Courses) & Graduate Schools of Medicine and Medical Life Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'YCU publishes separate Undergraduate, Graduate, and Non-Degree admissions routes and states that it admits and enrols students without regard to financial circumstances, with demonstrated-need financial aid available to eligible local and international students.',
        sourceUrl: 'https://www.yokohama-cu.ac.jp/english/admissions/index.html',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'YCU — About Yokohama City University (1928 Founding & 2026–2027 Capacity Expansions)', url: 'https://www.yokohama-cu.ac.jp/english/about/index.html' },
      { label: 'YCU — Academics & Career Support Overview', url: 'https://www.yokohama-cu.ac.jp/english/academics/index.html' },
      { label: 'YCU — Five Undergraduate Schools', url: 'https://www.yokohama-cu.ac.jp/english/academics/Undergraduate/index.html' },
      { label: 'YCU — Six Graduate Schools', url: 'https://www.yokohama-cu.ac.jp/english/academics/graduate/index.html' },
      { label: 'YCU — Admissions & Financial Aid Overview', url: 'https://www.yokohama-cu.ac.jp/english/admissions/index.html' },
    ],
  }),

  makeCollege({
    id: 'kanagawa-university',
    slug: 'kanagawa-university',
    nameEn: 'Kanagawa University',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Yokohama',
    established: 1928,
    admissionExams: [
      'Kanagawa University General, Scholarship Student (Kyuhisei) & Comprehensive/Recommendation Exams',
      'Common Test for University Admissions Utilization & International Student Entrance Exam',
    ],
    applicationPlatform: 'Kanagawa University Admissions Center Online Portal (kanagawa-u.ac.jp)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.kanagawa-u.ac.jp/aboutus/',
    courses: [],
    instructionNote: {
      text: 'Founded in Yokohama in 1928 as Yokohama Gakuin and chartered as Kanagawa University in 1949, Kanagawa University opened its Minato Mirai Campus in 2021 and consolidated all university faculties in the Yokohama area in 2023.',
      sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/timeline/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty & Graduate School of Law (Yokohama Campus)',
        specialization: 'law',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty & Graduate School of Economics & Faculty of Human Sciences (Yokohama Campus)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty & Graduate School of Business Administration (Minato Mirai Campus)',
        specialization: 'business',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/minatomirai/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty & Graduate School of Engineering & Faculty of Architecture (Yokohama Campus)',
        specialization: 'engineering',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Informatics (Yokohama Campus)',
        specialization: 'computing',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty & Graduate School of Science & Faculty of Chemistry and Life Sciences (Yokohama Campus)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculties of Foreign Languages & Cross-Cultural and Japanese Studies & Graduate School of Humanities (Minato Mirai Campus)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/minatomirai/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply online via Kanagawa University’s Admissions portal across Comprehensive Selection, School Recommendation, Scholarship Student Examination (Kyuhisei), General Entrance Examination, and Common Test Utilization tracks, alongside Master’s and Doctoral graduate admissions.',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/admissions/faculty/about_application/',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants enter via Kanagawa University’s dedicated international student entrance examination (Ryugakusei Nyushi), supported by Yokohama and Minato Mirai International Centers, tuition-reduction schemes, Buddy support, and the Kuritaya Academia international student dormitory.',
        sourceUrl: 'https://www.kanagawa-u.ac.jp/international/about/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Kanagawa University — About & Yokohama Campuses', url: 'https://www.kanagawa-u.ac.jp/aboutus/' },
      { label: 'Kanagawa University — University History (1928–2023 Consolidation)', url: 'https://www.kanagawa-u.ac.jp/aboutus/timeline/' },
      { label: 'Kanagawa University — Yokohama Campus (8 Faculties & 6 Graduate Schools)', url: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/yokohama/' },
      { label: 'Kanagawa University — Minato Mirai Campus (3 Faculties & 2 Graduate Schools)', url: 'https://www.kanagawa-u.ac.jp/aboutus/information/facilities/minatomirai/' },
      { label: 'Kanagawa University — Admissions Guidelines & Entrance Systems', url: 'https://www.kanagawa-u.ac.jp/admissions/faculty/about_application/' },
      { label: 'Kanagawa University — International Exchange, Support & Dormitory', url: 'https://www.kanagawa-u.ac.jp/international/about/' },
    ],
  }),

  // ───────────── India — Noida, Uttar Pradesh (unlocks UP's 8th city hub) ─────────────
  makeCollege({
    id: 'jiit-noida',
    slug: 'jiit-noida',
    nameEn: 'Jaypee Institute of Information Technology (JIIT), Noida',
    category: 'institute-of-technology',
    control: 'private',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Noida',
    established: 2001,
    admissionExams: ['JEE Main', 'GAT-B', 'JIIT 10+2 Merit & Direct Online Application'],
    applicationPlatform: 'JIIT Noida Online Admission Portal (jiit.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.jiit.ac.in/about-jiit',
    courses: [],
    instructionNote: {
      text: 'Established in 2001 in Noida, Uttar Pradesh, and declared a Deemed-to-be University under Section 3 of the UGC Act 1956 in 2004, Jaypee Institute of Information Technology (JIIT) operates a 46.94-acre campus focused on IT, engineering, and emerging technology education.',
      sourceUrl: 'https://www.jiit.ac.in/about-jiit',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Department of Computer Science & Engineering and Information Technology (B.Tech., Integrated M.Tech., M.Tech., Diploma & Ph.D.)',
        specialization: 'computing',
        sourceUrl: 'https://www.jiit.ac.in/academics/computer-science-and-it',
        readOn: '2026-12-16',
      },
      {
        name: 'B.Tech. & Integrated M.Tech. Biotechnology Engineering Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://www.jiit.ac.in/prospective-student/admission/admission-procedures',
        readOn: '2026-12-16',
      },
      {
        name: 'Jaypee Business School (BBA 3-Year & MBA 2-Year Management Programmes)',
        specialization: 'business',
        sourceUrl: 'https://www.jiit.ac.in/academics/academic-system-ordinances',
        readOn: '2026-12-16',
      },
      {
        name: 'Sciences, Computer Applications & Mass Communication (B.Sc., M.Sc., BCA, MCA, BA-JMC, MA-JMC & Ph.D.)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.jiit.ac.in/academics/academic-system-ordinances',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'JIIT admits B.Tech. students through both JEE-based and 10+2-based online/offline application tracks (plus B.Tech. Lateral Entry and Integrated M.Tech. Biotechnology), alongside BCA, B.Sc., BBA, and B.Com. programmes.',
        sourceUrl: 'https://www.jiit.ac.in/prospective-student/admission/admission-procedures',
        readOn: '2026-12-16',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Postgraduate and doctoral routes cover M.Tech. (including GAT-B for M.Tech. Biotechnology), MBA, MCA, M.Sc., M.Des., Ph.D., and a dedicated Foreign Nationals application track.',
        sourceUrl: 'https://www.jiit.ac.in/prospective-student/admission/admission-procedures',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'JIIT Noida — About JIIT (2001 & UGC Section 3 Deemed University 2004)', url: 'https://www.jiit.ac.in/about-jiit' },
      { label: 'JIIT Noida — Admission Procedures (JEE, 10+2, GAT-B, PG, Ph.D. & Foreign Nationals)', url: 'https://www.jiit.ac.in/prospective-student/admission/admission-procedures' },
      { label: 'JIIT Noida — Academic System & Ph.D. Ordinances', url: 'https://www.jiit.ac.in/academics/academic-system-ordinances' },
      { label: 'JIIT Noida — Department of Computer Science & Engineering and IT', url: 'https://www.jiit.ac.in/academics/computer-science-and-it' },
    ],
  }),

  makeCollege({
    id: 'amity-university-noida',
    slug: 'amity-university-noida',
    nameEn: 'Amity University Uttar Pradesh, Noida',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Noida',
    admissionExams: [
      'CUET UG',
      'Amity University Online Application & Admission Microsite Selection',
    ],
    applicationPlatform: 'Amity University Admission Microsite (amity.edu)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.amity.edu/about-university.aspx',
    courses: [],
    instructionNote: {
      text: 'Established by an Act of the State Legislature and recognised by the University Grants Commission (UGC), Amity University operates multidisciplinary academic campuses supported by 4,500+ faculty, scientists, and researchers and libraries exceeding 100,000 books, journals, and digital resources.',
      sourceUrl: 'https://www.amity.edu/about-university.aspx',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Engineering, Computer Science/IT & Biotechnology Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://www.amity.edu/scholarships/',
        readOn: '2026-12-16',
      },
      {
        name: 'Amity Business School & Management Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.amity.edu/about-university.aspx',
        readOn: '2026-12-16',
      },
      {
        name: 'Law Programmes',
        specialization: 'law',
        sourceUrl: 'https://www.amity.edu/scholarships/',
        readOn: '2026-12-16',
      },
      {
        name: 'Fashion, Liberal Arts, Sciences & Allied Multi-Disciplinary Programmes',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.amity.edu/faqsAdmission.aspx',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UG and PG admissions open in January/February via online application (INR 1,500 non-refundable form fee at Noida; Class 10 mark sheet and photo uploaded; 2–3 working days processing), accepting CUET scores alongside Non-Sponsored and Sponsored selection tracks and INR 20,000 one-time academic security deposit.',
        sourceUrl: 'https://www.amity.edu/faqsAdmission.aspx',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Amity publishes tiered 2026 academic-fee withdrawal refunds processed via Amizone plus physical submission: 100% (minus up to 5%, max INR 5,000) up to 15 days before session start, 90% under 15 days pre-start, 80% up to 15 days post-start, 50% at 16–30 days, and security deposit only from day 30 onward.',
        sourceUrl: 'https://www.amity.edu/admissions_guidelines.aspx',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Amity University — About University & State Legislature / UGC Recognition', url: 'https://www.amity.edu/about-university.aspx' },
      { label: 'Amity University Noida — Admission FAQs, CUET Acceptance & Microsite Process', url: 'https://www.amity.edu/faqsAdmission.aspx' },
      { label: 'Amity University Noida — 2026 Academic & Hostel Fee Withdrawal Guidelines', url: 'https://www.amity.edu/admissions_guidelines.aspx' },
      { label: 'Amity University — Scholarship Scheme Criteria (Noida & Campuses)', url: 'https://www.amity.edu/scholarships/' },
    ],
  }),

  makeCollege({
    id: 'fddi-noida',
    slug: 'fddi-noida',
    nameEn: 'Footwear Design and Development Institute (FDDI), Noida',
    category: 'specialist-school',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Noida',
    established: 1986,
    admissionExams: [
      'FDDI All India Selection Test (AIST 2027)',
      'CUET UG',
      'CUET PG',
      'UCEED',
      'CEED',
      'CAT',
      'MAT',
    ],
    applicationPlatform: 'FDDI Online Admission Portal (fddiindia.com)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://fddiindia.com/about-us',
    courses: [],
    instructionNote: {
      text: 'Established in 1986 under the Ministry of Commerce and Industry, Government of India, FDDI’s 10-acre Noida Centre of Excellence offers four-year Bachelor’s and two-year Master’s degrees in footwear, fashion, leather/lifestyle design, and retail & fashion merchandise.',
      sourceUrl: 'https://fddiindia.com/campus-noida',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Footwear Design & Production (B.Des. 80 seats; M.Des. 50 seats at Noida)',
        specialization: 'architecture-design',
        sourceUrl: 'https://fddiindia.com/campus-noida',
        readOn: '2026-12-16',
      },
      {
        name: 'Fashion Design & Leather, Lifestyle & Product Design (B.Des. 80+80 seats; M.Des. Fashion 30 seats)',
        specialization: 'architecture-design',
        sourceUrl: 'https://fddiindia.com/campus-noida',
        readOn: '2026-12-16',
      },
      {
        name: 'Retail & Fashion Merchandise (BBA 3+1 Years 50 seats; MBA 50 seats at Noida)',
        specialization: 'business',
        sourceUrl: 'https://fddiindia.com/campus-noida',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Admission for 2027–28 runs through the Paper-Based FDDI AIST 2027 across 40 cities on May 9, 2027 (applications open November 16, 2026 to April 20, 2027; edit window April 21–22; admit cards May 3; non-refundable fee INR 600 General/OBC-NCL/GEN-EWS, INR 300 SC/ST/PwD).',
        sourceUrl: 'https://fddiindia.com/admission-process',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Candidates holding valid national-level entrance scores (UG: CUET, UCEED; PG: CUET-PG, MAT, CAT, CEED) may apply online for 2027–28 with AIST exemption via percentile mapping against AIST ranks (or for vacant post-counselling seats).',
        sourceUrl: 'https://fddiindia.com/Admission-in-UG&PG',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'FDDI — About Us (1986 & FDDI Act 2017 Institution of National Importance)', url: 'https://fddiindia.com/about-us' },
      { label: 'FDDI — Noida Campus (10-Acre Campus & Programme Seat Matrix)', url: 'https://fddiindia.com/campus-noida' },
      { label: 'FDDI — Admission Process & AIST 2027–28 Calendar (40 Cities)', url: 'https://fddiindia.com/admission-process' },
      { label: 'FDDI — Admission in UG & PG via National-Level Entrance Examinations', url: 'https://fddiindia.com/Admission-in-UG&PG' },
    ],
  }),

  // ───────────── India — Kashipur, Uttarakhand (unlocks Uttarakhand's 5th city hub with IIM Kashipur) ─────────────
  makeCollege({
    id: 'radhey-hari-government-pg-college-kashipur',
    slug: 'radhey-hari-government-pg-college-kashipur',
    nameEn: 'Radhey Hari Government Postgraduate College, Kashipur',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Kashipur',
    established: 1973,
    admissionExams: [
      'Kumaun University Merit-Based UG/PG Admissions',
      'Kumaun University B.Ed. Entrance Examination',
    ],
    applicationPlatform: 'Radhey Hari Govt PG College / Kumaun University Portal (rhgpgckashipur.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://rhgpgckashipur.ac.in/about-college/',
    courses: [],
    instructionNote: {
      text: 'Established in 1973 on a 33-acre Bazpur Road campus in Kashipur (Udham Singh Nagar, Uttarakhand), Radhey Hari Government Postgraduate College is a co-educational state college affiliated to Kumaun University, Nainital, and recognised by the UGC under Sections 2(f) and 12(B), offering UG, 13 PG, and Ph.D. programmes across Arts, Science, and Commerce.',
      sourceUrl: 'https://rhgpgckashipur.ac.in/about-college/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Faculty of Arts (B.A. across 10 subjects & 7 M.A. subjects)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://rhgpgckashipur.ac.in/academic-courses/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Science (B.Sc. & M.Sc. in Maths, Physics, Chemistry, Botany and Zoology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://rhgpgckashipur.ac.in/academic-courses/',
        readOn: '2026-12-16',
      },
      {
        name: 'Faculty of Commerce (B.Com. 480 seats & M.Com. 96 seats)',
        specialization: 'business',
        sourceUrl: 'https://rhgpgckashipur.ac.in/academic-courses/',
        readOn: '2026-12-16',
      },
      {
        name: 'Department of B.Ed. (NCTE Jaipur Approved, Two-Year Self-Financed Programme)',
        specialization: 'education',
        sourceUrl: 'https://rhgpgckashipur.ac.in/department-of-b-ed/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Regular 3-year B.A., B.Sc., and B.Com. admissions are merit-based under Kumaun University norms requiring 10+2 with at least 40% marks (5% relaxation for SC/ST candidates), alongside M.A./M.Com. (40% UG) and M.Sc. (45% B.Sc.).',
        sourceUrl: 'https://rhgpgckashipur.ac.in/academic-courses/',
        readOn: '2026-12-16',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Published professional and IGNOU offerings include B.Ed. via the Kumaun University entrance exam (published fee INR 35,000), Diploma in Tourism Studies & Hotel Management (INR 4,000), M.A. in Yoga (INR 7,500), and 32 IGNOU programmes/certificate courses.',
        sourceUrl: 'https://rhgpgckashipur.ac.in/professional-courses/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'RHGPGC Kashipur — About College (1973, UGC 2(f)/12(B) & Kumaun University)', url: 'https://rhgpgckashipur.ac.in/about-college/' },
      { label: 'RHGPGC Kashipur — Academic Courses, Seats & Merit Eligibility', url: 'https://rhgpgckashipur.ac.in/academic-courses/' },
      { label: 'RHGPGC Kashipur — Professional Courses, Fees & IGNOU Centre', url: 'https://rhgpgckashipur.ac.in/professional-courses/' },
      { label: 'RHGPGC Kashipur — Department of B.Ed. (NCTE Jaipur Approved)', url: 'https://rhgpgckashipur.ac.in/department-of-b-ed/' },
    ],
  }),

  makeCollege({
    id: 'government-polytechnic-kashipur',
    slug: 'government-polytechnic-kashipur',
    nameEn: 'Government Polytechnic, Kashipur',
    category: 'institute-of-technology',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Kashipur',
    established: 1975,
    admissionExams: [
      'UBTER Joint Entrance Examination Polytechnics (JEEP) & Counselling',
    ],
    applicationPlatform: 'Uttarakhand Board of Technical Education Roorkee (UBTER) Counselling',
    programLevels: ['professional'],
    englishTaught: false,
    websiteUrl: 'https://gpkashipur.in/about-us/',
    courses: [],
    instructionNote: {
      text: 'Established in 1975 on Manpur Road, Kashipur (Udham Singh Nagar, Uttarakhand), Government Polytechnic, Kashipur is a state government technical institute affiliated to the Uttarakhand Board of Technical Education (UBTE), Roorkee, admitting students through the annual JEEP entrance exam and counselling.',
      sourceUrl: 'https://gpkashipur.in/about-us/',
      readOn: '2026-12-16',
    },
    organisation: [
      {
        name: 'Chemical Engineering, Chemical Engineering (Paint), Civil, Electrical, Electronics & Mechanical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://gpkashipur.in/courses/',
        readOn: '2026-12-16',
      },
      {
        name: 'Computer Science and Engineering & Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://gpkashipur.in/courses/',
        readOn: '2026-12-16',
      },
      {
        name: 'Agricultural Engineering',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://gpkashipur.in/courses/',
        readOn: '2026-12-16',
      },
      {
        name: 'Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://gpkashipur.in/courses/',
        readOn: '2026-12-16',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Admission is conducted annually through the Uttarakhand Board of Technical Education (UBTE), Roorkee Joint Entrance Examination Polytechnics (JEEP) and counselling across technical diploma branches including Chemical Engineering, Agricultural Engineering, Computer Science, and Information Technology.',
        sourceUrl: 'https://gpkashipur.in/about-us/',
        readOn: '2026-12-16',
      },
    ],
    sources: [
      { label: 'Government Polytechnic Kashipur — About Us (1975 & UBTE Roorkee JEEP)', url: 'https://gpkashipur.in/about-us/' },
      { label: 'Government Polytechnic Kashipur — Ten Diploma Courses Offered', url: 'https://gpkashipur.in/courses/' },
      { label: 'Government Polytechnic Kashipur — Campus Address & Contact', url: 'https://gpkashipur.in/contact/' },
    ],
  }),
];
