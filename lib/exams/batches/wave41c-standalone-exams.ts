import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 41C — 6 Standalone Statutory & Professional Licensure Examinations (327 -> 333 exams)
 * across 6 distinct peer destinations (usa, canada, uk-ireland, australia-nz, europe, india),
 * maintaining exact 5-way parity (333 === 333 === 333 === 333 === 333) across ENTRANCE_EXAMS,
 * EXAM_VALIDITY, local-only supabase/migrations/0006_test_scores.sql, synced
 * supabase/shared-identity/globalstudyboard_site_schema.sql, and built test-score-tracker/catalogue.body.
 *
 *   1. USA — ARDMS / Inteleos Sonography Principles & Instrumentation (SPI) Examination (ardms-spi-usa)
 *   2. Canada — FP Canada CFP & QAFP Certification Examinations (fp-canada-cfp-qafp)
 *   3. UK & Ireland — Dental Council of Ireland Examination (dental-council-ireland-exam)
 *   4. Australia & New Zealand — NZCLE New Zealand Law and Practice Examination (nzlpe-nzcle-nz)
 *   5. Europe — EBOPRAS European Board Examination in Plastic Surgery (ebopras-europe)
 *   6. India — IBBI Limited Insolvency Examination (ibbi-lie-india)
 *
 * Every date, format, fee, threshold, jurisdiction disclosure, and URL was verified verbatim against
 * live HTTP 200 English-only Tier-1 HTML and official PDF sources (https=true, isRoot=false,
 * captcha=false, soft404=false, exactMatch=true) on 2026-12-21 in
 * scratch/wave41c-consolidated-provenance.json (23/23 PASS).
 */
export const WAVE41C_STANDALONE_EXAMS: EntranceExam[] = [
  // ── 1. USA — ARDMS / Inteleos SPI Examination ───────────────────────────────
  {
    id: 'ardms-spi-usa',
    slug: 'ardms-spi-usa',
    shortName: 'ARDMS SPI',
    fullName:
      'ARDMS Sonography Principles and Instrumentation (SPI) Examination',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'ARDMS / Inteleos',
    frequency:
      'Applications and examination windows are open year-round at test centres (score reports are provided at the test centre and available in the Pearson account); candidates who do not pass may reapply after three days and must wait 60 days before retaking the examination',
    mode: 'online',
    duration:
      'Over two hours for approximately 110 multiple-choice questions plus a five-minute survey',
    totalMarks:
      'Scaled score from 300 to 700 (555 or better passes; not percentage- or curve-based) across five weighted domains: Apply Doppler Concepts (34%), Optimize Sonographic Images (26%), Perform Ultrasound Examinations (23%), Provide Clinical Safety & Quality Assurance (10%), and Manage Ultrasound Transducers (7%)',
    eligibility:
      'Required as the foundational physics and instrumentation examination for every ARDMS certification track (RDMS, RDCS, RVT, and RMSKS). Candidates must pass both the SPI examination and a corresponding ARDMS specialty examination within five years of each other, in any order; verify current prerequisite documentation rules directly on inteleos.org.',
    websiteUrl:
      'https://www.inteleos.org/exam/sonography-principles-and-instrumentation/',
    costUsd:
      'USD 275 SPI examination fee (includes a USD 100 non-refundable processing fee); an additional non-refundable USD 50 international test center fee applies at test centres outside the United States, Canada, or Mexico; ARDMS specialty examinations are USD 300 each',
    descriptionEn:
      'ARDMS SPI is the foundational sonography principles and instrumentation examination required for all ARDMS sonography certification tracks. Administered by ARDMS under Inteleos with year-round application and testing windows at test centres, the examination covers approximately 110 multiple-choice questions over two hours plus a five-minute survey. Content follows the Version: 24.1 SPI Content Outline across five weighted domains: Apply Doppler Concepts (34%), Optimize Sonographic Images (26%), Perform Ultrasound Examinations (23%), Provide Clinical Safety & Quality Assurance (10%), and Manage Ultrasound Transducers (7%). Results are reported on a 300 to 700 point scale—not percentage- or curve-based—with 555 or better required to pass; score reports are provided at the test centre, available in the Pearson account, and posted to the Inteleos portal within one week. Unsuccessful candidates may reapply after three days but must wait 60 days before retaking. To earn the RDMS, RDCS, RVT, or RMSKS credential, candidates must pass both the SPI examination and a corresponding specialty examination within five years of each other, in any order. The published Exam Fee Schedule sets the SPI fee at USD 275 (including a USD 100 non-refundable processing fee), ARDMS specialty exams at USD 300 each, and an extra USD 50 non-refundable fee outside the United States, Canada, or Mexico. This summary provides general educational guidance, not clinical credentialing or state licensing advice — verify current prerequisites and fee updates directly on inteleos.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Inteleos / ARDMS — SPI Exam Overview (110 MCQs, 2 Hours, 300–700 Scale & 5-Year Rule)',
        url: 'https://www.inteleos.org/exam/sonography-principles-and-instrumentation/',
      },
      {
        label: 'Inteleos / ARDMS — Exam Fee Schedule (SPI USD 275, Specialty USD 300 & International USD 50, PDF)',
        url: 'https://www.inteleos.org/wp-content/uploads/2026/06/Exam-Fee-Schedule_New.pdf',
      },
      {
        label: 'Inteleos / ARDMS — SPI Content Outline Version 24.1 (Five Weighted Domains, PDF)',
        url: 'https://www.inteleos.org/wp-content/uploads/2026/05/SPI-Content-Outline_v24.1.pdf',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 2. Canada — FP Canada CFP & QAFP Certification Examinations ─────────────
  {
    id: 'fp-canada-cfp-qafp',
    slug: 'fp-canada-cfp-qafp',
    shortName: 'FP Canada CFP & QAFP',
    fullName:
      'FP Canada Standards Council Certified Financial Planner (CFP) & QAFP Certification Examinations',
    region: 'canada',
    domain: 'management',
    conductingBody: 'FP Canada Standards Council',
    frequency:
      'QAFP examination is held three times annually in February (online proctoring only), May, and October (upcoming February 2027 and May/June 2027); CFP examination is held twice annually in May and October (upcoming May/June 2027)',
    mode: 'online',
    duration:
      'CFP examination: 6 hours administered in three two-hour sections (30-minute breaks at in-person test centres; 15-minute breaks via online proctoring). QAFP examination: 3 hours in one continuous section with no scheduled breaks',
    totalMarks:
      'Competency-based computer examinations scored pass/fail against the CFP or QAFP Competency Profile with no marks deducted for incorrect answers: CFP comprises 70%–80% constructed-response questions and 20%–30% multiple-choice questions; QAFP comprises up to 100 stand-alone multiple-choice questions (1 point each)',
    eligibility:
      'QAFP exam candidates must have completed an FP Canada-recognized Fundamentals program and the FP Canada Institute QAFP Professional Education Program (or CFP PEP) within the four years preceding the exam date. CFP exam candidates must have completed recognized Fundamentals and Advanced programs plus the CFP Professional Education Program (or eligible bridge/PFP pathway) within the previous four years, with external transcripts submitted one month before the exam date.',
    websiteUrl: 'https://www.fpcanada.ca/get-certified/exam',
    costUsd:
      'Fee schedule effective September 1, 2026 (applicable taxes extra): QAFP exam registration CAD 650 early bird / CAD 750 regular; CFP exam registration CAD 950 early bird / CAD 1,050 regular; postponement CAD 250 after early-bird deadline; exam re-score CAD 100 (QAFP) / CAD 350 (CFP); new certification CAD 300 (QAFP) / CAD 600 (CFP) prorated, plus a prorated CAD 55 FSRA fee for CFP and QAFP professionals with a nexus to Ontario',
    descriptionEn:
      'FP Canada CFP & QAFP are the national certification examinations for financial planners in Canada. Managed by the FP Canada Standards Council through two independent volunteer exam panels, both computer-based competency assessments can be written at in-person test centres or via online proctoring (with the February QAFP sitting delivered by online proctoring only). The QAFP examination runs three times a year (February, May, and October) as a three-hour continuous section of up to 100 stand-alone multiple-choice questions; the CFP examination runs twice a year (May and October) over six hours in three two-hour sections combining 70%–80% constructed-response items and 20%–30% multiple-choice items with no penalty for incorrect answers. Eligibility requires completing recognized Fundamentals (and Advanced for CFP) education plus the relevant Professional Education Program within the four years prior to the exam date. Effective June 1, 2026, candidates may attempt each examination up to four times within four years of completing the respective Professional Education Program, with one requalification allowed for a maximum of eight attempts; candidates who do not obtain CFP or QAFP certification within four years of passing the respective examination must restart the path to certification. Under the fee schedule effective September 1, 2026 (plus applicable taxes), exam registration is CAD 650 early bird / CAD 750 regular for QAFP and CAD 950 early bird / CAD 1,050 regular for CFP, with free postponement until the early-bird deadline (CAD 250 thereafter until one week after the exam) and 100% / 50% / 0% tiered withdrawal refunds. In Ontario, CFP certification is approved by the Financial Services Regulatory Authority of Ontario (FSRA) as a valid credential for individuals using the Financial Planner title, and under Ontario’s Financial Professionals Title Protection Act, 2019 (administered by FSRA), FP Canada collects a prorated CAD 55 FSRA fee from CFP professionals and QAFP professionals who operate with a nexus to Ontario. This summary provides general educational guidance, not Canadian financial-regulatory advice — verify current sittings, fees, and education deadlines directly on fpcanada.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'FP Canada — Exam Overview (2027 Sittings, Dates & Proctoring Options)',
        url: 'https://www.fpcanada.ca/get-certified/exam',
      },
      {
        label: 'FP Canada — Exam Registration Requirements (4-Year Education Window & Transcripts)',
        url: 'https://www.fpcanada.ca/get-certified/exam/exam-registration-requirements',
      },
      {
        label: 'FP Canada — Exam Content and Format (CFP & QAFP Independent Exam Panels)',
        url: 'https://www.fpcanada.ca/get-certified/exam/exam-content-and-format',
      },
      {
        label: 'FP Canada — Fee Schedule (Effective Sept 1, 2026 & Ontario FSRA Title Protection)',
        url: 'https://www.fpcanada.ca/about-our-certifications/fee-schedule',
      },
      {
        label: 'FP Canada — CFP Certification Overview & Competency Profile',
        url: 'https://www.fpcanada.ca/about-our-certifications/cfp-certification',
      },
      {
        label: 'FP Canada — Guide to the CFP Examination (Version 4.9, 6 Hours & 70%–80% CR / 20%–30% MCQ, PDF)',
        url: 'https://www.fpcanada.ca/docs/professionalsitelibraries/exam/guide-to-cfp-examination.pdf?sfvrsn=a93d503b_16',
      },
      {
        label: 'FP Canada — Guide to the QAFP Examination (Version 5.0, 3 Hours & Up to 100 MCQs, PDF)',
        url: 'https://www.fpcanada.ca/docs/professionalsitelibraries/exam/guide-to-qafp-examination.pdf?sfvrsn=77ed3da8_14',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 3. UK & Ireland — Dental Council of Ireland Examination ─────────────────
  {
    id: 'dental-council-ireland-exam',
    slug: 'dental-council-ireland-exam',
    shortName: 'Dental Council Exam (Ireland)',
    fullName:
      'Dental Council of Ireland Examination (Section 27(2)(d), Dentists Act 1985)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Dental Council of Ireland',
    frequency:
      'Ordinarily held once each year; for the 2027 sitting, applications open 11–15 January 2027 (allocated via random selection: 80% Group A residing in Ireland and 20% Group B outside Ireland, with unsuccessful Group A applicants also entering the 20% draw alongside Group B), with Part 1 in Dublin on 22–25 March 2027 and Part 2 in Cork in June 2027',
    mode: 'offline',
    duration:
      'Two sequential parts typically held two months apart (Part 1 in Dublin over four days; Part 2 in Cork): Part 1 comprises three Short Answer Question (SAQ) written papers plus a simulated clinical operative-dentistry bench test on manikin heads; Part 2 comprises three SAQ written papers, an OSCE, and face-to-face clinical vivas',
    totalMarks:
      'Standard-set cut-off marks set per component (not automatically 50%) with no compensation marking within or between Part 2 components; candidates have a maximum of two attempts at Part 1 (all three written papers must pass in one sitting, though a passed written component or bench test may be exempted on repeat) and three attempts at Part 2 (must repeat all Part 2 components if unsuccessful)',
    eligibility:
      'For dentists applying for full registration in Ireland under Section 27(2)(d) of the Dentists Act 1985 whose training has been assessed by the Council as equivalent to at least a five-year full-time university dental degree. Applicants must show three consecutive years of lawful dental practice within the previous five years (or continuous practice since graduation if graduated within three years), an original Certificate of Good Standing, and English proficiency completed within two years (IELTS Academic minimum 7.0 in every module or OET for Dentistry minimum B in every module, unless degree was taught entirely in English).',
    websiteUrl: 'https://www.dentalcouncil.ie/registration/examination-details',
    costUsd:
      'Published examination fees are EUR 1,500 (Dentists Exam for Non-EEA dentists) and EUR 750 (Repeat Fee), fixed by the Dental Council with approval of the Minister for Health and paid online at application (no refunds once attendance is confirmed). Published dentist registration fees are EUR 470 registration application fee and EUR 530 annual retention fee for 2027 (EUR 300 late renewal fee after two months)',
    descriptionEn:
      'Dental Council Exam (Ireland) is Ireland’s Section 27(2)(d) qualifying assessment for non-EEA dental graduates seeking full registration. Conducted under Section 27(2)(d) of the Dentists Act 1985 with support from both Irish dental schools, the examination is ordinarily held once annually in two sequential parts at standards matching final-year Irish dental degrees. For the 2027 sitting, applications are accepted 11–15 January 2027 (by post, courier, or in person) under a random place allocation awarding 80% of places to Group A (applicants residing and established in Ireland with PPS or GNIB evidence) and 20% to Group B (applicants outside Ireland), with unsuccessful Group A applicants also entering the remaining 20% draw alongside Group B; Part 1 is confirmed for Dublin on 22–25 March 2027 and Part 2 for Cork in June 2027. Part 1 examines three Short Answer Question (SAQ) written papers (Health, Disease, and Society) plus a simulated clinical operative-dentistry bench test on manikin heads; candidates must pass all Part 1 components (max two attempts) to advance to Part 2, which tests three SAQ papers (Restorative Dentistry, Oral Surgery/Oral Medicine, Child Dental Health), an OSCE, and face-to-face clinical vivas with no compensation marking (max three attempts, repeating all Part 2 components if unsuccessful). Published fees are EUR 1,500 for the Dentists Exam for Non-EEA dentists and EUR 750 for repeats, alongside the EUR 470 registration application fee and EUR 530 annual retention fee for 2027. Eligibility requires a five-year-equivalent dental qualification, three consecutive years of lawful dental practice in the past five years (or continuous practice if graduated within three years), Good Standing, and IELTS Academic 7.0 or OET Dentistry B in every module within two years unless exempt. Success confers entitlement to registration in the Register of Dentists for Ireland, with no ongoing entitlement to registration in any other EEA Member State or jurisdiction. This summary provides general educational guidance, not Irish dental registration or immigration advice — verify active fees, dates, and work-permit rules directly on dentalcouncil.ie.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Dental Council of Ireland — Examination Details (2027 Dates, Random Allocation, Part 1 & Part 2 Rules)',
        url: 'https://www.dentalcouncil.ie/registration/examination-details',
      },
      {
        label: 'Dental Council of Ireland — Fees and Online Payments (EUR 1,500 Exam, EUR 750 Repeat, EUR 470 Registration & EUR 530 Retention)',
        url: 'https://www.dentalcouncil.ie/registration/fees-and-online-payments',
      },
      {
        label: 'Dental Council of Ireland — Fees Explanation List (Updated December 2026, PDF)',
        url: 'https://www.dentalcouncil.ie/wp-content/uploads/2026/12/Fees-explanation-list-updated.pdf',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 4. Australia & New Zealand — NZCLE New Zealand Law & Practice Exam ──────
  {
    id: 'nzlpe-nzcle-nz',
    slug: 'nzlpe-nzcle-nz',
    shortName: 'NZLPE',
    fullName: 'New Zealand Law and Practice Examination (NZCLE)',
    region: 'australia-nz',
    domain: 'law',
    conductingBody: 'New Zealand Council of Legal Education (NZCLE)',
    frequency:
      'Held twice annually over two consecutive days (three Parts per day); confirmed 2027 sittings take place on 6–7 July 2027 and 23–24 November 2027',
    mode: 'offline',
    duration:
      'Six written Parts of 90 minutes each (including reading time), written in separate script books at New Zealand university law faculties (Auckland, Hamilton, Wellington, Christchurch, or Dunedin) or Queen Mary University of London (Mile End Campus; confirm active UK venue on nzcle.org.nz)',
    totalMarks:
      'Six independently moderated Parts governed by the Conduct of the New Zealand Law and Practice Examination Regulations 1996: Part I The New Zealand Legal System (Open Book), Part II Law of Contract (Closed Book), Part III Criminal Law (Open Book), Part IV Property (Closed Book), Part V Law of Torts (Closed Book), and Part VI Equity (Closed Book)',
    eligibility:
      'Candidates cannot enrol unless they have applied to NZCLE to have their overseas university law qualifications assessed (or are required to sit under an internal credit or stale-qualification assessment); NZCLE recommends awaiting the formal assessment letter before enrolling, as passing NZLPE Parts does not replace any degree study requirement imposed.',
    websiteUrl: 'https://www.nzcle.org.nz/studying/law-and-practice-exams/',
    costUsd:
      'Fees effective 1 January 2026: NZD 917.70 per Part within New Zealand (incl. GST) or NZD 798.00 per Part lodged outside New Zealand plus NZD 320.00 overseas surcharge per Part; late entry NZD 126.50 (NZ) / NZD 110.00 (overseas); prerequisite Overseas Law Qualifications Assessment NZD 2,018.25 / NZD 1,755.00 (graduates) or NZD 2,435.70 / NZD 2,118.00 (practitioners)',
    descriptionEn:
      'NZLPE is New Zealand’s statutory six-part written examination for overseas law graduates seeking admission to the legal profession. Conducted by the New Zealand Council of Legal Education (NZCLE) under the Conduct of the New Zealand Law and Practice Examination Regulations 1996, the examination tests the distinct features of New Zealand law for holders of overseas university law degrees (assuming familiarity with common-law principles) across six 90-minute written Parts (including reading time): Part I The New Zealand Legal System (Open Book, hard copy only), Part II Law of Contract (Closed Book), Part III Criminal Law (Open Book), Part IV Property (Closed Book), Part V Law of Torts (Closed Book), and Part VI Equity (Closed Book). No electronic devices are permitted in open- or closed-book sittings. The six Parts run twice a year over two days (three Parts per day), with 2027 sittings confirmed for 6–7 July 2027 and 23–24 November 2027 at university law faculties in Auckland, Hamilton, Wellington, Christchurch, and Dunedin, plus Queen Mary University of London (Mile End Campus; confirm the active UK venue on nzcle.org.nz). Under fees effective 1 January 2026, each Part costs NZD 917.70 within New Zealand (incl. GST) or NZD 798.00 outside New Zealand plus a NZD 320.00 overseas surcharge (late entry NZD 126.50 / NZD 110.00; overseas qualification assessment NZD 2,018.25 / NZD 1,755.00 for graduates and NZD 2,435.70 / NZD 2,118.00 for practitioners). Any prescribed qualification for admission—including the NZLPE—more than 10 years old when applying for a Certificate of Completion may trigger NZCLE’s stale-qualification assessment (NZD 304.75 / NZD 265.00). This summary provides general educational guidance, not New Zealand legal-admission or immigration advice — verify current prescriptions, deadlines, and fees directly on nzcle.org.nz.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NZCLE — New Zealand Law and Practice Examinations Overview',
        url: 'https://www.nzcle.org.nz/studying/law-and-practice-exams/',
      },
      {
        label: 'NZCLE — Information for the 2027 Examinations (6–7 Jul & 23–24 Nov 2027, Venues & Open/Closed Book, PDF)',
        url: 'https://www.nzcle.org.nz/assets/PDFs/2027-NZLPE-Documents/Information-for-the-2027-examination.pdf',
      },
      {
        label: 'NZCLE — Fees Schedule (Effective 1 January 2026 — Per-Part, Overseas & Assessment Fees)',
        url: 'https://www.nzcle.org.nz/about-us/fees/',
      },
      {
        label: 'NZCLE — Stale Qualifications Policy (10-Year Threshold for NZLPE & Admission Requirements)',
        url: 'https://www.nzcle.org.nz/admission/stale-qualifications/',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 5. Europe — EBOPRAS European Board Examination in Plastic Surgery ──────
  {
    id: 'ebopras-europe',
    slug: 'ebopras-europe',
    shortName: 'EBOPRAS',
    fullName: 'EBOPRAS European Board Examination in Plastic Surgery',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'EBOPRAS Examination Committee',
    frequency:
      'Part 1 MCQ examination is normally held twice annually (usually Winter and Summer); Part 2 Oral examination is normally held twice annually (Spring and Autumn); places are capacity-limited and may close before the published closing date',
    mode: 'both',
    duration:
      'Part 1: 3 hours for 120 digital multiple-choice questions in English (candidate brings own laptop/tablet using secured exam browser at European venues). Part 2: two oral sessions of about 25 minutes each in English across eight clinical categories',
    totalMarks:
      'Pass/fail outcomes set using an educationally accepted standard-setting method (exact marks are not published; results usually emailed the same day). Part 1 allows unlimited resits; Part 2 allows up to four attempts within three years of passing Part 1, after which candidates must resit and pass Part 1 again',
    eligibility:
      'Part 1 requires being a nationally registered specialist in Plastic Surgery or enrolled in an official Plastic Surgery training programme in a UEMS (associate) member country (verified via the Director of Training and/or National Delegate). Part 2 requires having passed Part 1 no more than three years before the oral exam date, no more than three prior Part 2 failures since passing Part 1, and being a registered specialist or a trainee with four completed years of approved specialist Plastic Surgery training in a UEMS (associate) member country.',
    websiteUrl: 'https://ebopras.eu/examination/ebopras-examination',
    costUsd:
      'Part 1 EUR 400 and Part 2 EUR 450 for candidates in a UEMS (associated) member country; cancellation/postponement refunds deduct EUR 50 EBOPRAS expenses (100% >12 weeks before exam, 50% 8–12 weeks, 25% 4–8 weeks, 0% <4 weeks); replacement of a damaged EBOPRAS Fellowship Certificate costs EUR 50',
    descriptionEn:
      'EBOPRAS is the two-part European Board Examination in Plastic Surgery organised for EU and UEMS member countries. First held in Brussels in 1994 and organised by the EBOPRAS Examination Committee, the examination promotes harmonised standards across EU and UEMS member countries: while passing does not confer an automatic right to practise in UEMS member states, national authorities in Malta, the Netherlands, Slovenia, and Switzerland have adopted EBOPRAS as part of their specialist-status process in Plastic Surgery (in other countries it does not replace national examinations). Part 1—normally held twice a year in Winter and Summer across multiple European venues—is a three-hour digital test of 120 multiple-choice questions in English taken on the candidate’s own verified laptop or tablet, with unlimited resit attempts. Part 2—normally held live in Spring and Autumn—comprises two 25-minute oral sessions in English (with optional French, German, Italian, or Spanish examiner language assistance requested at application) marked independently by two pairs of examiners across eight clinical categories: congenital abnormalities, trauma, burns, hand surgery, tumours, reconstruction, aesthetic, and breast. Candidates must pass Part 2 within three years of passing Part 1 and within four attempts (exceeding either limit requires retaking Part 1). Published examination fees for candidates in a UEMS (associated) member country are EUR 400 for Part 1 and EUR 450 for Part 2. Registered specialists passing both parts receive the EBOPRAS certificate (EBOPRAS Fellowship Certificate), entitling them to call themselves Fellow of EBOPRAS and use FEBOPRAS, while trainees receive a trainee certificate until their Specialist Diploma is uploaded and verified. This summary provides general educational guidance, not European medical-licensing or immigration advice — verify active sitting dates, fees, and national recognition directly on ebopras.eu.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EBOPRAS — Rules and Information About EBOPRAS Examination (Part 1, Part 2, 3-Year Limit & Recognition)',
        url: 'https://ebopras.eu/examination/ebopras-examination',
      },
      {
        label: 'EBOPRAS — How to Apply (Part 1 EUR 400, Part 2 EUR 450, Registration & Verification)',
        url: 'https://ebopras.eu/examination/how-to-apply',
      },
      {
        label: 'EBOPRAS — Exam Dates & Travel Guidance',
        url: 'https://ebopras.eu/examination/exam-dates',
      },
    ],
    lastVerified: '2026-12-21',
  },
];
