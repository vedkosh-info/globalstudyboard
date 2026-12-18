import type { RegionSlug } from './regions';
import { WAVE10C_STANDALONE_EXAMS } from './exams/batches/wave10c-standalone-exams';
import { WAVE12C_STANDALONE_EXAMS } from './exams/batches/wave12c-standalone-exams';
import { WAVE13C_STANDALONE_EXAMS } from './exams/batches/wave13c-standalone-exams';
import { WAVE14C_STANDALONE_EXAMS } from './exams/batches/wave14c-standalone-exams';
import { WAVE15C_STANDALONE_EXAMS } from './exams/batches/wave15c-standalone-exams';
import { WAVE16C_STANDALONE_EXAMS } from './exams/batches/wave16c-standalone-exams';
import { WAVE17C_STANDALONE_EXAMS } from './exams/batches/wave17c-standalone-exams';
import { WAVE18C_STANDALONE_EXAMS } from './exams/batches/wave18c-standalone-exams';
import { WAVE19C_STANDALONE_EXAMS } from './exams/batches/wave19c-standalone-exams';
import { WAVE20C_STANDALONE_EXAMS } from './exams/batches/wave20c-standalone-exams';
import { WAVE21C_STANDALONE_EXAMS } from './exams/batches/wave21c-standalone-exams';
import { WAVE22C_STANDALONE_EXAMS } from './exams/batches/wave22c-standalone-exams';
import { WAVE23C_STANDALONE_EXAMS } from './exams/batches/wave23c-standalone-exams';
import { WAVE24C_STANDALONE_EXAMS } from './exams/batches/wave24c-standalone-exams';
import { WAVE25C_STANDALONE_EXAMS } from './exams/batches/wave25c-standalone-exams';
import { WAVE26C_STANDALONE_EXAMS } from './exams/batches/wave26c-standalone-exams';
import { WAVE27C_STANDALONE_EXAMS } from './exams/batches/wave27c-standalone-exams';
import { WAVE28C_STANDALONE_EXAMS } from './exams/batches/wave28c-standalone-exams';
import { WAVE29C_STANDALONE_EXAMS } from './exams/batches/wave29c-standalone-exams';
import { WAVE30C_STANDALONE_EXAMS } from './exams/batches/wave30c-standalone-exams';
import { WAVE31C_STANDALONE_EXAMS } from './exams/batches/wave31c-standalone-exams';
import { WAVE32C_STANDALONE_EXAMS } from './exams/batches/wave32c-standalone-exams';
import { WAVE33C_STANDALONE_EXAMS } from './exams/batches/wave33c-standalone-exams';
import { WAVE34C_STANDALONE_EXAMS } from './exams/batches/wave34c-standalone-exams';
import { WAVE35C_STANDALONE_EXAMS } from './exams/batches/wave35c-standalone-exams';
import { WAVE36C_STANDALONE_EXAMS } from './exams/batches/wave36c-standalone-exams';
import { WAVE37C_STANDALONE_EXAMS } from './exams/batches/wave37c-standalone-exams';
import { WAVE38C_STANDALONE_EXAMS } from './exams/batches/wave38c-standalone-exams';

export type ExamRegion = RegionSlug | 'global';

export type ExamDomain =
  | 'undergraduate-admission'
  | 'graduate-admission'
  | 'engineering'
  | 'medicine'
  | 'management'
  | 'law'
  | 'language'
  | 'science'
  | 'general';

export interface ExamSource {
  /** Short human label, e.g. "College Board — SAT fees". */
  label: string;
  /** Tier-1 official URL the fact was verified against. */
  url: string;
}

export interface EntranceExam {
  id: string;
  slug: string;
  shortName: string;
  fullName: string;
  /** Primary home region, or 'global' for a test accepted everywhere. */
  region: ExamRegion;
  /**
   * Regions this exam is required/accepted in when it is relevant to a SPECIFIC
   * subset (e.g. SAT → USA + Middle East). Leave unset for single-region exams;
   * use `region: 'global'` for tests accepted everywhere. See `resolveDisplayRegions()`.
   */
  regions?: RegionSlug[];
  domain: ExamDomain;
  conductingBody: string;
  frequency: string;
  /**
   * Delivery medium, not location: 'online' = computer-based (at a test centre
   * and/or at home — say which in `descriptionEn`), 'offline' = pen and paper,
   * 'both' = computer- and paper-based options exist.
   */
  mode: 'online' | 'offline' | 'both';
  duration: string;
  totalMarks: string;
  descriptionEn: string;
  eligibility: string;
  websiteUrl?: string;
  collegesAccepting: string[];
  costUsd?: string;
  /** Tier-1 official sources the hard facts (fee/pattern) were verified against. */
  sources?: ExamSource[];
  /** ISO date (YYYY-MM-DD) the facts were last verified against official sources. */
  lastVerified?: string;
  /**
   * The date the record's CONTENT last changed without a full re-verification of
   * its facts (e.g. a dead source link repaired, a sentence corrected) — the same
   * rule as `Guide.contentUpdated`. Never moves lastVerified — "Last verified"
   * stays the date the facts were checked; "Last updated", the sitemap and
   * dateModified use the later of the two (examModified). Needs a lastVerified
   * and must be after it (CMI enforces both). Omit when lastVerified is the
   * latest change.
   */
  contentUpdated?: string;
}

/** An exam's real last-modified date: the later of its verification and any later content change (ISO strings compare as dates); undefined for an unstamped record. */
export const examModified = (e: Pick<EntranceExam, 'lastVerified' | 'contentUpdated'>): string | undefined =>
  e.contentUpdated && (!e.lastVerified || e.contentUpdated > e.lastVerified) ? e.contentUpdated : e.lastVerified;

const RAW_ENTRANCE_EXAMS: EntranceExam[] = [
  // ─────────────────────────── USA undergraduate ───────────────────────────
  {
    id: 'sat',
    slug: 'sat',
    shortName: 'SAT',
    // College Board no longer expands the name; its pages call it "the digital SAT".
    fullName: 'Digital SAT',
    region: 'usa',
    // Also used for admission to American universities in the Middle East
    // (e.g. NYU Abu Dhabi — see collegesAccepting). See Content Policy §11.4.
    regions: ['usa', 'middle-east'],
    domain: 'undergraduate-admission',
    conductingBody: 'College Board',
    frequency: '8 weekend test dates a year (2026–27: Aug, Sep, Oct, Nov, Dec, Mar, May, Jun; same for U.S. and international)',
    mode: 'online',
    duration: '2 hours 14 minutes (plus a 10-minute break)',
    totalMarks: '400–1600 (Reading and Writing 200–800 + Math 200–800)',
    eligibility:
      'No published academic prerequisite. College Board recommends taking it in the spring of junior year (11th grade) and again in the fall of senior year (12th grade), with no limit on retakes; students under 13 need a parent or guardian to submit a consent form before they can register.',
    websiteUrl: 'https://satsuite.collegeboard.org',
    // College Board's $68/$43 sentences carry no year; its "Fees Through June 2027"
    // table and the Aug 2026–Jun 2027 centre list carry the $24 fee. Re-check in 2027.
    costUsd: 'US$68 (as listed by College Board in September 2026); testing outside the U.S. adds a flat US$43 international fee (US$111 total), and some listed international centres charge a further US$24 test-centre fee (listed through June 2027)',
    descriptionEn:
      "The digital SAT is College Board's undergraduate admission test and is accepted by most U.S. colleges; each college sets its own testing policy, and many are test-optional, so check the college's admissions website. It is taken on a laptop or tablet in College Board's Bluebook app, at a test centre or at school with a proctor. The test is adaptive: each section (Reading and Writing, Math) has two modules, and the second module is more or less difficult depending on performance on the first. College Board states no fixed expiry, but cautions that scores sent five or more years after the test date may be less valid predictors; scores can be superscored across attempts where a college allows it.",
    // umich and georgia-tech checked on their own testing pages on 29 Sep 2026 (U-M considers
    // SAT or ACT scores if submitted; Georgia Tech requires one of them) — the same list as the ACT record.
    collegesAccepting: [
      'mit',
      'harvard',
      'stanford',
      'caltech',
      'princeton',
      'yale',
      'columbia',
      'upenn',
      'uchicago',
      'cornell',
      'brown',
      'dartmouth',
      'umich',
      'georgia-tech',
      'cmu',
      'northwestern',
      'duke',
      'nyu',
      'nyu-abu-dhabi',
      'purdue-university',
      'university-of-texas-at-austin',
      'university-of-florida',
      'university-of-minnesota-twin-cities',
      'university-of-north-carolina-at-chapel-hill',
      'north-carolina-state-university',
      'johns-hopkins-university',
      'rice-university',
      'amherst-college',
      'pomona-college',
      'university-of-virginia',
      'virginia-tech',
      'george-mason-university',
    ],
    sources: [
      { label: 'College Board — SAT test fees', url: 'https://satsuite.collegeboard.org/sat/registration/fees-refunds/test-fees' },
      { label: 'College Board — SAT international fees', url: 'https://satsuite.collegeboard.org/sat/registration/international-testing/fees' },
      { label: 'College Board — SAT test dates and deadlines', url: 'https://satsuite.collegeboard.org/sat/dates-deadlines' },
      { label: 'College Board — how the SAT is structured', url: 'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure' },
      { label: 'College Board — what do my scores mean? (score ranges)', url: 'https://satsuite.collegeboard.org/scores/what-scores-mean' },
      { label: 'College Board — what to expect on test day (Bluebook, proctor)', url: 'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-expect' },
      { label: 'College Board — SAT device readiness', url: 'https://satsuite.collegeboard.org/sat/device-readiness' },
      { label: 'College Board — Parents FAQs: SAT (accepted by most U.S. colleges)', url: 'https://satsuite.collegeboard.org/sat-suite-benefits-students-parents/faq/sat' },
      { label: 'College Board — how many times can a student take the SAT?', url: 'https://satsuite.collegeboard.org/help-center/how-many-times-can-student-take-sat-and-when-should-they-take-it' },
      { label: 'College Board — students under 13', url: 'https://satsuite.collegeboard.org/sat/registration/additional-registration-options/students-under-13' },
      { label: 'College Board — sending archived SAT scores (“Using older scores”)', url: 'https://satsuite.collegeboard.org/scores/sending-sat-scores/additional/sending-archived-scores' },
      { label: 'College Board Blog — what is an SAT superscore? (test-optional colleges)', url: 'https://blog.collegeboard.org/what-is-an-sat-superscore' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-11-25',
  },
  {
    id: 'act',
    slug: 'act',
    shortName: 'ACT',
    // ACT no longer expands the name ("American College Testing" is retired);
    // its own pages call it "the ACT Test".
    fullName: 'The ACT Test',
    region: 'usa',
    // Also used for admission to American universities in the Middle East: NYU's
    // testing policy lists the ACT, and NYU Abu Dhabi's entry requirements point
    // to it as the policy for all NYU campuses (both read 29 Sep 2026). See Content Policy §11.4.
    regions: ['usa', 'middle-east'],
    domain: 'undergraduate-admission',
    // act.org's terms of use: the site is maintained by ACT Education Corp. ("ACT").
    conductingBody: 'ACT (ACT Education Corp.)',
    frequency: '7 test dates a year, in the U.S. and outside it (2026–27: Sep, Oct, Dec, Feb, Apr, Jun, Jul; most non-U.S. dates are two-day windows)',
    // U.S.: paper, online or bring-your-own-device at a test site; outside the
    // U.S. ACT's test-day page covers both computer and paper sittings.
    mode: 'both',
    duration: '2 hours 5 minutes (English, Math, Reading); the optional Science and Writing sections add 40 minutes each',
    totalMarks: '1–36 Composite (the average of English, Math and Reading, each 1–36); Writing is scored 2–12 separately',
    eligibility:
      'No published academic prerequisite. Most students take it in their junior year (11th grade) or senior year (12th grade) of high school.',
    websiteUrl: 'https://www.act.org',
    // The non-U.S. home page showed US$186.50 on 29 Sep 2026 while the non-U.S.
    // fee table showed US$188.50 — the record quotes the fee table.
    costUsd: 'As listed by ACT in September 2026: in the U.S., US$70 for the ACT (English, Math, Reading), plus US$5 for Science and US$25 for Writing (US$100 with both); outside the U.S., US$188.50, plus US$10 for Science and US$25 for Writing (US$223.50 with both)',
    descriptionEn:
      "The ACT is an undergraduate admission test used by U.S. colleges, and ACT says more than 200 universities outside the U.S. also accept it. Each college sets its own testing policy, and some do not consider scores at all — the University of California, for example, does not use SAT or ACT scores in admission decisions — so check the college's admissions website. The Composite score (1–36) is the average of the English, Math and Reading scores; Science and Writing are optional add-ons that do not affect it. In the U.S. you can choose paper, online or bring-your-own-device testing at a test site.",
    // uc-berkeley and ucla removed: UC does not consider SAT or ACT scores (UC Admissions, 29 Sep 2026).
    // Checked on each university's own testing page on 29 Sep 2026: Georgia Tech requires
    // the SAT or ACT (admission.gatech.edu/first-year/standardized-tests); CMU, Northwestern,
    // Duke and NYU (all campuses, incl. Abu Dhabi) accept it where scores are submitted
    // (cmu.edu/admission/admission/standardized-testing, admissions.northwestern.edu/faqs/
    // standardized-testing-policy, admissions.duke.edu/what-we-look-for, and the NYU sources below).
    collegesAccepting: [
      'mit',
      'harvard',
      'stanford',
      'caltech',
      'princeton',
      'yale',
      'columbia',
      'upenn',
      'uchicago',
      'cornell',
      'brown',
      'dartmouth',
      'umich',
      'georgia-tech',
      'cmu',
      'northwestern',
      'duke',
      'nyu',
      'nyu-abu-dhabi',
      'purdue-university',
      'university-of-texas-at-austin',
      'university-of-florida',
      'university-of-minnesota-twin-cities',
      'university-of-north-carolina-at-chapel-hill',
      'north-carolina-state-university',
      'johns-hopkins-university',
      'rice-university',
      'amherst-college',
      'pomona-college',
      'university-of-virginia',
      'virginia-tech',
      'george-mason-university',
    ],
    sources: [
      { label: 'ACT — Current ACT fees and services (U.S.)', url: 'https://www.act.org/content/act/en/products-and-services/the-act/registration/fees.html' },
      { label: 'ACT — Current ACT fees (non-U.S.)', url: 'https://global.act.org/content/global/en/products-and-services/the-act-non-us/registration/fees.html' },
      { label: 'ACT — U.S. test dates, 2026–27', url: 'https://www.act.org/content/act/en/products-and-services/the-act/registration/test-dates.html' },
      { label: 'ACT — non-U.S. registration and 2026–27 international test dates', url: 'https://global.act.org/content/global/en/products-and-services/the-act-non-us/registration.html' },
      { label: 'ACT — register for the ACT (paper, online and BYOD testing)', url: 'https://www.act.org/content/act/en/products-and-services/the-act/registration.html' },
      { label: 'ACT — ACT vs. SAT (section timing, 2 hours 5 minutes)', url: 'https://www.act.org/content/act/en/products-and-services/the-act/scores/act-vs-sat.html' },
      { label: 'ACT — understanding your scores (Composite 1–36, Writing 2–12)', url: 'https://www.act.org/content/act/en/products-and-services/the-act/scores/understanding-your-scores.html' },
      { label: 'ACT — when should you take the ACT? (junior or senior year)', url: 'https://www.act.org/content/act/en/products-and-services/the-act/scores/when-to-take-the-act.html' },
      { label: 'ACT — the ACT for non-U.S. students (accepted outside the U.S.)', url: 'https://global.act.org/content/global/en/products-and-services/the-act-non-us.html' },
      { label: 'ACT — non-U.S. test day (computer and paper sittings)', url: 'https://global.act.org/content/global/en/products-and-services/the-act-non-us/test-day.html' },
      { label: 'ACT — terms of use (ACT Education Corp.)', url: 'https://www.act.org/content/act/en/terms-of-use.html' },
      { label: 'UC Admissions — first-year requirements (SAT and ACT scores not considered)', url: 'https://admission.universityofcalifornia.edu/counselors/preparing-freshman-students/freshman-requirements.html' },
      { label: 'NYU — undergraduate standardized testing policy (test-optional through 2027–28; SAT or ACT accepted)', url: 'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests.html' },
      { label: 'NYU Abu Dhabi — entry requirements (follows NYU’s testing policy for all campuses)', url: 'https://nyuad.nyu.edu/en/apply/undergraduate/apply/entry-requirements.html' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-11-25',
  },
  {
    id: 'ap',
    slug: 'ap-exams',
    shortName: 'AP Exams',
    fullName: 'Advanced Placement Examinations',
    region: 'usa',
    // Oxford, Cambridge and Imperial publish AP-based entry requirements on their own
    // admissions pages (30 Sep 2026). See Content Policy §11.4.
    regions: ['usa', 'uk-ireland'],
    domain: 'undergraduate-admission',
    conductingBody: 'College Board',
    frequency: 'Once a year (May)',
    // Fully digital (Bluebook) or hybrid digital with handwritten free responses, by subject (2027 course pages).
    mode: 'both',
    // The course pages list 3 h 10 min (Calculus AB) and 3 h 15 min (Chemistry,
    // U.S. History) — the old "2–3 hours" understated them (read 30 Sep 2026).
    duration: 'Varies by subject — e.g. 3 hours 10 minutes (Calculus AB), 3 hours 15 minutes (Chemistry, U.S. History); some subjects are assessed partly or wholly through portfolios or performance tasks',
    totalMarks: '1–5 per subject',
    eligibility: 'Open to any student: College Board recommends taking the AP course first but does not require it. You sit the exam through a school that administers AP Exams (your own or another nearby school) or, in some countries, an authorized AP test center.',
    websiteUrl: 'https://apstudents.collegeboard.org',
    costUsd: 'US$99 per exam in the U.S., U.S. territories, Canada and DoWEA schools; US$129 per exam at schools outside the U.S. (2027 exams; College Board says the cost per exam stays the same in 2026-27). Students with significant financial need may get a US$37 College Board fee reduction per exam. Fees at authorized test centers outside the U.S. vary, and schools may charge more to cover proctoring and administration.',
    descriptionEn:
      'AP Exams are College Board’s assessments in 42 AP subjects, each scored on a 1–5 scale. Many U.S. colleges grant credit, advanced placement or both for scores of 3 and above, and universities outside the U.S. also recognize AP scores. Oxford, Cambridge and Imperial College London, for example, publish AP-based entry requirements. Each college sets its own policy, so check the ones you are applying to. The 2027 AP Exams are held in schools over two weeks in May (3–7 and 10–14 May); some are fully digital in the Bluebook app, others hybrid with handwritten free responses.',
    collegesAccepting: ['mit', 'harvard', 'stanford', 'caltech', 'princeton', 'yale', 'columbia', 'cornell', 'oxford', 'cambridge', 'imperial', 'kapiolani-community-college'],
    sources: [
      // Per-cycle pages: the 2027 fee and exam-date pages — re-check when College Board posts the 2028 figures.
      { label: 'College Board — 2027 AP exam fees (US$99 / US$129; US$37 fee reduction; cost unchanged in 2026-27)', url: 'https://apstudents.collegeboard.org/exam-policies-guidelines/exam-fees' },
      { label: 'College Board — AP courses and exams (42 AP subjects)', url: 'https://apstudents.collegeboard.org/courses' },
      { label: 'College Board — 2027 AP Exam dates', url: 'https://apstudents.collegeboard.org/exam-dates' },
      { label: 'College Board — about AP scores (1–5 scale; credit for 3 and above at many U.S. colleges)', url: 'https://apstudents.collegeboard.org/about-ap-scores' },
      { label: 'College Board — AP around the world (course recommended, not required; testing at schools or authorized test centers)', url: 'https://apstudents.collegeboard.org/ap-around-the-world' },
      { label: 'College Board — AP Calculus AB exam (3 hours 10 minutes; hybrid digital)', url: 'https://apstudents.collegeboard.org/courses/ap-calculus-ab/assessment' },
      { label: 'College Board — AP Chemistry exam (3 hours 15 minutes)', url: 'https://apstudents.collegeboard.org/courses/ap-chemistry/assessment' },
      { label: 'College Board — AP U.S. History exam (3 hours 15 minutes; fully digital)', url: 'https://apstudents.collegeboard.org/courses/ap-united-states-history/assessment' },
      { label: 'College Board — AP Drawing (assessed by digital portfolio)', url: 'https://apstudents.collegeboard.org/courses/ap-drawing/assessment' },
      { label: 'College Board — AP Seminar assessment (two performance tasks plus an end-of-course exam)', url: 'https://apstudents.collegeboard.org/courses/ap-seminar/assessment' },
      { label: 'University of Oxford — international qualifications (USA: Advanced Placement)', url: 'https://www.ox.ac.uk/admissions/undergraduate/courses/admissions-requirements/international-qualifications' },
      { label: 'University of Cambridge — Undergraduate Study (entry requirements)', url: 'https://www.undergraduate.study.cam.ac.uk/applying/admission-assessments' },
      { label: 'Imperial College London — accepted qualifications (Advanced Placement)', url: 'https://www.imperial.ac.uk/study/apply/undergraduate/entry-requirements/accepted-qualifications/' },
      { label: 'MIT Admissions — tests and scores (self-report AP)', url: 'https://mitadmissions.org/apply/firstyear/tests-scores/' },
      { label: 'Harvard College — application requirements (AP scores)', url: 'https://college.harvard.edu/admissions/apply/application-requirements' },
      { label: 'Stanford — first-year testing (self-report AP)', url: 'https://admission.stanford.edu/apply/first-year/testing.html' },
      { label: 'Caltech — first-year application requirements (AP/IB scores)', url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements' },
      { label: 'Princeton — standardized testing (self-report AP/IB)', url: 'https://admission.princeton.edu/apply/standardized-testing' },
      { label: 'Yale — standardized testing (AP or IB scores)', url: 'https://admissions.yale.edu/standardized-testing' },
      { label: 'Columbia — testing (AP scores accepted)', url: 'https://undergrad.admissions.columbia.edu/apply/process/testing' },
      { label: 'Cornell — does Cornell require AP exam scores?', url: 'https://faq.enrollment.cornell.edu/kb/article/412-does-cornell-university-require-advanced-placement-ap-exam-scores/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-12-06',
  },

  // ─────────────────────────── USA graduate ───────────────────────────
  {
    id: 'gre',
    slug: 'gre',
    shortName: 'GRE',
    fullName: 'Graduate Record Examinations',
    region: 'global',
    domain: 'graduate-admission',
    conductingBody: 'ETS (Educational Testing Service)',
    frequency: 'Year-round, 365 days a year (once every 21 days, up to 5 times in any rolling 12 months)',
    mode: 'online',
    duration: '1 hour 58 minutes',
    // ETS reports three separate scores and never a combined total.
    totalMarks: 'Verbal 130–170 and Quantitative 130–170 (1-point steps); Analytical Writing 0–6 (half-point steps)',
    eligibility: 'Taken by applicants to graduate, business and law programs, each of which sets its own requirements; bring the required ID on test day',
    websiteUrl: 'https://www.ets.org/gre',
    costUsd: 'US$249 in most of the world from 1 Aug 2026 (US$231.30 in China; ₹25,522 in India); the final charge includes a 4% online service fee, plus local tax in some countries',
    descriptionEn:
      "ETS says the GRE General Test is accepted at thousands of graduate, business and law schools worldwide; some programs make it optional, so check each program's own admission requirements. It is computer-delivered, at a test centre or at home, and since 22 September 2023 takes about 1 hour 58 minutes. ETS reports scores for five years after the test date.",
    collegesAccepting: ['mit', 'harvard', 'stanford', 'caltech', 'cornell', 'umich', 'cmu', 'duke', 'georgia-tech', 'kaust', 'turku-university-of-applied-sciences'],
    sources: [
      { label: 'ETS — GRE General Test fees (effective 1 Aug 2026)', url: 'https://www.ets.org/gre/test-takers/general-test/register/fees.html' },
      { label: 'ETS India — GRE General Test fees (INR)', url: 'https://www.in.ets.org/gre/test-takers/general-test/register/fees.html' },
      { label: 'ETS — GRE Information Bulletin 2026–27 (PDF)', url: 'https://www.ets.org/content/dam/ets-org/pdfs/gre/gre-info-bulletin.pdf' },
      { label: 'ETS — GRE General Test structure and timing', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html' },
      { label: 'ETS — getting your GRE General Test scores', url: 'https://www.ets.org/gre/test-takers/general-test/scores/get-scores.html' },
      { label: 'ETS — about the GRE General Test (who accepts it)', url: 'https://www.ets.org/gre/test-takers/general-test/about.html' },
      { label: 'ETS — GRE home (availability, test-optional programs)', url: 'https://www.ets.org/gre' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'gmat',
    slug: 'gmat',
    shortName: 'GMAT Focus',
    fullName: 'Graduate Management Admission Test (Focus Edition)',
    region: 'global',
    domain: 'management',
    conductingBody: 'GMAC (Graduate Management Admission Council)',
    frequency: 'Appointments 7 days a week (test centres in opening hours, online around the clock where offered); up to 5 attempts in any rolling 12 months, at least 16 days apart',
    mode: 'online',
    duration: '2 hours 15 minutes (plus one optional 10-minute break)',
    totalMarks: '205–805',
    eligibility:
      'At least 18 (ages 13–17 may test at a test centre with written parent or guardian consent); GMAC sets no degree requirement to take the test, and each programme sets its own admission requirements',
    websiteUrl: 'https://www.mba.com/exams/gmat-exam',
    // GMAC's per-country table (29 Sep 2026): 19 euro-area countries €275/€300, but
    // Croatia and Bulgaria US$285/US$310; China and Taiwan test centre only (US$250).
    costUsd: 'US$250–US$310 by location and delivery (e.g. USA, India: US$275 test centre / US$300 online); UK £250/£275; Germany, France, Ireland and most other euro-area countries €275/€300 (Croatia and Bulgaria US$285/US$310); local taxes may apply (Sep 2026)',
    descriptionEn:
      'According to GMAC, the GMAT exam is accepted by over 7,700 programs at about 2,400 business schools worldwide. It is taken on computer at a test centre or, in most locations, online, in three 45-minute sections (64 questions in total) answered in any order: Quantitative Reasoning, Verbal Reasoning and Data Insights. Scores are valid for five years and can be reported for up to ten.',
    collegesAccepting: ['harvard', 'stanford', 'upenn', 'mit', 'columbia', 'uchicago', 'northwestern', 'oxford', 'cambridge', 'bocconi', 'turku-university-of-applied-sciences'],
    sources: [
      { label: 'GMAC — the GMAT exam (programs and schools accepting)', url: 'https://www.mba.com/exams/gmat-exam' },
      { label: 'GMAC — GMAT exam structure', url: 'https://www.mba.com/exams/gmat-exam/about/exam-structure' },
      { label: 'GMAC — Understanding your score', url: 'https://www.mba.com/exams/gmat-exam/scores/understanding-your-score' },
      { label: 'GMAC — GMAT exam payment (fees by country)', url: 'https://www.mba.com/exams/gmat-exam/register/exam-payment' },
      { label: 'GMAC — GMAT exam FAQs (retakes)', url: 'https://www.mba.com/exams/gmat-exam/faqs' },
      { label: 'GMAC — GMAT Policies & Procedures, Aug 2026 (eligibility, delivery) (PDF)', url: 'https://www.mba.com/-/media/files/mba2/the-gmat-exam/files/register/gmat-policies-and-procedures_aug-2026.pdf' },
      { label: 'GMAC — test center vs online comparison (appointment availability) (PDF)', url: 'https://blog.gmat.com/hubfs/07.Assessments/GMAT%20Exam/Compare%20the%20Exams%20-%20Test%20Center%20vs%20Online.pdf' },
      { label: 'mba.com — how long are my GMAT scores valid?', url: 'https://support.mba.com/hc/en-us/articles/13894860085531-GMAT-How-Long-Are-My-Scores-Valid' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'mcat',
    slug: 'mcat',
    shortName: 'MCAT',
    fullName: 'Medical College Admission Test',
    region: 'usa',
    // AAMC: "Most medical schools in the United States, and many in Canada, require
    // applicants to submit recent MCAT scores"; it is also tested in Canada, and
    // the MSAR covers every MD-granting school in both. See Content Policy §11.4.
    regions: ['usa', 'canada'],
    domain: 'medicine',
    conductingBody: 'AAMC (Association of American Medical Colleges)',
    frequency: 'Multiple dates each year, January–September (35 U.S. dates on the 2027 calendar; fewer at many international centres)',
    // Computer-based, taken only at Pearson test centres (see descriptionEn).
    mode: 'online',
    duration: 'About 7 hours 30 minutes seated (6 hours 15 minutes of content; check-in not included)',
    totalMarks: '472–528 (four sections, 118–132 each)',
    eligibility:
      'For people preparing to apply to a health-professions programme that accepts MCAT scores (MD, DO, podiatric, veterinary and others) who are not, and have not been, enrolled in one; anyone else must request AAMC special permission. Limits: 3 attempts per testing year, 4 over two consecutive testing years, 7 in a lifetime (counted from April 2015)',
    // /mcat and /mcat-exam both 404 in a browser (curl sees a 200 bot page) — review C4.
    websiteUrl: 'https://students-residents.aamc.org/taking-mcat-exam/take-mcat-exam',
    // AAMC's fee page says "for all 2026 testing dates"; 2027 registration opens
    // 20–22 Oct 2026 — re-verify the fees once the 2027 fees are posted.
    costUsd: 'US$355 (2026 testing year); testing outside the US, Canada or US territories adds a non-refundable US$130 international fee (US$485); US$145 for approved Fee Assistance Program awardees; any local sales tax, VAT or GST is added at scheduling',
    descriptionEn:
      "Most U.S. medical schools, and many in Canada, require recent MCAT scores, and many other health-professions and graduate programmes also accept them. The computer-based exam is taken at Pearson test centres in the United States, Canada and select locations worldwide. Three of its four multiple-choice sections draw on biology, biochemistry, general and organic chemistry, physics, psychology and sociology; the fourth, Critical Analysis and Reasoning Skills, needs no specific content knowledge. The AAMC notes that MCAT scores and GPA are just one part of a medical school application. Its Medical School Admission Requirements (MSAR) database shows the MCAT and GPA ranges of past applicants and matriculants. It covers every MD-granting, LCME-accredited medical school in the U.S. and Canada. Medical schools generally accept scores from the past two or three years; each school sets its own policy.",
    collegesAccepting: ['harvard', 'stanford', 'upenn', 'duke', 'umich', 'ucla'],
    sources: [
      { label: 'AAMC — Take the MCAT® Exam (official MCAT hub)', url: 'https://students-residents.aamc.org/taking-mcat-exam/take-mcat-exam' },
      { label: 'AAMC — MCAT scheduling fees (2026 testing dates)', url: 'https://students-residents.aamc.org/register-mcat-exam/mcat-scheduling-fees' },
      { label: 'AAMC — register for the MCAT exam (January–September dates)', url: 'https://students-residents.aamc.org/register-mcat-exam/register-mcat-exam' },
      { label: 'AAMC — U.S. MCAT calendar and scheduling deadlines', url: 'https://students-residents.aamc.org/register-mcat-exam/us-mcat-calendar-scheduling-deadlines-and-score-release-dates-0' },
      { label: 'AAMC — U.S. territories and international MCAT testing calendar', url: 'https://students-residents.aamc.org/register-mcat-exam/us-territories-and-international-mcat-testing-calendar' },
      { label: 'AAMC MCAT Essentials — What’s on the MCAT exam? (sections, timing, computer-based)', url: 'https://students-residents.aamc.org/whats-mcat-exam/publication-chapters/whats-mcat-exam' },
      { label: 'AAMC MCAT Essentials — MCAT exam scoring', url: 'https://students-residents.aamc.org/register-mcat-exam/publication-chapters/mcat-exam-scoring' },
      { label: 'AAMC MCAT Essentials — eligible health professions programs and special permission', url: 'https://students-residents.aamc.org/register-mcat-exam/publication-chapters/eligible-health-professions-programs-and-requesting-special-permission' },
      { label: 'AAMC MCAT Essentials — testing attempt limits', url: 'https://students-residents.aamc.org/register-mcat-exam/publication-chapters/testing-attempt-limits' },
      { label: 'AAMC — how long are MCAT scores valid?', url: 'https://students-residents.aamc.org/mcat-scores/how-long-are-mcat-scores-valid' },
      { label: 'AAMC — Four tips for using the MSAR (school-specific MCAT ranges)', url: 'https://students-residents.aamc.org/medical-school-admission-requirements/four-tips-using-medical-school-admission-requirements-msar' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'lsat',
    slug: 'lsat',
    shortName: 'LSAT',
    fullName: 'Law School Admission Test',
    region: 'usa',
    // LSAC tests in the U.S. and Canada on one calendar, and McGill's Faculty of
    // Law notes almost all law faculties outside Quebec require it. §11.4.
    regions: ['usa', 'canada'],
    domain: 'law',
    conductingBody: 'LSAC (Law School Admission Council)',
    // 2026–27 U.S./Canada windows; the Spanish-language LSAT—Puerto Rico is a separate test.
    frequency: '8 multi-day administrations in 2026–27 (U.S. and Canada: Aug, Sep, Oct, Nov, Jan, Feb, Apr, Jun; fewer internationally)',
    mode: 'online',
    // LSAT Argumentative Writing: 15 minutes of prewriting (can be skipped after 5)
    // plus 35 minutes to write. The on-file rule lives in descriptionEn, anchored to
    // the testing year, because its July 2021 boundary rolls forward every July.
    duration: 'About 3 hours (four 35-minute sections and a 10-minute intermission), plus a Writing sample of up to 50 minutes taken separately',
    totalMarks: '120–180',
    eligibility:
      'At least 18 on the date you register (or an exception from LSAC), and taken only to seek admission to law school; LSAC sets no degree requirement to sit it — law schools set their own',
    websiteUrl: 'https://www.lsac.org',
    costUsd: 'US$253 LSAT registration for the 2026–27 testing year (includes LSAT Argumentative Writing); separately, the Credential Assembly Service (CAS) is US$219 and each law-school application needs a US$45 report (CAS or LSAT-only, as the school requires); outside the U.S., local taxes and the exchange rate may affect the charge',
    descriptionEn:
      "LSAC says the LSAT is the only test accepted by all ABA-approved U.S. law schools, although some U.S. and Canadian law schools also accept other tests; McGill's Faculty of Law notes that almost all Canadian law faculties outside Quebec require it. From August 2026 the multiple-choice test is taken on computer at Prometric test centres, with remote testing only by approved exception. It has three scored sections (two Logical Reasoning, one Reading Comprehension) plus one unscored variable section. It also has an unscored Writing sample taken separately online. The sample must be on file before LSAC releases a score. A sample from an earlier LSAT still counts while it is within the reportable score period (for the 2026–27 testing year, LSAC counts samples from July 2021 onwards). LSAC's Official Guide to ABA-Approved JD Programs estimates each school's likelihood of admission from undergraduate GPA and LSAT score, using the previous year's admission data, and notes that law schools weigh many other factors. Scores are reportable for up to five testing years after the testing year in which they were earned.",
    collegesAccepting: ['harvard', 'yale', 'stanford', 'columbia', 'uchicago', 'nyu', 'u-toronto', 'mcgill'],
    sources: [
      { label: 'LSAC — LSAT & CAS fees', url: 'https://www.lsac.org/lsat/register-lsat/lsat-cas-fees' },
      { label: 'LSAC — LSAT scoring', url: 'https://www.lsac.org/lsat/lsat-scoring' },
      { label: 'LSAC — LSAT test dates, 2026–27 testing year', url: 'https://www.lsac.org/LSATdates' },
      { label: 'LSAC — specifications of the LSAT and LSAT Argumentative Writing', url: 'https://www.lsac.org/lsat/register-lsat/accommodations/specifications-lsat-and-lsat-argumentative-writing' },
      { label: 'LSAC — LSAT remote testing and distance exceptions', url: 'https://www.lsac.org/lsat/about/lsat-remote-testing-distance-exceptions' },
      { label: 'LSAC — LSAT scheduling for 2026–27 explained', url: 'https://www.lsac.org/lsat/about/lsat-scheduling-2026-27-explained' },
      { label: 'LSAC — Candidate Agreement 2026–27 (minimum age, intended use)', url: 'https://www.lsac.org/about/lsac-policies/lsac-candidate-agreement/2026-2027' },
      { label: 'LSAC — LSAT FAQs (section timing)', url: 'https://www.lsac.org/lsat/frequently-asked-questions-about-lsat' },
      { label: 'LSAC — the LSAT advantage (accepted by all ABA-approved law schools)', url: 'https://www.lsac.org/lsat/about' },
      { label: 'LSAC — LSAT—Puerto Rico (separate test)', url: 'https://www.lsac.org/lsat/register-lsat/lsat-puerto-rico' },
      { label: 'LSAC — Official Guide to ABA-Approved JD Programs', url: 'https://www.lsac.org/choosing-law-school/find-law-school/jd-programs' },
      { label: 'McGill Faculty of Law — LSAT (law faculties outside Quebec)', url: 'https://www.mcgill.ca/law/bcl-jd/admissions-guide/lsat' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-11-26',
  },

  // ─────────────────────────── UK undergraduate ───────────────────────────
  {
    id: 'a-levels',
    slug: 'a-levels',
    shortName: 'A-Levels',
    fullName: 'General Certificate of Education Advanced Level',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody: 'UK exam boards such as AQA, OCR, Pearson Edexcel, WJEC/Eduqas and CCEA; International A levels from Cambridge International, Pearson Edexcel and OxfordAQA',
    frequency: 'UK exam boards: once a year, in the May–June exam series. Cambridge International AS & A Levels: June and November series.',
    mode: 'offline',
    duration: 'Typically a two-year course; the number and length of exam papers vary by subject',
    totalMarks: 'A* (highest) to E (minimum pass) per subject; AS levels are graded A to E',
    eligibility: 'Usually studied at school or college over two years before university. Your school, college or exam centre enters you for the exams.',
    websiteUrl: 'https://www.gov.uk/what-different-qualification-levels-mean/list-of-qualification-levels',
    descriptionEn:
      'A levels are subject-based qualifications offered by exam boards in England, Wales and Northern Ireland; Ofqual describes them as the main pre-university qualification. Each A level is graded A* (highest) to E. Many universities base offers on three A levels (UCL, Manchester and Warwick say so on their entry-requirements pages), and some courses require particular subjects, so check each course page. UK boards set A-level exams in the May–June series; Cambridge International AS & A Levels are examined in June and November. Oxford and Cambridge accept International A levels from Cambridge International, Pearson Edexcel and OxfordAQA as equivalent to UK A levels.',
    collegesAccepting: ['oxford', 'cambridge', 'imperial', 'ucl', 'lse', 'edinburgh', 'manchester', 'kings-college-london', 'warwick', 'st-andrews'],
    sources: [
      // The AQA timetables are for the 2026–27 series — re-check them each year.
      { label: 'GOV.UK — what qualification levels mean (A level = level 3)', url: 'https://www.gov.uk/what-different-qualification-levels-mean/list-of-qualification-levels' },
      { label: 'Ofqual — glossary (A level: offered by exam boards in England, Wales and Northern Ireland; the main pre-university qualification)', url: 'https://www.gov.uk/government/publications/glossary-for-ofquals-statistics/glossary-for-ofquals-statistics' },
      { label: 'Ofqual — GCE qualification-level conditions (A level graded A* to E; AS A to E)', url: 'https://www.gov.uk/government/publications/gce-qualification-level-conditions-and-requirements/gce-qualification-level-conditions-and-requirements--2' },
      { label: 'AQA — May/June 2027 AS and A-level exam timetable (common JCQ slots)', url: 'https://www.aqa.org.uk/files/f8837da9-1846-4e7f-89a3-fb265c42f2e5/0ada6c345d4c272c8a4a42e48a5986983bfb0d56.pdf' },
      { label: 'AQA — November 2026 exam timetable (GCSE and Level 3 Extended Project only)', url: 'https://www.aqa.org.uk/files/cec4fc90-997e-4da1-b3c2-e217c0e58fdb/7f9db72615b207c4a899032ba0c5c37e166fd5f8.pdf' },
      { label: 'Cambridge International — AS & A Level qualification (two-year course; June and November series; A*–E)', url: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-advanced/cambridge-international-as-and-a-levels/qualification/' },
      { label: 'University of Oxford — international qualifications (International A-levels grade-for-grade)', url: 'https://www.ox.ac.uk/admissions/undergraduate/courses/admissions-requirements/international-qualifications' },
      { label: 'University of Cambridge — Undergraduate Study (entry requirements and assessments)', url: 'https://www.undergraduate.study.cam.ac.uk/applying/admission-assessments' },
      { label: 'UCL — undergraduate entry requirements (based on three A levels)', url: 'https://www.ucl.ac.uk/study/prospective-students/undergraduate/how-apply/entry-requirements' },
      { label: 'University of Manchester — entry requirements (three full A-levels)', url: 'https://www.manchester.ac.uk/study/undergraduate/applying/before-you-apply/entry-requirements/' },
      { label: 'University of Warwick — entry requirements (three full A-levels)', url: 'https://warwick.ac.uk/study/undergraduate/applying/entry-requirements/' },
      { label: 'LSE — entry requirements (standard offers in GCE A-levels and IB)', url: 'https://www.lse.ac.uk/study-at-lse/Undergraduate/Prospective-Students/How-to-Apply/entry-requirements' },
      { label: 'Imperial College London — undergraduate entry requirements (A-level equivalent)', url: 'https://www.imperial.ac.uk/study/apply/undergraduate/entry-requirements/' },
      { label: 'University of Edinburgh — entry requirements (A levels)', url: 'https://study.ed.ac.uk/undergraduate/entry-requirements' },
      { label: 'King’s College London — undergraduate entry requirements (A-levels)', url: 'https://www.kcl.ac.uk/study/undergraduate/how-to-apply/entry-requirements' },
      { label: 'University of St Andrews — standard qualifications accepted (A-Level)', url: 'https://www.st-andrews.ac.uk/subjects/entry/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'ib',
    slug: 'international-baccalaureate',
    shortName: 'IB',
    fullName: 'International Baccalaureate Diploma Programme',
    region: 'global',
    domain: 'undergraduate-admission',
    conductingBody: 'International Baccalaureate (IB)',
    frequency: 'Two exam sessions a year, May and November (your school’s session applies)',
    // The IB delivers paper and digital DP exams, digital in a small number of subjects from 2026.
    mode: 'both',
    duration: 'Six subjects (150 teaching hours at standard level, 240 at higher level) plus the DP core; most courses end with written exams',
    totalMarks: 'Grades 1–7 in each of six subjects, plus up to 3 points for theory of knowledge and the extended essay (45 points maximum). The diploma requires at least 24 points and completion of the core.',
    eligibility: 'Open to students aged 16 to 19 at schools authorized to offer the Diploma Programme',
    websiteUrl: 'https://www.ibo.org/programmes/diploma-programme/',
    descriptionEn:
      'The IB Diploma Programme (DP) is a pre-university programme for students aged 16 to 19 at IB-authorized schools. Students take six subjects, at least three and at most four at higher level (HL) and the rest at standard level (SL), plus the DP core: theory of knowledge (TOK), the extended essay and creativity, activity, service (CAS). Each subject is graded 1–7, TOK and the extended essay add up to 3 points, and the diploma needs at least 24 points with the core completed. Most courses end with written exams in the May or November session, alongside coursework; the IB began digital exams in a small number of subjects in 2026. Each university sets its own IB requirements, and the IB notes that a published recognition policy does not guarantee admission.',
    collegesAccepting: [
      'oxford',
      'cambridge',
      'imperial',
      'ucl',
      'lse',
      'harvard',
      'mit',
      'yale',
      'u-toronto',
      'mcgill',
      'eth-zurich',
      'stanford',
      'princeton',
      'columbia',
      'caltech',
      'edinburgh',
      'st-andrews',
      'ritsumeikan-university',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'IB — Diploma Programme (students aged 16 to 19 at authorized schools)', url: 'https://www.ibo.org/programmes/diploma-programme/' },
      { label: 'IB — DP curriculum (six subject groups; 3–4 HL; 150/240 teaching hours; DP core)', url: 'https://www.ibo.org/programmes/diploma-programme/curriculum/' },
      { label: 'IB — understanding DP assessment (grades 1–7; 24-point diploma; up to 3 core points)', url: 'https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/understanding-ib-assessment/' },
      { label: 'IB — DP and CP exam schedule (May and November sessions)', url: 'https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/exam-schedule/' },
      { label: 'IB — assessment and exams (paper and digital exams from 2026)', url: 'https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/' },
      { label: 'IB — university admissions (recognition policies do not guarantee admission)', url: 'https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/university-admissions/' },
      { label: 'University of Oxford — international qualifications (International Baccalaureate)', url: 'https://www.ox.ac.uk/admissions/undergraduate/courses/admissions-requirements/international-qualifications' },
      { label: 'University of Cambridge — Undergraduate Study (entry requirements and assessments)', url: 'https://www.undergraduate.study.cam.ac.uk/applying/admission-assessments' },
      { label: 'Imperial College London — accepted qualifications (International Baccalaureate)', url: 'https://www.imperial.ac.uk/study/apply/undergraduate/entry-requirements/accepted-qualifications/' },
      { label: 'UCL — entry requirements (full IB Diploma accepted)', url: 'https://www.ucl.ac.uk/study/prospective-students/undergraduate/how-apply/entry-requirements' },
      { label: 'LSE — entry requirements (A-levels and IB)', url: 'https://www.lse.ac.uk/study-at-lse/Undergraduate/Prospective-Students/How-to-Apply/entry-requirements' },
      { label: 'University of Toronto — requirements for international high schools (IB Diploma)', url: 'https://future.utoronto.ca/requirements-international-high-schools' },
      { label: 'McGill — International Baccalaureate Diploma requirements', url: 'https://www.mcgill.ca/undergraduate-admissions/apply/requirements/international/ib' },
      { label: 'ETH Zurich — admission prerequisites (International Baccalaureate)', url: 'https://ethz.ch/en/studies/bachelor/application/non-swiss-matriculation-certificate/admission-prerequisites.html' },
      { label: 'Harvard College — application requirements (IB)', url: 'https://college.harvard.edu/admissions/apply/application-requirements' },
      { label: 'MIT Admissions — tests and scores (self-report IB)', url: 'https://mitadmissions.org/apply/firstyear/tests-scores/' },
      { label: 'Yale — standardized testing (AP or IB scores)', url: 'https://admissions.yale.edu/standardized-testing' },
      { label: 'Stanford — first-year testing (IB predicted marks)', url: 'https://admission.stanford.edu/apply/first-year/testing.html' },
      { label: 'Princeton — standardized testing (self-report IB)', url: 'https://admission.princeton.edu/apply/standardized-testing' },
      { label: 'Columbia — testing (IB results)', url: 'https://undergrad.admissions.columbia.edu/apply/process/testing' },
      { label: 'Caltech — first-year application requirements (AP/IB scores)', url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements' },
      { label: 'University of Edinburgh — entry requirements (International Baccalaureate)', url: 'https://study.ed.ac.uk/undergraduate/entry-requirements' },
      { label: 'University of St Andrews — standard qualifications accepted (IB)', url: 'https://www.st-andrews.ac.uk/subjects/entry/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'ucat',
    slug: 'ucat',
    shortName: 'UCAT',
    fullName: 'University Clinical Aptitude Test',
    region: 'uk-ireland',
    // The UCAT universities page lists the NUS and NTU (Singapore) and Thammasat
    // (Thailand) medicine courses among its partner users. See Content Policy §11.4.
    regions: ['uk-ireland', 'east-southeast-asia'],
    domain: 'medicine',
    conductingBody: 'UCAT Consortium',
    frequency: 'Once a year, July to September (2026 window: 13 July – 24 September); one sitting per test cycle',
    // Computer-based at Pearson VUE centres; online proctoring (OnVUE) only on approval.
    mode: 'online',
    duration: 'Just under 2 hours (standard test)',
    totalMarks: '900–2700 (three cognitive subtests, each 300–900), plus a Situational Judgement band (1–4, band 1 highest)',
    eligibility:
      'Applicants to relevant medicine and dentistry courses at UK UCAT Consortium universities and its partner universities abroad. Australian and New Zealand consortium universities accept only the separate UCAT ANZ (same content), and you may not sit both tests in the same year — if you are applying to both regions, sit the UCAT ANZ, whose results UK and partner universities also accept. People affiliated with a UCAT coaching business may not sit it.',
    websiteUrl: 'https://www.ucat.ac.uk',
    costUsd: '£70 for tests taken in the UK / £115 outside the UK (2026 test cycle; set by test location, not nationality); the UCAT Bursary waives the fee for eligible UK candidates',
    descriptionEn:
      'The UCAT is required for relevant medicine and dentistry courses at the 50 UK universities and medical schools on the UCAT Consortium list for 2027 entry; some applicant groups have alternative requirements. A few partner universities abroad also use it, such as NUS and NTU in Singapore and Thammasat in Thailand, while Australian and New Zealand consortium universities accept only the separate UCAT ANZ. It is computer-based and taken at Pearson VUE test centres in the UK and 130+ countries, with online proctoring only for approved candidates. Four sections test verbal reasoning, decision making, quantitative reasoning, and situational judgement (Abstract Reasoning was removed from 2025). For UK entry, results are valid only for the next UCAS admissions cycle (entry the year after the test, or deferred entry a year later); partner universities abroad set their own rules.',
    // Every catalogue unit on the UCAT universities page (updated 22 Nov 2026):
    // 25 UK universities plus the NUS and NTU medical schools. Not 'queens' — that is
    // Queen's University in Canada, not Queen's University Belfast. u-melbourne is
    // on neither the UCAT nor the UCAT ANZ list; unsw uses UCAT ANZ, a separate test.
    collegesAccepting: [
      'kings-college-london',
      'manchester',
      'edinburgh',
      'oxford',
      'cambridge',
      'imperial',
      'ucl',
      'warwick',
      'st-andrews',
      'bristol',
      'glasgow',
      'leeds',
      'birmingham',
      'sheffield',
      'university-of-aberdeen',
      'bangor-university',
      'university-of-exeter',
      'university-of-york',
      'lancaster-university',
      'university-of-liverpool',
      'newcastle-university',
      'university-of-nottingham',
      'queen-mary-university-of-london',
      'university-of-southampton',
      'swansea-university',
      'nus',
      'ntu-sg',
    ],
    sources: [
      { label: 'UCAT Consortium — Test Format & Scoring', url: 'https://www.ucat.ac.uk/about-ucat/test-format-and-scoring/' },
      { label: 'UCAT Consortium — FAQs (fees)', url: 'https://www.ucat.ac.uk/faqs/' },
      { label: 'UCAT — results', url: 'https://www.ucat.ac.uk/results/ucat-results/' },
      { label: 'UCAT Consortium — UCAT 2026 test dates', url: 'https://www.ucat.ac.uk/about-ucat/ucat-test-dates/' },
      { label: 'UCAT Consortium — eligibility (UCAT vs UCAT ANZ; test centres in 130+ countries)', url: 'https://www.ucat.ac.uk/about-ucat/eligibility/' },
      { label: 'UCAT Consortium — UCAT universities (UK and partner list)', url: 'https://www.ucat.ac.uk/about-ucat/universities/' },
      { label: 'UCAT Consortium — UCAT essentials (computer-based, Pearson test centres)', url: 'https://www.ucat.ac.uk/about-ucat/ucat-essentials/' },
      { label: 'UCAT Consortium — OnVUE online proctored testing', url: 'https://www.ucat.ac.uk/about-ucat/eligibility/onvue-testing/' },
      { label: 'UCAT ANZ Consortium — universities', url: 'https://www.ucat.edu.au/about-ucat-anz/universities/' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-11-28',
  },

  // ─────────────────────────── Europe ───────────────────────────
  {
    id: 'testas',
    slug: 'testas',
    shortName: 'TestAS',
    fullName: 'Test für Ausländische Studierende (Test for Academic Studies)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'g.a.s.t. (Gesellschaft für Akademische Studienvorbereitung und Testentwicklung e. V.)',
    frequency: 'Several dates a year in two formats. The 2027 worldwide schedule lists paper-based sittings on 25 February, 24 April and 23 October, and digital sittings on 18 March, 15 June and 25 November.',
    mode: 'both',
    duration: 'About 3.5 hours including breaks (digital) or about 4.5 hours including breaks (paper-based)',
    totalMarks: 'Digital: TestAS Score 0–200 for each module and 0–400 overall, plus a percentile rank (1–100). Paper-based: standard score 70–130 and percentile rank (1–100), reported separately for the Core Test and the Subject Module.',
    eligibility: 'Anyone planning an undergraduate degree at a German university; taken in German or English at a licensed test centre',
    websiteUrl: 'https://www.testas.de',
    costUsd: 'Set by g.a.s.t. in three country price groups; the price for your country is shown when you register online (no worldwide figure is published)',
    descriptionEn:
      'TestAS (Test for Academic Studies) is g.a.s.t.’s aptitude test for international applicants to undergraduate programmes at German universities. It combines a Core Module (digital) or Core Test (paper-based), which measures general study-related cognitive abilities. It adds one Subject Module: Humanities, Cultural Studies and Social Sciences; Engineering; Mathematics, Computer Science and Natural Sciences; or Economics. Life Sciences and Medicine are also offered in the digital format. You take it in German or English at a licensed test centre. Many German universities use TestAS in admission and some require it, but each decides whether and how the result counts, so check the university’s own admission page. In China it can only be taken within the APS procedure, and in Vietnam it is mandatory in the APS procedure for applicants without a university degree; in India it matters where a German university requires it. The certificate has no expiry date.',
    // Heidelberg's BSc Biosciences scores TestAS points for overseas applicants (30 Sep 2026).
    // No TUM or LMU page read that day shows TestAS used in admission — re-add only with one.
    collegesAccepting: ['heidelberg'],
    sources: [
      // The g.a.s.t. schedule lists the 2027 dates — re-check it each year.
      { label: 'TestAS (g.a.s.t.) — official site', url: 'https://www.testas.de/en' },
      { label: 'TestAS — structure of the digital TestAS (Core Module; six Subject Modules)', url: 'https://www.testas.de/en/teilnehmende/the-digital-testas/structure-of-the-digital-testas' },
      { label: 'TestAS — structure of the paper-based TestAS (Core Test 110 min; Subject Module ~150 min)', url: 'https://www.testas.de/en/teilnehmende/the-paper-based-testas/structure-of-the-paper-based-testas' },
      { label: 'TestAS — evaluation of the digital TestAS (0–200 per module, 0–400 overall, percentile rank)', url: 'https://www.testas.de/en/teilnehmende/the-digital-testas/evaluation-of-the-digital-testas' },
      { label: 'TestAS — evaluation of the paper-based TestAS (standard score 70–130, percentile rank)', url: 'https://www.testas.de/en/teilnehmende/the-paper-based-testas/evaluation-of-the-paper-based-testas' },
      { label: 'TestAS — FAQ general (durations; three country price groups)', url: 'https://www.testas.de/en/participants/my-testas/faq/faq-general' },
      { label: 'TestAS — FAQ registration (Subject Modules by format)', url: 'https://www.testas.de/en/participants/my-testas/faq/faq-registration' },
      { label: 'TestAS — FAQ results and certificates (no expiry; weighting varies by university)', url: 'https://www.testas.de/en/participants/my-testas/faq/faq-results-and-certificates' },
      { label: 'TestAS — dates and registration (China, Vietnam, India APS notes)', url: 'https://www.testas.de/en/participants/my-testas/testas-dates-and-registration' },
      { label: 'g.a.s.t. — TestAS worldwide exam dates (2026–2027)', url: 'https://www.gast.de/portal/center-search/center-search/testas/exams/worldwide?lang=en' },
      { label: 'TestAS — TestAS for admission to a German university', url: 'https://www.testas.de/en/participants/my-testas/with-the-testas-to-a-german-university' },
      { label: 'TestAS — imprint (g.a.s.t.)', url: 'https://www.testas.de/en/imprint' },
      { label: 'Heidelberg University, Faculty of Biosciences — BSc Biosciences application (TestAS points in selection)', url: 'https://www.bio.uni-heidelberg.de/en/study-and-teaching/study-programmes/bsc-biosciences/application' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'testdaf',
    slug: 'testdaf',
    shortName: 'TestDaF',
    fullName: 'Test Deutsch als Fremdsprache',
    region: 'europe',
    domain: 'language',
    conductingBody: 'TestDaF-Institut, run by g.a.s.t. (Gesellschaft für Akademische Studienvorbereitung und Testentwicklung e. V.)',
    frequency: 'Many dates a year in two formats. The 2027 worldwide schedule lists 8 digital dates and 6 paper-based dates; in China you register through the NEEA.',
    mode: 'both',
    duration: 'Paper-based: 3 hours 15 minutes of test time (Reading 60, Listening 40, Writing 60, Speaking 35 minutes), with a break after each part. Digital: about 55, 40, 60 and 35 minutes for the four parts.',
    totalMarks: 'TDN 3, TDN 4 or TDN 5 (or below TDN 3) for each of the four parts, with no overall grade; the digital test also reports 0–20 points per part. TDN 3–5 correspond to CEFR B2–C1.',
    eligibility: 'Anyone who registers with a valid passport or national ID. Used by applicants who must prove German for study in Germany because their university entrance qualification was not obtained at a German-language institution.',
    websiteUrl: 'https://www.testdaf.de',
    costUsd: 'In Germany: €215 (paper-based) or €210 (digital). Elsewhere the price depends on which of three country price groups applies; the test centre or online registration shows it. In China the fee is paid to the NEEA.',
    descriptionEn:
      'TestDaF (Test Deutsch als Fremdsprache) is the German-language test for international applicants to German universities, run by the TestDaF-Institut of g.a.s.t. It has four parts (Reading, Listening, Writing and Speaking). Each part is rated separately at TDN 3, 4 or 5 (levels mapped to CEFR B2–C1), with no overall grade. It is taken on computer or on paper at licensed test centres. The TestDaF-Institut states that all German universities recognize the certificate. Under the German universities’ language-test framework (RO-DT), TDN 4 in all four parts counts as proof of German for unrestricted admission to all degree programmes. Some programmes accept lower levels, so check your course. Other accepted proofs include DSH-2, telc Deutsch C1 Hochschule and Goethe-Zertifikat C2. The certificate does not expire, though some universities accept only recent proof.',
    collegesAccepting: ['tu-munich', 'lmu-munich', 'heidelberg', 'charite-berlin', 'university-of-innsbruck', 'graz-university-of-technology'],
    sources: [
      // testdaf.de/en answered HTTP 500 on 30 Sep 2026, so the German pages are cited. The g.a.s.t. schedule lists the 2027 dates — re-check it each year.
      { label: 'TestDaF (g.a.s.t. / TestDaF-Institut) — official site', url: 'https://www.testdaf.de/de/' },
      { label: 'TestDaF — FAQ general (formats, parts, timings, TDN, prices)', url: 'https://www.testdaf.de/de/teilnehmende/mein-testdaf/faq/faq-allgemein/' },
      { label: 'TestDaF — FAQ registration (ID requirement; deadlines)', url: 'https://www.testdaf.de/de/teilnehmende/mein-testdaf/faq/faq-anmeldung/' },
      { label: 'TestDaF — FAQ results and certificate (valid indefinitely; CEFR B2–C1)', url: 'https://www.testdaf.de/de/teilnehmende/mein-testdaf/faq/faq-ergebnisse-und-zertifikat/' },
      { label: 'TestDaF — structure of the digital TestDaF', url: 'https://www.testdaf.de/de/teilnehmende/der-digitale-testdaf/aufbau-des-digitalen-testdaf/' },
      { label: 'TestDaF — evaluation of the digital TestDaF (0–20 points per part)', url: 'https://www.testdaf.de/de/teilnehmende/der-digitale-testdaf/auswertung-des-digitalen-testdaf/' },
      { label: 'TestDaF — structure of the paper-based TestDaF (3 h 15 min test time)', url: 'https://www.testdaf.de/de/teilnehmende/der-papierbasierte-testdaf/aufbau-des-papierbasierten-testdaf/' },
      { label: 'TestDaF — proof of German for study (RO-DT: TDN 4 in all parts)', url: 'https://www.testdaf.de/de/hochschulen/der-testdaf-und-hochschulen/nachweis-der-deutschkenntnisse-fuer-das-studium/' },
      { label: 'TestDaF — with TestDaF to a German university (recognised by all German universities)', url: 'https://www.testdaf.de/de/teilnehmende/mein-testdaf/mit-dem-testdaf-an-eine-deutsche-hochschule/' },
      { label: 'TestDaF — dates and registration (China via NEEA)', url: 'https://www.testdaf.de/de/teilnehmende/mein-testdaf/testdaf-termine-und-anmeldung/' },
      { label: 'g.a.s.t. — TestDaF worldwide exam dates (2026–2027)', url: 'https://www.gast.de/portal/center-search/center-search/exams/worldwide' },
      { label: 'TestDaF — imprint (g.a.s.t., operator of the TestDaF-Institut)', url: 'https://www.testdaf.de/de/impressum/' },
      { label: 'TUM — language certificates (TestDaF level 4; DSH-2; telc C1 Hochschule; Goethe C2)', url: 'https://www.tum.de/en/studies/application/application-info-portal/admission-requirements/language-certificates' },
      { label: 'LMU Munich — German proficiency (DSH 2; TestDaF level 4 in all sections; telc C1)', url: 'https://www.lmu.de/en/study/degree-students/prerequisites/german-proficiency/' },
      { label: 'Heidelberg University — language requirements for international students (TestDaF TDN 4; DSH-2; Goethe C2)', url: 'https://www.uni-heidelberg.de/en/study/advisory-services/learning-languages/language-requirements-for-international-students' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-12-06',
  },

  // ─────────────────────────── Global English tests ───────────────────────────
  {
    id: 'ielts',
    slug: 'ielts',
    shortName: 'IELTS',
    fullName: 'International English Language Testing System',
    region: 'global',
    domain: 'language',
    conductingBody: 'British Council / IDP IELTS / Cambridge University Press & Assessment',
    // The 48-a-year figure was the paper-test schedule, withdrawn from mid-2026.
    frequency: 'Year-round (test dates and session times vary by test centre)',
    // ielts.org: from mid-2026 "All IELTS tests will be delivered on computer" (timing
    // varies by market). "Writing on Paper" = handwritten Writing on the computer test
    // (selected countries), and IELTS Online is taken at home — the medium is computer.
    mode: 'online',
    duration: '2 hours 45 minutes',
    totalMarks: 'Band score 0–9',
    eligibility:
      'No academic prerequisite; bring valid photo ID (passport or national identity card, depending on the country). Under-18s need parental consent, and IELTS Online is for ages 18 and above',
    websiteUrl: 'https://www.ielts.org',
    // Priced locally — a single US$ range would need invented exchange rates.
    costUsd: 'IELTS Academic and General Training: set by country and centre, e.g. USA USD 325–330 from 1 Oct 2026 (USD 285 before), India INR 19,000 and most Australian centres AUD 490 (2026), UK GBP 235 (Bristol); IELTS for UKVI is priced separately (e.g. India INR 19,250)',
    descriptionEn:
      'IELTS Academic is accepted for university admission in the UK, Australia, Canada, New Zealand, the USA and Europe; each university sets its own English-language requirement and minimum band score, so check its official admissions page. At a test centre it is taken on computer — the paper-based test is being withdrawn from mid-2026, with timing varying by market — and some countries offer a handwritten Writing on Paper option. In some countries IELTS Academic can also be taken as IELTS Online, at home with remote proctoring; each university decides whether to accept an online result, and IELTS Online is not accepted for immigration purposes. The IELTS partners recommend that institutions accept a result for a maximum of two years.',
    collegesAccepting: [
      'oxford',
      'cambridge',
      'imperial',
      'u-toronto',
      'mcgill',
      'u-melbourne',
      'eth-zurich',
      'tu-delft',
      'uc-berkeley',
      'ucla',
      'uc-davis',
      'uc-santa-barbara',
      'uc-santa-cruz',
      'uc-riverside',
      'uc-merced',
      'san-diego-state-university',
      'cal-state-long-beach',
      'cal-poly-san-luis-obispo',
      'abo-akademi-university',
      'turku-university-of-applied-sciences',
      'graz-university-of-technology',
      'royal-roads-university',
      'astana-it-university',
      'ritsumeikan-university',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'IELTS — Academic test format', url: 'https://ielts.org/take-a-test/test-types/ielts-academic-test' },
      { label: 'IELTS — verifying IELTS results (validity period)', url: 'https://ielts.org/organisations/ielts-for-organisations/verifying-ielts-results' },
      { label: 'IELTS — about IELTS (joint owners)', url: 'https://ielts.org/about-ielts' },
      { label: 'IELTS — updates to IELTS test delivery (paper-based test withdrawn from mid-2026)', url: 'https://ielts.org/news-and-insights/updates-to-ielts-test-delivery' },
      { label: 'IELTS — ways to take IELTS (computer, Writing on Paper, IELTS Online)', url: 'https://ielts.org/take-a-test/why-choose-ielts/ways-to-take-ielts' },
      { label: 'IELTS — IELTS Online (Academic only, 18+, not for immigration)', url: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-online' },
      { label: 'IELTS — understanding IELTS scoring (0–9 band scale)', url: 'https://ielts.org/organisations/ielts-for-organisations/understanding-ielts-scoring' },
      { label: 'IELTS — who accepts IELTS', url: 'https://ielts.org/take-a-test/why-choose-ielts/who-accepts-ielts' },
      { label: 'IELTS — US test centre fees (USD 285; USD 325 from 1 Oct 2026), ELS Houston', url: 'https://ielts.org/test-centres/els-language-centers-houston' },
      { label: 'IELTS — US test centre fee (USD 330 from 1 Oct 2026; USD 285 before), ELS Cleveland', url: 'https://ielts.org/test-centres/els-cleveland' },
      { label: 'IELTS — IELTS in the USA (test dates and times each month)', url: 'https://ielts.org/ielts-usa' },
      { label: 'IELTS — UK test centre fee (GBP 235), British Council Bristol', url: 'https://ielts.org/test-centres/british-council-bristol-international-house-trust-assessment-ihta' },
      { label: 'IDP IELTS India — IELTS test fee 2026 (INR 19,000; UKVI INR 19,250)', url: 'https://ieltsidpindia.com/information/ielts-test-fee' },
      { label: 'IDP IELTS India — FAQ (available throughout the year)', url: 'https://ieltsidpindia.com/information/faq' },
      { label: 'IDP IELTS Australia — how much does IELTS cost? (AUD 490, 2026)', url: 'https://ielts.com.au/australia/prepare/article-how-much-does-ielts-cost' },
      { label: 'IDP IELTS Australia — who can take IELTS', url: 'https://ielts.com.au/australia/about/what-is-ielts/ielts-faq/who-can-take-ielts' },
      { label: 'British Council IELTS — FAQs (fee varies by location)', url: 'https://takeielts.britishcouncil.org/what-is-ielts/frequently-asked-questions' },
      { label: 'British Council IELTS — how to book (photo ID; consent under 18)', url: 'https://takeielts.britishcouncil.org/book-ielts-test/how-to-book' },
      { label: 'UC Admissions — English language proficiency (IELTS, TOEFL and the Duolingo English Test among the accepted routes)', url: 'https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/english-language-proficiency.html' },
    ],
    lastVerified: '2026-09-29',
    // uc-berkeley and ucla added to collegesAccepting on 30 Sep 2026 from the UC
    // Admissions source above; the rest of the record was not re-checked (§5).
    contentUpdated: '2026-12-06',
  },
  {
    id: 'toefl',
    slug: 'toefl',
    shortName: 'TOEFL iBT',
    fullName: 'Test of English as a Foreign Language (Internet-Based Test)',
    region: 'global',
    domain: 'language',
    conductingBody: 'ETS (Educational Testing Service)',
    frequency: 'Offered more than 170 times a year at test centres (Home Edition: 24 hours a day, 4 days a week)',
    mode: 'online',
    duration: 'About 2 hours',
    totalMarks: '1–6 in 0.5 steps (CEFR-aligned, for tests from 21 Jan 2026); until January 2028 score reports also show a comparable 0–120 overall score',
    eligibility: 'No age limit or published prerequisite (the content is at first-year university level); unlimited retakes, but not more than once in any 3-day period',
    websiteUrl: 'https://www.ets.org/toefl',
    costUsd: 'US$170–US$475 by test location (e.g. USA US$270, UK US$260, Canada US$249, India US$173), as listed on ets.org in September 2026, during the 2026–27 testing year; local taxes may be added in some locations',
    descriptionEn:
      'ETS says TOEFL iBT scores are accepted by more than 13,500 universities and other institutions in over 160 countries, including every university in the United States, Canada, the UK, Australia, New Zealand and Ireland. It is taken on computer at a test centre or as the TOEFL iBT Home Edition, the same test at home with a live human proctor. Check availability for your location on ets.org. Each university sets its own score requirement. ETS notes that a school which asked for 100 on the old 0–120 scale may now ask for 5 on the 1–6 scale. One that asked for 80 may ask for 4. Scores are valid for two years from the test date.',
    collegesAccepting: [
      'mit',
      'harvard',
      'stanford',
      'u-toronto',
      'mcgill',
      'oxford',
      'eth-zurich',
      'uc-berkeley',
      'ucla',
      'uc-davis',
      'uc-santa-barbara',
      'uc-santa-cruz',
      'uc-riverside',
      'uc-merced',
      'san-diego-state-university',
      'cal-state-long-beach',
      'cal-poly-san-luis-obispo',
      'abo-akademi-university',
      'turku-university-of-applied-sciences',
      'graz-university-of-technology',
      'royal-roads-university',
      'astana-it-university',
      'ritsumeikan-university',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'ETS — TOEFL iBT test content', url: 'https://www.ets.org/toefl/test-takers/ibt/about/content.html' },
      { label: 'ETS — TOEFL iBT score scale update (Jan 2026)', url: 'https://www.ets.org/toefl/institutions/ibt/score-scale-update.html' },
      { label: 'ETS — TOEFL iBT score reports FAQ', url: 'https://www.ets.org/toefl/test-takers/ibt/faq/score-reports.html' },
      { label: 'ETS — About TOEFL iBT FAQ (acceptance, age policy)', url: 'https://www.ets.org/toefl/test-takers/ibt/faq/about-toefl-ibt.html' },
      { label: 'ETS — TOEFL iBT testing options (test centre dates, Home Edition)', url: 'https://www.ets.org/toefl/test-takers/ibt/about/testing-options.html' },
      { label: 'ETS — TOEFL iBT registration fees by test location', url: 'https://www.ets.org/toefl/test-takers/ibt/register/fees.html' },
      { label: 'ETS — TOEFL iBT Information Bulletin 2026–27 (retake policy) (PDF)', url: 'https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-bulletin.pdf' },
      { label: 'UC Admissions — English language proficiency (IELTS, TOEFL and the Duolingo English Test among the accepted routes)', url: 'https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/english-language-proficiency.html' },
    ],
    lastVerified: '2026-09-29',
    // uc-berkeley and ucla added to collegesAccepting on 30 Sep 2026 from the UC
    // Admissions source above; the rest of the record was not re-checked (§5).
    contentUpdated: '2026-12-06',
  },
  {
    id: 'duolingo',
    slug: 'duolingo-english-test',
    shortName: 'Duolingo',
    fullName: 'Duolingo English Test',
    region: 'global',
    domain: 'language',
    conductingBody: 'Duolingo, Inc.',
    // The /exams listing card cuts frequency at the first '(' — keep the availability caveat before it.
    frequency: 'On demand, online at any time, though not in every country (up to 3 test purchases in any 30-day period; wait for your result before retesting)',
    mode: 'online',
    duration: 'About 1 hour',
    totalMarks: '10–160',
    eligibility:
      "Accepted ID required (a government-issued photo ID, or an official UNHCR refugee or asylum-seeker certificate); under-13s — or anyone below their country's age for parental consent — need a parent's or guardian's permission",
    websiteUrl: 'https://englishtest.duolingo.com',
    // Duolingo publishes no fee page; the price is stated in its own posts and shown at checkout.
    costUsd: 'US$70 per test (stated by Duolingo, Sep 2026); confirm the final price at checkout',
    descriptionEn:
      "A computer-adaptive English test taken online at home on a Windows or Mac computer, with results within two days (within 12 hours with the paid Faster Results option). You need the Duolingo English Test (DET) desktop app, a webcam, a microphone and speakers, and a smartphone as a second camera. Duolingo says the test is accepted by 6,500+ institutions worldwide. Acceptance and minimum scores vary by university, programme and level. For example, in Duolingo's own accepting-institutions search, Georgia Tech and the University of Toronto list it for undergraduate admission only. Check each institution's own English-requirements page. The certificate is valid for two years from the test date.",
    // tu-delft and kth list no Duolingo English Test among their accepted English tests.
    // Duolingo's institution search (29 Sep 2026): georgia-tech and u-toronto list it
    // for undergraduate admission only — the description says so; cmu's graduate CS
    // programmes treat it as supplementary. uc-berkeley and ucla: UC Admissions'
    // first-year (undergraduate) English-proficiency page lists it (30 Sep 2026).
    collegesAccepting: [
      'nyu',
      'cmu',
      'georgia-tech',
      'u-toronto',
      'ubc',
      'uc-berkeley',
      'ucla',
      'uc-davis',
      'uc-santa-barbara',
      'uc-santa-cruz',
      'uc-riverside',
      'uc-merced',
      'san-diego-state-university',
      'cal-state-long-beach',
      'cal-poly-san-luis-obispo',
      'royal-roads-university',
      'ritsumeikan-university',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'Duolingo English Test — Understand scoring', url: 'https://englishtest.duolingo.com/scores' },
      { label: 'Duolingo English Test — Test takers', url: 'https://englishtest.duolingo.com/test_takers' },
      { label: 'Duolingo English Test — Terms of Service (test results expiration)', url: 'https://englishtest.duolingo.com/terms_of_service' },
      { label: 'Duolingo English Test — accepting institutions', url: 'https://englishtest.duolingo.com/test_takers/accepting_institutions' },
      { label: 'DET Help Center — test structure', url: 'https://testcenter.zendesk.com/hc/en-us/articles/39104891663245-Test-Structure' },
      { label: 'DET Help Center — how long does it take to receive my results?', url: 'https://testcenter.zendesk.com/hc/en-us/articles/360010859652-How-long-does-it-take-to-receive-my-results' },
      { label: 'DET Help Center — how often can I take the test?', url: 'https://testcenter.zendesk.com/hc/en-us/articles/360011075451-How-often-can-I-take-the-Duolingo-English-Test' },
      { label: 'DET Help Center — accepted identification', url: 'https://testcenter.zendesk.com/hc/en-us/articles/41633131179917-Accepted-Identification' },
      { label: 'DET Help Center — taking the test under 13 (or below the country consent age)', url: 'https://testcenter.zendesk.com/hc/en-us/articles/360056049632-Can-I-take-the-Duolingo-English-Test-if-I-am-under-13-years-old' },
      // Bare article id on purpose: the page names the one country where the test is
      // unavailable, and the record states the fact without naming it (§4.D).
      { label: 'DET Help Center — a country where the test is not available', url: 'https://testcenter.zendesk.com/hc/en-us/articles/48404390966925' },
      { label: 'DET Help Center — devices and operating systems', url: 'https://testcenter.zendesk.com/hc/en-us/articles/5297715242125-What-devices-and-operating-systems-can-I-use-to-take-the-Duolingo-English-Test' },
      { label: 'Duolingo English Test blog — test price (US$70, Sep 2026)', url: 'https://blog.englishtest.duolingo.com/us-engineering-programs-accept-duolingo-english-test/' },
      { label: 'Duolingo English Test blog — setup: secondary camera and desktop app', url: 'https://blog.englishtest.duolingo.com/duolingo-english-test-setup-secondary-camera-room-scan/' },
      { label: 'UC Admissions — English language proficiency (IELTS, TOEFL and the Duolingo English Test among the accepted routes)', url: 'https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/english-language-proficiency.html' },
    ],
    lastVerified: '2026-09-29',
    // uc-berkeley and ucla added to collegesAccepting on 30 Sep 2026 from the UC
    // Admissions source above; the rest of the record was not re-checked (§5).
    contentUpdated: '2026-12-06',
  },
  {
    id: 'pte',
    slug: 'pte-academic',
    shortName: 'PTE Academic',
    fullName: 'Pearson Test of English Academic',
    region: 'global',
    domain: 'language',
    conductingBody: 'Pearson',
    frequency: 'Regular test dates at 500+ test centres in over 115 countries (check availability at your nearest centre)',
    // Computer-based, and only at an authorised test centre — never at home.
    mode: 'online',
    duration: 'About 2 hours',
    totalMarks: '10–90',
    eligibility:
      "Pearson publishes no academic prerequisite. Bring a valid passport on test day (other IDs only in the cases Pearson's identification policy lists); under-18s need a parent's or guardian's consent",
    websiteUrl: 'https://www.pearsonpte.com',
    // Priced locally — a single US$ range would need invented exchange rates.
    costUsd: 'Set by country, e.g. USA US$265, UK £230, Canada CA$360, Australia AU$499, India ₹18,900, Germany €270 (Pearson list prices, Sep 2026)',
    descriptionEn:
      "A computer-based English test taken only at an authorised PTE test centre — it cannot be taken at home — with results typically within two business days (sometimes up to five). According to Pearson, it is accepted by 4,000+ universities and colleges worldwide. These include virtually all universities in Australia, Canada, New Zealand and the UK, and widely across the US. It is also accepted by Australia's Department of Home Affairs and Immigration New Zealand for visas that require an English test. For UK visas for study below degree level, or at places that are not Higher Education Institutions, Pearson points to the separate PTE Academic UKVI. Each university and visa authority sets its own minimum score. The Score Report is valid for two years from the test date.",
    collegesAccepting: ['u-melbourne', 'u-sydney', 'unsw', 'imperial', 'manchester', 'abo-akademi-university', 'turku-university-of-applied-sciences', 'graz-university-of-technology', 'royal-roads-university', 'ritsumeikan-university'],
    sources: [
      { label: 'Pearson — PTE Academic', url: 'https://www.pearsonpte.com/pte-academic' },
      { label: 'Pearson PTE — help centre, scoring', url: 'https://www.pearsonpte.com/help-center/scoring/' },
      { label: 'Pearson PTE — test centres and fees (price finder)', url: 'https://www.pearsonpte.com/test-centers-and-fees/' },
      { label: 'Pearson PTE — help centre, PTE Academic FAQs (score range, institution requirements)', url: 'https://www.pearsonpte.com/help-center/general-faqs/pte-academic/' },
      { label: 'Pearson PTE — identification policy', url: 'https://www.pearsonpte.com/policy-center/identification-policy/' },
      { label: 'Pearson PTE — help centre, booking and managing your test (under-18 consent)', url: 'https://www.pearsonpte.com/help-center/booking-managing-test/' },
      { label: 'Pearson PTE — PTE Academic test taker handbook (PDF)', url: 'https://www.pearsonpte.com/content/dam/ELL/pte/pearsonpte/pdfs/test-taker-handbook-pte-academic.pdf' },
      { label: 'GOV.UK — Student visa: knowledge of English', url: 'https://www.gov.uk/student-visa/knowledge-of-english' },
    ],
    lastVerified: '2026-09-29',
    contentUpdated: '2026-12-06',
  },

  // ─────────────────────────── India ───────────────────────────
  {
    id: 'jee-main',
    slug: 'jee-main',
    shortName: 'JEE Main',
    fullName: 'Joint Entrance Examination Main',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'National Testing Agency (NTA)',
    frequency: 'Two sessions a year (JEE (Main) 2026: 21–30 January and 2–9 April 2026)',
    mode: 'online',
    duration: '3 hours (Paper 1, B.E./B.Tech.)',
    totalMarks: '300 (Paper 1: 75 questions; +4 for a correct answer, −1 for a wrong one)',
    eligibility: 'For JEE (Main) 2026: passed Class 12 (or equivalent) in 2024 or 2025, or sitting it in 2026; no age limit. Admission rules are separate — for Paper 1 programmes at the NITs, IIITs and other GFTIs (through JoSAA/CSAB), Class 12 with Physics, Mathematics, a language, one of Chemistry, Biotechnology, Biology or a technical vocational subject, and one other subject, plus at least 75% aggregate (65% for SC, ST and PwD) or a place in the category-wise top 20 percentile of the board.',
    websiteUrl: 'https://jeemain.nta.nic.in',
    costUsd: 'JEE (Main) 2026, per session, one paper, centres in India: ₹1,000 (General, male); ₹900 (Gen-EWS/OBC-NCL, male); ₹800 (female, General/Gen-EWS/OBC-NCL); ₹500 (SC, ST, PwD/PwBD, third gender). Centres outside India: ₹5,000 (General, male). Processing charges and GST are extra',
    descriptionEn:
      'JEE (Main) is the NTA\'s entrance test for undergraduate engineering at the NITs, IIITs, other centrally funded technical institutions and institutions in participating states (Paper 1, B.E./B.Tech.). Paper 2 is for B.Arch. and B.Planning. It is also the eligibility test for JEE (Advanced), the route to the IITs. It runs in two sessions a year, and the better of a candidate\'s two total NTA scores counts for the rank. Paper 1 is a three-hour computer-based test in Physics, Chemistry and Mathematics — 75 questions for 300 marks — offered in 13 languages at centres in India and abroad; seats are then allocated through JoSAA and CSAB.',
    collegesAccepting: [
      'nit-trichy',
      'nit-surathkal',
      'nit-rourkela',
      'nit-calicut',
      'mnnit-allahabad',
      'mnit-jaipur',
      'iiit-hyderabad',
      'iiit-allahabad',
      'iiit-delhi',
      'iiit-bangalore',
      'iiitdm-jabalpur',
      'nsut-delhi',
      'coep-pune',
      'daiict-gandhinagar',
      'jamia-millia-islamia',
    ],
    sources: [
      // Per-cycle document: the JEE (Main) 2027 bulletin replaces it — re-check dates, fee, eligibility and the admission criteria then.
      { label: 'NTA — JEE (Main) official portal', url: 'https://jeemain.nta.nic.in/' },
      { label: 'NTA — JEE (Main) 2026 Information Bulletin (dates at a glance, fee table, §2.4 pattern, §2.5 duration, §3 eligibility, §5.8.1 NIT+ admission criteria) (PDF)', url: 'https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/11/202511021649722475.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'jee-advanced',
    slug: 'jee-advanced',
    shortName: 'JEE Advanced',
    fullName: 'Joint Entrance Examination Advanced',
    region: 'india',
    domain: 'engineering',
    // The 2026 brochure names IIT Roorkee as organising institute, with seven
    // zonal coordinating IITs; it does not describe a rotation, so none is claimed.
    conductingBody: 'IITs (organising institute for 2026: IIT Roorkee)',
    frequency: 'Once a year (2026: 17 May, both papers the same day)',
    mode: 'online',
    duration: '6 hours (2 papers × 3 hours)',
    // Not fixed in advance — the brochure says the marking scheme is given in the
    // paper's instructions. 360 is the 2026 total: the section maxima printed in
    // the two published papers add up to 180 each (read 30 Sep 2026).
    totalMarks: '360 in 2026 (180 per paper); the marking scheme is set in each year’s papers',
    eligibility:
      'Indian nationals and OCI/PIO (I) candidates must be among the top 2,50,000 in the JEE (Main) B.E./B.Tech. paper and meet the other conditions (age, the year they first sat Class 12 with Physics, Chemistry and Mathematics, and no earlier IIT admission); foreign nationals and OCI/PIO (F) candidates register directly, without JEE (Main), subject to their own age and Class 12 conditions. A maximum of two attempts, in two consecutive years.',
    websiteUrl: 'https://jeeadv.ac.in',
    costUsd: 'JEE (Advanced) 2026, centres in India: ₹3,200 for Indian nationals and OCI/PIO (I) candidates (₹1,600 for female, SC, ST and PwD candidates); foreign nationals USD 100 if residing in a SAARC country, USD 200 otherwise. Centres outside India: USD 200–300. Bank and gateway charges are extra',
    descriptionEn:
      'JEE (Advanced) is the entrance exam for undergraduate programmes at the 23 IITs, with seats allocated through JoSAA. Indian candidates must first rank among the top 2,50,000 in JEE (Main); foreign nationals register directly and compete for supernumerary seats, up to 10% of each programme’s seats. It is a computer-based test of two compulsory three-hour papers, each with Physics, Chemistry and Mathematics sections.',
    collegesAccepting: [
      'iit-bombay',
      'iit-delhi',
      'iit-madras',
      'iit-kanpur',
      'iit-kharagpur',
      'iisc-bangalore',
      'iit-roorkee',
      'iit-guwahati',
      'iit-hyderabad',
      'iit-indore',
      'iit-bhu-varanasi',
      'iit-bhubaneswar',
    ],
    sources: [
      { label: 'JEE Advanced — official site (organising IIT)', url: 'https://jeeadv.ac.in/' },
      // Per-cycle document: the 2026 brochure moved to the official archive when the 2027 portal opened.
      { label: 'JEE (Advanced) — Official Archive (2026 Information Brochure and question papers)', url: 'https://jeeadv.ac.in/archive.html' },
      { label: 'JEE (Advanced) 2026 — Paper 1 (section maximum marks) (PDF)', url: 'https://jeeadv.ac.in/documents/p1_english.pdf' },
      { label: 'JEE (Advanced) 2026 — Paper 2 (section maximum marks) (PDF)', url: 'https://jeeadv.ac.in/documents/p2_english.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'neet-ug',
    slug: 'neet-ug',
    shortName: 'NEET UG',
    fullName: 'National Eligibility cum Entrance Test (Undergraduate)',
    region: 'india',
    domain: 'medicine',
    conductingBody: 'National Testing Agency (NTA)',
    frequency: 'Once a year, in a single shift (NEET (UG) 2026: scheduled for 3 May; NTA cancelled that sitting and held the examination again on 21 June 2026)',
    mode: 'offline',
    duration: '3 hours',
    totalMarks: '720 (180 questions × 4 marks; −1 for a wrong answer)',
    eligibility: 'At least 17 years old on or before 31 December of the exam year; no upper age limit. Class 12 (or equivalent) with Physics, Chemistry, Biology/Biotechnology and English — candidates still sitting Class 12 may take the test but must pass before the first counselling round. To be eligible for admission, a candidate must score at or above the 50th percentile (40th for SC, ST and OBC; 45th for general and Gen-EWS candidates with benchmark disabilities, 40th for SC/ST/OBC candidates with benchmark disabilities).',
    websiteUrl: 'https://neet.nta.nic.in',
    costUsd: 'NEET (UG) 2026: ₹1,700 (General); ₹1,600 (General-EWS/OBC-NCL); ₹1,000 (SC, ST, PwBD/PwD, third gender) for centres in India; ₹9,500 for centres outside India. Processing charges and GST are extra',
    descriptionEn:
      'NEET (UG) is the single uniform entrance test, required by law, for admission to MBBS, BDS, BAMS, BUMS, BSMS and BHMS courses at all medical institutions in India. This includes AIIMS and JIPMER. Its results are also used for B.Sc. (Hons) Nursing and for veterinary (BVSc & AH) seats under the VCI\'s 15% quota. Indian citizens and OCI cardholders who intend to study undergraduate medicine or dentistry abroad must also qualify in it. It is a three-hour pen-and-paper test in a single shift: 180 multiple-choice questions (Physics 45, Chemistry 45, Biology 90) for 720 marks, in 13 languages. The NTA publishes ranks; the MCC counsels for MBBS and BDS seats in the All India quota, AIIMS, JIPMER and central and deemed universities, AACCC for the AYUSH All India quota, and state authorities for state-quota seats.',
    collegesAccepting: [
      'aiims-delhi',
      'aiims-jodhpur',
      'aiims-bhubaneswar',
      'aiims-rishikesh',
      'banaras-hindu-university',
      'jipmer-puducherry',
      'jamia-millia-islamia',
      'aligarh-muslim-university',
      'manipal-academy-of-higher-education',
    ],
    sources: [
      // Per-cycle documents: the NEET (UG) 2027 bulletin replaces them — re-check fee, dates, eligibility and percentiles then.
      { label: 'NTA — NEET (UG) official portal', url: 'https://neet.nta.nic.in/' },
      { label: 'NTA — NEET (UG) 2026 Information Bulletin (dates, fee, pattern, mode, eligibility Ch. 6, counselling Ch. 7, qualifying percentiles Ch. 8) (PDF)', url: 'https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/02/202602231394640855.pdf' },
      { label: 'NTA — press release, 12 May 2026: decision on the examination of 3 May 2026 (PDF)', url: 'https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/05/202605122066418251.pdf' },
      { label: 'NTA — press release, 16 July 2026: NEET (UG) 2026 result, examination held on 21 June 2026 (PDF)', url: 'https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/07/20260716477215762.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'cat',
    slug: 'cat',
    shortName: 'CAT',
    fullName: 'Common Admission Test',
    region: 'india',
    domain: 'management',
    // The 2026 bulletin says the IIMs conduct CAT, and the 2026 press release names
    // IIM Indore as this year's conducting IIM; neither describes a rotation, so none is claimed.
    conductingBody: 'IIMs (CAT 2026 conducted by IIM Indore)',
    frequency: 'Once a year (CAT 2026: 29 November, in three sessions)',
    // Computer-based at a test centre — CAT's FAQ stresses it is not taken over the internet.
    mode: 'online',
    duration: '2 hours (40 minutes per section)',
    // CAT publishes no maximum in advance: its FAQ gives the marks per question and
    // says the number of non-MCQ questions cannot be disclosed (read 30 Sep 2026).
    totalMarks: 'Not published in advance — each question carries 3 marks, and a wrong multiple-choice answer costs 1',
    eligibility:
      "Bachelor's degree with at least 50% marks or equivalent CGPA (45% for SC, ST and PwBD candidates), or a CA, CS, CMA or FIAI qualification with the required percentage; final-year students can apply",
    websiteUrl: 'https://iimcat.ac.in',
    costUsd: '₹2,700 (₹1,350 for SC, ST and PwBD candidates) — CAT 2026; paid once, whatever the number of institutes',
    descriptionEn:
      'CAT is the admission test for the management programmes of the 22 Indian Institutes of Management (IIMs). Non-IIM institutions registered for CAT may also use its scores. It has three sections, 40 minutes each: Verbal Ability and Reading Comprehension, Data Interpretation and Logical Reasoning, and Quantitative Ability. It is computer-based and taken at test centres in about 170 cities. Each IIM sets its own cut-offs and selection process, which can also weigh academic record and work experience.',
    collegesAccepting: [
      'iim-ahmedabad',
      'iim-bangalore',
      'iim-calcutta',
      'iim-lucknow',
      'iim-kozhikode',
      'iim-indore',
      'tiss-mumbai',
    ],
    sources: [
      { label: 'IIM CAT — official site (CAT 2026 dates; FAQs: fee, computer-based test, sections, marking)', url: 'https://iimcat.ac.in/' },
      // Per-cycle documents: the CAT 2027 bulletin replaces them — re-check the fee, eligibility and dates then.
      { label: 'IIMs — CAT 2026 Information Bulletin (participating IIMs, eligibility, fee, test cities) (PDF)', url: 'https://cdn.digialm.com/per/g06/pub/32842/EForms/image/CAT2026/CAT2026InformationBulletin_26-07-2026_V2.pdf' },
      { label: 'IIMs — CAT 2026 press release (IIM Indore conducting; 120 minutes, 40 per section) (PDF)', url: 'https://cdn.digialm.com/per/g06/pub/32842/EForms/image/CAT2026/CAT_2026_Press_Release_26-07-2026.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'clat',
    slug: 'clat',
    shortName: 'CLAT',
    fullName: 'Common Law Admission Test',
    region: 'india',
    domain: 'law',
    conductingBody: 'Consortium of National Law Universities',
    frequency: 'Once a year (CLAT 2027: Sunday 6 December 2026, 2–4 p.m.)',
    mode: 'offline',
    duration: '2 hours',
    totalMarks: '120 (UG and PG papers: 120 one-mark questions; 0.25 deducted per wrong answer)',
    eligibility: 'UG: 10+2 or equivalent with at least 45% marks (40% for SC, ST and PwD); candidates sitting the qualifying exam in March/April 2027 may apply. PG: LL.B. or equivalent with at least 50% marks (45% for SC, ST and PwD); candidates sitting the qualifying exam in 2027 may apply. No upper age limit. Open to Indian nationals, NRIs and OCI/PIO cardholders; foreign nationals are not eligible to sit CLAT (CLAT 2027).',
    websiteUrl: 'https://consortiumofnlus.ac.in',
    costUsd: 'CLAT 2027: ₹4,000 for General and OBC candidates; ₹3,500 for SC, ST, BPL and PwD candidates. Bank charges are extra; the fee is non-refundable',
    descriptionEn:
      'CLAT is the Consortium of National Law Universities\' admission test for the five-year integrated LL.B. and the LL.M. programmes at its participating universities — 26 NLUs for CLAT 2027. It is a two-hour pen-and-paper test of 120 one-mark multiple-choice questions, with 0.25 marks deducted for a wrong answer; the UG paper covers English Language, Current Affairs including General Knowledge, Legal Reasoning, Logical Reasoning and Quantitative Techniques. Indian nationals, NRIs and OCI/PIO cardholders can sit it; foreign nationals cannot and apply to each NLU directly. NLU Delhi is not a participating university — it admits through its own test, AILET.',
    collegesAccepting: [
      'nlsiu-bengaluru',
      'nalsar-hyderabad',
      'wbnujs-kolkata',
      'nlu-jodhpur',
      'gnlu-gandhinagar',
      'nmims-mumbai',
    ],
    sources: [
      // Per-cycle pages: the Consortium rebuilds under a new /clat-YYYY/ path each year and deletes old trees — repoint them for CLAT 2028.
      { label: 'Consortium of NLUs — official site (members; CLAT 2027 notices)', url: 'https://consortiumofnlus.ac.in/' },
      { label: 'Consortium of NLUs — CLAT 2027 press release, 22 July 2026 (date and application window) (PDF)', url: 'https://s3.ap-south-1.amazonaws.com/files2027.consortiumofnlus.ac.in/sites/clat2027.consortiumofnlus.ac.in/entity-uploads/notification/attachment/Attachment_720cecc826d8402ab20d3772002b5c77_36562.pdf' },
      { label: 'CLAT 2027 — UG general instructions (mode, date, nationality, application fee)', url: 'https://consortiumofnlus.ac.in/clat-2027/ug-instructions.html' },
      { label: 'CLAT 2027 — UG eligibility', url: 'https://consortiumofnlus.ac.in/clat-2027/ug-eligibility.html' },
      { label: 'CLAT 2027 — PG eligibility', url: 'https://consortiumofnlus.ac.in/clat-2027/pg-eligibility.html' },
      { label: 'CLAT 2027 — UG question paper format', url: 'https://consortiumofnlus.ac.in/clat-2027/ug-question-format.html' },
      { label: 'CLAT 2027 — PG question paper format', url: 'https://consortiumofnlus.ac.in/clat-2027/pg-question-format.html' },
      { label: 'CLAT 2027 — participating universities', url: 'https://consortiumofnlus.ac.in/clat-2027/participating_universities.html' },
      { label: 'CLAT 2027 — FAQs (programmes covered)', url: 'https://consortiumofnlus.ac.in/clat-2027/FAQs.html' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'ailet',
    slug: 'ailet',
    shortName: 'AILET',
    fullName: 'All India Law Entrance Test',
    region: 'india',
    domain: 'law',
    conductingBody: 'National Law University Delhi',
    frequency: 'Once a year (AILET 2027: Sunday 13 December 2026, 2–4 p.m.)',
    mode: 'offline',
    duration: '2 hours',
    totalMarks: '150 for B.A.LL.B. (Hons.); 100 for LL.M. (one-mark questions; 0.25 deducted per wrong answer)',
    eligibility: 'B.A.LL.B. (Hons.): 10+2 or equivalent with 45% marks (42% for OBC, 40% for SC/ST); candidates sitting Class 12 in 2027 may apply. LL.M.: LL.B. or equivalent with 50% marks (45% for SC/ST and persons with disabilities); final-year LL.B. candidates in 2027 may apply. No minimum or maximum age. Foreign nationals and OCI/PIO candidates are exempt from AILET and are admitted directly on merit (65% in the qualifying examination for B.A.LL.B.).',
    websiteUrl: 'https://nationallawuniversitydelhi.in',
    costUsd: 'AILET 2027: ₹3,000; ₹1,000 for SC/ST candidates and persons with disabilities; SC/ST and women candidates below the poverty line pay no fee',
    descriptionEn:
      'AILET is National Law University Delhi\'s own admission test for its five-year B.A.LL.B. (Hons.) and one-year LL.M. programmes; NLU Delhi is not among the universities that admit through CLAT. For 2027–28 it fills 110 B.A.LL.B. (Hons.) and 70 LL.M. seats on AILET merit, plus 5 seats per programme each for foreign nationals and OCI/PIO candidates, who are admitted directly on merit without the test. It is a two-hour pen-and-paper (OMR) test: the B.A.LL.B. paper has 150 one-mark multiple-choice questions (English Language 50, Current Affairs and General Knowledge 30, Logical Reasoning 70) and the LL.M. paper 100 questions on law.',
    collegesAccepting: ['nlu-delhi'],
    sources: [
      // Per-cycle documents: all are AILET 2027 — re-check for AILET 2028 (older cycles move to year subdomains).
      { label: 'NLU Delhi — AILET 2027 admission portal (important dates)', url: 'https://nationallawuniversitydelhi.in/' },
      { label: 'NLU Delhi — AILET 2027 Notification, 23 July 2026 (programmes, date) (PDF)', url: 'https://nationallawuniversitydelhi.in/notification/AILET_2027.pdf' },
      { label: 'NLU Delhi — AILET 2027 Admission Notice, 7 Aug 2026 (eligibility, seats, fee) (PDF)', url: 'https://nationallawuniversitydelhi.in/notification/Admision%20Notice_AILET%202027.pdf' },
      { label: 'NLU Delhi — AILET 2027 FAQ (mode, duration, age, fee)', url: 'https://nationallawuniversitydelhi.in/faq.html' },
      { label: 'NLU Delhi — AILET 2027 B.A.LL.B. (Hons.) test pattern', url: 'https://nationallawuniversitydelhi.in/ballb/exam-details.html' },
      { label: 'NLU Delhi — AILET 2027 LL.M. test pattern', url: 'https://nationallawuniversitydelhi.in/llm/exam-details.html' },
      { label: 'National Law University Delhi — official site (links Admissions to the AILET portal)', url: 'https://nludelhi.ac.in/' },
      { label: 'Consortium of NLUs — CLAT 2027 participating universities (NLU Delhi not listed)', url: 'https://consortiumofnlus.ac.in/clat-2027/participating_universities.html' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'gate',
    slug: 'gate',
    shortName: 'GATE',
    fullName: 'Graduate Aptitude Test in Engineering',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'IISc and seven IITs, for the National Coordination Board (Ministry of Education); GATE 2027 organising institute: IIT Madras',
    frequency: 'Once a year (GATE 2027: 6, 7, 13, 14, 20 and 21 February 2027, in forenoon and afternoon sessions)',
    mode: 'online',
    duration: '3 hours',
    totalMarks: '100 per test paper (65 questions); the scorecard also reports a GATE score computed from the marks',
    eligibility: 'Currently in the third or a higher year of any undergraduate degree, or holding any government-approved degree, in Engineering, Technology, Architecture, Science, Commerce, Arts or Humanities; applicants with degrees from outside India must be in the third or a higher year of, or have completed, a bachelor\'s degree of at least three years (GATE 2027).',
    websiteUrl: 'https://gate2027.iitm.ac.in',
    costUsd: 'GATE 2027, per test paper: ₹2,000 for all other candidates, including foreign nationals (₹2,500 in the extended period); ₹1,000 for female, SC, ST and PwD candidates (₹1,500 in the extended period). Two papers cost twice as much; bank charges are extra',
    descriptionEn:
      'GATE tests undergraduate-level subjects in Engineering, Technology, Architecture, Science, Commerce, Arts and Humanities across 30 test papers. Qualified candidates can seek admission, with possible financial assistance, to master\'s and direct doctoral programmes in Engineering, Technology and Architecture. They can also seek admission to doctoral programmes at institutions supported by the Ministry of Education. Some institutions also use GATE scores for admission without that assistance. Several public sector undertakings, BHEL, NTPC and ONGC among them, have used them for recruitment. Admission and hiring follow each institution\'s and employer\'s own criteria. It is a three-hour computer-based test held only at centres in India (GATE 2027 has no international centres), and a score is valid for three years from the date the results are announced.',
    collegesAccepting: [
      'iit-bombay',
      'iit-delhi',
      'iit-madras',
      'iit-kanpur',
      'iit-kharagpur',
      'nit-trichy',
      'iisc-bangalore',
      'iit-roorkee',
      'iit-guwahati',
      'iit-hyderabad',
      'iit-indore',
      'iit-bhu-varanasi',
      'nit-surathkal',
      'nit-rourkela',
      'nit-calicut',
      'mnnit-allahabad',
      'mnit-jaipur',
      'iiser-pune',
      'iiser-kolkata',
      'bits-pilani',
      'iiit-allahabad',
      'iiit-delhi',
      'iiit-bangalore',
      'iiitdm-jabalpur',
      'nsut-delhi',
      'isi-kolkata',
      'cmi-chennai',
      'jadavpur-university',
      'anna-university-chennai',
      'coep-pune',
      'vjti-mumbai',
      'bmsce-bengaluru',
      'jntu-hyderabad',
      'cusat-kochi',
      'daiict-gandhinagar',
      'iiser-bhopal',
      'iit-bhubaneswar',
      'cept-university',
      'andhra-university',
    ],
    sources: [
      // Per-cycle: the organising IIT and its site change each cycle — re-check the site, brochure, fee and dates for GATE 2028.
      { label: 'GATE 2027 — official site (organising institute: IIT Madras)', url: 'https://gate2027.iitm.ac.in/' },
      { label: 'GATE 2027 Information Brochure, revised 27 Sep 2026 (§4 pattern, §5 about GATE and administration, §6.4.1 fee and centres, §8 score and validity) (PDF)', url: 'https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf' },
      { label: 'GATE 2027 — eligibility criteria', url: 'https://gate2027.iitm.ac.in/eligibility_criteria' },
      { label: 'GATE 2027 — application fees', url: 'https://gate2027.iitm.ac.in/application_fees' },
      { label: 'GATE 2027 — important dates', url: 'https://gate2027.iitm.ac.in/important_dates' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'cuet-ug',
    slug: 'cuet-ug',
    shortName: 'CUET UG',
    fullName: 'Common University Entrance Test (Undergraduate)',
    region: 'india',
    domain: 'undergraduate-admission',
    conductingBody: 'National Testing Agency (NTA)',
    // The /exams cards cut frequency at the first '(' — the cycle detail stays inside it.
    frequency: 'One test window for each academic year (CUET (UG) 2026 was held from 11 to 31 May and on 6–7 June 2026)',
    mode: 'online',
    duration: '60 minutes per test paper; a candidate may take up to five papers (CUET (UG) 2026)',
    totalMarks: '50 compulsory multiple-choice questions per test paper: +5 for each correct answer, −1 for each incorrect answer, 0 if unanswered. Marks from different shifts are converted to NTA scores (CUET (UG) 2026)',
    eligibility:
      'Passed Class 12 (or equivalent) or appearing in it in 2026; there is no age limit for the test. Each university applies its own age, subject, minimum-mark and year-of-passing rules for its programmes.',
    websiteUrl: 'https://cuet.nta.nic.in',
    costUsd: '₹1,000 for up to three subjects plus ₹400 for each additional subject (General/UR, CUET (UG) 2026); ₹900 + ₹375 (OBC-NCL/EWS); ₹800 + ₹350 (SC/ST/PwD/PwBD/third gender); ₹4,500 + ₹1,800 at centres outside India. Bank processing charges and GST are extra.',
    descriptionEn:
      'CUET (UG) is a computer-based entrance test conducted by the National Testing Agency (NTA) for admission to undergraduate programmes at India\'s central universities and at participating state, deemed-to-be and private universities. For CUET (UG) 2026 a candidate could choose up to five of 37 subjects — 13 languages, 23 domain subjects and a General Aptitude Test. Domain subjects follow the NCERT syllabus, and question papers were offered in 13 languages at centres in India and in 15 cities abroad. NTA runs the test and publishes scores; each university sets its own programme eligibility and subject requirements and draws up its own merit list. The NTA score is valid for admission in that academic year only. Subjects, pattern, fees and dates are set afresh in each year\'s information bulletin.',
    collegesAccepting: [
      'university-of-delhi',
      'jawaharlal-nehru-university',
      'banaras-hindu-university',
      'university-of-hyderabad',
      'tiss-mumbai',
      'jamia-millia-islamia',
      'aligarh-muslim-university',
    ],
    sources: [
      // Per-cycle documents: the CUET (UG) 2027 bulletin replaces them — re-check the fee, pattern and dates then.
      { label: 'NTA — CUET (UG) official site', url: 'https://cuet.nta.nic.in' },
      { label: 'NTA — CUET (UG) 2026 Information Bulletin (fees, pattern, eligibility, §12 scores)', url: 'https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2026/01/202601031633478370.pdf' },
      { label: 'NTA — press release on the conduct of CUET (UG) 2026 (7 June 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2026/06/20260608323708178.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'mht-cet',
    slug: 'mht-cet',
    shortName: 'MHT CET',
    fullName: 'Common Entrance Test (State CET Cell, Maharashtra)',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'State Common Entrance Test Cell, Government of Maharashtra',
    frequency: 'Two attempts per admission year: in 2026 the PCM group was held 11–20 April and 12–21 May (excluding 16–17 May), and the PCB group 21–26 April and 10–11 May. A candidate who sits both attempts is ranked on the better total percentile.',
    mode: 'online',
    duration: '180 minutes per group: 90 minutes for Physics and Chemistry, then 90 minutes for Mathematics (PCM) or Biology (PCB)',
    totalMarks: 'Three 100-mark papers: Mathematics (50 questions, 2 marks each), Physics & Chemistry (100 questions, 1 mark each) and Biology (100 questions, 1 mark each). The PCM group sits Mathematics plus Physics & Chemistry; the PCB group sits Physics & Chemistry plus Biology. No negative marking; results are published as percentiles.',
    eligibility:
      'Indian nationality; passed or appearing in HSC/Class 12 (or equivalent); no age limit. Candidates apply under a Maharashtra State, All India or minority candidature type. NRI, OCI/PIO and foreign-national candidates are exempt from the test. All India candidates may use a JEE (Main) score for B.E./B.Tech, which the CET Cell prefers over MHT-CET. Subject and minimum-mark rules for each course are set in the CET Cell\'s admission (CAP) information brochure.',
    websiteUrl: 'https://cetcell.mahacet.org',
    costUsd: '₹1,300 per group for one attempt (General/Open, Outside Maharashtra State and J&K migrant candidates) or ₹1,000 (Maharashtra reserved categories, PwD, orphan and transgender candidates); ₹2,600 / ₹2,000 for both attempts (MHT-CET 2026; payment service charges extra)',
    descriptionEn:
      'MHT-CET is the computer-based common entrance test conducted by Maharashtra\'s State Common Entrance Test Cell for first-year admission to engineering and technology, pharmacy (B.Pharm and Pharm.D), planning and agriculture-education degree courses in the state. Candidates take the PCM group (Physics, Chemistry, Mathematics), the PCB group (Physics, Chemistry, Biology) or both, with questions in English, Marathi or Urdu. Engineering admission generally needs the PCM group; a PCB score qualifies only for a short list of courses such as agricultural engineering and biotechnology. Questions follow Maharashtra SCERT syllabi, with about 20% weightage for Class 11 and 80% for Class 12. There is no negative marking, and results are published as percentiles. In 2026 each group could be taken twice, and the better total percentile was used in the 2026–27 admission process. Seats are allotted through the CET Cell\'s Centralised Admission Process (CAP). Pattern, dates and fees are set in each year\'s information brochure.',
    collegesAccepting: ['coep-pune', 'vjti-mumbai'],
    sources: [
      // Per-cycle documents: re-check them against the MHT-CET 2027 brochures (the two-attempt system may change).
      { label: 'State Common Entrance Test Cell, Maharashtra — official site', url: 'https://cetcell.mahacet.org' },
      { label: 'MHT-CET 2026 Information Brochure (Technical Education courses, updated 11 Apr 2026)', url: 'https://cetcell.mahacet.org/wp-content/uploads/2023/12/MHT-CET-2026-Information-Brochure-Updated-on-11.04.2026.pdf' },
      { label: 'MHT-CET 2026 syllabus and marking scheme', url: 'https://cetcell.mahacet.org/wp-content/uploads/2023/12/Syllabus-Technical-2026.pdf' },
      { label: 'MHT-CET 2026 Information Brochure (Agriculture Education courses)', url: 'https://cetcell.mahacet.org/wp-content/uploads/2023/12/AGRI_MHT_CET_2026_IB.pdf' },
      { label: 'State CET Cell — final CET 2026 schedule (16 Mar 2026)', url: 'https://cetcell.mahacet.org/wp-content/uploads/2023/12/Technical-Education-CET-final-dates_2026.pdf' },
      { label: 'State CET Cell — second-attempt exam dates (26 Apr 2026)', url: 'https://cetcell.mahacet.org/wp-content/uploads/2026/04/PUBLIC-NOTICE-for-MBA_MHT_Second-Attmp.-Exam-Date-1.pdf' },
      { label: 'State CET Cell — CAP information brochure, UG and PG technical courses 2026-27', url: 'https://cappublicdocs2026.blob.core.windows.net/documents/PublicPages/Information_Brochure_UG_PG_2026_27_dt_2_7_2026_DHG_1_Display.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'kcet',
    slug: 'kcet',
    shortName: 'KCET',
    fullName: 'Karnataka Common Entrance Test',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'Karnataka Examinations Authority (KEA)',
    frequency: 'Once a year — CET-2026 was scheduled for 23–24 April 2026, with a Kannada language test on 22 April for Horanadu and Gadinadu Kannadiga candidates',
    mode: 'offline',
    duration: '80 minutes per subject paper (Physics, Chemistry, Mathematics, Biology), over two days',
    totalMarks: '60 marks per subject paper: 60 one-mark multiple-choice questions, no negative marking. Candidates take the subjects their course needs — Physics, Chemistry and Mathematics for engineering.',
    eligibility:
      'Government seats are open only to citizens of India who have passed or are appearing in 2nd PUC/Class 12 (or equivalent). For engineering, English must be one of the languages, with at least 45% aggregate in Physics and Mathematics plus one of Chemistry, Biotechnology, Biology, Electronics or Computer (40% for Karnataka SC, ST and Category-1, 2A, 2B, 3A and 3B candidates). Government seats are for candidates who meet a \'Karnataka candidate\' clause of the CET-2006 Admission Rules — for example, at least seven academic years of study in Karnataka between 1st standard and 2nd PUC/12th — and for wards of Jammu & Kashmir migrants.',
    websiteUrl: 'https://cetonline.karnataka.gov.in/kea',
    descriptionEn:
      'KCET (the Karnataka Common Entrance Test, listed by KEA as UGCET) is conducted by the Karnataka Examinations Authority (KEA). It determines eligibility and merit for government-quota seats in first-year engineering and technology, farm science (agriculture and allied), veterinary science, B.Sc. Nursing, naturopathy & yoga, B.Pharm and Pharm.D courses. These are at government, university, aided and private institutions in Karnataka. It is a pen-and-paper (OMR) test of four 60-mark papers — Physics, Chemistry, Mathematics and Biology — held over two days, with no negative marking and questions based on Karnataka\'s first- and second-year PUC syllabi. The engineering rank gives equal weight to CET and Class 12 marks in Physics, Chemistry and Mathematics. Architecture seats use NATA scores and medical, dental and AYUSH seats use NEET (UG), but those applicants also register with KEA for its online counselling, through which seats are allotted. Pattern, dates and fees are set in KEA\'s information bulletin each year.',
    collegesAccepting: ['bmsce-bengaluru'],
    sources: [
      // Per-cycle document: the CET-2027 bulletin replaces it. The bulletin states no application-fee amount, so no fee is given.
      { label: 'Karnataka Examinations Authority (KEA) — official site', url: 'https://cetonline.karnataka.gov.in/kea/' },
      { label: 'KEA — CET-2026 E-Information Bulletin-1 (English, 16 Jan 2026)', url: 'https://cetonline.karnataka.gov.in/keawebentry456/ugcet2026/information_bulletin_1_ugcet_2026_17012026english.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'wbjee',
    slug: 'wbjee',
    shortName: 'WBJEE',
    fullName: 'West Bengal Joint Entrance Examination',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'West Bengal Joint Entrance Examinations Board (WBJEEB)',
    frequency: 'Once a year — WBJEE-2026 was scheduled for Sunday 24 May 2026',
    mode: 'offline',
    duration: 'Two papers on one day: Paper I (Mathematics) 11:00 a.m.–1:00 p.m.; Paper II (Physics & Chemistry) 2:00–4:00 p.m.',
    totalMarks: 'Paper I: Mathematics, 75 questions, 100 marks. Paper II: Physics and Chemistry, 40 questions and 50 marks each. Single-correct questions carry negative marking (−¼ on 1-mark and −½ on 2-mark questions); multiple-correct 2-mark questions carry none.',
    eligibility:
      'Citizen of India, or OCI (OCI candidates are eligible only for unreserved All-India-quota seats). Must have passed Class 12 (10+2) or equivalent before 2026 or be appearing in 2026, and be at least 17 on 31 December 2026; there is no upper age limit except 25 for degree-level marine engineering. Engineering admission follows AICTE\'s subject rules, with at least 45% in the three qualifying subjects (40% for SC, ST, OBC-A, OBC-B and PwD) and at least 30% in English. West Bengal domicile is required for, among others, seats in government-aided colleges, reserved-category seats and 90% of Jadavpur University\'s general seats.',
    websiteUrl: 'https://wbjeeb.nic.in',
    costUsd: '₹500 (General, male), ₹400 (General, female), ₹300 (General, third gender); ₹400 / ₹300 / ₹200 for SC, ST, OBC-A, OBC-B, EWS, PwD and TFW candidates (male / female / third gender). WBJEE-2026; no bank service charges.',
    descriptionEn:
      'WBJEE is the West Bengal state entrance test conducted annually by the West Bengal Joint Entrance Examinations Board (WBJEEB) for admission to undergraduate engineering and technology, pharmacy and architecture courses at universities and institutes in West Bengal. It is a pen-and-paper (OMR) test of two papers — Paper I (Mathematics) and Paper II (Physics and Chemistry) — with multiple-choice questions in three categories, some with negative marking. Candidates who take both papers receive a General Merit Rank, used for engineering, technology and architecture (and pharmacy at Jadavpur University), and a Pharmacy Merit Rank; candidates who take only Paper II are ranked for pharmacy only. Seats are allotted through WBJEEB\'s online counselling. Pattern, fees and dates are set in each year\'s information bulletin.',
    collegesAccepting: ['jadavpur-university'],
    sources: [
      // Per-cycle documents: the WBJEE-2027 bulletin replaces them.
      { label: 'West Bengal Joint Entrance Examinations Board (WBJEEB) — official site', url: 'https://wbjeeb.nic.in' },
      { label: 'WBJEEB — Information Bulletin of WBJEE-2026', url: 'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/03/202603101506582412.pdf' },
      { label: 'WBJEEB — tentative schedule of 2026 examinations (13 Mar 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/03/20260313216752680.pdf' },
      { label: 'WBJEEB — Common Online Decentralised Counselling notification 2026 (1 Sep 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/09/202609011701958807.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'ap-eapcet',
    slug: 'ap-eapcet',
    shortName: 'AP EAPCET',
    fullName: 'Andhra Pradesh Engineering, Agriculture & Pharmacy Common Entrance Test',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'JNTU Kakinada, on behalf of APSCHE',
    frequency: 'Once a year — AP EAPCET 2026: engineering stream 12–15 and 18 May 2026; agriculture & pharmacy stream 19–20 May 2026',
    mode: 'online',
    duration: '3 hours',
    totalMarks: '160 multiple-choice questions, 1 mark each, no negative marking. Engineering: Mathematics 80, Physics 40, Chemistry 40. Agriculture & pharmacy: Biology 80 (Botany 40, Zoology 40), Physics 40, Chemistry 40. The rank combines normalised test marks (75%) with Intermediate group-subject marks (25%); a rank also needs 25% of the maximum marks considered for ranking (no minimum for SC/ST candidates).',
    eligibility:
      'Indian nationality, or Persons of Indian Origin (PIO) and Overseas Citizen of India (OCI) card holders. Candidates must belong to Andhra Pradesh and meet the state\'s local/non-local rules for 2026-27. They must have passed or be appearing in Intermediate (10+2) with the required subjects — Mathematics, Physics and Chemistry for engineering — or a Diploma in Engineering, with at least 45% in those subjects (40% for reserved categories). Some courses, such as B.Tech Dairy Technology and Agricultural Engineering, also have age limits.',
    websiteUrl: 'https://cets.apsche.ap.gov.in',
    costUsd: '₹800 (open category), ₹750 (BC), ₹700 (SC/ST) registration fee for AP EAPCET 2026; late fees apply after 24 March 2026',
    descriptionEn:
      'AP EAPCET (earlier held as AP EAMCET) is the Andhra Pradesh state entrance test conducted by JNTU Kakinada on behalf of the Andhra Pradesh State Council of Higher Education (APSCHE). It is used for first-year admission in the state to engineering, biotechnology and allied B.Tech courses. It is also used for B.Sc. Agriculture and Horticulture, veterinary (B.V.Sc. & A.H.) and fisheries (B.F.Sc.) courses, and for B.Pharm and Pharm.D. It is a computer-based test in English and Telugu, with two streams: engineering, and agriculture & pharmacy. The rank combines normalised test marks (75%) with Intermediate marks in the group subjects (25%), and is valid for admission in that academic year only. Seats are allotted through admission counselling convened by the Commissioner of Technical Education, Andhra Pradesh. Undergraduate medical admission is through NEET (UG), not this test.',
    collegesAccepting: [],
    sources: [
      // Per-cycle documents: the AP EAPCET 2027 instruction booklets replace them.
      { label: 'AP EAPCET — APSCHE official site', url: 'https://cets.apsche.ap.gov.in' },
      { label: 'AP EAPCET 2026 Instruction Booklet — Engineering (V4)', url: 'https://cets.apsche.ap.gov.in/EAPCET/PDF/APEAPCET2026_Instruction_Booklet_Engineering_V4.pdf' },
      { label: 'AP EAPCET 2026 Instruction Booklet — Agriculture & Pharmacy (V4)', url: 'https://cets.apsche.ap.gov.in/EAPCET/PDF/APEAPCET2026_Instruction_Booklet_Agriculture_Pharmacy_V4.pdf' },
      { label: 'AP EAPCET — About Us (JNTU Kakinada)', url: 'https://cets.apsche.ap.gov.in/EAPCET/EapcetHomePages/AboutUS.aspx' },
      { label: 'NTA — NEET (UG) official site', url: 'https://neet.nta.nic.in' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'ts-eamcet',
    slug: 'ts-eamcet',
    shortName: 'TS EAMCET',
    fullName: 'Telangana Engineering, Agriculture & Pharmacy Common Entrance Test (TG EAPCET)',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'JNTU Hyderabad, on behalf of TGCHE',
    frequency: 'Once a year',
    mode: 'online',
    duration: '3 hours (180 minutes)',
    totalMarks: '160 marks — 160 multiple-choice questions, one mark each, no negative marking (Engineering stream: Mathematics 80, Physics 40, Chemistry 40); ranks use normalised marks, and the qualifying mark is 25% of the maximum (none is prescribed for SC/ST candidates)',
    eligibility:
      'Indian nationals, PIO or OCI card holders who meet Telangana\'s local/unreserved status rules (the 1974 admissions order as amended). Engineering stream: passed or appearing in the final year of Intermediate (10+2) with Mathematics, Physics and Chemistry (or a qualifying diploma), with at least 45% in the qualifying subjects taken together (40% for reserved categories), and at least 16 years old on 31 December of the admission year. The Agriculture & Pharmacy stream has its own subject and age rules (TG EAPCET 2026 booklet).',
    websiteUrl: 'https://eapcet.tgche.ac.in',
    costUsd: '₹900 per stream (₹500 for SC/ST and PH candidates); ₹1,800 to sit both the Engineering and the Agriculture & Pharmacy streams (₹1,000 for SC/ST and PH candidates) — TG EAPCET 2026 registration fee; late fees apply after the normal deadline',
    descriptionEn:
      'TS EAMCET, renamed TG EAPCET from 2024, is the Telangana state entrance test. It is conducted once a year by Jawaharlal Nehru Technological University Hyderabad (JNTUH) on behalf of the Telangana Council of Higher Education (TGCHE). It is for admission to undergraduate engineering, agriculture and pharmacy courses in Telangana (including B.Tech, B.Pharm, Pharm-D and B.Sc. Nursing). It is a computer-based test held in several sessions, on a syllabus in line with the Telangana Board of Intermediate Education syllabus. Questions are shown bilingually (English with Telugu, or English with Urdu), and marks are normalised across sessions. Seats are allotted through separate online counselling linked from the official site. MBBS and BDS are not among the courses it covers, and B.Arch applicants are directed to NATA. Pattern, marking and dates are set in the official notification and instruction booklet each year.',
    collegesAccepting: ['jntu-hyderabad'],
    sources: [
      // Per-cycle documents (Doc2026): re-check them for TG EAPCET 2027.
      { label: 'TG EAPCET — official site (TGCHE / JNTUH)', url: 'https://eapcet.tgche.ac.in' },
      { label: 'TG EAPCET — About Us', url: 'https://eapcet.tgche.ac.in/TGEAPCET/AboutUs.aspx' },
      { label: 'TG EAPCET 2026 — detailed notification', url: 'https://eapcet.tgche.ac.in/TGEAPCET/Doc2026/Detailed%20Notification-2026.pdf' },
      { label: 'TG EAPCET 2026 — instruction booklet, Engineering stream', url: 'https://eapcet.tgche.ac.in/TGEAPCET/Doc2026/05%20I%20Booklet%20-%20E%20-%202026.pdf' },
      { label: 'TG EAPCET 2026 — Engineering stream syllabus', url: 'https://eapcet.tgche.ac.in/TGEAPCET/Doc2026/Syllabus-E.pdf' },
      { label: 'TG EAPCET — admission and counselling links', url: 'https://eapcet.tgche.ac.in/TGEAPCET/Admission.aspx' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'keam',
    slug: 'keam',
    shortName: 'KEAM',
    fullName: 'Kerala Engineering Architecture and Medical',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'Commissioner for Entrance Examinations (CEE), Kerala',
    frequency: 'Once a year',
    mode: 'online',
    duration: '180 minutes (Engineering paper); the separate Pharmacy paper is 90 minutes',
    totalMarks: 'Engineering paper: 150 multiple-choice questions (Mathematics 75, Physics 45, Chemistry 30), four marks per correct answer and one mark deducted per wrong answer; the entrance score is normalised to 300 and added to normalised Class 12 marks in Mathematics, Physics and Chemistry (also out of 300) for an engineering rank index out of 600',
    eligibility:
      'Indian citizens (OCI/PIO card holders are treated at par for admission, but without reservation or fee concession), classed as Keralite or Non-Keralite (Category I or II) for seat eligibility. Engineering: passed (or appearing, provisionally) the Kerala Higher Secondary examination or an equivalent with Physics and Mathematics, plus Chemistry (or, if not studied, Computer Science, Biotechnology or Biology), with at least 45% in the three subjects together (40% for SC/ST/SEBC/PD candidates); at least 17 years old on 31 December 2026, with no upper age limit (KEAM 2026 prospectus).',
    websiteUrl: 'https://cee.kerala.gov.in',
    costUsd: '₹925 for Engineering (₹400 for SC candidates; no fee for ST candidates) — KEAM 2026 prospectus, clause 7.2; other streams are listed separately in the same clause, and choosing the UAE exam centre adds ₹16,000',
    descriptionEn:
      'KEAM is the Kerala state admission process for professional undergraduate courses, run by the Commissioner for Entrance Examinations (CEE), Government of Kerala. The Engineering entrance, and a separate Pharmacy entrance for B.Pharm, are computer-based tests held in several sessions and set at the standard of the higher secondary examination. Engineering ranks give equal weight to the normalised entrance score and to normalised Class 12 marks in Mathematics, Physics and Chemistry. Seats are allotted through the Centralised Allotment Process (CAP). Architecture ranks give equal weight to NATA and qualifying-examination marks, and medical and allied courses (such as MBBS, BDS, AYUSH, agriculture and veterinary) use NEET-UG ranks. Pattern, marking and dates are set in the prospectus each year.',
    collegesAccepting: ['cusat-kochi'],
    sources: [
      // Per-cycle document: the KEAM 2027 prospectus replaces it.
      { label: 'Commissioner for Entrance Examinations (CEE), Kerala — official site', url: 'https://cee.kerala.gov.in' },
      { label: 'KEAM 2026 prospectus (CEE Kerala)', url: 'https://cee.kerala.gov.in/keam2026/pdf/Prospectus.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'gujcet',
    slug: 'gujcet',
    shortName: 'GUJCET',
    fullName: 'Gujarat Common Entrance Test',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'Gujarat Secondary & Higher Secondary Education Board (GSEB)',
    frequency: 'Once a year',
    mode: 'offline',
    duration: 'Physics and Chemistry (one combined paper): 120 minutes; Mathematics: 60 minutes; Biology: 60 minutes',
    totalMarks: 'Physics and Chemistry paper: 80 questions, 80 marks; Mathematics: 40 questions, 40 marks; Biology: 40 questions, 40 marks — one mark per correct answer and 0.25 deducted per wrong answer',
    eligibility:
      'Passed or appearing in Class 12 Science: from the Gujarat Secondary and Higher Secondary Education Board, or from CBSE or CISCE through a recognised school in Gujarat, or as otherwise eligible under the admission committee\'s rules (for example, children of Gujarat-origin government officials posted in other states). Science groups: A (Physics, Chemistry, Mathematics), B (Physics, Chemistry, Biology) or AB (all four) (GUJCET 2026 booklet).',
    websiteUrl: 'https://www.gsebeservice.com/',
    costUsd: '₹350 — GUJCET 2026 examination fee, as stated in the GSEB information booklet',
    descriptionEn:
      'GUJCET (Gujarat Common Entrance Test) is conducted by the Gujarat Secondary and Higher Secondary Education Board (GSEB) for admission to degree engineering and degree/diploma pharmacy courses in Gujarat. It is an offline, OMR-based multiple-choice test with a combined Physics and Chemistry paper plus a Mathematics and/or Biology paper. It follows the NCERT-based syllabus GSEB adopts for Class 12 Science, and papers are offered in Gujarati, Hindi and English. The Admission Committee for Professional Courses (ACPC), Gujarat, prepares the merit list. It uses Class 12 theory percentile in Physics, Chemistry and Mathematics/Biology together with the GUJCET percentile. The weightages are set in its admission rules. ACPC also publishes a separate JEE Main (All India) seat matrix. Pattern, marking and dates are set by GSEB each year.',
    collegesAccepting: ['daiict-gandhinagar'],
    sources: [
      // Per-cycle document: the GUJCET 2027 booklet replaces it.
      { label: 'Gujarat Secondary & Higher Secondary Education Board (GSEB) — official site', url: 'https://www.gseb.org' },
      { label: 'GUJCET 2026 information booklet (English), GSEB', url: 'https://gseb.org/GUJCETBooklet(English).pdf' },
      { label: 'GSEB e-service portal — GUJCET notices', url: 'https://www.gsebeservice.com/' },
      { label: 'Admission Committee for Professional Courses (ACPC), Gujarat — BE/B.Tech admissions', url: 'https://gujacpc.admissions.nic.in/be-b-tech/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'bitsat',
    slug: 'bitsat',
    shortName: 'BITSAT',
    fullName: 'Birla Institute of Technology and Science Admission Test',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'BITS Pilani (Birla Institute of Technology and Science)',
    frequency: 'Two sessions a year (April and May in the 2026 cycle); a candidate may sit one or both, and the higher score counts',
    mode: 'online',
    duration: '3 hours (no break)',
    totalMarks: '130 multiple-choice questions (Physics 30, Chemistry 30, English proficiency 10, logical reasoning 20, Mathematics or Biology 40), three marks per correct answer and one mark deducted per wrong answer; a candidate who answers all 130 may attempt up to 12 extra questions',
    eligibility:
      'Class 12 (10+2) from a recognised Central or State board or an equivalent, passed in 2025 or taken in 2026 (2024 or earlier is not eligible). At least five subjects are needed, including Physics, Chemistry, Mathematics and a language; Biology may replace Mathematics for B.Pharm., B.E. Environmental & Sustainability Engg. and M.Sc. Biological Sciences. Candidates need at least 75% aggregate in those three subjects and at least 60% in each (BITSAT 2026 brochure).',
    websiteUrl: 'https://admissions.bits-pilani.ac.in',
    costUsd: 'Indian and Nepal centres: ₹3,600 for one session (₹3,100 for female and transgender candidates) or ₹5,600 for both sessions (₹4,600); Dubai centre: ₹7,250 for one session or ₹9,250 for both — BITSAT 2026 brochure',
    descriptionEn:
      'BITSAT is the computer-based admission test BITS Pilani, a deemed-to-be university, conducts for its integrated first-degree programmes — B.E., B.Pharm. and M.Sc. — at the Pilani, K K Birla Goa and Hyderabad campuses. BITS states it is the only route into these programmes and that there is no management quota. The test is in English only and covers Physics, Chemistry, English proficiency, logical reasoning, and Mathematics (or Biology for B.Pharm., B.E. Environmental & Sustainability Engg. and M.Sc. Biological Sciences). The syllabus is published in the brochure, which refers candidates to NCERT textbooks. It is held in two sessions and the higher score counts; the admission merit list uses the BITSAT scores of candidates who meet the Class 12 marks rule. admissions.bits-pilani.ac.in is the official BITS Pilani admission portal. Pattern and dates are set in the brochure each year.',
    collegesAccepting: ['bits-pilani'],
    sources: [
      // Per-cycle document: the BITSAT 2027 brochure replaces it.
      { label: 'BITS Pilani — official admission portal', url: 'https://admissions.bits-pilani.ac.in' },
      { label: 'BITSAT 2026 — official page (BITS Pilani)', url: 'https://admissions.bits-pilani.ac.in/BITSAT_LP/index.html' },
      { label: 'BITSAT 2026 brochure (BITS Pilani)', url: 'https://admissions.bits-pilani.ac.in/FD/downloads/BITSAT-2026_Brochure.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'viteee',
    slug: 'viteee',
    shortName: 'VITEEE',
    fullName: 'VIT Engineering Entrance Examination',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'Vellore Institute of Technology (VIT)',
    frequency: 'Once a year; a candidate may take VITEEE only once in a cycle',
    mode: 'online',
    duration: '2 hours 30 minutes',
    totalMarks: '125 multiple-choice questions (Mathematics or Biology 40, Physics 35, Chemistry 35, Aptitude 10, English 5), four marks per correct answer and one mark deducted per wrong answer; no marks for unanswered questions',
    eligibility:
      'Resident or non-resident Indian nationals, OCI or PIO holders (NRI and foreign applicants have separate application routes). For VITEEE 2026, candidates must be born on or after 1 July 2004. They must have completed or be appearing in Class 12 (10+2) or a listed equivalent, with at least 60% aggregate in Mathematics, Physics and Chemistry and at least 50% in Mathematics — or the same with Biology for the programmes open to PCB candidates. The aggregate required is 50% for SC/ST candidates and for those from Jammu & Kashmir, Ladakh and the north-eastern states (viteee.vit.ac.in; VITEEE 2026 prospectus).',
    websiteUrl: 'https://viteee.vit.ac.in',
    costUsd: '₹1,350 application cost (VITEEE 2026, non-refundable); for test centres abroad, the equivalent of USD 90 in INR',
    descriptionEn:
      'VITEEE is the computer-based entrance test that Vellore Institute of Technology (VIT) conducts for admission to its B.Tech programmes. These are at VIT Vellore and VIT Chennai (a deemed-to-be university) and at VIT-AP and VIT Bhopal (state private universities). It has test centres in India and abroad. The test is in English only and covers Mathematics or Biology, Physics, Chemistry, aptitude and English, on a subject syllabus VIT publishes. Selection is by VITEEE rank through VIT\'s online counselling, where candidates choose a campus and programme. VIT states that Class 12, JEE Main and SAT scores are not considered for B.Tech admission, and that there is no management quota. Pattern and dates are set in the prospectus each year.',
    collegesAccepting: ['vit-vellore'],
    sources: [
      // Per-cycle document: the VITEEE 2027 prospectus replaces it.
      { label: 'VITEEE — official site (VIT)', url: 'https://viteee.vit.ac.in' },
      { label: 'VITEEE 2026 prospectus (VIT)', url: 'https://vit.ac.in/files/VITEEE/VITEEE_Prospectus.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'comedk-uget',
    slug: 'comedk-uget',
    shortName: 'COMEDK UGET',
    fullName: 'COMEDK Under Graduate Entrance Test',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'COMEDK (Consortium of Medical, Engineering & Dental Colleges of Karnataka)',
    frequency: 'Once a year (2026: Saturday 9 May, computer-based, possibly in several sessions)',
    mode: 'online',
    duration: 'Not stated in the 2026 brochure or exam page; the session time is printed on the Test Admission Ticket',
    totalMarks: '180 — 180 multiple-choice questions (60 each in Physics, Chemistry and Mathematics), 1 mark each, no negative marking; ranks use percentiles normalised across sessions',
    eligibility:
      'Indian citizens, OCI and PIO candidates who have passed, or are completing, 2nd PUC/Class 12 (10+2) with Physics, Mathematics and English plus Chemistry (or Biotechnology, Biology, Computer Science or Electronics). They need at least 45% aggregate in Physics, Chemistry and Mathematics (40% for SC, ST and OBC candidates of Karnataka), a pass in each subject, and all subjects from one board. Diploma holders are not eligible, as there is no lateral entry. Age follows AICTE/VTU norms.',
    websiteUrl: 'https://www.comedk.org',
    costUsd: '₹1,950 for COMEDK UGET 2026 (₹3,200 if also taking Uni-GAUGE E 2026, held as one combined exam), plus transaction/internet-handling charges; non-refundable. COMEDK lists no category-wise reduction.',
    descriptionEn:
      'COMEDK UGET is the entrance test that COMEDK (the Consortium of Medical, Engineering and Dental Colleges of Karnataka) conducts. It is for first-year B.E./B.Tech admission to the unaided private engineering colleges of KUPECA (the Karnataka Unaided Private Engineering Colleges Association) that take part in its process. That is around 150 colleges, per the 2026 brochure. It is open to eligible candidates from across India. The computer-based test is in English only. It has 180 multiple-choice questions — 60 each in Physics, Chemistry and Mathematics — based on the CBSE Class 11 and 12 syllabus, with no negative marking. The test may run in several sessions, so ranks use percentile scores normalised across sessions. Seats are allotted through COMEDK\'s centralised single-window counselling. Despite the consortium\'s name, medical and dental admission is through NEET, and B.Arch seats in COMEDK counselling use NATA or JEE scores. A UGET score counts only for that year\'s admissions.',
    collegesAccepting: ['bmsce-bengaluru'],
    sources: [
      // Per-cycle documents: the UGET 2027 brochure replaces them — re-check the date, fee, eligibility and pattern then.
      { label: 'COMEDK — official site', url: 'https://www.comedk.org' },
      { label: 'COMEDK — UGET 2026 exam page (eligibility, calendar of events, fee, test pattern, FAQs)', url: 'https://www.comedk.org/about-uget-and-notification-2026' },
      { label: 'COMEDK UGET 2026 Information Brochure, notified 3 Feb 2026 (§2 about COMEDK, §3 eligibility, §7 scope and score validity, §12 fee, §16 test pattern, §18.2 normalisation) (PDF)', url: 'https://www.comedk.org/uploads/Information-brochure-2026-version-1.0.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'ssc-chsl',
    slug: 'ssc-chsl',
    shortName: 'SSC CHSL',
    fullName: 'Combined Higher Secondary (10+2) Level Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Staff Selection Commission (SSC)',
    frequency: 'Once a year in SSC\'s examination calendar (2026 notice published 7 September 2026; Tier-I and Tier-II dates to be notified)',
    mode: 'online',
    duration: 'Tier-I: 60 minutes. Tier-II: Session-I is 2 hours 15 minutes; Session-II is a skill test (15 minutes, Data Entry Operator posts) or a typing test (10 minutes, LDC/JSA). Candidates eligible for a scribe get more time.',
    totalMarks: 'Tier-I: four parts of 25 questions and 50 marks each, used to shortlist for Tier-II. Tier-II: Sections I and II, 180 marks each, decide merit; Section III (Computer Knowledge Test, 45 marks) and the skill/typing test are qualifying.',
    eligibility:
      'Class 12 (10+2) pass from a recognised board by 7 October 2026 (candidates who have appeared may apply). For Data Entry Operator posts in the Ministry of Consumer Affairs, Food and Public Distribution, SSC and the Ministry of Culture, Class 12 in the Science stream with Mathematics is required. Age 18–27 as on 1 August 2026, with category relaxations per the notice. Open to Indian citizens, and to certain others listed in the notice who hold a Government of India eligibility certificate.',
    websiteUrl: 'https://ssc.gov.in',
    costUsd: '₹100 (CHSL 2026); women and SC, ST, PwBD and Ex-servicemen candidates eligible for reservation are exempt',
    descriptionEn:
      'SSC CHSL is the Staff Selection Commission\'s examination for Group C posts — Lower Division Clerk/Junior Secretariat Assistant and Data Entry Operator (including Grade ‘A’). The posts are in central government ministries, departments and offices, and in various constitutional and statutory bodies and tribunals. It is computer-based and held in two tiers. Tier-I shortlists candidates for Tier-II. The merit list comes from Sections I and II of Tier-II, subject to qualifying its Computer Knowledge Test and the skill test (Data Entry Operators) or typing test (clerk and assistant posts). Wrong answers cost 0.50 marks in Tier-I and 1 mark in Tier-II\'s objective sections. Posts are allotted on merit and the candidate\'s post preferences. Vacancies, dates and cut-offs are set in each year\'s notice.',
    collegesAccepting: [],
    sources: [
      // Per-cycle document: the CHSL 2027 notice replaces it.
      { label: 'Staff Selection Commission (SSC) — official site', url: 'https://ssc.gov.in' },
      { label: 'SSC — Notice of Combined Higher Secondary (10+2) Level Examination, 2026, published 7 Sep 2026 (§4 nationality, §5 age, §8 qualifications, §10 fee, §13 scheme of examination, §17 mode of selection) (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_chsle_2026.pdf' },
      { label: 'SSC — Tentative Calendar of Examinations 2026-27 (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/ExamCalendar/Tentative_Calendar2026_27_08012026.pdf' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'ssc-mts',
    slug: 'ssc-mts',
    shortName: 'SSC MTS',
    fullName: 'Multi-Tasking (Non-Technical) Staff and Havaldar (CBIC & CBN) Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Staff Selection Commission (SSC)',
    frequency: 'Once a year in SSC\'s examination calendar (the 2025 examination\'s computer-based test ran 4–20 February 2026; the 2026 notice had not been published as of 30 September 2026)',
    mode: 'online',
    duration: '90 minutes: two 45-minute sessions on the same day (60 minutes each for candidates eligible for a scribe) — per the 2025 notice',
    totalMarks: 'Session-I: two parts of 20 questions and 60 marks each, no negative marking. Session-II: two parts of 25 questions and 75 marks each, with 1 mark deducted per wrong answer. Both sessions must be qualified, and merit is decided on Session-II alone (2025 notice).',
    eligibility:
      'Class 10 (Matriculation) pass from a recognised board by the cut-off date. Age 18–25 for MTS, or 18–27 for Havaldar and some MTS posts (as on 1 August 2025, with category relaxations per the notice). Havaldar candidates must also pass a Physical Efficiency Test and Physical Standard Test. Open to Indian citizens, and to certain others listed in the notice who hold a Government of India eligibility certificate.',
    websiteUrl: 'https://ssc.gov.in',
    costUsd: '₹100 (2025 notice); women and SC, ST, PwBD and Ex-servicemen candidates eligible for reservation are exempt',
    descriptionEn:
      'SSC MTS is the Staff Selection Commission\'s examination for Multi-Tasking (Non-Technical) Staff — a Group C, non-gazetted, non-ministerial post in central government ministries, departments and offices across states and union territories. It also recruits for Havaldar posts in the Central Board of Indirect Taxes and Customs (CBIC) and the Central Bureau of Narcotics (CBN), under the Ministry of Finance. It is a computer-based examination of two sessions held on the same day. Session-I and the General Awareness section are offered in English, Hindi and 13 regional languages. Both sessions must be qualified, and the merit list comes from Session-II. Havaldar candidates shortlisted on their Session-II scores then take a Physical Efficiency Test and Physical Standard Test run by CBIC and CBN. Vacancies, dates and cut-offs are set in each year\'s notice.',
    collegesAccepting: [],
    sources: [
      // The 2025 notice is still the latest MTS notice (30 Sep 2026) — switch to the 2026 notice once SSC publishes it.
      { label: 'Staff Selection Commission (SSC) — official site', url: 'https://ssc.gov.in' },
      { label: 'SSC — Notice of Multi-Tasking (Non-Technical) Staff and Havaldar (CBIC & CBN) Examination, 2025, published 26 Jun 2025 (§5 nationality, §6 age, §9 qualification, §11 fee, §14 scheme, §18 mode of selection) (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_mts_2025.pdf' },
      { label: 'SSC — MTS (NT) and Havaldar Examination 2025: CBE result write-up (exam held 4–20 Feb 2026) (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/writeup_mts_03082026.pdf' },
      { label: 'SSC — Notice Board (no 2026 MTS notice as of 30 Sep 2026)', url: 'https://ssc.gov.in/home/notice-board' },
      { label: 'SSC — Tentative Calendar of Examinations 2026-27 (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/ExamCalendar/Tentative_Calendar2026_27_08012026.pdf' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'ibps-po',
    slug: 'ibps-po',
    shortName: 'IBPS PO',
    fullName: 'IBPS Common Recruitment Process for Probationary Officers/Management Trainees (CRP PO/MT)',
    region: 'india',
    domain: 'general',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    frequency: 'Once a year (CRP PO/MT-XVI, for 2027–28 vacancies: Preliminary August 2026, Main October 2026, interviews November–December 2026 — tentative schedule in the notification)',
    mode: 'online',
    duration: 'Preliminary: 60 minutes; Main: 3 hours 10 minutes (160 minutes of objective tests plus a 30-minute descriptive paper)',
    totalMarks: 'Preliminary: 100 (each of the three tests must be qualified). Main: 200 (objective) plus 25 (descriptive). Interview: 100. Final merit weighs the Main exam and the interview 80:20. A quarter of a question\'s marks is deducted for each wrong objective answer.',
    eligibility:
      'Bachelor\'s degree in any discipline, with the result declared by the registration closing date (21 July 2026 for CRP PO/MT-XVI). Age 20–30 as on 1 July 2026, with category relaxations per the notification. Open to Indian citizens, and to certain others listed in the notification who hold a Government of India eligibility certificate.',
    websiteUrl: 'https://www.ibps.in',
    costUsd: '₹850 for most candidates (₹175 for SC, ST and PwBD candidates), inclusive of GST — CRP PO/MT-XVI; bank transaction charges are extra',
    descriptionEn:
      'IBPS PO is the Institute of Banking Personnel Selection\'s Common Recruitment Process for Probationary Officers/Management Trainees in the participating public sector banks listed in each notification (11 for CRP PO/MT-XVI, for 2027–28 vacancies). It has four stages. First comes an online Preliminary exam in English Language, Quantitative Aptitude and Reasoning Ability, and each test must be qualified. Next is an online Main exam of four objective tests plus a descriptive English paper. Shortlisted candidates must then take a non-qualifying Personality Test, followed by an interview conducted by the participating banks. Final merit weighs the Main exam and the interview 80:20. For each wrong objective answer, a quarter of that question\'s marks is deducted. Successful candidates are provisionally allotted to a bank on merit and preference. The process expires one year after provisional allotment, or when a fresh allotment is made, whichever is earlier.',
    collegesAccepting: [],
    sources: [
      // Per-cycle document: CRP PO/MT-XVII replaces it.
      { label: 'Institute of Banking Personnel Selection (IBPS) — official site', url: 'https://www.ibps.in' },
      { label: 'IBPS — CRP PO/MT-XVI page (notification, corrigenda, updates)', url: 'https://www.ibps.in/index.php/management-trainees-xvi/' },
      { label: 'IBPS — CRP PO/MT-XVI detailed notification, 1 Jul 2026 (§A participating banks, §B eligibility, §C fee, §D structure incl. Personality Test, §E penalty, §J interview; introduction: validity) (PDF)', url: 'https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'ibps-clerk',
    slug: 'ibps-clerk',
    shortName: 'IBPS Clerk',
    fullName: 'IBPS Common Recruitment Process for Customer Service Associates (CRP CSA — clerical cadre)',
    region: 'india',
    domain: 'general',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    frequency: 'Once a year (CRP CSA-XVI, for 2027–28 vacancies: Preliminary October 2026, Main December 2026 — tentative schedule in the notification)',
    mode: 'online',
    duration: 'Preliminary: 60 minutes; Main: 125 minutes',
    totalMarks: 'Preliminary: 100 (each of the three tests must be qualified). Main: 200, and the Main score alone decides merit (converted to 100 for provisional allotment). A quarter of a question\'s marks is deducted for each wrong answer.',
    eligibility:
      'Bachelor\'s degree in any discipline, with the result by 21 August 2026 for CRP CSA-XVI. Age 20–28 as on 1 August 2026, with category relaxations per the notification. Candidates also need computer literacy and proficiency in the specified local language of the one State or UT they apply for. Open to Indian citizens, and to certain others listed in the notification who hold a Government of India eligibility certificate.',
    websiteUrl: 'https://www.ibps.in',
    costUsd: '₹850 for most candidates (₹175 for SC, ST, PwBD, ESM and DESM candidates), inclusive of GST — CRP CSA-XVI; bank transaction charges are extra',
    descriptionEn:
      'IBPS Clerk is the Institute of Banking Personnel Selection\'s Common Recruitment Process for Customer Service Associates (CRP CSA; earlier rounds were titled CRP Clerical Cadre). It recruits for the participating public sector banks listed in each notification (11 for CRP CSA-XVI, for 2027–28 vacancies). Recruitment is State/UT-wise: a candidate applies for the vacancies of one State or UT only. First comes an online Preliminary exam in English Language, Numerical Ability and Reasoning Ability, and each test must be qualified. It is followed by an online Main exam. The notification\'s process runs from the Main exam straight to provisional allotment, with the Main score alone deciding merit. For each wrong answer, a quarter of that question\'s marks is deducted. Before joining, candidates must qualify a Local Language Proficiency Test, unless their Class 10 or higher records show they studied the language. Provisional allotment is by merit and preference. The process expires one year after provisional allotment, or when a fresh allotment is made, whichever is earlier.',
    collegesAccepting: [],
    sources: [
      // Per-cycle document: CRP CSA-XVII replaces it.
      { label: 'Institute of Banking Personnel Selection (IBPS) — official site', url: 'https://www.ibps.in' },
      { label: 'IBPS — CRP CSA (Customer Service Associate) XVI page (notification, corrigendum, updates)', url: 'https://www.ibps.in/index.php/clerical-cadre-xvi/' },
      { label: 'IBPS — CRP CSA-XVI detailed notification, 1 Aug 2026 (§A participating banks and State/UT-wise applications, §B eligibility, §C fee, §D structure, §E penalty, §F cut-off, §H local language test, §K provisional allotment; introduction: validity) (PDF)', url: 'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'sbi-po',
    slug: 'sbi-po',
    shortName: 'SBI PO',
    fullName: 'State Bank of India Recruitment of Probationary Officers',
    region: 'india',
    domain: 'general',
    conductingBody: 'State Bank of India (SBI)',
    // The /exams cards cut frequency at the first '(' — the cycle detail stays inside it.
    frequency: 'Once a year (the 2026-27 advertisement, CRPD/PO/2026-27/09, set tentative dates: Preliminary in August 2026, Main in September 2026, Phase III in October/November 2026)',
    mode: 'online',
    duration: 'Preliminary: 1 hour. Main: 3 hours 30 minutes, made up of a 3-hour objective test and a 30-minute typed descriptive paper (2026-27 advertisement)',
    totalMarks: 'Preliminary: 100 (used only to shortlist for the Main). Main: 230 (200 objective + 30 descriptive). Group exercise and interview: 50. The final merit list scales the Main to 75 and Phase III to 25, out of 100 (2026-27 advertisement)',
    eligibility:
      'Indian citizens with a graduation degree in any discipline from a recognised university. Final-year or final-semester students may apply provisionally, but must show they passed by 30 September 2026. Age 21–30 as on 1 April 2026, with upper-age relaxation for reserved categories. There is a limit on attempts: 6 for UR/EWS, 9 for OBC and for PwBD UR/EWS, and no limit for SC/ST. Each Main exam taken counts as an attempt (2026-27 advertisement)',
    websiteUrl: 'https://sbi.bank.in/web/careers/current-openings',
    costUsd: '₹750 for Unreserved, EWS and OBC candidates; nil for SC, ST and PwBD candidates. This is the non-refundable application fee and intimation charge in the SBI PO 2026-27 advertisement (CRPD/PO/2026-27/09)',
    descriptionEn:
      'SBI PO is the State Bank of India\'s own recruitment of Probationary Officers for its officer cadre. Selection runs in three phases: an online preliminary exam; an online main exam of objective tests plus a typed descriptive paper; and Phase III, which is a psychometric test, a group exercise and an interview. Wrong answers in the objective tests lose a quarter of the question\'s marks. The final merit list combines the main exam and Phase III marks; preliminary marks are not counted. Pattern, vacancies and dates are set by SBI each year in the official advertisement.',
    collegesAccepting: [],
    sources: [
      // Per-cycle document: the 2027-28 advertisement replaces it.
      { label: 'State Bank of India — Recruitment of Probationary Officers 2026-27, detailed advertisement CRPD/PO/2026-27/09 (PDF)', url: 'https://sbi.bank.in/documents/77530/57941/18062026_1_Detailed_Adv.2026.pdf/1f1a9532-8a2f-6e59-08a0-616d62a497b1?t=1781759726353' },
      { label: 'State Bank of India — Careers: current openings (official)', url: 'https://sbi.bank.in/web/careers/current-openings' },
      { label: 'State Bank of India — Careers: Probationary Officers (official)', url: 'https://sbi.bank.in/web/careers/probationary-officers' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'rbi-grade-b',
    slug: 'rbi-grade-b',
    shortName: 'RBI Grade B',
    fullName: 'RBI Officers in Grade \'B\' (Direct Recruitment) — General, DEPR and DSIM cadres',
    region: 'india',
    domain: 'general',
    conductingBody: 'Reserve Bank of India Services Board (RBISB), for the Reserve Bank of India',
    frequency: 'Once per panel year. The PY 2026 notice was published on 29 April 2026, with Phase I on 13–14 June 2026 and Phase II on 25–26 July 2026',
    // General cadre fully online; some DEPR and DSIM papers show the question on screen and take answers on paper (PY 2026 scheme).
    mode: 'both',
    duration: 'Varies by cadre (PY 2026). General: Phase I is 120 minutes; Phase II has three papers of 120, 90 and 120 minutes. DEPR: four papers of 120 minutes each. DSIM: papers of 120, 180 and 90 minutes',
    totalMarks: 'General: Phase I is 200 marks and only shortlists for Phase II. Phase II is 300 marks and the interview 75; the merit list adds Phase II and interview marks. DEPR: 400 across four papers plus a 75-mark interview. DSIM: 300 across three papers plus a 75-mark interview (PY 2026)',
    eligibility:
      'Citizens of India, subjects of Nepal or Bhutan, and certain other categories named in the notice (the latter need a Government of India eligibility certificate). Age 21–30 as on 1 April 2026, with relaxations: for example, the upper limit is 32 with an M.Phil. and 34 with a Ph.D. General cadre: a bachelor\'s degree with at least 60% (50% for SC/ST/PwBD), or a postgraduate degree with at least 55% (pass marks for SC/ST/PwBD). DEPR: a master\'s in economics or finance with at least 55% (50% for SC/ST/PwBD). DSIM: a master\'s in statistics, mathematics, econometrics, data science or a related field with at least 55%, or a four-year bachelor\'s in those fields with at least 60% (50% for SC/ST/PwBD in each case). General and EWS candidates who have already taken Phase I six times may not apply (PY 2026 notice)',
    websiteUrl: 'https://opportunities.rbi.org.in',
    costUsd: '₹850 + 18% GST for General, OBC and EWS candidates (application fee including intimation charges). ₹100 + 18% GST for SC, ST and PwBD candidates (intimation charges only). Nil for eligible RBI staff. Bank and transaction charges are extra. Figures are from the Grade \'B\' PY 2026 notice (RBISB/DA/01/2026-27)',
    descriptionEn:
      'RBI Grade \'B\' (Direct Recruitment) is how the Reserve Bank of India recruits officers in Grade \'B\' for three cadres: General, DEPR (Economic and Policy Research) and DSIM (Statistics and Information Management). The Reserve Bank of India Services Board runs it. The General cadre has an online Phase I objective paper, then an online Phase II of three papers (objective and typed descriptive answers), then an interview. DEPR and DSIM have their own economics or statistics papers (some descriptive answers are handwritten on paper), then an interview. Candidates take a personality assessment before the interview; it carries no marks. Eligibility, pattern, vacancies and dates are set in each panel year\'s official notice.',
    collegesAccepting: [],
    sources: [
      // Per-panel-year documents: the PY 2027 notice replaces them. The RBI hosts serve a bot check to curl; the pages are live in a browser.
      { label: 'Reserve Bank of India — Officers in Grade \'B\' (DR) General/DEPR/DSIM, Panel Year 2026 notice (RBISB/DA/01/2026-27)', url: 'https://opportunities.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4997' },
      { label: 'Reserve Bank of India — Grade \'B\' (DR) General PY 2026: scheme of selection (Appendix-II, PDF)', url: 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DEPR29042026_A2.pdf' },
      { label: 'Reserve Bank of India — Grade \'B\' (DR) DEPR and DSIM PY 2026: scheme of selection (Appendix-III, PDF)', url: 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DEPR29042026_A3.pdf' },
      { label: 'Reserve Bank of India — opportunities/recruitment portal', url: 'https://opportunities.rbi.org.in' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'ssc-cgl',
    slug: 'ssc-cgl',
    shortName: 'SSC CGL',
    fullName: 'SSC Combined Graduate Level Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Staff Selection Commission (SSC)',
    // The /exams cards cut frequency at the first '(' — the cycle detail stays inside it.
    frequency: 'Once a year (CGL 2026: Tier-I, computer-based, scheduled for 30 September–30 October 2026 per SSC\'s notice of 12 September 2026; Tier-II tentatively December 2026)',
    mode: 'online',
    duration: 'Tier-I: 1 hour. Tier-II Paper-I: 2 hours 15 minutes (Session I), plus a 15-minute Data Entry Speed Test (Session II). Paper-II (Statistics) and Paper-III (General Studies — Finance and Economics): 2 hours each, only for the posts that require them (CGL 2026 notice)',
    totalMarks: 'Tier-I: 200 (four sections of 50; used only to shortlist for Tier-II). Tier-II Paper-I: Sections I and II carry 390 marks (180 + 210) and decide merit. Section III (Computer Knowledge Test, 60 marks) and Section IV (Data Entry Speed Test) are qualifying only. Paper-II and Paper-III: 200 each, for the posts that require them. The final merit list uses Tier-II only (CGL 2026 notice)',
    eligibility:
      'Citizens of India, subjects of Nepal or Bhutan, and certain persons of Indian origin named in the notice (the latter need a Government of India eligibility certificate). A bachelor\'s degree from a recognised university is required. Junior Statistical Officer and Statistical Investigator Grade-II need specified subjects, and the state-cadre audit and accounts posts need proficiency in the state\'s language. Final-year students may apply if they hold the degree by 1 August 2026. Age limits vary by post — 18–27, 20–30, 18–30 or 18–32 years as on 1 August 2026 — with upper-age relaxation for reserved categories (CGL 2026 notice)',
    websiteUrl: 'https://ssc.gov.in',
    costUsd: '₹100. Women candidates, and SC, ST, PwBD and Ex-servicemen candidates eligible for reservation, pay no fee (CGL 2026 notice)',
    descriptionEn:
      'SSC CGL (Combined Graduate Level) is conducted by the Staff Selection Commission. It fills Group \'B\' and Group \'C\' posts in Government of India ministries, departments and organisations, and in various constitutional and statutory bodies and tribunals. It is a computer-based examination in two tiers: Tier-I shortlists candidates for Tier-II, and the final merit list is based on Tier-II only. Some posts also require Paper-II (Statistics) or Paper-III (General Studies — Finance and Economics). Posts, pattern, vacancies and dates are set in the official notice each year.',
    collegesAccepting: [],
    sources: [
      // Per-cycle documents: the CGL 2027 notice replaces them.
      { label: 'Staff Selection Commission — Combined Graduate Level Examination, 2026 notice (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf' },
      { label: 'Staff Selection Commission — Important notice: CGL 2026 Tier-I schedule, 12 September 2026 (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Important%20Notice%202026_cgle_2026_12092026.pdf' },
      { label: 'Staff Selection Commission — Tentative calendar of examinations 2026-27 (PDF)', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/ExamCalendar/Tentative_Calendar2026_27_08012026.pdf' },
      { label: 'Staff Selection Commission (SSC) — official site', url: 'https://ssc.gov.in' },
    ],
    lastVerified: '2026-09-30',
  },

// ──────────────────────── Set 8 exam records — defence ──────────────────────
  {
    id: 'cds',
    slug: 'cds',
    shortName: 'CDS',
    fullName: 'Combined Defence Services Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Union Public Service Commission (UPSC)',
    // The /exams cards cut frequency at the first '(' — the cycle detail stays inside it.
    frequency: 'Twice a year (CDS (I) and CDS (II)). CDS (II) 2026 was held on 13 September 2026. UPSC\'s 2027 calendar schedules CDS (I) 2027 for 11 April 2027 (notification on 2 December 2026)',
    mode: 'offline',
    duration: '2 hours per paper: three papers for IMA, INA and AFA, and two for OTA (CDS II 2026 notice)',
    totalMarks: 'Written: 300 for IMA, INA and AFA (English, General Knowledge and Elementary Mathematics, 100 each) and 200 for OTA (English and General Knowledge). The SSB interview carries the same maximum as the written exam for each course (CDS II 2026 notice)',
    eligibility:
      'Citizens of India, subjects of Nepal, and certain persons of Indian origin named in the notice; some need a Government of India eligibility certificate. IMA and OTA: a degree from a recognised university. INA: an engineering degree, or a B.Sc. with Physics (with Physics and Mathematics at 10+2). AFA: a degree with Physics and Mathematics at 10+2, or a B.E. Final-year students may apply. Age (CDS II 2026): IMA and INA 19–24, unmarried men. AFA 20–24, or up to 26 with a DGCA Commercial Pilot Licence; candidates under 25 must be unmarried. OTA 19–25: unmarried men, and unmarried women or issueless widows or divorcees who have not remarried. Women are considered only for the OTA Short Service Commission course',
    websiteUrl: 'https://upsc.gov.in',
    costUsd: '₹200; women, SC and ST candidates are exempt (CDS II 2026 notice)',
    descriptionEn:
      'The Combined Defence Services Examination is conducted by UPSC twice a year. It is for admission to officer-training courses at the Indian Military Academy and the Officers\' Training Academy (Army), the Indian Naval Academy and the Air Force Academy. Women are considered only for the Short Service Commission course at OTA. Selection is an offline objective written examination, marked on an OMR sheet with negative marking. It is followed by an intelligence and personality test at a Services Selection Board and a medical examination. Eligibility, pattern, vacancies and dates are set in each UPSC notice.',
    collegesAccepting: [],
    sources: [
      { label: 'UPSC — Active Examinations and Combined Defence Services notices', url: 'https://www.upsc.gov.in/active-examinations/' },
      { label: 'UPSC — Programme of Examinations (Annual Calendar)', url: 'https://www.upsc.gov.in/examination-calendar/' },
      { label: 'Union Public Service Commission (UPSC) — official site', url: 'https://www.upsc.gov.in/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-28',
  },
  {
    id: 'afcat',
    slug: 'afcat',
    shortName: 'AFCAT',
    fullName: 'Air Force Common Admission Test',
    region: 'india',
    domain: 'general',
    conductingBody: 'Indian Air Force',
    frequency: 'Twice a year (Cycle 01 and Cycle 02). AFCAT 01/2026 was held on 31 January 2026 and AFCAT 02/2026 on 8 August 2026',
    mode: 'online',
    duration: '2 hours (AFCAT 02/2026)',
    totalMarks: '300: 100 objective questions, with +3 for a correct answer and −1 for a wrong one (AFCAT 02/2026)',
    eligibility:
      'Indian citizens, men and women, who must be unmarried when the course starts. Age as on 1 July 2027 (AFCAT 02/2026): Flying Branch 20–24, or up to 26 with a valid DGCA Commercial Pilot Licence; Ground Duty branches 20–26. Flying Branch: Physics and Mathematics at 10+2, plus a three-year degree in any discipline or a four-year BE/B.Tech (or AMIE/AeSI Sections A and B). Ground Duty (Technical): Physics and Mathematics at 10+2, plus a four-year engineering degree in listed disciplines. Ground Duty (Non-Technical): a degree matching the branch, for example a B.Com or finance degree for Accounts, or a postgraduate degree for Education. Final-year students may apply',
    websiteUrl: 'https://afcat.edcil.co.in/',
    costUsd: '₹550 + 18% GST, non-refundable (AFCAT 02/2026). Not charged for NCC Special Entry or GATE Score Entry',
    descriptionEn:
      'AFCAT is conducted by the Indian Air Force twice a year. It selects candidates for officer training in the Flying Branch and the Ground Duty (Technical and Non-Technical) branches, with Permanent or Short Service Commission depending on the branch. Candidates who reach the qualifying marks in the online test are called to an Air Force Selection Board (AFSB). AFSB testing has a first-day screening stage (an officer intelligence rating test and a picture perception and discussion test), then psychological tests, group tests and an interview. Recommended Flying Branch candidates also take the Computerised Pilot Selection System. NCC Special Entry and GATE Score Entry candidates are called directly to AFSB testing without taking AFCAT. Eligibility, pattern, vacancies and dates are set in each cycle\'s official notification.',
    collegesAccepting: [],
    sources: [
      // Per-cycle document: the AFCAT 01/2027 notification replaces it — re-check age, fee and scheme then.
      { label: 'Indian Air Force — AFCAT 02/2026 notification, courses commencing July 2027 (PDF)', url: 'https://afcat.edcil.co.in/assets/images/news/AFCAT_02_2026/Notification%20for%20AFCAT%20Cycle%2002-2026.pdf' },
      { label: 'AFCAT — official portal (Indian Air Force)', url: 'https://afcat.edcil.co.in/' },
      { label: 'Indian Air Force — official website', url: 'https://indianairforce.nic.in/' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    id: 'capf-ac',
    slug: 'capf-ac',
    shortName: 'CAPF AC',
    fullName: 'Central Armed Police Forces (Assistant Commandants) Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Union Public Service Commission (UPSC)',
    frequency: 'Once a year — the 2026 written examination was held on 19 July 2026, and UPSC\'s programme of examinations for 2027 already lists the 2027 examination (confirm dates on upsc.gov.in)',
    mode: 'offline',
    duration: 'Written examination on one day: Paper I 2 hours (10 AM–12 noon) and Paper II 3 hours (2–5 PM)',
    totalMarks: 'Paper I (General Ability and Intelligence, objective, with negative marking) 250; Paper II (General Studies, Essay and Comprehension) 200; Interview/Personality Test 150 — the final merit list uses the written and interview marks',
    eligibility:
      'Indian citizenship (the Rules also do not debar subjects of Nepal or Bhutan); men and women are both eligible; aged 20 to 25 on 1 August 2026 (born between 2 August 2001 and 1 August 2006), with upper-age relaxation of up to 5 years for SC/ST and 3 years for OBC candidates, among others; a Bachelor\'s degree or equivalent (candidates appearing in the qualifying exam in 2026 may apply); the prescribed physical and medical standards apply. Confirm in the current UPSC notice.',
    websiteUrl: 'https://upsc.gov.in',
    costUsd: '₹200 (CAPF (ACs) Examination 2026); female, SC and ST candidates are exempt; OBC and EWS candidates pay the full fee',
    descriptionEn:
      'The CAPF (ACs) Examination is conducted by UPSC to recruit Assistant Commandants (Group A). The forces are the Border Security Force (BSF), Central Reserve Police Force (CRPF), Central Industrial Security Force (CISF), Indo-Tibetan Border Police (ITBP) and Sashastra Seema Bal (SSB). Selection has four stages: a written examination of two papers (Paper II is evaluated only for candidates who reach the minimum qualifying marks in Paper I), Physical Standards and Physical Efficiency Tests, an Interview/Personality Test, and Medical Standards Tests. The final merit list is drawn from the written and interview marks. Vacancies, dates and eligibility are set in each year\'s UPSC notice.',
    collegesAccepting: [],
    sources: [
      { label: 'UPSC — Active Examinations and CAPF (ACs) notifications', url: 'https://www.upsc.gov.in/active-examinations/' },
      { label: 'UPSC — Programme of Examinations (Annual Calendar)', url: 'https://www.upsc.gov.in/examination-calendar/' },
      { label: 'Union Public Service Commission (UPSC) — official site', url: 'https://www.upsc.gov.in/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-28',
  },
// ─────────────────────────── Set 9 — Teaching / research exams ─────────────
  {
    id: 'ctet',
    slug: 'ctet',
    shortName: 'CTET',
    fullName: 'Central Teacher Eligibility Test',
    region: 'india',
    domain: 'general',
    conductingBody: 'Central Board of Secondary Education (CBSE)',
    frequency: 'Held in numbered editions announced by CBSE — the 21st edition in February 2026; the 22nd is scheduled for 12–13 December 2026 (confirm on ctet.nic.in)',
    mode: 'offline',
    duration: '2 hours 30 minutes per paper (Paper II in the morning shift, Paper I in the afternoon shift)',
    totalMarks: '150 marks per paper — 150 multiple-choice questions of one mark each, no negative marking; under NCTE\'s notification a score of 60% or more is a TET pass (school managements may give concessions to reserved categories)',
    eligibility:
      'The minimum teacher qualifications in NCTE\'s Minimum Qualifications Regulations (as amended), or in the Recruitment Rules of the appropriate government, KVS or NVS; NCTE allows up to 5% relaxation in the qualifying marks of the minimum educational qualification for SC/ST/OBC/differently-abled candidates. Eligibility is finally verified by the recruiting authority — confirm on ctet.nic.in and ncte.gov.in',
    websiteUrl: 'https://ctet.nic.in',
    costUsd: 'CTET September 2026 (22nd edition): General/OBC (NCL) ₹1,000 for one paper or ₹1,200 for both; SC/ST/differently-abled ₹500 for one paper or ₹600 for both; GST extra',
    descriptionEn:
      'CTET is the Central Government\'s teacher eligibility test, conducted by CBSE in pen-and-paper mode on OMR answer sheets. Paper I is for those who intend to teach Classes I–V and Paper II for Classes VI–VIII; anyone who wants to teach both levels takes both papers. It applies to Central Government schools (KVS, NVS, Central Tibetan Schools and others). It also applies to schools under the administrative control of certain Union Territories, including Delhi. Unaided private schools may also consider it, and a state may consider it if it does not conduct its own TET. CBSE-affiliated schools require teachers of Classes I–VIII to have passed CTET or a TET. A CTET pass is one of the eligibility criteria for appointment, not a right to a job — recruitment is carried out separately by the school or recruiting authority. The qualifying certificate is valid for life for appointment unless the appropriate government notifies otherwise, and there is no limit on attempts.',
    collegesAccepting: [],
    sources: [
      // Per-edition documents: re-check them when the 23rd edition's bulletin is published. ctet.nic.in drops some TLS connections from scripts; it is live in a browser.
      { label: 'CTET — official portal (CBSE)', url: 'https://ctet.nic.in' },
      { label: 'CBSE — CTET September 2026 Information Bulletin (22nd edition)', url: 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf' },
      { label: 'CBSE — public notice: 22nd edition of CTET on 12–13 December 2026 (14 Sep 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/09/20260914325514446.pdf' },
      { label: 'CBSE — public notice: re-opening of applications for the 22nd edition (25 Aug 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/08/20260825641447501.pdf' },
      { label: 'CTET — Eligibility Criteria (CBSE)', url: 'https://ctet.nic.in/eligibility-criteria/' },
      { label: 'CBSE — CTET frequently asked questions (certificate validity)', url: 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2025/08/2025080565.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'ugc-net',
    slug: 'ugc-net',
    shortName: 'UGC NET',
    fullName: 'University Grants Commission National Eligibility Test',
    region: 'india',
    domain: 'general',
    conductingBody: 'National Testing Agency (NTA) on behalf of the University Grants Commission (UGC)',
    frequency: 'A June and a December cycle each year (e.g. the December 2025 and June 2026 cycles, each with its own bulletin); the June 2026 exam was held in June–July 2026, with a re-exam for three subjects on 9–10 September 2026 — confirm the next cycle on ugcnet.nta.nic.in',
    mode: 'online',
    duration: '3 hours (180 minutes) — Paper 1 and Paper 2 in one sitting with no break',
    totalMarks: '300 — Paper 1: 50 questions (100 marks); Paper 2: 100 questions (200 marks); 2 marks per correct answer, no negative marking',
    eligibility:
      'For Indian nationals. A Master\'s degree or equivalent with at least 55% (50% for OBC-NCL, SC, ST, PwD/PwBD and third-gender candidates); final-year Master\'s students may apply provisionally. A four-year bachelor\'s degree with at least 75% (5% relaxation for eligible categories) qualifies for JRF and PhD admission, but not for Assistant Professor. JRF upper age limit: 30 years as on 1 June 2026, with relaxations; no upper age limit for Assistant Professor or PhD admission. (UGC-NET June 2026 bulletin)',
    websiteUrl: 'https://ugcnet.nta.nic.in',
    costUsd: 'UGC-NET June 2026: ₹1,150 General/Unreserved; ₹600 Gen-EWS/OBC-NCL; ₹325 SC/ST/PwD/PwBD/third gender; bank or gateway processing charges and GST extra',
    descriptionEn:
      'UGC-NET is conducted by NTA for the University Grants Commission in Computer-Based Test (CBT) mode across a broad range of subjects. It determines eligibility in three categories: award of Junior Research Fellowship (JRF) with appointment as Assistant Professor and PhD admission; appointment as Assistant Professor and PhD admission; and PhD admission only. Paper 1 assesses teaching and research aptitude — reasoning, reading comprehension, divergent thinking and general awareness; Paper 2 is based on the subject the candidate chooses. For PhD admission under categories 2 and 3, NET marks carry 70% weight and the university\'s interview 30%, and they count for one year from the result; JRF-qualified candidates are admitted to a PhD through an interview. NTA publishes subject- and category-wise cut-off marks with each result.',
    collegesAccepting: [
      'jawaharlal-nehru-university',
      'university-of-hyderabad',
      'iiser-pune',
      'iiser-kolkata',
      'isi-kolkata',
      'cmi-chennai',
      'iiser-bhopal',
      'andhra-university',
    ],
    sources: [
      // Per-cycle document: the December 2026 bulletin replaces it.
      { label: 'UGC-NET — official portal (NTA)', url: 'https://ugcnet.nta.nic.in' },
      { label: 'NTA — UGC-NET June 2026 Information Bulletin (as on 30.04.2026)', url: 'https://cdnbbsr.s3waas.gov.in/s301eee509ee2f68dc6014898c309e86bf/uploads/2026/04/202604301078678748.pdf' },
      { label: 'NTA — press release: declaration of UGC-NET June 2026 results (28 Aug 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s301eee509ee2f68dc6014898c309e86bf/uploads/2026/08/20260828605740344.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'csir-net',
    slug: 'csir-net',
    shortName: 'CSIR NET',
    fullName: 'CSIR-UGC National Eligibility Test',
    region: 'india',
    domain: 'science',
    conductingBody: 'National Testing Agency (NTA) on behalf of the Council of Scientific and Industrial Research (CSIR)',
    frequency: 'Twice a year, in June and December cycles; the June 2026 cycle was held on 17–18 July 2026 — confirm the next cycle on csirnet.nta.nic.in',
    mode: 'online',
    duration: '3 hours (180 minutes)',
    totalMarks: '200 marks per subject paper, in three parts (A, B and C); the number of questions, marks per question and negative marking vary by subject — e.g. Part C of Mathematical Sciences has no negative marking',
    eligibility:
      'Indian citizens only. A Master\'s degree or equivalent with at least 55% (50% for OBC-NCL, SC, ST, PwD/PwBD and third-gender candidates); final-year students may apply provisionally. A four-year bachelor\'s degree with at least 75% (5% relaxation for eligible categories) qualifies for JRF and PhD admission, but not for Assistant Professor. JRF upper age limit: 30 years as on 1 July 2026, with relaxations; no upper age limit for Assistant Professor or PhD admission. (Joint CSIR-UGC NET June 2026 bulletin)',
    websiteUrl: 'https://csirnet.nta.nic.in',
    costUsd: 'Joint CSIR-UGC NET June 2026: ₹1,150 General; ₹600 Gen-EWS/OBC-NCL; ₹325 SC/ST/PwD/PwBD/third gender; bank or payment-gateway service charges extra',
    descriptionEn:
      'Joint CSIR-UGC NET is conducted by NTA for the Council of Scientific and Industrial Research in Computer-Based Test (CBT) mode. It covers five subjects: Chemical Sciences; Earth, Atmospheric, Ocean and Planetary Sciences; Life Sciences; Mathematical Sciences; and Physical Sciences. Results fall into three categories: JRF with eligibility for Assistant Professor and PhD admission; eligibility for Assistant Professor and PhD admission; and eligibility for PhD admission only. Each paper has three parts: Part A (general aptitude, common to all subjects), Part B (subject-related conventional multiple-choice questions) and Part C (higher-value analytical questions that apply scientific concepts). For PhD admission under categories 2 and 3, NET marks carry 70% weight and the university\'s interview 30%, and they count for one year from the result; the Assistant Professor certificate has no end date.',
    collegesAccepting: [
      'iiser-pune',
      'iiser-kolkata',
      'isi-kolkata',
      'cmi-chennai',
      'iiser-bhopal',
    ],
    sources: [
      // Per-cycle document: the December 2026 bulletin replaces it.
      { label: 'Joint CSIR-UGC NET — official portal (NTA)', url: 'https://csirnet.nta.nic.in' },
      { label: 'NTA — Joint CSIR-UGC NET June 2026 Information Bulletin', url: 'https://cdnbbsr.s3waas.gov.in/s3efdf562ce2fb0ad460fd8e9d33e57f57/uploads/2026/05/202605271224945892.pdf' },
      { label: 'NTA — About Joint CSIR-UGC NET (twice a year; Indian citizens)', url: 'https://csirnet.nta.nic.in/about-joint-csir-ugc/' },
      { label: 'CSIR-HRDG — CSIR-UGC NET syllabus and paper structure', url: 'https://csirhrdg.res.in/Home/Index/1/Default/3485/78' },
      { label: 'NTA — press release: scores of Joint CSIR-UGC NET June 2026 (29 Aug 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s3efdf562ce2fb0ad460fd8e9d33e57f57/uploads/2026/08/20260829458652006.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
// Set 10 — no new exam records. This file is intentionally empty.
// Set 11 creates no new exam records.
// Set 13 — no new exam records
// Set 14 — No new exam records for this set.
// Set 15 creates no new exam records.
// Set 16 creates no new exam records.
// ──────────────────── Set 18 — Specialized & PG entrance exams ────────────────────
  {
    id: 'cuet-pg',
    slug: 'cuet-pg',
    shortName: 'CUET PG',
    fullName: 'Common University Entrance Test for Postgraduate Programmes',
    region: 'india',
    domain: 'graduate-admission',
    conductingBody: 'National Testing Agency (NTA)',
    // The /exams cards cut frequency at the first '(' — the cycle detail stays inside it.
    frequency: 'One edition per admission session (CUET (PG) 2026 was held in March 2026 for 2026–27 admissions; confirm the next edition on exams.nta.nic.in/cuet-pg)',
    mode: 'online',
    duration: '90 minutes per test paper',
    totalMarks: '75 questions per test paper, 4 marks each (300 marks); 1 mark deducted for each wrong answer; candidates may choose up to four test papers',
    eligibility: 'A Bachelor\'s degree or equivalent, or appearing in its final year in 2026; no age limit for the test. Each participating university sets its own programme eligibility, reservation and age rules — check its website before applying.',
    websiteUrl: 'https://exams.nta.nic.in/cuet-pg/',
    costUsd: 'CUET (PG) 2026, for up to two test papers: ₹1,400 General; ₹1,200 Gen-EWS/OBC-NCL; ₹1,100 SC/ST/third gender; ₹1,000 PwD/PwBD (each additional paper ₹700 General, ₹600 other categories); ₹7,000 for test centres outside India (₹3,500 per additional paper); bank or gateway charges and GST extra',
    descriptionEn:
      'CUET (PG) is a computer-based entrance test conducted by NTA for admission to postgraduate programmes at central universities and other participating universities and institutions. Candidates choose up to four test papers mapped to the programmes they are applying for. NTA\'s role ends with the result: each participating university prepares its own merit list and runs its own counselling, applying its own eligibility, reservation and other criteria. The CUET (PG) 2026 score is valid for admission to the 2026–27 academic year only.',
    collegesAccepting: [
      'university-of-delhi',
      'jawaharlal-nehru-university',
      'banaras-hindu-university',
      'university-of-hyderabad',
      'tiss-mumbai',
      'jamia-millia-islamia',
    ],
    sources: [
      // Per-cycle document: the CUET (PG) 2027 bulletin (expected around December 2026) replaces it.
      { label: 'NTA — CUET (PG) official portal', url: 'https://exams.nta.nic.in/cuet-pg/' },
      { label: 'NTA — CUET (PG) Information Bulletin page', url: 'https://exams.nta.nic.in/document/cuet-pg-information-bulletin/' },
      { label: 'NTA — CUET (PG) 2026 Information Bulletin', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2025/12/202512161583029269.pdf' },
      { label: 'NTA — clarification on rescheduled CUET (PG) 2026 papers (Annexure lists total marks 300)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/06/202606141399769113.pdf' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'neet-pg',
    slug: 'neet-pg',
    shortName: 'NEET PG',
    fullName: 'National Eligibility cum Entrance Test (Postgraduate)',
    region: 'india',
    domain: 'medicine',
    conductingBody: 'National Board of Examinations in Medical Sciences (NBEMS)',
    frequency: 'NEET-PG 2026: 30 August 2026, in a single shift — each year\'s date is set in that year\'s Information Bulletin',
    mode: 'online',
    duration: '3 hours 30 minutes (NEET-PG 2026: five timed sections of 42 minutes each)',
    totalMarks: '720 (NEET-PG 2026: 180 multiple-choice questions; +4 for a correct answer, −1 for a wrong one, 0 if unattempted)',
    eligibility: 'An MBBS degree or provisional MBBS pass certificate recognised under the NMC Act, 2019; permanent or provisional MBBS registration with the NMC or a State Medical Council; and one year of internship completed by the bulletin\'s cut-off date (30 September 2026 for NEET-PG 2026). Indian citizens and OCI cardholders whose medical qualification is from outside India must also have qualified the FMGE; a foreign national\'s basic medical qualification must be recognised by the NMC.',
    websiteUrl: 'https://natboard.edu.in/viewnbeexam?exam=neetpg',
    costUsd: '₹3,500 for General, OBC and EWS candidates; ₹2,500 for SC, ST and PwBD candidates (NEET-PG 2026; payment-gateway charges extra)',
    descriptionEn:
      'NEET-PG is the single eligibility-cum-entrance examination for admission to MD, MS and PG Diploma courses in India, prescribed under the National Medical Commission Act, 2019. It covers All India 50% quota seats, state quota seats, private medical colleges and deemed universities, Armed Forces Medical Services institutions, and post-MBBS DNB and NBEMS Diploma courses. AIIMS New Delhi and the other AIIMS, PGIMER Chandigarh, JIPMER Puducherry, NIMHANS Bengaluru and the Sree Chitra Tirunal Institute for Medical Sciences and Technology, Trivandrum are not covered by its centralised MD/MS admissions. NEET-PG 2026 was a computer-based test of 180 multiple-choice questions in English, in five timed sections of 36 questions (42 minutes each); a correct answer earns 4 marks and a wrong one loses 1. The NEET-PG 2026 result counts for the 2026–27 admission session only.',
    collegesAccepting: [
      'aligarh-muslim-university',
      'manipal-academy-of-higher-education',
    ],
    sources: [
      // Per-cycle document: the NEET-PG 2027 bulletin replaces it (NBEMS hosts it on Google Drive, linked from its own NEET-PG page).
      { label: 'NBEMS — NEET-PG (overview, bulletin, application, results)', url: 'https://natboard.edu.in/viewnbeexam?exam=neetpg' },
      { label: 'NBEMS — NEET-PG 2026 Information Bulletin (linked from the NBEMS NEET-PG page)', url: 'https://drive.google.com/file/d/1WmFcaFZhEAaRFrBBgTGUENX81cQwQkVT/view' },
      { label: 'NBEMS — NEET-PG results (NEET-PG 2026 result, total score out of 720)', url: 'https://natboard.edu.in/parinam/neetpg/index' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'nata',
    slug: 'nata',
    shortName: 'NATA',
    fullName: 'National Aptitude Test in Architecture',
    region: 'india',
    domain: 'undergraduate-admission',
    conductingBody: 'Council of Architecture (CoA)',
    frequency: 'NATA 2026 — Phase 1: Fridays and Saturdays from 4 April to 13 June 2026 (up to two attempts, for centralised admission counselling); Phase 2: 7–8 August 2026 (one attempt, for seats left vacant after counselling). A candidate may sit only one phase.',
    mode: 'both',
    duration: '3 hours: Part A (drawing and composition, offline) 90 minutes + Part B (computer-based adaptive test) 90 minutes — NATA 2026',
    totalMarks: '200: Part A 80 + Part B 120 (NATA 2026). Phase 1 scorecards show the best raw score and a percentile score; Phase 2 shows a raw score only. No minimum raw score is prescribed for qualifying.',
    eligibility: 'To sit NATA 2026: passed or appearing in Class 10+2 with the subjects the Council prescribes, or in a 10+3 Diploma with Mathematics. For B.Arch. admission (CoA Minimum Standards of Architectural Education Regulations, 2020): 10+2 with Physics and Mathematics as compulsory subjects plus one of Chemistry, Biology, a technical vocational subject, Computer Science, Information Technology, Informatics Practices, Engineering Graphics or Business Studies, with at least 45% aggregate — or a 10+3 Diploma with Mathematics as a compulsory subject and at least 45% aggregate.',
    websiteUrl: 'https://www.nata.in/',
    costUsd: '₹1,750 per test for General and OBC (NCL) candidates; ₹1,250 for SC, ST, EWS and PwD; ₹1,000 for transgender candidates; ₹15,000 for a test outside India (NATA 2026, non-refundable)',
    descriptionEn:
      'NATA (National Aptitude Test in Architecture) is the Council of Architecture\'s aptitude test for admission to the five-year B.Arch. degree in India, held since 2006. CoA regulations require B.Arch. applicants to qualify an aptitude test in architecture — NATA or the NTA\'s JEE — and the admissions themselves are made by state, UT and institutional admission authorities. NATA 2026 had two parts. Part A was an offline drawing and composition test (three questions, 80 marks). Part B was a computer-based adaptive test (42 multiple-choice and 8 no-choice questions, 120 marks). It covered visual reasoning, logical derivation, general knowledge of architecture and design, language interpretation, design sensitivity and numerical ability. The test is set in English and Hindi, and a NATA 2026 score is valid for the 2026–27 academic session.',
    collegesAccepting: [
      'nsut-delhi',
      'anna-university-chennai',
      'jamia-millia-islamia',
    ],
    sources: [
      // Per-cycle documents: brochure V2.0 (10 Apr 2026) is the current NATA 2026 brochure — re-check them for NATA 2027.
      { label: 'Council of Architecture — NATA official site', url: 'https://www.nata.in/' },
      { label: 'NATA 2026 Information Brochure, Version 2.0 (10 April 2026)', url: 'https://www.nata.in/assets/pdf/Final-NATA-BROCHURE-2026.pdf' },
      { label: 'NATA 2026 — fee structure', url: 'https://www.nata.in/fees.html' },
      { label: 'NATA 2026 — schedule of dates', url: 'https://www.nata.in/schedule.html' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'iit-jam',
    slug: 'iit-jam',
    shortName: 'IIT JAM',
    fullName: 'Joint Admission Test for Masters',
    region: 'india',
    domain: 'graduate-admission',
    conductingBody: 'The IITs, through an organising institute that changes by cycle — IIT Kharagpur for JAM 2027 (IIT Bombay organised JAM 2026)',
    frequency: 'JAM 2027: 14 February 2027 (Sunday), in two sessions; applications 11 September–19 October 2026',
    mode: 'online',
    duration: '3 hours per test paper; a candidate may take one or two papers, in different sessions (JAM 2027)',
    totalMarks: '100 marks, 60 questions (JAM 2027): Section A — 30 multiple-choice questions, with 1/3 mark deducted for a wrong 1-mark answer and 2/3 mark for a wrong 2-mark answer; Section B — 10 multiple-select questions; Section C — 20 numerical-answer questions; Sections B and C have no negative marking',
    eligibility: 'An undergraduate degree completed, or the final examination of the qualifying degree in 2027 (JAM 2027); open to all nationalities, with no age limit. The degree must be completed before admission, and each programme sets its own minimum educational qualifications in the brochure.',
    websiteUrl: 'https://jam.iitkgp.ac.in/',
    costUsd: 'JAM 2027: ₹2,000 for one test paper or ₹2,700 for two; ₹1,000 or ₹1,350 for female, SC, ST and PwD candidates (non-refundable; bank or payment-gateway charges extra)',
    descriptionEn:
      'JAM is the computer-based entrance test for postgraduate science programmes at the IITs. These are M.Sc., M.Sc. (Tech.), MS (Research), M.Sc.–M.Tech. dual degree, Joint M.Sc.–Ph.D., M.Sc.–Ph.D. dual degree and Integrated Ph.D. It has seven test papers: Biotechnology, Chemistry, Economics, Geology, Mathematics, Mathematical Statistics and Physics. A candidate may take one or two. The organising institute coordinates admission to the IITs on the basis of All India Rank in each paper. Result-sharing institutes such as IISc, the NITs, IIEST Shibpur and IISER Pune and Bhopal also use JAM scores. Candidates apply to them directly or through the Centralized Counselling for M.Sc./M.Sc. (Tech) Admission (CCMN). JAM 2027 test centres are in India only.',
    collegesAccepting: [
      'iit-bombay',
      'iit-delhi',
      'iit-madras',
      'iit-kanpur',
      'iit-kharagpur',
      'nit-trichy',
      'iisc-bangalore',
      'iit-roorkee',
      'iit-guwahati',
      'iit-hyderabad',
      'iit-indore',
      'iit-bhu-varanasi',
      'nit-surathkal',
      'nit-rourkela',
      'nit-calicut',
      'mnnit-allahabad',
      'mnit-jaipur',
      'iiser-pune',
      'iiser-kolkata',
      'iiser-bhopal',
      'iit-bhubaneswar',
    ],
    sources: [
      // Per-cycle: the organising IIT and its site change each cycle — re-check the site, brochure, fee and pattern for JAM 2028.
      { label: 'JAM 2027 official website (IIT Kharagpur, organising institute)', url: 'https://jam.iitkgp.ac.in/' },
      { label: 'JAM 2027 Information Brochure', url: 'https://jam.iitkgp.ac.in/docs/Info_Brochure_v2.pdf' },
      { label: 'JAM 2027 — application fees', url: 'https://jam.iitkgp.ac.in/appfees.html' },
      { label: 'JAM 2027 — about (admitting IITs, result-sharing institutes)', url: 'https://jam.iitkgp.ac.in/about.html' },
      { label: 'JAM 2026 — about (IIT Bombay, organising institute)', url: 'https://jam2026.iitb.ac.in/About.html' },
      { label: 'IIT Bombay (IEOR) — M.Sc. admission through JAM', url: 'https://www.ieor.iitb.ac.in/admissions/msc' },
      { label: 'IIT Delhi (Economics) — M.Sc. admission through JAM', url: 'https://econ.iitd.ac.in/msc' },
      { label: 'IIT Madras — postgraduate programmes (M.Sc. through JAM)', url: 'https://www.iitm.ac.in/academics/study-at-iitm/postgraduate-programmes' },
      { label: 'IIT Kanpur — admission procedure (M.Sc. through JAM)', url: 'https://www.iitk.ac.in/doaa/admission-procedure' },
      { label: 'NIT Tiruchirappalli — M.Sc. admission (CCMN, JAM score)', url: 'https://www.nitt.edu/home/admissions/msc/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
  {
    id: 'nchm-jee',
    slug: 'nchm-jee',
    shortName: 'NCHM JEE',
    fullName: 'National Council for Hotel Management Joint Entrance Examination',
    region: 'india',
    domain: 'undergraduate-admission',
    conductingBody: 'National Testing Agency (NTA), for the National Council for Hotel Management and Catering Technology (NCHMCT)',
    frequency: 'NCHM JEE 2026: 25 April 2026, 11:00 AM–1:00 PM — each year\'s date is set in NTA\'s Information Bulletin',
    mode: 'online',
    duration: '120 minutes (2 hours) — NCHM JEE 2026',
    totalMarks: '120 multiple-choice questions, 4 marks each; 1 mark deducted for a wrong answer, none for an unanswered one (NCHM JEE 2026)',
    eligibility: 'Class 10+2 or equivalent passed with English as a subject of study, or appearing in 2026 (proof of passing required at counselling or admission, and by 30 September 2026 at the latest); no age limit — NCHM JEE 2026 bulletin',
    websiteUrl: 'https://exams.nta.nic.in/nchm-jee/',
    costUsd: '₹1,000 for General (UR) and OBC-NCL candidates; ₹700 for General-EWS; ₹450 for SC, ST, PwD and third-gender candidates (NCHM JEE 2026; bank/payment-gateway charges and GST extra)',
    descriptionEn:
      'NCHM JEE is the entrance test for the three-year B.Sc. in Hospitality and Hotel Administration (B.Sc. HHA). It is offered by the National Council for Hotel Management and Catering Technology (NCHMCT, an autonomous body under the Ministry of Tourism) at its affiliated Institutes of Hotel Management and recognised by JNU. Every affiliated institute accepts the score for B.Sc. HHA admission. The National Testing Agency has conducted it for NCHMCT since 2019. NCHM JEE 2026 was a computer-based test of 120 multiple-choice questions in English or Hindi. The topics were numerical ability and analytical aptitude, reasoning and logical deduction, general knowledge and current affairs, English language, and aptitude for the service sector. It gave 4 marks for a correct answer and deducted 1 for a wrong one.',
    collegesAccepting: [],
    sources: [
      // Per-cycle documents: the NCHM JEE 2027 bulletin replaces them.
      { label: 'NTA — NCHM JEE exam page', url: 'https://exams.nta.nic.in/nchm-jee/' },
      { label: 'NTA — NCHM JEE 2026 Information Bulletin', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2025/12/20260102470139941.pdf' },
      { label: 'NTA — public notice, NCHM JEE 2026 admit cards and exam date (22 April 2026)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/04/20260422937853205.pdf' },
      { label: 'NCHMCT — official site (Ministry of Tourism)', url: 'https://nchm.gov.in/' },
    ],
    lastVerified: '2026-09-30',
    contentUpdated: '2026-11-26',
  },
{
    id: 'ipmat',
    slug: 'ipmat',
    shortName: 'IPMAT',
    fullName: 'IPM Aptitude Test (Integrated Programme in Management)',
    region: 'india',
    domain: 'management',
    conductingBody: 'IIM Indore and IIM Rohtak — each conducts its own IPM Aptitude Test (IPM AT), with a separate application',
    frequency: 'IPM AT 2026: IIM Indore on 4 May 2026 (2:00–4:00 PM); IIM Rohtak on 10 May 2026 — each institute sets its own date',
    // Confirmed computer-based for IIM Rohtak only; IIM Indore's official pages do not state its format (30 Sep 2026).
    mode: 'online',
    duration: '120 minutes for each institute\'s IPM AT 2026 (IIM Indore: three sections of 40 minutes each); IIM Rohtak adds a 20-minute legal-reasoning section for Integrated Programme in Law applicants',
    totalMarks: '4 marks per question, 1 mark deducted for a wrong answer (no negative marking in IIM Indore\'s Quantitative Ability short-answer section); IIM Rohtak\'s test has 120 multiple-choice questions — IPM AT 2026',
    descriptionEn:
      'The IPM Aptitude Test (IPM AT, also written IPMAT) is the entrance test for the five-year Integrated Programme in Management (IPM), which students join after Class XII. IIM Indore and IIM Rohtak each run their own test, with separate applications, dates, eligibility rules and patterns. IIM Indore\'s IPM AT 2026 had three 40-minute sections. They were Quantitative Ability (multiple choice), Quantitative Ability (short answer) and Verbal Ability. Its graduates are awarded a Bachelor of Arts (Foundations of Management) and an MBA under a dual-degree programme. IIM Rohtak\'s IPM AT 2026 was an online test at test centres. It had 40 multiple-choice questions each in Quantitative Ability, Logical Reasoning and Verbal Ability. There was also a legal-reasoning section for applicants to its Integrated Programme in Law. Its programme leads to a BBA + MBA. Both institutes combine the test score with a personal interview, and IIM Rohtak also weighs Class X and XII marks. IIM Indore\'s admissions page lists other institutions that use its IPM AT 2026 scores, including IIM Amritsar, IIM Ranchi, IIM Sambalpur, IIM Shillong, IIM Sirmaur and the Indian Institute of Foreign Trade.',
    eligibility: 'IIM Indore (2026–31 batch): born on or after 1 August 2006 (1 August 2001 for SC, ST and PwD candidates), Class XII or equivalent passed in 2024 or 2025 or appearing in 2026, and Class X passed. IIM Rohtak (2026–31 batch): at least 60% (55% for SC, ST and DAP candidates) in Class X and in Class XII or equivalent, and no older than 20 (25 for SC and ST) on 30 June 2026; candidates finishing Class XII by June 2026 may apply.',
    websiteUrl: 'https://iimidr.ac.in/programmes/academic-programmes/five-year-integrated-programme-in-management-ipm/ipm-admissions-details/',
    costUsd: 'IPM AT 2026 application fee — IIM Indore: ₹4,130 (₹2,065 for SC, ST and PwD candidates), inclusive of 18% GST; IIM Rohtak: ₹4,937',
    collegesAccepting: ['iim-indore', 'nalsar-hyderabad'],
    sources: [
      // Per-cycle documents (2026–31 batch): re-check both institutes' 2027 notifications.
      { label: 'IIM Indore — IPM admissions (IPM AT 2026 announcements; institutions using the score)', url: 'https://iimidr.ac.in/programmes/academic-programmes/five-year-integrated-programme-in-management-ipm/ipm-admissions-details/' },
      { label: 'IIM Indore — Admission Procedure, IPM 2026–31 Batch (Domestic Applicants)', url: 'https://iimidr.ac.in/wp-content/uploads/2026/01/AdmissionProcedure_IPM-2026-31_-Domestic-Applicants.pdf' },
      { label: 'IIM Indore — Five Year Integrated Programme in Management (degree awarded)', url: 'https://iimidr.ac.in/programmes/academic-programmes/five-year-integrated-programme-in-management-ipm/' },
      { label: 'IIM Rohtak — IPM Admission 2026', url: 'https://www.iimrohtak.ac.in/ipm-admission.php' },
      { label: 'IIM Rohtak — Integrated Programme in Management', url: 'https://www.iimrohtak.ac.in/ipm.php' },
      { label: 'IIM Rohtak — IPM Batch 08 FAQ 2026', url: 'https://www.iimrohtak.ac.in/panel/assets/IPM%2008_FAQ_2026.pdf' },
      { label: 'IIM Rohtak — IPM AT 2026 summary (test held 10 May 2026)', url: 'https://www.iimrohtak.ac.in/assets/images/IPMAT%202026%20Summary.pdf' },
    ],
    lastVerified: '2026-06-06',
    // Re-verified on 30 Sep 2026 against both institutes' 2026–31 documents except the delivery
    // mode (IIM Indore's official pages do not say whether its IPM AT is computer-based),
    // so lastVerified stays (Content Policy §5).
    contentUpdated: '2026-11-26',
  },

  // Abroad tests the guides already name. Each record is the test body's own page,
  // read 6 Nov 2026. A figure the page does not state is left unstated.
  {
    id: 'jlpt',
    slug: 'jlpt',
    shortName: 'JLPT',
    fullName: 'Japanese-Language Proficiency Test',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'The Japan Foundation and Japan Educational Exchanges and Services (JEES)',
    frequency: 'Twice a year, in July and December. The FAQ lists Sunday 5 July 2026 and Sunday 6 December 2026. Some cities outside Japan offer only one of those dates.',
    mode: 'offline',
    duration: 'A mark-sheet test at a test site. The FAQ we read does not state one sitting length for every level.',
    totalMarks: 'Scaled scores, not raw scores, on levels N5 to N1. A pass needs the overall pass mark and the sectional pass marks. Missing a section means the whole test is not passed.',
    eligibility: 'Open to people whose native language is not Japanese. The FAQ states no age restriction. A local host may add its own restriction.',
    websiteUrl: 'https://www.jlpt.jp/e/',
    descriptionEn:
      'The Japanese-Language Proficiency Test (JLPT) is run by the Japan Foundation and Japan Educational Exchanges and Services. It is a multiple-choice test, scored by computer, with no speaking or writing section. It is sat on a mark sheet at a test site, including outside Japan, not as an at-home test. Levels run from N5 to N1. The official FAQ says the certificate does not expire, including results of the old test through 2009. A company or school may still set its own time limit.',
    collegesAccepting: ['tohoku-university', 'waseda-university', 'hokkaido-university', 'hiroshima-university'],
    sources: [
      { label: 'JLPT — FAQ (sittings, eligibility, scoring, certificate expiry)', url: 'https://www.jlpt.jp/e/faq/' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'topik',
    slug: 'topik',
    shortName: 'TOPIK',
    fullName: 'Test of Proficiency in Korean',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'National Institute for International Education (NIIED)',
    frequency: 'NIIED publishes each year’s dates. The English overview we read does not list a 2026 calendar.',
    mode: 'both',
    duration: 'TOPIK I paper 100 minutes; TOPIK I internet-based 70 minutes; TOPIK II paper 180 minutes; TOPIK II internet-based 125 minutes; TOPIK Speaking 30 minutes.',
    totalMarks: 'TOPIK I paper 200; TOPIK I internet-based 400; TOPIK II paper 300; TOPIK II internet-based 600; TOPIK Speaking 200. Level bands are printed on the NIIED overview.',
    eligibility: 'The overview describes the test for non-native speakers of Korean and for overseas Koreans. It does not state an age limit.',
    websiteUrl: 'https://www.niied.go.kr/web/NIIED/contents/niiedEng/eng_topikOverview',
    descriptionEn:
      'TOPIK is NIIED’s Korean-language test. The English overview describes a paper test and an internet-based test at beginner level (TOPIK I) and from intermediate to advanced (TOPIK II), plus a separate speaking test. NIIED lists the results for admission and graduation at universities in Korea, for employment, for visa qualifications the page names, for the Global Korea Scholarship, and as substitute credit for Korean majors at universities outside Korea. The overview we read does not state how long a result remains usable. Each university confirms the level it asks for.',
    collegesAccepting: ['snu', 'yonsei-university', 'korea-university', 'sungkyunkwan-university'],
    sources: [
      { label: 'NIIED — Test of Proficiency in Korean (TOPIK), English overview', url: 'https://www.niied.go.kr/web/NIIED/contents/niiedEng/eng_topikOverview' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-11-23',
  },
  {
    id: 'eju',
    slug: 'eju',
    shortName: 'EJU',
    fullName: 'Examination for Japanese University Admission for International Students',
    region: 'east-southeast-asia',
    domain: 'undergraduate-admission',
    conductingBody: 'Japan Student Services Organization (JASSO)',
    frequency: 'Twice a year, in June and November, in Japan and in other countries and regions. The score page says that includes 14 other countries or regions.',
    // The pages read on 6 Nov 2026 describe a writing section at an examination
    // sitting and do not describe computer delivery. The format card therefore
    // says paper-based. Confirm the current answer sheet on JASSO’s guideline.
    mode: 'offline',
    duration: 'Japanese as a foreign language 125 minutes (writing 30, reading 40, listening and listening-reading about 55). Science, Japan and the World, and Mathematics are 80 minutes each.',
    totalMarks: 'Japanese: reading and listening on a 0–400 scale, plus writing 0–50, not as one raw total. Science 0–200. Japan and the World 0–200. Mathematics 0–200. Scaled, except the writing section, which is graded on its own standard.',
    eligibility: 'For international students applying to study in Japan. The subject page says the examinee chooses subjects the university asks for. Science and Japan and the World cannot both be taken. Science needs two of physics, chemistry and biology, or that answer is not graded. Mathematics is Course 1 or Course 2, as the faculty requires.',
    websiteUrl: 'https://www.jasso.go.jp/en/ryugaku/eju/index.html',
    descriptionEn:
      'The Examination for Japanese University Admission for International Students (EJU) is JASSO’s test for international students applying to undergraduate study in Japan. JASSO’s overview says it is offered in Japanese or English, except Japanese as a Foreign Language, which is in Japanese only. Scores are scaled so that sessions with different questions can be compared. A university names which sessions it will consider. An applicant who has sat more than once may submit the highest score among those sessions. The score page says scores are valid for two years. JASSO also publishes a list of schools that consider EJU before arrival. Each school states its own subjects. The pages we read describe an examination sitting and do not describe an at-home option.',
    collegesAccepting: [
      'u-tokyo',
      'kyoto-u',
      'osaka-u',
      'tohoku-university',
      'nagoya-university',
      'waseda-university',
      'keio-university',
      'institute-of-science-tokyo',
      'kyushu-university',
      'hokkaido-university',
      'hiroshima-university',
    ],
    sources: [
      { label: 'JASSO — EJU score (two-year validity and which session to submit)', url: 'https://www.jasso.go.jp/en/ryugaku/eju/about/score/index.html' },
      { label: 'JASSO — EJU examination subjects (lengths and score ranges)', url: 'https://www.jasso.go.jp/en/ryugaku/eju/examinee/procedure/subject.html' },
      { label: 'JASSO — what is EJU? (June and November; Japanese or English)', url: 'https://www.jasso.go.jp/en/ryugaku/eju/about/about_a/about_eju.html' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'hsk',
    slug: 'hsk',
    shortName: 'HSK',
    fullName: 'Chinese Proficiency Test (Hànyǔ Shuǐpíng Kǎoshì)',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'CTI Co., Ltd. (Chinese Testing International)',
    frequency: 'The about page we read does not list a calendar. It describes paper-based, internet-based at a centre, and internet-based at home as ways the test is offered.',
    mode: 'both',
    duration: 'The about page we read does not publish one sitting length.',
    totalMarks: 'The about page we read does not publish one score scale. It describes a move from six levels to three stages and nine levels, with translation added at the advanced levels.',
    eligibility: 'The about page describes an international standardised test of Chinese. It says universities in China use the scores for admission, graduation and scholarships, and that employers use them as well. It does not state an age limit.',
    websiteUrl: 'https://www.chinesetest.cn/HSK/',
    descriptionEn:
      'HSK is the Chinese proficiency test organised by CTI. The about page says universities in China use the scores when they admit students, decide graduation and award scholarships, and that employers use the scores as well. It describes a newer structure of three stages and nine levels, and it lists paper-based testing, internet-based testing at a centre, and internet-based testing at home. The about page we read does not state how long a score report remains usable, a fee, or one total mark. Ask CTI or the university that asks for the result.',
    collegesAccepting: [
      'peking',
      'tsinghua',
      'zhejiang-university',
      'university-of-science-and-technology-of-china',
      'nanjing-university',
      'beihang-university',
      'beijing-institute-of-technology',
    ],
    sources: [
      { label: 'Chinese Testing International — HSK about page', url: 'https://www.chinesetest.cn/HSK/' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'lnat',
    slug: 'lnat',
    shortName: 'LNAT',
    fullName: 'National Admissions Test for Law',
    region: 'uk-ireland',
    domain: 'law',
    conductingBody: 'LNAT Consortium, administered by Pearson VUE',
    frequency: 'The results page describes a first batch of sittings from 1 September to 20 October, with later sittings released on a different timetable. It does not print one calendar for every year.',
    mode: 'online',
    duration: '2 hours 15 minutes. Section A is 95 minutes. Section B is 40 minutes.',
    totalMarks: 'Section A: 42 multiple-choice questions on 12 passages, scored out of 42. Section B: one essay from three subjects. The essay is not marked by the test centre and is not part of the LNAT score. Universities see the essay.',
    eligibility: 'Used by universities when they select applicants for undergraduate law. The test does not examine knowledge of law. An unauthorised second sitting is invalid. The results page states a separate once-a-year window for Singapore University of Social Sciences.',
    websiteUrl: 'https://lnat.ac.uk/what-is-lnat/',
    descriptionEn:
      'The LNAT is a computer-based test used by universities for undergraduate law admissions. The LNAT Consortium manages the content. Pearson VUE administers the test. Section A is 42 multiple-choice questions and produces the LNAT score out of 42. Section B is one essay, which is not part of that score. The results page states no expiry and no fixed weight: each university uses the score and the essay in its own admissions system. There is no fixed pass mark on the pages we read.',
    collegesAccepting: [
      'bristol',
      'cambridge',
      'durham',
      'glasgow',
      'ie-university',
      'kings-college-london',
      'lse',
      'oxford',
      'soas-university-of-london',
      'ucl',
    ],
    sources: [
      { label: 'LNAT — what the test is', url: 'https://lnat.ac.uk/what-is-lnat/' },
      { label: 'LNAT — Do I need to sit the test? (participating UK universities)', url: 'https://lnat.ac.uk/what-is-lnat/do-i-need-to-sit-the-test/' },
      { label: 'LNAT — test format (timing and the two sections)', url: 'https://lnat.ac.uk/what-is-lnat/test-format/' },
      { label: 'LNAT — results (no fixed weight; when scores are released)', url: 'https://lnat.ac.uk/what-is-lnat/results/' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-12-02',
  },
  {
    id: 'gamsat',
    slug: 'gamsat',
    shortName: 'GAMSAT',
    fullName: 'Graduate Medical School Admissions Test',
    region: 'australia-nz',
    regions: ['australia-nz', 'uk-ireland'],
    domain: 'medicine',
    conductingBody: 'Australian Council for Educational Research (ACER), with GEMPASS Australia Limited',
    frequency: 'Two test cycles a year. The home page says September 2026 registration is closed and points readers to the dates page for the current cycle.',
    mode: 'online',
    duration: 'The home page lists the sections and does not state one total sitting length. Written Communication is two essays, sat by remote proctoring. Humanities and Social Sciences is 62 multiple-choice questions. Biological and Physical Sciences is 75.',
    totalMarks: 'Four scores, each from 0 to 100, not percentages. Overall = (1 × Humanities and Social Sciences + 1 × Written Communication + 2 × Biological and Physical Sciences) ÷ 4.',
    eligibility: 'For a person applying to a course that requires GAMSAT and who has completed, or is enrolled in, a bachelor’s or undergraduate honours degree, or who meets the institution’s own entry rules. A science degree is not always required. There is no limit on the number of sittings. The home page states a separate eligibility line for the University of Exeter Medical School and the University of Plymouth.',
    websiteUrl: 'https://gamsat.acer.org/',
    costUsd: 'AUD $568 including GST in Australia, €378 in Ireland, and £296 in the UK, as listed on the GAMSAT home page in November 2026. Paid in full by credit card. Not converted between currencies.',
    descriptionEn:
      'GAMSAT is ACER’s computer-based test for applicants to graduate-entry medicine and allied-health courses. Sittings are remote-proctored and at a test centre. The Written Communication section is two essays by remote proctoring. Universities set their own cut-offs and may set a minimum on a section. The results page says a result can be used for up to four consecutive years in Australia and two consecutive years in the UK and Ireland. It says Ulster University states four years. The Statement of Results is online.',
    collegesAccepting: [
      'anu',
      'flinders-university',
      'u-melbourne',
      'university-of-queensland',
      'u-sydney',
      'university-of-western-australia',
      'university-of-wollongong',
    ],
    sources: [
      { label: 'ACER — GAMSAT home (computer-based delivery, sections, fees, eligibility)', url: 'https://gamsat.acer.org/' },
      { label: 'ACER — GAMSAT results (score formula and currency by country)', url: 'https://gamsat.acer.org/results' },
      { label: 'ACER — GAMSAT university admission (Australia)', url: 'https://gamsat.acer.org/university-admission' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'hpat',
    slug: 'hpat',
    shortName: 'HPAT',
    fullName: 'HPAT-Ireland',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Australian Council for Educational Research (ACER)',
    frequency: 'Once a year. HPAT-Ireland 2027: Sections 1, 2 and 3 on 12–15 February 2027, and the Written English add-on on 12–13 February 2027.',
    mode: 'online',
    duration: '2.5 hours for the online test. The home page says it is taken remotely through ProctorU.',
    totalMarks: '114 multiple-choice questions. Three section scores, each 0–100 and not percentages, plus an overall score and a percentile among the same year’s sitters. The 2027 booklet says the maximum overall score is 150. Written English is a separate score and is not part of the overall score.',
    eligibility: 'For HPAT-Ireland 2027, a person in the final year of school or who has completed the school-leaving certificate before 2027, and who is applying to a course that requires the test. The home page says an international or non-EU applicant may be exempt and should ask the university. Written English is an add-on for the University of Limerick MSc Occupational Therapy and MSc Speech and Language Therapy only.',
    websiteUrl: 'https://hpat-ireland.acer.org/',
    costUsd: '€167 standard registration for HPAT-Ireland 2027, as listed by ACER. Written English €24. Late fee €78. The home page also lists other charges. Not converted to another currency.',
    descriptionEn:
      'HPAT-Ireland is ACER’s online test for undergraduate medicine at the Irish universities the home page names, including University College Dublin, and for two University of Limerick master’s courses when the Written English add-on is required. It is taken remotely. The 2027 information booklet says results can be used only for a course beginning in the same year: a 2027 result for a 2027 course, not for 2028. The booklet also says results are valid for one year. ACER sends results to the CAO. Each university decides how it uses the score.',
    collegesAccepting: [
      'galway',
      'rcsi',
      'trinity-college-dublin',
      'ucc',
      'university-college-dublin',
      'university-of-limerick',
    ],
    sources: [
      { label: 'ACER — HPAT-Ireland home (2027 dates, fee, remote delivery, courses)', url: 'https://hpat-ireland.acer.org/' },
      { label: 'ACER — HPAT-Ireland 2027 information booklet (currency of results and scoring)', url: 'https://hpat-ireland.acer.org/files/HPAT-Ireland-Information-Booklet.pdf' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-11-22',
  },
  {
    id: 'emsat',
    slug: 'emsat',
    shortName: 'EmSAT',
    fullName: 'Emirates Standardized Test',
    region: 'middle-east',
    domain: 'general',
    conductingBody: 'UAE Ministry of Education',
    frequency: 'The about page we read does not list sitting dates.',
    mode: 'online',
    duration: 'The about page we read does not publish one sitting length.',
    totalMarks: 'The about page we read does not publish one score scale.',
    eligibility: 'The about page describes a standardised electronic test of student skills in the United Arab Emirates, applied across educational stages. It does not state an age limit or a single list of who must sit it.',
    websiteUrl: 'https://emsat.moe.gov.ae/emsat/emsat_about.aspx',
    descriptionEn:
      'EmSAT is the UAE Ministry of Education’s standardised electronic test. The about page says it measures student skills against national standards and is applied across educational stages. The page we read does not state that the test is required for university admission, how long a result remains usable, or a single score scale. A university that asks for an EmSAT result states its own rule. Confirm the current requirement on the Ministry page before you rely on it.',
    collegesAccepting: [
      'khalifa',
      'aus',
      'american-university-in-dubai',
      'amity-university-dubai',
      'rit-dubai',
      'mohammed-bin-rashid-university-of-medicine-and-health-sciences',
    ],
    sources: [
      { label: 'UAE Ministry of Education — EmSAT about page', url: 'https://emsat.moe.gov.ae/emsat/emsat_about.aspx' },
    ],
    lastVerified: '2026-11-06',
    contentUpdated: '2026-11-25',
  },

  // ── Regional undergraduate, medical and language tests added 29 Nov 2026 ──
  {
    id: 'esat',
    slug: 'esat',
    shortName: 'ESAT',
    fullName: 'Engineering and Science Admissions Test',
    region: 'uk-ireland',
    domain: 'engineering',
    conductingBody:
      'University Admissions Tests UK (UAT-UK — Imperial College London and University of Cambridge), delivered by Pearson VUE',
    frequency:
      'Two test windows per admissions cycle. For 2027 entry: 12–16 October 2026 and 4–8 January 2027. Candidates may sit ESAT only once per cycle; standard Cambridge and Oxford applicants must sit in October.',
    mode: 'online',
    duration:
      '120 minutes for most candidates: three 40-minute modules of 27 multiple-choice questions each (compulsory Mathematics 1 plus two further course-specified modules).',
    totalMarks:
      'Each module taken is reported separately on a unified scale from 1.0 (low) to 9.0 (high) to one decimal place. There is no negative marking and no fixed pass or fail mark.',
    eligibility:
      'Applicants to undergraduate Engineering and Science degree courses that require ESAT at participating UAT-UK universities. Candidates may sit ESAT once per admissions cycle; mature Cambridge college applicants and Oxford Astrophoria Foundation Year applicants with January deadlines may use the January sitting.',
    websiteUrl: 'https://esat-tmua.ac.uk/about-the-tests/esat-test/',
    costUsd:
      '£78 in the UK and Republic of Ireland; £133 elsewhere (as listed for 2027 entry). UAT-UK offers a full-fee bursary scheme for eligible UK candidates who apply before booking.',
    descriptionEn:
      'The Engineering and Science Admissions Test (ESAT) is UAT-UK’s computer-based test at Pearson VUE test centres for undergraduate engineering and science admissions. All candidates sit Mathematics 1 (27 multiple-choice questions, 40 minutes), and most courses require two further 40-minute modules chosen from Biology, Chemistry, Physics and Mathematics 2 according to the university’s published course rules. No calculator or dictionary is permitted, and wrong answers carry no penalty. Candidates create a UAT-UK account and book through Pearson VUE; access arrangements and UK bursaries must be requested before booking. Check each target course page to confirm required modules and sitting deadlines.',
    collegesAccepting: ['cambridge', 'imperial', 'oxford', 'ucl'],
    sources: [
      { label: 'UAT-UK — About the ESAT (modules, timing and scoring)', url: 'https://esat-tmua.ac.uk/about-the-tests/esat-test/' },
      { label: 'UAT-UK — Key dates, deadlines and fees for 2027 entry', url: 'https://esat-tmua.ac.uk/deadlines/' },
      { label: 'UAT-UK — Registering and booking a test', url: 'https://esat-tmua.ac.uk/register/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'tmua',
    slug: 'tmua',
    shortName: 'TMUA',
    fullName: 'Test of Mathematics for University Admission',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody:
      'University Admissions Tests UK (UAT-UK — Imperial College London and University of Cambridge), delivered by Pearson VUE',
    frequency:
      'Two test windows per admissions cycle. For 2027 entry: 12–16 October 2026 and 4–8 January 2027. Candidates may sit TMUA only once per cycle; standard Cambridge and Oxford applicants must sit in October.',
    mode: 'online',
    duration:
      '2 hours 30 minutes total across two consecutive 75-minute papers of 20 multiple-choice questions each.',
    totalMarks:
      'One overall score reported on a scale from 1.0 (low) to 9.0 (high) to one decimal place. No negative marking and no fixed pass or fail score.',
    eligibility:
      'Applicants to undergraduate Mathematics and mathematics-related degrees such as Economics and Computer Science at participating UAT-UK universities. Candidates may sit TMUA only once within an admissions cycle.',
    websiteUrl: 'https://esat-tmua.ac.uk/about-the-tests/tmua-test/',
    costUsd:
      '£78 in the UK and Republic of Ireland; £133 elsewhere (as listed for 2027 entry). UAT-UK offers a full-fee bursary scheme for eligible UK candidates who apply before booking.',
    descriptionEn:
      'The Test of Mathematics for University Admission (TMUA) is UAT-UK’s computer-based admissions test delivered at Pearson VUE centres for mathematics, economics and computer science degree applicants. Paper 1 (Applications of Mathematical Knowledge, 20 multiple-choice questions, 75 minutes) tests applying school mathematics in unfamiliar problems; Paper 2 (Mathematical Reasoning, 20 multiple-choice questions, 75 minutes) tests mathematical reasoning and elementary logic, drawing on Higher Level GCSE and AS-level mathematics content. Calculators and dictionaries are not allowed, and there is no penalty for incorrect answers. Confirm on each university’s course webpage whether TMUA is mandatory, optional or offer-reducing, and which sitting applies.',
    collegesAccepting: ['cambridge', 'imperial', 'oxford', 'lse', 'warwick', 'durham'],
    sources: [
      { label: 'UAT-UK — About the TMUA (format, papers and scoring)', url: 'https://esat-tmua.ac.uk/about-the-tests/tmua-test/' },
      { label: 'UAT-UK — Key dates, deadlines and fees for 2027 entry', url: 'https://esat-tmua.ac.uk/deadlines/' },
      { label: 'UAT-UK — Registering and booking a test', url: 'https://esat-tmua.ac.uk/register/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'step',
    slug: 'step',
    shortName: 'STEP Mathematics',
    fullName: 'Sixth Term Examination Paper in Mathematics',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody: 'Cambridge OCR',
    frequency:
      'Once a year in June. For 2027: STEP Paper 2 on 14 June 2027 and STEP Paper 3 on 21 June 2027 (registration 1 March – 4 May 2027; results released 12 August 2027).',
    mode: 'offline',
    duration: '3 hours per written paper (candidates take STEP 2, STEP 3, or both depending on university requirements).',
    totalMarks:
      '12 questions per paper (Section A: 8 pure; Section B: 2 mechanics; Section C: 2 probability/statistics), each marked out of 20. Graded S (Outstanding), 1 (Very Good), 2 (Good), 3 (Satisfactory) or U (Unclassified) from the candidate’s six highest-scoring solutions.',
    eligibility:
      'Used primarily as part of conditional undergraduate offers in Mathematics and related degrees; candidates enter through their school, college or an authorised examination centre before the centre’s registration deadline.',
    websiteUrl: 'https://www.ocr.org.uk/students/step-mathematics/',
    costUsd:
      '2027 registration fee per paper: £105.80 in the UK; £146.90 / US$198 / €167.60 outside the UK. Test centres may charge additional administration, invigilation and room-hire fees.',
    descriptionEn:
      'STEP (Sixth Term Examination Paper) Mathematics is Cambridge OCR’s three-hour written paper examination testing extended undergraduate-style mathematical problem solving. Cambridge OCR states that STEP is used by the University of Cambridge, the University of Warwick and Imperial College London, and that other universities sometimes ask candidates to sit it. STEP 2 is based on A Level Mathematics and AS Level Further Mathematics; STEP 3 is based on A Level Mathematics and full A Level Further Mathematics. Every attempted question is marked and partial progress is rewarded, with the final grade determined from the six best responses. Results are passed to universities via UCAS, and Cambridge receives copies of candidates’ answer booklets directly.',
    collegesAccepting: ['cambridge', 'warwick', 'imperial'],
    sources: [
      { label: 'Cambridge OCR — STEP Mathematics overview', url: 'https://www.ocr.org.uk/students/step-mathematics/' },
      { label: 'Cambridge OCR — STEP 2027 key dates and fees', url: 'https://www.ocr.org.uk/students/step-mathematics/key-dates-and-fees/' },
      { label: 'Cambridge OCR — STEP scoring and results', url: 'https://www.ocr.org.uk/students/step-mathematics/scoring-and-results/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'ucat-anz',
    slug: 'ucat-anz',
    shortName: 'UCAT ANZ',
    fullName: 'University Clinical Aptitude Test for Australia and New Zealand',
    region: 'australia-nz',
    regions: ['australia-nz', 'uk-ireland'],
    domain: 'medicine',
    conductingBody: 'UCAT ANZ Consortium, delivered by Pearson VUE',
    frequency:
      'Once a year in July–August. For 2026 (2027 university entry): testing window 1 July – 5 August 2026; standard bookings 3 March – 15 May 2026 (final late deadline 5 June 2026).',
    mode: 'online',
    duration:
      'Just under 2 hours at a Pearson VUE test centre across four separately timed subtests (Verbal Reasoning 22 min, Decision Making 37 min, Quantitative Reasoning 26 min, Situational Judgement 26 min, plus short instruction screens).',
    totalMarks:
      'Total cognitive scaled score 900–2700 (Verbal Reasoning, Decision Making and Quantitative Reasoning each 300–900), plus a separate Situational Judgement scaled score of 300–900. No negative marking.',
    eligibility:
      'Restricted to candidates undertaking or having completed their final year of secondary schooling (such as Australian Year 12 or New Zealand Year 13) or higher; Year 11 AU / Year 12 NZ students are ineligible. Candidates may sit UCAT ANZ once per cycle and must not sit both UCAT ANZ and UCAT (UK) in the same year.',
    websiteUrl: 'https://www.ucat.edu.au/',
    costUsd:
      '2026 fees (charged in AUD): AUD $335 in Australia or New Zealand (AUD $240 Australian concession scheme); AUD $405 overseas. Late fee +AUD $85; final late fee +AUD $185.',
    descriptionEn:
      'UCAT ANZ is the computer-based admissions test used by UCAT ANZ Consortium universities across Australia and New Zealand for medical, dental and clinical science degree selection. It comprises four multiple-choice subtests sat in test centres: Verbal Reasoning (44 questions), Decision Making (35 questions), Quantitative Reasoning (36 questions) and Situational Judgement (69 questions), with an on-screen calculator in Decision Making and Quantitative Reasoning. UCAT ANZ 2026 results are valid only for the 2026 admissions cycle (2027 university entry). Applicants applying to both Australian/New Zealand Consortium universities and UK UCAT universities for 2027 entry must sit UCAT ANZ rather than sitting both tests in the same year.',
    collegesAccepting: [
      'u-sydney',
      'unsw',
      'u-auckland',
      'otago',
      'university-of-queensland',
      'university-of-western-australia',
      'university-of-adelaide',
      'curtin-university',
      'flinders-university',
      'western-sydney-university',
      'university-of-southern-queensland',
    ],
    sources: [
      { label: 'UCAT ANZ — 2026 test cycle, dates and fees', url: 'https://www.ucat.edu.au/about-ucat-anz/ucat-anz-test-cycle/' },
      { label: 'UCAT ANZ — Eligibility and UK consortium dual-application rules', url: 'https://www.ucat.edu.au/about-ucat-anz/eligibility/' },
      { label: 'UCAT ANZ — Test format and subtest timings', url: 'https://www.ucat.edu.au/about-ucat-anz/test-format/' },
      { label: 'UCAT ANZ — Scoring', url: 'https://www.ucat.edu.au/about-ucat-anz/scoring/' },
      { label: 'UCAT ANZ — Consortium universities', url: 'https://www.ucat.edu.au/about-ucat-anz/universities/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'casper',
    slug: 'casper',
    shortName: 'Casper',
    fullName: 'Casper Situational Judgment Test',
    region: 'canada',
    regions: ['canada', 'usa', 'australia-nz', 'middle-east'],
    domain: 'medicine',
    conductingBody: 'Acuity Insights',
    frequency:
      'Multiple online test dates per admissions cycle, published by programme and country inside the Acuity Insights reservation portal.',
    mode: 'online',
    duration:
      'Approximately 65–85 minutes including two optional breaks (a shorter format with fewer scenarios is used for Australian teacher-education programmes).',
    totalMarks:
      'Two sections covering 11 scenarios: 4 video-response scenarios (two open-ended questions per scenario, 1 minute per response) and 7 typed-response scenarios (two open-ended questions per page, 3.5 minutes per pair). Scored by certified human raters and sent directly to selected programmes.',
    eligibility:
      'Applicants to medicine, health-professions, teacher-education and other university programmes that specify Casper in their admissions requirements. Check each target programme’s official admissions page and your Acuity Insights account for test type, fees and deadlines.',
    websiteUrl: 'https://acuityinsights.app/casper/',
    descriptionEn:
      'Casper is Acuity Insights’ open-response online situational judgment test (SJT) assessing social intelligence and professionalism — including collaboration, communication, empathy, ethics, fairness, motivation, problem solving, resilience and self-awareness. Candidates respond to realistic scenarios through recorded video answers and timed written responses. Acuity Insights states that Casper is scored by certified human raters rather than AI, that scores are distributed automatically to the programmes a candidate selects, and that each programme decides how to weight Casper in its admissions process. The overview page does not publish a single fee table or numeric score scale; confirm programme-specific test dates and fees when reserving in Acuity Insights.',
    collegesAccepting: [
      'rcsi-medical-university-of-bahrain',
      'mohammed-bin-rashid-university-of-medicine-and-health-sciences',
    ],
    sources: [
      { label: 'Acuity Insights — About Casper (sections, scenarios and human rating)', url: 'https://acuityinsights.app/casper/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'nmat-philippines',
    slug: 'nmat-philippines',
    shortName: 'NMAT (Philippines)',
    fullName: 'National Medical Admission Test (Philippines)',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody: 'Center for Educational Measurement (CEM)',
    frequency:
      'Scheduled online testing periods each academic year announced in the CEM NMAT Online Registration System.',
    mode: 'online',
    duration:
      '3 hours 45 minutes of actual test time (Part 1: 120 items in 2 hours 15 minutes; Part 2: 120 items in 1 hour 30 minutes), plus 12 minutes of reminders, a 10-minute break and a 1-minute end screen.',
    totalMarks:
      '240 multiple-choice items across Part 1 (Verbal, Inductive Reasoning, Quantitative, Perceptual Acuity) and Part 2 (Biology, Physics, Social Science, Chemistry), reported with a percentile score compared against CHED and medical-school cut-offs.',
    eligibility:
      'Required for admission to Philippine medical degree programmes: college graduates, graduating college seniors, or second-year students in five named accelerated medical pathways (UP INTARMED, UST LEAPMed, CIM APMed, DMSF APMed, UERMMMC ACCEL MED). Under CHED Memorandum Order No. 18 s. 2016, the NMAT must be taken not more than two years before admission to medical school.',
    websiteUrl: 'https://www.cem-inc.org.ph/nmat/',
    costUsd:
      'PHP 1,900 total (PHP 500 non-refundable registration fee + PHP 1,400 test fee); US$60 total for NMAT-International applicants (US$15 registration fee + US$45 test fee).',
    descriptionEn:
      'The National Medical Admission Test (NMAT) administered by the Center for Educational Measurement (CEM) is the nationwide entrance examination required for Doctor of Medicine programmes in the Philippines under Commission on Higher Education (CHED) rules. Part 1 tests mental ability across Verbal, Inductive Reasoning, Quantitative and Perceptual Acuity subtests; Part 2 tests academic proficiency in introductory college Biology, Physics, Social Science (psychology, sociology and anthropology) and Chemistry. Results are included on the NMAT Masterlist sent to Philippine medical schools and CHED, and physical result copies are mailed only to Philippine addresses. Indian citizens planning medical study in the Philippines must also verify current NEET-UG and National Medical Commission (FMGL) rules on nmc.org.in before applying.',
    collegesAccepting: ['up', 'silliman-university'],
    sources: [
      { label: 'CEM — NMAT brief description of the test', url: 'https://www.cem-inc.org.ph/nmat/brief-description-test' },
      { label: 'CEM — NMAT eligibility, registration and two-year validity rule', url: 'https://www.cem-inc.org.ph/nmat/eligibility-registration-requirements' },
      { label: 'CEM — NMAT registration and test fees', url: 'https://www.cem-inc.org.ph/nmat/payment-refund-policy' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'hkdse',
    slug: 'hkdse',
    shortName: 'HKDSE',
    fullName: 'Hong Kong Diploma of Secondary Education Examination',
    region: 'east-southeast-asia',
    domain: 'undergraduate-admission',
    conductingBody: 'Hong Kong Examinations and Assessment Authority (HKEAA)',
    frequency: 'Once a year (Hong Kong’s annual public senior-secondary examination).',
    mode: 'offline',
    duration: 'Multi-day public examination timetable; paper lengths and components vary by subject across Categories A, B and C.',
    totalMarks:
      'Category A senior-secondary subjects report levels 1 to 5 (with 5* and 5** for top performers), except Citizenship and Social Development which reports Attained (HUCOM general university entrance baseline: 332A from 2024/25). Category B Applied Learning reports Attained and Attained with Distinction (I)/(II); Category C uses stipulated official language exams from 2025.',
    eligibility:
      'Secondary 6 school candidates and eligible private candidates under HKEAA examination regulations; serves as the primary qualification for JUPAS admission to Hong Kong universities and is recognised internationally.',
    websiteUrl: 'https://www.hkeaa.edu.hk/en/hkdse/',
    descriptionEn:
      'The Hong Kong Diploma of Secondary Education Examination (HKDSE), administered by the HKEAA, is Hong Kong’s public senior-secondary qualification and the standard basis for local JUPAS undergraduate admissions. Under the optimised core curriculum effective from the 2024 HKDSE, the four core subjects are Chinese Language, English Language, Mathematics Compulsory Part, and Citizenship and Social Development, for which the Heads of Universities Committee (HUCOM) general entrance baseline is 332A from the 2024/25 intake alongside university-specific elective requirements. Starting from the 2025 HKDSE, Category C (Other Languages) candidates sit stipulated official provider language examinations in Hong Kong. Check HKEAA and JUPAS or target university websites for current subject weightings and fees.',
    collegesAccepting: [
      'hku',
      'hkust',
      'chinese-university-of-hong-kong',
      'hong-kong-polytechnic-university',
      'hong-kong-baptist-university',
    ],
    sources: [
      { label: 'HKEAA — HKDSE introduction (Categories A, B and C)', url: 'https://www.hkeaa.edu.hk/en/hkdse/introduction/' },
      { label: 'HKEAA — HKDSE reporting system and 332A university entrance baseline', url: 'https://www.hkeaa.edu.hk/en/hkdse/assessment/the_reporting_system/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'torfl',
    slug: 'torfl',
    shortName: 'TORFL',
    fullName: 'Test of Russian as a Foreign Language (TRKI)',
    region: 'russia',
    domain: 'language',
    conductingBody:
      'State-authorised Russian educational organisations, including St Petersburg University Language Testing Centre (Ministry of Science and Higher Education Order No. 471)',
    frequency:
      'Administered throughout the year by authorised Russian university testing centres and partner centres; the St Petersburg University overview does not list one fixed calendar.',
    mode: 'both',
    duration:
      'Varies by proficiency level across A1 to C2; the St Petersburg University English overview does not state one sitting length for all levels.',
    totalMarks:
      'Six CEFR-aligned certification levels: A1 (Elementary), A2 (Basic), B1 (TORFL-I), B2 (TORFL-II), C1 (TORFL-III) and C2 (TORFL-IV). Passing yields a state-approved certificate.',
    eligibility:
      'Open to non-native speakers of Russian. St Petersburg University states that B1 (TORFL-I) is required for admission to undergraduate programmes at Russian universities, and B2 (TORFL-II) is required to obtain a bachelor’s or master’s degree at Russian universities.',
    websiteUrl: 'https://testingcenter.spbu.ru/en/exams/russian/torfl.html',
    descriptionEn:
      'The Test of Russian as a Foreign Language (TORFL / TRKI) is the Russian Federation’s unified state certification system for Russian language proficiency aligned with the six CEFR levels from A1 to C2. St Petersburg University’s Language Testing Centre — authorised under Order No. 471 of the Ministry of Science and Higher Education of the Russian Federation — states that the state-approved TORFL certificate is the official document certifying Russian proficiency for university admission in Russia: B1 (TORFL-I) is required for undergraduate entry to Russian-medium programmes, B2 (TORFL-II) for graduating with a bachelor’s or master’s degree, and C1/C2 for specialist linguistic and academic fields. The overview we read does not state one fee, delivery mode per centre, or certificate expiry; confirm current sitting options and requirements with the authorised testing centre or target university.',
    collegesAccepting: ['msu', 'saint-petersburg-state-university'],
    sources: [
      { label: 'St Petersburg University Language Testing Centre — TORFL levels and university requirements', url: 'https://testingcenter.spbu.ru/en/exams/russian/torfl.html' },
      { label: 'St Petersburg University Language Testing Centre — State authorisation (Order No. 471)', url: 'https://testingcenter.spbu.ru/en/' },
      { label: 'St Petersburg University Language Testing Centre — International TORFL recognition', url: 'https://testingcenter.spbu.ru/en/torfl-recognition.html' },
    ],
    lastVerified: '2026-11-29',
  },

  // ── India national design, management, science & postgraduate AYUSH tests ──
  {
    id: 'uceed',
    slug: 'uceed',
    shortName: 'UCEED',
    fullName: 'Undergraduate Common Entrance Examination for Design',
    region: 'india',
    domain: 'undergraduate-admission',
    conductingBody: 'IIT Bombay (under the UCEED-CEED Implementation Committee)',
    frequency: 'Once a year (January)',
    mode: 'both',
    duration: '3 hours (Part-A computer-based: 2 hours; Part-B sketching and design aptitude on answer booklet: 1 hour)',
    totalMarks:
      '300 marks — Part-A (200 marks across 57 computer-based questions: 14 NAT, 15 MSQ and 28 MCQ) + Part-B (100 marks across 2 drawing and design aptitude questions evaluated for candidates shortlisted on Part-A)',
    eligibility:
      'Open to Indian and foreign nationals from any Class XII stream (Science, Commerce, or Arts & Humanities) who passed Class XII (or equivalent) for the first time in the preceding year or are appearing in the exam year, within the published age criteria; maximum two attempts in consecutive years. Individual participating institutes may set additional stream rules for specific B.Des. seats.',
    websiteUrl: 'https://www.uceed.iitb.ac.in/2027/',
    costUsd:
      '₹4,000 for Indian male/other OPEN/EWS/OBC-NCL candidates; ₹2,000 for Indian female (all categories) and SC/ST/PwD candidates (same INR slabs for OCI/PIO cards issued before 4 March 2021); US$200 (SAARC) or US$250 (Non-SAARC) for foreign nationals and OCI/PIO cards issued on or after 4 March 2021, plus ₹500 / US$50 late fee if applicable (UCEED 2027)',
    descriptionEn:
      'The Undergraduate Common Entrance Examination for Design (UCEED), conducted annually by IIT Bombay under the UCEED-CEED Implementation Committee, is the joint national entrance examination for four-year Bachelor of Design (B.Des.) programmes at IIT Bombay, IIT Delhi, IIT Guwahati, IIT Hyderabad, IIT Indore, IIT Roorkee and IIITDM Jabalpur, and its scores are also used independently by listed result-sharing universities. Part-A is a two-hour computer-based test assessing visualization and spatial reasoning, observation and design sensitivity, environment and society, analytical and logical reasoning, language, creativity, and practical scientific knowledge across Numerical Answer Type (NAT), Multiple Select (MSQ) and Multiple Choice (MCQ) sections. Part-B is a mandatory one-hour paper-booklet test comprising two questions on drawing and design aptitude. Qualified candidates apply separately for joint B.Des. seat allocation; UCEED scores are valid for one year and only for admissions in the corresponding academic year.',
    collegesAccepting: [
      'iit-bombay',
      'iit-delhi',
      'iit-guwahati',
      'iit-hyderabad',
      'iit-indore',
      'iit-roorkee',
      'iiitdm-jabalpur',
      'bits-pilani',
      'vit-vellore',
      'iiit-delhi',
      'nsut-delhi',
      'pec-chandigarh',
      'manipal-academy-of-higher-education',
      'tezpur-university',
    ],
    sources: [
      { label: 'IIT Bombay — UCEED 2027 Information Brochure (pattern, institutes and B.Des. allocation)', url: 'https://www.uceed.iitb.ac.in/2027/assets/downloads/docs/UCEED2027_Information_Brochure.pdf' },
      { label: 'IIT Bombay — UCEED 2027 Eligibility Criteria and one-year score validity', url: 'https://www.uceed.iitb.ac.in/2027/eligibility-exam.html' },
      { label: 'IIT Bombay — UCEED 2027 Registration and Fee Structure', url: 'https://www.uceed.iitb.ac.in/2027/registration.html' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'ceed',
    slug: 'ceed',
    shortName: 'CEED',
    fullName: 'Common Entrance Examination for Design',
    region: 'india',
    domain: 'graduate-admission',
    conductingBody: 'IIT Bombay (under the UCEED-CEED Implementation Committee)',
    frequency: 'Once a year (January)',
    mode: 'both',
    duration: '3 hours (Part-A computer-based: 1 hour; Part-B design, drawing and writing on answer book: 2 hours)',
    totalMarks:
      'Final CEED score = 0.25 × Part-A marks + 0.75 × Part-B marks. Part-A carries 150 marks across 44 questions (8 NAT, 10 MSQ, 26 MCQ) used for shortlisting; Part-B carries 100 marks across 5 mandatory design, drawing and writing questions (20 marks each).',
    eligibility:
      'Candidates must have completed (or be appearing in final examinations by July of the admission year for) a degree, diploma or postgraduate degree programme of minimum 3 years after 10+2, or passed the 5-year Government Diploma in Art (G.D. Art) after Class 10. There is no age limit and no cap on the number of attempts; admitting institutes set programme-specific criteria.',
    websiteUrl: 'https://www.ceed.iitb.ac.in/2027/',
    costUsd:
      '₹4,000 for OPEN/EWS/OBC-NCL male/other candidates; ₹2,000 for all women candidates and SC/ST/PwD candidates (bank/processing charges extra; ₹500 late fee after the regular deadline, CEED 2027)',
    descriptionEn:
      'The Common Entrance Examination for Design (CEED), conducted by IIT Bombay, assesses aptitude for admission to Master of Design (M.Des.) and Ph.D. programmes in design at IISc Bangalore, IIT Bombay, IIT Delhi, IIT Gandhinagar, IIT Guwahati, IIT Hyderabad, IIT Jodhpur, IIT Kanpur, IIT Roorkee, IIITDM Jabalpur, IIITDM Kancheepuram and participating result-sharing universities. Part-A is a one-hour computer-based test covering visual and spatial ability, environmental and social awareness, analytical and logical reasoning, language, observation and design sensitivity; only candidates meeting the category Part-A cutoff have their two-hour Part-B answer books evaluated across sketching, creativity, form sensitivity, visual sensitivity and problem identification. Qualifying CEED does not itself guarantee admission — candidates apply separately to each institute for studio tests and/or interviews. A CEED score is valid for one year from the date of result declaration.',
    collegesAccepting: [
      'iit-bombay',
      'iit-delhi',
      'iit-guwahati',
      'iit-hyderabad',
      'iit-kanpur',
      'iit-roorkee',
      'iisc-bangalore',
      'iiitdm-jabalpur',
      'vit-vellore',
      'nsut-delhi',
      'spa-vijayawada',
      'tezpur-university',
      'upes-dehradun',
    ],
    sources: [
      { label: 'IIT Bombay — CEED 2027 Information Brochure (pattern, eligibility, fees and validity)', url: 'https://www.ceed.iitb.ac.in/2027/downloads/CEED2027_Brochure.pdf' },
      { label: 'IIT Bombay — CEED 2027 Official Portal (dates, participating institutes and result validity)', url: 'https://www.ceed.iitb.ac.in/2027/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'xat',
    slug: 'xat',
    shortName: 'XAT',
    fullName: 'Xavier Aptitude Test',
    region: 'india',
    domain: 'management',
    conductingBody: 'XLRI Jamshedpur (on behalf of XAMI)',
    frequency: 'Once a year (first Sunday of January)',
    mode: 'online',
    duration: '3 hours (180 minutes: Part 1 — 170 minutes with flexible navigation across sections; Part 2 General Knowledge — 10 minutes)',
    totalMarks:
      '95 five-option MCQs (+1 mark per correct answer; -0.25 per wrong answer in Part 1; -0.10 per unattempted question beyond the allowed unanswered limit — raised from 8 to 12 questions in Part 1 for XAT 2027; no negative marking in Part 2 General Knowledge)',
    eligibility:
      'Recognised bachelor’s degree of minimum three years’ duration (or equivalent) in any discipline, or final-year bachelor’s students completing examinations by the June deadline specified in the prospectus (no minimum percentage prerequisite to sit XAT, though participating B-schools set their own shortlisting rules). Indian applicants to XLRI two-year programmes must take XAT; NRI, Foreign, OCI and PIO candidates may apply via GMAT.',
    websiteUrl: 'https://xatonline.in/',
    costUsd:
      '₹2,300 XAT registration fee, plus ₹200 per XLRI programme selected (GMAT/GRE route at XLRI: ₹2,600 for Indian PGDM-GM applicants; ₹5,000 for NRI/Foreign/PIO/OCI applicants, XAT 2027)',
    descriptionEn:
      'The Xavier Aptitude Test (XAT), conducted in English at test centres across 100+ Indian cities by XLRI Jamshedpur on behalf of Xavier Association of Management Institutes (XAMI), is one of India’s oldest national MBA/PGDM entrance examinations and is accepted by XLRI (Jamshedpur and Delhi-NCR campuses) and 250+ associate business schools. Unlike section-timed tests, XAT’s Part 1 lets candidates navigate freely across Verbal Ability & Logical Reasoning, Decision Making (a signature caselet section testing managerial judgment), and Quantitative Aptitude & Data Interpretation (with an on-screen scientific calculator), followed by a 10-minute General Knowledge Part 2 used by XLRI during post-shortlist evaluation. Registering for XAT is separate from applying to associate institutes other than XLRI; verify each target B-school’s separate application deadline.',
    collegesAccepting: [
      'xlri-jamshedpur',
      'tezpur-university',
      'bit-mesra',
      'christ-university-bengaluru',
      'vit-vellore',
    ],
    sources: [
      { label: 'XLRI — XAT 2027 Bulletin (cities, registration and fees)', url: 'https://xatonline.in/assets/pdf/xat-bulletin-2027.pdf' },
      { label: 'XLRI — XAT 2027 FAQs (duration, calculator, eligibility and GMAT rules)', url: 'https://xatonline.in/faq' },
      { label: 'XLRI — XAT Question Paper Structure & Instructions', url: 'https://xatonline.in/assets/pdf/Important_Instructions_XAT_2026.pdf' },
      { label: 'XLRI — XAT 2027 Official Portal (12-unanswered-question update)', url: 'https://xatonline.in/' },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-02',
  },
  {
    id: 'snap',
    slug: 'snap',
    shortName: 'SNAP',
    fullName: 'Symbiosis National Aptitude Test',
    region: 'india',
    domain: 'management',
    conductingBody: 'Symbiosis International (Deemed University) (SIU)',
    frequency: 'Three test dates in December each cycle (candidates may sit up to all 3 attempts)',
    mode: 'online',
    duration: '60 minutes per test sitting (computer-based test at centres across ~79 cities; no sectional time limits)',
    totalMarks:
      '60 marks across 60 four-option MCQs (+1 mark per correct response, -0.25 negative marking): General English (10 Qs), Analytical & Logical Reasoning (20 Qs), Quantitative, Data Interpretation & Data Sufficiency (20 Qs), and Ethics, Morality and Values (10 Qs)',
    eligibility:
      'Graduate from any recognised university or Institution of National Importance with at least 50% marks or equivalent grade (45% for SC/ST candidates), or final-year bachelor’s students subject to meeting the minimum marks; certain specialised/dual-degree SIU MBA tracks require engineering backgrounds, 65% marks or work experience. Foreign university graduates require an AIU equivalence certificate.',
    websiteUrl: 'https://www.snaptest.org/',
    costUsd:
      '₹2,550 per SNAP test attempt (non-refundable) plus ₹1,000 programme registration fee for each SIU institute MBA programme applied to, plus applicable government taxes (SNAP 2026)',
    descriptionEn:
      'The Symbiosis National Aptitude Test (SNAP) is the mandatory 60-minute computer-based entrance examination for admission to MBA programmes across constituent institutes of Symbiosis International (Deemed University) in Pune, Bengaluru, Hyderabad, Nagpur, Nashik and NOIDA (including SIBM Pune and SCMHRD). Candidates can register on snaptest.org to take up to three SNAP sittings in December; if a candidate takes multiple sittings, the highest raw score is counted for percentile calculation with no score normalization across attempts. Paying the SNAP test fee alone does not enter a candidate into shortlisting — applicants must also pay the ₹1,000 registration fee for each desired SIU MBA programme before its closing date, followed by Group Exercise and Personal Interaction (GE-PI) for shortlisted candidates. SNAP 2026 scores are valid only for admission to selected SIU programmes for the 2027–28 academic year.',
    collegesAccepting: ['symbiosis-international-pune'],
    sources: [
      { label: 'SIU — SNAP 2026 Bulletin (dates, test structure, fees and score validity)', url: 'https://www.snaptest.org/documents/SNAP-2026-Bulletin.pdf' },
      { label: 'SNAP 2026 — Official Exam Structure and Marking Scheme', url: 'https://www.snaptest.org/snap-exam-syllabus' },
      { label: 'SNAP 2026 — Registration Process, Fees and Validity Instructions', url: 'https://www.snaptest.org/how-to-register-for-snaptest' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'niftee',
    slug: 'niftee',
    shortName: 'NIFTEE',
    fullName: 'National Institute of Fashion Technology Entrance Examination',
    region: 'india',
    domain: 'undergraduate-admission',
    conductingBody: 'National Testing Agency (NTA) on behalf of NIFT (Ministry of Textiles)',
    frequency: 'Once a year (written Stage-1 examination in January, followed by Stage-2 Situation Test / Personal Interview in March–April)',
    mode: 'both',
    duration:
      'B.Des.: 2-hour CBT General Ability Test (GAT) + 3-hour paper-based Creative Ability Test (CAT); B.F.Tech. / M.F.M. / M.F.Tech.: 3-hour CBT GAT; M.Des.: 2-hour CBT GAT + 3-hour paper-based CAT',
    totalMarks:
      'GAT (CBT, +1 mark correct, -0.25 wrong): 100 MCQs (B.Des.), 120 MCQs (M.Des.), or 150 MCQs (B.F.Tech., M.F.M., M.F.Tech.). Final merit weights combine GAT (30% for B.Des./M.Des.; 70% for M.F.M./M.F.Tech.; 100% for regular B.F.Tech.), paper-based CAT (50% for B.Des.; 40% for M.Des.), and Stage-2 Situation Test (20% for B.Des.) or Personal Interview (30% for PG)',
    eligibility:
      'B.Des.: 10+2 pass from any recognised board (B.F.Tech. requires Physics and Mathematics in 10+2), age below 24 years as on 1 August of the admission year (5-year relaxation for SC/ST/PwD). M.Des./M.F.M.: undergraduate degree in any discipline or 3-year NIFT/NID diploma (M.F.Tech. requires B.F.Tech. or B.E./B.Tech.); no upper age limit for PG. NRI/Foreign/OCI/PIO/SAARC candidates apply via SAT (UG) or GMAT/GRE (PG).',
    websiteUrl: 'https://exams.nta.nic.in/niftee/',
    costUsd:
      '₹2,000 for Open/Open-EWS/OBC-NCL (₹3,000 for two programmes); ₹500 for SC/ST/PwBD (₹750 for two programmes); ₹11,100 for NRI/Foreign National/OCI/PIO/SAARC applicants (NIFTEE 2027)',
    descriptionEn:
      'The National Institute of Fashion Technology Entrance Examination (NIFTEE), conducted across India in English and Hindi by the National Testing Agency (NTA) for NIFT, governs admission to four-year Bachelor of Design (B.Des. across Fashion, Accessory, Fashion Communication, Fashion Interiors, Knitwear, Leather and Textile Design), Bachelor of Fashion Technology (B.F.Tech.), NIFT Lateral Entry Admission (NLEA), Artisans seats, two-year Master’s programmes (M.Des., M.F.M., M.F.Tech.) and Ph.D. across NIFT’s campuses nationwide. Stage 1 pairs a computer-based General Ability Test (GAT) with a paper-based Creative Ability Test (CAT) for B.Des. and M.Des.; shortlisted B.Des. candidates then take a hands-on 3D model-making Situation Test (evaluated in English), while PG candidates attend Personal Interviews. Per NIFT’s Prospectus, merit rankings are valid only for the Admissions cycle and programme/category applied for.',
    collegesAccepting: ['nift-delhi'],
    sources: [
      { label: 'NTA — NIFTEE 2027 Information Bulletin (eligibility, exam structure, weights and fees)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/202610161124929715.pdf' },
      { label: 'NIFT — Admissions 2027 Prospectus (merit ranking validity and NRI/Foreign SAT/GMAT/GRE route)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/20261021961583779.pdf' },
      { label: 'NTA — Official NIFTEE Portal', url: 'https://exams.nta.nic.in/niftee/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'jipmat',
    slug: 'jipmat',
    shortName: 'JIPMAT',
    fullName: 'Joint Integrated Programme in Management Admission Test',
    region: 'india',
    domain: 'management',
    conductingBody: 'National Testing Agency (NTA) for IIM Bodh Gaya and IIM Jammu',
    frequency: 'Once a year',
    mode: 'online',
    duration: '150 minutes (2 hours 30 minutes, computer-based test in English)',
    totalMarks:
      '400 marks across 100 four-option MCQs (+4 marks per correct response, -1 mark per incorrect response): Quantitative Aptitude (33 Qs, 132 marks), Data Interpretation & Logical Reasoning (33 Qs, 132 marks), and Verbal Ability & Reading Comprehension (34 Qs, 136 marks)',
    eligibility:
      'Passed 10+2/XII/HSC in Arts, Commerce or Science stream (or equivalent) within the qualifying years specified in the annual bulletin (for JIPMAT 2026: Class XII in 2024, 2025 or appearing in 2026, and Class X passed not before 2022). Check IIM Bodh Gaya and IIM Jammu websites for institute-specific minimum percentage and category reservation policies.',
    websiteUrl: 'https://exams.nta.nic.in/jipmat/',
    costUsd:
      '₹2,200 for General/OBC-NCL and ₹1,100 for SC/ST/PwBD/Gen-EWS/Transgender candidates in India; ₹11,000 for test centres outside India, plus bank processing charges and GST (JIPMAT 2026)',
    descriptionEn:
      'The Joint Integrated Programme in Management Admission Test (JIPMAT), conducted by the National Testing Agency (NTA), is the national computer-based entrance examination for the five-year Integrated Programme in Management (IPM — combining undergraduate foundations with MBA-level management studies after Class 12) at Indian Institute of Management Bodh Gaya and Indian Institute of Management Jammu. Unlike IPMAT Indore or IPMAT Rohtak, JIPMAT uses a single 150-minute multiple-choice paper testing Class-10-level Quantitative Aptitude, Data Interpretation & Logical Reasoning, and Verbal Ability & Reading Comprehension. NTA provides raw JIPMAT scores to IIM Bodh Gaya and IIM Jammu, which publish their own merit list weightings and admission offers. JIPMAT results are valid strictly for the current admission year and cannot be carried forward.',
    collegesAccepting: ['iim-bodh-gaya'],
    sources: [
      { label: 'NTA — JIPMAT 2026 Information Bulletin (pattern, marking scheme, fees and result validity)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/04/20260416666062493.pdf' },
      { label: 'NTA — Official JIPMAT Portal', url: 'https://exams.nta.nic.in/jipmat/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'aiapget',
    slug: 'aiapget',
    shortName: 'AIAPGET',
    fullName: 'All India Ayush Post Graduate Entrance Test',
    region: 'india',
    domain: 'medicine',
    conductingBody: 'National Testing Agency (NTA) on behalf of Ministry of Ayush, NCISM and NCH',
    frequency: 'Once a year',
    mode: 'online',
    duration: '120 minutes (2 hours, computer-based test)',
    totalMarks:
      '480 marks across 120 single-correct MCQs (+4 marks per correct response, -1 mark per incorrect response, 0 for unattempted)',
    eligibility:
      'Holders of a recognised BAMS, BUMS, BSMS, BHMS or Graded BHMS degree (or provisional pass certificate) under NCISM/NCH regulations with a permanent or provisional registration certificate issued by NCISM/NCH/CCIM/CCH/State Board, having completed (or completing by the notified cutoff date) the compulsory one-year rotating internship.',
    websiteUrl: 'https://exams.nta.nic.in/aiapget/',
    costUsd:
      '₹2,700 for General (UR), ₹2,450 for General-EWS/OBC-NCL, and ₹1,800 for SC/ST/PwBD/Third Gender candidates, plus bank processing charges and GST (AIAPGET 2026)',
    descriptionEn:
      'The All India Ayush Post Graduate Entrance Test (AIAPGET), conducted by the National Testing Agency (NTA) on behalf of the Ministry of Ayush, the National Commission for Indian System of Medicine (NCISM) and the National Commission for Homoeopathy (NCH), is the statutory single national entrance examination for All India Quota (AIQ) and State/UT Quota admissions to postgraduate MD/MS courses in Ayurveda, Siddha, Unani and Homoeopathy across India (no separate institutional entrance test is permitted). Question papers are offered in English and Hindi for Ayurveda, English and Tamil for Siddha, English and Urdu for Unani, and English only for Homoeopathy. Post-result seat counselling is conducted by the Ayush Admissions Central Counseling Committee (AACCC) for AIQ/Central/Deemed seats and by State/UT authorities for State Quota seats. AIAPGET scores are valid only for the corresponding academic session.',
    collegesAccepting: ['banaras-hindu-university'],
    sources: [
      { label: 'NTA — AIAPGET 2026 Information Bulletin (scheme, languages, fees, AACCC counselling and §9.4 validity)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/07/202607111067394464.pdf' },
      { label: 'NTA — Official AIAPGET Portal', url: 'https://exams.nta.nic.in/aiapget/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'jest',
    slug: 'jest',
    shortName: 'JEST',
    fullName: 'Joint Entrance Screening Test',
    region: 'india',
    domain: 'science',
    conductingBody: 'JEST Consortium of participating research institutes (2026 organizing institute: IISER Tirupati)',
    frequency: 'Once a year',
    mode: 'online',
    duration: '3 hours (180 minutes; candidates may appear in either Physics or Theoretical Computer Science in a given year, not both)',
    totalMarks:
      'Physics (CBT, 100 marks across 40 Qs): Part A (10 MCQs, +1 / -1/3), Part B (20 MCQs, +3 / -1), Part C (10 numerical Qs, +3 / 0). Theoretical Computer Science: Part A (25 MCQs, +3 / -1) + Part B (9 subjective problems — best 3 of 5 eight-mark Qs and best 2 of 4 thirteen-mark Qs; Part B closes at 105 minutes).',
    eligibility:
      'No age limit, no attempt cap, and no restrictive eligibility bar to sit JEST itself; however, each participating institute enforces degree prerequisites for admission (typically B.Sc./B.E./B.Tech. for Integrated Ph.D. or M.Sc., and M.Sc./M.E./M.Tech. for Ph.D. in Physics, Theoretical Computer Science or Computational Biology). Recognised by ANRF (formerly SERB) as a National Eligibility Test (NET).',
    websiteUrl: 'https://www.jest.org.in/',
    costUsd:
      '₹1,200 for General/EWS/OBC applicants; ₹600 for SC/ST and PwD applicants (non-refundable, JEST 2026)',
    descriptionEn:
      'The Joint Entrance Screening Test (JEST) is an annual national screening examination recognised as a National Eligibility Test (NET) by the Anusandhan National Research Foundation (ANRF / SERB) and used by over 30 premier Indian scientific institutions — including IISc Bangalore, all IISERs, NISER Bhubaneswar, TIFR, IMSc Chennai, HRI Prayagraj, IUCAA, RRI, Bose Institute and HBNI — to shortlist candidates for Ph.D., Integrated Ph.D. and M.Sc. programmes in Physics, Theoretical Computer Science (at IMSc) and Computational Biology. Conducted across ~42 Indian cities, JEST tests advanced B.Sc. and M.Sc.-level conceptual mastery, after which shortlisted applicants complete institute-specific interviews. Uniquely among Indian science screening tests, JEST 2026 scores remain valid until the declaration of JEST 2028 results.',
    collegesAccepting: [
      'iisc-bangalore',
      'iiser-pune',
      'iiser-kolkata',
      'iiser-bhopal',
      'iiser-mohali',
      'iiser-tirupati',
      'niser-bhubaneswar',
    ],
    sources: [
      { label: 'JEST 2026 — Official Portal (ANRF/SERB NET recognition, fees and participating institutes)', url: 'https://www.jest.org.in/' },
      { label: 'JEST 2026 — Frequently Asked Questions (Physics & TCS question pattern and score validity)', url: 'https://www.jest.org.in/faq' },
      { label: 'JEST 2026 — Eligibility Criteria by Participating Institute', url: 'https://www.jest.org.in/eligibility' },
    ],
    lastVerified: '2026-11-29',
  },
  // ─────────── USA dental, optometry, medical licensure, engineering & credit ───────────
  {
    id: 'dat',
    slug: 'dat',
    shortName: 'DAT',
    fullName: 'Dental Admission Test',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'medicine',
    conductingBody: 'American Dental Association (ADA) — Department of Testing Services',
    frequency: 'Year-round at Prometric test centers in the U.S., U.S. territories and select Canadian locations outside Quebec (60-day minimum wait between attempts; up to 4 attempts without special appeal)',
    mode: 'online',
    duration: '5 hours 15 minutes total appointment: Survey of the Natural Sciences (90 min), Perceptual Ability (60 min), optional break (30 min), Reading Comprehension (60 min), Quantitative Reasoning (45 min), plus optional 15-min tutorial & 15-min post-test survey',
    totalMarks:
      '200–600 scale in 10-point increments (implemented March 1, 2025, replacing the legacy 1–30 scale), reporting Biology, General Chemistry, Organic Chemistry, Perceptual Ability, Reading Comprehension, Quantitative Reasoning, Total Science and Academic Average; no penalty for guessing',
    eligibility:
      'Applicants to D.D.S./D.M.D. dental education programmes; candidates typically complete at least one year of college coursework in biology, general chemistry and organic chemistry before sitting the DAT (often in junior spring or the summer before senior year).',
    websiteUrl: 'https://www.ada.org/education/testing/exams/dental-admission-test-dat',
    costUsd:
      'US$580 (2026 DAT Candidate Guide — includes score reporting to dental schools selected on the application; US$55 per additional score report requested afterward; partial fee waivers available)',
    descriptionEn:
      'The Dental Admission Test (DAT), developed and administered by the American Dental Association (ADA) Department of Testing Services at Prometric centers across the United States, U.S. territories and Canada, is required by all U.S. dental schools (typically alongside the ADEA AADSAS centralized application) and accepted by select Canadian dental faculties. Across four timed computer-based sections — Survey of the Natural Sciences (100 items: Biology 40, General Chemistry 30, Organic Chemistry 30), Perceptual Ability, Reading Comprehension and Quantitative Reasoning — the DAT evaluates scientific and spatial readiness for dental training. Since March 1, 2025, official DAT results are reported on a three-digit 200–600 scale in 10-point increments within three to four weeks of testing. The ADA sets no universal score expiration and transmits the candidate’s full attempt history; individual dental schools set maximum DAT score age.',
    collegesAccepting: [
      'upenn',
      'columbia',
      'harvard',
      'ucla',
      'tufts-university',
      'university-of-pittsburgh',
      'umich',
      'university-of-washington',
      'u-toronto',
      'mcgill',
    ],
    sources: [
      { label: 'ADA — Dental Admission Test (DAT) Overview', url: 'https://www.ada.org/education/testing/exams/dental-admission-test-dat' },
      { label: 'ADA — 2026 DAT Candidate Guide (schedule, 200–600 scale, US$580 fee & retesting rules)', url: 'https://www.ada.org/-/media/project/ada-organization/ada/ada-org/files/education/dat_candidate_guide.pdf' },
      { label: 'ADA — DAT Scores & March 2025 Three-Digit Reporting Scale', url: 'https://www.ada.org/education/testing/exams/dental-admission-test-dat/dat-scores' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'oat',
    slug: 'oat',
    shortName: 'OAT',
    fullName: 'Optometry Admission Test',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'medicine',
    conductingBody: 'Association of Schools and Colleges of Optometry (ASCO), administered by ADA Department of Testing Services',
    frequency: 'Year-round at Prometric test centers in the United States and select Canadian locations (outside Quebec)',
    mode: 'online',
    duration: '5 hours 5 minutes total appointment: Survey of the Natural Sciences (90 min), Reading Comprehension (60 min), optional break (30 min), Physics (50 min), Quantitative Reasoning (45 min), plus optional 15-min tutorial & 15-min post-test survey',
    totalMarks:
      '200–400 scale in 10-point increments across Survey of the Natural Sciences (100 items: Biology 40, General Chemistry 30, Organic Chemistry 30), Reading Comprehension, Physics and Quantitative Reasoning; no penalty for guessing',
    eligibility:
      'Prospective Doctor of Optometry (O.D.) applicants; candidates typically complete at least one to two years of undergraduate coursework in biology, general chemistry, organic chemistry and college physics prior to testing.',
    websiteUrl: 'https://oat.ada.org/',
    costUsd:
      'US$520 (listed for July 1, 2025–June 30, 2026 in the 2026 OAT Candidate Guide, including score reporting to schools selected at application; US$55 per later score report — check oat.ada.org for July 2026–June 2027 fee updates)',
    descriptionEn:
      'The Optometry Admission Test (OAT), governed by the Association of Schools and Colleges of Optometry (ASCO) and delivered year-round at Prometric centers through the American Dental Association’s Department of Testing Services, is the standardized entrance examination accepted by all U.S. schools and colleges of optometry (alongside OptomCAS) and English-speaking optometry admission in Canada. Unlike the DAT, which includes a Perceptual Ability section, the OAT replaces Perceptual Ability with a dedicated 50-minute Physics test alongside Natural Sciences, Reading Comprehension and Quantitative Reasoning, reporting scaled scores from 200 to 400 in 10-point increments. Official score reports include the candidate’s full testing history, and each optometry school sets its own acceptable score recency and minimum benchmarks.',
    collegesAccepting: [
      'uc-berkeley',
      'ohio-state-university',
      'indiana-university-bloomington',
      'university-of-houston',
      'university-of-alabama-at-birmingham',
      'waterloo',
    ],
    sources: [
      { label: 'ASCO / ADA — Optometry Admission Test (OAT) Official Portal', url: 'https://oat.ada.org/' },
      { label: 'ASCO / ADA — 2026 OAT Candidate Guide (schedule, 200–400 scale, fees & rules)', url: 'https://oat.ada.org/-/media/project/ada-organization/ada/oat/files/2026_oat_candidate_guide.pdf' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'fe-exam',
    slug: 'fe-exam',
    shortName: 'FE Exam',
    fullName: 'Fundamentals of Engineering Examination',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'engineering',
    conductingBody: 'National Council of Examiners for Engineering and Surveying (NCEES)',
    frequency: 'Year-round computer-based testing windows at NCEES-approved Pearson VUE test centers',
    mode: 'online',
    duration: '6 hours total appointment: 5 hours 20 minutes exam time across 110 questions, plus 2-minute nondisclosure agreement, 8-minute tutorial and 25-minute scheduled break',
    totalMarks:
      'Pass / Fail (psychometrically scaled against a minimum competency standard across 7 discipline exams: Chemical, Civil, Electrical & Computer, Environmental, Industrial & Systems, Mechanical, and Other Disciplines; no deductions for wrong answers)',
    eligibility:
      'Designed for graduating seniors and recent graduates of EAC/ABET-accredited (or Canadian CEAB / board-approved) undergraduate engineering programmes; exact registration prerequisites are set by each U.S. state, territory or participating Canadian provincial licensing board.',
    websiteUrl: 'https://ncees.org/exams/fe-exam/',
    costUsd:
      'US$225 exam fee payable directly to NCEES (state or provincial engineering boards may charge separate Engineer-in-Training / Engineering Intern certification fees)',
    descriptionEn:
      'The Fundamentals of Engineering (FE) examination, developed and scored by the National Council of Examiners for Engineering and Surveying (NCEES), is the national first-step licensure examination toward becoming a licensed Professional Engineer (P.E.) in the United States and is also used by several Canadian provincial engineering regulators (including APEGA, EGBC, Engineers Nova Scotia and APEGS) for Engineering Intern / syllabus-equivalency pathways. Offered year-round as a six-hour, 110-question computer-based exam at Pearson VUE centers using the supplied NCEES Reference Handbook, the FE exam is taken in one of seven engineering disciplines and reported as Pass or Fail within 7–10 days (with a diagnostic subject breakdown provided on unsuccessful attempts). Passing the FE exam qualifies graduates to apply to their state board for Engineer-in-Training (E.I.T.) or Engineering Intern (E.I.) certification before accruing the work experience required for the Principles and Practice of Engineering (PE) exam.',
    collegesAccepting: [
      'georgia-tech',
      'purdue-university',
      'university-of-texas-at-austin',
      'virginia-tech',
      'north-carolina-state-university',
      'colorado-school-of-mines',
      'u-alberta',
      'ubc',
    ],
    sources: [
      { label: 'NCEES — Fundamentals of Engineering (FE) Exam Overview, Format & US$225 Fee', url: 'https://ncees.org/exams/fe-exam/' },
      { label: 'NCEES — Exam Scoring Process (Pass/Fail & 7–10 Day Reporting)', url: 'https://ncees.org/exams/exam-scoring/' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'usmle',
    slug: 'usmle',
    shortName: 'USMLE',
    fullName: 'United States Medical Licensing Examination',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Federation of State Medical Boards (FSMB) and National Board of Medical Examiners (NBME)',
    frequency: 'Year-round by scheduling permit at Prometric centers (limit of 4 total attempts per Step, and at most 3 attempts at the same Step in 12 months)',
    mode: 'online',
    duration: 'Step 1: one 8-hour day (up to seven 60-min / fourteen 30-min blocks). Step 2 CK: one 9-hour day (eight 60-min / sixteen 30-min blocks). Step 3: two testing days (multiple-choice blocks plus CCS computer-based case simulations).',
    totalMarks:
      'Step 1: Pass / Fail only (since January 26, 2022). Step 2 CK & Step 3: 3-digit scale (minimum passing score 218 on Step 2 CK effective July 1, 2025; 200 on Step 3 effective January 1, 2024).',
    eligibility:
      'Step 1 & Step 2 CK: students or graduates of LCME-accredited U.S./Canadian MD schools, COCA-accredited U.S. DO schools, or non-U.S. medical schools listed in the World Directory of Medical Schools as meeting ECFMG eligibility requirements. Step 3 requires an MD/DO (or equivalent degree plus ECFMG Certification for IMGs) and passing scores on Step 1 and Step 2 CK.',
    websiteUrl: 'https://www.usmle.org/step-exams',
    costUsd:
      '2026 & 2027 USMLE fees: US$695 for Step 1, US$695 for Step 2 CK, and US$995 for Step 3 (international testing outside the U.S./Canada adds a US$210 Step 1 or US$235 Step 2 CK region fee)',
    descriptionEn:
      'The United States Medical Licensing Examination (USMLE), jointly sponsored by the Federation of State Medical Boards (FSMB) and the National Board of Medical Examiners (NBME), is the three-step national examination sequence required for M.D. physician licensure in the United States and for International Medical Graduates (IMGs) seeking ECFMG Certification and U.S. residency training through ERAS/NRMP. Step 1 evaluates foundational biomedical sciences on a pass/fail basis; Step 2 Clinical Knowledge (CK) evaluates supervised clinical science on a three-digit numeric scale heavily weighed in residency selection; and Step 3 evaluates independent generalist patient management across a two-day exam including interactive patient-case simulations (CCS). Candidates with four or more unsuccessful/incomplete attempts at any Step become ineligible for the USMLE sequence, and most U.S. state medical boards require completing all three Steps within seven years (with extended windows in many states for dual MD/PhD trainees).',
    collegesAccepting: [
      'johns-hopkins-university',
      'harvard',
      'upenn',
      'duke',
      'stanford',
      'washington-university-in-st-louis',
      'emory-university',
      'morehouse-school-of-medicine',
    ],
    sources: [
      { label: 'USMLE — Step 1, Step 2 CK & Step 3 Overview and 2026/2027 Fees', url: 'https://www.usmle.org/step-exams' },
      { label: 'USMLE — Examination Results & Minimum Passing Scores', url: 'https://www.usmle.org/scores-transcripts/examination-results-and-scoring' },
      { label: 'USMLE — 2027 Bulletin of Information (Eligibility, 4-Attempt Cap & Time Limits)', url: 'https://www.usmle.org/sites/default/files/2026-08/2027Bulletin.pdf' },
    ],
    lastVerified: '2026-11-29',
  },
  {
    id: 'clep',
    slug: 'clep',
    shortName: 'CLEP',
    fullName: 'College-Level Examination Program',
    region: 'usa',
    domain: 'undergraduate-admission',
    conductingBody: 'College Board',
    frequency: 'Year-round at CLEP test centers and via online remote proctoring',
    mode: 'online',
    duration: 'Approximately 90–120 minutes per exam across 34 subject exams (History & Social Sciences, Composition & Literature, Science & Mathematics, Business, and World Languages)',
    totalMarks:
      '20–80 scaled score per subject exam (American Council on Education ACE credit-granting recommendation is typically 50, though each college sets its own credit policy and qualifying score)',
    eligibility:
      'Open to high school students, enrolled college students, transfer/adult learners, international students and U.S. military personnel seeking undergraduate credit-by-examination; no academic prerequisite to register.',
    websiteUrl: 'https://clep.collegeboard.org/clep-exams',
    costUsd:
      'US$97 per CLEP exam (2026 College Board exam fee, including 2 free score recipients selected at registration; US$20 per later transcript; test-center administration or remote-proctoring fees apply; free on first attempt for eligible U.S. military via DANTES)',
    descriptionEn:
      'The College-Level Examination Program (CLEP), administered by the College Board, lets students earn undergraduate college credit for prior introductory-level mastery across 34 subject exams — spanning Composition, Calculus, College Algebra, Biology, Chemistry, U.S. History, Psychology, Macroeconomics, Financial Accounting and World Languages — at roughly 2,900 U.S. colleges and universities. Unlike AP Exams, which are tied to high school courses and offered once each May, CLEP exams are computer-based tests offered year-round at college test centers and through remote proctoring. College Board retains CLEP scores for 10 years from the test date for exams taken on or after July 1, 2022 (and 20 years for exams taken on or before June 30, 2022); always verify a target university’s CLEP equivalency table because many highly selective private universities do not grant CLEP credit while public state universities and community colleges award generous credit.',
    collegesAccepting: [
      'arizona-state-university',
      'penn-state-university',
      'michigan-state-university',
      'university-of-florida',
      'purdue-university',
      'umass-boston',
      'cal-state-los-angeles',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'College Board — CLEP Exam Topics & US$97 Per-Exam Fee', url: 'https://clep.collegeboard.org/clep-exams' },
      { label: 'College Board — Send CLEP Scores and Transcripts (10-Year / 20-Year Retention)', url: 'https://clep.collegeboard.org/scores/send-scores-transcripts' },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'praxis',
    slug: 'praxis',
    shortName: 'Praxis',
    fullName: 'ETS Praxis Educator Licensure Assessments',
    region: 'usa',
    domain: 'general',
    conductingBody: 'Educational Testing Service (ETS)',
    frequency: 'Year-round computer-delivered appointments at test centers and Praxis at Home',
    mode: 'online',
    duration: 'Varies by assessment: Praxis Core Combined (Reading, Writing & Mathematics, code 5752) runs ~4 hours 30 minutes; individual Praxis Subject Assessments typically run 90–150 minutes',
    totalMarks:
      '100–200 scaled score on most Praxis Core and Praxis Subject Assessments (ETS sets no national pass mark; each participating U.S. state education agency or professional association sets its own qualifying score)',
    eligibility:
      'Candidates entering university teacher-preparation programmes (Praxis Core) or applying for initial K–12 teaching, school psychology, audiology or speech-language pathology licensure in over 40 participating U.S. states and territories.',
    websiteUrl: 'https://praxis.ets.org/state-requirements.html',
    costUsd:
      'US$90 per single Praxis Core test or US$150 for Core Combined (5752); US$130 for selected-response Subject Assessments and US$156 for constructed-response tests, plus a 3% online service fee (includes up to 4 free score recipients at registration; US$50 per additional report — 2026–27 Praxis Bulletin)',
    descriptionEn:
      'The ETS Praxis series is the primary standardized educator-preparation and teacher-certification assessment suite used by over 40 U.S. states, U.S. territories, the Department of Defense Education Activity (DoDEA) and national clinical associations (including ASHA for Speech-Language Pathology and Audiology, and NASP for School Psychology). The suite comprises Praxis Core Academic Skills for Educators (Reading, Writing and Mathematics — often used for B.Ed./M.A.T. teacher-education programme entry) and over 90 Praxis Subject Assessments measuring content knowledge and pedagogy for state K–12 licensure. ETS sets no national passing score; each state education department publishes its own required test codes and qualifying cutoffs, and ETS retains and reports valid Praxis scores for ten years from the test date.',
    collegesAccepting: [
      'vanderbilt-university',
      'michigan-state-university',
      'penn-state-university',
      'ohio-state-university',
      'rhode-island-college',
      'lesley-university',
    ],
    sources: [
      { label: 'ETS Praxis — State Teacher Certification Requirements', url: 'https://praxis.ets.org/state-requirements.html' },
      { label: 'ETS Praxis — Sending Your Praxis Scores (10-Year Validity & US$50 ASR)', url: 'https://praxis.ets.org/test-takers/sending-your-scores.html' },
      { label: 'ETS — 2026–27 The Praxis Tests Information Bulletin (Fees & Policies)', url: 'https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/dwce037ad4/pdfs/praxis-information-bulletin.pdf' },
    ],
    lastVerified: '2026-11-29',
  },
  // ── UK & Ireland admissions, secondary & regulatory exams — verified 30 Nov 2026 ──
  {
    id: 'tara',
    slug: 'tara',
    shortName: 'TARA',
    fullName: 'Test of Academic Reasoning for Admissions',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody:
      'University Admissions Tests UK (UAT-UK — Imperial College London and University of Cambridge), delivered by Pearson VUE',
    frequency:
      'Two test windows per admissions cycle. For 2027 entry: 12–16 October 2026 and 4–8 January 2027. Candidates may sit TARA only once per cycle; standard University of Oxford applicants sit in October, while UCL and Oxford Astrophoria Foundation Year January-deadline applicants may choose either sitting.',
    mode: 'online',
    duration:
      '120 minutes across three compulsory 40-minute modules: Critical Thinking (22 MCQs), Problem Solving (22 MCQs), and The Writing Task (1 essay of up to 750 words chosen from 3 prompts).',
    totalMarks:
      'Critical Thinking and Problem Solving are each reported on a 1.0 (low) to 9.0 (high) scale to one decimal place (no negative marking and no pass/fail cutoff); the Writing Task is unscored by UAT-UK and sent directly to requiring universities.',
    eligibility:
      'Applicants to undergraduate degree courses requiring TARA at the University of Oxford and University College London (UCL); standard Oxford applicants must sit in October, whereas UCL and Oxford Astrophoria Foundation Year January-deadline applicants may use either the October or January sitting.',
    websiteUrl: 'https://esat-tmua.ac.uk/about-the-tests/tara/',
    costUsd:
      '£78 in the UK and Republic of Ireland; £133 elsewhere (2027 entry cycle). UAT-UK provides full-fee bursaries for eligible UK candidates who apply before booking.',
    descriptionEn:
      'The Test of Academic Reasoning for Admissions (TARA) is UAT-UK’s non-subject-specific computer-based admissions test delivered at Pearson VUE test centres for undergraduate courses at the University of Oxford and University College London (UCL) — spanning UCL Computer Science, Computer Science and Mathematics, Mechanical Engineering, Robotics and Artificial Intelligence, Management and Social Sciences as well as Oxford courses including PPE, Economics and Management, Experimental Psychology, Human Sciences, History and Economics, History and Politics, and Psychology, Philosophy and Linguistics. Every candidate completes three consecutive 40-minute modules without a calculator or dictionary: Critical Thinking (22 multiple-choice questions), Problem Solving (22 multiple-choice questions), and The Writing Task (one 750-word essay chosen from three questions). Critical Thinking and Problem Solving are scored separately on UAT-UK’s 1.0–9.0 scale with no penalty for wrong answers, while the Writing Task response is forwarded directly to the universities on the candidate’s UCAS application that require TARA.',
    collegesAccepting: ['oxford', 'ucl'],
    sources: [
      { label: 'UAT-UK — About the Test of Academic Reasoning for Admissions (TARA)', url: 'https://esat-tmua.ac.uk/about-the-tests/tara/' },
      { label: 'UAT-UK — Key Dates, Fees (£78 / £133) & Deadlines for 2027 Entry', url: 'https://esat-tmua.ac.uk/deadlines/' },
      { label: 'UAT-UK — Test Results & 1.0–9.0 Scoring Scale', url: 'https://esat-tmua.ac.uk/test-results/' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'scottish-highers',
    slug: 'scottish-highers',
    shortName: 'Scottish Highers',
    fullName: 'Scottish Highers & Advanced Highers (Qualifications Scotland)',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody:
      'Qualifications Scotland (Scotland’s national awarding body, which replaced the Scottish Qualifications Authority — SQA — on 1 February 2026)',
    frequency: 'Annual May–June national examination diet across Scottish secondary schools and colleges, with August Results Day',
    mode: 'offline',
    duration: 'Subject-specific written examination papers in the spring diet combined with coursework, projects or practical assessments across the academic year',
    totalMarks:
      'Graded A to D (Bands 1–7, with A = Bands 1–2, B = Bands 3–4, C = Bands 5–6, D = Band 7) at SCQF Level 6 (Higher) and SCQF Level 7 (Advanced Higher), carrying official UCAS Tariff points',
    eligibility:
      'Senior-phase school pupils (typically S5 and S6) and college learners in Scotland preparing for Scottish four-year honours degrees, Rest-of-UK three-year degrees, or international university admission.',
    websiteUrl: 'https://www.sqa.org.uk/sqa/58062.html',
    costUsd:
      'No exam entry fee for pupils enrolled at state secondary schools in Scotland; private/external candidates pay centre administration and per-subject entry fees set by approved presenting centres',
    descriptionEn:
      'Scottish Highers (SCQF Level 6) and Advanced Highers (SCQF Level 7), awarded by Qualifications Scotland (which replaced the Scottish Qualifications Authority on 1 February 2026), form the standard senior-phase university entrance qualification across Scotland and are recognised throughout the UK via UCAS and internationally. Because Scottish undergraduate honours degrees normally run for four years, Scottish universities set their primary Home entry offers around four or five Highers (often achieved across S5 and S6), while S6 Advanced Highers support competitive entry (such as Medicine, Law and St Andrews/Edinburgh courses), direct second-year entry at Scottish universities, and three-year degree admission in England, Wales, Northern Ireland and Ireland (via CAO).',
    collegesAccepting: [
      'edinburgh',
      'st-andrews',
      'glasgow',
      'university-of-strathclyde',
      'university-of-aberdeen',
      'heriot-watt-university',
      'edinburgh-napier-university',
      'glasgow-school-of-art',
      'royal-conservatoire-of-scotland',
    ],
    sources: [
      { label: 'Qualifications Scotland — National Qualifications (Higher & Advanced Higher Overview)', url: 'https://www.sqa.org.uk/sqa/58062.html' },
      { label: 'Qualifications Scotland — A to Z of National Qualification Subjects', url: 'https://www.sqa.org.uk/sqa/45625.html' },
      { label: 'Qualifications Scotland — My Qualifications Scotland & Results Day', url: 'https://www.sqa.org.uk/sqa/41324.html' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'fe-1',
    slug: 'fe-1',
    shortName: 'FE-1',
    fullName: 'Law Society of Ireland Final Examination – First Part (FE-1)',
    region: 'uk-ireland',
    domain: 'law',
    conductingBody: 'Law Society of Ireland',
    frequency: 'Normally held twice a year in Spring and Autumn (online with remote invigilation or in person in Dublin)',
    mode: 'online',
    duration:
      'Eight separate papers: 3 hours per paper at Dublin examination centres (10:00–13:00) or 3 hours 30 minutes per paper when sat online (10:00–13:30)',
    totalMarks:
      'Eight core Irish law subjects (Company, Constitutional, Contract, Criminal, Equity, European Union, Property and Torts), assessed individually per paper with permitted unannotated legislation allowed where specified',
    eligibility:
      'Graduates holding (or undergraduates who have completed Year 1 of) an NFQ Level 7+ degree in any discipline from Ireland, the EEA or the UK; Law Society/King’s Inns Diploma in Law holders; listed qualified accountants; or candidates who pass/hold exemption from the Law Society Preliminary Examination.',
    websiteUrl: 'https://www.lawsociety.ie/becoming-a-solicitor/final-examination---first-part-fe-1/',
    costUsd: '€128 application fee per subject (€154 per subject for an examination script recheck request within 14 days of results)',
    descriptionEn:
      'The Final Examination – First Part (FE-1), conducted by the Law Society of Ireland, is the statutory eight-subject entrance examination required to enter the Professional Practice Course (PPC) at Blackhall Place and qualify as a solicitor in the Republic of Ireland. Open to both law and non-law degree holders (as well as eligible university undergraduates whose passed FE-1 results remain provisional until their NFQ Level 7 or Level 8 degree is conferred), the FE-1 tests Company Law, Constitutional Law, Law of Contract, Criminal Law, Equity, Law of the European Union, Law of Property, and Law of Torts across Spring and Autumn sittings offered both online and at Dublin test venues.',
    collegesAccepting: [],
    sources: [
      { label: 'Law Society of Ireland — Final Examination - First Part (FE-1) Eligibility, Subjects & €128 Fee', url: 'https://www.lawsociety.ie/becoming-a-solicitor/final-examination---first-part-fe-1/' },
      { label: 'Law Society of Ireland — FE-1 Syllabus and Recommended Reading', url: 'https://www.lawsociety.ie/becoming-a-solicitor/fe-1-syllabus/' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'nmc-toc',
    slug: 'nmc-toc',
    shortName: 'NMC ToC',
    fullName: 'NMC Test of Competence (CBT & OSCE for Nurses and Midwives)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Nursing and Midwifery Council (NMC), United Kingdom',
    frequency:
      'Year-round CBT sittings globally via Pearson VUE; 10-station OSCE appointments in the UK at approved centres (up to 3 attempts per application, minimum 10 days between OSCE resits)',
    mode: 'online',
    duration:
      'Part 1 CBT: 3 hours total — Part A Numeracy (15 questions, 30 minutes) and Part B Clinical (100 multiple-choice questions, 2 hours 30 minutes). Part 2 OSCE: 10 practical clinical stations in person in the UK.',
    totalMarks:
      'Pass required on both CBT (Part A Numeracy and Part B Clinical) and all 10 OSCE stations (4 linked APIE scenario stations, 4 clinical skills stations, and 2 values/behaviours & evidence-based practice stations)',
    eligibility:
      'Internationally educated nurses, midwives and nursing associates trained outside the UK (who do not hold an automatically recognised European qualification) or UK practitioners applying for readmission to the NMC register without sufficient recent practice hours.',
    websiteUrl: 'https://www.nmc.org.uk/registration/joining-the-register/toc/toc-nursing-and-midwifery/',
    costUsd:
      'CBT: £83 for Part A and Part B combined. OSCE: £794 full 10-station fee (£397 reduced resit fee when resitting 7 or fewer stations). Separate NMC evaluation and registration fees apply.',
    descriptionEn:
      'The Nursing and Midwifery Council (NMC) Test of Competence (ToC) is the statutory UK clinical registration assessment for internationally educated nurses (Adult, Children’s, Learning Disabilities and Mental Health), midwives and nursing associates, as well as domestic returners lacking practice hours. Candidates sit a field-specific two-part examination in either order: a global Pearson VUE Computer-Based Test (CBT, comprising a 30-minute Numeracy test and a 150-minute Clinical test) and an in-person 10-station Objective Structured Clinical Examination (OSCE) delivered in the UK at NMC-approved partner centres (University of Northampton, Ulster University and Leeds Teaching Hospitals NHS Trust). Both parts must be passed within two years of each other, after which the completed ToC remains valid for five years.',
    collegesAccepting: [],
    sources: [
      { label: 'NMC — Test of Competence for All Nursing Fields and Midwives (2-Year & 5-Year Validity)', url: 'https://www.nmc.org.uk/registration/joining-the-register/toc/toc-nursing-and-midwifery/' },
      { label: 'NMC — CBT Structure, Timing & £83 Fee', url: 'https://www.nmc.org.uk/registration/joining-the-register/toc/toc-nursing-and-midwifery/cbt/' },
      { label: 'NMC — OSCE 10-Station Format, Approved UK Centres & £794 / £397 Fees', url: 'https://www.nmc.org.uk/registration/joining-the-register/toc/toc-nursing-and-midwifery/osce/' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'gdc-ore',
    slug: 'gdc-ore',
    shortName: 'GDC ORE',
    fullName: 'GDC Overseas Registration Examination (Dentistry)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'General Dental Council (GDC), United Kingdom',
    frequency:
      'Multiple scheduled sittings per year in London (limit of 4 attempts at Part 1 and 4 attempts at Part 2; Part 2 must be passed within 5 years of first attempting Part 1)',
    mode: 'offline',
    duration:
      'ORE Part 1: two 3-hour in-person computer-based papers in London (Paper A & Paper B). ORE Part 2: four-day in-person practical clinical examination at UCL Eastman Dental Institute, London.',
    totalMarks:
      'Pass required on both Paper A and Paper B of Part 1 before progressing to Part 2, followed by passing all four Part 2 clinical components (3-hour Dental Manikin operative test, OSCE, Diagnostic & Treatment Planning, and Medical Emergencies)',
    eligibility:
      'Dentists whose primary dental degree was obtained outside the UK/recognised EEA routes and who have been approved onto the GDC ORE candidate list with verified clinical experience, English proficiency and character references.',
    websiteUrl: 'https://www.gdc-uk.org/registration/overseas-registration-exam/about-the-ore',
    costUsd:
      'ORE Part 1: £485 per sitting. ORE Part 2: £6,967 per sitting (held in London; non-refundable once booked under GDC ORE policy).',
    descriptionEn:
      'The Overseas Registration Examination (ORE), administered for the General Dental Council (GDC), is the statutory two-part licensing examination allowing dentists qualified outside the UK and recognised EEA pathways to register and practise dentistry in the United Kingdom. Held in person in London, ORE Part 1 comprises two three-hour computer-based papers testing clinically applied dental science and human disease (Paper A) and clinical dentistry, law, ethics and health and safety (Paper B). Candidates who pass Part 1 advance to ORE Part 2 at UCL Eastman Dental Institute — a four-component practical assessment covering operative procedures on a dental manikin, OSCE clinical stations, diagnostic and treatment planning, and medical emergencies. Candidates have up to four attempts at each part and must pass Part 2 within five years of their first Part 1 attempt.',
    collegesAccepting: [],
    sources: [
      { label: 'General Dental Council — About the Overseas Registration Examination (5-Year & 4-Attempt Rules)', url: 'https://www.gdc-uk.org/registration/overseas-registration-exam/about-the-ore' },
      { label: 'General Dental Council — ORE Part 1 Format, Dates & £485 Fee', url: 'https://www.gdc-uk.org/registration/overseas-registration-exam/ore-part-1' },
      { label: 'General Dental Council — ORE Part 2 Components, UCL Eastman Venue & £6,967 Fee', url: 'https://www.gdc-uk.org/registration/overseas-registration-exam/ore-part-2' },
    ],
    lastVerified: '2026-11-30',
  },
  // ─────────── Canada language, dental admission & statutory clinical licensing ───────────
  {
    id: 'cael',
    slug: 'cael',
    shortName: 'CAEL',
    fullName: 'Canadian Academic English Language Assessment (CAEL)',
    region: 'canada',
    domain: 'language',
    conductingBody: 'Paragon Testing Enterprises',
    frequency: 'Year-round sittings online at home (CAEL Online) and at 40+ test centres across Canada and select international cities',
    mode: 'online',
    duration:
      'Approximately 3.5 hours in a single sitting across five test sections: Speaking (7–10 min), Integrated Reading (35–50 min), Integrated Listening (25–35 min), Academic Unit A (60–70 min) and Academic Unit B (40–45 min)',
    totalMarks:
      '10–90 scale in 10-point band intervals across Speaking, Reading, Listening and Writing (80–90 Expert, 70 Adept, 60 Advanced, 50 High Intermediate, 40 Intermediate, 30 High Beginner, 10–20 Low Beginner); Overall Band Score is the equally weighted average rounded to the nearest 10',
    eligibility:
      'Applicants seeking proof of academic English proficiency for undergraduate or graduate admission at Canadian universities, polytechnics and colleges, or registration with participating Canadian professional regulators.',
    websiteUrl: 'https://cael.ca/take-cael/overview/',
    costUsd:
      'C$295 + applicable taxes in Canada (international pricing varies by test location); includes official score reporting to up to 5 institutions at no extra charge',
    descriptionEn:
      'The Canadian Academic English Language Assessment (CAEL), developed and administered by Paragon Testing Enterprises, is a fully computer-delivered academic English test built around first-year Canadian university and college classroom tasks. Offered both at 40+ test centres and remotely at home as CAEL Online, the ~3.5-hour examination integrates topic-linked academic reading passages and recorded lectures with comprehension questions, spoken responses and two written responses (one extended essay in Academic Unit A and one short response in Academic Unit B). Scores are released online within eight business days on a 10–90 band scale (typically with 60 or 70 set as direct-entry benchmarks by Canadian universities, alongside per-component floors) and can be sent free to five chosen institutions.',
    collegesAccepting: [
      'u-toronto',
      'ubc',
      'mcgill',
      'waterloo',
      'mcmaster',
      'queens',
      'u-alberta',
      'western-university',
      'university-of-ottawa',
      'university-of-calgary',
      'dalhousie-university',
      'university-of-manitoba',
      'university-of-saskatchewan',
      'simon-fraser-university',
      'university-of-victoria',
      'york-university',
      'concordia-university',
      'carleton-university',
      'british-columbia-institute-of-technology',
      'sait',
      'institut-national-de-la-recherche-scientifique',
    ],
    sources: [
      { label: 'CAEL — Test Overview & CAEL Online Features', url: 'https://cael.ca/take-cael/overview/' },
      { label: 'CAEL — Test Format, Timing & C$295 Fee', url: 'https://cael.ca/take-cael/test-format/' },
      { label: 'CAEL — Test Results, 8-Business-Day Reporting & 10–90 Band Scale', url: 'https://cael.ca/take-cael/test-results-scoring/' },
      { label: 'CAEL — Participating Canadian Universities, Colleges & Regulators', url: 'https://cael.ca/take-cael/score-users/' },
    ],
    lastVerified: '2026-11-30',
    contentUpdated: '2026-12-02',
  },
  {
    id: 'tef-canada',
    slug: 'tef-canada',
    shortName: 'TEF Canada',
    fullName: 'Test d’évaluation de français — TEF Canada',
    region: 'canada',
    domain: 'language',
    conductingBody: 'CCI Paris Île-de-France (Le français des affaires)',
    frequency: 'Year-round sittings at 500+ approved test centres across 110+ countries (mandatory 20-day waiting period between consecutive attempts)',
    mode: 'online',
    duration:
      'Four compulsory tests: Reading Comprehension, Listening Comprehension, Written Expression and Oral Expression (see the official TEF Canada page for the timing of each test)',
    totalMarks:
      '0–699 points per skill mapped to CEFR levels (A1–C2) and Canadian NCLC / CLB levels (1–12), with old-scale equivalences printed on the digital certificate; no negative marking on comprehension MCQs (+1 correct, 0 incorrect/unanswered)',
    eligibility:
      'Open to candidates certifying French proficiency for Canadian federal immigration or citizenship (IRCC), Quebec immigration, Canadian professional orders, or Francophone/bilingual university programmes that accept TEF variants (confirm whether TEF, TEF Études or TEF Canada is required by your programme).',
    websiteUrl: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/',
    descriptionEn:
      'TEF Canada (Test d’évaluation de français pour le Canada), created by the Paris Île-de-France Chamber of Commerce and Industry (Le français des affaires) and recognised by Immigration, Refugees and Citizenship Canada (IRCC) since 2002 as well as Canadian professional orders, assesses general French proficiency across four compulsory modules: Reading Comprehension, Listening Comprehension, Written Expression and face-to-face Oral Expression. Delivered through more than 500 accredited test centres worldwide (each setting its own local registration fee), TEF Canada issues a digital results certificate within roughly 1 to 10 business days showing 0–699 scores, CEFR levels (A1–C2) and NCLC levels (1–12), valid for two years. Francophone and bilingual Canadian universities also accept TEF assessments for French-medium admission — always verify whether your faculty asks for TEF, TEF Études or TEF Canada.',
    collegesAccepting: [
      'u-montreal',
      'university-of-ottawa',
      'hec-montreal',
      'laurentian-university',
    ],
    sources: [
      { label: 'Le français des affaires — TEF Canada Overview & 500+ Test Centres', url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/' },
      { label: 'Le français des affaires — TEF Canada Compulsory Tests, Timing & Scoring', url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/presentation/' },
      { label: 'Le français des affaires — Understanding TEF Canada Scores (0–699, CEFR & NCLC 1–12)', url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/results/' },
      { label: 'Le français des affaires — TEF Canada Digital Certificate, 2-Year Validity & 20-Day Retake Rule', url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/certificate/' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'dat-canada',
    slug: 'dat-canada',
    shortName: 'Canadian DAT',
    fullName: 'Canadian Dental Aptitude Test (CDA DAT)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Dental Association (CDA)',
    frequency:
      'Year-round computer-based appointments at Prometric test centres across Canada (6-month testing window; maximum 3 attempts in 12 months, and 1 attempt per 12 months after 3+ lifetime attempts)',
    mode: 'online',
    duration:
      'English DAT: 210 multiple-choice questions across Survey of the Natural Sciences (40 Biology + 30 General Chemistry), Perceptual Ability Test (90 questions) and Reading Comprehension (50 questions). French DAT: 160 questions (no Reading Comprehension). Manual Dexterity Test currently suspended.',
    totalMarks:
      'Standardized 1–30 scale scores reported per active component alongside Academic Average (unlike the U.S. ADA DAT, the Canadian DAT includes neither Organic Chemistry nor Quantitative Reasoning); no penalty for guessing',
    eligibility:
      'Applicants preparing for first-year Doctor of Dental Surgery (DDS) or Doctor of Dental Medicine (DMD) entry at Canada’s 10 CDAC-accredited dental schools (scores are also accepted by many U.S. dental schools).',
    websiteUrl: 'https://www.cda-adc.ca/for-prospective-dentists/dat',
    costUsd:
      'C$585 registration fee (2026 CDA DAT Candidate Guide; includes an official personal score copy and transcripts sent to up to five selected dental schools at registration, plus C$20 per additional school)',
    descriptionEn:
      'The Canadian Dental Aptitude Test (DAT), administered by the Canadian Dental Association (CDA) at Prometric test centres across Canada, is the national entrance test used by Canadian faculties of dentistry alongside university GPAs, prerequisite science coursework and interviews to select first-year DDS and DMD students. Distinct in content from the American Dental Association’s DAT, the English Canadian DAT comprises 210 multiple-choice questions across Survey of the Natural Sciences (40 Biology and 30 General Chemistry items — with no Organic Chemistry or Quantitative Reasoning section), a 90-question Perceptual Ability Test, and a 50-question Reading Comprehension Test (omitted on the 160-question French DAT), while the historic soap-carving Manual Dexterity Test remains suspended. Official transcripts report the candidate’s most recent attempt and total attempt count unless an earlier sitting is specifically ordered online, and each dental faculty sets its own score-recency window.',
    collegesAccepting: [
      'u-toronto',
      'ubc',
      'mcgill',
      'western-university',
      'u-alberta',
      'dalhousie-university',
      'university-of-manitoba',
      'university-of-saskatchewan',
      'u-montreal',
      'universite-laval',
    ],
    sources: [
      { label: 'Canadian Dental Association — Dental Aptitude Test (DAT) Overview & Dental Schools', url: 'https://www.cda-adc.ca/for-prospective-dentists/dat' },
      { label: 'Canadian Dental Association — DAT Candidate Guide PDF (Manual Dexterity suspension, 1–30 scale & C$585 2026 fee)', url: 'https://media.cda-adc.ca/sitefinity-blobs/docs/default-source/pdfs/for-prospective-dentists/dental-aptitude-test/dat-guide-en.pdf?sfvrsn=1109dda9_12' },
      { label: 'Canadian Dental Association — DAT FAQs (210-Question English / 160-Question French Format & Retest Limits)', url: 'https://www.cda-adc.ca/for-prospective-dentists/dat/faqs' },
      { label: 'Canadian Dental Association — DAT Test Day Information (Prometric Procedures & ID Rules)', url: 'https://www.cda-adc.ca/for-prospective-dentists/dat/test-day-information' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'mccqe',
    slug: 'mccqe',
    shortName: 'MCCQE',
    fullName: 'Medical Council of Canada Qualifying Examination (MCCQE)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Medical Council of Canada (MCC)',
    frequency:
      'Several computer-based testing sessions per year (check the MCC exam dates page); a maximum of 4 attempts, with a 1-year wait after the result of a third attempt before applying for a fourth',
    mode: 'online',
    duration:
      '6.5 hours total appointment: check-in, tutorial, two 2-hour-40-minute MCQ sections (230 multiple-choice questions in total, including pilot items), an optional 45-minute break, and an optional post-exam survey',
    totalMarks:
      'Criterion-referenced scaled score with a pass score set by the MCC (see the MCC score-interpretation page for the current scale and pass score)',
    eligibility:
      'Students expected to graduate from, or graduates of, a CACMS-accredited Canadian medical school, a U.S. AOA-accredited osteopathic medical school, or an international medical school listed in the World Directory of Medical Schools with a Canada Sponsor Note (verified via physiciansapply.ca).',
    websiteUrl: 'https://mcc.ca/examinations-assessments/mccqe/',
    costUsd:
      'C$1,500 MCCQE application fee (plus C$150 one-time physiciansapply.ca account setup fee and C$232 per credential source verification request; automatic free LMCC issuance for MCCQE applications submitted after 26 January 2026)',
    descriptionEn:
      'The Medical Council of Canada Qualifying Examination (MCCQE, formerly MCCQE Part I) is Canada’s national summative medical licensing examination assessing critical medical knowledge and clinical decision-making against the CanMEDS objectives expected of a graduating Canadian medical student. Candidates answer 230 multiple-choice questions across two sections of 2 hours and 40 minutes within a 6.5-hour exam appointment. Passing the MCCQE is a core step toward the Licentiate of the Medical Council of Canada (LMCC) and provincial/territorial medical registration, while international medical graduates also pair it with the NAC Examination to compete in the CaRMS residency match.',
    collegesAccepting: [],
    sources: [
      { label: 'Medical Council of Canada — MCCQE Overview', url: 'https://mcc.ca/examinations-assessments/mccqe/' },
      { label: 'Medical Council of Canada — MCCQE Eligibility & 4-Attempt Policy', url: 'https://mcc.ca/examinations-assessments/mccqe/eligibility-and-application/' },
      { label: 'Medical Council of Canada — MCCQE Exam Day & 6.5-Hour Timing', url: 'https://mcc.ca/examinations-assessments/mccqe/exam-day/' },
      { label: 'Medical Council of Canada — Score Interpretation (230 MCQs, 300–600 Scale & 439 Pass Score)', url: 'https://mcc.ca/examinations-assessments/exam-inquiries/score-interpretation/' },
      { label: 'Medical Council of Canada — Examination and Service Fees (C$1,500 MCCQE & LMCC Policy)', url: 'https://mcc.ca/fees/' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'nac-osce',
    slug: 'nac-osce',
    shortName: 'NAC OSCE',
    fullName: 'National Assessment Collaboration (NAC) Examination',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Medical Council of Canada (MCC)',
    frequency:
      'Held twice a year (Spring and Fall) in person across Canadian examination centres (plus designated Dublin sitting); maximum 3 lifetime attempts, and cannot be taken in consecutive sessions',
    mode: 'offline',
    duration:
      'Half-day in-person Objective Structured Clinical Examination (OSCE): 12 clinical stations (10 operational scored stations + 2 unscored pilot stations), each 11 minutes long with 2 minutes between stations, plus 2–3 unscored wait stations',
    totalMarks:
      'Criterion-referenced scaled score with a pass score set by the MCC (see the MCC results pages for the current scale, pass score and result release dates)',
    eligibility:
      'Graduates (or final-year students within 15 months of completing degree requirements) of a medical school outside Canada listed in the World Directory of Medical Schools with a Canada Sponsor Note, a U.S. osteopathic medical school, or a U.S. allopathic medical school (graduating on or after 1 July 2025).',
    websiteUrl: 'https://mcc.ca/examinations-assessments/nac-examination/',
    costUsd:
      'C$3,320 NAC Examination application fee (plus C$1,500 non-refundable surcharge if assigned to Dublin, Ireland, and C$150 one-time physiciansapply.ca account setup fee)',
    descriptionEn:
      'The National Assessment Collaboration (NAC) Examination, administered by the Medical Council of Canada (MCC), is the mandatory national Objective Structured Clinical Examination (OSCE) assessing the clinical readiness of international medical graduates (IMGs) to enter accredited Canadian postgraduate residency training through the Canadian Resident Matching Service (CaRMS). Conducted in person twice yearly across Canada, the half-day OSCE rotates candidates through 10 operational 11-minute patient-encounter stations (plus two pilot stations) covering history-taking, physical examination, diagnosis, management and communication under CanMEDS roles. A candidate’s most recent NAC Examination result remains valid indefinitely, with at most three attempts permitted overall (whether pass or fail) and never in back-to-back sittings.',
    collegesAccepting: [],
    sources: [
      { label: 'Medical Council of Canada — NAC Examination Overview & 12-Station OSCE Format', url: 'https://mcc.ca/examinations-assessments/nac-examination/' },
      { label: 'Medical Council of Canada — NAC Examination Eligibility, 3-Attempt Cap & Indefinite Validity', url: 'https://mcc.ca/examinations-assessments/nac-examination/eligibility-and-application/' },
      { label: 'Medical Council of Canada — NAC Examination Results (8-Week Release)', url: 'https://mcc.ca/examinations-assessments/nac-examination/results/' },
      { label: 'Medical Council of Canada — Score Interpretation (500–700 Scale & 577 Pass Score)', url: 'https://mcc.ca/examinations-assessments/exam-inquiries/score-interpretation/' },
      { label: 'Medical Council of Canada — Examination and Service Fees (C$3,320 NAC Fee)', url: 'https://mcc.ca/fees/' },
    ],
    lastVerified: '2026-11-30',
  },
  {
    id: 'pebc-qe',
    slug: 'pebc-qe',
    shortName: 'PEBC QE',
    fullName: 'PEBC Pharmacist Qualifying Examination (Part I MCQ & Part II OSCE)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Pharmacy Examining Board of Canada (PEBC)',
    frequency:
      'Part I (MCQ): four Prometric testing windows per year (February, May, July and November in 2027). Part II (OSCE): three in-person sittings per year across Canadian cities (February, May and November in 2027). Both parts must be passed within 3 years of each other.',
    mode: 'both',
    duration:
      'Two separate examination days: Part I is a single-day computer-based multiple-choice examination at Prometric centres; Part II is a multi-station in-person Objective Structured Clinical Examination (OSCE) with simulated patients and health professionals',
    totalMarks:
      'Criterion-referenced Pass / Fail required on both Part I (MCQ) and Part II (OSCE), aligned to NAPRA entry-to-practice pharmacist competencies, to earn the PEBC Certificate of Qualification',
    eligibility:
      'Graduates of CCAPP-accredited Canadian or ACPE-accredited U.S. PharmD programmes, or international pharmacy graduates who have completed PEBC Document Evaluation and either passed the Pharmacist Evaluating Examination or qualified for PEBC’s streamlined Evaluating-Exam exemption.',
    websiteUrl: 'https://pebc.ca/pharmacists/qualifying-examination/',
    costUsd:
      'Part I (MCQ): C$870 (2027 fee). Part II (OSCE): C$1,950 (2027 fee). Separate PEBC Document Evaluation fees apply beforehand (C$715 international; C$250 U.S. graduates).',
    descriptionEn:
      'The Pharmacist Qualifying Examination, conducted by the Pharmacy Examining Board of Canada (PEBC), is the national two-part entry-to-practice certification assessment required by provincial and territorial pharmacy regulatory authorities across Canada (except Quebec, which regulates licensure separately through the Ordre des pharmaciens du Québec). Part I (MCQ) is a computer-based examination at Prometric test centres testing applied pharmaceutical and therapeutic judgment, while Part II (OSCE) is an in-person clinical station exam assessing patient-care communication and drug-therapy problem solving across major Canadian cities. Under PEBC’s Three-Year Rule, candidates must pass both Part I and Part II within three years of one another to receive the PEBC Certificate of Qualification before completing provincial jurisprudence, practical training and language steps.',
    collegesAccepting: [],
    sources: [
      { label: 'PEBC — Pharmacist Qualifying Examination Overview', url: 'https://pebc.ca/pharmacists/qualifying-examination/' },
      { label: 'PEBC — Qualifying Examination General Information (Part I MCQ, Part II OSCE & NAPRA 2024 Competencies)', url: 'https://pebc.ca/pharmacists/qualifying-examination/general-information/' },
      { label: 'PEBC — 2026/2027 Examination Dates and Fees (C$870 Part I & C$1,950 Part II)', url: 'https://pebc.ca/general-informations/examination-dates-and-fees/' },
      { label: 'PEBC — Policies & Procedures (Three-Year Rule for Completing Part I & Part II)', url: 'https://pebc.ca/general-informations/policies-procedures/' },
    ],
    lastVerified: '2026-11-30',
  },
  // ── Continental Europe admissions & language exams — verified 1 Dec 2026 ──
  {
    id: 'tolc',
    slug: 'tolc',
    shortName: 'TOLC',
    fullName: 'CISIA Online Test (Test Online CISIA — Italy)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'CISIA (Consorzio Interuniversitario Sistemi Integrati per l’Accesso)',
    frequency:
      'Year-round test calendar scheduled by participating Italian universities; candidates may take each TOLC type at most once per calendar month',
    mode: 'both',
    duration:
      'Format varies by subject test (typically 105–130 minutes including timed disciplinary sections plus a supplementary 15-minute English proficiency section on Italian-language TOLCs)',
    totalMarks:
      'Section-scored multiple-choice exam with five options per question (+1 correct, 0 unanswered, −0.25 incorrect on standard TOLCs); universities apply their own weighting and cutoff rules in each degree call',
    eligibility:
      'Prospective undergraduate and single-cycle degree applicants (from the second-to-last year of secondary school onwards), whether educated in Italy or abroad.',
    websiteUrl: 'https://www.cisiaonline.it/en/tolc/all-about-TOLC/what-is-the-TOLC',
    costUsd: '€35.00 mandatory registration fee per test for 2026 (non-refundable)',
    descriptionEn:
      'The Test Online CISIA (TOLC) is Italy’s standardized consortium entrance and orientation exam used by Italian public universities for both open-admission assessments and selective ranking-based degree programmes. Disciplines span Engineering (TOLC-I), Economics and Social Sciences (TOLC-E), Pharmacy and Sciences (TOLC-F, TOLC-B, TOLC-S), Humanities (TOLC-SU), Psychology (TOLC-PSI), Agriculture and Veterinary Sciences (TOLC-AV), Applied Sciences (TOLC-LP) and Political Science (TOLC-SPS). Candidates can sit TOLC@UNI in university computer labs or TOLC@HOME via remote CISIA supervision, and scores achieved at one consortium university are recognised across participating Italian universities using the same TOLC type and format. For the 2026 cycle, CISIA sets the fee at €35.00 and states TOLC results remain valid across participating institutions at least for the calendar year taken.',
    collegesAccepting: ['university-of-bologna', 'sapienza-university-of-rome'],
    sources: [
      { label: 'CISIA — What is the TOLC (Types, Formats & Validity Overview)', url: 'https://www.cisiaonline.it/en/tolc/all-about-TOLC/what-is-the-TOLC' },
      { label: 'CISIA — TOLC Rules for Participants (2026: €35.00 Fee, Structure & Calendar-Year Validity)', url: 'https://www.cisiaonline.it/en/tolc/all-about-tolc/TOLC-rules' },
      { label: 'CISIA — TOLC@UNI and TOLC@HOME Delivery Guide', url: 'https://www.cisiaonline.it/en/tolc/all-about-TOLC/TOLC-at-uni-and-at-home' },
      { label: 'CISIA — Booking a TOLC in 5 Steps', url: 'https://www.cisiaonline.it/en/tolc/all-about-tolc/booking-a-tolc' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'cent-s',
    slug: 'cent-s',
    shortName: 'CEnT-S',
    fullName: 'CISIA English Test – Sciences (Italy)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'CISIA (Consorzio Interuniversitario Sistemi Integrati per l’Accesso)',
    frequency:
      'Five macro-periods per academic cycle (Nov–Jan, Feb–Mar, Apr–May, Jun–Jul, Aug–Sep); candidates may sit CEnT-S once per macro-period',
    mode: 'both',
    duration:
      '140 minutes total (effective 1 Nov 2026 – 31 Oct 2027) across six sections: Reading and Comprehension (30 min), Mathematics (30 min), Reasoning on Texts and Data (30 min), Biology (20 min), Chemistry (20 min), and Physics (10 min)',
    totalMarks:
      '65 multiple-choice questions; raw correct/unanswered/incorrect counts appear at test end, with the normalised final score released at the end of each macro-period',
    eligibility:
      'Domestic and international applicants applying to English-taught undergraduate degree courses in Engineering, Economics, Sciences, Biology, Pharmacy, Psychology or Agriculture at participating Italian universities.',
    websiteUrl: 'https://www.cisiaonline.it/en/cent/all-about-CEnT/all-about-CEnT',
    costUsd: '€55 per CEnT sitting (payable by credit card or Italian MAV bank slip)',
    descriptionEn:
      'The CISIA English Test – Sciences (CEnT-S) is Italy’s unified English-language entrance test administered by CISIA for English-taught bachelor’s degree programmes, replacing the former English TOLC-E, English TOLC-I and English TOLC-F formats. Delivered both in campus computer classrooms (CEnT@UNI) and remotely in university-proctored virtual classrooms (CEnT@HOME), the 2026/27 edition runs 140 minutes across 65 questions spanning reading comprehension, mathematics, text-and-data reasoning, biology, chemistry and physics. Candidates may take the exam once in each of the five annual macro-periods, pay €55 per booking, and submit their normalised score directly into each target university’s call for admission.',
    collegesAccepting: ['politecnico-di-milano', 'university-of-bologna', 'sapienza-university-of-rome', 'university-of-padua'],
    sources: [
      { label: 'CISIA — CEnT Complete Overview (€55 Fee & Five Macro-Periods)', url: 'https://www.cisiaonline.it/en/cent/all-about-CEnT/all-about-CEnT' },
      { label: 'CISIA — CEnT Rules for Participants (Nov 2026–Oct 2027 65-Question / 140-Minute Structure)', url: 'https://www.cisiaonline.it/en/cent/all-about-CEnT/CEnT-rules' },
      { label: 'CISIA — CEnT FAQs for Prospective Students', url: 'https://www.cisiaonline.it/en/cent/all-about-CEnT/faqs-CEnT' },
    ],
    lastVerified: '2026-12-01',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'cils',
    slug: 'cils',
    shortName: 'CILS',
    fullName: 'Certificazione di Italiano come Lingua Straniera (Università per Stranieri di Siena)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Centro CILS — Università per Stranieri di Siena',
    frequency: 'Multiple fixed international exam sessions each year at authorised CILS centres in Italy and abroad',
    mode: 'offline',
    duration: 'Varies by chosen CEFR level (A1 through C2), assessing listening, reading comprehension, language structures, written production and oral production',
    totalMarks:
      'Five graded skill components per chosen CEFR level (A1, A2, UNO-B1, DUE-B2, TRE-C1, QUATTRO-C2); Italian university admission typically specifies B2 (CILS DUE-B2)',
    eligibility:
      'Foreign citizens and Italian citizens resident abroad of any age or educational background; no prerequisite lower-level CILS exam is required.',
    websiteUrl: 'https://cils.unistrasi.it/1/98/Esami_CILS.htm',
    costUsd: 'Exam fees vary by CEFR level and authorised examination centre; confirm directly with your local CILS centre',
    descriptionEn:
      'CILS (Certificazione di Italiano come Lingua Straniera) is an official Italian language proficiency qualification issued by the Università per Stranieri di Siena and aligned to all six levels of the Common European Framework of Reference (CEFR A1 to C2). Recognised across Italian public and private universities, CILS DUE-B2 is widely referenced for enrolment in Italian-taught undergraduate and master’s programmes (while TRE-C1 and QUATTRO-C2 serve advanced academic or professional tracks, and UNO-B1 serves residence/citizenship contexts). Candidates register directly through an authorised CILS exam centre for a chosen level, and Centro CILS states that CILS certificates currently carry no expiry date.',
    collegesAccepting: ['iulm-university'],
    sources: [
      { label: 'Centro CILS — Esami CILS Overview (Università per Stranieri di Siena)', url: 'https://cils.unistrasi.it/1/98/Esami_CILS.htm' },
      { label: 'Centro CILS — I Livelli CILS (CEFR A1–C2)', url: 'https://cils.unistrasi.it/1/79/I_livelli_CILS.htm' },
      { label: 'Centro CILS — Official FAQ (Eligibility, Levels & Non-Expiring Validity)', url: 'https://cils.unistrasi.it/1/210/412/FAQ.htm' },
    ],
    lastVerified: '2026-12-01',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'celi',
    slug: 'celi',
    shortName: 'CELI',
    fullName: 'Certificato di Conoscenza della Lingua Italiana (CVCL Perugia)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'CVCL — Università per Stranieri di Perugia',
    frequency: 'Fixed annual international exam sessions managed through CVCL-affiliated examination centres',
    mode: 'offline',
    duration: 'Multi-part written and oral proficiency examination calibrated to the chosen CEFR level (A1 to C2)',
    totalMarks:
      'ALTE-aligned graded assessment across CEFR levels A1–C2 (CELI Impatto A1, CELI 1 A2, CELI 2 B1, CELI 3 B2, CELI 4 C1, CELI 5 C2)',
    eligibility:
      'International and non-native Italian speakers seeking certified general-academic (CELI generici A1–C2), adolescent (CELI a A2–B2) or adult-integration (CELI i A1–B1) proof of Italian.',
    websiteUrl: 'https://cvcl.unistrapg.it/pagine/esami-celi-lingua-italiana',
    costUsd: 'Fees are set per level and examination centre; confirm directly with the CVCL-accredited centre where you sit',
    descriptionEn:
      'CELI (Certificati di Lingua Italiana) is issued by the Centro per la Valutazione e le Certificazioni Linguistiche (CVCL) of the Università per Stranieri di Perugia, one of Italy’s four CLIQ-recognised official Italian certification bodies. Aligned to the Council of Europe’s CEFR and ALTE standards across six levels from CELI Impatto (A1) to CELI 5 (C2), CELI 3 (B2) is commonly cited by Italian universities for admission to Italian-taught degrees. CVCL explicitly states that CELI certificates do not expire (“non hanno scadenza”), though individual faculties confirm exact level and recency rules in each admission notice.',
    collegesAccepting: ['iulm-university'],
    sources: [
      { label: 'CVCL Università per Stranieri di Perugia — Official Homepage', url: 'https://cvcl.unistrapg.it/' },
      { label: 'CVCL Perugia — Esami CELI (CEFR A1–C2 & Non-Expiring Validity)', url: 'https://cvcl.unistrapg.it/pagine/esami-celi-lingua-italiana' },
    ],
    lastVerified: '2026-12-01',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'dele',
    slug: 'dele',
    shortName: 'DELE',
    fullName: 'Diplomas de Español como Lengua Extranjera (Instituto Cervantes)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Instituto Cervantes (on behalf of Spain’s Ministry of Education)',
    frequency: 'Fixed global exam calls across the year (March, April, May, July, September, October and November in the 2027 calendar)',
    mode: 'offline',
    duration: 'Four core skill papers (Reading Comprehension, Listening Comprehension, Written Expression/Interaction, Oral Expression/Interaction) calibrated to the registered level',
    totalMarks:
      'Pass / Fail qualification (APTO / NO APTO) at the chosen CEFR level: A1, A2, B1, B2, C1 or C2 (plus Escolares A1 and A2/B1 for school-age candidates)',
    eligibility:
      'Open internationally to non-native Spanish speakers applying for university study, degree accreditation, citizenship or professional licensing; candidates register for one specific CEFR level per sitting.',
    websiteUrl: 'https://cervantes.org/es/examenes/dele',
    costUsd: 'Examination fees vary by CEFR level (A1–C2) and country of test centre; check your local Instituto Cervantes portal',
    descriptionEn:
      'The Diplomas de Español como Lengua Extranjera (DELE), awarded on behalf of Spain’s Ministry of Education and administered worldwide by the Instituto Cervantes, certify Spanish language competence from CEFR A1 through C2 on fixed international sitting dates. Unlike adaptive multilevel tests, candidates choose a single CEFR diploma level in advance (most Spanish-taught bachelor’s or master’s programmes ask for B1, B2 or C1 depending on faculty) and receive an APTO/NO APTO qualification with permanent, indefinite validity.',
    collegesAccepting: ['universidad-complutense'],
    sources: [
      { label: 'Instituto Cervantes — DELE Examination Calendar & Sessions (2026–2027)', url: 'https://cervantes.org/es/examenes/dele' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'siele',
    slug: 'siele',
    shortName: 'SIELE',
    fullName: 'Servicio Internacional de Evaluación de la Lengua Española',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Instituto Cervantes, UNAM, Universidad de Salamanca & Universidad de Buenos Aires',
    frequency: 'Year-round flexible computer-delivered appointments at authorised SIELE exam centres worldwide',
    mode: 'online',
    duration:
      'Up to 3 hours for full SIELE Global: Reading Comprehension (60 min), Listening Comprehension (55 min), Written Expression & Interaction (50 min), and Spoken Expression & Interaction (15 min), plus five independent modular combinations',
    totalMarks:
      '0–1000 digital multilevel score for SIELE Global (up to 250 points per skill), mapped across CEFR levels A1 to C1 (not pass/fail)',
    eligibility:
      'University applicants, current students and professionals needing rapid, flexible computer-based Spanish certification across international varieties of Spanish.',
    websiteUrl: 'https://siele.org/en/examen',
    costUsd: 'Fees vary by country and modality (SIELE Global vs 5 independent modalities); confirm at booking on siele.org',
    descriptionEn:
      'SIELE (Servicio Internacional de Evaluación de la Lengua Española) is a flexible, computer-administered digital Spanish proficiency exam backed by the Instituto Cervantes, UNAM, Universidad de Salamanca and Universidad de Buenos Aires. Rather than testing a single pre-selected CEFR level on fixed annual dates, SIELE Global evaluates reading, listening, writing and speaking on a unified 0–1000 multilevel scale mapped from A1 to C1 (while five independent modalities certify targeted skill combinations), returning official digital results in roughly three weeks and remaining valid for five years from the test date.',
    collegesAccepting: [],
    sources: [
      { label: 'SIELE — Official Exam Modalities, Skill Timings & Five-Year Validity', url: 'https://siele.org/en/examen' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'isat',
    slug: 'isat',
    shortName: 'ISAT',
    fullName: 'International Student Admissions Test (ACER)',
    region: 'australia-nz',
    regions: ['australia-nz', 'uk-ireland', 'europe'],
    domain: 'medicine',
    conductingBody: 'Australian Council for Educational Research (ACER)',
    frequency:
      'Four online test windows per year (January, April–May, July–August, and October–November in 2027, with the final two days of each window reserved for resits)',
    mode: 'online',
    duration: '3 hours (180 minutes), computer-based via remote proctoring (ProctorU)',
    totalMarks:
      '100 multiple-choice questions assessing Critical Reasoning (humanities/social sciences stimuli) and Quantitative Reasoning (mathematics/sciences stimuli); results reported as scale scores and percentile ranks',
    eligibility:
      'International applicants applying to undergraduate or graduate-entry medicine, dentistry, veterinary medicine, occupational therapy, or speech and language therapy courses at participating universities; test takers may re-sit only after 12 months.',
    websiteUrl: 'https://isat.acer.org/',
    costUsd: 'A$440 registration fee payable online to ACER',
    descriptionEn:
      'The International Student Admissions Test (ISAT) is a three-hour, 100-question online multiple-choice admissions test developed by the Australian Council for Educational Research (ACER) for international applicants targeting medicine, dentistry, veterinary medicine, and allied health degrees in Australia (such as UNSW Sydney, Monash University, UWA, and University of Tasmania) as well as selected programmes in Ireland and continental Europe. ISAT measures critical reasoning and quantitative reasoning rather than curriculum-specific science recall, and results remain current for two years with a mandatory 12-month wait between sittings.',
    collegesAccepting: [
      'unsw',
      'university-of-western-australia',
      'western-sydney-university',
      'university-of-limerick',
    ],
    sources: [
      { label: 'ACER — International Student Admissions Test (ISAT) Overview, Windows & Fees', url: 'https://isat.acer.org/' },
      { label: 'ACER — ISAT Results & Two-Year Currency Rule', url: 'https://isat.acer.org/results' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'stat',
    slug: 'stat',
    shortName: 'STAT',
    fullName: 'Skills for Tertiary Admissions Test (ACER)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody: 'Australian Council for Educational Research (ACER)',
    frequency: 'Multiple online test windows throughout the year aligned with Australian TAC offer rounds (administered through TISC in metropolitan Perth)',
    mode: 'online',
    duration: 'STAT Multiple Choice: 120 minutes; STAT Written English: 60 minutes (2 short essays) — sat together or separately per course rules',
    totalMarks:
      '100–200 scale score with a mean of 150 (Multiple Choice Overall = average of Verbal Reasoning and Quantitative Reasoning; Written English reported separately; no pass/fail cutoff)',
    eligibility:
      'Non-school-leaver, mature-age, alternative-pathway, or prerequisite-gap domestic and eligible applicants applying to participating Australian universities.',
    websiteUrl: 'https://stat.acer.org/au',
    costUsd: 'A$250 (STAT Multiple Choice) and A$230 (STAT Written English); A$65 late fee where applicable',
    descriptionEn:
      'The Skills for Tertiary Admissions Test (STAT — formerly the Special Tertiary Admissions Test), developed by ACER, evaluates general verbal and quantitative aptitude for applicants entering Australian universities outside standard Year 12 ATAR pathways. Candidates sit the 120-minute STAT Multiple Choice test, the 60-minute STAT Written English essay test, or both depending on state Tertiary Admissions Centre (UAC, VTAC, QTAC, SATAC, TISC) and university requirements, receiving a 100–200 scale score valid for up to three years.',
    collegesAccepting: ['u-sydney', 'anu', 'university-of-queensland', 'university-of-adelaide', 'flinders-university', 'murdoch-university'],
    sources: [
      { label: 'ACER — Skills for Tertiary Admissions Test (STAT Australia)', url: 'https://stat.acer.org/au' },
      { label: 'ACER — STAT Scoring (100–200 Scale) & Three-Year Currency', url: 'https://stat.acer.org/au/results' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'lantite',
    slug: 'lantite',
    shortName: 'LANTITE',
    fullName: 'Literacy and Numeracy Test for Initial Teacher Education (ACER)',
    region: 'australia-nz',
    domain: 'general',
    conductingBody: 'Australian Council for Educational Research (ACER)',
    frequency: 'Four scheduled test windows per year across test centres and remote proctoring',
    mode: 'online',
    duration: '120 minutes for Literacy (65 questions) + 120 minutes for Numeracy (65 questions: 52 calculator-permitted, 13 non-calculator)',
    totalMarks:
      'Standard-referenced Pass / Not Met report per component, benchmarked to the top 30% of the Australian adult population (no negative marking)',
    eligibility:
      'Students enrolled in, or prospective applicants preparing to enter, an accredited Australian undergraduate or postgraduate Initial Teacher Education (ITE) degree; unlimited re-sit attempts apply from 2025.',
    websiteUrl: 'https://teacheredtest.acer.edu.au/',
    costUsd: 'A$196 GST-inclusive for both components in 2026 (A$98 for a single component)',
    descriptionEn:
      'The Literacy and Numeracy Test for Initial Teacher Education Students (LANTITE), administered by ACER, is the mandatory national graduation and teacher-registration benchmark across accredited Australian BEd and Master of Teaching programmes. Comprising a 65-question Literacy test (120 minutes) and a two-part 65-question Numeracy test (120 minutes), LANTITE verifies personal literacy and numeracy equivalent to the top 30% of Australian adults; passed component results are transferable between universities and never expire.',
    collegesAccepting: ['u-melbourne', 'u-sydney', 'university-of-queensland', 'deakin-university', 'university-of-canberra', 'western-sydney-university'],
    sources: [
      { label: 'ACER — LANTITE Test Structure & Timing', url: 'https://teacheredtest.acer.edu.au/about' },
      { label: 'ACER — LANTITE 2026 Registration Fees', url: 'https://teacheredtest.acer.edu.au/register/payment' },
      { label: 'ACER — LANTITE After-the-Test FAQ (Non-Expiring Transferable Results)', url: 'https://teacheredtest.acer.edu.au/faq/after-the-test' },
      { label: 'ACER — LANTITE Re-sit Policy (No Attempt Cap from 2025)', url: 'https://teacheredtest.acer.edu.au/results/re-sit' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'amc-mcq',
    slug: 'amc-mcq',
    shortName: 'AMC CAT MCQ',
    fullName: 'Australian Medical Council CAT Multiple Choice Question Examination',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australian Medical Council (AMC)',
    frequency: 'Scheduled examination events throughout the year at Pearson VUE test centres in Australia and worldwide (12-month scheduling authorisation)',
    mode: 'online',
    duration: '3.5 hours (210 minutes) in a single computer-adaptive session',
    totalMarks:
      '150 scored single-best-answer multiple-choice items (five options each) covering the disease process, clinical examination, diagnosis, investigation, therapy, management, and Indigenous health',
    eligibility:
      'International Medical Graduates (IMGs) holding an eligible primary medical qualification verified via an AMC portfolio and EPIC primary source verification under the Standard Pathway.',
    websiteUrl: 'https://www.amc.org.au/pathways/standard-pathway/amc-assessments/mcq-examination/',
    costUsd: 'A$2,920 CAT MCQ examination authorisation fee (plus AMC portfolio/EPIC fees)',
    descriptionEn:
      'The Australian Medical Council (AMC) Computer Adaptive Test (CAT) Multiple Choice Question (MCQ) Examination is the primary medical-knowledge gateway for International Medical Graduates (IMGs) pursuing medical registration in Australia via the Standard Pathway. Delivered in a single 3.5-hour session of 150 items at Pearson VUE centres worldwide, passing the AMC CAT MCQ qualifies doctors to progress to either the AMC Clinical Examination or an accredited Workplace Based Assessment (WBA) programme toward the AMC Certificate.',
    collegesAccepting: [],
    sources: [
      { label: 'AMC — CAT MCQ Examination Format, Content & Procedures', url: 'https://www.amc.org.au/pathways/standard-pathway/amc-assessments/mcq-examination/' },
      { label: 'AMC — Standard Pathway Fees and Charges (A$2,920 CAT MCQ)', url: 'https://www.amc.org.au/pathways/fees-and-charges/' },
      { label: 'AMC — Standard Pathway & Workplace Based Assessment FAQs', url: 'https://www.amc.org.au/pathways/faqs/' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'tocfl',
    slug: 'tocfl',
    shortName: 'TOCFL',
    fullName: 'Test of Chinese as a Foreign Language (SC-TOP, Taiwan)',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'Steering Committee for the Test Of Proficiency-Huayu (SC-TOP), Ministry of Education, Taiwan',
    frequency: 'Multiple scheduled formal and pilot test sessions per year in Taiwan and at overseas venues worldwide',
    mode: 'both',
    duration:
      'Core Listening & Reading test (~120 minutes total, or Computerized Adaptive Test ~60–90 minutes), plus optional standalone Speaking and Writing tests',
    totalMarks:
      'Novice Band + Band A (Levels 1–2), Band B (Levels 3–4), and Band C (Levels 5–6) aligned with CEFR A1–C2 in Traditional Chinese characters',
    eligibility:
      'Non-native speakers of Chinese applying to universities, government scholarships (MOE Taiwan Scholarship / TaiwanICDF), or employment in Taiwan.',
    websiteUrl: 'https://tocfl.edu.tw/tocfl/index.php/home/index',
    costUsd: 'Fees vary by band/skill paper and test region (Taiwan vs overseas test centres); confirm on tocfl.edu.tw',
    descriptionEn:
      'The Test of Chinese as a Foreign Language (TOCFL), administered in Traditional Chinese characters by SC-TOP under Taiwan’s Ministry of Education, is the standard Mandarin proficiency credential for Chinese-taught university degrees and MOE scholarships in Taiwan. Organised into a Novice tier plus Bands A, B, and C (Levels 1–6 mapped to CEFR A1–C2), TOCFL awards core band placement through its Listening and Reading test while offering standalone Speaking, Writing, and Computerized Adaptive Test (CAT) options.',
    collegesAccepting: [
      'ntu-tw',
      'national-tsing-hua-university',
      'national-yang-ming-chiao-tung-university',
      'national-cheng-kung-university',
      'national-taipei-university-of-technology',
    ],
    sources: [
      { label: 'SC-TOP — Official TOCFL Portal & 2027 Test Schedule', url: 'https://tocfl.edu.tw/tocfl/index.php/home/index' },
      { label: 'SC-TOP — TOCFL Practice Tests & Band Structure', url: 'https://tocfl.edu.tw/tocfl/index.php/exam/test/1' },
      { label: 'SC-TOP — TOCFL Transcript & Certificate Re-issuance Rules', url: 'https://tocfl.edu.tw/tocfl/index.php/apply/certificate' },
    ],
    lastVerified: '2026-12-01',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'muet',
    slug: 'muet',
    shortName: 'MUET',
    fullName: 'Malaysian University English Test (MPM)',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'Malaysian Examinations Council / Majlis Peperiksaan Malaysia (MPM)',
    frequency: 'Three scheduled standard sessions per year plus MUET on Demand (MoD) computer-based sittings',
    mode: 'both',
    duration:
      '230 minutes across 4 compulsory papers: Paper 1 Listening (800/1, 50 min), Paper 2 Speaking (800/2, 30 min), Paper 3 Reading (800/3, 75 min), and Paper 4 Writing (800/4, 75 min)',
    totalMarks:
      'CEFR-aligned proficiency scale from Band 1.0 up to Band 5+ across aggregated Listening, Speaking, Reading, and Writing scores',
    eligibility:
      'No formal academic precondition is imposed by MPM; compulsory for STPM, matriculation, diploma, and pre-university candidates entering bachelor’s degrees at Malaysian public universities (subject to university senate rules).',
    websiteUrl: 'https://portal.mpm.edu.my/en/muet/muet-components',
    costUsd: 'RM150 for Malaysian citizens; RM350 for non-citizens (per MPM standard session schedule)',
    descriptionEn:
      'The Malaysian University English Test (MUET), developed and administered by the Malaysian Examinations Council (MPM), is the national CEFR-aligned English proficiency benchmark required for bachelor’s degree admission across Malaysian public universities (IPTA) and accepted by selected institutions in Malaysia and Singapore. Assessing Listening (50 min), Speaking (30 min), Reading (75 min), and Writing (75 min) from Band 1.0 to Band 5+, MUET results issued from 2009 onward remain valid for five years from the date of result issue.',
    collegesAccepting: [
      'um-malaya',
      'universiti-putra-malaysia',
      'universiti-kebangsaan-malaysia',
      'universiti-sains-malaysia',
    ],
    sources: [
      { label: 'MPM — MUET Components & Paper Durations (800/1–800/4)', url: 'https://portal.mpm.edu.my/en/muet/muet-components' },
      { label: 'MPM — MUET Entry Requirements & Five-Year Validity Period', url: 'https://portal.mpm.edu.my/en/muet/entry-requirements-and-validity-period' },
      { label: 'MPM — Official MUET Registration Fees (RM150 / RM350)', url: 'https://portal.mpm.edu.my/en/muet/fees' },
      { label: 'MyGovernment Malaysia — MUET Overview & Band Scale (Band 1.0 to 5+)', url: 'https://www.malaysia.gov.my/en/personas/pelajar-ipt/menyambung-pengajian-ijazah-sarjana-muda/malaysian-university-english-test-muet' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'singapore-a-level',
    slug: 'singapore-a-level',
    shortName: 'Singapore GCE A-Level',
    fullName: 'Singapore-Cambridge General Certificate of Education Advanced Level (SEAB)',
    region: 'east-southeast-asia',
    regions: ['east-southeast-asia', 'uk-ireland', 'australia-nz', 'usa'],
    domain: 'undergraduate-admission',
    conductingBody: 'Singapore Examinations and Assessment Board (SEAB), Ministry of Education (MOE) Singapore & Cambridge International',
    frequency: 'Annual national examination cycle in Singapore (oral, practical, and October–November written papers)',
    mode: 'both',
    duration: 'Multi-paper national senior secondary examination across H1, H2, and optional H3 subjects plus General Paper and Project Work',
    totalMarks:
      'Grades A, B, C, D, E (plus S/U) for H1 and H2 subjects; Distinction, Merit, or Pass for H3 university-level extension subjects (ranked via Singapore University Admission Score)',
    eligibility:
      'Junior college / Millennia Institute school candidates and eligible private candidates in Singapore meeting SEAB age and registration rules.',
    websiteUrl: 'https://www.seab.gov.sg/gce-a-level/about-gce-a-level/',
    costUsd: 'Fees vary by residency status, school vs private candidacy, and subject count; confirm in SEAB’s annual Registration Information booklet',
    descriptionEn:
      'Introduced in 1975 and delinked from the UK GCE A-Level since 2002 under Singapore’s Ministry of Education (MOE) and the Singapore Examinations and Assessment Board (SEAB) in collaboration with Cambridge, the Singapore-Cambridge GCE A-Level is Singapore’s standard pre-university national examination. Structured across H1, H2, and advanced H3 syllabuses, it anchors domestic admission to NUS, NTU, SMU, SUTD, SIT, and SUSS while serving as an internationally recognised direct-entry qualification across the UK, Australia, and the United States.',
    collegesAccepting: [
      'nus',
      'ntu-sg',
      'smu',
      'singapore-university-of-technology-and-design',
    ],
    sources: [
      { label: 'SEAB — About Singapore-Cambridge GCE Advanced Level', url: 'https://www.seab.gov.sg/gce-a-level/about-gce-a-level/' },
      { label: 'SEAB — GCE A-Level for School Candidates (2026–2027 Syllabuses & Calendar)', url: 'https://www.seab.gov.sg/gce-a-level/school-candidates/' },
      { label: 'Singapore MOE — Post-Secondary Admissions Exercises', url: 'https://www.moe.gov.sg/post-secondary/admissions' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'pet-israel',
    slug: 'pet-israel',
    shortName: 'PET (Israel)',
    fullName: 'Psychometric Entrance Test (NITE, Israel)',
    region: 'middle-east',
    domain: 'undergraduate-admission',
    conductingBody: 'National Institute for Testing & Evaluation (NITE)',
    frequency:
      'Four scheduled sittings per year (December, April, July, and September; Combined/English, Russian, and French versions offered in April and July)',
    mode: 'both',
    duration:
      'Two-domain format from December 2026 onward: Writing Task (30 min in Hebrew; 35 min in other languages) + 5 multiple-choice sections of 20 minutes each across Verbal Reasoning and Quantitative Reasoning (~130–135 minutes)',
    totalMarks:
      '200–800 general composite scale (with Verbal Reasoning and Quantitative Reasoning domain scores reported on a 50–150 scale)',
    eligibility:
      'Undergraduate applicants to Israeli universities and academic colleges (international tracks often allow SAT or ACT alternatives; check faculty rules).',
    websiteUrl: 'https://www.nite.org.il/two-domain-psychometric-entrance-test/?lang=en',
    costUsd: 'ILS 495 regular registration fee (ILS 745 late registration; confirm current schedule on nite.org.il)',
    descriptionEn:
      'Administered by the National Institute for Testing & Evaluation (NITE), the Psychometric Entrance Test (PET) is Israel’s standardised university admissions examination, combined alongside secondary matriculation (Bagrut) to calculate faculty admission scores at institutions such as Technion and Tel Aviv University. Transitioning from December 2026 onward to NITE’s Two-Domain Psychometric Entrance Test across Verbal Reasoning (including a timed essay) and Quantitative Reasoning (with English placement handled separately via AMIRNET), PET reports a 200–800 composite score and offers Combined/English, Arabic, Russian, and French sittings alongside Hebrew.',
    collegesAccepting: ['technion', 'tel-aviv-university'],
    sources: [
      { label: 'NITE — The Two-Domain Psychometric Entrance Test (Dec 2026 Onward, Schedule & ILS 495 Fee)', url: 'https://www.nite.org.il/two-domain-psychometric-entrance-test/?lang=en' },
      { label: 'NITE — Two-Domain Psychometric Test Format & Section Timings', url: 'https://www.nite.org.il/two-domain-psychometric-entrance-test/format/?lang=en' },
      { label: 'NITE — PET Score Calculation (50–150 Domain & 200–800 General Scale)', url: 'https://www.nite.org.il/psychometric-entrance-test/scores/calculation/?lang=en' },
      { label: 'NITE — Reporting PET Scores to Academic Institutions', url: 'https://www.nite.org.il/psychometric-entrance-test/scores/reporting-to-institutions/?lang=en' },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'unt-kazakhstan',
    slug: 'unt-kazakhstan',
    shortName: 'UNT (ЕНТ)',
    fullName: 'Unified National Testing / Единое национальное тестирование (Kazakhstan)',
    region: 'russia',
    domain: 'undergraduate-admission',
    conductingBody: 'National Testing Center (NTC), Ministry of Science and Higher Education of the Republic of Kazakhstan',
    frequency: 'Four official sittings per year (January, March, main May–July state-grant window, and August)',
    mode: 'online',
    duration: 'Computer-delivered sitting at regional NTC testing centres across 5 subjects (full-term undergraduate entry) or 2 subjects (abbreviated vocational-to-degree entry)',
    totalMarks:
      'Subject-composite score across 3 compulsory subjects (History of Kazakhstan, Reading Literacy, Mathematical Literacy) and 2 profile subjects matched to the chosen degree group (international SAT/ACT/IB/A-Level/IELTS/TOEFL conversion rules also published by NTC)',
    eligibility:
      'Secondary-school graduates and college diploma holders applying for state educational grants or fee-paying undergraduate admission at universities in Kazakhstan (foreign citizens typically enter via university interview instead).',
    websiteUrl: 'https://testcenter.kz/?page_id=14510&lang=en',
    costUsd: 'Registration fees are set in Kazakhstani tenge (KZT) via app.testcenter.kz; confirm current session fee on testcenter.kz',
    descriptionEn:
      'Introduced in 2004 and administered four times annually by Kazakhstan’s National Testing Center (NTC), Unified National Testing (UNT / ЕНТ) is the primary computer-based entrance and state-scholarship allocation exam for bachelor’s degree admission across Kazakhstani universities such as Al-Farabi KazNU. Full-term school-leavers sit five subjects — three compulsory literacy/history blocks plus two profile subjects aligned to their degree group — and receive a QR-verified UNT certificate valid until 31 December of the calendar year in which the test was taken.',
    collegesAccepting: [
      'kaznu',
      'kazakh-national-medical-university',
      'almaty-management-university',
      'astana-medical-university',
      'semey-medical-university',
      'sdu-university',
      'eurasian-national-university',
    ],
    sources: [
      { label: 'National Testing Center (NTC) Kazakhstan — Unified National Testing (UNT / ЕНТ) Overview & Validity', url: 'https://testcenter.kz/?page_id=14510&lang=en' },
      { label: 'Ministry of Science and Higher Education of the Republic of Kazakhstan', url: 'https://www.gov.kz/org/sci?lang=en' },
    ],
    lastVerified: '2026-12-01',
    contentUpdated: '2026-12-06',
  },
  // ── Wave 3C standalone entrance, language & licensure exams — verified 2 Dec 2026 ──
  {
    id: 'ini-cet',
    slug: 'ini-cet',
    shortName: 'INI-CET',
    fullName: 'Institutes of National Importance Combined Entrance Test (AIIMS)',
    region: 'india',
    domain: 'medicine',
    conductingBody: 'All India Institute of Medical Sciences (AIIMS), New Delhi',
    frequency: 'Twice a year (January and July admission sessions; November and May sittings)',
    mode: 'online',
    duration: '3 hours (180 minutes across 4 sequentially timed parts of 45 minutes and 50 questions each)',
    totalMarks:
      '200 objective questions (+1 for correct, -1/3 for incorrect); ranked by percentile score (50th percentile UR/EWS/OCI/Foreign; 45th percentile OBC/SC/ST/PwBD)',
    eligibility:
      'MBBS degree (for MD/MS/DM-6 yrs/MCh-6 yrs/MD Hospital Administration) or BDS degree (for MDS) recognised by NMC/DCI with 12 months compulsory rotating internship completed by the session cut-off (31 January 2027 for January 2027 session) and at least 55% aggregate marks (50% for SC/ST).',
    websiteUrl: 'https://www.aiimsexams.ac.in/about',
    costUsd:
      '₹4,000 for General/OBC (NCL)/Foreign National/OCI/Sponsored; ₹3,200 for SC/ST/EWS (January 2027 session; PwBD exempt from exam fee)',
    descriptionEn:
      'Administered twice yearly by AIIMS New Delhi, the Institutes of National Importance Combined Entrance Test (INI-CET) is the national computer-based postgraduate medical and dental entrance exam for MD, MS, 6-year DM/MCh, and MDS seats across all AIIMS campuses, JIPMER Puducherry, PGIMER Chandigarh, NIMHANS Bengaluru, and SCTIMST Trivandrum. The 180-minute test delivers 200 objective items across four locked 45-minute blocks of 50 questions (+1 correct, −1/3 incorrect), allocating seats through centralised online rounds for that specific session.',
    collegesAccepting: [
      'aiims-delhi',
      'aiims-jodhpur',
      'aiims-bhubaneswar',
      'aiims-rishikesh',
      'jipmer-puducherry',
      'nimhans-bengaluru',
      'aiims-mangalagiri',
      'aiims-raipur',
      'aiims-nagpur',
      'aiims-bibinagar',
      'aiims-bathinda',
    ],
    sources: [
      { label: 'AIIMS New Delhi — INI-CET January 2027 Session Prospectus Part-A (Eligibility, ₹4,000/₹3,200 Fee & 200-Item Scheme)', url: 'https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2026/10/INICET-PROSPECTUS-Part-A.pdf' },
      { label: 'AIIMS Examinations Section — Official Portal Overview', url: 'https://www.aiimsexams.ac.in/about' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'iiser-iat',
    slug: 'iiser-iat',
    shortName: 'IISER IAT',
    fullName: 'IISER Aptitude Test',
    region: 'india',
    domain: 'science',
    conductingBody: 'Indian Institutes of Science Education and Research (Joint Admissions Committee)',
    frequency: 'Once a year (June computer-based sitting)',
    mode: 'online',
    duration: '3 hours (180 minutes)',
    totalMarks:
      '240 marks across 60 multiple-choice questions — 15 each in Biology, Chemistry, Mathematics, and Physics (+4 for correct, -1 for incorrect)',
    eligibility:
      'Indian nationals, OCI/PIO, or Foreign Nationals who passed Class XII (or equivalent) in 2024 or 2025 or appear in 2026 with at least three subjects among Biology, Chemistry, Mathematics, and Physics and at least 60% aggregate marks (55% for SC/ST/PwD); Mathematics in Class XII is mandatory for BS/B.Tech. and Computational & Data Sciences programmes.',
    websiteUrl: 'https://www.iiseradmission.in/pages/admission/iat.html',
    costUsd:
      '₹2,000 for General/EWS/OBC/OBC-NCL; ₹1,000 for SC/ST/PwD/Kashmiri Migrants; ₹12,000 for Foreign Nationals (IAT 2026)',
    descriptionEn:
      'The IISER Aptitude Test (IAT), conducted annually as a 180-minute computer-based examination by the IISER Joint Admissions Committee, is the sole entrance channel for 5-year BS-MS dual degrees and 4-year BS and B.Tech. programmes across the seven Indian Institutes of Science Education and Research (Berhampur, Bhopal, Kolkata, Mohali, Pune, Thiruvananthapuram, and Tirupati). Candidates answer 60 multiple-choice questions — 15 each in Biology, Chemistry, Mathematics, and Physics — scored out of 240 marks (+4 correct, −1 incorrect) for centralised online counselling.',
    collegesAccepting: [
      'iiser-pune',
      'iiser-kolkata',
      'iiser-mohali',
      'iiser-bhopal',
      'iiser-thiruvananthapuram',
      'iiser-tirupati',
      'iiser-berhampur',
    ],
    sources: [
      { label: 'IISER Admissions 2026 — IAT Exam Pattern & Marking Scheme (60 Questions / 240 Marks)', url: 'https://www.iiseradmission.in/pages/admission/iat.html' },
      { label: 'IISER Admissions 2026 — Eligibility Criteria', url: 'https://www.iiseradmission.in/pages/admission/eligibility.html' },
      { label: 'IISER Admissions 2026 — Application & Seat Acceptance Fees', url: 'https://www.iiseradmission.in/pages/admission/fees.html' },
      { label: 'IISER Admissions 2026 — Online Counselling & Admission Process', url: 'https://www.iiseradmission.in/pages/admission/admission.html' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'nimcet',
    slug: 'nimcet',
    shortName: 'NIMCET',
    fullName: 'NIT MCA Common Entrance Test',
    region: 'india',
    domain: 'graduate-admission',
    conductingBody: 'Participating National Institutes of Technology (NIMCET-2026 coordinated by NIT Tiruchirappalli)',
    frequency: 'Once a year (June computer-based sitting)',
    mode: 'online',
    duration: '2 hours (120 minutes across three fixed-time parts: Part I 70 min, Part II 30 min, Part III 20 min)',
    totalMarks:
      '1,000 marks across 120 MCQs: Mathematics (50 Qs × 12 = 600), Analytical Ability & Logical Reasoning (40 Qs × 6 = 240), Computer Awareness (20 Qs × 6 = 120), General English (10 Qs × 4 = 40), with 25% negative marking',
    eligibility:
      'Indian nationals with at least 60% marks or 6.5/10 CGPA (55% or 6.0 CGPA for SC/ST/PwD) in a minimum 3-year undergraduate degree with Mathematics or Statistics as a subject, or in B.E./B.Tech. from a recognised institution (final-year students eligible).',
    websiteUrl: 'https://nimcet.admissions.nic.in/information-brochure/',
    costUsd:
      '₹2,500 for OPEN/OPEN-EWS/OBC; ₹1,250 for SC/ST/PwD (NIMCET-2026 non-refundable processing fee)',
    descriptionEn:
      'Coordinated rotationally by the National Institutes of Technology (NIT Tiruchirappalli for 2026), the NIT MCA Common Entrance Test (NIMCET) is the centralised national computer-based entrance exam for Master of Computer Applications (MCA) admission across 11 participating NITs and 2 IIITs (IIIT Bhopal and IIIT Vadodara). The 120-minute paper tests 120 multiple-choice questions across three separately timed sections — Mathematics (70 min), Analytical Ability & Logical Reasoning (30 min), and Computer Awareness with General English (20 min) — weighted out of 1,000 marks with 25% negative marking.',
    collegesAccepting: [
      'nit-trichy',
      'mnnit-allahabad',
      'nit-kurukshetra',
      'manit-bhopal',
      'nit-raipur',
      'nit-patna',
      'nit-delhi',
      'nit-agartala',
      'nit-meghalaya',
    ],
    sources: [
      { label: 'NIT Tiruchirappalli — NIMCET-2026 Information Brochure (§2 Eligibility, §5 Fee & §11 Test Pattern)', url: 'https://cdnbbsr.s3waas.gov.in/s33e6260b81898beacda3d16db379ed329/uploads/2026/02/202602271304076377.pdf' },
      { label: 'NIMCET Official Portal — Information Brochure & Participating Institutes', url: 'https://nimcet.admissions.nic.in/information-brochure/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'cmat',
    slug: 'cmat',
    shortName: 'CMAT',
    fullName: 'Common Management Admission Test',
    region: 'india',
    domain: 'management',
    conductingBody: 'National Testing Agency (NTA)',
    frequency: 'Once a year (February computer-based sitting for CMAT-2027)',
    mode: 'online',
    duration: '3 hours (180 minutes)',
    totalMarks:
      '400 marks across 100 MCQs — 20 questions (80 marks) each in Quantitative Techniques & Data Interpretation, Logical Reasoning, Language Comprehension, General Awareness, and Innovation & Entrepreneurship (+4 correct, -1 incorrect)',
    eligibility:
      'Indian citizens holding a recognised Bachelor’s degree in any discipline (or final-year undergraduate students whose results are declared before 2027–28 admissions begin); no upper or lower age limit.',
    websiteUrl: 'https://cmat.nta.nic.in/about-cmat/',
    costUsd:
      '₹2,500 for General (UR) Male; ₹1,250 for General Female, Gen-EWS, OBC-NCL, SC, ST, PwD/PwBD, and Third Gender (CMAT-2027)',
    descriptionEn:
      'Conducted annually in English by the National Testing Agency (NTA), the Common Management Admission Test (CMAT) is a national-level computer-based entrance examination accepted by AICTE-approved institutions and university management departments across India for MBA and PGDM admissions. Over 180 minutes, candidates attempt 100 multiple-choice questions evenly split across Quantitative Techniques and Data Interpretation, Logical Reasoning, Language Comprehension, General Awareness, and Innovation and Entrepreneurship, scored out of 400 marks (+4 correct, −1 incorrect).',
    collegesAccepting: [
      'christ-university-bengaluru',
      'tezpur-university',
      'nit-kurukshetra',
    ],
    sources: [
      { label: 'NTA — CMAT-2027 Information Bulletin (Dates, ₹2,500/₹1,250 Fee, 100-MCQ Pattern & Eligibility)', url: 'https://cdnbbsr.s3waas.gov.in/s3a381c2c35c9157f6b67fd07d5a200ae1/uploads/2026/11/202611251159357847.pdf' },
      { label: 'NTA — About Common Management Admission Test (CMAT)', url: 'https://cmat.nta.nic.in/about-cmat/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'ncet',
    slug: 'ncet',
    shortName: 'NCET',
    fullName: 'National Common Entrance Test (4-Year ITEP)',
    region: 'india',
    domain: 'undergraduate-admission',
    conductingBody: 'National Testing Agency (NTA) on behalf of the National Council for Teacher Education (NCTE)',
    frequency: 'Once a year (April computer-based sitting)',
    mode: 'online',
    duration: '3 hours (180 minutes)',
    totalMarks:
      '640 marks across 160 attempted MCQs (out of 181 offered across 2 Languages, 3 Domain-Specific Subjects, General Test, and Teaching Aptitude; +4 correct, -1 incorrect)',
    eligibility:
      'Candidates who have passed or are appearing in Class 12 / equivalent examination from a recognised Central or State Board; NTA imposes no age limit, subject to admitting university/institution criteria.',
    websiteUrl: 'https://exams.nta.nic.in/about-department/ncet-introduction/',
    costUsd:
      '₹1,200 for General (UR); ₹1,000 for OBC-NCL/EWS; ₹650 for SC/ST/PwD/PwBD/Third Gender (NCET 2026)',
    descriptionEn:
      'Administered by the National Testing Agency (NTA) on behalf of the National Council for Teacher Education (NCTE), the National Common Entrance Test (NCET) is the mandatory national computer-based entrance examination for the 4-Year Integrated Teacher Education Programme (ITEP — B.A. B.Ed., B.Sc. B.Ed., and B.Com. B.Ed.) at participating IITs, NITs, Regional Institutes of Education (RIEs), Central and State Universities, and Government Colleges. Delivered in 13 languages over 180 minutes, NCET requires attempting 160 of 181 questions across two Languages, three Domain Subjects, a General Test, and Teaching Aptitude for 640 total marks.',
    collegesAccepting: [
      'university-of-delhi',
      'jamia-millia-islamia',
      'panjab-university',
      'tezpur-university',
      'university-of-kashmir',
      'rajiv-gandhi-university',
      'mizoram-university',
      'nagaland-university',
    ],
    sources: [
      { label: 'NTA — NCET 2026 Information Bulletin (§2 Pattern, §3 Eligibility, ₹1,200/₹1,000/₹650 Fee & §12.1 Score Validity)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/02/202603061783155582.pdf' },
      { label: 'NTA — NCET 2026 Participating Central/State Universities, IITs, NITs & RIEs', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/03/202603101898228214.pdf' },
      { label: 'NTA — National Common Entrance Test (NCET) Introduction', url: 'https://exams.nta.nic.in/about-department/ncet-introduction/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'gat-b',
    slug: 'gat-b',
    shortName: 'GAT-B',
    fullName: 'Graduate Aptitude Test – Biotechnology',
    region: 'india',
    domain: 'science',
    conductingBody: 'National Testing Agency (NTA) on behalf of Regional Centre for Biotechnology (RCB), Department of Biotechnology (DBT)',
    frequency: 'Once a year (May computer-based sitting)',
    mode: 'online',
    duration: '3 hours (180 minutes)',
    totalMarks:
      '240 marks across 120 attempted MCQs (out of 160): Section A has 60 compulsory 10+2-level Physics/Chemistry/Maths/Biology MCQs (+1, -0.5 = 60 marks); Section B requires 60 of 100 graduate-level Biology/Biotechnology MCQs (+3, -1 = 180 marks)',
    eligibility:
      'Bonafide Indian nationals meeting the programme-specific bachelor’s degree eligibility criteria of participating DBT-supported universities/institutions (final-year result-awaited candidates eligible with institutional attestation).',
    websiteUrl: 'https://exams.nta.nic.in/about-department/gat-bet-introduction/',
    costUsd:
      '₹1,300 for General (UR)/OBC-NCL/EWS; ₹650 for SC/ST/PwD (GAT-B 2026; ₹2,600 / ₹1,300 if combined with BET)',
    descriptionEn:
      'Administered by the National Testing Agency (NTA) for the Regional Centre for Biotechnology (RCB) under the Department of Biotechnology (DBT), Government of India, the Graduate Aptitude Test – Biotechnology (GAT-B) ranks candidates for DBT-supported postgraduate degrees (M.Sc. Biotechnology and allied areas, M.Tech. Biotechnology, M.Sc. Agricultural Biotechnology, and M.V.Sc. Animal Biotechnology) carrying DBT studentships. Its 180-minute computer-based paper totals 240 marks across a 60-mark 10+2 science section and a 180-mark graduate-level life-sciences and biotechnology section.',
    collegesAccepting: [
      'university-of-delhi',
      'banaras-hindu-university',
      'university-of-hyderabad',
      'pondicherry-university',
      'tezpur-university',
      'university-of-kashmir',
    ],
    sources: [
      { label: 'NTA / RCB — GAT-B & BET 2026 Information Bulletin (§2.1.2 Validity, ₹1,300/₹650 Fee & §4.2–4.4 Pattern)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/03/20260319564085673.pdf' },
      { label: 'NTA — GAT-B / BET Portal Introduction', url: 'https://exams.nta.nic.in/about-department/gat-bet-introduction/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'icar-aieea-pg',
    slug: 'icar-aieea-pg',
    shortName: 'ICAR AIEEA (PG)',
    fullName: 'ICAR All India Entrance Examination for Admission (Postgraduate)',
    region: 'india',
    domain: 'graduate-admission',
    conductingBody: 'National Testing Agency (NTA) on behalf of the Indian Council of Agricultural Research (ICAR)',
    frequency: 'Once a year (July computer-based sitting)',
    mode: 'online',
    duration: '2 hours (120 minutes)',
    totalMarks:
      '480 marks across 120 discipline-specific multiple-choice questions (+4 for correct, -1 for incorrect)',
    eligibility:
      'Indian nationals with a 4/5/5.5/6-year bachelor’s degree (e.g., B.Sc. Ag., B.Tech., B.V.Sc. & AH; 3-year degrees accepted only for select IARI/IVRI/NDRI courses) and at least 6.60/10 OGPA or 60% marks for General/OBC-NCL/UPS/EWS (5.60/10 OGPA or 50% for SC/ST/PwBD/Third Gender); minimum age 19 years.',
    websiteUrl: 'https://exams.nta.nic.in/about-department/icar-introduction/',
    costUsd:
      '₹1,300 for General/Unreserved; ₹1,255 for OBC-NCL/UPS/EWS; ₹675 for SC/ST/PwBD/Third Gender (AIEEA PG 2026)',
    descriptionEn:
      'Conducted in English by the National Testing Agency (NTA) for the Indian Council of Agricultural Research (ICAR), ICAR AIEEA (PG) is the national computer-based entrance test for All India Quota master’s degree seats and ICAR-PG Scholarships / National Talent Scholarships (PG) across Agricultural Universities (State, Central, and ICAR-Deemed Universities) in Agriculture, Horticulture, Veterinary, Fisheries, Dairy, Forestry, Agricultural Engineering, and Community Science. Candidates sit a single 120-minute subject-group paper of 120 multiple-choice questions worth 480 marks (+4 correct, −1 incorrect).',
    collegesAccepting: [
      'banaras-hindu-university',
      'aligarh-muslim-university',
      'nagaland-university',
    ],
    sources: [
      { label: 'NTA / ICAR — AIEEA (PG)-2026 Information Bulletin (₹1,300/₹1,255/₹675 Fee, §2.3 120-MCQ Scheme & §3.1 Eligibility)', url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/05/202605091397132773.pdf' },
      { label: 'NTA — ICAR Examinations Introduction', url: 'https://exams.nta.nic.in/about-department/icar-introduction/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'mat',
    slug: 'mat',
    shortName: 'MAT',
    fullName: 'Management Aptitude Test (AIMA)',
    region: 'india',
    domain: 'management',
    conductingBody: 'All India Management Association (AIMA)',
    frequency: 'Four cycles a year (February, May, September, and December)',
    mode: 'both',
    duration: '2 hours (120 minutes)',
    totalMarks:
      'Composite Score on a 200–800 scale (plus 0–100 scaled scores and percentiles across 5 equal-weight 30-question sections = 150 MCQs; -0.25 negative marking)',
    eligibility:
      'Graduates in any discipline from a recognised university or equivalent degree, as well as final-year undergraduate students appearing provisionally (minimum graduation marks vary by participating B-school).',
    websiteUrl: 'https://aima.in/mat/faq/',
    costUsd:
      '₹2,300 for a single test mode (PBT or CBT); ₹4,000 for both PBT + CBT modes (2026 schedule on aima.in)',
    descriptionEn:
      'Administered since 1988 by the All India Management Association (AIMA) and recognised by the Ministry of Education as a national-level test, the Management Aptitude Test (MAT) is conducted four times annually (February, May, September, and December) in Paper-Based Test (PBT) and Computer-Based Test (CBT) modes for MBA and PGDM admission at 600+ participating B-schools across India. Candidates attempt 150 multiple-choice questions in 120 minutes across five 30-question sections — Language Comprehension, Intelligence & Critical Reasoning, Mathematical Skills, Data Analysis & Sufficiency, and Economic & Business Environment — reported on a 200–800 composite scale.',
    collegesAccepting: [
      'vit-vellore',
      'christ-university-bengaluru',
      'tezpur-university',
    ],
    sources: [
      { label: 'AIMA — MAT Frequently Asked Questions (Four Cycles, ₹2,300/₹4,000 Fees, Eligibility & One-Year Validity)', url: 'https://aima.in/mat/faq/' },
      { label: 'AIMA — MAT Score & Interpretation (0–100 Section Scales & 200–800 Composite Score)', url: 'https://aima.in/mat/mat-score-interpretation/' },
      { label: 'AIMA — MAT Official Registration Portal & 150-Question / 120-Minute Exam Structure', url: 'https://mat.aima.in/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'tancet',
    slug: 'tancet',
    shortName: 'TANCET',
    fullName: 'Tamil Nadu Common Entrance Test (Anna University)',
    region: 'india',
    domain: 'graduate-admission',
    conductingBody: 'Anna University, Chennai (authorised by the Government of Tamil Nadu)',
    frequency: 'Once a year (May pen-and-paper sitting)',
    mode: 'offline',
    duration: '2 hours (120 minutes) per paper (MCA morning shift; MBA afternoon shift)',
    totalMarks:
      '100 marks across 100 four-option MCQs (+1 for correct, -1/4 for wrong answer or multiple shading; final scorecard reports percentile score)',
    eligibility:
      'Recognised minimum 3-year Bachelor’s degree with at least 50% marks (45% for BC/BCM/MBC/SC/SCA/ST of Tamil Nadu); MCA additionally requires BCA/B.Sc. (IT/CS) or Mathematics at 10+2 or graduation level (final-year students and other-state candidates eligible).',
    websiteUrl: 'https://tancet.annauniv.edu/tancet/',
    costUsd:
      '₹1,000 per paper (MBA or MCA); ₹500 for SC/SCA/ST candidates belonging to Tamil Nadu (TANCET 2026)',
    descriptionEn:
      'Conducted annually on OMR sheets by Anna University, Chennai on behalf of the Government of Tamil Nadu, the Tamil Nadu Common Entrance Test (TANCET) is the state-level postgraduate entrance exam for MBA and MCA degree admissions across Anna University departments, regional campuses, Annamalai University, government and government-aided colleges, and participating self-financing colleges in Tamil Nadu (with M.E./M.Tech./M.Arch./M.Plan. covered alongside via CEETA-PG). Each 2-hour paper comprises 100 four-option multiple-choice questions (+1 correct, −1/4 incorrect), reported as a percentile score for single-window counselling.',
    collegesAccepting: [
      'anna-university-chennai',
    ],
    sources: [
      { label: 'Anna University — TANCET / CEETA-PG 2026 Information Brochure (Eligibility, ₹1,000/₹500 Fee & 100-MCQ Scheme)', url: 'https://tancet.annauniv.edu/tancet/Information%20Brochure%202026.pdf' },
      { label: 'Anna University — Official TANCET 2026 Portal', url: 'https://tancet.annauniv.edu/tancet/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'slat',
    slug: 'slat',
    shortName: 'SLAT',
    fullName: 'Symbiosis Law Admission Test',
    region: 'india',
    domain: 'law',
    conductingBody: 'Symbiosis International (Deemed University) (SIU)',
    frequency: 'Annual admission cycle with up to two CBT test dates in December (higher score counted)',
    mode: 'online',
    duration: '1 hour (60 minutes)',
    totalMarks:
      '60 marks across 60 compulsory MCQs — 12 questions (12 marks) each in Logical Reasoning, Legal Reasoning, Analytical Reasoning, Reading Comprehension, and General Knowledge (no negative marking)',
    eligibility:
      'Passed or appearing in Standard XII (10+2) or equivalent examination from any recognised board with a minimum of 45% marks or equivalent grade (40% for SC/ST).',
    websiteUrl: 'https://www.slat-test.org/structure.php',
    costUsd:
      '₹2,550 per test attempt plus ₹1,000 non-refundable programme registration fee per Symbiosis Law School programme applied for (SLAT 2027)',
    descriptionEn:
      'Administered by Symbiosis International (Deemed University) (SIU), the Symbiosis Law Admission Test (SLAT) is the mandatory 60-minute computer-based entrance test for five-year integrated undergraduate law degrees — B.A. LL.B. (Hons.), B.B.A. LL.B. (Hons.), B.Com. LL.B. (Hons.), B.A. LL.B., and B.B.A. LL.B. — across Symbiosis Law Schools in Pune, Noida, Hyderabad, and Nagpur. Candidates may sit one or both December test dates (with the higher raw score out of 60 across five 12-question sections used for percentile calculation and no negative marking) before Personal Interaction shortlisting.',
    collegesAccepting: [
      'symbiosis-international-pune',
    ],
    sources: [
      { label: 'SIU — SLAT 2027 Official Bulletin (Dates, ₹2,550 Test Fee, ₹1,000 Programme Fee & 2027–28 Validity)', url: 'https://www.slat-test.org/docs/SLAT%202027%20bulletin.pdf' },
      { label: 'SIU — SLAT 2027 Test Structure & Marking Scheme (60 Questions / 60 Minutes)', url: 'https://www.slat-test.org/structure.php' },
      { label: 'SIU — SLAT 2027 Programme Eligibility Criteria', url: 'https://www.slat-test.org/eligibility.php' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'cambridge-c1-advanced',
    slug: 'cambridge-c1-advanced',
    shortName: 'C1 Advanced',
    fullName: 'Cambridge English: C1 Advanced (CAE)',
    region: 'global',
    domain: 'language',
    conductingBody: 'Cambridge English (Cambridge University Press & Assessment)',
    frequency: 'Multiple digital and paper-based exam dates every month at authorised exam centres worldwide',
    mode: 'both',
    duration: 'About 4 hours across 4 papers: Reading & Use of English (90 min), Writing (90 min), Listening (~40 min), and Speaking (15 min per pair of candidates)',
    totalMarks:
      'Cambridge English Scale: 180–199 awards C1 Advanced (Grade C: 180–192; Grade B: 193–199), 200–210 awards Grade A (CEFR C2), and 160–179 certifies CEFR B2',
    eligibility:
      'Open to English learners worldwide targeting university admission or professional registration; a test-day photograph and valid government photo ID are required for adult C1 Advanced sittings.',
    websiteUrl: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/',
    descriptionEn:
      'Developed by Cambridge English (part of Cambridge University Press & Assessment), C1 Advanced — formerly Cambridge English: Advanced (CAE) — is an internationally recognised high-level English qualification accepted by thousands of universities, employers, and government bodies worldwide. Available in identical digital and paper-based formats across four papers — Reading and Use of English (90 min), Writing (90 min), Listening (~40 min), and paired face-to-face Speaking (15 min) — it reports results on the Cambridge English Scale (180–199 for CEFR C1; 200–210 Grade A certifying C2) and issues non-expiring certificates. Exam fees are set locally by each authorised Cambridge English exam centre and country; confirm current registration pricing via cambridgeenglish.org.',
    collegesAccepting: [
      'oxford',
      'cambridge',
      'imperial',
      'harvard',
      'stanford',
      'yale',
      'u-melbourne',
      'u-sydney',
      'eth-zurich',
      'tu-delft',
      'university-of-canterbury',
      'witt-western-institute-of-technology-at-taranaki',
      'endeavour-college-of-natural-health',
      'deakin-university',
      'university-of-bergen',
      'tampere-university',
      'wu-vienna',
      'corvinus-university-of-budapest',
      'medical-university-of-plovdiv',
      'wageningen-university',
      'copenhagen-business-school',
      'pompeu-fabra-university',
      'abo-akademi-university',
      'turku-university-of-applied-sciences',
      'graz-university-of-technology',
      'ritsumeikan-university',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'Cambridge English — C1 Advanced Overview', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/' },
      { label: 'Cambridge English — C1 Advanced Exam Format (4 Papers & Timings)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/format/' },
      { label: 'Cambridge English — Results, Scale Scores (180–210) & Non-Expiring Certificates', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/results/' },
      { label: 'Cambridge English — Accept and Verify Exams (Institutional Recognition)', url: 'https://www.cambridgeenglish.org/educators-organisations/accept-verify-exams/' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'oet',
    slug: 'oet',
    shortName: 'OET',
    fullName: 'Occupational English Test (Healthcare)',
    region: 'global',
    domain: 'language',
    conductingBody: 'Cambridge Boxhill Language Assessment (CBLA — Cambridge English & Box Hill Institute)',
    frequency: 'Multiple scheduled monthly sittings worldwide via OET Test on Paper, OET Test on Computer, and OET@Home',
    mode: 'both',
    duration: 'Approximately 165 minutes across 4 sub-tests: Listening (~40 min), Reading (60 min: Part A 15 min + Parts B/C 45 min), profession-specific Writing (45 min), and Speaking (20 min)',
    totalMarks:
      '0–500 numerical scale in 10-point increments per sub-test mapped to Grades A (450–500), B (350–440), C+ (300–340), C (200–290), D (100–190), and E (0–90)',
    eligibility:
      'Open to healthcare graduates, students, and practitioners across 12 healthcare professions (Medicine, Nursing, Dentistry, Pharmacy, Physiotherapy, Occupational Therapy, Optometry, Dietetics, Podiatry, Radiography, Speech Pathology, and Veterinary Science) presenting valid photo ID.',
    websiteUrl: 'https://oet.com/test/oet-test',
    descriptionEn:
      'Owned by Cambridge Boxhill Language Assessment (CBLA), the Occupational English Test (OET) is an international English proficiency test purpose-built for 12 healthcare professions and recognised by healthcare regulators, universities, and immigration authorities across the UK, Ireland, Australia, New Zealand, the United States, Canada, and Singapore. Offered on paper, on computer at test venues, and remotely via OET@Home, OET combines generic healthcare Listening (~40 min, 42 questions) and Reading (60 min, 42 questions) sub-tests with profession-specific clinical letter Writing (45 min) and role-play Speaking (20 min), each reported from 0 to 500 (Grades E to A). Booking fees vary by country, delivery mode, and full-test versus sub-test registration; confirm current pricing in the booking portal on oet.com.',
    collegesAccepting: [
      'unsw',
      'imperial',
      'northtec',
      'cquniversity-australia',
      'tafe-sa',
      'north-metropolitan-tafe',
      'south-regional-tafe',
      'yoobee-colleges',
    ],
    sources: [
      { label: 'OET — Official Test Overview & 12 Healthcare Professions', url: 'https://oet.com/test/oet-test' },
      { label: 'OET — Results and Scoring (0–500 Scale, Grades A–E & Validity FAQ)', url: 'https://oet.com/test/results-and-scoring' },
      { label: 'OET — Test Handbook 2026 (Sub-Test Timings, Delivery Modes & Results Validity)', url: 'https://cdn-aus.aglty.io/oet/pdf-files/OET%20Test%20Handbook%202026.pdf' },
      { label: 'OET — Who Recognises the OET Test', url: 'https://oet.com/test/who-recognises-oet' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'toeic',
    slug: 'toeic',
    shortName: 'TOEIC',
    fullName: 'Test of English for International Communication (Listening and Reading)',
    region: 'global',
    domain: 'language',
    conductingBody: 'Educational Testing Service (ETS)',
    frequency: 'Scheduled public and institutional testing sessions throughout the year via local ETS Preferred Network (EPN) offices worldwide',
    mode: 'both',
    duration: '2 hours of timed testing: Section I Listening (45 minutes) + Section II Reading (75 minutes), or ~2.5 hours including administrative/biographical questions',
    totalMarks:
      '10–990 total scaled score across 200 multiple-choice questions: Listening (100 questions, 5–495 scaled) and Reading (100 questions, 5–495 scaled)',
    eligibility:
      'Open to non-native English learners, university students, and professionals worldwide; ETS sets no prerequisite English level or academic qualification.',
    websiteUrl: 'https://www.ets.org/toeic/about/listening-reading.html',
    descriptionEn:
      'Developed by Educational Testing Service (ETS), the TOEIC Listening and Reading Test is a global benchmark for workplace and academic receptive English proficiency used by universities (including French engineering degrees and East Asian institutions), corporations, and government agencies worldwide. Delivered in paper-based and online formats depending on region, the 2-hour test comprises 100 Listening items (45 minutes) and 100 Reading items (75 minutes), reporting equated section scores of 5–495 and a total scaled score from 10 to 990 (with optional standalone TOEIC Speaking and Writing tests available separately). Registration fees vary by country, public versus institutional session, and local ETS Preferred Network (EPN) office; confirm on ets.org/toeic.',
    collegesAccepting: [
      'u-tokyo',
      'kyoto-u',
      'waseda-university',
      'keio-university',
      'hiroshima-university',
      'snu',
      'kaist',
      'national-taipei-university-of-technology',
      'kmutt',
      'amsterdam-university-of-applied-sciences',
      'politecnico-di-torino',
      'corvinus-university-of-budapest',
      'ichec-brussels-management-school',
      'medical-university-of-warsaw',
      'sgh-warsaw-school-of-economics',
      'agh-university-of-krakow',
      'kyoto-institute-of-technology',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'ETS — About the TOEIC Listening and Reading Test (200 Items & 45/75-Minute Sections)', url: 'https://www.ets.org/toeic/about/listening-reading.html' },
      { label: 'ETS — TOEIC Listening & Reading Product FAQs (5–495 Section & 10–990 Total Scale)', url: 'https://www.ets.org/toeic/about/faq/product-specific-faq/toeic-listening-reading.html' },
      { label: 'ETS — TOEIC Test Taker FAQs (Online Availability, Timing & Two-Year Score Validation)', url: 'https://www.ets.org/toeic/about/faq/test-taker-related-faq.html' },
      { label: 'ETS — TOEIC Score Reports (Public vs Institutional Sessions)', url: 'https://www.ets.org/toeic/resources/scores.html' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'pce-unedasiss',
    slug: 'pce-unedasiss',
    shortName: 'PCE (UNEDasiss)',
    fullName: 'Pruebas de Competencias Específicas — UNEDasiss Specific Competency Tests',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'Universidad Nacional de Educación a Distancia (UNED — UNEDasiss)',
    frequency: 'Two examination calls per year: ordinary call in May/June and extraordinary call in September (in Spain and international UNED centres)',
    mode: 'offline',
    duration: 'In-person subject examinations (up to 6 subjects per candidate; typically 90 minutes per subject paper under UNEDasiss subject guides)',
    totalMarks:
      '0–10 per PCE subject (minimum 5 to pass); feeds UNEDasiss Admission Score (5–10 scale) plus up to 4 university-weighted admission points (up to 14 total)',
    eligibility:
      'Students who completed pre-university secondary education outside the Spanish system: EU/EHEA/IB/agreement-system applicants meeting home-country university access, or non-EU applicants obtaining Spanish Ministry of Education Bachillerato homologation.',
    websiteUrl: 'https://unedasiss.uned.es/oferta_asignaturas&idioma=en',
    descriptionEn:
      'Administered by Spain’s Universidad Nacional de Educación a Distancia (UNED) through its UNEDasiss service, the Specific Competency Tests (Pruebas de Competencias Específicas, PCE) are the standardised subject entrance exams international secondary-school graduates sit in May/June or September to enter Spanish public and participating private universities. Candidates take up to six subjects (typically 2 weighted subjects for EU/IB/agreement students, or 4–6 subjects for non-EU Bachillerato-homologation applicants), with bilingual Spanish/English statements, raising their 5–10 UNEDasiss Admission Score by up to 4 university-weighted points toward Spain’s 14-point scale. UNED-approved public fees vary by accreditation service package, number of PCE subjects, and Spain versus international venue; confirm current fees in the UNEDasiss portal.',
    collegesAccepting: [
      'universidad-complutense',
      'universidad-autonoma-de-madrid',
      'universidad-carlos-iii-de-madrid',
      'universitat-autonoma-de-barcelona',
      'pompeu-fabra-university',
    ],
    sources: [
      { label: 'UNEDasiss — Specific Competency Tests (PCE) Subjects & Bilingual Format', url: 'https://unedasiss.uned.es/oferta_asignaturas&idioma=en' },
      { label: 'UNEDasiss — Types of International Students (EU/IB vs Non-EU Pathways)', url: 'https://unedasiss.uned.es/publico_destino&idioma=en' },
      { label: 'UNEDasiss — Key Dates 2026 (May/June and September PCE Calls)', url: 'https://unedasiss.uned.es/fechas_clave&idioma=en' },
      { label: 'UNEDasiss — Frequently Asked Questions (5–10 Admission Score, +4 Weighting & Validity)', url: 'https://unedasiss.uned.es/faqs&idioma=en' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'osd',
    slug: 'osd',
    shortName: 'ÖSD',
    fullName: 'Österreichisches Sprachdiplom Deutsch (Austrian German Language Diploma)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Österreichisches Sprachdiplom Deutsch (ÖSD)',
    frequency: 'Scheduled throughout the year across ~400 licensed ÖSD examination centres worldwide',
    mode: 'both',
    duration: 'Two separately certifiable modules at most levels — Written exam (Reading, Listening, Writing) and Oral exam (Speaking) — or four individual modules at Zertifikat B1 and C2; timings vary by CEFR level',
    totalMarks:
      'CEFR-aligned pluricentric German proficiency across 6 levels (A1, A2, B1, B2, C1, C2) with module and full completion certificates',
    eligibility:
      'Course-independent and open to learners of German as a foreign or second language worldwide with valid photo ID (standard adult C1/C2 exams target ages 16+; youth variants from ages 10–14+).',
    websiteUrl: 'https://osd.at/en/osd-exams/',
    descriptionEn:
      'The Österreichisches Sprachdiplom Deutsch (ÖSD) is Austria’s state-approved, course-independent German proficiency examination system covering all six CEFR levels (A1–C2) across roughly 400 licensed centres worldwide. Following a pluricentric approach that treats the standard German varieties of Austria, Switzerland, and Germany equally, ÖSD offers modular paper and digital sittings (typically Written and Oral modules, or four skill modules at B1 and C2) recognised for admission across all Austrian universities (A2 for conditional/preparatory applications; B1–C2 for degree enrolment) and widely across German and Swiss universities. Exam fees are set individually by each licensed ÖSD examination centre by CEFR level and country; confirm directly with your chosen centre via osd.at.',
    collegesAccepting: [
      'univie',
      'tu-wien',
      'wu-vienna',
      'medical-university-of-vienna',
      'university-of-graz',
      'university-of-innsbruck',
      'karlsruhe-institute-of-technology',
      'university-of-bonn',
      'eth-zurich',
      'university-of-zurich',
      'graz-university-of-technology',
    ],
    sources: [
      { label: 'ÖSD — Overview of All CEFR A1–C2 Examinations', url: 'https://osd.at/en/osd-exams/' },
      { label: 'ÖSD — Worldwide Recognition (Austrian, German & Swiss Universities)', url: 'https://osd.at/en/worldwide-recognition/' },
      { label: 'ÖSD — Organisational Procedures (Modular Certification & Centre Fees)', url: 'https://osd.at/en/organisational-procedures/' },
      { label: 'ÖSD — Frequently Asked Questions (Q18: Unlimited Certificate Validity)', url: 'https://osd.at/en/faq-en/' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'csat-suneung',
    slug: 'csat-suneung',
    shortName: 'CSAT (Suneung)',
    fullName: 'College Scholastic Ability Test (대학수학능력시험 / Suneung)',
    region: 'east-southeast-asia',
    domain: 'undergraduate-admission',
    conductingBody: 'Korea Institute for Curriculum and Evaluation (KICE), commissioned by the Ministry of Education of the Republic of Korea',
    frequency: 'Once a year (national single-day sitting in November)',
    mode: 'offline',
    duration: 'Single-day sitting from 08:40 to 17:45 (397 testing minutes across 5 sessions): Language Arts (80 min), Mathematics (100 min), English (70 min), Korean History & Inquiry (107 min), and Second Foreign Language/Classical Chinese (40 min)',
    totalMarks:
      'Standard scores (0–200 in Language Arts and Mathematics; 0–100 per Inquiry subject), percentile ranks, and Stanine/Criterion Levels 1 (highest) to 9; English, Korean History, and Foreign Language report Levels 1–9 only',
    eligibility:
      'Korean upper-secondary (high school) graduates, graduating seniors, and candidates holding recognised high-school equivalency qualifications applying through South Korea’s regular (Jeongsi) or minimum-standard early (Susi) admissions tracks.',
    websiteUrl: 'https://www.kice.re.kr/sub/info.do?m=0205&s=english',
    descriptionEn:
      'Developed and administered every November by the Korea Institute for Curriculum and Evaluation (KICE) on behalf of South Korea’s Ministry of Education, the College Scholastic Ability Test (CSAT, known domestically as Suneung) is South Korea’s national university entrance examination. Conducted in a single full-day paper sitting from 08:40 to 17:45 across six areas — compulsory Korean History (required for a valid score report), Korean Language Arts (45 items), Mathematics (30 items), English, Social/Science/Vocational Inquiry (up to 2 subjects of 20 items each), and Second Foreign Language/Classical Chinese — CSAT anchors regular (Jeongsi) admissions across Korean universities. Registration fees are published annually in Korean won (KRW) by KICE according to the number of subject areas selected; confirm in KICE’s annual announcement on kice.re.kr.',
    collegesAccepting: [
      'snu',
      'kaist',
      'yonsei-university',
      'korea-university',
      'sungkyunkwan-university',
    ],
    sources: [
      { label: 'KICE — Official College Scholastic Ability Test (CSAT) Subjects, Schedule & Scoring', url: 'https://www.kice.re.kr/sub/info.do?m=0205&s=english' },
      { label: 'KICE — National Level Tests & Assessment Overview', url: 'https://www.kice.re.kr/sub/info.do?m=0206&s=english' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'nclex-rn',
    slug: 'nclex-rn',
    shortName: 'NCLEX-RN',
    fullName: 'National Council Licensure Examination for Registered Nurses',
    region: 'usa',
    regions: ['usa', 'canada', 'australia-nz'],
    domain: 'medicine',
    conductingBody: 'National Council of State Boards of Nursing (NCSBN)',
    frequency: 'Year-round by appointment at Pearson VUE test centres (up to 8 attempts per year with at least 45 test-free days between attempts, subject to NRB rules)',
    mode: 'online',
    duration: 'Up to 5 hours (including introductory tutorial and optional breaks)',
    totalMarks:
      'Pass/Fail via Computerized Adaptive Testing (CAT) across 85–150 items (including 15 unscored pretest items and 3 Next Generation NCLEX clinical judgment case studies) against a 0.00 logit passing standard (through 31 March 2029)',
    eligibility:
      'Nursing graduates declared eligible (granted an Authorization to Test, averaging 90 days) by a participating Nursing Regulatory Body (NRB) in the United States, Canada, or Australia (Ahpra).',
    websiteUrl: 'https://www.nclex.com/computerized-adaptive-testing.page',
    costUsd:
      'US$200 for U.S. or Australian licensure and CA$360 for Canadian licensure before 1 Feb 2027 (rising to US$350 / CA$570 from 1 Feb 2027; +US$150 / CA$150 international scheduling fee where applicable)',
    descriptionEn:
      'Developed by the National Council of State Boards of Nursing (NCSBN) and delivered at Pearson VUE centres in English (plus Canadian French for Canada), the NCLEX-RN is the mandatory entry-to-practice licensure examination for registered nurses across the United States, Canada, and Australia (via Ahpra’s outcomes-based pathway). Using Computerized Adaptive Testing (CAT) with Next Generation NCLEX (NGN) clinical judgment case studies over up to five hours, candidates answer between 85 and 150 items and receive an official Pass/Fail determination from their Nursing Regulatory Body against NCSBN’s 0.00-logit passing standard. Licensure eligibility, fee updates, and retake intervals are governed by each U.S., Canadian, or Australian Nursing Regulatory Body — verify current rules on nclex.com and with your target nursing board.',
    collegesAccepting: [],
    sources: [
      { label: 'NCSBN — 2026 NCLEX-RN Test Plan (85–150 Items, 5-Hour Limit & NGN Case Studies)', url: 'https://www.nclex.com/files/2026_rn_test-plan.pdf' },
      { label: 'NCSBN — Computerized Adaptive Testing (CAT) & Pass/Fail Rules', url: 'https://www.nclex.com/computerized-adaptive-testing.page' },
      { label: 'NCSBN — NCLEX Passing Standard (0.00 Logits Through March 31, 2029)', url: 'https://www.nclex.com/passing-standard.page' },
      { label: 'NCSBN — NCLEX Registration Fees & Feb 1, 2027 Fee Schedule', url: 'https://www.nclex.com/fees-payment.page' },
      { label: 'NCSBN — NCLEX Results & 45-Day Retake Policy', url: 'https://www.nclex.com/results.page' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'ube',
    slug: 'ube',
    shortName: 'UBE',
    fullName: 'Uniform Bar Examination (NCBE)',
    region: 'usa',
    domain: 'law',
    conductingBody: 'National Conference of Bar Examiners (NCBE) & participating U.S. bar admission jurisdictions',
    frequency: 'Twice a year on the last Tuesday and Wednesday of February and July (legacy UBE administered through February 2028 alongside phased NextGen UBE rollout from July 2026)',
    mode: 'both',
    duration: '12 hours over two days (legacy UBE: Tuesday has six 30-min MEE essays [3 hrs] + two 90-min MPT tasks [3 hrs]; Wednesday has 200 MBE multiple-choice questions [6 hrs])',
    totalMarks:
      '400-point portable scaled score (legacy UBE weights: MBE 50%, MEE 30%, MPT 20%); minimum passing thresholds (typically 260–270) are set individually by each UBE jurisdiction',
    eligibility:
      'Set individually by each U.S. bar admission jurisdiction — typically a J.D. from an ABA-approved law school (with foreign LL.B./LL.M. pathways in select states such as New York and Texas) plus character and fitness review.',
    websiteUrl: 'https://www.ncbex.org/exams/ube/about-ube',
    descriptionEn:
      'Coordinated by the National Conference of Bar Examiners (NCBE) and adopted across the majority of U.S. jurisdictions, the Uniform Bar Examination (UBE) yields a portable 400-point bar exam score transferable across participating states and D.C. In its legacy two-day, 12-hour format (administered through February 2028 as jurisdictions transition between July 2026 and July 2028 to the computer-based NextGen UBE), examinees complete the Multistate Essay Examination (30%), two Multistate Performance Test tasks (20%), and the 200-question Multistate Bar Examination (50%), subject to jurisdiction-specific passing cut-offs and local law components. Bar examination registration fees, passing cut-offs, and character-and-fitness rules are set individually by each U.S. bar admission jurisdiction; confirm directly with your state or territory board via ncbex.org.',
    collegesAccepting: [],
    sources: [
      { label: 'NCBE — About the Uniform Bar Examination (Components, Schedule & Jurisdiction Policies)', url: 'https://www.ncbex.org/exams/ube/about-ube' },
      { label: 'NCBE — Legacy UBE Scores (400-Point Scale & 50%/30%/20% Component Weights)', url: 'https://www.ncbex.org/exams/ube/ube-scores' },
      { label: 'NCBE — UBE Maximum Score Age by Jurisdiction (2 to 5 Years)', url: 'https://www.ncbex.org/exams/ube/ube-maximum-score-age' },
      { label: 'NCBE — Multistate Bar Examination (6-Hour, 200-Question MBE)', url: 'https://www.ncbex.org/exams/mbe' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'mpre',
    slug: 'mpre',
    shortName: 'MPRE',
    fullName: 'Multistate Professional Responsibility Examination',
    region: 'usa',
    domain: 'law',
    conductingBody: 'National Conference of Bar Examiners (NCBE)',
    frequency: 'Three administrations per year (March, August, and November at Pearson VUE test centres)',
    mode: 'online',
    duration: '2 hours (120 minutes)',
    totalMarks:
      '50–150 equated scaled score across 60 multiple-choice questions; minimum passing scores are set individually by each U.S. jurisdiction',
    eligibility:
      'Law students and bar applicants meeting the eligibility rules of the U.S. jurisdiction where they seek admission (required in all U.S. jurisdictions except Wisconsin and Puerto Rico; Connecticut and New Jersey also accept an approved law-school ethics course).',
    websiteUrl: 'https://www.ncbex.org/exams/mpre/about-mpre',
    costUsd:
      'US$185 test fee for all 2026 and 2027 administrations (plus US$30 per additional MPRE Score Report transfer)',
    descriptionEn:
      'Developed by the National Conference of Bar Examiners (NCBE) and administered on computer at Pearson VUE centres in March, August, and November, the Multistate Professional Responsibility Examination (MPRE) is the standalone two-hour, 60-question legal ethics examination required for bar admission in all U.S. jurisdictions except Wisconsin and Puerto Rico. Assessing established rules of professional conduct for lawyers and judges rather than personal ethics, the MPRE reports equated scaled scores from 50 to 150 against state-specific passing thresholds. Passing score cut-offs and score-age limits vary across U.S. jurisdictions — verify current bar admission requirements on ncbex.org and with your target jurisdiction’s bar admission agency.',
    collegesAccepting: [],
    sources: [
      { label: 'NCBE — About the MPRE (2-Hour, 60-Question Format & Jurisdiction Map)', url: 'https://www.ncbex.org/exams/mpre/about-mpre' },
      { label: 'NCBE — MPRE Registration & US$185 Fee for 2026–2027 Administrations', url: 'https://www.ncbex.org/exams/mpre/registering-mpre' },
      { label: 'NCBE — MPRE Scores (50–150 Equated Scaled Score)', url: 'https://www.ncbex.org/exams/mpre/mpre-scores' },
      { label: 'NCBE — MPRE Score Reports (US$30 Fee & Jurisdiction Maximum Score Age)', url: 'https://www.ncbex.org/score-services/mpre-score-reports' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'comlex-usa',
    slug: 'comlex-usa',
    shortName: 'COMLEX-USA',
    fullName: 'Comprehensive Osteopathic Medical Licensing Examination of the United States',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Board of Osteopathic Medical Examiners (NBOME)',
    frequency: 'Scheduled testing windows throughout the year across Levels 1, 2-CE, and 3 (capped at 4 scored attempts per Level)',
    mode: 'online',
    duration: 'Level 1: 1 day / 8 hours (two 4-hr sessions); Level 2-CE: 1 day / 8 hours (two 4-hr sessions); Level 3: 2 days / 14 hours total (7 hours per day)',
    totalMarks:
      'Level 1 (320 MCQs): Pass/Fail only (since May 2022); Level 2-CE (320 MCQs) & Level 3 (420 MCQs + ~26 clinical decision-making cases): Pass/Fail plus 3-digit standard score',
    eligibility:
      'Students and graduates of COCA-accredited U.S. colleges of osteopathic medicine (COMs) with dean/program-director attestation of good academic and professional standing; each Level must be passed sequentially before taking the next.',
    websiteUrl: 'https://www.nbome.org/assessments/comlex-usa/',
    costUsd:
      'US$745 for Level 1; US$745 for Level 2-CE; US$950 for Level 3 (2026–2027 NBOME schedule; US$65 certified transcript fee)',
    descriptionEn:
      'Administered by the National Board of Osteopathic Medical Examiners (NBOME) and accepted by medical and osteopathic licensing boards across all 50 U.S. states, COMLEX-USA is the three-level national licensure examination series required for Doctor of Osteopathic Medicine (DO) graduation, residency progression, and physician licensure. Under the 2026–2027 Blueprint, Level 1 and Level 2-CE each comprise 320 multiple-choice items over an 8-hour day (Level 1 Pass/Fail; Level 2-CE 3-digit score), followed during residency by the two-day, 14-hour Level 3 exam combining 420 MCQs with roughly 26 clinical decision-making cases. State medical and osteopathic licensing boards set individual time limits and attempt caps for licensure — verify current policies on nbome.org and with your state licensing board.',
    collegesAccepting: [],
    sources: [
      { label: 'NBOME — COMLEX-USA Series Overview', url: 'https://www.nbome.org/assessments/comlex-usa/' },
      { label: 'NBOME — COMLEX-USA 2026–2027 Bulletin of Information (320/320/420-Item Formats, Scoring & 4-Attempt Cap)', url: 'https://www.nbome.org/app/uploads/2026/07/COMLEX-USA-Bulletin-of-Information-2026-2027-PDF.pdf' },
      { label: 'NBOME — Frequently Asked Questions (US$745 Level 1/2-CE & US$950 Level 3 Fees)', url: 'https://www.nbome.org/frequently-asked-questions/' },
      { label: 'NBOME — COMLEX-USA Eligibility & Attempt Limits', url: 'https://www.nbome.org/assessments/comlex-usa/bulletin-of-information/eligibility/' },
    ],
    lastVerified: '2026-12-02',
  },

  // ── Wave 4C peer-destination entrance, language & licensure exams — verified 2 Dec 2026 ──
  {
    id: 'amirnet',
    slug: 'amirnet',
    shortName: 'AMIRNET',
    fullName: 'English Level Placement Test (AMIRNET — NITE, Israel)',
    region: 'middle-east',
    domain: 'language',
    conductingBody: 'National Institute for Testing & Evaluation (NITE), Israel',
    frequency:
      'Year-round computerised sittings at NITE Test Centers across Israel and periodic administrations at higher-education institutions (mandatory 35-day minimum wait between attempts)',
    mode: 'online',
    duration:
      'Computerised placement sitting across Sentence Completion, Reading Comprehension, and Restatement; official scores released online within 10 business days',
    totalMarks:
      '50–150 uniform scale (equivalent to AMIRAM, AMIR, and the English domain of the Psychometric Entrance Test); each Israeli university sets its own course-placement and exemption cut-offs',
    eligibility:
      'Applicants and enrolled students at Israeli universities and academic colleges requiring English-proficiency placement or exemption (especially alongside NITE’s Two-Domain PET from December 2026 onward).',
    websiteUrl: 'https://www.nite.org.il/other-tests/amirnet/?lang=en',
    costUsd:
      'ILS 315 (₪315) regular registration fee; ILS 142 (₪142) test-date change fee (45% service charge if changed after the test date)',
    descriptionEn:
      'Administered on computer by Israel’s National Institute for Testing & Evaluation (NITE) at NITE Test Centers and participating campuses, AMIRNET is Israel’s standardised academic English placement and exemption test. Evaluating vocabulary and reading comprehension through Sentence Completion, Reading Comprehension passages, and Restatement items on a 50–150 scale equivalent to the legacy PET English domain, AMIRNET reports scores directly to Technion, Tel Aviv University, and peer Israeli institutions within 10 business days, subject to a 35-day waiting rule between consecutive sittings. Each Israeli institution sets its own English exemption and placement thresholds — confirm current score requirements on nite.org.il and with your target faculty.',
    collegesAccepting: ['technion', 'tel-aviv-university'],
    sources: [
      { label: 'NITE — English Level Placement Test (AMIRNET) Overview, 35-Day Rule & ILS 315 Fee', url: 'https://www.nite.org.il/other-tests/amirnet/?lang=en' },
      { label: 'NITE — What Do the AMIRNET Test Scores Mean? (50–150 Scale)', url: 'https://www.nite.org.il/other-tests/amirnet/scores/significance/?lang=en' },
      { label: 'NITE — Reporting AMIRNET Scores to Israeli Academic Institutions', url: 'https://www.nite.org.il/other-tests/amirnet/scores/reporting-to-institutions/?lang=en' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'yaelnet',
    slug: 'yaelnet',
    shortName: 'YAEL / YAELNET',
    fullName: 'Hebrew Proficiency Test (YAEL & Computerized YAELNET)',
    region: 'middle-east',
    domain: 'language',
    conductingBody: 'National Institute for Testing & Evaluation (NITE), Israel',
    frequency:
      'Year-round computerised YAELNET sittings at NITE Test Centers (Haifa, Tel Aviv, Jerusalem, Be’er Sheva) and campuses, plus paper YAEL immediately after non-Hebrew PET sittings (35-day wait between attempts)',
    mode: 'both',
    duration:
      '75 minutes across 4 sections: three 20-minute multiple-choice sections of 22 questions each (Sentence Completions, Restatements, Reading Comprehension) + one 15-minute Hebrew essay task',
    totalMarks:
      '50–150 uniform scale: weighted average of two scored multiple-choice sections (2/3 weight) and a double-evaluated Hebrew essay graded on content, structure, richness, and correctness (1/3 weight)',
    eligibility:
      'Applicants to Israeli higher-education institutions whose secondary instruction or Psychometric Entrance Test sitting was in a language other than Hebrew (standalone examinees register for computerised YAELNET; non-Hebrew PET examinees sit paper YAEL automatically).',
    websiteUrl: 'https://www.nite.org.il/other-tests/yaelnet/?lang=en',
    costUsd:
      'ILS 300 (₪300) regular YAELNET registration fee (ILS 135 / ₪135 date-change fee); pencil-and-paper YAEL is included automatically when registered for a non-Hebrew PET',
    descriptionEn:
      'Developed by Israel’s National Institute for Testing & Evaluation (NITE), YAEL (administered on paper immediately after non-Hebrew Psychometric Entrance Test sittings) and YAELNET (its year-round standalone computerised counterpart) assess academic Hebrew proficiency for admission and Hebrew-course placement across Israeli universities. Across three 20-minute multiple-choice sections (Sentence Completions, Restatements, and Reading Comprehension) and a 15-minute analytical essay scored independently by two raters, examinees receive a 50–150 composite score reported directly to Technion, Tel Aviv University, and peer Israeli institutions within 10 business days. Minimum Hebrew scores vary by university and degree programme — verify current requirements on nite.org.il and with your admitting institution.',
    collegesAccepting: ['technion', 'tel-aviv-university'],
    sources: [
      { label: 'NITE — Computerized YAELNET Overview, 35-Day Retake Rule & ILS 300 Fee', url: 'https://www.nite.org.il/other-tests/yaelnet/?lang=en' },
      { label: 'NITE — Paper YAEL Overview (Automatic Registration Alongside Non-Hebrew PET)', url: 'https://www.nite.org.il/other-tests/yael/?lang=en' },
      { label: 'NITE — YAEL / YAELNET Test Format & Section Timings (Three 20-Min MCQ Sections + 15-Min Essay)', url: 'https://www.nite.org.il/other-tests/yael/format/?lang=en' },
      { label: 'NITE — YAELNET Score Calculation (50–150 Scale; 2/3 MCQ & 1/3 Essay Weighting)', url: 'https://www.nite.org.il/other-tests/yaelnet/scores/calculation/?lang=en' },
      { label: 'NITE — Reporting YAELNET Scores to Israeli Academic Institutions', url: 'https://www.nite.org.il/other-tests/yaelnet/scores/reporting-to-institutions/?lang=en' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'mitam',
    slug: 'mitam',
    shortName: 'MITAM',
    fullName: 'Entrance Exam for Advanced Degrees in Psychology (MITAM)',
    region: 'middle-east',
    domain: 'graduate-admission',
    conductingBody: 'National Institute for Testing & Evaluation (NITE), Israel',
    frequency: 'Once a year (October sitting across South, Jerusalem, Center, and North Israel)',
    mode: 'offline',
    duration:
      '4 hours 5 minutes of testing (245 minutes) plus a 30-minute break: Section 1 Statistics & Research Methods in Psychology (100 min, ~30 items) + Section 2 Scientific Texts in Psychology in English (145 min, ~40 MCQs)',
    totalMarks:
      '50–150 standardised relative scale (mean 100, SD 20), combining Section 1 Statistics & Research Methods (40% weight) and Section 2 Comprehension of Scientific Texts in Psychology (60% weight)',
    eligibility:
      'Bachelor’s degree holders and final-year psychology undergraduates applying to Master’s (MA) and advanced psychology programmes at Israeli universities and academic colleges.',
    websiteUrl: 'https://www.nite.org.il/other-tests/mitam/?lang=en',
    costUsd:
      'ILS 770 (₪770) regular registration; ILS 1,155 late registration; ILS 1,925 test-day registration; ILS 136 date-change fee (NITE 2027 schedule)',
    descriptionEn:
      'Administered annually in Hebrew by Israel’s National Institute for Testing & Evaluation (NITE), MITAM is the national graduate admissions examination for Master’s degrees in clinical, experimental, and applied psychology across Israeli higher-education institutions. Section 1 (100 minutes, 40% weight) tests statistical reasoning, research design, and critical evaluation of psychological studies via multiple-choice and focused-open questions, while Section 2 (145 minutes, 60% weight) assesses comprehension of three full-length English psychological research articles (with a Hebrew glossary provided), yielding a 50–150 standardised score valid for five following academic years. Each psychology department sets its own MITAM weighting and cut-off — confirm directly on nite.org.il and with your target university.',
    collegesAccepting: ['tel-aviv-university'],
    sources: [
      { label: 'NITE — MITAM Overview, Schedule & ILS 770 Fee', url: 'https://www.nite.org.il/other-tests/mitam/?lang=en' },
      { label: 'NITE — MITAM Test Format & Components (100-Min Section 1 & 145-Min Section 2)', url: 'https://www.nite.org.il/other-tests/mitam/format/?lang=en' },
      { label: 'NITE — MITAM Score Calculation (40%/60% Weights, 50–150 Scale & 5-Year Validity)', url: 'https://www.nite.org.il/other-tests/mitam/scores/calculation/?lang=en' },
      { label: 'NITE — Reporting MITAM Scores to Academic Institutions', url: 'https://www.nite.org.il/other-tests/mitam/scores/reporting-to-institutions/?lang=en' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'dhp-qatar',
    slug: 'dhp-qatar',
    shortName: 'Qatar DHP Prometric',
    fullName: 'Qatar Department of Healthcare Professions (DHP) Qualifying Examination',
    region: 'middle-east',
    domain: 'medicine',
    conductingBody: 'Department of Healthcare Professions (DHP), Ministry of Public Health — State of Qatar',
    frequency:
      'Year-round computer-based (Prometric) sittings across 19 general/allied healthcare practitioner categories and 34 specialty physician exams (unlimited attempts permitted)',
    mode: 'online',
    duration: '3 hours (180 minutes) for the 19 general and allied practitioner papers (150 MCQs)',
    totalMarks:
      'Unrounded percentage cut score across 150 MCQs: 60% minimum for General Practitioner, General Dentist, and Pharmacist; 50% minimum for Registered General Nurse, Midwife, Physiotherapist, Dietician, Clinical Psychologist, and allied categories',
    eligibility:
      'Healthcare practitioners seeking professional registration and a licence to practise in the State of Qatar who meet DHP qualification, experience, and Primary Source Verification requirements.',
    websiteUrl: 'https://dhp.moph.gov.qa/en/Pages/QualifyingExamination.aspx',
    descriptionEn:
      'Regulated by the Department of Healthcare Professions (DHP) at Qatar’s Ministry of Public Health and delivered electronically via Prometric, the DHP Qualifying Examination is the statutory licensing assessment for physicians, dentists, pharmacists, nurses, midwives, and allied healthcare professionals seeking to practise in Qatar. Across the 19 general and allied practitioner tracks, candidates sit a 3-hour, 150-MCQ computer-based paper requiring an unrounded 60% pass score for General Practitioners, Dentists, and Pharmacists and 50% for Nursing, Midwifery, Physiotherapy, and allied categories, alongside 34 separate specialty physician examinations. Professional licensing rules, Primary Source Verification, and Prometric exam fees are governed by Qatar’s Ministry of Public Health — verify current licensing procedures on dhp.moph.gov.qa before booking.',
    collegesAccepting: [],
    sources: [
      { label: 'Ministry of Public Health Qatar (DHP) — Qualifying Examination Categories, 150-MCQ / 3-Hour Format & Cut Scores', url: 'https://dhp.moph.gov.qa/en/Pages/QualifyingExamination.aspx' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'ct-kazakhstan',
    slug: 'ct-kazakhstan',
    shortName: 'CT (КТ Kazakhstan)',
    fullName: 'Comprehensive Testing for Master’s Admission / Комплексное тестирование (Kazakhstan)',
    region: 'russia',
    domain: 'graduate-admission',
    conductingBody: 'National Testing Center (NTC), Ministry of Science and Higher Education of the Republic of Kazakhstan',
    frequency:
      'Two official windows per year at regional NTC electronic testing centres: Summer session (20 July – 10 August; registration 1 June – 8 July) and Winter session (19 November – 11 December; registration 28 October – 10 November)',
    mode: 'online',
    duration:
      'Research & Pedagogical Master’s track: 235 minutes (3 hours 55 minutes); Profile Master’s track: 100 minutes (1 hour 40 minutes)',
    totalMarks:
      'Research & Pedagogical track: 150 maximum points across 130 items — Foreign Language (50 pts), Readiness-to-Study Test (30 pts), Profile Subject 1 (30 pts), and Profile Subject 2 (40 pts). Profile track: 70 maximum points across 50 items (30-point threshold; ≥7 per profile subject)',
    eligibility:
      'Holders of a bachelor’s or specialist higher-education diploma applying for state educational grants or fee-paying admission to research-pedagogical (2-year) or profile (≥1-year) master’s programmes at universities in Kazakhstan.',
    websiteUrl: 'https://testcenter.kz/?page_id=16374&lang=ru',
    costUsd:
      'KZT 14,693 online registration fee (payable within 1 hour of application submission via Kaspi.kz QR or Visa/MasterCard)',
    descriptionEn:
      'Administered in electronic format twice annually (July–August and November–December) by Kazakhstan’s National Testing Center (NTC), Comprehensive Testing (CT / Комплексное тестирование, КТ) is the national graduate entrance and state-grant examination for master’s degree admission across Kazakhstani universities. Applicants to two-year research-pedagogical master’s programmes complete a 235-minute, 130-item test worth up to 150 points across Foreign Language (English, German, or French), Academic Readiness, and two degree-group profile disciplines, whereas one-year profile master’s applicants sit a 100-minute, 50-item test across two profile disciplines (up to 70 points). Electronic QR-verified CT certificates from the summer session are valid until 1 December and winter certificates until 1 March; confirm current degree-group subject pairings on testcenter.kz.',
    collegesAccepting: [
      'kaznu',
      'kazakh-national-medical-university',
      'almaty-management-university',
      'astana-medical-university',
      'semey-medical-university',
      'sdu-university',
      'eurasian-national-university',
      'astana-it-university',
    ],
    sources: [
      { label: 'NTC Kazakhstan — Comprehensive Testing (CT / КТ) Overview, July–August & November–December Windows', url: 'https://testcenter.kz/?page_id=16374&lang=ru' },
      { label: 'NTC Kazakhstan — Research & Pedagogical Master’s CT Format (4 Disciplines, 130 Items, 150 Points, 235 Minutes)', url: 'https://testcenter.kz/?page_id=16392&lang=ru' },
      { label: 'NTC Kazakhstan — Profile Master’s CT Format (50 Items, 70 Points, 100 Minutes) & KZT 14,693 Fee', url: 'https://testcenter.kz/?page_id=16462&lang=ru' },
      { label: 'NTC Kazakhstan — CT Electronic Certificate Validity (1 December / 1 March)', url: 'https://testcenter.kz/?page_id=16403&lang=ru' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'ncea-ue',
    slug: 'ncea-ue',
    shortName: 'NCEA University Entrance',
    fullName: 'New Zealand NCEA University Entrance (UE)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody: 'New Zealand Qualifications Authority (NZQA)',
    frequency:
      'Awarded annually upon completion of NCEA Level 3 and UE literacy/numeracy standards (credits may be accumulated across more than one academic year)',
    mode: 'both',
    duration:
      'Standards-based senior secondary qualification combining internal school assessments and external NZQA end-of-year examinations (rather than a single timed sitting)',
    totalMarks:
      'Minimum UE award on NZQA Record of Achievement: NCEA Level 3 + 14 credits at Level 3 in each of 3 approved UE subjects + 10 Literacy credits at Level 2+ (5 reading, 5 writing) + 10 Numeracy credits at Level 1+; universities also calculate competitive rank scores for limited-entry degrees',
    eligibility:
      'Senior secondary students in New Zealand (primarily Year 13) completing NCEA Level 3 or Te Marautanga o Aotearoa standards; applicants under 20 without UE may apply directly to individual universities for Discretionary Entrance.',
    websiteUrl: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/',
    descriptionEn:
      'Maintained by the New Zealand Qualifications Authority (NZQA), University Entrance (UE) is the statutory minimum qualification required to progress directly from secondary school to bachelor’s degree study at all New Zealand universities and is widely recognised for overseas undergraduate entry. To earn UE on their Record of Achievement, students must achieve NCEA Level 3, at least 14 Level 3 credits in each of three approved UE subjects, 10 Level 2+ Literacy credits (5 reading and 5 writing), and 10 Level 1+ Numeracy credits. Because individual New Zealand universities set additional competitive rank-score thresholds and Level 3 subject prerequisites above minimum UE, always verify programme-specific entry criteria with each university and on nzqa.govt.nz.',
    collegesAccepting: [
      'u-auckland',
      'university-of-waikato',
      'massey-university',
      'university-of-canterbury',
      'northtec',
    ],
    sources: [
      { label: 'NZQA — University Entrance (UE) Credit, Approved Subject, Literacy & Numeracy Requirements', url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/' },
      { label: 'NZQA — Approved University Entrance Subjects List', url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/ue-subjects/' },
      { label: 'NZQA — Literacy Requirements for University Entrance', url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/literacy-for-ue/' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-04',
  },
  {
    id: 'amc-clinical',
    slug: 'amc-clinical',
    shortName: 'AMC Clinical',
    fullName: 'Australian Medical Council (AMC) Clinical Examination',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australian Medical Council (AMC)',
    frequency:
      'Multiple scheduled series throughout the year via three-stage AMC placement releases (delivered both in person in Melbourne and online)',
    mode: 'both',
    duration:
      '200 minutes across 20 sequential 10-minute rotations: 16 assessed stations (14 scored + 2 pilot stations; 2 minutes reading + 8 minutes assessment per station) plus 4 rest stations',
    totalMarks:
      'Pass/Fail determined across 14 scored stations: Pass requires passing 9 or more of the 14 scored stations (8 or fewer stations passed = Fail)',
    eligibility:
      'International medical graduates (IMGs) on the AMC Standard Pathway who hold an active AMC portfolio (primary source verified) and have already passed the AMC CAT MCQ Examination.',
    websiteUrl: 'https://www.amc.org.au/pathways/standard-pathway/amc-assessments/clinical-examination/',
    costUsd:
      'AU$3,000 in-person clinical examination; AU$3,400 online clinical examination (AU$3,000 + AU$400 levy; GST-free, 0% card surcharge from 1 October 2026)',
    descriptionEn:
      'Administered by the Australian Medical Council (AMC) in person at the AMC National Test Centre and via remote online clinical sittings, the AMC Clinical Examination is the second and final examination stage of Australia’s Standard Pathway for international medical graduates after passing the AMC CAT MCQ Examination. Candidates rotate through 16 10-minute clinical stations (plus 4 rest stations) covering medicine, surgery, women’s health, paediatrics, and mental health across history taking, physical examination, diagnostic formulation, and management/counselling, requiring passes in at least 9 of the 14 scored stations to earn the AMC Certificate. Medical registration, supervised practice, and English-proficiency requirements are governed separately by the Medical Board of Australia and Ahpra — verify current rules on amc.org.au.',
    collegesAccepting: [],
    sources: [
      { label: 'AMC — Clinical Examination Eligibility, 16-Station Structure & 9/14 Pass Standard', url: 'https://www.amc.org.au/pathways/standard-pathway/amc-assessments/clinical-examination/' },
      { label: 'AMC — Assessment Pathways Fees & Charges (AU$3,000 In-Person / AU$3,400 Online)', url: 'https://www.amc.org.au/pathways/fees-and-charges/' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'tisus',
    slug: 'tisus',
    shortName: 'Tisus',
    fullName: 'Test in Swedish for University Studies (Tisus)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Department of Swedish Language and Multilingualism, Stockholm University',
    frequency:
      'Twice a year (May and October/November) across 6 Swedish cities (Linköping, Lund, Malmö, Stockholm, Umeå, Uppsala) and ~70 approved locations abroad',
    mode: 'offline',
    duration:
      'About 4 hours on Tuesday morning for Sub-test 1 (Reading comprehension) and Sub-test 2 (Writing proficiency), plus an individual scheduled appointment for Sub-test 3 (Speaking proficiency) on Tuesday or Wednesday',
    totalMarks:
      'Qualifying two-grade scale (Pass / Fail) across Reading comprehension, Writing proficiency, and Speaking proficiency (holds the ALTE Q-mark quality indicator)',
    eligibility:
      'Applicants holding a completed foreign upper-secondary school diploma who plan to apply for Swedish-medium higher education in Sweden and lack an upper-secondary Swedish language qualification.',
    websiteUrl: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies',
    descriptionEn:
      'Administered by the Department of Swedish Language and Multilingualism at Stockholm University and holding the ALTE Q-mark since 2016, Tisus (Test in Swedish for University Studies) is Sweden’s official advanced-level qualifying examination in Swedish for academic study. Held every May and October/November in six Swedish university cities and roughly 70 overseas embassies, consulates, and partner universities, Tisus evaluates Reading Comprehension, Writing Proficiency, and Speaking Proficiency; passing confers general Swedish-language eligibility recognised by all Swedish universities and university colleges on universityadmissions.se / antagning.se. Registration windows and domestic versus abroad fees are published per sitting via Stockholm University — confirm dates on su.se before applying.',
    collegesAccepting: [
      'stockholm-university',
      'lund-university',
      'uppsala-university',
      'kth',
      'karolinska',
      'chalmers-university-of-technology',
      'university-of-gothenburg',
    ],
    sources: [
      { label: 'Stockholm University — Tisus Overview & Recognition by All Swedish Universities', url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies' },
      { label: 'Stockholm University — About Tisus (3 Sub-Tests, 2027–2028 Dates & Test Locations)', url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies/about-tisus' },
    ],
    lastVerified: '2026-12-02',
  },
  {
    id: 'yki-finland',
    slug: 'yki-finland',
    shortName: 'YKI',
    fullName: 'National Certificate of Language Proficiency (Yleiset kielitutkinnot — YKI)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Finnish National Agency for Education (EDUFI / Opetushallitus) & University of Jyväskylä',
    frequency:
      'Scheduled national test days throughout the year at authorised test centres across Finland in 9 languages (Finnish, Swedish, English, French, German, Italian, Northern Sámi, Russian, and Spanish)',
    mode: 'both',
    duration:
      'Single-day examination across 4 subtests (Listening Comprehension, Speaking, Reading Comprehension, and Writing); official evaluation takes approximately 2 months',
    totalMarks:
      'Six-level statutory proficiency scale across Basic (Levels 1–2 / CEFR A1–A2), Intermediate (Levels 3–4 / CEFR B1–B2), and Advanced (Levels 5–6 / CEFR C1–C2), reported separately for each of the 4 subtests',
    eligibility:
      'Open to adults certifying functional or academic language proficiency for Finnish university/UAS study places, employment, professional qualification recognition, or Finnish citizenship/permanent residence.',
    websiteUrl: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki',
    descriptionEn:
      'Regulated under Finnish law by the Finnish National Agency for Education (EDUFI / Opetushallitus) in partnership with the University of Jyväskylä, the National Certificate of Language Proficiency (Yleiset kielitutkinnot, YKI) is Finland’s statutory language examination system across nine languages — led by Finnish and Swedish. Offered at Basic (1–2), Intermediate (3–4), and Advanced (5–6) levels (with digital YKI pilots rolling out from November 2026), every YKI test assesses Listening Comprehension, Speaking, Reading Comprehension, and Writing separately, with Intermediate Level 4 or Advanced Level 5–6 in Finnish or Swedish widely accepted for national-language degree admission across Finnish universities. Registration dates and statutory test fees vary by level — verify current schedules on oph.fi and studyinfo.fi.',
    collegesAccepting: [
      'helsinki',
      'aalto-university',
      'tampere-university',
      'university-of-turku',
      'hanken-school-of-economics',
      'arcada-university-of-applied-sciences',
      'abo-akademi-university',
    ],
    sources: [
      { label: 'Finnish National Agency for Education (EDUFI) — National Certificates of Language Proficiency (YKI)', url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'tef-etudes',
    slug: 'tef-etudes',
    shortName: 'TEF Études',
    fullName: 'Test d’évaluation de français pour les études en France (TEF Études)',
    region: 'europe',
    regions: ['europe', 'canada'],
    domain: 'language',
    conductingBody: 'CCI Paris Île-de-France (Le français des affaires)',
    frequency:
      'Year-round sessions across 500+ approved test centres in 110+ countries (mandatory 20-day waiting period between consecutive attempts)',
    mode: 'online',
    duration:
      '3 hours 10 minutes across 4 compulsory tests — Reading Comprehension (60 min, 40 MCQs), Listening Comprehension (40 min, 40 MCQs), Vocabulary & Syntax (30 min, 40 MCQs), and Written Expression (60 min, 2 tasks) — plus optional 15-minute Oral Expression (2 tasks)',
    totalMarks:
      '0–699 scale per test mapped to CEFR A1–C2 (+1 correct, 0 wrong/unanswered on MCQs); minimum 400/699 (CEFR B2) in the 4 written tests required under France’s DAP first-year undergraduate admission procedure',
    eligibility:
      'International applicants seeking admission to French-taught bachelor’s (including France’s Demande d’Admission Préliminaire, DAP) or master’s programmes in France and Francophone universities in Europe and Canada.',
    websiteUrl: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/',
    descriptionEn:
      'Issued by CCI Paris Île-de-France (Le français des affaires) and officially recognised by the French Ministry of Higher Education and Research since 2004 for France’s Demande d’Admission Préliminaire (DAP) undergraduate entry procedure, TEF Études certifies academic French proficiency across Francophone higher-education institutions in France, Europe, and Canada. The examination comprises four compulsory modules — Reading (60 min), Listening (40 min), Vocabulary & Syntax (30 min), and Written Expression (60 min) — plus an optional 15-minute Oral Expression test, scored from 0 to 699 per skill (400/699 = CEFR B2) with digital certificates issued within 1–10 business days and valid for two years. Registration fees are set locally by each approved test centre; confirm required modules and CEFR thresholds with Campus France or your target university.',
    collegesAccepting: [
      'sorbonne',
      'psl-university',
      'universite-paris-cite',
      'universite-paris-saclay',
    ],
    sources: [
      { label: 'Le français des affaires (CCI Paris Île-de-France) — TEF Études Overview', url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/' },
      { label: 'Le français des affaires — TEF Études Presentation (4 Compulsory Modules, Timings & 400/699 DAP Threshold)', url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/presentation/' },
      { label: 'Le français des affaires — TEF Études Digital Certificate, 20-Day Retake Rule & 2-Year Validity', url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/certificate/' },
    ],
    lastVerified: '2026-12-02',
  },

  // ── Wave 6A European & international exams — verified 4 Dec 2026 from live HTTP 200 Tier-1 sources ──
  {
    id: 'imat',
    slug: 'imat',
    shortName: 'IMAT',
    fullName: 'International Medical Admissions Test (Italy)',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'Italian Ministry of University and Research (MUR), via Universitaly and participating public universities',
    frequency: 'Once a year in September (29 September 2026 for 2026/27 admissions; Universitaly online registration 26 August – 9 September 2026)',
    mode: 'offline',
    duration: 'In-person single-session paper examination regulated annually by Italian Ministerial Decree (60 five-option multiple-choice questions)',
    totalMarks:
      '60 five-option multiple-choice questions across General Knowledge (4), Logical Reasoning (5), Biology (23), Chemistry (15), and Physics & Mathematics (13); separate national EU/EU-equated and institutional non-EU ranking lists',
    eligibility:
      'Holders of an Italian five-year upper-secondary diploma (or qualifying 4-year specialist diploma) or a foreign qualification completed after at least 12 years of schooling granting university access in Italy (plus national university entrance exam where required in the home country); non-EU residents abroad also pre-enrol on Universitaly.',
    websiteUrl: 'https://corsi.unibo.it/singlecycle/MedicineAndSurgery/how-to-enrol',
    descriptionEn:
      'Governed annually by Ministerial Decree of Italy’s Ministry of University and Research (MUR) with registration on the Universitaly portal, the International Medical Admissions Test (IMAT) is the compulsory English-language entrance examination for single-cycle six-year Medicine and Surgery degrees (Class LM-41) at Italian public universities. For 2026/27 admissions (held in person on 29 September 2026 following Universitaly registration from 26 August to 9 September 2026), the paper consists of 60 five-option multiple-choice items: 4 in general knowledge, 5 in logical reasoning, 23 in biology, 15 in chemistry, and 13 in physics and mathematics, simultaneously assessing B2+ English comprehension. Separate seat quotas and ranking procedures apply to EU/EU-equated candidates versus non-EU candidates residing outside Italy; confirm annual test fees, test venues, and minimum threshold scores in MUR’s annual decree and each university’s call.',
    collegesAccepting: [
      'university-of-bologna',
      'sapienza-university-of-rome',
      'university-of-padua',
    ],
    sources: [
      { label: 'University of Bologna — Single-Cycle Medicine and Surgery 2026/27 Enrolment, 60-Question IMAT Breakdown & 29 Sept 2026 Date', url: 'https://corsi.unibo.it/singlecycle/MedicineAndSurgery/how-to-enrol' },
      { label: 'University of Bologna — Single-Cycle Medicine and Surgery (LM-41, 6-Year English-Taught Programme Overview)', url: 'https://corsi.unibo.it/singlecycle/MedicineAndSurgery/overview' },
      { label: 'University of Padua — English-Taught Medicine and Surgery Selection by Ministerial Decree & Universitaly Pre-Enrolment', url: 'https://www.unipd.it/en/studiare-inglese-come-fare-domanda' },
    ],
    lastVerified: '2026-12-04',
  },
  {
    id: 'delf-dalf',
    slug: 'delf-dalf',
    shortName: 'DELF / DALF',
    fullName: 'Diplôme d’études en langue française (DELF) & Diplôme approfondi de langue française (DALF)',
    region: 'europe',
    regions: ['europe', 'canada', 'middle-east'],
    domain: 'language',
    conductingBody: 'Official French-language diploma authorities & authorised examination centres worldwide',
    frequency: 'Scheduled examination sessions held throughout the year at authorised test centres worldwide',
    mode: 'offline',
    duration:
      'CEFR-calibrated French proficiency diploma examination (receiving universities such as HEC Montréal and Université de Montréal specify listening, reading, and writing components for admission)',
    totalMarks:
      'Independent CEFR-aligned French-language diplomas — DELF (including CEFR A2, B1, and B2) and DALF (CEFR C1 and C2) — where Francophone university admission commonly requires DELF B2 or DALF C1/C2',
    eligibility:
      'Applicants whose prior secondary or post-secondary education was not completed in French and who require recognised proof of French language proficiency for Francophone or bilingual degree programmes.',
    websiteUrl: 'https://www.sciencespo.fr/admissions/en/graduate/language-requirements/',
    descriptionEn:
      'DELF (Diplôme d’études en langue française, covering intermediate levels up to CEFR B2) and DALF (Diplôme approfondi de langue française, covering advanced CEFR levels C1 and C2) are internationally recognised French-language diplomas aligned to CEFR bands (with Canadian institutions such as HEC Montréal and Université de Montréal specifying listening, reading, and writing components for admission). Unlike two-year French proficiency tests such as TCF or TEF, DELF and DALF diplomas carry lifetime validity (as confirmed by Sciences Po) and are accepted for French-taught and bilingual undergraduate and graduate admission across France, Francophone and bilingual Canadian universities (including Université de Montréal, HEC Montréal, University of Ottawa, and Laurentian University), and Sorbonne University Abu Dhabi. Session dates, registration fees, and minimum component rules (such as uOttawa’s 16/25 Production écrite requirement on DELF B2) are set locally by test centres and receiving universities — verify required levels on your target institution’s admissions page.',
    collegesAccepting: [
      'sorbonne',
      'sciences-po',
      'university-of-geneva',
      'u-montreal',
      'university-of-ottawa',
      'laurentian-university',
      'hec-montreal',
      'sorbonne-university-abu-dhabi',
    ],
    sources: [
      { label: 'Sciences Po — Graduate Language Requirements & Lifetime Validity of DELF and DALF Certificates', url: 'https://www.sciencespo.fr/admissions/en/graduate/language-requirements/' },
      { label: 'University of Ottawa — Undergraduate French Proficiency Requirements (DELF B2 & DALF C1/C2)', url: 'https://www.uottawa.ca/study/undergraduate-studies/language-requirements' },
      { label: 'HEC Montréal — Accepted French Language Tests, CEFR Levels & Required Listening, Reading and Writing Components', url: 'https://www.hec.ca/en/programs/admission/language-requirements/tests-programs-french' },
      { label: 'Université de Montréal — Accepted French Tests (DELF B1/B2, DALF C1/C2 & 3 Required Components)', url: 'https://admission.umontreal.ca/futur-etudiant/article/tests-de-francais-udem/' },
      { label: 'Laurentian University — French Program Language Requirements (DALF)', url: 'https://laurentian.ca/academics/admissions/language-requirements' },
      { label: 'Sorbonne University Abu Dhabi — Undergraduate French Aptitude Certificate Requirements (DELF / DALF B2)', url: 'https://www.sorbonne.ae/education/apply-now/undergraduate' },
    ],
    lastVerified: '2026-12-04',
  },
  {
    id: 'dsh',
    slug: 'dsh',
    shortName: 'DSH',
    fullName: 'Deutsche Sprachprüfung für den Hochschulzugang (German Language Examination for University Entrance)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Accredited German universities (aligned with KMK German language certification standards)',
    frequency: 'Administered by accredited German universities ahead of university enrolment periods',
    mode: 'offline',
    duration: 'University-administered German academic language entrance examination governed by institutional examination regulations',
    totalMarks:
      'Certified DSH outcome levels including DSH-2 (accepted as proof of linguistic study ability for admission/enrolment across German-taught degree programmes) and DSH-1 (accepted on selected technical bachelor’s tracks)',
    eligibility:
      'International applicants seeking admission or enrolment in German-taught degree programmes at German and European universities who require formal proof of academic German proficiency.',
    websiteUrl: 'https://www.tum.de/en/studies/application/application-info-portal/admission-requirements/language-certificates',
    descriptionEn:
      'The Deutsche Sprachprüfung für den Hochschulzugang (DSH) is Germany’s university-administered German language examination for higher-education entrance, recognised alongside KMK-listed certificates across German public universities. As documented by Technical University of Munich (TUM), passing the DSH with an overall result of at least DSH-2 serves as formal proof of linguistic study ability for admission or enrolment across German-taught degree programmes, while selected engineering bachelor’s programmes (such as TUM Aerospace and Information Engineering) also accept DSH-1 or higher. Both TUM and Sciences Po confirm that registered DSH certificates carry lifetime validity; because DSH sittings, fees, and programme-specific level thresholds are set by individual German universities, confirm current requirements directly on your target university’s admissions portal.',
    collegesAccepting: [
      'tu-munich',
      'lmu-munich',
      'heidelberg',
      'rwth-aachen-university',
      'technical-university-of-berlin',
      'free-university-of-berlin',
      'karlsruhe-institute-of-technology',
      'university-of-freiburg',
      'university-of-bonn',
      'sciences-po',
      'graz-university-of-technology',
    ],
    sources: [
      { label: 'Technical University of Munich (TUM) — Recognized German Language Certificates (DSH-2, DSH-1 & KMK Certificate Validity)', url: 'https://www.tum.de/en/studies/application/application-info-portal/admission-requirements/language-certificates' },
      { label: 'Sciences Po — Graduate Language Requirements (Lifetime Validity of DSH Certificates)', url: 'https://www.sciencespo.fr/admissions/en/graduate/language-requirements/' },
    ],
    lastVerified: '2026-12-04',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'enem',
    slug: 'enem',
    shortName: 'ENEM',
    fullName: 'Exame Nacional do Ensino Médio (INEP / Ministry of Education, Brazil)',
    region: 'global',
    domain: 'undergraduate-admission',
    conductingBody: 'Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (INEP), Ministry of Education of Brazil (MEC)',
    frequency: 'Administered once a year across two examination days in Brazil',
    mode: 'offline',
    duration: 'Two-day paper examination covering four knowledge areas (180 objective multiple-choice questions in total) plus one dissertative-argumentative Portuguese essay (Redação)',
    totalMarks:
      'Four objective knowledge areas — Languages, Codes & Technologies; Human Sciences & Technologies; Natural Sciences & Technologies; and Mathematics & Technologies (180 items total) — plus a compulsory Redação essay',
    eligibility:
      'Candidates who have completed or are completing upper-secondary education (Ensino Médio) seeking undergraduate entry in Brazil (SiSU, Prouni, FIES) or partner Portuguese universities; earlier-year pupils may sit as "treineiros" for self-assessment only.',
    websiteUrl: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem',
    descriptionEn:
      'Instituted in 1998 and administered annually by Brazil’s Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (INEP) under the Ministry of Education (MEC), the Exame Nacional do Ensino Médio (ENEM) evaluates upper-secondary achievement and has served since 2009 as Brazil’s primary gateway to higher education — as well as an international admission route accepted by Portuguese higher-education institutions holding formal INEP cooperation agreements (such as the University of Coimbra). Conducted over two days, ENEM tests 180 objective questions across four knowledge areas (Languages & Codes, Human Sciences, Natural Sciences, and Mathematics) alongside a compulsory dissertative-argumentative essay (Redação) responding to a problem situation. Under INEP rules, concluding public-school upper-secondary students receive automatic registration in ENEM and eligible candidates may request fee exemption (isenção) under each annual Edital; confirm current dates, fees, and accepted ENEM edition years on gov.br/inep and your target university’s portal.',
    collegesAccepting: [
      'university-of-coimbra',
    ],
    sources: [
      { label: 'INEP (gov.br) — Exame Nacional do Ensino Médio (ENEM) Official Overview, 4 Knowledge Areas (180 Items), Essay & Portuguese University Agreements', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem' },
      { label: 'INEP (gov.br) — ENEM Frequently Asked Questions (Registration & Fee-Exemption Edital Rules)', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/perguntas-frequentes' },
      { label: 'INEP (gov.br) — ENEM Past Papers and Answer Keys (Provas e Gabaritos)', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos' },
      { label: 'University of Coimbra — International Bachelor & Integrated Master Admission via ENEM', url: 'https://www.uc.pt/en/studyatuc/international-students/bachelors-and-integrated-masters/outras-provas/' },
    ],
    lastVerified: '2026-12-04',
  },
  {
    id: 'irish-leaving-certificate',
    slug: 'irish-leaving-certificate',
    shortName: 'Irish Leaving Certificate',
    fullName: 'Irish Leaving Certificate & CAO Points Calculation Grid',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody: 'Republic of Ireland national Leaving Certificate system (undergraduate points processed centrally by CAO)',
    frequency: 'Annual national school-leaving examination sitting in the Republic of Ireland',
    mode: 'offline',
    duration: 'Subject-based Irish school-leaving examinations offered across Higher, Ordinary, and Foundation level papers (plus LCVP Link Modules)',
    totalMarks:
      'CAO Points Grid on best 6 recognised subjects from ONE sitting: Higher Level H1=100, H2=88, H3=77, H4=66, H5=56, H6=46, H7=37, H8=0; Ordinary Level O1=56, O2=46, O3=37, O4=28, O5=20, O6=12, O7–O8=0; +25 bonus points for Higher Level Maths at H6+ (up to 625 points; LCVP Distinction=66, Merit=46, Pass=28)',
    eligibility:
      'Candidates presenting the Irish Leaving Certificate for first-year undergraduate admission to Irish higher-education institutions through the Central Applications Office (CAO) and recognising universities.',
    websiteUrl: 'https://www.cao.ie/index.php?page=scoring&s=lcepointsgrid',
    descriptionEn:
      'The Irish Leaving Certificate is the Republic of Ireland’s national school-leaving qualification and the core domestic/EU entry credential processed by the Central Applications Office (CAO) for Irish universities and technological universities. Under the CAO Points Calculation Grid, each candidate’s six best recognised subjects from a single Leaving Certificate sitting are summed using Higher Level grades (H1 = 100 down to H7 = 37) and Ordinary Level grades (O1 = 56 down to O6 = 12), with 25 bonus points added for Higher Level Mathematics at H6 or above when Maths ranks among the best six subjects after adding the bonus (for a maximum 625 CAO points). Institutional matriculation rules apply alongside points — for example, Trinity College Dublin requires six subjects (including English, mathematics, and another language) with at least three Higher Level grade 5s, allowing multi-sitting subject combinations for minimum entry (except Medicine) while scoring strictly from one sitting; confirm current rules on cao.ie.',
    collegesAccepting: [
      'trinity-college-dublin',
      'university-college-dublin',
      'ucc',
      'galway',
      'rcsi',
      'dublin-city-university',
      'university-of-limerick',
      'technological-university-dublin',
      'munster-technological-university',
      'atlantic-technological-university',
    ],
    sources: [
      { label: 'Central Applications Office (CAO) — Irish Leaving Certificate Examination Points Calculation Grid & +25 Bonus Maths Scheme', url: 'https://www.cao.ie/index.php?page=scoring&s=lcepointsgrid' },
      { label: 'Central Applications Office (CAO) — About CAO Centralised First-Year Undergraduate Admissions', url: 'https://www.cao.ie/index.php?page=aboutCAO' },
      { label: 'Trinity College Dublin — Undergraduate Irish Leaving Certificate Matriculation & Single-Sitting Scoring Rules', url: 'https://www.tcd.ie/study/apply/admission-requirements/undergraduate/' },
    ],
    lastVerified: '2026-12-04',
  },
  {
    id: 'atar',
    slug: 'atar',
    shortName: 'ATAR',
    fullName: 'Australian Tertiary Admission Rank (UAC / VTAC / QTAC / SATAC / TISC)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody: 'Australian State & Territory Tertiary Admissions Centres (UAC, VTAC, QTAC, SATAC, TISC) & ACT BSSS',
    frequency: 'Calculated and released annually in December upon completion of Australian Year 12 senior secondary studies',
    mode: 'offline',
    duration: 'Derived from scaled Australian Year 12 senior secondary subject results (including HSC, VCE, WACE, and ACT senior secondary studies) rather than a single standalone test',
    totalMarks:
      'Percentile rank from 0.00 to 99.95 in steps of 0.05 (highest possible ATAR is 99.95; ranks up to 30.00 are reported as "30 or less"; typical Year 12 cohort average is around 70.00)',
    eligibility:
      'Australian Year 12 students completing an ATAR-eligible pattern of senior secondary subjects in an Australian state or territory.',
    websiteUrl: 'https://uac.edu.au/future-applicants/atar',
    descriptionEn:
      'The Australian Tertiary Admission Rank (ATAR) is Australia’s nationally comparable percentile rank — not a raw percentage mark — measuring a Year 12 student’s overall academic achievement relative to their entire Australian Year 12 school-leaving age group across different subject combinations. Reported from 0.00 to a maximum of 99.95 in steps of 0.05 (where an ATAR of 80.00 places a student in the top 20% of their age cohort, an ATAR of 70.00 represents the approximate cohort average, and ranks at or below 30.00 are reported as "30 or less"), an ATAR of 85.00 in NSW/ACT (UAC) is treated equivalently across Victoria (VTAC), Queensland (QTAC), South Australia/NT (SATAC), and Western Australia (TISC). Australian universities generally admit Year 12 school-leavers using a course-specific Selection Rank (the student’s ATAR plus any adjustment factors) alongside published subject prerequisites; confirm TAC application dates, fees, and selection ranks on uac.edu.au or your state TAC.',
    collegesAccepting: [
      'u-sydney',
      'unsw',
      'anu',
      'university-of-queensland',
      'university-of-western-australia',
      'university-of-adelaide',
      'university-of-technology-sydney',
      'rmit-university',
      'curtin-university',
      'university-of-wollongong',
      'flinders-university',
      'swinburne-university-of-technology',
      'western-sydney-university',
      'university-of-canberra',
      'university-of-southern-queensland',
      'university-of-the-sunshine-coast',
      'charles-darwin-university',
      'federation-university-australia',
      'victoria-university',
      'murdoch-university',
      'bond-university',
      'southern-cross-university',
      'torrens-university-australia',
    ],
    sources: [
      { label: 'Universities Admissions Centre (UAC) — What is the ATAR? (0.00–99.95 Rank Scale, Selection Rank & Interstate Equivalence)', url: 'https://uac.edu.au/future-applicants/atar' },
      { label: 'Victorian Tertiary Admissions Centre (VTAC) — Results, Scaling and the ATAR', url: 'https://vtac.edu.au/atar' },
      { label: 'Queensland Tertiary Admissions Centre (QTAC) — ATAR Overview', url: 'https://www.qtac.edu.au/atar/' },
      { label: 'South Australian Tertiary Admissions Centre (SATAC) — ATAR Information', url: 'https://www.satac.edu.au/atar' },
      { label: 'Tertiary Institutions Service Centre (TISC Western Australia) — About the ATAR & WACE Cohort Rank', url: 'https://www.tisc.edu.au/static/guide/atar-about.tisc' },
    ],
    lastVerified: '2026-12-04',
  },
  {
    id: 'cambridge-b2-first',
    slug: 'cambridge-b2-first',
    shortName: 'B2 First',
    fullName: 'B2 First — Cambridge English Qualification (formerly FCE)',
    region: 'global',
    domain: 'language',
    conductingBody: 'Cambridge University Press & Assessment (Cambridge English)',
    frequency: 'Multiple monthly digital and paper-based exam dates year-round across authorised Cambridge English exam centres worldwide',
    mode: 'both',
    duration:
      'About 3 hours 30 minutes across 4 papers: Reading and Use of English (1 hr 15 min, 7 parts / 52 questions), Writing (1 hr 20 min, 2 tasks of 140–190 words), Listening (~40 min, 4 parts / 30 questions), and paired Speaking (14 min per pair, 4 parts)',
    totalMarks:
      'Cambridge English Scale 160–190 passing range: Grade A (180–190, certifies CEFR C1), Grade B (173–179, CEFR B2), and Grade C (160–172, CEFR B2); scores 140–159 receive a CEFR Level B1 certificate (122–139 reported on Statement of Results only)',
    eligibility:
      'Open to upper-intermediate learners of English worldwide seeking CEFR B2 (or Grade A C1) certification for English-taught bachelor’s degrees in non-English-speaking countries, university pathway/foundation programmes, or employment (mandatory test-day photo for adult B2 First).',
    websiteUrl: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/',
    descriptionEn:
      'Administered by Cambridge University Press & Assessment in identical digital and paper-based formats, B2 First (formerly First Certificate in English, FCE) certifies upper-intermediate CEFR B2 academic and practical English across four skill components: Reading and Use of English (75 minutes, 40% of marks), Writing (80 minutes, two 140–190-word tasks, 20%), Listening (~40 minutes), and face-to-face paired Speaking (14 minutes per pair). Reported on the Cambridge English Scale with digital results released in 5–10 working days (4–6 weeks on paper), candidates scoring 160–172 (Grade C) or 173–179 (Grade B) earn B2 First certification, while 180–190 (Grade A) certifies CEFR Level C1 — widely accepted for English-medium bachelor’s admission across European universities (including Belgium, Poland, Czechia, and Norway) and international pathway colleges. Cambridge English certificates do not expire, though individual universities set their own minimum scale scores and recency rules; exam fees are set locally by each authorised centre.',
    collegesAccepting: [
      'ghent-university',
      'vrije-universiteit-brussel',
      'medical-university-of-warsaw',
      'sgh-warsaw-school-of-economics',
      'agh-university-of-krakow',
      'masaryk-university',
      'western-norway-university-of-applied-sciences',
      'yoobee-colleges',
      'washington-state-university',
      'turku-university-of-applied-sciences',
      'ritsumeikan-university',
      'kapiolani-community-college',
    ],
    sources: [
      { label: 'Cambridge English — B2 First & B2 First for Schools Overview (CEFR B2, 160–179 Scale & ~3.5-Hour Length)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/' },
      { label: 'Cambridge English — B2 First Exam Format (4 Papers, Question Counts & Word Limits)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/' },
      { label: 'Cambridge English — Results for Qualifications (160–190 Grade A–C Scale & Non-Expiring Certificates)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/results/' },
    ],
    lastVerified: '2026-12-04',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'cambridge-c2-proficiency',
    slug: 'cambridge-c2-proficiency',
    shortName: 'C2 Proficiency',
    fullName: 'C2 Proficiency — Cambridge English Qualification (formerly CPE)',
    region: 'global',
    domain: 'language',
    conductingBody: 'Cambridge University Press & Assessment (Cambridge English)',
    frequency: 'Scheduled digital and paper-based exam sittings throughout the year at authorised Cambridge English centres worldwide',
    mode: 'both',
    duration:
      'About 4 hours across 4 papers: Reading and Use of English (1 hr 30 min, 7 parts / 53 questions), Writing (1 hr 30 min, compulsory 240–280-word essay + 280–320-word choice task), Listening (~40 min, 4 parts / 30 questions), and paired Speaking (16 min per pair, 3 parts)',
    totalMarks:
      'Cambridge English Scale 200–230 passing range (CEFR C2): Grade A (220–230), Grade B (213–219), and Grade C (200–212); scores 180–199 earn a CEFR Level C1 certificate (162–179 reported on Statement of Results only)',
    eligibility:
      'Open worldwide to advanced English speakers demonstrating mastery-level proficiency for selective undergraduate, postgraduate, and doctoral programmes or senior professional roles (test-day photo mandatory).',
    websiteUrl: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/',
    descriptionEn:
      'C2 Proficiency (formerly Certificate of Proficiency in English, CPE) is Cambridge University Press & Assessment’s highest-level English qualification, certifying mastery-level CEFR C2 competence required for demanding undergraduate, master’s, and PhD programmes worldwide. Delivered in identical digital (results in 5–10 working days) and paper-based (4–6 weeks) formats over roughly four hours, the exam assesses Reading and Use of English (90 minutes, ~3,000 words across 53 items), Writing (90 minutes, synthesising two short texts into a discursive essay plus a second extended genre task), Listening (~40 minutes, 30 items), and paired Speaking (16 minutes). Passing scores from 200 to 230 (Grades C, B, and A) certify CEFR C2, while 180–199 certifies CEFR C1; C2 Proficiency certificates never expire, though individual universities may apply score-age rules and local test centres set registration fees.',
    collegesAccepting: [
      'kaust',
      'ocad-university',
      'thompson-rivers-university',
      'sciences-po',
      'vrije-universiteit-amsterdam',
      'medical-university-of-warsaw',
      'sgh-warsaw-school-of-economics',
      'agh-university-of-krakow',
      'masaryk-university',
      'oslo-metropolitan-university',
      'cquniversity-australia',
      'yoobee-colleges',
      'washington-state-university',
      'abo-akademi-university',
      'turku-university-of-applied-sciences',
      'graz-university-of-technology',
      'ritsumeikan-university',
    ],
    sources: [
      { label: 'Cambridge English — C2 Proficiency Overview (CEFR C2, 200–230 Scale & ~4-Hour Length)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/' },
      { label: 'Cambridge English — C2 Proficiency Exam Format (4 Papers, Question Counts & Word Limits)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/format/' },
      { label: 'Cambridge English — Results for Qualifications (200–230 Grade A–C Scale & Non-Expiring Certificates)', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/results/' },
    ],
    lastVerified: '2026-12-04',
    contentUpdated: '2026-12-06',
  },
  {
    id: 'ged',
    slug: 'ged',
    shortName: 'GED',
    fullName: 'General Educational Development (GED) High School Equivalency Test',
    region: 'usa',
    regions: ['usa', 'europe'],
    domain: 'undergraduate-admission',
    conductingBody: 'GED Testing Service LLC (joint venture of the American Council on Education & Pearson) and participating education jurisdictions',
    frequency: 'Year-round modular appointments in over 100 countries (plus online testing where permitted under jurisdiction rules)',
    mode: 'online',
    duration:
      'About 7 hours 5 minutes across 4 separately bookable subject exams: Mathematical Reasoning (115 min), Reasoning Through Language Arts (150 min incl. 45-min extended-response essay & 10-min break), Science (90 min), and Social Studies (70 min)',
    totalMarks:
      '145–200 passing score bands per subject test: 145 minimum passing score on each of the 4 subjects for High School Equivalency; 165–174 GED College Ready; 175–200 GED College Ready + Credit (recommended for up to 10 college credit hours)',
    eligibility:
      'Candidates meeting the age, residency, and testing eligibility rules of their U.S. state or international testing jurisdiction who seek a recognised high-school equivalency credential for university admission.',
    websiteUrl: 'https://www.ged.com/about-test/test-subjects.html',
    descriptionEn:
      'Operated by GED Testing Service (a joint venture between the American Council on Education and Pearson) across more than 100 countries, the GED test is a higher-secondary equivalency examination accepted by universities across the United States and internationally (such as Masaryk University in Czechia at 165+ per section). The examination comprises four modular computer-based subjects that can be scheduled whenever ready: Mathematical Reasoning (115 minutes), Reasoning Through Language Arts (150 minutes, including a 45-minute extended-response essay and 10-minute break), Science (90 minutes), and Social Studies (70 minutes). Scoring 145 or higher on all four subjects earns the high-school equivalency credential, while 165–174 indicates GED College Ready placement-waiver potential and 175–200 carries College Ready + Credit recommendations (up to 10 college credit hours). Per-subject prices, online-testing availability, and state or country eligibility rules vary; check ged.com before scheduling.',
    collegesAccepting: [
      'masaryk-university',
    ],
    sources: [
      { label: 'GED Testing Service — Four GED Test Subjects, Formats & Section Timings (115 / 150 / 70 / 90 Minutes)', url: 'https://www.ged.com/about-test/test-subjects.html' },
      { label: 'GED Testing Service — Test Scores (145 Passing Score, 165–174 College Ready & 175–200 College Ready + Credit)', url: 'https://www.ged.com/about-test/scores.html' },
      { label: 'GED Testing Service — About the GED Program (ACE & Pearson Joint Venture and 100+ Country Availability)', url: 'https://www.ged.com/en/about_test/' },
      { label: 'GED Testing Service — Price & State Rules', url: 'https://www.ged.com/about_test/price_and_state_rules/' },
    ],
    lastVerified: '2026-12-04',
  },
  {
    id: 'accuplacer',
    slug: 'accuplacer',
    shortName: 'ACCUPLACER',
    fullName: 'College Board ACCUPLACER Computer-Adaptive Placement Assessments',
    region: 'usa',
    regions: ['usa', 'middle-east'],
    domain: 'undergraduate-admission',
    conductingBody: 'College Board (administered by participating universities and colleges)',
    frequency: 'Administered on demand year-round by participating college and university testing centres',
    mode: 'online',
    duration: 'Untimed computer-adaptive multiple-choice assessments plus the untimed WritePlacer electronic essay',
    totalMarks:
      'Computer-adaptive placement scale scores (no pass/fail outcome): Reading, Writing, Arithmetic, Quantitative Reasoning/Algebra/Statistics (QAS), and Advanced Algebra/Functions (AAF) each report on a 200–300 scale (seven Skills Insight bands), alongside 1–8 WritePlacer electronic essay scores and four ESL placement tests',
    eligibility:
      'Incoming undergraduate freshmen, transfer applicants, and ESL students directed by a participating college or university to complete course placement or admissions-placement testing.',
    websiteUrl: 'https://accuplacer.collegeboard.org/students/prepare-for-accuplacer/whats-on-tests',
    descriptionEn:
      'Developed by the College Board, ACCUPLACER is an untimed suite of computer-adaptive assessments used by U.S. universities, community colleges, and international institutions (including UA Little Rock in the U.S. and American-track institutions such as American University of Kuwait and Qatar University in the Gulf) to evaluate course readiness and admissions placement. Every multiple-choice module adapts question difficulty dynamically to each response — spanning Reading, Writing, Arithmetic, Quantitative Reasoning/Algebra/Statistics (QAS), and Advanced Algebra and Functions (AAF), each scored from 200 to 300 across seven College Readiness Skills Insight bands — alongside the WritePlacer electronic essay (scored 1–8) and four ACCUPLACER ESL tests (Language Use, Listening, Reading Skills, and Sentence Meaning). Because nobody passes or fails ACCUPLACER, each institution sets its own cut scores, testing fees, and score-validity rules; confirm instructions on accuplacer.collegeboard.org and with your campus testing centre.',
    collegesAccepting: [
      'university-of-arkansas-at-little-rock',
      'american-university-of-kuwait',
      'qatar-university',
    ],
    sources: [
      { label: 'College Board — What’s on ACCUPLACER Tests (Untimed Computer-Adaptive Reading, Writing, Arithmetic, QAS, AAF, WritePlacer & ESL)', url: 'https://accuplacer.collegeboard.org/students/prepare-for-accuplacer/whats-on-tests' },
      { label: 'College Board — Understand My ACCUPLACER Scores (200–300 Scale, 7 Skills Insight Bands & 1–8 WritePlacer Scale)', url: 'https://accuplacer.collegeboard.org/students/scores/understanding-scores' },
      { label: 'College Board — Getting ACCUPLACER Score Reports', url: 'https://accuplacer.collegeboard.org/students/scores/getting-scores' },
    ],
    lastVerified: '2026-12-04',
  },
  ...WAVE10C_STANDALONE_EXAMS,
  ...WAVE12C_STANDALONE_EXAMS,
  ...WAVE13C_STANDALONE_EXAMS,
  ...WAVE14C_STANDALONE_EXAMS,
  ...WAVE15C_STANDALONE_EXAMS,
  ...WAVE16C_STANDALONE_EXAMS,
  ...WAVE17C_STANDALONE_EXAMS,
  ...WAVE18C_STANDALONE_EXAMS,
  ...WAVE19C_STANDALONE_EXAMS,
  ...WAVE20C_STANDALONE_EXAMS,
  ...WAVE21C_STANDALONE_EXAMS,
  ...WAVE22C_STANDALONE_EXAMS,
  ...WAVE23C_STANDALONE_EXAMS,
  ...WAVE24C_STANDALONE_EXAMS,
  ...WAVE25C_STANDALONE_EXAMS,
  ...WAVE26C_STANDALONE_EXAMS,
  ...WAVE27C_STANDALONE_EXAMS,
  ...WAVE28C_STANDALONE_EXAMS,
  ...WAVE29C_STANDALONE_EXAMS,
  ...WAVE30C_STANDALONE_EXAMS,
  ...WAVE31C_STANDALONE_EXAMS,
  ...WAVE32C_STANDALONE_EXAMS,
  ...WAVE33C_STANDALONE_EXAMS,
  ...WAVE34C_STANDALONE_EXAMS,
  ...WAVE35C_STANDALONE_EXAMS,
  ...WAVE36C_STANDALONE_EXAMS,
  ...WAVE37C_STANDALONE_EXAMS,
  ...WAVE38C_STANDALONE_EXAMS,
];

const WAVE8C_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  hkdse: ['education-university-of-hong-kong'],
  'international-baccalaureate': [
    'education-university-of-hong-kong',
    'fudan-university',
    'robert-gordon-university',
    'university-of-brighton',
    'bimm-university',
  ],
  ielts: [
    'education-university-of-hong-kong',
    'kobe-university',
    'kanazawa-university',
    'okayama-university',
    'tokyo-metropolitan-university',
    'hitotsubashi-university',
    'kyung-hee-university',
    'chung-ang-university',
    'sejong-university',
    'konkuk-university',
    'hongik-university',
    'kyungpook-national-university',
    'ajou-university',
    'national-taiwan-university-of-science-and-technology',
    'national-sun-yat-sen-university',
    'national-chung-hsing-university',
    'fudan-university',
    'sun-yat-sen-university',
    'medical-university-of-innsbruck',
    'mci-the-entrepreneurial-school',
    'hogent-university-of-applied-sciences-and-arts',
    'artevelde-university-of-applied-sciences',
    'robert-gordon-university',
    'north-east-scotland-college',
    'university-of-brighton',
    'bimm-university',
    'ipu-new-zealand',
    'university-of-nebraska-medical-center',
    'new-brunswick-community-college',
    'city-university-ajman',
  ],
  toefl: [
    'education-university-of-hong-kong',
    'kobe-university',
    'kanazawa-university',
    'okayama-university',
    'tokyo-metropolitan-university',
    'hitotsubashi-university',
    'kyung-hee-university',
    'chung-ang-university',
    'sejong-university',
    'konkuk-university',
    'hongik-university',
    'kyungpook-national-university',
    'ajou-university',
    'national-taiwan-university-of-science-and-technology',
    'national-sun-yat-sen-university',
    'national-chung-hsing-university',
    'fudan-university',
    'sun-yat-sen-university',
    'medical-university-of-innsbruck',
    'mci-the-entrepreneurial-school',
    'hogent-university-of-applied-sciences-and-arts',
    'artevelde-university-of-applied-sciences',
    'robert-gordon-university',
    'university-of-brighton',
    'bimm-university',
    'ipu-new-zealand',
    'university-of-nebraska-medical-center',
    'new-brunswick-community-college',
    'city-university-ajman',
  ],
  eju: [
    'kobe-university',
    'kanazawa-university',
    'okayama-university',
    'tokyo-metropolitan-university',
    'hitotsubashi-university',
  ],
  jlpt: [
    'kobe-university',
    'kanazawa-university',
    'okayama-university',
    'tokyo-metropolitan-university',
    'hitotsubashi-university',
  ],
  gmat: [
    'kobe-university',
    'hitotsubashi-university',
    'national-sun-yat-sen-university',
    'iim-shillong',
  ],
  gre: [
    'hitotsubashi-university',
    'university-of-nebraska-medical-center',
    'iim-shillong',
  ],
  'csat-suneung': [
    'kyung-hee-university',
    'chung-ang-university',
    'sejong-university',
    'konkuk-university',
    'hongik-university',
    'kyungpook-national-university',
    'ajou-university',
  ],
  topik: [
    'kyung-hee-university',
    'chung-ang-university',
    'sejong-university',
    'konkuk-university',
    'hongik-university',
    'kyungpook-national-university',
    'ajou-university',
  ],
  'pte-academic': [
    'sejong-university',
    'konkuk-university',
    'kyungpook-national-university',
    'robert-gordon-university',
    'university-of-brighton',
    'bimm-university',
    'ipu-new-zealand',
    'new-brunswick-community-college',
  ],
  'duolingo-english-test': ['sejong-university', 'new-brunswick-community-college'],
  tocfl: [
    'national-taiwan-university-of-science-and-technology',
    'national-sun-yat-sen-university',
    'national-chung-hsing-university',
  ],
  toeic: [
    'national-taiwan-university-of-science-and-technology',
    'national-sun-yat-sen-university',
    'national-chung-hsing-university',
  ],
  hsk: ['fudan-university', 'sun-yat-sen-university'],
  osd: ['medical-university-of-innsbruck', 'mci-the-entrepreneurial-school'],
  testdaf: ['medical-university-of-innsbruck', 'mci-the-entrepreneurial-school'],
  dsh: ['medical-university-of-innsbruck'],
  'cambridge-c1-advanced': [
    'medical-university-of-innsbruck',
    'mci-the-entrepreneurial-school',
    'hogent-university-of-applied-sciences-and-arts',
    'artevelde-university-of-applied-sciences',
  ],
  'cambridge-b2-first': [
    'hogent-university-of-applied-sciences-and-arts',
    'artevelde-university-of-applied-sciences',
  ],
  'scottish-highers': [
    'robert-gordon-university',
    'north-east-scotland-college',
    'university-of-brighton',
  ],
  'a-levels': [
    'robert-gordon-university',
    'north-east-scotland-college',
    'university-of-brighton',
    'bimm-university',
  ],
  ucat: ['university-of-brighton'],
  'ncea-ue': ['ipu-new-zealand'],
  mcat: ['university-of-nebraska-medical-center'],
  dat: ['university-of-nebraska-medical-center'],
  cael: ['new-brunswick-community-college'],
  emsat: ['city-university-ajman'],
  cat: ['iim-shillong', 'nfsu-gandhinagar'],
  ipmat: ['iim-shillong'],
  gate: ['iim-shillong', 'nfsu-gandhinagar'],
  'ugc-net': ['iim-shillong'],
  'jee-main': ['nfsu-gandhinagar'],
  clat: ['nfsu-gandhinagar'],
  'cuet-ug': ['nfsu-gandhinagar'],
  'cuet-pg': ['nfsu-gandhinagar'],
};

const WAVE9C_EXAM_ACCEPTING: Record<string, readonly string[]> = {
  'a-levels': [
    'the-sheffield-college',
    'newcastle-college',
    'cambridge-school-of-visual-and-performing-arts',
  ],
  'international-baccalaureate': ['cambridge-school-of-visual-and-performing-arts'],
  'irish-leaving-certificate': ['galway-business-school'],
  ielts: [
    'bristol-old-vic-theatre-school',
    'newcastle-college',
    'cambridge-school-of-visual-and-performing-arts',
    'galway-business-school',
    'academy-canada',
  ],
  toefl: [
    'newcastle-college',
    'cambridge-school-of-visual-and-performing-arts',
    'galway-business-school',
    'academy-canada',
  ],
  'pte-academic': [
    'newcastle-college',
    'cambridge-school-of-visual-and-performing-arts',
    'galway-business-school',
  ],
  'duolingo-english-test': ['galway-business-school'],
  toeic: ['galway-business-school'],
  'cambridge-b2-first': [
    'newcastle-college',
    'cambridge-school-of-visual-and-performing-arts',
  ],
  'cambridge-c1-advanced': [
    'newcastle-college',
    'cambridge-school-of-visual-and-performing-arts',
  ],
  cael: ['academy-canada'],
  'cuet-ug': ['university-of-allahabad', 'devi-ahilya-vishwavidyalaya'],
  'cuet-pg': ['devi-ahilya-vishwavidyalaya'],
  gate: ['government-engineering-college-kozhikode'],
  'ugc-net': ['devi-ahilya-vishwavidyalaya', 'university-of-allahabad'],
  'csir-net': ['devi-ahilya-vishwavidyalaya', 'university-of-allahabad'],
  keam: ['government-engineering-college-kozhikode'],
};

const WAVE10C_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  sat: ['rochester-institute-of-technology'],
  act: ['rochester-institute-of-technology'],
  gre: ['rochester-institute-of-technology'],
  accuplacer: ['monroe-community-college'],
  'a-levels': ['euro-university-of-bahrain'],
  'international-baccalaureate': ['euro-university-of-bahrain', 'southern-cross-university'],
  ielts: [
    'rochester-institute-of-technology',
    'monroe-community-college',
    'rotterdam-university-of-applied-sciences',
    'codarts-rotterdam',
    'hu-university-of-applied-sciences-utrecht',
    'hku-university-of-the-arts-utrecht',
    'national-kaohsiung-university-of-science-and-technology',
    'national-university-of-kaohsiung',
    'samarkand-state-university',
    'samarkand-institute-of-economics-and-service',
    'arabian-gulf-university',
    'euro-university-of-bahrain',
  ],
  toefl: [
    'rochester-institute-of-technology',
    'monroe-community-college',
    'rotterdam-university-of-applied-sciences',
    'codarts-rotterdam',
    'hu-university-of-applied-sciences-utrecht',
    'hku-university-of-the-arts-utrecht',
    'national-kaohsiung-university-of-science-and-technology',
    'national-university-of-kaohsiung',
    'samarkand-state-university',
    'samarkand-institute-of-economics-and-service',
    'arabian-gulf-university',
    'euro-university-of-bahrain',
  ],
  'pte-academic': [
    'rochester-institute-of-technology',
    'euro-university-of-bahrain',
  ],
  'duolingo-english-test': [
    'rochester-institute-of-technology',
    'euro-university-of-bahrain',
  ],
  'cambridge-c1-advanced': [
    'rotterdam-university-of-applied-sciences',
    'hu-university-of-applied-sciences-utrecht',
    'euro-university-of-bahrain',
  ],
  tocfl: [
    'national-kaohsiung-university-of-science-and-technology',
    'national-university-of-kaohsiung',
  ],
  toeic: [
    'national-kaohsiung-university-of-science-and-technology',
    'national-university-of-kaohsiung',
  ],
};

const WAVE11C_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'international-baccalaureate': [
    'university-of-basel',
    'universite-libre-de-bruxelles',
    'rak-medical-and-health-sciences-university',
    'university-of-stirling-ras-al-khaimah',
    'osaka-seikei-university',
  ],
  tisus: ['royal-danish-academy'],
  'a-levels': ['ruskin-college'],
  'btec-nationals': ['ruskin-college'],
  emsat: ['rak-medical-and-health-sciences-university'],
  ielts: [
    'rak-medical-and-health-sciences-university',
    'university-of-stirling-ras-al-khaimah',
    'st-lawrence-college',
  ],
  toefl: [
    'rak-medical-and-health-sciences-university',
    'university-of-stirling-ras-al-khaimah',
    'st-lawrence-college',
  ],
  sat: [
    'rak-medical-and-health-sciences-university',
    'university-of-stirling-ras-al-khaimah',
  ],
  'pte-academic': [
    'university-of-stirling-ras-al-khaimah',
    'st-lawrence-college',
  ],
  'cambridge-c1-advanced': ['university-of-stirling-ras-al-khaimah'],
  cael: ['st-lawrence-college'],
  'duolingo-english-test': ['st-lawrence-college'],
  eju: ['osaka-university-of-economics', 'osaka-seikei-university'],
  jlpt: ['osaka-seikei-university'],
  clat: ['icfai-university-sikkim'],
  mat: ['icfai-university-sikkim'],
};

const WAVE12C_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'a-levels': ['arden-university'],
  'btec-nationals': ['arden-university'],
  ielts: [
    'arden-university',
    'cambrian-college',
    'college-boreal',
    'buffalo-state-university',
    'suny-erie-community-college',
    'geneva-graduate-institute',
    'hes-so-geneve',
    'chung-hua-university',
    'knrtu-kai',
  ],
  toefl: [
    'arden-university',
    'cambrian-college',
    'buffalo-state-university',
    'suny-erie-community-college',
    'geneva-graduate-institute',
    'chung-hua-university',
    'knrtu-kai',
  ],
  'pte-academic': ['cambrian-college'],
  'duolingo-english-test': ['cambrian-college', 'buffalo-state-university'],
  'tef-canada': ['college-boreal'],
  'delf-dalf': ['college-boreal', 'hes-so-geneve'],
  sat: ['buffalo-state-university'],
  act: ['buffalo-state-university'],
  ged: ['suny-erie-community-college'],
  accuplacer: ['suny-erie-community-college'],
  'cambridge-c1-advanced': ['geneva-graduate-institute'],
  'cambridge-c2-proficiency': ['geneva-graduate-institute'],
  'international-baccalaureate': ['hes-so-geneve'],
  'ncea-ue': ['te-wananga-o-aotearoa'],
  tocfl: ['chung-hua-university'],
  toeic: ['chung-hua-university'],
  torfl: ['knrtu-kai', 'kazan-state-medical-university'],
  'jee-advanced': ['iist-thiruvananthapuram'],
  gate: ['iist-thiruvananthapuram'],
  'ugc-net': ['iist-thiruvananthapuram', 'university-of-kerala'],
  'csir-net': ['iist-thiruvananthapuram', 'university-of-kerala'],
  jest: ['iist-thiruvananthapuram'],
  keam: ['university-of-kerala'],
  cat: ['university-of-kerala', 'cusat-kochi'],
  cmat: ['university-of-kerala', 'cusat-kochi'],
};

const WAVE13B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'a-levels': ['bath-spa-university', 'bath-college'],
  'btec-nationals': ['bath-spa-university', 'bath-college'],
  'international-baccalaureate': [
    'bath-spa-university',
    'university-of-lausanne',
    'ehl-hospitality-business-school',
    'fraser-international-college',
    'griffith-college-australia',
  ],
  ielts: [
    'bath-spa-university',
    'bath-college',
    'university-of-lausanne',
    'ehl-hospitality-business-school',
    'fraser-international-college',
    'perimeter-institute',
    'minneapolis-college',
    'dunwoody-college-of-technology',
    'griffith-college-australia',
    'envirotech-education',
    'chungnam-national-university',
    'hanbat-national-university',
  ],
  toefl: [
    'bath-spa-university',
    'university-of-lausanne',
    'ehl-hospitality-business-school',
    'fraser-international-college',
    'perimeter-institute',
    'minneapolis-college',
    'dunwoody-college-of-technology',
    'griffith-college-australia',
    'chungnam-national-university',
    'hanbat-national-university',
  ],
  'pte-academic': [
    'bath-spa-university',
    'fraser-international-college',
    'griffith-college-australia',
  ],
  'duolingo-english-test': ['fraser-international-college'],
  'delf-dalf': ['university-of-lausanne', 'ehl-hospitality-business-school'],
  'tef-etudes': ['university-of-lausanne'],
  'cambridge-c1-advanced': ['ehl-hospitality-business-school'],
  gmat: [
    'ehl-hospitality-business-school',
    'iihmr-university-jaipur',
    'manipal-university-jaipur',
  ],
  gre: ['perimeter-institute'],
  ged: ['minneapolis-college', 'dunwoody-college-of-technology'],
  accuplacer: ['minneapolis-college'],
  act: ['minneapolis-college', 'dunwoody-college-of-technology'],
  sat: ['minneapolis-college', 'dunwoody-college-of-technology'],
  atar: ['griffith-college-australia'],
  'csat-suneung': ['chungnam-national-university', 'hanbat-national-university'],
  topik: ['chungnam-national-university', 'hanbat-national-university'],
  torfl: ['nnstu-alekseev', 'minin-university'],
  cat: ['iihmr-university-jaipur', 'manipal-university-jaipur'],
  xat: ['iihmr-university-jaipur', 'manipal-university-jaipur'],
  cmat: ['iihmr-university-jaipur', 'manipal-university-jaipur'],
  mat: ['iihmr-university-jaipur', 'manipal-university-jaipur'],
  'ugc-net': ['iihmr-university-jaipur', 'manipal-university-jaipur'],
  'manipal-met': ['manipal-university-jaipur'],
  'jee-main': ['manipal-university-jaipur'],
  nata: ['manipal-university-jaipur'],
  clat: ['manipal-university-jaipur'],
  gate: ['manipal-university-jaipur'],
  'cuet-ug': ['manipal-university-jaipur'],
};

const WAVE13C_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'btec-nationals': ['university-of-brighton'],
  'cambridge-c1-advanced': ['university-of-saskatchewan', 'sait'],
};

const WAVE14B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'irish-leaving-certificate': ['griffith-college-cork'],
  ielts: [
    'fontys-university-of-applied-sciences',
    'columbus-state-community-college',
    'franklin-university',
  ],
  toefl: [
    'oiart-london',
    'fontys-university-of-applied-sciences',
    'columbus-state-community-college',
    'franklin-university',
  ],
  toeic: ['fontys-university-of-applied-sciences'],
  'pte-academic': [
    'oiart-london',
    'fontys-university-of-applied-sciences',
    'franklin-university',
  ],
  'duolingo-english-test': ['franklin-university'],
  accuplacer: ['franklin-university'],
  'cambridge-c1-advanced': [
    'oiart-london',
    'fontys-university-of-applied-sciences',
    'franklin-university',
  ],
  act: ['columbus-state-community-college'],
  sat: ['columbus-state-community-college'],
  'ege-russia': ['vladivostok-state-university', 'pacific-state-medical-university'],
  torfl: ['vladivostok-state-university', 'pacific-state-medical-university'],
  'jee-main': ['iiit-lucknow'],
  gate: ['iiit-lucknow'],
  'cuet-pg': ['iiit-lucknow'],
};

const WAVE14C_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  ged: ['nevada-state-university'],
  testdaf: ['hm-munich'],
  dsh: ['hm-munich'],
  osd: ['hm-munich'],
  ielts: ['hm-munich'],
  toefl: ['hm-munich'],
  toeic: ['hm-munich'],
  'pte-academic': ['hm-munich'],
  'cambridge-b2-first': ['hm-munich'],
  'international-baccalaureate': ['first-nations-university-of-canada'],
  'ap-exams': ['first-nations-university-of-canada'],
};

const WAVE15B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'a-levels': ['york-college-university-centre'],
  'jee-main': ['dit-university'],
  nata: ['dit-university'],
  gate: ['dit-university'],
  cat: ['dit-university'],
  mat: ['dit-university'],
  cmat: ['dit-university'],
  'cuet-ug': ['dit-university'],
};

const WAVE16B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'a-levels': ['norwich-university-of-the-arts', 'city-college-norwich'],
  'german-abitur': ['university-of-education-freiburg'],
  sat: ['texas-a-and-m-university-san-antonio'],
  act: ['texas-a-and-m-university-san-antonio'],
  gate: ['bit-sindri'],
  'ugc-net': ['binod-bihari-mahto-koyalanchal-university'],
};

const WAVE17B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'german-abitur': ['heidelberg-university-of-education'],
  sat: ['harvey-mudd-college'],
  act: ['harvey-mudd-college'],
  toefl: ['harvey-mudd-college'],
  ielts: ['harvey-mudd-college'],
  'duolingo-english-test': ['harvey-mudd-college'],
  'cuet-ug': ['hbtu-kanpur'],
};

const WAVE18B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  enem: ['instituto-superior-miguel-torga'],
  ielts: ['universiti-kuala-lumpur'],
  toefl: ['universiti-kuala-lumpur'],
  'common-test-japan': ['kanazawa-college-of-art', 'kanazawa-gakuin-university'],
  'jee-main': ['mmmut-gorakhpur'],
  'cuet-ug': ['mmmut-gorakhpur'],
  'cuet-pg': ['mmmut-gorakhpur'],
  gate: ['mmmut-gorakhpur'],
};

const WAVE19B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'a-levels': ['nottingham-college', 'zuyd-university-of-applied-sciences'],
  'btec-nationals': ['nottingham-college'],
  'international-baccalaureate': ['zuyd-university-of-applied-sciences'],
  'german-abitur': ['zuyd-university-of-applied-sciences'],
  ossd: ['st-clair-college-windsor'],
  toefl: ['san-diego-miramar-college', 'north-carolina-central-university'],
  ielts: ['north-carolina-central-university'],
  'pte-academic': ['north-carolina-central-university'],
  'duolingo-english-test': ['north-carolina-central-university'],
  sat: ['north-carolina-central-university'],
  'neet-ug': ['srinivas-university-mangaluru'],
  'neet-pg': ['srinivas-university-mangaluru'],
  kcet: ['srinivas-university-mangaluru'],
};

const WAVE20B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  ielts: [
    'ihe-delft-institute-for-water-education',
    'inholland-university-of-applied-sciences-delft',
    'lawson-state-community-college',
    'southern-university-and-am-college',
  ],
  toefl: [
    'ihe-delft-institute-for-water-education',
    'inholland-university-of-applied-sciences-delft',
    'lawson-state-community-college',
  ],
  toeic: [
    'ihe-delft-institute-for-water-education',
    'inholland-university-of-applied-sciences-delft',
  ],
  'pte-academic': [
    'ihe-delft-institute-for-water-education',
    'inholland-university-of-applied-sciences-delft',
  ],
  'cambridge-b2-first': [
    'ihe-delft-institute-for-water-education',
    'inholland-university-of-applied-sciences-delft',
  ],
  'cambridge-c1-advanced': [
    'ihe-delft-institute-for-water-education',
    'inholland-university-of-applied-sciences-delft',
  ],
  'cambridge-c2-proficiency': [
    'ihe-delft-institute-for-water-education',
    'inholland-university-of-applied-sciences-delft',
  ],
  'international-baccalaureate': ['inholland-university-of-applied-sciences-delft'],
  'staatsexamen-nt2': ['inholland-university-of-applied-sciences-delft'],
  ossd: ['durham-college'],
  ged: ['jefferson-state-community-college', 'lawson-state-community-college'],
  lsat: ['southern-university-law-center'],
  jlpt: ['okayama-university-of-science', 'shujitsu-university'],
  eju: ['okayama-university-of-science'],
  'bjt-japanese': ['okayama-university-of-science'],
  'j-test-japanese': ['okayama-university-of-science'],
  'nat-test-japanese': ['okayama-university-of-science'],
};

const WAVE21B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  ielts: [
    'university-of-cumbria',
    'higher-colleges-of-technology-al-ain',
    'essex-county-college',
    'san-jose-city-college',
    'shanghai-jiao-tong-university',
  ],
  toefl: [
    'essex-county-college',
    'san-jose-city-college',
    'shanghai-jiao-tong-university',
  ],
  'duolingo-english-test': ['shanghai-jiao-tong-university'],
  sat: ['shanghai-jiao-tong-university'],
  act: ['shanghai-jiao-tong-university'],
  'a-levels': ['shanghai-jiao-tong-university'],
  hsk: ['shanghai-jiao-tong-university'],
  emsat: ['higher-colleges-of-technology-al-ain'],
  'finnish-matriculation-exam': ['laurea-university-of-applied-sciences'],
  'yki-finland': ['laurea-university-of-applied-sciences'],
};

const WAVE22B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  atar: ['uow-college-australia'],
  'nsw-hsc': ['uow-college-australia'],
  'international-baccalaureate': ['uow-college-australia'],
  gmat: ['vlerick-business-school-leuven'],
  gre: ['vlerick-business-school-leuven'],
  clat: ['dharmashastra-national-law-university-jabalpur'],
};

const WAVE23B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  sat: ['salt-lake-community-college', 'westminster-university-utah', 'meredith-college', 'bml-munjal-university'],
  act: ['salt-lake-community-college', 'westminster-university-utah', 'meredith-college'],
  toefl: ['westminster-university-utah'],
  ielts: ['westminster-university-utah'],
  'pte-academic': ['westminster-university-utah'],
  'duolingo-english-test': ['westminster-university-utah'],
  gre: ['westminster-university-utah', 'bml-munjal-university'],
  cat: ['bml-munjal-university'],
  gmat: ['bml-munjal-university'],
  cmat: ['bml-munjal-university'],
  xat: ['bml-munjal-university'],
  clat: ['bml-munjal-university'],
  'cuet-ug': ['bml-munjal-university', 'lnipe-gwalior'],
  'cuet-pg': ['lnipe-gwalior'],
};

const WAVE24B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'a-levels': ['performance-preparation-academy-guildford'],
  'btec-nationals': ['performance-preparation-academy-guildford'],
  ged: ['cleveland-institute-of-art'],
  toefl: ['cleveland-institute-of-art'],
  ielts: ['cleveland-institute-of-art'],
  'duolingo-english-test': ['cleveland-institute-of-art'],
  sat: ['cleveland-institute-of-art'],
  act: ['cleveland-institute-of-art', 'florida-a-and-m-university'],
};

const WAVE25B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  mcat: ['medical-university-of-south-carolina'],
  dat: ['medical-university-of-south-carolina'],
  gre: ['medical-university-of-south-carolina'],
  gmat: ['medical-university-of-south-carolina'],
  toefl: [
    'medical-university-of-south-carolina',
    'south-college-knoxville',
    'college-for-creative-studies',
  ],
  sat: [
    'medical-university-of-south-carolina',
    'art-academy-of-cincinnati',
    'south-college-knoxville',
  ],
  act: [
    'medical-university-of-south-carolina',
    'art-academy-of-cincinnati',
    'south-college-knoxville',
  ],
  clep: ['medical-university-of-south-carolina'],
  'ap-exams': [
    'art-academy-of-cincinnati',
    'wayne-county-community-college-district',
  ],
  'international-baccalaureate': ['art-academy-of-cincinnati'],
  ged: [
    'south-college-knoxville',
    'college-for-creative-studies',
    'wayne-county-community-college-district',
  ],
  ielts: ['college-for-creative-studies'],
  'duolingo-english-test': ['college-for-creative-studies'],
  'pte-academic': ['college-for-creative-studies'],
  accuplacer: ['wayne-county-community-college-district'],
  nata: ['thiagarajar-college-of-engineering-madurai'],
};

const WAVE26B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  ged: [
    'central-new-mexico-community-college',
    'maine-college-of-art-and-design',
    'tulsa-community-college',
  ],
  hiset: [
    'central-new-mexico-community-college',
    'southwestern-indian-polytechnic-institute',
    'maine-college-of-art-and-design',
    'tulsa-community-college',
  ],
  lsat: ['university-of-maine-school-of-law'],
  toefl: ['university-of-maine-school-of-law'],
  ielts: ['university-of-maine-school-of-law'],
  act: ['tulsa-community-college'],
  sat: ['tulsa-community-college'],
  'ap-eapcet': ['spmvv-tirupati'],
};

const WAVE27B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'a-levels': ['gower-college-swansea'],
  ielts: ['gower-college-swansea'],
  ged: ['metropolitan-state-university', 'saint-paul-college'],
  'ap-exams': ['metropolitan-state-university'],
  toefl: ['ua-clinton-school-of-public-service'],
  ojee: ['vssut-burla-sambalpur'],
  'jee-main': ['vssut-burla-sambalpur'],
  gate: ['vssut-burla-sambalpur', 'kits-warangal'],
  'ts-eamcet': ['kits-warangal'],
};

const WAVE28B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  sat: ['university-of-advancing-technology'],
  act: ['university-of-advancing-technology'],
  ged: ['university-of-advancing-technology'],
  'jee-main': ['parala-maharaja-engineering-college-berhampur'],
  ojee: ['parala-maharaja-engineering-college-berhampur'],
};

const WAVE29B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  toefl: ['asia-university-taiwan', 'russell-sage-college', 'bryan-college-of-health-sciences'],
  ielts: ['asia-university-taiwan'],
  toeic: ['asia-university-taiwan'],
  sat: ['russell-sage-college', 'southeast-community-college'],
  act: ['southeast-community-college'],
  accuplacer: ['southeast-community-college'],
  ged: ['russell-sage-college', 'southeast-community-college', 'bryan-college-of-health-sciences'],
  'cuet-ug': ['assam-university-silchar'],
  'cuet-pg': ['assam-university-silchar'],
  mat: ['arka-jain-university-jamshedpur'],
};

const WAVE30B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  ged: [
    'austin-community-college-district',
    'pima-medical-institute-tucson',
    'alaska-pacific-university',
    'charter-college-anchorage',
  ],
  sat: ['transylvania-university'],
  act: ['pima-medical-institute-tucson', 'transylvania-university'],
  toefl: ['texas-health-and-science-university', 'transylvania-university', 'alaska-pacific-university'],
  ielts: ['texas-health-and-science-university', 'transylvania-university', 'alaska-pacific-university'],
  'duolingo-english-test': ['texas-health-and-science-university'],
  'cuet-pg': ['central-university-of-punjab-bathinda'],
  'cuet-ug': ['central-university-of-punjab-bathinda'],
  'ap-eapcet': ['g-pulla-reddy-engineering-college-kurnool'],
  gate: ['g-pulla-reddy-engineering-college-kurnool'],
};

const WAVE31B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  accuplacer: ['wsu-tech', 'western-dakota-technical-college'],
  clep: ['wsu-tech'],
  mcat: ['kansas-health-science-university'],
  act: ['western-dakota-technical-college'],
  sat: ['western-dakota-technical-college'],
  ged: [
    'western-dakota-technical-college',
    'mountwest-community-and-technical-college',
    'amerion-college',
  ],
  toefl: [
    'western-dakota-technical-college',
    'bau-international-university-batumi',
    'avicenna-batumi-medical-university',
  ],
  ielts: [
    'western-dakota-technical-college',
    'bau-international-university-batumi',
    'avicenna-batumi-medical-university',
  ],
  'pte-academic': ['bau-international-university-batumi'],
  'une-georgia': [
    'bau-international-university-batumi',
    'avicenna-batumi-medical-university',
  ],
  'neet-ug': ['bau-international-university-batumi'],
  'jee-main': ['coer-university-roorkee'],
};

const WAVE32B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  ielts: ['abdullah-al-salem-university'],
  toefl: ['abdullah-al-salem-university'],
  topik: ['taegu-science-university'],
  cat: ['sir-padampat-singhania-university-udaipur'],
  xat: ['sir-padampat-singhania-university-udaipur'],
  gmat: ['sir-padampat-singhania-university-udaipur'],
  gate: ['sir-padampat-singhania-university-udaipur'],
  'ugc-net': ['sir-padampat-singhania-university-udaipur'],
  'csir-net': ['sir-padampat-singhania-university-udaipur'],
  'neet-ug': ['government-medical-college-amritsar'],
  'neet-pg': ['government-medical-college-amritsar'],
};

const WAVE33B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  'ap-eapcet': ['sasi-institute-of-technology-and-engineering-tadepalligudem'],
  gate: ['sasi-institute-of-technology-and-engineering-tadepalligudem'],
  'jee-main': ['bkbiet-pilani'],
  niftee: ['nift-raebareli'],
};

const WAVE34B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  sat: ['university-of-colorado-denver', 'university-of-denver', 'university-of-richmond'],
  act: ['university-of-colorado-denver', 'university-of-denver', 'university-of-richmond'],
  ged: ['metropolitan-state-university-of-denver'],
  'common-test-japan': ['kanagawa-university'],
  'jee-main': ['jiit-noida'],
  'gat-b': ['jiit-noida'],
  'cuet-ug': ['amity-university-noida', 'fddi-noida'],
  'cuet-pg': ['fddi-noida'],
  uceed: ['fddi-noida'],
  ceed: ['fddi-noida'],
  cat: ['fddi-noida'],
  mat: ['fddi-noida'],
};

const WAVE35B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  sat: ['clark-university', 'worcester-state-university', 'university-of-south-florida', 'university-of-tampa'],
  act: ['clark-university', 'worcester-state-university', 'university-of-south-florida', 'university-of-tampa'],
  clt: ['university-of-south-florida'],
  ged: ['university-of-tampa'],
  gre: ['worcester-polytechnic-institute'],
  gmat: ['worcester-polytechnic-institute'],
  'german-abitur': ['university-of-cologne', 'th-koln', 'german-sport-university-cologne'],
  topik: ['pusan-national-university'],
  toefl: ['worcester-polytechnic-institute', 'clark-university', 'worcester-state-university', 'pusan-national-university'],
  ielts: ['worcester-polytechnic-institute', 'clark-university', 'worcester-state-university', 'pusan-national-university'],
  'duolingo-english-test': ['worcester-polytechnic-institute', 'clark-university'],
  'pte-academic': ['clark-university'],
  'jee-main': ['gati-shakti-vishwavidyalaya'],
  'cuet-ug': ['central-university-of-gujarat'],
  'cuet-pg': ['gati-shakti-vishwavidyalaya', 'central-university-of-gujarat'],
  cat: ['gati-shakti-vishwavidyalaya'],
  xat: ['gati-shakti-vishwavidyalaya'],
  mat: ['gati-shakti-vishwavidyalaya'],
};

const WAVE36B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  sat: ['syracuse-university', 'university-of-texas-at-el-paso'],
  act: ['syracuse-university', 'university-of-texas-at-el-paso'],
  ged: ['onondaga-community-college', 'university-of-texas-at-el-paso', 'el-paso-community-college'],
  toefl: ['university-of-texas-at-el-paso', 'el-paso-community-college'],
  'pte-academic': ['university-of-texas-at-el-paso'],
  mcat: ['texas-tech-health-el-paso'],
  'german-abitur': ['university-of-hohenheim'],
  testdaf: ['hft-stuttgart'],
  eju: ['prefectural-university-of-kumamoto'],
};

const WAVE37B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  toefl: ['albany-law-school', 'suny-korea'],
  ielts: ['albany-law-school', 'suny-korea'],
  mcat: ['ut-southwestern-medical-center'],
  casper: ['ut-southwestern-medical-center'],
  sat: ['university-of-north-texas-at-dallas', 'dallas-college'],
  act: ['university-of-north-texas-at-dallas', 'dallas-college'],
  ged: ['university-of-north-texas-at-dallas'],
  gre: ['suny-korea'],
  kcet: ['nie-mysuru', 'vvce-mysuru'],
  'comedk-uget': ['nie-mysuru', 'vvce-mysuru'],
  'jee-main': ['nie-mysuru'],
  gate: ['nie-mysuru', 'vvce-mysuru'],
  cmat: ['vvce-mysuru'],
  gmat: ['nie-mysuru'],
  'neet-ug': ['dyp-education-society-kolhapur'],
};

const WAVE38B_EXAM_ACCEPTING: Readonly<Record<string, readonly string[]>> = {
  gmat: ['hhl-leipzig'],
  gre: ['hhl-leipzig'],
  topik: ['chonnam-national-university'],
  'neet-pg': ['bims-belagavi'],
  gate: ['sastra-deemed-university-thanjavur', 'pmist-thanjavur'],
  'jee-main': ['pmist-thanjavur'],
  nata: ['pmist-thanjavur'],
  'cuet-ug': ['pmist-thanjavur'],
  cat: ['pmist-thanjavur'],
  mat: ['pmist-thanjavur'],
  tancet: ['pmist-thanjavur'],
};

export const ENTRANCE_EXAMS: EntranceExam[] = RAW_ENTRANCE_EXAMS.map((exam) => {
  const pre11 = [
    ...(WAVE8C_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE9C_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE10C_EXAM_ACCEPTING[exam.slug] ?? []),
  ];
  const w11 = [
    ...(WAVE11C_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE12C_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE13B_EXAM_ACCEPTING[exam.slug] ?? []),
  ];
  const w14 = [
    ...(WAVE13C_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE14B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE14C_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE15B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE16B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE17B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE18B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE19B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE20B_EXAM_ACCEPTING[exam.slug] ?? []),
  ];
  const w21 = [
    ...(WAVE21B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE22B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE23B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE24B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE25B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE26B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE27B_EXAM_ACCEPTING[exam.slug] ?? []),
  ];
  const w28 = [
    ...(WAVE28B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE29B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE30B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE31B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE32B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE33B_EXAM_ACCEPTING[exam.slug] ?? []),
  ];
  const w34 = [
    ...(WAVE34B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE35B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE36B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE37B_EXAM_ACCEPTING[exam.slug] ?? []),
    ...(WAVE38B_EXAM_ACCEPTING[exam.slug] ?? []),
  ];
  if (
    pre11.length === 0 &&
    w11.length === 0 &&
    w14.length === 0 &&
    w21.length === 0 &&
    w28.length === 0 &&
    w34.length === 0
  ) {
    return exam;
  }
  const merged = [...exam.collegesAccepting];
  let preChanged = false;
  let w11Changed = false;
  let w14Changed = false;
  let w21Changed = false;
  let w28Changed = false;
  let w34Changed = false;
  for (const id of pre11) {
    if (!merged.includes(id)) {
      merged.push(id);
      preChanged = true;
    }
  }
  for (const id of w11) {
    if (!merged.includes(id)) {
      merged.push(id);
      w11Changed = true;
    }
  }
  for (const id of w14) {
    if (!merged.includes(id)) {
      merged.push(id);
      w14Changed = true;
    }
  }
  for (const id of w21) {
    if (!merged.includes(id)) {
      merged.push(id);
      w21Changed = true;
    }
  }
  for (const id of w28) {
    if (!merged.includes(id)) {
      merged.push(id);
      w28Changed = true;
    }
  }
  for (const id of w34) {
    if (!merged.includes(id)) {
      merged.push(id);
      w34Changed = true;
    }
  }
  if (!preChanged && !w11Changed && !w14Changed && !w21Changed && !w28Changed && !w34Changed) return exam;
  const targetDate = w34Changed
    ? '2026-12-16'
    : w28Changed
      ? '2026-12-15'
      : w21Changed
        ? '2026-12-14'
        : w14Changed
          ? '2026-12-13'
          : w11Changed
            ? '2026-12-07'
            : '2026-12-06';
  return {
    ...exam,
    collegesAccepting: merged,
    ...(exam.lastVerified && exam.lastVerified < targetDate
      ? { contentUpdated: targetDate }
      : {}),
  };
});

export const getExamBySlug = (slug: string) =>
  ENTRANCE_EXAMS.find((e) => e.slug === slug);

export const EXAMS_BY_REGION = (region: ExamRegion) =>
  ENTRANCE_EXAMS.filter((e) => e.region === region);

export const EXAMS_BY_DOMAIN = (domain: ExamDomain) =>
  ENTRANCE_EXAMS.filter((e) => e.domain === domain);
