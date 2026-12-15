import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 10C — Standalone Regional & International Entrance Exams (7 live HTTP 200-verified exams):
 *   1. alld-rat        — University of Allahabad Research Aptitude Test (RAT) [India]
 *   2. ojee            — Odisha Joint Entrance Examination (OJEE) [India]
 *   3. manipal-met     — Manipal Entrance Test (MET) [India]
 *   4. ompt            — Online Admissions Test for Mathematics (OMPT) [Europe]
 *   5. btec-nationals  — Pearson BTEC Level 3 Nationals [UK & Ireland]
 *   6. nsw-hsc         — New South Wales Higher School Certificate (HSC) [Australia & NZ]
 *   7. teps            — Test of English Proficiency by Seoul National University (TEPS) [East & Southeast Asia]
 *
 * Every fact and official URL verified directly against live HTTP 200 Tier-1 exam-board pages on 2026-12-06.
 */
export const WAVE10C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'alld-rat',
    slug: 'alld-rat',
    shortName: 'RAT',
    fullName: 'University of Allahabad Research Aptitude Test (RAT)',
    region: 'india',
    domain: 'graduate-admission',
    conductingBody: 'University of Allahabad (Directorate of Admissions & Departmental Doctoral Programme Committees, Prayagraj)',
    frequency: 'Once a year (per University of Allahabad annual Ph.D. admission notification)',
    mode: 'offline',
    duration:
      'In-person (offline) 30-mark departmental Research Aptitude Test (RAT) before the Doctoral Programme Committee in Prayagraj (entailing an interview and, where notified by the department, presentations, group discussions, or written appraisal)',
    totalMarks:
      'Group A & B composite merit: 120 marks (Academic Performance Score up to 20 marks + converted qualifying/NTA score up to 70 marks + in-person departmental RAT up to 30 marks). Group C (exempted from qualifying national test): selection based on RAT performance only',
    eligibility:
      'Master’s degree with at least 55% aggregate marks or a 4-year/8-semester Bachelor’s degree with at least 75% aggregate marks (with 5% statutory relaxation for SC/ST/OBC-NCL/PwD/EWS categories and no rounding off), plus qualification under Group A (UGC/CSIR-NET JRF or DBT-BET/DHR-BRET/NBHM/Visvesvaraya JRF), Group B (UGC/CSIR-NET Assistant Professor or Ph.D.-only within 1-year validity, or valid GATE/JEST/ICAR score where applicable), or Group C exemption categories.',
    websiteUrl: 'https://allduniv.ac.in/p/717/phd-admission-2026-2027',
    descriptionEn:
      'Conducted offline in Prayagraj across University of Allahabad departments and constituent colleges, the Research Aptitude Test (RAT) is the central university’s mandatory departmental evaluation for Ph.D. admissions under the 2026–2027 Ph.D. Admission Brochure. Rather than holding a universal standalone written entrance paper (which the University reserves solely as a contingency if UGC/CSIR-NET is not conducted in a subject or yields zero qualified applicants), Allahabad shortlists candidates across three groups: Group A (holders of valid UGC/CSIR-NET JRF or DBT-BET, DHR-BRET, NBHM, or Visvesvaraya JRF — all eligible applicants called for RAT), Group B (UGC/CSIR-NET Assistant Professor or Ph.D.-only qualifiers from the designated one-year validity cycles — December 2025 and June 2026 for 2026–2027 — or valid GATE/JEST/ICAR qualifiers where applicable, shortlisted at twice the advertised seats), and Group C (candidates exempted from the national qualifying exam, including permanent University/constituent-college teachers, eligible senior Armed Forces officers for Defence & Strategic Studies, Part-Time Ph.D. candidates with at least 10 years’ regular service, externally funded Project Fellows, and International Applicants routed through the International Students Advisor under Ordinance LVI). Shortlisted candidates appear in person before the Doctoral Programme Committee (DPC) for the 30-mark RAT (interview plus any departmental presentation, group discussion, or written appraisal). Final Group A and B merit is compiled out of 120 marks — Academic Performance Score up to 20 marks (High School 2, Intermediate 3, Undergraduate 5, Postgraduate 10), qualifying/NTA score converted to 70 marks, and RAT 30 marks — whereas Group C candidates are assessed on RAT performance alone. Verify subject-wise seats, Group B NET cycle cutoffs, and DPC interview dates in the official brochure on allduniv.ac.in before applying.',
    collegesAccepting: [
      'university-of-allahabad',
    ],
    sources: [
      {
        label: 'University of Allahabad — Ph.D. Admission 2026–2027 Portal & Departmental RAT Notices',
        url: 'https://allduniv.ac.in/p/717/phd-admission-2026-2027',
      },
      {
        label: 'University of Allahabad — Ph.D. Admission Brochure 2026–2027 (Groups A/B/C, 30-Mark DPC RAT & 120-Mark Merit Table)',
        url: 'https://allduniv.ac.in/upload/file_collection/PhD%20Admission%20Brochure-2026.pdf',
      },
      {
        label: 'University of Allahabad — International Students (Foreign National Ph.D. Route via International Students Advisor)',
        url: 'https://allduniv.ac.in/student/international-students',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'ojee',
    slug: 'ojee',
    shortName: 'OJEE',
    fullName: 'Odisha Joint Entrance Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Odisha Joint Entrance Examination (OJEE) Committee, Skill Development and Technical Education Department, Government of Odisha',
    frequency: 'Annual main Computer-Based Test (plus a 2nd / Special OJEE CBT for vacant seats in notified courses)',
    mode: 'online',
    duration: 'Course-specific Computer-Based Test sessions (typically 1 to 2 hours depending on the opted paper and subject combination)',
    totalMarks:
      'Multiple-choice Computer-Based Test scored per paper under OJEE Information Brochure marking rules (+4 marks per correct response and -1 mark negative marking per incorrect response on standard objective papers); separate rank lists issued per course stream',
    eligibility:
      'Passed or appearing in 10+2 / Diploma / Bachelor’s degree (as applicable to B.Pharm, B.CAT, Nursing, Lateral Entry B.Tech/B.Pharm, MBA, MCA, M.Tech, M.Arch, M.Plan, M.Pharm, Integrated MBA, M.Sc. Computer Science) meeting Odisha state domicile vs outside-state seat rules in the annual OJEE Information Brochure.',
    websiteUrl: 'https://ojee.nic.in/about-ojee/',
    descriptionEn:
      'Constituted under the Odisha Professional Educational Institutions (Regulation of Admission and Fixation of Fee) Act, 2007 and Government of Odisha Skill Development and Technical Education Department Resolution No. I-TTE-45/2013-3842/ETET (dated 4 July 2013), the Odisha Joint Entrance Examination (OJEE) Committee conducts Odisha’s state-level Computer-Based Entrance Examination and single-window web counselling. For the 2026–2027 session, OJEE conducts direct CBT entrance tests for undergraduate B.Pharm, B.CAT (cinematography/sound/film editing), Basic B.Sc. Nursing, Post Basic B.Sc. Nursing, Post Basic Diploma Nursing, and Lateral Entry to B.Tech and B.Pharm, alongside postgraduate MBA, MCA, M.Tech, M.Arch, M.Plan, M.Pharm, Integrated MBA, M.Sc. Nursing, and M.Sc. Computer Science across state universities, government colleges, and self-financed institutions in Odisha. First-year B.Tech, B.Arch, and B.Plan seats in Odisha state-counselled colleges are allotted through OJEE web counselling on JEE (Main) All India Ranks (with a 2nd/Special OJEE CBT held for vacant seats per notice), while state-quota MBBS and BDS seats are counselled on NEET (UG) ranks. Verify current paper codes, Odisha nativity requirements, and round-wise counselling schedules on ojee.nic.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Odisha Joint Entrance Examination (OJEE) — About OJEE (Statutory Mandate & 2026–2027 UG/PG Entrance and Counselling Streams)',
        url: 'https://ojee.nic.in/about-ojee/',
      },
      {
        label: 'Odisha Joint Entrance Examination (OJEE) — 2026 CBT & Web-Based Counselling Schedules',
        url: 'https://ojee.nic.in/schedule/',
      },
      {
        label: 'Odisha Joint Entrance Examination (OJEE) — OJEE-2026 Information Brochure (CBT Duration & +4/-1 Marking Rules)',
        url: 'https://cdnbbsr.s3waas.gov.in/s36832a7b24bc06775d02b7406880b93fc/uploads/2026/01/202601281538483605.pdf',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'manipal-met',
    slug: 'manipal-met',
    shortName: 'Manipal MET',
    fullName: 'Manipal Entrance Test (MET)',
    region: 'india',
    domain: 'undergraduate-admission',
    conductingBody: 'Manipal Academy of Higher Education (MAHE — Institution of Eminence Deemed to be University)',
    frequency: 'Annual multi-phase online testing windows across designated test centres',
    mode: 'online',
    duration: 'Typically 120 minutes (2 hours) for standard computer-based undergraduate and postgraduate MET papers (stream-specific per MAHE prospectus)',
    totalMarks:
      'Stream-specific computer-based scoring (for example 240 marks on B.Tech MET combining MCQs at +4/-1 and Numerical Answer Type questions at +4/0 with no negative marking; separate paper blueprints and rank formulas apply across Pharmacy, Allied Health, Nursing, Design, Management, and M.Tech/M.Pharm streams)',
    eligibility:
      '10+2 / equivalent senior-secondary qualification (with Physics, Mathematics, and Chemistry/Biology/Biotechnology/CS as prescribed for B.Tech/B.Pharm/Allied Health) or relevant bachelor’s degree for postgraduate MET streams, meeting MAHE’s stream-wise minimum aggregate (typically 50%–55% in qualifying subjects).',
    websiteUrl: 'https://www.manipal.edu/admissions/entrance-exams',
    descriptionEn:
      'Administered by Manipal Academy of Higher Education (MAHE), the Manipal Entrance Test (MET) is the institution-wide computer-based entrance examination governing admission to undergraduate and postgraduate degree programmes across MAHE’s constituent campuses in Manipal, Mangaluru, Bengaluru, and Jamshedpur (as well as participating Manipal group institutions where notified). Conducted across multiple scheduled test phases at designated test centres with online slot booking, MET evaluates candidates for B.Tech engineering, B.Pharm and Pharm.D, allied health sciences, nursing, media, humanities, management, M.Tech, M.Pharm, and clinical science programmes (whereas MBBS, BDS, MD/MS, and MDS seats at MAHE medical and dental colleges admit exclusively via national NEET-UG / NEET-PG counselling). Depending on the degree stream, MAHE derives merit either strictly from MET score or from a published composite weighting of MET score and qualifying board marks, followed by multi-round online MET seat allotment. Check current phase dates, syllabus PDFs, and NRI/Foreign category exemptions on manipal.edu before booking a test slot.',
    collegesAccepting: [
      'manipal-academy-of-higher-education',
    ],
    sources: [
      {
        label: 'Manipal Academy of Higher Education (MAHE) — Entrance Exams & Admissions Overview',
        url: 'https://www.manipal.edu/admissions/entrance-exams',
      },
      {
        label: 'Manipal Academy of Higher Education (MAHE) — Manipal Entrance Test (MET) Overview',
        url: 'https://www.manipal.edu/admissions/entrance-exams/manipal-entrance-test-met-overview/exam-overview',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'ompt',
    slug: 'ompt',
    shortName: 'OMPT',
    fullName: 'Online Admissions Test for Mathematics (OMPT)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'OMPT / Sowiso (Paragin Group), co-developed with Dutch and European partner universities',
    frequency: 'On-demand year-round online sittings (must be scheduled at least 72 hours in advance via ProctorU)',
    mode: 'online',
    duration: '120 to 180 minutes depending on test variant (OMPT-A through OMPT-G; e.g. OMPT-A is 52 questions in 120 minutes), excluding pre-test ID and room check',
    totalMarks:
      'Percentage score (0%–100%) with topic-by-topic breakdown on a verifiable digital certificate; each receiving university degree sets its own required OMPT variant (OMPT-A to OMPT-G), minimum overall percentage (commonly 55%–75%), and maximum allowed attempts (1 to 3)',
    eligibility:
      'Undergraduate or pre-master’s applicants whose secondary-school diploma has a mathematics deficiency or requires mathematics proficiency verification for admission to a recognising European university programme; valid Latin-alphabet government photo ID required.',
    websiteUrl: 'https://www.omptest.org/about',
    descriptionEn:
      'Launched in 2018 by STEM testing platform Sowiso (part of Paragin Group) in collaboration with Dutch research universities including the University of Amsterdam, Maastricht University, and Erasmus University Rotterdam’s Erasmus School of Economics, the Online Admissions Test for Mathematics (OMPT) enables international and domestic applicants to remedy secondary-school mathematics deficiencies remotely without travelling to an on-campus mathematics exam. OMPT offers seven distinct mathematics exams (OMPT-A through OMPT-G) tailored to economics, business, econometrics, social sciences, and STEM degrees across more than 30 recognising universities and 140+ programmes, available in both English and Dutch. Candidates purchase their programme’s specified test attempt (€240 per attempt for OMPT-A/B/C/E/G or €270 for calculus/STEM-intensive OMPT-D/F as published on omptest.org in December 2026, with optional practice materials and mock exams), schedule a live remotely proctored ProctorU session at least 72 hours ahead, and complete the test under strict webcam, clear-desk, and built-in-calculator rules. Graded digital certificates showing overall and per-topic scores issue within 8 business days (or 4 business days with optional fast grading). Because allowed attempts, fees, submission deadlines, and minimum passing percentages vary by university and degree, verify your target programme’s exact OMPT rules on omptest.org and the university admissions page.',
    collegesAccepting: [
      'university-of-amsterdam',
      'erasmus-university-rotterdam',
    ],
    sources: [
      {
        label: 'OMPT — About OMPT (7 Mathematics Admission Tests Co-Developed with Dutch Research Universities)',
        url: 'https://www.omptest.org/about',
      },
      {
        label: 'OMPT — Test Process, 72-Hour ProctorU Scheduling & 8-Business-Day Certificate Grading',
        url: 'https://www.omptest.org/process',
      },
      {
        label: 'OMPT — Pricing Table (OMPT-A through OMPT-G Attempt, Bundle & Fast-Grading Fees)',
        url: 'https://www.omptest.org/pricing',
      },
      {
        label: 'OMPT — Test Rules, Hardware, Scratch-Paper & Integrity Requirements',
        url: 'https://www.omptest.org/rules',
      },
      {
        label: 'OMPT — OMPT-A Syllabus (52 Questions, 120 Minutes, 8 Chapters / 176 Topics)',
        url: 'https://www.omptest.org/tests/ompt-a/syllabus',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'btec-nationals',
    slug: 'btec-nationals',
    shortName: 'BTEC',
    fullName: 'Pearson BTEC Level 3 Nationals',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody: 'Pearson Education Ltd (regulated in England by Ofqual alongside Qualification Wales / CCEA frameworks and international BTEC Level 3 equivalents)',
    frequency: 'Taught across 1 to 2 academic years at Sixth Form and Further Education colleges with modular internal assessments and scheduled January / May–June external assessment windows',
    mode: 'both',
    duration: '1- to 2-year RQF Level 3 vocational qualification combining coursework/practical units and externally set written or task-based assessments',
    totalMarks:
      'Graded Pass (P), Merit (M), Distinction (D), and Distinction* (D*) — single, double, or triple grades by qualification size (e.g. D*D*D* to PPP on the 1080-GLH Extended Diploma, equivalent in size to 3 GCE A-Levels and carrying full UCAS Tariff points)',
    eligibility:
      'Post-16 students at approved UK schools, Sixth Form Colleges, Further Education colleges, and accredited international centres (typically entering with GCSE grades 9–4 / A*–C including English and Mathematics or equivalent Level 2 qualifications).',
    websiteUrl: 'https://qualifications.pearson.com/en/qualifications/btec-nationals/btec-nationals-2016/btec-higher-education-ucas.html',
    descriptionEn:
      'Awarded by Pearson Education Ltd, BTEC Level 3 Nationals (including the RQF 2016 suite and reformed BTEC Nationals / Alternative Academic Qualifications) are widely recognised career-focused post-16 qualifications in the United Kingdom alongside GCE A-Levels, accepted for undergraduate admission by over 99% of UK universities (including Russell Group institutions, often alongside an A-Level in a facilitating subject such as Mathematics where required). Offered across subjects including Engineering, Computing, Information Technology, Business, Applied Science, Health and Social Care, Art and Design, Performing Arts, Creative Digital Media, Sport, and Construction, BTEC Level 3 Nationals come in multiple Guided Learning Hour (GLH) sizes: Extended Certificate (360 GLH, equivalent in UCAS Tariff size to 1 A-Level), Foundation Diploma (510/540 GLH, 1.5 A-Levels), Diploma (720 GLH, 2 A-Levels), and Extended Diploma (1080 GLH, 3 A-Levels). Assessment combines internally assessed practical/project units with Pearson-marked external exams and set tasks, graded from Pass (P) through Merit (M), Distinction (D), and Distinction* (D*). Always check each UK university course’s UCAS entry tab for required BTEC subject titles, minimum D*/D/M profile, and any compulsory GCSE or A-Level Mathematics accompaniment.',
    collegesAccepting: [
      'coventry-university',
      'manchester-metropolitan-university',
      'university-academy-92',
      'aston-university',
      'birmingham-city-university',
      'leeds-beckett-university',
      'liverpool-john-moores-university',
      'uwe-bristol',
      'sheffield-hallam-university',
      'northumbria-university',
      'oxford-brookes-university',
      'anglia-ruskin-university',
      'university-of-surrey',
      'university-of-reading',
      'goldsmiths-university-of-london',
    ],
    sources: [
      {
        label: 'Pearson Qualifications — BTEC Nationals, Higher Education and UCAS Recognition',
        url: 'https://qualifications.pearson.com/en/qualifications/btec-nationals/btec-nationals-2016/btec-higher-education-ucas.html',
      },
      {
        label: 'Pearson Qualifications — BTEC Level 3 Nationals Subject Suite & Post-16 Updates',
        url: 'https://qualifications.pearson.com/en/qualifications/btec-nationals/btec-nationals-2016.html',
      },
      {
        label: 'UCAS — BTEC Diplomas: Qualification Sizes, Grading (D*–P) & University Entry',
        url: 'https://www.ucas.com/further-education/post-16-qualifications/qualifications-you-can-take/btec-diplomas',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'nsw-hsc',
    slug: 'nsw-hsc',
    shortName: 'HSC',
    fullName: 'New South Wales Higher School Certificate (HSC)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody: 'NSW Education Standards Authority (NESA — New South Wales Government)',
    frequency: 'Annual Year 12 credential culminating in October–November written HSC examinations (with practical, performance, and oral language exams in Term 3)',
    mode: 'offline',
    duration: 'Completed across Year 11 (Preliminary) and Year 12 (HSC) schooling, culminating in 2- to 3-hour written subject examinations across October–November',
    totalMarks:
      'Each 2-unit HSC course is reported out of 100 (50% moderated school-based assessment + 50% external HSC examination) across Performance Bands 1 to 6 (Band 6 = 90–100; Extension courses out of 50 across Bands E1–E4); UAC separately calculates the ATAR (0.00–99.95)',
    eligibility:
      'Completion of required Year 11 Preliminary and Year 12 HSC unit patterns (including at least 2 units of English, HSC: All My Own Work, and HSC minimum standards in reading, writing, and numeracy) at an accredited NSW or overseas NESA school.',
    websiteUrl: 'https://www.nsw.gov.au/education-and-training/nesa/hsc',
    descriptionEn:
      'Administered by the NSW Education Standards Authority (NESA), the Higher School Certificate (HSC) is the statutory senior-secondary Year 12 credential completed by students across New South Wales (and accredited international HSC schools) and recognized for undergraduate admission across Australia and worldwide. To earn the HSC, students complete a compliant pattern of Year 11 Preliminary and Year 12 HSC courses (including mandatory English and NESA’s reading, writing, and numeracy minimum standards). For each Board Developed HSC course, NESA reports a final HSC mark on a 100-point scale (50-point scale for 1-unit Extension courses) combining 50% moderated school-based assessment with 50% external HSC examination performance, mapped to Performance Bands 1–6 (Bands E1–E4 in Extension subjects). While NESA awards the HSC Record of Achievement and course marks in December, the Universities Admissions Centre (UAC) separately scales eligible HSC courses (10 units including at least 2 units of English) to issue the Australian Tertiary Admission Rank (ATAR) used by Australian universities alongside subject prerequisites such as Mathematics Advanced/Extension 1. Check NESA rules on nsw.gov.au and UAC ATAR scaling rules before selecting Year 11–12 subjects.',
    collegesAccepting: [
      'u-sydney',
      'unsw',
      'university-of-wollongong',
      'western-sydney-university',
      'southern-cross-university',
    ],
    sources: [
      {
        label: 'NSW Education Standards Authority (NESA) — Higher School Certificate (HSC) Overview',
        url: 'https://www.nsw.gov.au/education-and-training/nesa/hsc',
      },
      {
        label: 'NSW Education Standards Authority (NESA) — HSC Exams and Marking',
        url: 'https://www.nsw.gov.au/education-and-training/nesa/hsc/exams-and-marking',
      },
      {
        label: 'NSW Education Standards Authority (NESA) — HSC Results and Certificates (Performance Bands 1–6 & ATAR Separation)',
        url: 'https://www.nsw.gov.au/education-and-training/nesa/hsc/results-and-certificates',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'teps',
    slug: 'teps',
    shortName: 'TEPS',
    fullName: 'Test of English Proficiency developed by Seoul National University (TEPS)',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody: 'The TEPS Council, Seoul National University (SNU)',
    frequency: 'Administered monthly on designated dates across South Korea',
    mode: 'offline',
    duration: '105 minutes total across 135 multiple-choice items: Listening Comprehension (40 min, 40 items), Vocabulary + Grammar (25 min combined, 30 + 30 items), and Reading Comprehension (40 min, 35 items)',
    totalMarks:
      '0–600 Item Response Theory (IRT) total scale: Listening 0–240, Vocabulary 0–60, Grammar 0–60, Reading 0–240; mapped to 10 TEPS proficiency levels from Level 5 (0–54) to Level 1+ (526–600), with 327+ (Level 2 to 1+) certified as a Korean state-recognised qualification',
    eligibility:
      'Open to Korean and international test takers seeking official English proficiency certification for South Korean university graduate/undergraduate admissions, research scholarships, or professional licensing.',
    websiteUrl: 'https://en.teps.or.kr/about_teps.html',
    descriptionEn:
      'Developed and administered monthly by The TEPS Council at Seoul National University (SNU), the Test of English Proficiency (TEPS) is a standardized English-language assessment widely accepted alongside TOEFL iBT and IELTS Academic for graduate and undergraduate admissions across South Korean research universities (including SNU and KAIST). In its reformed 105-minute, 135-question format, TEPS tests Listening Comprehension (40 items in 40 minutes, scored 0–240, where both passages and answer choices are delivered purely orally rather than printed on the page), Vocabulary (30 items, 0–60) and Grammar (30 items, 0–60) across a combined 25-minute window, and Reading Comprehension (35 items in 40 minutes, 0–240). Scored from 0 to 600 using Item Response Theory (IRT) equating across 10 levels (Level 5 through Level 1+), TEPS holds Republic of Korea Ministry of Education national-qualification certification under Article 23 of the Framework Act on Qualifications for test takers scoring 327 or above (Level 2 through Level 1+). Note that online test registration runs on the Korean teps.or.kr portal (with an English registration guide provided for foreign test takers on en.teps.or.kr). Verify target score thresholds and score-recency windows (commonly two years) directly with each Korean university.',
    collegesAccepting: [
      'snu',
      'kaist',
    ],
    sources: [
      {
        label: 'The TEPS Council (SNU) — About TEPS',
        url: 'https://en.teps.or.kr/about_teps.html',
      },
      {
        label: 'The TEPS Council (SNU) — Test Structure and Item Types (135 Items, 105 Minutes, 0–600 Points)',
        url: 'https://en.teps.or.kr/test_structure.html',
      },
      {
        label: 'The TEPS Council (SNU) — The TEPS Scoring Procedure & 10-Level National Certificate Scale (327+)',
        url: 'https://en.teps.or.kr/the_teps_scoring.html',
      },
      {
        label: 'The TEPS Council (SNU) — Monthly Test Registration & Foreigner Guide',
        url: 'https://en.teps.or.kr/test_registration.html',
      },
      {
        label: 'The TEPS Council (SNU) — Score Report & Recognising Schools',
        url: 'https://en.teps.or.kr/schools.html',
      },
    ],
    lastVerified: '2026-12-06',
  },
];
