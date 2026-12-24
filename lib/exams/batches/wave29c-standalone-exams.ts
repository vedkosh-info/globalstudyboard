import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 29C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 255 -> 261 exams):
 *   1. frcr-uk              — Fellowship of the Royal College of Radiologists (Clinical Radiology) [UK & Ireland]
 *   2. arrt-usa             — American Registry of Radiologic Technologists Primary Pathway [USA]
 *   3. cceb-canada          — Canadian Chiropractic Examining Board Written & Clinical Examinations [Canada]
 *   4. edaic-europe         — European Diploma in Anaesthesiology and Intensive Care (ESAIC) [Europe]
 *   5. racp-anz             — Royal Australasian College of Physicians Divisional Examinations (DWE & DCE) [Australia & New Zealand]
 *   6. tcmpb-stre-singapore — Singapore TCMPB Qualifying Examinations (Modified-STRE & 2027 CCA) [East & Southeast Asia]
 *
 * Every fact, statutory clause, fee, timetable, attempt cap, currency window, and URL was verified
 * directly against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official Tier-1 regulator HTML and PDF sources on 2026-12-15.
 */
export const WAVE29C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'frcr-uk',
    slug: 'frcr-uk',
    shortName: 'FRCR',
    fullName:
      'Fellowship of the Royal College of Radiologists (Clinical Radiology: CR1, CR2A & CR2B)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'The Royal College of Radiologists (RCR)',
    frequency:
      'First FRCR (CR1) runs three times yearly (March, June, September 2027); Final Part 2A (CR2A) runs twice yearly (April, November 2027); Final Part 2B (CR2B) runs four times yearly (January, April, June, October 2027)',
    mode: 'online',
    duration:
      'Three sequential postgraduate medical exam stages delivered digitally at RCR UK and global exam venues: First FRCR (two modules: Physics & Anatomy, delivered via Speedwell/Assess), Final Part 2A (two 120-question SBA papers over two days on the Speedwell digital platform), and Final Part 2B (two reporting components plus an oral component presented digitally on a computer workstation via the risr/Assess platform in one sitting)',
    totalMarks:
      'Assessments defined in the UK Specialty Training Curriculum for Clinical Radiology and meeting GMC quality standards: First FRCR requires passing both Physics and Anatomy modules; Final Part 2A comprises two 120-question Single Best Answer (SBA) papers; Final Part 2B assesses two digital reporting components and an oral examination taken together at the same sitting',
    eligibility:
      'Candidates must hold a primary medical degree (e.g. MBBS, BMBS, MBChB, MBBCh) from an institution recognised by the World Directory of Medical Schools and hold or have held a training post in clinical radiology or a related discipline (the First FRCR Physics exam is also open to dentists training in dental radiology who hold a primary dental degree and are registered to practise as a dentist by a regulatory body). Entry to Final Part 2A requires passing all parts of First FRCR, and entry to Final Part 2B requires passing Final Part 2A; minimum time-in-training requirements (at least 22 months whole-time equivalent [WTE] for Part 2A and 32 months WTE for Part 2B) apply to UK resident doctors in a formal training programme with a national training number, while other candidates with varying training experience may attempt exams guided by those timings. Candidates erased or suspended from the GMC, GDC, or equivalent international register are ineligible, and UK trainees require Training Programme Director (TPD) support and active RCR membership. No exemptions are granted. Under GMC-aligned RCR regulations, candidates have a maximum of six attempts at any FRCR exam, four years to pass both First FRCR modules from the first passed module, seven calendar years after First FRCR to enter Part 2A, and seven calendar years after Part 2A to enter Part 2B (failed Part 2B candidates re-sit at the second sitting or after six months, whichever is shorter).',
    websiteUrl:
      'https://www.rcr.ac.uk/exams-training/rcr-exams/clinical-radiology-exams/',
    descriptionEn:
      'FRCR is the Royal College of Radiologists’ three-part postgraduate qualification in Clinical Radiology (First FRCR, Part 2A, and Part 2B). Defined in the UK Specialty Training Curriculum for Clinical Radiology and meeting rigorous General Medical Council (GMC) quality standards, FRCR serves UK specialty trainees progressing toward consultant practice and can also be used by doctors trained outside the UK as an alternative to PLAB for GMC Medical Register entry or as evidence supporting Specialist Register entry via the equivalence process (CESR). First FRCR (CR1) tests Physics and Radiological Anatomy as two independent modules (2027 dates: 11–12 March, 10–11 June, and 9–10 September 2027; 2027 UK fees GBP 419–498 for members and GBP 663 for non-members per module, with global centres in Egypt, Hong Kong, India [Hyderabad], Malaysia, Pakistan, and Singapore). Final Part 2A (CR2A) consists of two 120-question Single Best Answer (SBA) papers (20–21 April and 2–3 November 2027; UK fees GBP 562–668 for members and GBP 889 for non-members). Final Part 2B (CR2B) combines two digital reporting components and an oral examination in a single sitting on a computer workstation via the risr/Assess platform (January, April, June, and October 2027; UK fees GBP 1,186–1,223 for members and GBP 1,627 for non-members, reflecting RCR’s published 2027 fee adjustment). RCR regulations enforce a GMC maximum of six attempts per exam, four years to complete First FRCR, and seven calendar years of currency between consecutive parts. This summary provides general educational guidance, not UK medical registration or immigration advice — confirm active venue bookings, 2027 fee bands, and GMC requirements directly on rcr.ac.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCR — Clinical Radiology Exams Hub',
        url: 'https://www.rcr.ac.uk/exams-training/rcr-exams/clinical-radiology-exams/',
      },
      {
        label: 'RCR — First FRCR (CR1) Dates, Fees & Venues (2027)',
        url: 'https://www.rcr.ac.uk/exams-training/rcr-exams/clinical-radiology-exams/frcr-part-1-radiology-cr1/',
      },
      {
        label: 'RCR — Final FRCR Part 2A (CR2A) SBA Format, 2027 Dates & Fees',
        url: 'https://www.rcr.ac.uk/exams-training/rcr-exams/clinical-radiology-exams/frcr-part-2a-radiology-cr2a/',
      },
      {
        label: 'RCR — Final FRCR Part 2B (CR2B) Reporting, Oral & 2027 Fees',
        url: 'https://www.rcr.ac.uk/exams-training/rcr-exams/clinical-radiology-exams/frcr-part-2b-radiology-cr2b/',
      },
      {
        label: 'RCR — 2027 Exam Fees Explainer',
        url: 'https://www.rcr.ac.uk/exams-training/rcr-exams/exam-help-guidance/2027-exam-fees-explainer/',
      },
      {
        label: 'RCR — Clinical Radiology Exam Regulations (Eligibility, 6 Attempts & Currency)',
        url: 'https://www.rcr.ac.uk/exams-training/rcr-exams/exam-regulations-policies/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'arrt-usa',
    slug: 'arrt-usa',
    shortName: 'ARRT',
    fullName:
      'American Registry of Radiologic Technologists Primary Pathway Certification & Registration',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'American Registry of Radiologic Technologists (ARRT)',
    frequency:
      'Computer-based examinations taken during an assigned ARRT exam window after education and ethics requirements are met',
    mode: 'online',
    duration:
      'Computer-based discipline-specific examination with allotted time determined by ARRT’s Practice Analysis Advisory Committees based on question count, plus time for a pre-exam tutorial, nondisclosure agreement, and post-exam survey',
    totalMarks:
      'Scaled score range from 1 to 99 with a minimum total scaled score of 75 required to pass (not a percentage; raw cut scores vary by exam version to maintain fairness across forms). Sonography exception: candidates must achieve both a 75 overall scaled score and scaled section scores of 7.5 on both the Abdomen and OB-GYN sections. A preliminary scaled score appears at the test center, and official results with section breakdowns post in the candidate’s ARRT online account within about 10 business days',
    eligibility:
      'Primary eligibility pathway candidates must satisfy three requirements: (1) Education — earn an associate’s degree or higher and complete an ARRT-approved educational program in the same discipline (Magnetic Resonance Imaging, Nuclear Medicine Technology, Radiation Therapy, Radiography, Sonography, or Vascular Sonography); (2) Ethics — demonstrate good moral character under ARRT’s ethics standards (with an Ethics Review Preapplication option available); and (3) Examination — pass the discipline exam within three attempts or three years (whichever comes first), starting from the initial ARRT exam window. Candidates who hit the limit must enroll in and complete an ARRT-recognized educational program in that discipline again to regain primary-pathway eligibility. ADA testing accommodation requests must be submitted with the application before an exam window is assigned.',
    websiteUrl:
      'https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements',
    descriptionEn:
      'ARRT certifies and registers entry-level medical imaging and radiation therapy professionals in the United States across six primary disciplines. Administered by the American Registry of Radiologic Technologists, the primary eligibility pathway leads to Registered Technologist (R.T.) certification and registration in Magnetic Resonance Imaging, Nuclear Medicine Technology, Radiation Therapy, Radiography, Sonography, or Vascular Sonography (MRI and Vascular Sonography are also available through ARRT’s postprimary pathway, alongside Imaging Assistant and Registered Radiologist Assistant credentials). Candidates must hold an associate’s degree or higher, complete an ARRT-approved educational program in their target discipline, meet ARRT’s ethics standards, pay the USD 225 primary application fee (accepted by Visa, MasterCard, Discover, and American Express), and pass the computer-based examination. Exams are scored on a 1–99 scaled score where 75 is the passing threshold (with a mandatory Sonography exception requiring both a 75 overall scaled score and scaled section scores of 7.5 on the Abdomen and OB-GYN sections); candidates receive a preliminary scaled score at the test center, official results in their ARRT online account within about 10 business days, and a mailed certificate packet roughly two weeks after result notification. Under ARRT’s three-attempts-in-three-years rule, eligibility ends after three unsuccessful attempts or three years (whichever comes first) from the initial exam window start date, after which primary-pathway candidates must complete an ARRT-recognized educational program again to regain eligibility. Some US states use ARRT exams in their licensing process; attempts as a state candidate count toward ARRT’s three-attempt limit, and passing as a state candidate does not confer ARRT certification and registration. This summary provides general educational guidance, not US state licensure or immigration advice — confirm discipline content outlines, handbooks, and state licensing rules directly on arrt.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ARRT — Credential Types (I.A., R.T. & R.R.A.)',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/credential-types',
      },
      {
        label: 'ARRT — Primary Eligibility Pathway Requirements',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements',
      },
      {
        label: 'ARRT — Examination Requirement Overview',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/exam/examination-requirement',
      },
      {
        label: 'ARRT — Preparing for Your Exam (CBT Format, Content Outlines & ADA)',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/exam/preparing-for-your-exam',
      },
      {
        label: 'ARRT — Application Fees (USD 225 Primary Fee)',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/how-to-apply/application-fees',
      },
      {
        label: 'ARRT — After the Exam Overview',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/exam/after-the-exam',
      },
      {
        label: 'ARRT — Exam Scoring (1–99 Scaled Score, 75 Passing Score & 10-Day Results)',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/exam/after-the-exam/exam-scoring',
      },
      {
        label: 'ARRT — Three Attempts in Three Years Policy',
        url: 'https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/exam/after-the-exam/three-attempts-in-three-years',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'cceb-canada',
    slug: 'cceb-canada',
    shortName: 'CCEB',
    fullName:
      'Canadian Chiropractic Examining Board Written & Clinical Examinations',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Chiropractic Examining Board (CCEB)',
    frequency:
      'Three administrations per year (2027 Written dates: 20 February, 8 May, and 16 October 2027; 2027 Clinical dates: 7 February, 29–30 May, and 2 October 2027)',
    mode: 'both',
    duration:
      'Written Examination: one-day remote-proctored multiple-choice exam with 255 items (scored and field-test items) split across two 3-hour morning and afternoon sessions; Clinical Examination (OSCE): in-person exam in Hamilton with 12 active scoring stations',
    totalMarks:
      'Written Examination is cumulative across morning and afternoon sessions (1 point per scored item; modified Angoff cut score; no curved grading); Clinical Examination (OSCE) uses Borderline Regression across 12 active stations (fully compensatory across task checklists of ~10–15 binary items and a Patient Interaction Assessment Scale; no minimum number of passing stations). Combined results release within 4–6 weeks after the second exam of an administration period',
    eligibility:
      'Candidates must be attending or have graduated from an Accredited or Approved chiropractic education program (Experienced Practitioners require written approval from a Canadian provincial or territorial chiropractic regulatory body, and Recertification Practitioners must be directed by a Canadian regulatory body to retake the examinations in whole or in part). Under CCEB’s Examination Eligibility Policy (approved November 2025 for implementation May 2026), candidates may sit the Written Examination up to 10 months before graduation and the Clinical Examination up to 3 months before graduation (both may be applied for together within 3 months of graduation). Candidates are permitted a maximum of four attempts for the Written Examination and four attempts for the Clinical Examination (no further attempts after a fourth failure on either component) and must pass both components within four years of their first Written Examination attempt. CCEB Certificates issue only after passing both exams and CCEB receiving the final official graduation transcript directly from the program within three months of completing both exams.',
    websiteUrl: 'https://cceb.ca/about-cceb/',
    descriptionEn:
      'CCEB administers Canada’s national Written and Clinical (OSCE) entry-to-practice examinations for chiropractic licensure across Canadian regulators. Operated by the national not-for-profit Canadian Chiropractic Examining Board on behalf of its member provincial and territorial chiropractic regulators, the two-part exam pathway runs three times per year. Effective October 2025, the Written Examination is delivered via remote proctoring only (except for approved testing accommodations), comprising 255 standard four-option and case-based multiple-choice items across two 3-hour morning and afternoon sessions (2027 dates: 20 February, 8 May, and 16 October 2027; CAD 1,750). The Clinical Examination is an in-person Objective Structured Clinical Examination (OSCE) in Hamilton consisting of 12 active scoring stations assessing four clinical competency roles through task checklists and a Patient Interaction Assessment Scale (2027 dates: 7 February, 29–30 May, and 2 October 2027; CAD 3,350). Written exams are scored cumulatively using a modified Angoff pass score, while Clinical OSCE exams use a fully compensatory Borderline Regression pass score, with combined results released within 4–6 weeks. Under CCEB’s May 2026 Eligibility Policy, candidates are limited to four attempts per component and have four years from their first Written attempt to pass both examinations (with final graduation proof due within three months). This summary provides general educational guidance, not Canadian provincial licensure or immigration advice — confirm active application deadlines, fees, and provincial registration rules directly on cceb.ca and with the target Canadian chiropractic regulator.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CCEB — About the Canadian Chiropractic Examining Board',
        url: 'https://cceb.ca/about-cceb/',
      },
      {
        label: 'CCEB — Upcoming Exams (2027 Written & Clinical Dates & Remote Proctoring)',
        url: 'https://cceb.ca/upcoming-exams/',
      },
      {
        label: 'CCEB — Examination Fees (CAD 1,750 Written & CAD 3,350 Clinical)',
        url: 'https://cceb.ca/exam-fees/',
      },
      {
        label: 'CCEB — How to Apply (Deadlines & Documentation)',
        url: 'https://cceb.ca/apply/',
      },
      {
        label: 'CCEB — Examinations Candidate Handbook (February 2026 PDF — 255 MCQs, 12 Stations & Scoring)',
        url: 'https://cceb.ca/docs/CCEB-Exam-Candidate-Handbook_EN.pdf',
      },
      {
        label: 'CCEB — Examination Eligibility Policy (May 2026 PDF — 4 Attempts & 4-Year Timeframe)',
        url: 'https://cceb.ca/docs/Examination-Eligibility-Policy_EN.pdf',
      },
    ],
    lastVerified: '2026-12-15',
    contentUpdated: '2026-12-24',
  },

  {
    id: 'edaic-europe',
    slug: 'edaic-europe',
    shortName: 'EDAIC',
    fullName:
      'European Diploma in Anaesthesiology and Intensive Care (Part I & Part II)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'European Society of Anaesthesiology and Intensive Care (ESAIC)',
    frequency:
      'Part I Written runs once yearly in September (next sitting: Saturday, 11 September 2027); Part II Oral runs annually between February and December across onsite and online centres (2027 registration closes 21 December 2026)',
    mode: 'both',
    duration:
      'Part I Written: two 60-question Multiple True/False (MTF) papers (Paper A Basic Science & Paper B Clinical Anaesthesia and Intensive Care Medicine) of 2 hours each on paper or 90 minutes each on computer at an accredited centre; Part II Oral: single day comprising four separate 25-minute Structured Oral Examinations (SOEs) before pairs of examiners (eight examiners total)',
    totalMarks:
      'Part I awards marks for each correct True/False response across 60 questions per paper (each with a stem and five True/False responses) with no negative marking (pass marks are standard-set annually against reference items so candidates are not penalized by cohort variation); Part II results are validated by the Board of Examiners during call-over and issued on the examination day, leading to the DESAIC blockchain digital diploma once all requirements are met',
    eligibility:
      'Open to candidates of any nationality. Part I admission requires holding a primary medical degree (with a sworn English translation if not issued in an EDAIC examination language). Part II admission requires having passed Part I plus either (1) holding a specialist diploma in anaesthesiology permitting full and unrestricted practice in the country of issuance, or (2) being in the final year of specialist anaesthesiology training in a World Health Organisation European member state or Brazil (supported by an ESAIC Trainee Letter; the final EDAIC diploma is awarded only once ESAIC receives the final specialist diploma). In select mandatory/officially recognised countries such as Romania (SRATI) and Switzerland (SSAPM), Part I registration runs through the national authority.',
    websiteUrl: 'https://esaic.org/professional-growth/edaic/',
    descriptionEn:
      'EDAIC is the multilingual two-part European Diploma in Anaesthesiology and Intensive Care examination run by ESAIC and endorsed by EBA and UEMS. Endorsed by the European Board of Anaesthesiology (EBA) of UEMS through CESMA and aligned with UEMS European Training Requirements in Anaesthesiology (and commended by WFSA), EDAIC assesses basic sciences and clinical anaesthesiology and intensive care knowledge across Europe and internationally. Part I (Written) runs annually in September (next sitting: Saturday, 11 September 2027) at accredited test centres (never from home, with selected centres testing on computer) in 11 languages — English, German, French, Spanish, Italian, Russian, Polish, Hungarian, Portuguese, Turkish, and Romanian (with English always supplied alongside) — across two 60-question Multiple True/False papers with no negative marking (2 hours per paper, or 90 minutes on computer). Part II (Oral) runs between February and December across onsite and online centres (for 2027: 12 onsite centres including Frankfurt, Erlangen, Gottingen, Madrid, Porto, Uppsala, Warsaw, London, Ankara, Istanbul, Izmir, and Cairo plus 6 online centres) in a single day of four 25-minute Structured Oral Examinations before eight examiners, with same-day results and Italian planned among Part II languages from 2027. Published fees vary by recognition tier and ESAIC membership: EUR 180 for Part I in mandatory/officially recognised countries (including Austria, Belgium, Finland, Hungary, Malta, Netherlands, Poland, Portugal, Romania, and Switzerland) and EUR 300 for Part II for national-register candidates in Malta (mandatory) and Türkiye (official recognition), EUR 290–360 (Part I) / EUR 450–510 (Part II) in European middle-income countries, and EUR 380–450 (Part I) / EUR 600–660 (Part II) elsewhere (EUR 50 handling fee for pre-deadline centre/language changes; PayPal not accepted). Diplomates receive the DESAIC title and a blockchain digital credential verifiable for life. This summary provides general educational guidance, not EU medical licensing or visa advice — confirm active registration windows, specialist-diploma eligibility lists, and national medical board rules directly on esaic.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ESAIC — EDAIC Overview, UEMS/EBA Endorsement, Digital Diploma & Fee Tiers',
        url: 'https://esaic.org/professional-growth/edaic/',
      },
      {
        label: 'ESAIC — EDAIC Part I Examination (11 September 2027, Languages & No Negative Marking)',
        url: 'https://esaic.org/professional-growth/edaic/part-i-examination/',
      },
      {
        label: 'ESAIC — EDAIC Part II Oral Examination (2027 Centres, Registration & Languages)',
        url: 'https://esaic.org/professional-growth/edaic/part-ii-examination/',
      },
      {
        label: 'ESAIC — Diploma Guide (2025 PDF — Paper Structure, 4x25-Min SOEs & Entry Criteria)',
        url: 'https://esaic.org/wp-content/uploads/2025/06/Diploma-Guide-English-2025.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'racp-anz',
    slug: 'racp-anz',
    shortName: 'RACP Divisional',
    fullName:
      'Royal Australasian College of Physicians Divisional Written & Clinical Examinations (DWE & DCE)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Royal Australasian College of Physicians (RACP)',
    frequency:
      'DWE runs twice yearly (2027 dates: Tuesday 9 February 2027 [reserve 2 March] and Tuesday 19 October 2027); DCE runs annually in May–July across Australia and Aotearoa New Zealand',
    mode: 'offline',
    duration:
      'Divisional Written Examination (DWE): paper-based exam in 2 sections — Clinical Applications (100 questions: 92 MCQs + 8 EMQs, 3 hours 10 minutes) and Medical Sciences (70 questions: 66 MCQs + 4 EMQs, 2 hours 10 minutes); Divisional Clinical Examination (DCE): conducted in a clinical setting with real patients comprising 2 Long Cases (95 minutes each) and 4 Short Cases (17 minutes each)',
    totalMarks:
      'Standard-set written and clinical examinations across Adult Internal Medicine and Paediatrics & Child Health; DWE combines single-best-answer 4-option MCQs and Extended Matching Questions (EMQs) with visual interpretation items, while DCE assesses live clinical reasoning across 2 Long Cases (60 min review, 10 min preparation, 25 min examiner discussion) and 4 Short Cases (2 min stem, 15 min observed patient review)',
    eligibility:
      'Open to registered RACP Basic Trainees in Adult Internal Medicine or Paediatrics & Child Health in Australia and Aotearoa New Zealand. Under RACP’s 2027 DWE and DCE Eligibility Changes (taking effect from February 2027), first-time DWE eligibility is based on completing the Foundation Phase of Basic Training (new curriculum) or 12 months FTE certified Basic Training (PREP), while first-time DCE eligibility requires passing the DWE and completing both the Foundation and Consolidation Phases (minimum 24 months certified FTE). Under RACP’s 2027 DCE Attempt Limit Changes, the maximum number of DCE attempts increases from 3 to 4 for eligible current Basic Trainees (aligning with the maximum of 4 DWE attempts); all exam attempts must be completed within the Basic Training time limit under the Progression Through Training Policy.',
    websiteUrl: 'https://www.racp.edu.au/trainees/examinations',
    descriptionEn:
      'RACP Divisional examinations (DWE and DCE) assess Basic Training physicians across Australia and Aotearoa New Zealand in Adult Medicine and Paediatrics. Administered across Australia and Aotearoa New Zealand by the Royal Australasian College of Physicians, passing both the Divisional Written Examination (DWE) and Divisional Clinical Examination (DCE) is required to complete Basic Training before progressing to Advanced Training. The paper-based DWE comprises two sections — Clinical Applications (100 questions: 92 MCQs and 8 EMQs in 3 hours 10 minutes) and Medical Sciences (70 questions: 66 MCQs and 4 EMQs in 2 hours 10 minutes) — with confirmed 2027 sittings on Tuesday, 9 February 2027 (reserve 2 March 2027) and Tuesday, 19 October 2027. Conducted in a clinical setting with real patients, the DCE assesses trainees across 2 Long Cases (95 minutes each) and 4 Short Cases (17 minutes each), scheduled in May–July 2027 across Australia and Aotearoa New Zealand (Paediatrics & Child Health in May 2027; Adult Medicine in June–July 2027). Published GST-exempt 2027 examination fees are AUD 2,399.00 / NZD 2,758.85 for Written Examinations and AUD 3,589.00 / NZD 4,127.35 for the Divisional Clinical Examination (fee waivers exist for eligible Aboriginal, Torres Strait Islander, Māori, and Pacific trainees under RACP’s Fee Initiative). From 2027, RACP shifts first-time DWE/DCE eligibility to training-phase completion (Foundation Phase for DWE; DWE plus Foundation and Consolidation Phases for DCE) and expands maximum DCE attempts from 3 to 4, matching DWE’s 4-attempt cap within the Basic Training time limit. This summary provides general educational guidance, not Australian or New Zealand medical registration or migration advice — confirm active application cutoffs, training-phase rules, and 2027 fees directly on racp.edu.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RACP — Examinations Hub',
        url: 'https://www.racp.edu.au/trainees/examinations',
      },
      {
        label: 'RACP — Divisional Written Examination (DWE) Overview',
        url: 'https://www.racp.edu.au/trainees/examinations/divisional-written-examination',
      },
      {
        label: 'RACP — DWE February 2027 Dates & Two-Section MCQ/EMQ Format',
        url: 'https://www.racp.edu.au/trainees/examinations/divisional-written-examination/dwe-february-2027',
      },
      {
        label: 'RACP — DWE October 2027 Key Dates',
        url: 'https://www.racp.edu.au/trainees/examinations/divisional-written-examination/october-2027',
      },
      {
        label: 'RACP — Divisional Clinical Examination (DCE) Overview',
        url: 'https://www.racp.edu.au/trainees/examinations/divisional-clinical-examination',
      },
      {
        label: 'RACP — Adult Medicine DCE (2027 Dates & 2 Long / 4 Short Case Format)',
        url: 'https://www.racp.edu.au/trainees/examinations/divisional-clinical-examination/adult-medicine-dce',
      },
      {
        label: 'RACP — Paediatrics & Child Health DCE (2027 Dates)',
        url: 'https://www.racp.edu.au/trainees/examinations/divisional-clinical-examination/paediatrics-child-health-dce',
      },
      {
        label: 'RACP — 2027 DWE & DCE Eligibility Changes',
        url: 'https://www.racp.edu.au/trainees/examinations/dwe-dce-eligibility-changes',
      },
      {
        label: 'RACP — 2027 DCE Attempt Limit Changes (3 to 4 Attempts)',
        url: 'https://www.racp.edu.au/trainees/examinations/dce-attempt-limit-changes',
      },
      {
        label: 'RACP — 2027 Fees (GST-Exempt AUD & NZD Exam Fees)',
        url: 'https://www.racp.edu.au/become-a-physician/fees',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'tcmpb-stre-singapore',
    slug: 'tcmpb-stre-singapore',
    shortName: 'TCMPB Qualifying',
    fullName:
      'Singapore Traditional Chinese Medicine Practitioners Board Qualifying Examinations (Modified-STRE & CCA)',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody:
      'Traditional Chinese Medicine Practitioners Board (TCMPB), Singapore',
    frequency:
      'Main Qualifying Examination conducted once a year in Chinese, plus an annual Supplementary Examination (introduced April 2025) for eligible candidates retaking failed components',
    mode: 'offline',
    duration:
      'Phase 1 (2025–2026 Modified-STRE): 5 papers (2 papers for Modified-SARE); Phase 2 (from 2027 Clinical Competency Assessment — CCA): CCA-TCMP runs 10 stations over 2 days (60 minutes per day; 12 minutes per station = 2 min reading, 8 min exam, 2 min transition) and CCA-A runs 6 stations in 1 day (72 minutes total)',
    totalMarks:
      'Overall Pass or Fail outcome only (no detailed score breakdown provided). Under the 2027 CCA format, CCA-TCMP requires passing at least 8 of 10 stations (≥60% per station with zero critical-error safety breaches on Stations 1–4 and 7) plus an overall average ≥60%; CCA-A requires passing at least 5 of 6 stations (≥60% per station with zero critical errors on Stations 1–3 and 5) plus an overall average ≥60%',
    eligibility:
      'Applicants must meet TCMPB registration requirements under Singapore’s Traditional Chinese Medicine Practitioners Act and Regulations: graduates of approved local TCM institutions (NTU, Singapore College of TCM, Institute of Chinese Medical Studies) or holders of recognised foreign TCM qualifications (Singaporeans without valid foreign registration must complete at least 1 year of clinical attachment including ≥403 hours of structured clinical training at an approved local TCM educational institution; conditional-registration practitioners must complete at least 1 year of supervised local practice with no adverse reports). Modified-SARE / CCA-A is open to Singapore-registered western medical practitioners completing approved acupuncture training. Under the TCMPB Examinations Attempt Policy, candidates have a maximum of four attempts (supplementary exams count as one attempt) within 5 years of their first attempt (graduated before 1 January 2023) or 6 years of graduation (graduated on or after 1 January 2023); candidates exhausting four attempts may complete a one-year Refresher Course for one final set of four attempts within 6 years of Refresher Course graduation.',
    websiteUrl:
      'https://www.tcmpb.gov.sg/for-professionals/apply-for-registration/registration-requirements/',
    descriptionEn:
      'TCMPB Qualifying examinations (Modified-STRE and from 2027 the CCA) assess eligibility for Traditional Chinese Medicine registration in Singapore. Conducted annually in Chinese by Singapore’s statutory Traditional Chinese Medicine Practitioners Board under the Traditional Chinese Medicine Practitioners Act and Regulations, the examination is transitioning in two phases toward clinical competency assessment. In Phase 1 (2025–2026), the Modified-STRE comprises five papers — Ethical Code and Ethical Guidelines, Written Case Analysis, TCM Clinical Appraisal, Acupoint Localisation, and Acupuncture Techniques (while Modified-SARE for registered western medical practitioners taking acupuncture comprises two papers). From 2027 (Phase 2), the Clinical Competency Assessment (CCA) replaces Modified-STRE using an Objective Structured Clinical Examination (OSCE) format alongside two written papers: CCA-TCMP tests 10 stations over two days (60 minutes per day, 12 minutes per station) requiring candidates to pass at least 8 of 10 stations (≥60% and no critical-error safety breach per passed station) with an overall ≥60% average, while CCA-A tests 6 stations in one day (72 minutes, requiring at least 5 of 6 stations at ≥60% with no critical-error safety breach per passed station and an overall ≥60% average). A Supplementary Examination (introduced April 2025) lets candidates who attempted all main components retake only failed stations in the following year within specified limits (for CCA-TCMP: failing 1–2 stations with <60% overall or 3 stations with ≥60% overall; failing 3 stations with <60% overall or 4 or more stations requires retaking all 10). Candidates have up to four attempts within 5 or 6 years depending on graduation cohort (with one additional four-attempt window after a one-year Refresher Course), and passing the exam is a prerequisite — not a guarantee — for registration and Practising Certificate issuance (inquiries: TCMPB@spb.gov.sg). This summary provides general educational guidance, not Singapore statutory registration or employment-pass advice — confirm active examination schedules, prescribed non-refundable fees, and registration rules directly on tcmpb.gov.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'TCMPB Singapore — Registration Requirements, Modified-STRE, 2027 CCA OSCE, Passing Standards & Attempt Policy',
        url: 'https://www.tcmpb.gov.sg/for-professionals/apply-for-registration/registration-requirements/',
      },
      {
        label: 'TCMPB Singapore — Application for Registration, Prescribed Fees & Practising Certificate',
        url: 'https://www.tcmpb.gov.sg/for-professionals/apply-for-registration/application-for-registration/',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
