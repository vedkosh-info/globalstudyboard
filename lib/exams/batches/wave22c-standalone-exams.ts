import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 22C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 213 -> 219 exams):
 *   1. nbcot-usa              — NBCOT OTR & COTA Certification Examinations [USA]
 *   2. notce-canada           — National Occupational Therapy Certification Examination (NOTCE) [Canada]
 *   3. arb-prescribed-exam-uk — Architects Registration Board (ARB) Prescribed Examination [UK & Ireland]
 *   4. norskproven-norway     — Norwegian Language Test (Norskprøven A1–B2 & C1 — HK-dir) [Europe]
 *   5. nzrex-clinical-nz      — New Zealand Registration Examination (NZREX Clinical — MCNZ) [Australia & New Zealand]
 *   6. sdc-qe-singapore       — Singapore Dental Council Qualifying Examination (SDC QE) [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, ministry, and examination board pages on 2026-12-14.
 */
export const WAVE22C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'nbcot-usa',
    slug: 'nbcot-usa',
    shortName: 'NBCOT (USA)',
    fullName: 'NBCOT OTR & COTA Certification Examinations (U.S. Occupational Therapy)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Board for Certification in Occupational Therapy (NBCOT)',
    frequency:
      'Administered daily at Pearson Professional Centers following Authorization to Test (ATT) approval; scores are released on scheduled scoring dates (candidates must test at least 3 days before a score release date)',
    mode: 'online',
    duration:
      '4 hours of examination time (approximately 4 hours 45 minutes total test-center appointment including check-in, mandatory 7-minute Acknowledgment acceptance, optional computer tutorial, and surveys)',
    totalMarks:
      'Scaled pass/fail certification scoring across domain-weighted OTR and COTA Exam Content Outlines published by NBCOT (NCCA-accredited certification programmes)',
    eligibility:
      'U.S.-educated candidates must graduate from an ACOTE-accredited occupational therapy (OTR) or occupational therapy assistant (COTA) program (official final transcript required; Degree Verification Form accepted within 6 months of anticipated graduation in the same calendar year, with scores held until final transcript receipt). Internationally educated occupational therapists must first obtain approval through NBCOT’s Occupational Therapist Eligibility Determination (OTED) process (entry-level OT master’s, or OT bachelor’s plus post-professional OT master’s/doctorate or related-field master’s, including at least 960 fieldwork hours; OTED approval valid for 7 years).',
    websiteUrl: 'https://www.nbcot.org/get-certified',
    costUsd:
      'USD 540 online initial exam application (USD 595 paper application); USD 430 online reapplication; USD 850 international OTED application fee.',
    descriptionEn:
      'NBCOT (USA) administers the National Commission for Certifying Agencies (NCCA)-accredited Registered Occupational Therapist (OTR) and Certified Occupational Therapy Assistant (COTA) national board certification examinations in the United States. Candidates create a free MyNBCOT account, verify eligibility (ACOTE-accredited U.S. OT or OTA graduation, or prior approval through NBCOT’s Occupational Therapist Eligibility Determination [OTED] comparability review requiring at least 960 fieldwork hours and valid for 7 years from approval to take and pass the OTR exam), and submit an online exam application (valid for three months; USD 540 initial online, USD 595 paper, USD 430 online reapplication; OTED review USD 850). Once official final transcripts (or an eligible Degree Verification Form submitted within 6 months of anticipated graduation in the same calendar year, which holds result release until the final transcript arrives) are reviewed (up to 10 business days), NBCOT issues an Authorization to Test (ATT) letter to book a daily computer-based sitting at Pearson Professional Centers. Candidates arrive 30 minutes early with two original signed IDs (including at least one primary government-issued photo ID) matching the ATT first and last name, complete palm-vein biometric check-in, accept the mandatory Acknowledgment within 7 minutes, and complete the 4-hour exam (~4 hours 45 minutes total appointment; breaks keep the exam clock running). Results are posted on scheduled NBCOT score release dates for exams sat at least three days prior; NBCOT emphasizes that national certification is separate from state licensure. This summary is general educational information, not U.S. occupational therapy licensing or immigration advice — verify active exam outlines, fees, and state board licensing rules directly on nbcot.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NBCOT — Get Certified (8-Step OTR & COTA Certification Pathway & NCCA Accreditation)',
        url: 'https://www.nbcot.org/get-certified',
      },
      {
        label: 'NBCOT — Eligibility (ACOTE U.S. Degrees, International OTED, 960 Fieldwork Hours, USD 850 & 7-Year Validity)',
        url: 'https://www.nbcot.org/get-certified/eligibility',
      },
      {
        label: 'NBCOT — Apply for Your Exam (USD 540/595/430 Fees, 3-Month Application Validity, Transcripts & DVF)',
        url: 'https://www.nbcot.org/get-certified/apply',
      },
      {
        label: 'NBCOT — Schedule Your Exam (ATT Letter, Daily Sittings & 3-Day Score Release Cutoff)',
        url: 'https://www.nbcot.org/get-certified/schedule',
      },
      {
        label: 'NBCOT — Take Your Exam (Pearson Professional Centers, 4-Hour Exam & Tutorials)',
        url: 'https://www.nbcot.org/get-certified/take-exam',
      },
      {
        label: 'NBCOT — Exam Day Q&A (30-Minute Arrival, Two IDs, Biometrics, 7-Minute Acknowledgment & Appeals)',
        url: 'https://www.nbcot.org/get-certified/exam-day-qa',
      },
      {
        label: 'NBCOT — Certification Exam Info (Scaled Scoring & Domain Percentages)',
        url: 'https://www.nbcot.org/exam-info',
      },
      {
        label: 'NBCOT — OTR & COTA Exam Outlines (Domain Breakdown)',
        url: 'https://www.nbcot.org/exam-info/exam-outline',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'notce-canada',
    slug: 'notce-canada',
    shortName: 'NOTCE (Canada)',
    fullName: 'National Occupational Therapy Certification Examination (NOTCE — Canada)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Association of Occupational Therapists (CAOT)',
    frequency:
      'Scheduled sittings three times per year (2027 dates: 13 April [reg. 1 Dec 2026–31 Jan 2027], 1–2 September [reg. 1 Jun–15 Jul 2027], and 6–7 December 2027 [reg. 1 Aug–30 Sep 2027], each with a designated technical backup date)',
    mode: 'online',
    duration:
      '4 hours total across two computer-based parts of 2 hours each (200 multiple-choice questions — 100 MCQs per part — built around approximately 40 case studies), taken in person at a Canadian test centre or via live remote proctoring',
    totalMarks:
      'Scaled score range 100–450 (passing scaled score 290; pass mark near 70%, criterion-referenced and not bell-curved; 1 mark per correct answer, 0 for incorrect); results uploaded to CAOT Profile in ~6–8 weeks',
    eligibility:
      'Canadian graduates of an approved entry-level master’s occupational therapy program with university proof of 100% program completion (graduates more than 2 years post-completion and any rewrite candidates require direct written eligibility confirmation from a provincial regulatory organization). Internationally educated occupational therapists (IEOTs) must first complete ACOTRO’s Substantial Equivalency Assessment System (SEAS) and have a Canadian provincial regulatory college confirm eligibility to NOTCE (excludes Quebec, regulated by OEQ). Maximum 3 attempts.',
    websiteUrl: 'https://www.notce-enae.ca/information',
    costUsd:
      'CAD 755.00 plus applicable taxes per registration; optional Manual Re-score CAD 75.00 plus taxes; Appeals CAD 50.00 plus taxes (Reconsiderations free of charge).',
    descriptionEn:
      'NOTCE (Canada) — the National Occupational Therapy Certification Examination administered by the Canadian Association of Occupational Therapists (CAOT) — evaluates the written application of academic knowledge and professional behaviour for entry to occupational therapy practice across Canadian provincial regulatory organizations (excluding Quebec, where OEQ regulates practice; provincial regulators set individual registration and provisional-licence conditions). Candidates sit either an in-person computer-based exam at a Canadian testing centre or a live remote-proctored online exam across three scheduled annual windows (13 April, 1–2 September, and 6–7 December 2027, with strict registration and eligibility deadlines). Offered in both English and French with in-exam language toggling, the 4-hour assessment is divided into two 2-hour parts of 100 multiple-choice questions each (200 MCQs total covering roughly 40 case studies), scored 1 mark per correct response and 0 for incorrect answers on a criterion-referenced scaled score of 100–450 where 290 (near 70%) is passing. Registration costs CAD 755.00 plus taxes (manual re-score CAD 75.00 plus taxes; appeals CAD 50.00 plus taxes), results are posted to the candidate’s CAOT Profile approximately 6–8 weeks after the sitting (with all unsuccessful exams hand-scored a second time), and candidates are limited to three attempts. Graduates of approved Canadian entry-level master’s OT programmes qualify directly via university completion confirmation within two years of graduation, while internationally educated occupational therapists (IEOTs) must first complete ACOTRO’s Substantial Equivalency Assessment System (SEAS) and receive eligibility notification from a provincial regulatory college (no cross-border reciprocity with the U.S. or other countries). This summary is general educational information, not Canadian healthcare licensing or immigration advice — verify active sitting windows, SEAS steps, and provincial college rules directly on notce-enae.ca and with your provincial OT regulator.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CAOT / NOTCE — Examination Information (Eligibility, SEAS, 2027 Dates, CAD 755 Fee, 200-MCQ Format & 3 Attempts)',
        url: 'https://www.notce-enae.ca/information',
      },
      {
        label: 'CAOT / NOTCE — FAQs (Scaled Score 100–450 / 290 Pass, Hand Re-Scoring, Quebec OEQ & Provincial Regulators)',
        url: 'https://www.notce-enae.ca/faqs',
      },
      {
        label: 'CAOT / NOTCE — Official Preparation Resources (Resource Manual, Study Guide & Practice Exam)',
        url: 'https://www.notce-enae.ca/resources',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'arb-prescribed-exam-uk',
    slug: 'arb-prescribed-exam-uk',
    shortName: 'ARB Prescribed Exam',
    fullName: 'Architects Registration Board (ARB) Prescribed Examination (UK)',
    region: 'uk-ireland',
    domain: 'engineering',
    conductingBody: 'Architects Registration Board (ARB)',
    frequency:
      'Transitioning to ARB’s Revised Prescribed Examination expected to launch in spring 2027 (legacy Part 1 & Part 2 Prescribed Examination applications closed 31 August 2026, with final legacy sittings in October 2026)',
    mode: 'online',
    duration:
      'Legacy Part 1 / Part 2 format: remote evidence-based portfolio assessment (up to 100 MB flattened PDFs cited in a Comparative Matrix; 1-hour examiner portfolio review) plus remote Zoom interview if at least half of criteria are met; revised spring 2027 stages to be published at launch',
    totalMarks:
      'Competence-based assessment mapped to ARB criteria (legacy Part 1 and Part 2 required meeting at least half of criteria on portfolio review to proceed to interview, with architectural design representing at least half of examined work; final revised outcomes-based criteria pending spring 2027 launch)',
    eligibility:
      'Intended for applicants seeking UK architect registration who hold overseas or non-recognised UK qualifications rather than ARB-prescribed UK qualifications (RIBA recognition alone does not exempt candidates). Under the closed legacy Part 1 / Part 2 route, Part 1 had to be passed before Part 2, degrees not principally in architecture required a University Mapping Statement, and non-native English speakers needed IELTS 6.5 or higher in every category. Final eligibility rules for the Revised Prescribed Examination will be published when it launches in spring 2027.',
    websiteUrl:
      'https://arb.org.uk/architect-information/applying-for-registration-for-the-first-time/i-hold-overseas-non-recognised-uk-qualifications/changes-to-routes-to-registration/revised-prescribed-exam/',
    costUsd:
      'Legacy fee schedule: GBP 1,950 per part (GBP 300 referral to lead examiner; 25% scrutiny fee on closed incomplete applications); final fees for the Revised Prescribed Examination will be published at its spring 2027 launch.',
    descriptionEn:
      'ARB Prescribed Exam is the statutory UK examination administered by the Architects Registration Board (ARB) providing an equivalence route toward UK architect registration for candidates who do not hold ARB-prescribed qualifications (noting that RIBA recognition outside the EEA does not exempt candidates from ARB examination). Crucially, as of December 2026, ARB has closed its legacy Part 1 and Part 2 Prescribed Examination route — applications closed on 31 August 2026 and the final legacy examinations took place in October 2026 — and is developing a Revised Prescribed Examination aligned with its new outcomes-based framework for architectural education and training, expected to launch in spring 2027 following its 5 August–16 September 2026 public consultation. At launch in spring 2027, ARB will publish final eligibility criteria, assessment stages, fees, and application procedures. Under the retired legacy Part 1 and Part 2 route, the examination cost GBP 1,950 per part (GBP 300 referral to lead examiner), was conducted electronically and remotely via Zoom, required passing Part 1 before Part 2, assessed an evidence-based Comparative Matrix plus up to 100 MB of flattened PDF supporting work (at least two holistic design projects, with architectural design comprising at least half the work and examiners allotted one hour to verify at least half of the criteria before granting an interview), and required IELTS 6.5 in every category for applicants whose first language was not English. This summary is general educational information, not UK professional-registration or immigration advice — confirm the finalised spring 2027 Revised Prescribed Examination rules, fees, and UK registration requirements directly on arb.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ARB — Revised Prescribed Examination (Legacy Closure, Aug–Sep 2026 Consultation & Spring 2027 Launch)',
        url: 'https://arb.org.uk/architect-information/applying-for-registration-for-the-first-time/i-hold-overseas-non-recognised-uk-qualifications/changes-to-routes-to-registration/revised-prescribed-exam/',
      },
      {
        label: 'ARB — Exam Dates (31 August 2026 Legacy Application Cutoff, Final October 2026 Sittings & 25% Scrutiny Fee)',
        url: 'https://arb.org.uk/architect-information/applying-for-registration-for-the-first-time/i-hold-overseas-non-recognised-uk-qualifications/exam-dates/',
      },
      {
        label: 'ARB — Prescribed Examination FAQs & Helpful Hints (Legacy Remote Zoom Format, Comparative Matrix, 100 MB Limit & IELTS 6.5)',
        url: 'https://arb.org.uk/architect-information/applying-for-registration-for-the-first-time/i-hold-overseas-non-recognised-uk-qualifications/the-examination/faqs-helpful-hints/',
      },
      {
        label: 'ARB — Fees Schedule (Legacy GBP 1,950 Per Part & GBP 300 Referral to Lead Examiner)',
        url: 'https://arb.org.uk/architect-information/maintaining-registration/annual-retention-fee/fees/',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'norskproven-norway',
    slug: 'norskproven-norway',
    shortName: 'Norskprøven (Norway)',
    fullName: 'Norwegian Language Test (Norskprøven A1–B2 & C1 — HK-dir)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'Norwegian Directorate for Higher Education and Skills (HK-dir)',
    frequency:
      'Offered up to four times per year at Norwegian municipal test centres (Spring 2027 registration 25–29 Jan 2027, test 8–12 Mar 2027, results 6 Apr 2027; Summer 2027 registration 12–16 Apr 2027, test 18–28 May 2027); never held outside Norway',
    mode: 'online',
    duration:
      'Four modular parts taken together or separately: computer-based Reading and Listening (partly adaptive: two ~7-item pretests + 15–25 main items), computer-based Writing in bokmål or nynorsk (2–3 tasks), and in-person Oral examination (3–4 questions with examiner and rater)',
    totalMarks:
      'A1–B2 test reports CEFR levels A1, A2, B1, or B2 independently across each of the four skills (Writing & Oral registered at A1–A2, A2–B1, or B1–B2; Writing cannot exceed registered level); C1 Higher Academic Level reports Pass (C1) or Not passed',
    eligibility:
      'Aimed at adult candidates aged 18 to 67 (no required course or curriculum) wishing to certify Norwegian proficiency for higher education (Samordna opptak), employment, or statutory requirements. Held exclusively in Norway; candidates living outside Norway may register at designated test centres in Øvre Eiker (Buskerud), Lørenskog (Akershus), or Larvik (Vestfold).',
    websiteUrl: 'https://prove.hkdir.no/en/norwegian-language-test-a1-b2',
    costUsd:
      'Set individually by each Norwegian municipality: typically NOK 400–1,200 per test part, or NOK 1,500–2,500 for all four parts (binding registration; one free attempt for candidates with statutory right and obligation to Norwegian language training).',
    descriptionEn:
      'Norskprøven (Norway) is Norway’s official ALTE Q-mark–audited national Norwegian language examination administered by the Norwegian Directorate for Higher Education and Skills (HK-dir) for study, work, and statutory language documentation. The main A1–B2 examination tests four modular skills that candidates may take together or individually across up to four annual municipal test periods (Spring 2027 registration 25–29 January 2027 for 8–12 March 2027 sittings; Summer 2027 registration 12–16 April 2027 for 18–28 May 2027 sittings), alongside a separate C1 Higher Academic Level examination graded Pass or Not passed. Reading and Listening are taken on PC and are partly adaptive (two ~7-question pretests routing candidates to an easy, intermediate, or hard 15–25-question main test, automatically scored); Writing (bokmål or nynorsk, assessed by at least two trained raters; 3 tasks at A1–A2/A2–B1 and 2 tasks at B1–B2) and Oral communication (dialect permitted; 4 questions at A1–A2 and 3 at higher levels with an examiner and rater) require choosing a target tier (A1–A2, A2–B1, or B1–B2) at registration — candidates can score above their registered band orally but not on the written test. Tests take place solely in Norway (candidates residing abroad may sit at designated centres in Øvre Eiker, Lørenskog, or Larvik), with municipality-set binding fees typically between NOK 400–1,200 per part or NOK 1,500–2,500 for all four parts (one free sitting where statutory language training is mandatory). Transcripts are emailed roughly three weeks after testing, certificates are posted, and higher-education applicants download a signed PDF from the Norwegian Diploma Registry to upload to Samordna opptak (appeals are available for the writing test only). This summary is general educational information, not Norwegian immigration advice — confirm active municipal fees, test periods, and university CEFR requirements directly on prove.hkdir.no.',
    collegesAccepting: [],
    sources: [
      {
        label: 'HK-dir — Norwegian Language Test A1–B2 Overview, Next Registration & ALTE Q-Mark',
        url: 'https://prove.hkdir.no/en/norwegian-language-test-a1-b2',
      },
      {
        label: 'HK-dir — Read About the Test (Four Parts, Raters, Appeals & Conduct Rules)',
        url: 'https://prove.hkdir.no/en/norwegian-language-test-a1-b2/read-about-the-test-norwegian-A1-B2',
      },
      {
        label: 'HK-dir — When Is the Test (2026–2027 National Test Windows & Appeal Deadlines)',
        url: 'https://prove.hkdir.no/en/norwegian-language-test-a1-b2/when-is-the-test-norwegian-language-A1-B2',
      },
      {
        label: 'HK-dir — Register for the Test (18–67 Target Age, Abroad Centres, NOK 400–2,500 Fees & Binding Rules)',
        url: 'https://prove.hkdir.no/en/norwegian-language-test-a1-b2/register-for-the-test-norwegian-a1-b2',
      },
      {
        label: 'HK-dir — Find Your Result (Email Transcript, Posted Certificate & Diploma Registry for Samordna Opptak)',
        url: 'https://prove.hkdir.no/en/norwegian-language-test-a1-b2/find-your-result-norwegian-a1-b2',
      },
      {
        label: 'HK-dir — Norskprøven FAQs (Adaptive Structure, Question Counts, Dialects & NOK 400–2,500 Range)',
        url: 'https://prove.hkdir.no/en/frequently-asked-questions-about-the-norwegian-language-test-a1-b2',
      },
      {
        label: 'HK-dir — Norwegian Language C1 Higher Academic Level (Pass / Not Passed)',
        url: 'https://prove.hkdir.no/en/norwegian-language-c1-higher-academic-level',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'nzrex-clinical-nz',
    slug: 'nzrex-clinical-nz',
    shortName: 'NZREX Clinical (NZ)',
    fullName: 'New Zealand Registration Examination (NZREX Clinical)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Medical Council of New Zealand (Te Kaunihera Rata o Aotearoa)',
    frequency:
      'Scheduled sittings held in Auckland, New Zealand (upcoming confirmed dates: 6 March 2027 and 4 September 2027; applications allocated in order received)',
    mode: 'offline',
    duration:
      '3-hour Objective Structured Clinical Examination (OSCE) rotating across 12 equally weighted clinical stations',
    totalMarks:
      'Pass / Did Not Achieve standard across 12 equally weighted OSCE stations assessed electronically on communication, professionalism, cultural safety, history taking, physical examination, investigations/clinical reasoning, and management (5-year average pass rate 66%; results emailed within 10 working days)',
    eligibility:
      'International medical graduates ineligible for other registration pathways who hold an acceptable primary medical qualification (primary-source verified via ECFMG EPIC / MyIntealth prior to applying), meet MCNZ English requirements (IELTS or OET passed within 2 years of allocated exam date), do not hold NZ special-purpose postgraduate training registration, and passed one prerequisite exam within 5 years of the allocated NZREX date: PLAB Part 1, MCCQE Part I, AMC MCQ, or USMLE Steps 1 & 2 CK (released via FSMB). Passing NZREX Clinical requires securing an accredited PGY1 job offer for provisional general registration.',
    websiteUrl:
      'https://www.mcnz.org.nz/registration/getting-registered/registration-exam-nzrex/',
    costUsd:
      'Effective 1 July 2026 (NZD incl. 15% GST): NZD 860.92 non-refundable application fee (NZD 748.63 excl. GST) + NZD 4,966.94 examination fee (NZD 4,319.08 excl. GST); recount NZD 438.00; resit request NZD 657.01; 6-week withdrawal/transfer fee NZD 438.00.',
    descriptionEn:
      'NZREX Clinical (NZ) is the statutory clinical registration examination administered in Auckland by the Medical Council of New Zealand (Te Kaunihera Rata o Aotearoa) for international medical graduates seeking provisional general registration in Aotearoa New Zealand via the Examinations pathway. Upcoming examinations are scheduled for 6 March 2027 and 4 September 2027, allocated strictly in order of complete applications received by PDF email (forms NZREX1 and NZREX3 for first-time candidates; NZREX4 for repeats, plus a passport photo taken within 4 months). Eligibility requires an acceptable primary medical qualification primary-source verified in advance through ECFMG’s EPIC service (via MyIntealth), valid MCNZ English evidence (IELTS or OET passed within two years of the allocated exam date), and a pass within five years of the allocated exam date in one prerequisite exam: PLAB Part 1, MCCQE Part I, AMC MCQ, or USMLE Steps 1 and 2 CK (transcript sent directly via FSMB). The 3-hour Objective Structured Clinical Examination (OSCE) rotates candidates through 12 equally weighted stations assessing communication, professionalism, cultural safety, history taking, physical examination, investigations/clinical reasoning, and management, with electronic marking and results emailed within 10 working days (MCNZ reports a 66% five-year average pass rate; unsuccessful candidates receive comparative feedback and may request a transcription recount within 10 working days). Effective 1 July 2026 (including 15% GST), fees are NZD 860.92 (non-refundable application fee) and NZD 4,966.94 (examination fee, billed at least three months before the sitting). A pass in NZREX Clinical remains valid for five years from the examination date, and securing a postgraduate year 1 (PGY1) job offer at an accredited New Zealand prevocational training provider is mandatory to obtain provisional general registration and enter the two-year PGY1/PGY2 intern programme. This summary is general educational information, not New Zealand medical-registration or immigration advice — verify active exam allocations, fees, and Immigration New Zealand visa rules directly on mcnz.org.nz.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Medical Council of New Zealand — NZREX Clinical Overview (2027 Dates, 12-Station 3-Hour OSCE, 5-Year Pass Validity & Eligibility)',
        url: 'https://www.mcnz.org.nz/registration/getting-registered/registration-exam-nzrex/',
      },
      {
        label: 'Medical Council of New Zealand — Fees Effective 1 July 2026 (NZD 860.92 Application & NZD 4,966.94 Exam Fee Incl. 15% GST)',
        url: 'https://www.mcnz.org.nz/registration/forms-fees-and-checklists/fees/',
      },
      {
        label: 'Medical Council of New Zealand — Examinations Registration Pathway (PGY1 Job Offer, EPIC Verification & 20-Working-Day Processing)',
        url: 'https://www.mcnz.org.nz/registration/getting-registered/registration-pathways/general-scope/nzrex-clinical-graduates/',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'sdc-qe-singapore',
    slug: 'sdc-qe-singapore',
    shortName: 'SDC QE (Singapore)',
    fullName: 'Singapore Dental Council Qualifying Examination (SDC QE)',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody: 'Singapore Dental Council (SDC)',
    frequency:
      'Main QE schedule: Part 1 in February, Part 2 in February (9–10 days after Part 1), and Part 3 in May; Supplementary QE (if conducted): Part 1 & Part 2 in July and Part 3 in October (subject to change)',
    mode: 'offline',
    duration:
      'Three progressive parts conducted in English: Part 1 (3 biomedical/dental science sections), Part 2 (simulator tooth-preparation and provisional crown restoration), and Part 3 (written clinical essays + clinical dentistry OSCE circuit)',
    totalMarks:
      'Progressive pass progression across Parts 1, 2, and 3 (candidates pay and advance to Part 3 only after passing Parts 1 & 2); Section 15A(4) of the Dentists Regulations limits candidates to 2 attempts, both within 12 months of each other',
    eligibility:
      'Foreign-trained dentists holding a dental degree not listed in the Schedule who meet Category A (offer of employment in Singapore PLUS Singaporean/PR, married to a Singaporean/PR, child of a PR, or recognised higher qualification) OR Category B (full-time MDS student at NUS). Non-native English speakers must meet single-sitting English test thresholds valid for 2 years: IELTS Academic 7.0 in all 4 bands, TOEFL iBT 100 overall with 25 per section (taken before 21 Jan 2026) or 5.0 overall and 5.0 per section (taken on/after 21 Jan 2026), or OET Grade B in all 4 components.',
    websiteUrl:
      'https://www.sdc.gov.sg/for-professionals/registered-dentists/qualifying-examination/',
    costUsd:
      'SGD 750.00 for Part 1 + SGD 1,750.00 for Part 2 (both paid upfront upon approval via e-payment; total SGD 2,500.00 upfront) + SGD 3,000.00 for Part 3 (paid only after passing Parts 1 & 2; total SGD 5,500.00 across all three parts).',
    descriptionEn:
      'SDC QE (Singapore) is the statutory three-part Qualifying Examination conducted in English by the Singapore Dental Council (SDC) for foreign-trained dentists whose basic dental degree is not listed in the statutory Schedule of registrable qualifications. Under Section 15A(4) of the Dentists Regulations, candidates approved to sit the QE are entitled to only two attempts, and both attempts must be taken within 12 months of each other. Eligibility is restricted to Category A candidates (holding a Singapore employment offer plus being a Singapore Citizen/Permanent Resident, married to a Singaporean/PR, a child of a PR, or holding a recognised higher qualification) or Category B candidates (full-time Master of Dental Surgery [MDS] students at NUS). Foreign-trained applicants whose first language is not English must submit single-sitting results valid for two years from the test date: IELTS Academic at least 7.0 in all four components, TOEFL iBT at least 100 overall with 25 in each component (for tests taken before 21 January 2026) or at least 5.0 overall and 5.0 in each component (for tests taken on or after 21 January 2026), or OET Grade B in all four components. The three-part assessment covers Part 1 (three biomedical and dental science sections: Medicine & Surgery/Pharmacology/Dental Materials; Physiology & Anatomy; Biochemistry/Pathology/Microbiology/Oral Biology — proposed Main sitting in February, SGD 750.00), Part 2 (simulator assessment of Class II cavity preparation and crown preparation with provisional crown fabrication — 9–10 days after Part 1, SGD 1,750.00, paid upfront alongside Part 1), and Part 3 (written clinical essays plus an OSCE circuit across nine clinical dental disciplines — May, SGD 3,000.00, payable only after passing Parts 1 and 2; optional Supplementary sittings in July and October). Applications are emailed to SDC@spb.gov.sg with source verification conducted directly with awarding institutions and licensing authorities (processing takes at least two weeks after complete verified submission). This summary is general educational information, not Singapore dental-licensing or immigration advice — confirm active QE sittings, fees, and employment-pass rules directly on sdc.gov.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Singapore Dental Council — Qualifying Examination Overview & Section 15A(4) Two-Attempt / 12-Month Rule',
        url: 'https://www.sdc.gov.sg/for-professionals/registered-dentists/qualifying-examination/',
      },
      {
        label: 'Singapore Dental Council — Criteria for QE (Category A/B & IELTS 7 / TOEFL iBT 100 or 5.0 / OET B)',
        url: 'https://www.sdc.gov.sg/for-professionals/registered-dentists/qualifying-examination/criteria-for-qe/',
      },
      {
        label: 'Singapore Dental Council — Format of QE (Parts 1, 2 Simulator & 3 Clinical Essays + OSCE)',
        url: 'https://www.sdc.gov.sg/for-professionals/registered-dentists/qualifying-examination/format-of-qe/',
      },
      {
        label: 'Singapore Dental Council — QE Fees & Proposed Dates (SGD 750 / 1,750 / 3,000 & Feb/May/Jul/Oct Schedule)',
        url: 'https://www.sdc.gov.sg/for-professionals/registered-dentists/qualifying-examination/qe-fees/',
      },
      {
        label: 'Singapore Dental Council — Apply for QE (Required Documents, Source Verification & 2-Week Processing)',
        url: 'https://www.sdc.gov.sg/for-professionals/registered-dentists/qualifying-examination/apply-for-qe/',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
