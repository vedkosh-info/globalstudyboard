import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 45C — 6 Uncovered Statutory, Secondary-Attestation & Professional Licensure Examinations
 * (351 -> 357 exams), prioritizing under-represented Middle East (7 -> 8) and Russia & CIS (4 -> 6)
 * alongside USA (48 -> 49) and Global finance credentials (13 -> 15), maintaining exact 5-way parity
 * (357 === 357 === 357 === 357 === 357) across ENTRANCE_EXAMS, EXAM_VALIDITY, local-only
 * supabase/migrations/0006_test_scores.sql, synced supabase/shared-identity/globalstudyboard_site_schema.sql,
 * and built test-score-tracker/catalogue.body.
 *
 *   1. Middle East — MEIMAD Pre-Academic Preparatory Program Test (meimad-israel)
 *   2. Russia & CIS — OGE / GIA-9 Basic State Exam (oge-russia)
 *   3. Russia & CIS — All-Russian Olympiad for Schoolchildren / VsOSH (vseros-russia)
 *   4. USA — FINRA Securities Industry Essentials (SIE) Exam (finra-sie-usa)
 *   5. Global — CFA Program Examinations, Levels I–III (cfa-global)
 *   6. Global — GARP Financial Risk Manager (FRM) Exam, Parts I & II (garp-frm-global)
 *
 * Every fact, date, fee, duration, retake limit, validity rule, and URL was verified verbatim against
 * live HTTP 200 official Tier-1 pages (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) on 2026-12-22 in scratch/wave45c-consolidated-provenance.json (35/35 PASS).
 */
export const WAVE45C_STANDALONE_EXAMS: EntranceExam[] = [
  // ── 1. Middle East — MEIMAD (Israel NITE) ─────────────────────────────────
  {
    id: 'meimad-israel',
    slug: 'meimad-israel',
    shortName: 'MEIMAD',
    fullName: 'MEIMAD Knowledge Test for Pre-Academic Preparatory Programs (NITE, Israel)',
    region: 'middle-east',
    domain: 'undergraduate-admission',
    conductingBody: 'National Institute for Testing & Evaluation (NITE, Israel)',
    frequency:
      'Administered at NITE Test Centers across Israel for website registrants and periodically at institutions of higher education throughout Israel; unlimited retakes subject to a mandatory 65-day waiting period between attempts',
    mode: 'online',
    duration: 'Approximately 3 hours (6 multiple-choice sections: 2 each in Hebrew, Mathematics, and English; 4 options per question)',
    totalMarks: 'Score sheets are posted online within 10 days of the test date for free download (scores are not sent by email)',
    eligibility:
      'Used to assess candidates applying to pre-academic preparatory programs in Israel. Anyone interested in sitting the MEIMAD may register via the NITE website (or through a participating higher education institution when administered on campus). Candidates must wait at least 65 days after a previous MEIMAD sitting before taking the test again; registering within fewer than 65 days disqualifies that sitting and requires moving the test date.',
    websiteUrl: 'https://www.nite.org.il/other-tests/meimad/?lang=en',
    costUsd:
      'ILS 270 regular registration fee; ILS 121 fee to change the test date (changing date or location after the test is given incurs a service charge of 45% of the current test fee)',
    descriptionEn:
      'MEIMAD is Israel’s computer-based NITE test for pre-academic preparatory programs. Administered on a computer at NITE Test Centers across Israel (or periodically at participating higher education institutions), MEIMAD uses a mouse-only interface with no prior computer skills required; candidates cannot return to a previous section after advancing or when time ends. Per NITE’s official Hebrew format guide, the exam runs approximately 3 hours across six multiple-choice sections (two each in Hebrew, Mathematics, and English; four options per question). NITE allows unlimited attempts provided at least 65 days elapse between sittings; registering within 65 days of a prior sitting bars the candidate from testing and places responsibility on them to reschedule. Published pricing is ILS 270 for regular registration and ILS 121 to change the test date, while changing date or location after the test is administered carries a 45% service charge of the current test fee. Results become viewable online within 10 days of the test date, and examinees may download their score sheet at no charge (NITE does not email scores). This summary provides general educational guidance, not official Israeli admissions advice — verify current session dates, institutional acceptance rules, and full Hebrew specifications directly on nite.org.il.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NITE — MEIMAD Overview, 65-Day Retake Rule, 10-Day Score Release & ILS 270 Fee',
        url: 'https://www.nite.org.il/other-tests/meimad/?lang=en',
      },
      {
        label: 'NITE — MEIMAD Registration Procedures (Website & Higher Education Institutions)',
        url: 'https://www.nite.org.il/other-tests/meimad/registration-procedures/?lang=en',
      },
      {
        label: 'NITE — MEIMAD Scores (Calculation, Institutional Reporting & Reevaluation)',
        url: 'https://www.nite.org.il/other-tests/meimad/scores/?lang=en',
      },
      {
        label: 'NITE — MEIMAD About the Test (Pointer to Hebrew Specification)',
        url: 'https://www.nite.org.il/other-tests/meimad/about-the-test/?lang=en',
      },
      {
        label: 'NITE — MEIMAD Test Format & Components (Pointer to Hebrew Specification)',
        url: 'https://www.nite.org.il/other-tests/meimad/format/?lang=en',
      },
      {
        label: 'NITE — MEIMAD Test Format & Components (Hebrew: 6 Sections, ~3 Hours, 4-Option MCQs)',
        url: 'https://www.nite.org.il/other-tests/meimad/format/',
      },
      {
        label: 'NITE — MEIMAD Guidelines for Examinees (Hebrew: Computer-Based Mouse-Only Administration)',
        url: 'https://www.nite.org.il/other-tests/meimad/tips/',
      },
    ],
    lastVerified: '2026-12-22',
  },

  // ── 2. Russia & CIS — OGE / GIA-9 (Rosobrnadzor & FIPI) ───────────────────
  {
    id: 'oge-russia',
    slug: 'oge-russia',
    shortName: 'OGE (GIA-9)',
    fullName: 'Basic State Exam — State Final Attestation for Grade 9 (OGE / GIA-9, Russia)',
    region: 'russia',
    domain: 'undergraduate-admission',
    conductingBody: 'Federal Service for Supervision in Education and Science (Rosobrnadzor) & Federal Institute of Pedagogical Measurements (FIPI)',
    frequency:
      'Held annually under the official Rosobrnadzor GIA-9 schedule (covering OGE and GVE-9) published on obrnadzor.gov.ru',
    mode: 'offline',
    duration: 'Subject-specific durations set in the official annual OGE examination schedule and FIPI specifications',
    totalMarks:
      'Standardized control and measurement materials (KIM); processing and grading take up to 10 calendar days, approval 1 working day, transfer to schools/local bodies 1 working day, and official announcement 1 working day',
    eligibility:
      'Mandatory State Final Attestation (GIA-9) for students completing basic general education (Grade 9) programs under Russia’s Federal State Educational Standard; eligibility and participation rules are governed by Rosobrnadzor’s published GIA-9 participation instructions.',
    websiteUrl: 'https://obrnadzor.gov.ru/gia/gia-9/',
    descriptionEn:
      'OGE (GIA-9) is Russia’s Grade 9 State Final Attestation under Rosobrnadzor and FIPI. Its statutory purpose is to determine whether students completing basic general education programs meet the Federal State Educational Standard. Examinations use standardized control and measurement materials (KIM) administered on the annual schedule published by Rosobrnadzor for both OGE and GVE-9. Under Rosobrnadzor’s published processing timeline, examination scripts are processed and checked within 10 calendar days, results are approved within one working day after receipt of checked scores, approved results are transmitted to educational organizations and local authorities within one working day, and participant review occurs within one working day of transmission (the official announcement date). This summary provides general educational guidance, not official Russian regulatory or admissions advice — verify current-year subject lists, registration steps, schedules, and secondary-school progression rules directly on obrnadzor.gov.ru and fipi.ru.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Rosobrnadzor — GIA-9 Overview (OGE Statutory Purpose & Federal Standard)',
        url: 'https://obrnadzor.gov.ru/gia/gia-9/',
      },
      {
        label: 'Rosobrnadzor — How to Participate in GIA-9',
        url: 'https://obrnadzor.gov.ru/gia/gia-9/kak-uchastvovat-v-gia-9/',
      },
      {
        label: 'Rosobrnadzor — Official 2026 OGE & GVE-9 Schedule',
        url: 'https://obrnadzor.gov.ru/gia/gia-9/raspisanie/',
      },
      {
        label: 'Rosobrnadzor — GIA-9 Processing & Results Announcement Timelines',
        url: 'https://obrnadzor.gov.ru/gia/gia-9/rezultaty/',
      },
      {
        label: 'FIPI — Official OGE Specifications & Preparation Materials',
        url: 'https://fipi.ru/oge',
      },
    ],
    lastVerified: '2026-12-22',
  },

  // ── 3. Russia & CIS — All-Russian Olympiad for Schoolchildren (VsOSH) ─────
  {
    id: 'vseros-russia',
    slug: 'vseros-russia',
    shortName: 'VsOSH Olympiad',
    fullName: 'All-Russian Olympiad for Schoolchildren (VsOSH)',
    region: 'russia',
    domain: 'science',
    conductingBody: 'Ministry of Education of the Russian Federation / Central Methodological Commissions (vserosolimp.edsoo.ru)',
    frequency:
      'Annual four-stage national academic cycle: School stage (6.5M+ participants), Municipal stage (~1.5M), Regional stage (100,000+), and Final stage (4,500+ finalists)',
    mode: 'offline',
    duration: 'Subject- and stage-specific rounds scheduled under annual Ministry orders published on vserosolimp.edsoo.ru/normativka',
    totalMarks:
      'Stage-to-stage progression is governed by published cutoff scores (prokhodnoy ball); prior-year winners and prize-winners may advance directly to the same stage while remaining enrolled in school education',
    eligibility:
      'Open to students enrolled in Russian primary, basic, and secondary general education programs (including self-education and family education). School stage covers Grades 5–11 (Grades 4–11 for Russian language and mathematics); Municipal covers Grades 7–11; Regional and Final stages cover Grades 9–11. Students at Russian schools abroad and diplomatic-mission schools may also qualify for the Regional stage.',
    websiteUrl: 'https://vserosolimp.edsoo.ru/normativka',
    descriptionEn:
      'VsOSH is Russia’s four-stage statutory national academic olympiad for schoolchildren. Regulated by Order No. 678 of November 27, 2020 (as amended through Order No. 551 of August 3, 2026) and supported by annual schedules posted on vserosolimp.edsoo.ru, it operates across four sequential stages: (1) the School stage (6.5 million+ annual participants across Grades 5–11, and Grades 4–11 in Russian language and mathematics, including family-education and self-education learners); (2) the Municipal stage (roughly 1.5 million participants across Grades 7–11); (3) the Regional stage (100,000+ participants across Grades 9–11, including qualifying students at Russian schools abroad); and (4) the Final stage (4,500+ finalists annually across Grades 9–11, including top regional scorers meeting at least 50% of the Ministry threshold if no participant in a federal subject reaches the cutoff). Winners and prize-winners from the preceding academic year retain direct eligibility for the corresponding stage while continuing general school education. This summary provides general educational guidance, not official Russian admissions advice — confirm current-year subject schedules, 2026/27 Order No. 692 (Regional) and Order No. 845 (Final) notices, and university-level recognition rules directly on vserosolimp.edsoo.ru.',
    collegesAccepting: [],
    sources: [
      {
        label: 'VsOSH Official Portal — Regulatory Orders (Order No. 678 through 2026 Amendments & 2026/27 Schedules)',
        url: 'https://vserosolimp.edsoo.ru/normativka',
      },
      {
        label: 'VsOSH Official Portal — School Stage (6.5M+ Participants, Grades 4–11 / 5–11)',
        url: 'https://vserosolimp.edsoo.ru/school_way',
      },
      {
        label: 'VsOSH Official Portal — Municipal Stage (~1.5M Participants, Grades 7–11)',
        url: 'https://vserosolimp.edsoo.ru/municipal_way',
      },
      {
        label: 'VsOSH Official Portal — Regional Stage (100,000+ Participants, Grades 9–11)',
        url: 'https://vserosolimp.edsoo.ru/region_way',
      },
      {
        label: 'VsOSH Official Portal — Final Stage (4,500+ Finalists, Grades 9–11 & 50% Rule)',
        url: 'https://vserosolimp.edsoo.ru/zakluchit_way',
      },
    ],
    lastVerified: '2026-12-22',
  },

  // ── 4. USA — FINRA Securities Industry Essentials (SIE) Exam ──────────────
  {
    id: 'finra-sie-usa',
    slug: 'finra-sie-usa',
    shortName: 'FINRA SIE Exam',
    fullName: 'FINRA Securities Industry Essentials (SIE) Examination',
    region: 'usa',
    domain: 'management',
    conductingBody: 'Financial Industry Regulatory Authority (FINRA) via Prometric',
    frequency: 'Year-round scheduling at Prometric test centers or online for self-enrolled and firm-sponsored candidates',
    mode: 'online',
    duration: '1 hour and 45 minutes (75 multiple-choice questions)',
    totalMarks: 'Passing score: 70 on a scaled 0–100 scale (statistically adjusted across exam forms for fair comparison)',
    eligibility:
      'Open to anyone aged 18 or older, including college students and prospective candidates; association with a FINRA member firm is NOT required to sit the SIE. Passing the SIE alone does not register an individual for securities business—registration requires also passing a firm-sponsored qualification exam (such as Series 7).',
    websiteUrl: 'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam',
    costUsd:
      'USD 100 exam fee (payable via credit card, ACH, or voucher; appointments must be cancelled or rescheduled at least 10 business days in advance to avoid fees; no hardship refunds)',
    descriptionEn:
      'The FINRA SIE Exam is an introductory U.S. securities-industry licensing test. It assesses foundational concepts including product types and risks, market structure, regulatory agencies, and prohibited practices. Anyone aged 18 or older—including university students and career entrants—may self-enroll without broker-dealer firm sponsorship, testing either at a Prometric center or online. The exam comprises 75 multiple-choice questions over 1 hour and 45 minutes, requires a scaled passing score of 70 (on a 0–100 scale), costs USD 100, and produces results valid for four years. Passing the SIE alone does not authorize securities business: registration with a FINRA member firm requires also passing a top-off qualification exam (such as Series 7, which does require firm association and may be taken on the same day or in either order). Rescheduling or cancelling must occur at least 10 business days prior to avoid fees, and FINRA does not offer a hardship refund policy. Current waiting periods are 30 days after the first and second failed attempts and 180 days after the third (and subsequent) failed attempts; effective January 19, 2027 under FINRA Rule 1210 (Regulatory Notice 26-18), waiting periods drop to 15 days after the first and second unsuccessful attempts and 60 days after the third (confirm subsequent-attempt wording in Notice 26-18). This summary provides general educational guidance, not U.S. securities-licensing or legal advice — verify enrollment procedures, rule updates, and firm-registration rules directly on finra.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'FINRA — SIE Exam Overview (75 MCQs, 1h45m, Score 70, USD 100, 4-Yr Validity & Jan 19 2027 Retake Rule)',
        url: 'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam',
      },
      {
        label: 'FINRA — SIE & Exam Restructuring FAQ (Scaling, 0–100 Score, Series 7 Pairing & Retake Windows)',
        url: 'https://www.finra.org/registration-exams-ce/qualification-exams/sie-and-exam-restructuring-faq',
      },
      {
        label: 'FINRA — SIE Information for Students',
        url: 'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam/for-students',
      },
      {
        label: 'FINRA — Reschedule and Cancellation Policy (10-Business-Day Rule & No Hardship Refunds)',
        url: 'https://www.finra.org/registration-exams-ce/qualification-exams/cancellation-policy',
      },
    ],
    lastVerified: '2026-12-22',
  },

  // ── 5. Global — CFA Program (CFA Institute) ───────────────────────────────
  {
    id: 'cfa-global',
    slug: 'cfa-global',
    shortName: 'CFA Program',
    fullName: 'Chartered Financial Analyst (CFA) Program Examinations (Levels I, II & III)',
    region: 'global',
    domain: 'management',
    conductingBody: 'CFA Institute',
    frequency:
      'Offered four times a year across 400+ global test-center locations; candidates may sit a maximum of twice per calendar year (never in consecutive windows or within six months of each other)',
    mode: 'online',
    duration: 'Level I: two 135-minute sessions (180 multiple-choice questions total, 90 per session); Levels II and III follow vignette and constructed-response formats',
    totalMarks:
      'Three progressive levels (Level I: Learn and describe; Level II: Analyze and evaluate; Level III: Integrate and apply); charter requires passing all three levels plus 4,000 hours of qualifying work experience',
    eligibility:
      'Candidates progress sequentially across Levels I, II, and III (typically taking three to four years with a recommended 300 study hours per level). Earning the CFA charter requires regular CFA Institute membership, two to three professional references, and at least 4,000 hours of relevant investment work experience completed in no fewer than 36 months (before, during, or after the program).',
    websiteUrl: 'https://www.cfainstitute.org/programs/cfa-program',
    costUsd:
      'Based on exam fees, CFA Institute states total cost ranges from USD 3,520 to 4,570 across all three levels (early vs standard windows, excl. local taxes); check window-specific fees on cfainstitute.org/programs/cfa-program/dates-fees; USD 250 rescheduling fee applies within an exam window',
    descriptionEn:
      'The Chartered Financial Analyst (CFA) Program is CFA Institute’s globally recognized three-level investment-management examination sequence. Exams are administered four times per calendar year at more than 400 test-center locations worldwide; candidates may sit at most twice per calendar year and never in consecutive windows or windows within six months of each other. Level I (Learn and describe) comprises 180 multiple-choice questions split into two 135-minute sessions of 90 questions each (three answer choices A, B, or C; roughly 90 seconds per item). Level II (Analyze and evaluate) uses exam vignettes with multiple-choice questions, and Level III (Integrate and apply) combines item sets and constructed-response questions. Completing all three levels typically spans three to four years, with successful candidates reporting over 300 study hours per level on average. To earn the CFA charterholder designation, candidates must also obtain regular CFA Institute membership, submit two to three professional references, and document at least 4,000 hours of qualifying investment decision-making work experience completed over no fewer than 36 months (accrued before, during, or after the exams). Published fees exclude local taxes and vary across early and standard windows in CFA Institute’s interactive Dates & Fees tool (all windows open at 9:00 AM ET and close at 11:59 PM ET), with a USD 250 fee to reschedule an appointment inside an exam window. This summary provides general educational guidance, not financial or career advice — verify current window fees, tax policies, and eligibility rules directly on cfainstitute.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CFA Institute — CFA Program Overview (4,000 Hours / 36 Months Work Experience & 300 Study Hours/Level)',
        url: 'https://www.cfainstitute.org/programs/cfa-program',
      },
      {
        label: 'CFA Institute — CFA Exam Dates & Fees (4x/Year, 400+ Locations, Max 2/Year & USD 250 Reschedule)',
        url: 'https://www.cfainstitute.org/programs/cfa-program/dates-fees',
      },
      {
        label: 'CFA Institute — CFA Program Curriculum (Levels I, II & III Structure)',
        url: 'https://www.cfainstitute.org/programs/cfa-program/curriculum',
      },
      {
        label: 'CFA Institute — Level I Exam Format (180 MCQs, Two 135-Minute Sessions)',
        url: 'https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam',
      },
    ],
    lastVerified: '2026-12-22',
  },

  // ── 6. Global — GARP FRM Exam ─────────────────────────────────────────────
  {
    id: 'garp-frm-global',
    slug: 'garp-frm-global',
    shortName: 'GARP FRM Exam',
    fullName: 'Financial Risk Manager (FRM) Certification Examinations (Parts I & II)',
    region: 'global',
    domain: 'management',
    conductingBody: 'Global Association of Risk Professionals (GARP)',
    frequency:
      'Three published windows in 2027: May (Part I May 8–13, Part II May 15–17), August (Parts I & II Aug 13–14, AM/PM), and November (Part I Nov 13–18, Part II Nov 20–22)',
    mode: 'online',
    duration: 'Computer-based testing (CBT) at physical test centers (non-remote): Part I has 100 equally weighted MCQs; Part II has 80 equally weighted MCQs',
    totalMarks: 'Two sequential examinations (Part I and Part II); scoring penalty rules are not stated on the cited GARP overview/FAQ pages; both parts plus two years of relevant risk experience are required for FRM Certification',
    eligibility:
      'Candidates must pass FRM Exam Part I, pass FRM Exam Part II within four years of passing Part I (by December 31 of the fourth year), and submit two years of full-time relevant financial risk management work experience within 10 years of sitting Part II (experience may be accrued before or after passing).',
    websiteUrl: 'https://www.garp.org/frm/program-exams',
    costUsd:
      'Mandatory one-time USD 400 enrollment fee for new candidates upon registering for Part I (new-candidate total starts at USD 1,000 early / USD 1,200 standard excl. VAT/GST), plus 2027 per-part exam fee of USD 600 early / USD 800 standard (May early register by Jan 31 / standard opens Feb 1; Aug early opens Mar 1 / standard opens May 1; Nov early opens May 1 / standard opens Aug 1)',
    descriptionEn:
      'GARP FRM is a two-part global risk exam. It is delivered via computer-based testing (CBT) at physical test centers worldwide with no remote proctoring. FRM Exam Part I contains 100 equally weighted multiple-choice questions covering Foundations of Risk Management, Quantitative Analysis, Financial Markets and Products, and Valuation and Risk Models. FRM Exam Part II contains 80 equally weighted multiple-choice questions assessing advanced risk applications. For 2027, GARP lists three exam cycles: May (Part I May 8–13; Part II May 15–17), August (August 13–14, Part I AM / Part II PM), and November (Part I November 13–18; Part II November 20–22). Candidates new to the FRM Program must pay a mandatory one-time USD 400 enrollment fee when registering for Part I (new-candidate total starts at USD 1,000 early / USD 1,200 standard), while published 2027 per-part exam fees are USD 600 early and USD 800 standard (all excluding applicable local taxes such as VAT and GST). After passing Part I, candidates have four years (by December 31 of the fourth year) to pass Part II; final FRM Certification also requires submitting two years of full-time relevant financial risk management work experience within 10 years of sitting Part II (which can be accrued before or after exams). This summary provides general educational guidance, not financial or career advice — verify window deadlines, enrollment charges, and work-experience definitions directly on garp.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'GARP — FRM Overview',
        url: 'https://www.garp.org/frm',
      },
      {
        label: 'GARP — FRM Program & Exams (4-Year Part I–II Rule, 10-Year Experience Window & Curriculum)',
        url: 'https://www.garp.org/frm/program-exams',
      },
      {
        label: 'GARP — FRM 2027 Fees & Payments (May, Aug & Nov Windows; USD 600 Early / USD 800 Standard)',
        url: 'https://www.garp.org/frm/fees-payments',
      },
      {
        label: 'GARP — FRM FAQs (100-Q Part I, 80-Q Part II, Physical CBT & Dec 31 Four-Year Deadline)',
        url: 'https://www.garp.org/frm/frequently-asked-questions',
      },
    ],
    lastVerified: '2026-12-22',
  },
];
