import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 39C — 6 Standalone Statutory & Professional Licensure Examinations (315 -> 321 exams)
 * across 6 distinct peer destinations (`usa`, `canada`, `uk-ireland`, `australia-nz`, `europe`, `india`),
 * maintaining exact 4-way parity (`321 === 321 === 321 === 321`) across `ENTRANCE_EXAMS`, `EXAM_VALIDITY`,
 * local-only `supabase/migrations/0006_test_scores.sql`, and built `test-score-tracker/catalogue.body`,
 * with `supabase/shared-identity/globalstudyboard_site_schema.sql` synced via `build-shared-schema.mjs`.
 *
 *   1. USA — National Board for Respiratory Care Credentialing Examinations (`nbrc-respiratory-usa`)
 *   2. Canada — CFPC Examination of Added Competence in Emergency Medicine (`cfpc-em-canada`)
 *   3. UK & Ireland — Faculty of Public Health DFPH & MFPH Examinations (`fph-dfph-mfph-uk`)
 *   4. Australia & New Zealand — Fellowship of RANZCOG Examinations (`franzcog-ranzcog-anz`)
 *   5. Europe — ESRA European Diploma of Regional Anaesthesia (`esra-dra-europe`)
 *   6. India — UPSC Combined Medical Services Examination (`upsc-cms-india`)
 *
 * Every date, format, fee, threshold, jurisdiction disclosure, and URL was verified verbatim against
 * live HTTP 200 English-only Tier-1 sources (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) on 2026-12-18 in scratch/wave39c-consolidated-provenance.json.
 */
export const WAVE39C_STANDALONE_EXAMS: EntranceExam[] = [
  // ── 1. USA — NBRC Respiratory Therapy Credentialing Examinations ────────────
  {
    id: 'nbrc-respiratory-usa',
    slug: 'nbrc-respiratory-usa',
    shortName: 'NBRC',
    fullName:
      'National Board for Respiratory Care (NBRC) Respiratory Therapy Credentialing Examinations (CRT, RRT, TMC & CSE)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Board for Respiratory Care (NBRC)',
    frequency:
      'No application deadlines; administered year-round through PSI testing centres (eligibility records remain active for one year after application). The Therapist Multiple-Choice (TMC) outline runs through 31 December 2026, the Clinical Simulation Examination (CSE) outline through 31 December 2027, and the unified Respiratory Therapy (RT) Examination takes effect January 2027',
    mode: 'online',
    duration:
      'TMC Examination: 3 hours (160 multiple-choice items — 140 scored, 20 pretest); CSE Examination: 4 hours (22 clinical simulation problems — 20 scored, 2 pretest); unified RT Examination (effective January 2027): 4 hours (185 multiple-choice items — 160 scored, 25 pretest)',
    totalMarks:
      'Dual cut-score system: on TMC, achieving the low cut score earns the Certified Respiratory Therapist (CRT) credential, while achieving the high cut score earns both the CRT credential and eligibility for the Clinical Simulation Examination (CSE) (provided RRT eligibility requirements are met). On the unified RT Examination (effective January 2027), the low cut score awards CRT and the high cut score directly awards the Registered Respiratory Therapist (RRT) credential',
    eligibility:
      'Candidates must be at least 18 years of age and hold at least an associate degree from an entry-into-practice respiratory therapy education programme supported or accredited by the Commission on Accreditation for Respiratory Care (CoARC). Legacy CRT-to-Registry pathways (4-year CRT with 62 semester hours covering anatomy and physiology, chemistry, microbiology, and mathematics, or 2-year CRT with an accredited associate degree) are eliminated effective 31 December 2026: candidates who do not earn the RRT credential before 1 January 2027 must hold at least an associate degree from a CoARC-accredited entry-into-practice respiratory therapy programme to qualify for the Respiratory Therapy Examination.',
    websiteUrl: 'https://www.nbrc.org/rrt/',
    costUsd:
      'Published examination fees: TMC Examination USD 190 (new applicants) / USD 150 (repeat applicants); Clinical Simulation Examination (CSE) USD 200 (new and repeat applicants; AARC members are eligible for a one-time USD 40 discount on their first CSE attempt). Verify January 2027 RT Examination fees directly on nbrc.org',
    descriptionEn:
      'NBRC credentialing examinations (CRT, RRT, TMC, CSE, and the January 2027 RT Exam) certify respiratory therapists across the United States. The National Board for Respiratory Care (NBRC) is the NCCA-accredited credentialing body for respiratory care (all seven NBRC examinations are accredited by the National Commission for Certifying Agencies and reviewed every five years), administering exams through PSI with no fixed application deadlines. Under the Therapist Multiple-Choice (TMC) outline effective through 31 December 2026, candidates answer 160 multiple-choice items (140 scored, 20 pretest) in three hours (USD 190 new / USD 150 repeat); the low cut score awards the Certified Respiratory Therapist (CRT) credential, while the high cut score awards CRT plus eligibility for the four-hour, 22-problem Clinical Simulation Examination (CSE, USD 200 new or repeat, outline effective through 31 December 2027; one-time USD 40 first-attempt CSE discount for AARC members) toward the Registered Respiratory Therapist (RRT) credential. Beginning January 2027, the unified Respiratory Therapy (RT) Examination comprises 185 multiple-choice items (160 scored, 25 pretest) over four hours with a low cut score for CRT and a high cut score for RRT. NBRC eliminates its CRT-to-Registry admission policies effective 31 December 2026: candidates who do not earn RRT before 1 January 2027 must be at least 18 and hold at least an associate degree from a CoARC-accredited entry-into-practice respiratory therapy programme to qualify for the RT Examination. Eligibility records are retained for one year following application; allowing records to inactivate nullifies an incomplete TMC or CSE pass toward RRT. This summary provides general educational guidance, not U.S. state respiratory-care licensing advice — verify current outlines, 2027 RT fees, and state licensure rules directly on nbrc.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NBRC — Registered Respiratory Therapist (RRT), TMC, CSE, Jan 2027 RT Exam & Record Retention',
        url: 'https://www.nbrc.org/rrt/',
      },
      {
        label: 'NBRC — Certified Respiratory Therapist (CRT) Scoring & Admission Requirements',
        url: 'https://www.nbrc.org/crt/',
      },
      {
        label: 'NBRC — About NBRC, NCCA Five-Year Accreditation & PSI Delivery',
        url: 'https://www.nbrc.org/about/',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 2. Canada — CFPC Examination of Added Competence in Emergency Medicine ──
  {
    id: 'cfpc-em-canada',
    slug: 'cfpc-em-canada',
    shortName: 'CFPC EM',
    fullName:
      'College of Family Physicians of Canada (CFPC) Examination of Added Competence in Emergency Medicine — CCFP(EM)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'College of Family Physicians of Canada (CFPC)',
    frequency:
      'Annual national sitting in English or French; 2027 application window runs 15 April to 15 June 2027, with written SAMPs on 7–8 September 2027 and virtual Structured Orals on 15–16 September 2027',
    mode: 'online',
    duration:
      'Two components across two two-day sitting windows in 2027: Short-Answer Management Problems (SAMPs) on 7–8 September 2027 (in-person or virtual via Prometric) and Structured Orals (SOs) on 15–16 September 2027 (virtual via risr/)',
    totalMarks:
      'Two-component competency assessment: starting April 2026, SAMP cases transitioned from write-in items (up to 25% MCQ/short-menu in 2026) to 100% MCQs and short-menu questions in 2027, paired with virtual Structured Orals; passing confers the CCFP (EM) Certificate of Added Competence',
    eligibility:
      'Open to members of the College of Family Physicians of Canada (CFPC) holding Certification in the College of Family Physicians of Canada (CCFP) status in good standing who have either completed an approved residency training programme in emergency medicine or met the National Board practice-eligible criteria. Maintaining CCFP (EM) requires ongoing Active CFPC membership and maintained family medicine certification.',
    websiteUrl:
      'https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/examination-of-added-competence-in-emergency-medic',
    costUsd:
      '2027 published fees: CAD 6,514 (Residency-eligible candidates) and CAD 7,916 (Practice-eligible candidates); verify current CFPC fee schedules and provincial requirements on cfpc.ca',
    descriptionEn:
      'CFPC EM is Canada’s national Examination of Added Competence in Emergency Medicine leading to the CCFP (EM) designation for family physicians. Conducted by the College of Family Physicians of Canada (CFPC) in both English and French, the examination is open to CFPC members holding CCFP certification in good standing who completed an approved emergency medicine residency or satisfied National Board practice-eligible criteria. For the 2027 sitting, applications open from 15 April to 15 June 2027, with published fees of CAD 6,514 for residency-eligible candidates and CAD 7,916 for practice-eligible candidates. Written Short-Answer Management Problems (SAMPs) run on 7–8 September 2027 via Prometric (in-person or remotely proctored seats scheduled first-come, first-served about five weeks prior), transitioning to 100% multiple-choice and short-menu questions in 2027; Structured Orals run virtually via risr/ on 15–16 September 2027 (login credentials issued five days prior, with a recommended device system check at least five days prior). Maintaining the CCFP (EM) designation requires ongoing Active CFPC membership and maintained CCFP status. This summary provides general educational guidance, not Canadian provincial medical-licensing advice — verify current eligibility, accommodation policies, and fee schedules directly on cfpc.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CFPC — Examination of Added Competence in Emergency Medicine (2027 Dates, Fees & Format)',
        url: 'https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/examination-of-added-competence-in-emergency-medic',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 3. UK & Ireland — Faculty of Public Health DFPH & MFPH Examinations ─────
  {
    id: 'fph-dfph-mfph-uk',
    slug: 'fph-dfph-mfph-uk',
    shortName: 'FPH DFPH & MFPH',
    fullName:
      'Faculty of Public Health Diplomate (DFPH) and Final Membership (MFPH) Examinations',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Faculty of Public Health (FPH), United Kingdom',
    frequency:
      'Recurring scheduled sittings published on fph.org.uk; since March 2025, DFPH is delivered in-person at distributed test centres across the UK and one centre in Hong Kong via TestReach, while MFPH is delivered face-to-face',
    mode: 'both',
    duration:
      'Two sequential examinations: the Diplomate Examination (DFPH, formerly Part A) assessing the scientific basis of public health via TestReach at distributed test centres, followed by the face-to-face Final Membership Examination (MFPH, formerly Part B) practical "show how" assessment',
    totalMarks:
      'Two-stage professional accreditation: passing DFPH leads to election into Diplomate Membership, and passing MFPH confirms consultant-level readiness, leads to Full Membership of the Faculty of Public Health, and supports eligibility to apply for a Certificate of Completion of Training (CCT)',
    eligibility:
      'FPH welcomes applications from anyone holding a university degree; candidates do not need a medical qualification and do not need to be enrolled in a public health training course to apply. Verify stage-specific entry rules and examination regulations on fph.org.uk.',
    websiteUrl:
      'https://www.fph.org.uk/training-careers/the-diplomate-dfph-and-final-membership-examination-mfph/',
    costUsd:
      'Stage-specific GBP examination fees are published per sitting on fph.org.uk; verify current DFPH and MFPH fees and booking deadlines directly with the Faculty of Public Health',
    descriptionEn:
      'FPH DFPH & MFPH are the UK Faculty of Public Health’s two-stage Diplomate and Final Membership examinations for public health specialists. The Diplomate Examination (DFPH, formerly Part A) tests a candidate’s knowledge and understanding of the scientific basis of public health and leads to election into Diplomate Membership; with General Medical Council (GMC) regulatory approval, since March 2025 DFPH is delivered on the TestReach platform with in-person invigilation across a distributed network of UK test centres and one centre in Hong Kong. The Final Membership Examination (MFPH, formerly Part B) is a face-to-face "show how" assessment evaluating the practical application of public health knowledge, management of uncertainty, and readiness for consultant-level practice; passing confers Full Membership of the Faculty of Public Health and supports eligibility to apply for a Certificate of Completion of Training (CCT). FPH welcomes applications from any university degree holder without requiring a medical qualification or training-programme enrolment. This summary provides general educational guidance, not UK GMC or UKPHR specialist-registration advice — verify current sittings, fees, and regulations directly on fph.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Faculty of Public Health — The Diplomate (DFPH) and Final Membership Examination (MFPH)',
        url: 'https://www.fph.org.uk/training-careers/the-diplomate-dfph-and-final-membership-examination-mfph/',
      },
      {
        label: 'Faculty of Public Health — Events, Exams and Training Courses',
        url: 'https://www.fph.org.uk/events-courses-exams/',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 4. Australia & New Zealand — FRANZCOG Examinations (RANZCOG) ────────────
  {
    id: 'franzcog-ranzcog-anz',
    slug: 'franzcog-ranzcog-anz',
    shortName: 'FRANZCOG',
    fullName:
      'Fellowship of the Royal Australian and New Zealand College of Obstetricians and Gynaecologists (FRANZCOG) Examinations',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Royal Australian and New Zealand College of Obstetricians and Gynaecologists (RANZCOG)',
    frequency:
      'Scheduled across the 276-week (six-year) FRANZCOG specialist training programme across Australia and New Zealand (184 weeks Basic Training + 92 weeks Advanced Training)',
    mode: 'online',
    duration:
      'Computer-based written examinations delivered on RISR/Assess (formerly Practique) on desktop/laptop Chrome with 30-minute, 15-minute, and 5-minute timer alerts, alongside oral Fellowship examinations overseen by the RANZCOG Board of Examiners',
    totalMarks:
      'Part of RANZCOG’s summative progression framework (paired with three-monthly formative appraisals, six-monthly summative assessments, and logbook tracking in Acquire) leading to Elevation to Fellowship (FRANZCOG)',
    eligibility:
      'Candidates must be selected into the FRANZCOG Integrated Training Program (ITP) across accredited tertiary and rural hospitals in Australia or New Zealand (or pursue published International Medical Graduate specialist pathways) and meet training-time and Acquire assessment milestones.',
    websiteUrl: 'https://ranzcog.edu.au/training/examinations/',
    costUsd:
      'All selection, training, and examination fees are payable in Australian dollars (AUD, no Australian GST): FRANZCOG Written Examination AUD 2,917; Oral Examination AUD 5,576; Annual Training Fee AUD 5,756 (due 31 January); Fellowship Elevation Fee AUD 2,923; Selection Application AUD 991 & Selection Interview AUD 1,532 (post-Fellowship membership/CPD fees appear in AUD and NZD; verify current schedules on ranzcog.edu.au)',
    descriptionEn:
      'FRANZCOG examinations are the specialist obstetrics and gynaecology Fellowship assessments conducted across Australia and New Zealand by RANZCOG. Within the 276-week (six-year) FRANZCOG Training Program—comprising 184 weeks (four years) of Basic Training and 92 weeks (two years) of Advanced Training across accredited tertiary and rural Integrated Training Program (ITP) hospitals—trainees complete written and oral Fellowship examinations overseen by the RANZCOG Board of Examiners alongside three-monthly formative appraisals, six-monthly summative assessments, and procedural logbooks recorded on the Acquire platform. RANZCOG administers all written examinations on RISR/Assess (formerly Practique) for desktop or laptop Chrome browsers, featuring question flagging, timer alerts at 30, 15, and 5 minutes, an on-screen calculator and notepad, MCQ elimination tools, and a public demo environment. All RANZCOG selection, training, and examination fees are payable in AUD (no Australian GST), including AUD 2,917 for the FRANZCOG Written Examination, AUD 5,576 for the Oral Examination, AUD 5,756 for the Annual Training Fee (due 31 January), and AUD 2,923 for Fellowship Elevation (post-Fellowship subscriptions appear in AUD and NZD). Separate Certificate/Procedural and Subspecialty examinations and International Medical Graduate pathways also operate. This summary provides general educational guidance, not AHPRA or Medical Council of New Zealand specialist-registration advice — verify current dates, fees, and progression rules directly on ranzcog.edu.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RANZCOG — Examinations & RISR/Assess Platform',
        url: 'https://ranzcog.edu.au/training/examinations/',
      },
      {
        label: 'RANZCOG — Fellowship of RANZCOG (FRANZCOG) Training Program & AUD Fee Schedule',
        url: 'https://ranzcog.edu.au/training/franzcog/',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 5. Europe — ESRA European Diploma of Regional Anaesthesia (ESRA-DRA) ────
  {
    id: 'esra-dra-europe',
    slug: 'esra-dra-europe',
    shortName: 'ESRA-DRA',
    fullName: 'ESRA European Diploma of Regional Anaesthesia (ESRA-DRA)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'European Society of Regional Anaesthesia & Pain Therapy (ESRA)',
    frequency:
      'Scheduled Part I written sittings (next sitting Wednesday, 10 March 2027 online-only in English, plus onsite in Santiago, Chile in English or Spanish; applications 4 January 2027 09:00 CET to 10 February 2027) and Part II Section A (online/scheduled viva) and Section B (onsite practical at the ESRA Annual Congress or ESRA-approved events)',
    mode: 'both',
    duration:
      'Two-part diploma: Part I bring-your-own-computer written examination, plus Part II split into Section A (~30 minutes: two 15-minute oral viva questions) and Section B (~25 minutes: two 10–12 minute live-model ultrasound block demonstrations)',
    totalMarks:
      'No attempt limit on Part I and no time limit between Part I and Part II. Candidates may sit Part II Section A or Section B first, must pass each relevant section with at least 3 points and pass all four Part II questions to earn the diploma, and may retake only a failed section up to 3 times (failing the 3rd attempt requires repeating from Part I)',
    eligibility:
      'Part I requires medically qualified physicians with at least 2 years in an official anaesthesiology training programme, valid ESRA membership, and good command of English (no workshops required for Part I). Part II requires passing Part I, valid ESRA membership, written Head of Department / Programme Director confirmation of at least 150 neuraxial blocks and 150 peripheral nerve blocks (including 75 upper-limb and 75 lower-limb), attendance at at least one ESRA Annual Congress within 5 years prior to the exam, and at least 3 CME/CPD-accredited workshops within 5 years prior (1 cadaver, 2 ultrasound hands-on, at least 1 ESRA workshop; all 3 mandatory before Section B). ESRA-DRA is a European society diploma and does not replace national EU/EEA specialist registration.',
    websiteUrl: 'https://esraeurope.org/esra-dra-part-2/',
    costUsd:
      'Accepted candidates pay the sitting’s examination fee (plus full ESRA Annual Congress or corresponding congress registration where required) to finalise their application; verify current Part I and Part II fees directly on esraeurope.org',
    descriptionEn:
      'ESRA-DRA is the European Diploma of Regional Anaesthesia awarded by the European Society of Regional Anaesthesia & Pain Therapy (ESRA). The two-part European specialty diploma combines a Part I written examination (next sitting 10 March 2027 online-only in English and onsite in Santiago, Chile; applications open 4 January to 10 February 2027, bring-your-own-computer format) with a restructured Part II examination split into two sections that may be taken in either order. Part I requires medically qualified physicians with at least two years in an official anaesthesiology training programme and valid ESRA membership (no attempt limit; no workshops required beforehand). Part II Section A is an approximately 30-minute online or on-site viva (two 15-minute questions covering a clinical case and a regional-anaesthesia complication); Section B is an approximately 25-minute onsite practical exam at the ESRA Annual Congress or approved events testing live-model ultrasound block demonstrations (two 10–12 minute questions). Part II requires passing Part I, HoD/Programme Director confirmation of at least 150 neuraxial and 150 peripheral nerve blocks (75 upper-limb, 75 lower-limb), an ESRA Congress certificate within five years, and three CME/CPD workshops within five years (one cadaver, two ultrasound hands-on, at least one ESRA workshop; mandatory prior to Section B). Candidates may retake a failed Section A or B up to three times before repeating from Part I. This summary provides general educational guidance, not EU/EEA national medical-licensing advice — ESRA-DRA does not substitute for national specialist registration; verify active rules and fees on esraeurope.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ESRA — European Diploma of Regional Anaesthesia (ESRA-DRA) Part I (10 March 2027 Dates)',
        url: 'https://esraeurope.org/esra-dra-part-1/',
      },
      {
        label: 'ESRA — European Diploma of Regional Anaesthesia (ESRA-DRA) Part II (Section A & B Format)',
        url: 'https://esraeurope.org/esra-dra-part-2/',
      },
      {
        label: 'ESRA — ESRA-DRA Application Requirements (May 2025 PDF: Training, Blocks & 3-Retake Limit)',
        url: 'https://esraeurope.org/wp-content/uploads/2025/05/ESRA-DRA-application-requirements-05_2025.pdf',
      },
      {
        label: 'ESRA — ESRA-DRA Frequently Asked Questions (January 2025 PDF: 5-Year Workshop & Congress Rules)',
        url: 'https://esraeurope.org/wp-content/uploads/2025/01/ESRA-DRA-Frequently-Asked-QuestionsV9_01_2025.pdf',
      },
    ],
    lastVerified: '2026-12-18',
  },

  // ── 6. India — UPSC Combined Medical Services (CMS) Examination ─────────────
  {
    id: 'upsc-cms-india',
    slug: 'upsc-cms-india',
    shortName: 'UPSC CMS',
    fullName: 'UPSC Combined Medical Services (CMS) Examination',
    region: null,
    domain: 'medicine',
    conductingBody: 'Union Public Service Commission (UPSC), Government of India',
    frequency:
      'Annual national recruitment examination; per Row 16 of the official UPSC 2027 Examination Calendar, CMS 2027 notification is scheduled for 3 March 2027, application close 23 March 2027, and written examination on Sunday, 18 July 2027 (1 day) (CMS 2026 Notice No. 9/2026-CMS ran 11–31 March 2026 for the 2 August 2026 exam)',
    mode: 'offline',
    duration:
      'Part-I Written Examination (1 day, pen-and-paper objective Answer Sheet marked with black ball pen): Paper I (2 hours, 120 questions) and Paper II (2 hours, 120 questions); followed by Part-II Personality Test for written-exam qualifiers',
    totalMarks:
      '600 marks total: Part-I Written Examination 500 marks (Paper I General Medicine 96 Qs & Paediatrics 24 Qs = 250 marks; Paper II Surgery 40 Qs, Gynaecology & Obstetrics 40 Qs, Preventive & Social Medicine 40 Qs = 250 marks; one-third negative marking for wrong answers) + Part-II Personality Test 100 marks',
    eligibility:
      'Per Notice No. 9/2026-CMS, candidates must have passed the written and practical parts of the final M.B.B.S. examination (final-year appearing candidates may sit provisionally; candidates who have yet to complete compulsory rotating internship are eligible to sit but are appointed only after completing internship). Upper age limit is under 32 years as on 1 August of the exam year (up to 35 years for Medical Officers Grade in CHS GDMO Sub-cadre), with statutory category age relaxations (up to 5 years SC/ST, 3 years OBC) and prescribed physical/medical standards.',
    websiteUrl: 'https://www.upsc.gov.in/active-examinations/combined-medical-services-examination-2026/',
    costUsd:
      'INR 200 application fee via Net Banking, Visa/Master/RuPay card, or UPI (Female, SC, ST, and PwBD candidates are exempted); per Notice No. 9/2026-CMS, fees once paid are non-refundable and cannot be held in reserve for any other examination',
    descriptionEn:
      'UPSC CMS is India’s annual Combined Medical Services Examination conducted by UPSC for Central Health, Railways, NDMC, and MCD medical officer posts. Established under Article 315 of the Constitution of India, UPSC conducts CMS under a two-part scheme published in Examination Notice No. 9/2026-CMS (recruiting across CHS GDMO Sub-cadre, Railways Assistant Divisional Medical Officer, NDMC GDMO, and MCD GDMO Grade-II — 1,358 tentative vacancies in 2026). Part-I is a one-day offline written examination (Answer Sheet marked with black ball pen) carrying 500 marks across two 2-hour, 120-question objective papers with one-third negative marking: Paper I covers General Medicine (96 questions) and Paediatrics (24 questions) for 250 marks, and Paper II covers Surgery (40), Gynaecology & Obstetrics (40), and Preventive & Social Medicine (40) for 250 marks; qualifiers advance to the 100-mark Part-II Personality Test. Candidates must have passed final M.B.B.S. written and practical exams (appearing candidates are provisionally eligible; compulsory rotating internship must finish prior to appointment) and meet age limits (under 32 years, or 35 for CHS GDMO, with SC/ST/OBC relaxations) and physical/medical standards. Application fee is INR 200 (Female/SC/ST/PwBD exempt), non-refundable and non-transferable. Under Row 16 of the official UPSC 2027 Calendar, CMS 2027 notification is scheduled for 3 March 2027, closing 23 March 2027, for the 18 July 2027 exam (dates liable to alteration). This summary provides general educational guidance, not Government of India recruitment or legal advice — verify the active CMS Examination Notice and rules directly on upsc.gov.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UPSC — Combined Medical Services Examination 2026 Official Notice No. 9/2026-CMS (PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/05/Combined-Medical-Services-Examination-2026-Notice-E.pdf',
      },
      {
        label: 'UPSC — Combined Medical Services Examination 2026 Active Portal',
        url: 'https://www.upsc.gov.in/active-examinations/combined-medical-services-examination-2026/',
      },
      {
        label: 'UPSC — Programme of Examinations 2027 Calendar PDF (Row 16: CMS 2027 Dates)',
        url: 'https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf',
      },
      {
        label: 'UPSC — Official Examination Calendar Portal',
        url: 'https://www.upsc.gov.in/examination-calendar/',
      },
      {
        label: 'UPSC — Active Examinations Portal',
        url: 'https://www.upsc.gov.in/active-examinations/',
      },
    ],
    lastVerified: '2026-12-18',
  },
];
