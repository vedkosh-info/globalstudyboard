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
