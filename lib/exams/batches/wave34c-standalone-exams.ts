import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 34C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 285 -> 291 exams):
 *   1. icaew-aca-uk           — ICAEW ACA Chartered Accountancy Examinations [UK & Ireland]
 *   2. vtne-usa-canada        — Veterinary Technician National Examination (VTNE) [USA & Canada]
 *   3. ccaa-anesthesia-canada — CSRT National Anesthesia Assistance Examination (CCAA) [Canada]
 *   4. fracs-racs-anz         — Royal Australasian College of Surgeons Fellowship Examination (FEX / FRACS) [Australia & New Zealand]
 *   5. edrm-hermes-europe     — ERS HERMES Examinations in Adult and Paediatric Respiratory Medicine [Europe]
 *   6. iai-acet-india         — Institute of Actuaries of India Actuarial Common Entrance Test (ACET) & Actuarial Examinations [India]
 *
 * Every fact, statutory citation, fee, timetable, attempt/time limit, eligibility rule, and URL
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * soft404=false, exactMatch=true) official Tier-1 regulator HTML & PDF sources on 2026-12-16.
 */
export const WAVE34C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'icaew-aca-uk',
    slug: 'icaew-aca-uk',
    shortName: 'ICAEW ACA',
    fullName:
      'ICAEW ACA Chartered Accountancy Examinations (Certificate, Professional & Advanced Levels)',
    region: 'uk-ireland',
    domain: 'management',
    conductingBody:
      'Institute of Chartered Accountants in England and Wales (ICAEW)',
    frequency:
      'Certificate Level exams can be sat at any time throughout the year; Professional Level runs four sessions per year in March, June, September, and December (2027 dates: 8–10 Mar, 7–9 Jun, 6–8 Sep, 6–8 Dec); Advanced Level runs twice yearly in July and November (2027 dates: 19–21 Jul and 1–3 Nov; dual-running transitional arrangements operate across 2025–2027)',
    mode: 'online',
    duration:
      '14 exams across three levels: six Certificate Level exams (1.5–2 hours each: Accounting Fundamentals; Assurance and Risk Fundamentals; Business Insight and Performance; Business Law; Sustainability and Ethics; Tax Fundamentals); six Professional Level exams (2.5–3 hours each: Fundamental Case Study; Assurance, Risk and Reporting; Business and Digital Strategy; Corporate Financial Strategy; Corporate Reporting, Data and Assurance; Tax Compliance and Planning); two open-book Advanced Level case studies from July 2027 (Technical Case Study and Strategic Case Study, 4 hours each, sharing Advance Information; legacy Corporate Reporting, Strategic Business Management, and Case Study run during the 2025–2027 transition)',
    totalMarks:
      '55% pass mark for each Certificate Level and Professional Level exam; Certificate Level and ICAEW CFAB results release the day after the exam, while Professional and Advanced Level results are usually released five weeks after the exam session (marks feedback showing per-question marks is available for failed exams)',
    eligibility:
      'Open to trainees under an ACA training agreement with an ICAEW Authorised Training Employer (including Level 4 and Level 7 apprenticeships in England) as well as independent students (completing the ACA requires a training agreement with an ICAEW Authorised Training Employer). ICAEW notes that ACA training best suits candidates with A-levels (or international equivalents), Level 4 Professional Accountancy Qualifications (such as BFP or AAT), degrees, or membership/studentship at a listed accounting body (such as ACCA or CIMA). Students holding relevant accounting/business degrees or professional accountancy qualifications may apply for Credit for Prior Learning (CPL) exemptions covering up to 12 exams across Certificate and Professional Levels (CPL is not available for Advanced Level exams). Qualification also requires at least 30 units of Specialised Learning, five professional competency areas, and at least 450 days of professional work experience (typically completed in 3–5 years); the Strategic Case Study can only be attempted in the last 18 months of a training agreement and must be attempted last.',
    websiteUrl:
      'https://www.icaew.com/become-a-chartered-accountant/how-to-become-a-chartered-accountant/discover-aca',
    costUsd:
      'ICAEW published GBP fees (2026 / 2027): Annual student registration GBP 216 + VAT (2026) / GBP 223 + VAT (from 1 Jan 2027; half-year rate for independent students registering 1 Jul–31 Oct); Exam entry per paper — Certificate Level GBP 99 / GBP 103, Professional Level GBP 133 / GBP 143 (Fundamental Case Study GBP 160 in 2027), Advanced Level Corporate Reporting & Strategic Business Management GBP 220 / GBP 230, legacy Case Study GBP 297 (2026), Technical Case Study & Strategic Case Study GBP 350 (2027); Credit for Prior Learning (CPL) fees are GBP 99 / GBP 103 (Certificate) and GBP 133 / GBP 143 (Professional). Tuition varies by provider; employers under a training agreement generally cover student and exam entry fees unless passed on, and Level 7 apprenticeship funding up to GBP 21,000 is available for eligible organisations in England (apprentices may not pay training fees under apprenticeship funding rules)',
    descriptionEn:
      'ICAEW ACA is the Institute of Chartered Accountants in England and Wales’ three-level, 14-exam chartered accountancy qualification. Structured alongside at least 30 units of Specialised Learning, five transferable competency areas, and a minimum of 450 days of professional work experience (which need not include audit work), the ACA typically takes three to five years and requires a training agreement with an ICAEW Authorised Training Employer to complete the qualification (independent students may register and pay their own study and exam fees for earlier stages). Six Certificate Level papers (1.5–2 hours each, 55% pass mark) may be sat at any time during the year with next-day results. Six Professional Level papers (2.5–3 hours each, 55% pass mark) run in March, June, September, and December at exam centres or via remote invigilation (2027 sittings: 8–10 March, 7–9 June, 6–8 September, and 6–8 December; bookings are first come, first-served with no late bookings or post-deadline changes), with results usually issued after five weeks. Two 4-hour open-book Advanced Level exams (Technical Case Study and Strategic Case Study from July 2027, sharing Advance Information and running alongside transitional 2025–2027 legacy papers) are held in July and November (2027 dates: 19–21 July and 1–3 November); the Strategic Case Study can only be attempted in the final 18 months of a training agreement and must be taken last. Candidates with eligible degrees or professional accounting qualifications may claim Credit for Prior Learning (CPL) for up to 12 Certificate and Professional Level exams (not available at Advanced Level). Published ICAEW fees rise from GBP 216 + VAT (2026) to GBP 223 + VAT (2027) for annual student registration and from GBP 99–297 (2026) to GBP 103–350 (2027) per exam entry. This summary provides general educational guidance, not UK accountancy registration, tax, or immigration advice — confirm transitional arrangements, active booking windows, and fee schedules directly on icaew.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ICAEW — Discover the ACA (Overview, Entry, 2026 Fees & Duration)',
        url: 'https://www.icaew.com/become-a-chartered-accountant/how-to-become-a-chartered-accountant/discover-aca',
      },
      {
        label: 'ICAEW — Business, Finance and Accountancy Exams (All 14 Papers, Pass Marks, Durations & Delivery)',
        url: 'https://www.icaew.com/become-a-chartered-accountant/how-to-become-a-chartered-accountant/discover-aca/business-finance-accountancy-exams',
      },
      {
        label: 'ICAEW — How ACA Training Works (30 Units Specialised Learning, 450 Days Experience & Level 7 Apprenticeship)',
        url: 'https://www.icaew.com/train-a-chartered-accountant/train-the-aca/how-aca-training-works',
      },
      {
        label: 'ICAEW — Dates and Deadlines (2025–2027 Dual Running, 2026 & 2027 Professional & Advanced Timetables)',
        url: 'https://www.icaew.com/students/exams/dates-and-deadlines',
      },
      {
        label: 'ICAEW — ACA Fees (2026 & 2027 Student Registration, Per-Paper Exam Entry & CPL Tariffs)',
        url: 'https://www.icaew.com/students/exams/book-an-exam/exam-applications/aca-fees',
      },
      {
        label: 'ICAEW — Employers ACA Fees (Current & 2027 Full Paper Table & England Apprenticeship Rules)',
        url: 'https://www.icaew.com/train-a-chartered-accountant/train-the-aca/fees',
      },
      {
        label: 'ICAEW — Exam Results (Next-Day Certificate, 5-Week Professional/Advanced & Marks Feedback)',
        url: 'https://www.icaew.com/students/exams/exam-results',
      },
      {
        label: 'ICAEW — Credit for Prior Learning (Academic & Professional Exemptions)',
        url: 'https://www.icaew.com/students/exams/credit-for-prior-learning',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'vtne-usa-canada',
    slug: 'vtne-usa-canada',
    shortName: 'VTNE',
    fullName: 'Veterinary Technician National Examination (VTNE)',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'medicine',
    conductingBody:
      'American Association of Veterinary State Boards (AAVSB) and PSI',
    frequency:
      'Four administration windows annually (open application; select from the next two windows after up to 2 weeks of eligibility review): Feb 15–Apr 15 (completed-application cutoff Mar 15), May 15–Jul 15 (cutoff Jun 15), Aug 15–Oct 15 (cutoff Sep 15), and Nov 15–Jan 15 (cutoff Dec 15)',
    mode: 'online',
    duration:
      '3 hours (180 minutes) of active testing after a brief computer tutorial, comprising 170 four-option single-best-answer MCQs (150 scored operational questions plus 20 unscored embedded pilot questions) across 10 veterinary technology practice domains; delivered via PSI at authorized test centers or live remote proctoring (offered in English, with French available on request for candidates residing in Canada)',
    totalMarks:
      'Scaled scores from 200 to 800 based on the 150 operational questions (no penalty for guessing), with a passing scaled score of 425 accepted across all jurisdictions. Candidates view pass/fail status immediately, receive their candidate score report in the MyAAVSB Portal within 3 business days (no longer sent by email), and official scores reach the designated licensing jurisdiction within 72 hours (manual rescore requestable within 48 hours for USD 50, taking up to 4 weeks)',
    eligibility:
      'AAVSB determines exam eligibility according to the requirements of the U.S. state or Canadian provincial regulatory agency selected by the candidate across three pathways: (1) AVMA-CVTEA or CVMA Accredited Program Graduate (accepted in all jurisdictions; pre-1 Jan 2025 graduates submit official school transcripts directly to AAVSB, post-1 Jan 2025 graduates are verified via program director roster upload, and some programs allow final-semester testing), (2) On-the-Job Trained (OJT — valid only in Montana, Wisconsin, Alaska, and Utah, limiting license transferability), and (3) Alternate Pathway (including OAVT- and ATSAQ-accredited programs and non-accredited graduates where permitted by the jurisdiction). AAVSB lists 51 regulated jurisdictions (42 U.S. states, 6 Canadian provinces — Alberta, Manitoba, New Brunswick, Nova Scotia, Ontario [requiring Association membership], and Saskatchewan — plus DC, Puerto Rico [VTNE optional], and U.S. Virgin Islands) and 12 non-regulated jurisdictions using the VTNE for voluntary credentialing (8 U.S. states plus British Columbia, Newfoundland and Labrador, Prince Edward Island, and Quebec). Retake rules: minimum 31-day wait after a prior attempt, maximum 3 attempts in a calendar year, and a jurisdiction regulatory board approval letter is required after 3 attempts for all Canadian provinces plus Indiana, Tennessee, and Missouri (Missouri does not accept scores beyond 4 attempts). Passing candidates may not retake unless required by their regulatory board.',
    websiteUrl:
      'https://www.aavsb.org/students-exams/veterinary-technician-national-exam/',
    costUsd:
      'VTNE application fee USD 375 (nonrefundable, payable by card or prepaid VTNE voucher); one-time transfer to the next exam window USD 90 administrative fee (nonrefundable, requested at least 48 hours before a scheduled appointment or before window close if unscheduled); manual exam rescore USD 50 (within 48 hours); additional jurisdiction score transfers require a nonrefundable AAVSB VAULT Transfer Services fee',
    descriptionEn:
      'VTNE is the American Association of Veterinary State Boards’ national computer-based licensure examination for veterinary technicians. Owned by AAVSB and administered with PSI across four annual windows (Feb 15–Apr 15, May 15–Jul 15, Aug 15–Oct 15, and Nov 15–Jan 15, with completed-application cutoffs on the 15th of the second month), the VTNE evaluates entry-level veterinary technology competency for regulatory boards across the United States and Canada. The 3-hour (180-minute) computer-based exam contains 150 scored operational questions and 20 unscored pilot questions across 10 domains: Animal Care and Nursing (20%), Pharmacy and Pharmacology (13%), Surgical Nursing (13%), Anesthesia (13%), Laboratory Procedures (9%), Dentistry (7%), Emergency Medicine/Critical Care (7%), Pain Management/Analgesia (7%), Diagnostic Imaging (6%), and Communication & Veterinary Professional Support Services (5%). Candidates test in English (or French upon request if residing in Canada) at PSI test centers or via live remote proctoring, with no guessing penalty and a passing scaled score of 425 on the 200–800 scale. Pass/fail status appears immediately, candidate reports post to MyAAVSB within 3 business days, and official scores reach the chosen jurisdiction within 72 hours (extra jurisdictions use AAVSB VAULT). The nonrefundable application fee is USD 375 (one-time next-window transfer USD 90 up to 48 hours prior; manual rescore USD 50 within 48 hours). AAVSB lists 51 regulated jurisdictions (42 U.S. states, 6 Canadian provinces — Alberta, Manitoba, New Brunswick, Nova Scotia, Ontario, and Saskatchewan — DC, Puerto Rico [optional], and U.S. Virgin Islands) plus 12 voluntary non-regulated jurisdictions; retakes require a 31-day wait (maximum 3 per calendar year), and Canadian provinces plus Indiana, Tennessee, and Missouri require board approval beyond 3 attempts. AAVSB administers the exam but does not issue licenses; this summary provides general educational guidance, not U.S. or Canadian veterinary credentialing or immigration advice — verify jurisdictional rules directly on aavsb.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'AAVSB — Veterinary Technician National Exam (VTNE) Overview & MyAAVSB Portal Notice',
        url: 'https://www.aavsb.org/students-exams/veterinary-technician-national-exam/',
      },
      {
        label: 'AAVSB — Review Your VTNE Pathway (AVMA-CVTEA/CVMA Accredited, OJT & Alternate Routes)',
        url: 'https://www.aavsb.org/students-exams/veterinary-technician-national-exam/review-your-vtne-pathway/',
      },
      {
        label: 'AAVSB — Applying to Take the VTNE (USD 375 Fee, USD 90 Window Transfer & ID Rules)',
        url: 'https://www.aavsb.org/students-exams/veterinary-technician-national-exam/applying-to-take-the-vtne/',
      },
      {
        label: 'AAVSB — Getting Your License (Jurisdictional Board Role & Credentialing Steps)',
        url: 'https://www.aavsb.org/licensure/getting-your-license/',
      },
      {
        label: 'AAVSB — VTNE Candidate Information Handbook (Nov 2026: 4 Windows, 10 Domains, 200–800/425 Scale & Retake Limits, PDF)',
        url: 'https://www.aavsb.org/wp-content/uploads/2026/11/VTNE-Candidate-Info-Handbook-November-2026.pdf',
      },
      {
        label: 'AAVSB — 2026 Regulated & Non-Regulated Veterinary Technician Jurisdictions Reference List (Aug 2026, PDF)',
        url: 'https://www.aavsb.org/wp-content/uploads/2026/08/2026-Reg-Non-Reg-Jurisdictions.pdf',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'ccaa-anesthesia-canada',
    slug: 'ccaa-anesthesia-canada',
    shortName: 'CSRT CCAA',
    fullName: 'CSRT National Anesthesia Assistance Examination (CCAA)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Society of Respiratory Therapists (CSRT)',
    frequency:
      'Two scheduled examination sessions per year: published 2027 dates are 27 January 2027 (application deadline 10 January 2027; withdrawal deadline 15 January 2027) and 21 July 2027',
    mode: 'online',
    duration:
      'Maximum 2 hours 30 minutes (two and a half hours); approximately 115 four-option single-best-answer (Type "A") multiple-choice questions (standalone and case-study items, including unscored pilot questions) mapped to the National Competency Framework for Anesthesia Assistance (80–85% Clinical Competency Areas; 15–20% Professional and Organizational Competencies), delivered via Prometric using live virtual proctoring (ProProctor on a PC or laptop; tablets prohibited) or an approved Prometric testing centre',
    totalMarks:
      'Scaled scores set against a psychometrically validated passing standard reviewed by an independent CCAA committee and approved by the CSRT Board of Directors; results are emailed normally within 90 days of the exam date (never given by phone; unsuccessful candidates receive a competency-subdomain breakdown). Passing the exam alone does not confer the CCAA designation — candidates must separately apply and qualify for CSRT CCAA certification',
    eligibility:
      'Graduates of a CSRT-accredited postgraduate Anesthesia Assistance education program (typically 1–3 years full- or part-time for registered respiratory therapists or eligible registered nurses with demonstrated critical care or operating room experience) are automatically eligible provided their first attempt occurs within 18 months of the graduation date on their diploma/certificate. Accredited graduates who miss the 18-month first-attempt window must first complete, at their own expense, a CSRT Continuing Professional Development (CPD) audit confirming at least 25 AA-relevant CPD credits over the 12 months preceding registration. All attempts and successful completion must occur within 3 years of graduation from a CSRT-accredited program, with a maximum of 3 attempts; non-accredited graduates may contact CSRT to enquire about eligibility. To maintain the CCAA credential after qualification, holders must remain CSRT members in good standing, maintain respiratory therapy or nursing registration, earn 25 practice-relevant CPD credits annually, and participate in the annual CPD audit.',
    websiteUrl: 'https://www.csrt.com/national-ccaa-exam/',
    costUsd:
      'CAD 610.50 + tax for the January 27, 2027 National AA Exam (paid online in Canadian funds by credit card only); ineligibility refunds and cancellations/changes (permitted up to 5 business days before the exam; published withdrawal deadline 15 January 2027 for the January 2027 sitting) incur a non-refundable administrative fee; formal appeals carry a CAD 500 + tax fee (refunded if upheld)',
    descriptionEn:
      'CSRT CCAA (National Anesthesia Assistance Examination) is Canada’s national exam toward the Certified Clinical Anesthesia Assistant credential. Administered twice annually by the Canadian Society of Respiratory Therapists (CSRT) through Prometric (published 2027 sittings: 27 January 2027 with application closing 10 January and withdrawal closing 15 January, followed by 21 July 2027), the examination serves as the national entry-to-practice competency assessment for anesthesia assistants working under anesthesiologist supervision across Canadian anesthesia care teams. Candidates choose either Prometric ProProctor remote live virtual proctoring (PC or laptop only; tablets are not permitted) or an approved onsite Prometric testing centre. The 2.5-hour exam presents approximately 115 four-option single-best-answer multiple-choice items (including unscored pilot questions) spanning adult, pediatric, and neonatal care using generic drug names and equipment operating principles — weighted 80–85% to Clinical Competency Areas and 15–20% to Professional and Organizational Competencies. Graduates of CSRT-accredited postgraduate anesthesia assistance programs (typically registered respiratory therapists or eligible registered nurses with critical care or operating room experience) must make their first attempt within 18 months of graduation (otherwise completing a self-funded 25-credit CPD audit covering the prior 12 months) and pass within 3 years and 3 attempts of graduation. The January 2027 exam fee is CAD 610.50 + tax (credit card only), scaled scores email within 90 days (with subdomain feedback for unsuccessful writers), and formal appeals (within 5 business days of the exam for exceptional circumstances or catastrophic technical issues, or 5 days of awareness for procedural grounds) cost CAD 500 + tax (refunded if successful). Passing the exam does not automatically confer CCAA status; credential holders must apply separately and complete 25 annual CPD credits. This summary provides general educational guidance, not Canadian healthcare registration or immigration advice — confirm active deadlines, accreditation statuses, and exam manuals directly on csrt.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CSRT — National CCAA Exam (2027 Dates, CAD 610.50 + Tax Fee, 18-Month & 3-Year/3-Attempt Rules)',
        url: 'https://www.csrt.com/national-ccaa-exam/',
      },
      {
        label: 'CSRT — About Certified Clinical Anesthesia Assistants (CCAA Credential, Accredited Programs & 25 Annual CPD Credits)',
        url: 'https://www.csrt.com/about-certified-clinical-anesthesia-assistants/',
      },
      {
        label: 'CSRT — Anesthesia Assistance Examination Candidate Manual (May 2025: 115 MCQs, 2.5 Hours, Prometric, Scaled Scoring, Appeals & Blueprint, PDF)',
        url: 'https://www.csrt.com/wp-content/uploads/AA-exam-manual-May-2025-1.pdf',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'fracs-racs-anz',
    slug: 'fracs-racs-anz',
    shortName: 'RACS FEX',
    fullName:
      'Royal Australasian College of Surgeons Fellowship Examination (FEX / FRACS)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Royal Australasian College of Surgeons (RACS)',
    frequency:
      'Two scheduled Fellowship Examination sittings in 2027: March/May 2027 (registrations 7–21 Jan 2027; Written 11 Mar 2027; Clinical/Viva 15–17 May 2027 in Christchurch for General & Orthopaedic Surgery only, and 21–24 May 2027 in Melbourne for all specialties) and August/October 2027 (registrations 26 May–9 Jun 2027; Written 19 Aug 2027; Clinical/Viva 22–25 Oct 2027 in Adelaide). Earlier-stage GSSE runs three times in 2027 (10–11 Feb, 9–10 Jun, 6–7 Oct)',
    mode: 'both',
    duration:
      'Seven summative segments per specialty (most divided into two written papers on one day with a break between them, plus five in-person clinical/viva segments). Written sessions run 130 minutes (General Surgery, Neurosurgery Paper 1, Orthopaedic Surgery Paper 1, Otolaryngology Head and Neck Surgery, Paediatric Surgery, Urology, Vascular Surgery) or 150 minutes (Cardiothoracic Surgery, Neurosurgery Paper 2, Orthopaedic Surgery Paper 2, Plastic and Reconstructive Surgery) at Cliftons Training Centres in Adelaide, Brisbane, Melbourne, Perth, Sydney, Auckland, and Wellington — electronic-only in seven specialties and candidate choice of electronic or paper delivery in General Surgery and Plastic and Reconstructive Surgery',
    totalMarks:
      'Assessed by the Court of Examiners against agreed marking guidelines and a predetermined standard equivalent to a consultant surgeon in their first year of independent practice; a written hurdle applies before progressing to the Clinical/Viva component. Results upload to eHub (with SMS alert) on the Monday of the Clinical/Viva weekend in Australia and New Zealand; unsuccessful candidates receive a Senior Examiner feedback report identifying unsatisfactory segments (copied to supervisors and the specialty board). Passing does not confer automatic admission to Fellowship — trainees and SIMGs must formally apply for Fellowship admission',
    eligibility:
      'Candidates must be an accredited RACS Surgical Education and Training (SET) trainee or a Specialist International Medical Graduate (SIMG) whose Specialist Assessment requires completing the Fellowship Examination, and must have satisfied the specialty-specific training or assessment requirements approved by the relevant specialty training board. Specialty boards reconfirm eligibility on every application (approx. 3 weeks after registrations close). Earlier in the RACS surgical pathway, passing the Generic Surgical Science Examination (GSSE — anatomy, pathology, physiology) is a mandatory eligibility requirement for selection across specialty boards, alongside Specialty Specific Examinations (SSE) set by each surgical specialty.',
    websiteUrl:
      'https://www.surgeons.org/Examinations/Fellowship-Examination',
    costUsd:
      '2027 Fellowship Examination full fee: AUD 10,778.95 (Australia, excl. GST), NZD 13,261.25 (New Zealand resident, incl. GST), or NZD 11,541.15 (New Zealand non-resident, incl. GST). Component breakdown (for candidates holding a one-time written exemption registering for Clinical/Viva only): Written Component AUD 5,389.48 / NZD 6,630.63 / NZD 5,770.58; Clinical/Viva Component AUD 5,389.48 / NZD 6,630.63 / NZD 5,770.58',
    descriptionEn:
      'RACS FEX is the Royal Australasian College of Surgeons’ final summative surgical examination across Australia and Aotearoa New Zealand. Administered twice annually by the Royal Australasian College of Surgeons (RACS) toward the end of Surgical Education and Training (SET) or as a requirement of Specialist International Medical Graduate (SIMG) assessment, the examination benchmarks competency to a consultant surgeon in their first year of independent practice. Each specialty examines seven curriculum-blueprinted segments — typically two same-day written papers followed by five centralised in-person clinical/viva segments — with a mandatory written hurdle governing progression to Clinical/Viva. Written papers are held simultaneously across Australia (Adelaide, Brisbane, Melbourne, Perth, Sydney) and New Zealand (Auckland, Wellington) at Cliftons Training Centres in 130-minute or 150-minute sessions (electronic-only for seven specialties; candidate choice of electronic or paper for General Surgery and Plastic and Reconstructive Surgery). For 2027, Sitting 1 runs Written on 11 March (registrations 7–21 January) with Clinical/Viva in Christchurch (15–17 May, General and Orthopaedic Surgery only) and Melbourne (21–24 May, all specialties), while Sitting 2 runs Written on 19 August (registrations 26 May–9 June) with Clinical/Viva in Adelaide (22–25 October). Full 2027 fees are AUD 10,778.95 (excl. GST, Australia), NZD 13,261.25 (incl. GST, NZ resident), or NZD 11,541.15 (incl. GST, NZ non-resident), split equally between Written and Clinical/Viva for candidates holding a one-time written exemption. Results post to eHub via SMS on the Monday of the Clinical/Viva weekend, with Senior Examiner segment feedback for unsuccessful candidates; earlier RACS pathway assessments include the GSSE (three 2027 sittings) and Specialty Specific Examinations (SSE). Passing the Fellowship Examination does not automatically confer Fellowship admission. This summary provides general educational guidance, not Australian/New Zealand specialist medical registration or immigration advice — confirm specialty board regulations, dates, and fees directly on surgeons.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RACS — Examinations Overview (GSSE, Specialty Specific Examinations & Fellowship Examination)',
        url: 'https://www.surgeons.org/Examinations',
      },
      {
        label: 'RACS — Fellowship Examination (2027 March/May & August/October Dates, 7 Segments & Written Hurdle)',
        url: 'https://www.surgeons.org/Examinations/Fellowship-Examination',
      },
      {
        label: 'RACS — Writtens on the Day (Electronic vs Paper Specialties, 130/150-Min Timing & Cliftons ANZ Venues)',
        url: 'https://www.surgeons.org/Examinations/Fellowship-Examination/sitting-the-fellowship-examination/writtens-on-the-day',
      },
      {
        label: 'RACS — Fellowship Examination Eligibility (SET Trainees, SIMG Assessment & 3-Week Board Confirmation)',
        url: 'https://www.surgeons.org/Examinations/Fellowship-Examination/fellowship-examination-application-information/eligibility',
      },
      {
        label: 'RACS — 2027 Fellowship Examination Fees (AUD & NZD Full & Component Fee Tables)',
        url: 'https://www.surgeons.org/Examinations/Fellowship-Examination/fellowship-examination-application-information/Fellowship-examination-fees',
      },
      {
        label: 'RACS — Fellowship Examination Results (eHub SMS Release, Senior Examiner Feedback & Fellowship Application)',
        url: 'https://www.surgeons.org/Examinations/Fellowship-Examination/results',
      },
      {
        label: 'RACS — Generic Surgical Science Examination (GSSE 2027 Dates, Venues & Mandatory Selection Requirement)',
        url: 'https://www.surgeons.org/Examinations/generic-surgical-sciences-examination-gsse',
      },
      {
        label: 'RACS — Specialty Specific Examinations (SSE Specialty List)',
        url: 'https://www.surgeons.org/Examinations/Specialty-Specific-Examinations',
      },
      {
        label: 'RACS — Examination Policies and Forms Index',
        url: 'https://www.surgeons.org/Examinations/examination-policies-and-forms',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'edrm-hermes-europe',
    slug: 'edrm-hermes-europe',
    shortName: 'ERS HERMES',
    fullName:
      'ERS HERMES Examinations in Adult and Paediatric Respiratory Medicine (European Diploma)',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'European Respiratory Society (ERS)',
    frequency:
      'Once annually online: the 2027 Adult and Paediatric Respiratory Medicine HERMES examinations take place on 2 October 2027, with registration opening in March 2027 (the 2026 examination ran on 19 September 2026; early-bird registration typically runs from March to early June)',
    mode: 'online',
    duration:
      '3 hours without breaks (staggered 10-minute start slots normally beginning around 09:30 CET, preceded by a 10–15 minute proctor registration check), comprising 90 clinical-case multiple-choice questions divided into Type-A (five options, one correct) and K-prime (four options, 0–4 correct answers) items; taken remotely from home or office (no allocated test centres) on the CYIM exam platform with live human invigilation via ProctorU (English, with full Spanish and French translations available)',
    totalMarks:
      '1 point per correctly answered question (0.5 points for 3 of 4 correct decisions on a K-prime item), no negative marking (unanswered questions count as incorrect). Passing scores are set following an independent 3-round statistical and key-validation analysis by The Institute of Medical Education (IML), University of Bern, Switzerland, with the ERS Examination Committee. Results upload to myERS (with email notification, subscore result letter, attendance and CME certificates, and a free PDF European Diploma for passing European Diploma candidates) approximately 6–8 weeks post-exam; appeals are accepted within 10 working days of result release',
    eligibility:
      'Three categories via a myERS account (supporting documents submitted in English in PDF/JPG/DOC/DOCX up to 2 MB): (1) European Diploma — qualified medical practitioners currently practicing as respiratory medicine specialists holding a nationally accredited certificate from a Medical Council or Ministry of Health, OR Final-Year Trainees (FYTs) completing their national programme within 12 months of the examination date (submitting a supervisor Letter of Endorsement; passing FYTs receive the European Diploma only after submitting their national specialist accreditation certificate or written equivalence); (2) In-Training — qualified doctors working toward respiratory specialist qualification (not in final year); (3) Self-Assessment — open to all medical practitioners. Accredited by the European Board for Accreditation in Pneumology (EBAP) and approved by UEMS and the European Academy of Paediatrics (EAP); both the Swiss Society of Pulmonology (SSP) and Swiss Society of Paediatric Pulmonology (SSPP) have adopted HERMES exams as their mandatory written exit exam for final-year trainees.',
    websiteUrl:
      'https://www.ersnet.org/education-and-professional-development/hermes/',
    costUsd:
      'Published 2026 EUR fee schedule (includes CME credits; active ERS membership required at registration for member tariffs): European Diploma — ERS member EUR 360 standard / EUR 320 early-bird, Non-member EUR 500 standard / EUR 440 early-bird; In-Training & Self-Assessment — ERS member EUR 210 standard / EUR 180 early-bird, Non-member EUR 320 standard / EUR 280 early-bird. Written cancellations up to 6 weeks prior receive a full refund minus EUR 50 administration fee (no refund thereafter); hard-copy diploma printing/shipping incurs an additional fee',
    descriptionEn:
      'ERS HERMES is the European Respiratory Society’s annual online knowledge assessment in adult and paediatric respiratory medicine. Established in 2008 on consensus European syllabi published in Breathe, accredited by EBAP, and approved by UEMS and the European Academy of Paediatrics (EAP), the examinations set a common European standard and have been adopted by both the Swiss Society of Pulmonology (SSP) and the Swiss Society of Paediatric Pulmonology (SSPP) as their mandatory written exit exam for final-year respiratory trainees. The 2027 Adult and Paediatric examinations take place on 2 October 2027, with registration opening in March 2027 via myERS. Conducted entirely online from a quiet home or office (no allocated test centres) on the CYIM platform with live human invigilation through ProctorU (with exam preparation and setup details accessed via Moodle and a mandatory pre-exam equipment check completed on ProctorU at least one week beforehand), each 3-hour, break-free sitting presents 90 clinical-case MCQs split between Type-A (five options, one correct) and K-prime (four options, 0–4 correct) formats in English, with full Spanish and French translations also offered. There is no negative marking (1 point per correct item; 0.5 points for 3/4 correct decisions on K-prime), and passing standards are independently evaluated by The Institute of Medical Education (IML), University of Bern, with results posted to myERS in 6–8 weeks (appeals within 10 working days). Published 2026 fees (including CME credits) are EUR 360 standard / EUR 320 early-bird for ERS members (EUR 500 / EUR 440 non-members) in the European Diploma category and EUR 210 / EUR 180 (EUR 320 / EUR 280 non-members) for In-Training and Self-Assessment, with cancellations up to 6 weeks prior refunded minus EUR 50. Final-year trainees who pass obtain the European Diploma only upon submitting nationally accredited specialist certification. This summary provides general educational guidance, not European specialist medical registration or immigration advice — confirm 2027 fees, national society partnerships, and terms directly on ersnet.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ERS — HERMES Examinations Hub (2027 Date 2 Oct, Swiss SSP/SSPP Mandatory Exit Exam, EBAP/UEMS/EAP & Translations)',
        url: 'https://www.ersnet.org/education-and-professional-development/hermes/',
      },
      {
        label: 'ERS — About the HERMES Examinations (Syllabi, Eligibility Categories, 90-Question Structure & CYIM/ProctorU Delivery)',
        url: 'https://www.ersnet.org/education-and-professional-development/hermes/about-the-hermes-examinations/',
      },
      {
        label: 'ERS — HERMES Registration Details (March 2027 Opening, 2026 EUR Member/Non-Member Fees & 6-Week Refund Policy)',
        url: 'https://www.ersnet.org/education-and-professional-development/hermes/hermes-registration-details/',
      },
      {
        label: 'ERS — HERMES Support (Scoring, IML University of Bern Analysis, 6–8 Week Results, 10-Day Appeals & Online FAQs)',
        url: 'https://www.ersnet.org/education-and-professional-development/hermes/hermes-support/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'iai-acet-india',
    slug: 'iai-acet-india',
    shortName: 'IAI ACET',
    fullName:
      'Institute of Actuaries of India Actuarial Common Entrance Test (ACET) & Actuarial Examinations',
    region: 'india',
    domain: 'management',
    conductingBody: 'Institute of Actuaries of India (IAI)',
    frequency:
      'ACET runs on a single day in one slot (published ACET December 2026 schedule: registrations 28 Jul–4 Nov 2026 at 3:00 PM, exam on 5 Dec 2026 from 10:00 AM to 1:00 PM across 16 Indian exam centres, results declared 16 Dec 2026); post-membership IAI Actuarial Examinations run across four progressive stages',
    mode: 'online',
    duration:
      'ACET is a 3-hour, 100-mark online examination containing 70 single-correct multiple-choice questions (45 × 1-mark, 20 × 2-mark, and 5 × 3-mark items) allocated across Mathematics (30 marks), Statistics (30 marks), Data Interpretation (15 marks), English (15 marks), and Logical Reasoning (10 marks). Following IAI student membership, candidates sit four stages of IAI Written and Practical Actuarial Examinations (Core Principles including R and Excel practicals for CS/CM subjects, Core Practices, Specialist Principles, and Specialist Advanced)',
    totalMarks:
      'ACET total 100 marks with a 50% pass mark and no negative marking for incorrect answers; ACET results remain valid for 3 years from the date of result declaration for taking student membership of IAI. For subsequent IAI Actuarial Examinations, there is no limit on reappearing in uncleared subjects; passing/exemption across Core Principles and Core Practices qualifies for Associateship, and completing all four stages (including 2 Specialist Principles and 1 Specialist Advanced paper) leads to Fellowship',
    eligibility:
      'ACET is open with no age limit to candidates who have appeared in or passed 10+2 (or equivalent) as well as Diploma holders, Engineering, Management, Finance, Mathematical Sciences (Maths, Statistics, Econometrics), Chartered Accountant, Cost Accountant, Company Secretary, or any-stream students with strong interest in mathematics and numeracy. After passing ACET (or via IAI’s Non-ACET direct-entry route), candidates apply for IAI student membership within the 3-year ACET validity window to enter the four-stage Actuarial Examinations.',
    websiteUrl: 'https://actuariesindia.org/about-acet',
    costUsd:
      'ACET’s active sitting registration fee is confirmed on the IAI ACET signup portal at actuariesindia.org. Published IAI Annual Membership fees: Student INR 2,000; Associate INR 3,000 + 18% GST (INR 3,540); Fellow/Affiliate INR 9,000 + 18% GST (INR 10,620), payable on or before 1 April each year (wire transfer from outside India adds INR 500 bank/wire charge). Published per-subject IAI Actuarial Examination fees (India & SAARC countries): Core Principles INR 5,000 (CS1, CS2, CM1, CM2) and INR 3,000 (CB1, CB2, CB3); Core Practices INR 8,000 (CP1, CP3) and INR 10,000 (CP2); Specialist Principles INR 6,000 each; Specialist Advanced INR 7,500 each',
    descriptionEn:
      'IAI ACET is the Institute of Actuaries of India’s online entrance test for enrolling as an IAI student member and starting India’s actuarial exams. Established as a statutory body under The Actuaries Act, 2006 (35 of 2006) to regulate the actuarial profession in India, the Institute of Actuaries of India administers ACET as a 3-hour, 100-mark online examination in a single day and single slot across 16 listed Indian centres (Mumbai, Delhi, Kolkata, Bangalore, Gurgaon, Chennai, Pune, Hyderabad, Jaipur, Ahmedabad, Lucknow, Chandigarh, Indore, Kochi, Coimbatore, and Guwahati). ACET contains 70 single-answer multiple-choice questions — 45 one-mark, 20 two-mark, and 5 three-mark questions — spanning Mathematics (30 marks), Statistics (30 marks), Data Interpretation (15 marks), English (15 marks), and Logical Reasoning (10 marks), with no negative marking and a 50% pass mark. Candidates who have appeared in or passed 10+2 or higher qualifications may apply with no age limit, and an ACET pass remains valid for 3 years from the date of result declaration for taking IAI student membership (published ACET December 2026 sitting: exam 5 December 2026, results 16 December 2026). Once enrolled as student members (student annual membership fee INR 2,000), candidates progress through four stages of written and practical IAI Actuarial Examinations (2026 syllabus: Stage 1 Core Principles [CS1, CS2, CS3, CM1, CM2, CB1, CB2, CB3 — with CS and CM incorporating R and Excel practicals], Stage 2 Core Practices [CP1–CP3], Stage 3 Specialist Principles [any 2 compulsory], and Stage 4 Specialist Advanced [1 compulsory]), with no attempt limit on uncleared subjects and India/SAARC subject fees of INR 3,000–10,000 leading to Associateship and Fellowship certification. Confirm active ACET sitting dates, registration fees, Non-ACET exemptions, and IAI regulations directly on actuariesindia.org — this summary provides general educational guidance, not Indian statutory registration or financial advice.',
    collegesAccepting: [],
    sources: [
      {
        label: 'IAI — About ACET (Statutory Authority Under Actuaries Act 2006, Eligibility & 3-Year Result Validity)',
        url: 'https://actuariesindia.org/about-acet',
      },
      {
        label: 'IAI — ACET Exam Structure (3 Hours, 100 Marks, 70 MCQs, 50% Pass Mark & No Negative Marking)',
        url: 'https://actuariesindia.org/acet-exam-structure',
      },
      {
        label: 'IAI — ACET Examination Dates (December 2026 Registration, Exam & Result Schedule)',
        url: 'https://actuariesindia.org/examination-dates-1',
      },
      {
        label: 'IAI — ACET Exam Centers (16 Indian Centres)',
        url: 'https://actuariesindia.org/exam-center-new',
      },
      {
        label: 'IAI — Syllabus for ACET Examination (Maths, Statistics, English, Data Interpretation & Logical Reasoning)',
        url: 'https://actuariesindia.org/syllabus',
      },
      {
        label: 'IAI — Actuarial Exams Overview (Four Stages: Written & Practical Examinations)',
        url: 'https://actuariesindia.org/actuarial-exams',
      },
      {
        label: 'IAI — Actuarial Studies Examination Syllabus 2026 (Core Principles, Core Practices, SP & SA Stages)',
        url: 'https://actuariesindia.org/syllabus-0',
      },
      {
        label: 'IAI — Exam Fees (India & SAARC INR Per-Subject Tariff Table)',
        url: 'https://actuariesindia.org/exam-fees',
      },
      {
        label: 'IAI — Admissions FAQ (Associateship/Fellowship Subjects, No Age Limit & No Reappear Limit)',
        url: 'https://actuariesindia.org/admissions-faq',
      },
      {
        label: 'IAI — Annual Membership Fee Details (Student, Associate & Fellow INR Rates & 1 April Renewal)',
        url: 'https://actuariesindia.org/annual-membership-fee-details',
      },
      {
        label: 'IAI — Regulations & Policies (2011 Register & 2017 Admission/Certificate of Practice Regulations)',
        url: 'https://actuariesindia.org/regulations',
      },
    ],
    lastVerified: '2026-12-16',
  },
];
