import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 35C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 291 -> 297 exams):
 *   1. ifoa-actuary-uk        — Institute and Faculty of Actuaries (IFoA) Qualifying Examinations [UK & Ireland]
 *   2. mblex-usa              — Massage & Bodywork Licensing Examination (MBLEx) [USA]
 *   3. sonography-canada-exam — Sonography Canada National Credentialing Examinations [Canada]
 *   4. franzcp-anz            — RANZCP Fellowship Examinations (MCQ, MEQ & CCPR) [Australia & New Zealand]
 *   5. ebn-neurology-europe   — European Board Examination in Neurology (UEMS-EBN) [Europe]
 *   6. upsc-ese-india         — UPSC Engineering Services Examination (ESE) [India]
 *
 * Every fact, statutory citation, fee, timetable, attempt/time limit, eligibility rule, and URL
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * soft404=false, exactMatch=true) official Tier-1 regulator HTML & PDF sources on 2026-12-16.
 */
export const WAVE35C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'ifoa-actuary-uk',
    slug: 'ifoa-actuary-uk',
    shortName: 'IFoA Exams',
    fullName:
      'Institute and Faculty of Actuaries (IFoA) Qualifying Examinations (Core Principles, Core Practices, Specialist Principles & Specialist Advanced)',
    region: 'uk-ireland',
    domain: 'management',
    conductingBody: 'Institute and Faculty of Actuaries (IFoA)',
    frequency:
      'Two main session-based sittings annually in April and September (all exam start times 09:00 UK time / UTC+1): April 2027 runs 12–21 April 2027 (entries open 25 Jan, close 5 Feb 2027 midday; results CS/CM/CB 6 Jul, CP/SP/SA 8 Jul 2027) and September 2027 runs 13–22 September 2027 (entries close 23 Jul 2027 midday; results CS/CM/CB 7 Dec, CP/SP/SA 9 Dec 2027); 2028 sittings are scheduled for 19–28 April and 11–20 September 2028. CB3 Business Management books five months per year (Feb, May, Jul, Oct, Dec; up to 500 places each)',
    mode: 'online',
    duration:
      'Modular four-stage actuarial curriculum delivered via in-person or remotely invigilated exams (Guardian Browser for remote invigilation; online exam platform submissions downloadable for two weeks): Core Principles (CS1, CS2, CM1, CM2 — split into Paper A and Paper B — plus CB1, CB2, and CB3 online), Core Practices (CP1 Papers 1 & 2, CP2 Papers 1 & 2, CP3), Specialist Principles (SP1, SP2, SP4–SP9, and SP10 via ASSA), and Specialist Advanced (SA1–SA4, SA7, SA10 via ASSA, or SA0 Dissertation)',
    totalMarks:
      'Results release in the IFoA Member Portal on published session dates (CS/CM/CB two days ahead of CP/SP/SA), with individual exam mark breakdowns released within 24 hours of result publication; pass standards follow IFoA Assessment Regulations',
    eligibility:
      'Open to IFoA student members working toward Associate or Fellow qualification (student membership application deadline 18 January 2027 and reinstatement deadline 4 January 2027 for April 2027 exam bookings); non-members may sit CM1 or CS1 at the published non-member rate. Candidates must satisfy annual Personal and Professional Development (PPD) credit and formal learning hour recording requirements before booking exams. Candidates with eligible prior learning may apply for exam exemptions or Transfer of Prior Learning.',
    websiteUrl: 'https://actuaries.org.uk/qualify/my-exams/',
    costUsd:
      'IFoA published GBP fees effective after 1 July 2026 (full rate / reduced rate for annual income under GBP 9,400, threshold reviewed 1 July): CB1 & CB2 GBP 302 / GBP 197; CM & CS stages GBP 375 / GBP 244 per subject (non-member CM1/CS1 GBP 423 / GBP 275); SP & SA stages GBP 423 / GBP 275 per subject; CP1 GBP 786 / GBP 511; Online exams — CB3 GBP 701 / GBP 455, CP2 GBP 623 / GBP 405, CP3 GBP 423 / GBP 275; UK Practice Modules P1–P6 GBP 188; SA0 Dissertation GBP 1,618 (GBP 599 + GBP 1,019); lapsed/resigned member exam history letter GBP 30',
    descriptionEn:
      'IFoA Exams are the Institute and Faculty of Actuaries’ professional qualifying examinations for Associate and Fellow actuaries. Administered across two annual session-based sittings in April and September (all papers starting at 09:00 UK time), the IFoA curriculum progresses through four modular stages: Core Principles (CS1, CS2, CM1, CM2 with Paper A/B components, plus CB1, CB2, and CB3 Business Management booked five months per year across Feb, May, Jul, Oct, and Dec with up to 500 places per session), Core Practices (CP1 two-paper, CP2 two-paper, CP3), Specialist Principles (SP1, SP2, SP4–SP9, SP10), and Specialist Advanced (SA1–SA4, SA7, SA10, or SA0 Dissertation), with recommended study hours ranging from 60 hours (CP3) to 400 hours (CP1). Published 2027 sessions run 12–21 April 2027 (entries open 25 January, closing 5 February at 12:00 BST; student membership applications due 18 January; results 6 July for CS/CM/CB and 8 July for CP/SP/SA) and 13–22 September 2027 (entries closing 23 July; results 7 December and 9 December), with 2028 sittings listed for April and September. Candidates sit via in-person or remotely invigilated online delivery under the IFoA Examinations Handbook and Assessment Regulations (Guardian Browser for remote candidates; exam submissions remain downloadable for two weeks after each sitting), and student members must keep Personal and Professional Development (PPD) records up to date to book exams (non-members may book CM1 or CS1). Fees effective after 1 July 2026 range from GBP 302 (CB1/CB2) and GBP 375 (CM/CS) to GBP 423 (SP/SA/CP3/non-member CM1–CS1), GBP 623 (CP2), GBP 701 (CB3), and GBP 786 (CP1), with reduced rates for members earning under GBP 9,400 per year. This summary provides general educational guidance, not UK actuarial registration, financial, or immigration advice — confirm active syllabi, PPD rules, exemptions, and fee schedules directly on actuaries.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'IFoA — Exams Hub (PPD Booking Rules & Essential Resources)',
        url: 'https://actuaries.org.uk/qualify/my-exams/',
      },
      {
        label: 'IFoA — Key Exam Dates (April/September 2027 & 2028 Timetables, CB3 Windows & Result Dates)',
        url: 'https://actuaries.org.uk/qualify/my-exams/key-dates/',
      },
      {
        label: 'IFoA — Curriculum (Core Principles, Core Practices, Specialist Principles & Advanced Study Hours)',
        url: 'https://actuaries.org.uk/qualify/curriculum/',
      },
      {
        label: 'IFoA — Exam and Other Fees (GBP 9,400 Reduced-Fee Income Threshold & GBP 30 History Letter)',
        url: 'https://actuaries.org.uk/qualify/my-exams/exam-and-other-fees/',
      },
      {
        label: 'IFoA — Fees for Exams and Other Services Effective After 1 July 2026 (Full & Reduced GBP Tariff, PDF)',
        url: 'https://actuaries.org.uk/media/0lulqs2f/2026_05_education-fees.pdf',
      },
      {
        label: 'IFoA — Examinations Handbook (In-Person & Remote Invigilation Mini Guides & Guardian Browser)',
        url: 'https://actuaries.org.uk/qualify/my-exams/examinations-handbook/',
      },
      {
        label: 'IFoA — Assessment Regulations & Exam SMART Technology Policy',
        url: 'https://actuaries.org.uk/qualify/my-exams/assessment-regulations/',
      },
      {
        label: 'IFoA — Become an Actuary (Student Membership & Transfer of Prior Learning)',
        url: 'https://actuaries.org.uk/qualify/become-an-actuary/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'mblex-usa',
    slug: 'mblex-usa',
    shortName: 'MBLEx',
    fullName: 'Massage & Bodywork Licensing Examination (MBLEx)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Federation of State Massage Therapy Boards (FSMTB)',
    frequency:
      'Continuous year-round computer-based testing exclusively at Pearson VUE professional centers (available six or seven days per week depending on location; not available online). Allow 5 business days for FSMTB to process a complete application (application, fee, and direct school education verification); once issued, the Authorization to Test (ATT) is valid for 120 days',
    mode: 'online',
    duration:
      '2 hours (120 minutes) total scheduled appointment at Pearson VUE: up to 5 minutes Security and Confidentiality Agreement, 110 minutes to answer 100 computer-adaptive multiple-choice questions (no scheduled breaks; failing to complete all 100 items within 110 minutes results in automatic failure), and up to 5 minutes MBLEx Information Survey; available in English or Spanish',
    totalMarks:
      'Pass/Fail licensing examination across 100 computer-adaptive multiple-choice questions spanning 7 weighted content domains: Client Assessment, Reassessment, and Treatment Planning (17%), Ethics, Boundaries, Laws, and Regulations (16%), Benefits and Effects of Soft Tissue Manipulation (15%), Guidelines for Professional Practice (15%), Pathology, Contraindications, Areas of Caution, Special Populations (14%), Kinesiology (12%), and Anatomy & Physiology (11%). Official results are transmitted to the state regulatory agency selected on the application (extra states via Result Transfer Form)',
    eligibility:
      'Candidates must have completed or be enrolled in a state-approved/verified massage therapy education program whose school sends education verification directly to FSMTB (applicant-submitted documents alone are not accepted; closed-school records must come from the records custodian via schoolsupport@fsmtb.org). Applicants trained via apprenticeship (with mentor/sponsor records) or outside the United States (requiring an independent English equivalency evaluation of massage education) must first apply for licensure with their state regulatory board before FSMTB approves them to test. FSMTB sets no national cap on retakes (new application and fee required after a failure or missed appointment), though individual state regulatory boards may impose attempt limits; passing candidates may not retake unless approved by their state regulatory board.',
    websiteUrl: 'https://fsmtb.org/mblex/',
    costUsd:
      'USD 265 nonrefundable, nontransferable MBLEx application fee (credit card, certified check, or money order payable to FSMTB; personal checks not accepted); reapplication requires paying the active fee. Additional state result transfers via online or mail-in Result Transfer Form (RTF) cost USD 40 (nonrefundable and nontransferable; allow 3–5 business days; not required if tested within the prior 90 days for the originally selected jurisdiction)',
    descriptionEn:
      'MBLEx is the Federation of State Massage Therapy Boards’ national computer-adaptive licensing examination across U.S. jurisdictions. Offered exclusively in person at Pearson VUE professional centers (six or seven days a week depending on location; no remote online administration) in English or Spanish, the MBLEx evaluates entry-level competence for state massage therapy licensure. Each 2-hour (120-minute) appointment allocates 5 minutes for the Security and Confidentiality Agreement, 110 uninterrupted minutes to answer 100 multiple-choice questions (all 100 questions must be completed within 110 minutes or the candidate fails), and 5 minutes for an Information Survey across seven content domains: Client Assessment, Reassessment, and Treatment Planning (17%), Ethics, Boundaries, Laws, and Regulations (16%), Benefits and Effects of Soft Tissue Manipulation (15%), Guidelines for Professional Practice (15%), Pathology, Contraindications, Areas of Caution, and Special Populations (14%), Kinesiology (12%), and Anatomy & Physiology (11%). Applications carry a nonrefundable, nontransferable USD 265 fee and require direct education verification sent by the massage school to FSMTB (apprenticeship and international-education candidates must also submit a state licensure application first, with international applicants furnishing an English independent equivalency evaluation). Once complete, FSMTB processes applications within 5 business days and issues a 120-day Authorization to Test (ATT). Passing results have no FSMTB renewal requirement while a license remains in good standing (though state boards may set distinct rules or retake limits), and sending scores to additional jurisdictions uses an online or mail-in Result Transfer Form for USD 40 (3–5 business days). This summary provides general educational guidance, not U.S. state massage licensure or immigration advice — verify active state board rules directly on fsmtb.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'FSMTB — MBLEx Overview',
        url: 'https://fsmtb.org/mblex/',
      },
      {
        label: 'FSMTB — MBLEx Candidate Handbook (Effective Sept 17, 2026: USD 265 Fee, 100 MCQs/110 Min, 7 Domains & Eligibility, PDF)',
        url: 'https://fsmtb.org/wp-content/uploads/2026/09/MBLEx-Candidate-Handbook-2026.pdf',
      },
      {
        label: 'FSMTB — MBLEx Requirements & Process',
        url: 'https://fsmtb.org/mblex-process-requirements-2/',
      },
      {
        label: 'FSMTB — Exam Content Overview',
        url: 'https://fsmtb.org/exam-content/',
      },
      {
        label: 'FSMTB — Exam Result Transfers (USD 40 RTF Fee & 3–5 Business Days)',
        url: 'https://fsmtb.org/exam-result-transfers/',
      },
      {
        label: 'FSMTB — MBLEx FAQs (120-Day ATT, Unlimited FSMTB Retakes, No Renewal & Pearson VUE)',
        url: 'https://fsmtb.org/mblex-faqs/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'sonography-canada-exam',
    slug: 'sonography-canada-exam',
    shortName: 'Sonography Canada',
    fullName:
      'Sonography Canada National Credentialing Examinations (Generalist CRGS, Cardiac CRCS & Vascular CRVS)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Sonography Canada',
    frequency:
      'Three sittings per year (January, May, and September). Published 2027 dates: 13–15 Jan 2027 (closed; final legacy NCP 6.1 rewrite sitting), 12–13 May 2027 (registration 23 Feb–18 Mar 2027 at 2 PM ET; withdrawal 27 Apr 2027), and 8–9 Sep 2027 (registration 23 Jun–14 Jul 2027; withdrawal 23 Aug 2027). Published 2028 sittings: 12–13 Jan, 10–11 May, and 13–14 Sep 2028',
    mode: 'online',
    duration:
      'Computer-based multiple-choice examinations (many items include ultrasound images or video clips, with a built-in calculator and no external references allowed; candidates should expect to answer roughly one question per minute) delivered online via ProctorU live remote proctoring (Meazure Learning) or at contracted proctored Meazure Learning / Yardstick Assessment Strategies test centres (scheduled 8:00 a.m.–7:00 p.m. ET). Major January 2027 format reform (NCP 7.0): Core content is integrated directly into each single specialty exam (Generalist, Cardiac, or Vascular), replacing the former separate Core + Specialty two-exam structure for first-time writers',
    totalMarks:
      'Exam scores are final and not subject to adjustment (a Check Score request is available for CAD 75 and formal appeals for CAD 300). Passing the Generalist, Cardiac, or Vascular credentialing examination leads to Sonography Canada’s CRGS, CRCS, or CRVS national credential; active provincial regulator registration is separately required in regulated provinces',
    eligibility:
      'Two pathways: (1) Canadian Accredited Sonography Program Graduate Pathway (accredited Canadian diagnostic medical sonography graduates) and (2) Alternate Pathway (internationally trained or non-accredited applicants completing an Alternate Pathway Assessment plus the Canadian Clinical Skills Assessment [CCSA]). Membership in Sonography Canada is not required to apply or sit. All eligible candidates are permitted up to four attempts per exam (one initial attempt plus three rewrites) and must complete all required examinations within five years of program completion (accredited graduates) or five years from last clinical practice or sonography education completion (Alternate Pathway). In regulated provinces (Alberta, Saskatchewan, Ontario, Quebec, and Nova Scotia), candidates must consult the provincial regulator — Ontario, Nova Scotia, and Saskatchewan regulators can grant provincial approval to challenge the exams and may supersede Sonography Canada timelines.',
    websiteUrl:
      'https://sonographycanada.ca/certification/entry-to-practice-exams',
    costUsd:
      'Published 2026–2027 CAD fee schedule (subject to change): Mandatory non-refundable Application Fee CAD 200 per application; Integrated NCP 7.0 credentialing exams starting January 2027 — Generalist CAD 1,100 + CAD 200 app fee, Cardiac CAD 1,100 + CAD 200 app fee, Vascular CAD 1,100 + CAD 200 app fee (legacy NCP 6.1 rewrites: Core CAD 300, Specialty CAD 600 + app fee); Alternate Pathway Assessment CAD 600 + app fee (waived for active credentialed members upgrading/adding credentials); Canadian Clinical Skills Assessment (CCSA) CAD 2,000 + app fee; Modification/Reschedule CAD 100; Withdrawal CAD 150 (test centre 2 weeks prior / remote 1 week prior; full fee forfeited later); Check Score CAD 75; Appeal or Administrative Reconsideration CAD 300',
    descriptionEn:
      'Sonography Canada administers national entry-to-practice credentialing exams in Generalist, Cardiac, and Vascular diagnostic sonography. Held three times annually in January, May, and September (2027 dates: 13–15 January [closed], 12–13 May [registration 23 February–18 March 2027, 2 PM ET], and 8–9 September [registration 23 June–14 July 2027]; 2028 sittings in January, May, and September), the computer-based exams are delivered via ProctorU live remote proctoring (Meazure Learning) or contracted Meazure Learning / Yardstick Assessment Strategies test centres without requiring Sonography Canada membership. Beginning January 2027 under National Competency Profile (NCP) 7.0, first-time writers take a single integrated specialty examination (Generalist CRGS, Cardiac CRCS, or Vascular CRVS) incorporating Core content, replacing the legacy two-exam Core plus Specialty format (with January 2027 serving as the final NCP 6.1 rewrite sitting). Multiple-choice items frequently feature images or video clips with a built-in calculator and no external references (candidates should plan for about one minute per question). Under Section 4.3 of the January 2026 Candidate Guide, candidates have at most four attempts per examination (one initial sitting plus three rewrites) and must complete all required examinations within five years of accredited program completion — or within five years of last clinical practice or sonography education for Alternate Pathway candidates (who also complete the Alternate Pathway Assessment and Canadian Clinical Skills Assessment [CCSA]). Published 2026–2027 fees are CAD 200 non-refundable application fee plus CAD 1,100 per NCP 7.0 exam, CAD 600 for Alternate Pathway Assessment, and CAD 2,000 for CCSA. Provincial regulators govern practice in Alberta, Saskatchewan, Ontario, Quebec, and Nova Scotia (with Ontario, Nova Scotia, and Saskatchewan able to grant exam approval and supersede national eligibility windows). This summary provides general educational guidance, not Canadian healthcare registration or immigration advice — verify active exam blueprints and provincial rules directly on sonographycanada.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Sonography Canada — Entry-to-Practice Exams (January 2027 Integrated NCP 7.0 Reform & Registration Windows)',
        url: 'https://sonographycanada.ca/certification/entry-to-practice-exams',
      },
      {
        label: 'Sonography Canada — 2027 & 2028 Exam Dates, Registration Periods & Withdrawal Schedules',
        url: 'https://sonographycanada.ca/certification/entry-to-practice-exams/dates-schedules',
      },
      {
        label: 'Sonography Canada — Certification Fees 2026–2027 (CAD 200 App Fee, CAD 1,100 NCP 7.0 & CAD 2,000 CCSA)',
        url: 'https://sonographycanada.ca/certification/entry-to-practice-exams/fees',
      },
      {
        label: 'Sonography Canada — Candidate Guide (January 2026: Format, ProctorU/Meazure, §4.3 4-Attempt / 5-Year Limits & Provincial Approvals, PDF)',
        url: 'https://sonographycanada.ca/app/uploads/2026/01/Candidate-Guide-EN-January-2026.pdf',
      },
      {
        label: 'Sonography Canada — Practice in Canada (Regulated Provinces: AB, SK, ON, QC, NS vs Unregulated Provinces)',
        url: 'https://sonographycanada.ca/certification/practice-in-canada',
      },
      {
        label: 'Sonography Canada — Certification FAQs (3 Sittings/Year, Duplicate Fees & Final Scores)',
        url: 'https://sonographycanada.ca/certification/entry-to-practice-exams/certification-faqs',
      },
      {
        label: 'Sonography Canada — Credentials & Alternate Pathway Overview',
        url: 'https://sonographycanada.ca/certification/credentials',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'franzcp-anz',
    slug: 'franzcp-anz',
    shortName: 'RANZCP FRANZCP',
    fullName:
      'Royal Australian and New Zealand College of Psychiatrists (RANZCP) Fellowship Examinations (MCQ, MEQ & CCPR)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Royal Australian and New Zealand College of Psychiatrists (RANZCP)',
    frequency:
      'Each summative examination runs twice per year. Published 2027 Examination Timetable: Multiple Choice Question (MCQ) Exam on 2 April 2027 (apply 18 Jan–12 Feb; InTrain results 28 Apr) and 17 September 2027 (apply 12 Jul–6 Aug; results 13 Oct); Modified Essay Questions (MEQ) Exam on 16 March 2027 (apply 11 Jan–5 Feb; results 12 May) and 31 August 2027 (apply 5–30 Jul; results 27 Oct); Clinical Competency Portfolio Review (CCPR) applications 1–15 April 2027 and 7–21 September 2027 (note: the former CEQ exam was discontinued on 5 June 2025)',
    mode: 'online',
    duration:
      'Three summative Fellowship assessments: (1) MCQ Exam — 190 minutes computer-based at Pearson VUE centres (140 MCQs worth 1 mark each + 2 Critical Analysis Problems worth 40 marks total) across Australian capital cities, Cairns, and metropolitan New Zealand centres; (2) MEQ Exam — 150 minutes including reading time, computer-based in-person at metropolitan ANZ centres plus Cairns and Townsville (increasing from 125 to 150 total marks from March 2027; copy/paste disabled); (3) Clinical Competency Portfolio Review (CCPR) — portfolio-based clinical assessment, complemented by the Psychotherapy Written Case and Scholarly Project',
    totalMarks:
      'MCQ Exam totals 180 marks (140 single-mark MCQs + 40 marks across two Critical Analysis Problems); MEQ Exam increases from 125 total marks to 150 total marks starting March 2027; CCPR results release approximately 10 business days after committee endorsement. Results post in InTrain (followed by formal result letters one week later for MCQ/MEQ) and are withheld if College fees are outstanding',
    eligibility:
      'Open to registered RANZCP Fellowship Program trainees and eligible Specialist International Medical Graduate (SIMG) comparability candidates with no outstanding College fees or subscriptions. Trainees may apply for the MCQ Exam after completing 6 months FTE training (recommended in Stage 2 and to be passed by 36 months FTE; passing MCQ is mandatory before starting a Certificate of Advanced Training) and may apply for the MEQ Exam after 18 months FTE training (recommended in Stage 3 and to be passed by 60 months FTE). Both written exams are benchmarked at the standard expected at the end of Stage 3. Following the June 2025 discontinuation of the CEQ exam, candidates complete Critical Thinking in Psychiatry learning modules instead.',
    websiteUrl:
      'https://www.ranzcp.org/training-exams-and-assessments/exams-assessments/exams',
    costUsd:
      'Published 2027 RANZCP Examination & Assessment Fees (payable via InTrain as AUD or NZD as appropriate, EFT accounts in Australia and New Zealand): MCQ Exam AUD/NZD 1,554; MEQ Exam AUD/NZD 1,526; Clinical Competency Portfolio Review (CCPR) AUD/NZD 1,388. RANZCP also offers up to AUD 6,000 per calendar year in training-cost support for eligible Aboriginal, Torres Strait Islander, and Māori trainees; verify separate PWC, Scholarly Project, SIMG, and annual training fees on ranzcp.org',
    descriptionEn:
      'RANZCP FRANZCP comprises the Royal Australian and New Zealand College of Psychiatrists’ summative Fellowship examinations (MCQ, MEQ, and CCPR). Administered twice annually across metropolitan centres in Aotearoa New Zealand and Australian capital cities (plus Cairns, and Townsville for the MEQ), these summative assessments evaluate psychiatry trainees and eligible Specialist International Medical Graduates (SIMGs) at the end-of-Stage-3 consultant standard across Australia and New Zealand. Following RANZCP’s 5 June 2025 discontinuation of the CEQ exam (replaced by Critical Thinking in Psychiatry learning modules), the three active summative examinations are: the 190-minute computer-based Multiple Choice Question (MCQ) Exam at Pearson VUE (140 single-mark MCQs plus two Critical Analysis Problems worth 40 marks; 2027 sittings 2 April and 17 September; eligible after 6 months FTE, required before starting a Certificate of Advanced Training), the 150-minute in-person computer-based Modified Essay Questions (MEQ) Exam (increasing from 125 to 150 marks from March 2027, copy/paste disabled; 2027 sittings 16 March and 31 August; eligible after 18 months FTE), and the Clinical Competency Portfolio Review (CCPR; 2027 application windows 1–15 April and 7–21 September, results released around 10 business days post-endorsement), alongside the Psychotherapy Written Case and Scholarly Project. Published 2027 examination fees (payable via InTrain in AUD or NZD as appropriate) are AUD/NZD 1,554 for MCQ, AUD/NZD 1,526 for MEQ, and AUD/NZD 1,388 for CCPR, with results withheld if College accounts are in arrears. This summary provides general educational guidance, not Australian or New Zealand specialist medical registration or immigration advice — confirm active regulations, eligibility, and fees directly on ranzcp.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RANZCP — Exams Overview (MCQ, MEQ, CCPR & June 2025 CEQ Discontinuation)',
        url: 'https://www.ranzcp.org/training-exams-and-assessments/exams-assessments/exams',
      },
      {
        label: 'RANZCP — Multiple Choice Question (MCQ) Exam (190 Min, 140 MCQs + 2 CAPs, 6/36-Month FTE & 2027 Dates)',
        url: 'https://www.ranzcp.org/training-exams-and-assessments/exams-assessments/exams/mcq',
      },
      {
        label: 'RANZCP — Modified Essay Questions (MEQ) Exam (150 Min, 150 Marks From March 2027, 18/60-Month FTE & 2027 Dates)',
        url: 'https://www.ranzcp.org/training-exams-and-assessments/exams-assessments/exams/meq',
      },
      {
        label: 'RANZCP — Clinical Competency Portfolio Review (CCPR) Overview',
        url: 'https://www.ranzcp.org/training-exams-and-assessments/exams-assessments/exams/clinical-competency-portfolio-review',
      },
      {
        label: 'RANZCP — 2027 Examination Timetable (MCQ, MEQ, CCPR, PWC & Scholarly Project Dates, PDF)',
        url: 'https://www.ranzcp.org/getcontentasset/1e7146db-87da-4476-9bdc-aa9ad92a2513/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/2027-exam-timetable.pdf?language=en-AU',
      },
      {
        label: 'RANZCP — 2027 Examination & Assessment Fees and Payment Procedures (MCQ, MEQ & CCPR AUD/NZD, PDF)',
        url: 'https://www.ranzcp.org/getcontentasset/8df47e57-9597-4554-b706-34086817953d/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/2027-fees-and-payment-procedures-mcq-meq-ccpr.pdf?language=en-AU',
      },
      {
        label: 'RANZCP — Time, Fees and Costs & Indigenous Trainee Support',
        url: 'https://www.ranzcp.org/become-a-psychiatrist/psychiatry-training/time,-fees-and-costs',
      },
      {
        label: 'RANZCP — Exam Results & Outcome Procedures',
        url: 'https://www.ranzcp.org/training-exams-and-assessments/exams-assessments/results',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'ebn-neurology-europe',
    slug: 'ebn-neurology-europe',
    shortName: 'UEMS-EBN',
    fullName:
      'European Board Examination in Neurology (UEMS Section of Neurology / EAN — FEBN)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'UEMS Section of Neurology (EBN) and European Academy of Neurology (EAN)',
    frequency:
      'Once annually online (held since 2009): the 19th European Board Examination in Neurology takes place online with the Oral examination on 21 & 22 May 2027 (Friday/Saturday) and the Written examination on 28 May 2027 (Friday). Earlybird registration closes 24 January 2027 and regular registration closes before 7 March 2027',
    mode: 'online',
    duration:
      'Two-stage online examination in English (native-language dictionary permitted; English-language skills are not explicitly assessed): Written examination (4 hours total on candidate’s laptop) comprising 1 hour closed-book (40 MCQs drawn from listed neurology review papers matching ETRN Chapter 8A) plus 3 hours open-book (two 1.5-hour blocks of 30 MCQs each, approx. 100 MCQs total, using printed textbooks/reference printouts); Oral examination featuring a short essay presentation on public health or ethics, a Critical Appraisal of a Topic (CAT) presentation, and a clinical case presentation for oral discussion',
    totalMarks:
      'Competency-based examination founded on UEMS/CanMEDS roles (Medical Expert, Communicator, Scholar, Health Advocate, and Professional). The written component (closed-book plus open-book MCQs, with 60% of the written exam open-book) accounts for 70% of the final mark, combined with the three oral components (essay, CAT, and clinical case, 10% each) into an overall grade. Successful candidates receive the title Fellow of the European Board of Neurology (FEBN), which is distinct from Fellow of the EAN and currently carries no legal consequences',
    eligibility:
      'Open to candidates who have completed, or are close to completing, their specialist training in Neurology based on the European Training Requirements for Neurology (ETRN). While grounded in European principles, non-European neurology candidates are explicitly welcome and may discuss clinical experiences from their home countries during the oral examination. The required pre-submitted essay and Critical Appraisal of a Topic (CAT) (due before 14 March 2027, each accompanied by an originality declaration) must be original work and are screened for plagiarism; the clinical case presentation is delivered live from the candidate’s own practice without advance submission.',
    websiteUrl:
      'https://www.uems-neuroboard.org/web/index.php/european-board-examination',
    costUsd:
      'Published 2027 EUR admission fees (bank transfer free of charge to beneficiary UEMS/S. Neurology): EUR 600 earlybird fee (until 24 January 2027) or EUR 700 regular fee (before 7 March 2027). Examination fees are non-refundable upon cancellation, though cancellations made before 15 April qualify for a substantially reduced charge on a subsequent 2028 application; irregularities requiring administrative action may incur a EUR 100 handling fee. Candidates also receive EAN congress registration discounts (20% for EAN members; 10% for other exam participants)',
    descriptionEn:
      'UEMS-EBN is the annual online European Board Examination in Neurology run jointly by the UEMS Section of Neurology and EAN. First held in 2009 and grounded in the European Training Requirements for Neurology (ETRN) and UEMS/CanMEDS competencies (Medical Expert, Communicator, Health Advocate, Scholar, and Professional), the 19th edition takes place online with the Oral examination on 21 & 22 May 2027 and the Written examination on 28 May 2027. Candidates who have completed or are nearing completion of neurology training — including non-European candidates — sit the exam in English (native-language dictionaries are permitted, and English proficiency is not explicitly graded; the pre-submitted essay and CAT are checked for plagiarism). The 4-hour Written examination (70% of the final mark) combines a 1-hour closed-book block of 40 MCQs (drawn from published review papers aligned to ETRN Chapter 8A) with two 1.5-hour open-book blocks of 30 MCQs each (60% of the written exam allows printed textbooks and paper references). The Oral examination assesses a short public-health or ethics essay presentation, a Critical Appraisal of a Topic (CAT) presentation, and a clinical case discussion, combining all four components into one overall grade. Published 2027 fees are EUR 600 earlybird (until 24 January 2027) or EUR 700 regular (before 7 March 2027), non-refundable on cancellation (cancellations before 15 April enable a reduced-charge 2028 re-application; EUR 100 handling fee for irregularities), plus 10%–20% EAN congress discounts. Passers earn the title Fellow of the European Board of Neurology (FEBN), which UEMS-EBN explicitly notes is distinct from Fellow of the EAN and currently has no legal consequences. This summary provides general educational guidance, not European specialist medical licensure or immigration advice — confirm active syllabi and national recognition directly on uems-neuroboard.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UEMS Section of Neurology — 19th European Board Examination 2027 (Dates, Online Format, Written 70%, EUR 600/700 Fees & FEBN Status)',
        url: 'https://www.uems-neuroboard.org/web/index.php/european-board-examination',
      },
      {
        label: 'UEMS Section of Neurology — European Training Requirements for Neurology (Vers. 2021)',
        url: 'https://www.uems-neuroboard.org/web/index.php/european-training-requirements',
      },
      {
        label: 'UEMS Section of Neurology — Fellows & Diplomas Archive',
        url: 'https://www.uems-neuroboard.org/web/index.php/european-board-examination/fellows-diplomas',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'upsc-ese-india',
    slug: 'upsc-ese-india',
    shortName: 'UPSC ESE',
    fullName:
      'UPSC Engineering Services Examination (ESE — Preliminary, Main & Personality Test)',
    region: 'india',
    domain: 'engineering',
    conductingBody: 'Union Public Service Commission (UPSC)',
    frequency:
      'Once annually under Gazette of India notification: published Engineering Services Examination 2027 (Examination Notice No. 02/2027-ENGG, notified 16 September 2026; applications closed 6 October 2026 at 06:00 PM) holds Stage-I Preliminary (one day) on 31 January 2027 and Stage-II Main on 18 June 2027',
    mode: 'offline',
    duration:
      'Three-stage examination across four disciplines (Category I Civil, Category II Mechanical, Category III Electrical, and Category IV Electronics & Telecommunication Engineering): Stage-I Preliminary (two objective MCQ papers on one day: Paper-I General Studies & Engineering Aptitude 2 hours / 200 marks + Paper-II discipline-specific 3 hours / 300 marks; 1/3 negative marking); Stage-II Main (two 3-hour conventional discipline-specific papers × 300 marks = 600 marks); Stage-III Personality Test/Interview (200 marks)',
    totalMarks:
      '1,300 marks combined for final order of merit: Stage-I Preliminary 500 marks (counted in final merit; approx. 6–7× vacancies advance to Main), Stage-II Main 600 marks (approx. 2× vacancies summoned for Interview), and Stage-III Personality Test/Interview 200 marks (no minimum qualifying marks in Stage-III); final tie-breaking uses discipline papers + interview marks, then discipline papers alone, then age',
    eligibility:
      'Age limit 21–30 years as of 1 January 2027 (born 2 January 1997 to 1 January 2006; upper limit relaxable up to 35 years for eligible permanent Government servants in specified departments, plus statutory category relaxations per Gazette rules). Minimum educational qualification: an Engineering degree from an Indian university established by Central/State Act or UGC-deemed university, or recognised foreign engineering degree/diploma, or Sections A and B of Institution of Engineers (India), or Graduate Membership of the Institution of Electronics and Telecommunication Engineers (India), or Associate Membership Parts II & III / Sections A & B of the Aeronautical Society of India, or Graduate Membership of the Institution of Electronics and Radio Engineers, London post-November 1959 (with M.Sc. alternative specified for select Electronics posts). Note-1 statutory cutoff: degrees/certificates from the Institution of Electronics and Telecommunication Engineers (India) and the Aeronautical Society of India obtained via admission post-31 May 2013 are not admissible for ESE 2027 (per Delhi High Court WP(C) 3239/2013 and Ministry of Education letter dated 6 June 2023), while post-31 May 2013 Institution of Engineers (India) admissions remain subject to Government decision under Delhi High Court W.P. No. 3790/2013. Applications are filed online at upsconline.nic.in via Universal Registration Number (URN), Common Application Form (CAF), and Examination Specific Module (no withdrawal permitted after submission).',
    websiteUrl:
      'https://www.upsc.gov.in/active-examinations/engineering-services-preliminary-examination-2027/',
    costUsd:
      'INR 200 (payable via net banking, Visa/Master/RuPay credit or debit card, or UPI); fee is non-refundable and cannot be held in reserve for any other examination or selection. Female candidates and SC, ST, and PwBD candidates are fully exempted from paying the examination fee',
    descriptionEn:
      'UPSC ESE is India’s annual three-stage Engineering Services Examination conducted by the Union Public Service Commission for Group A/B posts. Operated by the Union Public Service Commission — a constitutional body under Article 315 of the Constitution of India — ESE recruits across four engineering categories (Category I Civil, Category II Mechanical, Category III Electrical, and Category IV Electronics & Telecommunication Engineering) into participating central engineering services such as Central Engineering Service, Central Water Engineering Service, Indian Railway Management Service (Engineering/Stores), Central Power Engineering Service, Survey of India, and Indian Skill Development Service. Under Examination Notice No. 02/2027-ENGG (notified 16 September 2026; applications closed 6 October 2026 via upsconline.nic.in using Universal Registration Number [URN] and Common Application Form [CAF], with no post-submission withdrawal), ESE 2027 holds Stage-I Preliminary on 31 January 2027 and Stage-II Main on 18 June 2027. Stage-I comprises two objective multiple-choice papers totaling 500 marks — Paper-I General Studies and Engineering Aptitude (2 hours, 200 marks) and Paper-II discipline-specific (3 hours, 300 marks) with one-third negative marking — whose scores count toward the final rank (roughly 6–7× vacancies advance to Main). Stage-II comprises two 3-hour conventional discipline papers totaling 600 marks (roughly 2× vacancies summoned to Stage-III), followed by a 200-mark Stage-III Personality Test/Interview (1,300 marks total). Applicants must be aged 21–30 on 1 January 2027 (with specified government-servant and statutory relaxations) and hold a recognised engineering degree or equivalent qualification (final-year candidates upload passing proof within 10 days after Stage-II results). The examination fee is INR 200 (non-refundable; female, SC, ST, and PwBD candidates are exempt). This summary provides general educational guidance, not Indian civil-service or legal advice — confirm active Gazette notifications, physical standards, and centre notices directly on upsc.gov.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UPSC — Engineering Services (Preliminary) Examination, 2027 Portal (Notice 02/2027-ENGG & Key Dates)',
        url: 'https://www.upsc.gov.in/active-examinations/engineering-services-preliminary-examination-2027/',
      },
      {
        label: 'UPSC — Engineering Services Examination, 2027 Official Notification (Notice No. 02/2027-ENGG: Plan, Marks, Age, Qualifications & INR 200 Fee, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/09/Notif-ESEP-2027-Engl-160926.pdf',
      },
      {
        label: 'UPSC — Active Examinations Portal',
        url: 'https://www.upsc.gov.in/active-examinations/',
      },
    ],
    lastVerified: '2026-12-16',
  },
];
