import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 17C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations):
 *   1. sra-sqe           — Solicitors Qualifying Examination (SQE — SRA) [UK & Ireland]
 *   2. staatsexamen-nt2  — Dutch State Exam NT2 (Programma I & II — CvTE / DUO) [Europe]
 *   3. adc-dental-exam   — Australian Dental Council (ADC) Assessment & Examinations [Australia & New Zealand]
 *   4. ndeb-canada       — National Dental Examining Board of Canada (NDEB) Examinations [Canada]
 *   5. are-ncarb         — Architect Registration Examination (ARE 5.0 — NCARB) [USA]
 *   6. singapore-o-level — Singapore-Cambridge GCE O-Level Examination (SEAB) [East & Southeast Asia]
 *
 * Every fact, statutory reference, fee, validity window, and URL was verified directly against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator and ministry pages on 2026-12-13.
 */
export const WAVE17C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'sra-sqe',
    slug: 'sra-sqe',
    shortName: 'SRA SQE',
    fullName: 'Solicitors Qualifying Examination (SQE — England & Wales)',
    region: 'uk-ireland',
    domain: 'law',
    conductingBody: 'Solicitors Regulation Authority (SRA)',
    frequency:
      'Bookable SQE1 and SQE2 assessments overseen by the Solicitors Regulation Authority (verify booking windows and current dates directly via sra.org.uk)',
    mode: 'online',
    duration:
      'Two-stage statutory solicitor assessment comprising SQE1 and SQE2 alongside two years’ full-time equivalent Qualifying Work Experience (QWE)',
    totalMarks:
      'Candidates must pass both parts of the SQE (SQE1 and SQE2), hold a degree in any subject or equivalent Level 6 qualification, complete two years’ full-time equivalent Qualifying Work Experience (QWE), and meet SRA character and suitability requirements',
    eligibility:
      'Aspiring solicitors in England and Wales holding a degree in any subject (or equivalent Level 6 qualification, including Level 9 in Scotland or validated overseas degrees) as well as qualified lawyers seeking exemptions; confirm exact eligibility and exemptions on sra.org.uk.',
    websiteUrl: 'https://www.sra.org.uk/become-solicitor/sqe/',
    costUsd:
      'Degree qualification validation through Atlantic Data costs GBP 36 for UK/Ireland degrees and Level 6 equivalent qualifications and GBP 54.84 for international degrees (some institutions charge extra verification fees); verify current SQE1/SQE2 assessment fees directly via sra.org.uk.',
    descriptionEn:
      'SRA SQE (Solicitors Qualifying Examination) is the Solicitors Regulation Authority’s statutory route for qualifying as a solicitor in England and Wales. To qualify through the SQE route, candidates must satisfy four core requirements: hold a degree in any subject or an equivalent Level 6 qualification, pass both parts of the SQE (SQE1 and SQE2), complete two years of full-time equivalent Qualifying Work Experience (QWE), and pass SRA character and suitability checks. Degree validation is submitted online via mySRA and processed by Atlantic Data (targeting 10 working days, or longer for non-UK qualifications), costing GBP 36 for UK and Ireland qualifications (including Scottish Level 9 equivalents) or GBP 54.84 for international degrees; the SRA notes that degree validation does not serve as proof of English or Welsh language proficiency where an applicant holds an SQE2 exemption. Qualifying Work Experience must give candidates the opportunity to develop at least two solicitor competences, can be claimed retrospectively for past paid or volunteer roles with no time cap provided records exist for confirmation by a solicitor or Compliance Officer for Legal Practice (COLP), and only needs to be registered in mySRA by the time the candidate applies for admission. The SRA also lists solicitor apprenticeship pathways and has awarded GBP 360,000 across 11 organisations through its SQE fund for disadvantaged candidates. This summary is general educational information, not legal or UK immigration advice — always confirm current SQE assessment dates, fees, exemptions for qualified lawyers, and admission rules directly on sra.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Solicitors Regulation Authority (SRA) — Solicitors Qualifying Examination (SQE) Route Overview',
        url: 'https://www.sra.org.uk/become-solicitor/sqe/',
      },
      {
        label: 'SRA — Qualifying Work Experience (QWE) Rules, Retrospective Claims & Confirmation in mySRA',
        url: 'https://www.sra.org.uk/become-solicitor/sqe/qualifying-work-experience-candidates/',
      },
      {
        label: 'SRA — Checking and Validating Your Degree (Atlantic Data GBP 36 / GBP 54.84 Fees & Level 6 Equivalence)',
        url: 'https://www.sra.org.uk/become-solicitor/sqe/check-validate-qualification/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'staatsexamen-nt2',
    slug: 'staatsexamen-nt2',
    shortName: 'Staatsexamen NT2',
    fullName: 'Dutch State Exam NT2 (Staatsexamen Nederlands als tweede taal)',
    region: 'europe',
    domain: 'language',
    conductingBody: 'College voor Toetsen en Examens (CvTE) & DUO',
    frequency:
      'Scheduled examination dates on separate days for each of the four skills across six Dutch test locations (check the official timetable and register via DUO from 8 weeks in advance)',
    mode: 'online',
    duration:
      'Four computer-based skill examinations (Reading, Writing, Listening, and Speaking), each scheduled on a separate day in person at a Dutch exam centre',
    totalMarks:
      'Two CEFR-aligned proficiency tracks — Program I (CEFR B1, for MBO 3/4 vocational study and work) and Program II (CEFR B2, for HBO applied universities and research universities); passing each skill awards an official certificate, and passing all four skills awards the permanent Diploma staatsexamen Nt2',
    eligibility:
      'Non-native Dutch speakers aged 17 and older wishing to study, work, or fulfil civic integration or Dutch citizenship language requirements in the Netherlands; no prior educational diploma is required, and candidates may sit Program II directly without first taking Program I (not intended for holders of Dutch vmbo or havo diplomas).',
    websiteUrl: 'https://www.staatsexamensnt2.nl/English',
    costUsd:
      'EUR 50 per skill examination (EUR 200 total for all four sections, identical for Program I and Program II); paid during registration through DUO.',
    descriptionEn:
      'Staatsexamen NT2 (Staatsexamen Nederlands als tweede taal) is the official Dutch national second-language exam overseen by CvTE and administered by DUO. Designed for non-native Dutch speakers aged 17 and older regardless of prior educational background, it operates at two CEFR-aligned levels: Program I (CEFR B1), targeted at vocational MBO Level 3 and 4 study or employment, and Program II (CEFR B2), targeted at Dutch-taught programmes at universities of applied sciences (HBO) and research universities as well as professional employment (candidates may sit Program II directly without first completing Program I). Both programmes assess four skills on computer — Reading (Lezen), Writing (Schrijven), Listening (Luisteren), and Speaking (Spreken) — taken in person on separate days across six Dutch centres: Amsterdam, Eindhoven, Rijswijk, Rotterdam, Utrecht, and Zwolle (only the Van Dale Pocketwoordenboek NT2 dictionary is permitted during Reading and Writing). Registration opens via DUO from eight weeks in advance at EUR 50 per exam (EUR 200 for all four sections), and candidates bring valid ID and their DUO confirmation letter on test day. Passing all four parts earns the Diploma staatsexamen Nt2, which carries no expiration date and needs no renewal, though Dutch schools and universities set their own admission rules independently and passing NT2 does not automatically grant admission. This summary is general educational information, not Dutch immigration or civic-integration legal advice — confirm active timetables and university language rules on staatsexamensnt2.nl and duo.nl.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Staatsexamens Nt2 (CvTE) — Official English Overview (Program I/II, EUR 50/200 Fees, 6 Locations & No Expiry)',
        url: 'https://www.staatsexamensnt2.nl/English',
      },
      {
        label: 'Staatsexamens Nt2 (CvTE) — Wat is het staatsexamen Nt2? (MBO/HBO/WO Levels, Computer Format & Dictionary Rule)',
        url: 'https://www.staatsexamensnt2.nl/over-het-staatsexamen-nt2/wat-is-het-staatsexamen-nt2',
      },
      {
        label: 'Staatsexamens Nt2 (CvTE) — Hoe gebruik je het diploma Nt2? (Age 17+, Admissions & Work)',
        url: 'https://www.staatsexamensnt2.nl/over-het-staatsexamen-nt2/hoe-gebruik-je-het-diploma',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'adc-dental-exam',
    slug: 'adc-dental-exam',
    shortName: 'ADC Dental Exam',
    fullName: 'Australian Dental Council (ADC) Dental Practitioner Assessment & Examinations',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australian Dental Council (ADC)',
    frequency:
      'Initial Assessment open year-round (~8 weeks); Written Examination held twice yearly (usually March and September via Pearson VUE); Practical Examination scheduled across multi-month assessment periods',
    mode: 'online',
    duration:
      'Three-stage process: Initial Assessment (~8 weeks), two-day Written Examination via Pearson VUE (~5 months application-to-results), and two-day Practical Examination (technical skills day + clinical skills day; ~4–7 months application-to-results)',
    totalMarks:
      'Three sequential stages required before applying for general registration with the Dental Board of Australia: valid Initial Assessment (valid 7 years), pass on two-day Written Examination (valid 5 years), and pass on two-day Practical Examination (does not expire)',
    eligibility:
      'Overseas-qualified dentists holding a minimum four-year full-time university dental degree or diploma from a recognised university whose qualification does not directly meet Dental Board of Australia registration requirements.',
    websiteUrl: 'https://www.adc.org.au/internationally-qualified-dental-practitioners/dentists/overview/',
    costUsd:
      'AUD 647 Initial Assessment application (AUD 35 registration renewal), AUD 2,122 Written Examination, and AUD 4,775 Practical Examination (verify current fees and 2027 period dates on adc.org.au).',
    descriptionEn:
      'ADC Dental Exam (Australian Dental Council) is the statutory three-stage competency pathway for overseas dentists seeking registration in Australia. Stage 1 (Initial Assessment, AUD 647 application fee; AUD 35 renewal) evaluates eligibility via an ADC Connect account for candidates holding a minimum four-year full-time recognised university dental degree or diploma whose qualification does not directly qualify for registration with the Dental Board of Australia; processing takes approximately eight weeks and a successful Initial Assessment remains valid for seven years. Stage 2 (Written Examination, AUD 2,122) is a two-day computer-based examination delivered globally in partnership with Pearson VUE twice per year — typically in March and September (for example, 17–18 March 2027 for 2027 Period 1) — testing scientific knowledge, clinical judgement, and reasoning relevant to Australian dental practice; a passing Written Examination result remains valid for five years. Stage 3 (Practical Examination, AUD 4,775) runs across two days — one technical skills day and one clinical skills day — and must be completed within five years of passing the Written Examination (candidates cannot sit consecutive practical examination periods due to seat capacity); once passed, the Practical Examination result does not expire and allows the candidate to apply for Dental Board of Australia registration. ADC explicitly states it does not endorse proprietary preparation courses. This summary is general educational information, not Australian migration or Dental Board of Australia registration advice — always verify current fees, deadlines, and handbooks directly on adc.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Australian Dental Council (ADC) — Internationally Qualified Dentists Three-Stage Overview & 2027 Schedule',
        url: 'https://www.adc.org.au/internationally-qualified-dental-practitioners/dentists/overview/',
      },
      {
        label: 'ADC — Stage 1 Initial Assessment (4-Year Degree, AUD 647 Fee, 7-Year Validity & ADC Connect)',
        url: 'https://www.adc.org.au/internationally-qualified-dental-practitioners/dentists/initial-assessment/',
      },
      {
        label: 'ADC — Stage 2 Written Examination (Pearson VUE, 2-Day Format, AUD 2,122 Fee & 5-Year Validity)',
        url: 'https://www.adc.org.au/internationally-qualified-dental-practitioners/dentists/written-examination/',
      },
      {
        label: 'ADC — Stage 3 Practical Examination (2-Day Technical/Clinical Format, AUD 4,775 Fee & Non-Expiring Pass)',
        url: 'https://www.adc.org.au/internationally-qualified-dental-practitioners/dentists/practical-examination/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'ndeb-canada',
    slug: 'ndeb-canada',
    shortName: 'NDEB Canada',
    fullName: 'National Dental Examining Board of Canada (NDEB) Certification & Equivalency Examinations',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'National Dental Examining Board of Canada (NDEB)',
    frequency:
      'Scheduled examination sittings (AFK offered electronically via Prometric and in booklet format in Canada and select international sites; NDECC delivered throughout the year; verify active dates on ndeb-bned.ca)',
    mode: 'both',
    duration:
      'Virtual OSCE (200 questions: 50 single-answer MCQs + 150 case-based items) for accredited-programme graduates; non-accredited graduates first complete the three-exam Equivalency Process (AFK, ACJ, and two-component NDECC)',
    totalMarks:
      'NDEB uses test equating with a standardised passing score of 75 across its examinations; AFK and Virtual OSCE are each capped at a maximum of three attempts, and NDECC candidates have five years to pass both Clinical Skills and Situational Judgment components',
    eligibility:
      'Graduates (or final-year students within four months of graduation for the Virtual OSCE) of CDAC-accredited dental programmes enter the NDEB Certification Process directly; graduates of non-accredited government-authorised dental degrees complete the Equivalency Process (or an accredited Canadian Qualifying/Degree Completion or BTDPC programme) before certification.',
    websiteUrl: 'https://ndeb-bned.ca/how-to-become-a-dentist-in-canada/',
    costUsd:
      'Virtual OSCE CAD 1,750; Equivalency Process (effective July 1, 2025): one-time application CAD 900, AFK CAD 1,000, ACJ CAD 1,350, and NDECC CAD 6,500 (CAD 3,250 Clinical Skills + CAD 3,250 Situational Judgment).',
    descriptionEn:
      'NDEB Canada (National Dental Examining Board of Canada) administers the national competency exams required for general dentist licensure in Canada. Graduates of dental programmes accredited or recognised by the Commission on Dental Accreditation of Canada (CDAC) pursuant to a mutual recognition agreement enter the Certification Process directly by sitting the Virtual OSCE (CAD 1,750; 200 questions comprising 50 standard single-answer multiple-choice items and 150 case-based questions using photos, radiographs, and charts; maximum three attempts; eligible up to four months before graduation). Graduates of non-accredited university dental programmes must first establish equivalency through one of three routes: completing an accredited Canadian Qualifying/Degree Completion programme, completing an accredited BTDPC programme (if already in the Equivalency Process), or passing the three-examination NDEB Equivalency Process — the Assessment of Fundamental Knowledge (AFK, CAD 1,000, 200 single-answer MCQs in two two-hour parts delivered electronically via Prometric or in booklet format at select exam sites, standardised pass score 75, maximum three attempts), the Assessment of Clinical Judgement (ACJ, CAD 1,350), and the NDECC (CAD 6,500 total across Clinical Skills and Situational Judgment, with a five-year window to pass both components and candidate-status expiry effective May 2027). NDEB notes that there is no reciprocity with the Australian Dental Council, while NDEB Equivalency graduates may apply for registration in New Zealand under a bilateral agreement. Provincial Dental Regulatory Authorities (DRAs) independently govern final licensure, jurisprudence tests, and language proofs. This summary is general educational information, not Canadian immigration or dental-licensing advice — verify current schedules and fees on ndeb-bned.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NDEB Canada — How to Become a Dentist in Canada (Accredited, Non-Accredited & Provincial DRA Licensure)',
        url: 'https://ndeb-bned.ca/how-to-become-a-dentist-in-canada/',
      },
      {
        label: 'NDEB Canada — Entry-to-Practice: Graduates of Non-Accredited Dental Programs (3 Pathways)',
        url: 'https://ndeb-bned.ca/equivalency-process/entry-to-practice-graduates-of-non-accredited-dental-programs/',
      },
      {
        label: 'NDEB Canada — Assessment of Fundamental Knowledge (AFK: Pass Score 75, 3 Attempts & Prometric)',
        url: 'https://ndeb-bned.ca/equivalency-process/assessment-of-fundamental-knowledge/',
      },
      {
        label: 'NDEB Canada — NDECC (5-Year Completion Window & May 2027 Candidate-Status Policy)',
        url: 'https://ndeb-bned.ca/equivalency-process/ndecc-2/',
      },
      {
        label: 'NDEB Canada — Virtual OSCE (200 Questions, CAD 1,750 Fee & 3-Attempt Cap)',
        url: 'https://ndeb-bned.ca/certification-process/virtual-osce/',
      },
      {
        label: 'NDEB Canada — Equivalency Process Fee Schedule (Effective July 1, 2025)',
        url: 'https://ndeb-bned.ca/equivalency-process/fees/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'are-ncarb',
    slug: 'are-ncarb',
    shortName: 'ARE 5.0 (NCARB)',
    fullName: 'Architect Registration Examination (ARE 5.0 — NCARB)',
    region: 'usa',
    domain: 'engineering',
    conductingBody: 'National Council of Architectural Registration Boards (NCARB)',
    frequency:
      'Computer-based appointments scheduled by individual division through PSI (in-person test centres or online-proctored appointments) once jurisdiction exam eligibility is approved',
    mode: 'online',
    duration:
      'Six independent examination divisions (Practice Management, Project Management, Programming & Analysis, Project Planning & Design, Project Development & Documentation, Construction & Evaluation) scheduled individually',
    totalMarks:
      'Candidates must pass all six ARE 5.0 divisions required across all 55 U.S. licensing jurisdictions; NCARB provides a free 75-question demo exam and full-length practice exams inside each NCARB Record',
    eligibility:
      'Candidates holding an NCARB Record who obtain exam eligibility from their chosen U.S. state or territorial architecture licensing board (jurisdictions set individual education, AXP experience, and five-year test activity requirements).',
    websiteUrl: 'https://www.ncarb.org/pass-the-are',
    descriptionEn:
      'ARE 5.0 (NCARB) — the Architect Registration Examination — is the six-division licensure exam required across all 55 U.S. jurisdictions for architects. Developed by the National Council of Architectural Registration Boards (NCARB) to assess knowledge and skills critical to building health, safety, and welfare alongside project management and interdisciplinary coordination, ARE 5.0 comprises six divisions: Practice Management, Project Management, Programming and Analysis, Project Planning and Design, Project Development and Documentation, and Construction and Evaluation. Candidates with an active NCARB Record request testing eligibility through their target licensing board and schedule divisions through PSI either at physical test centres or via online proctoring (supported by a free 30-minute PSI online-proctoring trial appointment, a free 75-question demo exam across all six divisions, and free full-length practice exams inside an active NCARB Record). On April 30, 2023, NCARB retired its five-year rolling clock and implemented its version-bound Score Validity Policy on May 1, 2023 (accepted by all 55 U.S. jurisdictions): passed divisions remain valid throughout the exam version in which they were taken and throughout the subsequent exam version (with at least 18 months’ notice before retiring any exam version), although most jurisdictions enforce a five-year test activity requirement under which testing eligibility can lapse if no division attempt is completed within five years. This summary is general educational information, not architectural-licensing legal advice — always confirm current fees, AXP hours, and state board eligibility rules directly on ncarb.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NCARB — ARE 5.0 Overview (6 Divisions & All U.S. Jurisdictions Requirement)',
        url: 'https://www.ncarb.org/pass-the-are',
      },
      {
        label: 'NCARB — Score Validity Policy (Retirement of 5-Year Rolling Clock & Two-Version Rule)',
        url: 'https://www.ncarb.org/pass-the-are/start/rolling-clock',
      },
      {
        label: 'NCARB — Requesting Exam Eligibility & Five-Year Test Activity Status',
        url: 'https://www.ncarb.org/pass-the-are/start/exam-eligibility',
      },
      {
        label: 'NCARB — ARE 5.0 Test Prep, PSI Delivery, Online Proctoring Trial & 75-Question Demo Exam',
        url: 'https://www.ncarb.org/pass-the-are/prepare',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'singapore-o-level',
    slug: 'singapore-o-level',
    shortName: 'Singapore GCE O-Level',
    fullName: 'Singapore-Cambridge GCE Ordinary Level (O-Level) Examination (SEAB)',
    region: 'east-southeast-asia',
    domain: 'undergraduate-admission',
    conductingBody: 'Singapore Examinations and Assessment Board (SEAB)',
    frequency:
      'Conducted once annually in Singapore for school and private candidates under the official SEAB Examination Calendar (transitioning to the Secondary Education Certificate [SEC] from the 2027 graduating cohort)',
    mode: 'both',
    duration:
      'Annual national subject examinations spanning subject papers, oral examinations, and electronic-exam (e-Exam) papers according to published SEAB subject syllabuses and calendars',
    totalMarks:
      'Subject-based national secondary examination aligned to Singapore’s Ministry of Education (MOE) G3 curriculum; official Examination Certificates are awarded upon results release (transitioning to the subject-level SEC from 2027)',
    eligibility:
      'Mainstream secondary school students in Singapore offering G3 subjects and eligible private candidates meeting SEAB registration criteria; from the 2027 graduating cohort, students will sit the Singapore-Cambridge Secondary Education Certificate (SEC) examination.',
    websiteUrl: 'https://www.seab.gov.sg/gce-o-level/about-gce-o-level/',
    descriptionEn:
      'Singapore GCE O-Level (Singapore-Cambridge GCE Ordinary Level) is Singapore’s annual national secondary school exam run by SEAB, MOE, and Cambridge. Administered jointly by the Singapore Examinations and Assessment Board (SEAB), the Ministry of Education Singapore (MOE), and Cambridge International Education, it was first introduced in 1971 and delinked from the United Kingdom’s GCE O-Level in 2006 to align closely with Singapore’s MOE school curriculum, and is taken annually by mainstream school students offering G3 subjects as well as eligible private candidates registered through SEAB. Assessment follows annually published subject syllabuses, approved calculator and dictionary lists, e-Exam resources, oral examination arrangements, and examination calendars maintained separately for school and private candidates on seab.gov.sg. Students and families planning ahead should note SEAB’s published national curriculum transition: starting from the 2027 graduating cohort, students will sit the new Singapore-Cambridge Secondary Education Certificate (SEC) examination comprising papers tailored to each subject level and receiving an SEC reflecting the specific subjects and subject levels offered. Always verify active subject syllabuses, private-candidate registration windows, results-release exercises, and 2027 SEC transition guidance directly on seab.gov.sg.',
    collegesAccepting: [],
    sources: [
      {
        label: 'SEAB — About GCE Ordinary Level (1971 Origin, 2006 Delinking, G3 Subjects & 2027 SEC Transition)',
        url: 'https://www.seab.gov.sg/gce-o-level/about-gce-o-level/',
      },
      {
        label: 'SEAB — GCE Ordinary Level Hub',
        url: 'https://www.seab.gov.sg/gce-o-level/',
      },
      {
        label: 'SEAB — GCE Ordinary Level for School Candidates (2026 Syllabuses, e-Exam & Certificates)',
        url: 'https://www.seab.gov.sg/gce-o-level/school-candidates/',
      },
      {
        label: 'SEAB — GCE Ordinary Level for Private Candidates (Registration & Syllabuses)',
        url: 'https://www.seab.gov.sg/gce-o-level/private-candidates/',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
