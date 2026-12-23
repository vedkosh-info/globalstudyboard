import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 40C — 6 Standalone Statutory & Professional Licensure Examinations (321 -> 327 exams)
 * across 6 distinct peer destinations (`usa`, `canada`, `uk-ireland`, `australia-nz`, `europe`, `india`),
 * maintaining exact 4-way parity (`327 === 327 === 327 === 327`) across `ENTRANCE_EXAMS`, `EXAM_VALIDITY`,
 * local-only `supabase/migrations/0006_test_scores.sql`, and built `test-score-tracker/catalogue.body`,
 * with `supabase/shared-identity/globalstudyboard_site_schema.sql` synced via `build-shared-schema.mjs`.
 *
 *   1. USA — NBCRNA National Certification Examination for Nurse Anesthetists (`nbcrna-nce-usa`)
 *   2. Canada — CBEPS Professional Land Surveying Academic Qualification & Exams (`cbeps-canada`)
 *   3. UK & Ireland — Chartered Accountants Ireland Qualification — CAP1, CAP2 & FAE (`cai-aca-ireland`)
 *   4. Australia & New Zealand — CICM Fellowship Examinations in Intensive Care Medicine (`fcicm-cicm-anz`)
 *   5. Europe — CIRSE European Board of Interventional Radiology Examination (`ebir-cirse-europe`)
 *   6. India — UPSC Civil Services Examination (`upsc-cse-india`)
 *
 * Every date, format, fee, threshold, jurisdiction disclosure, and URL was verified verbatim against
 * live HTTP 200 English-only Tier-1 sources (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) on 2026-12-18 in scratch/wave40c-consolidated-provenance.json.
 */
export const WAVE40C_STANDALONE_EXAMS: EntranceExam[] = [
  // ── 1. USA — NBCRNA National Certification Examination (NCE) ────────────────
  {
    id: 'nbcrna-nce-usa',
    slug: 'nbcrna-nce-usa',
    shortName: 'NBCRNA NCE',
    fullName:
      'National Board of Certification and Recertification for Nurse Anesthetists (NBCRNA) National Certification Examination (NCE)',
    region: 'usa',
    domain: 'medicine',
    conductingBody:
      'National Board of Certification and Recertification for Nurse Anesthetists (NBCRNA)',
    frequency:
      'Administered year-round by appointment at Pearson testing centres following NBCRNA portal application and eligibility confirmation; eligible graduates may take the NCE up to four times in the year following completion of an accredited Nurse Anesthesia Educational Program and must pass within two years of official program completion',
    mode: 'online',
    duration:
      'Maximum 3 hours for a variable-length computerized adaptive test (CAT) comprising 100 to 170 questions (including 30 random non-graded pretest questions)',
    totalMarks:
      'Computerized adaptive testing (CAT) measured against the NBCRNA passing standard; questions include standard four-option multiple-choice, Multiple Correct Response (MCR), calculations, drag-and-drop, hotspot, and graphics items',
    eligibility:
      'Candidates must complete a multi-year Nurse Anesthesia Educational Program accredited by the Council on Accreditation of Nurse Anesthesia Educational Programs (COA), maintain verifiable RN licensure, and have their program administrator submit the signed academic and clinical record within 30 days of program completion. Applicants must pass the NCE within two years of the official program completion date.',
    websiteUrl: 'https://www.nbcrna.com/students/nbcrna-certification',
    costUsd:
      '2026 Fee Schedule: NCE USD 1,310 (includes USD 160 MAC Check enrollment fee) / NCE Retake USD 1,150 / SEE USD 290; 2027 Fee Schedule: NCE USD 1,335 (includes USD 160 MAC Check enrollment fee) / NCE Retake USD 1,175 / SEE USD 295. Ongoing Maintaining Anesthesia Certification (MAC) Program: USD 445 every four years (USD 160 MAC Check + USD 285 renewal fee)',
    descriptionEn:
      'NBCRNA NCE is the United States National Certification Examination required to earn initial Certified Registered Nurse Anesthetist certification. Conducted by the National Board of Certification and Recertification for Nurse Anesthetists (NBCRNA) at Pearson testing centres, the NCE is a variable-length computerized adaptive test (CAT) of 100 to 170 questions (including 30 random non-graded pretest items) administered over a maximum of three hours. Question formats span multiple-choice, Multiple Correct Response (MCR), calculations, drag-and-drop, hotspot, and graphics; NBCRNA also recommends the Self-Evaluation Examination (SEE) beforehand. Candidates qualify upon completing a multi-year educational programme accredited by the Council on Accreditation of Nurse Anesthesia Educational Programs (with program administrators submitting academic and clinical records within 30 days of completion and RN status verified), may sit the NCE up to four times in the year following completion, and must pass within two years of the official program completion date. Published NBCRNA fee schedules list the initial NCE at USD 1,310 in 2026 and USD 1,335 in 2027 (both including the USD 160 MAC Check enrollment fee), NCE retakes at USD 1,150 (2026) and USD 1,175 (2027), and the SEE at USD 290 (2026) and USD 295 (2027). Following initial certification, CRNAs maintain continuous certification through quarterly longitudinal knowledge checks under the Maintaining Anesthesia Certification (MAC) Program (USD 445 every four years). This summary provides general educational guidance, not state board of nursing licensing advice — verify current eligibility, handbook rules, and state licensure requirements directly on nbcrna.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NBCRNA — Initial Certification & NCE/SEE Overview',
        url: 'https://www.nbcrna.com/students/nbcrna-certification',
      },
      {
        label: 'NBCRNA — NCE Resources (100–170 CAT Format, 3 Hours & Pearson Testing)',
        url: 'https://www.nbcrna.com/students/nce-resources',
      },
      {
        label: 'NBCRNA — NCE Handbook (Version 05.03, Revised Nov 2026 — 2-Year Window & MAC, PDF)',
        url: 'https://www.nbcrna.com/docs/default-source/publications-documentation/handbooks/nbcrna-hb-nce.pdf',
      },
      {
        label: 'NBCRNA — 2026 Fee Schedule (NCE USD 1,310 / Retake USD 1,150, PDF)',
        url: 'https://www.nbcrna.com/docs/default-source/about-us-files/2026-fee-schedule.pdf',
      },
      {
        label: 'NBCRNA — 2027 Fee Schedule (NCE USD 1,335 / Retake USD 1,175, PDF)',
        url: 'https://www.nbcrna.com/docs/default-source/about-us-files/feeschedule_2027.pdf',
      },
      {
        label: 'NBCRNA — Fee Schedule & MAC Program Overview (USD 445 / 4 Years)',
        url: 'https://www.nbcrna.com/certification-programs/fee-schedule',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 2. Canada — CBEPS Land Surveying Qualification & Examinations ───────────
  {
    id: 'cbeps-canada',
    slug: 'cbeps-canada',
    shortName: 'CBEPS',
    fullName:
      'Canadian Board of Examiners for Professional Surveyors (CBEPS) Certificate of Completion & National Syllabus',
    region: 'canada',
    domain: 'engineering',
    conductingBody:
      'Canadian Board of Examiners for Professional Surveyors (CBEPS)',
    frequency:
      'Candidate applications accepted year-round (allow 4 to 6 weeks for processing); under the 2023 National Syllabus, candidates qualify through accredited degree or CBEPS-recognized online, hybrid, or in-person courses (legacy pre-2023 March/October paper exams conclude with the final October 2026 session)',
    mode: 'both',
    duration:
      'Eight-section National Syllabus (S1–S8) completed via accredited geomatics/surveying degree or recognized courses; foreign-trained candidates undergo an assessor report (4 weeks) followed by a videoconference technical gap interview panel',
    totalMarks:
      'Completion of all eight 2023 National Syllabus sections (S1 Mathematics and Science; S2 Modeling and Analysis; S3 Geodesy; S4 Surveying; S5 Remote Sensing; S6 Geospatial Information Systems; S7 Law, Tenure, Boundaries, Cadastres and Planning; S8 Professional Practice) awards the CBEPS Certificate of Completion',
    eligibility:
      'Minimum entrance requirement: graduation from, or full-time enrolment in, a two-year or longer geomatics/surveying program at a recognized technical institute or an accredited university degree program (related bachelor’s degrees assessed case by case; provisional candidacy available with at least 5 years surveying employment, employer reference, and a Canadian land surveyor mentor). Foreign-trained candidates must submit an accredited Canadian credential evaluation, course descriptions, official transcripts sent directly from institutions, and English (CAEL 65, IELTS General 6.5, or CELPIP General 7) or French language proof unless exempt.',
    websiteUrl: 'https://cbeps-cceag.ca/role-of-cbeps/',
    costUsd:
      'Published domestic candidate application fees: CAD 250 for graduates/students of CBEPS-exempted Canadian programs (University of New Brunswick, University of Calgary, York University, Lethbridge College, Red River College, Centre of Geographic Sciences, BCIT, SAIT, NAIT, Saskatchewan Polytechnic, and College of the North Atlantic) or CAD 500 for non-exempted Canadian institutions; legacy pre-2023 individual exam fee CAD 200 per exam. Verify foreign-trained application fees on cbeps-cceag.ca',
    descriptionEn:
      'CBEPS certifies the academic qualifications required for professional land surveying across Canada’s participating provincial and federal associations. The Canadian Board of Examiners for Professional Surveyors (CBEPS) comprises ten member associations—nine provincial land surveying associations (British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, New Brunswick, Nova Scotia, Prince Edward Island, and Newfoundland) plus the Association of Canada Lands Surveyors; Québec’s Ordre des arpenteurs-géomètres du Québec is not a CBEPS member, though it participates in the Foreign Trained Land Surveyor (FTLS) assessment system. Under the 2023 National Syllabus replacing pre-2023 in-person paper-based examinations (whose final transition sitting is October 2026 at CAD 200 per exam), candidates earn the CBEPS Certificate of Completion either by graduating from a CBEPS-accredited surveying/geomatics engineering degree or by completing all eight syllabus sections (S1–S8: Mathematics and Science, Modeling and Analysis, Geodesy, Surveying, Remote Sensing, GIS, Law/Cadastres/Planning, and Professional Practice) via recognized in-person, hybrid, or online courses. Minimum admission requires graduation from or enrolment in a two-year geomatics program or university degree (or 5-year mentored provisional status); domestic application fees are CAD 250 for exempted programs and CAD 500 for non-exempted Canadian institutions. Foreign-trained land surveyors undergo a credential assessment, 4-week assessor report, videoconference technical gap interview, and English (CAEL 65, IELTS General 6.5, or CELPIP General 7) or French proof before applying to a provincial or federal association for articling and professional licensing exams. This summary provides general educational guidance, not Canadian provincial licensing or immigration advice — verify current course-exemption lists and FTLS fees directly on cbeps-cceag.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CBEPS — Role of CBEPS (10 Member Associations & Québec FTLS Distinction)',
        url: 'https://cbeps-cceag.ca/role-of-cbeps/',
      },
      {
        label: 'CBEPS — Current (2023) National Syllabus & October 2026 Transition',
        url: 'https://cbeps-cceag.ca/2023-syllabus/',
      },
      {
        label: 'CBEPS — Candidate Applications & Domestic Fees (CAD 250 / CAD 500)',
        url: 'https://cbeps-cceag.ca/candidate-applications/',
      },
      {
        label: 'CBEPS — Pre-2023 Transition Exams (Final October 2026 Sitting, CAD 200/Exam)',
        url: 'https://cbeps-cceag.ca/exams/',
      },
      {
        label: 'CBEPS — Foreign-Trained Land Surveyors (FTLS) Entry Point',
        url: 'https://cbeps-cceag.ca/ftls-foreign-trained-land-surveyors/',
      },
      {
        label: 'CBEPS — Candidate Handbook (2023 National Syllabus, July 2025 v.4 — S1–S8 & Language Scores, PDF)',
        url: 'https://cbeps-cceag.ca/wp-content/uploads/2025/07/Candidate-Handbook-2025-07.pdf',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 3. UK & Ireland — Chartered Accountants Ireland (CAP1, CAP2 & FAE) ──────
  {
    id: 'cai-aca-ireland',
    slug: 'cai-aca-ireland',
    shortName: 'CAI ACA',
    fullName:
      'Chartered Accountants Ireland (CAI) Qualification Examinations — CAP1, CAP2 & FAE',
    region: 'uk-ireland',
    domain: 'management',
    conductingBody: 'Chartered Accountants Ireland',
    frequency:
      'Multiple structured exam sittings per academic year across Classic and Modular intakes (2026–27 calendar: CAP1 Jan/May/Sep 2027, CAP2 Jan/Jun/Sep–Oct 2027, FAE AFR Interim Assessment Dec 2026, FAE Resit Jan 2027, and FAE Main 10 & 12 August 2027)',
    mode: 'online',
    duration:
      'Three progressive stages — CAP1 (four subjects plus Law ROI/NI e-assessment), CAP2 (four subjects), and FAE (core, AFR Interim Assessment, and elective such as Advanced Auditing & Assurance or Advanced Taxation NI/ROI) — delivered as e-assessments via ProctorU Guardian Browser',
    totalMarks:
      'Stage-by-stage pass progression across CAP1, CAP2, and FAE (including the FAE AFR Interim Assessment and chosen elective) combined with required practical training experience leads to Chartered Accountancy admission',
    eligibility:
      'Open to candidates via two qualification pathways—the Training Contract or the Flexible Route (where education and work experience need not run concurrently)—across two student groups: Republic of Ireland (ROI) and Northern Ireland (NI). Applicants create an account on charteredaccountants.ie, complete an eligibility and exemption assessment to determine starting level, and select Classic or Modular enrolment (modular candidates with 2+ outstanding subjects in a level enrol in 2 subjects).',
    websiteUrl: 'https://www.charteredaccountants.ie/Prospective-Students',
    costUsd:
      '2026–27 inclusive fees (covering full course, first exam attempt, CAP1 ebooks / CAP2 & FAE textbooks, notes, with no registration or student subscription fee): CAP1 all four subjects EUR 1,784 / GBP 1,232 (EUR 446 / GBP 308 per subject); CAP2 all four subjects EUR 3,376 / GBP 2,292 (EUR 1,688 / GBP 1,146 per 2 subjects); Law ROI/NI EUR 446 / GBP 308; FAE EUR 4,615 / GBP 3,137. Payable upfront or in three interest-free instalments for flexible students',
    descriptionEn:
      'CAI ACA (CAP1, CAP2, and FAE) is Chartered Accountants Ireland’s professional accountancy qualification for the Republic of Ireland and Northern Ireland. Candidates qualify through either a Training Contract or the Flexible Route—taking the same subjects, sitting the same e-assessment examinations (delivered via ProctorU Guardian Browser), and completing identical practical work experience (with flexible-route education and experience not required to run concurrently). Students select either the Republic of Ireland or Northern Ireland student group (determining jurisdiction-specific law and tax subjects) and enrol under Classic or Modular formats across three stages: CAP1 (four subjects plus Law ROI/NI), CAP2 (four subjects), and FAE (including the AFR Interim Assessment and electives such as Advanced Auditing and Assurance or Advanced Taxation NI/ROI). Published 2026–27 key dates schedule CAP1 exams in January, May, and September 2027, CAP2 exams in January, June, and September–October 2027, FAE resits on 7–8 January 2027, and FAE main exams on 10 and 12 August 2027. Inclusive 2026–27 fees cover full courses, first exam attempts, and study materials with no registration or student subscription fee: CAP1 EUR 1,784 / GBP 1,232 (EUR 446 / GBP 308 per subject), CAP2 EUR 3,376 / GBP 2,292, Law ROI/NI EUR 446 / GBP 308, and FAE EUR 4,615 / GBP 3,137 (or three interest-free instalments for flexible students; exemptions remove per-subject charges). This summary provides general educational guidance, not statutory audit or immigration advice — verify active exemptions, exam regulations, and timetables directly on charteredaccountants.ie.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Chartered Accountants Ireland — Becoming a Student (Training Contract & Flexible Route)',
        url: 'https://www.charteredaccountants.ie/Prospective-Students',
      },
      {
        label: 'Chartered Accountants Ireland — 2026–27 Fees & Payment Options (EUR & GBP)',
        url: 'https://www.charteredaccountants.ie/Prospective-Students/Apply-and-Join/Fees-payment-options',
      },
      {
        label: 'Chartered Accountants Ireland — Course Enrolment Information (Classic vs Modular & ROI/NI)',
        url: 'https://www.charteredaccountants.ie/Current-Student/Courses-Information/Enrolment-Requirements',
      },
      {
        label: 'Chartered Accountants Ireland — 2026–27 Key Dates (CAP1, CAP2 & FAE)',
        url: 'https://www.charteredaccountants.ie/Current-Student/Courses-Information/Key-Dates',
      },
      {
        label: 'Chartered Accountants Ireland — E-Assessment Information (ProctorU Guardian Browser)',
        url: 'https://www.charteredaccountants.ie/Current-Student/Exams/E-assessment-info',
      },
      {
        label: 'Chartered Accountants Ireland — FAE Elective Information (Auditing & Taxation NI/ROI)',
        url: 'https://www.charteredaccountants.ie/Current-Student/Courses-Information/fae-elective-information',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 4. Australia & New Zealand — CICM Fellowship Examinations (FCICM) ───────
  {
    id: 'fcicm-cicm-anz',
    slug: 'fcicm-cicm-anz',
    shortName: 'FCICM',
    fullName:
      'College of Intensive Care Medicine of Australia and New Zealand (CICM) Fellowship Examinations — First Part, Second Part & Paediatric Second Part',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'College of Intensive Care Medicine of Australia and New Zealand (CICM)',
    frequency:
      'First Part Examination and Second Part General Examination are each held twice yearly (2027 applications 6–20 Jan & 9–23 Jun 2027); Second Part Paediatric Examination is held once yearly (2027 applications 9–23 Jun, written 18 Aug, oral 11–12 Nov 2027 in Melbourne)',
    mode: 'offline',
    duration:
      'Two-stage written and oral clinical examinations across Australia and Aotearoa New Zealand: First Part (basic sciences written + Melbourne oral) and Second Part General or Paediatric (written across Australia/NZ + multi-day oral viva and clinical hot cases)',
    totalMarks:
      'Stage-gate specialist progression: passing the First Part Examination is required to advance from Phase 1 to Phase 2 of CICM training, and passing the Second Part (General or Paediatric) Examination is required to advance from Phase 2 to Phase 3 alongside workplace assessments, Observed Clinical Encounters (OCEs), Formal Projects, and focused cardiac ultrasound requirements',
    eligibility:
      'Candidates must be registered CICM trainees (or Specialist International Medical Graduates meeting equivalent requirements) with up-to-date College documentation (including current AVT and Trainee Action Plan for reattempts) and all College/trainee fees paid by the advertised closing date. Second Part General and Paediatric candidates must additionally have completed at least 12 months of Core Intensive Care (or Core Paediatric Intensive Care) Training and submitted four Observed Clinical Encounters (OCEs) rated at oversight or independent on the assessor entrustment scale.',
    websiteUrl:
      'https://www.cicm.org.au/Web/Training-and-Education/TrainingPages/General-and-Paediatric-ICT-Program-Pages/Assessments.aspx',
    costUsd:
      'CICM publishes annual trainee and examination fee schedules to registered trainees (all outstanding College fees must be cleared by the application closing date); withdrawing after the closing date incurs a 30% cancellation fee unless waived under approved Special Consideration. Confirm current AUD/NZD exam fees directly with CICM Exams Department on cicm.org.au',
    descriptionEn:
      'FCICM exams assess specialist intensive care medicine trainees for Fellowship of the College of Intensive Care Medicine of Australia and New Zealand. Conducted binationally across Australia and Aotearoa New Zealand by CICM, the examination suite comprises the First Part Examination (testing basic sciences applied to clinical intensive care to progress from Phase 1 to Phase 2) and the Second Part Examination—General or Paediatric—testing comprehensive clinical theory and practice (required to progress from Phase 2 to Phase 3 alongside Workplace Competency Assessments, Observed Clinical Encounters, Formal Projects, and 30 Focused Cardiac Ultrasound cases). Both the First Part and Second Part General Examinations run twice annually (2027 application windows: 6–20 January and 9–23 June 2027), with written sections held across cities of Australia and Aotearoa New Zealand (First Part 24 Feb & 28 Jul 2027; Second Part General 10 Mar & 18 Aug 2027) and in-person oral/hot-case sections in Melbourne or Brisbane (noting CICM relocated October/November 2027 Second Part and Paediatric Viva/Hot Case exams from Sydney to Melbourne due to 2027 Rugby World Cup venue logistics). The Second Part Paediatric Examination runs once annually (2027 written 18 August; Melbourne oral 11–12 November 2027). Second Part eligibility requires at least 12 months of Core Intensive Care (or Core Paediatric) Training, four OCEs rated at oversight or independent, current training documentation, and paid College fees by the closing date; post-closing withdrawal carries a 30% cancellation fee unless waived via Special Consideration. This summary provides general educational guidance, not AHPRA or Medical Council of New Zealand specialist-registration advice — verify current fees, syllabus guidelines, and venues directly on cicm.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CICM — General & Paediatric Intensive Care Training Assessments Overview',
        url: 'https://www.cicm.org.au/Web/Training-and-Education/TrainingPages/General-and-Paediatric-ICT-Program-Pages/Assessments.aspx',
      },
      {
        label: 'CICM — First Part Examination (2026–27 Dates, Eligibility & 30% Cancellation Rule)',
        url: 'https://www.cicm.org.au/Web/Training-and-Education/TrainingPages/General-and-Paediatric-ICT-Program-Pages/Assessments-and-Examinations/First-Part-Examination.aspx',
      },
      {
        label: 'CICM — Second Part Examination (2026–27 Dates, 12-Month Core/4 OCE Rules & 2027 Melbourne Venue)',
        url: 'https://www.cicm.org.au/Web/Training-and-Education/TrainingPages/General-and-Paediatric-ICT-Program-Pages/Assessments-and-Examinations/Second-Part-Examination.aspx',
      },
      {
        label: 'CICM — Second Part Paediatric Examination (2026–27 Annual Schedule & Eligibility)',
        url: 'https://www.cicm.org.au/Web/Training-and-Education/TrainingPages/General-and-Paediatric-ICT-Program-Pages/Assessments-and-Examinations/Second-Part-Paediatric-Examination.aspx',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 5. Europe — EBIR European Board of Interventional Radiology (CIRSE) ─────
  {
    id: 'ebir-cirse-europe',
    slug: 'ebir-cirse-europe',
    shortName: 'EBIR',
    fullName:
      'European Board of Interventional Radiology (EBIR) Examination — Cardiovascular and Interventional Radiological Society of Europe (CIRSE)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'Cardiovascular and Interventional Radiological Society of Europe (CIRSE)',
    frequency:
      'Two remote online-proctored sessions per year; published 2027 dates are 18 March 2027 (English/German/Portuguese; deadline 28 January 2027) and 28 October 2027 (English/Spanish/Italian; deadline 9 September 2027), plus 23 March 2028 (deadline 3 February 2028)',
    mode: 'online',
    duration:
      'Two fully digital remote online-proctored written parts: Clinical Case Scenario Examination (10 sequential cases of 4–6 selected-response questions each; no backtracking) and General Clinical Practice Examination (~50 standalone single-best-answer MCQs; free review)',
    totalMarks:
      'UEMS-CESMA-recognised supplemental subspecialty assessment based on the European Curriculum and Syllabus for Interventional Radiology; candidates are permitted up to four attempts in total and passing opens eligibility for EBIR-ES and EBIR-IO specialist certifications',
    eligibility:
      'Applicants must be actively practising, fully qualified radiologists who completed national radiology training and at least two years of interventional radiology training (at least one year post-radiology), performed at least 250 IR procedures as first operator (including 150 vascular diagnosis/intervention and/or vascular interventional oncology cases), earned at least 50 IR-related CME credits in the prior 6 years, hold Full or Corresponding membership of both CIRSE and ESR in the application/exam year(s), and obtain authorized-representative verification and competency sign-off.',
    websiteUrl: 'https://www.cirse.org/certification/ebir/',
    costUsd:
      'Published application fee for a remote, online-proctored EBIR examination session: EUR 900 (non-transferable across retake attempts; requires active CIRSE and ESR memberships). Confirm current fee and retake terms directly on cirse.org',
    descriptionEn:
      'EBIR is CIRSE’s UEMS-CESMA-recognised European Board of Interventional Radiology examination certifying clinical and technical expertise in IR. Administered twice annually as a fully remote online-proctored examination in five languages (English, German, Italian, Spanish, and Portuguese) by the Cardiovascular and Interventional Radiological Society of Europe (CIRSE, Vienna) with European Society of Radiology (ESR) endorsement and UEMS-CESMA recognition since March 2017, EBIR explicitly serves as a voluntary supplemental certification that does not replace national training or statutory medical licensing. The written digital exam has two components: a Clinical Case Scenario Examination (10 sequential clinical cases, each containing 4 to 6 single-best-answer, multiple-best-answer, or place-in-order items with no backtracking once answered) and a General Clinical Practice Examination (approximately 50 standalone single-best-answer MCQs allowing candidates to return to any question). Published upcoming sessions run 18 March 2027 (deadline 28 January 2027), 28 October 2027 (deadline 9 September 2027), and 23 March 2028 (deadline 3 February 2028) at a published session application fee of EUR 900. Entry requires completed national radiology training, two years of IR training (at least one year post-radiology), at least 250 first-operator IR procedures (150 vascular/vascular interventional oncology), 50 IR CME credits in the preceding 6 years, active CIRSE and ESR memberships, and authorized-representative sign-off; under CIRSE’s 2026 Terms and Conditions, candidates are permitted four attempts in total. This summary provides general educational guidance, not European national medical-licensing advice — verify current entry criteria, language sessions, and terms directly on cirse.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CIRSE — EBIR Examination Hub (Remote Format & Five Languages)',
        url: 'https://www.cirse.org/certification/ebir/',
      },
      {
        label: 'CIRSE — About the EBIR Exam (UEMS-CESMA Recognition & Non-Licence Disclosure)',
        url: 'https://www.cirse.org/certification/ebir/about-the-ebir/',
      },
      {
        label: 'CIRSE — Upcoming EBIR Exams, Entry Criteria & EUR 900 Fee (2027–28)',
        url: 'https://www.cirse.org/certification/ebir/entry-criteria/',
      },
      {
        label: 'CIRSE — How to Prepare (Clinical Case Scenario & General Clinical Practice Structure)',
        url: 'https://www.cirse.org/certification/ebir/how-to-prepare/',
      },
      {
        label: 'CIRSE — EBIR Certifications General Terms & Conditions (Jan 2026 — 4-Attempt Cap, PDF)',
        url: 'https://www.cirse.org/wp-content/uploads/2026/01/EBIR-Certifications-Terms-and-Conditions-01_2026.pdf',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 6. India — UPSC Civil Services Examination (CSE) ────────────────────────
  {
    id: 'upsc-cse-india',
    slug: 'upsc-cse-india',
    shortName: 'UPSC CSE',
    fullName:
      'Union Public Service Commission (UPSC) Civil Services Examination (CSE — Preliminary, Main & Personality Test)',
    region: null,
    domain: 'general',
    conductingBody: 'Union Public Service Commission (UPSC)',
    frequency:
      'Annual national recruitment cycle; 2026 Preliminary held 24 May 2026 and Main 21–23 & 29–30 August 2026 (~933 expected vacancies); per UPSC Annual Calendar 2027, CSE 2027 notification releases 13 January 2027 (closes 2 February 2027), Preliminary runs 23 May 2027, and 5-day Main begins 20 August 2027',
    mode: 'offline',
    duration:
      'Preliminary: two 2-hour compulsory Objective-Type MCQ papers on 1 day; Main Written: nine 3-hour conventional essay papers across 5 days (Forenoon 9:00 AM–12:00 Noon & Afternoon 2:30 PM–5:30 PM), followed by an in-person Interview/Personality Test',
    totalMarks:
      'Preliminary: 400 marks (2×200 MCQ, screening only; 33% qualifying mark in GS Paper-II; 1/3 negative marking); Main Final Merit Grand Total: 2,025 marks — 1,750 marks Written (Paper-I Essay 250 + GS Papers I–IV 4×250 + Optional Papers 1–2 2×250; plus qualifying 300-mark Indian Language Paper-A & 300-mark English Paper-B) + 275 marks Personality Test',
    eligibility:
      'Minimum educational qualification: a Graduate degree from a university incorporated by an Act of Central or State Legislature in India, an institution established by an Act of Parliament or deemed university under Section 3 of the UGC Act 1956, or an equivalent qualification (final-year candidates may apply). Age limits: 21 to 32 years as of 1 August of the exam year (upper age relaxable up to 5 years for SC/ST, 3 years for OBC, and as notified for PwBD/other categories). Attempts: 6 attempts for General/EWS, 9 for OBC, 9 for PwBD (GL/EWS/OBC), and unlimited for SC/ST.',
    websiteUrl: 'https://www.upsc.gov.in/examination-calendar/',
    costUsd:
      'Published 2026 examination fees (Notice No. 05/2026-CSE): INR 100 for Civil Services (Preliminary) and a further INR 200 for candidates admitted to Civil Services (Main); Female, SC, ST, and Persons with Benchmark Disability (PwBD) candidates are exempted from fee payment. Fees are non-refundable and cannot be held in reserve',
    descriptionEn:
      'UPSC CSE is India’s national Civil Services Examination conducted by the Union Public Service Commission across Preliminary, Main, and Interview stages. Governed by Examination Notice No. 05/2026-CSE (expecting approximately 933 vacancies in 2026, including 33 reserved for PwBD) and UPSC’s published 2026–2027 calendars, CSE opens online via upsconline.nic.in using the Universal Registration Number (URN) and Common Application Form. Stage 1 (Preliminary, 1 day, offline objective MCQs in Hindi and English) comprises two compulsory 2-hour papers of 200 marks each (400 marks total) with one-third negative marking; GS Paper-II requires a 33% qualifying mark, and roughly 12 to 13 times the vacancies advance to the Main stage solely for that year. Stage 2 (Main, 5 days offline conventional essay papers of 3 hours each) includes two qualifying 300-mark language papers (Paper-A Indian Language and Paper-B English) plus seven 250-mark merit papers (Essay, General Studies I–IV, and Optional Subject Papers 1–2 totalling 1,750 marks), followed by a 275-mark Interview/Personality Test for a 2,025-mark final merit grand total. Eligibility requires a recognised graduate degree and age 21 to 32 on 1 August (with statutory category relaxations and attempt limits: 6 General/EWS, 9 OBC, unlimited SC/ST); published fees are INR 100 (Preliminary) and INR 200 (Main), with Female, SC, ST, and PwBD candidates exempt. Per UPSC Annual Calendar 2027, CSE 2027 notifies on 13 January 2027 (closing 2 February 2027), with Preliminary on 23 May 2027 and Main commencing 20 August 2027. This summary provides general educational guidance, not official UPSC recruitment advice — verify current Gazetted rules, vacancies, and optional-subject syllabi directly on upsc.gov.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UPSC — Civil Services Examination 2026 Official Notice No. 05/2026-CSE (PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/05/Civil-Services-Preliminary-Examination-2026-Notice-E.pdf',
      },
      {
        label: 'UPSC — Civil Services (Main) Examination 2026 Time Table (9 Papers, 5 Days, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/07/TT-CSM-2026-Engl-100726.pdf',
      },
      {
        label: 'UPSC — Civil Services (Main) Examination 2026 Active Portal & Downloads',
        url: 'https://www.upsc.gov.in/active-examinations/civil-services-main-examination-2026/',
      },
      {
        label: 'UPSC — Examination Calendar Portal (Forthcoming 2027 CSE Dates)',
        url: 'https://www.upsc.gov.in/examination-calendar/',
      },
      {
        label: 'UPSC — Annual Calendar 2026 (CSE Prelim 24 May & Main 21 Aug 2026, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/03/Annual-Calendar-2026-E.pdf',
      },
      {
        label: 'UPSC — Annual Calendar 2027 (CSE Prelim 23 May & Main 20 Aug 2027, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf',
      },
    ],
    lastVerified: '2026-12-18',
  },
];
