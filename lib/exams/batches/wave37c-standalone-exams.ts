import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 37C — 6 Standalone Statutory & Professional Licensure Examinations (303 -> 309 exams)
 * across 6 distinct peer destinations (`uk-ireland`, `usa`, `canada`, `australia-nz`, `europe`, `india`),
 * maintaining exact 4-way parity (`309 === 309 === 309 === 309`) across `ENTRANCE_EXAMS`, `EXAM_VALIDITY`,
 * local-only `supabase/migrations/0006_test_scores.sql`, and built `test-score-tracker/catalogue.body`.
 *
 *   1. UK & Ireland — The College of Optometrists Scheme for Registration (`optometry-sfr-uk`)
 *   2. USA — NCEES Fundamentals & Principles of Surveying (`ncees-fs-ps-usa`)
 *   3. Canada — FLSC National Committee on Accreditation Examinations (`nca-exams-canada`)
 *   4. Australia & New Zealand — CPA Australia CPA Program & Foundation Exams (`cpa-australia-anz`)
 *   5. Europe — ESICM European Diploma in Intensive Care Medicine (`edic-esicm-europe`)
 *   6. India — UPSC Indian Economic Service – Indian Statistical Service Examination (`upsc-ies-iss-india`)
 *
 * Every date, format, fee, threshold, jurisdiction disclosure, and URL was verified verbatim against
 * 40/40 live HTTP 200 English-only Tier-1 sources (https=true, isRoot=false, captcha=false,
 * soft404=false, exactMatch=true) on 2026-12-16. Zero overlap with existing COLLEGES (`collegesAccepting: []`).
 */
export const WAVE37C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'optometry-sfr-uk',
    slug: 'optometry-sfr-uk',
    shortName: 'Optometry SfR',
    fullName:
      'The College of Optometrists Scheme for Registration (Stage One, Stage Two & OSCE)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'The College of Optometrists',
    frequency:
      'Continuous enrolment throughout the Scheme year (enrolment recommended 2–4 weeks before starting practice); Final Assessment (OSCE) usually runs four times a year (January, March, July, and October). Published 2027 London OSCE sittings at the Royal College of General Practitioners: 6–19 January 2027 (application/payment deadline 4 December 2026; results 4 February 2027), 2–11 June 2027 (deadline 7 May 2027; results 5 July 2027), and 21 September–1 October 2027 (deadline 27 August 2027); Liverpool venue at the Royal College of Physicians (The Spine Building)',
    mode: 'both',
    duration:
      'Three-part General Optical Council (GOC) approved workplace qualification with a 2-year, 3-month completion limit (many trainees finish in 15 months): Stage One work-based assessment (all 75 competencies across at least three remote and face-to-face visits, Hospital Eye Service experience unless hospital-based, and required trainee logbook patient encounters); Stage Two work-based assessment (two direct observations — an eye examination and a soft contact lens aftercare — plus a case-scenario overarching assessment); Final Assessment OSCE (15 five-minute clinical stations with 1 minute outside each station to read instructions plus two 5-minute rest stations)',
    totalMarks:
      'Competency-based sign-off across all 75 Stage One competencies and Stage Two observations followed by the 15-station Final Assessment OSCE sampling any of the 75 Stage One competencies (testing history-taking, diagnosis, and UK referral definitions: Emergency same/next day, Urgent within one week, Routine in due course); successful completion enables application to register and practise independently with the General Optical Council (GOC)',
    eligibility:
      'Trainees must secure a pre-registration training placement, remain on the GOC Student Register throughout training, hold a Certificate of Clinical Competence, provide their principal supervisor’s email and GOC number, and hold one qualifying route: a GOC-approved optometry degree (at least 2:2) completed within the last two years, current enrolment on a GOC-approved integrated Master’s course, completion of the Optometry/Career Progression Scheme, or GOC permission as a non-EEA optometrist (re-starting trainees must resume within two years of their last recorded clinical session or visit).',
    websiteUrl:
      'https://www.college-optometrists.org/qualifying/scheme-for-registration',
    costUsd:
      'GBP 4,657 total enrolment fee (includes up to four Stage One visits, one Stage Two direct observation, one Stage Two overarching assessment, and one OSCE attempt; GBP 50 late-payment charge; all outstanding fees must be cleared before sitting the OSCE). Additional and resit fees: Stage One additional or missed visit GBP 340; Stage Two additional/missed visit GBP 310 (non-patient) / GBP 382 (patient; GBP 155 / GBP 190 if cancelled two+ weeks ahead); Final Assessment OSCE resit GBP 762 (deferral/cancellation GBP 50 before booking deadline, 75% after); Appeals Panel GBP 125; Temporary Worker GAE visa Certificate of Sponsorship GBP 838 plus VAT; additional letter/information request GBP 25',
    descriptionEn:
      'The College of Optometrists Scheme for Registration (Optometry SfR) is the UK’s GOC-approved pre-registration qualification for optometrists. Trainees have two years and three months to complete its three parts (many finish in 15 months): Stage One work-based assessment (75 competencies over at least three remote and face-to-face visits, Hospital Eye Service placement unless hospital-based, and trainee logbook patient encounters), Stage Two work-based assessment (direct observation of an eye examination and a soft contact lens aftercare plus a case-scenario overarching assessment), and the Final Assessment Objective Structured Clinical Examination (OSCE). The OSCE usually takes place four times a year (January, March, July, and October) across 15 five-minute stations (plus 1 minute reading outside each station and two 5-minute rest stations), sampling any of the 75 competencies including history-taking, diagnosis, and standard UK referral tiers (Emergency same/next day, Urgent within one week, Routine in due course). Published 2027 London OSCE windows at the Royal College of General Practitioners (30 Euston Square) run 6–19 January 2027 (results 4 February 2027), 2–11 June 2027 (deadline 7 May 2027; results 5 July 2027), and 21 September–1 October 2027 (deadline 27 August 2027), alongside Liverpool assessments at the Royal College of Physicians (The Spine Building). Eligibility requires a pre-reg placement, active GOC Student Register status, Certificate of Clinical Competence, principal supervisor GOC details, and a qualifying GOC-approved degree (>= 2:2 within 2 years), integrated Master’s, progression scheme, or GOC non-EEA permission. The GBP 4,657 enrolment fee covers up to four Stage One visits, Stage Two assessments, and one OSCE attempt (OSCE resit GBP 762; Temporary Worker GAE visa sponsorship GBP 838 plus VAT). This summary provides general educational guidance, not UK clinical registration or immigration advice — verify active OSCE dates, regulations, and GBP tariffs directly on college-optometrists.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'The College of Optometrists — Scheme for Registration Overview (GOC Approval & 2-Yr 3-Mo Limit)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration',
      },
      {
        label: 'The College of Optometrists — Enrolment Overview (Continuous Scheme-Year Entry)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/enrolment',
      },
      {
        label: 'The College of Optometrists — Scheme Eligibility (2:2 Within 2 Years, GOC Register & Non-EEA Route)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/enrolment/eligibility',
      },
      {
        label: 'The College of Optometrists — Stage One Work-Based Assessment (75 Competencies, 3+ Visits & HES)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/stage-one',
      },
      {
        label: 'The College of Optometrists — Stage Two Work-Based Assessment (Direct Observation & Case Scenarios)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/stage-two',
      },
      {
        label: 'The College of Optometrists — Final Assessment (OSCE) Overview',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/final-assessment-osce',
      },
      {
        label: 'The College of Optometrists — OSCE Structure & Content (15 Five-Minute Stations & Referral Tiers)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/final-assessment-osce/osce-structure-and-content',
      },
      {
        label: 'The College of Optometrists — 2027 OSCE Dates & Venues (London RCGP & Liverpool RCP)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/final-assessment-osce/osce-dates-and-locations',
      },
      {
        label: 'The College of Optometrists — Scheme for Registration Fees (GBP 4,657 Enrolment, Resits & GAE Sponsorship)',
        url: 'https://www.college-optometrists.org/qualifying/scheme-for-registration/sfr-additional-information/scheme-for-registration-fees',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'ncees-fs-ps-usa',
    slug: 'ncees-fs-ps-usa',
    shortName: 'NCEES FS & PS',
    fullName:
      'NCEES Fundamentals of Surveying (FS), Principles and Practice of Surveying (PS) & PLSS Exams',
    region: 'usa',
    domain: 'engineering',
    conductingBody:
      'National Council of Examiners for Engineering and Surveying (NCEES)',
    frequency:
      'FS and PS are administered year-round via computer-based testing (CBT) in testing windows at NCEES-approved Pearson test centers (board rules commonly permit one attempt per testing window and up to three attempts in a 12-month period); the Public Land Survey System (PLSS) exam launches Fall 2027 (next test date 29 September 2027) and is administered twice per year (Spring and Fall), with seats reservable up to a year in advance',
    mode: 'online',
    duration:
      'FS Exam: 110 questions over a 6-hour appointment (2-minute NDA, 8-minute tutorial, 5 hours 20 minutes exam time, and 25-minute scheduled break); PS Exam and PLSS Exam are computer-based examinations delivered at NCEES-approved Pearson test centers. Through 2027, NCEES limits calculators strictly to Casio fx-115 and fx-991 models, HP 33s and HP 35s models, and Texas Instruments TI-30X and TI-36X models',
    totalMarks:
      'Scored on total correct answers with no deductions for wrong answers and converted to a scaled score compared against a psychometric minimum competency standard (NCEES does not publish passing scores or predetermined pass percentages). Computer-based results release strictly pass or fail in MyNCEES typically within 7–10 days (unsuccessful examinees receive a diagnostic topic report)',
    eligibility:
      'Professional surveying licensure in the United States is governed by 68 NCEES member licensing boards spanning all 50 states, the District of Columbia, Guam, Northern Mariana Islands, Puerto Rico, and the U.S. Virgin Islands. The standard three-step path combines a bachelor’s degree from an ABET-accredited surveying program (FS targets recent graduates and seniors), four years of progressive verifiable work experience (PS targets surveyors with at least four years of professional experience), and passing the FS, PS, and any state-specific or PLSS examination (confirm board-specific pre-approval requirements on ncees.org).',
    websiteUrl: 'https://ncees.org/exams/fs-exam/',
    costUsd:
      'Payable directly to NCEES via MyNCEES: FS Exam USD 225; PS Exam USD 375; PLSS Exam USD 325 (separate state or territorial licensing board application, verification, or state-exam fees may apply)',
    descriptionEn:
      'NCEES FS, PS, and PLSS are the national computer-based examinations used by U.S. state boards to license professional land surveyors (P.S.). Developed and scored by the National Council of Examiners for Engineering and Surveying (NCEES) for its 68 member licensing boards across all 50 U.S. states, the District of Columbia, Guam, the Northern Mariana Islands, Puerto Rico, and the U.S. Virgin Islands, the sequence pairs the Fundamentals of Surveying (FS) exam (110 questions over a 6-hour appointment including 5 hours 20 minutes exam time and a 25-minute break; USD 225; year-round CBT at Pearson test centers) with the Principles and Practice of Surveying (PS) exam for surveyors with at least four years of professional experience (USD 375; year-round CBT) and the new twice-yearly Public Land Survey System (PLSS) exam launching 29 September 2027 (USD 325; seats reservable up to a year in advance; required by selected states alongside or after PS). NCEES enforces a strict calculator list through 2027 (Casio fx-115/fx-991, HP 33s/35s, and TI-30X/TI-36X models only). Scoring counts total correct answers with no wrong-answer penalty, converts scores to a psychometric scaled score with no published passing score or pass quota, and releases pass/fail outcomes in MyNCEES typically within 7–10 days (with diagnostic topic reports issued only on failure). Because education, experience, attempt-window rules, and state-specific exam or PLSS mandates differ by jurisdiction, confirm active board requirements directly on ncees.org. This summary provides general educational guidance, not U.S. state licensure or legal advice.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NCEES — Fundamentals of Surveying (FS) Exam (110 Questions, 6-Hr Appointment & USD 225 Fee)',
        url: 'https://ncees.org/exams/fs-exam/',
      },
      {
        label: 'NCEES — Principles and Practice of Surveying (PS) Exam (4-Yr Experience, CBT & USD 375 Fee)',
        url: 'https://ncees.org/exams/ps-exam/',
      },
      {
        label: 'NCEES — Public Land Survey System (PLSS) Exam (29 Sep 2027 Launch, Biannual & USD 325 Fee)',
        url: 'https://ncees.org/exams/plss-exam/',
      },
      {
        label: 'NCEES — Exam Scoring Process (No Wrong-Answer Penalty, Pass/Fail & 7–10 Day CBT Results)',
        url: 'https://ncees.org/exams/exam-scoring',
      },
      {
        label: 'NCEES — Exams Overview & Approved Calculator Policy Through 2027',
        url: 'https://ncees.org/exams/',
      },
      {
        label: 'NCEES — Path to Surveying Licensure & 68 Member Licensing Boards',
        url: 'https://ncees.org/licensure/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'nca-exams-canada',
    slug: 'nca-exams-canada',
    shortName: 'NCA Exams',
    fullName:
      'National Committee on Accreditation (NCA) Examinations (Federation of Law Societies of Canada)',
    region: 'canada',
    domain: 'law',
    conductingBody: 'Federation of Law Societies of Canada (FLSC)',
    frequency:
      'Twelve online examination sessions per year (not every subject is offered in every session; candidates may spread assigned exams across sessions within the deadline stated on their NCA assessment report; 2027 Exam Schedule and 2027 Modernized Assessment Framework inaugural dates published on nca.legal)',
    mode: 'online',
    duration:
      '3 hours maximum per exam (candidates who finish early must remain seated with their computer locked down for the full 3 hours), proctored online through Paradigm Testing and MonitorEDU. Fact-based, open-book, long-response typed answers only (hard-copy study materials permitted; electronic notes, e-textbooks, scans, and photos prohibited). Fourteen published exam outlines span Foundations of Canadian Law, Canadian Constitutional Law, Canadian Administrative Law, Canadian Criminal Law, Canadian Professional Responsibility, Business Organizations, Civil Procedure, Commercial Law, Contracts, Evidence, Family Law (Canada), Property, Remedies, and Torts',
    totalMarks:
      'Graded pass/fail where 50% is considered a pass; results post in the NCA Portal roughly 10 to 12 weeks after the final exam of each session. Candidates receive three attempts per subject (first sitting plus two re-writes; a fourth attempt requires permission under section 17.2 of NCA Policies; failed exams include an examiner memo review option). Finishing all assigned exams or courses earns the NCA Certificate of Qualification required for bar admission in Canadian common-law jurisdictions',
    eligibility:
      'Open to internationally trained legal graduates and Canadian civil-law graduates worldwide regardless of citizenship, nationality, or country of residence who seek entry to bar admission programmes in Canada’s common-law provinces and territories. The NCA explicitly does not assess candidates seeking civil-law practice or admission to the Barreau du Québec or Chambre des notaires du Québec. Applicants first complete an online NCA assessment (6–8 weeks after receipt of official law-school transcripts sent directly from the school, bar good-standing letter if licensed, CV, and language screen) confirming exam eligibility rather than mandatory Canadian law school attendance; exams may be requested in French by the registration deadline.',
    websiteUrl: 'https://nca.legal/exams/',
    costUsd:
      'NCA Assessment Application Fee CAD 400 plus applicable taxes (online by credit card); Exam Registration Fee CAD 550 plus applicable taxes per exam (effective 14 December 2026, starting with February 2027 exams). Cancel in the NCA Portal before midnight ET the day before the exam for a refund (administrative fee non-refundable; no-shows forfeit the entire fee); exam appeal fees are non-refundable',
    descriptionEn:
      'The FLSC National Committee on Accreditation (NCA) exams assess Canadian common-law competence for internationally trained and civil-law graduates. Administered by the Federation of Law Societies of Canada, the NCA uses one national standard for bar-admission entry across all Canadian common-law provinces and territories — explicitly excluding civil-law practice and admission to the Barreau du Québec or Chambre des notaires du Québec. Candidates apply worldwide (CAD 400 plus taxes; 6–8 weeks processing once direct official law-school transcripts, any bar good-standing letters, CV, and language screen arrive) to receive an assessment specifying assigned subjects and completion deadline. Twelve online exam sessions run annually (proctored via Paradigm Testing and MonitorEDU; 3 hours maximum with mandatory full-time lock-down; fact-based, open-book, keyboard-typed long responses with hard-copy study materials only; French available by registration deadline) across 14 subject outlines (including Foundations of Canadian Law, Constitutional, Administrative, Criminal, and Professional Responsibility). Effective 14 December 2026 (for exams starting February 2027), registration costs CAD 550 plus taxes per exam (cancel before midnight ET the prior day to avoid fee forfeiture). Exams grade pass/fail (50% pass; results in 10–12 weeks; up to three attempts per subject, with section 17.2 governing fourth-attempt requests and examiner-memo reviews on failure). Completing all assignments earns the NCA Certificate of Qualification (distinct from a Canadian law degree) required to enter provincial common-law bar admission programmes. This summary provides general educational guidance, not Canadian legal-licensing or immigration advice — confirm 2027 legacy and Modernized Framework dates directly on nca.legal.',
    collegesAccepting: [],
    sources: [
      {
        label: 'FLSC NCA — Exams Hub & Modernized Framework Advisories',
        url: 'https://nca.legal/exams/',
      },
      {
        label: 'FLSC NCA — 2027 Exam & Registration Schedules',
        url: 'https://nca.legal/exams/schedules/',
      },
      {
        label: 'FLSC NCA — Exam Information (12 Sessions/Yr, 3 Hrs, 50% Pass, 10–12 Wks & CAD 550 Fee)',
        url: 'https://nca.legal/exams/information/',
      },
      {
        label: 'FLSC NCA — Exam Outlines & Sample Exams (14 Subject Syllabi)',
        url: 'https://nca.legal/exams/content/',
      },
      {
        label: 'FLSC NCA — Online Exam Rules (Paradigm/MonitorEDU, Open-Book Hard Copy, Cancellations & 3 Attempts)',
        url: 'https://nca.legal/exams/online-exam-rules/',
      },
      {
        label: 'FLSC NCA — Assessment Application (CAD 400 Fee, Common-Law Scope & Quebec Civil-Law Exclusion)',
        url: 'https://nca.legal/process/application/',
      },
      {
        label: 'FLSC NCA — Certificate of Qualification & Common-Law Bar Admission Requirement',
        url: 'https://nca.legal/process/certificate-of-qualification/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'cpa-australia-anz',
    slug: 'cpa-australia-anz',
    shortName: 'CPA Australia',
    fullName: 'CPA Australia CPA Program & Foundation Examinations',
    region: 'australia-nz',
    domain: 'management',
    conductingBody: 'CPA Australia',
    frequency:
      'CPA Program runs semester-based exams at the end of each semester: Semester 1 2027 enrolment opens 30 November 2026 (full-refund cancellation 4 January 2027; early-bird close 13 January 2027; semester starts 1 February 2027; enrolments close 2 February; scheduling closes 9 February 2027 at 6:00 pm AEDT; exam period 12–27 April 2027 [Singapore Taxation 14 April 2027]; results release 4 June 2027 AEST). Foundation exams run on-demand year-round within 12 months (365 days) of enrolment',
    mode: 'both',
    duration:
      'CPA Program requires six single-semester subjects (four compulsory — Ethics and Governance, Financial Reporting, Strategic Management Accounting, and capstone Global Strategy and Leadership — plus two electives from Australia Taxation [or New Zealand/Singapore/Malaysia local tax variants], Australia Taxation Advanced, Advanced Audit and Assurance, Financial Risk Management, Contemporary Business Issues, and Digital Finance; max 3 subjects/semester; 10–15 study hours/week recommended). CPA Program exam appointments last 225 minutes (195 minutes / 3 hours 15 minutes exam time, 5-min NDA, 10-min tutorial, one 5-min Pause the Clock break, 10-min survey) combining standard MCQs, short-case MCQs (GSL), and typed extended-response/worksheet items via Pearson VUE test centres or OnVUE online proctoring (test-centre only in Mainland China, Japan, South Korea, and Slovenia). Foundation exams are 3-hour 15-minute closed-book MCQs mostly at Pearson VUE test centres',
    totalMarks:
      'CPA Program subjects use a passing scaled score determined by a specialist panel of CPAs with no predetermined fail percentage (special consideration applies only within a narrow band below passing). Foundation exams grade strictly Pass/Fail (final, non-remarked) and permit at most three failures (four attempts) per subject before requiring an accredited university unit. Advancing to full CPA status also requires 36 months of relevant experience demonstrating at least 10 skills (including 1+ technical skill) across four categories signed off by a CPA, FCPA, or IFAC member',
    eligibility:
      'Attaining full CPA status requires an awarded degree assessed by CPA Australia as comparable to an Australian bachelor’s degree or at least 8 standard units (one year full-time) of an Australian postgraduate degree, plus core accounting competencies met via accredited/assessed study or self-paced Foundation exams (Foundations of Accounting, Business Finance, Financial Accounting and Reporting, Management Accounting; Business Law and Economics/Quantitative Methods integrate as supplementary learning from November 2023). Associate members have six years to finish the CPA Program and claim 36 months experience; Foundation candidates have 10 years from first enrolment (extensions on request); exemptions apply via recognized accounting body pathways or five+ years relevant experience.',
    websiteUrl: 'https://www.cpaaustralia.com.au/become-a-cpa/cpa-program',
    costUsd:
      'Fees vary by region and cover membership application, annual Associate/CPA membership, Foundation exam enrolment (includes study guide, My Online Learning, and exam), and per-subject CPA Program enrolment — Semester 1 2027 early-bird enrolment by 13 January 2027 saves AUD 181 per CPA Program subject (Oceania Regional Scheme subsidies and CPA Australia scholarships available; confirm regional AUD schedules directly on cpaaustralia.com.au)',
    descriptionEn:
      'CPA Australia’s CPA Program and Foundation Exams form a recognized professional accounting qualification across Australia, New Zealand, and Asia-Pacific. Full CPA status combines an awarded degree comparable to an Australian bachelor’s (or >= 8-unit postgraduate) degree, six semester-based CPA Program subjects (four compulsory — Ethics and Governance, Financial Reporting, Strategic Management Accounting, and capstone Global Strategy and Leadership — plus two electives including Australia Taxation or New Zealand, Singapore, and Malaysia tax variants, Advanced Audit and Assurance, Financial Risk Management, Contemporary Business Issues, and Digital Finance), and 36 months of relevant experience demonstrating at least 10 skills across four categories. Applicants with degree competency gaps sit flexible on-demand Foundation exams (3 hours 15 minutes closed-book MCQs via Pearson VUE within 12 months of enrolment; 10-year overall completion window; max three fails per subject). Semester 1 2027 opens 30 November 2026 (early-bird close 13 January 2027 saving AUD 181 per subject; enrolments close 2 February; scheduling closes 9 February 6:00 pm AEDT; exam period 12–27 April 2027; results 4 June 2027). CPA Program exams run 225 minutes total (195 minutes exam time plus a 5-minute Pause the Clock break) across Pearson VUE test centres and OnVUE online proctoring (test-centre only in Mainland China, Japan, South Korea, and Slovenia), graded against CPA-panel passing scaled scores with no fixed fail quota. Associate members have six years to complete the program and experience requirement (note that mutual recognition does not automatically confer statutory public-practice or audit signing rights). This summary provides general educational guidance, not accounting-licensing or migration advice — verify regional fees and dates directly on cpaaustralia.com.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CPA Australia — About the CPA Program (6 Subjects, 36-Month Experience & AUD 181 Early-Bird Saving)',
        url: 'https://www.cpaaustralia.com.au/become-a-cpa/cpa-program',
      },
      {
        label: 'CPA Australia — Eligibility for Becoming a CPA (Degree Equivalence, Experience & Exemptions)',
        url: 'https://www.cpaaustralia.com.au/become-a-cpa/eligibility',
      },
      {
        label: 'CPA Australia — Starting the CPA Program (Assessment, Oceania Regional Scheme & Scholarships)',
        url: 'https://www.cpaaustralia.com.au/become-a-cpa/cpa-program/starting-the-cpa-program',
      },
      {
        label: 'CPA Australia — Completing the CPA Program (My Learning, Guided Learning & Semester Structure)',
        url: 'https://www.cpaaustralia.com.au/become-a-cpa/cpa-program/completing-the-cpa-program',
      },
      {
        label: 'CPA Australia — Foundation Exams (4 Core Exams, 3h 15m Closed-Book MCQ & 12-Month Sitting Window)',
        url: 'https://www.cpaaustralia.com.au/become-a-cpa/cpa-program/foundation-exams',
      },
      {
        label: 'CPA Australia — Important Dates & Fees (Semester 1 2027 Enrolment, Exam Period & 4 June Results)',
        url: 'https://www.cpaaustralia.com.au/your-cpa-program/important-dates-and-fees',
      },
      {
        label: 'CPA Australia — Exam FAQs (225-Min Appointment, 195-Min Exam, Pause the Clock & Test Centre vs OnVUE)',
        url: 'https://www.cpaaustralia.com.au/your-cpa-program/exams-and-assessment/exam-faqs',
      },
      {
        label: 'CPA Australia — CPA Program FAQs (6-Year Program Limit, 10-Year Foundation Limit & 3-Fail Rule)',
        url: 'https://www.cpaaustralia.com.au/become-a-cpa/cpa-program-faqs',
      },
      {
        label: 'CPA Australia — Exam Myth Busting (CPA Panel Passing Scaled Scores & Special Consideration Rules)',
        url: 'https://www.cpaaustralia.com.au/your-cpa-program/exams-and-assessment/exam-myth-busting',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'edic-esicm-europe',
    slug: 'edic-esicm-europe',
    shortName: 'ESICM EDIC',
    fullName:
      'European Diploma in Intensive Care Medicine (ESICM EDIC Part I & Part II)',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'European Society of Intensive Care Medicine (ESICM)',
    frequency:
      'Published 2027 schedule: EDIC Part I runs once in Autumn on 16 September 2027 (registration opens 27 April 2027 at 10:00 AM CEST; no Spring Part I in 2027, with annual seat capacity adapted); EDIC Part II runs twice yearly — Spring on 19 May 2027 (registration opens 2 February 2027 at 10:00 AM CET) and Autumn on 17 November 2027 (registration opens 8 June 2027 at 10:00 AM CEST). Registration is first-come, first-served and subject to up to four weeks of Secretariat validation',
    mode: 'online',
    duration:
      'Two-part online examination conducted in English aligned to the CoBaTrICE Intensive Care Medicine (ICM) competency syllabus: EDIC Part I is a 3-hour online written exam of 100 multiple-choice questions proctored via ProctorU (alone in quiet room, webcam/mic, no headsets, smartphones, tablets, or breaks); EDIC Part II is a 1-day online Objective Structured Clinical Examination (OSCE) clinical assessment lasting approximately 3 hours and 45 minutes',
    totalMarks:
      'Part I assesses CoBaTrICE core knowledge (basic science, physiology, pathophysiology, diagnostics, therapeutics, toxicology, organ-support therapies, and ethics); candidates who fail Part I must wait at least one year before re-sitting. Passing Part I is mandatory to sit Part II, which evaluates clinical ICM competencies upon completion of training to award the European Diploma in Intensive Care Medicine (EDIC)',
    eligibility:
      'Three-step online workflow via My ESICM / My EDIC Profile (complete profile, register when window opens, and await up to four weeks of manual Secretariat validation — automated registration emails do not confirm a seat). Part I applications require a short CV, a confirmation letter from a National or Regional primary specialty Training Authority (College or Society), and documentation confirming current or completed ICM training (or university medical degree plus current full medical registration for specialists). Part II is exclusively open to candidates who have passed EDIC Part I.',
    websiteUrl: 'https://www.esicm.org/education/diploma/edic2-2/',
    costUsd:
      'Published EUR examination fees (exam-year ESICM membership must be active at least 48 hours before registering to obtain the member tariff; 21% Belgian VAT applies to Belgian candidates only): EDIC Part I EUR 730 (ESICM Members) / EUR 980 (Non-Members); EDIC Part II EUR 1,060 (Members) / EUR 1,310 (Non-Members). Rejected ineligible applications receive full reimbursement; written withdrawal refunds (less admin charges) are 75% at 12 weeks prior, 50% at 8 weeks, 25% at 4 weeks, and 0% thereafter (fees cannot transfer to later sittings)',
    descriptionEn:
      'ESICM EDIC is the European Diploma in Intensive Care Medicine, a two-part online English examination setting an intensive care specialist standard. Conducted by the European Society of Intensive Care Medicine (ESICM) on the CoBaTrICE competency blueprint, EDIC comprises Part I (a 3-hour, 100-MCQ online written exam via ProctorU with strict room/camera proctoring, no headsets, and no breaks) and Part II (a 1-day online OSCE clinical assessment lasting roughly 3 hours and 45 minutes, exclusive to Part I passers). Under the published 2027 calendar, Part I runs once on 16 September 2027 (registration opens 27 April 2027, 10:00 AM CEST; capacity adapted with no Spring edition), while Part II runs twice — Spring on 19 May 2027 (registration 2 February 2027, 10:00 AM CET) and Autumn on 17 November 2027 (registration 8 June 2027, 10:00 AM CEST). Registration is first-come, first-served through My ESICM / My EDIC Profile and requires up to four weeks of manual Secretariat validation (requiring CV, National/Regional Training Authority letter, and ICM training or specialist registration proof); seats are confirmed only upon validation, and Part I failures face a mandatory one-year wait before re-sitting. Published fees are EUR 730 (Members) / EUR 980 (Non-Members) for Part I and EUR 1,060 (Members) / EUR 1,310 (Non-Members) for Part II (membership must be active >= 48 hours prior; 21% Belgian VAT for Belgian candidates; tiered written withdrawal refunds at 12/8/4 weeks, no transfers). This summary provides general educational guidance, not European national medical-licensing advice — verify local recognition and active dates directly on esicm.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ESICM — Diploma Overview (EDIC Two-Part Standard in Intensive Care Medicine)',
        url: 'https://www.esicm.org/education/diploma/',
      },
      {
        label: 'ESICM — EDIC Overview & 2027 Exam/Registration Calendar (48-Hr Membership Rule)',
        url: 'https://www.esicm.org/education/diploma/edic2-2/',
      },
      {
        label: 'ESICM — EDIC Part I Exam (3 Hrs, 100 MCQs, CoBaTrICE, ProctorU, Documents & 1-Yr Retake Wait)',
        url: 'https://www.esicm.org/education/diploma/edic-partl/',
      },
      {
        label: 'ESICM — EDIC Part II Exam (1-Day Online OSCE, ~3h 45m & Part I Prerequisite)',
        url: 'https://www.esicm.org/education/diploma/edic-partll/',
      },
      {
        label: 'ESICM — Registration Process, EUR Fees, Validation Window & Withdrawal Refunds',
        url: 'https://www.esicm.org/education/diploma/edic-registration-process/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'upsc-ies-iss-india',
    slug: 'upsc-ies-iss-india',
    shortName: 'UPSC IES/ISS',
    fullName:
      'UPSC Indian Economic Service – Indian Statistical Service (IES/ISS) Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Union Public Service Commission (UPSC)',
    frequency:
      'Once annually under Ministry of Statistics & Programme Implementation Gazette Rules: UPSC Annual Calendar 2027 schedules IES/ISS Examination 2027 notification on 10 February 2027 (last date for applications 2 March 2027) and 3-day commencement on Friday, 18 June 2027 (2026 cycle Notice No. 07/2026-IES/ISS notified 11 February 2026, closed 3 March 2026, and commenced 19 June 2026 across 21 centres on a first-apply–first-allot basis with venue ceilings except Ahmedabad, Chennai, Delhi, Dispur, and Kolkata)',
    mode: 'offline',
    duration:
      'Two-part examination recruiting into Junior Time Scale services: Part I Written Examination (6 papers, 1,000 marks) + Part II Viva Voce / Personality Test (200 marks). Common subjective papers: General English (100 marks, 3 hrs) and General Studies (100 marks, 3 hrs). IES adds four 3-hour subjective papers of 200 marks each (General Economics I, II, III & Indian Economics). ISS adds Statistics I & II (Objective MCQ, 80 questions, 200 marks, 2 hrs each, OMR black ball pen, 1/3 [0.33] negative marking) and Statistics III & IV (Descriptive, 200 marks, 3 hrs each; Statistics IV requires choosing 2 of 7 equal-mark sections)',
    totalMarks:
      '1,200 marks combined (Part I Written 1,000 marks + Part II Viva Voce 200 marks). Wrong answers in ISS Objective Papers I & II deduct one-third (0.33) of marks assigned to the question; blank answers carry no penalty. Online Question Paper / Answer Key Representation Portal (QPRep) opens for 5 days (day 3 to 6:00 PM on day 7 post-exam); mandatory venue face authentication and 30-minute pre-session reporting cutoff apply',
    eligibility:
      'Age limit 21–30 years as on 1 August of the examination year (statutory relaxations under Gazette rules: 5 years SC/ST, 3 years OBC, 10 years eligible PwBD, plus specified defence/ex-servicemen relaxations). Minimum educational qualification: for IES, a Post-Graduate Degree in Economics, Applied Economics, Business Economics, or Econometrics from a recognized Indian or Central-Government-approved foreign university; for ISS, a Bachelor’s Degree with Statistics, Mathematical Statistics, or Applied Statistics as a subject, or a Master’s degree in those fields. Final-year candidates may apply provisionally and upload passing proof on upsconline.nic.in within 15 days after written results. Apply online solely at upsconline.nic.in via lifetime Universal Registration Number (URN), Common Application Form (CAF), and Examination Specific Module (no post-submission edits or withdrawal).',
    websiteUrl: 'https://www.upsc.gov.in/examination-calendar/',
    costUsd:
      'INR 200 (payable via net banking, Visa/Master/RuPay credit or debit card, or UPI; non-refundable and cannot be held in reserve for any other examination). Female, SC, ST, and eligible PwBD candidates are fully exempted from paying the examination fee (no exemption applies to OBC or EWS candidates)',
    descriptionEn:
      'UPSC IES/ISS is India’s annual two-part recruitment examination for the Indian Economic Service and Indian Statistical Service. Conducted by the Union Public Service Commission — a constitutional body established under Article 315 of the Constitution of India — under Gazette Rules notified by the Ministry of Statistics & Programme Implementation, the UPSC Annual Calendar 2027 schedules IES/ISS Examination 2027 notification on 10 February 2027 (closing 2 March 2027) with a 3-day written examination commencing Friday, 18 June 2027. Under the 2026 Examination Notice (No. 07/2026-IES/ISS; 16 IES and 28 ISS tentative Junior Time Scale vacancies across 21 centres on a first-apply–first-allot basis), Part I Written carries 1,000 marks across six papers — common 3-hour subjective General English (100) and General Studies (100), plus either four 3-hour subjective Economics papers of 200 marks each (IES) or Statistics I & II (2-hour 80-question Objective MCQs of 200 marks each on OMR sheets using black ball pen with 0.33 negative marking) and Statistics III & IV (3-hour Descriptive papers of 200 marks each, choosing 2 of 7 sections in Statistics IV) (ISS) — followed by a 200-mark Part II Viva Voce (1,200 total). Applicants must be aged 21–30 on 1 August of the exam year (statutory relaxations apply) and hold a recognized Post-Graduate Economics/Econometrics degree (IES) or Bachelor’s with Statistics / Master’s in Statistics (ISS), applying online via URN and CAF on upsconline.nic.in (INR 200 fee; female, SC, ST, and eligible PwBD candidates exempt; 15-day post-written proof upload window; mandatory face authentication and 30-minute venue entry cutoff; 5-day QPRep window). This summary provides general educational guidance, not Indian civil-service or legal advice — confirm the active 2027 Gazette notice directly on upsc.gov.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UPSC — Examination Calendar Portal (IES/ISS 2027 Notification 10 Feb & Exam 18 Jun 2027)',
        url: 'https://www.upsc.gov.in/examination-calendar/',
      },
      {
        label: 'UPSC — Annual Calendar 2027 (IES/ISS 2027 Notification 10 Feb, Close 2 Mar, 3-Day Exam From 18 Jun 2027, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf',
      },
      {
        label: 'UPSC — IES/ISS Examination 2026 Official Notice No. 07/2026-IES/ISS (1,200 Marks, Age, Eligibility, 21 Centres & INR 200 Fee, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/05/Indian-Economic-Service-Indian-Statistical-Service-Examination-2026-Notice-E.pdf',
      },
      {
        label: 'UPSC — Previous Exam Details Portal (IES/ISS Notices, Question Papers, Answer Keys & Cut-off Archive)',
        url: 'https://www.upsc.gov.in/previous-exam-details/',
      },
    ],
    lastVerified: '2026-12-16',
  },
];
