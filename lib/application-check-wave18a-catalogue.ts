// Wave 18A expansion — reviewed programme eligibility profiles for all 16 Wave 17B institutions
// plus The University of Western Australia (Australia & NZ), Khalifa University (Middle East),
// and Peter the Great St. Petersburg Polytechnic University (Russia & CIS) for 9/9 destination parity (19 routes total).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-13.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave18a = '2026-12-13';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const solentApply = 'https://www.solent.ac.uk/how-to-apply';
const solentIntl = 'https://www.solent.ac.uk/international';
const shcgEnroll = 'https://shcg.ac.uk/enrolment/';
const shcgFees = 'https://shcg.ac.uk/course-fees/';
const phhBefore = 'https://www.ph-heidelberg.de/studium/vor-dem-studium.html';
const phhIntl = 'https://www.ph-heidelberg.de/studium/kontakt-service-und-beratung/beratungsstellen/akademisches-auslandsamt.html';
const srhAdm = 'https://www.srh-university.de/en/you-want-to-study/applications-and-admissions/';
const uptAdm = 'https://www.upt.pt/en/admission-office/';
const isagUg = 'https://www.isag.pt/en/category/programas-de-licenciaturas-en';
const isagContact = 'https://www.isag.pt/en/contactos-en';
const stenbergAdm = 'https://stenbergcollege.com/admissions-process';
const wccApply = 'https://wcc.ca/apply-now/';
const hmcApply = 'https://www.hmc.edu/admission/apply/';
const hmcIntl = 'https://www.hmc.edu/admission/apply/international-applicants/';
const cmcApply = 'https://www.cmc.edu/admission/apply';
const artcenterUg = 'https://www.artcenter.edu/admissions/undergraduate-admissions/overview.html';
const artcenterPg = 'https://www.artcenter.edu/admissions/graduate-admissions/overview.html';
const pccStart = 'https://pasadena.edu/get-started/index.php';
const miyakyoAdm = 'https://www.miyakyo-u.ac.jp/admissions/';
const tohtechAdm = 'https://www.tohtech.ac.jp/admission/';
const hbtuAdm = 'https://hbtu.ac.in/admission-2026-27/';
const hbtuIntl = 'https://hbtu.ac.in/dean-of-international-student-affair/';
const csjmuUiet = 'https://csjmu.ac.in/school-of-engineering-and-technology/';
const csjmuIntl = 'https://csjmu.ac.in/irac/international-cell/';
const uwaBsc = 'https://www.uwa.edu.au/study/courses/bachelor-of-science';
const kuUgAdm = 'https://www.ku.ac.ae/undergraduate-admissions';
const spbstuIb = 'https://english.spbstu.ru/education/programs/programs-in-english/bachelor-s-degree/international-business/';
const spbstuAdm = 'https://english.spbstu.ru/education/admissions/';

export const WAVE18A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Solent University (Southampton, England) ────────────
  {
    id: 'solent-university-ug-pg-international',
    collegeSlug: 'solent-university',
    university: 'Solent University',
    name: 'Undergraduate, Postgraduate, Apprenticeships & Warsash Cadetships',
    region: 'uk-ireland',
    officialUrl: solentApply,
    scope: 'Full-time undergraduate, postgraduate, higher/degree apprenticeship, and Warsash Maritime School cadetship routes, plus international student intakes.',
    intake: 'September / January / May 2027',
    reviewed: reviewedWave18a,
    rules: [
      ...from(solentApply, [
        {
          id: 'solent-route-selection',
          kind: 'confirm',
          title: 'Select UK UG, PG, apprenticeship, or Warsash cadetship route',
          detail: 'Solent University lists over 100 undergraduate, postgraduate, and higher or degree apprenticeship courses on its How to Apply hub, with separate Merchant Navy cadetship applications routed through Warsash Maritime School.',
          action: 'Verify your course-specific entry route and deadlines on solent.ac.uk/how-to-apply',
        },
      ]),
      ...from(solentIntl, [
        {
          id: 'solent-international-cas-english',
          kind: 'prepare',
          title: 'Country entry qualifications, English support & CAS documentation',
          detail: 'International applicants from over 100 nationalities check country-specific entry rules, January, May, or September start dates, pre-sessional English support, and UK Student visa CAS documentation on Solent’s international hub.',
          action: 'Confirm your country qualification equivalency, English proof, and CAS timeline on solent.ac.uk/international',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — Southampton College (SHCG, Southampton, England) ────
  {
    id: 'southampton-college-fe-and-he',
    collegeSlug: 'southampton-college',
    university: 'Southampton College',
    name: 'Further Education, Adult Skills & Higher Education Programmes',
    region: 'uk-ireland',
    officialUrl: shcgEnroll,
    scope: '2026–2027 enrolment and UK/qualifying-EU government fee-funding rules across South Hampshire College Group’s Southampton College campus.',
    intake: '2026–2027 Enrolment',
    reviewed: reviewedWave18a,
    rules: [
      ...from(shcgEnroll, [
        {
          id: 'shcg-enrolment-steps',
          kind: 'prepare',
          title: 'Follow your 2026–2027 SHCG enrolment FAQ pathway',
          detail: 'South Hampshire College Group’s Enrolment 2026 hub organizes 2026–2027 getting-started guidance into three pathways — New Full-time Students (Aged 16–19), Returning Full-time Students (Aged 16–19), and Adult Learners (Aged 19+) — and notes that August–September is an extremely busy period for Admissions Teams with possible response delays.',
          action: 'Review your 2026–2027 learner pathway (16–19 new, 16–19 returning, or 19+ adult) on shcg.ac.uk/enrolment/',
        },
      ]),
      ...from(shcgFees, [
        {
          id: 'shcg-funding-residency-check',
          kind: 'confirm',
          title: 'Confirm UK residency, age-bracket fee remission & GCSE English/maths',
          detail: 'Government-funded full-time further education is fee-free for eligible UK and qualifying EU learners aged 16–18; basic English and maths up to Level 2 (including GCSE below grade 4/C) are free regardless of age, and eligible 19–23 first full Level 2/3 learners or 19+ benefit recipients may qualify for remission. Non-UK applicants must verify residency and fee liability.',
          action: 'Confirm your residency, right-to-study eligibility, and fee category on shcg.ac.uk/course-fees/',
        },
      ]),
    ],
  },

  // ── 3. Europe — Heidelberg University of Education (Heidelberg, Germany) ──
  {
    id: 'heidelberg-university-of-education-portal',
    collegeSlug: 'heidelberg-university-of-education',
    university: 'Heidelberg University of Education',
    name: 'Teacher Education & Education-Science Degree Programmes',
    region: 'europe',
    officialUrl: phhBefore,
    scope: 'Online application portal, university-entrance qualifications (Abitur or vocational entry), semester re-registration, and International Office coordination.',
    intake: 'Winter / Summer Semester',
    reviewed: reviewedWave18a,
    rules: [
      ...from(phhBefore, [
        {
          id: 'phh-online-portal-and-hze',
          kind: 'confirm',
          title: 'Abitur or study-without-Abitur entry & PH Heidelberg online portal',
          detail: 'Applicants verify degree-specific entry rules (including Abitur or vocational pathways without Abitur), apply through the PH Heidelberg online application portal where admission decisions are posted electronically rather than by mail, and re-register each semester by paying the semester contribution.',
          action: 'Confirm your degree prerequisites and submit your application in the PH Heidelberg online portal on ph-heidelberg.de',
        },
      ]),
      ...from(phhIntl, [
        {
          id: 'phh-international-office',
          kind: 'confirm',
          title: 'Coordinate international degree/exchange credentials with Akademisches Auslandsamt',
          detail: 'International degree-seeking, exchange, and doctoral candidates coordinate credential recognition, mobility steps, and advisory support with the PH Heidelberg International Office (Akademisches Auslandsamt) while checking official German visa and Baden-Württemberg fee rules.',
          action: 'Contact PH Heidelberg’s International Office and verify Baden-Württemberg tuition and visa rules',
        },
      ]),
    ],
  },

  // ── 4. Europe — SRH University Heidelberg (Heidelberg, Germany) ───────────
  {
    id: 'srh-university-heidelberg-degrees',
    collegeSlug: 'srh-university-heidelberg',
    university: 'SRH University Heidelberg',
    name: 'Bachelor’s & Master’s Degrees (Online Portal, Interview & Study Contract)',
    region: 'europe',
    officialUrl: srhAdm,
    scope: 'Private university online application portal, document upload, personal admission interview, and signed study contract sequence.',
    intake: 'Rolling / Published Semester Intakes',
    reviewed: reviewedWave18a,
    rules: from(srhAdm, [
      {
        id: 'srh-portal-documents',
        kind: 'prepare',
        title: 'Online account, CV, entrance qualification & motivation letter',
        detail: 'Applicants create a personal account in the SRH online application portal and upload their CV, university entrance qualification, and any programme-required motivation letter for initial screening.',
        action: 'Create your SRH portal account and upload your CV, transcripts, and motivation letter on srh-university.de',
      },
      {
        id: 'srh-interview-and-contract',
        kind: 'confirm',
        title: 'Personal admission interview, signed study contract & visa verification',
        detail: 'After completing a personal admission interview or selection process, successful candidates return a signed study contract to receive their official letter of admission. International candidates must confirm programme language proofs, current tuition schedules, and German visa/residence-permit rules.',
        action: 'Prepare for the SRH admission interview and review contract terms, tuition, and visa steps before signing',
      },
    ]),
  },

  // ── 5. Europe — Universidade Portucalense (Porto, Portugal) ───────────────
  {
    id: 'universidade-portucalense-admission-office',
    collegeSlug: 'universidade-portucalense',
    university: 'Universidade Portucalense',
    name: 'Bachelor’s, Master’s & PhD Admission Regimes (Portuguese & English)',
    region: 'europe',
    officialUrl: uptAdm,
    scope: 'National first-time Bachelor, Over-23, higher-education holder, re-entry/transfer, and International Student entry regimes through UPT’s Admission Office.',
    intake: 'Academic Year 2026–27 / 2027–28',
    reviewed: reviewedWave18a,
    rules: from(uptAdm, [
      {
        id: 'upt-national-entry-regimes',
        kind: 'confirm',
        title: 'Confirm Portuguese entry regime & UPT Admission Office contacts',
        detail: 'National candidates apply through UPT’s Admission Office (ingresso@upt.pt; free national line 800 270 201) under first-time Bachelor entry, Over-23, Higher Education Course Holder, Dual Certificate, re-entry, institution/course change, or Master’s/PhD tracks.',
        action: 'Identify your applicable UPT entry regime and check active deadlines via ingresso@upt.pt',
      },
      {
        id: 'upt-international-tracks',
        kind: 'confirm',
        title: 'International Student entry (Portuguese or English tracks) & visa check',
        detail: 'International applicants select Portuguese-taught or English-taught Bachelor’s, Master’s, or Doctoral tracks through UPT’s Admission Office and must verify credential recognition and Portuguese student-visa rules with official Portuguese authorities.',
        action: 'Confirm credential recognition with UPT’s Admission Office and check official Portuguese visa rules',
      },
    ]),
  },

  // ── 6. Europe — ISAG – European Business School (Porto, Portugal) ─────────
  {
    id: 'isag-porto-bachelors-and-msc',
    collegeSlug: 'isag-european-business-school',
    university: 'ISAG – European Business School',
    name: 'Bachelor’s Degrees (incl. English Management) & Master’s Programmes',
    region: 'europe',
    officialUrl: isagUg,
    scope: 'Bachelor’s degrees (including the fully English-taught Bachelor’s Degree in Management), Higher Professional Technical Courses, and Master’s tracks in Porto.',
    intake: 'Academic Year 2026–27 / 2027–28',
    reviewed: reviewedWave18a,
    rules: [
      ...from(isagUg, [
        {
          id: 'isag-degree-language-track',
          kind: 'confirm',
          title: 'Choose Portuguese-taught or English-taught Bachelor’s in Management',
          detail: 'ISAG publishes Bachelor’s degree pathways in Porto including a fully English-taught Bachelor’s Degree in Management alongside Portuguese-taught management, hospitality, and tourism programmes; confirm entry credentials and language readiness per degree.',
          action: 'Verify entry qualifications and language of instruction for your chosen degree on isag.pt',
        },
      ]),
      ...from(isagContact, [
        {
          id: 'isag-applications-portal-contact',
          kind: 'prepare',
          title: 'Submit via ISAG applications office (Porto campus contacts)',
          detail: 'Applicants submit through ISAG’s applications channels (isag@isag.pt or +351 220 303 200 at Campus de Salazares / Ramalde, Porto) and international candidates should confirm Portuguese diploma recognition and student-visa requirements with official authorities.',
          action: 'Contact isag@isag.pt to confirm active application phases, tuition, and credential rules',
        },
      ]),
    ],
  },

  // ── 7. Canada — Stenberg College (Surrey, British Columbia) ───────────────
  {
    id: 'stenberg-college-career-diplomas',
    collegeSlug: 'stenberg-college',
    university: 'Stenberg College',
    name: 'PTIRU-Designated Career Diploma & Certificate Admissions',
    region: 'canada',
    officialUrl: stenbergAdm,
    scope: 'Lower Mainland in-person advisor consultation and out-of-area/international remote admissions process under Stenberg College’s Admissions Policy.',
    intake: 'Multiple Annual Program Starts',
    reviewed: reviewedWave18a,
    rules: from(stenbergAdm, [
      {
        id: 'stenberg-advisor-consultation',
        kind: 'prepare',
        title: 'Program advisor consultation (in-person or remote out-of-area)',
        detail: 'Lower Mainland applicants complete an in-person advisor consultation covering programme content, fees, payment options, and admissions policy criteria; out-of-area Canadian and international candidates complete the admissions process remotely online, by phone, or by email.',
        action: 'Schedule your Stenberg College program advisor consultation via stenbergcollege.com/admissions-process',
      },
      {
        id: 'stenberg-dli-pgwp-check',
        kind: 'confirm',
        title: 'Verify programme prerequisites & current IRCC DLI / PGWP rules',
        detail: 'Applicants must satisfy programme-specific prerequisites under Stenberg College’s Admissions Policy; international applicants should independently verify active Designated Learning Institution (DLI), Canadian study-permit, and private-college PGWP eligibility rules on canada.ca.',
        action: 'Confirm your programme prerequisites with Stenberg and check current IRCC private-college rules on canada.ca',
      },
    ]),
  },

  // ── 8. Canada — Western Community College (Surrey, British Columbia) ──────
  {
    id: 'western-community-college-apply-now',
    collegeSlug: 'western-community-college',
    university: 'Western Community College',
    name: 'Career Diploma & Certificate Online Application (4-Step Process)',
    region: 'canada',
    officialUrl: wccApply,
    scope: 'Four-step online application, academic transcript review, international English/passport checklist, and Letter of Acceptance issuance.',
    intake: 'Rolling Program Intakes',
    reviewed: reviewedWave18a,
    rules: from(wccApply, [
      {
        id: 'wcc-four-step-online-form',
        kind: 'prepare',
        title: 'Online application form, transcripts & Letter of Acceptance',
        detail: 'Applicants choose a programme, complete WCC’s online application form, upload academic transcripts and supporting documents for admissions review, and receive a formal Letter of Acceptance prior to enrolment.',
        action: 'Complete the four-step online application and upload academic transcripts on wcc.ca/apply-now/',
      },
      {
        id: 'wcc-international-docs-and-ircc',
        kind: 'confirm',
        title: 'International English proof, passport copy & IRCC study-permit check',
        detail: 'International applicants must additionally submit proof of English proficiency and a copy of their passport to obtain a Letter of Acceptance, and should verify current Canadian study-permit and private-college PGWP eligibility on canada.ca.',
        action: 'Prepare English test results and passport copy, and verify active IRCC private-college rules on canada.ca',
      },
    ]),
  },

  // ── 9. USA — Harvey Mudd College (Claremont, California) ──────────────────
  {
    id: 'harvey-mudd-college-first-year-transfer',
    collegeSlug: 'harvey-mudd-college',
    university: 'Harvey Mudd College',
    name: 'Bachelor of Science First-Year (ED I/II, RD) & Transfer Admission',
    region: 'usa',
    officialUrl: hmcApply,
    scope: 'Common Application deadlines, Fall 2027 test-optional vs Fall 2028 SAT/ACT requirement, and international English/need-aware aid rules.',
    intake: 'Fall 2027 / Fall 2028',
    reviewed: reviewedWave18a,
    rules: [
      ...from(hmcApply, [
        {
          id: 'hmc-deadlines-and-testing',
          kind: 'confirm',
          title: 'Common App deadlines & Fall 2027 test-optional / Fall 2028 SAT-ACT rule',
          detail: 'First-year and transfer candidates apply via the Common Application (ED I 15 November, ED II 5 January, RD 5 January, Transfer 15 March). Harvey Mudd is test-optional for Fall 2027 and returns to requiring the SAT or ACT for Fall 2028 (optional essay/writing sections are not considered).',
          action: 'Plan around ED I (15 Nov), ED II/RD (5 Jan), or Transfer (15 Mar) and check the Fall 2027/2028 testing rule on hmc.edu',
        },
      ]),
      ...from(hmcIntl, [
        {
          id: 'hmc-international-english-and-aid',
          kind: 'confirm',
          title: 'International English proof (IELTS/TOEFL/DET) & need-aware aid limits',
          detail: 'Non-U.S. citizens/permanent residents follow the same deadlines and submit English translations of non-English credentials plus IELTS, TOEFL, or Duolingo English Test scores. International financial aid is highly limited and need-aware, and no aid is available for international transfer applicants.',
          action: 'Prepare English translations and IELTS/TOEFL/DET scores, and review need-aware aid limits on hmc.edu',
        },
      ]),
    ],
  },

  // ── 10. USA — Claremont McKenna College (Claremont, California) ───────────
  {
    id: 'claremont-mckenna-college-first-year-transfer',
    collegeSlug: 'claremont-mckenna-college',
    university: 'Claremont McKenna College',
    name: 'Bachelor of Arts (Common App, Coalition & QuestBridge Match)',
    region: 'usa',
    officialUrl: cmcApply,
    scope: 'First-year and transfer undergraduate applications via Common Application, Coalition Application, or eligible U.S. QuestBridge National College Match.',
    intake: 'Fall 2027',
    reviewed: reviewedWave18a,
    rules: from(cmcApply, [
      {
        id: 'cmc-one-application-platform',
        kind: 'prepare',
        title: 'Submit one application via Common App, Coalition, or QuestBridge',
        detail: 'Domestic and permanent-resident applicants submit one application per cycle through the Common Application (opening August 1), Coalition Application, or QuestBridge National College Match alongside CMC-specific supplemental questions; CMC meets 100% of demonstrated need for admitted domestic and permanent-resident students.',
        action: 'Choose Common App, Coalition, or QuestBridge (if eligible) and complete CMC supplemental questions on cmc.edu',
      },
      {
        id: 'cmc-international-questbridge-exclusion',
        kind: 'confirm',
        title: 'International Common/Coalition App path (ineligible for QuestBridge Match)',
        detail: 'CMC states that international students are not eligible for the QuestBridge National College Match and must apply via the Common Application or Coalition Application with CMC-specific supplemental questions while confirming current-cycle testing, financial aid, and F-1 documentation rules.',
        action: 'Apply via Common App or Coalition App and verify current international testing and aid policies on cmc.edu',
      },
    ]),
  },

  // ── 11. USA — ArtCenter College of Design (Pasadena, California) ──────────
  {
    id: 'artcenter-college-of-design-ug-grad',
    collegeSlug: 'artcenter-college-of-design',
    university: 'ArtCenter College of Design',
    name: 'Undergraduate BFA/BS & Graduate MFA/MS/MDes Portfolio Admissions',
    region: 'usa',
    officialUrl: artcenterUg,
    scope: 'Direct undergraduate BFA/BS (10 majors + First Year Immersion) and direct graduate MFA/MS/MDes admissions with major-specific portfolio requirements.',
    intake: 'Fall 2027 (Graduate Priority 15 January)',
    reviewed: reviewedWave18a,
    rules: [
      ...from(artcenterUg, [
        {
          id: 'artcenter-ug-portfolio',
          kind: 'prepare',
          title: 'Direct BFA/BS application & major-specific creative portfolio',
          detail: 'Undergraduate applicants apply directly to ArtCenter for one of 10 BFA/BS majors (or First Year Immersion) with a major-specific portfolio (admissions@artcenter.edu; 626-396-2373), with over $22 million in scholarships awarded annually; international applicants confirm English proof and F-1 documentation.',
          action: 'Review your major-specific portfolio brief and apply directly via artcenter.edu',
        },
      ]),
      ...from(artcenterPg, [
        {
          id: 'artcenter-grad-priority-15-jan',
          kind: 'prepare',
          title: 'Graduate MFA/MS/MDes application & 15 January Fall 2027 priority date',
          detail: 'Graduate candidates apply directly for MFA, MS, or MDes programmes (Fall 2027 Priority Application Deadline: 15 January; gradadmissions@artcenter.edu); enrolled Industrial Design graduate students may also apply into the MS/MBA Innovation Systems Design dual degree with Drucker.',
          action: 'Submit your graduate application and portfolio by the 15 January priority deadline on artcenter.edu',
        },
      ]),
    ],
  },

  // ── 12. USA — Pasadena City College (Pasadena, California) ────────────────
  {
    id: 'pasadena-city-college-cccapply-and-f1',
    collegeSlug: 'pasadena-city-college',
    university: 'Pasadena City College',
    name: 'Open-Access Credit (CCCApply) & F-1 International Admissions',
    region: 'usa',
    officialUrl: pccStart,
    scope: 'California community college open-access credit enrolment via CCCApply (Winter/Spring 2027) and the dedicated F-1 International Students admission track.',
    intake: 'Winter / Spring 2027',
    reviewed: reviewedWave18a,
    rules: from(pccStart, [
      {
        id: 'pcc-cccapply-id-verification',
        kind: 'prepare',
        title: 'CCCApply filing & mandatory 18+ identity verification',
        detail: 'Open-access credit applicants file via CCCApply (Winter 2027 and Spring 2027 applications opened 1 October 2026), verify their identity via CA DMV Wallet, ID.me, or in-person Pathways Center V-100 (applicants under 18 are exempt), and meet with a success coach.',
        action: 'File CCCApply and complete CA DMV Wallet, ID.me, or Pathways Center V-100 verification on pasadena.edu',
      },
      {
        id: 'pcc-f1-international-track',
        kind: 'confirm',
        title: 'Separate F-1 International Students special-admission path',
        detail: 'Prospective non-U.S. students requiring an F-1 visa apply through Pasadena City College’s dedicated International Students special-admission path and must confirm English proficiency, financial documentation, and term cutoffs on pasadena.edu.',
        action: 'Follow the F-1 International Students checklist rather than standard domestic CCCApply onboarding on pasadena.edu',
      },
    ]),
  },

  // ── 13. East & SE Asia — Miyagi University of Education (Sendai, Japan) ───
  {
    id: 'miyagi-university-of-education-admissions',
    collegeSlug: 'miyagi-university-of-education',
    university: 'Miyagi University of Education',
    name: 'Faculty of Education & Graduate School for Teacher Training',
    region: 'east-southeast-asia',
    officialUrl: miyakyoAdm,
    scope: 'Japanese national university teacher-training undergraduate and Graduate School for Teacher Training (Professional Degree Course) entrance selections in Sendai.',
    intake: 'Annual April Entry Cycle',
    reviewed: reviewedWave18a,
    rules: from(miyakyoAdm, [
      {
        id: 'miyakyo-admission-policy-and-exams',
        kind: 'confirm',
        title: 'Review published Admission Policy, examination calendar & intake quotas',
        detail: 'Applicants to Miyagi University of Education’s Faculty of Education and Graduate School for Teacher Training (教職大学院) review the official Admission Policy, national entrance examination schedules, and intake quotas published on miyakyo-u.ac.jp/admissions/.',
        action: 'Download the active Faculty of Education or Graduate School application guidelines from miyakyo-u.ac.jp/admissions/',
      },
      {
        id: 'miyakyo-international-japanese-readiness',
        kind: 'confirm',
        title: 'Verify Japanese-language readiness & student-visa procedures',
        detail: 'Prospective international degree or research/non-degree applicants must verify Japanese academic language expectations, eligibility screening, and Japanese Student visa procedures directly through Miyagi University of Education’s published admissions notices.',
        action: 'Confirm international eligibility, Japanese proficiency standards, and visa timelines on miyakyo-u.ac.jp',
      },
    ]),
  },

  // ── 14. East & SE Asia — Tohoku Institute of Technology (Sendai, Japan) ───
  {
    id: 'tohoku-institute-of-technology-admissions',
    collegeSlug: 'tohoku-institute-of-technology',
    university: 'Tohoku Institute of Technology',
    name: 'Engineering, Architecture & Life Design (AOVA, Recommendation & General)',
    region: 'east-southeast-asia',
    officialUrl: tohtechAdm,
    scope: '2027 undergraduate entry tracks (AOVA Phases 1–2, AOVA Women’s Special Selection, school recommendation, and general examinations) and graduate schools in Sendai.',
    intake: '2027 Entry Cycle',
    reviewed: reviewedWave18a,
    rules: from(tohtechAdm, [
      {
        id: 'tohtech-2027-selection-tracks',
        kind: 'confirm',
        title: 'Choose 2027 AOVA, school-recommendation, or general exam track',
        detail: 'Applicants in Japan apply under published 2027-entry tracks — including AOVA comprehensive selection (Phases 1–2 and AOVA Women’s Special Selection), designated/open school recommendation, and general examinations — following the official Application Guidelines (学生募集要項) on tohtech.ac.jp/admission/.',
        action: 'Check your eligible 2027 selection track and download the official Application Guidelines on tohtech.ac.jp/admission/',
      },
      {
        id: 'tohtech-international-guidelines',
        kind: 'confirm',
        title: 'Confirm Japanese-language criteria, tuition schedules & visa steps',
        detail: 'International candidates targeting undergraduate or graduate Engineering, Architecture, or Life Design studies must confirm Japanese-language admission criteria, current tuition/scholarship schedules, and Japanese Student visa procedures in the official selection guidelines.',
        action: 'Verify international admission rules and Japanese proficiency requirements on tohtech.ac.jp/admission/',
      },
    ]),
  },

  // ── 15. India — HBTU Kanpur (Kanpur, Uttar Pradesh) ───────────────────────
  {
    id: 'hbtu-kanpur-admissions-2026-27',
    collegeSlug: 'hbtu-kanpur',
    university: 'Harcourt Butler Technical University (HBTU) Kanpur',
    name: 'B.Tech, BS-MS (CUET UG), B.Pharm, BBA, MCA, M.Tech, M.Sc & Ph.D.',
    region: 'india',
    officialUrl: hbtuAdm,
    scope: '2026–27 domestic counselling guidelines (including CUET UG BS-MS Phase II) plus NRI/International and Study in India (SII) registration portals.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave18a,
    rules: [
      ...from(hbtuAdm, [
        {
          id: 'hbtu-domestic-counselling-2026-27',
          kind: 'confirm',
          title: 'Follow 2026–27 programme guidelines & on-campus counselling rounds',
          detail: 'Indian candidates apply under HBTU Kanpur’s published 2026–27 admission guidelines and on-campus counselling notices — including CUET UG for BS-MS Phase II and dedicated counselling for B.Tech, Lateral Entry, B.Pharm, BBA, MCA, M.Tech, M.Sc, and Ph.D. programmes.',
          action: 'Check the active 2026–27 counselling schedule and qualifying exam rules on hbtu.ac.in/admission-2026-27/',
        },
      ]),
      ...from(hbtuIntl, [
        {
          id: 'hbtu-international-nri-sii',
          kind: 'prepare',
          title: 'Register via HBTU 2026–27 NRI/International or Study in India (SII) portal',
          detail: 'International and NRI candidates register through HBTU’s Dean of International Student Affairs 2026–27 International/NRI portals or the Government of India Study in India (SII) portal while verifying Indian student-visa requirements with official authorities.',
          action: 'Submit your NRI/International or SII registration through hbtu.ac.in/dean-of-international-student-affair/',
        },
      ]),
    ],
  },

  // ── 16. India — CSJMU Kanpur (Kanpur, Uttar Pradesh) ──────────────────────
  {
    id: 'csjmu-kanpur-uiet-and-international',
    collegeSlug: 'csjmu-kanpur',
    university: 'Chhatrapati Shahu Ji Maharaj University (CSJMU) Kanpur',
    name: 'UIET Engineering (B.Tech/M.Tech/Ph.D.) & Campus-School International Routes',
    region: 'india',
    officialUrl: csjmuUiet,
    scope: '2026–27 UIET School of Engineering & Technology intakes across 8 departments plus International Cell admission channels for overseas applicants.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave18a,
    rules: [
      ...from(csjmuUiet, [
        {
          id: 'csjmu-uiet-2026-27-tracks',
          kind: 'confirm',
          title: 'UIET 2026–27 B.Tech, Lateral Entry, M.Tech, Diploma & Ph.D. notices',
          detail: 'Domestic applicants to CSJMU’s University Institute of Engineering & Technology (UIET, spanning 8 engineering and science departments) apply for 2026–27 B.Tech, Lateral Entry, M.Tech, Diploma, Vocational, and Ph.D. seats via official university notices on csjmu.ac.in.',
          action: 'Verify your department’s active 2026–27 admission notice and eligibility criteria on csjmu.ac.in',
        },
      ]),
      ...from(csjmuIntl, [
        {
          id: 'csjmu-international-cell',
          kind: 'prepare',
          title: 'International Cell enquiry & admission across CSJMU campus schools',
          detail: 'Overseas applicants enquire and apply across CSJMU’s campus degree catalogues (spanning B.A./B.Sc. Honours, B.A./B.B.A. LL.B., B.Pharm, BPT, B.Optom, BHMCT, engineering, and management tracks) via the International Cell while confirming Indian student-visa rules with official authorities.',
          action: 'Contact CSJMU’s International Cell on csjmu.ac.in/irac/international-cell/ for overseas eligibility and seats',
        },
      ]),
    ],
  },

  // ── 17. Australia & NZ — The University of Western Australia (Perth) ──────
  {
    id: 'uwa-bachelor-of-science',
    collegeSlug: 'university-of-western-australia',
    university: 'The University of Western Australia',
    name: 'Bachelor of Science (29 Majors, CRICOS 068914G)',
    region: 'australia-nz',
    officialUrl: uwaBsc,
    scope: 'Full-time 3-year Bachelor of Science at UWA Perth (February and July intakes) for domestic and international applicants, including Assured Pathways.',
    intake: 'February & July 2027',
    reviewed: reviewedWave18a,
    rules: from(uwaBsc, [
      {
        id: 'uwa-bsc-atar-70-and-english',
        kind: 'confirm',
        title: 'Minimum ATAR 70 (or equivalent) & English language competence',
        detail: 'UWA’s Bachelor of Science page states a minimum ATAR of 70 (or equivalent entry score) alongside demonstrated English language competence across 29 degree-specific majors; candidates targeting postgraduate professional tracks may also review Assured Pathways.',
        action: 'Verify your ATAR/international score equivalency and English proof on uwa.edu.au/study/courses/bachelor-of-science',
      },
      {
        id: 'uwa-bsc-major-prerequisites',
        kind: 'confirm',
        title: 'Major-specific prerequisites & February / July intake selection',
        detail: 'Applicants must satisfy any subject prerequisites published for their chosen science major(s) and plan around UWA’s February and July intake months (3 years full-time; CRICOS code 068914G for onshore international students).',
        action: 'Check prerequisite subjects for your preferred major and confirm February or July intake deadlines on uwa.edu.au',
      },
    ]),
  },

  // ── 18. Middle East — Khalifa University (Abu Dhabi, UAE) ─────────────────
  {
    id: 'khalifa-university-undergraduate-bsc',
    collegeSlug: 'khalifa-university',
    university: 'Khalifa University',
    name: 'Undergraduate BSc Engineering, Computing & Science Admissions',
    region: 'middle-east',
    officialUrl: kuUgAdm,
    scope: 'Undergraduate admission requirements across Engineering, Robotics/AI, Applied Mathematics/Data Science, Computer Science, and Cell & Molecular Biology.',
    intake: 'Fall / Spring Undergraduate Intakes',
    reviewed: reviewedWave18a,
    rules: from(kuUgAdm, [
      {
        id: 'ku-grade12-math-science-and-moe',
        kind: 'confirm',
        title: 'Recent Grade 12 (within 2 years), Math + Science & UAE MoE equivalency',
        detail: 'Applicants must have graduated from high school within two years of the current year, completed Mathematics plus programme-required science subjects (e.g., Physics for Engineering tracks; Math plus one science for Computer Science), met curriculum minimums (such as IB Diploma 24+ with >= 4 per subject or 3 AS/A-Levels at Grade C+ plus 5 GCSE/IGCSEs at C+), and obtained UAE Ministry of Education attestation or equivalency.',
        action: 'Check your curriculum’s subject minimums and arrange UAE MoE attestation/equivalency on ku.ac.ae/undergraduate-admissions',
      },
      {
        id: 'ku-english-optional-sat-ap-and-tests',
        kind: 'prepare',
        title: 'Mandatory IELTS 6.0 / TOEFL iBT 79, optional SAT/AP & KU Admission Tests',
        detail: 'Khalifa University requires IELTS Academic 6.0 or TOEFL iBT 79; applicants may strengthen files with SAT Math 700 or score 3+ on listed AP Calculus, Physics C, Chemistry, or Biology exams. Shortlisted applicants are required to sit KU Admission Tests.',
        action: 'Submit IELTS Academic 6.0 or TOEFL iBT 79 (plus optional SAT Math/AP scores) and prepare for KU Admission Tests',
      },
    ]),
  },

  // ── 19. Russia & CIS — SPbPU (Saint Petersburg, Russia) ───────────────────
  {
    id: 'spbstu-international-business-english-bsc',
    collegeSlug: 'spbstu',
    university: 'Peter the Great St. Petersburg Polytechnic University (SPbPU)',
    name: 'Bachelor’s in International Business (English-Taught, 240 ECTS)',
    region: 'russia',
    officialUrl: spbstuIb,
    scope: 'Full-time 4-year English-taught Bachelor’s degree (240 ECTS) for self-funded international applicants, alongside SPbPU’s state-funded quota/Open Doors channel.',
    intake: '1 September (Apply before 15 June)',
    reviewed: reviewedWave18a,
    rules: [
      ...from(spbstuIb, [
        {
          id: 'spbstu-ib-deadline-and-tests',
          kind: 'prepare',
          title: 'Apply before 15 June, Maths & English entry tests & 1 September start',
          detail: 'SPbPU’s English-taught Bachelor’s in International Business (4 years full-time, 240 ECTS; published tuition RUB 530,000/year) requires Maths and English entry tests, lists an application deadline before 15 June, and begins on 1 September.',
          action: 'Prepare for the Maths and English entry tests and submit your application before 15 June on english.spbstu.ru',
        },
      ]),
      ...from(spbstuAdm, [
        {
          id: 'spbstu-online-channel-and-office',
          kind: 'confirm',
          title: 'Choose self-funded vs state-funded route & confirm visa support steps',
          detail: 'SPbPU separates international admissions into self-funded degree applications (supported via interstudy@spbstu.ru and interadmission@spbstu.ru) and state-funded quota/Open Doors scholarship tracks; confirm current visa invitation, document legalisation, and medical-insurance requirements directly with SPbPU.',
          action: 'Confirm your self-funded or state-funded pathway and Russian visa support timeline on english.spbstu.ru/education/admissions/',
        },
      ]),
    ],
  },
];
