// Wave 32A expansion — reviewed programme eligibility profiles for all 16 Wave 31B institutions
// plus Queen Mary University of London (UK & Ireland), Saint Mary's University (Canada),
// Southern Cross University (Australia & NZ), Georgetown University in Qatar (Middle East),
// Kyushu University (East & SE Asia), and American University of Central Asia (Russia & CIS)
// for 9/9 destination parity (22 net-new routes total: 533 -> 555 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-15.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave32a = '2026-12-15';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 31B (16 institutions — QA-verified live HTTP 200 official URLs in wave32a-consolidated-provenance.json)
const wsuFaq = 'https://wsutech.edu/admissions/faq/';
const wsuTesting = 'https://wsutech.edu/admissions/testing/';
const khsuReqs =
  'https://kansascom.kansashsu.org/admissions/application-process/admission-requirements/';
const khsuAcc = 'https://kansascom.kansashsu.org/about/accreditation/';
const wdtcDom = 'https://www.wdt.edu/future-students/admissions-process/';
const wdtcIntl = 'https://www.wdt.edu/future-students/international-students-admissions/';
const nauFaq = 'https://www.national.edu/admissions-faq/';
const nauParalegal =
  'https://www.national.edu/programs/paralegal-studies-college-of-legal-studies/';
const mctcStart = 'https://www.mctc.edu/admissions/getting-started/';
const mctcAcc = 'https://www.mctc.edu/academics/accreditation/';
const amerionAdm = 'https://amerion.edu/admissions-and-financial-aid/';
const amerionAcc = 'https://amerion.edu/accreditation/';
const bauGeo =
  'https://bauinternational.edu.ge/en/content/mighebis-procedura-saqartvelos-moqalaqeebistvis';
const bauIntl =
  'https://bauinternational.edu.ge/en/content/mighebis-procedura-saertashoriso-aplikantebistvis';
const abmuNat = 'https://abmu.edu.ge/en/education/how-to-admit/national-exams';
const abmuLang = 'https://abmu.edu.ge/en/education/how-to-admit/language-proficiency';
const coerAdm = 'https://coeruniversity.ac.in/admissions';
const coerFaq = 'https://coeruniversity.ac.in/admissions/faq';
const quantumAdm = 'https://quantumuniversity.edu.in/admissions';
const gvcUg = 'https://www.gvc.ac.in/ug-admission-2026/';
const gvcPg = 'https://www.gvc.ac.in/pg-admission-2026/';
const gecskpCourses = 'https://www.gecskp.ac.in/courses.php';
const tpgitProgs = 'https://tpgit.edu.in/programs-offered';
const mgacCourses = 'https://www.mgacvlr.edu.in/courses.html';
const lgbrimhAdm = 'https://www.lgbrimh.gov.in/admission.html';
const tezpurAdm = 'https://www.tezpurcollege.com/admission.php';

// 6 Peer Destination Institutions (UK & Ireland, Canada, Australia & NZ, Middle East, East & SE Asia, Russia & CIS)
const qmulApply = 'https://www.qmul.ac.uk/international-students/how-to-apply/';
const qmulIntlFees =
  'https://www.qmul.ac.uk/tuitionfees/tuition-fee-faqs/international-fee-faqs/';
const smuIntl = 'https://www.smu.ca/future-students/admissions/internationaladmissions/';
const smuUgFees = 'https://www.smu.ca/academics/undergraduate-tuition-and-fees.html';
const scuIntl =
  'https://www.scu.edu.au/study/international-study/how-to-apply-international-future-students/';
const scuFees =
  'https://www.scu.edu.au/current-students/student-administration/fees-and-charges/international-fee-information/';
const guqApply = 'https://www.qatar.georgetown.edu/admissions/how-to-apply/';
const guqAdm = 'https://www.qatar.georgetown.edu/admissions/';
const kyushuAdm = 'https://www.isc.kyushu-u.ac.jp/intlweb/en/admission';
const kyushuFees = 'https://www.kyushu-u.ac.jp/en/admission/fees/expenses/';
const aucaAdm = 'https://www.auca.kg/en/admissions/';
const aucaAid = 'https://www.auca.kg/en/financial_aid/';

export const WAVE32A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — WSU Tech (Wichita, Kansas) ───────────────────────────────────
  {
    id: 'wsu-tech-technical-and-associate-admissions',
    collegeSlug: 'wsu-tech',
    university: 'WSU Tech',
    name: 'Technical Certificate, Associate Degree & Nursing Testing Pathway',
    region: 'usa',
    officialUrl: wsuFaq,
    scope:
      'WSU Tech no-fee rolling admissions in Wichita, advising centers (NCAT & WSU Tech South), and placement/CLEP/NLN NEX testing rules.',
    intake: 'Rolling Entry (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(wsuFaq, [
        {
          id: 'wsu-tech-application-and-advising',
          kind: 'prepare',
          title: 'Submit the free application and meet an academic advisor',
          detail:
            'WSU Tech charges no application fee and enforces no fixed application deadline; applicants submit the admissions application and meet an academic advisor at the NCAT (4004 N. Webb Rd) or WSU Tech South (3821 E. Harry) enrollment centers.',
          action: 'Review rolling admission steps on wsutech.edu',
        },
      ]),
      ...from(wsuTesting, [
        {
          id: 'wsu-tech-placement-and-nln-nex',
          kind: 'confirm',
          title: 'Check ACCUPLACER, CLEP, and NLN NEX nursing exam thresholds',
          detail:
            'WSU Tech’s Testing page documents ACCUPLACER placement testing, CLEP credit testing at the WSU Tech South Campus Testing Center, and the NLN NEX entrance exam (replacing TEAS for LPN and RN admission from Fall 2025; USD 55 per attempt; minimum 138 composite and 63 verbal).',
          action: 'Verify current testing requirements on wsutech.edu',
        },
      ]),
    ],
  },

  // ── 2. USA — Kansas Health Science University (KHSU / KansasCOM) ──────────
  {
    id: 'khsu-kansascom-do-aacomas-admissions',
    collegeSlug: 'kansas-health-science-university',
    university: 'Kansas Health Science University (KHSU)',
    name: 'Doctor of Osteopathic Medicine (DO) Admissions (AACOMAS)',
    region: 'usa',
    officialUrl: khsuReqs,
    scope:
      'KansasCOM DO admission prerequisites (GPA, MCAT, 51 prerequisite semester hours, recommendations via AACOMAS) and current accreditation disclosures.',
    intake: 'Annual Fall DO Cohort (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(khsuReqs, [
        {
          id: 'khsu-do-gpa-mcat-prereqs',
          kind: 'confirm',
          title: 'Meet bachelor’s, 3.0 GPA, MCAT, and 51-hour prerequisite criteria',
          detail:
            'Applicants apply via AACOMAS with a bachelor’s degree from a U.S. Department of Education-recognized accredited institution prior to matriculation, minimum 3.0 cumulative and 3.0 science GPA, an MCAT score dated within three years (500+ recommended), 51 semester hours of grade-C-or-higher prerequisites, healthcare experience, and two recommendation letters (one pre-med adviser/committee or science faculty and one DO/MD physician).',
          action: 'Verify current DO entry requirements on kansascom.kansashsu.org',
        },
      ]),
      ...from(khsuAcc, [
        {
          id: 'khsu-accreditation-status-check',
          kind: 'confirm',
          title: 'Review WSCUC accreditation and COCA Accreditation with Warning status',
          detail:
            'KHSU’s Accreditation page discloses that institutional WSCUC accreditation was granted in June 2026 and that KansasCOM’s DO programme holds COCA Accreditation with Warning (effective April 2026); prospective applicants should check the latest WSCUC and COCA updates directly before enrolling.',
          action: 'Check live accreditation updates on kansascom.kansashsu.org',
        },
      ]),
    ],
  },

  // ── 3. USA — Western Dakota Technical College (WDTC) ──────────────────────
  {
    id: 'wdtc-domestic-and-international-admissions',
    collegeSlug: 'western-dakota-technical-college',
    university: 'Western Dakota Technical College (WDTC)',
    name: 'Domestic & International AAS, Diploma & Certificate Admissions',
    region: 'usa',
    officialUrl: wdtcDom,
    scope:
      'WDTC Rapid City free domestic application, ACCUPLACER/ACT/SAT testing, MMR compliance, and international F-1 (2.75 GPA, ECE & I-20) pathway.',
    intake: 'Published Academic Terms (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(wdtcDom, [
        {
          id: 'wdtc-domestic-process',
          kind: 'prepare',
          title: 'Complete free application, placement testing, advising, and MMR proof',
          detail:
            'Domestic applicants submit the free online application, take ACCUPLACER placement testing (USD 15; waived with qualifying ACT sub-scores of 18+ or SAT scores within five years), complete admissions advising, send official high school transcripts or GED scores, and verify two-dose MMR immunization for on-campus study.',
          action: 'Check domestic admission steps on wdt.edu',
        },
      ]),
      ...from(wdtcIntl, [
        {
          id: 'wdtc-international-f1-pathway',
          kind: 'confirm',
          title: 'Confirm 2.75 GPA, ECE evaluation, English proficiency, and I-20 finances',
          detail:
            'International applicants apply to approved AAS, diploma, and certificate tracks with at least a 2.75 GPA at secondary and post-secondary levels, college-ready ACCUPLACER scores, translated transcripts (with Educational Credential Evaluators evaluation for international high school diplomas), TOEFL or IELTS unless exempt, passport, and an Official Statement of Finances for Form I-20 issuance (verify U.S. F-1 visa requirements on official government sources).',
          action: 'Review international checklist on wdt.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — National American University (NAU) ───────────────────────────
  {
    id: 'nau-online-degree-and-paralegal-admissions',
    collegeSlug: 'national-american-university',
    university: 'National American University (NAU)',
    name: 'Online Undergraduate, Graduate & ABA Paralegal Studies Admissions',
    region: 'usa',
    officialUrl: nauFaq,
    scope:
      'NAU no-fee undergraduate application, registration cutoff via mycampus.national.edu, and ABA-approved Paralegal Studies synchronous course rule.',
    intake: 'Published Online Terms (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(nauFaq, [
        {
          id: 'nau-no-fee-and-registration',
          kind: 'prepare',
          title: 'Apply with no UG fee and register before the one-week class cutoff',
          detail:
            'NAU charges no application fee for undergraduate programmes; course registration typically closes one week before class start and is completed through mycampus.national.edu after financial arrangements are made.',
          action: 'Confirm term registration dates on national.edu',
        },
      ]),
      ...from(nauParalegal, [
        {
          id: 'nau-aba-paralegal-sync-rule',
          kind: 'confirm',
          title: 'Note synchronous legal specialty requirement for ABA Paralegal Studies',
          detail:
            'Students pursuing NAU’s ABA-approved Paralegal Studies AAS or BS online degrees must complete three legal specialty courses (13.5 quarter credits) taught synchronously via online video conferencing.',
          action: 'Review ABA Paralegal Studies requirements on national.edu',
        },
      ]),
    ],
  },

  // ── 5. USA — Mountwest Community & Technical College (MCTC) ───────────────
  {
    id: 'mctc-huntington-associate-and-allied-health',
    collegeSlug: 'mountwest-community-and-technical-college',
    university: 'Mountwest Community & Technical College (MCTC)',
    name: 'Associate Degree, JumpStart & Allied Health Admissions',
    region: 'usa',
    officialUrl: mctcStart,
    scope:
      'MCTC Huntington three-step online application, transcript/GED & placement steps, JumpStart early college, and programmatic accreditation disclosures.',
    intake: 'Published Academic Semesters (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(mctcStart, [
        {
          id: 'mctc-three-step-portal',
          kind: 'prepare',
          title: 'Complete the three-step online application, transcript, and placement process',
          detail:
            'First-time degree-seeking freshmen apply in three steps via MCTC’s online portal, verify their emailed application link, and submit an official high school transcript or GED alongside placement testing and orientation; Wayne and Cabell County high school seniors with a 2.0+ GPA may also enter JumpStart early-college tracks.',
          action: 'Follow getting-started steps on mctc.edu',
        },
      ]),
      ...from(mctcAcc, [
        {
          id: 'mctc-programmatic-accreditation',
          kind: 'confirm',
          title: 'Verify allied health accreditation status before enrolling',
          detail:
            'MCTC’s Accreditation page lists programmatic accreditation including CAPTE (Physical Therapist Assistant), CAHIIM (Health Information Technology), ASHP/ACPE (Pharmacy Technician), and CAAHEP (Medical Assistant and Paramedic), and explicitly discloses that Surgical Technology is seeking CAAHEP accreditation — confirm active status directly with MCTC.',
          action: 'Check live programmatic accreditation on mctc.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — Amerion College (Huntington, West Virginia) ──────────────────
  {
    id: 'amerion-college-open-admission-and-hlc-check',
    collegeSlug: 'amerion-college',
    university: 'Amerion College',
    name: 'Open-Admission Associate & Online/Hybrid Career Programmes',
    region: 'usa',
    officialUrl: amerionAdm,
    scope:
      'Amerion College open-admission diploma/GED workflow in Huntington and current Higher Learning Commission (HLC) probation disclosure.',
    intake: 'Quarterly Intakes (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(amerionAdm, [
        {
          id: 'amerion-open-admission-steps',
          kind: 'prepare',
          title: 'Submit open-admission application with U.S. diploma or state-recognized GED',
          detail:
            'Amerion College operates as an open-admission institution accepting applicants with a high school diploma from a U.S. state-recognized high school or a state-recognized GED via an online application followed by an admissions representative call, document signing, transcript retrieval, and optional FAFSA completion.',
          action: 'Review admissions steps on amerion.edu',
        },
      ]),
      ...from(amerionAcc, [
        {
          id: 'amerion-hlc-probation-check',
          kind: 'confirm',
          title: 'Review HLC Probation disclosure before enrolling',
          detail:
            'Amerion College’s Accreditation & Licensure page discloses that the institution was placed on Probation by the Higher Learning Commission (HLC) effective June 25, 2026 while remaining accredited during the probation period — verify current HLC status directly before committing.',
          action: 'Confirm current HLC accreditation status on amerion.edu',
        },
      ]),
    ],
  },

  // ── 7. Europe — BAU International University, Batumi (Georgia) ──────────────
  {
    id: 'bau-batumi-medical-and-international-admissions',
    collegeSlug: 'bau-international-university-batumi',
    university: 'BAU International University, Batumi',
    name: 'One-Cycle Medical/Dental & International Portal Admissions',
    region: 'europe',
    officialUrl: bauIntl,
    scope:
      'BAU Batumi Unified National Examinations (Georgian citizens) and international portal application (B2 English, NEET UG for Indian citizens, USD 500 fee & Ministry recognition).',
    intake: 'Published Academic Cycles (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(bauGeo, [
        {
          id: 'bau-batumi-georgian-une',
          kind: 'confirm',
          title: 'Meet Unified National Examinations thresholds (Georgian citizens)',
          detail:
            'Georgian citizens enrol in one-cycle medical/dental programmes through Georgia’s Unified National Examinations with published minimum competency thresholds of 80% in English Language, 30% in Georgian Language and Literature, 25% in Biology, and 25% in one elective (Chemistry, Physics, or Mathematics).',
          action: 'Confirm domestic UNE thresholds on bauinternational.edu.ge',
        },
      ]),
      ...from(bauIntl, [
        {
          id: 'bau-batumi-international-portal',
          kind: 'confirm',
          title: 'Prepare B2 English proof, USD 500 application fee, and Ministry recognition',
          detail:
            'Foreign citizens apply via the BAU online portal with high school/GCE A-level transcripts, passport copy, B2 English proof (TOEFL iBT 79, IELTS 6.5 Academic, PTE Academic 78, FCE B, CAE A, YDS 80, or BAU Proficiency 60), and NEET UG for Indian citizens; conditional acceptance issues within 2 days, followed by a non-refundable USD 500 application fee within 5 days and Ministry of Education of Georgia recognition taking up to 3 weeks (confirm home-country licensing and Georgian visa rules directly).',
          action: 'Review international admission procedure on bauinternational.edu.ge',
        },
      ]),
    ],
  },

  // ── 8. Europe — Avicenna – Batumi Medical University (ABMU, Georgia) ──────
  {
    id: 'avicenna-batumi-md-une-and-b1-english',
    collegeSlug: 'avicenna-batumi-medical-university',
    university: 'Avicenna – Batumi Medical University (ABMU)',
    name: 'One-Cycle Medical Doctor (MD) — Domestic UNE & International B1 Route',
    region: 'europe',
    officialUrl: abmuLang,
    scope:
      'ABMU Batumi Georgian Unified National Examinations registration and international B1 English proficiency requirement for the English-taught MD programme.',
    intake: 'Published Academic Cycles (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(abmuNat, [
        {
          id: 'abmu-domestic-une',
          kind: 'prepare',
          title: 'Complete Unified National Examinations and Rector’s Order registration',
          detail:
            'Domestic entrants gain student status on the basis of Georgia’s Unified National Examinations and complete document submission, academic and administrative registration, and contract signing within deadlines set by the Rector’s Order.',
          action: 'Check domestic UNE registration steps on abmu.edu.ge',
        },
      ]),
      ...from(abmuLang, [
        {
          id: 'abmu-international-b1-english',
          kind: 'confirm',
          title: 'Verify B1 English proficiency for the international MD track',
          detail:
            'International entrants to the English-taught One-Cycle Medical Doctor programme without Unified National Exams must document at least B1 English via an internationally recognized certificate (IELTS, TOEFL, Cambridge English, UNIcert, or EnglishScore), prior English-medium schooling proof, or the exam administered by ABMU’s Centre of Foreign Languages (confirm home-country medical recognition and Georgian student-visa rules directly).',
          action: 'Review English proficiency rules on abmu.edu.ge',
        },
      ]),
    ],
  },

  // ── 9. India — COER University, Roorkee ───────────────────────────────────
  {
    id: 'coer-university-roorkee-admissions-and-jee',
    collegeSlug: 'coer-university-roorkee',
    university: 'COER University, Roorkee',
    name: 'UG & PG Admissions (Online/Campus Registration & JEE Main B.Tech.)',
    region: 'india',
    officialUrl: coerAdm,
    scope:
      'COER University Roorkee online or campus registration (INR 1,000 fee), English-medium merit/entrance selection, and B.Tech. JEE Main + 75% Class 12 science criteria.',
    intake: '2026–2027 Academic Session',
    reviewed: reviewedWave32a,
    rules: [
      ...from(coerAdm, [
        {
          id: 'coer-registration-route',
          kind: 'prepare',
          title: 'Complete online or campus Admission Office registration (INR 1,000)',
          detail:
            'Candidates apply either online (completing the admission form, selecting college and course, uploading documents, and paying the online registration fee) or offline at the Roorkee–Haridwar Road campus Admission Office with an INR 1,000 registration fee.',
          action: 'Check current 2026–27 admission steps on coeruniversity.ac.in',
        },
      ]),
      ...from(coerFaq, [
        {
          id: 'coer-btech-jee-and-merit',
          kind: 'confirm',
          title: 'Confirm JEE Main score and 75% Class 12 science aggregate for B.Tech.',
          detail:
            'COER’s FAQ specifies English-medium instruction, merit- and entrance-based admission with zero donation seats, and valid JEE Main scores plus a minimum 75% Class 12 science aggregate for direct B.Tech. eligibility.',
          action: 'Verify B.Tech. and programme criteria on coeruniversity.ac.in',
        },
      ]),
    ],
  },

  // ── 10. India — Quantum University, Roorkee ───────────────────────────────
  {
    id: 'quantum-university-roorkee-qcare-admissions',
    collegeSlug: 'quantum-university-roorkee',
    university: 'Quantum University, Roorkee',
    name: 'UG & PG Admissions via Q-CARE Four-Step Workflow',
    region: 'india',
    officialUrl: quantumAdm,
    scope:
      'Quantum University Roorkee INR 1,200 registration, 60-minute Q-CARE exam, Provisional Letter of Admission (15-day deposit window), and Confirmation Letter.',
    intake: '2026–2027 Admissions Cycle',
    reviewed: reviewedWave32a,
    rules: [
      ...from(quantumAdm, [
        {
          id: 'quantum-four-step-qcare',
          kind: 'prepare',
          title: 'Register (INR 1,200), sit 60-minute Q-CARE, and meet the 15-day PLA window',
          detail:
            'Applicants complete Quantum University’s four-step process: submit the online form with an INR 1,200 registration fee, book and sit the 60-minute Q-CARE (Quantum Entrance cum Scholarship Exam), receive a Provision Letter of Admission (PLA) with 15 days to pay the first fee instalment, and verify documents to receive the Confirmation Letter of Admission (CLA).',
          action: 'Review Q-CARE booking and deadlines on quantumuniversity.edu.in',
        },
      ]),
    ],
  },

  // ── 11. India — Government Victoria College, Palakkad ─────────────────────
  {
    id: 'government-victoria-college-palakkad-calicut-cap',
    collegeSlug: 'government-victoria-college-palakkad',
    university: 'Government Victoria College, Palakkad',
    name: 'CUFYUGP Undergraduate & Postgraduate Calicut CAP Admissions',
    region: 'india',
    officialUrl: gvcUg,
    scope:
      'Government Victoria College Palakkad University of Calicut CAP allotments, campus QR registration, nodal verification, and UG/PG admission documents.',
    intake: '2026–2027 Calicut CAP Cycle',
    reviewed: reviewedWave32a,
    rules: [
      ...from(gvcUg, [
        {
          id: 'gvc-ug-cufyugp-cap',
          kind: 'prepare',
          title: 'Report on campus after University of Calicut CUFYUGP CAP allotment',
          detail:
            'Four-year undergraduate (CUFYUGP) admission follows University of Calicut CAP allotments; allotted students report on campus with their CAP ID, original certificates, photocopies, and three passport-size photographs for QR registration, nodal verification, Principal approval, and fee payment.',
          action: 'Check UG CAP admission instructions on gvc.ac.in',
        },
      ]),
      ...from(gvcPg, [
        {
          id: 'gvc-pg-cap-documents',
          kind: 'confirm',
          title: 'Prepare University of Calicut PG CAP verification packet',
          detail:
            'Postgraduate entrants under University of Calicut PG CAP circulars must bring original admit cards, CAP application printouts, mandatory fee receipts, qualifying degree and mark lists, Transfer Certificate, Conduct Certificate, and percentage certificates for non-Calicut University graduates.',
          action: 'Confirm PG CAP document checklist on gvc.ac.in',
        },
      ]),
    ],
  },

  // ── 12. India — Government Engineering College, Palakkad ──────────────────
  {
    id: 'gec-palakkad-btech-mtech-phd-programmes',
    collegeSlug: 'government-engineering-college-palakkad',
    university: 'Government Engineering College, Sreekrishnapuram, Palakkad (GEC Palakkad)',
    name: 'B.Tech., M.Tech. & Ph.D. Engineering Programmes (KTU)',
    region: 'india',
    officialUrl: gecskpCourses,
    scope:
      'GEC Sreekrishnapuram Palakkad six B.Tech. branches, five KTU M.Tech. specialisations, and Ph.D. Computer Science & Engineering offerings.',
    intake: 'Annual State / KTU Cycle (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(gecskpCourses, [
        {
          id: 'gec-palakkad-btech-and-pg-branches',
          kind: 'confirm',
          title: 'Confirm B.Tech. branch seats and KTU M.Tech./Ph.D. specialisations',
          detail:
            'GEC Palakkad lists six four-year full-time B.Tech. branches (CSE, ECE [60 + 6 lateral entry], IT [63 + 6 lateral entry], Mechanical, EEE, and Civil Engineering under KTU, with IT listing University of Calicut affiliation on the courses page) plus five two-year M.Tech. tracks (Computational Linguistics, Robotics, Electrical Drives and Control, AI and Data Science, and IoT) and Ph.D. in CSE — confirm active KEAM/DTE/KTU allotment schedules directly.',
          action: 'Review branch seats and notifications on gecskp.ac.in',
        },
      ]),
    ],
  },

  // ── 13. India — TPGIT Vellore ─────────────────────────────────────────────
  {
    id: 'tpgit-vellore-tnea-be-and-pg-admissions',
    collegeSlug: 'tpgit-vellore',
    university: 'Thanthai Periyar Government Institute of Technology (TPGIT), Vellore',
    name: 'B.E. (TNEA Code 1516), Part-Time B.E., M.E. & M.C.A. Programmes',
    region: 'india',
    officialUrl: tpgitProgs,
    scope:
      'TPGIT Vellore Anna University-affiliated B.E. intakes via TNEA Counselling Code 1516, part-time B.E. seats, and M.E./M.C.A. postgraduate seats.',
    intake: '2026–2027 TNEA / PG Cycle',
    reviewed: reviewedWave32a,
    rules: [
      ...from(tpgitProgs, [
        {
          id: 'tpgit-tnea-1516-and-pg-seats',
          kind: 'confirm',
          title: 'Use TNEA Code 1516 for B.E. and confirm Anna University M.E./M.C.A. seats',
          detail:
            'TPGIT Vellore participates in TNEA under Counselling Code 1516 across six full-time B.E. branches — Civil (60), Mechanical (120), ECE (120), EEE (60), CSE (60), and Robotics & Automation (60, started 2025) — plus part-time B.E. Mechanical (40) and ECE (30), alongside postgraduate M.E. Manufacturing (18), Applied Electronics (18), Structural (18), and M.C.A. (60) under Anna University affiliation.',
          action: 'Verify seat matrix and current TNEA/TANCET rules on tpgit.edu.in',
        },
      ]),
    ],
  },

  // ── 14. India — Muthurangam Government Arts College (MGAC), Vellore ───────
  {
    id: 'mgac-vellore-ug-pg-and-research-programmes',
    collegeSlug: 'muthurangam-government-arts-college-vellore',
    university: 'Muthurangam Government Arts College (MGAC), Vellore',
    name: 'Shift I & II UG, PG, AICTE MBA & MPhil/PhD Programmes',
    region: 'india',
    officialUrl: mgacCourses,
    scope:
      'MGAC Vellore Thiruvalluvar University-affiliated Shift I & II undergraduate degrees, postgraduate MA/MCom/AICTE MBA/MSc tracks, and nine MPhil / nine PhD disciplines.',
    intake: 'Annual Academic Cycle (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(mgacCourses, [
        {
          id: 'mgac-ug-pg-research-catalogue',
          kind: 'confirm',
          title: 'Check Shift I/II UG streams, AICTE MBA/PG tracks, and MPhil/PhD disciplines',
          detail:
            'MGAC Vellore lists Shift I and Shift II BA, BBA, BCom, and BSc tracks (published 2021–22 fee schedule totals INR 1,736–2,336), postgraduate MA, MCom, AICTE-approved MBA, and MSc streams, plus nine MPhil and nine PhD tracks (eight shared disciplines plus MPhil History and PhD Management) — verify current Tamil Nadu / Thiruvalluvar University admission dates and fees directly.',
          action: 'Confirm current streams and fee schedules on mgacvlr.edu.in',
        },
      ]),
    ],
  },

  // ── 15. India — LGBRIMH Tezpur ────────────────────────────────────────────
  {
    id: 'lgbrimh-tezpur-gupget-and-clinical-counselling',
    collegeSlug: 'lgbrimh-tezpur',
    university:
      'Lokopriya Gopinath Bordoloi Regional Institute of Mental Health (LGBRIMH), Tezpur',
    name: 'Postgraduate Psychiatric, Clinical Psychology, Nursing & MLS Admissions',
    region: 'india',
    officialUrl: lgbrimhAdm,
    scope:
      'LGBRIMH Tezpur Gauhati University (GU-PGET) merit counselling across NER deputed/sponsored and open-category rounds plus Ph.D. counselling notifications.',
    intake: '2026–2027 Counselling Cycle',
    reviewed: reviewedWave32a,
    rules: [
      ...from(lgbrimhAdm, [
        {
          id: 'lgbrimh-gupget-and-ner-rounds',
          kind: 'confirm',
          title: 'Track GU-PGET merit lists and separate NER sponsored vs open rounds',
          detail:
            'LGBRIMH’s Admission notifications conduct on-campus counselling for Clinical Psychology, Psychiatric Social Work, Psychiatric Nursing, and Medical Laboratory Sciences using Gauhati University (GU-PGET) merit lists, with distinct rounds for North Eastern Region (NER) deputed/sponsored/nominated candidates and open-category applicants alongside Ph.D. counselling schedules.',
          action: 'Check active counselling notices on lgbrimh.gov.in',
        },
      ]),
    ],
  },

  // ── 16. India — Tezpur College ────────────────────────────────────────────
  {
    id: 'tezpur-college-samarth-fyugp-admissions',
    collegeSlug: 'tezpur-college',
    university: 'Tezpur College',
    name: 'FYUGP Undergraduate Admissions via Assam SAMARTH Portal',
    region: 'india',
    officialUrl: tezpurAdm,
    scope:
      'Tezpur College first-semester BA, BSc, BCom, and BBA merit admissions via Assam SAMARTH portal and mandatory Gauhati University ABC ID registration.',
    intake: 'Annual FYUGP Cycle (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(tezpurAdm, [
        {
          id: 'tezpur-samarth-and-abc-id',
          kind: 'prepare',
          title: 'Apply via Assam SAMARTH with Class 12 marks and obtain an ABC ID',
          detail:
            'Applicants who passed Class 12 or equivalent apply to 1st-semester BA, BSc, BCom, and BBA FYUGP programmes through Assam’s SAMARTH Unified Admission Portal; selection is strictly merit-based under Government of Assam reservation norms, subject combinations cannot change post-admission, and admitted students must register with Gauhati University using an Academic Bank of Credits (ABC) ID.',
          action: 'Verify SAMARTH schedules and document checklist on tezpurcollege.com',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland — Queen Mary University of London (QMUL) ─────────────
  {
    id: 'qmul-international-ug-pg-and-fee-check',
    collegeSlug: 'queen-mary-university-of-london',
    university: 'Queen Mary University of London',
    name: 'International Undergraduate (UCAS), Postgraduate & Instalment Route',
    region: 'uk-ireland',
    officialUrl: qmulApply,
    scope:
      'QMUL international application channels (UCAS for UG, direct for PG/PGR, pathways, and contracted agents) plus international enrolment deposit, instalment, and 1% early-payment discount rules.',
    intake: '2026–2027 & September 2027 Cycles',
    reviewed: reviewedWave32a,
    rules: [
      ...from(qmulApply, [
        {
          id: 'qmul-ucas-direct-and-agents',
          kind: 'prepare',
          title: 'Apply via UCAS for undergraduate or directly for postgraduate study',
          detail:
            'International applicants apply via UCAS for undergraduate programmes or directly to Queen Mary for postgraduate taught, postgraduate research, and pathway (Foundation / Pre-Masters) programmes; applicants may optionally use an educational agent, though GDPR restricts sharing application details with non-contracted agents.',
          action: 'Confirm degree application pathway on qmul.ac.uk',
        },
      ]),
      ...from(qmulIntlFees, [
        {
          id: 'qmul-intl-fee-payment-and-instalments',
          kind: 'confirm',
          title: 'Plan for 50% upfront payment, GBP 50 instalment fee, or 1% prompt discount',
          detail:
            'International students must pay or arrange an instalment plan before full enrolment (50% upfront — toward which a GBP 2,000 deposit counts — plus a GBP 50 non-refundable instalment admin fee, with the remaining 50% due by 31 January or in four instalments); students paying the overseas fee rate with fees of GBP 10,000 or higher receive a 1% discount when paying in full before enrolment (verify UKVI Student visa rules directly on gov.uk).',
          action: 'Review international tuition fee FAQs on qmul.ac.uk',
        },
      ]),
    ],
  },

  // ── 18. Canada — Saint Mary's University (SMU, Halifax) ───────────────────
  {
    id: 'smu-halifax-international-undergraduate-admissions',
    collegeSlug: 'saint-marys-university',
    university: 'Saint Mary’s University',
    name: 'International Undergraduate Admissions (PAL, Curricula & Deposit)',
    region: 'canada',
    officialUrl: smuIntl,
    scope:
      'Saint Mary’s University Halifax non-academic international requirements (PAL, study permit, deposit), curriculum equivalencies (IB 24+, AP, GCE, CBSE, WAEC), and 2026–2027 fees.',
    intake: '2026–2027 & September 2027 Intakes',
    reviewed: reviewedWave32a,
    rules: [
      ...from(smuIntl, [
        {
          id: 'smu-intl-curricula-and-pal',
          kind: 'confirm',
          title: 'Verify secondary curriculum minimums, English proof, and PAL requirement',
          detail:
            'International undergraduate entrants must satisfy programme subject requirements across recognised curricula (such as minimum predicted IBDP 24, US high school C (70%) or higher, GCE O/A levels, CBSE/State Board Class X–XII, or WAEC C6+) plus English proficiency where required, and complete non-academic steps including obtaining a Provincial Attestation Letter (PAL), arranging a Canadian study permit (verify IRCC rules directly), and paying the admission confirmation deposit.',
          action: 'Check country curriculum requirements on smu.ca',
        },
      ]),
      ...from(smuUgFees, [
        {
          id: 'smu-intl-app-fee-and-deposit',
          kind: 'prepare',
          title: 'Budget for CAD 100 international application fee and CAD 3,000 deposit',
          detail:
            'Saint Mary’s University’s 2026–2027 Undergraduate Tuition and Fees table lists a CAD 100 international undergraduate application fee (CAD 65 domestic), a CAD 3,000 international admission deposit (CAD 500 domestic), per-half-credit international tuition of CAD 3,301 (Arts/Commerce) or CAD 3,334 (Science & Engineering) for 2026–27 entrants, and CAD 1,497 for 12-month basic international health coverage unless opted out with eligible coverage.',
          action: 'Review 2026–27 fee schedule on smu.ca',
        },
      ]),
    ],
  },

  // ── 19. Australia & NZ — Southern Cross University (SCU) ──────────────────
  {
    id: 'scu-australia-international-admissions-and-deposit',
    collegeSlug: 'southern-cross-university',
    university: 'Southern Cross University',
    name: 'International Coursework Admissions, Education Agent Rule & Deposit',
    region: 'australia-nz',
    officialUrl: scuIntl,
    scope:
      'SCU international online or Education Agent application steps (3-month lead time, certified documents, country agent list) and enrolment deposit / census withdrawal rules.',
    intake: 'Published Study Sessions (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(scuIntl, [
        {
          id: 'scu-apply-online-or-agent',
          kind: 'prepare',
          title: 'Apply at least three months early and check mandatory Education Agent countries',
          detail:
            'Southern Cross University recommends applying at least three months before intake with certified academic transcripts (including grading system), English test results (IELTS, TOEFL, or approved equivalent), and any references or Advanced Standing forms; applicants from the African continent and SCU’s published agent-required country list (verify current country applicability directly on scu.edu.au) must apply through a registered Education Agent unless applying for Higher Degrees by Research or already enrolled at SCU.',
          action: 'Verify application steps and country agent list on scu.edu.au',
        },
      ]),
      ...from(scuFees, [
        {
          id: 'scu-enrolment-deposit-and-census',
          kind: 'confirm',
          title: 'Pay the international enrolment deposit and track unit census dates',
          detail:
            'Commencing international students pay their initial enrolment deposit via SCU’s Payment Portal (supporting international bank transfer, Alipay, UnionPay, ChinaPay, ICICI, and Visa/Mastercard) to accept their International Offer Package; withdrawing from a unit on or before the census date provides a 100% unit refund, whereas withdrawing after census incurs full financial liability and a Withdrawn Fail grade (verify Australian student-visa and ESOS rules directly).',
          action: 'Review international fee and refund rules on scu.edu.au',
        },
      ]),
    ],
  },

  // ── 20. Middle East — Georgetown University in Qatar (GU-Q) ───────────────
  {
    id: 'guq-qatar-bsfs-early-action-and-regular-decision',
    collegeSlug: 'georgetown-university-in-qatar',
    university: 'Georgetown University in Qatar',
    name: 'Bachelor of Science in Foreign Service (BSFS) — Fall 2027 Admissions',
    region: 'middle-east',
    officialUrl: guqApply,
    scope:
      'GU-Q Fall 2027 Early Action, Regular Decision, and Transfer deadlines, fee-waived Common App / GU-Q Application, essays, counselor/teacher reports, and test-flexible English rules.',
    intake: 'Fall 2027 (EA Nov 1 / RD Jan 15)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(guqApply, [
        {
          id: 'guq-portal-deadlines-and-essays',
          kind: 'prepare',
          title: 'Submit Common App or GU-Q Application (fee waived) with two essays and reports',
          detail:
            'Fall 2027 first-year applicants apply via either the Common App or GU-Q Application (application fee waived for all completed applications) by November 1, 2026 (Early Action; decision Dec 15, 2026) or January 15, 2027 (Regular Decision; decision Apr 1, 2027; enrollment May 1, 2027); transfer applicants (max 60 credits) must use the GU-Q Application by January 15, 2027. Requirements include a 250-word short essay, 650-word personal statement, last three years of sealed school transcripts, electronic Counselor and Teacher reports, passport copy, and invitation-only interviews.',
          action: 'Follow the Fall 2027 application checklist on qatar.georgetown.edu',
        },
      ]),
      ...from(guqAdm, [
        {
          id: 'guq-test-flexible-and-english-waiver',
          kind: 'confirm',
          title: 'Check Fall 2027 test-flexible SAT/ACT policy and English test requirements',
          detail:
            'GU-Q is test-flexible for SAT (code 4563) and ACT (code 0669) in Fall 2027 (note Georgetown does not participate in Score Choice when tests are submitted), while requiring TOEFL (code 8750), IELTS (including IELTS One Skill Retake), or Duolingo English Test unless waived by scoring 620+ on SAT Evidence-Based Reading and Writing or 26+ on ACT English and Reading; recommenders must submit from institutional/professional email addresses.',
          action: 'Verify testing and FAQ policies on qatar.georgetown.edu',
        },
      ]),
    ],
  },

  // ── 21. East & SE Asia — Kyushu University (Japan) ────────────────────────
  {
    id: 'kyushu-university-international-degree-admissions',
    collegeSlug: 'kyushu-university',
    university: 'Kyushu University',
    name: 'International Degree Programs in English, Exchange & Statutory Fees',
    region: 'east-southeast-asia',
    officialUrl: kyushuAdm,
    scope:
      'Kyushu University Global Gateways international undergraduate/graduate English-taught and exchange entry pathways plus published national-university application, enrollment, and annual tuition fees.',
    intake: 'Spring & Fall Intakes (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(kyushuAdm, [
        {
          id: 'kyushu-intl-english-tracks',
          kind: 'prepare',
          title: 'Select your International Undergraduate, Graduate, or Exchange pathway',
          detail:
            'Kyushu University’s Global Gateways Prospective Students portal directs applicants to Degree Programs in English (International Undergraduate and Graduate Programs), JTW/JLCC exchange programs, Short-term Study Programs, MEXT scholarship routes, and pre-admission guidance.',
          action: 'Review international degree pathways on isc.kyushu-u.ac.jp',
        },
      ]),
      ...from(kyushuFees, [
        {
          id: 'kyushu-statutory-fees',
          kind: 'confirm',
          title: 'Budget for published JPY application, enrollment, and annual tuition fees',
          detail:
            'Kyushu University publishes application fees of JPY 17,000 (undergraduate school) or JPY 30,000 (graduate/professional graduate school), an enrollment fee of JPY 282,000, and annual tuition of JPY 535,800 (undergraduate/graduate school; JPY 267,900 half-year) or JPY 804,000 (professional graduate school), with exemptions for government-scholarship students and eligible exchange students (verify current Japanese student-visa rules directly).',
          action: 'Confirm tuition and exemption rules on kyushu-u.ac.jp',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS — American University of Central Asia (AUCA, Kyrgyzstan) ─
  {
    id: 'auca-bishkek-undergraduate-graduate-and-aid',
    collegeSlug: 'american-university-of-central-asia',
    university: 'American University of Central Asia (AUCA)',
    name: 'English-Taught Liberal Arts Undergraduate, Master’s & Financial Aid Route',
    region: 'russia',
    officialUrl: aucaAdm,
    scope:
      'AUCA Bishkek online admissions across English-taught Bard-partnered undergraduate and graduate tracks, entrance exam registration, and CIS undergraduate financial aid.',
    intake: 'Published Academic Cycles (2026–2027)',
    reviewed: reviewedWave32a,
    rules: [
      ...from(aucaAdm, [
        {
          id: 'auca-online-application-and-exams',
          kind: 'prepare',
          title: 'Submit AUCA online application and register for required entrance exams',
          detail:
            'AUCA offers primarily English-taught undergraduate degrees (with US-accredited liberal arts degrees through its partnership with Bard College) and Master’s programmes (MBA, LLM, Economics, Applied Psychology, Sociology, Central Asian Studies, Teaching, and related fields), plus transfer and New Generation Academy preparatory routes; applicants apply online and register for AUCA admission exams.',
          action: 'Review programme options and exam registration on auca.kg',
        },
      ]),
      ...from(aucaAid, [
        {
          id: 'auca-cis-financial-aid-deadline',
          kind: 'confirm',
          title: 'Submit financial aid forms before the published deadline (CIS applicants)',
          detail:
            'AUCA reports that 70% of undergraduate students receive scholarships or tuition discounts through merit-based and need-based financial aid open to prospective and current students from CIS countries (typically consistent across subsequent study years subject to renewal rules); graduate discount inquiries go directly to the respective Master’s programme (confirm Kyrgyzstan student-visa requirements with official authorities).',
          action: 'Check financial aid rules and deadlines on auca.kg',
        },
      ]),
    ],
  },
];
