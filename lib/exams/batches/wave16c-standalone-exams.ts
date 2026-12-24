import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 16C — Standalone Statutory, National & Professional Entrance/Licensure Examinations
 * (6 live HTTP 200-verified exams across 5 peer destinations):
 *   1. nz-scholarship            — New Zealand Scholarship (NZQA) [Australia & New Zealand]
 *   2. access-to-he-diploma      — Access to Higher Education Diploma (QAA) [UK & Ireland]
 *   3. bc-provincial-assessments — British Columbia Provincial Graduation Assessments [Canada]
 *   4. manitoba-provincial-tests — Manitoba Grade 12 Provincial Tests (40S) [Canada]
 *   5. bjt-japanese              — BJT Business Japanese Proficiency Test [East & Southeast Asia]
 *   6. ncees-pe                  — Principles and Practice of Engineering (PE) Exam (NCEES) [USA & Canada]
 *
 * Every fact, statutory reference, scoring scale, fee, date, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 exam-board and ministry pages on 2026-12-13.
 */
export const WAVE16C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'nz-scholarship',
    slug: 'nz-scholarship',
    shortName: 'NZ Scholarship',
    fullName: 'New Zealand Scholarship (NZQA)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody: 'New Zealand Qualifications Authority (NZQA)',
    frequency:
      'Held externally once a year at the end of the New Zealand school year; results release around mid-February in the following year via the NZQA learners portal (Visual Arts portfolios returned in December)',
    mode: 'offline',
    duration:
      'External written or spoken subject examination or year-long portfolio/report submission (verify subject assessment specifications and exam timetable on nzqa.govt.nz)',
    totalMarks:
      '3 to 5 assessment parts each scored 0–8 (8 = outstanding integration and synthesis; 0 = blank or irrelevant), summed against annual subject cut scores to award Scholarship (S) or Outstanding Scholarship (O) to roughly 3% of candidates achieving 14+ NCEA Level 3 credits in that subject',
    eligibility:
      'Students enrolled in a consented New Zealand secondary school (generally taken by Year 13 students studying toward NCEA Level 3; working toward NCEA is not required to enter; schools determine which subjects they enter).',
    websiteUrl: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/nz-scholarship/',
    costUsd:
      'No entry fee for domestic students; international students pay published NZQA secondary education entry fees (confirm current international fees on nzqa.govt.nz).',
    descriptionEn:
      'New Zealand Scholarship (NZQA) is an external end-of-year secondary assessment recognising high-achieving students across consented New Zealand secondary schools with Scholarship (S), Outstanding Scholarship (O), and monetary awards. Candidates are generally Year 13 learners studying toward NCEA Level 3, though working toward NCEA is not mandatory to sit Scholarship assessments. Depending on the subject, candidates complete a written or spoken examination or submit a portfolio or report produced across the year. Each assessment comprises three to five parts marked on a 0 to 8 scale and summed against annual subject cut scores to award two passing grades — Scholarship (S) and Outstanding Scholarship (O) — limited to roughly 3% of students who achieve 14 or more credits in that subject at NCEA Level 3 (scripts close to either cut score are re-marked before results release). Results release around mid-February via NZQA’s learners portal, where candidates can also access marked work and review or reconsideration forms. Successful domestic students pay no entry fee and qualify for monetary awards ranging from a one-off NZ$500 single-subject payment up to NZ$10,000 per year for up to three years for Premier Award recipients, provided they enrol in tertiary study at an approved New Zealand provider in a StudyLink-approved course, maintain a B grade average for multi-year awards, or defer payment for up to four consecutive years. Always verify current subject lists, cut-score publications, international entry fees, and Schedule 1 Assessment Rules directly on nzqa.govt.nz.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NZQA — New Zealand Scholarship Overview (Eligibility, Marking 0–8 Scale, 3% Cohort & Monetary Awards)',
        url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/nz-scholarship/',
      },
      {
        label: 'NZQA — New Zealand Scholarship Results (Mid-February Release, S/O Grades & Reconsiderations)',
        url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/nz-scholarship/nz-scholarship-results/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'access-to-he-diploma',
    slug: 'access-to-he-diploma',
    shortName: 'Access to HE Diploma',
    fullName: 'Access to Higher Education Diploma (QAA)',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody: 'Quality Assurance Agency for Higher Education (QAA)',
    frequency:
      'Delivered across academic-year intakes (typically September start, 1 year full-time or 2+ years part-time, evening, or distance learning) at approved colleges and providers in England and Wales',
    mode: 'both',
    duration:
      'Usually 1 year full-time (or 2 or more years part-time / evening / distance learning) completing 60 credits under validated provider assessment schedules',
    totalMarks:
      'Full Level 3 qualification comprising 60 credits total: 45 graded credits at Level 3 plus 15 ungraded credits at Level 2 or Level 3 (all 60 credits required for Diploma award)',
    eligibility:
      'Designed primarily for adult learners without traditional university-entry qualifications; courses are delivered by approved colleges and providers in England and Wales (confirm provider-specific entry checks and any English/Maths or prior-qualification prerequisites with each college and target UK university).',
    websiteUrl: 'https://www.accesstohe.ac.uk/about-access/about-the-diploma',
    costUsd:
      'Course fees are set individually by colleges and vary by provider; eligible learners aged 19+ in England may apply for a UK Government Advanced Learner Loan, whose remaining balance QAA notes is written off if the learner goes on to complete a recognised higher education degree (verify current fees, loan eligibility, and repayment rules on gov.uk and with your provider).',
    descriptionEn:
      'The Access to Higher Education (HE) Diploma is a full Level 3 qualification regulated under the Quality Assurance Agency for Higher Education (QAA) Recognition Scheme (managed by QAA since 1997 within a national framework established in 1989) to prepare learners without traditional post-16 qualifications for UK undergraduate degree study. The title “Access to HE Diploma” is reserved exclusively for courses approved through QAA’s Recognition Scheme and licensed Access Validating Agencies (AVAs), encompassing over 1,200 recognised courses delivered mainly by further education colleges in England and Wales (alongside approved private providers) in subjects such as nursing, law, business, and education. Nearly 35,000 learners were registered in 2023–24, and about 16,000 Access to HE students achieve the Diploma and progress to university courses across the UK each year. Earning the Diploma requires 60 credits — 45 graded credits at Level 3 and 15 ungraded credits at Level 2 or Level 3 — typically completed in one year full-time or over two or more years part-time, by evening study, or via distance learning. Learners starting in September generally file their UCAS university application during the first term (following October deadlines for medicine and selected universities or standard UCAS application deadlines; confirm active UCAS closing dates on ucas.com). This summary is general educational information, not financial advice — always verify provider tuition fees, UK Government Advanced Learner Loan terms on gov.uk, and specific university credit/grade offer conditions directly before enrolling.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Access to HE (QAA) — About the Diploma (60 Credits, 45 Graded Level 3, QAA Recognition & 2023–24 Data)',
        url: 'https://www.accesstohe.ac.uk/about-access/about-the-diploma',
      },
      {
        label: 'QAA — Access to Higher Education Recognition Scheme Overview',
        url: 'https://www.qaa.ac.uk/access-to-he',
      },
      {
        label: 'QAA — Access to HE Information for Students (1,200 Courses & Study Modes)',
        url: 'https://www.qaa.ac.uk/access-to-he/for-students',
      },
      {
        label: 'Access to HE (QAA) — Fees, Funding & Advanced Learner Loan Write-Off Overview',
        url: 'https://www.accesstohe.ac.uk/about-access/about-the-diploma/fees-funding',
      },
      {
        label: 'Access to HE (QAA) — Applying to University Through UCAS',
        url: 'https://www.accesstohe.ac.uk/about-access/how-to-apply/applying-to-university',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'bc-provincial-assessments',
    slug: 'bc-provincial-assessments',
    shortName: 'B.C. Graduation Assessments',
    fullName: 'British Columbia Provincial Graduation Assessments',
    region: 'canada',
    domain: 'undergraduate-admission',
    conductingBody: 'Province of British Columbia',
    frequency:
      'Administered across scheduled annual provincial assessment periods under the B.C. Graduation Assessment Schedule (2026–27 schedule published on gov.bc.ca)',
    mode: 'both',
    duration:
      'Three separate cross-curricular provincial assessments taken during Grades 10 and 12 (delivered online, with written-response sections completed on paper for Grade 10 Numeracy; verify session timing in the current B.C. Administration Guide)',
    totalMarks:
      'Three mandatory B.C. Graduation Program assessments (Grade 10 Numeracy, Grade 10 Literacy, and Grade 12 Literacy, plus French First-Language / Immersion equivalents), scored via computer-marked selected-response items and rubric-marked educator written responses; official results post to StudentTranscripts Service',
    eligibility:
      'Students completing the British Columbia Graduation Program; taken across Grade 10 (Numeracy and Literacy) and Grade 12 (Literacy) through B.C. schools.',
    websiteUrl: 'https://curriculum.gov.bc.ca/provincial/assessment',
    descriptionEn:
      'The British Columbia Provincial Graduation Assessments are three mandatory cross-curricular literacy and numeracy assessments required under the B.C. Graduation Program alongside coursework credits. Rather than testing a single school course, the assessments evaluate literacy and numeracy skills built from Kindergarten through Grade 10 or Grade 12 (with parallel French assessments for Français langue première and Grade 12 Français langue seconde-immersion students). The Grade 10 Numeracy Assessment runs in three sections — Part A (12 online computer-scored questions on two situations plus one student-choice written problem completed on paper and marked by B.C. educators using a rubric), Part B (12 additional online questions plus a second student-choice paper written problem), and an unmarked Self-Reflection — measuring five numeracy processes: interpret, apply, solve, analyze, and communicate. Both the Grade 10 Literacy Assessment and the Grade 12 Literacy Assessment are delivered online in three parts: Part A (selected-response items across diverse texts such as articles, blogs, infographics, and stories, a Graphic Organizer, and a multi-paragraph written analysis), Part B (selected-response questions on a second key issue followed by an extended written response chosen from two pathways or prompts), and an unmarked Self-Reflection. Official assessment results are delivered to students via B.C.’s StudentTranscripts Service and to schools via Education Data Exchange. Always confirm current administration schedules, calculator policies, adjudication rules, and university transcript expectations on gov.bc.ca and curriculum.gov.bc.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'B.C. Curriculum — Provincial Assessment Overview (Three Graduation Assessments)',
        url: 'https://curriculum.gov.bc.ca/provincial/assessment',
      },
      {
        label: 'B.C. Curriculum — Grade 10 Numeracy Assessment (Structure, 24 Online Items & Paper Written Responses)',
        url: 'https://curriculum.gov.bc.ca/provincial/grade-10-numeracy-assessment',
      },
      {
        label: 'B.C. Curriculum — Grade 10 Literacy Assessment (Three-Part Online Structure)',
        url: 'https://curriculum.gov.bc.ca/provincial/grade-10-literacy-assessment',
      },
      {
        label: 'B.C. Curriculum — Grade 12 Literacy Assessment (Three-Part Online Structure)',
        url: 'https://curriculum.gov.bc.ca/provincial/grade-12-literacy-assessment',
      },
      {
        label: 'Province of British Columbia — Graduation Assessments Administrator Portal (2026–27 Schedule, French Variants & StudentTranscripts Service)',
        url: 'https://www2.gov.bc.ca/gov/content/education-training/k-12/administration/program-management/assessment/graduation',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'manitoba-provincial-tests',
    slug: 'manitoba-provincial-tests',
    shortName: 'Manitoba Provincial Tests',
    fullName: 'Manitoba Grade 12 Provincial Tests (40S)',
    region: 'canada',
    domain: 'undergraduate-admission',
    conductingBody:
      'Manitoba Education and Early Childhood Learning (Government of Manitoba)',
    frequency:
      'Administered system-wide at the end of each semester: 2026/27 Semester 1 runs 12–28 January 2027 (PTSR registration 21 Sep–9 Oct 2026) and Semester 2 runs 31 May–17 June 2027 (PTSR registration 12 Feb–5 Mar 2027)',
    mode: 'offline',
    duration:
      'Multi-day sittings for Language Arts 40S (4 days for ELA 40S; preparatory activities plus 2 writing days for Français 40S) and single-day sittings for each Grade 12 Mathematics 40S test',
    totalMarks:
      'Curriculum-based assessments marked locally by teachers under departmental guidelines; each Grade 12 Provincial Test counts for 20% of the student’s official final 40S course mark',
    eligibility:
      'Manitoba Grade 12 students enrolled in applicable 40S Language Arts and Mathematics courses across English, French Immersion, and Français programs (registered by schools through PTSR).',
    websiteUrl: 'https://www.edu.gov.mb.ca/k12/assess/gr12/index.html',
    descriptionEn:
      'The Manitoba Grade 12 Provincial Tests (40S) are system-wide end-of-semester curriculum assessments in Language Arts and Mathematics that count for 20% of a student’s official final Grade 12 course mark. Developed by Manitoba teachers in collaboration with Manitoba Education and Early Childhood Learning, the tests are written across English, French Immersion, and Français programs in six Grade 12 (40S) courses: English Language Arts 40S (Comprehensive, Literary, and Transactional Focus — optional for Français and French Immersion students), Français langue première 40S, Français langue seconde — immersion 40S, Applied Mathematics 40S, Essential Mathematics 40S, and Pre-Calculus Mathematics 40S. For the published 2026/27 school year, Semester 1 runs 12–15 January 2027 for ELA 40S, 13 & 18–19 January 2027 for Français/Immersion 40S, and 26–28 January 2027 for Applied, Essential, and Pre-Calculus Mathematics 40S; Semester 2 runs 31 May–3 June 2027 for ELA 40S, 2 & 7–8 June 2027 for Français/Immersion 40S, and 15–17 June 2027 for Pre-Calculus, Essential, and Applied Mathematics 40S. Schools register candidates during a three-week Provincial Test Student Registration (PTSR) window each semester (21 September–9 October 2026 for Semester 1; 12 February–5 March 2027 for Semester 2). Tests are marked locally by teachers following departmental marking guidelines and training, and each test accounts for 20% of the student’s final official course mark. Always confirm active Policies and Procedures, exemptions, and post-secondary transcript requirements directly on edu.gov.mb.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Manitoba Education and Early Childhood Learning — 2026/27 Provincial Assessment Schedule & 20% Weighting',
        url: 'https://www.edu.gov.mb.ca/k12/assess/index.html',
      },
      {
        label: 'Manitoba Education and Early Childhood Learning — Grade 12 Provincial Tests (40S Subjects & PTSR Registration Windows)',
        url: 'https://www.edu.gov.mb.ca/k12/assess/gr12/index.html',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'bjt-japanese',
    slug: 'bjt-japanese',
    shortName: 'BJT',
    fullName: 'BJT Business Japanese Proficiency Test',
    region: 'east-southeast-asia',
    domain: 'language',
    conductingBody:
      'The Japan Kanji Aptitude Testing Foundation (supported by JETRO and JAFSA)',
    frequency:
      'Year-round computer-based testing at Pearson VUE test centres (bookable up to the day before testing); mandatory 3-month waiting period before retaking',
    mode: 'online',
    duration:
      'Computer-based three-part test delivered at Pearson VUE booths using screen and headphones (Part I Listening Comprehension, Part II Listening and Reading Comprehension, Part III Reading Comprehension)',
    totalMarks:
      'Item Response Theory (IRT) scaled score from 0 to 800 (not pass/fail), mapped across six levels: J1+ (600–800), J1 (530–599), J2 (420–529), J3 (320–419), J4 (200–319), and J5 (0–199). From 1 April 2027 the scale becomes 100–1,000 with new level thresholds; results earned through March 2027 stay valid',
    eligibility:
      'Open to non-native Japanese learners, university applicants, and working professionals worldwide; testing requires booking through Pearson VUE and observing the 3-month retake interval (confirm current ID and test-centre policies directly on Pearson VUE and kanken.or.jp).',
    websiteUrl: 'https://www.kanken.or.jp/bjt/english/',
    costUsd:
      'JPY 8,000 (tax included) in Japan; separate country-specific fees apply outside Japan (note: the Foundation posted a fee revision notice effective 1 April 2026 — verify active local fees on Pearson VUE and kanken.or.jp).',
    descriptionEn:
      'The BJT Business Japanese Proficiency Test is a year-round Pearson VUE computer-based examination measuring practical Japanese business communication on a 0–800 IRT scale (levels J5 to J1+) for employers, universities, and visa applications. Administered by The Japan Kanji Aptitude Testing Foundation with backing from the Japan External Trade Organization (JETRO), JAFSA (Japan Network for International Education), and partner associations, the BJT has operated via Pearson VUE computer-based testing (CBT) since April 2017 across 21 Japanese cities (from Sapporo and Tokyo to Osaka, Kyoto, Kobe, Fukuoka, and Naha) and 20 overseas locations across Asia, Australia, the Americas, and Europe; candidates can reserve a test-centre booth up to the day before sitting (smartphones and tablets are not permitted) and must wait three months before retaking. The three-part examination covers Part I (Listening Comprehension), Part II (Listening and Reading Comprehension), and Part III (Reading Comprehension). Rather than pass/fail grading, results use Item Response Theory (IRT) scaling on a 0–800 point scale mapped to six bands — J1+ (600–800), J1 (530–599), J2 (420–529), J3 (320–419), J4 (200–319), and J5 (0–199) — with immediate on-screen score reports and printable online certificates for post-April 2017 CBT examinees. The Foundation notes that Japanese universities increasingly use BJT scores for international entrance evaluations, course credits, and career guidance, and Japanese immigration authorities refer to BJT scores alongside JLPT when evaluating Certificate of Eligibility applications for international student visas. This overview is general educational information, not Japanese immigration advice — verify active test fees, score benchmarks, and visa rules on kanken.or.jp and official Japanese government portals.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Japan Kanji Aptitude Testing Foundation — BJT Test Summary (Pearson VUE CBT, 3-Month Retake Rule, JPY 8,000 Fee & Locations)',
        url: 'https://www.kanken.or.jp/bjt/english/',
      },
      {
        label: 'Japan Kanji Aptitude Testing Foundation — What Is the BJT? (0–800 IRT Scale, University Admission & Visa Reference)',
        url: 'https://www.kanken.or.jp/bjt/english/about/',
      },
      {
        label: 'Japan Kanji Aptitude Testing Foundation — Taking the BJT in Japan (Fee & Booking)',
        url: 'https://www.kanken.or.jp/bjt/english/apply/jp.html',
      },
      {
        label: 'Japan Kanji Aptitude Testing Foundation — BJT Level Guideline (J5 through J1+ Score Bands)',
        url: 'https://www.kanken.or.jp/bjt/english/about/level_sample.html',
      },
      {
        label: 'Japan Kanji Aptitude Testing Foundation — New BJT Score Range from April 2027',
        url: 'https://www.kanken.or.jp/bjt/english/topics/2026/121515969.html',
      },
      {
        label: 'Japan Kanji Aptitude Testing Foundation — BJT Results & Score Certificate',
        url: 'https://www.kanken.or.jp/bjt/english/apply/jp/result.html',
      },
    ],
    lastVerified: '2026-12-13',
    contentUpdated: '2026-12-24',
  },
  {
    id: 'ncees-pe',
    slug: 'ncees-pe',
    shortName: 'PE Exam',
    fullName: 'Principles and Practice of Engineering (PE) Exam (NCEES)',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'engineering',
    conductingBody:
      'National Council of Examiners for Engineering and Surveying (NCEES)',
    frequency:
      'All PE disciplines are computer-based at Pearson test centers: high-volume disciplines (e.g., Civil, Mechanical, Power) run year-round, while smaller-population disciplines run on a single annual test day (April or September/October)',
    mode: 'online',
    duration:
      'Year-round disciplines (e.g., Civil, Mechanical, Power): 9-hour appointment (8 hours exam time across 80 questions + 2 min NDA, 8 min tutorial, 50 min break); single-day annual CBT disciplines (e.g., Computer Engineering, ECC): 9.5-hour appointment (8.5 hours exam time across 85 questions)',
    totalMarks:
      'Pass / Fail (no deductions for wrong answers; raw correct answers converted to a psychometric scaled score compared against a subject-matter-expert minimum competency standard with no preset pass percentage; non-passing examinees receive a topic diagnostic report)',
    eligibility:
      'Designed for engineers who have gained a minimum of four years of post-college engineering work experience in their chosen discipline; exact registration approvals, additional licensing-board prerequisites, and separate board application rules are set by each U.S. state/territory or participating Canadian/international licensing board.',
    websiteUrl: 'https://ncees.org/exams/pe-exam/',
    costUsd:
      'US$400 exam fee payable directly to NCEES via MyNCEES; individual U.S. state, territorial, or participating provincial licensing boards may require separate board applications and fees.',
    descriptionEn:
      'The Principles and Practice of Engineering (PE) Exam is the computer-based NCEES professional licensure examination across more than 20 engineering disciplines for engineers with at least four years of post-college work experience. Administered by the National Council of Examiners for Engineering and Surveying (NCEES), PE disciplines span Civil (Construction, Geotechnical, Structural, Transportation, Water Resources and Environmental), Mechanical (HVAC and Refrigeration, Machine Design and Materials, Thermal and Fluid Systems), Electrical and Computer (Power, Computer Engineering, Electronics/Controls/Communications), Chemical, Environmental, Fire Protection, Control Systems, Industrial and Systems, Architectural, and Agricultural and Biological Engineering. The PE exam serves as the national licensure examination across U.S. states and territories and is also administered through participating Canadian provincial regulators (including APEGA, EGBC, Engineers Geoscientists Manitoba, ENB, Engineers NS, Engineers PEI, and APEGS) and selected international engineering bodies. All PE exams are computer-based at NCEES-approved Pearson test centers using multiple-choice and alternative item types (AITs) alongside NCEES-supplied searchable PDF reference handbooks and design standards (personal copies are not permitted). Year-round CBT disciplines run 80 questions over an 8-hour exam within a 9-hour appointment, while single-day annual disciplines run 85 questions over 8.5 hours within a 9.5-hour appointment. The NCEES exam fee is US$400 (excluding any separate state or provincial licensing-board fees). Results are reported Pass/Fail in MyNCEES within 7–10 days with no penalty for wrong answers and a diagnostic breakdown for unsuccessful candidates. Always confirm jurisdiction-specific board pre-approval, experience verification, and current exam specifications and updated design standards (such as PE Civil’s April 2027 update) directly on ncees.org and your licensing board website.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NCEES — Principles and Practice of Engineering (PE) Exam Overview & State/International Licensing Boards',
        url: 'https://ncees.org/exams/pe-exam/',
      },
      {
        label: 'NCEES — PE Civil Exam (Year-Round CBT, 80 Questions, 9-Hour Appointment, US$400 Fee & April 2027 Standards)',
        url: 'https://ncees.org/exams/pe-exam/civil/',
      },
      {
        label: 'NCEES — PE Mechanical Exam (Year-Round CBT, 3 Mechanical Disciplines, US$400 Fee & Pass-Rate Table)',
        url: 'https://ncees.org/exams/pe-exam/mechanical/',
      },
      {
        label: 'NCEES — PE Electrical and Computer Exams (Year-Round 80-Q Power vs Single-Day 85-Q Computer/ECC)',
        url: 'https://ncees.org/exams/pe-exam/electrical-and-computer/',
      },
      {
        label: 'NCEES — Exam Scoring Process (No Wrong-Answer Deductions, Pass/Fail & 7–10 Day Reporting)',
        url: 'https://ncees.org/exams/exam-scoring',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
