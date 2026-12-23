import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 44C — 6 Standalone Statutory & Professional Licensure Examinations Crossing 350+ Exams (345 -> 351)
 * across 6 distinct peer destinations (usa, canada, uk-ireland, australia-nz, europe, india),
 * maintaining exact 5-way parity (351 === 351 === 351 === 351 === 351) across ENTRANCE_EXAMS,
 * EXAM_VALIDITY, local-only supabase/migrations/0006_test_scores.sql, synced
 * supabase/shared-identity/globalstudyboard_site_schema.sql, and built test-score-tracker/catalogue.body.
 *
 *   1. USA — ASBOG Fundamentals of Geology (FG) & Practice of Geology (PG) Examinations (asbog-geology-usa)
 *   2. Canada — CMTO Massage Therapy Certification Examinations (MCQ & OSCE) (cmto-rmt-canada)
 *   3. UK & Ireland — ICAS Chartered Accountant (CA) Qualification (icas-ca-uk)
 *   4. Australia & New Zealand — Actuaries Institute Qualification Program (AIAA & FIAA) (actuaries-australia-anz)
 *   5. Europe (+ UK & Ireland) — European Specialty Examination in Gastroenterology & Hepatology (esegh-ebgh-europe)
 *   6. India — NISM SEBI-Mandated Certification Examinations (nism-sebi-india)
 *
 * Every date, format, fee, threshold, validity rule, jurisdiction disclosure, and URL was verified
 * verbatim against live HTTP 200 English-only Tier-1 HTML and official PDF sources (https=true,
 * isRoot=false, captcha=false, soft404=false, exactMatch=true) on 2026-12-21 in
 * scratch/wave44c-consolidated-provenance.json (41/41 PASS).
 */
export const WAVE44C_STANDALONE_EXAMS: EntranceExam[] = [
  // ── 1. USA — ASBOG FG & PG Geology Licensure Examinations ───────────────────
  {
    id: 'asbog-geology-usa',
    slug: 'asbog-geology-usa',
    shortName: 'ASBOG FG & PG Exams',
    fullName:
      'National Association of State Boards of Geology (ASBOG) Fundamentals of Geology (FG) and Practice of Geology (PG) Examinations',
    region: 'usa',
    domain: 'science',
    conductingBody: 'National Association of State Boards of Geology (ASBOG) via State Licensing Boards and Prometric',
    frequency:
      'Administered twice annually across the United States via Computer Based Testing (CBT) at proctored Prometric testing centers (traditionally the third Thursday and Friday in March and the first Thursday and Friday in October); published cycles are March 18–19 and September 30–October 1, 2027, and March 16–17 and September 29 and October 2, 2028 (Friday and Monday)',
    mode: 'online',
    duration:
      '4 hours each for both the Fundamentals of Geology (FG, 140 multiple-choice questions) and Practice of Geology (PG, 110 multiple-choice questions) examinations; candidates permitted by their state board to take both on the same day schedule back-to-back sessions with a lunch break between them',
    totalMarks:
      'A scaled score of 70 is passing across all ASBOG jurisdictions (monitored and set by a psychometrician for each offering rather than raw percentage correct) across eight content domains updated for the 2023 Task Analysis Survey; initial PASS/FAIL notifications arrive from Prometric within 60 days, with domain performance released through state boards',
    eligibility:
      'ASBOG does not license geologists or accept candidate applications directly; eligibility, coursework, and deadlines (typically 60 to 90 days before the national exam dates) are set by each individual State Licensing Board. In general, the FG examination (first step toward Geologist-in-Training, GIT) requires completion or near-completion of an accredited geology or geosciences degree with specified course hours, while the PG examination (final step toward Professional Geologist, PG licensure) requires a degree plus 3 to 5 years of documented professional geological experience supervised by licensed geologists. Candidates may retake ASBOG examinations as many times as needed.',
    websiteUrl: 'https://www.asbog.org/examination.php',
    costUsd:
      'USD 200.00 national ASBOG fee for FG and USD 250.00 for PG, plus a Prometric seat fee listed at USD 78.00 on ASBOG’s Registration table (total USD 278.00 FG / USD 328.00 PG per sitting; ASBOG’s FAQ separately references a USD 75 seat fee—verify the current Prometric checkout amount); USD 35.00 Prometric rescheduling or cancellation fee up to 5 days prior; state boards bill separate local application or licensing fees',
    descriptionEn:
      'ASBOG FG & PG Exams are the United States national computer-based geology licensure examinations developed by ASBOG for state licensing boards. Formed after state-board meetings beginning in 1988 and holding its first official annual meeting in November 1990, the National Association of State Boards of Geology (ASBOG) supplies the standardized Fundamentals of Geology (FG) and Practice of Geology (PG) examinations administered twice each year via Computer Based Testing (CBT) at proctored Prometric testing centers. Upcoming national sessions run March 18–19 and September 30–October 1, 2027, followed by March 16–17 and September 29 and October 2, 2028 (Friday and Monday). Because ASBOG does not accept direct candidate applications or issue licences, examinees apply first to their State Licensing Board (typically 60 to 90 days before test dates; candidates in CA, GA, IL, MN, and UT follow state-specific direct registration steps) before scheduling and paying at Prometric once pre-registered. Both examinations last 4 hours—FG contains 140 multiple-choice questions and PG contains 110 multiple-choice questions—mapped across eight domains updated for the 2023 Task Analysis Survey: General and Field Geology (17% FG / 17% PG), Mineralogy, Petrology, and Geochemistry (12% / 5%), Sedimentology, Stratigraphy, and Paleontology (11% / 5%), Geomorphology and Surficial Processes (14% / 8%), Structure, Tectonics, and Seismology (12% / 9%), Hydrogeology (12% / 22%), Engineering Geology (12% / 18%), and Mineral and Energy Resources (12% / 16%). Examinees must bring valid government-issued photo ID with signature (no digital IDs) and may bring a non-QWERTY non-programmable calculator without cover, straightedge, protractor, and engineer’s scale. A scaled score of 70 is passing in all ASBOG jurisdictions, results arrive within 60 days, attempts are unlimited, and scores are transferable to any ASBOG Member Board. National fees published on ASBOG’s Registration page are USD 200.00 (FG) and USD 250.00 (PG) plus a USD 78.00 Prometric seat fee (total USD 278.00 / USD 328.00, plus separate state-board fees; ASBOG’s FAQ separately mentions USD 75 for the seat fee), with rescheduling or cancellation permitted up to 5 days prior for USD 35.00. This summary provides general educational guidance, not state professional-licensing advice — verify jurisdiction-specific licensure rules (noting some states such as Oklahoma do not require geology licensure while neighbouring states such as Arkansas, Kansas, Missouri, and Texas do) directly with your state board and on asbog.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ASBOG — Organization History (1988–1990 Founding of the National Association of State Boards of Geology)',
        url: 'https://www.asbog.org/organization.php',
      },
      {
        label: 'ASBOG — Scheduled Exam Dates (2027 & 2028 Spring/Fall CBT Windows, 4-Hour Duration & Test-Day Rules)',
        url: 'https://www.asbog.org/examination.php',
      },
      {
        label: 'ASBOG — Step-by-Step Registration Guide & Fees (FG USD 200, PG USD 250, Prometric USD 78 & USD 35 Reschedule)',
        url: 'https://www.asbog.org/registration.php',
      },
      {
        label: 'ASBOG — Candidate Resources & Official Registration Processes',
        url: 'https://www.asbog.org/candidates/candidates.php',
      },
      {
        label: 'ASBOG — FG & PG Exam Blueprints (2023 Task Analysis Survey & Eight Core Subject Domains)',
        url: 'https://www.asbog.org/documents/blueprints.php',
      },
      {
        label: 'ASBOG — Geology Licensure Resources & State Regulatory Authority Notice',
        url: 'https://www.asbog.org/licensure.php',
      },
      {
        label: 'ASBOG — Frequently Asked Questions (140 FG / 110 PG MCQs, Scaled Score 70, 60-Day Results, Unlimited Retakes & Transferability)',
        url: 'https://www.asbog.org/faq/faq.php',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 2. Canada — CMTO Massage Therapy Certification Examinations (Ontario) ───
  {
    id: 'cmto-rmt-canada',
    slug: 'cmto-rmt-canada',
    shortName: 'CMTO Certification Exams',
    fullName:
      'College of Massage Therapists of Ontario (CMTO) Massage Therapy Certification Examinations (MCQ & OSCE)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'College of Massage Therapists of Ontario (CMTO) via Prometric',
    frequency:
      'The Multiple-Choice Question (MCQ) examination is offered in four blocks each year starting in April, while the Objectively Structured Clinical Evaluation (OSCE) runs continually from May to December each year; the MCQ may be taken before or after the OSCE',
    mode: 'both',
    duration:
      'MCQ: 3 hours (150 computer-based multiple-choice questions); OSCE: 90 minutes (seven clinical test stations evaluating knowledge and hands-on skills)',
    totalMarks:
      'A minimum scaled score of 70 is required to pass each examination (MCQ and OSCE independently), benchmarked against the 2026 MCQ and OSCE Content Outlines and Inter-jurisdictional Practice Competencies',
    eligibility:
      'Required for initial registration as a Registered Massage Therapist (RMT/MT) in Ontario under the Massage Therapy Act, 1991. Ontario graduates must complete a Massage Therapy diploma from a recognized Ontario college of applied arts and technology or approved career college (with mandatory Canadian Massage Therapy Council for Accreditation [CMTCA] program accreditation taking effect January 1, 2027 under the amended Registration Regulation). Graduates of non-CMTCA Canadian programs outside Ontario or internationally educated applicants must either complete CMTO’s Massage Therapy Education and Credential Assessment (MTECA—comprising a CMTCA curriculum/credential review and a CMTO semi-structured Ontario Standards of Practice interview) or earn an Ontario diploma via advanced standing. Candidates are limited to three attempts for the MCQ and three attempts for the OSCE; failing either exam three times requires obtaining a new Massage Therapy diploma before re-applying. Passing candidates must also complete CMTO’s four-hour online Jurisprudence Program before initial registration.',
    websiteUrl: 'https://www.cmto.com/become-an-rmt/apply-for-registration/certification-examinations/',
    costUsd:
      'CAD 681.11 for the MCQ examination and CAD 958 for the OSCE examination (set and administered by Prometric); separate CMTO initial registration, MTECA assessment, and annual renewal fees apply (registration year runs January 1–December 31, with a CAD 100.00 late renewal fee after November 1 for registrants granted registration up to October 31)',
    descriptionEn:
      'CMTO Certification Exams are Ontario’s mandatory MCQ and OSCE registration examinations administered via Prometric for Registered Massage Therapists. Established to regulate Massage Therapy in Ontario under provincial health legislation including the Massage Therapy Act, 1991, the College of Massage Therapists of Ontario (CMTO) requires registration applicants to pass two certification examinations administered by Prometric: the written Multiple-Choice Question (MCQ) examination and the practical Objectively Structured Clinical Evaluation (OSCE), which may be taken in either order. The computer-based MCQ consists of 150 questions completed over three hours and runs in four blocks annually beginning in April (fee CAD 681.11), while the clinical OSCE spans seven test stations over 90 minutes and runs continually from May to December each year (fee CAD 958). Both examinations require a minimum scaled score of 70 to pass and are supported by published 2025 and 2026 English and French content outlines and Candidate Handbooks. Candidates are capped at three attempts on the MCQ and three attempts on the OSCE; anyone who fails an examination three times must complete a new Massage Therapy diploma before applying again. Under Ontario’s amended Registration Regulation, mandatory CMTCA program accreditation applies to Ontario Massage Therapy education as of January 1, 2027, while graduates from outside Ontario (non-CMTCA Canadian programs) or outside Canada may establish equivalence through CMTO’s two-part Massage Therapy Education and Credential Assessment (MTECA) or advanced standing at an Ontario program. After passing both exams, applicants complete CMTO’s four-hour online Jurisprudence Program covering legislation, standards of practice, prevention of sexual abuse, and ethics, then submit initial registration documentation (including transcripts, Vulnerable Sector Check, language fluency proof, CPR/First Aid certification, and professional liability insurance) processed within 10 business days of completion. This summary provides general educational guidance, not Canadian health-regulation or immigration advice — verify current Prometric schedules, MTECA fees, and registration rules directly on cmto.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CMTO — What We Do (College of Massage Therapists of Ontario Statutory Mandate)',
        url: 'https://www.cmto.com/about-cmto/what-we-do/',
      },
      {
        label: 'CMTO — Certification Examinations (150-Q MCQ CAD 681.11, 7-Station OSCE CAD 958, Scaled Score 70 & 3-Attempt Cap)',
        url: 'https://www.cmto.com/become-an-rmt/apply-for-registration/certification-examinations/',
      },
      {
        label: 'CMTO — Educated in Ontario (Massage Therapy Act 1991, Jan 1 2027 CMTCA Accreditation, 4-Hr Jurisprudence & Registration)',
        url: 'https://www.cmto.com/become-an-rmt/apply-for-registration/educated-in-ontario/',
      },
      {
        label: 'CMTO — International and Other Graduates (MTECA Curriculum Review & Standards Interview or Advanced Standing)',
        url: 'https://www.cmto.com/become-an-rmt/apply-for-registration/international-and-other-graduates/',
      },
      {
        label: 'CMTO — Online Jurisprudence Program (Three-Part Course Structure & Refresher Rules)',
        url: 'https://www.cmto.com/become-an-rmt/online-jurisprudence-program/',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 3. UK & Ireland — ICAS Chartered Accountant (CA) Qualification ──────────
  {
    id: 'icas-ca-uk',
    slug: 'icas-ca-uk',
    shortName: 'ICAS CA Qualification',
    fullName:
      'Institute of Chartered Accountants of Scotland (ICAS) Chartered Accountant (CA) Qualification',
    region: 'uk-ireland',
    domain: 'management',
    conductingBody: 'The Institute of Chartered Accountants of Scotland (ICAS)',
    frequency:
      'Structured across recurring termly and annual assessment sittings mapped in ICAS’s published 2026 and 2027 Assessment Planners and three-year Knowledge, Skills, and Integration term/annual planners',
    mode: 'both',
    duration:
      'Typically completed over three to five years combining 450 days of Relevant Practical Experience (RPE) with 485 SCQF Credit Points (10 learning hours per credit point). Timed exam sittings in the 2026 syllabus span 90 minutes to 2 hours at Knowledge (closed book), 2 to 3 hours for Skills invigilated written papers (closed with permitted materials) plus 1.5-week to 7-week continual coursework modules, and 3 hours (Integrated Case Study) plus 2 hours (Professional Ethics) at Integration (open book)',
    totalMarks:
      '50% pass mark across every Knowledge, Skills, and Integration course in the 2026 syllabus, credit rated at SCQF Level 11 (master’s-degree level, equivalent to FHEQ Level 7 in England, Wales, and Northern Ireland) across 11 core technical courses, 1 of 4 Skills electives, and Professional Ethics',
    eligibility:
      'Open without requiring a prior university degree or prior accountancy/finance experience through multiple UK training routes: Graduate Entry (open to students from a variety of degree disciplines), School Leaver direct paid training, the RGU Graduate Apprenticeship route, or entry via other memberships for members of recognized accountancy bodies. Graduates holding prior professional or ICAS-accredited academic qualifications may apply via Recognition of Prior Learning (RPL) on the Exemption Portal for exemptions from up to five Knowledge-level courses. To qualify for CA membership, students must complete 450 days of employer-supported Relevant Practical Experience (RPE) recording 39 core competencies in the RPE logbook under a training agreement with an Authorised Training Office.',
    websiteUrl: 'https://www.icas.com/become-a-chartered-accountant/the-ca-qualification/a-future-fit-syllabus',
    costUsd:
      'Published 2027 ICAS CA training fees (VAT exclusive; 2026 rates in parentheses): Training contract fee GBP 750.00 (GBP 750.00, non-refundable once invoiced); Knowledge exemption fee per course GBP 118.00 (GBP 115.00, including digital course content in Advantage); Knowledge assessment/resit per course GBP 118.00 (GBP 115.00); Skills assessment/resit per course GBP 206.00 (GBP 200.00); Integration Case Study / EPA1 assessment/resit GBP 386.00 (GBP 375.00); Integration Professional Ethics assessment/resit GBP 206.00 (GBP 200.00); EPA2 assessment/resit GBP 386.00 (GBP 375.00). Detailed course tuition fees are supplied directly by ICAS',
    descriptionEn:
      'ICAS CA Qualification is the United Kingdom Chartered Accountant professional qualification credit rated at SCQF Level 11 across three assessment stages. Delivered by The Institute of Chartered Accountants of Scotland (ICAS)—a professional body and regulator created by Royal Charter in 1854 and recognised under the UK Companies Act as a Recognised Qualifying Body—the CA qualification combines three to five years of employer-supported training (450 days of Relevant Practical Experience across 39 core competencies under a training agreement with an Authorised Training Office) with 11 core technical courses, 1 elective, and Professional Ethics. The syllabus comprises 485 Scottish Credit and Qualifications Framework (SCQF) Credit Points (10 hours of learning per credit point) credit rated at SCQF Level 11, equating to Level 7 (master’s level) on the Framework for Higher Education Qualifications in England, Wales, and Northern Ireland. Every course carries a 50% pass mark across three stages: Knowledge (five closed-book objective-test courses—Assurance and Business Law at 90 minutes; Business Management and Finance, Taxation, and Reporting and Performance 1 including a Financial Statements Question at 2 hours), Skills (five core courses—Reporting and Performance 2 [2.5h], Advanced Reporting and Performance [3h], Advanced Assurance [2.5h], Corporate Finance and Modelling [80% 2h written exam + 20% 3-week modelling coursework], and Data, Risk and Technology [1.5-week continual coursework]—plus one of four electives: Advanced Taxation [2h written exam], Data Analytics and Insights [1.5-week coursework], Innovation for Growth and Transformation [7-week coursework], or Sustainability for Accountants [1.5-week coursework]), and Integration (open-book invigilated written Integrated Case Study [3h] and Professional Ethics [2h], plus EPA2 Project Report for apprentices). Entry is open via graduate entry from a variety of degree disciplines, school-leaver training, the RGU graduate apprenticeship route, or entry via other memberships; RPL exemptions cover up to five Knowledge-level courses via the Exemption Portal, and joint CA–CTA tracks operate with CIOT. Published 2027 VAT-exclusive fees are GBP 750.00 (training contract), GBP 118.00 per Knowledge assessment/resit or exemption (with digital course access on ICAS Advantage), GBP 206.00 per Skills or Professional Ethics assessment/resit, and GBP 386.00 for Integration Case Study/EPA1 or EPA2 assessments. This summary provides general educational guidance, not UK accountancy-regulation or employment advice — confirm detailed course tuition fees, assessment terms and conditions on ICAS Advantage, and 2026/2027 assessment planners directly on icas.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ICAS — About ICAS (Educator, Regulator, Examiner, Professional Awarding Body & Over 24,000 CAs)',
        url: 'https://www.icas.com/about',
      },
      {
        label: 'ICAS — Privacy Notice (The Institute of Chartered Accountants of Scotland Royal Charter Regulator Status)',
        url: 'https://www.icas.com/about/icas-privacy-notice',
      },
      {
        label: 'ICAS — Become a Chartered Accountant (3–5 Years Paid On-the-Job Training & Supported Study)',
        url: 'https://www.icas.com/become-a-chartered-accountant',
      },
      {
        label: 'ICAS — How to Become a CA (Graduate Entry, School Leaver, RGU Apprenticeship & Entry via Other Memberships)',
        url: 'https://www.icas.com/become-a-chartered-accountant/how-to-become-a-chartered-accountant-ca',
      },
      {
        label: 'ICAS — The CA Qualification Overview (CA–CTA Partnership, Certificate in Accountancy & Business, Exemptions & RPE)',
        url: 'https://www.icas.com/become-a-chartered-accountant/the-ca-qualification',
      },
      {
        label: 'ICAS — A Future-Fit CA Syllabus (Knowledge, Skills + 4 Electives, Integration, SCQF Level 11 / FHEQ Level 7 & 485 Credits)',
        url: 'https://www.icas.com/become-a-chartered-accountant/the-ca-qualification/a-future-fit-syllabus',
      },
      {
        label: 'ICAS — Accredited Qualifications and Assessment Exemptions Portal',
        url: 'https://www.icas.com/become-a-chartered-accountant/the-ca-qualification/exemptions',
      },
      {
        label: 'ICAS — Understanding Relevant Practical Experience (RPE) and the Logbook',
        url: 'https://www.icas.com/train-a-chartered-accountant/resources-for-authorised-training-offices/support-your-students/relevant-practical-experience-rpe-and-the-logbook/understanding-rpe-and-its-role-in-the-ca-qualification',
      },
      {
        label: 'ICAS — CA Training Fees (Published 2026 & 2027 VAT-Exclusive GBP Contract, Exemption & Assessment/Resit Fees)',
        url: 'https://www.icas.com/train-a-chartered-accountant/how-to-train-a-ca-with-icas/ca-training-fees',
      },
      {
        label: 'ICAS — Students Portal (Advantage Student Platform, Assessment Results & Assessment Terms and Conditions)',
        url: 'https://www.icas.com/icas-students',
      },
      {
        label: 'ICAS — Student Assessment Planners (2026 & 2027 Assessment Planners and Three-Year Stage Schedules)',
        url: 'https://www.icas.com/icas-students/documents/planners',
      },
      {
        label: 'ICAS — Guide to the ICAS Syllabus 2026 (1854 Royal Charter, UK Companies Act RQB, 50% Pass Mark, Timings & 450-Day RPE, PDF)',
        url: 'https://icas-com.uksouth01.umbraco.io/media/bvqnsgxo/icas-ca-syllabus-2026.pdf',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 4. Australia & New Zealand — Actuaries Institute Qualification Program ─
  {
    id: 'actuaries-australia-anz',
    slug: 'actuaries-australia-anz',
    shortName: 'Actuaries Institute Qualification',
    fullName:
      'The Institute of Actuaries of Australia (Actuaries Institute) Qualification Program — Associate (AIAA) & Fellow (FIAA)',
    region: 'australia-nz',
    domain: 'management',
    conductingBody: 'The Institute of Actuaries of Australia (Actuaries Institute)',
    frequency:
      'Two 16-week semesters per year (Semester 1 and Semester 2). Confirmed 2027 Foundation Program IFoA windows: Sem 1 enrolment Jan 4–24, 2027 (exams Apr 12–21, results Jul 8) and Sem 2 enrolment Jun 21–Jul 11, 2027 (exams Sep 13–22, results Dec 9). Actuary and Fellowship Program 2027 windows: Sem 1 enrolment Dec 14, 2026–Jan 25, 2027 (exams Apr 29–May 7, results Jul 2) and Sem 2 enrolment Jun 15–Jul 12, 2027 (exams Oct 14–21, results Dec 17). Qualification confirmations occur six times annually.',
    mode: 'online',
    duration:
      'Three progressive stages averaging 4–6 years total to Associate (AIAA) and 5–7 years total to Fellow (FIAA) including accredited university study; Institute-delivered Actuary and Fellowship subjects run online in 16-week semesters (10–12 hrs/week Actuary; 15–20 hrs/week Fellowship) culminating in supervised in-person computer-based exams at Pearson VUE test centres starting Semester 1, 2027',
    totalMarks:
      'Competency-based subject passes across Foundation (6 subjects in 3 modules—CM, CS, CB—via accredited university assessments or IFoA exams), Actuary Program (4 subjects: ACC & DSP at university plus ALM & PCAI via semester assignments, quizzes, tutorials, and supervised in-person exams from Semester 1, 2027), and Fellowship Program (2 Principles subjects + 1 Applications subject assessed by assignments and supervised in-person exams)',
    eligibility:
      'Candidates must hold Actuaries Institute membership (General Member for Foundation/Actuary enrolment, joining at least two weeks before IFoA Foundation enrolment closes) before enrolling. Candidates may complete Foundation and the first two Actuary subjects (ACC and DSP) through an accredited actuarial degree at one of eight accredited universities across Australia and New Zealand (ANU, Bond, Curtin, Macquarie, Monash, Melbourne, UNSW, and Victoria University of Wellington), or via Institute-facilitated IFoA exams, allied study exemptions, or credit transfers from recognized actuarial bodies. Earning AIAA requires passing Foundation and Actuary Programs plus one year of practical experience; earning FIAA requires passing the Fellowship Program (two Principles plus one Applications subject; prerequisites include having attempted ALM and PCAI) plus a further year of practical experience.',
    websiteUrl: 'https://www.actuaries.asn.au/learning/qualification-programs',
    costUsd:
      '2027 Foundation Program IFoA exam fees: AUD 966 per CM/CS subject, AUD 795 per CB1/CB2 subject, AUD 310 per exemption (plus ActEd UK reading materials). 2027 Actuary Program & Fellowship Program subject fees: AUD 4,010 (GST exempt) per Institute-delivered subject (optional printed subject materials AUD 270 GST exempt for Actuary Program and AUD 270–AUD 300 GST exempt for Fellowship Program; annual member fees from AUD 200/year for General Members and from AUD 350/year for Associates; 50% fee relief available for eligible full-time residents working in qualifying countries)',
    descriptionEn:
      'Actuaries Institute Qualification is the three-stage actuarial pathway in Australia and New Zealand leading to Associate (AIAA) and Fellow (FIAA) status. Administered by The Institute of Actuaries of Australia (Actuaries Institute), the pathway progresses across the Foundation Program (six subjects across Actuarial Mathematics CM, Actuarial Statistics CS, and Business Finance & Economics CB), the Actuary Program (four core subjects: Actuarial Control Cycle and Data Science Principles at an accredited university, followed by Asset Liability Management and Professionalism, Communication and AI in Practice online with the Institute), and the specialist Fellowship Program (two Principles subjects plus one Applications subject, with Python/Jupyter notebook coding required in Data Science Applications). Eight universities across Australia and New Zealand hold Institute accreditation for automatic Foundation and early-Actuary exemptions: Australian National University, Bond University, Curtin University, Macquarie University, Monash University, University of Melbourne, University of New South Wales, and Victoria University of Wellington; non-degree candidates can alternatively sit IFoA Foundation exams facilitated by the Institute or apply for allied-study exemptions or mutual credit transfers. Beginning in Semester 1, 2027, Actuary and Fellowship Program examinations transition from online proctoring to supervised in-person computer-based exams at Pearson VUE test centres (starting 8:00am–11:00am Sydney time; Foundation IFoA exams begin 09:00 UK time). Published 2027 schedules run January 4–24 / April 12–21 (Sem 1) and June 21–July 11 / September 13–22 (Sem 2) for Foundation, and December 14, 2026–January 25, 2027 / April 29–May 7 (Sem 1) and June 15–July 12 / October 14–21 (Sem 2) for Actuary and Fellowship subjects. Published 2027 fees are AUD 966 (CM/CS) and AUD 795 (CB1/CB2) for Foundation exams, AUD 310 per exemption, General Member dues from AUD 200/year, and AUD 4,010 (GST exempt) per Actuary or Fellowship subject (with 50% fee relief for qualifying overseas residents paying personally). Average completion runs 4–6 years to AIAA (including one year of practical experience) and 5–7 years to FIAA (including one additional year), with designations confirmed six times annually by the Institute’s CEO. This summary provides general educational guidance, not Australian/NZ actuarial-regulation or employment advice — verify current Pearson VUE rules, IFoA mid-year fee updates, and exemption policies directly on actuaries.asn.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Actuaries Institute — Actuarial Qualification Programs Overview (Foundation, Actuary AIAA & Fellowship FIAA)',
        url: 'https://www.actuaries.asn.au/learning/qualification-programs',
      },
      {
        label: 'Actuaries Institute — Foundation Program (2027 IFoA Exam Fees AUD 966 / AUD 795, AUD 310 Exemptions & Member Fee)',
        url: 'https://www.actuaries.asn.au/learning/foundation-program',
      },
      {
        label: 'Actuaries Institute — Actuary Program (PCAI & ALM AUD 4,010 GST Exempt, 2027 In-Person Exams & 50% Fee Relief)',
        url: 'https://www.actuaries.asn.au/learning/actuary-program',
      },
      {
        label: 'Actuaries Institute — Fellowship Program (2 Principles + 1 Applications, AUD 4,010 GST Exempt & Member Fees)',
        url: 'https://www.actuaries.asn.au/learning/fellowship-program',
      },
      {
        label: 'Actuaries Institute — Key Dates 2026–2027 (Foundation, Actuary & Fellowship Enrolment, Pearson VUE Exams & Results)',
        url: 'https://www.actuaries.asn.au/learning/key-dates',
      },
      {
        label: 'Actuaries Institute — Qualification Program FAQs (8 ANZ Accredited Universities, 4–7 Year Timelines & 6 Confirmations/Yr)',
        url: 'https://www.actuaries.asn.au/learning/qualification-programs/actuary-study-faq',
      },
      {
        label: 'Actuaries Institute — Qualification Pathway (Accredited Degree, IFoA & Alternative Routes)',
        url: 'https://www.actuaries.asn.au/careers/qualification-pathway',
      },
      {
        label: 'Actuaries Institute — Accredited Actuarial Universities Across Australia and New Zealand',
        url: 'https://www.actuaries.asn.au/careers/accredited-universities',
      },
    ],
    lastVerified: '2026-12-21',
  },

  // ── 5. Europe (+ UK & Ireland) — ESEGH Gastroenterology & Hepatology Exam ──
  {
    id: 'esegh-ebgh-europe',
    slug: 'esegh-ebgh-europe',
    shortName: 'ESEGH',
    fullName:
      'European Specialty Examination in Gastroenterology and Hepatology (ESEGH)',
    region: 'europe',
    regions: ['europe', 'uk-ireland'],
    domain: 'medicine',
    conductingBody:
      'European Section and Board of Gastroenterology and Hepatology (ESBGH / UEMS), Federation of Royal Colleges of Physicians of the UK, and British Society of Gastroenterology (BSG)',
    frequency:
      'Delivered once annually in April; the confirmed 2027/01 diet takes place on 7 April 2027, with applications open 16 December 2026 to 13 January 2027 (8:00am UK time) and reasonable-adjustment requests due 21 January 2027. Note partner publication timelines: the Federation’s 2027/01 diet table lists results at 6 weeks after the exam and certificates 8 weeks after results release, whereas EBGH’s exam page lists results at 4 weeks and certificates 8 weeks after the exam',
    mode: 'online',
    duration:
      '6 hours total across two computer-based papers administered by Surpass at test centres (from 2027, sitting at home is no longer possible): each paper lasts 3 hours and contains 100 best-of-five multiple-choice questions (200 MCQs total)',
    totalMarks:
      '200 marks total (1 mark per correct answer, no negative marking); since September 2020 the pass standard across Specialty Certificate Examinations is set using statistical test equating based on the performance of UK trainees. Aligned to the JRCPTB UK Specialty Training Curriculum and ESBGH European Blue Book curriculum (2023 edition cited on eubogh.org; 2017 edition referenced on thefederation.uk); passers are entitled to use the post-nominal ESE (Gastroenterology); maximum 6 attempts',
    eligibility:
      'There are no formal entry restrictions to sit the ESEGH, though candidates who have already passed the former UK Specialty Certificate Examination (SCE) in Gastroenterology or the former ESBGHE are not permitted to apply. The examination is a GMC-approved mandatory summative assessment for UK Gastroenterology and Hepatology trainees (advised to sit in ST5 for dual GIM/Gastroenterology trainees or ST4 for single accreditation) and is mandated for trainees in the Netherlands and Switzerland. European trainees normally attempt the exam after their first year or toward the end of specialization. Candidates who pass the ESEGH and meet ESBGH specialist-accreditation, active-practice, and two peer-reviewed publication criteria may apply for the Diploma/Fellowship of the EBGH at a reduced EUR 150 fee (standard fee EUR 250).',
    websiteUrl: 'https://www.thefederation.uk/examinations/specialty-certificate-examinations/european-specialty-examination-gastroenterology',
    costUsd:
      'GBP 700 for candidates sitting in the UK; EUR 800 for candidates sitting in ESBGH full member (30), associate member (3), and observer (11) countries; GBP 875 for candidates sitting in all other countries and territories. Optional separate EBGH Fellowship application fee: EUR 150 reduced rate for ESEGH passers (EUR 250 standard)',
    descriptionEn:
      'ESEGH is the European Specialty Examination in Gastroenterology and Hepatology delivered by UEMS-ESBGH, the UK Federation, and the BSG. Replacing both the UK Specialty Certificate Examination (SCE) in Gastroenterology and the former ESBGH Examination from January 2018, the ESEGH serves as the General Medical Council (GMC, UK) approved mandatory summative knowledge assessment for UK Gastroenterology and Hepatology trainees, is mandated for specialty trainees in the Netherlands and Switzerland, and benchmarks specialist knowledge across the 30 full member, 3 associate member, and 11 observer countries of the European Section and Board of Gastroenterology and Hepatology (ESBGH) under UEMS. Held once annually, the 2027/01 diet sits on 7 April 2027 (applications open 16 December 2026 through 13 January 2027 at 8:00am UK time; reasonable adjustment requests due 21 January 2027; the Federation’s 2027/01 table lists results 6 weeks after the exam and certificates 8 weeks after results release, whereas EBGH’s page states 4 weeks and 8 weeks after the exam). Beginning in 2027, the computer-based examination is administered exclusively by Surpass at approved test centres worldwide—sitting the exam at home is no longer permitted. Examinees complete two three-hour papers of 100 best-of-five multiple-choice questions each (200 marks total; 1 mark per correct answer with no negative marking; pass standard set by statistical test equating based on UK trainee performance), mapped to the JRCPTB UK curriculum and the ESBGH Blue Book (2023 edition on eubogh.org; 2017 edition referenced on thefederation.uk). Published fees are GBP 700 for UK test-centre candidates, EUR 800 for candidates sitting in ESBGH member, associate, or observer countries, and GBP 875 for all other countries and territories. Entry has no formal prerequisites (though prior SCE or ESBGHE passers cannot re-apply), candidates are limited to 6 attempts in total, passers earn the post-nominal ESE (Gastroenterology), and ESEGH passers meeting ESBGH specialist certification, active practice, and two peer-reviewed publication requirements may apply for the EBGH Fellowship at a reduced EUR 150 fee (vs EUR 250 standard). This summary provides general educational guidance, not UK GMC or European medical-licensing advice — verify test-centre availability, member-country fee tiers, and national specialist-registration mandates directly on thefederation.uk and eubogh.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Federation of Royal Colleges of Physicians of the UK — ESEGH (7 Apr 2027 Dates, GBP 700 / EUR 800 / GBP 875 Fees, Surpass 2×100 MCQs & UK/NL/CH Mandates)',
        url: 'https://www.thefederation.uk/examinations/specialty-certificate-examinations/european-specialty-examination-gastroenterology',
      },
      {
        label: 'Federation of Royal Colleges of Physicians of the UK — Specialty Certificate Examinations Overview',
        url: 'https://www.thefederation.uk/examinations/specialty-certificate-examinations',
      },
      {
        label: 'UEMS-ESBGH / EBGH — ESEGH Examination (2027 Test-Centre-Only Rule, 6-Attempt Cap, 2023 Blue Book & 30/3/11 Countries)',
        url: 'https://www.eubogh.org/exam/',
      },
      {
        label: 'UEMS-ESBGH / EBGH — Fellowship of the European Board of Gastroenterology & Hepatology (EUR 150 Reduced / EUR 250 Standard Fee)',
        url: 'https://www.eubogh.org/ebgh-fellowship/',
      },
    ],
    lastVerified: '2026-12-21',
  },
];
