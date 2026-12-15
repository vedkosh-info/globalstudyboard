import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 27C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 243 -> 249 exams):
 *   1. mrcpsych-uk        — Membership of the Royal College of Psychiatrists (Paper A, Paper B & CASC) [UK & Ireland]
 *   2. nremt-usa          — National Registry of Emergency Medical Technicians Certification Examinations [USA]
 *   3. nppe-canada        — National Professional Practice Examination (Canada Engineering & Geoscience) [Canada]
 *   4. eqe-epo-europe     — European Qualifying Examination (European Patent Attorney Qualification) [Europe]
 *   5. aims-mls-australia — AIMS Medical Laboratory Scientist Professional Examination [Australia & New Zealand]
 *   6. lmchk-hong-kong    — Medical Council of Hong Kong Licensing Examination [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, examination board, and statutory PDF sources on 2026-12-14.
 */
export const WAVE27C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcpsych-uk',
    slug: 'mrcpsych-uk',
    shortName: 'MRCPsych',
    fullName:
      'Membership of the Royal College of Psychiatrists (Paper A, Paper B & CASC)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of Psychiatrists (RCPsych)',
    frequency:
      'Three diets per year for Paper A (2027: 7 Apr, 8 Jul, 10 Nov 2027) and Paper B (2027: 16 Feb, 27 May, 13 Oct 2027); CASC held twice yearly in the UK (2027: 19–27 Jan & 14–22 Sep 2027) plus international sittings in Singapore (1–4 Jun 2027) and the Middle East (Doha dates TBC)',
    mode: 'both',
    duration:
      'Paper A: 3 hours (online via Pearson, split into three parts of approx. 50 questions with optional comfort breaks); Paper B: 3 hours (online via Pearson, split into three parts); CASC: multi-station clinical examination (no linked stations; candidate date confirmed seven weeks prior)',
    totalMarks:
      'Paper A: 150 questions worth 150 marks (approx. two-thirds MCQs with 5 options and one-third Extended Matching Items); Paper B: 150 questions worth 150 marks (approx. one-third Critical Review and two-thirds clinical topics; ~2/3 MCQ and ~1/3 EMI); CASC: clinical history, examination, and management stations including physical health stations per the CASC blueprint (candidates must achieve the pass mark and pass 12 stations; email result letters issued on published dates)',
    eligibility:
      'Paper A requires full medical registration (UK GMC register, Irish Medical Council register, or attested primary medical qualification and registration certificate for new entrants outside the UK and Ireland) and may be attempted from FY2. Paper B requires full medical registration plus either an approved training programme with at least 6 months’ WTE psychiatry experience (12 months recommended) or a hospital/trust-recognised post with contracted educational training time and weekly supervision. CASC requires 23 months’ WTE post-foundation/internship psychiatry experience, passes in Papers A and B (or transitional compliance), valid sponsor authorisation covering the exam dates, and completed ARCP (for approved trainees) or an equivalent Assessment Portfolio (including Psychotherapy and Child & Adolescent Psychiatry or Learning Disability). Candidates are limited to 6 attempts per exam component overall and have 6 years (2,191 days) from result publication of their first passed theory paper to complete all remaining MRCPsych parts.',
    websiteUrl: 'https://www.rcpsych.ac.uk/training/exams',
    costUsd:
      '2027 fees (GBP, paid by Visa or MasterCard credit/debit card via Netbanx): Paper A £571 (Pre-Membership Psychiatric Trainees [PMPT] and Affiliates) / £633 (Non-PMPT); Paper B £513 (PMPT/Affiliates) / £570 (Non-PMPT); CASC (UK) £1,134 (PMPT/Affiliates) / £1,261 (Non-PMPT); CASC (Singapore) £1,473 (PMPT/Affiliates) / £1,636 (Non-PMPT); CASC (Middle East) £1,473 (PMPT/Affiliates) / £1,636 (Non-PMPT). Late or incomplete applications after 3:30 pm UK time on the closing date are not accepted.',
    descriptionEn:
      'MRCPsych is the Royal College of Psychiatrists’ three-part membership examination (Paper A, Paper B, and CASC) for UK psychiatry training. Passing all three parts enables eligible doctors to register as Members of the Royal College of Psychiatrists (MRCPsych) and apply through National Recruitment for higher specialty training (ST4) posts in the UK, alongside open entry for UK non-trainee, EU, and overseas doctors who meet College eligibility and registration standards. Paper A (3 hours, 150 questions, 150 marks; ~2/3 MCQs and ~1/3 EMIs) examines the scientific and theoretical basis of psychiatry, transitioning from January 2027 to a revised GMC-approved four-domain syllabus combining Behavioural Science and Human Development into Psychology and Human Development alongside Neuroscience, Clinical Psychopharmacology, and Classification and Assessment in Psychiatry. Paper B (3 hours, 150 questions, 150 marks) devotes roughly one-third to Critical Review and two-thirds to clinical psychiatry specialties (General Adult, Old Age, Child and Adolescent, Psychotherapy, Addictions, Forensic, Learning Disability, and Service Organisation), with updated 2027 syllabus coverage from January 2027 and both ICD-11 and ICD-10 examinable. Both theory papers run online via Pearson split into three parts (with optional comfort breaks; each section locks once completed; three diets annually; 2027 Paper A: 7 April, 8 July, 10 November; Paper B: 16 February, 27 May, 13 October), while the Clinical Assessment of Skills and Competencies (CASC) runs in the UK (19–27 January and 14–22 September 2027), Singapore (1–4 June 2027), and Doha/Middle East diets with sponsor verification. RCPsych enforces a six-attempt limit per exam overall and a 6-year (2,191-day) validity window from result publication of the first passed written paper to complete all remaining parts. This summary provides general educational information, not UK medical registration, tax, or immigration advice — confirm active 2027 application windows, syllabus PDFs, and GMC rules directly on rcpsych.ac.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCPsych — MRCPsych Examinations Hub & 2027 Syllabus Update',
        url: 'https://www.rcpsych.ac.uk/training/exams',
      },
      {
        label: 'RCPsych — Can I Take an Exam? (Paper A, Paper B & CASC Eligibility)',
        url: 'https://www.rcpsych.ac.uk/training/exams/can-i-take-an-exam',
      },
      {
        label: 'RCPsych — Preparing for Exams (Paper A/B Format & 2027 Revised Syllabus)',
        url: 'https://www.rcpsych.ac.uk/training/exams/preparing-for-exams',
      },
      {
        label: 'RCPsych — Applying for Your Exam (2027 Fees, Dates & 6-Year Validity)',
        url: 'https://www.rcpsych.ac.uk/training/exams/applying-for-your-exam',
      },
      {
        label: 'RCPsych — FAQs About Applying for Exams (6-Attempt Limit & Sponsorship)',
        url: 'https://www.rcpsych.ac.uk/training/exams/faqs-about-applying-for-exams',
      },
      {
        label: 'RCPsych — FAQs About Preparing for Exams (Online Sections, ICD-11 & CASC)',
        url: 'https://www.rcpsych.ac.uk/training/exams/faqs-about-preparing-for-exams',
      },
      {
        label: 'RCPsych — Exam Results & Appeals FAQs',
        url: 'https://www.rcpsych.ac.uk/training/exams/faqs-about-assessment-and-results',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'nremt-usa',
    slug: 'nremt-usa',
    shortName: 'NREMT',
    fullName:
      'National Registry of Emergency Medical Technicians Certification Examinations',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Registry of Emergency Medical Technicians (NREMT)',
    frequency:
      'Continuous year-round scheduling via Pearson Professional Assessments (Pearson VUE test centers nationwide; OnVUE live remote proctoring also available for EMR and EMT) once an Authorization to Test (ATT, valid 90 days) is issued within a 2-year course-completion eligibility window',
    mode: 'online',
    duration:
      'EMR: 1 hour 45 minutes (CAT); EMT: 2 hours (CAT); AEMT: 3 hours (linear CBT); Paramedic (NRP): 3 hours 30 minutes (CAT)',
    totalMarks:
      'EMR: 90–110 items (incl. 30 unscored pilot items); EMT: 70–120 items (incl. 10 pilot items); AEMT: 135 fixed-length items (incl. 35 pilot items); Paramedic: 110–150 items (incl. 20 pilot items). Uniform minimum passing standard (identical for all candidates at their certification level) set via the Modified Angoff Method; CAT exams stop at 95% confidence above or below the passing standard or at maximum length/time; pass/fail results posted to the candidate’s National Registry account within three business days',
    eligibility:
      'Candidates must complete an approved EMS education program meeting NHTSA National EMS Education Standards within the past two years with Program Director verification on nremt.org: EMR and EMT require a state-approved course plus a State EMS Office-approved BLS skills competency verification; AEMT requires current National Registry certification or state licensure at the EMT level or higher plus a state-approved AEMT course with Student Minimum Competency (SMC); Paramedic requires current EMT-level (or higher) certification/licensure plus a CAAHEP-accredited (or CoAEMSP Letter of Review) Paramedic program with SMC verified. Passed BLS cognitive/skills portions remain valid 24 months; ALS candidates have 2 years from course completion to finish testing (with no separate ALS psychomotor exam since July 1, 2024). Separate State Licensed and Re-Entry pathways exist for licensed or lapsed clinicians.',
    websiteUrl: 'https://www.nremt.org/Handbooks/Certification-Examinations',
    costUsd:
      'Per-attempt examination fees (USD, non-refundable for no-shows or expired 90-day ATTs): EMR USD 88; EMT USD 104; AEMT USD 159; Paramedic (NRP) USD 175. Separate Pearson phone-scheduling fees may apply. Recertification fees (two-year cycle): EMR USD 18 (USD 21 from April 1, 2027), EMT USD 29, AEMT USD 30, Paramedic USD 37 (from October 1, 2026); late fee USD 50.',
    descriptionEn:
      'The NREMT certification examinations assess entry-level clinical competence for U.S. national EMS certification across four provider levels. Administered by the National Registry of Emergency Medical Technicians (NREMT) exclusively through Pearson Professional Assessments test centers across the United States — with live remote proctoring (OnVUE) also available for Emergency Medical Responder (EMR) and Emergency Medical Technician (EMT) candidates — the examinations align with NHTSA’s National EMS Scope of Practice Model and National EMS Education Standards. EMR (90–110 items including 30 pilot items, 1 hour 45 minutes, USD 88), EMT (70–120 items including 10 pilot items, 2 hours, USD 104), and Paramedic/NRP (110–150 items including 20 pilot items, 3 hours 30 minutes, USD 175) use Computerized Adaptive Testing (CAT), while Advanced EMT (AEMT; 135 items including 35 pilot items, 3 hours, USD 159) uses fixed-length linear computer-based testing. All four examinations incorporate Technology Enhanced Items (TEIs — Build List, Drag-and-Drop, and Option/Check Box) alongside multiple-choice items: updated BLS exams (live April 7, 2025) test five domains (Scene Size-Up and Safety, Primary Assessment, Secondary Assessment, Patient Treatment and Transport, and Operations) alongside state-approved BLS skills verification, while redesigned ALS exams (live July 1, 2024, replacing the separate ALS psychomotor exam) integrate a major Clinical Judgment domain (31–35% AEMT; 34–38% Paramedic) across En Route, Scene, and Post Scene scenarios. Once approved, an Authorization to Test (ATT) stays valid for 90 days within the 2-year post-course window, results post within three business days, and National EMS Certification renews every two years (with initial expiration aligned to March 31 for EMT/AEMT/Paramedic or September 30 for EMR). National Registry certification is legally distinct from state EMS licensure to practice. This summary provides general educational information, not U.S. state EMS licensure or legal advice — confirm active ATT rules, retesting limits, and state EMS office licensing steps directly on nremt.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NREMT — ALS & BLS Certification Examinations Overview (CAT, Linear CBT & Pearson)',
        url: 'https://www.nremt.org/Handbooks/Certification-Examinations/Overview',
      },
      {
        label: 'NREMT — Examinations Content (EMR, EMT, AEMT & Paramedic Domains & Pilot Items)',
        url: 'https://www.nremt.org/Handbooks/Certification-Examinations/Examinations-Content',
      },
      {
        label: 'NREMT — Examinations Structure (CAT Stopping Rules & Linear Testing)',
        url: 'https://www.nremt.org/Handbooks/Certification-Examinations/Examinations-Structure',
      },
      {
        label: 'NREMT — How to Apply for a Certification Examination (90-Day ATT & Steps)',
        url: 'https://www.nremt.org/Document/cognitive-schedule',
      },
      {
        label: 'NREMT — Updated EMR & EMT Certification Examinations (USD 88 / USD 104 & TEIs)',
        url: 'https://www.nremt.org/Pages/Examinations/EMR-and-EMT-Certification-Examinations',
      },
      {
        label: 'NREMT — AEMT & Paramedic Certification Examinations (USD 159 / USD 175 & 2-Year Window)',
        url: 'https://www.nremt.org/Pages/Examinations/AEMT-and-Paramedic-Certification-Examinations',
      },
      {
        label: 'NREMT — EMR Full Education Program Pathway (90–110 Items, 1h 45m & Expiration)',
        url: 'https://www.nremt.org/Document/EMR-Full-Education-Program-Pathway',
      },
      {
        label: 'NREMT — EMT Full Education Program Pathway (70–120 Items, 2h & 24-Month Validity)',
        url: 'https://www.nremt.org/Document/EMT-Full-Education-Program',
      },
      {
        label: 'NREMT — AEMT Full Education Program Pathway (135 Items, 3h & SMC)',
        url: 'https://www.nremt.org/Document/AEMT-Full-Education-Program',
      },
      {
        label: 'NREMT — Paramedic Full Education Program Pathway (110–150 Items, 3h 30m & CAAHEP)',
        url: 'https://www.nremt.org/Document/Paramedic-Full-Education-Program-Pathway',
      },
      {
        label: 'NREMT — Examination Policies (Retesting, ATT Expiry & Live Remote Proctoring)',
        url: 'https://www.nremt.org/Policies/Examination-Policies',
      },
      {
        label: 'NREMT — EMR Certification Pathways (Full Education, State Licensed & Lapsed)',
        url: 'https://www.nremt.org/EMR/Certification',
      },
      {
        label: 'NREMT — EMT Certification Pathways (Full Education, State Licensed & Re-Entry)',
        url: 'https://www.nremt.org/EMT/Certification',
      },
      {
        label: 'NREMT — AEMT Certification Pathways (Full Education, State Licensed & Re-Entry)',
        url: 'https://www.nremt.org/AEMT/Certification',
      },
      {
        label: 'NREMT — Paramedic Certification Pathways (Full Education, State Licensed & Re-Entry)',
        url: 'https://www.nremt.org/Paramedic/Certification',
      },
      {
        label: 'NREMT — Legal Differences Between National Certification and State Licensure',
        url: 'https://www.nremt.org/Document/certification_licensure',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'nppe-canada',
    slug: 'nppe-canada',
    shortName: 'NPPE',
    fullName:
      'National Professional Practice Examination (Canada Engineering & Geoscience)',
    region: 'canada',
    domain: 'engineering',
    conductingBody:
      'NPPE Program and Participating Canadian Engineering and Geoscience Regulators',
    frequency:
      'Five sessions per year (2027 dates: 11–13 Jan, 22–24 Mar, 7–9 Jun, 23–25 Aug, and 1–3 Nov 2027; corresponding registration deadlines 27 Nov 2026, 12 Feb, 23 Apr, 2 Jul, and 24 Sep 2027)',
    mode: 'online',
    duration:
      '2.5 hours (closed-book; one optional comfort break permitted while the exam timer continues running; bilingual English/French toggle available throughout)',
    totalMarks:
      '110 four-option multiple-choice questions (100 operationally scored + 10 unscored experimental questions across 6 blueprint areas; 1 point per correct answer, no penalty for guessing; statistically equated passing score of 65 or greater; pass/fail results issued via the candidate’s regulator in ~2–3 weeks, with a blueprint mastery report provided to unsuccessful candidates)',
    eligibility:
      'Open strictly to applicants for professional membership (professional engineer, professional geoscientist, licensee, or professional licensee) with the approval of one of the 14 participating Canadian provincial or territorial regulators (APEGA, APEGNB, APEGS, ASET, EGBC, EGM, Engineers Nova Scotia, Engineers PEI, Engineers Yukon, Geoscientists Nova Scotia, NAPEG, PEGNL, PEO, and PGO). Candidates cannot sit the NPPE independently for continuing professional development or employer recertification. Late applications after a session’s registration deadline are not accepted; attempt limits and completion timeframes vary by regulator.',
    websiteUrl: 'https://www.nppexam.ca/en/exam-information/',
    costUsd:
      'Examination fees are set and collected directly by each participating provincial or territorial engineering or geoscience regulator (no single uniform national fee published on nppexam.ca; missing a booked session due to an incorrect time zone or work-computer firewall triggers a second exam fee upon rebooking).',
    descriptionEn:
      'The NPPE is Canada’s national computer-based licensure examination in professionalism, ethics, and law for engineers and geoscientists. Required across 14 participating provincial and territorial regulators — including APEGA, PEO, EGBC, APEGS, EGM, APEGNB, Engineers Nova Scotia, Geoscientists Nova Scotia, Engineers PEI, PEGNL, NAPEG, Engineers Yukon, ASET, and PGO — candidates register through their home regulator to meet entry-to-practice standards for reserved professional titles and licences. Delivered five times annually (2027 administrations: 11–13 January, 22–24 March, 7–9 June, 23–25 August, and 1–3 November 2027), the NPPE runs primarily via 100% remote proctoring through Meazure Learning (available worldwide with compliant hardware/internet, single monitor, government photo ID, and a mandatory smartphone or tablet second camera effective June 2026), with physical test centres reserved for exceptional cases. The 2.5-hour closed-book examination presents 110 four-option multiple-choice questions — 100 operationally scored and 10 unscored experimental — with no penalty for guessing and an on-the-fly English/French language toggle across six national blueprint areas: I. Professionalism (7–10 questions), II. Ethics (17–21), III. Professional Practice (27–32), IV. Law for Professional Practice (23–28), V. Professional Law (7–10), and VI. Regulation of Members & Discipline Processes (7–10). Statistical equating adjusts for form difficulty, and an equated score of 65 or greater is required to pass; pass/fail decisions arrive through the candidate’s regulator in roughly 2–3 weeks (before the next registration deadline), with a diagnostic blueprint mastery report issued only to unsuccessful candidates. Fees, prerequisite membership steps, attempt limits, and completion windows are governed individually by each regulator. This summary provides general educational information, not Canadian engineering/geoscience regulatory or legal advice — confirm active regulator fees, attempt policies, and blueprint updates directly on nppexam.ca and your provincial or territorial regulator’s site.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NPPE — Exam Information Overview',
        url: 'https://www.nppexam.ca/en/exam-information/',
      },
      {
        label: 'NPPE — Who Takes the Exam (Eligibility & Reserved Titles)',
        url: 'https://www.nppexam.ca/en/exam-information/takes-exam/',
      },
      {
        label: 'NPPE — 2027 Exam Dates, Registration Deadlines & Booking Windows',
        url: 'https://www.nppexam.ca/en/exam-information/exam-dates/',
      },
      {
        label: 'NPPE — Registration Information, Five Yearly Sessions & Regulator Fees',
        url: 'https://www.nppexam.ca/en/exam-information/registration-information/',
      },
      {
        label: 'NPPE — National Blueprint (Six Content Areas & Question Weightings)',
        url: 'https://www.nppexam.ca/en/preparation/blueprint/',
      },
      {
        label: 'NPPE — Exam Format (110 MCQs, 2.5 Hours & English/French Toggle)',
        url: 'https://www.nppexam.ca/en/preparation/exam-format/',
      },
      {
        label: 'NPPE — Remote Proctored Exam (Meazure Learning & June 2026 Second Camera)',
        url: 'https://www.nppexam.ca/en/exam-administration-process/remote-proctored-exam/',
      },
      {
        label: 'NPPE — Scoring (Equating & Score Release Timing)',
        url: 'https://www.nppexam.ca/en/results/scoring/',
      },
      {
        label: 'NPPE — Pass or Fail (Equated Score 65, Mastery Report & Retaking)',
        url: 'https://www.nppexam.ca/en/results/pass-fail/',
      },
      {
        label: 'NPPE — Frequently Asked Questions (Worldwide Remote Access & Regulator Caps)',
        url: 'https://www.nppexam.ca/en/faqs/',
      },
      {
        label: 'NPPE — Participating Canadian Engineering & Geoscience Regulators (14 Bodies)',
        url: 'https://www.nppexam.ca/en/partners-associations/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'eqe-epo-europe',
    slug: 'eqe-epo-europe',
    shortName: 'EQE (EPO)',
    fullName:
      'European Qualifying Examination (European Patent Attorney Qualification)',
    region: 'europe',
    domain: 'law',
    conductingBody: 'European Patent Office (EPO)',
    frequency:
      'Usually held once per year (interval between examinations must not exceed 25 months); EQE 2027 runs online in March 2027 (Paper F: 1 Mar; M1: 2 Mar; M2: 4 Mar; M3: 8–9 Mar; M4: 11 Mar 2027), with enrolment closing 30 September 2026 for candidates registered by 31 May 2026',
    mode: 'online',
    duration:
      'Paper F: 4 hours total (two 2-hour parts with 1-hour break); Paper M1: 3 hours (two 1h 30m parts with 1-hour break); Paper M2: 3 hours (two 1h 30m parts with 1-hour break); Paper M3: 7 hours 30 minutes across two days (2h 50m Day 1; two 2h 20m parts with 1-hour break Day 2); Paper M4: 2 hours 30 minutes',
    totalMarks:
      'Five written open-book papers under REE 2025: Paper F (Foundation — autoscoring), Papers M1 and M2 (two Examination Committee markers separately and/or autoscoring, with >= 50% of obtainable marks in M2 for free-text answers), Paper M3 (three parts: drafting claims, response to Office actions, and opposition), and Paper M4 (legal opinion responding to client enquiry). Candidates pass the EQE by passing each paper; failed papers only may be re-sat',
    eligibility:
      'Under Article 11 REE 2025, candidates must register via the European Qualification and Certification (EQC) portal with certified copies of valid ID/passport and a university-level scientific or technical qualification (or equivalent scientific/technical knowledge per IPREE) plus verified supervised professional activity under a professional representative, representing an employer before the EPO, or as an EPO examiner: minimum 1 year by exam date for Paper F, 2 years for Papers M1 and M2, and 3 years for Papers M3 and M4 (EPO examiners enrolled under Art. 11(2)(b)(iii) must also prove at least 1 year of representative/employer activity before being declared passed). Recognised IP programmes (CEIPI Strasbourg cycle long and Maastricht University Advanced Master in IP Law & Knowledge Management) qualify for partial activity remission under Rule 16 IPREE. Compulsory registration for EQE 2027 closed 31 May 2026.',
    websiteUrl:
      'https://www.epo.org/en/learning/eqe-epac/european-qualifying-examination-eqe',
    costUsd:
      'Basic fee EUR 200 (Rules 7–8 IPREE): EUR 200 non-refundable enrolment application fee plus EUR 200 per examination paper sat for the first time. Re-sit fees per paper escalate under Rule 8 IPREE: 1st re-sit EUR 200 (100% of basic fee), 2nd re-sit EUR 300 (150%), 3rd re-sit EUR 400 (200%), and 4th and subsequent re-sits EUR 800 (400%) each. Payable strictly by credit card (recommended) or bank transfer into EPO’s bank account before the deadline; fees cannot be transferred to a future examination.',
    descriptionEn:
      'The EQE (EPO) is the European Patent Office’s online qualifying examination for candidates seeking to represent applicants before the EPO. Established in 1979 and passed by more than 14,000 candidates, the European qualifying examination tests candidates’ knowledge and practical aptitude in European patent law (EPC), the Patent Cooperation Treaty (PCT), the Paris Convention, EPO Boards of Appeal case law, and relevant national law (limited to legal texts in force on 31 October of the preceding year). Following the entry into force of the reformed Regulation on the European qualifying examination (REE 2025) on 1 January 2025, the traditional Pre-examination and Papers A–D are progressively replaced by five written open-book papers (candidates may consult any books or documents): Foundation Paper F (launched 2025; 4 hours across two parts, declarative procedural patent law and claim analysis, autoscored), Main Papers M1 (launched 2026; 3 hours, analysis and acting on client instructions) and M2 (launched 2026; 3 hours, procedural and substantive EPC/PCT law with at least 50% of marks for free-text answers), and — launching for the first time at EQE 2027 — Papers M3 (7 hours 30 minutes across two days in three parts covering claim drafting, Office action response, and opposition) and M4 (2 hours 30 minutes, client legal opinion). Conducted online via WISEflow from any suitable location chosen by the candidate under AI image/audio recording and human invigilation, EQE 2027 takes place between 1 and 11 March 2027 (with 15-minute practical tests on 16 and 22 February 2027). Candidates must hold a scientific or technical university qualification (or IPREE equivalent), complete 1, 2, or 3 years of qualifying professional activity depending on the paper, register in the EQC portal before enrolling, and pay the EUR 200 basic fee for enrolment plus EUR 200 per paper (with Rule 8 escalating fees up to 400% for fourth and subsequent re-sits). This summary provides general educational information, not European patent-attorney regulatory or legal advice — verify active REE/IPREE notices, transitional exemptions under Article 25 REE, and enrolment deadlines directly on epo.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EPO — European Qualifying Examination (EQE) Overview, REE 2025 & Enrolment',
        url: 'https://www.epo.org/en/learning/eqe-epac/european-qualifying-examination-eqe',
      },
      {
        label: 'EPO — Information on the Schedule for the EQE 2027 (Papers F & M1–M4, PDF)',
        url: 'https://link.epo.org/elearning/eqe-epac/european-qualifying-examination-eqe/en-schedule-eqe-2027.pdf',
      },
      {
        label: 'EPO — Enrolment Process and Fees for the EQE 2027 (Basic Fee EUR 200 & Remission, PDF)',
        url: 'https://link.epo.org/elearning/EnrolmentProcessandFees_2027_EN',
      },
      {
        label: 'EPO — Regulation on the EQE (REE 2025) & Implementing Provisions (IPREE 2025, PDF)',
        url: 'https://link.epo.org/elearning/SupplPub2025',
      },
      {
        label: 'EPO — EQE Frequently Asked Questions',
        url: 'https://www.epo.org/en/service-support/faq/learning/european-qualifying-examination',
      },
      {
        label: 'EPO — Instructions to Candidates Concerning Conduct of the EQE (WISEflow, PDF)',
        url: 'https://link.epo.org/elearning/EQE_2026_Instructions_EN',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'aims-mls-australia',
    slug: 'aims-mls-australia',
    shortName: 'AIMS MLS',
    fullName: 'AIMS Medical Laboratory Scientist Professional Examination',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Australian Institute of Medical and Clinical Scientists (AIMS)',
    frequency:
      'Twice yearly in March and September via online remote proctoring for candidates invited after Stage 1 document assessment (Stage 1 results letter & exam application window remain valid for 3 years)',
    mode: 'online',
    duration:
      'Standard Professional Examination (Option 2): 3 hours (150 single-response MCQs); Special Professional Examination (Option 3 postgraduate pathway): 2 hours (essay and short-answer paper)',
    totalMarks:
      'Standard Professional Examination: 150 single-response MCQs across 7 pathology disciplines — Anatomical Pathology* (14), Chemical Pathology* (30), Genomic Pathology (16), Haematology* (30), Immunopathology (14), Medical Microbiology* (26), and Transfusion Science* (20). Must attempt all sections, score >= 50% in each of the 5 asterisked core disciplines, score >= 50% in either Genomic Pathology or Immunopathology, and answer >= 75 of 150 questions correctly overall. Special Professional Examination: 50% pass mark.',
    eligibility:
      'Graduates of AIMS-accredited Australian medical laboratory science degrees (Option 1) are classified as Medical Laboratory Scientist ANZSCO 234611 without sitting an examination. Non-accredited degree holders must first pass Stage 1 document assessment: Option 2 requires an acceptable science degree comparable to AQF Level 7–9 (covering 6 foundation subjects plus basic studies in all 8 pathology disciplines and advanced studies in at least 2, preferably 3) and >= 2 years full-time equivalent postgraduate medical pathology laboratory experience (>= 1 year wholly within the past 5 years); Option 3 requires a relevant science degree plus a pathology-research Master’s (AQF 9), professional doctorate, or PhD (AQF 10) and >= 2 years post-doctoral medical pathology laboratory employment (>= 1 year in the past 5 years). All applicants must submit a valid (< 3 years) Proficient English test report completed in one sitting (IELTS Academic/General, TOEFL, PTE Academic, OET in an approved health profession, or Cambridge C1 Advanced; One Skill Retake is not accepted). Medical Laboratory Technician (ANZSCO 311213) assessment requires no examination.',
    websiteUrl:
      'https://www.aims.org.au/Web/Web/Services/Qualification-Assessment.aspx',
    costUsd:
      'Published fees in Australian Dollars (AUD, non-refundable once processing begins; 10% GST applies only if applicant’s postal/residential address is inside Australia): Stage 1 Assessment (Medical Laboratory Scientist & Technician) AUD 900 offshore (excl. GST) / AUD 990 onshore (incl. GST); Stage 2 Professional Examination (Medical Laboratory Scientist) AUD 800 offshore / AUD 880 onshore; Professional Examination deferral (until closing day) AUD 100 offshore / AUD 110 onshore; Amendment or Appeal of Stage 1 Assessment AUD 200 offshore / AUD 220 onshore (written review within 1 month is free).',
    descriptionEn:
      'The AIMS MLS Professional Examination is Australia’s Stage 2 assessment for overseas-qualified Medical Laboratory Scientists (ANZSCO 234611). Specified under Australia’s Migration Regulations 1994 as the assessing authority for Medical Laboratory Scientist (ANZSCO 234611) and Medical Laboratory Technician (ANZSCO 311213), the Australian Institute of Medical and Clinical Scientists (AIMS) operates a two-stage assessment for applicants who do not hold an AIMS-accredited Australian degree. After completing Stage 1 document, qualification, employment, and Proficient English verification (effective 12 March 2026 aligned with Department of Home Affairs Proficient English scores, completed in a single sitting without One Skill Retake across IELTS, TOEFL, PTE Academic, OET, or Cambridge C1 Advanced), invited Option 2 candidates sit the three-hour, 150-question single-response MCQ Professional Examination in March or September under live online remote proctoring (using a computer webcam and mobile phone). Candidates must attempt all seven sections — Anatomical Pathology (14), Chemical Pathology (30), Genomic Pathology (16), Haematology (30), Immunopathology (14), Medical Microbiology (26), and Transfusion Science (20) — achieving at least 50% in each of the five core asterisked disciplines, at least 50% in either Genomic Pathology or Immunopathology, and at least 75 correct answers overall. Eligible Option 3 postgraduate pathology-research candidates instead sit the two-hour Special Professional Examination (essay and short-answer questions on laboratory operations, accreditation, quality systems, safety, and ethics; 50% pass mark). Stage 1 results letters and exam invitations remain valid for three years, and candidates who pass are classified as suitable for both Medical Laboratory Scientist and Medical Laboratory Technician; note that Australia has no statutory registration or licensing for medical laboratory scientists (only voluntary certification). This summary provides general educational information, not Australian migration, visa, or employment advice — confirm active Department of Home Affairs English scores, AIMS fees, and sitting deadlines directly on aims.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'AIMS — Qualification & Skills Assessment Hub (ANZSCO 234611 & 311213)',
        url: 'https://www.aims.org.au/Web/Web/Services/Qualification-Assessment.aspx',
      },
      {
        label: 'AIMS — Medical Laboratory Scientist Assessment Process (11 Steps)',
        url: 'https://www.aims.org.au/Web/Services/Medical-Laboratory-Scientist.aspx',
      },
      {
        label: 'AIMS — Fees for Qualification Assessment & Professional Examinations (AUD)',
        url: 'https://www.aims.org.au/Web/Services/Fees-for-Examinations.aspx',
      },
      {
        label: 'AIMS — Guidelines for Assessment (MLS & MLT v18.4, Stage 2 Exam & Blueprint, PDF)',
        url: 'https://www.aims.org.au/common/Uploaded%20files/Overseas%20Skills%20Assessment/Guidelines%20for%20Assessment%20-%20MLS%20MLT%20v18.4.pdf',
      },
      {
        label: 'AIMS — Updated English Language Requirements (12 March 2026 & 3-Year Exam Window)',
        url: 'https://www.aims.org.au/Web/Services/Updated-English-Language-Requirements.aspx',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'lmchk-hong-kong',
    slug: 'lmchk-hong-kong',
    shortName: 'LMCHK',
    fullName: 'Medical Council of Hong Kong Licensing Examination',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody:
      'The Licentiate Committee of the Medical Council of Hong Kong (MCHK)',
    frequency:
      'Held twice annually in Hong Kong only (no overseas test centres): Parts I & II typically late February/early March and late August/early September; Part III in May and mid-November to early December (2027 First Sitting: Parts I & II apply 2–30 Oct 2026, exam late Feb/early Mar 2027; Part III apply 15–30 Mar 2027, exam May 2027)',
    mode: 'offline',
    duration:
      'Part I: two written multiple-choice papers (120 MCQs each) held over two days; Part II: one written Medical English paper; Part III: multi-discipline Clinical Examination held in Hospital Authority hospitals (all sittings in person in Hong Kong)',
    totalMarks:
      'Part I: 240 MCQs across Paper I (120 MCQs: Basic Sciences 10, Medicine 60, Psychiatry 15, Paediatrics 35) and Paper II (120 MCQs: Basic Sciences 10, Medical Ethics/Community Medicine 15, Surgery 45, Orthopaedic Surgery 15, Obstetrics & Gynaecology 35); 1 mark per correct answer, no deduction for wrong/unanswered questions; pass mark 50% (60 marks) in each paper AND 60% (144 marks) combined. Part II: written Medical English proficiency paper. Part III: clinical evaluation across Medicine, Surgery (incl. Orthopaedic Surgery), Obstetrics & Gynaecology, and Paediatrics (130-seat capacity per sitting allocated via Category A/B/C priority)',
    eligibility:
      'Governed by section 7A of the Medical Registration Ordinance (Cap. 161, Laws of Hong Kong): applicants must satisfy the Council of good character and either (i) under section 7A(1)(b)(i) (Form 1A) have satisfactorily completed at least 5 years of Council-approved full-time medical training (including an approved internship) and hold an acceptable medical qualification, or (ii) as an alternative for Hong Kong permanent residents under section 7A(1)(b)(ii) (Form 1B), hold a recognized medical qualification for section 14C special registration. Candidates must pass both Part I and Part II before applying for Part III. Original paper forms and notarized (notary public only) or Secretariat-verified copies must be submitted by registered post or hand delivery (no email/fax). Five consecutive failures in any part require Credentials Sub-committee approval for further attempts. After passing Part III, candidates must complete a Council-determined Period of Assessment (not exceeding 12 months, starting 1 January or 1 July) before applying for full (§14) or special (§14C) registration.',
    websiteUrl: 'https://leip.mchk.org.hk/EN/g_info.html',
    costUsd:
      'Fees payable in Hong Kong Dollars (HKD) via bank draft payable to "Director of Health (Boards & Councils Office)" or HSBC telegraphic transfer (cash and other currencies not accepted; bank charges separate): Application fee HKD 1,590 (non-refundable, paid on application); Examination fees (paid upon eligibility confirmation): Part I HKD 3,220; Part II HKD 1,850; Part III all disciplines HKD 3,540; Part III single-discipline re-sit HKD 1,380.',
    descriptionEn:
      'The LMCHK (Medical Council of Hong Kong Licensing Examination) is Hong Kong’s statutory three-part medical licensing exam for overseas graduates. Conducted twice a year strictly in person in Hong Kong by the Licentiate Committee under section 7A of the Medical Registration Ordinance (Cap. 161), the Licensing Examination evaluates non-locally trained doctors across three sequential parts before a post-examination Period of Assessment in approved Hong Kong hospitals. Part I (Examination in Professional Knowledge, bilingual English and Chinese, usually held at the Hong Kong Academy of Medicine Jockey Club Building) comprises two 120-MCQ papers — Paper I covering Basic Sciences (10), Medicine (60), Psychiatry (15), and Paediatrics (35), and Paper II covering Basic Sciences (10), Medical Ethics/Community Medicine (15), Surgery (45), Orthopaedic Surgery (15), and Obstetrics & Gynaecology (35) — with 1 mark per correct answer, no negative marking, and a required pass mark of 50% (60/120) on each paper plus 60% (144/240) combined. Part II (Proficiency Test in Medical English) is a written English paper required for all candidates (since 1 January 2011, with narrow transitional exemptions only). Candidates who pass both Part I and Part II may apply for Part III (Clinical Examination, held in Hospital Authority hospitals in English, Cantonese, or Putonghua across Medicine, Surgery including Orthopaedic Surgery, Obstetrics & Gynaecology, and Paediatrics), where 130 seats per sitting are allocated via a three-tier priority queue (Category A single-discipline repeaters, Category B candidates with expiring Part I passes or four prior Part III sittings, and Category C all others, with priority points accruing on non-allocation). Applications require original Form 1A, 1B, or 2 submitted by registered post or hand delivery with notary-public notarized or Secretariat-verified documents and HKD payment (HKD 1,590 application plus HKD 3,220 Part I, HKD 1,850 Part II, and HKD 3,540 full / HKD 1,380 single-discipline Part III). Passing all three parts leads to a Hospital Authority Period of Assessment (up to 12 months, starting 1 January or 1 July) for full (§14) or special (§14C) medical registration; appeals must be filed within 14 days. This summary provides general educational information, not Hong Kong medical-registration or immigration advice — confirm active sitting notices, Guidance Notes, and MRO eligibility rules directly on leip.mchk.org.hk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'MCHK LEIP — General Information (Cap. 161 §7A, Parts I–III & Period of Assessment)',
        url: 'https://leip.mchk.org.hk/EN/g_info.html',
      },
      {
        label: 'MCHK LEIP — Application, 2026–2027 Schedule, HKD Fees & Appeal Procedures',
        url: 'https://leip.mchk.org.hk/EN/bexam_I.html',
      },
      {
        label: 'MCHK LEIP — Part I Syllabus, 20 Subjects & Paper I/II MCQ Breakdown',
        url: 'https://leip.mchk.org.hk/EN/bexam_III.html',
      },
      {
        label: 'MCHK LEIP — Frequently Asked Questions (Venues, Notarisation & Internship Start)',
        url: 'https://leip.mchk.org.hk/EN/faq.html',
      },
      {
        label: 'MCHK LEIP — Examination Results & 14-Day Appeal Window',
        url: 'https://leip.mchk.org.hk/EN/aexam_I.html',
      },
      {
        label: 'MCHK Licentiate Committee — 2027 First Sitting Guidance Notes (Pass Marks & 130-Seat Priority, PDF)',
        url: 'https://leip.mchk.org.hk/mchkdocs/2027%20LE%20(FS)%20Guidance%20Notes%20to%20Candidates-English.pdf',
      },
      {
        label: 'MCHK Licentiate Committee — Guideline 2: Exemption in Licensing Examination (PDF)',
        url: 'https://leip.mchk.org.hk/mchkdocs/guideline%202_exemption.pdf',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
