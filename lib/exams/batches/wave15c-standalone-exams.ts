import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 15C — Standalone Statutory & National Entrance Examinations (6 live HTTP 200-verified exams across 4 peer destinations):
 *   1. finnish-matriculation-exam — Finnish Matriculation Examination / Ylioppilastutkinto (Finland) [Europe]
 *   2. alberta-diploma-exams      — Grade 12 Diploma Examinations Program (Alberta Education and Childcare) [Canada]
 *   3. tce-tasmania               — Tasmanian Certificate of Education (TASC, Tasmania, Australia) [Australia & New Zealand]
 *   4. isi-admission-test         — Indian Statistical Institute Admission Test (ISI) [India]
 *   5. iiith-ugee                 — Undergraduate Entrance Examination (IIIT Hyderabad Dual Degree) [India]
 *   6. cmi-entrance-exam          — Chennai Mathematical Institute Entrance Examination (CMI) [India]
 *
 * Every fact, statutory reference, scoring scale, fee, date, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false) official
 * Tier-1 exam-board and receiving-institution pages on 2026-12-13.
 */
export const WAVE15C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'finnish-matriculation-exam',
    slug: 'finnish-matriculation-exam',
    shortName: 'Ylioppilastutkinto',
    fullName: 'Finnish Matriculation Examination (Matriculation Examination Board)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody: 'Matriculation Examination Board (Ylioppilastutkintolautakunta, Finland)',
    frequency:
      'Held twice annually (spring and autumn across 9 test days per session); completed across 1 to 3 consecutive examination periods',
    mode: 'online',
    duration: '6 hours per subject test (minimum 5 tests required for completion)',
    totalMarks:
      'Seven subject-test grades under Decree 612/2019 (section 6): laudatur (L, 7), eximia cum laude approbatur (E, 6), magna cum laude approbatur (M, 5), cum laude approbatur (C, 4), lubenter approbatur (B, 3), approbatur (A, 2), and improbatur (I, 0)',
    eligibility:
      'Candidates completing Finnish general upper secondary education (or equivalent foreign education), a vocational qualification under the Vocational Education and Training Act (531/2017), or a qualifying two-year vocational qualification alongside Board-required studies.',
    websiteUrl: 'https://www.ylioppilastutkinto.fi/en/matriculation-examination',
    costUsd:
      'Test-specific public-law fees are confirmed by the Finnish Ministry of Education and Culture (Act 502/2019, sections 19–20) and collected by the school (remitted by 5 March for spring / 5 September for autumn), with free-of-charge statutory entitlement under compulsory-education rules; verify current per-test fees on ylioppilastutkinto.fi.',
    descriptionEn:
      'The Finnish Matriculation Examination (Ylioppilastutkinto / Studentexamen) is Finland’s statutory national upper-secondary leaving examination administered by the Matriculation Examination Board under Section 18 of the Upper Secondary School Act (714/2018), the Matriculation Examination Act (502/2019), and Government Decree 612/2019. Passing the examination entitles candidates to apply for higher education at Finnish universities and universities of applied sciences, with roughly 30,000 candidates passing each year (about 25,000 in spring). The examination became fully digital in spring 2019 and requires a minimum of five six-hour tests completed across one to three consecutive spring or autumn sessions: the compulsory Mother Tongue and Literature test (offered in Finnish, Swedish, or Inari, Skolt, and Northern Sámi) plus at least four additional tests selected across Mathematics, Second National Language, Foreign Language, and Humanities and Natural Sciences, including at least one advanced-level test. Each subject test is graded on a seven-tier scale from laudatur (L, 7 points) down to improbatur (I, 0 points). Passed tests may be retaken without time restriction to improve grades, while failed tests before completion may be retaken up to three times across the following three periods. The Board also began advancing an English-language matriculation examination track and arts/practical subjects from 2025. Verify current subject combinations, enrolment dates, and fee exemptions on ylioppilastutkinto.fi.',
    collegesAccepting: [
      'helsinki',
      'aalto-university',
      'tampere-university',
      'university-of-turku',
      'abo-akademi-university',
    ],
    sources: [
      {
        label: 'Matriculation Examination Board — Finnish Matriculation Examination Overview (Statutory Acts & Digital Format)',
        url: 'https://www.ylioppilastutkinto.fi/en/matriculation-examination',
      },
      {
        label: 'Matriculation Examination Board — Structure of the Examination (5 Tests, 6 Hours & Retake Rules)',
        url: 'https://www.ylioppilastutkinto.fi/en/matriculation-examination/structure-examination',
      },
      {
        label: 'Matriculation Examination Board — General Regulations and Guidelines (Grades L–I & Examination Fees)',
        url: 'https://www.ylioppilastutkinto.fi/en/implementation-examination/regulations-and-guidelines/general-regulations-and-guidelines',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'alberta-diploma-exams',
    slug: 'alberta-diploma-exams',
    shortName: 'Alberta Diploma Exams',
    fullName: 'Grade 12 Diploma Examinations Program (Alberta Education and Childcare)',
    region: 'canada',
    domain: 'undergraduate-admission',
    conductingBody: 'Alberta Education and Childcare (Government of Alberta)',
    frequency:
      'Scheduled across provincial administrations each school year (note: Alberta cancelled the January 2026 sitting with automatic exemption and optional April or June 2026 sittings; results post on myPass ~3 weeks after writing)',
    mode: 'online',
    duration:
      'Course-specific Grade 12 examination sittings administered through Alberta’s digital provincial assessment platform (verify exact course schedules on alberta.ca/diploma-exams-overview)',
    totalMarks:
      'Percentage score blended 30% diploma exam and 70% school-awarded mark (minimum 50% combined final mark to pass; mature students without a school mark earn credit solely on the diploma mark, or take the diploma mark alone when it exceeds their school mark)',
    eligibility:
      'Students completing instruction in a Grade 12 diploma exam course, students rewriting to improve a course mark, mature students, and non-funded visiting students (valid photo ID required at sitting).',
    websiteUrl: 'https://www.alberta.ca/diploma-exams',
    descriptionEn:
      'Administered by Alberta Education and Childcare, the Grade 12 Diploma Examinations Program certifies individual student achievement and maintains provincewide standards across twelve Alberta Grade 12 courses: Biology 30, Chemistry 30, English Language Arts 30–1 and 30–2, Français 30–1, French Language Arts 30–1, Mathematics 30–1 and 30–2, Physics 30, Science 30, and Social Studies 30–1 and 30–2 (French 30 as a second-language course has no diploma exam). All diploma exams other than English Language Arts 30–1 and 30–2 are translated into French, and students in a francophone or an alternative French language program opting to write in English must notify their principal at least 90 days before the exam date. Effective 1 September 2023, the diploma examination accounts for 30% of a student’s official final course mark and school-awarded coursework accounts for 70%, with a minimum combined mark of 50% required to pass (written assignments are scored independently by two or more qualified teacher markers, with student and school identifiers removed). Alberta has transitioned provincial diploma exams onto a digital assessment platform, and results appear on myPass approximately three weeks after writing; when students repeat a course or rewrite an exam, official Alberta transcripts report the highest school-awarded and diploma marks earned. Following the cancellation of January 2026 diploma exams, exempted students received their school-awarded mark as their official final grade unless they opted to sit in April or June 2026. Confirm active exam schedules, rewrite registration deadlines, and official transcript fees directly on alberta.ca.',
    collegesAccepting: [
      'u-alberta',
      'university-of-calgary',
      'university-of-lethbridge',
    ],
    sources: [
      {
        label: 'Government of Alberta — Grade 12 Diploma Exams Portal',
        url: 'https://www.alberta.ca/diploma-exams',
      },
      {
        label: 'Government of Alberta — Diploma Exams Overview (12 Courses, 70/30 Weighting, myPass & Mature Student Rules)',
        url: 'https://www.alberta.ca/diploma-exams-overview',
      },
      {
        label: 'Government of Alberta — Writing Diploma Exams (Digital Assessment Platform & Student Guides)',
        url: 'https://www.alberta.ca/writing-diploma-exams',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'tce-tasmania',
    slug: 'tce-tasmania',
    shortName: 'TCE',
    fullName: 'Tasmanian Certificate of Education (TASC, Tasmania, Australia)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody:
      'Office of Tasmanian Assessment, Standards & Certification (TASC)',
    frequency:
      'Awarded upon completing senior secondary education (typically Years 11–12) or lifelong via VET, recognised formal learning, and Everyday Adult Standard safety net tests (3-month waiting period between re-sits)',
    mode: 'both',
    duration:
      'Minimum two years of further education and training after Year 10 (120 TCE credit points, with at least 80 credit points at Level 2 or higher)',
    totalMarks:
      '120 TCE credit points (minimum 80 at Level 2+) plus three Everyday Adult Standards (English Reading/Writing/Communication, Mathematics, and Use of Computers and the Internet); TCE attainment plus successful completion of at least four Level 3 and 4 TASC-accredited courses is required for ATAR university-entrance eligibility',
    eligibility:
      'Tasmanian Year 11–12 students and adult learners accumulating credit points across TASC-accredited courses, VET qualifications, interstate/nationally assessed languages, recognised formal learning, or the University of Tasmania’s University Connections and High Achiever Programs.',
    websiteUrl:
      'https://www.tasc.tas.gov.au/students/qualifications/tasmanian-certificate-of-education-tce/',
    descriptionEn:
      'Issued by the Office of Tasmanian Assessment, Standards & Certification (TASC), the Tasmanian Certificate of Education (TCE) is Tasmania’s highest senior secondary qualification. To attain the TCE, learners complete at least two years of further education and training after Year 10, earn 120 credit points under the Participation and Achievement Standard (with at least 80 credit points at Level 2 or higher, achieving Preliminary Achievement or above in TASC-accredited courses), and demonstrate three Everyday Adult Standards: Reading, Writing and Communication (in English), Mathematics, and Use of Computers and the Internet. Students may satisfy Everyday Adult Standards by earning Satisfactory Achievement (SA) or higher in identified TASC courses (and, from 2021 onward, via school Principal Declaration in TRACS for ICT when all other TCE standards are met) or by passing TASC’s online (preferred) or paper-based Everyday Adult Standard safety net tests, which verify standards without adding credit points and enforce a three-month waiting period before re-sitting the same test. For Australian university entrance, TASC confirms that attaining the TCE together with successfully completing at least four Level 3 and Level 4 TASC-accredited courses is required to be eligible for an Australian Tertiary Admission Rank (ATAR). Credit points may combine TASC courses, vocational education and training (VET), recognised formal learning, and eligible University of Tasmania University Connections or High Achiever study. Verify current TCE course credit tables, safety net test windows, and ATAR scaling rules on tasc.tas.gov.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'TASC — Tasmanian Certificate of Education (TCE) Standards, 120 Credit Points & ATAR Requirement',
        url: 'https://www.tasc.tas.gov.au/students/qualifications/tasmanian-certificate-of-education-tce/',
      },
      {
        label: 'TASC — TCE Everyday Adult Standard Safety Net Tests (Online & Paper Rules)',
        url: 'https://www.tasc.tas.gov.au/students/qualifications/tce-everyday-adult-standards-skill-tests/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'isi-admission-test',
    slug: 'isi-admission-test',
    shortName: 'ISI Admission Test',
    fullName: 'Indian Statistical Institute Admission Test',
    region: 'india',
    domain: 'science',
    conductingBody: 'Indian Statistical Institute (ISI)',
    frequency:
      'Once a year, followed by programme-specific interview shortlists and multi-round merit lists and seat allocations',
    mode: 'offline',
    duration:
      'Programme-specific written admission tests plus shortlisted interviews for eligible postgraduate and Junior Research Fellowship (JRF) tracks (verify current paper schedule on admission.isical.ac.in)',
    totalMarks:
      'Programme-specific written test scores and interview evaluations published as multi-round merit lists and seat allocations (separate GATE channels apply to M.Tech. CS, CrS & QROR; INMO-qualified channels exist for B.Stat. & B.Math.)',
    eligibility:
      'Indian citizens and eligible Overseas Citizens of India (OCI) under ISI’s overseas applicant policy meeting programme-specific academic qualifications across B.Stat., B.Math., M.Stat., M.Math., M.S. (QE, QMBA, LIS), M.Tech. (CS, CrS, QROR), PG Diplomas, and JRF doctoral tracks (note: ISI’s BSDS admits separately via JEE Main / CUET-UG rather than the ISI Admission Test).',
    websiteUrl: 'https://admission.isical.ac.in/syllabus-qp.html',
    costUsd:
      '₹1,500 for male unreserved (General) Indian citizens and eligible Overseas Citizens of India (OCI); ₹1,000 for female unreserved (General) Indian citizens; ₹750 for OBC-NCL, SC, ST, PwBD, and GEN-EWS Indian citizens (verify active cycle & OCI rules on admission.isical.ac.in/application-fee.html).',
    descriptionEn:
      'The Indian Statistical Institute (ISI) conducts its national Admission Test annually for entry into specialised undergraduate, postgraduate, PG Diploma, and Junior Research Fellowship (JRF) programmes across ISI centres (note that ISI’s Bachelor of Statistical Data Science [BSDS] uses separate JEE Main / CUET-UG channels rather than the ISI Admission Test). Covered ISI Admission Test programmes include Bachelor of Statistics (B.Stat.), Bachelor of Mathematics (B.Math.), Master of Statistics (M.Stat.), Master of Mathematics (M.Math.), M.S. in Quantitative Economics (QE), Quality Management Science and Business Analytics (QMBA), and Library and Information Science (LIS), M.Tech. in Computer Science (CS), Cryptology and Security (CrS), and Quality, Reliability and Operations Research (QROR), Post-Graduate Diplomas (Statistical Methods and Analytics, online Applied Statistics, Agricultural and Rural Management, and Statistical & Computational Genomics), and JRF tracks across Statistics, Mathematics, Quantitative Economics, Computer Science, QROR, Physics and Applied Mathematics, Biological Science, Library and Information Science, and Geology. ISI publishes dedicated syllabus guides and sample questions per programme, runs multi-round merit lists and seat allocations (with separate INMO-qualified channels for B.Stat./B.Math. and GATE channels for M.Tech. CS/CrS/QROR), and conducts interviews for shortlisted postgraduate and JRF candidates. Published application fees stand at ₹1,500 (unreserved male Indian citizens and eligible OCI candidates under ISI’s overseas policy), ₹1,000 (unreserved female Indian citizens), and ₹750 (OBC-NCL, SC, ST, PwBD, and GEN-EWS Indian citizens). Confirm current prospectus eligibility, OCI cutoffs, test dates, and interview notices directly on admission.isical.ac.in.',
    collegesAccepting: ['isi-kolkata'],
    sources: [
      {
        label: 'ISI Admission — Application Fee Schedule (General Male/Female, Reserved & OCI)',
        url: 'https://admission.isical.ac.in/application-fee.html',
      },
      {
        label: 'ISI Admission — Syllabus and Sample Questions Across UG, PG, Diploma & JRF Programmes',
        url: 'https://admission.isical.ac.in/syllabus-qp.html',
      },
      {
        label: 'ISI Admission — Merit Lists, Seat Allocations, INMO & GATE Channels',
        url: 'https://admission.isical.ac.in/merit-lists-and-allocation.html',
      },
      {
        label: 'ISI Admission — Interview Lists and Schedules (PG & JRF Programmes)',
        url: 'https://admission.isical.ac.in/interviews.html',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'iiith-ugee',
    slug: 'iiith-ugee',
    shortName: 'IIITH UGEE',
    fullName: 'Undergraduate Entrance Examination (IIIT Hyderabad Dual Degree)',
    region: 'india',
    domain: 'engineering',
    conductingBody:
      'International Institute of Information Technology, Hyderabad (IIIT Hyderabad)',
    frequency:
      'Once a year (2026 sitting: 2 May 2026 from 09:00 to 12:00, followed by on-campus interviews 4–6 June 2026)',
    mode: 'online',
    duration:
      '3 hours computer-based test: SUPR (Subject Proficiency, 60 minutes) plus REAP (Research Aptitude, 120 minutes)',
    totalMarks:
      'Two computer-based sections with 25% negative marking in both; applicants are filtered on SUPR and ranked on REAP for interview shortlisting, and the final admission offer is decided solely on the on-campus interview',
    eligibility:
      'Passed Class 12 or equivalent with Mathematics, Physics, and Chemistry between 2023 and June 2026 (candidates who passed in 2022 or earlier are ineligible for the 2026 cycle).',
    websiteUrl: 'https://ugadmissions.iiit.ac.in/ugee/',
    costUsd:
      'INR 3,100 (non-refundable) for male / other applicants and INR 1,550 (non-refundable) for female applicants (2026 published fee).',
    descriptionEn:
      'The Undergraduate Entrance Examination (UGEE) is IIIT Hyderabad’s dedicated national admission test for its five-year Dual Degree programmes, through which graduates earn both a Bachelor of Technology (B.Tech.) and a research-thesis Master of Science by Research. Across the published 2026 cycle, UGEE allocates 120 seats across six dual-degree streams: Electronics and Communication Engineering (ECD, 25 seats), Computer Science and Engineering (CSD, 35 seats), Computational Linguistics (CLD, 15 seats), Computational Natural Sciences (CND, 15 seats), Computing and Human Sciences (CHD, 15 seats), and Geospatial Technology (CGD, 15 seats). Applicants must have passed Class 12 or equivalent with Mathematics, Physics, and Chemistry within the eligible window (2023 through June 2026 for UGEE 2026). The three-hour computer-based test held across multiple Indian cities comprises two sections — SUPR (Subject Proficiency test, 60 minutes) and REAP (Research Aptitude test, 120 minutes) — with 25% negative marking in both; IIIT Hyderabad filters candidates on SUPR and ranks them on REAP to shortlist for mandatory on-campus interviews, which solely determine final admission offers. Under IIIT Hyderabad’s diversity initiative, the institute targets at least 25% women among interview-shortlisted candidates and sets a reduced application fee of INR 1,550 for female applicants versus INR 3,100 for male/other applicants. Always verify active application dates, centre lists, and seat matrices on ugadmissions.iiit.ac.in/ugee/.',
    collegesAccepting: ['iiit-hyderabad'],
    sources: [
      {
        label: 'IIIT Hyderabad — UGEE 2026 Official Portal (Dates, 6 Dual Degrees, SUPR/REAP Pattern, Fees & Interview Rules)',
        url: 'https://ugadmissions.iiit.ac.in/ugee/',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'cmi-entrance-exam',
    slug: 'cmi-entrance-exam',
    shortName: 'CMI Entrance Exam',
    fullName: 'Chennai Mathematical Institute Entrance Examination',
    region: 'india',
    domain: 'science',
    conductingBody: 'Chennai Mathematical Institute (CMI)',
    frequency:
      'Once a year (2027–28 sitting scheduled for Saturday, 15 May 2027 at 14:00; applications open around 1 March 2027)',
    mode: 'both',
    duration:
      'Single national sitting combining computer-entered Part A responses and written answer-booklet Part B solutions across CMI test centres (verify exact paper timing and syllabus on cmi.ac.in/admissions/syllabus.php)',
    totalMarks:
      'Common hybrid entrance evaluation (computer-entered Part A + written Part B) for B.S. (Hons.) programmes and subject-specific examinations for M.Sc. and Ph.D.; interviews are mandatory for shortlisted Ph.D. applicants and at committee discretion for B.S./M.Sc.',
    eligibility:
      'Class 12 or equivalent for 4-year B.S. (Hons.) programmes (Mathematics, Mathematics & Computer Science, Mathematics & Physics; National Olympiad exemptions apply); relevant undergraduate degree for 2-year M.Sc. (Mathematics, Computer Science, Data Science) and qualifying UG/PG degrees for Ph.D. (Mathematics, Computer Science, Physics; GATE, JEST, NBHM & UGC/CSIR NET interview routes also available).',
    websiteUrl: 'https://www.cmi.ac.in/admissions/',
    descriptionEn:
      'Chennai Mathematical Institute (CMI) conducts an annual national entrance examination for admission to its undergraduate, postgraduate, and doctoral programmes in mathematical and computational sciences. For the 2027–28 academic cycle, CMI publishes an entrance examination date of Saturday, 15 May 2027 at 14:00, with applications opening around 1 March 2027 (for context, CMI’s 2026–27 examination was conducted across 37 Indian test centres from Agartala and Ahmedabad to Chennai, Delhi, Hyderabad, Kolkata, Mumbai, Pune, and Visakhapatnam; 2027–28 details are announced by February 2027). Official CMI question papers combine computer-entered answers (Part A) with written solutions in a paper answer booklet (Part B). All three four-year B.S. (Hons.) tracks — Mathematics, Mathematics and Computer Science, and Mathematics and Physics (each offering an optional Data Science minor and a three-year B.Sc. exit) — share a single common entrance examination, allowing admitted students to choose their specific B.S. programme after admission; candidates with strong performance in National Olympiads in Mathematics, Physics, or Informatics qualify for exemption from the B.S. entrance exam. Separate subject-specific exams cover two-year M.Sc. programmes in Mathematics, Computer Science, and Data Science, while Ph.D. candidates in Mathematics, Computer Science, and Physics may qualify for mandatory shortlisted interviews via CMI’s exam or national scores including GATE, JEST, NBHM, and UGC/CSIR NET. Confirm active application fees, syllabus updates, and scholarship rules directly in the current CMI Information Brochure on cmi.ac.in/admissions/.',
    collegesAccepting: ['cmi-chennai'],
    sources: [
      {
        label: 'Chennai Mathematical Institute — Admissions & 2027–28 Entrance Exam Portal (15 May 2027, Programmes & 2026–27 Centres)',
        url: 'https://www.cmi.ac.in/admissions/',
      },
      {
        label: 'Chennai Mathematical Institute — Entrance Exam Syllabus & Past Question Papers (Hybrid Computer Part A & Written Part B)',
        url: 'https://www.cmi.ac.in/admissions/syllabus.php',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
