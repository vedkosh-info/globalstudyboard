// Wave 24A expansion — reviewed programme eligibility profiles for all 16 Wave 23B institutions
// plus University of Bristol (UK & Ireland), The University of Sydney (Australia & New Zealand),
// and RUDN University (Russia & CIS) for 9/9 destination parity (19 routes total: 361 -> 380 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-14.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave24a = '2026-12-14';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const nosmMinReq =
  'https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/application-information-requirements/minimum-requirements/';
const nosmFees = 'https://www.nosm.ca/education/current-learners/student-accounts/tuition-fees/';
const oshkiOcas = 'https://www.oshki.ca/apply/apply-at-ontario-colleges';
const oshkiApply = 'https://www.oshki.ca/apply';
const oshkiAbout = 'https://www.oshki.ca/about/about';
const slccSteps = 'https://www.slcc.edu/admissions/application-steps.aspx';
const slccFees = 'https://www.slcc.edu/student/financial/tuition-fees.aspx';
const westUg = 'https://westminsteru.edu/admissions/undergraduate-admissions/index.html';
const westIntl = 'https://westminsteru.edu/admissions/international-admissions/index.html';
const westFees = 'https://westminsteru.edu/tuition-and-aid/tuition-and-fees/2026-27-undergraduate-tuition-and-fees.html';
const wakeAdm = 'https://www.waketech.edu/admissions';
const wakePay = 'https://www.waketech.edu/student-services/registration-student-records/payment-deadlines';
const meredithFaq = 'https://www.meredith.edu/admissions/admissions-faqs/';
const meredithApply = 'https://www.meredith.edu/admissions/apply/';
const meredithFees = 'https://www.meredith.edu/accounting-department/undergraduate-tuition-fees/';
const fhnwFees = 'https://www.fhnw.ch/en/art-design/degree-programmes/all-about-studying/fees-and-scholarships';
const fhnwIntl = 'https://www.fhnw.ch/en/art-design/degree-programmes/international/international-students';
const mabStudy = 'https://www.musik-akademie.ch/en/offer/study.html';
const mtaAbout = 'https://www.int.mta.ac.il/about-us';
const mtaCs = 'https://www.int.mta.ac.il/school-of-computer-science';
const lwAbout = 'https://www.l-w.ac.il/about-levinsky-wingate-academic-college/?lang=en';
const lwExch = 'https://www.l-w.ac.il/exchange-program/?lang=en';
const hhuGrad = 'https://ie.hhu.edu.cn/14688/list.htm';
const hhuAbout = 'https://ie.hhu.edu.cn/7294/list.htm';
const njtechAdm = 'https://en.njtech.edu.cn/Admissions.htm';
const gurugramAbout = 'https://gurugramuniversity.ac.in/aboutUniversity/about.php';
const gurugramDean = 'https://gurugramuniversity.ac.in/academics/facultiesDepartments/scienceTechnology/dean.php';
const bmuMba = 'https://www.bmu.edu.in/courses/mba/mba-admission-process/';
const bmuIntl = 'https://www.bmu.edu.in/admission/international-admissions/';
const bmuBtechFees = 'https://www.bmu.edu.in/courses/b-tech/fee-structure/';
const jiwajiAbout = 'https://jiwaji.edu/About/About-Us';
const jiwajiAcc = 'https://jiwaji.edu/About/accreditation-or-ranking';
const lnipeAdm = 'https://www.lnipe.edu.in/sp_admission_info.php';
const bristolIntl = 'https://www.bristol.ac.uk/study/undergraduate/apply/international/';
const bristolFees = 'https://www.bristol.ac.uk/study/undergraduate/fees-funding/';
const sydneyDom = 'https://www.sydney.edu.au/study/applying/how-to-apply/undergraduate.html';
const sydneyIntl = 'https://www.sydney.edu.au/study/applying/how-to-apply/international-students.html';
const sydneyFees = 'https://www.sydney.edu.au/study/fees-and-loans/international-student-tuition-fees.html';
const rudnUg = 'https://international.rudn.ru/undergraduate/';
const rudnMa = 'https://international.rudn.ru/master/';
const rudnExams = 'https://international.rudn.ru/undergraduate/vstupitelnye-ispytaniya/';

export const WAVE24A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. Canada — NOSM University (Thunder Bay / Sudbury, ON) ───────────────
  {
    id: 'nosm-university-md-program-admissions',
    collegeSlug: 'nosm-university',
    university: 'NOSM University',
    name: 'Undergraduate Medical Education (MD Program — OMSAS)',
    region: 'canada',
    officialUrl: nosmMinReq,
    scope:
      'OMSAS MD degree eligibility (Canadian citizenship/PR, 4-year degree, 3.00 OMSAS GPA, Ontario 95% seat rule) and 2026–2027 MD tuition & ancillary fees.',
    intake: '2026–27 Academic Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(nosmMinReq, [
        {
          id: 'nosm-citizenship-gpa-and-ontario-seats',
          kind: 'confirm',
          title: 'Confirm Canadian citizenship/PR status, 4-year degree, and 3.00 OMSAS GPA',
          detail:
            'NOSM University MD applicants apply through OMSAS and must hold Canadian citizenship or permanent resident status prior to the OMSAS deadline, complete a 4-year undergraduate degree in any discipline, and achieve at least a 3.0 OMSAS GPA. Effective July 1, 2025, Ontario requires publicly assisted universities to reserve at least 95% of publicly funded medical seats for Ontario residents; foreign undergraduate transcripts follow credentialing instructions on the NOSM University Transcripts webpage.',
          action: 'Review MD citizenship, degree, GPA, and transcript credentialing rules on nosm.ca',
        },
      ]),
      ...from(nosmFees, [
        {
          id: 'nosm-2026-27-md-fees',
          kind: 'prepare',
          title: 'Budget for 2026–2027 MD tuition (CAD 23,711) and annual ancillary fees',
          detail:
            'NOSM University’s 2026–2027 MD Program fee schedule sets annual tuition at CAD 23,711.00 for Years 1–4 plus ancillary fees of CAD 1,156.50 in Year 1 (CAD 24,867.50 total annual fees) and CAD 1,056.50 in Years 2–4 (CAD 24,767.50 total); Year 5 or reduced-load tuition is CAD 11,832.00 plus CAD 1,056.50 ancillary fees (CAD 12,888.50 total).',
          action: 'Confirm current MD tuition and ancillary fees on nosm.ca/education/current-learners/student-accounts/tuition-fees/',
        },
      ]),
    ],
  },

  // ── 2. Canada — Oshki-Pimache-O-Win (Thunder Bay, ON) ─────────────────────
  {
    id: 'oshki-wenjack-ontariocolleges-and-direct-routes',
    collegeSlug: 'oshki-pimache-o-win',
    university: 'Oshki-Pimache-O-Win: The Wenjack Education Institute',
    name: 'Accredited College Diplomas, Degrees & Trades Programs',
    region: 'canada',
    officialUrl: oshkiOcas,
    scope:
      'OntarioColleges.ca key dates (October open, February 1 equal consideration, May 1 confirmation) and direct Oshki-Wenjack application pathways in Thunder Bay.',
    intake: 'Annual Ontario College Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(oshkiOcas, [
        {
          id: 'oshki-ocas-dates-and-steps',
          kind: 'prepare',
          title: 'Follow OntarioColleges.ca key dates for accredited Ontario college programs',
          detail:
            'Accredited Ontario college programs at Oshki-Wenjack run through ontariocolleges.ca, where applications open in October, offers begin November 1, equal consideration closes February 1, and offer confirmation falls on May 1.',
          action: 'Check OntarioColleges.ca application dates and steps on oshki.ca/apply/apply-at-ontario-colleges',
        },
      ]),
      ...from(oshkiApply, [
        {
          id: 'oshki-direct-application-channels',
          kind: 'prepare',
          title: 'Use Oshki-Wenjack’s direct application channels for diplomas, degrees, trades, and micro-credentials',
          detail:
            'Oshki-Wenjack’s Apply page links direct online application portals across Diploma, Certificate & Degree Programs, Trades, and Workshop & Micro-Credential Programs, noting that admission requirements vary by program.',
          action: 'Select the matching direct application portal on oshki.ca/apply',
        },
      ]),
      ...from(oshkiAbout, [
        {
          id: 'oshki-mandate-and-partner-confirm',
          kind: 'confirm',
          title: 'Confirm program eligibility and accrediting-partner requirements with Admissions',
          detail:
            'Oshki-Wenjack is mandated to serve learners from Nishnawbe Aski Nation communities and across Ontario; prospective students should verify active intake openings, eligibility, and accrediting-institution requirements directly with Oshki-Wenjack Admissions before applying.',
          action: 'Confirm active intakes and eligibility directly on oshki.ca/about/about',
        },
      ]),
    ],
  },

  // ── 3. USA — Salt Lake Community College (Salt Lake City, UT) ─────────────
  {
    id: 'slcc-open-admissions-and-tuition-schedule',
    collegeSlug: 'salt-lake-community-college',
    university: 'Salt Lake Community College',
    name: 'Traditional/General, SLTC & ESL Admissions',
    region: 'usa',
    officialUrl: slccSteps,
    scope:
      'Online SLCC application tracks (Traditional/General, Salt Lake Technical College, ESL), USD 20 out-of-state / USD 75 international application fees, and Summer 2026–Spring 2027 tuition rates.',
    intake: 'Summer 2026 – Spring 2027',
    reviewed: reviewedWave24a,
    rules: [
      ...from(slccSteps, [
        {
          id: 'slcc-online-application-tracks',
          kind: 'prepare',
          title: 'Create an SLCC application account and pay any applicable out-of-state (USD 20) or international (USD 75) fee',
          detail:
            'Applicants create an account at slcc.edu/apply, choose Traditional/General, Salt Lake Technical College (SLTC), or ESL, and pay the USD 20 out-of-state or USD 75 international student application fee if applicable; after applying, follow next steps in the MySLCC Semester Checklist.',
          action: 'Start your application and review checklist steps on slcc.edu/admissions/application-steps.aspx',
        },
      ]),
      ...from(slccFees, [
        {
          id: 'slcc-2026-27-resident-and-nonresident-rates',
          kind: 'confirm',
          title: 'Check Summer 2026–Spring 2027 resident, non-resident, and international fee rates',
          detail:
            'SLCC publishes full-time resident tuition and student fees (12–18 credits, fall and spring) at USD 4,647.50 per academic year (USD 2,323.75 per semester), while non-resident full-time (12–18 credits) is USD 7,614.50 per semester (non-residents pay resident rates for summer). International students pay non-resident tuition plus a USD 125 per-semester administrative fee and applicable health insurance; course-specific fees are separate.',
          action: 'Verify credit-hour tuition and international charges on slcc.edu/student/financial/tuition-fees.aspx',
        },
      ]),
    ],
  },

  // ── 4. USA — Westminster University (Salt Lake City, UT) ──────────────────
  {
    id: 'westminster-utah-undergraduate-and-international-routes',
    collegeSlug: 'westminster-university-utah',
    university: 'Westminster University',
    name: 'Undergraduate, Graduate & International Admissions',
    region: 'usa',
    officialUrl: westUg,
    scope:
      'Fee-free Common App / Westminster App deadlines, test-optional essay rule, international UG vs Graduate English thresholds, NACES evaluation, and 2026–27 tuition.',
    intake: '2026–27 Academic Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(westUg, [
        {
          id: 'westminster-ug-deadlines-and-test-optional',
          kind: 'prepare',
          title: 'Apply fee-free by Early Action (Dec 1) or Regular Decision (Feb 1)',
          detail:
            'Undergraduate applicants apply fee-free via the Common App or Westminster Application (opens August 1; Early Action December 1; Regular Decision February 1; enrollment deposit May 1) with high school transcripts and optional SAT/ACT scores (an essay is required if applying test-optional).',
          action: 'Review undergraduate application requirements and deadlines on westminsteru.edu',
        },
      ]),
      ...from(westIntl, [
        {
          id: 'westminster-intl-english-and-naces',
          kind: 'confirm',
          title: 'Meet UG vs Graduate English minimums and NACES transcript evaluation rules',
          detail:
            'International applications are fee-free for undergraduate and most graduate programmes (UG Early Action Dec 1, Regular Decision Feb 1, Spring priority Nov 1). Minimum English scores are TOEFL iBT 79 / PTE 53 for undergraduate or TOEFL iBT 80 / PTE 60 for graduate (TOEFL iBT requires minimum 20 in reading and writing; both levels accept IELTS 6.5 or Duolingo 110). Non-U.S. university transfer and graduate transcripts require a NACES course-by-course evaluation (exempt for English-speaking Canadian colleges/universities).',
          action: 'Check international English thresholds and NACES rules on westminsteru.edu/admissions/international-admissions/index.html',
        },
      ]),
      ...from(westFees, [
        {
          id: 'westminster-2026-27-semester-tuition',
          kind: 'confirm',
          title: 'Budget for 2026–27 full-time undergraduate semester billing (12–16 credits)',
          detail:
            'Westminster’s 2026–27 undergraduate schedule sets full-time (12–16 semester credit hours) tuition at USD 23,244 per semester plus USD 60 HWAC fee, USD 100 Student Activity fee, and USD 9 Publication fee (USD 23,413 total per semester; USD 1,937 per credit above 16 credits), plus one-time USD 300 Fall Orientation fee (USD 100 Spring or Transfer).',
          action: 'Review 2026–27 semester tuition and fee tables on westminsteru.edu',
        },
      ]),
    ],
  },

  // ── 5. USA — Wake Technical Community College (Raleigh, NC) ───────────────
  {
    id: 'wake-tech-admissions-and-payment-deadlines',
    collegeSlug: 'wake-technical-community-college',
    university: 'Wake Technical Community College',
    name: 'Degree, Diploma, Certificate & International Admissions',
    region: 'usa',
    officialUrl: wakeAdm,
    scope:
      'Wake Tech online admissions, official domestic and translated international transcripts, and Fall 2026 / Spring 2027 tuition payment deadlines.',
    intake: 'Fall 2026 & Spring 2027',
    reviewed: reviewedWave24a,
    rules: [
      ...from(wakeAdm, [
        {
          id: 'waketech-application-and-transcripts',
          kind: 'prepare',
          title: 'Submit the online Wake Tech application and official transcripts',
          detail:
            'Domestic applicants submit the online Wake Tech application, send official high school, equivalency, and prior college transcripts to Wake Tech Admissions (9101 Fayetteville Road, Raleigh, NC 27603), apply for financial aid, and monitor the applicant portal. Applicants educated outside the United States submit all secondary transcripts and completion certificates with certified English translations plus Examination Council certificates where an external secondary-completion exam was required.',
          action: 'Complete the Wake Tech admissions checklist on waketech.edu/admissions',
        },
      ]),
      ...from(wakePay, [
        {
          id: 'waketech-payment-deadlines-and-plan',
          kind: 'confirm',
          title: 'Track Spring 2027 payment cut-offs and installment plan dates',
          detail:
            'Wake Tech tuition is set by the State Board of Community Colleges and the North Carolina General Assembly. For Spring 2027, students registered by December 9 must pay by December 9 (5 p.m. Cashier’s Office or midnight online via Self-Service), while registrations during December 10–January 11 are due the same day; a three-payment Tuition Payment Plan is available for enrollments by December 9.',
          action: 'Verify tuition schedules and payment deadlines on waketech.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — Meredith College (Raleigh, NC) ───────────────────────────────
  {
    id: 'meredith-college-undergraduate-admissions-and-tuition',
    collegeSlug: 'meredith-college',
    university: 'Meredith College',
    name: 'Undergraduate Admissions (Test-Optional & 2026–27 Tuition)',
    region: 'usa',
    officialUrl: meredithApply,
    scope:
      'Common App / Meredith App channels, test-optional holistic review timelines, and 2026–27 full-time on-campus undergraduate tuition (USD 49,170).',
    intake: '2026–27 Academic Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(meredithFaq, [
        {
          id: 'meredith-test-optional-and-decision-dates',
          kind: 'confirm',
          title: 'Review holistic test-optional admissions and decision release schedule',
          detail:
            'Meredith College reviews applications holistically and is test-optional for SAT and ACT; Early Action decisions release on or before November 13, Priority 1 Regular Decision by December 15, and Priority 2 by February 15, with financial aid offers sent to admitted students who submit the FAFSA or the Institutional Aid Application for International and Undocumented Students.',
          action: 'Check decision dates and test-optional policy on meredith.edu/admissions/admissions-faqs/',
        },
      ]),
      ...from(meredithApply, [
        {
          id: 'meredith-application-platforms',
          kind: 'prepare',
          title: 'Apply via the Common Application or Meredith College Application',
          detail:
            'Undergraduate applicants — including international candidates — select either the Common Application or the Meredith College Application and confirm required credentials and deadlines directly with Meredith Admissions.',
          action: 'Choose your application channel on meredith.edu/admissions/apply/',
        },
      ]),
      ...from(meredithFees, [
        {
          id: 'meredith-2026-27-tuition-and-due-dates',
          kind: 'confirm',
          title: 'Budget for 2026–27 full-time tuition (USD 49,170/year) and semester billing dates',
          detail:
            'Meredith College’s 2026–27 full-time on-campus undergraduate tuition (12–18 credits) is USD 49,170 per year (USD 24,585 per semester, excluding student fees; USD 49,340 COA tuition & fees), with standard Housing & Food at USD 14,362 per year and a one-time USD 250 New Student Fee (12+ credits). Semester billing is due August 1 (Fall) and December 1 (Spring).',
          action: 'Review 2026–27 tuition, housing, and billing due dates on meredith.edu/accounting-department/undergraduate-tuition-fees/',
        },
      ]),
    ],
  },

  // ── 7. Europe — Basel Academy of Art and Design FHNW (Basel, Switzerland) ─
  {
    id: 'hgk-basel-fhnw-fees-and-international-entry',
    collegeSlug: 'basel-academy-of-art-and-design-fhnw',
    university: 'Basel Academy of Art and Design FHNW',
    name: 'Bachelor’s & Master’s Art and Design Admissions',
    region: 'europe',
    officialUrl: fhnwFees,
    scope:
      'FHNW registration (CHF 200), residence-tiered semester fees (CHF 750 / 1,000 / 1,250), diploma fee (CHF 300), and Swiss Type D visa / 14-day residence registration rules.',
    intake: 'Autumn Semester Intake',
    reviewed: reviewedWave24a,
    rules: [
      ...from(fhnwFees, [
        {
          id: 'fhnw-hgk-fee-tiers',
          kind: 'confirm',
          title: 'Confirm registration (CHF 200), tiered semester fees, and diploma fee (CHF 300)',
          detail:
            'At the Basel Academy of Art and Design FHNW, registration (including aptitude assessment and enrollment) costs CHF 200. Semester fees are CHF 750 for Swiss residents/citizens (and eligible refugees/stateless residents), CHF 1,000 for EU/EFTA residents at study start, and CHF 1,250 for students resident outside Switzerland and EU/EFTA, plus a CHF 300 final-semester diploma fee; semester hardship waivers may be requested.',
          action: 'Review current FHNW fee regulations and cantonal/foundation scholarship links on fhnw.ch',
        },
      ]),
      ...from(fhnwIntl, [
        {
          id: 'fhnw-hgk-swiss-visa-and-permit-timeline',
          kind: 'prepare',
          title: 'Plan visa-free 14-day permit registration or Type D visa at least 3 months ahead',
          detail:
            'EU/EFTA nationals — plus citizens of Australia, Brunei, Japan, Malaysia, New Zealand, Singapore, and the UK — enter Switzerland visa-free and register for a residence permit within 14 days. Third-country nationals must apply in person for a national Type D student visa at least 3 months before entry with FINMA-recognised bank proof of funds; confirm current Swiss immigration rules directly on sem.admin.ch and fhnw.ch.',
          action: 'Check Swiss visa and FINMA financial-proof instructions on fhnw.ch',
        },
      ]),
    ],
  },

  // ── 8. Europe — Musik-Akademie Basel (Basel, Switzerland) ─────────────────
  {
    id: 'musik-akademie-basel-fhnw-music-studies',
    collegeSlug: 'musik-akademie-basel',
    university: 'Musik-Akademie Basel',
    name: 'Bachelor’s & Master’s Music Studies (FHNW Academy of Music Basel)',
    region: 'europe',
    officialUrl: mabStudy,
    scope:
      'Degree study divisions across Classical, Early Music (Schola Cantorum Basiliensis), and Jazz administered through the Basel Academy of Music FHNW.',
    intake: 'Annual Autumn Intake',
    reviewed: reviewedWave24a,
    rules: [
      ...from(mabStudy, [
        {
          id: 'mab-fhnw-degree-divisions-and-auditions',
          kind: 'confirm',
          title: 'Confirm degree division (Classical, Early Music SCB, or Jazz) and audition timeline',
          detail:
            'University-level Bachelor’s and Master’s music programmes at Musik-Akademie Basel span Classical, Early Music (Schola Cantorum Basiliensis), and Jazz and are administered via the Basel Academy of Music FHNW; domestic and international applicants must verify programme-specific audition dates, language rules, FHNW semester fees, and Swiss study-permit lead times directly on musik-akademie.ch and fhnw.ch.',
          action: 'Review study divisions and FHNW admissions links on musik-akademie.ch/en/offer/study.html',
        },
      ]),
    ],
  },

  // ── 9. Middle East — The Academic College of Tel Aviv-Yaffo (Israel) ──────
  {
    id: 'mta-tel-aviv-six-schools-and-international-office',
    collegeSlug: 'academic-college-of-tel-aviv-yaffo',
    university: 'The Academic College of Tel Aviv-Yaffo',
    name: 'Undergraduate, Graduate & International Exchange Programmes',
    region: 'middle-east',
    officialUrl: mtaAbout,
    scope:
      'Degree studies across six academic schools in Jaffa (Tel Aviv-Yaffo) and inbound international / partner exchange enquiries via MTA International Academic Relations.',
    intake: 'Academic Year Intake',
    reviewed: reviewedWave24a,
    rules: [
      ...from(mtaAbout, [
        {
          id: 'mta-six-academic-schools',
          kind: 'confirm',
          title: 'Confirm degree programme prerequisites across MTA’s six academic schools',
          detail:
            'The Academic College of Tel Aviv-Yaffo offers undergraduate and graduate programmes across six academic schools in Jaffa (Tel Aviv-Yaffo); applicants must confirm current programme prerequisites, instruction language, and admission deadlines directly on mta.ac.il.',
          action: 'Review institutional overview and school tracks on int.mta.ac.il/about-us',
        },
      ]),
      ...from(mtaCs, [
        {
          id: 'mta-international-academic-relations',
          kind: 'prepare',
          title: 'Contact MTA International Academic Relations for inbound exchange & language verification',
          detail:
            'International students and inbound partner-university exchange candidates contact MTA’s Coordinator of International Academic Relations (international@mta.ac.il) to verify course availability, language of instruction, and Israeli student-visa procedures.',
          action: 'Confirm international admission or exchange eligibility via int.mta.ac.il/school-of-computer-science',
        },
      ]),
    ],
  },

  // ── 10. Middle East — Levinsky-Wingate Academic College (Tel Aviv, Israel) ─
  {
    id: 'levinsky-wingate-degrees-and-erasmus-exchange',
    collegeSlug: 'levinsky-wingate-academic-college',
    university: 'Levinsky-Wingate Academic College',
    name: 'Education, Movement & Sport Degrees and Erasmus+ Mobility',
    region: 'middle-east',
    officialUrl: lwAbout,
    scope:
      'B.Ed., teaching certificates, M.Ed., M.Teach., M.A.A.T., M.P.E., and preparatory tracks across Levinsky (Tel Aviv), Wingate (Netanya), and Eilat campuses plus Erasmus+ inbound exchange.',
    intake: 'Academic Year & Exchange Semesters',
    reviewed: reviewedWave24a,
    rules: [
      ...from(lwAbout, [
        {
          id: 'lw-campus-and-degree-scope',
          kind: 'confirm',
          title: 'Select degree track and campus (Levinsky Tel Aviv, Wingate Netanya, or Eilat)',
          detail:
            'Levinsky-Wingate Academic College delivers B.Ed. and teaching certificates, M.Ed., M.Teach., M.A.A.T., M.P.E., academic retraining, and pre-academic preparatory tracks across its Levinsky (Tel Aviv), Wingate (Netanya), and Eilat campuses.',
          action: 'Verify degree track prerequisites and campus location on l-w.ac.il',
        },
      ]),
      ...from(lwExch, [
        {
          id: 'lw-erasmus-inbound-exchange',
          kind: 'prepare',
          title: 'Check Erasmus+ partner nomination and English-taught course availability',
          detail:
            'Inbound international exchange students participate through the Erasmus+ Mobility Program with European partner institutions and select from English-taught offerings published on l-w.ac.il; verify partner agreements and Israeli student-visa timelines in advance.',
          action: 'Review Erasmus+ exchange details on l-w.ac.il/exchange-program/?lang=en',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — Hohai University (Nanjing, China) ────────────────
  {
    id: 'hohai-university-international-graduate-and-ug-routes',
    collegeSlug: 'hohai-university',
    university: 'Hohai University',
    name: 'International Graduate & Undergraduate Admissions (Nanjing)',
    region: 'east-southeast-asia',
    officialUrl: hhuGrad,
    scope:
      'Hohai University International School 2027–2028 graduate application guide, English-taught Master’s/PhD lists, CSC Silk Road Scholarship notices, and MOE 211 / Double First-Class status.',
    intake: '2027–2028 Academic Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(hhuGrad, [
        {
          id: 'hohai-2027-28-graduate-guide-and-csc',
          kind: 'prepare',
          title: 'Follow Hohai’s 2027–2028 International Graduate Guide and scholarship notices',
          detail:
            'International graduate candidates consult the 2027–2028 Application Guide for Graduate Programs, English-taught Master’s and PhD programme lists, and CSC Silk Road Scholarship announcements published by Hohai University International School (admission@hhu.edu.cn).',
          action: 'Check 2027–2028 graduate admission guides and scholarship windows on ie.hhu.edu.cn/14688/list.htm',
        },
      ]),
      ...from(hhuAbout, [
        {
          id: 'hohai-moe-double-first-class-verification',
          kind: 'confirm',
          title: 'Verify domestic national-cycle vs International School admission channel',
          detail:
            'Hohai University is a state key university directly under China’s Ministry of Education on the 211 Project and Double First-Class initiative; domestic candidates enter through China’s national undergraduate and postgraduate cycles while foreign applicants apply via Hohai University International School.',
          action: 'Confirm admission channel and active notices on ie.hhu.edu.cn/7294/list.htm',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Nanjing Tech University (Nanjing, China) ─────────
  {
    id: 'nanjing-tech-university-admissions-and-phd-funding',
    collegeSlug: 'nanjing-tech-university',
    university: 'Nanjing Tech University',
    name: 'Undergraduate, Master’s, PhD & International Admissions',
    region: 'east-southeast-asia',
    officialUrl: njtechAdm,
    scope:
      'NanjingTech domestic undergraduate/graduate portals, stated regular PhD tuition + stipend funding, and International Students portal (coe.njtech.edu.cn).',
    intake: 'Annual Admission Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(njtechAdm, [
        {
          id: 'njtech-portal-selection-and-phd-funding',
          kind: 'confirm',
          title: 'Use the matching NanjingTech portal and check stated regular PhD funding terms',
          detail:
            'Domestic undergraduate and graduate applicants use zhaosheng.njtech.edu.cn and gra.njtech.edu.cn, while international candidates seeking Bachelor’s, Master’s, PhD, or Chinese Language Preparatory enrolment apply through coe.njtech.edu.cn. NanjingTech’s admissions page states that it provides full tuition, fees, and a stipend for regularly enrolled, degree-seeking PhD candidates for all years of regular enrolment subject to satisfactory academic performance; confirm current cohort terms on the portal.',
          action: 'Verify portal links, language requirements, and funding rules on en.njtech.edu.cn/Admissions.htm',
        },
      ]),
    ],
  },

  // ── 13. India — Gurugram University (Gurugram, Haryana) ───────────────────
  {
    id: 'gurugram-university-utd-and-affiliated-admissions',
    collegeSlug: 'gurugram-university',
    university: 'Gurugram University',
    name: 'University Teaching Departments (UTDs) & Affiliated Admissions',
    region: 'india',
    officialUrl: gurugramAbout,
    scope:
      'Annual UTD and affiliated college admission notices, merit lists, OCET pharmacy schedules, open counselling, and international helpdesk verification in Gurugram.',
    intake: 'Annual State University Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(gurugramAbout, [
        {
          id: 'gurugram-merit-ocet-and-counselling',
          kind: 'prepare',
          title: 'Track UTD admission notices, merit lists, OCET pharmacy dates, and open counselling',
          detail:
            'Domestic candidates applying to Gurugram University’s University Teaching Departments (UTDs) and affiliated colleges monitor annual admission notices, merit lists, OCET pharmacy schedules, and open counselling rounds directly on gurugramuniversity.ac.in.',
          action: 'Check active admission notices and counselling schedules on gurugramuniversity.ac.in',
        },
      ]),
      ...from(gurugramDean, [
        {
          id: 'gurugram-international-helpdesk-confirm',
          kind: 'confirm',
          title: 'Confirm international seat availability and equivalence with the university helpdesk',
          detail:
            'International applicants must verify current seat availability, degree equivalence rules, and admission deadlines directly with the Gurugram University helpdesk (helpdesk@gurugramuniversity.ac.in) before applying.',
          action: 'Verify international admission rules via gurugramuniversity.ac.in',
        },
      ]),
    ],
  },

  // ── 14. India — BML Munjal University (Gurugram, Haryana) ─────────────────
  {
    id: 'bml-munjal-university-mba-btech-and-intl-routes',
    collegeSlug: 'bml-munjal-university',
    university: 'BML Munjal University',
    name: 'B.Tech., MBA & International Admissions (Gurugram)',
    region: 'india',
    officialUrl: bmuMba,
    scope:
      'BMU MBA entrance exams (CAT/NMAT/GMAT/CMAT/XAT/GRE/BMU-MAT) & Case Discussion/PI, International Admissions (open until August 2027), and Year 1 B.Tech. INR/USD tuition.',
    intake: '2026–27 & 2027–28 Cycles',
    reviewed: reviewedWave24a,
    rules: [
      ...from(bmuMba, [
        {
          id: 'bmu-mba-exams-and-interview',
          kind: 'prepare',
          title: 'Submit an accepted MBA test score, INR 2,000 fee, and complete Case Discussion + PI',
          detail:
            'For MBA admission, BML Munjal University accepts CAT, NMAT, GMAT, CMAT, XAT, GRE, or BMU-MAT scores with an INR 2,000 application fee, followed by a Personal Interview including a Case Discussion; provisional offers are available to final-year graduates pending mark-sheet verification.',
          action: 'Check MBA eligibility, accepted tests, and interview stages on bmu.edu.in/courses/mba/mba-admission-process/',
        },
      ]),
      ...from(bmuIntl, [
        {
          id: 'bmu-international-admissions-process',
          kind: 'confirm',
          title: 'Apply online as an international candidate (open until August 2027)',
          detail:
            'International candidates apply online (admissions open until August 2027) using Class 10/12 results for undergraduate or bachelor’s results for postgraduate study, followed by an AI interview, test, Faculty Interaction, and Personal Interview depending on programme (internationaladmissions@bmu.edu.in).',
          action: 'Review international admission steps on bmu.edu.in/admission/international-admissions/',
        },
      ]),
      ...from(bmuBtechFees, [
        {
          id: 'bmu-btech-inr-and-usd-tuition',
          kind: 'confirm',
          title: 'Check published B.Tech. Year 1 INR (India/SAARC-4) vs USD (Foreign/NRI/PIO/OCI) tuition',
          detail:
            'BMU’s published B.Tech. fee structure lists Year 1 tuition at INR 4,20,000 (USD 6,950 Foreign/PIO/NRI/OCI) for B.Tech. CSE and INR 3,74,000 (USD 6,200) for EComE/ME, excluding one-time registration fee (INR 35,000 / USD 600), refundable security deposit (INR 25,000 / USD 400), and hostel charges; Nepal, Bangladesh, Sri Lanka, and Bhutan residents follow the Indian fee table.',
          action: 'Confirm programme tuition, hostel, and registration fees on bmu.edu.in/courses/b-tech/fee-structure/',
        },
      ]),
    ],
  },

  // ── 15. India — Jiwaji University, Gwalior (Madhya Pradesh) ───────────────
  {
    id: 'jiwaji-university-gwalior-samarth-admissions',
    collegeSlug: 'jiwaji-university-gwalior',
    university: 'Jiwaji University, Gwalior',
    name: 'Campus Faculties & Affiliated College Admissions',
    region: 'india',
    officialUrl: jiwajiAbout,
    scope:
      'Jiwaji University annual Admission Notification and online Samarth / MP Higher Education application workflow plus Student Help Centre verification for international applicants.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(jiwajiAbout, [
        {
          id: 'jiwaji-samarth-and-mp-portal',
          kind: 'prepare',
          title: 'Review the annual Admission Notification and apply via Samarth / MP portal',
          detail:
            'Domestic applicants consult Jiwaji University’s annual Admission Notification and Admission Rules on jiwaji.edu and apply online through the Samarth / MP Higher Education admissions portal for campus departments and affiliated colleges across Gwalior and surrounding districts.',
          action: 'Check annual Admission Notification and Samarth links on jiwaji.edu/About/About-Us',
        },
      ]),
      ...from(jiwajiAcc, [
        {
          id: 'jiwaji-international-help-centre',
          kind: 'confirm',
          title: 'Verify international equivalence and openings with Student Help Centre',
          detail:
            'Prospective international students should confirm current degree eligibility, equivalence rules, and open campus programmes with the Jiwaji University Student Help Centre (studenthelpcentre@jiwaji.edu) before applying.',
          action: 'Verify international admission rules via jiwaji.edu/About/accreditation-or-ranking',
        },
      ]),
    ],
  },

  // ── 16. India — LNIPE, Gwalior (Madhya Pradesh) ───────────────────────────
  {
    id: 'lnipe-gwalior-cuet-and-physical-skill-admissions',
    collegeSlug: 'lnipe-gwalior',
    university: 'Lakshmibai National Institute of Physical Education, Gwalior',
    name: 'B.P.Ed., M.P.Ed., M.S.M., M.S.S. & Sports Coaching Admissions',
    region: 'india',
    officialUrl: lnipeAdm,
    scope:
      'CUET UG (B.P.Ed.) / CUET PG (M.P.Ed., M.S.M.) + campus Physical Fitness & Sports Skill Proficiency Tests, M.S.S./D.N. online proctored test, and Foreign/PIO/NRI notice.',
    intake: 'Annual Admission Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(lnipeAdm, [
        {
          id: 'lnipe-cuet-physical-and-skill-tests',
          kind: 'prepare',
          title: 'Complete CUET UG/PG (or LNIPE test) plus Physical Fitness & Sports Skill tests',
          detail:
            'B.P.Ed. requires CUET UG and M.P.Ed./M.S.M. require CUET PG, followed by registration on the LNIPE portal, campus Physical Fitness Test and Sports Skill Proficiency Test, and multi-phase online counselling. M.S.S. and D.N. use LNIPE’s online proctored entrance test, while D.S.C., P.G.D.S.C., and P.G.D.S.S.C. follow published entrance, written/physical fitness, and sports-skill schedules.',
          action: 'Review programme-specific test and counselling schedules on lnipe.edu.in/sp_admission_info.php',
        },
        {
          id: 'lnipe-foreign-pio-nri-route',
          kind: 'confirm',
          title: 'Follow LNIPE’s Foreign Students / PIO / NRI admission notice',
          detail:
            'Foreign Nationals, Persons of Indian Origin (PIO), and Non-Resident Indians (NRI) apply under LNIPE’s published Foreign Students / PIO / NRI admission notice on lnipe.edu.in and confirm active course availability and equivalence rules with the admission office.',
          action: 'Confirm Foreign / PIO / NRI procedures directly on lnipe.edu.in/sp_admission_info.php',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland Peer — University of Bristol ─────────────────────────
  {
    id: 'university-of-bristol-undergraduate-ucas-and-atas',
    collegeSlug: 'university-of-bristol',
    university: 'University of Bristol',
    name: 'Undergraduate Degree Admissions (UCAS BRISL B78 & International)',
    region: 'uk-ireland',
    officialUrl: bristolIntl,
    scope:
      'UCAS institution code BRISL B78, 15 Oct 2026 (Med/Dent/Vet) & 13 Jan 2027 (equal consideration) / 30 Jun deadlines, VMCAS D102 (15 Sep 2026), ATAS, and confirmed Home fees.',
    intake: '2027 Entry',
    reviewed: reviewedWave24a,
    rules: [
      ...from(bristolIntl, [
        {
          id: 'bristol-ucas-deadlines-and-vmcas',
          kind: 'prepare',
          title: 'Apply via UCAS (code BRISL B78) by 15 Oct 2026 (Med/Dent/Vet) or 13 Jan 2027',
          detail:
            'Undergraduate applicants apply via UCAS (code BRISL B78, max five choices; max four for medicine, dentistry, or veterinary science). Equal consideration closes 13 January 2027 (6 p.m. UK time) and the final international deadline is 30 June; Medicine/Dentistry/Veterinary close 15 October 2026 (6 p.m. UK time). North American graduate-entry applicants to BVSc Accelerated Graduate Entry (D102) may apply via VMCAS by 15 September 2026 (11:59 p.m. EST); the International Foundation Programme applies directly to Bristol.',
          action: 'Verify UCAS, VMCAS, and International Foundation deadlines on bristol.ac.uk/study/undergraduate/apply/international/',
        },
        {
          id: 'bristol-atas-requirement',
          kind: 'confirm',
          title: 'Check Academic Technology Approval Scheme (ATAS) for integrated Master’s (MEng/MSci)',
          detail:
            'Visa-requiring students entering specified MEng or MSci science and engineering courses need an ATAS certificate (valid up to six months for visa application; ~20 working days average processing; apply up to nine months before course start). Nationals of EU/EEA countries, Australia, Canada, Japan, New Zealand, Singapore, South Korea, Switzerland, and the USA are exempt.',
          action: 'Confirm whether your course requires a CAH3 code and ATAS certificate on bristol.ac.uk',
        },
      ]),
      ...from(bristolFees, [
        {
          id: 'bristol-confirmed-home-and-intl-fee-rules',
          kind: 'confirm',
          title: 'Check confirmed Home fees (2026/27 £9,790; 2027/28 £10,050) and 8% international cap',
          detail:
            'Bristol lists confirmed Home undergraduate tuition (UK, Channel Islands, Isle of Man) at £9,790 for 2026/27 and £10,050 for 2027/28. International fees vary by course and are reviewed annually with increases generally linked to inflation, capped at a maximum of 8% per year (excluding clinical courses); deferred students pay the fee of their actual start year.',
          action: 'Review tuition fee rules and placement fee reductions on bristol.ac.uk/study/undergraduate/fees-funding/',
        },
      ]),
    ],
  },

  // ── 18. Australia & NZ Peer — The University of Sydney ────────────────────
  {
    id: 'university-of-sydney-undergraduate-and-international-routes',
    collegeSlug: 'university-of-sydney',
    university: 'The University of Sydney',
    name: 'Undergraduate & International Coursework Admissions',
    region: 'australia-nz',
    officialUrl: sydneyIntl,
    scope:
      'Domestic UAC route vs international direct/agent/UAC channels, Genuine Student (GS) assessment, OSHC/eCoE steps, and 2027 indicative international tuition.',
    intake: '2026 & 2027 Intakes',
    reviewed: reviewedWave24a,
    rules: [
      ...from(sydneyIntl, [
        {
          id: 'sydney-intl-channel-gs-and-ecoe',
          kind: 'prepare',
          title: 'Use Direct/Agent (overseas quals) or UAC (Australian Year 12/IB) and satisfy GS + OSHC',
          detail:
            'International applicants with overseas qualifications apply directly from the course page or via an authorised agent (with an application processing fee), while international students completing Australian Year 12 or an IB Diploma in Australia apply through UAC. Candidates must satisfy Australia’s Genuine Student (GS) requirement, submit certified digital transcripts (e.g. My eQuals, MyCreds, Parchment, NSC) and NAATI/official translations if non-English, pay first-semester fees for an eCoE, and arrange Overseas Student Health Cover (OSHC).',
          action: 'Follow the 10-step international application guide on sydney.edu.au/study/applying/how-to-apply/international-students.html',
        },
      ]),
      ...from(sydneyDom, [
        {
          id: 'sydney-domestic-uac-and-csp',
          kind: 'confirm',
          title: 'Confirm domestic UAC rounds, CSP/HECS-HELP, and Sciences Po direct exception',
          detail:
            'Domestic undergraduate applicants (Australian/NZ citizens, Australian PRs, permanent humanitarian or Pacific Engagement visa holders) apply via UAC — except Sciences Po Dual Degrees, which apply directly to the University of Sydney. Most Semester 1 offers issue in December Round 2 (clinical/combined medicine and veterinary courses make no offers before December Round 2); eligible domestic entrants are automatically considered for a Commonwealth Supported Place (CSP).',
          action: 'Review domestic UAC rounds and course restrictions on sydney.edu.au/study/applying/how-to-apply/undergraduate.html',
        },
      ]),
      ...from(sydneyFees, [
        {
          id: 'sydney-2027-indicative-intl-tuition',
          kind: 'confirm',
          title: 'Review 2027 indicative first-year international tuition (48 credit points / 1 EFTSL)',
          detail:
            'University of Sydney’s 2027 indicative first-year international tuition guide (based on 48 credit points / 1 EFTSL) lists AUD 55,100 (Architecture UG), AUD 59,100 (Economics & Law UG), AUD 63,600 (Engineering/CS, Dentistry & Pharmacy UG), AUD 51,700 (Nursing UG), and AUD 64,800 (Economics & Medicine/Public Health PG coursework); fees are subject to annual review and dual/MD/DMD degrees differ.',
          action: 'Check area-level 2026 and 2027 indicative international fees on sydney.edu.au/study/fees-and-loans/international-student-tuition-fees.html',
        },
      ]),
    ],
  },

  // ── 19. Russia & CIS Peer — RUDN University (Moscow, Russia) ──────────────
  {
    id: 'rudn-university-international-ug-and-masters-admissions',
    collegeSlug: 'rudn-university',
    university: 'RUDN University',
    name: 'International Bachelor’s, Specialist & Master’s Admissions',
    region: 'russia',
    officialUrl: rudnUg,
    scope:
      'RUDN 2026/2027 self-funded and quota admission deadlines, ruID / Personal Account submission, portfolio competition (30–100 points), and TORFL-I / remote language interview.',
    intake: '2026–27 Academic Cycle',
    reviewed: reviewedWave24a,
    rules: [
      ...from(rudnUg, [
        {
          id: 'rudn-ug-deadlines-and-channels',
          kind: 'prepare',
          title: 'Check RUDN UG/Specialist submission windows (2026/27 published schedule — verify 2027/28 dates)',
          detail:
            'On RUDN’s published 2026/27 fee-paying Bachelor’s/Specialist schedule, document submission ran June 20 to August 10, 2026 (entrance exams through August 18; admission orders by August 28; full-time start September 1), with an additional contract-based round through October 2, 2026 for holders of state-issued foreign education certificates (verify updated 2027/28 dates on international.rudn.ru). Apply via ruID or RUDN’s Personal Account for International Applicants (enquiries: intstudent@rudn.ru); scholarship paths include the Russian Government Quota, RUDN Open Olympiad, and Open Doors.',
          action: 'Verify current undergraduate/specialist dates and submission channels on international.rudn.ru/undergraduate/',
        },
      ]),
      ...from(rudnExams, [
        {
          id: 'rudn-entrance-portfolio-and-language',
          kind: 'confirm',
          title: 'Prepare for the Portfolio Competition (30–100 pts) and remote language interview / TORFL-I',
          detail:
            'RUDN’s 2026/2027 entrance exams use a 100-point scale with a minimum passing score of 30. Bachelor’s/Specialist programmes taught in Russian require a Russian Language remote interview (or TORFL-I / B1 certificate or higher) plus Portfolio Competition; foreign-language programmes require a Foreign Language remote interview (or proficiency certificate) plus Portfolio Competition; Master’s programmes assess the Portfolio Competition.',
          action: 'Check entrance examination formats and minimum scores on international.rudn.ru/undergraduate/vstupitelnye-ispytaniya/',
        },
      ]),
      ...from(rudnMa, [
        {
          id: 'rudn-masters-deadlines-and-portfolio-contents',
          kind: 'prepare',
          title: 'Check Master’s portfolio windows (2026/27 published schedule — verify 2027/28 dates)',
          detail:
            'On RUDN’s published 2026/27 full-time fee-paying Master’s schedule, document submission ran June 20 to August 13, 2026 (entrance period through August 19; admission orders through August 29; additional contract deadline October 2, 2026 — verify updated 2027/28 dates on international.rudn.ru). The Master’s portfolio (30–100 points) evaluates prior GPA, language certificate, motivation letter, academic/research publications or conferences, TOP-500 ARWU/QS/THE (or TOP-200 subject) diplomas, Olympiads, and recommendation letters.',
          action: 'Review current Master’s deadlines and portfolio scoring elements on international.rudn.ru/master/',
        },
      ]),
    ],
  },
];
