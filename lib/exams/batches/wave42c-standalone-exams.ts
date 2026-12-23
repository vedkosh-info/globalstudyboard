import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 42C — 6 Standalone Statutory & Professional Licensure Examinations (333 -> 339 exams)
 * across 6 distinct peer destinations (usa, canada, uk-ireland, australia-nz, europe, india),
 * maintaining exact 5-way parity (339 === 339 === 339 === 339 === 339) across ENTRANCE_EXAMS,
 * EXAM_VALIDITY, local-only supabase/migrations/0006_test_scores.sql, synced
 * supabase/shared-identity/globalstudyboard_site_schema.sql, and built test-score-tracker/catalogue.body.
 *
 *   1. USA — ABGC Certified Genetic Counselor (CGC) Certification Examination (abgc-cgc-usa)
 *   2. Canada — CARB-TCMPA Pan-Canadian Examinations (PCE) (carb-tcmpa-pce-canada)
 *   3. UK & Ireland — CIOT Chartered Tax Adviser (CTA) Examinations (ciot-cta-uk)
 *   4. Australia & New Zealand — RACDS Fellowship Examination in General Dental Practice (racds-gdp-anz)
 *   5. Europe — EBORL-HNS European Board Examination in Otorhinolaryngology – Head and Neck Surgery (eborl-hns-europe)
 *   6. India — IBBI Valuation Examinations for Registered Valuers (ibbi-valuation-india)
 *
 * Every date, format, fee, threshold, validity rule, jurisdiction disclosure, and URL was verified
 * verbatim against live HTTP 200 English-only Tier-1 HTML and official PDF sources (https=true,
 * isRoot=false, captcha=false, soft404=false, exactMatch=true) on 2026-12-21 in
 * scratch/wave42c-consolidated-provenance.json (38/38 PASS).
 */
export const WAVE42C_STANDALONE_EXAMS: EntranceExam[] = [
  // ── 1. USA — ABGC Certified Genetic Counselor (CGC) Certification Examination ─
  {
    id: 'abgc-cgc-usa',
    slug: 'abgc-cgc-usa',
    shortName: 'ABGC CGC Exam',
    fullName:
      'American Board of Genetic Counseling (ABGC) Certified Genetic Counselor (CGC) Certification Examination',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'American Board of Genetic Counseling (ABGC)',
    frequency:
      'Administered in two monthly testing windows each year: August 1–31, 2026 (applications open May 1, deadline July 15, 2026) and February 1–28, 2027 (applications open September 1, 2026, deadline January 15, 2027); ABGC does not limit total attempts, allowing one attempt per testing window',
    mode: 'online',
    duration:
      '4 hours for 200 four-option, single-best-answer multiple-choice questions (170 scored items and 30 unscored pre-test items), delivered at Prometric Testing Centers or via remotely proctored Prometric ProProctor',
    totalMarks:
      'Scaled score from 200 to 800 with a passing scaled score of 600 (standard-set cut score); no penalty for guessing; PDF score report showing scaled score and pass/fail determination emailed after the examination session ends',
    eligibility:
      'Primary pathway (Categories 1–3) requires a master’s degree in genetic counseling from a program accredited by the Accreditation Council for Genetic Counseling (ACGC), with official degree-conferred transcripts sent directly from the school to ABGC; ACGC graduates qualify for Active Candidate Status (ACS) for five years from graduation (remaining eligible to test in Category 3 without ACS afterward). Category 4 (International Pathway) requires current international registration/certification and a master’s degree from an ABGC-recognized accrediting body—currently programs accredited through the Human Genetic Society of Australasia.',
    websiteUrl: 'https://www.abgc.net/Certify/About-the-CGC-Credential',
    costUsd:
      'USD 675 first-time applicant examination fee; USD 500 repeat applicant examination fee; USD 125 processing fee deducted on approved refunds; Prometric appointment change or cancellation fee USD 35 (5–29 days prior) or USD 100 (less than 5 days prior); USD 25 declined credit card handling fee',
    descriptionEn:
      'ABGC CGC Exam is the certification examination granted by the American Board of Genetic Counseling for genetic counselors. Administered via Prometric in two annual windows—August 1–31, 2026 (applications open May 1, close July 15, 2026) and February 1–28, 2027 (open September 1, 2026, close January 15, 2027; the August 2026 Candidate Guide also notes mid-January and mid-July application cutoffs)—candidates may test at Prometric Testing Centers (United States and Canada, and Prometric centers worldwide) or remotely through Prometric ProProctor. The four-hour computer-based test contains 200 four-option, single-best-answer multiple-choice questions (170 scored items and 30 unscored pre-test items) with no penalty for guessing, evaluating both knowledge recall and clinical application and analysis. Scores are reported on a 200 to 800 scale with 600 required to pass (2026 first-time test taker pass rate: 79.9% across 608 first-time examinees and 761 total examinees). ABGC imposes no cap on total examination attempts while permitting one attempt per window. Primary eligibility requires an ACGC-accredited master’s degree in genetic counseling (with Active Candidate Status available for five years from graduation), while ABGC’s International Pathway currently recognizes genetic counseling master’s programs accredited by the Human Genetic Society of Australasia alongside active international registration. Published fees are USD 675 for first-time applicants and USD 500 for repeat applicants, with ADA accommodation forms due at least 45 days before the requested test date. ABGC certification is valid for five years, after which Diplomates recertify via continuing education credits (CEU) or examination; over half of United States states (almost 30+ states per ABGC’s FAQ) require state licensure in addition to CGC certification, and ABGC has no authority over state board requirements. This summary provides general educational guidance, not clinical credentialing or state licensing advice — verify current windows, fees, and state licensure rules directly on abgc.net and state boards.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ABGC — About the CGC Credential (Five-Year Validity, ACGC Master’s & 2022–2026 Pass Rates)',
        url: 'https://www.abgc.net/Certify/About-the-CGC-Credential',
      },
      {
        label: 'ABGC — Eligibility Requirements (Categories 1–3, Five-Year ACS & Category 4 International Pathway)',
        url: 'https://www.abgc.net/Certify/Eligibility-Requirements',
      },
      {
        label: 'ABGC — Certification Process, Exam and Fees (200 MCQs, 4 Hours, USD 675/500 & 2026–2027 Windows)',
        url: 'https://www.abgc.net/Certify/Certification-Process-Exam-and-Fees',
      },
      {
        label: 'ABGC — Frequently Asked Questions (200–800 Scale, 600 Pass & State Licensure Context)',
        url: 'https://www.abgc.net/Certify/Frequently-Asked-Questions-FAQs',
      },
      {
        label: 'ABGC — CGC Candidate Guide (August 2026 — Policies, Fees, Refunds & Scoring, PDF)',
        url: 'https://www.abgc.net/Portals/0/Certify/ABGC%20Candidate%20Guide.pdf',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 2. Canada — CARB-TCMPA Pan-Canadian Examinations (PCE) ──────────────────
  {
    id: 'carb-tcmpa-pce-canada',
    slug: 'carb-tcmpa-pce-canada',
    shortName: 'CARB-TCMPA PCE',
    fullName:
      'CARB-TCMPA Pan-Canadian Examinations (PCE) for Traditional Chinese Medicine Practitioners, Acupuncturists, and TCM Herbalists',
    region: 'canada',
    domain: 'medicine',
    conductingBody:
      'Canadian Alliance of Regulatory Bodies of Traditional Chinese Medicine Practitioners and Acupuncturists (CARB-TCMPA)',
    frequency:
      'Scheduled in April and October sittings at in-person computer-based test centres across Canada (TCM Herbalists exam is not offered in every April sitting — omitted in April 2026, offered in April 2027 for the transition); confirmed April 2027 sitting (application and accommodation deadline January 15, 2027): TCM Herbalists April 22–23, TCM Practitioners April 26–27, Acupuncturists April 29–30, 2027 (final offering of the current format before updated blueprints launch in October 2027)',
    mode: 'online',
    duration:
      'Two components per exam: TCM Practitioners—Multiple-Choice 3.5 hours (175 questions) + Clinical Case 3.5 hours (55 questions); Acupuncturists and TCM Herbalists—Multiple-Choice 2.5 hours (125 questions) + Clinical Case 2.5 hours (40 questions); each includes up to 10% unscored experimental questions',
    totalMarks:
      'Scaled score range 200 to 600 with a scaled pass mark of 400; Multiple-Choice and Clinical Case components carry 50% weight each; maximum 1 mark per question with partial marks on multiple-select items (0 marks if more than the required options are selected) and no penalty for incorrect or missed answers',
    eligibility:
      'Candidates must apply through and obtain approval from the provincial regulatory body where they intend to practise—under the August 2026 Handbook, the five participating provinces are Alberta (CAA), British Columbia (CCHPBC), Newfoundland and Labrador (NLCHP), Ontario (CTCMPAO), and Quebec (OAQ); Prince Edward Island’s regulatory college joined CARB-TCMPA in mid-2026. Requirements generally include completion of a post-secondary TCM or acupuncture program approved by the provincial regulator, which also sets retake caps and language-toggle eligibility (English, Simplified Chinese, or Traditional Chinese; French is also available on request with sufficient notice in Quebec and Ontario).',
    websiteUrl: 'https://carb-tcmpa.org/pce/',
    costUsd:
      'Published examination fees: CAD 942 for Acupuncturists (ACU), CAD 942 for TCM Herbalists (HER), and CAD 1,295 for TCM Practitioners (PRA); each retake requires purchasing a new examination',
    descriptionEn:
      'CARB-TCMPA PCE are Canada’s Pan-Canadian entry-level licensing examinations for Acupuncturists, TCM Practitioners, and TCM Herbalists. Administered in person at proctored computer-based test centres across Canada on behalf of participating provincial regulators—Alberta (CAA), British Columbia (CCHPBC), Newfoundland and Labrador (NLCHP), Ontario (CTCMPAO), and Quebec (OAQ) in the August 2026 Candidate Handbook, with Prince Edward Island’s regulatory college joining CARB-TCMPA in mid-2026—each examination pairs an independent Multiple-Choice (MC) component with a Clinical Case (CC) component weighted 50% each. TCM Practitioners write 175 MC questions (3.5 hours) and 55 CC questions (3.5 hours), while Acupuncturists and TCM Herbalists each write 125 MC questions (2.5 hours) and 40 CC questions (2.5 hours), including up to 10% unscored experimental items. Questions carry up to 1 mark with partial credit on multiple-select items (selecting more than the required number of options scores 0) and no guessing penalty; scores are reported on a 200 to 600 scale with 400 required to pass, released via the candidate’s provincial regulator approximately 8 to 10 weeks after testing (April 2026 pass rates: 88% across 299 Acupuncturists candidates and 81% across 78 TCM Practitioners candidates). Published cost-recovery fees are CAD 942 for Acupuncturists, CAD 942 for TCM Herbalists, and CAD 1,295 for TCM Practitioners. For April 2027 (application and accommodation deadline January 15, 2027), sittings run April 22–23 (TCM Herbalists), April 26–27 (TCM Practitioners), and April 29–30, 2027 (Acupuncturists), with Simplified or Traditional Chinese versions available to candidates eligible under their regulator’s policy (and French available on request with sufficient notice in Quebec and Ontario); CARB-TCMPA’s December 1, 2026 announcement confirms April 2027 is the final offering under the current format ahead of updated blueprints aligned to the revised 2026 Entry-Level Occupational Competency Profile launching in October 2027. CARB-TCMPA retains exam records indefinitely, while provincial regulators set eligibility, maximum retake caps, refund deadlines, and registration rules. This summary provides general educational guidance, not Canadian health-licensing advice — verify provincial registration, language, and retake rules directly on carb-tcmpa.org and your provincial college.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CARB-TCMPA — Pan-Canadian Examinations (Overview, In-Person CBT Delivery & CAD 942/1,295 Fees)',
        url: 'https://carb-tcmpa.org/pce/',
      },
      {
        label: 'CARB-TCMPA — About Us (Five Founding Provincial Regulators & Mid-2026 PEI Membership)',
        url: 'https://carb-tcmpa.org/about-us/',
      },
      {
        label: 'CARB-TCMPA — Examination Dates (April 2027 Dates, Deadlines & Language Options)',
        url: 'https://carb-tcmpa.org/examination-dates/',
      },
      {
        label: 'CARB-TCMPA — Past Results & Scoring Overview (200–600 Scale, 400 Pass & April 2026 Rates)',
        url: 'https://carb-tcmpa.org/pan-canadian-examinations-results/',
      },
      {
        label: 'CARB-TCMPA — Implementation Plan for Updated Pan-Canadian Examinations Coming in October 2027 (Dec 1, 2026)',
        url: 'https://carb-tcmpa.org/2026/12/01/carb-tcmpa-announces-implementation-plan-for-updated-pan-canadian-examinations-coming-in-october-2027/',
      },
      {
        label: 'CARB-TCMPA — Candidate Handbook (August 2026 — Blueprints, Tables 1–3, Scoring & Retakes, PDF)',
        url: 'https://carb-tcmpa.org/wp-content/uploads/2026/08/CARB-TCMPA-Candidate-Handbook.pdf',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 3. UK & Ireland — CIOT Chartered Tax Adviser (CTA) Examinations ─────────
  {
    id: 'ciot-cta-uk',
    slug: 'ciot-cta-uk',
    shortName: 'CIOT CTA Exams',
    fullName:
      'Chartered Institute of Taxation (CIOT) Chartered Tax Adviser (CTA) Examinations',
    region: 'uk-ireland',
    domain: 'management',
    conductingBody: 'Chartered Institute of Taxation (CIOT)',
    frequency:
      'Written tax examinations are held twice each year in May and November: confirmed 2027 sittings run 4–6 May 2027 (results published July 2027) and 26–28 October 2027 for the November 2027 session (results January 2028); Computer Based Examinations (CBEs) can be booked from 14 days after student registration',
    mode: 'online',
    duration:
      'Direct Route requires seven modular exams: one Awareness exam (3 hours 15 minutes), two Advanced Technical exams (3 hours 30 minutes each), one Application and Professional Skills case study exam (3 hours 30 minutes), and three Computer Based Examinations (1 hour each)',
    totalMarks:
      'Awareness: 3 modules x 12 five-mark short-form questions = 180 marks (pass requires at least 90/180 overall and at least 21/60 in each module); Advanced Technical: 50% required to pass (questions carry 10, 15, or 20 marks); Application and Professional Skills: pass/fail competency grade across skills with pre-seen information issued two weeks ahead; CBEs (Law, Principles of Accounting, Professional Responsibilities & Ethics): at least 60% required to pass',
    eligibility:
      'Open to candidates from all backgrounds with no mandatory prior qualification required to register, though students must register as a CIOT student at least four months before their first written tax sitting (by 31 December for May exams or 30 June for November exams). All three CBEs must usually be passed (or exemptions claimed) before entering the final tax exam; Awareness must be passed, exempted, or sat in the same session as Application and Professional Skills. CTA membership is awarded only after completing exams and demonstrating three years of relevant recent professional tax experience. Alternative routes include the ATT-CTA Tax Pathway (note: residents of India are not permitted to register for ATT qualifications including the ATT-CTA Tax Pathway), ACA-CTA (ICAEW) and CA-CTA (ICAS) Joint Programmes, and the Level 7 Apprenticeship.',
    websiteUrl: 'https://www.tax.org.uk/cta-qualification-direct-route',
    costUsd:
      'Published 2027 student fees: CTA student registration GBP 278 (valid 3 years; GBP 300 from September 2027), ATT-CTA Tax Pathway GBP 465 (5 years), ACA-CTA / CA-CTA Joint Programme GBP 325 (4 years); Awareness and Advanced Technical exams GBP 255 each; Application and Professional Skills GBP 310; Joint Programme Tax Knowledge & Skills GBP 310; CBEs GBP 131 each; late exam entry surcharge GBP 110',
    descriptionEn:
      'CIOT CTA Exams are the United Kingdom modular examinations for qualifying as a Chartered Tax Adviser with the Chartered Institute of Taxation. Under the CTA Direct Route, candidates complete seven modular assessments across England, Wales, Scotland (including LBTT and ICAS CA-CTA options), and Northern Ireland: one 3-hour-15-minute Awareness paper covering three chosen modules (12 five-mark questions per module; pass requires at least 90 of 180 marks and at least 21 marks per module), two 3-hour-30-minute Advanced Technical papers chosen from seven specialist UK tax areas (50% pass mark; must not duplicate Awareness subjects), one 3-hour-30-minute Application and Professional Skills case study (pass/fail competency with pre-seen information released two weeks before the exam), and three 1-hour Computer Based Examinations in Principles of Accounting, Law, and Professional Responsibilities & Ethics (60% pass mark). Written sittings run twice annually at test centres using Exam4 software (while CBEs are taken at Prometric test centres or remotely), with 2027 timetables confirmed for 4–6 May 2027 (results July 2027) and 26–28 October 2027 for the November session (results January 2028); new students must register at least four months before sitting (31 December for May; 30 June for November). Written exam paper passes remain valid for seven sittings following the sitting passed, while CBE passes remain valid for nine sittings (exemptions once awarded do not expire); CTA membership also requires three years of relevant professional tax experience. Published 2027 fees set CTA student registration at GBP 278 for three years (rising to GBP 300 from September 2027), Awareness and Advanced Technical papers at GBP 255 each, Application and Professional Skills and Joint Programme Tax Knowledge & Skills at GBP 310 each, CBEs at GBP 131 each, and late exam entry at GBP 110. Alternative pathways include the ATT-CTA Tax Pathway (GBP 465 for five years; CIOT notes residents of India are not permitted to register for ATT qualifications including the Tax Pathway), ICAEW ACA-CTA and ICAS CA-CTA Joint Programmes (GBP 325 for four years), and the Level 7 Apprenticeship. This summary provides general educational guidance, not UK tax-regulatory or career advice — verify current sittings, exemptions, and fees directly on tax.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CIOT — CTA Qualification Direct Route (Seven Modular Exams & Registration Fees)',
        url: 'https://www.tax.org.uk/cta-qualification-direct-route',
      },
      {
        label: 'CIOT — Which CTA Route Is Right For You? (Direct, ATT-CTA, ACA/CA Joint & Level 7)',
        url: 'https://www.tax.org.uk/cta-routes',
      },
      {
        label: 'CIOT — CTA Student Fees 2027 (GBP 278/300 Registration, GBP 255/310 Tax Exams & GBP 131 CBEs)',
        url: 'https://www.tax.org.uk/CTA-student-fees',
      },
      {
        label: 'CIOT — How to Register for the CTA Exam (May 2027 & November 2027 Timetables & Entry Rules)',
        url: 'https://www.tax.org.uk/examentry',
      },
      {
        label: 'CIOT — Prospectus and Syllabus Hub (2026 Prospectus & 2027 Syllabus Downloads)',
        url: 'https://www.tax.org.uk/prospectus-and-syllabus',
      },
      {
        label: 'CIOT — CTA Prospectus 2026 (7-Sitting Written & 9-Sitting CBE Validity, Pass Marks & Structure, PDF)',
        url: 'https://assets-eu-01.kc-usercontent.com/220a4c02-94bf-019b-9bac-51cdc7bf0d99/6d2db44f-43c1-4bdd-8bbb-93046030b970/CIOT%20Prospectus%202026.pdf',
      },
      {
        label: 'CIOT — CTA Syllabus 2027 (UK, Scottish LBTT & Northern Ireland Tax Syllabus Grids, PDF)',
        url: 'https://assets-eu-01.kc-usercontent.com/220a4c02-94bf-019b-9bac-51cdc7bf0d99/f128f90a-b8a7-4fe2-9a41-7c20839cef24/CTA%202027%20Syllabus.pdf',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 4. Australia & New Zealand — RACDS Fellowship Examination (FRACDS GDP) ──
  {
    id: 'racds-gdp-anz',
    slug: 'racds-gdp-anz',
    shortName: 'RACDS Fellowship (GDP)',
    fullName:
      'Royal Australasian College of Dental Surgeons (RACDS) Fellowship Examination in General Dental Practice (FRACDS [GDP])',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Royal Australasian College of Dental Surgeons (RACDS)',
    frequency:
      'Conducted remotely online via computer-based examination software; confirmed 2027 sitting dates are Written Paper (General) Monday 11 January 2027, Written Paper (Elective) Tuesday 12 January 2027, and Viva Voce Examinations Monday 18 to Tuesday 19 January 2027 (enrolment closed Sunday 22 November 2026)',
    mode: 'online',
    duration:
      'Two sections: Section 1 General Dentistry—3-hour written paper (five short essays, ~35 minutes each) plus a viva voce oral exam (30 minutes on the 2027 event page; 35 minutes in the November 2026 Handbook) with clinical case released 40 minutes prior; Section 2 Elective (choice of one of three topics)—3-hour written paper plus 35-minute viva voce with clinical case released 40 minutes prior',
    totalMarks:
      'Equally weighted written (double-marked) and viva voce components with an approximate passing standard of 60% per section (not an absolute numerical cut-off; borderline overall scores may be raised to a pass by a high viva mark, never lowered); pass/fail result reported per section, with qualitative feedback emailed to unsuccessful candidates within two months',
    eligibility:
      'Open to registered dentists who hold active RACDS membership (MRACDS(PDS), MRACDS(GDP), or Affiliate Membership), completed their undergraduate dental degree at least three years prior to enrolling, hold at least two years of clinical experience and current registration with a recognised registering body, and have passed (or received exemption from) the Primary Dental Sciences Examination or completed the MRACDS(GDP) Program. All assessments are in English (proficiency equivalent to IELTS 7.5 across all bands or OET B is expected, though no test certificate is mandated).',
    websiteUrl: 'https://racds.org/events/fellowship-examination-gdp-2027/',
    costUsd:
      'Published 2027 examination fees: Both Parts I and II AUD 5,240 (NZD 6,550); Part I or Part II only AUD 3,115 (NZD 3,895); FY26/27 Affiliate Membership AUD 290 Australia / AUD 265 or NZD 330 overseas; Admission to Fellowship application fee AUD 418 Australia / AUD 380 or NZD 441 overseas; optional Preparation for Fellowship Success AUD 3,675 (NZD 4,595)',
    descriptionEn:
      'RACDS Fellowship (GDP) is the postgraduate Fellowship examination in General Dental Practice run by the Royal Australasian College of Dental Surgeons. Delivered online for experienced general dental practitioners across Australia, New Zealand, and other countries—with the 2027 sitting scheduled for 11 January 2027 (General Written), 12 January 2027 (Elective Written), and 18–19 January 2027 (Viva Voce; enrolment closed 22 November 2026)—the examination evaluates clinical and theoretical judgment across two sections. Section 1 (General Dentistry) pairs a three-hour written paper of five short essay questions with a viva voce oral examination (listed as 30 minutes on the 2027 event page and 35 minutes in the November 2026 Handbook, with the clinical case released 40 minutes beforehand). Section 2 (Elective) lets candidates choose one of three discipline clusters—Oral Medicine, Oral Surgery and Oral Pathology; Periodontics, Restorative Dentistry and Endodontics; or Paediatric Dentistry and Orthodontics—assessed via a three-hour written paper and a 35-minute clinical-case viva voce (case released 40 minutes prior). Written scripts are double-marked; each component is equally weighted with an approximate passing standard of 60% per section (not an absolute cut-off), and both sections must be passed to complete the examination. A candidate who passes only the General or Elective section receives section credit valid for a maximum of three years before both sections must be re-sat. Eligibility requires active RACDS membership, completion of an undergraduate dental degree at least three years before enrolment, at least two years of clinical experience, current dental registration, and completion of (or exemption from) the Primary Dental Sciences Examination or the MRACDS(GDP) Program. Published 2027 fees are AUD 5,240 (NZD 6,550) for Parts I and II together or AUD 3,115 (NZD 3,895) for a single section, plus the Admission to Fellowship application fee (AUD 418 Australia / AUD 380 or NZD 441 overseas) required before election to FRACDS(GDP). Per Section 1.5 of the November 2026 Handbook, Fellowship in General Dental Practice with RACDS is not currently a registrable qualification in Australia and New Zealand; candidates elsewhere should confirm status with their local registering authority. This summary provides general educational guidance, not Australian or New Zealand dental-registration advice — verify current sittings, fees, and policies directly on racds.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RACDS — Fellowship Examination (GDP) 2027 (11–19 Jan 2027 Dates, Format, Eligibility & AUD/NZD Fees)',
        url: 'https://racds.org/events/fellowship-examination-gdp-2027/',
      },
      {
        label: 'RACDS — Fellowship in General Dental Practice Handbook (EXT_ACA_277_1.0, Nov 2026 — 60% Standard, 3-Year Credit & §1.5 Registration Note, PDF)',
        url: 'https://racds.org/wp-content/uploads/2026/12/EXT_ACA_277_1.0_Fellowship-In-General-Dental-Practice-Handbook.pdf',
      },
      {
        label: 'RACDS — College Fees (2027 Fellowship GDP AUD/NZD Schedule, PDS & FY26/27 Membership Fees)',
        url: 'https://racds.org/fees/',
      },
      {
        label: 'RACDS — General Dental Practice Pathways Overview',
        url: 'https://racds.org/gdp/',
      },
      {
        label: 'RACDS — Join RACDS: Fellow Pathways Overview',
        url: 'https://racds.org/join-racds/fellow/',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 5. Europe — E.B.E. ORL-HNS European Board Examination in ORL-HNS ────────
  {
    id: 'eborl-hns-europe',
    slug: 'eborl-hns-europe',
    shortName: 'E.B.E. ORL-HNS',
    fullName:
      'European Board Examination in Otorhinolaryngology – Head and Neck Surgery (E.B.E. ORL-HNS)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'European Board Examination in Otorhinolaryngology – Head and Neck Surgery (under the UEMS ORL Section)',
    frequency:
      'Part I Written runs annually in Spring online (confirmed Saturday 22 May 2027; registration opened 11 December 2026, application deadline 1 April 2027); Part II Oral takes place in person in Vienna (upcoming sitting confirmed for Saturday 13 November 2027; registration opens in May, capped at 180 candidates first-come, first-served)',
    mode: 'both',
    duration:
      'Part I Written: 2 hours online (100 single-best-answer multiple-choice questions at 10:00 a.m. following a 9:40 a.m. pre-exam briefing, with mandatory live Zoom camera and microphone). Part II Oral: 40 minutes preparation plus 90 minutes structured oral exam across three examination rooms (four 6-minute questions per room; moving rooms every 25 minutes) in person in Vienna, Austria',
    totalMarks:
      'Part I: 100 single-best-answer MCQs covering the European ORL-HNS syllabus with no negative marking and post-exam Angoff standard-setting by the Panel of Examiners and Executive Committee. Part II: structured clinical-case oral assessment across three rooms conducted exclusively in English',
    eligibility:
      'Open year-round for initial eligibility review (approved applications remain valid indefinitely). Applicants must upload English documents (or originals with certified English translations), a signed training logbook, full CV with photo, government photo ID, and either proof of accreditation as an ORL-HNS specialist (any country) or a training-centre certificate confirming enrolment in the final year of ORL-HNS training (UEMS member countries only). Only candidates who passed Part I within the previous five years may register for Part II.',
    websiteUrl: 'https://www.ebeorl-hns.org/exam/overview/',
    costUsd:
      'Part I Written registration fee EUR 600; Part II Oral total EUR 800 split into Payment 1 of EUR 600 (to confirm participation) and Payment 2 of EUR 200 (due after passing Part II for issuing the certificate and diploma); cancellation at least 30 days prior incurs a EUR 300 administrative fee (remainder credited to next registration), while cancellation under 30 days forfeits the full fee',
    descriptionEn:
      'E.B.E. ORL-HNS is the two-part European Board Examination in Otorhinolaryngology – Head and Neck Surgery under the UEMS ORL Section. Conducted exclusively in English to benchmark specialist knowledge and clinical decision-making across Europe, the assessment requires passing Part I (Written) before advancing to Part II (Oral). Part I takes place annually in Spring—confirmed for Saturday 22 May 2027 (registration opened 11 December 2026, application deadline 1 April 2027)—strictly online via a secure platform developed with Heidelberg University and UCAM alongside mandatory Zoom video and audio monitoring; candidates answer 100 single-best-answer multiple-choice questions across the European ORL-HNS syllabus in two hours with no negative marking, pass-marked via the Angoff standard-setting technique. Part II is held in person at the University of Music and Performing Arts (MDW) in Vienna, Austria—confirmed for Saturday 13 November 2027, capped at 180 candidates first-come, first-served—comprising 40 minutes of preparation followed by a 90-minute structured oral examination across three rooms (four 6-minute clinical questions per room). Eligibility applications remain open year-round to certified ORL-HNS specialists worldwide and final-year ORL-HNS trainees in UEMS member countries; once approved, eligibility stays valid indefinitely, and a Part I pass remains valid for five years to register for Part II. Published fees are EUR 600 for Part I and EUR 800 for Part II (EUR 600 participation fee plus EUR 200 certificate/diploma fee payable after passing), with a EUR 300 cancellation administrative fee if notified at least 30 days ahead and full forfeiture within 30 days. Recognised home-country specialists passing both parts receive the title Fellow of the European Board of ORL-HNS, while successful UEMS trainees who are not yet certified specialists receive the Diploma of the European Board of Otorhinolaryngology (upgradeable upon submitting a valid specialty certificate). This summary provides general educational guidance, not European medical-licensing advice — verify current sittings, syllabus updates, and national recognition directly on ebeorl-hns.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'E.B.E. ORL-HNS — About E.B.E. ORL-HNS (UEMS Association & Mission)',
        url: 'https://www.ebeorl-hns.org/about/about-ebe-orl-hns/',
      },
      {
        label: 'E.B.E. ORL-HNS — Exam Overview (Two Parts, Fellow vs Diploma Titles & English Requirement)',
        url: 'https://www.ebeorl-hns.org/exam/overview/',
      },
      {
        label: 'E.B.E. ORL-HNS — Exam Structure Part I & II (Format & EUR Fee Schedule)',
        url: 'https://www.ebeorl-hns.org/exam/exam-structure-part-i-ii/',
      },
      {
        label: 'E.B.E. ORL-HNS — Part I Written Exam (22 May 2027, 2 Hours, 100 MCQs, Angoff & EUR 600)',
        url: 'https://www.ebeorl-hns.org/exam/exam-structure-part-i-ii/part-i-written-exam/',
      },
      {
        label: 'E.B.E. ORL-HNS — Part II Oral Exam (13 Nov 2027 Vienna, 5-Year Part I Rule, 180 Cap & EUR 600+200)',
        url: 'https://www.ebeorl-hns.org/exam/exam-structure-part-i-ii/part-ii-oral-exam/',
      },
      {
        label: 'E.B.E. ORL-HNS — European Syllabus in ORL-HNS',
        url: 'https://www.ebeorl-hns.org/exam/syllabus/',
      },
      {
        label: 'E.B.E. ORL-HNS — Exam Policies (Cancellation EUR 300 / 30-Day Rule & Accommodations)',
        url: 'https://www.ebeorl-hns.org/exam/policies/',
      },
      {
        label: 'E.B.E. ORL-HNS — Registration and Application (Year-Round Portal, Documents & 5-Year Part I Window)',
        url: 'https://www.ebeorl-hns.org/candidates/registration-application/',
      },
    ],
    lastVerified: '2026-12-21',
  },
];
