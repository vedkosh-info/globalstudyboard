import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 26C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 237 -> 243 exams):
 *   1. mrcog-uk                    — Membership of the Royal College of Obstetricians and Gynaecologists (Part 1, Part 2 & Part 3) [UK & Ireland]
 *   2. bacb-usa                    — Board Certified Behavior Analyst (BCBA) & Assistant Behavior Analyst (BCaBA) Examinations [USA & Canada]
 *   3. cetp-canada                 — Canadian Entry-to-Practice Examinations in Audiology and Speech-Language Pathology (CETP) [Canada]
 *   4. telc-deutsch-c1-hochschule  — German University Language Examination at CEFR Level C1 (telc Deutsch C1 Hochschule) [Europe]
 *   5. aoac-osteopathy-australia   — Australian Osteopathic Accreditation Council (AOAC) Overseas Qualified Osteopaths Assessment [Australia & New Zealand]
 *   6. peb-singapore               — Professional Engineers Board Singapore Fundamentals (FEE) & Practice of Professional Engineering (PPE) Examinations [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, examination board, and statutory PDF sources on 2026-12-14.
 */
export const WAVE26C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcog-uk',
    slug: 'mrcog-uk',
    shortName: 'MRCOG',
    fullName:
      'Membership of the Royal College of Obstetricians and Gynaecologists (Part 1, Part 2 & Part 3)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of Obstetricians and Gynaecologists (RCOG)',
    frequency:
      'Twice a year per part (Part 1: January and June/July — 2027 dates 19 Jan & 13 Jul 2027; Part 2: January and July — 2027 dates 20 Jan & 14 Jul 2027; Part 3: May and November — 2027 dates 5–6 & 10–11 May and 10–11 & 15–16 Nov 2027)',
    mode: 'both',
    duration:
      'Part 1 CBT: two 2.5-hour (150-minute) papers with an approx. 1-hour lunch break; Part 2 CBT: two 3-hour (180-minute) papers with an approx. 60-minute lunch break; Part 3 Clinical Assessment: 14 tasks of 12 minutes each (including 2 minutes initial reading time per task)',
    totalMarks:
      'Part 1: 200 Single Best Answer (SBA) questions across two equal-weight 100-SBA papers (pass mark set via Ebel’s method); Part 2: two equal-weight papers each with 50 SBAs (40% of marks) and 50 Extended Matching Questions (EMQs, 60% of marks; single combined pass mark via Angoff method and linear equating); Part 3: 14-station clinical circuit across 14 syllabus modules and 5 clinical domains (RCOG standard-setting procedure; Clinical Examiner on all 14 tasks, Lay Examiner on 4 tasks)',
    eligibility:
      'Part 1 requires a verified primary medical degree (original or attested copy, or medical registration certificate stating the primary medical degree and university) approved through RCOG’s 2-stage eligibility and booking process; resit candidates do not resubmit degree proof. Part 2 requires passing Part 1 first. Part 3 requires passing Part 2 and an approved Assessment of Training (AoT), for which candidates may apply any time after passing Part 1 (2027 AoT deadlines: 21 January 2027 for May 2027; 22 July 2027 for November 2027). Candidates aiming for the UK Specialist Register are capped at 6 attempts at Part 1 (no cap for non-UK-Specialist-Register candidates) and 6 attempts at Part 2; all candidates are permitted 4 attempts at Part 3 before having to retake Part 2. UK trainees must attempt Part 2 within 7 years of passing Part 1 (pro rata up to 10 years; 10 years for other candidates), and all Part 2 passers must attempt Part 3 within 7 years (pro rata) or retake Part 2.',
    websiteUrl:
      'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-exam-overview/',
    costUsd:
      '2027 fees banded by exam centre country (not candidate residence): Parts 1 & 2 each £589 (UK & Republic of Ireland), £710 (Band A), £613 (Band B; Goods and Services Tax mandated by the Indian tax authority applies to Parts 1 & 2 sat in India from January 2025, not Part 3), £489 (Band C). Part 3: £645 (UK & Republic of Ireland), £1,034 (Band A), £964 (Band B), £707 (Band C). Fees paid at booking are generally forfeited on post-closing withdrawal or non-attendance unless approved under RCOG’s Extenuating Circumstances Policy.',
    descriptionEn:
      'MRCOG is the Royal College of Obstetricians and Gynaecologists’ three-part membership examination for specialty training in obstetrics and gynaecology. Successful completion of all three parts leads to the award of membership of the Royal College of Obstetricians and Gynaecologists (MRCOG) and serves as the essential progression milestone for UK trainee doctors moving from core to higher specialty training (ST6 and ST7), regulated by the General Medical Council (GMC). Part 1 tests basic and applied sciences via computer-based testing (CBT) at Pearson VUE test centres in two 150-minute papers of 100 Single Best Answer (SBA) questions each, held in January and June/July (2027 dates: 19 January and 13 July 2027). Part 2 tests clinical knowledge application via CBT in two 180-minute papers, each containing 50 SBAs (40% of marks) and 50 Extended Matching Questions (EMQs, 60% of marks), held in January and July (2027 dates: 20 January and 14 July 2027). Part 3 is a clinical assessment circuit of 14 twelve-minute tasks (including 2 minutes of reading time per task) combining simulated patient/colleague interactions and structured discussions (including possible linked or writing tasks) across five domains — patient safety, communication with patients and relatives, communication with colleagues, information gathering, and applied clinical knowledge — held in May and November in the UK, overseas venues, and Osler Online remote sittings where applicable (2027 dates: 5–6 & 10–11 May; 10–11 & 15–16 November). Pass marks are standard-set per diet (Ebel’s method for Part 1, Angoff with linear equating for Part 2, and the RCOG procedure for Part 3) with no fixed quota. Booking requires prior eligibility approval (Part 1), an Expression of Interest (Parts 1–2), or an approved Assessment of Training (Part 3). This summary provides general educational information, not UK medical registration, tax, or immigration advice — verify active 2027 booking windows, country bands, and GMC registration rules directly on rcog.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCOG — MRCOG Exam Overview (Parts 1, 2 & 3 Structure and Progression)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-exam-overview/',
      },
      {
        label: 'RCOG — MRCOG Part 1 Key Dates & 2027 Fees (£589 UK/ROI, Bands A–C)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-1/mrcog-part-1-key-dates-and-fees/',
      },
      {
        label: 'RCOG — MRCOG Part 1 Exam Format (2×100 SBAs, 2.5 Hours Each, Pearson VUE CBT)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-1/mrcog-part-1-exam-format/',
      },
      {
        label: 'RCOG — MRCOG Part 1 FAQs (Eligibility, Attestation, 6-Attempt Cap & 7-Year Rule)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-1/faqs/',
      },
      {
        label: 'RCOG — MRCOG Part 2 Key Dates & 2027 Fees (£589 UK/ROI, Bands A–C)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-2/mrcog-part-2-key-dates-and-fees/',
      },
      {
        label: 'RCOG — MRCOG Part 2 Exam Format (2×3 Hours, 50 SBAs 40% & 50 EMQs 60%)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-2/mrcog-part-2-exam-format/',
      },
      {
        label: 'RCOG — MRCOG Part 2 FAQs (6-Attempt Cap, 7/10-Year Part 1–2 & 7-Year Part 2–3 Rules)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-2/faqs/',
      },
      {
        label: 'RCOG — MRCOG Part 3 Key Dates & 2027 Fees (£645 UK/ROI, Bands A–C & AoT Deadlines)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-3/mrcog-part-3-key-dates-and-fees/',
      },
      {
        label: 'RCOG — MRCOG Part 3 Format (14×12-Min Tasks, 5 Domains, Clinical & Lay Examiners)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-3/mrcog-part-3-format/',
      },
      {
        label: 'RCOG — MRCOG Part 3 FAQs (4-Attempt Cap, 7-Year Rule & Osler Online Specs)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-part-3/mrcog-part-3-faqs/',
      },
      {
        label: 'RCOG — Assessment of Training (AoT) Requirement for MRCOG Part 3',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/assessment-of-training-aot/',
      },
      {
        label: 'RCOG — MRCOG Pass Mark & Standard Setting (Ebel, Angoff, Linear Equating & GMC)',
        url: 'https://www.rcog.org.uk/careers-and-training/exams/mrcog-our-specialty-training-exam/mrcog-pass-mark/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'bacb-usa',
    slug: 'bacb-usa',
    shortName: 'BACB BCBA & BCaBA',
    fullName:
      'Board Certified Behavior Analyst (BCBA) & Assistant Behavior Analyst (BCaBA) Examinations',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'general',
    conductingBody: 'Behavior Analyst Certification Board (BACB)',
    frequency:
      'Continuously available year-round by appointment (in-person CBT at authorized Pearson VUE testing sites within a 2-year examination authorization period from application approval; up to 8 attempts with at least 30 days between appointments)',
    mode: 'online',
    duration:
      '4 hours for both the BCBA and BCaBA examinations (includes reviewing Terms and Conditions, navigation tutorial, load time prompt, examination, and any review; breaks are taken on the candidate’s own time)',
    totalMarks:
      'BCBA: 185 multiple-choice questions (175 scored + 10 unscored across 9 content areas / 104 tasks); BCaBA: 175 multiple-choice questions (150 scored + 25 unscored across 9 content areas / 90 tasks); 4 response options with 1 correct answer, equally weighted; criterion-referenced passing score set via the modified Angoff method (pass/fail report issued on site)',
    eligibility:
      'BCBA is a graduate-level certification for independent practitioners (starting January 1, 2027, candidates apply via Pathway 1 — APBA- or ABAI-accredited/recognized master’s degree or higher — or Pathway 2 — master’s degree or higher plus behavior-analytic coursework, alongside supervised fieldwork; check BACB’s 2027 transition guidance). BCaBA is an undergraduate-level certification requiring ongoing BCBA supervision (Pathway 1 ABAI-accredited degree or Pathway 2 behavior-analytic coursework plus fieldwork). Jurisdiction rules (Oct–Nov 2026 BACB Handbooks): BACB accepts new applications from residents of the United States, Canada (excluding Ontario residents, who can no longer apply for RBT/BCaBA or for BCBA/BCBA-D as of June 30, 2026; exams are no longer delivered in Quebec since Nov 1, 2023), and Australia until January 1, 2027 (after which Australian residents can no longer apply for new certification; existing certificants in any country may maintain certification). Examinations are offered in English only. Approved candidates have 2 years and up to 8 attempts (30-day minimum wait between appointments) to pass.',
    websiteUrl: 'https://www.bacb.com/examination-information/',
    costUsd:
      'BCBA (nonrefundable, nontransferable, US currency): USD 245 Certification Application, USD 140 Examination Retake Application, USD 125 Examination Appointment (paid to Pearson VUE). BCaBA: USD 175 Certification Application, USD 120 Examination Retake Application, USD 125 Examination Appointment (paid to Pearson VUE). Pearson VUE rescheduling/cancellation for BCBA and BCaBA (must be at least 48 hours before appointment): USD 0 (31+ days prior), USD 59 (30 to 5 days prior), or USD 69 (5 days to 48 hours prior); no refund or changes within 48 hours. Written certification verification letter: USD 25.',
    descriptionEn:
      'The BACB BCBA & BCaBA examinations assess entry-level competence in applied behavior analysis for graduate and undergraduate practitioner certification. Administered by the Behavior Analyst Certification Board (BACB) through authorized Pearson VUE testing centers in computer-based testing (CBT) mode, both exams are offered in English only and are continuously available year-round once a candidate’s certification application is approved. The Board Certified Behavior Analyst (BCBA) examination lasts 4 hours and presents 185 multiple-choice questions (175 scored and 10 unscored) covering 9 content areas and 104 tasks for independent graduate-level practitioners; the Board Certified Assistant Behavior Analyst (BCaBA) examination lasts 4 hours and presents 175 multiple-choice questions (150 scored and 25 unscored) covering 9 content areas and 90 tasks for undergraduate-level practitioners who practice under ongoing BCBA supervision. Every question has four options with one correct answer, all scored items are equally weighted, and passing scores are criterion-referenced using the modified Angoff method. Approved candidates receive a 2-year examination authorization period with up to 8 attempts and a mandatory 30-day wait between appointments; on-site pass/fail reports are issued immediately, certification numbers appear in the BACB portal within 24 hours, and new certificants appear in the Certificant Registry within 48 hours. Beginning January 1, 2027, updated 2027 BCBA and BCaBA eligibility requirements take effect alongside jurisdiction changes (Ontario BCBA applications closed June 30, 2026, and Australia applications close January 1, 2027, while existing certificants may continue maintaining credentials on a 2-year recertification cycle requiring 32 CEUs for BCBA or 20 CEUs for BCaBA). This summary provides general educational information, not US state licensure or immigration advice — confirm active 2027 transition rules, Pearson VUE fees, and state licensing-board requirements directly on bacb.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'BACB — Examination Information (BCBA 185 Qs / BCaBA 175 Qs, 4 Hours, Pearson VUE & Reschedule Fees)',
        url: 'https://www.bacb.com/examination-information/',
      },
      {
        label: 'BACB — Board Certified Behavior Analyst (BCBA) Overview & 2027 Requirements Transition',
        url: 'https://www.bacb.com/bcba/',
      },
      {
        label: 'BACB — Board Certified Assistant Behavior Analyst (BCaBA) Overview & 2027 Requirements',
        url: 'https://www.bacb.com/bcaba/',
      },
      {
        label: 'BACB — Board Certified Behavior Analyst (BCBA) Handbook (Updated Nov 2026: Fees, 2-Year Auth, Angoff & Recertification, PDF)',
        url: 'https://www.bacb.com/wp-content/uploads/2026/10/BCBAHandbook_261109-a.pdf',
      },
      {
        label: 'BACB — Board Certified Assistant Behavior Analyst (BCaBA) Handbook (Updated Oct 2026: Fees, 150 Scored/25 Unscored & 20 CEUs, PDF)',
        url: 'https://www.bacb.com/wp-content/uploads/2026/10/BCaBAHandbook_261028-a.pdf',
      },
      {
        label: 'BACB — Application Processing Updates',
        url: 'https://www.bacb.com/application-processing-updates/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'cetp-canada',
    slug: 'cetp-canada',
    shortName: 'CETP',
    fullName:
      'Canadian Entry-to-Practice Examinations in Audiology and Speech-Language Pathology',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Speech-Language & Audiology Canada (SAC)',
    frequency:
      'Three sittings per year (March, July, and November — confirmed 2027 exam dates: 9 March 2027 [enrollment 15 Dec 2026–12 Jan 2027], 6 July 2027 [enrollment 13 Apr–11 May 2027], and 9 November 2027 [enrollment 17 Aug–14 Sep 2027])',
    mode: 'online',
    duration:
      '3 hours 45 minutes total (Part 1: 90 questions in 2 hours; Part 2: 80 questions in 1 hour 45 minutes; candidates must submit Part 1 before starting Part 2)',
    totalMarks:
      '170 multiple-choice questions (4 response options, 1 correct answer; individual items and case-based scenarios with 4–5 MCQs each; no “all of the above” or negative-choice questions); standardized score scale 100 to 550 with a fixed pass mark of 330 (modified Angoff standard setting; Pass/Fail result released in 4–6 weeks)',
    eligibility:
      'Eligibility to write the CETP Examination in Audiology (AUD) or Speech-Language Pathology (SLP) is determined by the provincial regulatory body where the candidate plans to practice. Graduates of Canadian-accredited master’s programs in eligible provinces may enroll conditionally if they complete all academic and clinical requirements before the exam date, write their first attempt within 12 months of confirmed program completion, and have their Program Director submit confirmation before the enrollment deadline. Repeat writers, Canadian graduates writing more than 12 months after completion, and all internationally educated applicants (including US graduates) must obtain direct eligibility confirmation from their provincial regulatory body at least 21 days before the exam date (otherwise enrollment is cancelled with a full refund). Offered in English and French, with an in-exam toggle between both languages for reference.',
    websiteUrl: 'https://cetpexams.ca/writing-the-cetp-exams/',
    costUsd:
      'CAD 1,325 including tax (effective April 1, 2026). Full refund for standard cancellations submitted 21+ calendar days before the exam date (or 10+ days on approved compassionate grounds; deferrals only within 10 days). Hand re-score request: CAD 65 within 10 calendar days of results release (by Visa or Mastercard). Resending previously issued CETP documents: CAD 25 (effective January 1, 2026).',
    descriptionEn:
      'The CETP Examinations are Canada’s entry-to-practice exams in audiology and speech-language pathology administered by Speech-Language & Audiology Canada. Written online through Meazure Learning either at an invigilated Canadian exam centre or from home via Live Remote Proctoring (ProctorU), the exams are held three times per year with confirmed 2027 sittings on 9 March, 6 July, and 9 November 2027. Candidates select English or French at enrollment and may toggle between both language versions during the test for reference. Each 3-hour-45-minute examination comprises 170 four-option multiple-choice questions split into Part 1 (90 questions, 2 hours) and Part 2 (80 questions, 1 hour 45 minutes), combining standalone items and case-based scenarios without negative-choice or “all of the above” options. Raw scores are standardized onto a 100–550 scale using the modified Angoff method with a fixed pass mark of 330, and Pass/Fail results are emailed 4 to 6 weeks after testing. Effective April 1, 2026, the enrollment fee is CAD 1,325 (including tax), with a CAD 65 hand re-score option within 10 days of results release and a CAD 25 fee for resending CETP documents; documented disability or health testing accommodations must be submitted before the enrollment deadline, and delivery-mode switches close 4 weeks before exam day. Eligibility and repeat-attempt rules are set by the provincial regulatory body in the province where the applicant intends to practice (with a 12-month conditional-enrollment first-attempt pathway for graduates of Canadian-accredited master’s programs). This summary provides general educational information, not Canadian provincial licensure or immigration advice — confirm provincial eligibility rules, active enrollment windows, and technical readiness requirements directly on cetpexams.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'SAC — Writing the CETP Exams (Eligibility, CAD 1,325 Fee, 2027 Dates, Format & Meazure Learning)',
        url: 'https://cetpexams.ca/writing-the-cetp-exams/',
      },
      {
        label: 'SAC — After the CETP Exams (4–6 Week Results, 100–550 Scale, 330 Pass Mark, CAD 65 Re-score & Appeals)',
        url: 'https://cetpexams.ca/after-the-cetp-exams/',
      },
      {
        label: 'SAC — Preparing for the CETP Exams',
        url: 'https://cetpexams.ca/preparing-for-the-cetp-exams/',
      },
      {
        label: 'SAC — CETP Exams Practice Questions',
        url: 'https://cetpexams.ca/cetp-exams-practice-questions/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'telc-deutsch-c1-hochschule',
    slug: 'telc-deutsch-c1-hochschule',
    shortName: 'telc Deutsch C1 Hochschule',
    fullName:
      'German University Language Examination at CEFR Level C1 (telc gGmbH)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'telc gGmbH',
    frequency:
      'Scheduled regularly year-round by registered telc examination centres (and on request where offered; centres must register exams with telc 14 days before the test date; written and oral parts must take place within 7 days of each other if not on the same day)',
    mode: 'both',
    duration:
      'Written examination: Reading (3 parts) and Language Elements (1 part) 90 minutes, followed by a 20-minute break, Listening (3 parts) approx. 40 minutes, and Writing (1 part) 70 minutes; Oral examination (Speaking, 3 parts, usually 2 participants): 20 minutes preparation time plus approx. 16 minutes speaking',
    totalMarks:
      'Assesses all four language skills at CEFR level C1 across a receptive component (Reading, Language Elements, and Listening via multiple-choice and matching tasks) and a productive component (Writing and Speaking); may be taken as a partial examination (written or oral part separately)',
    eligibility:
      'Open to prospective university students, academic applicants, and adult learners seeking proof of German proficiency at CEFR level C1 for German-taught higher education and academic work; candidates may prepare through language courses or self-study and register at a licensed telc examination centre. Candidates may repeat the examination as often as desired (full or partial exam depending on the exam level), and accessible examination arrangements are available through examination centres subject to special registration deadlines. Dictionaries, textbooks, notes, and electronic devices are not permitted in the examination room.',
    websiteUrl:
      'https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-c1-university/',
    costUsd:
      'Set independently by each licensed telc examination centre (telc gGmbH does not publish a single central candidate fee; confirm fees, registration cutoffs, and digital vs. paper availability directly with your chosen examination centre).',
    descriptionEn:
      'telc Deutsch C1 Hochschule is a CEFR level C1 German language examination confirming advanced proficiency for German university study and academic work. Administered by telc gGmbH (a full member of the Association of Language Testers in Europe, ALTE) through licensed examination centres worldwide, the exam is offered in digital, hybrid, and paper-based formats and may also be taken as a partial examination. The written examination tests Reading (3 parts) and Language Elements (1 part) in 90 minutes, followed by a 20-minute break, Listening (3 parts, approx. 40 minutes), and Writing (1 part, 70 minutes). The oral examination (Speaking, 3 parts) typically pairs two candidates with 20 minutes of preparation time and approximately 16 minutes of direct exchange; if scheduled on separate days, no more than 7 days may separate the written and oral parts. Beginning in March and April 2026, telc rolled out its DIGItelc 2.0 platform for digital testing (with licensed examiners and coordinators from April 1, 2026), and from the first quarter of 2026 fully digital PDF certificates protected by a qualified digital signature and verifiable in the online telc verification portal became the standard results format (paper certificates bearing a QR code also verify online). Examination dates and fees are set locally by each registered examination centre (which must register sittings with telc 14 days in advance), and candidates may repeat the exam as often as desired. This summary provides general educational information, not German university admission or visa advice — verify accepted certificate formats, score requirements, and centre fees directly on telc.net and with each admitting university.',
    collegesAccepting: [],
    sources: [
      {
        label: 'telc — telc Deutsch C1 Hochschule (Structure, Timings, Digital/Hybrid/Paper & Partial Exam)',
        url: 'https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-c1-university/',
      },
      {
        label: 'telc — Language Examinations Support & FAQ (Centre Fees, 14-Day Registration, Unlimited Repeats & 7-Day Rule)',
        url: 'https://www.telc.net/en/language-examinations/language-examinations-support-faq/',
      },
      {
        label: 'telc — Digital telc Exams with DIGItelc 2.0 (March–April 2026 Rollout)',
        url: 'https://www.telc.net/en/language-examinations/digital-telc-exams-with-digitelc-20/',
      },
      {
        label: 'telc — telc Zertifikate DIGITAL (Q1 2026 Digital PDF Standard & Online Verification Portal)',
        url: 'https://www.telc.net/en/language-examinations/telc-zertifikate-digital/',
      },
      {
        label: 'telc — German Certificate Examinations Overview (CEFR A1–C2)',
        url: 'https://www.telc.net/en/language-examinations/certificate-exams/german/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'aoac-osteopathy-australia',
    slug: 'aoac-osteopathy-australia',
    shortName: 'AOAC Osteopathy Assessment',
    fullName:
      'Australian Osteopathic Accreditation Council (AOAC) Overseas Qualified Osteopaths Assessment',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australian Osteopathic Accreditation Council (AOAC)',
    frequency:
      'Twice yearly for clinical/written stages (Standard Pathway Stage 2 Written: first week of March & September [Stage 1 desktop must finish before 5 Dec & 5 Jun]; Stage 4 Face-to-Face Clinical in Melbourne: generally last week of February & August; Stage 1 desktop up to 10 working days; Competent Authority & Skilled Migration applications processed year-round)',
    mode: 'both',
    duration:
      'Standard Pathway: Stage 2 Written Examination 3 hours; Stage 3 Online Practical Assessment 2 hours (2 simulated patient consultations); Stage 4 Face-to-Face Practical Assessment in Melbourne (120-minute OSCE with simulated patient plus 3 consultations with actual patients); Stage 5 Online Open Book Examination (multiple-choice)',
    totalMarks:
      'Standard Pathway Stage 2 Written covers safe osteopathy practice and evidence-informed treatment/management across 3 sections (Section 1 single best response MCQs, Section 2 EMQs, Section 3 MCQs on patient case vignettes); Stage 3 evaluates clinical reasoning across 2 simulated consultations; Stage 4 assesses observed clinical competence in a 120-minute OSCE plus 3 real patient consultations; Stage 5 / Competent Authority OBE is an online MCQ exam based on AOAC’s overseas-graduate practice guide',
    eligibility:
      'Standard Pathway Assessment (SPA): open to candidates from any country holding an osteopathic qualification benchmarked as academically equivalent to an Australian or New Zealand Bachelor degree. Non-exempt candidates must meet English language requirements — IELTS Academic minimum 7 in each of the four components or an OET overall pass with grades A or B only in each component (generally obtained within 3 years prior to applying), unless secondary and tertiary osteopathy education were taught and assessed in English in Australia, Canada, New Zealand, Republic of Ireland, South Africa, UK, or USA. Stage 4 candidates must hold Limited Registration from the Osteopathy Board of Australia before sitting. Competent Authority Pathway (CAP): restricted to osteopaths holding current General Osteopathic Council (UK) registration who completed an approved UK degree (Form 1B + online OBE, followed by Provisional Registration and 6 months of supervised practice). General Skilled Migration (GSM/ESM, ANZSCO 252112): separate Form 1A desktop skills assessment (up to 15 working days) requiring either current unconditional Osteopathy Board of Australia registration or a recognized registrable Australian osteopathy qualification.',
    websiteUrl:
      'https://osteopathiccouncil.org.au/qualification-skills-assessment/standard-pathway-assessment-for-registration-in-australia/',
    costUsd:
      'Non-refundable fees in Australian Dollars (subject to change without notice): Standard Pathway Stage 1 Initial Assessment AUD 565.50, Stage 2 Written Examination AUD 1,236, Stage 3 Online Practical Assessment AUD 1,030, Stage 4 Face-to-Face Practical Assessment AUD 2,575, Stage 5 Open Book Exam AUD 565.50 (re-sits incur the full prescribed stage fee). Competent Authority Pathway (CAP): AUD 1,802.50. Skilled Migration Skills Assessment (ANZSCO 252112): AUD 566.50. Appeals: Category 1 AUD 154.50, Categories 2 & 3 AUD 257.50, Category 4 AUD 1,030. Osteopathy Board of Australia registration fees are payable separately.',
    descriptionEn:
      'The AOAC Osteopathy Assessment evaluates overseas-qualified osteopaths’ clinical knowledge and skills for practitioner registration in Australia. Conducted by the Australian Osteopathic Accreditation Council (AOAC) under the National Law, the framework offers two registration assessment pathways plus a separate skilled migration assessment. The five-stage Standard Pathway Assessment (SPA) serves overseas graduates from any country holding a qualification equivalent to an Australian or New Zealand Bachelor degree, beginning with Stage 1 desktop verification via Form 1C (up to 10 working days, AUD 565.50) and Stage 2, a three-hour written exam of MCQs, EMQs, and case-vignette MCQs held in the first week of March and September (AUD 1,236, requiring Stage 1 completion prior to 5 December or 5 June). Stage 3 is a two-hour online practical assessment of two simulated patient consultations completed from home or workplace (AUD 1,030), followed by Stage 4, a face-to-face clinical assessment held only at Victoria University’s clinic in Melbourne in late February and August comprising a 120-minute simulated-patient OSCE and three real patient consultations (AUD 2,575, requiring Osteopathy Board of Australia Limited Registration). Candidates who pass Stages 1–4 complete Stage 5, an online Open Book Examination (AUD 565.50). Osteopaths who trained in the UK and hold current General Osteopathic Council (GOsC) registration may use the Competent Authority Pathway (CAP: Form 1B + online OBE, AUD 1,802.50, followed by 6 months of supervised Provisional Registration). Separately, AOAC conducts ANZSCO 252112 migration skills assessments (Form 1A, up to 15 working days, AUD 566.50) for General Skilled Migration and Employer Sponsored Migration applicants. This summary provides general educational information, not Australian health-practitioner registration or migration advice — verify current fees, English standards (Ahpra), and Department of Home Affairs visa rules directly on osteopathiccouncil.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'AOAC — Standard Pathway Assessment for Registration in Australia (5 Stages, Melbourne Venue, Fees & English)',
        url: 'https://osteopathiccouncil.org.au/qualification-skills-assessment/standard-pathway-assessment-for-registration-in-australia/',
      },
      {
        label: 'AOAC — Competent Authority Pathway Assessment (UK GOsC Eligibility, AUD 1,802.50, OBE & 6-Month Supervision)',
        url: 'https://osteopathiccouncil.org.au/qualification-skills-assessment/competent-authority-pathway-assessment-for-registration-in-australia/',
      },
      {
        label: 'AOAC — Assessment for General Skilled Migration to Australia (ANZSCO 252112, Form 1A, 15 Days & AUD 566.50)',
        url: 'https://osteopathiccouncil.org.au/qualification-skills-assessment/assessment-for-general-skilled-migration-to-australia/',
      },
      {
        label: 'AOAC — Qualification and Skills Assessment Overview',
        url: 'https://osteopathiccouncil.org.au/qualification-skills-assessment/',
      },
      {
        label: 'AOAC — Qualification & Skills Assessment FAQ (Document Certification, OBE & GOsC Currency)',
        url: 'https://osteopathiccouncil.org.au/qualification-skills-assessment/faq/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'peb-singapore',
    slug: 'peb-singapore',
    shortName: 'PEB Singapore FEE & PPE',
    fullName:
      'Professional Engineers Board Singapore Fundamentals (FEE) & Practice of Professional Engineering (PPE) Examinations',
    region: 'east-southeast-asia',
    domain: 'engineering',
    conductingBody: 'Professional Engineers Board Singapore (PEB)',
    frequency:
      'Once a year per examination (FEE 2027: 6 Jan 2027 for Civil & Chemical, 7 Jan 2027 for Electrical & Mechanical — next FEE tentatively Jan 2028 with apps opening Jul 2027; PPE 2026: 9 Oct 2026 — next PPE scheduled Sep 2027 with apps opening Mar 2027)',
    mode: 'offline',
    duration:
      'FEE: Part 1 is 3 hours 10 minutes (9:00 am–12:10 pm) and Part 2 is 3 hours 10 minutes (2:00 pm–5:10 pm), each including 10 minutes reading time; PPE: Part 1 (Common paper) is 2 hours 10 minutes and Part 2 (Branch paper) is 4 hours 10 minutes',
    totalMarks:
      'Both FEE and PPE are open-book written examinations graded strictly Pass/Fail (no numeric scores or marks released). FEE Part 1: 40 MCQs; FEE Part 2: answer 5 of 9 questions (Civil) or 5 of 7 (Electrical, Mechanical, Chemical). PPE Part 1 (Common paper): 10 compulsory MCQs + 3 of 5 essay questions; PPE Part 2: 5 of 8 questions (Civil/Electrical) or 1 compulsory + 4 of 7 (Mechanical/Chemical). Civil papers accept Eurocodes (and Singapore Annexes / AASHTO for FEE transportation), not Singapore/British Standards.',
    eligibility:
      'PEB registers Professional Engineers in chemical, civil, electrical, and mechanical engineering. Full registration requires an approved degree listed in the Professional Engineers (Approved Qualifications) Notification 2009 (or an unapproved undergraduate degree supplemented by a Master’s in the same branch from NTU, NUS, or SIT, or a PEB-approved PhD), at least 4 years of relevant practical experience, passing both FEE and PPE, and passing a registration interview. FEE eligibility: final-year students in a full-time 4-year (or equivalent Board-approved) undergraduate engineering degree, or graduates holding a listed/accepted engineering qualification. PPE eligibility: passing FEE plus at least 2 years 6 months of relevant practical engineering experience in the target branch. No exam exemptions are granted for years of experience, overseas registration, or professional memberships; distance-learning and twinning degrees are generally not accepted.',
    websiteUrl: 'https://www1.peb.gov.sg/peregistration/requirements/',
    costUsd:
      'FEE application fee: SGD 350 (non-refundable for accepted candidates; FEE 2027 brochure). PPE application fee: SGD 450 (PPE 2026 brochure). Applications and e-payments are submitted online via the PEB portal only (postal or hard-copy applications are not accepted).',
    descriptionEn:
      'The PEB Singapore FEE and PPE are statutory open-book engineering examinations required for registration as a Professional Engineer in Singapore. Conducted annually by the Professional Engineers Board Singapore (PEB) across chemical, civil, electrical, and mechanical engineering, both exams are in-person open-book written papers at a PEB-designated Singapore venue, and results are issued strictly Pass/Fail with no marks disclosed. The Fundamentals of Engineering Examination (FEE, SGD 350) tests core and elective undergraduate engineering principles across Part 1 (3 hours 10 minutes, 40 MCQs) and Part 2 (3 hours 10 minutes, 5 of 9 questions for Civil or 5 of 7 for Electrical, Mechanical, and Chemical); FEE 2027 runs 6–7 January 2027 (results April 2027), with the next FEE tentatively scheduled for January 2028 (applications expected to open July 2027). The Practice of Professional Engineering Examination (PPE, SGD 450, where candidates may bring their own reference materials and calculators as necessary) tests professional engineering practice and Singapore regulatory rules for candidates who have passed FEE and gained at least 2 years 6 months of relevant branch experience, spanning Part 1 (2 hours 10 minutes: 10 compulsory MCQs + 3 of 5 essays) and Part 2 (4 hours 10 minutes: 5 of 8 questions for Civil/Electrical or 1 compulsory + 4 of 7 for Mechanical/Chemical); the next PPE is scheduled for September 2027 (applications starting March 2027). Passing only one PPE part grants an exemption from that part if the candidate resits within 3 years from the result date. Hard-copy written appeals must reach PEB within 2 weeks of the result letter, and disability accommodation requests at least 6 weeks before exam day. This summary provides general educational information, not Singapore statutory registration or immigration advice — confirm approved degree lists, Eurocode rules, and portal deadlines directly on peb.gov.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'PEB Singapore — PE Registration Requirements (4 Branches, 4 Years Experience, FEE, PPE & Interview)',
        url: 'https://www1.peb.gov.sg/peregistration/requirements/',
      },
      {
        label: 'PEB Singapore — Apply for FEE (6–7 Jan 2027 Dates & Tentative Jan 2028 / Jul 2027 Cycle)',
        url: 'https://www1.peb.gov.sg/peregistration/apply4fee/',
      },
      {
        label: 'PEB Singapore — Fundamentals of Engineering Examination (FEE) 2027 Brochure (SGD 350, Open-Book Format & Appeals, PDF)',
        url: 'https://file.go.gov.sg/fee2027brochure.pdf',
      },
      {
        label: 'PEB Singapore — Apply for PPE (Oct 2026 & Next Sep 2027 / Mar 2027 Application Cycle)',
        url: 'https://www1.peb.gov.sg/peregistration/apply4ppe/',
      },
      {
        label: 'PEB Singapore — Practice of Professional Engineering Examination (PPE) 2026 Brochure (SGD 450, Format & 3-Year Exemption, PDF)',
        url: 'https://isomer-user-content.by.gov.sg/422/f5694904-af42-495b-a9d4-718b7ce16fa1/FINAL_PPE_2026_Exam_Brochure_19032026.pdf',
      },
      {
        label: 'PEB Singapore — Practice of Professional Engineering Examination (PPE) Overview (2.5 Years Experience)',
        url: 'https://www1.peb.gov.sg/peregistration/ppe/',
      },
      {
        label: 'PEB Singapore — Registration & Examination FAQ (NUS/NTU/SIT Master’s Supplement & No Exemptions)',
        url: 'https://www1.peb.gov.sg/faq/',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
