import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 30C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 261 -> 267 exams):
 *   1. frcpath-uk     — Fellowship of the Royal College of Pathologists (Part 1 & Part 2) [UK & Ireland]
 *   2. boc-atc-usa    — Board of Certification (BOC) Athletic Trainer Certification Examination [USA]
 *   3. camlpr-canada  — CAMLPR Medical Laboratory Technologist Fields-of-Practice Examinations [Canada]
 *   4. plida-italy    — PLIDA Italian Language Proficiency Certification (CEFR A1–C2) [Europe]
 *   5. ncnz-iqn-nz    — Nursing Council of New Zealand Internationally Qualified Nurses (IQN) Exams [Australia & New Zealand]
 *   6. omsb-oman      — Oman Medical Specialty Board (OMSB) Occupational Classification Examinations [Middle East]
 *
 * Every fact, statutory clause, fee, timetable, attempt cap, currency window, and URL was verified
 * directly against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official Tier-1 regulator HTML and PDF sources on 2026-12-15.
 */
export const WAVE30C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'frcpath-uk',
    slug: 'frcpath-uk',
    shortName: 'FRCPath',
    fullName:
      'Fellowship of the Royal College of Pathologists (FRCPath Part 1 & Part 2)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'The Royal College of Pathologists (RCPath)',
    frequency:
      'Held twice yearly in Spring and Autumn sittings (Spring 2027 applications close Monday 4 January; no late applications accepted)',
    mode: 'online',
    duration:
      'Two sequential postgraduate specialty stages: Part 1 written papers last 6 hours (09:30–12:30 and 13:30–16:30 UK time) and MCQ/EMQ papers last 3 hours (13:30–16:30), delivered digitally via Risr software at British Council in-person test centres from Autumn 2026; Part 2 specialty practical, oral, and written-project formats vary by pathology discipline',
    totalMarks:
      'Specialty-specific assessment standard set by RCPath across more than 20 pathology specialties; passing Part 1 alone allows application for Diplomate membership and entry to Part 2 (it is not a standalone qualification), whereas passing both Part 1 and Part 2 confers Fellowship (FRCPath) demonstrating competence for unsupervised practice',
    eligibility:
      'Medical trainees are generally advised to attempt FRCPath Part 1 after at least one year of specialty training; non-medical applicants require Council-approved qualifications such as veterinary qualifications or a first- or second-class Honours degree in an appropriate science subject (candidates should confirm training-length rules in their specialty regulations with their Educational Supervisor or sponsor, as RCPath does not assess individual eligibility before application). Entry to Part 2 requires passing Part 1 in the relevant specialty and completing required specialty training. No exemptions are granted from any part of FRCPath. Candidates are allowed four attempts per component (six Part 1 attempts only for candidates who first sat in or before Autumn 2004); additional attempts require Educational Supervisor submission to the Mitigating Circumstances Panel and College Council at least eight weeks before Council meets. Candidates should normally make a first attempt at Part 2 within seven years of passing Part 1 (extensions require a CV, continuing training/CPD evidence, and a supervisor support letter).',
    websiteUrl: 'https://www.rcpath.org/trainees/examinations.html',
    descriptionEn:
      'FRCPath is the Royal College of Pathologists’ two-part UK postgraduate Fellowship examination across more than 20 pathology specialties. Developed and delivered by The Royal College of Pathologists (covering specialties including Histopathology, Haematology, Medical Microbiology, Clinical Biochemistry, Immunology, Virology, Genetics, Medical Genetics, Neuropathology, Forensic Pathology, Paediatric Pathology, Toxicology, Transfusion Science, and Veterinary Pathology), passing both Part 1 and Part 2 contributes to the General Medical Council (GMC) Certificate of Completion of Training (CCT) for NHS consultant eligibility and may also support Certificate Confirming Eligibility for Specialist Registration (CESR) applications. From Autumn 2026, Part 1, Certificate, and Diploma written examinations are delivered digitally via Risr software with in-person invigilation at British Council centres in the UK and Ireland (London, Manchester, Edinburgh, Bristol, and Dublin) and approved overseas venues (including New Delhi, Karachi, Colombo, Yangon, rotating Singapore [autumn] / Hong Kong [spring], and rotating Amman/Qatar/Kuwait centres — note that from Spring 2027, Part 1 fees at the New Delhi centre are subject to Indian Sales Tax [GST]). Results are emailed directly to candidates by midday on the published release date (never by telephone), with no exemptions and a standard cap of four attempts per component plus a seven-year window from Part 1 to first Part 2 attempt. This summary provides general educational guidance, not UK medical registration, tax, or immigration advice — confirm active 2027 fees, specialty regulations, and GMC requirements directly on rcpath.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCPath — Examinations Hub (Spring 2027 Deadline & 23 Pathology Specialties)',
        url: 'https://www.rcpath.org/trainees/examinations.html',
      },
      {
        label: 'RCPath — Examinations by Specialty (Specialty Directory)',
        url: 'https://www.rcpath.org/trainees/examinations/examinations-by-specialty.html',
      },
      {
        label: 'RCPath — Examination News and Dates (Risr British Council Centres & Spring 2027 New Delhi GST)',
        url: 'https://www.rcpath.org/trainees/examinations/examinations-latest-news-and-calendar.html',
      },
      {
        label: 'RCPath — Regulations, Guidelines and Policies (Status of FRCPath, CCT & CESR)',
        url: 'https://www.rcpath.org/trainees/examinations/regulations-and-guidelines.html',
      },
      {
        label: 'RCPath — Apply and Pay Online (4-Attempt Limit & Mitigating Circumstances Process)',
        url: 'https://www.rcpath.org/trainees/examinations/exam-apply-and-pay-online.html',
      },
      {
        label: 'RCPath — Examination Results (Email Release Policy & Deanery Reporting)',
        url: 'https://www.rcpath.org/trainees/examinations/examination-results.html',
      },
      {
        label: 'RCPath — Examinations Frequently Asked Questions (Eligibility, 7-Year Window & Exam Hours)',
        url: 'https://www.rcpath.org/trainees/examinations/regulations-and-guidelines/frequently-asked-questions.html',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'boc-atc-usa',
    slug: 'boc-atc-usa',
    shortName: 'BOC ATC',
    fullName:
      'Board of Certification (BOC) Athletic Trainer Certification Examination',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Board of Certification (BOC)',
    frequency:
      'Five 2-week testing windows per year (2027 windows: Jan 2–16, Mar 20–Apr 3, May 22–Jun 5, Jul 24–Aug 7, and Oct 2–16, 2027; deadlines at 5 p.m. CT)',
    mode: 'online',
    duration:
      'Four hours to complete 175 scored and unscored (experimental) computer-based items at proctored Meazure Learning testing centers',
    totalMarks:
      'Scored by Meazure Learning on a 200 to 800 scale with a minimum passing score of 500 (equally weighted scored items with no negative marking; results post in the candidate’s BOC profile within 2–4 weeks after the testing window closes)',
    eligibility:
      'Candidates must either complete (or be enrolled in the final semester/quarter of) an entry-level athletic training education program accredited by the Commission on Accreditation of Athletic Training Education (CAATE) with confirmation from the recognized program director, or hold current credentialing from an International Arrangement (IA) partner organization — Athletic Rehabilitation Therapy Ireland (ARTI), British Association of Sport Rehabilitators (BASRaT), or Canadian Athletic Therapists Association (CATA) — with credentials evaluation via International Consultants of Delaware, Inc. (ICD) (allow at least 10 weeks for IA processing). CAATE and CATA candidates may schedule only in the United States or Canada; ARTI candidates may test in Ireland, Canada, or the United States; BASRaT candidates may test in the UK, Canada, or the United States; UCJC candidates may test in Spain, Canada, or the United States. ADA accommodation requests must be received by 5 p.m. CT on the registration deadline date. BOC permits an unlimited number of exam retakes within one year of the date exam results are posted, subject to any state regulatory agency attempt limits.',
    websiteUrl: 'https://bocatc.org/candidates/',
    costUsd:
      'Non-refundable Exam Application Fee (Form AT102): USD 75 (NATA members), USD 100 (non-NATA members or reinstatement by exam), or USD 125 (International Arrangement); plus Exam Fee (Form AT103, first-time and retake): USD 375 (US or Canada) or USD 495 (USD 375 + USD 120 international surcharge outside US/Canada)',
    descriptionEn:
      'BOC ATC is the US national certification examination for athletic trainers administered by the Board of Certification at Meazure Learning centers. Aligned to the BOC Practice Analysis, 8th Edition (PA8), the 4-hour computer-based examination contains 175 scored and unscored (experimental) items combining Stand-Alone questions (multiple choice, multi-select, drag-and-drop, and hot spot) and scenario-based Focused Testlets. Exams run across five annual two-week windows (2027 windows: January 2–16, March 20–April 3, May 22–June 5, July 24–August 7, and October 2–16, 2027), with applications (Form AT102), approved registrations and payment (Form AT103), and ADA accommodation requests due by 5 p.m. Central Time on each published deadline. Applicants pay a non-refundable Exam Application Fee with Form AT102 (USD 75 for NATA members, USD 100 for non-NATA members or reinstatement by exam, or USD 125 under the International Arrangement) plus a Form AT103 Exam Fee (first-time and retake) of USD 375 in the United States or Canada or USD 495 outside the US and Canada (USD 375 fee plus USD 120 international surcharge; USD 25 return ACH fee). Scores are reported on a 200–800 scale (minimum passing score 500) within two to four weeks after the testing window closes, and BOC allows unlimited exam retakes within one year of posted results. BOC explicitly notes that earning BOC certification does not guarantee a license to practice athletic training in any U.S. state — verify state regulatory statutes, 2027–2028 Candidate Handbook rules, and ongoing certification maintenance directly on bocatc.org. This summary provides general educational guidance, not U.S. state licensure or immigration advice.',
    collegesAccepting: [],
    sources: [
      {
        label: 'BOC — Candidate Process to Become a Certified Athletic Trainer (Eligibility, 2027 Windows, 175 Items, 4 Hours, 500 Passing Score & AT102/AT103 Fees)',
        url: 'https://bocatc.org/candidates/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'camlpr-canada',
    slug: 'camlpr-canada',
    shortName: 'CAMLPR',
    fullName:
      'CAMLPR Medical Laboratory Technologist Fields-of-Practice Examinations',
    region: 'canada',
    domain: 'medicine',
    conductingBody:
      'Canadian Alliance of Medical Laboratory Professionals Regulators (CAMLPR)',
    frequency:
      'Four exam sessions in 2027 (Jan 25–Feb 5, Mar 15–26, Jun 21–Jul 2, and Oct 25–Nov 5, 2027); payment due 11:59 p.m. ET Sunday two weeks prior to session start',
    mode: 'online',
    duration:
      'Individual fields: 60 MCQs in 60 minutes (1 hour) for standard fields or 120 MCQs in 120 minutes with one 15-minute break (2.25 hours) for Cytology. Bundles include 15-minute breaks between fields: MLT Clinical Genetics (2.25 hours), MLT Core Lab or Diagnostic Cytology (3.5 hours), MLT Core Lab & Clinical Microbiology (4.75 hours), and MLT General (6 hours), delivered in person on computers at Prometric centres in Canada',
    totalMarks:
      'Single-best-response multiple-choice questions (including image and case-study items; ~60% declarative, ~40% practical) worth 1 point each; each field of practice is scored separately against an Angoff-method passing (cut) score set by subject-matter experts (results release ~30 days post-session)',
    eligibility:
      'Required for entry-to-practice MLT applicants across 11 participating Canadian jurisdictions (Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Prince Edward Island, Saskatchewan, British Columbia, Northwest Territories, Nunavut, and Yukon) plus Alberta for Clinical Genetics and Diagnostic Cytology (Québec uses OPTMQ; Alberta uses CMLTA for the five general fields). Canadian graduates of HSO EQual-approved MLT programmes writing within 24 months of completion register directly (effective March 1, 2026); internationally educated MLTs (IEMLTs), non-traditionally educated applicants (e.g. related BSc/MSc/PhD), and Canadian graduates over 24 months post-graduation must first complete a CAMLPR Prior Learning Assessment (PLA) and any required Education Plan (effective November 1, 2025). Maximum three attempts per field of practice within 12 months of eligibility confirmation (one-time extraordinary-circumstances 12-month extension available subject to review and fee).',
    websiteUrl: 'https://camlpr.org/become-an-mlt/fields-of-practice-exams/',
    costUsd:
      'CAD 175 Account Creation; PLA CAD 900 (CAD 950 from Jan 1, 2027); Exams: CAD 505 single field (Cytology CAD 685), CAD 685 Clinical Genetics, CAD 860 Core Lab or Diagnostic Cytology, CAD 1,035 Core Lab & Micro, CAD 1,145 MLT General (excl. tax)',
    descriptionEn:
      'CAMLPR Fields-of-Practice Examinations are Canada’s entry-to-practice Medical Laboratory Technologist (MLT) assessments across 11 jurisdictions. Administered by the Canadian Alliance of Medical Laboratory Professionals Regulators under its Flexible Pathways framework, candidates may sit individual assessments across eight fields (Clinical Chemistry, Hematology, Transfusion Medicine [Science], Clinical Microbiology, Histology, Cytology [Gynecologic and Non-gynecologic], Cytogenetics, and Molecular Diagnostics) or five discounted same-day bundles (MLT Core Lab, MLT Core Lab & Clinical Microbiology, MLT General, MLT Diagnostic Cytology, and MLT Clinical Genetics). Five general fields are offered in English and French, while Cytology, Cytogenetics, and Molecular Diagnostics are offered in English. Having suspended remote proctoring from the October 2026 session onward, CAMLPR delivers all examinations in person on computers at Prometric test centres in Canada across four 2027 windows (Jan 25–Feb 5, Mar 15–26, Jun 21–Jul 2, and Oct 25–Nov 5, 2027). Candidates sitting bundled exams are scored separately in each field using an Angoff passing standard and may pursue registration in passed fields while retaking remaining fields (up to three attempts per field within 12 months of eligibility confirmation). Published CAD fees (excluding taxes) cover Account Creation (CAD 175), Prior Learning Assessment (CAD 900 in 2026; CAD 950 effective January 1, 2027), single-field exams (CAD 505; Cytology CAD 685), and bundles (CAD 685 to CAD 1,145 for MLT General). CAMLPR notes that passing exams does not guarantee provincial registration or employment — confirm regulator-specific rules directly on camlpr.org and provincial college portals. This summary provides general educational guidance, not Canadian licensing or immigration advice.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CAMLPR — Become an MLT (Flexible Pathways Overview)',
        url: 'https://camlpr.org/become-an-mlt/',
      },
      {
        label: 'CAMLPR — Fields-of-Practice Exams (Effective Dates & Participating Jurisdictions)',
        url: 'https://camlpr.org/become-an-mlt/fields-of-practice-exams/',
      },
      {
        label: 'CAMLPR — Exam Eligibility, Jurisdictional Table & 3-Attempt / 12-Month Limits',
        url: 'https://camlpr.org/become-an-mlt/fields-of-practice-exams/eligibility/',
      },
      {
        label: 'CAMLPR — Exam Types, Content, Format & Session Durations',
        url: 'https://camlpr.org/become-an-mlt/fields-of-practice-exams/exam-types/',
      },
      {
        label: 'CAMLPR — Dates, Registration, Scheduling & In-Person Prometric Delivery (2027)',
        url: 'https://camlpr.org/become-an-mlt/fields-of-practice-exams/dates-registration-and-scheduling/',
      },
      {
        label: 'CAMLPR — Application & Exam Fees (CAD Fees & Jan 1, 2027 PLA Update)',
        url: 'https://camlpr.org/become-an-mlt/application-fees/',
      },
      {
        label: 'CAMLPR — Exam Scoring (Angoff Method & Separate Field Passing)',
        url: 'https://camlpr.org/become-an-mlt/fields-of-practice-exams/exam-scoring/',
      },
      {
        label: 'CAMLPR — Regulation of MLTs in Canada',
        url: 'https://camlpr.org/mlts-in-canada/regulation/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'plida-italy',
    slug: 'plida-italy',
    shortName: 'PLIDA',
    fullName:
      'PLIDA Italian Language Proficiency Certification (CEFR A1–C2)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Società Dante Alighieri',
    frequency:
      'Multiple scheduled sessions across the 2027 calendar (Feb 10, Mar 17, Apr 14, May 19, Jun 9 & 26, Sep 8 & 29, Oct 16, and Nov 17–18, 2027, varying by level)',
    mode: 'offline',
    duration:
      'In-person examination at PLIDA Exam Centres; per the PLIDA A2 inItalia Exam Guide, that test assesses four skills — Ascoltare (Listening, 25 minutes), Leggere (Reading), Scrivere (Writing), and Parlare (Speaking) — with level-specific exam specifics published on plida.dante.global',
    totalMarks:
      'Per the PLIDA A2 inItalia Exam Guide, each of the four skills (Ascoltare, Leggere, Scrivere, Parlare) is graded out of 30 points; candidates must score at least 18/30 in all four skills to earn the PLIDA A2 certificate, with passed individual skill scores remaining valid for 18 months to retake only failed skills (confirm scoring rules for other CEFR levels in their official exam specifics on plida.dante.global)',
    eligibility:
      'PLIDA certifies proficiency in Italian as a foreign language from CEFR A1 to C2: the PLIDA Exams overview lists Adult PLIDA at levels A2, B1, B2, C1, and C2 and PLIDA Juniores at levels A1, A2, B1, and B2, while the 2027 PLIDA calendar also schedules general PLIDA A1 sittings (14 April and 29 September 2027) alongside PLIDA A2 inItalia (the EU Residence Permit exam taken only in Italy across four 2027 sessions: 10 February, 19 May, 8 September, and 17 November 2027). Before registering through a PLIDA Exam Centre, candidates must create an account on the PLIDA website. Per the PLIDA A2 inItalia Exam Guide, candidates with dyslexia, a disability, or other special needs may bring a medical certificate to their Exam Centre at registration to request exam support.',
    websiteUrl: 'https://plida.dante.global/en/plida-exams/',
    descriptionEn:
      'PLIDA is Società Dante Alighieri’s official Italian language certification aligned to CEFR levels A1 through C2 worldwide and in Italy. Administered from Rome through PLIDA Exam Centres worldwide, the certification spans CEFR levels A1 to C2: the PLIDA Exams overview lists Adult PLIDA at levels A2, B1, B2, C1, and C2 and PLIDA Juniores at levels A1, A2, B1, and B2, while the official 2027 PLIDA calendar also schedules general PLIDA A1 sittings (14 April and 29 September 2027) alongside PLIDA A2 inItalia — the EU Residence Permit examination taken only in Italy (2027 A2 inItalia sittings: 10 February, 19 May, 8 September, and 17 November 2027). Across the official 2027 PLIDA calendar, scheduled exam dates run on 10 February, 17 March, 14 April, 19 May, 9 and 26 June, 8 and 29 September, 16 October, and 17–18 November 2027 depending on level and centre location. As detailed in the PLIDA A2 inItalia Exam Guide, each of the four skills — Listening (Ascoltare), Reading (Leggere), Writing (Scrivere), and Speaking (Parlare) — is scored out of 30 points with a passing mark of 18/30 required across all four skills; candidates who pass some skills retain partial credit for 18 months from the exam date to repeat only the failed skills, and results and downloadable certificates are published in the candidate’s reserved area at certificazioneplida.dante.global within up to 140 days (or up to 80 days with urgent correction where available; on the 2027 calendar, urgent correction is not offered for PLIDA A1 or PLIDA Juniores). Contact a PLIDA Exam Centre or plida@ladante.it for registration and exam information. This summary provides general educational guidance, not Italian immigration, citizenship, or university-admission advice — confirm active centre deadlines, level-specific exam specifics, and receiving-institution CEFR rules directly on plida.dante.global.',
    collegesAccepting: [],
    sources: [
      {
        label: 'PLIDA (Società Dante Alighieri) — PLIDA Exams & CEFR A1–C2 Levels',
        url: 'https://plida.dante.global/en/plida-exams/',
      },
      {
        label: 'PLIDA — Prepare for a PLIDA Exam & Exam Centre Registration',
        url: 'https://plida.dante.global/en/prepare-for-a-plida-exam/',
      },
      {
        label: 'PLIDA — PLIDA A2 inItalia (Italy-Only EU Residence Permit Exam & 2027 Sessions)',
        url: 'https://plida.dante.global/en/plida-a2-initalia/',
      },
      {
        label: 'PLIDA — Official 2027 Exam Calendar (Calendario esami PLIDA 2027, PDF)',
        url: 'https://cms.plida.dante.global/wp-content/uploads/2026/11/Calendario-esami-PLIDA-2027-per-il-sito.pdf',
      },
      {
        label: 'PLIDA — PLIDA A2 inItalia Exam Guide (18/30 Pass Mark, 18-Month Partial Credit & 80/140-Day Results, PDF)',
        url: 'https://cms.plida.dante.global/wp-content/uploads/2026/11/PLIDA-A2-inItalia-Guida-allesame-310726-1.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'ncnz-iqn-nz',
    slug: 'ncnz-iqn-nz',
    shortName: 'NCNZ IQN',
    fullName:
      'Nursing Council of New Zealand Internationally Qualified Nurses (IQN) Examinations (Theoretical & OSCE)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Nursing Council of New Zealand (NCNZ)',
    frequency:
      'Scheduled by appointment following NCNZ invitation — Theoretical Exam via Pearson test centres globally/NZ within a 6-month window; Clinical OPC & OSCE in Christchurch within an 18-month window',
    mode: 'online',
    duration:
      'Stage 1 Theoretical CBT (plus 15-minute tutorial): Registered Nurses sit 120 MCQs in 165 minutes (Part A Medication safety: 12 MCQs / 30 min; Part B Nursing knowledge: 108 MCQs / 135 min); Enrolled Nurses sit 90 MCQs in 135 minutes (Part A: 9 MCQs / 25 min; Part B: 81 MCQs / 110 min). Stage 2 Clinical Competence Assessment: 2-day in-person Orientation & Preparation Course plus OSCE (10 stations for RNs, 8 stations for ENs; 12 minutes per station [2 min reading + 8 min scenario + 2 min movement]) in Christchurch',
    totalMarks:
      'Theoretical MCQs have one correct answer with no partial credit (both Part A and Part B must be passed; partial resit permitted if only one part is failed; final results confirmed within 6 weeks). Clinical OSCE assesses practical application across all 10 (RN) or 8 (EN) stations (all 10 stations must be repeated on any RN OSCE resit; confirm EN resit rules in NCNZ’s Enrolled Nurse handbook)',
    eligibility:
      'Applies to internationally qualified Registered Nurses (some applicants) and Enrolled Nurses (all applicants) directed by the Nursing Council of New Zealand under the Health Practitioners Competence Assurance Act 2003 (Australian nurses holding a current practising certificate follow the separate Trans-Tasman Mutual Recognition route). Prior to exam invitation, applicants must verify identity, registrations held in the last 10 years, nursing qualifications, 1,800 hours of post-registration nursing experience, and English proficiency (OET 350 Reading/Listening/Speaking & 300 Writing, or IELTS Academic 7.0 Reading/Listening/Speaking & 6.5 Writing — achieved within 12 months and within 3 years prior to NCNZ application; PTE not accepted; alternative English education/registration pathways discretionary) through TruMerit, apply to NCNZ, complete a Fit2Work international criminal history check, and finish two free Welcome to Aotearoa New Zealand online courses. Candidates have up to three attempts within six months for the Theoretical Exam and up to three attempts within 18 months for the OSCE (no mandatory stand-down between OSCE resits); exhausting either limit closes the registration application.',
    websiteUrl:
      'https://www.nursingcouncil.org.nz/IQN/Competence-assessment-process.aspx',
    costUsd:
      'Theoretical Exam NZD 140 (Part A resit NZD 32; Part B resit NZD 108); Clinical Orientation & Prep Course NZD 500; OSCE NZD 3,000 (resit NZD 3,000) — separate from TruMerit USD 380, NCNZ NZD 485 & Fit2Work AUD 155/country (non-refundable)',
    descriptionEn:
      'NCNZ IQN is the Nursing Council of New Zealand’s two-stage competence examination (Pearson Theoretical MCQ and Christchurch OSCE) for overseas nurses. Established under the Health Practitioners Competence Assurance Act 2003 (HPCA Act) for internationally qualified Registered Nurses and Enrolled Nurses directed to complete competence testing (separate from the Trans-Tasman Mutual Recognition pathway for Australian-registered nurses), candidates first authenticate credentials, 1,800 post-registration nursing hours, and OET/IELTS Academic English scores via TruMerit (USD 380) and apply to NCNZ (NZD 485) with Fit2Work criminal history checks (AUD 155 per country) and two free Welcome to Aotearoa New Zealand online courses. Stage 1 is a computer-based Pearson Theoretical Examination taken in New Zealand or overseas (NZD 140 combined; NZD 32 Part A / NZD 108 Part B partial resits): Registered Nurses answer 120 MCQs in 165 minutes (Part A Medication safety 12 MCQs / 30 min; Part B Nursing knowledge 108 MCQs / 135 min), while Enrolled Nurses answer 90 MCQs in 135 minutes (Part A 9 MCQs / 25 min; Part B 81 MCQs / 110 min), with up to three attempts inside six months of invitation. Stage 2 takes place in person at the Nurse Maude Simulation & Assessment Centre in Christchurch, combining a two-day Orientation and Preparation Course (NZD 500) and a practical OSCE (NZD 3,000; 10 stations for RNs and 8 stations for ENs at 2+8+2 minutes per station), allowing up to three OSCE attempts within 18 months of invitation. This summary provides general educational guidance, not New Zealand nursing registration or immigration advice — confirm active fee schedules, English exemptions, and MyIQN steps directly on nursingcouncil.org.nz.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NCNZ — Internationally Qualified Nurses (IQN) Overview & TruMerit Process',
        url: 'https://www.nursingcouncil.org.nz/IQN',
      },
      {
        label: 'NCNZ — Competence Assessment Process (Theoretical Exam & Christchurch OSCE)',
        url: 'https://www.nursingcouncil.org.nz/IQN/Competence-assessment-process.aspx',
      },
      {
        label: 'NCNZ — Nursing Council Requirements (Identity, OET/IELTS & Experience)',
        url: 'https://www.nursingcouncil.org.nz/IQN/H5',
      },
      {
        label: 'NCNZ — Registration and Exam Costs (NZD 485, USD 380, NZD 140, NZD 500 & NZD 3,000)',
        url: 'https://www.nursingcouncil.org.nz/IQN/H7',
      },
      {
        label: 'NCNZ — Overseas Registrations FAQs (Welcome to Aotearoa NZ & Non-Refundable Fees)',
        url: 'https://www.nursingcouncil.org.nz/IQN/Overseas_Registrations_FAQs',
      },
      {
        label: 'NCNZ — IQN Theoretical Examination Handbook (v1.5 October 2026: 120/90 MCQs, 6-Month & 3-Attempt Rules, PDF)',
        url: 'https://www.nursingcouncil.org.nz/common/Uploaded%20files/Public/Nursing/IQN/Handbook-IQN-Theoretical-Exam-October2026.pdf',
      },
      {
        label: 'NCNZ — IQN Registered Nurse Clinical Competence Assessment Handbook (v2.4 September 2026: 18-Month & 3-Attempt OSCE Rules, PDF)',
        url: 'https://www.nursingcouncil.org.nz/common/Uploaded%20files/Public/Nursing/IQN/Handbook_IQN_RN_ClinicalCompetenceAssessment_September26_2.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'omsb-oman',
    slug: 'omsb-oman',
    shortName: 'OMSB OCE',
    fullName:
      'Oman Medical Specialty Board (OMSB) Occupational Classification Examinations',
    region: 'middle-east',
    domain: 'medicine',
    conductingBody: 'Oman Medical Specialty Board (OMSB)',
    frequency:
      'Scheduled by appointment at OMSB National Test Center (Innovation Park Muscat) and Pearson VUE testing centres worldwide',
    mode: 'online',
    duration:
      'Computer-based appointment scheduled via Pearson VUE (arrive 30 minutes prior to scheduled time; exam blueprints vary across 24 listed healthcare specialty examinations)',
    totalMarks:
      'Computer-based specialty competency examination for healthcare licensing in Oman; official score reports are emailed to the candidate’s registered email address within 24 hours after testing',
    eligibility:
      'Required by Oman’s Ministry of Health (MOH) and governmental and private healthcare institutions in the Sultanate for healthcare practitioners seeking licensing across 24 listed medical, dental, nursing, pharmacy, and allied-health classifications. Separately, under Royal Decree No. 93/2011 and Bylaw 9-2019, primary-source verification (via DataFlow) and certificate equivalency through OMSB’s Verification & Equivalence section are compulsory for public and private health-sector practice in Oman. Test-day admission requires one original, valid, unexpired government-issued photo ID matching the exact registered name and date of birth (non-Omani nationals and candidates testing outside their country of citizenship must present a valid passport; photocopies and digital IDs are not accepted). Free rescheduling is permitted at least 48 hours prior to the exam date (rescheduling less than 48 hours prior to the appointment may result in forfeiting exam fees).',
    websiteUrl: 'https://www.omsb.gov.om/home/infoPage?id=53',
    descriptionEn:
      'OMSB OCE is Oman’s statutory computer-based healthcare licensing examination suite delivered across 24 medical, dental, nursing, and allied specialties. Established by Royal Decree No. 31/2006 (with certificate verification and equivalency mandated under Royal Decree No. 93/2011 via DataFlow and Bylaw 9-2019), the Oman Medical Specialty Board (OMSB) in Muscat administers Occupational Classification Examinations used by the Ministry of Health (MOH) and governmental and private health institutions across the Sultanate. OMSB’s Occupational Classification Testing page lists 24 named examinations spanning Physicians and Dentists (Anesthesia, Dermatology, Diagnostic Radiology, Emergency Medicine, ENT, Family Medicine, General Dentistry, General Surgery, General Practitioners, Internal Medicine, Obstetrics & Gynecology, Ophthalmology, Orthodontists, Orthopedics, Pediatrics, Psychiatry) alongside Nursing, Pharmacy, and Allied Health (BSN Nurses, Nursing Diploma, Pharmacists, Assistant Pharmacists, Medical Laboratory Specialists, Physiotherapists, Dietitians, and Radiographers). Exams are scheduled by appointment at the OMSB National Test Center (Innovation Park Muscat) and Pearson VUE test centres worldwide; booking confirmations arrive within 48 hours, score reports are emailed within 24 hours of testing, rescheduling is free at least 48 hours in advance, and Pearson VUE supports online Visa/MasterCard payment alongside Group 1 and Group 2 100% prepaid bank-transfer vouchers (with in-person test-centre cash booking at least 2 business days prior in Lebanon and Pakistan). Inquiries are handled by the Occupational Classification Testing Section (oce@omsb.org / +968-24181137). This summary provides general educational guidance, not Omani healthcare licensing or immigration advice — confirm specialty blueprints, active fees, and MOH/DataFlow equivalency requirements directly on omsb.gov.om and pearsonvue.com/us/en/omsb.html.',
    collegesAccepting: [],
    sources: [
      {
        label: 'OMSB — Occupational Classification Testing Section (24 Listed Healthcare Examinations & Muscat/Pearson VUE Delivery)',
        url: 'https://www.omsb.gov.om/home/infoPage?id=53',
      },
      {
        label: 'OMSB — Verification & Equivalence of Health Professional Certificates (Royal Decree 93/2011, DataFlow & Bylaw 9-2019)',
        url: 'https://www.omsb.gov.om/home/infoPage?id=50',
      },
      {
        label: 'Pearson VUE — OMSB Occupational Classification Testing (Booking, ID Rules, 24-Hour Results & 48-Hour Rescheduling)',
        url: 'https://www.pearsonvue.com/us/en/omsb.html',
      },
      {
        label: 'Pearson VUE — OMSB Prepaid Vouchers (Group 1 & Group 2 Exam Codes)',
        url: 'https://www.pearsonvue.com/us/en/omsb/vouchers.html',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
