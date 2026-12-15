import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 19C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 195 -> 201 exams):
 *   1. bsb-bar-training-assessments — BSB Bar Training Centralised Assessments & TQL Route [UK & Ireland]
 *   2. polish-matura                — Polish Matura (Egzamin Maturalny — Formula 2023) [Europe]
 *   3. exac-canada                  — Examination for Architects in Canada (ExAC) [Canada]
 *   4. inbde-usa                    — Integrated National Board Dental Examination (INBDE) [USA]
 *   5. ave-australasia              — Australasian Veterinary Examination (AVE — AVBC) [Australia & New Zealand]
 *   6. nat-test-japanese            — Japanese Language NAT-TEST [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, ministry, and examination board pages on 2026-12-13.
 */
export const WAVE19C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'bsb-bar-training-assessments',
    slug: 'bsb-bar-training-assessments',
    shortName: 'BSB Bar Assessments',
    fullName: 'BSB Bar Training Centralised Assessments & Transferring Qualified Lawyer Assessments (England & Wales)',
    region: 'uk-ireland',
    domain: 'law',
    conductingBody: 'Bar Standards Board (BSB)',
    frequency:
      'Minimum of two opportunities per year for Vocational Bar Training assessments delivered by BSB-authorised AETOs (BPP University is currently the sole AETO authorised to register Transferring Qualified Lawyers)',
    mode: 'both',
    duration:
      'Modular assessments spanning centralised exams set and marked by the BSB plus locally set AETO assessments (covering Civil Litigation, Criminal Litigation, Evidence and Sentencing, Professional Ethics, Advocacy, Conference Skills, Drafting, Legal Research, and Opinion Writing)',
    totalMarks:
      'Transferring Qualified Lawyers with outstanding BTT Part A requirements have a maximum of three attempts at equivalent Law Conversion Module assessments; TQLs with outstanding BTT Part B requirements — or applying afresh for assessments assigned by the Authorisations Team — have unlimited resit attempts within a five-year period (the former Bar Transfer Test held its final sitting in Spring 2021)',
    eligibility:
      'Vocational Bar training requires completing the academic component, joining one of the four Inns of Court (10 qualifying sessions before Call), and English fluency; Transferring Qualified Lawyer (TQL) applications are currently accepted only with an authorised pupillage offer starting before 1 January 2029, a tenancy or employment offer requiring an England & Wales Bar practising certificate, or legal qualification in Switzerland, Norway, Iceland, or Liechtenstein.',
    websiteUrl:
      'https://www.barstandardsboard.org.uk/training-qualification/becoming-a-barrister/vocational-component.html',
    descriptionEn:
      'BSB Bar Assessments are the Bar Standards Board (BSB) vocational and Transferring Qualified Lawyer exams for aspiring barristers in England and Wales. The vocational component of Bar training — delivered by Authorised Education and Training Organisations (AETOs) as a one-part full-time/part-time course, a two-part pathway, or an integrated law degree — combines centralised assessments set and marked by the BSB with locally set AETO assessments, delivered either in person or remotely with Equality Act 2010 reasonable-adjustment duties shared between the BSB and AETOs. Before starting vocational training, candidates must meet the academic component, demonstrate English fluency, and join one of the four Inns of Court (which Calls candidates to the Bar after passing vocational training and completing ten qualifying sessions). Qualified lawyers transferring from another jurisdiction or approved England & Wales regulator (Transferring Qualified Lawyers, or TQLs) complete Law Conversion Module assessments and/or Vocational Bar Training assessments in place of the retired Bar Transfer Test (whose final sitting ran in Spring 2021): TQLs with outstanding BTT Part A requirements complete equivalent Law Conversion Module assessments (Public Law, Law of the European Union, Criminal Law, Obligations I/II, Land Law, Equity and Trusts, English Legal System) within a maximum of three attempts, whereas TQLs with outstanding BTT Part B requirements (equivalent Advocacy, Civil Litigation, Criminal Litigation, Evidence and Sentencing, and Professional Ethics assessments) — as well as TQLs applying afresh for any assessments assigned by the Authorisations Team (which may include additional modules such as Another Area of Legal Study, Conference Skills, Drafting, Legal Research, and Opinion Writing) — have unlimited resit attempts within a five-year period across a minimum of two annual Vocational Bar Training opportunities (BPP University is currently the sole AETO authorised to register TQL applicants for Vocational Bar Training assessments). Under the BSB’s current backlog-reduction pause, initial TQL eligibility forms are reviewed within five working days only for applicants holding an authorised pupillage offer starting before 1 January 2029, a tenancy or legal-employment offer requiring a Bar practising certificate, or qualification in Switzerland, Norway, Iceland, or Liechtenstein; complete TQL applications take around 12–16 weeks to assess (application fee GBP 610 for England & Wales Approved Regulator lawyers or GBP 1,810 for regulators outside England & Wales; a GBP 250 administration fee may apply to withdrawn TQL applications seeking a refund). This summary is general educational information, not UK legal or regulatory advice — confirm current AETO assessment fees, TQL reopening updates, and Call rules directly on barstandardsboard.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Bar Standards Board (BSB) — Vocational Component of Bar Training (AETOs, Inns & Centralised Assessments)',
        url: 'https://www.barstandardsboard.org.uk/training-qualification/becoming-a-barrister/vocational-component.html',
      },
      {
        label: 'BSB — Accessibility of the BSB’s Centralised Assessments (In-Person/Remote Delivery & Equality Act 2010)',
        url: 'https://www.barstandardsboard.org.uk/training-qualification/becoming-a-barrister/bar-training-who-does-what/accessibility-of-the-bsb-s-centralised-assessments.html',
      },
      {
        label: 'BSB — Transferring Lawyers (TQL Eligibility Criteria & Application Pause Notice)',
        url: 'https://www.barstandardsboard.org.uk/training-qualification/becoming-a-barrister/transferring-lawyers.html',
      },
      {
        label: 'BSB — Transferring Lawyer Applications (5-Working-Day Eligibility Form, 12–16 Week Assessment & TQL Fees)',
        url: 'https://www.barstandardsboard.org.uk/training-qualification/becoming-a-barrister/transferring-lawyers/transferring-lawyer-applications.html',
      },
      {
        label: 'BSB — Transferring Lawyers with Outstanding BTT Requirements (Post-2021 Equivalent Modules, 3-Attempt & 5-Year Rules)',
        url: 'https://www.barstandardsboard.org.uk/training-qualification/becoming-a-barrister/transferring-lawyers/tqls-with-outstanding-btt-requirements.html',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'polish-matura',
    slug: 'polish-matura',
    shortName: 'Polish Matura',
    fullName: 'Polish Matura Examination (Egzamin Maturalny — Formula 2023)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'Central Examination Board (Centralna Komisja Egzaminacyjna — CKE, Poland)',
    frequency:
      'Annual national examination with three windows: Main Term (2027: 4–31 May), Additional Term for OKE-approved medical/unforeseen cases (2027: 1–16 June), and Resit Term (2027: 23–24 August)',
    mode: 'offline',
    duration:
      'Multi-day written and oral national secondary leaving assessment comprising two compulsory oral exams (Polish and modern foreign language), three compulsory basic-level written exams (Polish, Mathematics, and modern foreign language or Latin), plus one compulsory additional extended/bilingual written exam (and up to five optional additional subjects)',
    totalMarks:
      'Requires at least 30% of points on every compulsory oral and basic-level written exam plus sitting at least one additional subject at extended or bilingual level (vocational technik diploma holders are exempt from the compulsory additional subject in 2027); written results report percentages and national percentiles (oral results report percentages only)',
    eligibility:
      'Graduates of 4-year general upper-secondary schools (liceum ogólnokształcące), 5-year technical schools (technikum), stage-II sectoral vocational schools, external-exam secondary graduates, IB-diploma holders from Polish international divisions, and holders of foreign secondary credentials that do not directly entitle Polish university admission (2027 declaration deadline: 7 February 2027 via school/OKE or ziu.gov.pl).',
    websiteUrl:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/o-egzaminie/',
    costUsd:
      'Free for first and second attempts of a subject at the same level; non-refundable PLN 50 gross per subject/part/level applies to third or subsequent sittings or previously declared unattended additional subjects (2027 payment window: 1 January–7 March 2027).',
    descriptionEn:
      'Polish Matura (Egzamin Maturalny) is Poland’s national upper-secondary leaving and university-admission examination administered by CKE. Overseen by the Central Examination Board (Centralna Komisja Egzaminacyjna — CKE) and regional examination boards (OKE) under Formula 2023 aligned to the 2024 core curriculum, Matura serves three statutory roles: assessing core-curriculum mastery, certifying upper-secondary competence in Polish, mathematics, and a chosen foreign language, and replacing separate university entrance exams for Polish higher-education admissions. To earn the maturity certificate (świadectwo dojrzałości) in 2027, candidates must score at least 30% on every compulsory paper — two unlevelled oral exams (Polish and a modern foreign language) and three basic-level written exams (Polish, Mathematics, and either a modern foreign language or Latin; candidates choosing written Latin do not take the oral foreign-language/Latin paper) — and sit at least one additional subject at extended or bilingual level (plus up to five further optional additional subjects across sciences, humanities, languages, computer science, business and management, or dance history; graduates holding a technician vocational diploma are exempt from the compulsory additional paper in 2027). Declarations for 2027 are due by 7 February 2027 on paper or electronically via the ZIU portal (ziu.gov.pl). The 2027 Main Term runs 4–31 May 2027 (written 4–24 May; oral Polish on scheduled dates 7–29 May; oral foreign/minority languages 6–31 May), followed by an OKE-approved Additional Term (1–16 June 2027) and a single-subject Resit Term (written 23 August, oral 24 August 2027). First and second attempts per subject and level are free; a non-refundable PLN 50 gross fee per paper applies to third or later attempts or previously declared unattended additional papers (payable 1 January–7 March 2027, or by 31 March 2027 with OKE/CKE approval in documented cases). Certificates issue on 9 July 2027 (main/additional terms) and 10 September 2027 (resits), displaying percentage scores, written percentile ranks, and Polish/European Qualifications Framework levels. This summary is general educational information — confirm annual subject bulletins and university admission formulas directly on cke.gov.pl and target university portals.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Central Examination Board (CKE Poland) — Egzamin Maturalny Portal',
        url: 'https://cke.gov.pl/egzamin-maturalny/',
      },
      {
        label: 'CKE Poland — Egzamin Maturalny Formula 2023 Overview (2027 Dates, 30% Threshold, ZIU & PLN 50 Fee Rules)',
        url: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/o-egzaminie/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'exac-canada',
    slug: 'exac-canada',
    shortName: 'ExAC (Canada)',
    fullName: 'Examination for Architects in Canada (ExAC)',
    region: 'canada',
    domain: 'engineering',
    conductingBody: 'Regulatory Organizations of Architecture in Canada (ROAC)',
    frequency:
      'Administered once per year on two consecutive days simultaneously across all Canadian provinces and the Northwest Territories',
    mode: 'offline',
    duration:
      'Two consecutive days covering four examination sections written in pencil-and-paper format (HB lead refills permitted) in either English or French with no dictionaries or translation software',
    totalMarks:
      'Non-public cut score per section established post-sitting via Angoff-based panels of experienced architects (MCQ part computer-marked; open-ended part marked independently by at least two trained architects); three consecutive annual attempts to pass all four sections',
    eligibility:
      'Intern architects in good standing with one of the Regulatory Organizations of Architecture in Canada (ROAC) holding full CACB certification (provisional certification is not eligible) with at least 2,800 Canadian Experience Record Book hours approved or submitted with supervising architect and mentor sign-off by the annual deadline (no per-category IAP minimums).',
    websiteUrl: 'https://www.exac.ca/en/examination/',
    costUsd:
      'CAD 250 for any one section, CAD 500 for two sections, CAD 750 for three sections, or CAD 1,000 for all four sections (plus applicable taxes in Quebec, British Columbia, and Manitoba only), payable to your registering licensing authority.',
    descriptionEn:
      'ExAC (Canada) is the Examination for Architects in Canada, the national architectural licensure exam governed by ROAC across Canada. Overseen by the Regulatory Organizations of Architecture in Canada (ROAC) and administered once per year over two consecutive days simultaneously across all Canadian provinces and the Northwest Territories, the ExAC is a pencil-and-paper exam (mechanical pencils with HB lead refills permitted) written in either English or French without dictionaries or translation software. To qualify, candidates must hold Intern status in good standing with a ROAC provincial or territorial licensing authority with full CACB certification (provisional certification does not qualify) and have at least 2,800 Internship in Architecture Program (IAP) experience hours recorded in their Canadian Experience Record Book — allocated across any combination of IAP categories with no per-category minimums — either already approved or submitted with both supervising architect and mentor sign-off by the published submission deadline (for example, June 30, 2026 for the 2026 sitting). Code reference items for the 2026 sitting use the National Building Code of Canada (2020 edition) and the National Energy Code of Canada for Buildings (2020 edition). Registration runs through the candidate’s home licensing authority (such as OAQ or OAA) at CAD 250 per section or CAD 1,000 for all four sections (taxes apply in Quebec, British Columbia, and Manitoba only), with an eligibility acknowledgement sent within 30 days and an authorisation letter ~3 weeks before testing. Passing scores are set post-sitting via Angoff-based architect panels (not publicly released), with multiple-choice answers machine-scored and open-ended responses evaluated by at least two trained architects (and a third if divergent). Candidates have three consecutive annual attempts to pass all four sections — failing to register the following year or being absent counts as a fail — after which all four sections must be rewritten as a first-time candidate. This summary is general educational information, not Canadian licensing or immigration advice — verify active sitting dates and provincial registration rules directly on exac.ca and your provincial architectural regulator.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ExAC — Examination Overview (Annual Two-Day Pencil-and-Paper Format Across Canada)',
        url: 'https://www.exac.ca/en/examination/',
      },
      {
        label: 'ExAC — Eligibility (ROAC Intern Status, Full CACB Certification & 2,800 Experience Hours)',
        url: 'https://www.exac.ca/en/examination/eligibility/',
      },
      {
        label: 'ExAC — Choice of Language (English or French, No Dictionaries/Translation Software)',
        url: 'https://www.exac.ca/en/examination/choice-of-language/',
      },
      {
        label: 'ExAC — Retaking the Exam (Three Consecutive Attempts Across Four Sections & Absence Rule)',
        url: 'https://www.exac.ca/en/examination/retaking-the-exam/',
      },
      {
        label: 'ExAC — Registration Procedure and Fees (CAD 250–1,000 & Provincial Tax Scope)',
        url: 'https://www.exac.ca/en/registration/registration-procedure-and-fees/',
      },
      {
        label: 'ExAC — Passing Score (Angoff Standard Setting & Non-Public Cut Scores)',
        url: 'https://www.exac.ca/en/results/passing-score/',
      },
      {
        label: 'ExAC — Frequently Asked Questions (No Category Minimums, NBC/NECB 2020 & Dual Architect Marking)',
        url: 'https://www.exac.ca/en/faq/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'inbde-usa',
    slug: 'inbde-usa',
    shortName: 'INBDE (USA)',
    fullName: 'Integrated National Board Dental Examination (INBDE)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Joint Commission on National Dental Examinations (JCNDE) and ADA Department of Testing Services',
    frequency:
      'Appointments scheduled directly through Prometric 60 to 90 days before the desired test date at authorised test centres across the United States, U.S. territories, and Canada (not offered in Quebec, Canada)',
    mode: 'online',
    duration:
      'Two-day written, cognitive dental problem-solving examination at Prometric test centres integrating 10 Foundation Knowledge areas and 65 clinical content areas across Diagnosis and Treatment Planning, Oral Health Management, and Practice and Profession',
    totalMarks:
      'Reported as Pass or Fail via DENTPIN approximately three to four weeks after testing (no guessing penalty; includes unscored experimental items; failing candidates receive remediation performance feedback; USD 65 score audit within 30 days)',
    eligibility:
      'Dental licensure candidates with a unique DENTPIN applying to the JCNDE (candidates who attended a dental school not accredited by CODA must submit an INBDE Certification of Eligibility signed by their school dean or registrar); accepted across all U.S. states and territories.',
    websiteUrl: 'https://jcnde.ada.org/inbde',
    descriptionEn:
      'INBDE (USA) is the Integrated National Board Dental Examination, the U.S. national written dental licensure exam overseen by JCNDE and ADA DTS. Administered by the Joint Commission on National Dental Examinations (JCNDE), an independent agency of the American Dental Association, in collaboration with the Department of Testing Services (DTS), the INBDE replaces the former NBDE Part I and Part II examinations and is accepted in all U.S. states and territories as fulfilling all or part of written dental licensure requirements. Spanning two testing days at Prometric centres across the United States, its territories, and Canada (note that JCNDE states the INBDE is no longer offered in Quebec, Canada), the exam integrates biomedical, behavioral, and clinical sciences across 10 Foundation Knowledge areas and 65 clinical content areas grouped into three clinical sections — Diagnosis and Treatment Planning, Oral Health Management, and Practice and Profession — including side-by-side patient-box case items. Candidates first create or confirm a personal identification number (DENTPIN), review the INBDE Candidate Guide, submit any ADA testing-accommodation requests electronically before testing, and apply to JCNDE (exam fees are strictly non-refundable and non-transferable; candidates from dental schools not accredited by the Commission on Dental Accreditation [CODA] must also submit an INBDE Certification of Eligibility signed by their dean or registrar). Once JCNDE emails eligibility confirmation, candidates schedule with Prometric 60 to 90 days ahead and bring two original current IDs whose names match the application exactly (Prometric rescheduling/cancellation at least 24 hours ahead costs USD 50 for 30+ business days, USD 70 for 5–29 business days, or USD 150 for 1–4 business days; no-shows or arriving 30 minutes late forfeit the full fee). Results issue in approximately three to four weeks via DENTPIN as Pass or Fail with no penalty for guessing (USD 65 audit available within 30 days, reported in 4–6 weeks; DTS queries: 800.232.1694). This summary is general educational information, not U.S. dental-licensing or immigration advice — confirm current examination fees, state dental board rules, and Candidate Guide regulations directly on jcnde.ada.org/inbde.',
    collegesAccepting: [],
    sources: [
      {
        label: 'JCNDE (ADA) — Integrated National Board Dental Examination (INBDE) Overview, Prometric Fees & Audit',
        url: 'https://jcnde.ada.org/inbde',
      },
      {
        label: 'JCNDE — Prepare for the INBDE (Test Centers, ID Matching & Test-Day Rules)',
        url: 'https://jcnde.ada.org/inbde/inbde-prepare',
      },
      {
        label: 'JCNDE — Apply for the INBDE (DENTPIN, ADA Accommodations, Non-CODA Certification & Scheduling)',
        url: 'https://jcnde.ada.org/inbde/inbde-apply',
      },
      {
        label: 'JCNDE — INBDE Scores (Pass/Fail Reporting, 3–4 Week Timeline & No Guessing Penalty)',
        url: 'https://jcnde.ada.org/inbde/inbde-results',
      },
      {
        label: 'JCNDE — INBDE History & Purpose (10 Foundation Knowledge Areas, 65 Clinical Areas & Patient-Box Format)',
        url: 'https://jcnde.ada.org/inbde/inbde-history',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'ave-australasia',
    slug: 'ave-australasia',
    shortName: 'AVE (AVBC)',
    fullName: 'Australasian Veterinary Examination (AVE — Australia & New Zealand)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australasian Veterinary Boards Council (AVBC)',
    frequency:
      'Step 1 Eligibility Assessment required before Step 2; Step 2 Preliminary (MCQ) normally held one day each April (next sitting: Friday 16 April 2027, applications close Monday 1 February 2027); Step 3 Final (Clinical) held over five days usually in November (optional mid-year session at AVEC discretion)',
    mode: 'online',
    duration:
      'Three-step pathway: Step 1 Eligibility Assessment; Step 2 one-day secure computer-delivered Preliminary MCQ (Paper 1 Base Knowledge + Paper 2 Clinical Reasoning); Step 3 five-day practical Final Clinical Examination (currently held at The University of Queensland)',
    totalMarks:
      'Passing Step 2 Preliminary MCQ (three failures require a two-year wait and AVE Committee counselling) allows advancing to Step 3 Final Clinical, which must be attempted within three years and completed within five years of passing the MCQ; passing grants the AVE Certificate in Veterinary Science for full registration applications across Australia and New Zealand',
    eligibility:
      'Overseas-qualified veterinarians whose qualifications are not recognised directly by Australian State/Territory Veterinary Boards or the Veterinary Council of New Zealand, holding at least a 4-year primary veterinary degree/diploma from an AVMA ECFVG-listed or World List of Universities school, good-standing registration/eligibility, and valid in-person AVBC English Language Standards (3-year test validity; online/at-home English tests not accepted).',
    websiteUrl:
      'https://avbc.asn.au/for-veterinarians/australasian-veterinary-examination/',
    costUsd:
      'AUD 515 AVE Eligibility Assessment (credit card), AUD 3,620 Preliminary MCQ Exam (AUD 3,635 overseas direct deposit; AUD 905 withdrawal fee >4 weeks prior), and AUD 9,325 Full Clinical Exam (AUD 9,340 overseas direct deposit; AUD 2,331.25 withdrawal fee >12 weeks prior), plus cost-recovery supplementary clinical fees.',
    descriptionEn:
      'AVE (AVBC) is the Australasian Veterinary Examination, a three-step statutory assessment for overseas-qualified veterinarians in Australia and New Zealand. Administered by the Australasian Veterinary Boards Council (AVBC), the pathway serves overseas-qualified veterinarians whose veterinary qualifications are not directly recognised by Australian State or Territory Veterinary Boards or the Veterinary Council of New Zealand. Step 1 (Eligibility Assessment, AUD 515 by credit card) verifies a primary veterinary degree or diploma of at least four years from an AVMA ECFVG-listed or World List of Universities school, good-standing veterinary registration or eligibility in the country of study or practice, and compliance with AVBC English Language Standards across four pathways (recognised countries: Australia, Canada, New Zealand, Republic of Ireland, South Africa, UK, and USA; approved in-person English tests only — online/at-home tests are not accepted, and TOEFL iBT requires single-sitting scores of Listening 24, Reading 24, Writing 27, Speaking 23 on the traditional 0–30 scale). Step 2 (Preliminary MCQ Examination, AUD 3,620 domestic/credit card or AUD 3,635 overseas direct deposit) is a one-day secure computer-delivered exam normally held each April (next sitting Friday, 16 April 2027; applications close Monday, 1 February 2027) across Melbourne, Sydney, Brisbane, Perth, Auckland, London, Dubai, New Delhi, and Singapore, testing Base Knowledge (Paper 1) and Clinical Reasoning (Paper 2); failed candidates resit both papers, and three failures trigger a mandatory two-year wait plus AVE Committee counselling. Step 3 (Final Clinical Examination, AUD 9,325 domestic/credit card or AUD 9,340 overseas direct deposit; supplementary exams charged on cost recovery) runs over five days — usually in November at an Australian veterinary school (currently The University of Queensland) — assessing on-the-spot case diagnosis, treatment regimens and control plans, animal handling, and basic surgical procedures; it must be attempted within three years and completed within five years of passing the MCQ while holding valid three-year English test results. Passing yields the AVE Certificate in Veterinary Science, enabling full registration applications in any Australian state/territory or New Zealand and subsequent AVBC migration skills assessment (enquiries: ave@avbc.asn.au). This summary is general educational information, not Australian/New Zealand migration or veterinary-board registration advice — verify current fees, English standards, and handbooks directly on avbc.asn.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'AVBC — Australasian Veterinary Examination (AVE) Overview & Registration Scope',
        url: 'https://avbc.asn.au/for-veterinarians/australasian-veterinary-examination/',
      },
      {
        label: 'AVBC — AVE Step 1: Eligibility Assessment (4-Year Degree, Good Standing & English Standards)',
        url: 'https://avbc.asn.au/for-veterinarians/australasian-veterinary-examination/australasian-veterinary-examination-step-1/',
      },
      {
        label: 'AVBC — AVE Step 2: Preliminary MCQ Exam (16 April 2027 Sitting, Venues & 3-Failure 2-Year Wait)',
        url: 'https://avbc.asn.au/for-veterinarians/australasian-veterinary-examination/australasian-veterinary-examination-step-2/',
      },
      {
        label: 'AVBC — AVE Step 3: Final Clinical Exam (5 Days, 3-Year Attempt / 5-Year Completion Rules)',
        url: 'https://avbc.asn.au/for-veterinarians/australasian-veterinary-examination/australasian-veterinary-examination-step-3/',
      },
      {
        label: 'AVBC — Schedule of Fees (AUD 515 Eligibility, AUD 3,620 MCQ & AUD 9,325 Clinical)',
        url: 'https://avbc.asn.au/schedule-of-fees/',
      },
      {
        label: 'AVBC — English Language Standards (Four Pathways, In-Person Rule & TOEFL iBT Australia Scale)',
        url: 'https://avbc.asn.au/avbc-english-language-standards/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'nat-test-japanese',
    slug: 'nat-test-japanese',
    shortName: 'NAT-TEST',
    fullName: 'Japanese Language NAT-TEST',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'Administration Committee of Senmon Kyouiku Publishing Co. (Tokyo)',
    frequency:
      'Held six times per year worldwide through country Regional Offices (Levels 5 and 3 sit in the morning; Levels 1, 2, and 4 sit in the afternoon)',
    mode: 'offline',
    duration:
      'Five JLPT-aligned levels (Level 5 to Level 1): Level 5 ~105 min (25+50+30), Level 4 ~125 min (30+60+35), Level 3 ~140 min (30+70+40), Level 2 ~155 min (105+50), Level 1 ~165 min (110+55); listening length varies slightly by test',
    totalMarks:
      'Tests Grammar/Vocabulary, Reading Comprehension, and Listening Comprehension across five levels matching JLPT N5–N1 (Level 4 / 4Q aligns with CEFR A2); PDF Score Report with section diagnostics issued within three weeks, plus a mailed photo Certificate of Proficiency for passers',
    eligibility:
      'Non-native Japanese speakers preparing for Japanese language schools, university admission, or JLPT benchmarking; candidates register through their country’s Regional Office (or unified China portal) and present valid photo ID matching their Admission Ticket.',
    websiteUrl: 'https://nat-test.jp/en/about.html',
    descriptionEn:
      'Japanese Language NAT-TEST is an international five-level Japanese proficiency exam held six times a year across country Regional Offices. Administered by the Administration Committee of Senmon Kyouiku Publishing Co. (Shinjuku-ku, Tokyo, Japan), it descends from the Japanese Language Achievement Test for Non-Native Speakers held since 1988 and conforms closely to the guidelines and question formats of the Japanese-Language Proficiency Test (JLPT) across five difficulty levels — from Level 5 (equivalent to JLPT N5) through Level 4 (4Q, equivalent to CEFR A2), Level 3, Level 2, and Level 1 (equivalent to JLPT N1) — while running six times per year rather than twice per year. Candidates answer on paper mark sheets using dark pencils (HB or B) across Grammar/Vocabulary, Reading Comprehension, and Listening Comprehension: Levels 5 and 3 typically run in the morning (Level 5: 25 min kanji/vocabulary + 50 min grammar/reading + ~30 min listening; Level 3: 30 + 70 + ~40 min), while Levels 1, 2, and 4 run in the afternoon (Level 4: 30 + 60 + ~35 min; Level 2: 105 min language knowledge/reading + ~50 min listening; Level 1: 110 + ~55 min; question booklets may not be removed from the room). Application deadlines and registration fees vary by country and test site (China uses a single nationwide registration schedule with downloadable A4 Admission Tickets two weeks before testing, whereas offices outside China mail or email photo Admission Tickets 1–2 weeks ahead). Every examinee receives a detailed PDF Score Report within three weeks of the test date, and passing candidates also receive a mailed Certificate of Proficiency with their photograph. This summary is general educational information, not Japanese immigration or university-admission advice — confirm local sitting fees, deadlines, and institutional acceptance directly on nat-test.jp and with receiving Japanese institutions.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Japanese Language NAT-TEST — About the Exam (Five JLPT-Aligned Levels, CEFR A2 & Senmon Kyouiku Administration)',
        url: 'https://nat-test.jp/en/about.html',
      },
      {
        label: 'Japanese Language NAT-TEST — Overview of the Examination Process (Timings, Mark-Sheet Rules & 3-Week Results)',
        url: 'https://nat-test.jp/en/schedule.html',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
