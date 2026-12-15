import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 21C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 207 -> 213 exams):
 *   1. kings-inns-entrance-exam           — King's Inns Barrister-at-Law Entrance Examination [UK & Ireland]
 *   2. cpa-exam-usa                       — Uniform CPA Examination (AICPA & NASBA) [USA]
 *   3. camrt-canada                       — CAMRT Entry-to-Practice Certification Examination [Canada]
 *   4. apc-opra-australia                 — Overseas Pharmacist Readiness Assessment (OPRA) Exam [Australia & New Zealand]
 *   5. estonian-language-proficiency-exam — Estonian Language Proficiency Examinations (CEFR A2–C1 — Harno) [Europe]
 *   6. sile-bar-singapore                 — Singapore Bar Examinations (Part A & Part B — SILE) [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, ministry, and examination board pages on 2026-12-14.
 */
export const WAVE21C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'kings-inns-entrance-exam',
    slug: 'kings-inns-entrance-exam',
    shortName: "King's Inns Entrance Exam",
    fullName: "King's Inns Barrister-at-Law Entrance Examination (Ireland)",
    region: 'uk-ireland',
    domain: 'law',
    conductingBody: "The Honorable Society of King's Inns",
    frequency:
      'Annual examination usually held in August (standard application deadline midnight 31 May; late applications midnight Irish time 30 June; results and offers in early September)',
    mode: 'online',
    duration:
      'Five closed-book, human-invigilated written papers typed on candidates’ laptops via Moodle with Lockdown Browser in person at King’s Inns (Contract Law, Criminal Law, Irish Constitutional Law, Law of Tort, Law of Evidence)',
    totalMarks:
      'Assessed across five compulsory law subjects (Contract Law, Criminal Law, Irish Constitutional Law, Law of Tort, and Law of Evidence); annual syllabi and reading lists are usually published in April/May, with the exam timetable posted on the Entrance Examination page',
    eligibility:
      'Hold either the Diploma in Legal Studies from King’s Inns, OR an approved law degree/approved postgraduate diploma in which the applicant passed six prerequisite core subjects: Company Law (10 credits), Administrative Law (5 credits including Grounds of Judicial Review), Land Law (10 credits), European Law (10 credits), Equity and Trust (10 credits), and Jurisprudence (5 credits minimum); separate transfer routes exist for qualified lawyers from Ireland, Northern Ireland, England and Wales, and EU Member States under Education Rules 20, 23, 24, and 25.',
    websiteUrl:
      'https://www.kingsinns.ie/the-barrister-profession/entrance-examination',
    costUsd:
      'EUR 600 non-refundable entrance examination application fee (on or before 31 May) or EUR 1,000 non-refundable late fee (1–30 June); subsequent Degree of Barrister-at-Law tuition is EUR 14,500 full-time (1 year) or EUR 16,000 modular part-time (2 years, EUR 8,000/year; EUR 220 facilitation fee per academic year for part-payments; EUR 200/month late tuition fee).',
    descriptionEn:
      "King's Inns Entrance Exam is the annual admission examination for the Degree of Barrister-at-Law professional course in Ireland. Conducted by The Honorable Society of King’s Inns in Dublin, the Entrance Examination usually takes place each August and serves as the gateway to the professional course leading to admission to the Degree of Barrister-at-Law, Call to the Bar by the Chief Justice of Ireland (typically at the Four Courts following mid-July or mid-October admission ceremonies), and eligibility for entry on the Roll of Practising Barristers maintained by the Legal Services Regulatory Authority (LSRA). To sit the exam, candidates must hold either the King’s Inns Diploma in Legal Studies, or an approved law degree or approved postgraduate diploma showing passes in six prerequisite core subjects: Company Law (10 credits), Administrative Law (5 credits including Grounds of Judicial Review), Land Law (10 credits), European Law (10 credits), Equity and Trust (10 credits), and Jurisprudence (5 credits minimum). The examination covers five subjects — Contract Law, Criminal Law, Irish Constitutional Law, Law of Tort, and Law of Evidence — delivered in person at King’s Inns as a closed-book, human-invigilated laptop-based exam on Moodle using Lockdown Browser (blocking internet and local file access). Online applications close at midnight on 31 May with a non-refundable EUR 600 fee (late applications accepted until midnight Irish time on 30 June for a non-refundable EUR 1,000 fee); required portal documents include full degree transcripts (by 1 July for summer finalists), a signed Student Admission Declaration, two signed Character References (Certificates of Standing), passport or EU passport card / EU driving licence scan, photo, and optional disability accommodation evidence. Results and offers issue in early September, followed by tuition acceptance for either the 1-year full-time course (EUR 14,500) or the 2-year modular part-time course (EUR 16,000 total; EUR 220 facilitation fee per academic year for part-payments; EUR 200/month late tuition penalty). Qualified barristers from Northern Ireland (Rule 20), Irish solicitors (Rule 23), EU Member State lawyers (Rule 24), and England and Wales barristers (Rule 25) apply under the Specially Qualified Applicants transfer rules. This summary is general educational information, not Irish legal or immigration advice — confirm active syllabi, approved-degree schedules, fees, and visa rules directly on kingsinns.ie.",
    collegesAccepting: [],
    sources: [
      {
        label: "King's Inns — Barrister-at-Law Entrance Examination (Eligibility, 5 Subjects, Moodle Format & Fees)",
        url: 'https://www.kingsinns.ie/the-barrister-profession/entrance-examination',
      },
      {
        label: "King's Inns — Degree of Barrister-at-Law (Full-Time/Modular Structure, EUR 14,500/16,000 Tuition & Call to the Bar)",
        url: 'https://www.kingsinns.ie/study-law/degrees/degree-of-barrister-at-law',
      },
      {
        label: "King's Inns — Specially Qualified Applicants (Transfer Rules 20, 23, 24 & 25)",
        url: 'https://www.kingsinns.ie/the-barrister-profession/specially-qualified-applicants',
      },
      {
        label: "King's Inns — Tuition Fees & Late Payment Policy (EUR 200/Month)",
        url: 'https://www.kingsinns.ie/study-law/tuition-fees',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'cpa-exam-usa',
    slug: 'cpa-exam-usa',
    shortName: 'CPA Exam (USA)',
    fullName: 'Uniform CPA Examination (U.S. Certified Public Accountant Licensure)',
    region: 'usa',
    domain: 'management',
    conductingBody: 'AICPA & NASBA (National Association of State Boards of Accountancy)',
    frequency:
      'Core sections (AUD, FAR, REG) offer year-round continuous testing; Discipline sections (BAR, ISC, TCP) test in the first month of each quarter (no exams 1–11 July 2027 during platform transition; adjusted schedule starts 12 July 2027)',
    mode: 'online',
    duration:
      'Four 4-hour computer-based sections (16 hours total testing time) at Prometric test centers, each with a standardized 15-minute break midway that does not count against testing time',
    totalMarks:
      'Passing scaled score of 75 or higher per section (not a percentage and not curved): 50% MCQs / 50% TBSs on AUD, FAR, REG, BAR, and TCP; 60% MCQs / 40% TBSs on ISC',
    eligibility:
      'Education, experience, and residency eligibility rules are set individually by each of the 55 U.S. Boards of Accountancy; candidates with international education submit a jurisdiction-specific education evaluation, and candidates testing outside the U.S. must establish eligibility through a jurisdiction participating in international administration of the Exam before obtaining a single-section Notice to Schedule (NTS).',
    websiteUrl: 'https://nasba.org/exams/cpaexam/',
    costUsd:
      'Application, administration, and examination fees vary by U.S. State Board of Accountancy; Guam testing carries a surcharge, and testing at international Prometric locations adds non-refundable fees of USD 390.00 per section (USD 460.00 per section in India).',
    descriptionEn:
      'CPA Exam (USA) is the Uniform CPA Examination required across 55 U.S. jurisdictions for licensure as a Certified Public Accountant. Scored by the American Institute of Certified Public Accountants (AICPA, which publishes the CPA Exam Blueprints) with application processing, credential evaluation, and score reporting services delivered for participating state boards by NASBA CPA Examination Services (CPAES) via the CPA Portal and NASBA CPA Mobile App, the examination comprises four 4-hour sections (16 hours total testing time) combining Multiple-Choice Questions (MCQs) and Task-Based Simulations (TBSs), plus an optional standardized 15-minute midpoint break that does not count against testing time. The four required sections span the Core sections — Auditing and Attestation (AUD-Core), Financial Accounting and Reporting (FAR-Core), and Regulation (REG-Core), offered year-round under continuous testing — and the Discipline sections — Business Analysis and Reporting (BAR-Discipline), Information Systems and Controls (ISC-Discipline), and Tax Compliance and Planning (TCP-Discipline), scheduled during the first month of each quarter (note that no exams are administered from 1 July through 11 July 2027 during a technology delivery platform transition, with an adjusted schedule starting 12 July 2027). Passing any section requires a scaled score of 75 or higher evaluated against a fixed standard (not a percentage and not curved), weighted 50% MCQs and 50% TBSs on AUD, FAR, REG, BAR, and TCP, and 60% MCQs and 40% TBSs on ISC; official Score Notices (and Candidate Performance Reports for failed sections only) typically appear in the CPA Portal within 72 hours of AICPA advisory score release. Candidates apply for one section per Notice to Schedule (NTS) and schedule at Prometric test centers across 54 U.S. jurisdictions (50 states, DC, Puerto Rico, Guam, and the U.S. Virgin Islands) at least 5 days ahead (45 days recommended; no rescheduling fee 61+ days prior, fee 5–60 days, full Prometric seat fee 2–5 days, no changes under 24 hours). International Prometric administration operates in 19 locations (Bahrain, Bermuda, Brazil, Egypt, England, Germany, India, Ireland, Israel, Japan, Jordan, Kuwait, Lebanon, Nepal, Philippines, Republic of Korea, Saudi Arabia, Scotland, and the UAE) for candidates of participating U.S. boards (Alabama, Idaho, North Carolina, and the Virgin Islands do not participate), adding non-refundable fees of USD 390.00 per section (USD 460.00 per section in India) and requiring a 24-hour wait after payment before booking. Conditional credit windows and post-pass licensure timeframes are set individually by each State Board. This summary is general educational information, not U.S. accounting licensure or immigration advice — confirm active jurisdiction fees, Blueprints, and credit rules directly on nasba.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NASBA — Uniform CPA Examination Overview & Participating U.S. Jurisdictions',
        url: 'https://nasba.org/exams/cpaexam/',
      },
      {
        label: 'NASBA — CPA Exam FAQ (Core/Discipline Sections, 16 Hours, NTS, Prometric & July 2027 Platform Transition)',
        url: 'https://nasba.org/exams/cpaexam/examfaq/',
      },
      {
        label: 'NASBA — CPA Exam Score Information (75 Scaled Score, MCQ/TBS Weights & Release Timeline)',
        url: 'https://nasba.org/exams/cpaexam/scores/',
      },
      {
        label: 'NASBA — International Administration (19 Locations, Non-Participating Boards & USD 390/460 Fees)',
        url: 'https://nasba.org/internationalexam/',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'camrt-canada',
    slug: 'camrt-canada',
    shortName: 'CAMRT (Canada)',
    fullName: 'CAMRT Entry-to-Practice Certification Examination (Medical Radiation Technology)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Association of Medical Radiation Technologists (CAMRT)',
    frequency:
      'Three two-day sittings per year in January, May, and September (2027 dates: 11–12 Jan, 10–11 May, and 13–14 Sep 2027; Day 1 Radiological Technology, Day 2 Radiation Therapy, Magnetic Resonance & Nuclear Medicine)',
    mode: 'online',
    duration:
      '4-hour computer-based examination comprising 185 multiple-choice questions delivered by Yardstick Testing and Training at an approved Canadian test centre or via virtual proctoring',
    totalMarks:
      'Reported as Pass or Fail only (CAMRT does not release numerical marks); unsuccessful candidates receive an Exam Performance Profile ~5 days after result release (results released within 20 working/business days)',
    eligibility:
      'Graduates of a Canadian accredited Medical Radiation Technology program within the last 5 years (Magnetic Resonance, Nuclear Medicine, Radiation Therapy, or Radiological Technology), OR Internationally Educated Medical Radiation Technologists (IEMRTs) approved after credential and experience assessment (with English/French instruction proof or minimum scores on TOEFL iBT 73/21 speaking, IELTS 6/6 speaking, MELA 8/7, PTE 68/69, CELPIP 7/7, TEF 310/310, or TCF 10/10); maximum 4 attempts within 5 years of graduation or last practice (combined with Quebec OTIMROEPMQ).',
    websiteUrl: 'https://camrt.ca/certification-4/',
    costUsd:
      'CAD 980 entry-to-practice exam fee per attempt plus third-party Yardstick delivery fee (CAD 88.63 or CAD 171.75 + applicable taxes depending on remote vs test-centre modality — confirm exact vendor fee at registration); CAD 150 cancellation admin fee, CAD 300 late cancellation fee, CAD 75 practice exam, CAD 125 reconsideration (eff. Jan 2027), CAD 350 appeal (eff. Jan 2027).',
    descriptionEn:
      'CAMRT (Canada) is the national entry-to-practice certification exam for Medical Radiation Technologists across four Canadian disciplines. Administered by the Canadian Association of Medical Radiation Technologists (CAMRT) across Radiological Technology (tested on Day 1, typically Monday) and Radiation Therapy, Magnetic Resonance, and Nuclear Medicine (tested on Day 2, typically Tuesday), the 4-hour, 185-question computer-based multiple-choice examination is delivered by Yardstick Testing and Training three times per year in January, May, and September (2027 sittings: 11–12 January [registration 28 Sep–6 Nov 2026], 10–11 May [registration 25 Jan–5 Mar 2027], and 13–14 September [registration 31 May–9 Jul 2027]). Registration is a strict two-step process — payment of the CAD 980 CAMRT exam fee followed by Yardstick seat booking (approved Canadian test centre or virtual proctoring) and payment of the vendor delivery fee (published as CAD 88.63 and CAD 171.75 plus applicable taxes across the two modalities; CAMRT’s dates table and fee schedule swap which modality maps to each figure, so verify the active Yardstick fee during Step 2 booking). Eligible candidates are graduates of Canadian Accreditation Canada–accredited MRT programs within five years of completion, or Internationally Educated Medical Radiation Technologists (IEMRTs) approved by CAMRT or a provincial regulatory body after credential assessment (recommended at least three months before registration opens) and proof of English or French fluency (English/French program instruction, or TOEFL iBT 73 with 21 speaking, TOEFL PBT 500 + TSE 40, IELTS Academic or General Training 6 overall/6 speaking, MELA 8 reading/listening/speaking and 7 writing, PTE 68 speaking/69 writing, CELPIP General 7 speaking/7 writing, TEF 310 speaking/writing, or TCF 10 speaking/writing). Candidates are limited to four attempts (one initial write and three rewrites, combined with Quebec’s OTIMROEPMQ exam) within five years of graduation or last MRT practice (or a regulator-set date), after which an accredited Canadian program must be completed. Effective May 2026, session transfers are no longer permitted (cancellation incurs a CAD 150 non-refundable admin fee, or CAD 300 late cancellation 9 to 3 business days before the exam; Yardstick refunds seat fees only up to 10 business days before the sitting). Results release within 20 working/business days on the CAMRT online profile as Pass/Fail without numerical scores, with digital credentials issued via CanCred Factory and regulators notified directly; reconsideration requests are due within 7 business days of the examination (CAD 125 from Jan 2027) and appeals within 15 business days of receipt of the applicable decision (CAD 350 from Jan 2027). This summary is general educational information, not Canadian regulatory or immigration advice — confirm active provincial college rules, IEMRT portal status, and Yardstick fees directly on camrt.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CAMRT — Entry-to-Practice Certification Overview (Four Accredited MRT Disciplines)',
        url: 'https://camrt.ca/certification-4/',
      },
      {
        label: 'CAMRT — Certification Exam Registration (4-Hour, 185 MCQs, Two-Step Yardstick Process & Eligibility)',
        url: 'https://camrt.ca/certification-4/graduates-of-canadian-accredited-programs/writing-the-certification-exam/certification-exam-registration/',
      },
      {
        label: 'CAMRT — Exam Dates and Fees (2027 Sittings, Registration Windows & CAD 980 Fee)',
        url: 'https://camrt.ca/certification-4/graduates-of-canadian-accredited-programs/writing-the-certification-exam/exam-dates-and-fees/',
      },
      {
        label: 'CAMRT — Credentialing Fee Schedule & Timelines (Eff. Sep 2026 / Jan 2027)',
        url: 'https://camrt.ca/certification-4/policies/',
      },
      {
        label: 'CAMRT — Cancellation and Refunds (No Transfers Eff. May 2026 & CAD 150/300 Fees)',
        url: 'https://camrt.ca/certification-4/graduates-of-canadian-accredited-programs/writing-the-certification-exam/cancellation-and-refunds/',
      },
      {
        label: 'CAMRT — Obtaining Examination Results (20 Working Days, Pass/Fail & CanCred Digital Certificate)',
        url: 'https://camrt.ca/certification-4/graduates-of-canadian-accredited-programs/writing-the-certification-exam/obtaining-examination-results/',
      },
      {
        label: 'CAMRT — Rewriting the Exam (4-Attempt Limit Within 5 Years & OTIMROEPMQ Rule)',
        url: 'https://camrt.ca/certification-4/graduates-of-canadian-accredited-programs/after-writing-the-certification-exam/rewriting-the-exam/',
      },
      {
        label: 'CAMRT — IEMRT Language Fluency Requirements (TOEFL, IELTS, MELA, PTE, CELPIP, TEF & TCF)',
        url: 'https://camrt.ca/certification-4/internationally-educated-medical-radiation-technologists-iemrts/language-fluency-requirements/',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'apc-opra-australia',
    slug: 'apc-opra-australia',
    shortName: 'APC OPRA (Australia & NZ)',
    fullName: 'Overseas Pharmacist Readiness Assessment (OPRA) Exam — Australian Pharmacy Council',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australian Pharmacy Council (APC)',
    frequency:
      'Three three-day sittings in 2027: 22–24 March (reg. 19 Jan–22 Feb, results 6 May), 26–28 July (reg. 11 May–28 Jun, results 9 Sep), and 8–10 November 2027 (reg. 14 Sep–11 Oct, results 23 Dec 2027)',
    mode: 'online',
    duration:
      '2.5-hour computer-delivered multiple-choice examination comprising 120 questions across biomedical, pharmaceutical, and clinical sciences at Australian, New Zealand, and international test centres',
    totalMarks:
      'Evaluated using Rasch psychometric methodology and reported strictly as Pass or Unsuccessful via the APC Candidate Portal (APC does not release numeric exam scores or performance feedback)',
    eligibility:
      'Australia Knowledge Stream: pharmacy degree completed outside Australia, Canada, Ireland, New Zealand, the UK, and the USA equivalent to 4 years full-time study (if completed after 1 Jan 2006) or 3 years (before 1 Jan 2006), plus an approved APC Eligibility Check (no registration proof required; NAATI translations for non-English documents). New Zealand Non-REQR: prior initial-consideration approval from the Pharmacy Council of New Zealand (PCNZ).',
    websiteUrl:
      'https://www.pharmacycouncil.org.au/pharmacist/skills-assessment/knowledge-stream/',
    costUsd:
      'AUD 2,245 per OPRA exam attempt (Australia & NZ), plus AUD 810 non-refundable Eligibility Check and AUD 300 Skills Assessment Outcome for Australia Knowledge Stream; AUD 0 appeal fee; AUD 100 cancellation fee (≥ 5 days prior) or 80% partial refund (5 days prior up to 2 weeks after exam).',
    descriptionEn:
      'APC OPRA (Australia & NZ) is the computer-delivered pharmacy readiness exam run by the Australian Pharmacy Council for overseas graduates. Administered on behalf of the Pharmacy Board of Australia under the Knowledge Stream (leading toward Ahpra provisional registration, supervised practice, and a Department of Home Affairs Skills Assessment Outcome) and on behalf of the Pharmacy Council of New Zealand (PCNZ) under its Non-Recognised Equivalent Qualification Route (Non-REQR), the Overseas Pharmacist Readiness Assessment (OPRA) tests biomedical, pharmaceutical, and clinical sciences over 2.5 hours across 120 multiple-choice questions calibrated via Rasch methodology. Australia Knowledge Stream candidates must hold a pharmacy qualification completed outside Australia, Canada, Ireland, New Zealand, the UK, and the USA (equivalent to 4 years’ full-time study if finished after 1 January 2006, or 3 years before 1 January 2006; registration evidence is not required, and non-English documents require full NAATI-accredited translations) and first pass the AUD 810 online Eligibility Check (target processing 5 working days, allow up to 4 weeks and lodge at least 8 weeks before exam registration closes; the Eligibility Check has no expiry). New Zealand candidates first obtain PCNZ initial-consideration confirmation and email it to APC before booking. Three sittings are scheduled in 2027 across test centres in Australia, New Zealand, India, the UK, the UAE, Canada, Singapore, Malaysia, the Philippines, and other listed countries: 22–24 March (registration 19 Jan–22 Feb, results 6 May), 26–28 July (registration 11 May–28 Jun, results 9 Sep), and 8–10 November 2027 (registration 14 Sep–11 Oct, results 23 Dec 2027); registrations open 9 am and close 5 pm AEDT/AEST with no late entries. Each sitting costs AUD 2,245 (AUD 300 extra for an Australia Skills Assessment Outcome; appeals are free; cancellations incur a AUD 100 fee five or more days before the exam, or an 80% partial refund from five days prior up to two weeks after the exam date, with no refunds thereafter). Results state Pass or Unsuccessful only (no numeric scores); Australia permits unlimited re-sits at full fee and the Department of Home Affairs sets Skills Assessment Outcome visa validity, whereas PCNZ allows 2 attempts (further attempts at PCNZ discretion) and considers New Zealand OPRA results valid for 2 years. This summary is general educational information, not Australian/New Zealand migration or pharmacy registration advice — verify active test centres, fees, Ahpra/PCNZ requirements, and visa rules directly on pharmacycouncil.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'APC — Knowledge Stream Skills Assessment & OPRA Exam (2.5 Hours, 120 MCQs, 2027 Dates & Global Centres)',
        url: 'https://www.pharmacycouncil.org.au/pharmacist/skills-assessment/knowledge-stream/',
      },
      {
        label: 'APC — Skills Assessment Fees & Refunds (AUD 2,245 OPRA, AUD 810 Check, AUD 300 SAO & 80% Partial Refund)',
        url: 'https://www.pharmacycouncil.org.au/pharmacist/skills-assessment-fees/',
      },
      {
        label: 'APC — Exam Information (OPRA, CAOP & Intern Written Overview)',
        url: 'https://www.pharmacycouncil.org.au/pharmacist/exam-information/',
      },
      {
        label: 'APC — Skills Assessment Streams & Rasch Psychometric Methodology',
        url: 'https://www.pharmacycouncil.org.au/pharmacist/skills-assessment/',
      },
      {
        label: 'APC — New Zealand OPRA Exam for PCNZ Non-REQR Candidates (2 Attempts & 2-Year Validity)',
        url: 'https://www.pharmacycouncil.org.au/pharmacist/skills-assessment/new-zealand-opra-exam/',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'estonian-language-proficiency-exam',
    slug: 'estonian-language-proficiency-exam',
    shortName: 'Estonian Proficiency Exam',
    fullName: 'Estonian Language Proficiency Examinations (CEFR A2–C1 — Harno)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Education and Youth Board of Estonia (Haridus- ja Noorteamet — Harno)',
    frequency:
      'Quarterly national sittings across Tallinn, Tartu, Narva, and Jõhvi (+ Pärnu in March and September for A2–B2 if ≥ 12 register): 2027 registration opens 1 Jan 2027 with deadlines 1 Feb, 1 Apr, 1 Aug, and 1 Oct 2027 for March, May, September, and November sittings',
    mode: 'offline',
    duration:
      'Four-skill in-person examination (writing, listening, reading, and speaking; written component starts at 10:00, and written and oral parts may be held across two consecutive weekends depending on candidate volume)',
    totalMarks:
      'Assessed by CEFR level (A2, B1, B2, or C1) across task completion and language proficiency; results release within 40 days as an electronic certificate in EIS and eesti.ee (scoring below 45% triggers a 6-month re-registration cooldown)',
    eligibility:
      'Open to candidates seeking official CEFR A2, B1, B2, or C1 certification under Estonia’s Language Act for employment, professional standards, or Estonian citizenship (citizenship applicants aged 65+ are exempt from the B1 writing essay under Article 8(2)(4) of the Citizenship Act); candidates cannot register for a new sitting until previous exam results are announced.',
    websiteUrl:
      'https://harno.ee/en/examinations-tests-and-studies/examinations-tests-and-certificates/estonian-language-proficiency',
    costUsd:
      'Effective 1 January 2027, Harno introduces a state fee for candidates taking the same CEFR level examination for the third or subsequent time (confirm current fee schedule on harno.ee).',
    descriptionEn:
      'Estonian Proficiency Exam is Estonia’s statutory CEFR A2–C1 national language examination run quarterly by Harno under the Language Act. Organised by the Education and Youth Board of Estonia (Haridus- ja Noorteamet — Harno) under regulations of the Ministry of Education and Research and awarded the Association of Language Testers in Europe (ALTE) Quality Label, the examination certifies Estonian as the official language at four levels — A2, B1, B2, and C1 — for employment, civil service, professional standards, and Estonian citizenship applications. Each sitting evaluates writing, listening, reading, and speaking (requiring language proficiency rather than Estonian history or culture knowledge); citizenship applicants aged 65 and over may select the B1 option exempting them from the writing essay under Article 8(2)(4) of the Citizenship Act (taking listening, reading, and speaking only). Registration for 2027 opens on 1 January 2027 across four quarterly sittings in Tallinn (Pae Gymnasium and TalTech overflow for large written sittings), Tartu, Narva, and Jõhvi (plus Pärnu in March and September for A2, B1, and B2 if at least 12 candidates register): Q1 closes 1 February (exams 6, 7, 20, 21 March 2027), Q2 closes 1 April (15, 16, 29, 30 May 2027), Q3 closes 1 August (4, 5, 18, 19 September 2027), and Q4 closes 1 October (6, 7, 13, 14 November 2027). Written papers begin at 10:00 (written and oral components may span two consecutive weekends), and candidates may attend in-person or online pre-examination consultations lasting up to 4.5 hours (6 academic hours) starting at 10:00. Results are announced no later than 40 days after the exam, with electronic certificates issued in the Examination Information System (EIS) and the state portal eesti.ee; candidates may not register for the next sitting until prior results are announced. Applicants absent without a valid reason or scoring below 45% must wait six months before re-registering (documented valid absences, such as health reasons, must submit proof and a new application to Harno within 14 days). Effective 1 January 2027, a state fee applies when taking the same level examination for the third or subsequent time. This summary is general educational information, not Estonian citizenship or immigration advice — confirm active fee amounts, exam notices, and registration links directly on harno.ee.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Harno Estonia — Estonian Language Proficiency Examinations (CEFR A2–C1, 2027 Dates, Centres & Rules)',
        url: 'https://harno.ee/en/examinations-tests-and-studies/examinations-tests-and-certificates/estonian-language-proficiency',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'sile-bar-singapore',
    slug: 'sile-bar-singapore',
    shortName: 'Singapore Bar Exams',
    fullName: 'Singapore Bar Examinations (Part A & Part B — SILE)',
    region: 'east-southeast-asia',
    domain: 'law',
    conductingBody: 'Singapore Institute of Legal Education (SILE)',
    frequency:
      'Two sessions per year for both Part A (applications Sep & Apr; optional course Jan–Mar & Jul–Sep; exams April & October) and Part B (applications Sep & Apr; mandatory course Jan–Jun & Jul–Dec; 8-day exams June & December)',
    mode: 'both',
    duration:
      'Open-book examinations: Part A comprises 5 examinable papers plus a 100% online Ethics quiz; Part B runs over 8 days (with reserve dates) combining written papers, 60-MCQ papers, mandatory Ethics practice sessions, and online quizzes',
    totalMarks:
      'Part A requires scoring 100% on the online Ethics quiz (unlimited attempts) before sitting the 5 open-book papers; Part B assesses 6 compulsory modules across open-book written papers, 60-MCQ papers, mandatory Ethics attendance, and online quizzes',
    eligibility:
      'Part A: Singapore citizens or PRs holding an approved law degree from an overseas scheduled university with at least lower second-class honours or top 70% batch ranking under the Legal Profession (Qualified Persons) Rules (Minister of Law exemptions available). Part B: Qualified Persons under the QP Rules (local or overseas scheduled-university graduates completing Part A and Relevant Legal Training) seeking admission as a Lawyer (Non-Practitioner) before the 12-month Practice Training Period for Advocate & Solicitor admission.',
    websiteUrl: 'https://www.sile.edu.sg/the-singapore-bar-admission/overview/',
    costUsd:
      'Inclusive of GST: Part A Exams Only SGD 1,744.00; Part A Optional Course + Exams SGD 3,815.00 (Citizen), SGD 4,142.00 (PR), SGD 8,022.40 (Foreigner); Part B Mandatory Course + Exams SGD 5,450.00 (Citizen), SGD 6,322.00 (PR), SGD 7,630.00 (Foreigner; includes SGD 545 non-refundable admin fee).',
    descriptionEn:
      'Singapore Bar Exams are the statutory Part A and Part B legal admission examinations conducted by the Singapore Institute of Legal Education. Established under the Legal Profession Act 1966 and the Legal Profession (Qualified Persons) Rules, the two-stage pathway governs admission to the Supreme Court of Singapore first as a Lawyer (Non-Practitioner) and, following a 12-month Practice Training Period, as an Advocate and Solicitor. Part A is a conversion examination held twice yearly (April and October; online applications in September of the preceding year and April, with Session 2 2027 opening April 2027) for Singapore citizens and PRs graduating from approved overseas scheduled universities with at least lower second-class honours or ranking within the highest 70% of their graduating batch (applicants unable to meet Qualified Person criteria may seek a Minister of Law exemption). Part A covers six compulsory subjects — five open-book examinable papers (Company Law, Criminal Law, Evidence Law, Land Law, and Singapore Legal System) plus an online Ethics quiz on which candidates must score 100% (unlimited attempts) before sitting. Part A fees inclusive of GST (covering NUS Library access, LawNet, and SILE Campus) are SGD 1,744.00 for Examinations Only, or SGD 3,815.00 (Singapore Citizen), SGD 4,142.00 (PR), and SGD 8,022.40 (Foreigner) with the optional preparatory course (Key Dates list January–March and July–September). Part B is a mandatory preparatory course and open-book examination held twice yearly (courses January–June and July–December; 8-day examinations in June and December; Session 2 2027 applications open April 2027) required for all Qualified Persons under sections 13(d)–(e) of the Legal Profession Act 1966. Part B spans six compulsory modules: Ethics & Professional Responsibility (ETH — written paper plus three mandatory practice sessions), Corporate & Commercial Practice (CCP — two 60-MCQ papers), Dispute Resolution Practice (DRP — written Paper 1, 60-MCQ Paper 2, and Litigation Technology online quiz), Private Client Practice (PCP — written Paper 1 and 60-MCQ Paper 2 covering criminal litigation, family law, probate/succession, conveyancing, employment, and personal injury/property damage), Contemporary Legal Knowledge & Practice (CLK — 60-MCQ paper plus Law & Society online quiz), and Professional Skills (PRS — five online quizzes). Part B fees inclusive of GST (including a SGD 545 non-refundable admin fee, LawNet, and SILE Campus) are SGD 5,450.00 (Citizen), SGD 6,322.00 (PR), and SGD 7,630.00 (Foreigner), with financial support available via the Part B Donated Bursaries Fund; candidates must pass all Part B modules within 4 consecutive sessions, failing which they must redo the Part B Course before re-attempting the Examinations afresh under the Legal Profession (Admission) Rules 2024. This summary is general educational information, not Singapore legal admission or immigration advice — confirm active application guides, schedules, and QP Rules directly on sile.edu.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'SILE — Singapore Bar Admission Overview (Local & Overseas Graduate Timelines)',
        url: 'https://www.sile.edu.sg/the-singapore-bar-admission/overview/',
      },
      {
        label: 'SILE — Part A of the Singapore Bar Examinations (Eligibility, 6 Subjects, Dates & GST-Inclusive Fees)',
        url: 'https://www.sile.edu.sg/the-singapore-bar-admission/part-a/',
      },
      {
        label: 'SILE — Part B Course and Examinations (6 Modules, 8-Day Open-Book Format, Dates & Fees)',
        url: 'https://www.sile.edu.sg/the-singapore-bar-admission/part-b/',
      },
      {
        label: 'SILE — For Overseas Graduates Overview (Qualified Person & 12-Month Practice Training Period)',
        url: 'https://www.sile.edu.sg/for-overseas-graduates/overview/',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
