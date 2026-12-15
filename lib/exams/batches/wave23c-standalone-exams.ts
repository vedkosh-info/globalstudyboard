import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 23C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 219 -> 225 exams):
 *   1. mrcp-uk                     — MRCP(UK) Diploma Examinations (Part 1, Part 2 Written & PACES) [UK & Ireland]
 *   2. medat-austria               — MedAT (Austrian Medical & Dental University Admission Test) [Europe]
 *   3. aswb-social-work-usa        — ASWB Social Work Licensing Examinations [USA / Canada]
 *   4. rex-pn-canada               — Regulatory Exam – Practical Nurse (REx-PN) [Canada]
 *   5. apc-physiotherapy-australia — Australian Physiotherapy Council (APC) Assessment Pathway (APEP / FLYR) [Australia & New Zealand]
 *   6. spc-forensic-singapore      — Singapore Pharmacy Council (SPC) Forensic & Competency Examinations [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, ministry, and examination board pages on 2026-12-14.
 */
export const WAVE23C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcp-uk',
    slug: 'mrcp-uk',
    shortName: 'MRCP(UK)',
    fullName: 'MRCP(UK) Diploma Examinations (Part 1, Part 2 Written & PACES)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Federation of the Royal Colleges of Physicians of the UK',
    frequency:
      'Three diets per year for each component (2027 Part 1: 20 Jan, 26 May, 29 Sep 2027; 2027 Part 2 Written: 24 Feb, 7 Jul, 24 Nov 2027; UK & International PACES: 2027/01 Jan–Apr and 2027/02 May–Aug windows)',
    mode: 'both',
    duration:
      'Part 1 and Part 2 Written: one day each (two 3-hour papers of 100 best-of-five MCQs each); PACES: half-day clinical exam (125 minutes across 5 clinical stations and 8 patient encounters, including 5-minute station intervals)',
    totalMarks:
      'Part 1 & Part 2 Written: 200 best-of-five MCQs (1 mark per correct answer, no negative marking). PACES: 10 examiners (2 per station across 5 stations / 8 encounters) grading 7 core clinical skills as Satisfactory (2), Borderline (1), or Unsatisfactory (0).',
    eligibility:
      'Part 1 requires a Primary Medical Qualification (PMQ) and at least 12 months of postgraduate medical employment (UK GMC registered doctors provide their GMC number; others email PMQ proof after applying). Part 2 Written and PACES require a prior pass in MRCP(UK) Part 1 (two years of hospital clinical experience is advised before PACES). The former 7-year completion limit has been removed and replaced by a maximum of six attempts per examination part.',
    websiteUrl: 'https://www.thefederation.uk/examinations/part-1',
    costUsd:
      '2027 fees: Part 1 £520 (UK) / £696 (International); Part 2 Written £520 (UK) / £696 (International); PACES £742 (UK) / £1,358 (most International centres; HK$16,300 in Hong Kong).',
    descriptionEn:
      'MRCP(UK) is the three-part postgraduate physician diploma (Part 1, Part 2 Written, and PACES) run by the Federation of the Royal Colleges of Physicians. Administered jointly by the Royal Colleges of Physicians of London, Edinburgh, and Glasgow, it assesses internal medicine knowledge, clinical reasoning, and bedside skills aligned with the UK Internal Medicine Training curriculum. Part 1 (accessible to doctors with at least 12 months of postgraduate medical employment) and Part 2 Written (requiring a Part 1 pass) each run three times per year as a one-day, Surpass computer-based in-centre test (with remote online proctoring retained for Myanmar and Sudan centres) comprising two 3-hour papers of 100 best-of-five multiple-choice questions (1 mark per correct answer, no negative marking; 2027 fees £520 UK / £696 International, with separate processes/fees in Hong Kong). PACES (Practical Assessment of Clinical Examination Skills), designed for trainee doctors aiming to enter UK higher specialist training (ST3), is a half-day, 125-minute clinical carousel across 5 hospital or clinical-skills stations (8 patient or surrogate encounters evaluated by 10 examiners across 7 core clinical skills; 2027 fees £742 UK / £1,358 at most international centres, HK$16,300 in Hong Kong; UK results typically release in 15 working days and international results in 20–30 working days via MyMRCP(UK)). MRCP(UK) has removed its previous seven-year Part 1 completion limit and replaced it with a six-attempt limit per part. This summary is general educational information, not UK medical registration or immigration advice — verify active diet windows, prioritisation rules, and regulations directly on thefederation.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — MRCP(UK) Part 1 Overview',
        url: 'https://www.thefederation.uk/examinations/part-1',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — Part 1 Format & 200-Question Blueprint',
        url: 'https://www.thefederation.uk/examinations/part-1/format',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — Part 1 Dates & Fees (2026–2027)',
        url: 'https://www.thefederation.uk/examinations/part-1/exam-dates-and-fees',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — Part 1 How to Apply & PMQ Verification',
        url: 'https://www.thefederation.uk/examinations/part-1/how-to-apply',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — MRCP(UK) Part 2 Written Overview',
        url: 'https://www.thefederation.uk/examinations/part-2',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — Part 2 Written Format & 200-Question Blueprint',
        url: 'https://www.thefederation.uk/examinations/part-2/format',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — Part 2 Written Dates & Fees (2026–2027)',
        url: 'https://www.thefederation.uk/examinations/part-2/exam-dates-and-fees',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — PACES Overview',
        url: 'https://www.thefederation.uk/examinations/paces',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — PACES Carousel Format, 5 Stations & Mark Scheme',
        url: 'https://www.thefederation.uk/examinations/paces/format',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — PACES Dates & Fees (UK & International)',
        url: 'https://www.thefederation.uk/examinations/paces/exam-dates-and-fees',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — PACES How to Apply, 6-Attempt Limit & 7-Year Rule Removal',
        url: 'https://www.thefederation.uk/examinations/paces/how-apply',
      },
      {
        label: 'Federation of the Royal Colleges of Physicians of the UK — MRCP(UK) Regulations',
        url: 'https://www.thefederation.uk/examinations/guidance-and-information/regulations',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'medat-austria',
    slug: 'medat-austria',
    shortName: 'MedAT (Austria)',
    fullName: 'MedAT — Austrian Medical & Dental University Admission Test (MedAT-H & MedAT-Z)',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'Medical Universities of Austria (MedUni Wien / MedUni Innsbruck / MedUni Graz / JKU Linz)',
    frequency:
      'Once per year simultaneously at all four Austrian public medical university locations (expected 2027 internet registration & payment: 1–31 March 2027; expected test date: Friday 9 July 2027; results expected calendar week 32)',
    mode: 'offline',
    duration:
      'Single-day in-person written (and manual-skills for MedAT-Z) admission test held simultaneously in Vienna, Innsbruck, Graz, and Linz (no online or digital sitting is offered)',
    totalMarks:
      'Weighted percentage composite ranked per university & quota: MedAT-H = BMS 40% + KFF 40% + TV 10% + SEK 10%; MedAT-Z = BMS 40% + KFF 30% + MF 20% + SEK 10% (school grades do not count toward seat allocation)',
    eligibility:
      'Open to candidates holding a Reifezeugnis/Matura/Abitur or equivalent (or enrolled in their final 12th/13th school year, or admitted to Austrian Studienberechtigungsprüfung/Berufsreifeprüfung) who complete online registration and pay the EUR 110 fee within the March deadline. Unlimited attempts. Proof of university entrance qualification and German language proficiency at CEFR level C1 are required upon admission (not at test registration); Human Medicine allocates 1,806 seats under statutory quotas (at least 95% AT+EU, at least 75% Austrian Matura quota, maximum 5% Non-EU) alongside 144 Dental Medicine seats.',
    websiteUrl: 'https://www.medizinstudieren.at/allgemeine-informationen/information-in-english/',
    costUsd: 'EUR 110 contribution fee (Kostenbeteiligung), payable strictly within the March online registration window (non-refundable).',
    descriptionEn:
      'MedAT (Austria) is the German-language admission test (MedAT-H and MedAT-Z) for public human and dental medicine degrees at four Austrian universities. It allocates 1,806 Human Medicine seats across Medical University of Vienna (704), Medical University of Innsbruck (390), Medical University of Graz (382), and Johannes Kepler University Linz (330), plus 144 Dental Medicine seats across MedUni Wien (80), Innsbruck (40), and Graz (24) — 1,950 places total. Conducted exclusively in German once a year simultaneously across all four sites (expected 2027 registration and EUR 110 fee window: 1–31 March 2027; expected test day: Friday 9 July 2027; results expected KW 32), the exam permits candidates to sit at one chosen university only, and no online testing is offered. MedAT-H assesses four weighted components—Basic Knowledge Test in Medical Studies (BMS: Biology, Chemistry, Physics, Mathematics — 40%), Cognitive Abilities and Skills (KFF: 5 subtests — 40%), Text Comprehension (TV — 10%), and Social-Emotional Competencies (SEK — 10%)—while MedAT-Z replaces TV and Implications with Manual Skills (MF: wire bending and shape mirroring — 20%, alongside BMS 40%, KFF 30%, and SEK 10%). School grades and prior degrees do not factor into ranking, attempts are unlimited, and Human Medicine seats follow Austria’s statutory quota regulation (at least 95% AT and EU quota, including at least 75% Austrian school-leaving certificates, and at most 5% Non-EU quota). A MedAT result is valid solely for the upcoming winter semester at the tested university and cannot be carried over; enrolment requires proof of Reifezeugnis and German C1 proficiency. This summary is general educational information, not Austrian legal or immigration advice — verify active ordinances, deadlines, and university admission rules directly on medizinstudieren.at.',
    collegesAccepting: [],
    sources: [
      {
        label: 'MedAT Official Portal — Information in English (2027 Dates, EUR 110 Fee, 1,950 Seats, Quotas & German C1)',
        url: 'https://www.medizinstudieren.at/allgemeine-informationen/information-in-english/',
      },
      {
        label: 'MedAT Official Portal — Basic-Infos: Der MedAT (Eligibility, Unlimited Attempts & Single-Year Result Validity)',
        url: 'https://www.medizinstudieren.at/allgemeine-informationen/basic-infos-der-medat/',
      },
      {
        label: 'MedAT Official Portal — Internet-Anmeldung (Online Registration & Location Selection)',
        url: 'https://www.medizinstudieren.at/anmeldung-zum-medat/internet-anmeldung-zum-medat/',
      },
      {
        label: 'MedAT Official Portal — Studienplätze & Kontingentregelung (Human & Dental Seat Table)',
        url: 'https://www.medizinstudieren.at/studienplaetze-und-kontingentregelung/studienplaetze/',
      },
      {
        label: 'MedAT Official Portal — Testinhalte Humanmedizin (MedAT-H 40/40/10/10 Weighting)',
        url: 'https://www.medizinstudieren.at/der-aufnahmetest-medat/testinhalte/testinhalte-humanmedizin/',
      },
      {
        label: 'MedAT Official Portal — Testinhalte Zahnmedizin (MedAT-Z 40/30/20/10 Weighting)',
        url: 'https://www.medizinstudieren.at/der-aufnahmetest-medat/testinhalte/testinhalte-zahnmedizin/',
      },
      {
        label: 'MedAT Official Portal — Testteilnahme und Testtag (9 July 2027 Simultaneous Sitting)',
        url: 'https://www.medizinstudieren.at/der-aufnahmetest-medat/testteilnahme-und-testtag/allgemeines/',
      },
      {
        label: 'MedAT Official Portal — Testergebnisse (Site-Specific Ranking & Single-Year Validity)',
        url: 'https://www.medizinstudieren.at/der-aufnahmetest-medat/testergebnisse-und-zulassung/testergebnisse/',
      },
      {
        label: 'MedAT Official Portal — FAQ (Winter-Only Entry, Reifezeugnis Submission & Repeat Registration)',
        url: 'https://www.medizinstudieren.at/faq-haeufig-gestellte-fragen/faq/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'aswb-social-work-usa',
    slug: 'aswb-social-work-usa',
    shortName: 'ASWB Social Work',
    fullName: 'ASWB Social Work Licensing Examinations (Associate, Bachelors, Masters, Advanced Generalist & Clinical)',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'general',
    conductingBody: 'Association of Social Work Boards (ASWB)',
    frequency:
      'Year-round appointment scheduling at Pearson test centers worldwide following state or provincial board preapproval and ASWB Authorization to Test (ATT); mandatory 90-day waiting period between unsuccessful attempts (waiver possible if within 10 correct answers where permitted by the board)',
    mode: 'online',
    duration:
      '4 hours of testing time (4 hours 30 minutes total Pearson test-center appointment including 30-minute check-in and seating)',
    totalMarks:
      'Pass/fail across 122 three- and four-option multiple-choice questions (110 scored + 12 unscored pretest items) under the 2026 blueprint; passing score generally ranges from 66 to 78 correct answers out of 110 scored questions depending on exam form difficulty',
    eligibility:
      'Candidates must first apply for social work licensure and obtain preapproval from their U.S. state or Canadian provincial social work regulatory board before registering with ASWB and receiving an Authorization to Test (ATT) email. Individual licensing boards establish degree, supervised-practice, and attempt-limit requirements.',
    websiteUrl: 'https://www.aswb.org/exam/',
    costUsd:
      'USD 230 for Associate, Bachelors, or Masters exams; USD 260 for Advanced Generalist or Clinical exams (non-ASWB state/provincial board application and licensing fees apply separately).',
    descriptionEn:
      'ASWB Social Work Licensing Examinations measure entry-level social work competence across five licensure levels used by boards in the USA and Canada. Developed by the Association of Social Work Boards (ASWB), the suite covers Associate, Bachelors, Masters, Advanced Generalist, and Clinical categories. Candidates must first secure preapproval from their state or provincial licensing board, then register through ASWBCentral (USD 230 for Associate, Bachelors, or Masters; USD 260 for Advanced Generalist or Clinical) to obtain an Authorization to Test (ATT) email and book a computer-based sitting at Pearson test centers worldwide (free cancellation or rescheduling at least 24 hours in advance; ATT extensions up to six months may be requested subject to board approval). Based on the 2026 blueprint (developed from the 2024 Analysis of the Practice of Social Work), each 4-hour exam (4 hours 30 minutes total appointment; arrive 30 minutes early with two IDs) presents 122 three- and four-option multiple-choice questions (110 scored and 12 unscored pretest items) across three content areas. Scoring is pass/fail against a uniform psychometric passing standard across forms (typically 66 to 78 correct answers out of 110 scored questions). Official results go to the approving state or provincial licensing board (with post-pass licensing steps in jurisdictions such as California, Colorado, Florida, Kentucky, Maine, Michigan, New Hampshire, New Jersey, Texas, Utah, and West Virginia) and can be transferred to another state or province; unsuccessful candidates wait 90 days before retesting unless their board permits a waiver within 10 correct answers. This summary is general educational information, not U.S. or Canadian licensing or immigration advice — verify active board eligibility rules and blueprint outlines directly on aswb.org and with your licensing board.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ASWB — Social Work Licensing Exams Overview (2026 Blueprint, 122 MCQs, 4 Hours & USD 230/260 Fees)',
        url: 'https://www.aswb.org/exam/',
      },
      {
        label: 'ASWB — Getting Ready for the Exam (Board Preapproval, Registration Fees & 2024 Practice Analysis)',
        url: 'https://www.aswb.org/exam/getting-ready-for-the-exam/',
      },
      {
        label: 'ASWB — Exam Appointments (Pearson Scheduling, 4h 30m Slot, 24-Hour Reschedule & ATT Extensions)',
        url: 'https://www.aswb.org/exam/exam-appointments/',
      },
      {
        label: 'ASWB — On Exam Day (Two IDs, 30-Minute Early Arrival & Incident Reporting)',
        url: 'https://www.aswb.org/exam/getting-ready-for-the-exam/on-exam-day/',
      },
      {
        label: 'ASWB — Exam Scoring (Pass/Fail, 66–78/110 Scored Range & 12 Unscored Pretest Items)',
        url: 'https://www.aswb.org/exam/exam-scoring/',
      },
      {
        label: 'ASWB — When You Pass the Exam (Board Licensing Follow-Up & Score Transfers)',
        url: 'https://www.aswb.org/exam/exam-scoring/when-you-pass-the-exam/',
      },
      {
        label: 'ASWB — If You Fail the Exam (90-Day Wait, Within-10-Correct Waiver & Board Attempt Limits)',
        url: 'https://www.aswb.org/exam/exam-scoring/if-you-fail-the-exam/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'rex-pn-canada',
    slug: 'rex-pn-canada',
    shortName: 'REx-PN (Canada)',
    fullName: 'Regulatory Exam – Practical Nurse (REx-PN — Ontario CNO & British Columbia BCCNM)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'NCSBN (for CNO Ontario & BCCNM British Columbia)',
    frequency:
      'Year-round appointment scheduling at Pearson Professional Centers (domestic Canada/mainland U.S. and designated international centres) once CNO or BCCNM grants eligibility and Pearson issues an Authorization to Test (ATT); up to 6 attempts per year with 60 test-free days between attempts',
    mode: 'online',
    duration:
      'Up to 4 hours total including breaks (computerized adaptive test; no per-item time limit and candidates cannot skip or return to answered items)',
    totalMarks:
      'Criterion-referenced Computerized Adaptive Testing (CAT) pass/fail evaluated on a logit ability scale: passing standard -0.32 logits through 31 December 2026 and -0.09 logits effective 1 January 2027 through 31 December 2031 (multiple choice, multiple response, and fill-in-the-blank calculation items plus unscored pretest items)',
    eligibility:
      'Candidates must apply for practical nurse licensure/registration with either the College of Nurses of Ontario (CNO) or the British Columbia College of Nurses and Midwives (BCCNM) and receive regulatory-body confirmation of eligibility before testing. Pearson registrations remain open for 365 days awaiting CNO/BCCNM eligibility; candidates must test within their non-extendable ATT validity window.',
    websiteUrl: 'https://www.rexpn.com/about.page',
    costUsd:
      'CAD 350 registration fee (excludes local taxes; non-refundable); CAD 150 additional international scheduling fee (+ applicable VAT); CAD 50 fee to change nursing regulatory body or exam language (English/French) after registration.',
    descriptionEn:
      'REx-PN (Canada) is the adaptive practical nurse licensure exam developed with NCSBN for Ontario (CNO) and British Columbia (BCCNM) LPN/RPN registration. Offered in both English and Canadian French at Pearson Professional Centers across Canada, the mainland United States, and designated international testing countries (including India, the UK, Australia, Japan, China, Hong Kong, Malaysia, the Philippines, Israel, Jordan, France, and Spain), the REx-PN is administered via Computerized Adaptive Testing (CAT) with a 4-hour overall time limit including breaks and an on-screen calculator (items must be answered in sequence without skipping). Both the REx-PN Test Plan and passing standard are updated on a five-year cycle: the 2027 REx-PN Test Plan and updated passing standard of -0.09 logits take effect on 1 January 2027 through 31 December 2031 (replacing -0.32 logits effective through 31 December 2026), with pass/fail determined by the 95% Confidence Interval, Maximum-Length Exam, or Run-Out-of-Time (R.O.O.T.) rules. Registration with Pearson costs CAD 350 plus local taxes (plus CAD 150 for international scheduling and CAD 50 for post-registration regulatory body or language changes; all fees non-refundable) and remains open 365 days waiting for CNO/BCCNM eligibility, after which candidates must test within their ATT window (first-time candidates are offered an appointment within 30 days; repeaters within 60 days; 24 business hours notice required to reschedule). Candidates arrive 30 minutes early with compliant physical government-issued ID (passport only at international centres) and complete biometric palm-vein check-in; official results are delivered solely by CNO or BCCNM (with a Candidate Performance Report issued to unsuccessful candidates, who may sit up to 6 times per year with 60 test-free days between attempts). This summary is general educational information, not Canadian nursing registration or immigration advice — verify active eligibility rules, test plans, and provincial fees directly on rexpn.com, cno.org, and bccnm.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'REx-PN Official — About the REx-PN (BCCNM, CNO, NCSBN & Canadian French Translation)',
        url: 'https://www.rexpn.com/about.page',
      },
      {
        label: 'REx-PN Official — Passing Standard (-0.32 Logits to Dec 2026; -0.09 Logits 2027–2031)',
        url: 'https://www.rexpn.com/passing-standard.page',
      },
      {
        label: 'REx-PN Official — Computerized Adaptive Testing (CAT 95% CI, Maximum-Length & R.O.O.T. Rules)',
        url: 'https://www.rexpn.com/computerized-adaptive-testing.page',
      },
      {
        label: 'REx-PN Official — Test Plan (2022 & 2027 Five-Year Test Plans)',
        url: 'https://www.rexpn.com/test-plan.page',
      },
      {
        label: 'REx-PN Official — Registration (365-Day Eligibility Limit & ATT Validity)',
        url: 'https://www.rexpn.com/registration.page',
      },
      {
        label: 'REx-PN Official — Fees & Payment (CAD 350 / CAD 150 Intl / CAD 50 Changes & No Refunds)',
        url: 'https://www.rexpn.com/fees-payment.page',
      },
      {
        label: 'REx-PN Official — Scheduling (30/60-Day Booking Offers & 24-Business-Hour Reschedule Rule)',
        url: 'https://www.rexpn.com/scheduling.page',
      },
      {
        label: 'REx-PN Official — Exam Day (4-Hour Time Limit, 30-Minute Early Arrival & Biometric Check-In)',
        url: 'https://www.rexpn.com/exam-day.page',
      },
      {
        label: 'REx-PN Official — Results & Retake Policy (CNO/BCCNM Results, CPR, 60 Days & 6 Attempts/Year)',
        url: 'https://www.rexpn.com/results.page',
      },
      {
        label: 'REx-PN Official — FAQs (Item Types, Pretest Items, International Centres & Acceptable ID)',
        url: 'https://www.rexpn.com/faqs.page',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'apc-physiotherapy-australia',
    slug: 'apc-physiotherapy-australia',
    shortName: 'APC Physiotherapy',
    fullName: 'Australian Physiotherapy Council (APC) Assessment Pathway (APEP, FLYR & Express FLYR)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australian Physiotherapy Council',
    frequency:
      'Written Assessment held 6 times per year (2027 dates: 11 Feb [remote only], 8 Apr, 10 Jun, 12 Aug, 14 Oct [remote only], and 2 Dec 2027 — all starting 9 a.m. Melbourne time; in-person venues in Melbourne & Sydney); Eligibility Assessment, online oral Capability Assessment, and Melbourne Clinical Workshop booked via Candidate Portal',
    mode: 'both',
    duration:
      'APEP takes approximately 9 months end-to-end (including 6-hour Cultural Safety Training, Written Assessment, 1.5-hour online remote oral Capability Assessment, and a 1-day face-to-face Melbourne Clinical Workshop); Express FLYR completes in under 3 weeks',
    totalMarks:
      'Competency-based assessment against the Physiotherapy Practice Thresholds set by the Physiotherapy Board of Australia; candidates must meet the required standard across all marking-rubric criteria to earn the APC Final Certificate (Written Assessment results emailed within 6 weeks; 14-day wait after results before unlimited resits)',
    eligibility:
      'Requires an overseas physiotherapy qualification (minimum diploma-level) and unrestricted registration (or legal right to practise without restriction where no regulatory body exists) in the country of training. Eligible practitioners from Canada, UK, Ireland, Hong Kong SAR, or South Africa may qualify for Express FLYR (Eligibility + Cultural Safety only); practitioners from the Netherlands, Singapore, Sweden, or U.S. states Texas, Massachusetts, or California may qualify for FLYR (Eligibility + Cultural Safety + Written). All other overseas-qualified physiotherapists complete the full Australian Physiotherapy Entry Pathway (APEP). General registration is granted separately by Ahpra.',
    websiteUrl: 'https://physiocouncil.com.au/international-physiotherapists/australian-physiotherapy-entry-pathway',
    costUsd:
      'APEP total AUD 8,321 (Eligibility AUD 1,170 + Cultural Safety AUD 242 + Written AUD 2,078 + Capability AUD 2,928 + Clinical Workshop AUD 1,903); FLYR total AUD 3,490; Express FLYR total AUD 1,742; Complete Skills Assessment for Skilled Migration AUD 1,674 (Additional AUD 1,471); Internal Review AUD 603.',
    descriptionEn:
      'APC Physiotherapy assessment pathways (APEP, FLYR, and Express FLYR) assess overseas-qualified physiotherapists for Australian registration and migration. As the assessing authority for overseas-qualified physiotherapists in Australia, the Australian Physiotherapy Council issues the Final Certificate required to apply to Ahpra for General Registration. Most overseas physiotherapists (holding at least a diploma-level qualification and unrestricted practice authority in their country of training) complete the five-stage Australian Physiotherapy Entry Pathway (APEP, ~9 months, AUD 8,321 total): (1) Eligibility Assessment (AUD 1,170, ~3 weeks processing), (2) 6-hour Cultural Safety Training (AUD 242 — unlocking an Interim Certificate valid for two years, renewable 4 weeks before expiry, to support Ahpra Limited Registration for Supervised Practice), (3) Written Assessment (AUD 2,078; 6 sittings/year at 9 a.m. Melbourne time in Melbourne/Sydney or remotely; results within 6 weeks; unlimited resits after a 14-day wait), (4) Capability Assessment (AUD 2,928; 1.5-hour online remote oral exam with open-book preparation), and (5) a one-day face-to-face Melbourne Clinical Workshop (AUD 1,903). Streamlined fully remote pathways operate for designated jurisdictions: FLYR (AUD 3,490 — Eligibility, Cultural Safety, and Written only, for the Netherlands, Singapore, Sweden, and U.S. states Texas, Massachusetts, and California) and Express FLYR (AUD 1,742, under 3 weeks — Eligibility and Cultural Safety only, for Canada, the UK, Ireland, Hong Kong SAR, and South Africa). APC also conducts document-based Skilled Migration Skills Assessments (AUD 1,674; 8–10 weeks processing; requires Ahpra English standard and an APC Final Certificate or approved Australian/New Zealand pathway; Interim Certificates are not eligible). This summary is general educational information, not Australian healthcare registration or migration advice — verify active pathways, fees, and visa rules directly on physiocouncil.com.au, ahpra.gov.au, and homeaffairs.gov.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Australian Physiotherapy Council — Getting Started & Four International Assessment Pathways',
        url: 'https://physiocouncil.com.au/international-physiotherapists/getting-started',
      },
      {
        label: 'Australian Physiotherapy Council — Australian Physiotherapy Entry Pathway (APEP 5 Stages & 9-Month Timeline)',
        url: 'https://physiocouncil.com.au/international-physiotherapists/australian-physiotherapy-entry-pathway',
      },
      {
        label: 'Australian Physiotherapy Council — Written Assessment (6 Annual Sittings, 2027 Dates, 6-Week Results & 2-Year Interim Renewal)',
        url: 'https://physiocouncil.com.au/international-physiotherapists/australian-physiotherapy-entry-pathway/written-assessment',
      },
      {
        label: 'Australian Physiotherapy Council — FLYR Pathway (NL, SG, SE, US TX/MA/CA & 6-Hour Cultural Safety)',
        url: 'https://physiocouncil.com.au/international-physiotherapists/flyr-pathway',
      },
      {
        label: 'Australian Physiotherapy Council — Express FLYR Pathway (CA, UK, IE, HK, ZA & Under 3 Weeks)',
        url: 'https://physiocouncil.com.au/international-physiotherapists/express-flyr-pathway',
      },
      {
        label: 'Australian Physiotherapy Council — Fees & Processing Times (AUD 8,321 APEP / AUD 3,490 FLYR / AUD 1,742 Express / AUD 1,674 Migration)',
        url: 'https://physiocouncil.com.au/international-physiotherapists/fees-and-processing-times',
      },
      {
        label: 'Australian Physiotherapy Council — Assessment for Skilled Migration Visas (Skills Assessment Certificate & DHA Validity)',
        url: 'https://physiocouncil.com.au/international-physiotherapists/assessment-for-skilled-migration',
      },
      {
        label: 'Australian Physiotherapy Council — Assessment FAQs (Interim Certificate & Cultural Safety)',
        url: 'https://physiocouncil.com.au/international-physiotherapists/assessment-faqs',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'spc-forensic-singapore',
    slug: 'spc-forensic-singapore',
    shortName: 'SPC Pharmacy (Singapore)',
    fullName: 'Singapore Pharmacy Council (SPC) Forensic & Competency Examinations',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody: 'Singapore Pharmacy Council',
    frequency:
      'Four sittings per year for each exam (2027 Forensic Exam: 5 Mar, 2 Jun, 30 Aug, 17 Nov 2027; 2027 Competency Exam: 22 Feb, 10 May, 24 Aug, 30 Nov 2027; online application required at least 2 weeks before the exam date)',
    mode: 'offline',
    duration:
      '2 hours per examination paper (two separate in-person papers taken during the 3- to 12-month SPC-approved pre-registration training period in Singapore)',
    totalMarks:
      'Forensic Examination: 100 marks (60 MCQs [60 marks] + 2 structured questions [20 marks each], open-book with hard-copy legislation only); Competency Examination: 100 MCQs (closed-book, no negative marking; ~85% Pharmaceutical Care, ~15% Pharmacy Ethics, Systems & Procedures; 50% case-based). Passing mark is 60% for each exam; maximum 3 attempts allowed per exam within 2 years (24 months) of the first sitting.',
    eligibility:
      'Applies to foreign-trained pharmacy graduates seeking conditional and full pharmacist registration in Singapore: applicants must hold an SPC-accepted pharmacy degree completed entirely in the conferring country (note pre-1 August 2020 cut-off rules for gazetted-list institutions), hold valid pharmacist registration/licence in the country of study (for courses commenced from 1 June 2018), have secured a job offer from an SPC-approved training institution in Singapore, complete 3–12 months of pre-registration training, and meet SPC English language standards if trained outside the UK, USA, Canada, Australia, or New Zealand (IELTS Academic 7.0 overall & each band, OET Pharmacy 350 each component, or TOEFL iBT 94 [22L/22R/24W/26S] before 1 Aug 2026 / 5.0 overall & each component after 1 Aug 2026, obtained in one sitting within 2 years).',
    websiteUrl: 'https://www.spc.gov.sg/for-professionals/apply-for-registration/foreign-trained-pharmacy-graduates-pharmacists/',
    costUsd:
      'SGD 300 for the Forensic Examination and SGD 300 for the Competency Examination; separate SGD 250 application fee for registration in the Register of Pharmacists plus practising certificate fee.',
    descriptionEn:
      'SPC Pharmacy (Singapore) Forensic and Competency Examinations are the mandatory statutory qualifying exams for foreign-trained pharmacists in Singapore. Administered by the Singapore Pharmacy Council (SPC), the Forensic Examination covers Pharmacy Laws in Singapore and pairs with the Competency Examination for conditional and eventual full pharmacist registration. Before sitting either examination, overseas graduates must hold an SPC-accepted pharmacy degree completed entirely in the conferring country, maintain valid pharmacist registration in the country of study (applicable to courses commenced from 1 June 2018), secure an employment offer with an SPC-approved training institution in Singapore (applications without a job offer are not considered), and—where trained outside the UK, USA, Canada, Australia, or New Zealand—submit one-sitting English test scores earned within two years (IELTS Academic 7.0 in every band, OET Pharmacy 350 per component, or TOEFL iBT 94 [22L/22R/24W/26S] if taken before 1 August 2026 / 5.0 overall and per component if taken after 1 August 2026). Upon receiving SPC’s Confirmation Letter (straightforward processing takes 2–4 weeks, excluding Ministry of Manpower employment pass processing), candidates complete 3 to 12 months of pre-registration training and sit both in-person 2-hour examination papers: each has four scheduled 2027 dates (Forensic: 5 March, 2 June, 30 August, 17 November 2027; Competency: 22 February, 10 May, 24 August, 30 November 2027), costs SGD 300, requires online registration at least 2 weeks before the sitting, carries a 60% passing mark, releases results within one month, and allows up to 3 attempts within 2 years (24 months) of the first sitting. The Forensic paper combines 60 MCQs (60 marks) and two structured questions (20 marks each) written in provided answer booklets with hard-copy legislation permitted (no electronic copies), whereas the Competency paper is a closed-book 100-MCQ paper with no negative marking (~85% Pharmaceutical Care, ~15% Pharmacy Ethics, Pharmacy Systems and Procedures; 50% case-based). Passing both exams and meeting the SPC Competency Standards Framework qualifies candidates to apply for Conditional Registration (SGD 250 registration fee plus practising certificate fee) for at least 12 months of supervised practice with 6-monthly supervisory assessment reports before full registration. (NUS pharmacy graduates follow a separate 30-week pre-registration route under the Day-One Pharmacist Blueprint.) This summary is general educational information, not Singapore pharmacist registration or employment-pass advice — verify active recognised-university lists, exam dates, and fees directly on spc.gov.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Singapore Pharmacy Council — Foreign-Trained Pharmacy Graduates / Pharmacists (2027 Forensic & Competency Dates, SGD 300 Fees, 60 Pass Mark & 3 Attempts)',
        url: 'https://www.spc.gov.sg/for-professionals/apply-for-registration/foreign-trained-pharmacy-graduates-pharmacists/',
      },
      {
        label: 'Singapore Pharmacy Council — Forensic Examination Information Sheet (2-Hour Paper, 60 MCQs + 2 Structured Questions, Answer Booklets & 2-Year Attempt Window)',
        url: 'https://isomer-user-content.by.gov.sg/79/85e236fa-1a74-4da2-82ae-1e2a56ba8d9d/forensic-exam-info.pdf',
      },
      {
        label: 'Singapore Pharmacy Council — Guide to Competency Assessment/Examination (2-Hour Closed-Book 100-MCQ Paper, No Negative Marking & 24-Month Attempt Window)',
        url: 'https://isomer-user-content.by.gov.sg/79/21215bd9-ae32-4e54-afe5-e9b1c8b82c04/guide-to-competency-assessment-exam-2023.pdf',
      },
      {
        label: 'Singapore Pharmacy Council — Evidence of Proficiency in English Language (IELTS 7.0, OET 350 & Pre/Post-Aug 2026 TOEFL iBT)',
        url: 'https://www.spc.gov.sg/for-professionals/apply-for-registration/evidence-of-proficiency-in-english-language/',
      },
      {
        label: 'Singapore Pharmacy Council — Registration Fees & Other Fee Types (SGD 250 Register of Pharmacists Fee)',
        url: 'https://www.spc.gov.sg/for-professionals/apply-for-registration/registration-fees-and-other-fee-types/',
      },
      {
        label: 'Singapore Pharmacy Council — NUS Pharmacy Graduates (Local 30-Week Pre-Registration Contrast)',
        url: 'https://www.spc.gov.sg/for-professionals/apply-for-registration/nus-pharmacy-graduates/',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
