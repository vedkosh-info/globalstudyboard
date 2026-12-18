// Wave 35A expansion — reviewed programme eligibility profiles for all 17 Wave 34B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations and Austria
// (Swansea University [UK & Ireland], University of Regina [Canada], Federation University
// Australia [Australia & NZ], BITS Pilani Dubai Campus [Middle East], Moscow Polytechnic
// University [Russia & CIS], and University of Vienna [Europe]) for full 9/9 destination parity
// (23 net-new routes: 600 -> 623 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-16.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave35a = '2026-12-16';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 34B (17 institutions — live HTTP 200 official URLs in wave35a-consolidated-provenance.json)
const cudenverAdm = 'https://www.cudenver.edu/admissions';
const msudenverFirst = 'https://www.msudenver.edu/admissions/student-types/first-time-college-student/';
const msudenverIntl = 'https://www.msudenver.edu/admissions/student-types/international-student/';
const duUg = 'https://www.du.edu/admission-aid/undergraduate/how-to-apply';
const duGrad = 'https://www.du.edu/admission-aid/graduate';
const vcuFirst = 'https://admissions.vcu.edu/apply-to-vcu/undergraduate/first-year/';
const richmondProc = 'https://admission.richmond.edu/process/index.html';
const richmondTest = 'https://admission.richmond.edu/process/materials/test-optional.html';
const reynoldsPathways = 'https://www.reynolds.edu/programs/career-pathways.html';
const reynoldsTuition = 'https://www.reynolds.edu/pay_for_college/tuition.html';
const uhhBewerbung = 'https://www.uni-hamburg.de/en/campuscenter/bewerbung.html';
const uhhIntl = 'https://www.uni-hamburg.de/en/campuscenter/bewerbung/international.html';
const tuhhApp = 'https://www.tuhh.de/tuhh/en/studying/before-studying/application';
const hawIntl = 'https://www.haw-hamburg.de/en/international/international-students/applying-to-haw-hamburg/';
const hawFees = 'https://www.haw-hamburg.de/en/study/tuition-fees-living-expenses-and-scholarships/';
const ynuCollege = 'https://global.ynu.ac.jp/en/admissions/college_outline/';
const ynuEngGrad = 'https://global.ynu.ac.jp/en/admissions/allenglish/';
const ycuAdm = 'https://www.yokohama-cu.ac.jp/english/admissions/index.html';
const kanagawaApp = 'https://www.kanagawa-u.ac.jp/admissions/faculty/about_application/';
const kanagawaIntl = 'https://www.kanagawa-u.ac.jp/international/about/';
const jiitAdm = 'https://www.jiit.ac.in/prospective-student/admission/admission-procedures';
const amityFaq = 'https://www.amity.edu/faqsAdmission.aspx';
const amityGuide = 'https://www.amity.edu/admissions_guidelines.aspx';
const fddiProc = 'https://fddiindia.com/admission-process';
const fddiUgPg = 'https://fddiindia.com/Admission-in-UG&PG';
const rhgpgcAcad = 'https://rhgpgckashipur.ac.in/academic-courses/';
const rhgpgcProf = 'https://rhgpgckashipur.ac.in/professional-courses/';
const gpkashipurAbout = 'https://gpkashipur.in/about-us/';

// 6 Peer Destination Institutions (UK & Ireland, Canada, Australia & NZ, Middle East, Russia & CIS, Europe)
const swanseaIntlApply = 'https://www.swansea.ac.uk/international-students/international-student-courses/how-to-apply/';
const reginaUg = 'https://www.uregina.ca/admissions/undergraduate/index.html';
const reginaDeadlines = 'https://www.uregina.ca/admissions/undergraduate/deadlines.html';
const feduniKeyDates = 'https://www.federation.edu.au/apply/key-dates/';
const feduniIntl = 'https://www.federation.edu.au/study/information/international-students/';
const bitsDubaiBe = 'https://www.bits-dubai.ac.ae/admissions/be/';
const mospolyIntl = 'https://mospolytech.ru/en/postupayushchim/inostrannim-abiturientam/';
const viennaApply = 'https://studieren.univie.ac.at/en/applying-for-a-programme';
const viennaGerman = 'https://studieren.univie.ac.at/en/applying-for-a-programme/language-proficiency/german-language-proficiency';

export const WAVE35A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — University of Colorado Denver (Wave 34B) ───────────────────────
  {
    id: 'cu-denver-undergraduate-and-graduate-admissions',
    collegeSlug: 'university-of-colorado-denver',
    university: 'University of Colorado Denver',
    name: 'Undergraduate, Transfer, Graduate & International Admissions (2027 Deadlines)',
    region: 'usa',
    officialUrl: cudenverAdm,
    scope:
      'CU Denver published 2027 undergraduate deadlines (Spring Jan 1, Summer May 1, Fall Jul 15) alongside dedicated transfer, online, graduate, and international applicant categories.',
    intake: 'Spring, Summer & Fall 2027',
    reviewed: reviewedWave35a,
    rules: [
      ...from(cudenverAdm, [
        {
          id: 'cudenver-2027-deadlines-and-tracks',
          kind: 'confirm',
          title: 'Target the published 2027 undergraduate term deadline and admissions category',
          detail:
            'CU Denver publishes undergraduate application deadlines of January 1, 2027 (Spring 2027), May 1, 2027 (Summer 2027), and July 15, 2027 (Fall 2027) alongside first-year, transfer, online, non-degree, graduate, and international admissions pathways (published admitted-student profile averages: 3.5 GPA, 23.2 ACT Composite, 554 SAT Math, and 559 SAT Verbal).',
          action: 'Verify programme-specific deadlines and supporting documents directly with CU Denver Admissions',
        },
      ]),
    ],
  },

  // ── 2. USA — Metropolitan State University of Denver (Wave 34B) ─────────────
  {
    id: 'msu-denver-first-time-and-international-admissions',
    collegeSlug: 'metropolitan-state-university-of-denver',
    university: 'Metropolitan State University of Denver',
    name: 'First-Time Undergraduate & International Student Admissions (2027 Deadlines)',
    region: 'usa',
    officialUrl: msudenverFirst,
    scope:
      'MSU Denver domestic guaranteed-admission thresholds (2.0+ unweighted GPA or age 20+ with diploma/GED 145+ per section) and international applicant deadlines with USD 50 fee and literal English translations.',
    intake: 'Spring, Summer & Fall 2027',
    reviewed: reviewedWave35a,
    rules: [
      ...from(msudenverFirst, [
        {
          id: 'msudenver-domestic-guaranteed-route',
          kind: 'confirm',
          title: 'Apply free via Roadrunner or Common App and check guaranteed-admission rules',
          detail:
            'Domestic first-time students apply free through the Roadrunner Application or Common Application; guaranteed admission covers candidates with a 2.0+ unweighted high school GPA or learners age 20+ holding a high school diploma or GED score of 145+ on all four sections (Spring 2027 final and Summer/Fall 2027 priority deadline: January 5, 2027).',
          action: 'Submit your free Roadrunner or Common Application ahead of the January 5, 2027 priority deadline',
        },
      ]),
      ...from(msudenverIntl, [
        {
          id: 'msudenver-intl-fee-and-translations',
          kind: 'prepare',
          title: 'Prepare USD 50 international application fee and certified literal English translations',
          detail:
            'Undergraduate international applicants apply via the Roadrunner Application or Common Application with a USD 50 application fee, official secondary transcripts, and certified literal English translations for non-English records ahead of published first-time deadlines (November 1, 2026 Spring 2027; April 1, 2027 Summer 2027; June 15, 2027 Fall 2027).',
          action: 'Confirm international credential and F-1 documentation steps on msudenver.edu before your target term cutoff',
        },
      ]),
    ],
  },

  // ── 3. USA — University of Denver (Wave 34B) ────────────────────────────────
  {
    id: 'university-of-denver-undergraduate-and-graduate-admissions',
    collegeSlug: 'university-of-denver',
    university: 'University of Denver',
    name: 'Undergraduate Common App (ED/EA/RD) & Graduate Portal Admissions',
    region: 'usa',
    officialUrl: duUg,
    scope:
      'University of Denver undergraduate Common App deadlines (Nov 1 ED I/EA; Jan 15 ED II/RD, test-optional) and graduate portal minimum GPA and international transcript translation requirements.',
    intake: 'Fall 2027 & Rolling Graduate Intakes',
    reviewed: reviewedWave35a,
    rules: [
      ...from(duUg, [
        {
          id: 'du-ug-common-app-deadlines',
          kind: 'confirm',
          title: 'Choose November 1 (ED I / EA) or January 15 (ED II / RD) on the Common Application',
          detail:
            'First-year applicants apply via the Common Application with transcripts and an essay (ACT/SAT scores and additional recommendations are optional), selecting Early Decision I or Early Action (November 1) or Early Decision II or Regular Decision (January 15); transfer applications are reviewed on a rolling basis.',
          action: 'Confirm your decision plan and checklist items directly on du.edu/admission-aid/undergraduate/how-to-apply',
        },
      ]),
      ...from(duGrad, [
        {
          id: 'du-grad-gpa-and-translations',
          kind: 'prepare',
          title: 'Verify regionally accredited baccalaureate degree, minimum GPA, and English translations',
          detail:
            'Graduate applicants apply online through DU’s graduate portal with a regionally accredited baccalaureate degree (or international equivalent) and a minimum 2.5 undergraduate GPA (or 3.0 graduate GPA), alongside programme-specific items and English translations of transcripts for international academic records.',
          action: 'Check your target graduate department’s specific prerequisites and deadlines on du.edu/admission-aid/graduate',
        },
      ]),
    ],
  },

  // ── 4. USA — Virginia Commonwealth University (Wave 34B) ────────────────────
  {
    id: 'vcu-first-year-common-app-admissions',
    collegeSlug: 'virginia-commonwealth-university',
    university: 'Virginia Commonwealth University',
    name: 'Domestic First-Year Undergraduate Admissions (Common App & Guaranteed Admission)',
    region: 'usa',
    officialUrl: vcuFirst,
    scope:
      'VCU domestic first-year Common Application route (U.S. citizens, permanent residents, refugees/asylees, undocumented students; F-1/J-1 use separate international admissions), USD 75 fee, Nov 1 / Jan 15 deadlines, and 3.5+ GPA Guaranteed Admission.',
    intake: 'Spring & Fall 2027',
    reviewed: reviewedWave35a,
    rules: [
      ...from(vcuFirst, [
        {
          id: 'vcu-deadlines-and-guaranteed-gpa',
          kind: 'confirm',
          title: 'Apply via Common App by November 1 (Merit/Spring) or January 15 (Regular/Guaranteed)',
          detail:
            'Domestic first-year applicants (U.S. citizens, permanent residents, refugees/asylees, and undocumented students; F-1/J-1 non-immigrant applicants must follow VCU’s separate international undergraduate instructions) submit one Common Application per term (USD 75 nonrefundable fee or eligible fee waiver) with optional test scores, observing November 1 for Fall merit scholarship consideration and Spring admission, and January 15 for Fall Regular Decision and Guaranteed University Admission (automatic acceptance for eligible 3.5+ GPA applicants).',
          action: 'Confirm domestic vs international instructions and major-specific checklists on admissions.vcu.edu',
        },
      ]),
    ],
  },

  // ── 5. USA — University of Richmond (Wave 34B) ──────────────────────────────
  {
    id: 'university-of-richmond-first-year-and-scholars-admissions',
    collegeSlug: 'university-of-richmond',
    university: 'University of Richmond',
    name: 'First-Year Undergraduate Admissions (ED I/EA/Scholars/ED II/RD & Test-Optional)',
    region: 'usa',
    officialUrl: richmondProc,
    scope:
      'University of Richmond Common App / Coalition App deadlines (Nov 1 ED I/EA, Dec 1 Richmond Scholars, Jan 1 ED II/RD; transfer Nov 1 Spring / Mar 1 Fall) and 2027 SAT/ACT test-optional policy.',
    intake: 'Fall 2027 & Spring Transfer',
    reviewed: reviewedWave35a,
    rules: [
      ...from(richmondProc, [
        {
          id: 'richmond-decision-plans-and-dec-1-scholars',
          kind: 'confirm',
          title: 'Submit via Common App or Coalition App by November 1, December 1 (Scholars), or January 1',
          detail:
            'First-year candidates apply via the Common Application or Coalition Application under Early Decision I (November 1), Early Action (November 1), automatic Richmond Scholars consideration (December 1), Early Decision II (January 1), or Regular Decision (January 1); transfer deadlines are November 1 (Spring) and March 1 (Fall).',
          action: 'Choose your decision plan and apply by December 1 if seeking Richmond Scholars consideration',
        },
      ]),
      ...from(richmondTest, [
        {
          id: 'richmond-2027-test-optional-and-intl-exams',
          kind: 'prepare',
          title: 'Decide whether to submit optional SAT/ACT scores or international exam credentials',
          detail:
            'University of Richmond is test-optional for SAT and ACT scores for 2027 first-year applicants (ACT science is not required; ACT superscoring applies), except home-schooled and non-traditional online high school students who must submit SAT or ACT scores; non-native English speakers still require English proficiency proof (TOEFL, IELTS, Duolingo, or an eligible waiver), and international applicants may also submit IB, Gaokao, A-Levels, or Cambridge credentials.',
          action: 'Confirm current test-optional and international credential guidelines on admission.richmond.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — Reynolds Community College (Wave 34B) ──────────────────────────
  {
    id: 'reynolds-community-college-pathways-and-tuition',
    collegeSlug: 'reynolds-community-college',
    university: 'Reynolds Community College',
    name: 'Associate Degree, Transfer & Career Pathway Enrolment (2026–27 Tuition)',
    region: 'usa',
    officialUrl: reynoldsPathways,
    scope:
      'Reynolds Community College 12 Career Pathways (associate degrees, certificates, transfer, and workforce tracks) and published 2026–27 Virginia in-state vs out-of-state per-credit tuition rates.',
    intake: 'Open-Access Term Enrolment (2026–27)',
    reviewed: reviewedWave35a,
    rules: [
      ...from(reynoldsPathways, [
        {
          id: 'reynolds-select-career-pathway',
          kind: 'confirm',
          title: 'Choose from Reynolds’ 12 Career Pathways and review degree or transfer tracks',
          detail:
            'Reynolds organises associate transfer degrees, applied certificates, and workforce credentials across 12 Career Pathways (including Healthcare, Arts and Communication, College and University Transfer, Business and Hospitality, Computer and Information Technology, Science, Math, and Engineering, and Advanced Manufacturing and Skilled Trades); review your target pathway and programme requirements before enrolling.',
          action: 'Browse degree and transfer tracks in the Reynolds Career Pathways and Program Finder before enrolling',
        },
      ]),
      ...from(reynoldsTuition, [
        {
          id: 'reynolds-2026-27-residency-and-credit-rates',
          kind: 'prepare',
          title: 'Confirm Virginia domicile status and 2026–27 per-credit tuition and fees',
          detail:
            'Effective Fall 2026 (2026–27 federal aid year), Reynolds publishes Virginia in-state tuition and fees of USD 187.60 per semester credit hour (USD 179.10 tuition + USD 8.50 fees) and out-of-state rates of USD 433.20 per credit hour (USD 396.20 tuition + USD 37.00 fees), plus select CTE per-credit course fees.',
          action: 'Verify domicile documentation and active per-credit fee schedules on reynolds.edu/pay_for_college/tuition.html',
        },
      ]),
    ],
  },

  // ── 7. Europe — University of Hamburg (Wave 34B) ────────────────────────────
  {
    id: 'university-of-hamburg-campus-center-admissions',
    collegeSlug: 'university-of-hamburg',
    university: 'University of Hamburg',
    name: 'Bachelor’s, Staatsexamen & International Prospective Student Admissions',
    region: 'europe',
    officialUrl: uhhBewerbung,
    scope:
      'Universität Hamburg fully online Campus Center application (Summer Semester 2027 window 1 Dec 2026–15 Jan 2027) and dedicated International Prospective Students routes.',
    intake: 'Summer Semester 2027 & Winter Semester',
    reviewed: reviewedWave35a,
    rules: [
      ...from(uhhBewerbung, [
        {
          id: 'uhh-online-campus-center-window',
          kind: 'confirm',
          title: 'Apply fully online via UHH Campus Center within the semester window',
          detail:
            'Bachelor’s and Staatsexamen applications are submitted fully online through Universität Hamburg’s Campus Center with no paper documents mailed (Summer Semester 2027 window: 1 December 2026 to 15 January 2027); upload supporting documents only when requested by the portal.',
          action: 'Check open degree programmes and exact portal windows on uni-hamburg.de/en/campuscenter/bewerbung.html',
        },
      ]),
      ...from(uhhIntl, [
        {
          id: 'uhh-international-prospective-route',
          kind: 'prepare',
          title: 'Follow UHH’s International Prospective Students pathway for foreign credentials',
          detail:
            'Applicants holding secondary or university credentials obtained outside Germany follow Universität Hamburg’s dedicated International Prospective Students routes for Bachelor’s/Staatsexamen, Master’s, exchange / Free Mover, or doctoral studies.',
          action: 'Verify credential recognition and language requirements on uni-hamburg.de/en/campuscenter/bewerbung/international.html',
        },
      ]),
    ],
  },

  // ── 8. Europe — Hamburg University of Technology / TUHH (Wave 34B) ──────────
  {
    id: 'tuhh-masters-and-international-application',
    collegeSlug: 'hamburg-university-of-technology',
    university: 'Hamburg University of Technology (TUHH)',
    name: 'Master’s & International English-Taught Programme Admissions (2027 Windows)',
    region: 'europe',
    officialUrl: tuhhApp,
    scope:
      'TUHH Summer Semester 2027 (1 Dec 2026–15 Jan 2027) and Winter Semester international English-taught Master’s (1 Dec 2026–1 Mar 2027, incl. mandatory online pre-check) application windows.',
    intake: 'Summer 2027 & Winter 2027/28',
    reviewed: reviewedWave35a,
    rules: [
      ...from(tuhhApp, [
        {
          id: 'tuhh-summer-and-winter-precheck',
          kind: 'confirm',
          title: 'Complete TUHH’s mandatory online pre-check and apply within the exact intake window',
          detail:
            'For Summer Semester entry, TUHH opens applications from 1 December 2026 to 15 January 2027 across German-taught Master’s and select English Master’s (Electrical Engineering & IT, Informatik-Ingenieurwesen, Computer Science, and Naval Architecture & Ocean Engineering). All international English-taught Master’s programmes for the upcoming Winter Semester open 1 December 2026 through 1 March 2027 (including the required online pre-check within the same window); International Industrial Engineering and Management admits for Winter Semester only.',
          action: 'Run TUHH’s online pre-check early and submit your application on tuhh.de before the window closes',
        },
      ]),
    ],
  },

  // ── 9. Europe — HAW Hamburg (Wave 34B) ──────────────────────────────────────
  {
    id: 'haw-hamburg-international-uni-assist-admissions',
    collegeSlug: 'haw-hamburg',
    university: 'HAW Hamburg',
    name: 'International Undergraduate & Master’s Admissions (uni-assist & Semester Contribution)',
    region: 'europe',
    officialUrl: hawIntl,
    scope:
      'HAW Hamburg international qualification evaluation via uni-assist VPD (allow up to 8 weeks; APS required for China/India/Vietnam; online application via myHAW), aptitude-test exceptions, and EUR 400.00 Winter 2026/27 semester contribution.',
    intake: 'Summer & Winter Semesters',
    reviewed: reviewedWave35a,
    rules: [
      ...from(hawIntl, [
        {
          id: 'haw-uni-assist-8-weeks',
          kind: 'prepare',
          title: 'Submit foreign school or university credentials to uni-assist up to 8 weeks early',
          detail:
            'International applicants must have foreign secondary or university qualifications evaluated by uni-assist for a VPD (allow up to 8 weeks before the programme deadline; applicants from China, India, and Vietnam must submit an APS certificate to uni-assist) before applying online via myHAW. HAW Hamburg notes that the Studienkolleg Hamburg preparatory course ran for the last time in 2024; no general entrance exams apply except for select Design and Electrical Engineering/Media/IT courses.',
          action: 'Request your uni-assist VPD early (plus APS if applicable) and apply via myHAW on haw-hamburg.de',
        },
      ]),
      ...from(hawFees, [
        {
          id: 'haw-semester-contribution',
          kind: 'confirm',
          title: 'Budget for HAW Hamburg’s semester contribution (no general tuition on most degrees)',
          detail:
            'Most HAW Hamburg degree courses charge no tuition fees; students instead pay a semester contribution published at EUR 400.00 for Winter Semester 2026/27 (covering Studierendenwerk EUR 101.00, AStA EUR 22.10, public-transport semester ticket EUR 226.80, hardship fund EUR 0.10, and EUR 50.00 administrative fee).',
          action: 'Confirm the active semester contribution amount on haw-hamburg.de before enrolment',
        },
      ]),
    ],
  },

  // ── 10. East & Southeast Asia — Yokohama National University (Wave 34B) ─────
  {
    id: 'ynu-international-undergraduate-and-english-graduate',
    collegeSlug: 'yokohama-national-university',
    university: 'Yokohama National University',
    name: 'International Undergraduate (YGEP-N1 / Socrates) & English-Taught Graduate Admissions',
    region: 'east-southeast-asia',
    officialUrl: ynuCollege,
    scope:
      'YNU international undergraduate admission via YGEP-N1 Standard/Pre-arrival or bilingual YOKOHAMA Socrates Program, plus English-taught Master’s/Doctoral tracks including Graduate School of Engineering Science.',
    intake: 'Spring (April) & Fall (October) Intakes',
    reviewed: reviewedWave35a,
    rules: [
      ...from(ynuCollege, [
        {
          id: 'ynu-ug-ygep-and-socrates',
          kind: 'confirm',
          title: 'Select YGEP-N1 (Standard or Pre-arrival) or the bilingual YOKOHAMA Socrates Program',
          detail:
            'International undergraduate applicants enter Yokohama National University through the Yokohama Global Education Program (YGEP-N1 Standard or Pre-arrival Admission for Japanese-taught study; prior JLPT sitting is not required to apply) or the bilingual English/Japanese YOKOHAMA Socrates Program in the College of Urban Sciences.',
          action: 'Check the current application guidelines for your chosen YNU undergraduate track on global.ynu.ac.jp',
        },
      ]),
      ...from(ynuEngGrad, [
        {
          id: 'ynu-english-graduate-tracks',
          kind: 'prepare',
          title: 'Check programme-specific screening windows for English-taught Master’s and Doctoral tracks',
          detail:
            'All courses at YNU’s Graduate School of Engineering Science are taught in English, complemented by special English-taught Master’s and Doctoral tracks alongside Japanese-medium graduate schools; application periods, screening methods, and result-announcement schedules vary by program.',
          action: 'Review your target graduate school’s guidelines and deadlines on global.ynu.ac.jp/en/admissions/allenglish/',
        },
      ]),
    ],
  },

  // ── 11. East & Southeast Asia — Yokohama City University (Wave 34B) ─────────
  {
    id: 'ycu-undergraduate-graduate-and-non-degree-admissions',
    collegeSlug: 'yokohama-city-university',
    university: 'Yokohama City University',
    name: 'Undergraduate, Graduate & Non-Degree Admissions (Need-Blind Enrolment Policy)',
    region: 'east-southeast-asia',
    officialUrl: ycuAdm,
    scope:
      'Yokohama City University separate Undergraduate, Graduate, and Non-Degree admissions routes and published policy admitting students without regard to financial circumstances.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave35a,
    rules: [
      ...from(ycuAdm, [
        {
          id: 'ycu-admissions-tracks-and-aid',
          kind: 'confirm',
          title: 'Identify your YCU Undergraduate, Graduate, or Non-Degree entrance category',
          detail:
            'Yokohama City University publishes separate Undergraduate, Graduate, and Non-Degree admissions routes and states that it admits and enrols students without regard to financial circumstances, with demonstrated-need financial aid available to eligible local and international students.',
          action: 'Check faculty-specific Japanese/English entrance guidelines and examination dates directly on yokohama-cu.ac.jp',
        },
      ]),
    ],
  },

  // ── 12. East & Southeast Asia — Kanagawa University (Wave 34B) ──────────────
  {
    id: 'kanagawa-university-ug-and-international-admissions',
    collegeSlug: 'kanagawa-university',
    university: 'Kanagawa University',
    name: 'Undergraduate Selection Tracks & International Student Entrance Exam (Ryugakusei Nyushi)',
    region: 'east-southeast-asia',
    officialUrl: kanagawaApp,
    scope:
      'Kanagawa University online admissions across Comprehensive, School Recommendation, Kyuhisei, General, and Common Test Utilization tracks, plus dedicated Ryugakusei Nyushi for international applicants.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave35a,
    rules: [
      ...from(kanagawaApp, [
        {
          id: 'kanagawa-ug-selection-tracks',
          kind: 'confirm',
          title: 'Select your undergraduate track (including Common Test Utilization or Kyuhisei)',
          detail:
            'Undergraduate applicants apply online via Kanagawa University’s Admissions portal across Comprehensive Selection, School Recommendation, Scholarship Student Examination (Kyuhisei), General Entrance Examination, and Common Test Utilization tracks, alongside Master’s and Doctoral graduate admissions.',
          action: 'Verify application periods and faculty exam subjects on kanagawa-u.ac.jp/admissions/',
        },
      ]),
      ...from(kanagawaIntl, [
        {
          id: 'kanagawa-ryugakusei-nyushi',
          kind: 'prepare',
          title: 'Follow Kanagawa University’s dedicated international exam route (Ryugakusei Nyushi)',
          detail:
            'International applicants apply via Kanagawa University’s dedicated international student entrance examination (Ryugakusei Nyushi), supported by the Yokohama and Minato Mirai International Centers, tuition-reduction schemes, Buddy support, and the Kuritaya Academia international student dormitory.',
          action: 'Confirm current Ryugakusei Nyushi documentation and language requirements on kanagawa-u.ac.jp/international/about/',
        },
      ]),
    ],
  },

  // ── 13. India — JIIT Noida (Wave 34B) ───────────────────────────────────────
  {
    id: 'jiit-noida-ug-pg-and-foreign-admissions',
    collegeSlug: 'jiit-noida',
    university: 'Jaypee Institute of Information Technology (JIIT), Noida',
    name: 'B.Tech (JEE Main & 10+2), UG, PG (M.Tech/GAT-B/MBA) & Foreign National Admissions',
    region: 'india',
    officialUrl: jiitAdm,
    scope:
      'JIIT Noida dual B.Tech admission channels (JEE-based and 10+2-based plus Lateral Entry and Integrated M.Tech Biotechnology), UG degrees, PG/Ph.D. tracks (incl. GAT-B), and Foreign Nationals route.',
    intake: 'Academic Year 2027–28',
    reviewed: reviewedWave35a,
    rules: [
      ...from(jiitAdm, [
        {
          id: 'jiit-btech-and-pg-channels',
          kind: 'confirm',
          title: 'Choose your JIIT entry channel (JEE Main, 10+2 merit, GAT-B/PG, or Foreign National)',
          detail:
            'JIIT Noida admits B.Tech students through both JEE-based and 10+2-based online/offline application tracks (plus B.Tech Lateral Entry and Integrated M.Tech Biotechnology), alongside BCA, B.Sc., BBA, and B.Com. degrees. Postgraduate and doctoral routes cover M.Tech (including GAT-B for M.Tech Biotechnology), MBA, MCA, M.Sc., M.Des., Ph.D., and a dedicated Foreign Nationals application track.',
          action: 'Verify current application deadlines, merit cutoffs, and counselling steps on jiit.ac.in',
        },
      ]),
    ],
  },

  // ── 14. India — Amity University, Noida (Wave 34B) ──────────────────────────
  {
    id: 'amity-university-noida-ug-pg-admissions',
    collegeSlug: 'amity-university-noida',
    university: 'Amity University, Noida',
    name: 'UG & PG Online Admissions (CUET, INR 1,500 Form Fee & Refund Rules)',
    region: 'india',
    officialUrl: amityFaq,
    scope:
      'Amity University Noida online admissions (Jan/Feb opening, INR 1,500 non-refundable form fee, CUET & Sponsored/Non-Sponsored tracks, INR 20,000 security deposit) and tiered withdrawal refund rules.',
    intake: 'Annual Admissions Cycle',
    reviewed: reviewedWave35a,
    rules: [
      ...from(amityFaq, [
        {
          id: 'amity-form-fee-and-tracks',
          kind: 'confirm',
          title: 'Submit online form (INR 1,500 fee) and verify Non-Sponsored, Sponsored, or CUET track',
          detail:
            'UG and PG admissions open in January/February via online application (INR 1,500 non-refundable form fee at Noida; upload Class 10 mark sheet and photograph; 2–3 working days processing), accepting CUET scores alongside Non-Sponsored and Sponsored selection tracks and an INR 20,000 one-time academic security deposit.',
          action: 'Check your programme’s eligibility criteria and interview/selection dates on amity.edu',
        },
      ]),
      ...from(amityGuide, [
        {
          id: 'amity-withdrawal-refund-timeline',
          kind: 'prepare',
          title: 'Review Amity’s tiered withdrawal refund schedule before paying tuition',
          detail:
            'Amity publishes tiered 2026 academic-fee withdrawal refunds processed via Amizone plus physical submission: 100% (minus up to 5%, max INR 5,000) up to 15 days before session start, 90% under 15 days pre-start, 80% up to 15 days post-start, 50% at 16–30 days, and security deposit only from day 30 onward.',
          action: 'Read the active admissions and refund guidelines on amity.edu/admissions_guidelines.aspx before fee payment',
        },
      ]),
    ],
  },

  // ── 15. India — FDDI Noida (Wave 34B) ───────────────────────────────────────
  {
    id: 'fddi-noida-aist-2027-and-national-exam-admissions',
    collegeSlug: 'fddi-noida',
    university: 'Footwear Design and Development Institute (FDDI), Noida',
    name: 'B.Des, BBA, M.Des & MBA Admissions via FDDI AIST 2027 or National Exams',
    region: 'india',
    officialUrl: fddiProc,
    scope:
      'FDDI 2027–28 Paper-Based AIST (May 9, 2027; applications Nov 16, 2026–Apr 20, 2027; INR 600 / INR 300 fee) and national-exam AIST exemption route (CUET, UCEED, CUET-PG, MAT, CAT, CEED).',
    intake: 'Academic Session 2027–28',
    reviewed: reviewedWave35a,
    rules: [
      ...from(fddiProc, [
        {
          id: 'fddi-aist-2027-schedule-and-fee',
          kind: 'confirm',
          title: 'Register for Paper-Based FDDI AIST 2027 by April 20, 2027 (exam May 9, 2027)',
          detail:
            'FDDI conducts Paper-Based AIST 2027 across 40 cities on May 9, 2027 for 2027–28 admission: online applications run November 16, 2026 to April 20, 2027 (edit window April 21–22; admit cards May 3), with a non-refundable application fee of INR 600 (General/OBC-NCL/GEN-EWS) or INR 300 (SC/ST/PwD).',
          action: 'Complete your FDDI AIST 2027 application online on fddiindia.com ahead of April 20, 2027',
        },
      ]),
      ...from(fddiUgPg, [
        {
          id: 'fddi-national-exam-exemption',
          kind: 'prepare',
          title: 'Check AIST exemption via valid CUET, UCEED, CUET-PG, MAT, CAT, or CEED scores',
          detail:
            'Candidates holding valid national-level entrance scores (UG: CUET or UCEED; PG: CUET-PG, MAT, CAT, or CEED) may apply online for 2027–28 with AIST exemption via percentile mapping against AIST ranks (or for vacant post-counselling seats).',
          action: 'Verify national-exam percentile mapping and Noida campus seat availability on fddiindia.com',
        },
      ]),
    ],
  },

  // ── 16. India — Radhey Hari Government PG College, Kashipur (Wave 34B) ──────
  {
    id: 'rhgpgc-kashipur-ug-pg-and-bed-admissions',
    collegeSlug: 'radhey-hari-government-pg-college-kashipur',
    university: 'Radhey Hari Government Postgraduate College, Kashipur',
    name: 'Kumaun University Affiliated B.A./B.Sc./B.Com., M.A./M.Sc./M.Com. & B.Ed. Admissions',
    region: 'india',
    officialUrl: rhgpgcAcad,
    scope:
      'Merit-based UG/PG percentage cutoffs under Kumaun University norms (40% 10+2 / UG; 45% B.Sc. for M.Sc.; 5% SC/ST relaxation) and B.Ed. entrance/IGNOU professional programmes.',
    intake: 'Annual Kumaun University Session',
    reviewed: reviewedWave35a,
    rules: [
      ...from(rhgpgcAcad, [
        {
          id: 'rhgpgc-kumaun-merit-thresholds',
          kind: 'confirm',
          title: 'Verify Kumaun University merit minimums (40% UG/MA/MCom; 45% MSc; 5% SC/ST relaxation)',
          detail:
            'Regular 3-year B.A., B.Sc., and B.Com. admissions are merit-based under Kumaun University norms requiring 10+2 with at least 40% marks (5% relaxation for SC/ST candidates), alongside M.A./M.Com. (40% in UG) and M.Sc. (45% in B.Sc.).',
          action: 'Check active Uttarakhand Samarth / Kumaun University registration dates on rhgpgckashipur.ac.in',
        },
      ]),
      ...from(rhgpgcProf, [
        {
          id: 'rhgpgc-bed-and-professional-routes',
          kind: 'prepare',
          title: 'Confirm Kumaun University B.Ed. entrance exam or IGNOU enrolment track',
          detail:
            'Published professional and IGNOU offerings include B.Ed. via the Kumaun University entrance exam (published fee INR 35,000), Diploma in Tourism Studies & Hotel Management (INR 4,000), M.A. in Yoga (INR 7,500), and 32 IGNOU programmes and certificate courses.',
          action: 'Verify current session entrance dates and fee notices on rhgpgckashipur.ac.in/professional-courses/',
        },
      ]),
    ],
  },

  // ── 17. India — Government Polytechnic, Kashipur (Wave 34B) ─────────────────
  {
    id: 'government-polytechnic-kashipur-ubte-jeep-diploma',
    collegeSlug: 'government-polytechnic-kashipur',
    university: 'Government Polytechnic, Kashipur',
    name: 'UBTE Roorkee JEEP Polytechnic Diploma Admissions',
    region: 'india',
    officialUrl: gpkashipurAbout,
    scope:
      'Annual Uttarakhand Board of Technical Education (UBTE), Roorkee Joint Entrance Examination Polytechnics (JEEP) and centralised counselling across technical diploma branches.',
    intake: 'Annual UBTE JEEP Cycle',
    reviewed: reviewedWave35a,
    rules: [
      ...from(gpkashipurAbout, [
        {
          id: 'gpkashipur-ubte-jeep-counselling',
          kind: 'confirm',
          title: 'Apply and sit for Uttarakhand UBTE Roorkee JEEP and centralised counselling',
          detail:
            'Admission to Government Polytechnic, Kashipur is conducted annually through the Uttarakhand Board of Technical Education (UBTE), Roorkee Joint Entrance Examination Polytechnics (JEEP) and counselling across technical diploma branches including Chemical Engineering, Agricultural Engineering, Computer Science, and Information Technology.',
          action: 'Confirm the active UBTE Roorkee JEEP exam and counselling schedule on gpkashipur.in and the official UBTE Roorkee website',
        },
      ]),
    ],
  },

  // ── 18. UK & Ireland — Swansea University (Peer Destination 1) ──────────────
  {
    id: 'swansea-university-international-ug-and-pg-admissions',
    collegeSlug: 'swansea-university',
    university: 'Swansea University',
    name: 'International Undergraduate & Postgraduate Applications (UCAS, Learner Gateway & SELT)',
    region: 'uk-ireland',
    officialUrl: swanseaIntlApply,
    scope:
      'Swansea University international UG (UCAS or free direct Learner Gateway portal) and PG taught/research document checklist (CV, personal statement, transcripts, English test/SELT, LawCAB for LPC/LLM legal practice, EDI form for doctoral applicants).',
    intake: 'September 2027 & January Intakes',
    reviewed: reviewedWave35a,
    rules: [
      ...from(swanseaIntlApply, [
        {
          id: 'swansea-ug-pg-portal-and-docs',
          kind: 'confirm',
          title: 'Apply via UCAS or Swansea’s free Learner Gateway portal and assemble core documents',
          detail:
            'International undergraduate candidates apply via UCAS or directly through Swansea University’s free Learner Gateway Application Portal (saved uncompleted forms remain accessible for up to 1 month). Postgraduate applicants apply via Learner Gateway (except LPC and Law & Legal Practice / Professional Legal Practice LLM courses, which use lawcabs.ac.uk) with a completed form, CV, personal statement, degree certificate and transcripts to date, and English score (IELTS/TOEFL or SELT where required for a UK Student visa); PhD/EngD/ProfD/EdD candidates also submit an online EDI Monitoring Form.',
          action: 'Check your course’s academic and English/SELT requirements directly on swansea.ac.uk before submitting',
        },
      ]),
    ],
  },

  // ── 19. Canada — University of Regina (Peer Destination 2) ──────────────────
  {
    id: 'university-of-regina-undergraduate-admissions',
    collegeSlug: 'university-of-regina',
    university: 'University of Regina',
    name: 'Undergraduate Domestic & International Admissions (Fall, Winter & Spring/Summer Deadlines)',
    region: 'canada',
    officialUrl: reginaUg,
    scope:
      'University of Regina undergraduate applicant categories (High School, Transfer, Mature 21+, International Study Permit, North Dakota/Montana) and published Fall/Winter/Spring-Summer application deadlines.',
    intake: 'Fall, Winter & Spring/Summer Terms',
    reviewed: reviewedWave35a,
    rules: [
      ...from(reginaUg, [
        {
          id: 'regina-applicant-category',
          kind: 'confirm',
          title: 'Select your University of Regina undergraduate applicant category and review the Application Guide',
          detail:
            'University of Regina routes applicants across High School, Post-Secondary Transfer, Mature Admission (over age 21), International Student Admission (study permit / student visa), North Dakota and Montana residents, and Newcomers to Canada via its online Application Guide.',
          action: 'Confirm your faculty admission average and required transcripts in the U of R Application Guide',
        },
      ]),
      ...from(reginaDeadlines, [
        {
          id: 'regina-term-and-nursing-deadlines',
          kind: 'prepare',
          title: 'Meet Fall (Aug 15 final; Mar 15 domestic early) and competitive Nursing/Social Work cutoffs',
          detail:
            'Published general undergraduate final deadlines are August 15 for Fall (domestic Early Application Deadline March 15), December 15 for Winter (domestic Early November 1), and April 15 for Spring/Summer (online submission before midnight or 4:30 p.m. in person). Competitive programmes close earlier: SCBScN / After-Degree Nursing closes December 31 (documents January 31) for international applicants and February 15 (documents March 15) for domestic applicants; Bachelor of Social Work closes January 15.',
          action: 'Apply well before faculty-specific deadlines on uregina.ca/admissions/undergraduate/deadlines.html',
        },
      ]),
    ],
  },

  // ── 20. Australia & New Zealand — Federation University Australia (Peer 3) ──
  {
    id: 'federation-university-australia-2027-international-admissions',
    collegeSlug: 'federation-university-australia',
    university: 'Federation University Australia',
    name: '2027 Higher Education International & Domestic Admissions (Genuine Student Cutoffs)',
    region: 'australia-nz',
    officialUrl: feduniKeyDates,
    scope:
      'Federation University Australia 2027 Semester 1 & Semester 2 offshore/onshore international cutoffs (application, Genuine Student documentation, and acceptance/payment) plus domestic direct-entry dates.',
    intake: 'Semester 1 & Semester 2, 2027',
    reviewed: reviewedWave35a,
    rules: [
      ...from(feduniKeyDates, [
        {
          id: 'feduni-2027-gs-and-payment-cutoffs',
          kind: 'confirm',
          title: 'Hit Federation University’s 2027 offshore/onshore application, GS, and acceptance cutoffs',
          detail:
            'For standard 2027 international higher education intakes: Semester 1 (starts 1 March 2027) offshore closes 3 January 2027 (Genuine Student documents 10 January; acceptance/payment 17 January) and onshore closes 19 February 2027 (acceptance/payment 26 February); Semester 2 (starts 26 July 2027) offshore closes 30 May 2027 (GS docs 6 June; acceptance/payment 19 July) and onshore closes 16 July 2027 (acceptance/payment 23 July). Early Semester 1/2 second-year Nursing and EAP packages carry earlier cutoffs. Domestic direct Semester 1 applications close 21 February 2027 and Semester 2 close 4 July 2027.',
          action: 'Submit your application and Genuine Student documentation ahead of your onshore or offshore cutoff on federation.edu.au',
        },
      ]),
      ...from(feduniIntl, [
        {
          id: 'feduni-campus-and-cricos-check',
          kind: 'prepare',
          title: 'Confirm onshore campus availability (Ballarat Mt Helen, Berwick, Gippsland, or Melbourne City)',
          detail:
            'Federation University Australia (CRICOS 00103D) delivers international higher education across its Mt Helen (Ballarat), Berwick, Gippsland (Churchill), and Melbourne City campuses; confirm campus availability, international scholarship eligibility, and on-campus accommodation discounts when applying.',
          action: 'Verify campus availability and course entry criteria on federation.edu.au/study/information/international-students/',
        },
      ]),
    ],
  },

  // ── 21. Middle East — BITS Pilani, Dubai Campus (Peer Destination 4) ────────
  {
    id: 'bits-pilani-dubai-first-degree-be-admissions',
    collegeSlug: 'bits-pilani-dubai',
    university: 'BITS Pilani, Dubai Campus',
    name: 'First Degree (B.E.) Admissions (60% Grade 12 Minimums, Dates & UAE Residence Visa)',
    region: 'middle-east',
    officialUrl: bitsDubaiBe,
    scope:
      'BITS Pilani Dubai Campus B.E. Grade 12 / A-Level / IB eligibility (60% overall & 60% PCM/PCB with 50% per subject), online application (AED 220 fee), 2026–27 dates, and mandatory UAE Student Residence Visa rules.',
    intake: 'Academic Year 2026–27 (Sem 1 & Sem 2)',
    reviewed: reviewedWave35a,
    rules: [
      ...from(bitsDubaiBe, [
        {
          id: 'bits-dubai-grade-12-minimums',
          kind: 'confirm',
          title: 'Meet 60% Grade 12 overall and PCM/PCB aggregate minimums (50% per subject)',
          detail:
            'B.E. applicants from CBSE, ISCE, Cambridge/UK A-Levels, Edexcel, IB, UAE MoE, or other recognised boards need at least 60% overall aggregate and 60% aggregate in Physics, Mathematics, and Chemistry/Biology/Computer Science/vocational subject with at least 50% in each subject (IB/UK candidates require at least 3 Higher/Advanced Level subjects including Physics and Mathematics; B.E. Biotechnology also accepts Physics, Biology, and Chemistry/vocational without Maths, with first-semester bridge courses where Maths or Chemistry was not taken).',
          action: 'Verify board-specific subject minimums and apply online at admission.bitspilanidubai.ae',
        },
        {
          id: 'bits-dubai-2026-27-dates-and-visa',
          kind: 'prepare',
          title: 'Track 2026–27 application deadlines (Aug 18 / Jan 8) and UAE Residence Visa steps',
          detail:
            'Published 2026–27 B.E. First Degree dates list last date for receipt of application as 18 August 2026 (First Semester; classwork 31 August 2026) and 8 January 2027 (Second Semester; classwork 25 January 2027; late applications considered subject to merit and seat availability), with AED 220 application fee (incl. 5% VAT). All students must hold a valid UAE Residence Visa (BPDC facilitates DDA/DIAC-sponsored one-year renewable visas for non-residents; renewals require physical presence in the UAE and submission at least 8 weeks before expiry).',
          action: 'Confirm active 2026–27 / 2027–28 admission notification dates and visa documents on bits-dubai.ac.ae',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS — Moscow Polytechnic University (Peer Destination 5) ───
  {
    id: 'moscow-polytechnic-university-international-admissions',
    collegeSlug: 'moscow-polytechnic-university',
    university: 'Moscow Polytechnic University',
    name: 'International Bachelor’s, Specialist, Master’s & Preparatory Admissions',
    region: 'russia',
    officialUrl: mospolyIntl,
    scope:
      'Moscow Polytech international admission document checklist (notarized Russian translations, apostille/consular legalization, nostrification, Personal Cabinet tracking) and Preparatory Department invitation steps.',
    intake: 'Annual Admission Cycle',
    reviewed: reviewedWave35a,
    rules: [
      ...from(mospolyIntl, [
        {
          id: 'mospoly-notarized-docs-and-nostrification',
          kind: 'confirm',
          title: 'Prepare notarized Russian translations, legalization/apostille, and nostrification',
          detail:
            'International applicants to bachelor’s, specialist, and master’s programmes submit to Moscow Polytech’s Department for work with foreign students (urisa@mospolytech.ru): notarized copy and notarized Russian translation of passport; notarized copy and notarized Russian translation of educational documents and appendices; consular legalization or apostille; nostrification where no bilateral mutual-recognition agreement applies; and four 3×4 photographs, tracking enrolment via the online Personal Cabinet.',
          action: 'Check Appendix 4.1 eligible specialties and confirm active entrance-exam dates on mospolytech.ru',
        },
        {
          id: 'mospoly-prep-and-dormitory-medicals',
          kind: 'prepare',
          title: 'Check Preparatory Department invitation and dormitory medical/insurance requirements',
          detail:
            'Preparatory Department invitation requests accept scanned documents by email (personal application, notarized passport & Russian translation, notarized education certificate, and paid invitation state duty), with enrolment requiring either a paid tuition contract or a government quota referral. Dormitory residents also supply medical examination results, vaccination records, medical insurance, and undergo migration registration under Federal Law No. 163.',
          action: 'Confirm current-cycle tuition contracts, invitation timelines, and dormitory rules with urisa@mospolytech.ru',
        },
      ]),
    ],
  },

  // ── 23. Europe — University of Vienna (Peer Destination 6) ──────────────────
  {
    id: 'university-of-vienna-uspace-and-language-admissions',
    collegeSlug: 'university-of-vienna',
    university: 'University of Vienna',
    name: 'Bachelor’s, Diploma & Master’s Admissions via u:space (German A2/C1 & English B2)',
    region: 'europe',
    officialUrl: viennaApply,
    scope:
      'University of Vienna four-step u:space application (study profile, citizenship/entrance-exam deadlines, MAG for Master’s, legalisation/translation) and official German A2/C1 & English B2 language thresholds.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave35a,
    rules: [
      ...from(viennaApply, [
        {
          id: 'vienna-uspace-and-mag-steps',
          kind: 'confirm',
          title: 'Verify citizenship-based deadlines, entrance exam status, and submit via u:space',
          detail:
            'Applicants check their target study profile (and the Master Access Guide [MAG] for master’s degrees) to confirm whether an entrance exam or aptitude procedure applies, verify deadlines by citizenship and entrance-exam status, prepare translations or legalisation for foreign school/university documents where required, and upload all documents in full via the u:space student portal.',
          action: 'Confirm your exact degree study profile and citizenship-specific deadline on studieren.univie.ac.at',
        },
      ]),
      ...from(viennaGerman, [
        {
          id: 'vienna-german-a2-c1-and-english-b2',
          kind: 'prepare',
          title: 'Meet German A2 at application / C1 at admission (or English B2 for English-taught degrees)',
          detail:
            'All German-instructed bachelor’s, diploma, and master’s programmes require proof of German at level A2 (or higher) at application and level C1 for admission (exception: Master’s in German as a Foreign and Second Language requires C1 at application). The bilingual Bachelor’s in International Legal Studies requires German A2 and English B2 at application (German C1 at admission), while the English-taught Bachelor’s in Mathematical Foundations of Data Science requires English B2 with no German proof.',
          action: 'Verify accepted German/English certificates and VWU preparation rules on studieren.univie.ac.at',
        },
      ]),
    ],
  },
];
