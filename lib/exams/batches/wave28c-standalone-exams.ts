import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 28C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 249 -> 255 exams,
 * crossing 250+ examinations in the GlobalStudyBoard catalogue):
 *   1. mrcpch-uk         — Membership of the Royal College of Paediatrics and Child Health [UK & Ireland]
 *   2. cdr-rdn-usa       — Registration Examination for Dietitians (CDR RD / RDN) [USA]
 *   3. epac-epo-europe   — European Patent Administration Certification (EPO Modular 4-Module) [Europe]
 *   4. dcnz-rex-nz       — Dental Council of New Zealand Registration Examinations [Australia & New Zealand]
 *   5. ahpc-qe-singapore — Allied Health Professions Council Qualifying Examinations [East & Southeast Asia]
 *   6. aibe-india        — All India Bar Examination (Bar Council of India) [India]
 *
 * Every fact, statutory clause, fee, timetable, validity/attempt window, and URL was verified
 * directly against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official Tier-1 regulator, examination board, and statutory PDF sources on 2026-12-15.
 */
export const WAVE28C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcpch-uk',
    slug: 'mrcpch-uk',
    shortName: 'MRCPCH',
    fullName:
      'Membership of the Royal College of Paediatrics and Child Health (FOP, TAS, AKP & Clinical)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of Paediatrics and Child Health (RCPCH)',
    frequency:
      'Usually three sittings per year for each of the three Theory exams (FOP, TAS, and AKP) and UK/overseas diets for face-to-face MRCPCH Clinical',
    mode: 'both',
    duration:
      'Four separate postgraduate medical exams: three computer-based Theory exams (FOP, TAS, AKP — delivered on TestReach since 2025) plus a face-to-face MRCPCH Clinical 10-station hospital circuit',
    totalMarks:
      'Theory exams are standard-set by Angoff judges (making two judgments from the 2025.2 diet); face-to-face MRCPCH Clinical uses a modified Angoff minimum pass mark of 62/82 (75.6%), with a deferment mark of 52 or below requiring candidates to skip the next diet; results publish online 6 to 7 weeks after the exam',
    eligibility:
      'Candidates must hold a primary medical qualification recognised by the GMC. All three Theory exams (Foundation of Practice [FOP], Theory and Science [TAS], and Applied Knowledge in Practice [AKP]) are non-sequential and may be taken in any order before applying for MRCPCH Clinical. For MRCPCH Clinical, RCPCH strongly recommends at least two-and-a-half years of post-graduation medical training and at least 12 months in posts involving acute paediatric care within the preceding five years. Candidates must pass MRCPCH Clinical within seven years of passing all three Theory exams (with at least one Theory exam passed within the last seven years, or re-sit AKP to restart the seven-year window) and are limited to six attempts per part (UK and international candidates; from 1 November 2026, one additional evidenced attempt is permitted after six failures). English language tests are not required, though RCPCH recommends IELTS Level 7 equivalence.',
    websiteUrl: 'https://www.rcpch.ac.uk/education-careers/examinations/mrcpch-about',
    descriptionEn:
      'MRCPCH is the Royal College of Paediatrics and Child Health’s four-exam postgraduate qualification (FOP, TAS, AKP, and Clinical). Mapped to the General Medical Council (GMC)-approved RCPCH Progress+ curriculum, MRCPCH is a core component of UK paediatric training — UK trainees are generally expected to pass all three Theory exams by the end of ST3/Tier 1 training and complete MRCPCH Clinical by the end of ST4/Tier 2 training before entering Specialty Paediatrics in ST5 — and is also taken globally by overseas paediatricians. The three non-sequential Theory exams — Foundation of Practice (FOP), Theory and Science (TAS), and Applied Knowledge in Practice (AKP) — normally run three times a year on computer via the TestReach platform (introduced in 2025) at UK and international test centres. After passing all three Theory papers, candidates sit the face-to-face MRCPCH Clinical exam in a hospital across a 10-station circuit covering short clinical stations, a scenario-based development station, and history, communication, and video stations (minimum pass mark 62 out of 82, or 75.6%; scoring 52 or below triggers automatic deferment from the next diet; note-taking is allowed and notes are left for secure shredding). Results post online six to seven weeks after the exam, with a detailed breakdown emailed about one week later. Under GMC-aligned RCPCH regulations, candidates have seven years from passing all three Theory exams to pass Clinical and up to six attempts per part (with one final evidenced attempt permitted after six failures from 1 November 2026). This summary provides general educational guidance, not UK medical registration or immigration advice — confirm active UK/overseas fees, closing dates, and GMC rules directly on rcpch.ac.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCPCH — MRCPCH About (Four Exams, Progress+ Curriculum & IELTS Level 7 Recommendation)',
        url: 'https://www.rcpch.ac.uk/education-careers/examinations/mrcpch-about',
      },
      {
        label: 'RCPCH — Examinations Hub',
        url: 'https://www.rcpch.ac.uk/education-careers/examinations',
      },
      {
        label: 'RCPCH — Theory Examinations (FOP, TAS, AKP & TestReach Platform)',
        url: 'https://www.rcpch.ac.uk/education-careers/examinations/theory',
      },
      {
        label: 'RCPCH — MRCPCH Clinical Exam (Face-to-Face Guidance Hub & Stations)',
        url: 'https://www.rcpch.ac.uk/education-careers/examinations/mrcpch-clinical-exam-face-face-guidance-hub',
      },
      {
        label: 'RCPCH — Your Exam Results (6–7 Weeks, 62/82 Pass Mark & <=52 Deferment Rule)',
        url: 'https://www.rcpch.ac.uk/education-careers/examinations/your-exam-results-mrcpch-dch',
      },
      {
        label: 'RCPCH — Regulations and Rules for MRCPCH & DCH Examinations (§§9–11 Currency & Attempt Cap)',
        url: 'https://www.rcpch.ac.uk/education-careers/examinations/regulations-rules-mrcpch-dch-examinations',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'cdr-rdn-usa',
    slug: 'cdr-rdn-usa',
    shortName: 'CDR RDN',
    fullName:
      'Registration Examination for Dietitians (Registered Dietitian / RDN Credential)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Commission on Dietetic Registration (CDR)',
    frequency:
      'Administered year-round by appointment at over 250 Pearson VUE test centers once CDR validates candidate eligibility',
    mode: 'online',
    duration:
      'Administered at over 250 Pearson VUE test centers (confirm current format, sitting length, and exam-day policies in the CDR Examination FAQ and RD Handbook for Candidates)',
    totalMarks:
      'CDR entry-level competency credentialing examination based on CDR’s five-year Test Specifications (Content Outline effective 1 January 2022; review the Examination FAQ and RD Handbook for Candidates for format and scoring rules)',
    eligibility:
      'Requires: (1) a minimum of a graduate degree from a USDE-recognized accredited institution (or an evaluated equivalent foreign degree); (2) nutrition-related coursework through an ACEND-accredited Didactic Program in Dietetics (DPD), Coordinated Program (CP), or Graduate Program (GP); and (3) ACEND-accredited supervised practice through a Dietetic Internship (DI), ISPP, Doctorate ISPP, CP, or GP. In May 2026, the CDR Board established a lifetime limit of eight attempts for candidates who establish exam eligibility on or after 1 January 2027.',
    websiteUrl: 'https://www.cdrnet.org/RDExamOverview',
    descriptionEn:
      'The CDR RDN Registration Examination for Dietitians is the entry-level credentialing exam administered by the Commission on Dietetic Registration. Passing the examination after CDR eligibility validation grants the Registered Dietitian (RD) credential along with the optional equivalent Registered Dietitian Nutritionist (RDN) designation (CDR registration ID cards display both RD and RDN at no extra cost and with identical recertification requirements). To establish eligibility, candidates must complete a graduate degree from a USDE-recognized accredited institution (or an evaluated equivalent foreign degree), ACEND-accredited coursework (DPD, CP, or GP), and ACEND-accredited supervised practice (DI, ISPP, Doctorate ISPP, CP, or GP). Validated candidates receive scheduling instructions from CDR’s testing vendor Pearson and sit the exam year-round at over 250 Pearson VUE test centers. CDR updates test specifications every five years (the Content Outline in effect became effective 1 January 2022) and offers an optional USD 350 Test Bundle Voucher covering two test attempts for candidates seeking discounted retesting coverage. Under a May 2026 CDR Board policy, candidates establishing exam eligibility on or after 1 January 2027 are subject to a lifetime limit of eight examination attempts. Separate US state licensure or certification laws (such as LDN or CDN) operate under state licensure and certification regulations. This summary provides general educational guidance, not US state licensure or immigration advice — confirm active fees, candidate handbook rules, and state licensure or certification rules directly on cdrnet.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CDR — RD Exam Overview (250+ Pearson VUE Centers, 8-Attempt Cap & USD 350 Test Bundle)',
        url: 'https://www.cdrnet.org/RDExamOverview',
      },
      {
        label: 'CDR — RD / RDN Credential Overview',
        url: 'https://www.cdrnet.org/RDN',
      },
      {
        label: 'CDR — RD Examination Eligibility Requirements (Graduate Degree, ACEND Coursework & Supervised Practice)',
        url: 'https://www.cdrnet.org/RDNeligibility',
      },
      {
        label: 'CDR — RDN Credential FAQ (RD/RDN Equivalence & State Licensure Note)',
        url: 'https://www.cdrnet.org/rdncredentialfaq',
      },
      {
        label: 'CDR — RD Examination Pass/Fail Statistics',
        url: 'https://www.cdrnet.org/RDExamStats',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'epac-epo-europe',
    slug: 'epac-epo-europe',
    shortName: 'EPO EPAC',
    fullName:
      'European Patent Administration Certification (Four Modular Online Examinations)',
    region: 'europe',
    domain: 'law',
    conductingBody: 'European Patent Office (EPO)',
    frequency:
      'Modular annual online examination sitting (EPAC 2026 held on 5 November 2026 across all four modules; enrolment 15 April–15 September 2026; optional WISEflow practical tests in October)',
    mode: 'online',
    duration:
      'EPAC 2026 schedule (CET): Module 1 — 60 minutes (09:30–10:30); Module 2 — 75 minutes (11:15–12:30); Module 3 — 75 minutes (14:00–15:15); Module 4 — 75 minutes (16:00–17:15)',
    totalMarks:
      'Four independent modular multiple-choice online examinations (no free-text answers) delivered via WISEflow in English, German, or French; each passed module earns an EPO-issued diploma and passing all four earns the full EPAC certification',
    eligibility:
      'Open to patent paralegals, patent administrators, formalities officers, and other IP professionals worldwide across industry, private practice, and academia — EPO states there are no restrictions regarding education, residence, or professional experience. Candidates must create a personal profile on the European Qualification and Certification Portal (EQC portal), upload a valid passport or national identity card for ID verification, and complete enrolment and payment by the strict deadline.',
    websiteUrl:
      'https://www.epo.org/en/learning/eqe-epac/epac-european-patent-administration-certification',
    costUsd:
      'EPAC 2026 enrolment fee: EUR 50 per module (payable by credit card or bank transfer only; EPO deposit accounts cannot be debited); formal review request fee under Article 12 of the EPAC rules: EUR 300',
    descriptionEn:
      'EPO EPAC is the European Patent Office’s modular online certification for professionals managing European (EPC) and international (PCT) patents. Redesigned into a modular four-module structure from 2026 onwards, EPAC certifies competency across filing, prosecution, grant, post-grant maintenance, appeals, validation, Unitary Patent procedures, and PCT national/regional phase entry. The four modules are: Module 1 (Patent law: EPC and PCT — foundational module, 60 minutes), Module 2 (EPO procedures in filing, search and examination, 75 minutes), Module 3 (EPO post-grant procedures: appeals, validation and Unitary Patent, 75 minutes), and Module 4 (PCT procedure and entry into national/regional phases, 75 minutes). Each module uses multiple-choice online question types (no free-text answers) delivered through WISEflow in the candidate’s chosen EPO official language (English, German, or French). Candidates may complete modules in any order within the same year or across several years, earning an individual EPO diploma for each passed module and the full EPAC certification upon passing all four. There are no education, residence, or professional-experience prerequisites; candidates verify identity with a passport or national ID on the EQC portal before paying EUR 50 per module by credit card or bank transfer (EUR 300 fee to request a formal Article 12 review). This summary provides general educational guidance, not European legal or patent-practice advice — confirm next-cycle enrolment deadlines, syllabus updates, and marking rules directly on epo.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EPO — European Patent Administration Certification (EPAC 2026 Modular Format, Schedule, EUR 50 Fee & WISEflow)',
        url: 'https://www.epo.org/en/learning/eqe-epac/epac-european-patent-administration-certification',
      },
      {
        label: 'EPO — EPAC Benefits, Four Modules, No Education/Residence Restrictions & Timeline',
        url: 'https://www.epo.org/en/learning/eqe-epac/epac-european-patent-administration-certification/epac-benefits-and-timeline',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'dcnz-rex-nz',
    slug: 'dcnz-rex-nz',
    shortName: 'DCNZ Registration',
    fullName:
      'Dental Council of New Zealand Registration Examinations (NZDSREX, NZOHTREX, NZDHREX, NZDTREX, NZDTechREX & NZCDTechREX)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Dental Council | Te Kaunihera Tiaki Niho (administered on Council’s behalf by accredited New Zealand educational institutions)',
    frequency:
      'Profession-specific schedules after DCNZ eligibility confirmation (administered on the Council’s behalf by educational institutions delivering Council-accredited programmes; dental specialist and dental technology exams are set up on a needs basis)',
    mode: 'both',
    duration:
      'Varies by oral-health profession; where separate written and clinical components exist, candidates must pass the written component before sitting the clinical component',
    totalMarks:
      'Competency assessment against New Zealand registration standards; every examination and every component must be passed in its entirety in a single sitting (partial retakes are not permitted; results are issued in writing only, never by phone)',
    eligibility:
      'Governed by the Health Practitioners Competence Assurance Act 2003 (HPCA Act) and DCNZ’s Registration Examinations Policy (issued 1 July 2026). Applicants must hold an appropriate profession-specific entry qualification (dental hygiene, dental therapy, oral health therapy, dental technology, clinical dental technology, or — for NZDSREX — a minimum 2-year full-time equivalent postgraduate specialist qualification plus research evidence) and demonstrate fitness for registration (including English language, criminal convictions, and health) when applying. Eligible applicants have a maximum of three years from their first attempt and three attempts in total (one special allowance may be sought within 7 days of an exam for documented illness or exceptional circumstances; refunds are not available for special allowances and withdrawals under 40 days generally receive no partial refund). General dentists sit NZDREX administered separately by the National Dental Examining Board of Canada (NDEB).',
    websiteUrl:
      'https://dcnz.org.nz/i-want-to-practise-in-new-zealand/registration-by-pathway/registration-examination',
    descriptionEn:
      'DCNZ Registration Examinations are the Dental Council of New Zealand’s statutory competency exams under the HPCA Act 2003 for oral health roles. Gazetted as prescribed qualifications for overseas-qualified practitioners whose qualifications are not directly recognised, the Council’s Registration Examinations Policy (approved 8 June 2026, issued 1 July 2026) governs six profession-specific examinations administered on DCNZ’s behalf by accredited New Zealand educational institutions: NZDSREX (dental specialists), NZOHTREX (oral health therapy), NZDHREX (dental hygiene), NZDTREX (dental therapy), NZDTechREX (dental technology), and NZCDTechREX (clinical dental technology). General dentist registration examination candidates sit the separate NZDREX administered by the National Dental Examining Board of Canada (NDEB: AFK, ACJ, and NDECC). Applicants must first demonstrate both an eligible entry qualification (for NZDSREX, at least a two-year full-time equivalent postgraduate specialist qualification with research activity) and fitness for registration — including English language, criminal conviction, and health standards. Each eligible candidate is limited to three attempts within three years of their first attempt and must pass all components in a single sitting without partial retakes; passing the written part is required before attempting any separate clinical part. Candidates affected by illness or exceptional circumstances may apply within seven days for at most one special allowance across all attempts so the failed sitting is not counted toward the three-attempt limit. Passing the exam enables a separate registration application and annual practising certificate (APC) process with DCNZ. This summary provides general educational guidance, not New Zealand registration or immigration advice — confirm active exam dates, institution fees, and pathway eligibility directly on dcnz.org.nz.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Dental Council of New Zealand — Registration Examination Pathway Overview',
        url: 'https://dcnz.org.nz/i-want-to-practise-in-new-zealand/registration-by-pathway/registration-examination',
      },
      {
        label: 'Dental Council of New Zealand — Registration Examinations Policy (Issued 1 July 2026, PDF)',
        url: 'https://dcnz.org.nz/assets/Uploads/Policies/Registration-examinations-policy.pdf',
      },
      {
        label: 'Dental Council of New Zealand — Dentists & Dental Specialists Fees and Levies (2026–27 APC Reference)',
        url: 'https://dcnz.org.nz/about-the-dental-council/fees/dentists-and-dental-specialists',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'ahpc-qe-singapore',
    slug: 'ahpc-qe-singapore',
    shortName: 'AHPC QE',
    fullName: 'Allied Health Professions Council Qualifying Examinations (Singapore)',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody:
      'Allied Health Professions Council (AHPC), administered by Singapore Institute of Technology (SIT) & National University of Singapore (NUS)',
    frequency:
      'Diagnostic Radiography, Occupational Therapy & Physiotherapy: 3 times yearly at SIT Punggol (2027 dates: 18–19 Feb [deadline 7 Jan], 26–27 Apr [15 Mar], 23–24 Aug [12 Jul]); Speech-Language Therapy: annually at NUS (2027: Written 2–3 Jun, Viva 4 Jun [deadline 31 Mar])',
    mode: 'offline',
    duration:
      'SIT (Diagnostic Radiography, Occupational Therapy & Physiotherapy): 2 days (Physiotherapy practical extends to a 3rd day if >18 candidates; max 36 Physiotherapy candidates per sitting); NUS (Speech-Language Therapy): written (Child & Adult) and oral viva over 3 half days (minimum 2 registered candidates to run)',
    totalMarks:
      'Professional equivalency examination assessing professional knowledge and skills for conditional registration; results are final (no appeals) and issued in 4 to 6 weeks (SIT) or around 2 to 4 weeks (NUS) directly to both the candidate and AHPC',
    eligibility:
      'Required for foreign-trained applicants whose basic professional qualification is not on AHPC’s List of Recognised Qualifications to be eligible for conditional registration (practising without AHPC registration and a valid Practising Certificate is an offence under Section 29 of Singapore’s Allied Health Professions Act; there has been no QE for Radiation Therapy since January 2019). Applicants must first apply to AHPC for registration, hold at least a degree in the relevant discipline, hold a Singapore employment offer from a Readiness-Reviewed employer meeting Supervised Practice Guidelines, and have passed any national exam in their country of qualification. Speech-Language Therapy candidates must also meet AHPC’s English Language Proficiency requirement before enrolling for QE. Candidates are allowed a maximum of three attempts; AHPC holds registration applications up to 1 year (Diagnostic Radiography, Occupational Therapy, Physiotherapy) or up to 2 years (Speech-Language Therapy) from the eligibility letter date.',
    websiteUrl:
      'https://www.ahpc.gov.sg/for-professionals/apply-for-registration/qualifying-examinations/',
    costUsd:
      'Diagnostic Radiography, Occupational Therapy & Physiotherapy (SIT): SGD 2,000 before GST per sitting (subject to prevailing GST; non-refundable after confirmation); Speech-Language Therapy (NUS): SGD 2,990 before GST / SGD 3,259.10 including 9% GST per sitting (refunded if only 1 candidate registers)',
    descriptionEn:
      'AHPC QE is Singapore’s statutory Qualifying Examination under the Allied Health Professions Act for foreign-trained allied health practitioners. Required when a foreign-trained applicant’s basic professional qualification is not on the Allied Health Professions Council (AHPC) List of Recognised Qualifications, passing the QE is needed for conditional registration (practising in Singapore without AHPC registration and a valid Practising Certificate is an offence under Section 29 of the Allied Health Professions Act; Radiation Therapy has had no QE since January 2019). Applicants must hold a relevant degree, pass any national exam in their country of qualification, and secure a Singapore employment offer from a Readiness-Reviewed employer able to provide supervised practice before submitting a registration application to AHPC and receiving an eligibility letter (which the employer submits as a certified copy to the exam provider). For Diagnostic Radiography, Occupational Therapy, and Physiotherapy, Singapore Institute of Technology (SIT Punggol) conducts the QE three times per year (2027 sittings: 18–19 February, 26–27 April, and 23–24 August; SGD 2,000 before GST per sitting; Physiotherapy capped at 36 candidates per sitting; results in 4–6 weeks; AHPC holds the registration application for up to 1 year). For Speech-Language Therapy, the National University of Singapore (NUS) conducts the written (Child and Adult) and viva examinations annually over three half days (2027: 2–4 June; SGD 2,990 before GST / SGD 3,259.10 incl. 9% GST; English Language Proficiency required prior to QE; results in 2–4 weeks; AHPC holds the application for up to 2 years). Candidates have at most three attempts and results are final with no appeals. This summary provides general educational guidance, not Singapore registration or employment-pass advice — confirm active schedules, GST rates, and Readiness Review rules directly on ahpc.gov.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'AHPC Singapore — Qualifying Examinations (2027 Schedule, SIT/NUS Fees, 3-Attempt Cap & 1–2 Year Holds)',
        url: 'https://www.ahpc.gov.sg/for-professionals/apply-for-registration/qualifying-examinations/',
      },
      {
        label: 'AHPC Singapore — Foreign-Trained Allied Health Professionals Registration Requirements & Readiness Review',
        url: 'https://www.ahpc.gov.sg/for-professionals/apply-for-registration/requirements-for-registration-application/foreign-trained-allied-health-professionals/',
      },
      {
        label: 'AHPC Singapore — List of Recognised Qualifications',
        url: 'https://www.ahpc.gov.sg/for-professionals/apply-for-registration/list-of-recognised-qualifications/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'aibe-india',
    slug: 'aibe-india',
    shortName: 'AIBE',
    fullName: 'All India Bar Examination (Bar Council of India Certificate of Practice)',
    region: 'india',
    domain: 'law',
    conductingBody: 'Bar Council of India (BCI)',
    frequency:
      'Certification examination conducted twice a year across cities in India in national and regional languages (confirm each edition’s official schedule on allindiabarexamination.com)',
    mode: 'offline',
    duration:
      '3 hours 30 minutes offline OMR examination (reporting by 11:30 AM, no entry after 1:15 PM per BCI Examination Guidelines; candidates with >40% certified disability receive 20 minutes extra time per hour)',
    totalMarks:
      'Offline multiple-choice OMR examination marked exclusively with Blue or Black ball-point pen (pencil causes disqualification); open-book strictly limited to Bare Acts without notes and comments',
    eligibility:
      'Approved by the Bar Council of India on 30 April 2010 under Section 49 of the Advocates Act, 1961 and mandatory for law graduates from academic year 2009–2010 onwards seeking a Certificate of Practice in Indian courts. Under BCI’s updated AIBE-XX onwards registration notification (in compliance with Supreme Court directions), eligible categories from BCI-recognised universities and BCI-approved colleges include: (1) final-semester 3-year or 5-year LL.B. students with no backlogs from previous semesters; (2) passed-out LL.B. graduates awaiting degree conferral; and (3) LL.B. graduates who have not enrolled with a State Bar Council or have surrendered their enrolment certificate (alongside advocates provisionally enrolled under Section 24 of the Advocates Act). Under BCI Resolution dated 31 January 2017, provisional enrolment confers a 2-year right to practise while candidates may take AIBE an unlimited number of times until they pass; under BCI’s AIBE-XX onwards notification undertaking, employed graduates who have not enrolled or have surrendered enrolment due to employment are eligible for enrolment for six months after passing AIBE, after which they must reappear for AIBE to practise law.',
    websiteUrl: 'https://www.allindiabarexamination.com/about.html',
    descriptionEn:
      'AIBE is the Bar Council of India’s statutory offline multiple-choice examination awarding the Certificate of Practice to Indian law graduates. Framed under Section 49 of the Advocates Act, 1961 and approved by the Bar Council of India (BCI) on 30 April 2010, AIBE is mandatory for LL.B. graduates from the 2009–2010 academic year onwards who wish to practise as advocates in Indian courts, tribunals, and administrative bodies. Conducted offline in national and regional languages over three and a half hours using OMR answer sheets marked strictly with a Blue or Black ball-point pen, AIBE permits candidates to carry only Bare Acts without notes and comments into the examination hall (electronic devices, books, and annotated texts are strictly prohibited; candidates with more than 40% certified disability receive 20 minutes extra time per hour and scribe provisions under BCI guidelines). Following Supreme Court directions reflected in BCI’s AIBE-XX onwards notification, registration eligibility covers not only State Bar Council-enrolled advocates but also final-semester 3-year or 5-year LL.B. students without backlogs, passed-out LL.B. graduates awaiting degrees, and LL.B. graduates from BCI-recognised universities or BCI-approved colleges who have not yet enrolled or have surrendered enrolment certificates (employed unenrolled or surrendered-enrolment passers have six months to enrol after passing AIBE or must reappear for AIBE to practise law). Per BCI Resolution dated 31 January 2017, while provisional State Bar Council enrolment allows practice for two years, candidates face no limit on the number of AIBE attempts until they qualify. This summary provides general educational guidance, not Indian legal-practice advice — confirm active edition dates, fees, syllabus updates, and State Bar Council enrolment rules directly on allindiabarexamination.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Bar Council of India — About AIBE (Advocates Act §49, 3.5-Hour Format & Unlimited Attempts Resolution)',
        url: 'https://www.allindiabarexamination.com/about.html',
      },
      {
        label: 'Bar Council of India — AIBE-XX Onwards Updated Eligibility Notification (Final-Year, Unenrolled & Surrendered Enrolment)',
        url: 'https://www.allindiabarexamination.com/notification.html',
      },
      {
        label: 'Bar Council of India — Official Examination Guidelines for AIBE (Bare Acts Without Notes, OMR Rules & Disability Extra Time, PDF)',
        url: 'https://www.allindiabarexamination.com/img/ExaminationGuidelinesforAIBE.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
