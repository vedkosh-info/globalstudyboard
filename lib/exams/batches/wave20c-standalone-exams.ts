import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 20C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 201 -> 207 exams):
 *   1. rcvs-statutory-membership-exam — RCVS Statutory Membership Examination [UK & Ireland]
 *   2. czech-maturita                 — Czech Maturita (Maturitní zkouška — CERMAT) [Europe]
 *   3. oebc-canada                    — Optometry Examining Board of Canada (OEBC) Exam [Canada]
 *   4. pance-usa                      — Physician Assistant National Certifying Examination (PANCE) [USA]
 *   5. aaca-ape-australia             — AACA Architectural Practice Examination (APE) [Australia & New Zealand]
 *   6. jpt-japanese                   — Japanese Proficiency Test (JPT) [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, ministry, and examination board pages on 2026-12-13.
 */
export const WAVE20C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'rcvs-statutory-membership-exam',
    slug: 'rcvs-statutory-membership-exam',
    shortName: 'RCVS Statutory Exam',
    fullName: 'RCVS Statutory Membership Examination (UK Veterinary Surgeons)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of Veterinary Surgeons (RCVS)',
    frequency:
      'Annual 15-month cycle: Intention to Sit due 1 December, formal application 1 October–31 December (payment before 14 January), Written Exam in March (same-diet resit in May), and OSCE in Autumn',
    mode: 'both',
    duration:
      'Two-stage assessment: remotely invigilated Written Exam (best-of-five clinical MCQs across companion animal, production animal/veterinary public health, and equine domains plus an open-book RCVS Code of Professional Conduct paper) followed by an in-person Autumn multi-station Objective Structural Clinical Exam (OSCE)',
    totalMarks:
      'Candidates must pass all three clinical domains plus Professional Conduct in the Written Exam (with one May resit opportunity in the same diet) before entering the OSCE, and must pass all three clinical domains in the OSCE (one retake in the next exam period permitted before restarting from the beginning)',
    eligibility:
      'Qualified overseas veterinary surgeons in good professional standing who are eligible to practise in the country where they qualified, hold qualifications not already recognised by the RCVS (already-registered MRCVS vets are ineligible), provide an original Letter of Good Standing dated 1 October–14 January, and meet RCVS English language rules (<2 years old; statutory exam summary cites IELTS Academic 7.0 / OET Grade B across components, while the RCVS English requirements grid accepts IELTS Academic/UKVI 7.0 overall with ≥7.0 in three components and ≥6.5 in one, or OET Veterinary B overall with ≥B in three and ≥C+ in one; exempt if veterinary degree was taught and examined solely in English).',
    websiteUrl:
      'https://www.rcvs.org.uk/veterinary-professionals/registration/join-the-register-of-veterinary-surgeons/statutory-membership-exam',
    costUsd:
      'GBP 1,437 initial written exam entry (£1,129 exam fee + £308 administration charge), GBP 513 per written clinical domain or Professional Conduct resit (£462 + £51 admin), GBP 1,129 OSCE entry, and GBP 513 per OSCE domain resit (or GBP 1,437 full OSCE retake); separate RCVS registration fees apply upon passing (£214 Oct 2026–Mar 2027 / £431 Apr–Sep 2026).',
    descriptionEn:
      'RCVS Statutory Exam is the Royal College of Veterinary Surgeons qualifying examination for overseas veterinary surgeons seeking UK registration. Designed exclusively for qualified overseas vets whose veterinary degrees are not already recognised by the RCVS (practitioners already on the RCVS Register are ineligible), the Statutory Membership Examination tests Day One Competences across all areas of UK veterinary practice over a typical 15-month cycle. Candidates must declare their Intention to Sit by 1 December for the following year’s diet (submitting degree certificates, transcripts, veterinary licence, passport page, self-assessment skills list, and any English exemption evidence; renewals run 14 August–30 September), after which approved candidates may undertake supervised UK veterinary placements known as “seeing practice” under Section 19 of the RCVS Code of Professional Conduct. Formal exam applications run 1 October–31 December with MyRCVS payment due before 14 January and an original signed Letter of Good Professional Standing dated 1 October–14 January sent directly by the issuing licensing body or university (or a notarised affidavit if unlicensed and graduated more than 12 months earlier). Non-exempt candidates submit test results under two years old: the statutory exam summary states IELTS Academic 7.0 / OET Grade B across components, while the RCVS English language requirements grid details minimum accepted scores of IELTS Academic or UKVI Academic 7.0 overall (≥7.0 in three components and ≥6.5 in one) or OET Veterinary Grade B overall (≥B in three components and ≥C+ in one), with individual component retakes allowed. The remotely invigilated March Written Exam comprises best-of-five MCQs across companion animal, production animal (including veterinary public health), and equine clinical domains plus an open-book Code of Professional Conduct paper (£1,437 initial entry; £513 per May resit in the same diet only). Passing all written papers unlocks the Autumn multi-station practical OSCE (£1,129; £513 per domain resit or £1,437 full retake in the next exam period; a second OSCE failure requires restarting both written and practical components). Withdrawal refunds follow fixed cutoffs (exam fee less admin before 14 January; half exam fee more than 28 days before the exam; no refund under 28 days), and applicants with UK humanitarian protection status may enquire about reduced fees. This summary is general educational information, not UK immigration or veterinary licensing advice — confirm active fee tables, visa requirements with the UK Home Office, and exam rules directly on rcvs.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCVS — Statutory Membership Exam (Cycle, Written Exam, OSCE, Fees & Resit Rules)',
        url: 'https://www.rcvs.org.uk/veterinary-professionals/registration/join-the-register-of-veterinary-surgeons/statutory-membership-exam',
      },
      {
        label: 'RCVS — English Language Requirements (IELTS Academic/UKVI & OET Veterinary Score Grid)',
        url: 'https://www.rcvs.org.uk/veterinary-professionals/registration/join-the-register-of-veterinary-surgeons/english-language-requirements',
      },
      {
        label: 'RCVS — Statutory Membership Exam: Seeing Practice (Section 19 Supervision Rules)',
        url: 'https://www.rcvs.org.uk/veterinary-professionals/registration/join-the-register-of-veterinary-surgeons/statutory-membership-exam/seeing-practice',
      },
      {
        label: 'RCVS — Statutory Membership Exam: Letter of Good Professional Standing (1 Oct–14 Jan Window)',
        url: 'https://www.rcvs.org.uk/veterinary-professionals/registration/join-the-register-of-veterinary-surgeons/statutory-membership-exam/letter-of-good-professional-standing',
      },
      {
        label: 'RCVS — Registration & Annual Renewal Fees (2026–2027 Veterinary Surgeons)',
        url: 'https://www.rcvs.org.uk/veterinary-professionals/registration/fees',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'czech-maturita',
    slug: 'czech-maturita',
    shortName: 'Czech Maturita',
    fullName: 'Czech Maturita Examination (Maturitní zkouška — CERMAT)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'CERMAT (Centre for Evaluation of Educational Results) & Ministry of Education, Youth and Sports (MŠMT, Czechia)',
    frequency:
      'Two national examination periods each academic year: Spring 2027 (Common Part 3–6 May 2027, Profile Part 16 May–10 June 2027) and Autumn 2027 (Common Part 1–10 September 2027, Profile Part 1–20 September 2027)',
    mode: 'offline',
    duration:
      'Two-part upper-secondary leaving examination: Common Part (Společná část) comprising centrally administered written didactic tests in 2 compulsory subjects (plus up to 2 optional), paired with a school-administered Profile Part (Profilová část) of 3–5 compulsory written, practical, oral, or thesis-defence examinations (or an integrated Comprehensive Profile Work alternative outside conservatories)',
    totalMarks:
      'Common Part didactic tests are graded Pass/Fail (“uspěl(a)” / “neuspěl(a)”) with a percentage score (no traditional grades on the diploma); Profile Part Czech and foreign-language exams combine written essay (40%) and oral exam before a committee (60%)',
    eligibility:
      'Students completing upper-secondary education programmes concluded by the Maturita in Czechia; applications for 2026/2027 are submitted to the school principal by 1 December 2026 (Spring 2027) or 25 June 2027 (Autumn 2027).',
    websiteUrl: 'https://maturita.cermat.gov.cz/menu/maturitni-zkouska.html',
    descriptionEn:
      'Czech Maturita is the national upper-secondary leaving examination administered in Czechia by CERMAT and the Ministry of Education. Structured under the Czech Education Act (Act No. 561/2004 Coll.) and Decree No. 177/2009 Coll., Maturitní zkouška comprises two mandatory components that candidates must both pass to earn the upper-secondary leaving certificate (maturitní vysvědčení) used for Czech higher-education admission. In the centrally run Common Part (Společná část), every candidate sits two compulsory didactic tests — Czech Language and Literature plus a choice between a Foreign Language (English, French, German, Russian, or Spanish taught at the school) or Mathematics — and may add up to two optional Common Part tests (including Advanced Mathematics / Matematika rozšiřující). Common Part didactic tests are delivered simultaneously nationwide under a unified timetable and graded “uspěl(a)” (Pass) or “neuspěl(a)” (Fail) with a percentage score rather than numeric marks. In the school-administered Profile Part (Profilová část), candidates take 3 to 5 compulsory school exams (Czech Language and Literature, the chosen Common Part foreign language if selected, plus 2 or 3 framework-programme subjects, alongside up to 2 optional profile exams); written papers count for 40% and oral examinations before the Maturita committee for 60% in Czech and foreign languages, while other individual profile subjects use written, practical, oral, or Maturita thesis-with-defence formats (or combinations thereof); separately, across all fields except conservatories, schools may allow candidates to complete the entire Profile Part via a single defended Comprehensive Profile Work (KPP, Section 80d) integrating all profile subjects. Where permitted by the principal and when taking at least four compulsory profile exams, candidates may replace one compulsory (and one optional) profile foreign-language exam with a standardised language certificate at the framework-programme (RVP) level or higher, minimum CEFR B1 (for example, B2 for the first foreign language and B1 for a second foreign language at gymnázia; written request due 31 March for Spring or 30 June for Autumn), though the Common Part didactic test remains mandatory. For the 2027 cycle, applications close 1 December 2026 (Spring) and 25 June 2027 (Autumn); Spring Common Part didactic tests run 3–6 May 2027 (results to schools by 15 May 2027) and Profile exams run 16 May–10 June 2027 (written/practical from 1 April 2027); Autumn Common Part tests run 1–10 September 2027 (results by 10 September 2027) and Profile exams 1–20 September 2027 (written/practical from 25 August 2027). Candidates access scored sheets via the Student Results Portal (VPŽ) and may request an administrative review under Section 82 of the Education Act. This summary is general educational information — confirm final 2027 unified timetables, passing cutoffs, and university faculty requirements directly on maturita.cermat.gov.cz.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CERMAT Czechia — Maturitní zkouška 2027 Overview (Common & Profile Parts, Application Rules)',
        url: 'https://maturita.cermat.gov.cz/menu/maturitni-zkouska.html',
      },
      {
        label: 'CERMAT Czechia — Common Part Exams (Didactic Tests, Optional Advanced Math & Grading)',
        url: 'https://maturita.cermat.gov.cz/menu/maturitni-zkouska/zkousky-spolecne-casti.html',
      },
      {
        label: 'CERMAT Czechia — Profile Part Exams (40/60 Weighting, B1+ Certificate Substitution & KPP)',
        url: 'https://maturita.cermat.gov.cz/menu/maturitni-zkouska/zkousky-profilove-casti.html',
      },
      {
        label: 'CERMAT Czechia — 2027 Maturita Calendar (Spring & Autumn Deadlines, Exam Dates & Results)',
        url: 'https://maturita.cermat.gov.cz/menu/maturitni-zkouska/maturitni-kalendar.html',
      },
      {
        label: 'CERMAT Czechia — Assessment Criteria & Europass Supplement Information',
        url: 'https://maturita.cermat.gov.cz/menu/maturitni-zkouska/kriteria-hodnoceni.html',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'oebc-canada',
    slug: 'oebc-canada',
    shortName: 'OEBC (Canada)',
    fullName: 'Optometry Examining Board of Canada (OEBC) Entry-to-Practice Examination',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Optometry Examining Board of Canada (OEBC)',
    frequency:
      'Two national administrations per year (Spring and Fall): Spring 2027 registration 4–29 January 2027, Written Exam 4 March 2027 (remote proctoring), and OSCE 10–11 April 2027 (Montréal)',
    mode: 'both',
    duration:
      'Two independent components taken in English or French: a remote-proctored computer-based case-based Written Exam (4 questions per case) and an in-person 12-station Objective Structured Clinical Examination (OSCE) using standardised patients and clinical data',
    totalMarks:
      'Criterion-referenced Pass/Fail per component normalized to a passing score of 1.000 (Angoff method for Written Exam; borderline regression for the 12-station OSCE); up to four attempts per component within a 15-month component-pass validity window',
    eligibility:
      'Final-year students (within 18 months of graduation for Written; within 12 months for OSCE) or graduates of ACOE-accredited Doctor of Optometry (OD) programmes, licensed US optometrists in good standing, or internationally educated non-ACOE optometrists who qualify directly via FORAC’s Internationally Graduated Optometrist Evaluating Examination or are enrolled in or have completed an acceptable bridging OD programme at the University of Waterloo or Université de Montréal.',
    websiteUrl: 'https://oebc.ca/resources/exam-blueprint/',
    costUsd:
      'CAD 2,360 Written Examination Component, CAD 3,540 OSCE Component, or CAD 5,900 combined (effective 1 June 2026; optional Laser & Minor Procedures exam CAD 2,950 pending legislation; CAD 500 extended late registration fee; CAD 400 rescore; CAD 500 appeal; CAD 250 deferral).',
    descriptionEn:
      'OEBC (Canada) is the Optometry Examining Board of Canada national entry-to-practice written and OSCE licensing examination for optometrists. Built on a four-level competency blueprint (Domains, Key Competencies, Enabling Competencies, and Entry-to-Practice Indicators) and offered in both English and French, the OEBC examination assesses safe, entry-level Canadian optometric competence across two independent components offered at every Spring and Fall administration. The computer-based Written Exam is delivered via remote proctoring (with registered written candidates automatically enrolled in an online practice exam) using clinical cases with four 1-mark questions per case and pass standards set by the Angoff method. The in-person Objective Structured Clinical Examination (OSCE) — hosted across Hamilton (David Braley Health Sciences Centre), Waterloo (University of Waterloo School of Optometry and Vision Science), and Montréal (École d’optométrie, Université de Montréal) — spans 12 interactive stations (including four stations assessing technical skills, patient interaction, and clinical problem-solving) scored via borderline regression. Both components report criterion-referenced Pass/Fail decisions normalized to a 1.000 passing score (failed results undergo increased review, with failed OSCE results reviewed by a panel of at least three optometrists) and are issued electronically on the candidate portal roughly 6–8 weeks after testing. Eligibility spans final-year ACOE-accredited OD students (within 18 months of graduation for Written; within 12 months for OSCE), ACOE OD graduates, US-licensed optometrists in good standing, and internationally educated optometrists cleared directly by FORAC or through bridging OD programmes at the University of Waterloo or Université de Montréal. Candidates have up to four attempts per component (failing a fourth attempt voids remaining attempts on the other component), and passed components remain valid for 15 months (15 months post-graduation for students; results become void if a student does not graduate within three years of expected graduation). Effective 1 June 2026, fees are CAD 2,360 (Written), CAD 3,540 (OSCE), or CAD 5,900 combined (paid via Visa or Mastercard; rescores CAD 400 within 15 days; appeals CAD 500; deferrals CAD 250). Spring 2027 registration runs 4–29 January 2027 (Written 4 March 2027; Montréal OSCE 10–11 April 2027). Passing the OEBC exam is one requirement of provincial licensure; candidates submit their sealed pass letter directly to their provincial regulator. This summary is general educational information, not Canadian licensing or immigration advice — verify active dates, fees, and provincial currency rules directly on oebc.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'OEBC — Exam Blueprint (Competency Model & Entry-to-Practice Indicators)',
        url: 'https://oebc.ca/resources/exam-blueprint/',
      },
      {
        label: 'OEBC — Eligibility and Retake (ACOE, FORAC/Bridging, 4 Attempts & 15-Month Validity)',
        url: 'https://oebc.ca/taking-the-exam/eligibility-and-retake/',
      },
      {
        label: 'OEBC — Key Dates, Deadlines & Locations (Fall 2026 & Spring 2027 Schedules)',
        url: 'https://oebc.ca/taking-the-exam/dates-deadlines-location/',
      },
      {
        label: 'OEBC — Exam Fees (Effective 1 June 2026: Written, OSCE, Rescore & Appeal Fees)',
        url: 'https://oebc.ca/taking-the-exam/exam-fees/',
      },
      {
        label: 'OEBC — Scoring the Exam (1.000 Pass Standard, Angoff Written & 12-Station OSCE)',
        url: 'https://oebc.ca/taking-the-exam/passing-the-exam/',
      },
      {
        label: 'OEBC — Results Reporting (6–8 Week Portal Release, Pass Letters & Regulator Validation)',
        url: 'https://oebc.ca/taking-the-exam/results-reporting/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'pance-usa',
    slug: 'pance-usa',
    shortName: 'PANCE (USA)',
    fullName: 'Physician Assistant National Certifying Examination (PANCE — NCCPA)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Commission on Certification of Physician Assistants (NCCPA)',
    frequency:
      'Administered throughout the year at 300+ Pearson VUE test centres (2026 window: 2 January–18 December 2026; 2027 window: 2 January–18 December 2027; earliest test 7 days after confirmed graduation)',
    mode: 'online',
    duration:
      'Five 60-minute blocks of 60 questions (300 questions / 5 hours of exam testing) plus 45 minutes of candidate-managed breaks and a 15-minute tutorial (6 hours total)',
    totalMarks:
      'Exam specifications and content blueprints are grounded in scientific profession-wide PA practice analyses conducted approximately every five years; passing awards NCCPA board certification (PA-C) maintained over 10-year cycles via CME and PANRE or PANRE-LA',
    eligibility:
      'Graduates of an entry-level PA programme accredited by ARC-PA (accredited at the time of matriculation); applications open up to 180 days before expected graduation; under the Six-Years-Six-Attempts Rule, never-certified graduates on or after 1 January 2003 have up to six years and six total attempts (max once per 90 days and three times per calendar year).',
    websiteUrl: 'https://www.nccpa.net/become-certified/',
    costUsd:
      'USD 550 PANCE application fee (180-day scheduling window upon acknowledgement); ongoing certification maintenance includes a separate USD 350 recertification exam fee (PANRE or PANRE-LA) plus biennial CME/maintenance fees.',
    descriptionEn:
      'PANCE (USA) is the Physician Assistant National Certifying Examination administered by NCCPA for PA-C board certification across the United States. Established in 1974 as the sole certifying organisation for physician assistants (PAs) in the United States, the National Commission on Certification of Physician Assistants (NCCPA) uses PANCE to evaluate entry-level clinical knowledge, clinical reasoning, and professional medical skills required for licensure across all 50 US states, the District of Columbia, US territories, and the US military. Eligibility is restricted to graduates of entry-level PA programmes accredited by the Accreditation Review Commission on Education for the Physician Assistant (ARC-PA) at the time of matriculation. Candidates may apply through their NCCPA portal up to 180 days before expected programme completion (USD 550 fee), receive an acknowledgement notice within three days granting a 180-day testing window, and may sit as early as seven days after confirmed graduation across more than 300 Pearson VUE testing centres (2026 window: 2 January–18 December 2026; 2027 window: 2 January–18 December 2027; two valid IDs required). The computer-based exam consists of five 60-minute blocks of 60 questions (300 questions / five hours of testing) plus 45 minutes of breaks and a 15-minute tutorial (six hours total). Under NCCPA’s Six-Years-Six-Attempts Rule for graduates on or after 1 January 2003, never-certified candidates may take PANCE up to six times within six years of graduation (at most once in any 90-day period and three times per calendar year); exhausting either limit ends eligibility unless an unabridged ARC-PA programme is completed again. Passing PANCE confers the legally protected PA-C designation, maintained over a 10-year cycle comprising five two-year cycles of 100 logged Continuing Medical Education (CME) credits plus passing either the traditional four-block PANRE (USD 350, years 9–10, max four attempts) or the quarterly PANRE-LA longitudinal assessment (USD 350, 25 questions/quarter over years 7–9, best eight quarters). This summary is general educational information, not US medical licensing or immigration advice — confirm state medical board rules, updated content blueprints, and NCCPA policies directly on nccpa.net.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NCCPA — Become Certified (PANCE Format, $550 Fee, ARC-PA Eligibility & Six-Years-Six-Attempts Rule)',
        url: 'https://www.nccpa.net/become-certified/',
      },
      {
        label: 'NCCPA — Key Dates (2026 & 2027 PANCE/PANRE Windows & Quarterly PANRE-LA Dates)',
        url: 'https://www.nccpa.net/key-dates/',
      },
      {
        label: 'NCCPA — Maintain Certification (10-Year Cycle, 100 CME Credits, PANRE & PANRE-LA $350 Fee)',
        url: 'https://www.nccpa.net/maintain-certification/',
      },
      {
        label: 'NCCPA — Policies & Procedures Index (PANCE, Accommodations & Appeals)',
        url: 'https://www.nccpa.net/resources/policies-procedures/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'aaca-ape-australia',
    slug: 'aaca-ape-australia',
    shortName: 'AACA APE (Australia)',
    fullName: 'AACA Architectural Practice Examination (APE — Australia)',
    region: 'australia-nz',
    domain: 'engineering',
    conductingBody: 'Architects Accreditation Council of Australia (AACA) & Australian State and Territory Architect Registration Boards (ARBs)',
    frequency:
      'Two national sessions each year: 2027 Session 1 (Part 1 closes 28 January 2027; Part 2 National Examination Paper 13 April 2027) and Session 2 (Part 1 closes 8 July 2027 [SA 15 July 2027]; Part 2 on 21 September 2027)',
    mode: 'both',
    duration:
      'Three sequential parts aligned to the 2021 National Standard of Competency for Architects (NSCA): Part 1 Logbook & Statement of Practical Experience, Part 2 National Examination Paper, and Part 3 Examination by Interview before two practising architects',
    totalMarks:
      'Sequential pass progression across Part 1 approval, Part 2 National Examination Paper (reviewed per cycle to adjust for exam difficulty), and Part 3 Interview; passing Part 3 enables architect registration across any Australian state or territory',
    eligibility:
      'Completion of an Australian accredited architecture qualification, AACA’s Overseas Qualifications Assessment (OQA), or AACA’s National Program of Assessment (NPRA), plus at least 3,300 hours (~2 years) of logged architectural experience (including a minimum 12 months post-qualification for accredited/OQA graduates, or 12 months in Australia for NPRA graduates).',
    websiteUrl: 'https://aaca.org.au/architectural-practice-examination/',
    costUsd:
      'APE Part 1–3 sitting fees are set and collected directly by each State or Territory Architect Registration Board (ARB); separate AACA prerequisite assessment fees include AUD 5,043 for Overseas Qualifications Assessment (OQA new applicants) and AUD 1,400 Stage 1 + AUD 4,585 Stage 2 for NPRA 2027 (Visa/Mastercard only).',
    descriptionEn:
      'AACA APE (Australia) is the three-part Architectural Practice Examination coordinated by AACA for architect registration across Australia. Developed nationally by the Architects Accreditation Council of Australia (AACA) under the 2021 National Standard of Competency for Architects (NSCA) and administered locally by Australia’s eight State and Territory Architect Registration Boards (ACT, NSW, NT, QLD, SA, TAS, VIC, and WA), the APE assesses practical readiness to practise independently as a registered architect. To qualify for Part 1, candidates must hold an Australian accredited architecture qualification, an approved AACA Overseas Qualifications Assessment (OQA), or successful completion of AACA’s National Program of Assessment (NPRA), together with at least 3,300 hours (approximately two years) of logged architectural experience usually under an architect’s supervision — including at least 12 months of experience after completing an accredited or OQA-approved qualification (or 12 months of logged experience in Australia for NPRA candidates). Part 1 requires submitting a PDF export of the AACA Online Logbook alongside a cross-referenced Statement of Practical Experience directly to one State or Territory ARB. Approved Part 1 candidates sit Part 2, the National Examination Paper, which tests professional knowledge and application of NSCA performance criteria (results are reviewed per cycle for difficulty equivalence). Candidates who pass Part 2 proceed to Part 3, an Examination by Interview conducted by two experienced practising architects covering personal project experience, hypothetical practice scenarios, procurement, and contract administration. Passing Part 3 qualifies candidates to apply for architect registration in any Australian state or territory. Two sessions run in 2027: Session 1 closes Part 1 applications on 28 January 2027 (Part 2 on 13 April 2027) and Session 2 closes Part 1 on 8 July 2027 across ACT/NSW/NT/QLD/TAS/VIC/WA and 15 July 2027 in SA (Part 2 on 21 September 2027; Part 3 dates are published by each state board). Candidates may apply to only one jurisdiction per examination session — submitting to multiple jurisdictions in the same session results in rejection of all applications and forfeiture of Part 1 and Part 3 fees. APE sitting fees are published by each State/Territory ARB, while AACA’s separate prerequisite pathways charge AUD 5,043 for OQA (new applicants) and AUD 1,400 Stage 1 + AUD 4,585 Stage 2 for NPRA 2027. This summary is general educational information, not Australian licensing or migration advice — verify jurisdiction-specific fees, deadlines, and time requirements directly on aaca.org.au and your State or Territory ARB.',
    collegesAccepting: [],
    sources: [
      {
        label: 'AACA — Architectural Practice Examination Overview (Parts 1–3, 3,300 Hours & Pathways)',
        url: 'https://aaca.org.au/architectural-practice-examination/',
      },
      {
        label: 'AACA — 2027 Architectural Practice Examination (Session 1 & 2 Dates, Single-Jurisdiction Rule)',
        url: 'https://aaca.org.au/architectural-practice-examination/2027ape/',
      },
      {
        label: 'AACA — Official Fees Schedule (OQA, NPRA 2027 & Mutual Recognition Fees)',
        url: 'https://aaca.org.au/fees/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'jpt-japanese',
    slug: 'jpt-japanese',
    shortName: 'JPT (Japanese)',
    fullName: 'Japanese Proficiency Test (JPT)',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'JPT Administration Committee',
    frequency:
      'Held twelve times per year in Japan (monthly sittings including 20 December 2026 in Tokyo and Osaka [reception closed], and 24 January 2027 and 21 February 2027 in Tokyo, Osaka, and Aichi; overseas sitting frequency varies by country/area)',
    mode: 'offline',
    duration:
      '95 minutes total across 200 questions: Listening Comprehension (100 questions, ~45 minutes, 495 points) and Reading Comprehension (100 questions, 50 minutes, 495 points)',
    totalMarks:
      'Single-level exam with no pass/fail cutoff scored from 10 to 990 points in 5-point increments (495 Listening + 495 Reading); valid for two years from the exam date',
    eligibility:
      'Open to non-native learners of Japanese with no attempt limit; registration in Japan runs via the official JPT APP (credit card or convenience store payment; overseas registration runs through local country/area offices).',
    websiteUrl: 'https://www.jptest.jp/en/about/',
    costUsd:
      'JPY 7,700 (tax included) per sitting in Japan — strictly non-refundable and non-transferable once paid (overseas registration procedures and certificate issuance fees vary by country/area).',
    descriptionEn:
      'JPT (Japanese) is the Japanese Proficiency Test scoring non-native listening and reading skills from 10 to 990 points across twelve annual sittings. Administered by the JPT Administration Committee as a single uniform test taken by all candidates regardless of study length (unlike the level-tiered pass/fail JLPT), the JPT measures practical everyday and business Japanese communication across 200 questions in 95 minutes: 100 Listening Comprehension items (~45 minutes, 495 points — 20 photograph statements, 30 question-response, 30 conversations, and 20 talks) and 100 Reading Comprehension items (50 minutes, 495 points — 20 select-correct-answer, 20 sentence-error correction, 30 incomplete sentences, and 30 reading comprehension). Scores report in 5-point increments from 10 to 990 with statistical equating across monthly sessions, allowing unlimited retakes to track progress. Official JLPT comparison benchmarks published by JPT align 315+ with JLPT N5, 375+ with N4, 430+ with N3, 525+ with N2, and 660+ with N1. Japan’s Immigration Bureau of the Ministry of Justice recognises JPT scores across multiple Frame of Reference for Japanese Language Education (CEFR-aligned) benchmarks: 315+ for A1-level admission to Japanese language institutions, 370+ for A2-level (CEFR A2 equivalent or higher) “Student” residence status, and 525+ both for higher-education admission (universities and vocational schools) and for B2-level “Engineer/Specialist in Humanities/International Services” work status (note: JPT states it is not yet recognised for the Specified Skilled Worker visa). In Japan, sittings run monthly (including 24 January 2027 and 21 February 2027 in Tokyo, Osaka, and Aichi) at JPY 7,700 tax-included via the official JPT APP (credit card or convenience store payment; no cancellations or refunds once paid, and examinees cannot leave the room during testing). Digital exam vouchers appear in the app two weeks before the sitting, results release in the app roughly two weeks after testing, and official paper transcripts (authenticated via a two-dimensional verification code) can be ordered in Japan and reissued within two years — JPT results remain valid for two years from the exam date (overseas candidates obtain certificates through local offices). This summary is general educational information, not Japanese immigration advice — verify active test dates, receiving-school score targets, and MOJ visa rules directly on jptest.jp.',
    collegesAccepting: [],
    sources: [
      {
        label: 'JPT — About JPT (Overview, 12 Annual Sittings, 2027 Dates & JPY 7,700 Fee)',
        url: 'https://www.jptest.jp/en/about/',
      },
      {
        label: 'JPT — Test Question Composition (200 Questions, 95 Minutes, 495+495 = 990 Points)',
        url: 'https://www.jptest.jp/en/test/composition.php',
      },
      {
        label: 'JPT — Score Descriptions & CEFR A2 Benchmark (370+ Points)',
        url: 'https://www.jptest.jp/en/about/score.php',
      },
      {
        label: 'JPT — Differences from JLPT & Ministry of Justice Benchmarks (315/370/525/660)',
        url: 'https://www.jptest.jp/en/about/jlpt.php',
      },
      {
        label: 'JPT — Registration, Result Notification & Two-Dimensional Code Certificates',
        url: 'https://www.jptest.jp/en/certificate/',
      },
      {
        label: 'JPT — Official FAQ (2-Year Score Validity, 2-Week Results, Unlimited Retakes & Refund Rules)',
        url: 'https://www.jptest.jp/en/faq/',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
