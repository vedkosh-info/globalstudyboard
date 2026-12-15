import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 18C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations):
 *   1. gphc-registration-assessment — GPhC Common Registration Assessment (UK Pharmacist Registration) [UK & Ireland]
 *   2. austrian-matura-srdp         — Austrian Standardised Matriculation Examination (Reife- und Diplomprüfung — sRDP) [Europe]
 *   3. npte-usa                     — National Physical Therapy Examination (NPTE — FSBPT) [USA]
 *   4. cpte-canada                  — Canadian Physiotherapy Examination (CPTE — CAPR) [Canada]
 *   5. ocanz-optometry-exam         — OCANZ Competency in Optometry Examination (COE — Australia & New Zealand) [Australia & New Zealand]
 *   6. j-test-japanese              — J.TEST Practical Japanese Proficiency Test [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, ministry, and examination board pages on 2026-12-13.
 */
export const WAVE18C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'gphc-registration-assessment',
    slug: 'gphc-registration-assessment',
    shortName: 'GPhC Registration Assessment',
    fullName: 'GPhC Common Registration Assessment (UK Pharmacist Registration)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'General Pharmaceutical Council (GPhC) and Pharmaceutical Society Northern Ireland',
    frequency:
      'Usually two sittings per year in summer and autumn across UK test centres (published dates include Tuesday 10 November 2026 and Tuesday 15 June 2027)',
    mode: 'online',
    duration:
      'Two-part computer-based assessment: Part 1 is 2 hours (120 minutes, 40 numerical free-entry pharmacy calculations) and Part 2 is 2.5 hours (150 minutes, 120 MCQs)',
    totalMarks:
      'Candidates must reach the pass mark or greater in both Part 1 (40 calculations) and Part 2 (90 Single Best Answer + 15 pairs of Extended Matching Questions) in the same sitting; maximum three attempts within the registration time limit',
    eligibility:
      'Trainee pharmacists with approved foundation training pharmacist status who started training in the matching SEB cohort window (or meeting Pharmaceutical Society Northern Ireland foundation training requirements); verify eligibility via myGPhC or your SEB.',
    websiteUrl:
      'https://www.pharmacyregulation.org/students-and-trainees/pharmacist-education-and-training/common-registration-assessment',
    costUsd:
      'GBP 208 non-refundable application fee submitted online through myGPhC (Pharmaceutical Society NI trainees apply directly with the Society); confirm current fees on pharmacyregulation.org.',
    descriptionEn:
      'GPhC Registration Assessment is the UK computer-based registration exam jointly run by the GPhC and Pharmaceutical Society NI for trainee pharmacists. Administered simultaneously at test centres across the UK — typically twice annually in summer and autumn (for example, Tuesday 10 November 2026 with results on 16 December 2026, and Tuesday 15 June 2027 with results on 20 July 2027) — passing the assessment is required alongside other specified criteria before applying to become a registered pharmacist in the UK. The computer-based examination consists of two time-limited parts overseen by an independent Board of Assessors: Part 1 tests 40 pharmacy and healthcare calculations via numerical free-entry responses over 2 hours (120 minutes), while Part 2 tests safe and effective pharmacy care over 2.5 hours (150 minutes) through 120 selected-response questions split into 90 five-option Single Best Answer (SBA) items and 15 sets of two Extended Matching Questions (EMQs) sharing eight options. Candidates must pass both parts in the same sitting and may sit a maximum of three times within the registration time limit. Great Britain trainees apply through myGPhC with valid passport or driving-licence photo ID and a non-refundable GBP 208 fee (Pharmaceutical Society NI trainees apply directly with the Society); general assessment queries go to regexam@pharmacyregulation.org or 0203 713 8000, while reasonable-adjustment requests require formal evidence from a qualified healthcare or educational professional submitted by the published sitting deadline (for example, 17:00 on 17 February 2027 for June 2027; adjustment queries to adjustments@pharmacyregulation.org). This summary is general educational information, not legal or UK regulatory advice — confirm active sitting regulations, permitted items, and registration windows directly on pharmacyregulation.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'General Pharmaceutical Council (GPhC) — Common Registration Assessment Structure & 3-Attempt Rule',
        url: 'https://www.pharmacyregulation.org/students-and-trainees/pharmacist-education-and-training/common-registration-assessment',
      },
      {
        label: 'GPhC — Sitting the Common Registration Assessment (2026–2027 Dates, Eligibility & GBP 208 Fee)',
        url: 'https://www.pharmacyregulation.org/students-and-trainees/pharmacist-education-and-training/common-registration-assessment/sitting-common-registration-assessment',
      },
      {
        label: 'GPhC — Requesting a Reasonable Adjustment for the Registration Assessment',
        url: 'https://www.pharmacyregulation.org/students-and-trainees/pharmacist-education-and-training/common-registration-assessment/requesting-reasonable-adjustment-registration-assessment',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'austrian-matura-srdp',
    slug: 'austrian-matura-srdp',
    shortName: 'Austrian Matura (sRDP)',
    fullName: 'Austrian Standardised Matriculation Examination (Reife- und Diplomprüfung — sRDP)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'Federal Ministry of Education (Bundesministerium für Bildung, Austria)',
    frequency:
      'Three national examination windows per school year set by Federal Law Gazette: Haupttermin (May), Herbsttermin (September), and Wintertermin (January) — published through Wintertermin 2028',
    mode: 'offline',
    duration:
      'Three-pillar modular secondary leaving assessment spanning Pillar 1 (ABA or BHS Diplomarbeit), Pillar 2 (written Klausuren — centrally standardised in the four core subject groups — plus optional oral Kompensationsprüfung), and Pillar 3 (oral examinations)',
    totalMarks:
      'Modular pass across all three pillars; a failed written Klausur can be offset through an oral Kompensationsprüfung in the same examination window or retaken up to three times after the first sitting',
    eligibility:
      'Graduating upper-secondary students at Austrian general secondary schools (AHS), higher vocational schools (BHS/BMHS), and second-chance / working-adult Berufsreifeprüfung (BRP) tracks governed by Austrian school-examination statutes.',
    websiteUrl: 'https://www.matura.gv.at/weitere-informationen/durchfuehrung',
    descriptionEn:
      'Austrian Matura (sRDP) is Austria’s national standardised upper-secondary leaving examination administered by the Federal Ministry of Education. Introduced as the standardised Reifeprüfung (SRP) at general academic secondary schools (AHS) in 2014/15 and as the Reife- und Diplomprüfung (SRDP) at higher vocational schools (BHS) in 2015/16, it is built on a modular Three-Pillar Model: Pillar 1 is the school-set Abschließende Arbeit (ABA, optional for AHS students through the 2028/29 school year with an opt-out choice by 15 January of the penultimate year in favour of an extra written or oral exam) or BHS Diplomarbeit including presentation and discussion; Pillar 2 comprises written Klausuren — centrally standardised in the four core subject groups (plus same-window oral Kompensationsprüfungen if a written paper is failed, while non-standardised written subjects remain school-set); and Pillar 3 comprises school-set oral examinations. Centrally standardised written subjects cover the language of instruction (German, Slovenian, Croatian, or Hungarian), Mathematics (AHS) or Applied Mathematics (BHS), living foreign languages (English, French, Italian, and Spanish), and classical languages (Latin and Greek). Because the sRDP is modular, candidates may sit remaining subjects even after failing one paper and may repeat a failed subject up to three times across three Federal Law Gazette windows per year — for example, Haupttermin May 2027 (German 5 May, Maths 10 May, English 11 May, oral compensation 1–2 June), Herbsttermin September 2027, and Wintertermin January 2028 (enquiries: web.srdp@bmb.gv.at). This summary is general educational information — confirm school-type rules and university admission prerequisites directly on matura.gv.at and target university portals.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Austrian Federal Ministry of Education (matura.gv.at) — Three-Pillar Model, Modularity & Retake Rules',
        url: 'https://www.matura.gv.at/weitere-informationen/durchfuehrung',
      },
      {
        label: 'matura.gv.at — Standardised Written Examination Subjects (AHS, BHS & BRP)',
        url: 'https://www.matura.gv.at/srdp/standardisierte-schriftliche-pruefungsgebiete',
      },
      {
        label: 'matura.gv.at — Official Federal Law Gazette Examination Dates (2027–2028 Windows)',
        url: 'https://www.matura.gv.at/pruefungstermine',
      },
      {
        label: 'matura.gv.at — sRDP Procedure, Circulars & Assessment Guidelines',
        url: 'https://www.matura.gv.at/srdp/ablauf',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'npte-usa',
    slug: 'npte-usa',
    shortName: 'NPTE (USA)',
    fullName: 'National Physical Therapy Examination (NPTE — FSBPT)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Federation of State Boards of Physical Therapy (FSBPT)',
    frequency:
      'Four fixed testing windows per year for PTs (2027: Jan 26–27, Apr 27–28, Jul 27–28, Oct 26–27) and four for PTAs (2027: Jan 5–6, Apr 6–7, Jul 7–8, Oct 5–6)',
    mode: 'online',
    duration:
      'Scheduled computer-based testing appointment at a Prometric testing centre after FSBPT registration, payment, state board eligibility approval, and emailed Authorization to Test (ATT) letter',
    totalMarks:
      'Entry-level PT and PTA licensure examination; strict FSBPT attempt caps apply — maximum 3 consecutive attempts, maximum 6 lifetime attempts per exam level, and no more than 2 scores of 400 or less after January 1, 2016',
    eligibility:
      'Graduates (or approved graduating candidates per jurisdiction rules) of a CAPTE-accredited PT or PTA programme, or non-U.S. educated candidates with substantially equivalent education verified by a recognised credentialing agency, approved by their target U.S. state licensing board.',
    websiteUrl: 'https://www.fsbpt.org/Secondary-Pages/Exam-Candidates/National-Exam-NPTE',
    descriptionEn:
      'NPTE (USA) is the Federation of State Boards of Physical Therapy’s national exam for Physical Therapist (PT) and PTA licensure across US states. Developed and maintained by FSBPT to verify entry-level clinical competence across comparable national standards, the NPTE operates separate examination tracks for Physical Therapists (PT) and Physical Therapist Assistants (PTA), delivered via computer at Prometric testing centres across four fixed windows each year (in 2027: PT sittings on Jan 26–27, Apr 27–28, Jul 27–28, and Oct 26–27; PTA sittings on Jan 5–6, Apr 6–7, Jul 7–8, and Oct 5–6, with all deadlines at 11:59 p.m. Eastern Time). Candidates must satisfy both FSBPT rules and the licensing authority rules of the specific U.S. state where they seek licensure: graduating from a CAPTE-accredited programme or obtaining a substantial-equivalence evaluation from a recognised credentialing agency for non-U.S. education, completing FSBPT online registration and payment, and receiving state board eligibility approval so FSBPT emails an Authorization to Test (ATT) letter. FSBPT caps attempts at three consecutive sittings and six lifetime attempts per exam level, and candidates cannot hold more than two scores of 400 or less after January 1, 2016. Scores are reported to jurisdictions roughly one week after testing, and candidates receive a free online score report in their Candidate Dashboard viewable for 30 days (jurisdictions may also require a separate jurisprudence exam or jurisprudence assessment module). This summary is general educational information, not U.S. licensure or immigration advice — confirm current fees, state deadlines, and handbook rules directly on fsbpt.org and your state licensing board.',
    collegesAccepting: [],
    sources: [
      {
        label: 'FSBPT — National Physical Therapy Examination (NPTE) Overview',
        url: 'https://www.fsbpt.org/Secondary-Pages/Exam-Candidates/National-Exam-NPTE',
      },
      {
        label: 'FSBPT — NPTE 2027 Dates, Deadlines, Prometric & 30-Day Free Score Reports',
        url: 'https://www.fsbpt.org/Secondary-Pages/Exam-Candidates/National-Exam-NPTE/Dates-and-Deadlines',
      },
      {
        label: 'FSBPT — NPTE Eligibility Requirements (CAPTE, Non-U.S. Equivalence & Attempt Caps)',
        url: 'https://www.fsbpt.org/Secondary-Pages/Exam-Candidates/National-Exam-NPTE/Eligibility-Requirements',
      },
      {
        label: 'FSBPT — NPTE Frequently Asked Questions (Journey Map, ATT Letter & Dashboard)',
        url: 'https://www.fsbpt.org/Secondary-Pages/Exam-Candidates/National-Exam-NPTE/NPTE-FAQs',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'cpte-canada',
    slug: 'cpte-canada',
    shortName: 'CPTE (Canada)',
    fullName: 'Canadian Physiotherapy Examination (CPTE — CAPR)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Alliance of Physiotherapy Regulators (CAPR)',
    frequency:
      'Six two-day administrations scheduled in 2027 (Feb 20–21, May 15–16, Aug 28–29, Sep 25–26, Nov 13–14, and Dec 11–12), with applications closing by 11:59 Eastern Time',
    mode: 'online',
    duration:
      'Five-hour remotely proctored virtual exam (no physical test centres) split into two 2.5-hour sections: an Oral Section (150 points) and a Written Section (100 points)',
    totalMarks:
      'Combined pass/fail outcome across the 150-point case-based Oral Section and 100-point Written Section (MCQs and media-enhanced MCQs); Section A candidates have a maximum of 3 attempts (results in ~4–5 weeks)',
    eligibility:
      'Enrolled students or graduates who have completed all course requirements of a PEAC-accredited Canadian physiotherapy programme, or internationally educated physiotherapists holding written CAPR Credentialling eligibility (must attempt CPTE within two years of a successful credentialling decision).',
    websiteUrl: 'https://alliancept.org/canadian-physiotherapy-examination/getting-started/',
    costUsd:
      'CAD 2,500 examination fee (payable via Client Portal by Visa/MasterCard or Canadian-negotiable certified cheque/bank draft/money order); rescheduling CAD 250 before deadline or CAD 1,250 after deadline (>48h prior); Administrative Reconsideration or Appeal CAD 410, re-scoring CAD 300.',
    descriptionEn:
      'CPTE (Canada) is CAPR’s five-hour remotely proctored virtual licensure exam combining Written and Oral sections for physiotherapists in Canada. Administered by the Canadian Alliance of Physiotherapy Regulators (CAPR) with no physical test centres, the CPTE assesses clinical reasoning, client-centred care, safety, communication, and professional practice across musculoskeletal, neurological, and cardiovascular/respiratory contexts in two 2.5-hour sections: a 150-point case-based Oral Section in which candidates respond verbally to examiners and a 100-point Written Section using multiple-choice and media-enhanced multiple-choice questions. Pass/fail status depends on combined performance across both sections (candidates who fail must retake both sections, and passing the legacy PCE Written Component does not exempt either section), with results and performance feedback released approximately 4–5 weeks after testing. Six two-day administrations are published for 2027 (Feb 20–21, May 15–16, Aug 28–29, Sep 25–26, Nov 13–14, and Dec 11–12; registration fee CAD 2,500; processing within 10 business days via CAPR’s Client Portal with passport, Canadian driver’s licence, or PR card ID matching the profile name). Under CAPR’s Examination Eligibility Policy (effective 1 January 2026), Canadian-educated candidates must finish all PEAC-accredited programme courses before sitting, internationally educated candidates must complete CAPR credentialling and attempt the CPTE within two years, and Section A candidates are limited to three attempts (previous unsuccessful PCE Clinical Component or approved provincial clinical exam attempts count toward the limit; prior PCE Written Component attempts do not count unless all three PCE Written attempts were failed and eligibility was exhausted). This summary is general educational information, not provincial licensure or Canadian immigration advice — confirm active deadlines, credentialling pathways, and provincial registration rules directly on alliancept.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CAPR — Canadian Physiotherapy Examination (CPTE) Getting Started (5-Hour Virtual Oral & Written Structure)',
        url: 'https://alliancept.org/canadian-physiotherapy-examination/getting-started/',
      },
      {
        label: 'CAPR — CPTE Dates and Fees (2027 Schedule, CAD 2,500 Fee & Withdrawal/Rescheduling Policy)',
        url: 'https://alliancept.org/canadian-physiotherapy-examination/applying-for-the-cpte/dates-and-fees/',
      },
      {
        label: 'CAPR — Applying for the CPTE (Client Portal, ID Match, Payment & Accommodations)',
        url: 'https://alliancept.org/canadian-physiotherapy-examination/applying-for-the-cpte/',
      },
      {
        label: 'CAPR — Examination Eligibility Policy (PEAC, 2-Year IEPT Window & 3-Attempt Cap)',
        url: 'https://alliancept.org/canadian-physiotherapy-examination/getting-started/exam-policies/examination-eligibility-policy/',
      },
      {
        label: 'CAPR — CPTE Frequently Asked Questions (Combined Scoring, Results & Time Zones)',
        url: 'https://alliancept.org/canadian-physiotherapy-examination/frequently-asked-questions/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'ocanz-optometry-exam',
    slug: 'ocanz-optometry-exam',
    shortName: 'OCANZ COE',
    fullName: 'OCANZ Competency in Optometry Examination (COE — Australia & New Zealand)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Optometry Council of Australia and New Zealand (OCANZ)',
    frequency:
      'Eligibility Assessment and Cultural Safety Training open year-round; Written Exam twice yearly (2027: Mar 1–2 & Aug 2–3); Clinical Exam twice yearly in Melbourne (2027: Jun & Nov)',
    mode: 'online',
    duration:
      'Four-step sequence: Eligibility Assessment (4–8 weeks), two-day online remote-proctored Written Exam (Clinical Science MCQ + Diagnosis & Management SAQ), online Cultural Safety Training, and five-day Clinical Exam at ACO Melbourne',
    totalMarks:
      'All four steps required before seeking general registration with the Optometry Board of Australia or Optometrists and Dispensing Opticians Board New Zealand; passing Written Exam stays valid 3 years to pass the Clinical Exam (unlimited Written resits)',
    eligibility:
      'Overseas-trained optometrists who completed at least 4 years of full-time optometry study (or 3 years full-time plus 1 year supervised clinical practice), plus any home-country registration exam where required; OCANZ does not assess dispensing opticians or medical ophthalmologists.',
    websiteUrl: 'https://ocanz.org/examination/overseas-optometrists/',
    costUsd:
      '2026–27 fees (1 Jul 2026–30 Jun 2027): AUD 868 Eligibility Assessment (Form 2/3; AUD 447 Form 1), AUD 3,534 Written Exam both papers (AUD 1,858 one paper), AUD 291 Cultural Safety Training, AUD 2,863 Clinical Skills + AUD 4,722 Patient Exam (AUD 200 withdrawal admin fee; AUD 873 review / AUD 1,748 appeal).',
    descriptionEn:
      'OCANZ COE is the four-step statutory exam for overseas-trained optometrists seeking professional registration in Australia or New Zealand. Administered by the Optometry Council of Australia and New Zealand (OCANZ), candidates progress sequentially through four stages: Step 1 is an Eligibility Assessment (4–8 weeks, AUD 868 non-refundable via Form 2 or Form 3, does not expire) verifying at least four years of full-time optometry education — or three years full-time plus one year of supervised clinical practice — and any home-country licensing pass; Step 2 is a two-day online remote-proctored Written Examination taken from the candidate’s home country comprising Clinical Science (MCQ) and Diagnosis and Management (SAQ) papers (AUD 3,534 both papers / AUD 1,858 single paper; 2027 series on 1–2 March and 2–3 August; results emailed in 6–8 weeks; unlimited resits, with one chance to repeat only a single failed paper on the second attempt; valid for three years); Step 3 is the online Cultural Safety Training for Optometrists programme (AUD 291 non-refundable, does not expire); and Step 4 is a five-day Clinical Examination at the Australian College of Optometry (ACO) in Melbourne covering Clinical Skill Assessments (AUD 2,863) and Patient Examinations (AUD 4,722; 2027 series in June and November), which must be passed within three years of passing the Written Exam. OCANZ does not require English proof to sit the COE (though registration boards do), offers no bridging courses, and tests non-therapeutically endorsed optometry standards (ocular therapeutics endorsement requires the separate ACOT exam or an accredited Australian ocular therapeutics programme). This summary is general educational information, not Australian/New Zealand migration or optometry-board registration advice — confirm active fees, withdrawal windows, and standards directly on ocanz.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'OCANZ — Overseas Optometrists Four-Step COE Pathway, 2027 Dates & 3-Year Written Validity',
        url: 'https://ocanz.org/examination/overseas-optometrists/',
      },
      {
        label: 'OCANZ — 2026–2027 Examination Fees, Withdrawal Refunds & Review/Appeal Fees',
        url: 'https://ocanz.org/examination/fees-and-appeals/',
      },
      {
        label: 'OCANZ — Frequently Asked Questions (Eligibility, Resit Rules, Results & Scope)',
        url: 'https://ocanz.org/examination/faqs/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'j-test-japanese',
    slug: 'j-test-japanese',
    shortName: 'J.TEST',
    fullName: 'J.TEST Practical Japanese Proficiency Test',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'Nihongo Kentei Kyokai / J.TEST Japan Secretariat (Gobun Kenkyusha)',
    frequency:
      'Six public sittings per year in Japan (Jan, Mar, May, Jul, Sep, Nov) for A–C and D–E levels; twice per year in Japan (May, Nov) for F–G level (2027 dates: Jan 10, Mar 14, May 16, Jul 11, Sep 12, Nov 7)',
    mode: 'offline',
    duration:
      'A–C Level: ~125 minutes (80-min Reading + ~45-min Listening); D–E Level: ~105 minutes (70-min Reading + ~35-min Listening); F–G Level: ~85 minutes (60-min Reading + ~25-min Listening), run back-to-back with no break',
    totalMarks:
      '50% Reading / 50% Listening across 8 sub-domains (zero score in any domain disqualifies certification): A–C out of 1,000 (certified 600+: Special A 930+, A 900+, Semi-A 850+, B 800+, Semi-B 700+, C 600+); D–E out of 700 (certified 350+: D 500+, E 350+); F–G out of 350 (certified 180+: F 250+, G 180+)',
    eligibility:
      'Non-native Japanese speakers of junior-high-school age or older (Japanese citizens whose native language is not Japanese may also sit); overseas sitting frequencies and deadlines are set by regional offices.',
    websiteUrl: 'https://j-test.jp/newjtest',
    costUsd:
      'Japan public exam fee: JPY 5,800 through the 191st sitting (14 March 2027), rising to JPY 6,600 from the 192nd sitting (16 May 2027); 50% student fee waiver for non-native junior/senior high-school students enrolled in Japan (JPY 2,900, rising to JPY 3,300 from May 2027).',
    descriptionEn:
      'J.TEST is a practical Japanese proficiency exam held six times a year since 1991 across A–C, D–E, and F–G tiers for students and workers. Administered by the Nihongo Kentei Kyokai / J.TEST Japan Secretariat (Gobun Kenkyusha) to roughly 60,000 candidates annually, J.TEST evaluates both numerical scores and level certifications across three tiered examinations: A–C Level (out of 1,000 points; 80-minute Reading + ~45-minute Listening; certifies Special A at 930+, A at 900+ [CEFR C2], Semi-A at 850+, B at 800+, Semi-B at 700+ [CEFR C1, indicative JLPT N1], and C at 600+ [CEFR B2, indicative JLPT N2]), D–E Level (out of 700 points; 70-minute Reading + ~35-minute Listening; certifies D at 500+ [CEFR B1, indicative N3] and E at 350+ [CEFR A2, indicative N4]), and F–G Level (out of 350 points; 60-minute Reading + ~25-minute Listening; multiple-choice only; certifies F at 250+ [CEFR A1, indicative N5] and G at 180+). Every level splits scoring 50% Reading / 50% Listening across eight domains (scoring zero in any domain disqualifies certification), and A–C and D–E include business items plus written-response kanji-reading and short-sentence tasks. In Japan, public sittings run six times annually across major cities (2027: Jan 10, Mar 14, May 16, Jul 11, Sep 12, Nov 7; F–G held in May and November across Tokyo, Nagoya, Osaka, and Fukuoka) at JPY 5,800 through March 2027 and JPY 6,600 from May 2027 (50% discount for non-native junior/senior high-school students in Japan), with online score lookup ~23 days after testing; note that corporate on-demand group tests (JPY 3,300) do not issue official certificates and cannot be used for Japanese university admissions or immigration filings. This summary is general educational information, not Japanese immigration advice — confirm active overseas dates and receiving-institution recognition directly on j-test.jp.',
    collegesAccepting: [],
    sources: [
      {
        label: 'J.TEST Japan Secretariat — Official J.TEST Overview (A–C, D–E & F–G Tiers, Scoring & Structure)',
        url: 'https://j-test.jp/newjtest',
      },
      {
        label: 'J.TEST Japan Secretariat — 2026–2027 Schedule, Venues, Eligibility & JPY 5,800/6,600 Fees',
        url: 'https://j-test.jp/newjtest/schedule',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
