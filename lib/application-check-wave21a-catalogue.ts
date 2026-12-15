// Wave 21A expansion — reviewed programme eligibility profiles for all 16 Wave 20B institutions
// plus Swinburne University of Technology (Australia & NZ), Manipal Academy of Higher Education, Dubai (Middle East),
// and Sechenov University (Russia & CIS) for 9/9 destination parity (19 routes total: 305 -> 324 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-14.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave21a = '2026-12-14';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const ubeApply = 'https://www.ube.ac.uk/apply-now/';
const ubeIntl = 'https://www.ube.ac.uk/international-students/';
const ulawReading = 'https://www.law.ac.uk/locations/reading/';
const ulawPgdl = 'https://www.law.ac.uk/study/postgraduate/law/pgdl/';
const iheMsc = 'https://www.un-ihe.org/education/master-programmes';
const iheEng = 'https://www.un-ihe.org/education/english-language-requirements';
const inhollandApply = 'https://www.inholland.nl/inhollandcom/admissions-and-aid/how-to-apply/';
const inhollandFees = 'https://www.inholland.nl/inhollandcom/admissions-and-aid/tuition-fee/';
const polliniIscr = 'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/';
const cielsBach = 'https://www.ciels.it/en/academics/bachelors-degree-programmes/';
const cielsServices = 'https://www.ciels.it/en/student-services/';
const durhamApply = 'https://durhamcollege.ca/admissions/how-to-apply';
const durhamReq = 'https://durhamcollege.ca/admissions/admission-requirements';
const trentApply = 'https://www.trentu.ca/futurestudents/apply';
const trentDurham = 'https://www.trentu.ca/durham/about-trent/durham-gta';
const jsccAdm = 'https://www.jeffersonstate.edu/admissions/';
const jsccReq = 'https://www.jeffersonstate.edu/admissions/admission-requirements/';
const lsccApply = 'https://www.lawsonstate.edu/how_to_apply/default.aspx';
const lsccIntl = 'https://www.lawsonstate.edu/how_to_apply/international_students/default.aspx';
const subrUg = 'https://www.subr.edu/page/SUBR-undergraduate-admissions';
const subrAdm = 'https://www.subr.edu/page/admissions';
const sulcApply = 'https://www.sulc.edu/page/prospective-students-how-to-apply';
const sulcProc = 'https://www.sulc.edu/page/admission-procedures';
const ousApply = 'https://www.ous.ac.jp/en/admission/how-to-apply/';
const ousReq = 'https://www.ous.ac.jp/en/admission/admission-requirements/';
const shujitsuIntl = 'https://www.shujitsu.ac.jp/english/international_affairs/';
const shujitsuGrad = 'https://www.shujitsu.ac.jp/english/faculty/graduateschool/';
const kudAcad = 'https://www.kud.ac.in/academic.php';
const kudReg = 'https://www.kud.ac.in/regulations.php';
const uasdReg = 'https://uasd.edu/en/academic-regulation/';
const uasdBtech = 'https://uasd.edu/en/b-tech-degree-program/';
const swinReq = 'https://www.swinburne.edu.au/courses/planning-your-future/admission-requirements/';
const swinIntl = 'https://www.swinburne.edu.au/courses/applying/how-to-apply-international/';
const manipalAdm = 'https://www.manipaldubai.com/admissions';
const manipalApply = 'https://www.manipaldubai.com/how-to-apply';
const sechenovAdm = 'https://www.sechenov.ru/eng/education-study/admission/';

export const WAVE21A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — University of the Built Environment (Reading) ───────
  {
    id: 'ube-built-environment-online-degrees',
    collegeSlug: 'university-of-the-built-environment',
    university: 'University of the Built Environment',
    name: 'Online Built Environment Degrees (CertHE, BSc, MSc, MBA & LLM)',
    region: 'uk-ireland',
    officialUrl: ubeApply,
    scope: 'Direct online application routes for UK and international applicants to built-environment undergraduate, postgraduate, and single-module programmes at the University of the Built Environment.',
    intake: 'Published Semester Intakes',
    reviewed: reviewedWave21a,
    rules: [
      ...from(ubeApply, [
        {
          id: 'ube-direct-online-route',
          kind: 'confirm',
          title: 'Submit a direct application for your built-environment programme level',
          detail: 'University of the Built Environment accepts direct online applications across CertHE, BSc (Hons), MSc, MBA, LLM Construction Law, Renewable Energy and AI, BSc Access Module, and single-module study via ube.ac.uk/apply-now/.',
          action: 'Select your level and start a direct application on ube.ac.uk/apply-now/',
        },
      ]),
      ...from(ubeIntl, [
        {
          id: 'ube-intl-ecctis-no-visa',
          kind: 'prepare',
          title: 'Upload qualification records for Ecctis equivalency (no UK visa needed for online study)',
          detail: 'International applicants follow the same entry requirements and pay the same tuition fees as UK students, uploading qualification certificates and transcripts with the online application; overseas credentials are evaluated through Ecctis, and no UK visa is required for online study.',
          action: 'Prepare certificates, transcripts, and English evidence for ube.ac.uk/international-students/',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — The University of Law – Reading Campus ──────────────
  {
    id: 'ulaw-reading-pgdl-and-sqe',
    collegeSlug: 'university-of-law-reading',
    university: 'The University of Law – Reading Campus',
    name: 'PGDL Law Conversion & Reading SQE Pathways',
    region: 'uk-ireland',
    officialUrl: ulawReading,
    scope: 'Postgraduate Diploma in Law (PGDL) conversion and Solicitors Qualifying Examination (SQE) pathways taught at The University of Law Reading campus (at the University of Reading).',
    intake: '2026/27 & 2027/28 Intakes',
    reviewed: reviewedWave21a,
    rules: [
      ...from(ulawReading, [
        {
          id: 'ulaw-reading-campus-courses',
          kind: 'confirm',
          title: 'Confirm Reading campus postgraduate conversion, SQE, or MLaw final-year delivery',
          detail: 'ULaw’s Reading campus operates at the University of Reading’s London Road campus (RG1 5EX), delivering postgraduate law conversion and SQE courses as well as the final year of the University of Reading’s MLaw route.',
          action: 'Confirm available Reading campus start dates on law.ac.uk/locations/reading/',
        },
      ]),
      ...from(ulawPgdl, [
        {
          id: 'ulaw-reading-pgdl-application',
          kind: 'prepare',
          title: 'Apply via CAB (full-time) or direct to ULaw (part-time) and note Outside London fee band',
          detail: 'Full-time PGDL applicants apply through the Central Applications Board (CAB), while part-time applicants (at eligible campuses or online) apply directly to ULaw; Outside London PGDL fees are GBP 12,450 (2026/27) and GBP 12,950 (2027/28), inclusive of a GBP 250 deposit (ULaw does not sponsor UK Student visas for part-time or online study).',
          action: 'Check CAB or direct PGDL application steps and current fees on law.ac.uk/study/postgraduate/law/pgdl/',
        },
      ]),
    ],
  },

  // ── 3. Europe — IHE Delft Institute for Water Education (Delft) ───────────
  {
    id: 'ihe-delft-msc-water-sustainable-development',
    collegeSlug: 'ihe-delft-institute-for-water-education',
    university: 'IHE Delft Institute for Water Education',
    name: 'MSc & Research MSc in Water and Sustainable Development',
    region: 'europe',
    officialUrl: iheMsc,
    scope: 'NVAO-accredited Delft-based MSc in Water and Sustainable Development (1 year, 68 EC) and Research MSc in Water and Sustainable Development at IHE Delft.',
    intake: 'Annual Delft MSc Cycle',
    reviewed: reviewedWave21a,
    rules: [
      ...from(iheMsc, [
        {
          id: 'ihe-msc-track-selection',
          kind: 'confirm',
          title: 'Choose between the 1-year MSc (68 EC), Research MSc, or partner joint MSc programmes',
          detail: 'IHE Delft offers two NVAO-accredited MSc degrees — the Delft-based one-year (68 EC) practice-oriented MSc in Water and Sustainable Development and the Research MSc in Water and Sustainable Development — alongside joint MSc programmes with partner institutes.',
          action: 'Compare Delft-based and joint MSc tracks on un-ihe.org/education/master-programmes',
        },
      ]),
      ...from(iheEng, [
        {
          id: 'ihe-english-24-month-test',
          kind: 'prepare',
          title: 'Meet English test rules within 24 months (MOI letters do not replace testing)',
          detail: 'All IHE Delft programmes are taught in English; applicants whose nationality is outside IHE Delft’s exempt country list (where earlier Bachelor’s or Master’s study was completed in English) must submit an approved English language test taken within 24 months prior to application, as university medium-of-instruction letters are not accepted in place of a test.',
          action: 'Check exempt nationalities and accepted test scores on un-ihe.org/education/english-language-requirements',
        },
      ]),
    ],
  },

  // ── 4. Europe — Inholland University of Applied Sciences – Delft ──────────
  {
    id: 'inholland-delft-bachelor-studielink',
    collegeSlug: 'inholland-university-of-applied-sciences-delft',
    university: 'Inholland University of Applied Sciences – Delft',
    name: 'Full-Time Bachelor’s Programmes (Delft — Studielink Route)',
    region: 'europe',
    officialUrl: inhollandApply,
    scope: 'Degree-seeking bachelor’s enrolment at Inholland University of Applied Sciences via Studielink, Selfservice, and Iris (verify Delft campus delivery per programme).',
    intake: 'September / February Intakes',
    reviewed: reviewedWave21a,
    rules: [
      ...from(inhollandApply, [
        {
          id: 'inholland-studielink-iris-intake',
          kind: 'confirm',
          title: 'Register on Studielink, upload documents in Selfservice/Iris, and complete the Intake check',
          detail: 'Degree students apply via Studielink (using DigiD if living in the Netherlands; exchange students apply via their home university instead), activate Selfservice and Iris to upload academic and language documents, and complete the Intake check before enrolment deadlines.',
          action: 'Follow the Studielink, Selfservice, and Iris steps on inholland.nl/inhollandcom/admissions-and-aid/how-to-apply/',
        },
      ]),
      ...from(inhollandFees, [
        {
          id: 'inholland-statutory-vs-institutional-fee',
          kind: 'prepare',
          title: 'Verify EU/EEA statutory vs non-EU/EEA institutional tuition and SEPA/bank payment',
          detail: 'Inholland publishes a statutory fee of EUR 2,694 (2026–2027) for eligible EU/EEA, Swiss, and Surinamese students without a prior Dutch degree, and an institutional fee of EUR 10,665 (2027–2028) for non-EU/EEA students; SEPA bank account holders pay via Studielink (instalments or one go), while non-SEPA students pay in one lump-sum bank transfer.',
          action: 'Confirm statutory vs institutional fee eligibility on inholland.nl/inhollandcom/admissions-and-aid/tuition-fee/',
        },
      ]),
    ],
  },

  // ── 5. Europe — Conservatorio di Musica “Cesare Pollini” di Padova ────────
  {
    id: 'conservatorio-pollini-padova-triennio-biennio',
    collegeSlug: 'conservatorio-cesare-pollini-padova',
    university: 'Conservatorio di Musica “Cesare Pollini” di Padova',
    name: 'AFAM First-Level (Triennio) & Second-Level (Biennio) Music Degrees',
    region: 'europe',
    officialUrl: polliniIscr,
    scope: 'ESSE3 admission-exam registration, audition, and dual-enrolment rules for Triennio, Biennio, and Propedeutici music programmes in Padua.',
    intake: 'Annual Admission Exam Cycle',
    reviewed: reviewedWave21a,
    rules: [
      ...from(polliniIscr, [
        {
          id: 'pollini-esse3-audition',
          kind: 'confirm',
          title: 'Register on ESSE3 and prepare for the practical audition and theory verification tests',
          detail: 'Admission exam registration runs online through ESSE3; First-Level (Triennio) entry requires a secondary school diploma (or equivalent) alongside a practical audition and Theory, Solfeggio, and Harmony verification tests, with no age limit and dual Conservatory/University enrolment permitted under Law 240/2010 and D.M. 28/09/2011.',
          action: 'Check active ESSE3 call dates and audition syllabuses on conservatoriopollini.it/site/it/didattica-iscrizioni/',
        },
      ]),
    ],
  },

  // ── 6. Europe — Campus CIELS Padova ───────────────────────────────────────
  {
    id: 'campus-ciels-padova-l12-linguistic-mediation',
    collegeSlug: 'campus-ciels-padova',
    university: 'Campus CIELS Padova',
    name: 'Bachelor’s in Sciences of Linguistic Mediation (L-12)',
    region: 'europe',
    officialUrl: cielsBach,
    scope: 'L-12 Language Mediation (Socio-Linguistic area) Bachelor’s degree tracks, foreign-language options, and student inclusion/well-being services at Campus CIELS Padova.',
    intake: 'Annual Academic Year Intake',
    reviewed: reviewedWave21a,
    rules: [
      ...from(cielsBach, [
        {
          id: 'ciels-l12-language-track',
          kind: 'confirm',
          title: 'Select an L-12 Language Mediation specialisation and Western/Afro-Asian language combination',
          detail: 'CIELS delivers L-12 Language Mediation (Socio-Linguistic area) pathways across nine specialisations, combining Western languages (English, French, German, Spanish) and Afro-Asian/Middle-Eastern languages (Arabic, Russian, Chinese) with translation/interpreting exercises, a training internship, and a final dissertation.',
          action: 'Review L-12 degree curricula and language options on ciels.it/en/academics/bachelors-degree-programmes/',
        },
      ]),
      ...from(cielsServices, [
        {
          id: 'ciels-student-services-internships',
          kind: 'prepare',
          title: 'Check CIELS Inclusion & Learning Support, Alias Career, and Psychological Support services',
          detail: 'Across its Padua, Brescia, and Bologna campuses, CIELS publishes Inclusion and Learning Support Regulations (technical/educational aids, specialized tutoring, and individualized exam arrangements), Alias Career provisions, and a free in-person or online Psychological Support Service.',
          action: 'Review student support regulations and services on ciels.it/en/student-services/',
        },
      ]),
    ],
  },

  // ── 7. Canada — Durham College (Oshawa, Ontario) ──────────────────────────
  {
    id: 'durham-college-ontariocolleges-diploma-degree',
    collegeSlug: 'durham-college',
    university: 'Durham College',
    name: 'Ontario College Diplomas, Certificates, Degrees & Graduate Certificates',
    region: 'canada',
    officialUrl: durhamApply,
    scope: 'Ontario Colleges (ontariocolleges.ca) equal-consideration deadlines, credential assessments, and English proficiency rules for Durham College in Oshawa.',
    intake: 'Fall, Winter & Spring Intakes',
    reviewed: reviewedWave21a,
    rules: [
      ...from(durhamApply, [
        {
          id: 'durham-ontariocolleges-deadlines',
          kind: 'confirm',
          title: 'Apply via ontariocolleges.ca before oversubscribed transcript dates (1 Feb / 1 Oct)',
          detail: 'Domestic applicants apply via ontariocolleges.ca across over 140 programmes, ensuring official transcripts arrive by 1 February for oversubscribed fall or spring starts and 1 October for winter starts; applicants may confirm only one offer at a time.',
          action: 'Review ontariocolleges.ca steps and key dates on durhamcollege.ca/admissions/how-to-apply',
        },
      ]),
      ...from(durhamReq, [
        {
          id: 'durham-icas-wes-english',
          kind: 'prepare',
          title: 'Arrange ICAS or WES credential evaluation (if educated outside Canada/US) and English proof',
          detail: 'Applicants educated outside Canada or the United States must submit an ICAS course-by-course or WES comprehensive credential assessment report (allowing up to 5 weeks before Equal Consideration dates), certified English translations where needed, and meet Durham College’s English Language Proficiency Policy.',
          action: 'Confirm programme prerequisites and credential rules on durhamcollege.ca/admissions/admission-requirements',
        },
      ]),
    ],
  },

  // ── 8. Canada — Trent University Durham GTA (Oshawa, Ontario) ─────────────
  {
    id: 'trent-durham-gta-undergraduate-admissions',
    collegeSlug: 'trent-university-durham-gta',
    university: 'Trent University Durham GTA',
    name: 'Undergraduate Degree Programmes (Durham GTA Campus)',
    region: 'canada',
    officialUrl: trentApply,
    scope: 'OUAC and Trent Applicant portal application pathways for domestic and international undergraduate students entering Trent University Durham GTA in Oshawa.',
    intake: 'Fall 2026 / Winter 2027',
    reviewed: reviewedWave21a,
    rules: [
      ...from(trentApply, [
        {
          id: 'trent-ouac-or-direct-portal',
          kind: 'confirm',
          title: 'Apply through OUAC (Ontario applicants) or OUAC / Trent Applicant portal (international)',
          detail: 'Ontario applicants submit undergraduate applications through the Ontario Universities’ Application Centre (OUAC), while international applicants can apply either through OUAC or via the Trent Applicant portal, with virtual enrolment advisor meetings available.',
          action: 'Check the matching OUAC or Trent Applicant portal link on trentu.ca/futurestudents/apply',
        },
      ]),
      ...from(trentDurham, [
        {
          id: 'trent-durham-campus-programs',
          kind: 'prepare',
          title: 'Confirm Durham GTA campus programme delivery in Oshawa',
          detail: 'Trent University Durham GTA operates at 55 Thornton Road South in Oshawa, delivering undergraduate and graduate programmes across the sciences, social sciences, and humanities alongside student services tailored to the Durham Region and Greater Toronto Area.',
          action: 'Verify Durham GTA programme availability on trentu.ca/durham/about-trent/durham-gta',
        },
      ]),
    ],
  },

  // ── 9. USA — Jefferson State Community College (Birmingham, Alabama) ──────
  {
    id: 'jefferson-state-associate-and-transfer',
    collegeSlug: 'jefferson-state-community-college',
    university: 'Jefferson State Community College',
    name: 'Associate Degrees, Certificates & Transfer Pathways',
    region: 'usa',
    officialUrl: jsccAdm,
    scope: 'Open-access freshman, transfer, transient, and returning admissions and official transcript submission rules at Jefferson State Community College in Birmingham, Alabama.',
    intake: 'Fall, Spring & Summer Terms',
    reviewed: reviewedWave21a,
    rules: [
      ...from(jsccAdm, [
        {
          id: 'jscc-application-type',
          kind: 'confirm',
          title: 'Select your applicant category (first-time freshman, transfer, transient, or returning)',
          detail: 'Jefferson State publishes separate admission checklists for freshman, transfer, transient, and returning students alongside Alabama in-state residency eligibility and prior learning assessment options.',
          action: 'Start your online application and select applicant type on jeffersonstate.edu/admissions/',
        },
      ]),
      ...from(jsccReq, [
        {
          id: 'jscc-official-transcripts-channel',
          kind: 'prepare',
          title: 'Send official high school/GED and college transcripts via approved channels (no fax/email)',
          detail: 'Official high school transcripts showing a graduation date (mail, sealed in-person envelope, Parchment, or Scoir), official GED records (ged.com), and official college transcripts (Parchment/Clearinghouse) must be sent to Enrollment Services (2601 Carson Road, Birmingham, AL 35215); faxed or email-attached transcripts are not accepted.',
          action: 'Confirm required credentials and delivery channels on jeffersonstate.edu/admissions/admission-requirements/',
        },
      ]),
    ],
  },

  // ── 10. USA — Lawson State Community College (Birmingham, Alabama) ────────
  {
    id: 'lawson-state-general-and-f1-admissions',
    collegeSlug: 'lawson-state-community-college',
    university: 'Lawson State Community College',
    name: 'Associate Degrees & Career-Technical Programmes (Domestic & F-1/M-1)',
    region: 'usa',
    officialUrl: lsccApply,
    scope: 'Free general admissions application and F-1/M-1 international student admission requirements at Lawson State Community College in Birmingham, Alabama.',
    intake: 'Fall, Spring & Summer Terms',
    reviewed: reviewedWave21a,
    rules: [
      ...from(lsccApply, [
        {
          id: 'lscc-free-application-transcripts',
          kind: 'confirm',
          title: 'Submit the free online admissions application and send official high school/college transcripts',
          detail: 'Lawson State offers a free online admissions application (paper copies available on request), checklist tracking in the Lawson State Application Portal, and official high school/GED and prior college transcript submission to admissions@lawsonstate.edu (conditional admits must clear missing records by the end of their first semester).',
          action: 'Complete the free application and track items on lawsonstate.edu/how_to_apply/default.aspx',
        },
      ]),
      ...from(lsccIntl, [
        {
          id: 'lscc-f1-ielts-and-evaluation',
          kind: 'ielts',
          title: 'F-1/M-1 English proficiency (IELTS 5.5 or TOEFL iBT 61), NACES evaluation & Birmingham Campus rule',
          detail: 'F-1/M-1 international applicants require unconditional acceptance before I-20 issuance, including IELTS 5.5 or TOEFL iBT 61, a course-by-course credential evaluation (TEC, ECE, WES, or any NACES member), notarized financial support proof (no institutional aid for international students), immunization and repatriation insurance, and full-time 12+ credit study at the Birmingham Campus only.',
          action: 'Confirm all F-1/M-1 documents and deadlines on lawsonstate.edu/how_to_apply/international_students/default.aspx',
          ielts: { overall: 5.5 },
        },
      ]),
    ],
  },

  // ── 11. USA — Southern University and A&M College (Baton Rouge, LA) ───────
  {
    id: 'subr-undergraduate-and-international-admissions',
    collegeSlug: 'southern-university-and-am-college',
    university: 'Southern University and A&M College',
    name: 'First-Year & Transfer Undergraduate Admissions (Baton Rouge)',
    region: 'usa',
    officialUrl: subrUg,
    scope: 'SACSCOC-accredited undergraduate application deadlines, Admissions Office document submission, and College of Sciences GPA/transfer rules at Southern University and A&M College.',
    intake: 'Fall, Spring & Summer Terms',
    reviewed: reviewedWave21a,
    rules: [
      ...from(subrUg, [
        {
          id: 'subr-louisiana-core-gpa',
          kind: 'confirm',
          title: 'Meet resident/exemption certification deadlines (1 Jul Fall / 1 Oct Spring / 1 Apr Summer)',
          detail: 'SACSCOC-accredited Southern University and A&M College publishes resident and exemption certification deadlines of July 1 (Fall), October 1 (Spring), and April 1 (Summer); admission documents are mailed to the Office of Admissions (P O Box 9231, Baton Rouge, LA 70813), with links for freshmen, international students, and immunization forms.',
          action: 'Confirm admission requirements and international checklists on subr.edu/page/SUBR-undergraduate-admissions',
        },
      ]),
      ...from(subrAdm, [
        {
          id: 'subr-intl-english-and-eval',
          kind: 'prepare',
          title: 'Check College of Sciences 2.0 GPA progression and official transfer transcript review',
          detail: 'Regular admission to the College of Sciences requires completing University College requirements (or equivalent) with at least a 2.0 GPA — including 6 credit hours of English (ENGL 110–111), 6 hours of history, 6 hours of mathematics (MATH 130+), and 7 hours of biology, chemistry, or physics; transfers send official transcripts to the Registrar for Dean review.',
          action: 'Review College of Sciences admission and transfer rules on subr.edu/page/admissions',
        },
      ]),
    ],
  },

  // ── 12. USA — Southern University Law Center (Baton Rouge, Louisiana) ─────
  {
    id: 'sulc-juris-doctor-fall-admissions',
    collegeSlug: 'southern-university-law-center',
    university: 'Southern University Law Center',
    name: 'Juris Doctor (J.D.) — Fall-Only LSAC Admission',
    region: 'usa',
    officialUrl: sulcApply,
    scope: 'Fall-semester-only Juris Doctor (J.D.) admission through LSAC and CAS at Southern University Law Center in Baton Rouge, Louisiana.',
    intake: 'Fall Only (May 1 Deadline)',
    reviewed: reviewedWave21a,
    rules: [
      ...from(sulcApply, [
        {
          id: 'sulc-lsat-cas-application',
          kind: 'confirm',
          title: 'Take the LSAT, subscribe to CAS, and submit the LSAC application with USD 75 fee by May 1',
          detail: 'Juris Doctor applicants take the LSAT, subscribe to the LSAC Credential Assembly Service (CAS) for official transcripts and recommendation letters, and file the electronic LSAC application with a USD 75 non-refundable fee by May 1.',
          action: 'Review LSAC/CAS steps and final-transcript rules on sulc.edu/page/prospective-students-how-to-apply',
        },
      ]),
      ...from(sulcProc, [
        {
          id: 'sulc-seat-deposit-immunization',
          kind: 'prepare',
          title: 'Confirm fall-only entry, LSAT writing sample, USD 200 seat deposit & immunization proof',
          detail: 'Entering J.D. students are admitted only in the fall semester, and any application missing an LSAT writing sample is deemed incomplete; admitted students confirm enrolment with a USD 200 non-refundable seat deposit and immunization proof under Louisiana Revised Statute 17:170.',
          action: 'Confirm admission procedures and deposit rules on sulc.edu/page/admission-procedures',
        },
      ]),
    ],
  },

  // ── 13. East & Southeast Asia — Okayama University of Science (Okayama) ───
  {
    id: 'ous-okayama-international-undergraduate-ijlp',
    collegeSlug: 'okayama-university-of-science',
    university: 'Okayama University of Science',
    name: 'International Undergraduate & Intensive Japanese Language Program (IJLP)',
    region: 'east-southeast-asia',
    officialUrl: ousReq,
    scope: 'Non-Japanese applicant schooling, Student visa, Japanese proficiency (JLPT/EJU/IJLP tests), and document translation rules at Okayama University of Science.',
    intake: 'Published OUS Exam Calendar',
    reviewed: reviewedWave21a,
    rules: [
      ...from(ousReq, [
        {
          id: 'ous-12-year-curriculum-and-japanese',
          kind: 'confirm',
          title: 'Verify 12-year school curriculum, Student visa eligibility, and JLPT/EJU or IJLP test level',
          detail: 'Non-Japanese applicants must have completed (or expect to complete by 31 March before enrolment) a 12-year foreign school curriculum or MEXT-recognized equivalent, hold or obtain a Japanese Student visa, and meet Japanese proficiency criteria (IJLP accepts JLPT N5+, BJT 300+, J.TEST F+, NAT-TEST 5+, STBJ 350+, TOPJ Beginner A+, J-cert, JLCT 5+, PJC Bridge C+, or JPT 315+).',
          action: 'Confirm exact faculty Japanese score thresholds on ous.ac.jp/en/admission/admission-requirements/',
        },
      ]),
      ...from(ousApply, [
        {
          id: 'ous-designated-forms-translations',
          kind: 'prepare',
          title: 'Pay entrance exam fees via Flywire (non-residents) or Japanese bank transfer (residents)',
          detail: 'Non-residents of Japan pay OUS entrance exam fees through Flywire, while residents of Japan pay via bank transfer to Mitsubishi UFJ Bank (Okayama Branch) entering the applicant’s name and covering bank transfer fees; incomplete payments prevent completion of the enrolment process.',
          action: 'Review Flywire and domestic bank-transfer payment steps on ous.ac.jp/en/admission/how-to-apply/',
        },
      ]),
    ],
  },

  // ── 14. East & Southeast Asia — Shujitsu University (Okayama, Japan) ──────
  {
    id: 'shujitsu-university-international-degree-and-exchange',
    collegeSlug: 'shujitsu-university',
    university: 'Shujitsu University',
    name: 'International Undergraduate, Graduate & Partner Exchange Routes',
    region: 'east-southeast-asia',
    officialUrl: shujitsuIntl,
    scope: 'JLPT N2 international degree admission standard, Student status of residence, and partner-university exchange routes at Shujitsu University in Okayama.',
    intake: 'Published Entrance Exam Cycle',
    reviewed: reviewedWave21a,
    rules: [
      ...from(shujitsuIntl, [
        {
          id: 'shujitsu-jlpt-n2-and-contact',
          kind: 'confirm',
          title: 'Hold or obtain Student status of residence and achieve JLPT N2 (or equivalent)',
          detail: 'International degree applicants at Shujitsu University require a Student status of residence and Japanese proficiency at JLPT N2 or equivalent, confirming examination procedures with the Admissions Office (nyushi@shujitsu.ac.jp; 086-271-8118); partner-university students can also apply for one-semester or one-year exchanges.',
          action: 'Verify international entry and exchange details on shujitsu.ac.jp/english/international_affairs/',
        },
      ]),
      ...from(shujitsuGrad, [
        {
          id: 'shujitsu-graduate-schools-check',
          kind: 'prepare',
          title: 'Confirm graduate school division fit across Shujitsu’s three graduate schools',
          detail: 'Prospective graduate applicants match their target degree to Shujitsu University’s three divisions: the Graduate School of Humanities (Master’s Program in Humanities), the Graduate School of Education (Master’s Program in Education with pedagogy and clinical psychology tracks), and the Graduate School of Clinical Pharmacy (4-year Doctoral Program leading to Ph.D.).',
          action: 'Review graduate school divisions on shujitsu.ac.jp/english/faculty/graduateschool/',
        },
      ]),
    ],
  },

  // ── 15. India — Karnatak University, Dharwad (Karnataka) ──────────────────
  {
    id: 'kud-dharwad-pg-and-phd-admissions',
    collegeSlug: 'karnatak-university-dharwad',
    university: 'Karnatak University, Dharwad',
    name: 'Postgraduate (PG) & Full-Time Ph.D. Programmes (Dharwad)',
    region: 'india',
    officialUrl: kudAcad,
    scope: 'Annual PG admission notifications, online full-time Ph.D. circulars, and published university regulations at Karnatak University, Dharwad.',
    intake: '2026–2027 PG & Ph.D. Cycle',
    reviewed: reviewedWave21a,
    rules: [
      ...from(kudAcad, [
        {
          id: 'kud-academic-notifications',
          kind: 'confirm',
          title: 'Monitor KUD Academic notifications for annual PG and full-time Ph.D. admission circulars',
          detail: 'Karnatak University publishes official PG admission notifications, online full-time Ph.D. admission circulars (such as Science and Technology 2026–2027), and University Research Scholarship (URS) selection lists on its Academic portal.',
          action: 'Check active PG and Ph.D. admission circulars on kud.ac.in/academic.php',
        },
      ]),
      ...from(kudReg, [
        {
          id: 'kud-degree-regulations',
          kind: 'prepare',
          title: 'Verify NEP-2020/CBCS undergraduate, diploma, and Ph.D. ordinances under KUD Regulations',
          detail: 'Applicants review Karnatak University’s published NEP-2020 and CBCS undergraduate regulations, lateral-entry and Academic Bank of Credits guidelines, diploma/certificate rules, and Ph.D. programme regulations.',
          action: 'Review applicable programme regulations on kud.ac.in/regulations.php',
        },
      ]),
    ],
  },

  // ── 16. India — University of Agricultural Sciences, Dharwad (Karnataka) ──
  {
    id: 'uas-dharwad-agricultural-ug-btech-pg',
    collegeSlug: 'university-of-agricultural-sciences-dharwad',
    university: 'University of Agricultural Sciences, Dharwad',
    name: 'Undergraduate, B.Tech. (Food Technology), Postgraduate & Diploma Programmes',
    region: 'india',
    officialUrl: uasdReg,
    scope: 'Academic regulations for undergraduate, postgraduate, and diploma degrees plus the 4-year B.Tech. (Food Technology) curriculum at UAS Dharwad.',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave21a,
    rules: [
      ...from(uasdReg, [
        {
          id: 'uasd-academic-regulations',
          kind: 'confirm',
          title: 'Confirm degree eligibility and credit regulations under UAS Dharwad Academic Regulations',
          detail: 'Undergraduate, postgraduate, and diploma admissions and academic progression at the University of Agricultural Sciences, Dharwad are governed by its published academic regulations.',
          action: 'Review official UG, PG, and diploma regulations on uasd.edu/en/academic-regulation/',
        },
      ]),
      ...from(uasdBtech, [
        {
          id: 'uasd-btech-programme-requirements',
          kind: 'prepare',
          title: 'Review the 4-year (160-credit) B.Tech. (Food Technology) curriculum and training tracks',
          detail: 'UAS Dharwad’s B.Tech. (Food Technology) is a 4-year (8-semester), 160-credit-hour degree combining food processing, engineering, microbiology, nutrition, and business management with 20 credits of Hands-on Training and 20 credits of In-Plant Training and RAWE.',
          action: 'Check the B.Tech. (Food Technology) credit plan on uasd.edu/en/b-tech-degree-program/',
        },
      ]),
    ],
  },

  // ── 17. Australia & NZ Peer — Swinburne University of Technology ──────────
  {
    id: 'swinburne-international-coursework-admissions',
    collegeSlug: 'swinburne-university-of-technology',
    university: 'Swinburne University of Technology',
    name: 'Undergraduate & Postgraduate Coursework (International & Domestic)',
    region: 'australia-nz',
    officialUrl: swinIntl,
    scope: 'Direct online, approved-agent, and Australian Year 12 VTAC application channels plus general academic, English, and minimum age requirements at Swinburne (Melbourne).',
    intake: '2026 / 2027 Intakes',
    reviewed: reviewedWave21a,
    rules: [
      ...from(swinIntl, [
        {
          id: 'swinburne-intl-channel',
          kind: 'confirm',
          title: 'Apply directly online, via an approved agent, or through VTAC (Australian Year 12 international)',
          detail: 'International coursework applicants (including those on student, bridging, or business visas) apply directly online to Swinburne or via an approved international education agent; international students completing Year 12 in Australia must apply through VTAC, and PhD/research applicants use the separate research-degree process.',
          action: 'Choose the right international coursework or VTAC path on swinburne.edu.au/courses/applying/how-to-apply-international/',
        },
      ]),
      ...from(swinReq, [
        {
          id: 'swinburne-entry-and-age-17',
          kind: 'prepare',
          title: 'Meet course prerequisites, English requirements, and the minimum age of 17 at course start',
          detail: 'Swinburne assesses formal academic qualifications, course prerequisites, English language compliance, legal/administrative requirements, and place availability (minimum requirements do not guarantee selection); Higher Education entrants must be at least 17 years old when their course begins.',
          action: 'Check general entry rules and individual course criteria on swinburne.edu.au/courses/planning-your-future/admission-requirements/',
        },
      ]),
    ],
  },

  // ── 18. Middle East Peer — Manipal Academy of Higher Education, Dubai ─────
  {
    id: 'manipal-dubai-ug-and-pg-admissions',
    collegeSlug: 'manipal-academy-of-higher-education-dubai',
    university: 'Manipal Academy of Higher Education, Dubai',
    name: 'Undergraduate & Postgraduate Programmes (Dubai DIAC Campus)',
    region: 'middle-east',
    officialUrl: manipalAdm,
    scope: 'Online application, UAE Ministry of Education equivalency, attestation rules, and competency-test/bridge pathway for Manipal Academy of Higher Education (MAHE) Dubai.',
    intake: 'September / February Intakes',
    reviewed: reviewedWave21a,
    rules: [
      ...from(manipalAdm, [
        {
          id: 'manipal-dubai-eligibility-and-bridge',
          kind: 'confirm',
          title: 'Meet Grade 12 / UG eligibility (or Manipal Enablers Test / 6-week Bridge Program at 60%)',
          detail: 'Undergraduate entry requires Grade 12 pass or equivalent under MoHESR guidelines (applicants with pending final results may begin enrolment); applicants not meeting minimum eligibility must pass the Manipal Enablers Competency Test and/or a 6-week Bridge Program with at least 60% (applicable fee applies).',
          action: 'Verify programme eligibility and MoHESR rules on manipaldubai.com/admissions',
        },
      ]),
      ...from(manipalApply, [
        {
          id: 'manipal-dubai-equivalency-attestation',
          kind: 'prepare',
          title: 'Prepare original transfer/conduct certificates, UAE MoE equivalency, or attested PG degrees',
          detail: 'Applicants connect with an admissions counsellor, upload documents, pay the registration fee online, and submit required credentials: UG entrants need Grade 10/12 marksheets, original transfer and school conduct certificates, passport/visa copies, and UAE Ministry of Education equivalency (one-semester conditional admission available if delayed); PG degrees earned abroad require Ministry of Higher Education, Ministry of Foreign Affairs, and UAE embassy certification.',
          action: 'Review full UG and PG document attestation checklists on manipaldubai.com/how-to-apply',
        },
      ]),
    ],
  },

  // ── 19. Russia & CIS Peer — Sechenov University (Moscow) ──────────────────
  {
    id: 'sechenov-university-international-medical-specialist',
    collegeSlug: 'sechenov-university',
    university: 'Sechenov University (First Moscow State Medical University)',
    name: 'English- & Russian-Taught Specialist Degrees (Medicine, Dentistry, Pharmacy)',
    region: 'russia',
    officialUrl: sechenovAdm,
    scope: '2026/2027 international admissions to Sechenov University’s 6-year General Medicine, 5-year Dentistry, and 5-year Pharmacy Specialist programmes (and Master’s/Residency/PhD tracks).',
    intake: '2026/2027 (Opens June)',
    reviewed: reviewedWave21a,
    rules: [
      ...from(sechenovAdm, [
        {
          id: 'sechenov-ruid-portal-window',
          kind: 'confirm',
          title: 'Submit documents from June via ruID/Gosuslugi, applicant personal account, post, or in person',
          detail: 'Document submission opens in June for Specialist, Master’s, PhD, and Preparatory Department (June–August) programmes and in July for Residency; international applicants submit via the ruID app (except Residency) and Gosuslugi portal, the university personal account, post, or in person, and contract students sign and pay after passing entrance exams.',
          action: 'Check active 2026/2027 submission windows and ruID steps on sechenov.ru/eng/education-study/admission/',
        },
        {
          id: 'sechenov-internal-ct-thresholds',
          kind: 'prepare',
          title: 'Pass Sechenov internal computer tests (55/100 Medicine & Dentistry; 45/100 Pharmacy)',
          detail: 'Sechenov conducts internal computer tests (100-point scale): General Medicine and Dentistry require at least 55 in Chemistry and 55 in Russian language, while Pharmacy requires at least 45 in Chemistry and 45 in Russian language (Chemistry is held in English for English-taught Specialist tracks; Master’s tracks require 40, and Residency/PhD tracks require 70).',
          action: 'Review internal entrance exam subjects and passing scores on sechenov.ru/eng/education-study/admission/',
        },
      ]),
    ],
  },
];
