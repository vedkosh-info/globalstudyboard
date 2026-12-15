// Wave 19A expansion — reviewed programme eligibility profiles for all 16 Wave 18B institutions
// plus Curtin University (Australia & NZ), Alfaisal University (Middle East),
// and Saint Petersburg State University (Russia & CIS) for 9/9 destination parity (19 routes total).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-13.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave19a = '2026-12-13';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const tusMidwest = 'https://tus.ie/admissions/midwest/';
const tusIntl = 'https://tus.ie/global/international-admissions/entry-requirements/';
const cofCourses = 'https://collegeoffet.ie/our-courses/';
const cofLearners = 'https://collegeoffet.ie/learners/';
const hanzeFees = 'https://www.hanze.nl/en/studychoice/studying-at-hanze/tuition-fees';
const hanzeElig = 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check';
const noordApply = 'https://noorderpoort.nl/zo-werkt-aanmelden';
const noordReq = 'https://noorderpoort.nl/voor-studenten/wettelijke-toelatingseisen';
const ipcLic = 'https://www.ipc.pt/en/study/cursos/licenciaturas/';
const ipcIntl = 'https://www.ipc.pt/en/internacional/estudante-internacional/';
const ismtCand = 'https://www.ismt.pt/en/candidaturas.html';
const ismtIntl = 'https://www.ismt.pt/en/estudante-internacional.html';
const lethAdm = 'https://lethpolytech.ca/departments/admissions';
const lethIntl = 'https://lethpolytech.ca/departments/international-services';
const reevesAdm = 'https://www.reevescollege.ca/admissions/';
const bccAdm = 'https://www.berkeleycitycollege.edu/admissions';
const wrightAdm = 'https://www.wi.edu/admission';
const apuAbout = 'https://www.apu.edu.my/about-apu';
const apuIntl = 'https://www.apu.edu.my/international-students';
const uniklUg = 'https://www.unikl.edu.my/undergraduate-admission/';
const uniklIntl = 'https://www.unikl.edu.my/international-admission/';
const kanabiAdm = 'https://www.kanazawa-bidai.ac.jp/admission/';
const kanaguOut = 'https://www.kanazawa-gu.ac.jp/admissions/outline/';
const mmmutUg = 'https://www.mmmut.ac.in/A_UG';
const mmmutPg = 'https://www.mmmut.ac.in/A_PG';
const dduAdm = 'https://ddugu.ac.in/admission-notice.php';
const dduIntl = 'https://ddugu.ac.in/international-cell.php';
const curtinDom = 'https://www.curtin.edu.au/study/applying/domestic/how-to-apply/';
const curtinIntl = 'https://www.curtin.edu.au/study/applying/international/applying-via-curtin/';
const alfaisalApply = 'https://admissions.alfaisal.edu/en/apply';
const alfaisalFaq = 'https://admissions.alfaisal.edu/en/sa-faqs';
const spbuProc = 'https://english.spbu.ru/admissions-procedure';
const spbuDocs = 'https://english.spbu.ru/admissions-procedure/documents-required';

export const WAVE19A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Technological University of the Shannon (Limerick, Ireland) ──
  {
    id: 'tus-midwest-and-global-admissions',
    collegeSlug: 'technological-university-of-the-shannon',
    university: 'Technological University of the Shannon',
    name: 'Undergraduate, Mature, Advanced Entry & International Pathways',
    region: 'uk-ireland',
    officialUrl: tusMidwest,
    scope: 'Midwest campuses (Limerick city, Thurles, Clonmel, and Ennis) domestic/EU admissions routes and TUS Global country-by-country international assessment.',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave19a,
    rules: [
      ...from(tusMidwest, [
        {
          id: 'tus-midwest-pathways',
          kind: 'confirm',
          title: 'Select CAO, Mature (23+), Advanced Entry, FET, or RPL pathway',
          detail: 'TUS Midwest Admissions Office (admissions.midwest@tus.ie) handles Limerick city, Thurles, Clonmel, and Ennis enquiries across CAO undergraduate, Mature (aged 23+), Advanced Entry (years 2–4), ACCS part-time, RPL, deferred entry, Mid-West maths-requirement, and Further Education & Training (FET) routes.',
          action: 'Verify your exact Irish/EU entry route and closing dates on tus.ie/admissions/midwest/',
        },
      ]),
      ...from(tusIntl, [
        {
          id: 'tus-international-country-review',
          kind: 'prepare',
          title: 'Country-by-country credential review & English requirements',
          detail: 'TUS Global assesses international applicants representing over 100 nationalities on a country-by-country, case-by-case basis alongside published English language requirements.',
          action: 'Confirm your country qualification equivalency and English threshold on tus.ie/global/international-admissions/entry-requirements/',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — College of FET – Mulgrave Street Campus (Limerick, Ireland) ──
  {
    id: 'college-of-fet-mulgrave-street-enrolment',
    collegeSlug: 'college-of-fet-mulgrave-street-campus',
    university: 'College of FET – Mulgrave Street Campus',
    name: 'Full-Time & Part-Time Further Education & Training Programmes',
    region: 'uk-ireland',
    officialUrl: cofCourses,
    scope: 'Limerick and Clare ETB online learner enrolment and guidance support for full-time and part-time further education courses.',
    intake: 'Published Intake Cycle',
    reviewed: reviewedWave19a,
    rules: [
      ...from(cofCourses, [
        {
          id: 'cof-online-enrolment',
          kind: 'prepare',
          title: 'Register online via Limerick and Clare ETB Learner Enrolment',
          detail: 'Online learner registration is the primary method for applying to full- and part-time provision across more than 300 Limerick and Clare locations serving 25,000 learners annually; paper forms are used only in exceptional circumstances, and Information and Guidance Officer appointments are available.',
          action: 'Search active Mulgrave Street courses and apply online at collegeoffet.ie/our-courses/',
        },
      ]),
      ...from(cofLearners, [
        {
          id: 'cof-learner-supports',
          kind: 'confirm',
          title: 'Review learner eligibility, guidance & support arrangements',
          detail: 'Prospective and enrolled learners access the Active Inclusion Support Service, Digital Induction, and Guidance supports published on the College of FET Learners hub alongside enrolment information.',
          action: 'Check current learner guidance and enrolment information on collegeoffet.ie/learners/',
        },
      ]),
    ],
  },

  // ── 3. Europe — Hanze University of Applied Sciences (Groningen, Netherlands) ──
  {
    id: 'hanze-uas-studielink-eligibility',
    collegeSlug: 'hanze-university-of-applied-sciences',
    university: 'Hanze University of Applied Sciences',
    name: 'Bachelor’s (12) & Master’s (8) Non-Dutch Diploma Programmes',
    region: 'europe',
    officialUrl: hanzeElig,
    scope: 'Online Eligibility Check for non-Dutch diplomas plus Studielink registration and pre-1 September tuition-payment steps at Hanze Groningen.',
    intake: 'September Intake (1 Sep Enrolment)',
    reviewed: reviewedWave19a,
    rules: [
      ...from(hanzeElig, [
        {
          id: 'hanze-non-dutch-eligibility',
          kind: 'confirm',
          title: 'Run Hanze’s online Eligibility Check for non-Dutch diplomas',
          detail: 'Applicants holding non-Dutch diplomas use Hanze’s online Eligibility Check to check direct-application eligibility and required supporting documents across 12 Bachelor’s and 8 Master’s programmes listed in the check before contacting the admissions team.',
          action: 'Complete the diploma eligibility check on hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
        },
      ]),
      ...from(hanzeFees, [
        {
          id: 'hanze-studielink-payment',
          kind: 'prepare',
          title: 'Complete Studielink enrolment & tuition authorisation before 1 September',
          detail: 'Students register in Studielink, confirm whether statutory or institutional tuition applies based on nationality, residence permit, or prior Dutch degrees, and enter payment details (one-time transfer or direct debit instalments starting in May) so all enrolment requirements are met before 1 September.',
          action: 'Verify your applicable tuition rate and Studielink payment steps on hanze.nl/en/studychoice/studying-at-hanze/tuition-fees',
        },
      ]),
    ],
  },

  // ── 4. Europe — Noorderpoort (Groningen, Netherlands) ───────────────────────
  {
    id: 'noorderpoort-mbo-cambo-enrolment',
    collegeSlug: 'noorderpoort-groningen',
    university: 'Noorderpoort',
    name: 'Dutch MBO Vocational Programmes (BOL & BBL)',
    region: 'europe',
    officialUrl: noordApply,
    scope: 'CAMBO national MBO registration with DigiD, 1 April numerus-fixus cutoff, mandatory introductory activity, and Dutch statutory MBO entry requirements.',
    intake: 'August 1 / February 1 / Flexible',
    reviewed: reviewedWave19a,
    rules: [
      ...from(noordApply, [
        {
          id: 'noorderpoort-cambo-digid',
          kind: 'prepare',
          title: 'Apply in CAMBO with DigiD & attend introductory activity',
          detail: 'Applicants register through CAMBO using DigiD (allow 3–5 working days to obtain DigiD; under-18 students include parent/guardian contact details). Numerus fixus programmes close 1 April, late non-capped entries run up to 1 October where space remains, and every applicant attends a mandatory introductory welcome/acquaintance activity (not an admission test).',
          action: 'Check course deadlines and CAMBO enrolment steps on noorderpoort.nl/zo-werkt-aanmelden',
        },
      ]),
      ...from(noordReq, [
        {
          id: 'noorderpoort-statutory-mbo',
          kind: 'confirm',
          title: 'Verify Dutch statutory MBO level-specific entry qualifications',
          detail: 'Admission to Dutch MBO levels 1–4 follows statutory national entry requirements (vmbo, mbo progression, or havo/vwo transition certificates), with specific additional checks only where legally designated for a programme.',
          action: 'Confirm the statutory qualification required for your MBO level on noorderpoort.nl/voor-studenten/wettelijke-toelatingseisen',
        },
      ]),
    ],
  },

  // ── 5. Europe — Polytechnic University of Coimbra (Coimbra, Portugal) ───────
  {
    id: 'ipc-coimbra-national-and-international',
    collegeSlug: 'polytechnic-university-of-coimbra',
    university: 'Polytechnic University of Coimbra',
    name: 'Licenciatura & International Student Admission Pathways',
    region: 'europe',
    officialUrl: ipcLic,
    scope: 'Portuguese National Access Competition, special domestic/EU routes, and IPC International Student Statute admission procedures across Coimbra.',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave19a,
    rules: [
      ...from(ipcLic, [
        {
          id: 'ipc-national-and-special-access',
          kind: 'confirm',
          title: 'Apply via Portuguese National Access Competition or special routes',
          detail: 'Domestic and EU Licenciatura candidates apply through the National Access Competition (with appointment-based password validation and guidance at IPC’s Access Office: gabinete.acesso@mail.ipc.pt / +351 239 791 250), or through Over-23, technologically specialized diploma, vocational graduate, transfer, and special-regulation routes.',
          action: 'Confirm your undergraduate access channel on ipc.pt/en/study/cursos/licenciaturas/',
        },
      ]),
      ...from(ipcIntl, [
        {
          id: 'ipc-international-student-statute',
          kind: 'prepare',
          title: 'Follow IPC International Student criteria, legislation & portal steps',
          detail: 'International Student applicants review access and admission criteria, step-by-step application procedures, applicable Portuguese legislation, and published results on IPC’s dedicated International Student hub.',
          action: 'Check active international application phases and rules on ipc.pt/en/internacional/estudante-internacional/',
        },
      ]),
    ],
  },

  // ── 6. Europe — Instituto Superior Miguel Torga (Coimbra, Portugal) ─────────
  {
    id: 'ismt-coimbra-candidaturas',
    collegeSlug: 'instituto-superior-miguel-torga',
    university: 'Instituto Superior Miguel Torga',
    name: 'Ano Zero, Licenciaturas, Mestrados & International Student Tracks',
    region: 'europe',
    officialUrl: ismtCand,
    scope: 'ISMT Candidaturas Online / in-person domestic applications and International Student Statute (Regulation No. 676/2020) assessment.',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave19a,
    rules: [
      ...from(ismtCand, [
        {
          id: 'ismt-candidaturas-portal',
          kind: 'prepare',
          title: 'Submit online via Candidaturas Online or in person in Coimbra',
          detail: 'Applicants apply online or in person across Ano Zero, Licenciaturas, Mestrados, Escola de Coimbra postgraduate/MBA/short-course tracks, and Isolated Curricular Units (enquiries: 239 488 030).',
          action: 'Confirm open phases and document requirements on ismt.pt/en/candidaturas.html',
        },
      ]),
      ...from(ismtIntl, [
        {
          id: 'ismt-international-reg-676',
          kind: 'confirm',
          title: 'Verify International Student Statute eligibility & exam route',
          detail: 'Non-Portuguese/non-EU-EEA candidates who have not legally resided outside a student visa in Portugal for over two uninterrupted years apply under Regulation No. 676/2020 (Decree-Law 62/2018) using ENEM scores, equivalent foreign access exams, or an ISMT exam, and may request a non-binding document pre-review from gri@ismt.pt.',
          action: 'Confirm your International Student Statute eligibility on ismt.pt/en/estudante-internacional.html',
        },
      ]),
    ],
  },

  // ── 7. Canada — Lethbridge Polytechnic (Lethbridge, Alberta) ────────────────
  {
    id: 'lethbridge-polytechnic-applyalberta',
    collegeSlug: 'lethbridge-polytechnic',
    university: 'Lethbridge Polytechnic',
    name: 'Certificate, Diploma, Degree, Apprenticeship & International Admissions',
    region: 'canada',
    officialUrl: lethAdm,
    scope: 'ApplyAlberta submission, automated Alberta transcript transfer, programme-specific prerequisites, and International Services study-permit support.',
    intake: 'Published Programme Intakes',
    reviewed: reviewedWave19a,
    rules: [
      ...from(lethAdm, [
        {
          id: 'lethpoly-applyalberta-prereqs',
          kind: 'prepare',
          title: 'Verify seat availability & apply through ApplyAlberta',
          detail: 'Prospective students check programme availability and programme-specific entrance requirements before applying via ApplyAlberta (which authorises automated Alberta high-school and post-secondary transcript transfers), supporting Incoming, Outgoing, Internal, and Course Transfer pathways.',
          action: 'Check current seat availability and ApplyAlberta instructions on lethpolytech.ca/departments/admissions',
        },
      ]),
      ...from(lethIntl, [
        {
          id: 'lethpoly-international-services',
          kind: 'confirm',
          title: 'Coordinate international documentation & IRCC study-permit checks',
          detail: 'International applicants consult International Services (Room PA 1130, international@lethpolytech.ca, 403-320-3202 ext. 5525; in-person immigration drop-ins Tuesdays and Wednesdays 9 a.m.–3 p.m.) and verify active Canadian study-permit rules directly on canada.ca.',
          action: 'Review international admission support on lethpolytech.ca/departments/international-services',
        },
      ]),
    ],
  },

  // ── 8. Canada — Reeves College – Lethbridge (Lethbridge, Alberta) ───────────
  {
    id: 'reeves-college-lethbridge-admissions',
    collegeSlug: 'reeves-college-lethbridge',
    university: 'Reeves College – Lethbridge',
    name: 'Career Diploma & Certificate Admissions',
    region: 'canada',
    officialUrl: reevesAdm,
    scope: 'Representative-guided admissions consultation, programme-specific prerequisites, and institutional scholarship review at Reeves College Lethbridge.',
    intake: 'Rolling Programme Intakes',
    reviewed: reviewedWave19a,
    rules: from(reevesAdm, [
      {
        id: 'reeves-admissions-representative',
        kind: 'prepare',
        title: 'Consult a Reeves College Admissions Representative before enrolling',
        detail: 'Prospective students connect with a Reeves College Admissions Representative via reevescollege.ca/admissions/ to confirm programme-specific admission prerequisites, intake schedules, and institutional scholarship options before enrolling at the Lethbridge campus.',
        action: 'Verify programme requirements and intake availability on reevescollege.ca/admissions/',
      },
    ]),
  },

  // ── 9. USA — Berkeley City College (Berkeley, California) ───────────────────
  {
    id: 'berkeley-city-college-openccc',
    collegeSlug: 'berkeley-city-college',
    university: 'Berkeley City College',
    name: 'Open-Enrollment Domestic & International Admissions',
    region: 'usa',
    officialUrl: bccAdm,
    scope: 'Open-enrollment CCCApply / OpenCCC domestic admission and OpenCCC International F-1 application workflow via Peralta Campus Solutions.',
    intake: 'Published Semester Intake',
    reviewed: reviewedWave19a,
    rules: from(bccAdm, [
      {
        id: 'bcc-openccc-domestic',
        kind: 'prepare',
        title: 'Submit CCCApply via OpenCCC & register in Peralta Campus Solutions',
        detail: 'Open-enrollment domestic learners create an OpenCCC account and submit CCCApply (welcome email with Peralta Student ID typically arrives within 24 hours), then enrol in classes through Campus Solutions. Official transcripts are handled via Parchment; Admissions & Records operates at 2050 Center Street, Room 152 (BCC-AdmissionsRecords@peralta.edu).',
        action: 'Start your OpenCCC / CCCApply submission at berkeleycitycollege.edu/admissions',
      },
      {
        id: 'bcc-openccc-international',
        kind: 'confirm',
        title: 'International applicants: submit OpenCCC International & check F-1 rules',
        detail: 'International applicants already in the United States or seeking an F-1 visa submit BCC’s OpenCCC International application, direct queries to international@peralta.edu, and verify current US student-visa rules directly on travel.state.gov.',
        action: 'Follow BCC’s International Student application guidance on berkeleycitycollege.edu/admissions',
      },
    ]),
  },

  // ── 10. USA — The Wright Institute (Berkeley, California) ───────────────────
  {
    id: 'the-wright-institute-graduate-psychology',
    collegeSlug: 'the-wright-institute',
    university: 'The Wright Institute',
    name: 'Clinical Psychology (Psy.D.) & Counseling Psychology (M.A.)',
    region: 'usa',
    officialUrl: wrightAdm,
    scope: 'October 1 application opening, programme-specific deadlines (Psy.D. January 5; M.A. Priority February 1 / Standard May 1 & rolling windows), and holistic admissions review.',
    intake: 'Annual Cycle (Opens October 1)',
    reviewed: reviewedWave19a,
    rules: from(wrightAdm, [
      {
        id: 'wright-psyd-ma-deadlines',
        kind: 'confirm',
        title: 'Track Psy.D. (January 5) vs M.A. (February 1 / May 1) deadlines',
        detail: 'Applications open October 1 for both graduate tracks: Clinical Psychology (Psy.D.) is due January 5, while Counseling Psychology (M.A.) publishes Priority February 1 and Standard May 1 deadlines (plus Early January 15, General April 15, and Final July 15 consideration windows) with rolling review as space allows.',
        action: 'Verify current cycle deadlines and materials on wi.edu/admission',
      },
      {
        id: 'wright-holistic-admissions-enquiry',
        kind: 'prepare',
        title: 'Prepare for holistic evaluation & confirm programme enquiries',
        detail: 'The Wright Institute evaluates Psy.D. and M.A. applications holistically across academic readiness and programme fit; prospective applicants direct admissions questions to admissions@wi.edu or 510-841-9230 ext. 171 before submitting.',
        action: 'Confirm programme-specific admissions requirements with admissions@wi.edu via wi.edu/admission',
      },
    ]),
  },

  // ── 11. East & SE Asia — Asia Pacific University (APU, Kuala Lumpur, Malaysia) ──
  {
    id: 'apu-malaysia-direct-and-international',
    collegeSlug: 'asia-pacific-university-malaysia',
    university: 'Asia Pacific University of Technology & Innovation',
    name: 'Foundation, Diploma, Honours Bachelor’s & Postgraduate Admissions',
    region: 'east-southeast-asia',
    officialUrl: apuIntl,
    scope: 'Malaysian SPM/UEC/A-Level/IGCSE admission tracks and APU direct international application pathways across Foundation, Diploma, Undergraduate, Postgraduate, and APLC English.',
    intake: 'Multiple Annual Intakes',
    reviewed: reviewedWave19a,
    rules: [
      ...from(apuAbout, [
        {
          id: 'apu-domestic-qualifications',
          kind: 'confirm',
          title: 'Match SPM, UEC, A-Level, or IGCSE entry & PTPTN/merit options',
          detail: 'Malaysian students enter Foundation, Diploma, Honours Bachelor’s, and Postgraduate tracks listed on apu.edu.my, with published merit-scholarship options for SPM, UEC, A-Level, and IGCSE qualifiers alongside PTPTN loan pathways.',
          action: 'Review Malaysian entry qualifications and programme tracks on apu.edu.my/about-apu',
        },
      ]),
      ...from(apuIntl, [
        {
          id: 'apu-international-direct',
          kind: 'prepare',
          title: 'Apply directly across degree or APLC English pathways & budget check',
          detail: 'International applicants from over 130 nationalities apply directly to APU across Foundation, Diploma, Undergraduate, Postgraduate, and APLC English pathways; APU cites estimated living expenses of RM 1,600–2,000 (USD 400–500) per month — verify current Malaysian student-visa rules on official Malaysian government channels.',
          action: 'Check international admission steps and living-cost guidance on apu.edu.my/international-students',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Universiti Kuala Lumpur (UniKL, Kuala Lumpur, Malaysia) ──
  {
    id: 'unikl-undergraduate-and-international',
    collegeSlug: 'universiti-kuala-lumpur',
    university: 'Universiti Kuala Lumpur',
    name: 'Foundation, Diploma, Bachelor’s & International EMGS Admissions',
    region: 'east-southeast-asia',
    officialUrl: uniklIntl,
    scope: 'UniKL online undergraduate portal (~10-minute submission) and international MQA-aligned credential evaluation, RM 2,200 initial enrolment fee, and EMGS VAL timeline.',
    intake: 'Published Intake Cycle',
    reviewed: reviewedWave19a,
    rules: [
      ...from(uniklUg, [
        {
          id: 'unikl-ug-portal',
          kind: 'prepare',
          title: 'Submit UniKL online undergraduate application (~10 minutes)',
          detail: 'Undergraduate applicants across Foundation, Diploma, and Bachelor programmes submit the online application (approximately 10 minutes) via unikl.edu.my/undergraduate-admission/, after which an admissions representative guides status checks and online course registration.',
          action: 'Verify undergraduate entry rules and submit online at unikl.edu.my/undergraduate-admission/',
        },
      ]),
      ...from(uniklIntl, [
        {
          id: 'unikl-international-emgs-val',
          kind: 'confirm',
          title: 'Upload MQA-aligned transcripts, English proof & plan EMGS VAL (3–9 weeks)',
          detail: 'International applicants upload MQA-aligned academic transcripts, passport biodata page, and IELTS/TOEFL (or equivalent; otherwise placed in E-LIP) for 3–5 working day evaluation, accept offers within two weeks with an RM 2,200 initial enrolment fee, and obtain an EMGS Visa Approval Letter (VAL, 3–9 weeks; verify active rules on educationmalaysia.gov.my).',
          action: 'Review UniKL international checklist and fee steps on unikl.edu.my/international-admission/',
        },
      ]),
    ],
  },

  // ── 13. East & SE Asia — Kanazawa College of Art (Kanazawa, Japan) ──────────
  {
    id: 'kanazawa-college-of-art-undergraduate',
    collegeSlug: 'kanazawa-college-of-art',
    university: 'Kanazawa College of Art',
    name: 'Japanese-Medium Fine Arts, Craft & Design Undergraduate Selection',
    region: 'east-southeast-asia',
    officialUrl: kanabiAdm,
    scope: 'General Selection (Common Test + practical test, essay, interview) and two-stage School Recommendation Selection for SCAPe, Industrial Design, and Craft.',
    intake: 'Reiwa 9 (2027) Entry Cycle',
    reviewed: reviewedWave19a,
    rules: from(kanabiAdm, [
      {
        id: 'kanabi-general-and-recommendation',
        kind: 'confirm',
        title: 'Choose General Selection (Common Test + practical) or School Recommendation',
        detail: 'Undergraduate admission runs in Japanese through two main pathways: General Selection across all departments/majors (designated Common Test for University Admissions subjects plus university practical test, essay, and interview) or two-stage School Recommendation Selection (document review followed by portfolio, interview, and practical test) for SCAPe, Industrial Design, and Craft.',
        action: 'Verify current-year entrance guidelines and subject lists on kanazawa-bidai.ac.jp/admission/',
      },
    ]),
  },

  // ── 14. East & SE Asia — Kanazawa Gakuin University (Kanazawa, Japan) ───────
  {
    id: 'kanazawa-gakuin-university-2027-web',
    collegeSlug: 'kanazawa-gakuin-university',
    university: 'Kanazawa Gakuin University',
    name: '2027 Undergraduate Web Application Selection Tracks',
    region: 'east-southeast-asia',
    officialUrl: kanaguOut,
    scope: '2027 online application tracks across Comprehensive, School Recommendation, General, Common Test Utilization, and Adult Learner selections.',
    intake: 'April 2027 Entry',
    reviewed: reviewedWave19a,
    rules: from(kanaguOut, [
      {
        id: 'kanagu-2027-selection-rounds',
        kind: 'confirm',
        title: 'Select your 2027 entrance track & regional exam venue',
        detail: 'Applicants apply via Internet Application across Comprehensive Selection (Rounds I–IV, September–March), School Recommendation (Rounds I–II, November–December), General Selection (Rounds I–III, January–March in 2- or 3-subject formats across Kanazawa and regional venues including Tokyo, Nagoya, and Osaka), Common Test Utilization (Rounds I–III with no separate university exam), or Adult Learner Selection.',
        action: 'Confirm exact 2027 round dates and venue schedules on kanazawa-gu.ac.jp/admissions/outline/',
      },
    ]),
  },

  // ── 15. India — MMMUT Gorakhpur (Gorakhpur, Uttar Pradesh, India) ───────────
  {
    id: 'mmmut-gorakhpur-ug-pg-counselling',
    collegeSlug: 'mmmut-gorakhpur',
    university: 'Madan Mohan Malaviya University of Technology',
    name: 'B.Tech., B.Pharm., BBA, Lateral Entry, MCA, MBA, M.Sc. & M.Tech. Counselling',
    region: 'india',
    officialUrl: mmmutUg,
    scope: 'MMMUT online counselling using NTA JEE Main 2026, NTA CUET UG/PG 2026, GATE, and Malaviya Entrance Test (MET) scores.',
    intake: '2026–27 Academic Session',
    reviewed: reviewedWave19a,
    rules: [
      ...from(mmmutUg, [
        {
          id: 'mmmut-ug-jee-cuet',
          kind: 'confirm',
          title: 'Match B.Tech (JEE Main) vs B.Pharm/BBA/Lateral Entry (CUET)',
          detail: 'B.Tech First Year (1,189 total seats: 1,035 base + 51 TFW + 103 Other State supernumerary seats) admits through NTA JEE Main 2026 (10+2 >=55% [50% SC/ST] and >=60% PCM/elective average [55% SC/ST]); B.Pharm (100 seats), BBA, and Diploma B.Tech Lateral Entry use NTA CUET UG 2026, while B.Sc Lateral Entry uses CUET PG 2026.',
          action: 'Check seat matrix, eligibility cutoffs, and UG counselling dates on mmmut.ac.in/A_UG',
        },
      ]),
      ...from(mmmutPg, [
        {
          id: 'mmmut-pg-cuet-gate-met',
          kind: 'confirm',
          title: 'Verify PG exam channel: CUET PG (MCA/M.Sc), MET (MBA), or GATE/MET (M.Tech)',
          detail: 'MCA (75 seats) and M.Sc (Physics 38, Mathematics 37, Chemistry 38) admit through NTA CUET PG; MBA (75 seats) admits through the Malaviya Entrance Test (MET); and all 12 M.Tech specialisations admit GATE-qualified candidates first with vacant seats offered via MET.',
          action: 'Confirm PG seat counts and counselling schedules on mmmut.ac.in/A_PG',
        },
      ]),
    ],
  },

  // ── 16. India — DDU Gorakhpur University (Gorakhpur, Uttar Pradesh, India) ──
  {
    id: 'ddu-gorakhpur-university-admissions',
    collegeSlug: 'ddu-gorakhpur-university',
    university: 'Deen Dayal Upadhyaya Gorakhpur University',
    name: 'UG, PG, Professional, RET Doctoral & International Cell Admissions',
    region: 'india',
    officialUrl: dduAdm,
    scope: 'Programme-wise counselling, spot-counselling, document verification, Research Eligibility Test (RET) notices, and International Cell / Study in India guidance.',
    intake: 'Published Academic Session',
    reviewed: reviewedWave19a,
    rules: [
      ...from(dduAdm, [
        {
          id: 'ddu-counselling-ret-notices',
          kind: 'prepare',
          title: 'Follow programme counselling, spot rounds & RET notices',
          detail: 'Domestic UG, PG, professional (B.A. LL.B., LL.B., BBA, BCA, MBA, M.Ed.), and doctoral applicants follow programme-wise counselling, spot-counselling, document-verification, and Research Eligibility Test (RET) schedules posted on ddugu.ac.in/admission-notice.php.',
          action: 'Check live counselling and RET schedules on ddugu.ac.in/admission-notice.php',
        },
      ]),
      ...from(dduIntl, [
        {
          id: 'ddu-international-cell-sii',
          kind: 'confirm',
          title: 'Foreign applicants: coordinate with DDU International Cell (Study in India)',
          detail: 'Foreign applicants coordinate through DDU Gorakhpur University’s International Cell (Study in India initiative) for academic admission guidance and campus-settlement support, verifying active Indian student-visa requirements through official Indian government channels.',
          action: 'Review international admission guidance on ddugu.ac.in/international-cell.php',
        },
      ]),
    ],
  },

  // ── 17. Australia & NZ Peer — Curtin University (Perth, Western Australia) ──
  {
    id: 'curtin-university-domestic-and-international',
    collegeSlug: 'curtin-university',
    university: 'Curtin University',
    name: 'Undergraduate, Postgraduate & International Direct Portal Admissions',
    region: 'australia-nz',
    officialUrl: curtinIntl,
    scope: 'Domestic TISC/ATAR/enabling pathways and international direct portal submission, certified NAATI/official translations, English tests, and packaged Curtin English offers.',
    intake: 'Published Semester Intakes',
    reviewed: reviewedWave19a,
    rules: [
      ...from(curtinDom, [
        {
          id: 'curtin-domestic-tisc-pathways',
          kind: 'confirm',
          title: 'Domestic applicants: match TISC/ATAR, UniReady, Portfolio, STAT, or VET pathway',
          detail: 'Curtin’s domestic How to Apply hub routes undergraduate applicants through TISC offer rounds, ATAR, UniReady Enabling Program, Portfolio entry, StepUp to Curtin, STAT, Curtin College, or Vocational Education and Training (VET) pathways, alongside separate Postgraduate and Higher Degree by Research application routes.',
          action: 'Confirm your domestic entry pathway and offer-round dates on curtin.edu.au/study/applying/domestic/how-to-apply/',
        },
      ]),
      ...from(curtinIntl, [
        {
          id: 'curtin-international-direct-docs',
          kind: 'prepare',
          title: 'International applicants: certified qualifications, translations & English test',
          detail: 'International applicants applying direct to Curtin gather certified qualification copies, passport photo page, official English translations (from NAATI, the awarding institution, a Notary Public Office, or an official Government/accredited body), and a recognised English test (IELTS, PTE, TOEFL, CAE, or OET), with the option in the online portal to request a packaged Curtin English conditional offer if English minimums are not yet met.',
          action: 'Prepare certified documents and apply via curtin.edu.au/study/applying/international/applying-via-curtin/',
        },
      ]),
    ],
  },

  // ── 18. Middle East Peer — Alfaisal University (Riyadh, Saudi Arabia) ───────
  {
    id: 'alfaisal-university-undergraduate-admissions',
    collegeSlug: 'alfaisal-university',
    university: 'Alfaisal University',
    name: 'Freshman & Transfer Undergraduate Admissions (Six Colleges)',
    region: 'middle-east',
    officialUrl: alfaisalFaq,
    scope: 'English-medium MoE-accredited undergraduate admissions across Business, Engineering, Medicine, Clinical Pharmacy, Science, and Law & International Relations.',
    intake: 'Fall (March 1) / Spring (November 1)',
    reviewed: reviewedWave19a,
    rules: [
      ...from(alfaisalApply, [
        {
          id: 'alfaisal-freshman-vs-transfer',
          kind: 'confirm',
          title: 'Select Freshman or Transfer applicant track',
          detail: 'Alfaisal classifies applicants with no post-secondary college/university enrolment since high school graduation as Freshman candidates and those who have enrolled at another college or university since high school as Transfer candidates.',
          action: 'Check open intake status and applicant classification on admissions.alfaisal.edu/en/apply',
        },
      ]),
      ...from(alfaisalFaq, [
        {
          id: 'alfaisal-testing-docs-fee',
          kind: 'prepare',
          title: 'Prepare MoE-accredited transcripts, test codes & 600 SR fee',
          detail: 'Fall applications run from March 1 until the start of Fall Semester and Spring from November 1 until the start of Spring Semester. Alfaisal teaches in English, requires official documents submitted by mail or in person (home-schooled applicants are not accepted), uses College Board SAT code 5752 and ETS TOEFL code 2787, and charges a non-refundable 600 SR application fee with no fee waivers.',
          action: 'Review school-system criteria, test codes, and tuition FAQ on admissions.alfaisal.edu/en/sa-faqs',
        },
      ]),
    ],
  },

  // ── 19. Russia & CIS Peer — Saint Petersburg State University (SPbU) ────────
  {
    id: 'spbu-international-olympiad-and-contract',
    collegeSlug: 'saint-petersburg-state-university',
    university: 'Saint Petersburg State University',
    name: 'International Quota (Open International Olympiads) & Fee-Paying Admissions',
    region: 'russia',
    officialUrl: spbuProc,
    scope: '2 November 2026 – 5 February 2027 Open International Olympiads (Russian Government quota route) and digital Personal Account fee-paying documentation with certified Russian translations.',
    intake: '2027 Academic Cycle',
    reviewed: reviewedWave19a,
    rules: [
      ...from(spbuProc, [
        {
          id: 'spbu-olympiad-quota-window',
          kind: 'confirm',
          title: 'Apply via Open International Olympiads (2 Nov 2026 – 5 Feb 2027) or Contractual Track',
          detail: 'International quota candidates register on the Sodruzhestvo platform between 2 November 2026 and 5 February 2027, participate in up to three subject Olympiads, upload required documents online, and complete an online language evaluation (Russian or another relevant language) for recommendation to Russian Government quota places; 2027 fee-paying contractual schedules are posted separately.',
          action: 'Confirm current Olympiad and contractual timelines on english.spbu.ru/admissions-procedure',
        },
      ]),
      ...from(spbuDocs, [
        {
          id: 'spbu-russian-translations-portfolio',
          kind: 'prepare',
          title: 'Prepare certified Russian translations, credential recognition & portfolio',
          detail: 'All foreign-language documents must be accompanied by certified Russian translations under Russian law. Both Olympiad and fee-paying Personal Account applications require passport/ID copy, personal-data processing consent, education credentials and grade supplements (or interim school transcript where final certificate is pending under Olympiad clauses 2.3.4.1–2.3.4.3), foreign-education recognition where applicable (queries: recognition@spbu.ru, +7 812 363-66-33), and portfolio competition documents.',
          action: 'Verify full Olympiad and fee-paying document lists on english.spbu.ru/admissions-procedure/documents-required',
        },
      ]),
    ],
  },
];
