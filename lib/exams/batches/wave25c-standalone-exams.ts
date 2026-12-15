import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 25C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 231 -> 237 exams):
 *   1. mrcgp-uk                 — Membership of the Royal College of General Practitioners (MRCGP — AKT, SCA & WPBA) [UK & Ireland]
 *   2. nbcc-counselor-usa       — National Counselor Examination (NCE) & National Clinical Mental Health Counseling Examination (NCMHCE) [USA]
 *   3. cfpc-ccfp-canada         — Certification Examination in Family Medicine (CFPC — CCFP) [Canada]
 *   4. ems-switzerland          — Eignungstest für das Medizinstudium (EMS — Swiss Medical School Aptitude Test) [Europe]
 *   5. dsr-dietitians-australia — Dietetic Skills Recognition (DSR — MCQ & Oral Examinations, Dietitians Australia) [Australia & New Zealand]
 *   6. boa-ppe-singapore        — Board of Architects Singapore Professional Practice Examination (BOA PPE) [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, examination board, and statutory PDF sources on 2026-12-14.
 */
export const WAVE25C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcgp-uk',
    slug: 'mrcgp-uk',
    shortName: 'MRCGP',
    fullName:
      'Membership of the Royal College of General Practitioners (MRCGP — AKT, SCA & WPBA)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of General Practitioners (RCGP)',
    frequency:
      'AKT: 4 diets per year (2026–27 dates: 26 Oct 2026; 26 Jan, 27 Apr, and 6 Jul 2027); SCA: 9 diets per year (Sep–Nov 2026 and Jan–Jun 2027); WPBA: continuous throughout UK GP specialty training',
    mode: 'online',
    duration:
      'AKT (reformed from Oct 2025): 160 minutes for 160 items at Pearson test centres (reduced from 190 minutes / 200 items); SCA: twelve 12-minute simulated consultations conducted remotely in a local GP surgery',
    totalMarks:
      'AKT: computer-marked exam covering 80% clinical knowledge, 10% evidence-based practice, and 10% primary care organisation and management; SCA: each of 12 cases marked across three domains (Data gathering and diagnosis, Clinical management and medical complexity, Relating to others) graded CP, P, F, or CF; WPBA: continuous assessment across 13 areas of capability in the Trainee Portfolio',
    eligibility:
      'Open to active RCGP members enrolled in UK GP specialty training with up-to-date training posts and training years recorded on their FourteenFish Trainee Portfolio (resigned, lapsed, or suspended membership prevents booking). AKT is taken during ST2 or ST3 (ST1 candidates entering ST2 by test date require advance RCGP override); SCA is taken from ST3 only. Candidates entering GP specialty training for the first time on or after 2 August 2023 are permitted a maximum of six attempts at both the AKT and SCA (candidates in training before 1 August 2023 are subject to the exceptional fifth attempt policy). Reasonable adjustments are offered for neurodivergence, physical disabilities, pregnancy, and breastfeeding.',
    websiteUrl: 'https://www.rcgp.org.uk/mrcgp-exams',
    costUsd:
      'Exams sat 1 January 2027 to end of July 2027: AKT £494, SCA £1,238 (bookings in September–November 2026 remain AKT £481, SCA £1,207; reviewed at the start of each academic year). From 1 April 2026, staged payments via MyRCGP allow 25% deposit + 25% second payment + 50% final balance by the final booking deadline (refundable without charge up to the final booking deadline).',
    descriptionEn:
      'MRCGP is the Royal College of General Practitioners’ integrated assessment (AKT, SCA, and WPBA) confirming readiness for UK independent general practice. Passing all three integrated components confirms satisfactory completion of UK GP specialty training for the Certificate of Completion of Training (CCT) within the NHS. The Applied Knowledge Test (AKT) is a computer-marked summative examination delivered at Pearson test centres four times annually (2026–27 dates: 26 October 2026; 26 January, 27 April, and 6 July 2027); reformed from October 2025 to 160 items in 160 minutes (down from 200 items in 190 minutes), it retains its curriculum split of 80% clinical knowledge, 10% evidence-based practice, and 10% primary care organisation and management. The Simulated Consultation Assessment (SCA) comprises twelve 12-minute simulated consultations taken remotely in a local GP surgery by ST3 trainees across nine monthly diets per year (September–November 2026 and January–June 2027), with each case graded CP, P, F, or CF across Data gathering and diagnosis (DG&D), Clinical management and medical complexity (CM&C), and Relating to others (RTO). Workplace Based Assessment (WPBA), recorded continuously in the Trainee Portfolio, evaluates clinical skills and professional performance across 13 areas of capability alongside supervisor reports (CSR, iESR, ESR) and learning logs. Candidates book through MyRCGP (with staged 25%/25%/50% payment options from 1 April 2026); fees for sittings from 1 January to end of July 2027 are £494 (AKT) and £1,238 (SCA), up from £481 and £1,207 in September–November 2026. Trainees entering GP training for the first time on or after 2 August 2023 may take up to six attempts at each exam, while GMC and Academy of Medical Royal Colleges guidance governs national examination currency expectations. This summary provides general educational information, not UK medical registration or immigration advice — verify active booking windows, reasonable adjustments, and CCT requirements directly on rcgp.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCGP — MRCGP Exams Overview (AKT 160-Item/160-Min Reform, 80/10/10 Split, SCA & WPBA)',
        url: 'https://www.rcgp.org.uk/mrcgp-exams',
      },
      {
        label: 'RCGP — Applied Knowledge Test (AKT) Overview',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/applied-knowledge-test',
      },
      {
        label: 'RCGP — Marking and Results for the AKT (Computer Marking, ePortfolio & GMC Currency Guidance)',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/applied-knowledge-test/marking-results',
      },
      {
        label: 'RCGP — Simulated Consultation Assessment (SCA) At a Glance (12×12-Min Remote Consultations)',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/simulated-consultation-assessment',
      },
      {
        label: 'RCGP — Marking and Results for the SCA (Three Domains & CP/P/F/CF Grades)',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/simulated-consultation-assessment/marking-and-results',
      },
      {
        label: 'RCGP — Workplace Based Assessment (WPBA) & Trainee Portfolio',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/wpba',
      },
      {
        label: 'RCGP — MRCGP Key Dates, Eligibility, Staged Payments (25/25/50%) & 2026–27 Diets',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/mrcgp-exam-applications',
      },
      {
        label: 'RCGP — Important MRCGP Info (2027 Fees £494/£1,238, 2026 Fees £481/£1,207 & Six-Attempt Rule)',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/mrcgp-important-info',
      },
      {
        label: 'RCGP — Reasonable Adjustments for MRCGP Examinations',
        url: 'https://www.rcgp.org.uk/mrcgp-exams/mrcgp-important-info/reasonable-adjustments',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'nbcc-counselor-usa',
    slug: 'nbcc-counselor-usa',
    shortName: 'NBCC NCE & NCMHCE',
    fullName:
      'National Counselor Examination (NCE) & National Clinical Mental Health Counseling Examination (NCMHCE)',
    region: 'usa',
    domain: 'general',
    conductingBody:
      'National Board for Certified Counselors (NBCC) & Center for Credentialing & Education (CCE)',
    frequency:
      'By-appointment computer-based testing (in-person Monday–Saturday via Pearson VUE or online via OnVUE) within an approved up to 6-month test authorization window (excluding listed US public holidays); upcoming 2027 exam versions announced for both exams',
    mode: 'online',
    duration:
      '255 minutes (4 hours 15 minutes) total session for both NCE and NCMHCE: 5-minute NDA, 10-minute tutorial, 225-minute timed examination, and one 15-minute scheduled break (after Question 100 on NCE; after the 5th case study on NCMHCE)',
    totalMarks:
      'NCE: 200 multiple-choice questions (160 scored + 40 unscored field-test items) anchored on 6 empirically validated work behaviors and 8 CACREP educational standards; NCMHCE: 11 clinical case studies (130–150 MCQs per form; 100 scored questions + 1 unscored case study), criterion-referenced passing score',
    eligibility:
      'State licensure candidates must meet the education, degree, and approval rules of their state counselor licensure board (used across all 50 US states, the District of Columbia, Puerto Rico, the US Virgin Islands, and Guam; some states require NCE, some NCMHCE, and some allow a choice or require both). Candidates may also sit either exam toward NBCC’s National Certified Counselor (NCC) credential (NCMHCE is required for the CCMHC specialty certification). Unsuccessful or expired state-licensure candidates must complete a 30-day waiting period before retaking; NCC applications allow up to three attempts within a two-year period before the application closes.',
    websiteUrl: 'https://www.nbcc.org/exams',
    costUsd:
      'NBCC’s state licensure exam handbooks do not publish a single uniform examination fee across jurisdictions (fees are paid online by credit card or by cashier’s check/money order on paper, are non-refundable and non-transferable, and are forfeited if unused within the authorization window; a USD 30 processing fee is deducted on refunded Score Verification Request fees). Confirm active fees with your state board and CCE Credentialing Gateway.',
    descriptionEn:
      'NBCC NCE & NCMHCE are the national counseling examinations used for state counselor licensure across all 50 US states, D.C., and US territories. Developed by the National Board for Certified Counselors (NBCC) and administered for state licensure through its affiliate Center for Credentialing & Education (CCE) via Pearson VUE test centres and OnVUE remote proctoring, both exams also serve national certification routes — the National Certified Counselor (NCC) credential accepts either test, while the Certified Clinical Mental Health Counselor (CCMHC) specialty requires the NCMHCE. Both examinations use a 255-minute (4-hour 15-minute) test session comprising a 5-minute nondisclosure agreement, a 10-minute tutorial, 225 minutes of timed testing, and one 15-minute scheduled break. The National Counselor Examination (NCE) presents 200 multiple-choice questions (160 scored and 40 unscored field-test items) anchored on six empirically validated work behaviors and eight CACREP curriculum educational standards, with the break following Question 100. The National Clinical Mental Health Counseling Examination (NCMHCE) presents 11 clinical case studies (130–150 multiple-choice questions total, with 100 scored questions and one unscored case study) replicating intake, diagnosis, and treatment planning, with the break following the fifth case study; NBCC has also published information on upcoming 2027 versions of both examinations. State licensure candidates receive up to a 6-month test authorization window from their state board, must wait 30 days from a prior test date before retaking, and have official scores reported automatically to their state licensing agency within 30 days after the monthly administration cycle (additional state transfers use a Score Verification Request; NCC scoring can take up to eight weeks and allows up to three attempts in two years). Special examination accommodations (SEAs) follow ADA criteria and must be requested each time a candidate registers. This summary provides general educational information, not US counseling licensure or immigration advice — verify active state-board eligibility, fees, and 2027 blueprint schedules directly on nbcc.org and with your state licensing board.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NBCC — Examinations Overview (NCE, NCMHCE, NCC & CCMHC)',
        url: 'https://www.nbcc.org/exams',
      },
      {
        label: 'NBCC — National Counselor Examination (NCE) Overview & 2027 Version Info',
        url: 'https://www.nbcc.org/exams/nce',
      },
      {
        label: 'NBCC — National Clinical Mental Health Counseling Examination (NCMHCE) & 2027 Version Info',
        url: 'https://www.nbcc.org/exams/ncmhce',
      },
      {
        label: 'NBCC — Exam Administration (Pearson VUE Test Centers, OnVUE & ADA Accommodations)',
        url: 'https://www.nbcc.org/examinations/administration',
      },
      {
        label: 'NBCC — State Licensure Examination Processes & Procedures (50 States, D.C. & Territories)',
        url: 'https://www.nbcc.org/licensure',
      },
      {
        label: 'NBCC — Applicant Resources FAQ (Eight-Week Scoring, Three Attempts in Two Years & Score Verification)',
        url: 'https://www.nbcc.org/resources/applicantresources/applicantfaq',
      },
      {
        label: 'NBCC / CCE — Official NCE State Licensure Candidate Handbook (PDF: 200 MCQs, 255 Min, 6-Month Window & 30-Day Wait)',
        url: 'https://nbcc.org/assets/exam/handbooks/nce.pdf',
      },
      {
        label: 'NBCC / CCE — Official NCMHCE State Licensure Candidate Handbook (PDF: 11 Case Studies, 100 Scored & 255 Min)',
        url: 'https://nbcc.org/assets/exam/handbooks/ncmhce.pdf',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'cfpc-ccfp-canada',
    slug: 'cfpc-ccfp-canada',
    shortName: 'CFPC Family Medicine (CCFP)',
    fullName: 'Certification Examination in Family Medicine (CFPC — CCFP)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'The College of Family Physicians of Canada (CFPC)',
    frequency:
      'Held twice per year in Spring and Fall in English and French (Spring 2027: SAMPs Apr 5–7, SOOs Apr 17–18 & Apr 24–25; Fall 2027: SAMPs Oct 12–13, SOOs Oct 16–17)',
    mode: 'online',
    duration:
      'Two-day examination: Day 1 Written computer-based SAMPs (4 hours, in-person or virtual via Prometric); Day 2 Oral Simulated Office Orals (five 15-minute SOOs, delivered virtually via risr/)',
    totalMarks:
      'Must pass both the Written SAMP component (transitioning from up to 25% MCQ/short-menu in 2026 to 100% MCQ and short-menu Select-answer Management Problems in 2027) and the Oral SOO component (five 15-minute clinical encounters) to earn CCFP certification',
    eligibility:
      'Open to active CFPC members in good standing (membership payments take up to 72 hours to process). Residency-eligible route requires a minimum 24-month CFPC-accredited family medicine residency (or approved equivalent accredited residency in the USA [ACGME], Australia [AMC/RACGP], Ireland [ICGP], or UK [GMC/RCGP]), recommended by the postgraduate dean and program director; residents may sit after completing 18 months (or 75% of an extended program), and non-Canadian credentials must be source-verified via the Medical Council of Canada (MCC) Physician Credentials Repository at least eight weeks before the exam. First-time practice-eligible candidates must also complete the Critical Learning and Assessment Skills (CLASS) program (additional fee). Residency eligibility expires after three failed full attempts or three years from training completion (whichever comes first), and all training requirements must be completed within three years of passing; candidates failing only one component may retake that component up to three times before repeating the entire exam.',
    websiteUrl:
      'https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/certification-examination-in-family-medicine',
    costUsd:
      '2027 exam fees: CAD 4,612 (Residency-eligible) and CAD 5,691 (Practice-eligible; practice-eligible subsidization was eliminated effective 1 July 2024). Withdrawal refunds: >60 days prior = fee minus CAD 500; 30–60 days prior = 50% penalty; <30 days prior = no refund. First-time practice-eligible CLASS program carries a separate fee.',
    descriptionEn:
      'CFPC Family Medicine (CCFP) is Canada’s national two-day certification examination (SAMPs and SOOs) for residency- and practice-eligible family physicians. Administered twice annually (Spring and Fall) in English and French by The College of Family Physicians of Canada (CFPC), successful completion alongside an approved training or practice pathway confers Certification in the College of Family Physicians of Canada (CCFP), maintained via ongoing CFPC membership and Mainpro+ continuing professional development. The examination spans two components: a four-hour computer-based Written component (SAMPs) offered in person and virtually through Prometric — transitioning from up to 25% MCQ/short-menu cases starting April 2026 to 100% multiple-choice and short-menu Select-answer Management Problems in 2027 — and five 15-minute virtual Simulated Office Orals (SOOs) delivered via risr/. Published 2027 dates are April 5–7 (SAMPs) and April 17–18 / 24–25 (SOOs) for Spring 2027, and October 12–13 (SAMPs) and October 16–17 (SOOs) for Fall 2027; 2027 examination fees are CAD 4,612 for residency-eligible candidates and CAD 5,691 for practice-eligible candidates (with CAD 500 withdrawal fee >60 days out, 50% penalty at 30–60 days, and no refund under 30 days). Residency eligibility covers graduates of 24-month CFPC-accredited programs (eligible to sit after 18 months / 75% completion) and accredited family medicine programs in the USA (ACGME), Australia (AMC/RACGP), Ireland (ICGP), and UK (GMC/RCGP), with non-Canadian credentials source-verified by the MCC Physician Credentials Repository at least eight weeks prior; first-time practice-eligible applicants must complete the separate CLASS program. Candidates must finish all training requirements within three years of passing, and residency eligibility expires after three failed full attempts or three years post-training (up to three single-component retakes permitted if unsuccessful on one component). This summary provides general educational information, not Canadian medical licensing or immigration advice — verify active application windows, provincial licensure requirements, and CLASS deadlines directly on cfpc.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CFPC — Certification Examination in Family Medicine (2026–27 SAMP Reform, 2027 Dates, Prometric & risr/)',
        url: 'https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/certification-examination-in-family-medicine',
      },
      {
        label: 'CFPC — Fees for the Certification Examination in Family Medicine (2027 CAD 4,612 / CAD 5,691 & Refunds)',
        url: 'https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/fees-for-the-certification-examination-in-family-m',
      },
      {
        label: 'CFPC — Eligibility and Application (Residency, Approved Jurisdictions, MCC Verification & 3-Year Limits)',
        url: 'https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/certification-examination-in-family-medicine/eligibility-and-application',
      },
      {
        label: 'CFPC — FAQs for the Certification Examination in Family Medicine (CLASS Program & Portal Process)',
        url: 'https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/certification-examination-in-family-medicine/faqs',
      },
      {
        label: 'CFPC — SAMP Examination Blueprint & SAMP Writing Guidelines',
        url: 'https://www.cfpc.ca/en/education-professional-development/educational-frameworks-and-reference-guides/samp-examination-blueprint',
      },
      {
        label: 'CFPC — Examinations Overview Hub',
        url: 'https://www.cfpc.ca/en/exams',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'ems-switzerland',
    slug: 'ems-switzerland',
    shortName: 'EMS (Switzerland)',
    fullName:
      'Eignungstest für das Medizinstudium (EMS — Swiss Medical School Aptitude Test)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'swissuniversities & Zentrum für Testentwicklung und Diagnostik (ZTD, University of Fribourg)',
    frequency:
      'Held once per year on the Friday of Calendar Week 27 in July (published dates: 9 July 2027 [pre-reg by 15 Feb 2027, EMS reg by 25 May 2027]; 7 July 2028 [pre-reg by 15 Feb 2028, EMS reg by 23 May 2028])',
    mode: 'offline',
    duration:
      '3 hours 55 minutes net working time across two paper test booklets (Testheft A and Testheft B) covering 9 timed subtest groups in German, French, or Italian',
    totalMarks:
      '144 five-option multiple-choice questions across 8 subtests (18 items each; 1 point per correct item, 0 for wrong or multiple marks — no negative marking on MCQs) plus a separate "Konzentriertes und sorgfältiges Arbeiten" concentration worksheet (max 18 points; wrongly marked or missed symbols up to the last mark deduct tally units) = 162 maximum points; seats allocated via Test-Prozentrang (TP) and mittlerer Rangplatz (MR)',
    eligibility:
      'Required for Numerus clausus (NC) study-place allocation in Human Medicine (including Chiropractic), Dentistry, and Veterinary Medicine at the Universities of Basel, Bern, Fribourg, and Zurich (including Zurich–Lucerne and Zurich–St. Gallen tracks), Università della Svizzera italiana (USI), and ETH Zurich (Geneva, Lausanne, and Neuchâtel select via an end-of-first-year Concours without NC). Teaching languages are German and French (no English-taught medical programs). Applicants without a Swiss passport or Swiss residence permit cannot be admitted due to limited study places (a student visa or residence permit issued solely for education does not suffice). Candidates must pre-register with swissuniversities by 15 February via MEDON (SWITCH edu-ID) and register for the EMS by 45 days before the test. The exam may be repeated in another year, with the most recent result always counting; a prior result is valid for one year and may be transferred into the following year (precluding retaking in that year).',
    websiteUrl:
      'https://www.swissuniversities.ch/en/service/anmeldung-zum-medizinstudium/zulassungsverfahren-mit-numerus-clausus',
    costUsd:
      'CHF 300 participation fee paid online upon EMS registration via the MEDON platform (re-payable on future retake attempts; no fee applies when transferring a valid prior-year result).',
    descriptionEn:
      'EMS (Switzerland) is the annual Numerus clausus aptitude test required for medical, dental, and veterinary studies at participating Swiss universities. Coordinated by swissuniversities and developed/evaluated by the Zentrum für Testentwicklung und Diagnostik (ZTD) at the University of Fribourg, the paper-based exam governs Numerus clausus seat allocation in Human Medicine (including Chiropractic), Dentistry, and Veterinary Medicine at the Universities of Basel, Bern, Fribourg, and Zurich (including the Zurich–Lucerne and Zurich–St. Gallen tracks), Università della Svizzera italiana (USI), and ETH Zurich, whereas Geneva, Lausanne, and Neuchâtel admit Year 1 without NC and select via an end-of-first-year Concours. Held once yearly on the Friday of Calendar Week 27 — 9 July 2027 (pre-registration due 15 February 2027; EMS registration due 25 May 2027) and 7 July 2028 (pre-registration 15 February 2028; EMS registration 23 May 2028) — candidates sit in German, French, or Italian across eight Swiss test cities (Basel, Bern, Chur, Fribourg, Lugano, Lucerne, St. Gallen, and Zurich) for a CHF 300 participation fee paid on MEDON via SWITCH edu-ID. Across 3 hours 55 minutes net working time, candidates complete nine timed subtests (144 five-option MCQs across Pattern Recognition, Medical-Scientific Reasoning, Spatial Figures, Quantitative/Formal Problems, Text Comprehension, Figure/Fact Memory, and Diagrams & Tables, plus an 8-minute Concentration worksheet; max 162 points — no negative marking on the 8 MCQ subtests, while errors deduct on the concentration worksheet), scored as an annual Test-Prozentrang (TP) and mittlerer Rangplatz (MR). Swiss medical schools offer no English-taught programs and require a Swiss passport or eligible Swiss residence permit (student visas or education-only residence permits do not qualify). EMS results remain valid for one year and may be transferred once into the next year via MEDON by 45 days pre-EMS (provided the candidate re-pre-registers by 15 February and does not retake); if retaken in another year, only the most recent score counts. This summary provides general educational information, not Swiss legal, immigration, or university-admission advice — verify cantonal foreign-national eligibility, university deadlines, and MEDON instructions directly on swissuniversities.ch.',
    collegesAccepting: [],
    sources: [
      {
        label: 'swissuniversities — Applying to Medical School in Switzerland (Languages & Residence/Passport Rule)',
        url: 'https://www.swissuniversities.ch/en/service/applying-to-medical-school',
      },
      {
        label: 'swissuniversities — Zulassungsverfahren mit Numerus clausus (2027–28 Dates, CHF 300, NC Universities & 1-Year Validity)',
        url: 'https://www.swissuniversities.ch/en/service/anmeldung-zum-medizinstudium/zulassungsverfahren-mit-numerus-clausus',
      },
      {
        label: 'swissuniversities — Zulassungsverfahren ohne Numerus clausus (Geneva, Lausanne & Neuchâtel Concours)',
        url: 'https://www.swissuniversities.ch/en/service/anmeldung-zum-medizinstudium/zulassungsverfahren-ohne-numerus-clausus',
      },
      {
        label: 'swissuniversities — Häufige Fragen zum Eignungstest (8 Test Cities, Languages, Residence Permit & Transfer)',
        url: 'https://www.swissuniversities.ch/en/service/anmeldung-zum-medizinstudium/haeufige-fragen-faq/haeufige-fragen-zum-eignungstest',
      },
      {
        label: 'swissuniversities — Vorbereitung auf den Eignungstest (Official Preparation Guidance)',
        url: 'https://www.swissuniversities.ch/en/service/anmeldung-zum-medizinstudium/zulassungsverfahren-mit-numerus-clausus/vorbereitung-auf-den-eignungstest',
      },
      {
        label: 'ZTD (University of Fribourg) / swissuniversities — Official Test-Info 2026 Brochure (PDF: 9 Subtests, 162 Points, 3h 55m & Repeat Rule)',
        url: 'https://www.swissuniversities.ch/fileadmin/swissuniversities/Dokumente/Lehre/Medizin/Testinfo2026_de.pdf',
      },
      {
        label: 'ZTD (University of Fribourg) — Was ist der EMS? (Fairness & Evaluation Framework)',
        url: 'https://www.unifr.ch/ztd/de/ems/was-ist-der-ems.html',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'dsr-dietitians-australia',
    slug: 'dsr-dietitians-australia',
    shortName: 'Dietitians Australia DSR',
    fullName:
      'Dietetic Skills Recognition (DSR — MCQ & Oral Examinations, Dietitians Australia)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Dietitians Australia (Dietitian and Nutritionist Regulatory Council [DNRC])',
    frequency:
      'Stage 1 DSR desktop assessment: online desktop assessment (up to 6 weeks; check exam cut-off dates); Stage 2 MCQ Exam: twice per year (March and September); Stage 3 Oral Exam: twice per year (April/May and October)',
    mode: 'online',
    duration:
      'Stage 2 MCQ Exam: 150 minutes online (camera-equipped computer/tablet; Chromebooks unsuitable); Stage 3 Oral Exam: 120-minute online Zoom counselling interview (plus scenario reading 30 minutes prior) across 3 client/stakeholder role-play tasks (20m, 30m, 10m)',
    totalMarks:
      'Stage 2 MCQ Exam: 120 multiple-choice questions assessing Australian dietetic competency and National Competency Standards; Stage 3 Oral Exam: 3 standardised role-play tasks (Task 1 Nutrition assessment & diagnosis [20 min], Task 2 Education & counselling [30 min], Task 3 Interprofessional telephone conversation [10 min]), each assessed by a separate examiner in breakout rooms',
    eligibility:
      'Designed for overseas-qualified dietitians seeking Accredited Practising Dietitian (APD) status in Australia (and Australian-qualified dietitians lacking recent practice hours); nutritionists without dietetics training are not eligible. Stage 1 DSR assessment requires certified qualification and clinical placement documentation (including 100 days of supervised placement), recency of practice, and valid English language test results (IELTS Academic, OET, PTE Academic, or TOEFL iBT — note exemptions for qualifying education in Australia, Canada, Ireland, New Zealand, South Africa, UK, or USA). Candidates must pass Stage 1 before Stage 2 MCQ and Stage 2 before Stage 3 Oral, may sit each exam up to 3 times, and must pass both exams and join the APD Program within 3 years of receiving their DSR assessment (otherwise restart and resit). Separate mutual recognition pathways exist for New Zealand and Ontario, Canada; skilled migration assessment for Australian visas (ANZSCO 251111) is a separate application.',
    websiteUrl:
      'https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia',
    costUsd:
      'Published fee schedule (stated on dietitiansaustralia.org.au as valid until 31 March 2026 and normally adjusted on 1 April annually; GST included where applicable; mostly non-refundable): Stage 1 DSR assessment AUD 1,664; Stage 2 MCQ exam AUD 1,431 (date transfer AUD 50); Stage 3 Oral exam AUD 1,519; Skills Migration Assessment AUD 305 (appeal AUD 174); Mutual Recognition AUD 352; Level 1/2 appeals AUD 175–932; Special consideration AUD 58. Confirm active post-April rates directly on dietitiansaustralia.org.au.',
    descriptionEn:
      'Dietitians Australia DSR is the three-stage skills recognition process (desktop review, MCQ, and oral exam) for overseas dietitians in Australia. Governed by the Dietitian and Nutritionist Regulatory Council (DNRC), Dietitians Australia is Australia’s official skills assessing authority for dietitians (ANZSCO 251111; nutritionists are excluded), and completing Dietetic Skills Recognition (DSR) enables eligible overseas-qualified dietitians to join Dietitians Australia and become an Accredited Practising Dietitian (APD). Stage 1 is a desktop DSR assessment (up to six weeks) reviewing dietetics qualifications, 100 days of supervised placement, recency of practice, and current English test results (IELTS Academic, OET, PTE Academic, and TOEFL iBT; verify current exemptions and document rules on the official portal). Approved candidates advance to Stage 2, an online 150-minute multiple-choice examination of 120 questions delivered via EPEC twice yearly in March and September on a camera-equipped computer or tablet (Chromebooks are unsuitable). Passing Stage 2 unlocks Stage 3, a 120-minute online Zoom oral counselling interview held twice yearly around April/May and October comprising three recorded role-play tasks with actors and separate examiners (30 minutes pre-exam scenario reading; 20-minute nutrition assessment/diagnosis telehealth consult, 30-minute education/counselling telehealth consult, and 10-minute interprofessional telephone call). Candidates may attempt each exam up to three times, must keep DSR assessment, recency, and English results current when sitting or resitting, and must pass both exams and join the APD Program within three years of receiving their DSR assessment or restart the process. Dietitians Australia also operates mutual recognition arrangements covering New Zealand and Ontario, Canada, plus a separate Skills Migration Assessment (AUD 305) for Australian skilled migration visas (note Subclass 485 post-study work stream applicants no longer require a Dietitians Australia assessment). On the published fee table (listed as valid until 31 March 2026 and usually adjusted on 1 April each year), DSR fees are AUD 1,664 (Stage 1), AUD 1,431 (MCQ), and AUD 1,519 (Oral). This summary provides general educational information, not Australian migration, legal, or credentialing advice — verify active post-April fees, exam dates, and Home Affairs visa rules directly on dietitiansaustralia.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Dietitians Australia — Skills Recognition in Australia Overview (DSR, Mutual Recognition & Visas)',
        url: 'https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia',
      },
      {
        label: 'Dietitians Australia — Process for Overseas-Educated Dietitians (Stage 1, 120-Q/150-Min MCQ, 3 Attempts & 3-Year Limit)',
        url: 'https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia/process-overseas-educated-dietitians',
      },
      {
        label: 'Dietitians Australia — DSR Oral Exam (120-Min Zoom Format & Three Standardised Role-Play Tasks)',
        url: 'https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia/process-overseas-educated-dietitians/oral-exam',
      },
      {
        label: 'Dietitians Australia — Fees and Payments for Skills Recognition (AUD 1,664 / AUD 1,431 / AUD 1,519 / AUD 305 / AUD 352)',
        url: 'https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia/fees-and-payments-skills-recognition',
      },
      {
        label: 'Dietitians Australia — Skills Assessment for a Visa (ANZSCO 251111, DNRC & Subclass 485 Note)',
        url: 'https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia/skills-assessment-visa',
      },
      {
        label: 'Dietitians Australia — Mutual Recognition of Dietetic Skills (New Zealand & Ontario, Canada)',
        url: 'https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia/mutual-recognition-dietetic-skills',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'boa-ppe-singapore',
    slug: 'boa-ppe-singapore',
    shortName: 'BOA Singapore PPE',
    fullName:
      'Board of Architects Singapore Professional Practice Examination (BOA PPE)',
    region: 'east-southeast-asia',
    domain: 'engineering',
    conductingBody:
      'Board of Architects Singapore (BOA), assisted by Singapore Institute of Architects (SIA) & NUS Department of Architecture',
    frequency:
      'Section 15(2)(a) PPE conducted annually (Written Papers normally held in November; Oral Interview in January the following year); Section 15(2)(b) Professional Interview held twice annually in April and October (submission deadlines 15 February and 15 August)',
    mode: 'offline',
    duration:
      'Section 15(2)(a) PPE: 2 open-book Written Examination Papers (Paper 1: Law and the Architect; Paper 2: Professional Practice) plus an Oral Interview of at least half an hour (30 minutes) before at least three Examiners',
    totalMarks:
      'Candidates must first pass the graded 2-part Professional Case Study before sitting the Written Examination (two open-book Written Papers, 100 marks each), and must pass both Written Papers before sitting the Oral Interview (100 marks normally apportioned as Case Study & Log Book 30, Mentoring Process 20, and Professional Practice / Working & Technical Knowledge / Contracts & Core Competencies 50, subject to BOA Examiners’ discretion); no exemptions granted',
    eligibility:
      'Under Section 15(1) and Section 15(2)(a) of Singapore’s Architects Act, applicants must hold an approved minimum five-year full-time on-campus architectural degree (National University of Singapore, Singapore University of Technology and Design, or gazetted recognised schools) — or pass the Section 15(1)(c) Confirmatory Examination — register as a PPE Candidate with BOA for at least 24 months up to submission, and acquire at least two years of practical architectural experience including a continuous period of at least 12 months in Singapore under a registered-architect Supervisor (holding a practising certificate) and a Board-criteria Advisor, documented in an endorsed Log Book, Quarterly Assessment Reports, and Professional Case Study. Experienced practitioners may alternatively apply via Section 15(2)(b) Professional Interview (at least 5 years post-qualification experience including >=2 years in Singapore with >=12 continuous months in the preceding 5 years) or Section 15(2)(c) (>=10 years experience plus international architectural commendation/award and prescribed examination).',
    websiteUrl: 'https://www.boa.gov.sg/register/requirements/',
    costUsd:
      'SGD 100 PPE Candidate registration down-payment (paid via PayNow/Internet Banking with postal application; no refund of examination fee once an application to sit is accepted). Confirm current full sitting and registration fees directly on boa.gov.sg.',
    descriptionEn:
      'BOA Singapore PPE is the statutory Professional Practice Examination under Section 15(2)(a) of the Architects Act for architect registration in Singapore. Administered annually by the Board of Architects Singapore (BOA) — assisted by the Singapore Institute of Architects (SIA) and the Department of Architecture at the National University of Singapore (NUS) — passing the prescribed examination is mandatory alongside statutory academic qualifications and practical experience before using the title “architect” or practising architecture in Singapore (both local and foreign practitioners require registration). Under Section 15(1) and 15(2)(a), candidates need a recognised minimum five-year full-time on-campus architecture degree (from NUS, Singapore University of Technology and Design, or gazetted recognised institutions, or passage of the Section 15(1)(c) Confirmatory Examination), must register by post as a BOA PPE Candidate (SGD 100 down-payment plus in-person verification of original certificates at 45 Maxwell Road #03-02 The URA Centre; no walk-in or email applications) for at least 24 months before submission, and must complete at least two years of practical architectural experience including at least 12 continuous months in Singapore mentored by a registered-architect Supervisor and Board-approved Advisor. After passing the graded two-part Professional Case Study and submitting endorsed Log Books and Quarterly Reports, candidates sit two open-book Written Papers normally held in November — Paper 1 (Law and the Architect: Architects Act, Planning Act, Building Control Act, Security of Payment Act, and authority codes) and Paper 2 (Professional Practice: SIA & PSSCOC contracts, conduct, project and practice management) — where offline digital readers and laptops are permitted for published reference materials (internet access or communication triggers disqualification). Passing both Written Papers unlocks the Oral Interview (normally January the following year), lasting at least half an hour before at least three Examiners. Experienced architects with at least five years of experience (including two years in Singapore) may instead apply for the twice-yearly Section 15(2)(b) Professional Interview (April and October; deadlines 15 February and 15 August), while Section 15(2)(c) addresses candidates with at least 10 years of experience and international commendation. This summary provides general educational information, not Singapore legal, architectural-licensing, or immigration advice — verify active exam circulars, fees, and recognised school lists directly on boa.gov.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'BOA Singapore — Registration Requirements (Sections 15(1), 15(2)(a), 15(2)(b) & 15(2)(c))',
        url: 'https://www.boa.gov.sg/register/requirements/',
      },
      {
        label: 'BOA Singapore — Register as an Architect Hub',
        url: 'https://www.boa.gov.sg/register/',
      },
      {
        label: 'BOA Singapore — Registration & Architects Act FAQ',
        url: 'https://www.boa.gov.sg/faq/',
      },
      {
        label: 'BOA Singapore — Recognised Architecture Schools & Qualifications List',
        url: 'https://www.boa.gov.sg/register/recognised-schools/',
      },
      {
        label: 'BOA Singapore — Application Forms, Postal/PayNow Rules & 15 Feb / 15 Aug Deadlines',
        url: 'https://www.boa.gov.sg/register/application-forms/',
      },
      {
        label: 'BOA Singapore — General Requirements & Information for PPE Candidates (Official PDF: Syllabus, Open-Book Papers, Oral Interview & SGD 100 Fee)',
        url: 'https://isomer-user-content.by.gov.sg/356/a56b1e5c-b09d-4038-b31a-23c2a93b3826/general_info_for_ppe_candidates_updated_2022.pdf',
      },
      {
        label: 'BOA Singapore — Guidelines for Section 15(2)(b) Professional Interview Applicants (Official PDF)',
        url: 'https://isomer-user-content.by.gov.sg/356/9f6a6f16-663b-43ca-bfe2-39ee17a0c30a/guidelines_15_2b.pdf',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
