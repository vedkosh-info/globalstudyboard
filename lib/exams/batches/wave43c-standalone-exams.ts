import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 43C — 6 Standalone Statutory & Professional Licensure Examinations (339 -> 345 exams)
 * across 6 distinct peer destinations (usa, canada, uk-ireland, australia-nz, europe, india),
 * maintaining exact 5-way parity (345 === 345 === 345 === 345 === 345) across ENTRANCE_EXAMS,
 * EXAM_VALIDITY, local-only supabase/migrations/0006_test_scores.sql, synced
 * supabase/shared-identity/globalstudyboard_site_schema.sql, and built test-score-tracker/catalogue.body.
 *
 *   1. USA — NMTCB Certified Nuclear Medicine Technologist (CNMT) Examination (nmtcb-cnmt-usa)
 *   2. Canada — Canadian Dietetic Registration Examination (CDRE) (cdre-dietetics-canada)
 *   3. UK & Ireland — Association of Taxation Technicians (ATT) Qualification Examinations (att-tax-uk)
 *   4. Australia & New Zealand — Medical Sciences Council of New Zealand (MSC NZ) Online Examination (msc-nz-exam)
 *   5. Europe — European Fellowship of Obstetrics and Gynaecology (EFOG-EBCOG) Examination (efog-ebcog-europe)
 *   6. India — UPSC National Defence Academy and Naval Academy (NDA & NA) Examination (upsc-nda-na-india)
 *
 * Every date, format, fee, threshold, validity rule, jurisdiction disclosure, and URL was verified
 * verbatim against live HTTP 200 English-only Tier-1 HTML and official PDF sources (https=true,
 * isRoot=false, captcha=false, soft404=false, exactMatch=true) on 2026-12-21 in
 * scratch/wave43c-consolidated-provenance.json (35/35 PASS).
 */
export const WAVE43C_STANDALONE_EXAMS: EntranceExam[] = [
  // ── 1. USA — NMTCB Certified Nuclear Medicine Technologist (CNMT) Exam ──────
  {
    id: 'nmtcb-cnmt-usa',
    slug: 'nmtcb-cnmt-usa',
    shortName: 'NMTCB CNMT Exam',
    fullName:
      'Nuclear Medicine Technology Certification Board (NMTCB) Certified Nuclear Medicine Technologist (CNMT) Examination',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Nuclear Medicine Technology Certification Board (NMTCB)',
    frequency:
      'Offered year-round via Computer Adaptive Testing (CAT) at IQT testing centers; applications and payment must be received at least two months before the desired test date, and approved candidates receive a three-month testing cycle (extendable once by three calendar months for USD 100)',
    mode: 'online',
    duration:
      '1 hour and 55 minutes to complete 90 multiple-choice items (including unscored pre-test items) in a classification CAT format; candidates cannot skip questions or return to previous items once submitted',
    totalMarks:
      'Criterion-referenced Pass/Fail classification CAT across five domains—Radiation Physics & Detection (7%), Radiation Safety & Regulations (13%), Pharmaceutical & Radiopharmaceutical Agents (25%), Instrument Operations & Quality Control (15%), and Clinical Procedures (40%)—with no penalty for guessing; preliminary Pass/Fail results are given at the test site, and official score letters with scaled scores are mailed in about three weeks',
    eligibility:
      'All entry-level eligibility standards must be completed within the five-year period immediately following program completion. Candidates must document graduation from an accredited nuclear medicine technology program (Certificate, Associate, Baccalaureate, or Master’s degree) with structured clinical training recognized by an NMTCB-recognized oversight organization such as JRCNMT, CAMRT, or ANZSNM. After a first or second failure, retakes may be requested after two weeks; after a third failure, candidates must complete 45 contact hours of approved coursework (effective January 1, 2027: 5 hours in each of the 5 exam domains = 25 hours plus 20 flexible nuclear-related hours); after six unsuccessful attempts, an approved nuclear medicine technology training program must be completed.',
    websiteUrl: 'https://www.nmtcb.org/exams/nuclear-medicine',
    costUsd:
      'USD 200 nonrefundable examination processing fee (and USD 200 full reactivation fee for a no-show or failing to test within one calendar year of eligibility approval); USD 100 reactivation or one-time three-month extension fee if no appointment is booked in the three-month window; USD 25 IQT rescheduling fee; USD 50 manual rescoring fee within two months; USD 45 returned-check fee; USD 65 CE-audit probation reinstatement fee',
    descriptionEn:
      'NMTCB CNMT Exam is the United States entry-level certification examination for nuclear medicine technologists administered by the NMTCB. Accredited by the National Commission for Certifying Agencies (NCCA) and first administered on September 15, 1978 (with 21,516 active CNMT certificants recorded as of December 18, 2026), the examination runs year-round via Computer Adaptive Testing (CAT) at IQT testing centers. Applications and the nonrefundable USD 200 processing fee must reach NMTCB at least two months ahead of the target test date; once approved, candidates have a three-month testing cycle (extendable once by three calendar months in writing for USD 100, whereas a no-show or failing to sit within one calendar year requires paying the full USD 200 fee). Examinees have 1 hour and 55 minutes to answer 90 multiple-choice items (including unscored pre-test items) distributed across five domains: Clinical Procedures (40%), Pharmaceutical and Radiopharmaceutical Agents (25%), Instrument Operations and Quality Control (15%), Radiation Safety and Regulations (13%), and Radiation Physics and Detection (7%). Questions cannot be skipped or revisited, and there is no penalty for guessing; noiseless battery- or solar-powered non-text-storing calculators are permitted. The classification CAT renders a criterion-referenced Pass/Fail decision—with preliminary results available on site and official score letters mailed approximately three weeks later—and manual rescoring may be requested within two months for USD 50. Entry-level eligibility must be fulfilled within five years of graduating from a recognized nuclear medicine technology program (including programs under JRCNMT, CAMRT, or ANZSNM); candidates may retake two weeks after a first or second failure, must complete 45 contact hours of approved coursework after a third failure (realigned from January 1, 2027 to 5 hours per domain plus 20 flexible nuclear-related hours), and must complete an approved training program after six total failures. Active CNMT certificants renew annually and complete 24 continuing education hours every biennial two-year cycle (non-compliance triggers six-month probation and a USD 65 reinstatement fee, followed by suspension and re-examination if unresolved). This summary provides general educational guidance, not clinical credentialing or state licensing advice — verify current policies, IQT rescheduling cutoffs, and state requirements directly on nmtcb.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NMTCB — Certification Exams Portal (CNMT & Specialty Credential Overview)',
        url: 'https://www.nmtcb.org/exams',
      },
      {
        label: 'NMTCB — Nuclear Medicine Program Graduate Application Instructions (Fees, 90 Qs / 1h 55m, 5-Year Rule, Jan 2027 Retake CE & 24-Hr Biennial CE)',
        url: 'https://www.nmtcb.org/exams/nuclear-medicine',
      },
      {
        label: 'NMTCB — Computer Adaptive Tests (Classification CAT, 90 Items & Five Domain Weightings)',
        url: 'https://www.nmtcb.org/exams/nuclear-medicine/computer-adaptive-tests',
      },
      {
        label: 'NMTCB — Sample Exam Questions (Five-Domain Content Outline Examples)',
        url: 'https://www.nmtcb.org/exams/nuclear-medicine/sample-exam-questions',
      },
      {
        label: 'NMTCB — Policies Directory (Continuing Competence, Certification Renewal & Appeals)',
        url: 'https://www.nmtcb.org/policies',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 2. Canada — Canadian Dietetic Registration Examination (CDRE) ───────────
  {
    id: 'cdre-dietetics-canada',
    slug: 'cdre-dietetics-canada',
    shortName: 'CDRE',
    fullName: 'Canadian Dietetic Registration Examination (CDRE)',
    region: 'canada',
    domain: 'medicine',
    conductingBody:
      'Alliance of Canadian Dietetic Regulatory Bodies (via participating provincial dietetic regulatory bodies)',
    frequency:
      'Administered twice each year in May and November via online remote proctoring through Meazure Learning / ProctorU (with in-person testing-centre requests available by written application before the accommodation deadline); confirmed 2027 sittings are May 13–14, 2027 and November 4–5, 2027',
    mode: 'online',
    duration:
      '4 hours, split into two 2-hour parts with a 15-minute scheduled break between Part I and Part II (candidates may resume after 5 minutes and cannot return to Part I after submitting), covering 185 four-option multiple-choice items (80% independent, 20% case-based)',
    totalMarks:
      'Computer-scored PASS/FAIL with no percentage or numeric grade score reported; the passing score is set according to the difficulty of each question across seven competency categories, with results sent to provincial regulatory bodies within eight weeks',
    eligibility:
      'Required for dietitian registration in every Canadian province except Quebec. Candidates must apply to, meet all registration requirements of, and be deemed eligible (or approved to the Temporary Register, as in Alberta) by their provincial dietetic regulatory body. General requirements include completing a four-year baccalaureate degree in an accredited foods and nutrition program at a Canadian university (or equivalent) and accredited practicum competencies (or equivalent). Candidates are limited to three attempts total; additional education or training may be required after a second failure (mandatory in Ontario before a third attempt), and provincial regulators set eligibility timeframes (four years from eligibility approval in Ontario).',
    websiteUrl: 'https://collegeofdietitians.org/applicants/cdre/',
    costUsd:
      'CAD 750 national CDRE examination fee (increased from CAD 600 beginning with the November 2026 sitting; published at CAD 750 by Alberta and noted as CAD 600 increasing to CAD 750 in November 2026 by Ontario); separate provincial fees apply (e.g., Ontario CAD 185 non-refundable application fee and CAD 55 withdrawal admin fee within 14 days; Alberta CAD 250 Temporary Register fee and CAD 75 CDRE appeal fee; Preparation Guide CAD 75 + tax nullification request fee)',
    descriptionEn:
      'CDRE is the Canadian Dietetic Registration Examination required for dietitian registration in all Canadian provinces except Quebec. Set by national examination committees and approved by the Alliance of Canadian Dietetic Regulatory Bodies, the bilingual (English/French toggle, with an onscreen bilingual lexicon) computer-based examination is delivered twice annually in May and November via online remote proctoring through Meazure Learning and ProctorU (candidates needing an in-person test centre or a French-speaking proctor must submit written requests by their regulator’s deadline). Confirmed 2027 testing windows run May 13–14, 2027 and November 4–5, 2027; for May 2027, Ontario sets complete-application deadlines of January 20, 2027 (non-accredited / Registration Committee review) and April 18, 2027 (accredited / upgrading), with fees due April 25, 2027, while Alberta sets complete-application deadlines of April 20, 2027 (May sitting) and October 13, 2027 (November sitting). The four-hour examination is divided into two two-hour parts separated by a 15-minute break (once Part I is submitted, examinees cannot return to it) and comprises 185 four-option multiple-choice items (80% independent, 20% case-based) spanning seven competency categories: Nutrition Care (25.5%), Population Health Promotion (18%), Food Provision (17%), Management and Leadership (12.5%), Professionalism and Ethics (12%), Communication and Collaboration (8%), and Food and Nutrition Expertise (7%). Scoring is PASS/FAIL based on question difficulty with no percentage grade issued, and provincial colleges receive results within eight weeks. Candidates must first be deemed eligible (or granted temporary registration) by their provincial regulator after completing an accredited four-year foods and nutrition baccalaureate and practicum (or equivalent) and may attempt the CDRE no more than three times (with additional education/training potentially required after a second failure, and Ontario requiring completion within four years of eligibility approval). The examination fee increased from CAD 600 to CAD 750 beginning with the November 2026 sitting, alongside separate provincial application, temporary-register, withdrawal, appeal, or nullification fees (CAD 75 + tax to request nullification, with cost-recovery rewrite fees of CAD 91.80 online or CAD 160.65 at a test centre plus taxes if granted). This summary provides general educational guidance, not Canadian dietetics-registration advice — verify deadlines, fees, and Quebec ODNQ distinctions directly with your provincial regulatory body.',
    collegesAccepting: [],
    sources: [
      {
        label: 'College of Dietitians of Ontario — CDRE (May 13–14, 2027 Dates, 4-Year Eligibility, 3-Attempt Cap & Format)',
        url: 'https://collegeofdietitians.org/applicants/cdre/',
      },
      {
        label: 'College of Dietitians of Ontario — Applicant Fees and Associated Costs (CAD 185, CAD 600 to CAD 750 Nov 2026 & CAD 55 Withdrawal)',
        url: 'https://collegeofdietitians.org/applicants/fees-and-costs/applicant-fees-and-costs/',
      },
      {
        label: 'Alliance / CDO — CDRE Preparation Guide (185-Item Appendix H Blueprint, Scoring, Nullification & 10-Province Directory, PDF)',
        url: 'https://collegeofdietitians.org/wp-content/uploads/2024/10/CDRE-Preparation-Guide.pdf',
      },
      {
        label: 'College of Dietitians of Alberta — CDRE (May 13–14 & Nov 4–5, 2027 Dates, Deadlines & Temporary Register)',
        url: 'https://www.collegeofdietitians.ab.ca/applicants/cdre/',
      },
      {
        label: 'College of Dietitians of Alberta — Applicant Fees (CAD 750 Registration Examination, CAD 250 Temporary Register & CAD 75 Appeal)',
        url: 'https://www.collegeofdietitians.ab.ca/applicants/fees/',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 3. UK & Ireland — Association of Taxation Technicians (ATT) Exams ───────
  {
    id: 'att-tax-uk',
    slug: 'att-tax-uk',
    shortName: 'ATT Exams',
    fullName: 'Association of Taxation Technicians (ATT) Qualification Examinations',
    region: 'uk-ireland',
    domain: 'management',
    conductingBody: 'Association of Taxation Technicians (ATT)',
    frequency:
      'Written Online Exams run twice yearly (May entry opens 16 December, closes last day of February; November entry opens 17 June, closes last day of August; late entry until 19 March / 12 September); confirmed 2027–2028 sittings: 27–29 April 2027 (May 2027), 2–4 November 2027, 25–27 April 2028, and 7–9 November 2028; CBEs run on demand via Prometric',
    mode: 'online',
    duration:
      'Six required exams for the ATT Qualification: three 3-hour-30-minute Online Exams (compulsory Papers 1 and 2 plus one optional paper from Papers 3–6) and three 1-hour (60-minute) Computer Based Examinations (Law 50 questions, Professional Responsibilities & Ethics 50 questions, Principles of Accounting 40 questions)',
    totalMarks:
      'Online Exams (Papers 1–6) require at least 50% of total marks available to pass (May results release in July; November results in January); Computer Based Examinations require at least 60% correct answers (immediate onscreen result, emailed score within 24 hours)',
    eligibility:
      'Residency restriction applies: only residents of the United Kingdom, its Crown Dependencies, or the GCC may register for ATT qualifications (Malta residents may register for the VAT Compliance Diploma non-UK only; ineligible applications are refused and refunded within 28 days). New students must be registered with ATT for at least four months before sitting their first tax exam; ATT student registration is valid for five years with no option to re-register after lapsing. CBE booking opens 21 days after registration acceptance (with a 72-hour wait after an unsuccessful attempt). ATT membership (designatory letters ATT, title Taxation Technician) requires completing the ATT Qualification plus two years of practical tax experience.',
    websiteUrl: 'https://www.att.org.uk/our-tax-qualifications/att-qualification',
    costUsd:
      'Published fees (updated 14 December 2026; reviewed annually effective 1 January): ATT student registration GBP 245 (5 years, non-refundable unless unsuccessful), ATT-CTA Tax Pathway GBP 465 (5 years); Online Exams Papers 1–6 GBP 245 each (exemptions GBP 245 each); late exam entry surcharge GBP 129; CBEs GBP 131 per attempt (exemptions GBP 131 each); mandatory CBE manuals GBP 72 each',
    descriptionEn:
      'ATT Exams are the United Kingdom modular tax examinations administered by the Association of Taxation Technicians. To complete the full ATT Qualification, registered students must hold simultaneously valid passes (or exemptions) in six assessments: two compulsory Certificate Online Exams (Paper 1 Personal Taxation and Paper 2 Business Taxation), one optional Online Exam chosen from four (Paper 3 Business Compliance, Paper 4 Corporate Taxation, Paper 5 Inheritance Tax, Trusts & Estates, or Paper 6 VAT), and three compulsory Computer Based Examinations (Law, Professional Responsibilities & Ethics, and Principles of Accounting). Each written Online Exam lasts 3 hours 30 minutes with a 50% pass mark, delivered in two annual sessions—confirmed for 27–29 April 2027 (May 2027 session, delivered through RM Assessment with Talview remote proctoring; entry opened 16 December 2026, closes last day of February, results July 2027), 2–4 November 2027 (results January 2028), 25–27 April 2028, and 7–9 November 2028—with Access Arrangements due roughly six weeks beforehand (16–18 March 2027 for May 2027) and Special Consideration requests due within 72 hours after sitting. Each 1-hour CBE is booked on demand through Prometric (test centre or remote, starting 21 days after registration acceptance; 72-hour wait before retaking) with a 60% pass threshold across 50 questions in Law, 50 in Professional Responsibilities & Ethics, and 40 in Accounting. Online tax exam passes remain valid for six sessions (three years), while CBE passes remain valid for nine sessions (four and a half years). Strictly enforced residency rules restrict registration to residents of the United Kingdom, its Crown Dependencies, or the GCC (Malta residents may enter the non-UK VAT Compliance Diploma only), and new students must register at least four months before their first written tax exam (registration runs five years with no re-registration once lapsed). Published fees are GBP 245 for ATT student registration (GBP 465 for the ATT-CTA Tax Pathway), GBP 245 per paper for Papers 1–6 (+GBP 129 late entry up to 19 March or 12 September), GBP 131 per CBE attempt, and GBP 72 per required CBE manual. Achieving the ATT Qualification alongside two years of practical tax experience qualifies candidates to apply for ATT membership (Taxation Technician). This summary provides general educational guidance, not UK tax-regulatory or career advice — verify current fees, residency rules, and exam regulations directly on att.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ATT — Examinations Hub (Online Tax Exams, CBEs & Regulations Navigation)',
        url: 'https://www.att.org.uk/examinations',
      },
      {
        label: 'ATT — ATT Qualification (6-Exam Structure, 6-Session / 9-Session Pass Validity & 2-Year Membership Rule)',
        url: 'https://www.att.org.uk/our-tax-qualifications/att-qualification',
      },
      {
        label: 'ATT — About the Examinations (3h 30m Papers, 1h CBE Question Counts, 50%/60% Pass Marks & Re-sits)',
        url: 'https://www.att.org.uk/about-examinations',
      },
      {
        label: 'ATT — Computer Based Examinations (21-Day Setup, Prometric Centre/Remote, 72-Hour Retake & 4.5-Year Validity)',
        url: 'https://www.att.org.uk/computer-based-examinations',
      },
      {
        label: 'ATT — Exam Entry and Key Dates (2027–2028 Timetables, 4-Month Registration Rule & Deadlines)',
        url: 'https://www.att.org.uk/att-exam-entry-and-key-dates',
      },
      {
        label: 'ATT — Exam Noticeboard (May 2027 RM Assessment / Talview Delivery, 16–18 Mar Access & 72-Hour Special Consideration)',
        url: 'https://www.att.org.uk/att-exam-noticeboard',
      },
      {
        label: 'ATT — Fees Schedule (Updated 14 Dec 2026: GBP 245 Papers/Registration, GBP 131 CBEs, GBP 129 Late Entry & GBP 72 Manuals)',
        url: 'https://www.att.org.uk/fees',
      },
      {
        label: 'ATT — Register for All Qualifications (5-Year Non-Renewable Registration & UK/Crown Dependencies/GCC Residency Rule)',
        url: 'https://www.att.org.uk/students/register-all-qualifications',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 4. Australia & New Zealand — MSC NZ Online Examination ──────────────────
  {
    id: 'msc-nz-exam',
    slug: 'msc-nz-exam',
    shortName: 'MSC NZ Online Exam',
    fullName: 'Medical Sciences Council of New Zealand (MSC NZ) Online Examination',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Medical Sciences Council of New Zealand (Te Kaunihera Pūtaiao Hauora o Aotearoa)',
    frequency:
      'Offered four times a year via live online proctoring (Kryterion Inc. / Webassessor); confirmed 2027 testing windows are 1–5 February 2027 (enrolment closes 22 January), 1–5 May 2027 (closes 23 April), 1–5 August 2027 (closes 23 July), and 1–5 November 2027 (closes 22 October)',
    mode: 'online',
    duration:
      '3 hours (180 minutes) maximum examination time (allow 4 hours total including entry checks and post-exam steps) covering 150 four-option multiple-choice questions split 45%–55% (~75 items) on generic competencies and 45%–55% (~75 items) on scope-specific competencies',
    totalMarks:
      'Scored as Successful or Unsuccessful (1 point per correct answer, equal weighting, no negative marking); passing requires a minimum of 75% in EACH of the two sections (generic competencies and scope-specific competencies), with emailed results in about three weeks',
    eligibility:
      'Gazetted pathway to registration under sections 12 and 15 of New Zealand’s Health Practitioners Competence Assurance Act 2003 (HPCA Act), offered solely at the Council’s discretion to Medical Laboratory Scientist (MLS) and Anaesthetic Technician (AT) applicants whose relevant degree/qualification and clinical experience are assessed as not substantially equivalent to New Zealand’s accredited standard (or in some return-to-practice cases). Candidates may take up to three attempts total (first attempt plus two re-sits; further attempts only at the Registrar’s discretion): the first sitting must occur within 12 months of notification, re-sits within 12 months of the first sitting, and (per the Candidate Handbook) with at least a three-month gap between attempts.',
    websiteUrl: 'https://www.mscouncil.org.nz/pre-registration/online-examination',
    costUsd:
      'Published Gazette Fees Notices effective 16 February 2026 (non-refundable, 15% GST): Online Exam Fee NZD 3,394.59 GST inclusive (NZD 2,951.82 GST exclusive) for Medical Laboratory Science and NZD 3,394.60 GST inclusive (NZD 2,951.83 GST exclusive) for Anaesthetic Technology per attempt; separate Internationally Qualified Registration Fee NZD 828.00 GST inclusive (NZD 720.00 GST exclusive)',
    descriptionEn:
      'MSC NZ Online Exam is New Zealand’s gazetted registration examination for Medical Laboratory Scientist and Anaesthetic Technician scopes. Set by Te Kaunihera Pūtaiao Hauora o Aotearoa | Medical Sciences Council of New Zealand under sections 12 and 15 of the Health Practitioners Competence Assurance Act 2003 (HPCA Act), the examination is offered only after the Council assesses an applicant’s science or anaesthetic technology qualification and experience as relevant but not substantially equivalent to an accredited New Zealand qualification (or for select return-to-practice pathways). Conducted strictly in English via real-time online proctoring through Kryterion Inc. (Webassessor), the exam runs four times annually with 2027 testing windows confirmed for 1–5 February, 1–5 May, 1–5 August, and 1–5 November 2027 (enrolments close 22 January, 23 April, 23 July, and 22 October respectively). Examinees have 3 hours (180 minutes) of testing time—allowing 4 hours total for security verification and post-exam procedures—to complete 150 four-option multiple-choice questions (single-topic items and clinical vignettes), balanced 45%–55% across generic competencies (MLS Domains 1–5 / AT Domains 1–4) and 45%–55% across scope-specific competencies (MLS Domain 5A / AT Domain 5). Each correct answer earns one point with no negative marking, and passing requires at least 75% in EACH of the two sections; outcomes are emailed as Successful or Unsuccessful approximately three weeks later following psychometric moderation. Candidates are permitted a maximum of three attempts (first attempt within 12 months of notification, up to two re-sits within 12 months of the first sitting, with the Candidate Handbook noting a minimum three-month gap between attempts and Registrar discretion for any additional sitting). Under Gazette Fees Notices effective 16 February 2026 (non-refundable, 15% GST), each attempt costs NZD 3,394.59 GST inclusive (NZD 2,951.82 excl. GST) for Medical Laboratory Science and NZD 3,394.60 GST inclusive (NZD 2,951.83 excl. GST) for Anaesthetic Technology, separate from the NZD 828.00 GST inclusive internationally qualified registration fee; withdrawals require at least 72 hours’ notice to Webassessor and the Council to avoid forfeiting the pre-paid exam fee. This summary provides general educational guidance, not New Zealand health-registration or immigration advice — verify eligibility, gazetted fees, and HPCA Act policies directly on mscouncil.org.nz.',
    collegesAccepting: [],
    sources: [
      {
        label: 'MSC NZ — Online Examination (HPCA Act Pathway, Kryterion Proctoring & 2027 Quarterly Dates)',
        url: 'https://www.mscouncil.org.nz/pre-registration/online-examination',
      },
      {
        label: 'MSC NZ — Internationally Qualified: How to Register (Equivalence Assessment & Document Checklist)',
        url: 'https://www.mscouncil.org.nz/pre-registration/overseas-trained-how-to-register',
      },
      {
        label: 'MSC NZ — About the Professions (Medical Laboratory Science & Anaesthetic Technician Scopes)',
        url: 'https://www.mscouncil.org.nz/pre-registration/about-the-professions',
      },
      {
        label: 'MSC NZ — Online Examinations Candidate Handbook (May 2025 — 150 MCQs, 75% per Section, 72-Hr Withdrawal & 3-Month Gap, PDF)',
        url: 'https://www.mscouncil.org.nz/assets_mlsb/Uploads/20250901_MSC-exam-candidate-handbook-2025.pdf',
      },
      {
        label: 'MSC NZ — How to Enrol in the Online Exam (Portal Enrolment & Payment Workflow, PDF)',
        url: 'https://www.mscouncil.org.nz/assets_mlsb/Uploads/20250626_MSC_How-to-enrol-in-the-online-exam.pdf',
      },
      {
        label: 'MSC NZ — Online Examination Policy v3 (Effective Feb 2026 — 3-Attempt Cap, 12-Month Rules & Appendix 1 Scoring, PDF)',
        url: 'https://www.mscouncil.org.nz/assets_mlsb/Uploads/20260128-MSC-Online-Examination-v3.pdf',
      },
      {
        label: 'MSC NZ — Medical Laboratory Science Fees Gazette Notice Effective 16 Feb 2026 (NZD 3,394.59 Online Exam & NZD 828 Registration)',
        url: 'https://www.mscouncil.org.nz/resources-and-publications/effective-16-feb-2026-fees-payable-to-te-kaunihera-putaiao-hauora-o-aotearoa-the-medical-sciences-council-of-new-zealand-for-the-profession-of-medical-laboratory-science',
      },
      {
        label: 'MSC NZ — Anaesthetic Technology Fees Gazette Notice Effective 16 Feb 2026 (NZD 3,394.60 Online Exam & NZD 828 Registration)',
        url: 'https://www.mscouncil.org.nz/resources-and-publications/effective-16-feb-2026-fees-payable-to-te-kaunihera-putaiao-hauora-o-aotearoa-the-medical-sciences-council-of-new-zealand-for-the-profession-of-anaesthetic-technology',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 5. Europe — EFOG-EBCOG Examination (Obstetrics & Gynaecology) ───────────
  {
    id: 'efog-ebcog-europe',
    slug: 'efog-ebcog-europe',
    shortName: 'EFOG-EBCOG Exam',
    fullName: 'European Fellowship of Obstetrics and Gynaecology (EFOG-EBCOG) Examination',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'European Board and College of Obstetrics and Gynaecology (EBCOG, UEMS Section of Obstetrics and Gynaecology)',
    frequency:
      'Part 1 KBA runs at least once a year online via Remotely and Virtually Invigilated Exam (RIVE) with two 2027 dates confirmed—13 March 2027 and 28 August 2027 (applications open, first come, first served); Part 2 OSCE runs in person at least once a year in late Autumn (the latest published date was 19 December 2026 in Dublin, Ireland; check ebcog.eu for the next one)',
    mode: 'both',
    duration:
      'Part 1 KBA: two 3-hour computer-based online papers (6 hours total in one day—Obstetrics and Gynaecology), each comprising 30 Extended Matching Questions (3 scenarios each = 90 items) and 35 Single Best Answer questions (125 items/paper, 250 total). Part 2 OSCE: in-person clinical exam of at least 10 ten-minute stations (1 minute reading time before each station)',
    totalMarks:
      'Part 1 KBA: 1 mark per correct answer with no negative marking; pass mark set via the modified Angoff method and BOTH papers must be passed individually (results emailed in 2–3 weeks). Part 2 OSCE: standard-set via the modified Rothman’s method; candidates must pass at least 75% of active stations AND meet or exceed the sum of all station pass marks',
    eligibility:
      'Open to European and non-European medical doctors in English, subject to EBCOG Examination Standing Committee verification of a primary medical degree, listing on the home country’s Register of Medical Practitioners (licence to practise), clinical experience/training evidence, good standing, and a declaration regarding disciplinary status. Candidates may sit Part 1 after completing at least 3 years in their national Obstetrics and Gynaecology training programme (no cap on Part 1 attempts); Part 2 may be attempted from six months before completing nationally recognised training after passing Part 1, and must be passed within 3 years of becoming eligible for Part 2 or Part 1 must be re-sat.',
    websiteUrl: 'https://ebcog.eu/exam/',
    costUsd:
      'Examination fees are notified annually per sitting on ebcog.eu (not fixed in the 2026 Examination Document); rejected applications incur 50% fee retention, withdrawals before closing credit 50% toward the next exam (no cash refund), and post-closing withdrawals receive no refund (except documented exceptional circumstances where 50% credit may be considered); a separate certificate/shipping payment applies after passing both parts',
    descriptionEn:
      'EFOG-EBCOG Exam is the two-part European fellowship examination in Obstetrics and Gynaecology administered by EBCOG under UEMS. Conducted in English and open to European and non-European medical doctors across EBCOG’s network of 37 European member national societies, the assessment comprises an online Part 1 Knowledge Based Assessment (KBA) and an in-person Part 2 Objective Structured Clinical Examination (OSCE). Part 1 KBA is delivered via Remotely and Virtually Invigilated Exam (RIVE) software—with two 2027 dates open on a first-come, first-served basis: 13 March 2027 and 28 August 2027—featuring two three-hour papers in one day (Obstetrics and Gynaecology), each pairing 30 three-scenario Extended Matching Questions (90 items) and 35 Single Best Answer questions (125 items per paper, 250 total) with no negative marking; modified Angoff standard-setting applies, both papers must be passed individually, and results are emailed within two to three weeks. Part 2 OSCE takes place in person in late Autumn (the latest published date was 19 December 2026 in Dublin, Ireland) across at least 10 ten-minute stations (plus 1 minute reading time each) evaluating article/presentation critique, basic and complex technical skills, clinical decision-making, and communication using simulators, standardised patients, and examiners; modified Rothman’s standard-setting requires passing at least 75% of active stations and meeting the summed station pass marks. Candidates need a primary medical degree, national medical registration, and evidence of good standing, may sit Part 1 after at least three years of national Obstetrics and Gynaecology training (unlimited Part 1 attempts), and may enter Part 2 from six months before completing nationally recognised training after passing Part 1—but must pass Part 2 within three years of becoming eligible or re-sit Part 1. Examination fees are announced annually per sitting on ebcog.eu (rejected applications retain 50%, pre-closing withdrawals receive 50% credit toward the next exam, and post-closing withdrawals are non-refundable), with separate certificate payment due in mid-February following mid-January pass notifications. EBCOG explicitly states that passing both parts confers the European Fellow of Obstetrics and Gynaecology (EFOG-EBCOG) title and certificate and does NOT confer or imply a licence to practise obstetrics or gynaecology in any European or non-European country. This summary provides general educational guidance, not European medical-licensing advice — verify current sitting fees, Part 2 venues, and national specialist recognition directly on ebcog.eu.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EBCOG — EFOG-EBCOG Fellowship Exam (13 Mar & 28 Aug 2027 Part 1 KBA RIVE, 19 Dec 2026 Dublin OSCE & FAQs)',
        url: 'https://ebcog.eu/exam/',
      },
      {
        label: 'EBCOG — Applications Now Open: 2027 EFOG-EBCOG Part 1 KBA Exam (28 Sep 2026 Announcement)',
        url: 'https://ebcog.eu/applications-now-open-2027-efog-ebcog-part-1-kba-exam/',
      },
      {
        label: 'EBCOG — Information for EFOGs (Non-Licensure Disclosure, Mid-January Results & Certificate Delivery)',
        url: 'https://ebcog.eu/information-for-efogs/',
      },
      {
        label: 'EBCOG — EFOG-EBCOG Examination Document 2026 (250-Item Part 1, 10-Station OSCE, 3-Year Part 2 Rule, Angoff/Rothman & Refunds, PDF)',
        url: 'https://ebcog.eu/wp-content/uploads/2026/05/FINAL-EFOG-EBCOG-Examination-Document-2026.pdf',
      },
    ],
    lastVerified: '2026-12-21',
    contentUpdated: '2026-12-25',
  },

  // ── 6. India — UPSC National Defence Academy & Naval Academy (NDA & NA) ─────
  {
    id: 'upsc-nda-na-india',
    slug: 'upsc-nda-na-india',
    shortName: 'UPSC NDA & NA',
    fullName:
      'Union Public Service Commission (UPSC) National Defence Academy and Naval Academy (NDA & NA) Examination',
    region: null,
    domain: 'general',
    conductingBody: 'Union Public Service Commission (UPSC)',
    frequency:
      'Conducted twice annually in offline (pen-and-paper OMR) mode across examination centres in India: NDA & NA (I), 2027 (Notice No. 3/2027 NDA-I: notified 2 December 2026, closes 22 December 2026 at 6:00 p.m., exam 11 April 2027 [1 day]); per UPSC Annual Calendar 2027, NDA & NA (II), 2027 is scheduled for notification 12 May 2027, closing 1 June 2027, and exam 19 September 2027 (1 day)',
    mode: 'offline',
    duration:
      'Two objective-type written papers—Mathematics (2 hours 30 minutes) and General Ability Test (2 hours 30 minutes)—followed for written qualifiers by the two-stage Services Selection Board (SSB) Intelligence and Personality Test (Stage II runs over 4 days)',
    totalMarks:
      '1,800 marks total: Written Examination 900 marks (Mathematics 300 + General Ability Test 600 [Part A English 200 + Part B General Knowledge 400]) plus SSB Test/Interview 900 marks; one-third (0.33) negative marking per wrong or multi-marked objective answer, 0 penalty for blank items',
    eligibility:
      'Unmarried male and female candidates meeting statutory nationality criteria (citizen of India, subject of Nepal, or specified eligible migrants). For NDA & NA (I), 2027 (159th NDA Course and 121st Indian Naval Academy Course commencing 1 January 2028; approximately 394 provisional vacancies: 370 male, 24 female), candidates must be born not earlier than 1 July 2008 and not later than 1 July 2011. Educational qualification: Class 12 pass (10+2 pattern or equivalent) for NDA Army Wing; Class 12 pass with Physics, Chemistry, and Mathematics for NDA Air Force and Naval Wings and the 10+2 Cadet Entry Scheme at the Indian Naval Academy (Class 12 appearing students may also apply, with proof submitted by 24 December 2027 for NDA-I 2027). Online applications are filed at upsconline.nic.in using URN, Common Application Form (CAF), and the Examination Specific Module.',
    websiteUrl:
      'https://www.upsc.gov.in/active-examinations/national-defence-academy-and-naval-academy-examination-i-2027/',
    costUsd:
      'INR 100 examination fee (Net Banking, Visa/Master/RuPay debit or credit card, or UPI); exempted for Female, SC, and ST candidates, and specified wards of serving or ex-JCOs, NCOs, and ORs studying in Military or Sainik Schools (no fee exemption for OBC/EWS candidates); non-refundable and cannot be held in reserve for any other examination',
    descriptionEn:
      'UPSC NDA & NA is India’s twice-yearly national entrance examination for the National Defence Academy and Indian Naval Academy. Administered by the Union Public Service Commission (UPSC) in pen-and-paper objective OMR mode across examination centres nationwide, the examination selects unmarried male and female Class 12 candidates for the Army, Navy, and Air Force wings of the NDA and the 10+2 Cadet Entry Scheme at the Indian Naval Academy (INA). Under Examination Notice No. 3/2027 NDA-I (notified 2 December 2026; applications close 22 December 2026 at 6:00 p.m.; written exam 11 April 2027), approximately 394 provisional vacancies (370 male, 24 female—Army 208, Navy 42, Air Force 120 across Flying, Technical, and Non-Technical Ground Duties, plus 24 at the Naval Academy) are notified for the 159th NDA Course and 121st INAC starting 1 January 2028, while UPSC’s Annual Calendar 2027 schedules NDA & NA (II), 2027 for notification on 12 May 2027 (closing 1 June 2027) and examination on 19 September 2027. The 900-mark written stage comprises Paper I Mathematics (2.5 hours, 300 marks) and Paper II General Ability Test (2.5 hours, 600 marks: Part A English 200 marks and Part B General Knowledge 400 marks covering Physics, Chemistry, General Science, Social Studies, Geography, and Current Events); Mathematics and GAT Part B are set bilingually in English and Hindi, calculators and logarithmic tables are barred, and wrong or multi-marked answers attract one-third (0.33) negative marking with zero penalty for unanswered questions. Written qualifiers advance to the 900-mark two-stage Services Selection Board (SSB) Intelligence and Personality Test (Stage I OIR and PP&DT screening; Stage II four-day interview, GTO tasks, psychology tests, and conference), bringing the grand total to 1,800 marks. For NDA-I 2027, candidates must be born between 1 July 2008 and 1 July 2011 (inclusive) and hold—or be appearing for—Class 12 (10+2) for Army Wing or Class 12 with Physics, Chemistry, and Mathematics for Air Force, Navy, and INA. Applicants register at upsconline.nic.in via Universal Registration Number (URN), Common Application Form (CAF), and the Examination Specific Module, paying INR 100 (Female, SC, ST, and specified Military/Sainik School wards exempt; OBC/EWS pay full fee; non-refundable and non-reservable). This summary provides general educational guidance, not official UPSC recruitment or eligibility advice — verify current notifications, vacancy revisions, and medical standards directly on upsc.gov.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UPSC — Active Examination: NDA & NA Examination (I), 2027 (Notice No. 03/2027, 22 Dec 2026 Closing & 11 Apr 2027 Exam)',
        url: 'https://www.upsc.gov.in/active-examinations/national-defence-academy-and-naval-academy-examination-i-2027/',
      },
      {
        label: 'UPSC — Examination Notice No. 3/2027 NDA-I (394 Vacancies, Age/10+2 Eligibility, INR 100 Fee, 1,800-Mark Scheme & 0.33 Penalty, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/09/Notif-NDANA-I-27-Engl-02122027.pdf',
      },
      {
        label: 'UPSC — Programme of Examinations Annual Calendar 2027 (NDA & NA (I) 11 Apr & (II) 19 Sep 2027, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf',
      },
      {
        label: 'UPSC — Official Examination Calendar Hub',
        url: 'https://www.upsc.gov.in/examination-calendar/',
      },
      {
        label: 'UPSC — Active Examinations Directory',
        url: 'https://www.upsc.gov.in/active-examinations/',
      },
    ],
    lastVerified: '2026-12-21',
  },
];
