import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 38C — 6 Standalone Statutory & Professional Licensure Examinations (309 -> 315 exams)
 * across 6 distinct peer destinations (`usa`, `canada`, `uk-ireland`, `australia-nz`, `europe`, `india`),
 * maintaining exact 4-way parity (`315 === 315 === 315 === 315`) across `ENTRANCE_EXAMS`, `EXAM_VALIDITY`,
 * local-only `supabase/migrations/0006_test_scores.sql`, and built `test-score-tracker/catalogue.body`.
 *
 *   1. USA — DANB Dental Assisting Certification & State Exams (`danb-usa`)
 *   2. Canada — NACOR National Examinations for Canadian Opticians (`nacor-optician-canada`)
 *   3. UK & Ireland — JCIE Intercollegiate Specialty Examinations — FRCS (`frcs-jcie-uk`)
 *   4. Australia & New Zealand — ACRRM Fellowship Assessments — FACRRM (`facrrm-acrrm-australia`)
 *   5. Europe — EUSEM / UEMS-EMERGE European Board Examination in Emergency Medicine (`ebeem-eusem-europe`)
 *   6. India — UPSC Indian Forest Service Examination (`upsc-ifos-india`)
 *
 * Every date, format, fee, threshold, jurisdiction disclosure, and URL was verified verbatim against
 * live HTTP 200 English-only Tier-1 sources (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) on 2026-12-16. Zero overlap with existing COLLEGES (`collegesAccepting: []`).
 */
export const WAVE38C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'danb-usa',
    slug: 'danb-usa',
    shortName: 'DANB Exams',
    fullName:
      'Dental Assisting National Board (DANB) Certification & State Dental Assisting Exams (CDA, RHS, ICE, GC)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'Dental Assisting National Board (DANB)',
    frequency:
      'Applications are submitted through DANB with a published 60-day testing window per exam (full CDA is taken in-person at Pearson VUE test centers; RHS, ICE, and GC component exams are offered at Pearson VUE test centers or via Pearson OnVUE online proctoring). Earned DANB certifications must be renewed annually (online renewal opens up to two months before expiration)',
    mode: 'online',
    duration:
      'Full Certified Dental Assistant (CDA) exam (RHS, ICE, and GC taken together): 195 minutes for 245 questions within a 60-day testing window; individual component exams: Radiation Health and Safety (RHS) 60 minutes (75 questions; also offered in Spanish), Infection Control (ICE) 60 minutes (75 questions; also offered in Spanish), and General Chairside Assisting (GC) 75 minutes (95 questions)',
    totalMarks:
      'Question counts: CDA combined 245 questions (RHS 75 + ICE 75 + GC 95); DANB publishes separate exam outlines and state-specific dental assisting exams for Arizona, Maryland, Missouri, New Jersey, New York, Oregon, and Washington alongside state certificate pathways. Check state dental board rules and the DANB Candidate Handbook for active passing standards and state recognition',
    eligibility:
      'CDA and GC eligibility follows three published pathways, each requiring current hands-on CPR, BLS, or ACLS from a DANB-accepted provider: Pathway I — graduation from a CODA-accredited dental assisting or dental hygiene program (or Program Director-signed Intent to Graduate Form within 90 days for GC); Pathway II — high school graduation or equivalent plus at least 3,500 hours of approved work experience; Pathway III — former DANB CDA status, graduation from or enrollment in a CODA-accredited DDS or DMD program, graduation from a dental degree program outside the U.S. or Canada, or graduation from or enrollment in a DANB-accepted U.S. or Canadian dental school post-baccalaureate program. RHS and ICE component exams have no prerequisite work-experience pathway published on their exam pages.',
    websiteUrl: 'https://www.danb.org/exams/exam/cda-exam',
    costUsd:
      'Full Certified Dental Assistant (CDA) combined exam: USD 450; individual component exams: RHS USD 270, ICE USD 270, GC USD 270 (separate state-specific exam, certificate, and nonrefundable annual certification renewal fees apply; verify current schedules on danb.org)',
    descriptionEn:
      'DANB Exams (CDA, RHS, ICE, GC, and state dental assisting tests) are national and state certification assessments administered across the United States. The Dental Assisting National Board (DANB) flagship Certified Dental Assistant (CDA) exam combines three component exams — Radiation Health and Safety (RHS), Infection Control (ICE), and General Chairside Assisting (GC) — into a 245-question, 195-minute examination (USD 450) delivered in-person at Pearson VUE test centers within a 60-day testing window. Candidates may also take component exams individually at USD 270 each (RHS 75 questions in 60 minutes, ICE 75 questions in 60 minutes, GC 95 questions in 75 minutes) either at Pearson VUE test centers or via Pearson OnVUE online remote proctoring (RHS and ICE are also offered in Spanish). CDA and GC entry requires current hands-on CPR, BLS, or ACLS certification from a DANB-accepted provider plus one of three pathways: CODA-accredited dental assisting or dental hygiene graduation (Pathway I, or Intent to Graduate within 90 days for GC), high school graduation plus at least 3,500 hours of approved work experience (Pathway II), or former CDA status, CODA-accredited DDS/DMD enrollment or graduation, foreign dental degree graduation, or an accepted U.S./Canadian dental school post-baccalaureate program (Pathway III). DANB also administers state-specific exams for Arizona, Maryland, Missouri, New Jersey, New York, Oregon, and Washington. Earned DANB certification must be renewed annually with continuing dental education credits, current CPR (except CDIPC/DISIPC-only holders), and the nonrefundable annual renewal fee. This summary provides general educational guidance, not U.S. state dental board licensing advice — verify current fees, state requirements, and handbook rules directly on danb.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'DANB — Certified Dental Assistant (CDA) Exam (USD 450, 245 Questions, 195 Min & 3 Pathways)',
        url: 'https://www.danb.org/exams/exam/cda-exam',
      },
      {
        label: 'DANB — Radiation Health and Safety (RHS) Exam (USD 270, 75 Questions, 60 Min & Spanish)',
        url: 'https://www.danb.org/exams/exam/rhs-exam',
      },
      {
        label: 'DANB — Infection Control (ICE) Exam (USD 270, 75 Questions, 60 Min & Spanish)',
        url: 'https://www.danb.org/exams/exam/ice-exam',
      },
      {
        label: 'DANB — General Chairside Assisting (GC) Exam (USD 270, 95 Questions, 75 Min & Pathways)',
        url: 'https://www.danb.org/exams/exam/gc-exam',
      },
      {
        label: 'DANB — Test Center Exams (In-Person Pearson VUE Delivery & Check-In Security)',
        url: 'https://www.danb.org/exams/test-center-exams',
      },
      {
        label: 'DANB — Online Proctored Exams (Pearson OnVUE Requirements & System Test)',
        url: 'https://www.danb.org/exams/online-proctored-exams',
      },
      {
        label: 'DANB — State Dental Assisting Exams & Certificates (AZ, MD, MO, NJ, NY, OR & WA)',
        url: 'https://www.danb.org/exams/state-exams',
      },
      {
        label: 'DANB — Maintain Certification (Annual Renewal, CDE & CPR Requirements)',
        url: 'https://www.danb.org/certification/maintain-certification',
      },
      {
        label: 'DANB — Renew Certification (Two-Month Online Renewal Window & Exceptions)',
        url: 'https://www.danb.org/certification/renew',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'nacor-optician-canada',
    slug: 'nacor-optician-canada',
    shortName: 'NACOR Exams',
    fullName:
      'NACOR National Examinations for Canadian Opticians (Eyeglasses & Contact Lenses)',
    region: 'canada',
    domain: 'medicine',
    conductingBody:
      'National Alliance of Canadian Optician Regulators (NACOR)',
    frequency:
      'Eleven published 2027 national sitting windows across Canada: 22–24 January (Coquitlam, BC; deadline 4 December 2026), 19–21 February (Calgary, AB; deadline 15 January 2027), 30 April–2 May (North York, ON; deadline 19 March 2027), 28–30 May (Edmonton, AB; deadline 23 April 2027), 5–6 June (Winnipeg, MB and Halifax, NS; deadline 30 April 2027), 11–13 June (Moncton, NB — French & English; deadline 30 April 2027), 25–27 June (Coquitlam, BC; deadline 30 April 2027), 17–19 September (Calgary, AB; deadline 13 August 2027), 15–17 October (North York, ON; deadline 3 September 2027), and 12–14 November 2027 (Ottawa, ON — French & English; deadline 1 October 2027)',
    mode: 'offline',
    duration:
      'Updated effective 1 March 2025 with theoretical and practical stations aligned to the National Competencies for Canadian Opticians (4th edition): Eyeglasses Examination — 5 sections totaling 240 minutes (Basic Dispensing & Lens Finishing Theory 55 min [~13%], Lens Neutralization 75 min [~38%], Measurement 20 min [~16%], Verification 60 min [~18%], Service 30 min [~15%]); Contact Lenses Examination — 5 sections totaling 165 minutes (Contact Lens Theory 60 min [~36%], Keratometry 20 min [~6%], Verification & Lens Design 30 min [~21%], Insertion & Removal 20 min [~17%], Contact Lens Skills Assessment 35 min [~20%])',
    totalMarks:
      'As of May 2025, criterion-referenced scaled score ranging from 200 to 800 with a passing scaled score of 600 (cannot be converted to a percentage). All exams are marked by hand by NACOR staff within eight weeks of the exam date, and below-passing papers are reviewed and remarked before release',
    eligibility:
      'NACOR is made up of ten provincial regulatory authorities from across Canada; the National Examinations for Canadian Opticians are administered by NACOR on behalf of the provincial regulatory authorities and are used in every Canadian province except Quebec. Canadian-educated candidates must graduate from an Accreditation Canada-accredited entry-to-practice optician program and satisfy provincial regulatory authority rules; internationally or alternatively educated candidates must complete NACOR’s Prior Learning Assessment and Recognition (PLAR) process and required bridging modules. Candidates may challenge each exam up to three times; after a third unsuccessful attempt, an upgrade plan approved by the provincial regulatory authority is required before re-challenging.',
    websiteUrl: 'https://nacor.ca/national-examinations/',
    costUsd:
      'Eyeglass Examination application fee CAD 875; Contact Lens Examination application fee CAD 875; Late Application Fee CAD 50 (applications due 11:59 pm CST on deadline date, subject to space); Exam Review CAD 75; Administrative Reconsideration Request CAD 150 (refunded if granted for exam-day administrative issues); Duplicate Receipt CAD 10; documented illness/emergency withdrawal refund deducts a CAD 75 administrative fee per examination',
    descriptionEn:
      'NACOR Exams (National Examinations for Canadian Opticians) assess eyeglass and contact lens competence in every Canadian province except Quebec. Made up of ten provincial regulatory authorities across Canada, the National Alliance of Canadian Optician Regulators (NACOR) administers these examinations on behalf of the provincial regulatory authorities as the final step in becoming an optician outside Quebec. Two separate hands-on and theoretical exams — Eyeglasses (five sections totaling 240 minutes: Basic Dispensing & Lens Finishing Theory, Lens Neutralization, Measurement, Verification, and Service) and Contact Lenses (five sections totaling 165 minutes: Contact Lens Theory, Keratometry, Verification & Lens Design, Insertion & Removal, and Contact Lens Skills Assessment) — were updated effective 1 March 2025 under the National Competencies for Canadian Opticians (4th edition). Eleven 2027 sittings are scheduled across Coquitlam, Calgary, North York, Edmonton, Winnipeg, Halifax, Moncton (French & English), and Ottawa (French & English). Since May 2025, NACOR reports criterion-referenced scaled scores on a 200–800 scale with a passing scaled score of 600; hand marking finishes within eight weeks, with below-passing scripts reviewed and remarked prior to release. Eligibility requires graduation from an Accreditation Canada-accredited optician program — or completion of PLAR plus required bridging modules for internationally or alternatively educated applicants — alongside provincial regulator sign-off, with a maximum of three attempts per exam before a regulator-approved upgrade plan is mandated. Each examination costs CAD 875 (late application CAD 50; exam review CAD 75; administrative reconsideration CAD 150). This summary provides general educational guidance, not Canadian provincial optician registration advice — verify active sitting capacities, Quebec’s separate regulatory process, and provincial registration rules directly on nacor.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NACOR — About NACOR (Corporations Canada Act & Ten Provincial Regulators)',
        url: 'https://nacor.ca/about/nacor/',
      },
      {
        label: 'NACOR — National Examinations Hub',
        url: 'https://nacor.ca/national-examinations/',
      },
      {
        label: 'NACOR — About the Examinations (March 2025 Update & Used in Every Province Except Quebec)',
        url: 'https://nacor.ca/national-examination/about-the-examinations/',
      },
      {
        label: 'NACOR — Examination Eligibility (Accreditation Canada, PLAR & Three-Attempt Cap)',
        url: 'https://nacor.ca/national-examination/examination-eligibility/',
      },
      {
        label: 'NACOR — 2027 Examination Dates and Locations (11 Canadian Sittings & Deadlines)',
        url: 'https://nacor.ca/national-examination/dates-and-locations/',
      },
      {
        label: 'NACOR — Examination Fees (CAD 875 Eyeglasses/Contact Lenses, CAD 50 Late & Review Fees)',
        url: 'https://nacor.ca/national-examination/examination-fees/',
      },
      {
        label: 'NACOR — Exam Outlines (Five Eyeglasses & Five Contact Lens Sections Effective March 2025)',
        url: 'https://nacor.ca/national-examination/exam-outlines/',
      },
      {
        label: 'NACOR — Scoring and Results (May 2025 Scaled Score 200–800, 600 Pass & 8-Week Hand Marking)',
        url: 'https://nacor.ca/national-examination/scoring-and-results/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'frcs-jcie-uk',
    slug: 'frcs-jcie-uk',
    shortName: 'FRCS (JCIE)',
    fullName:
      'JCIE Intercollegiate Specialty Examinations (FRCS — Ten Surgical Specialties)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Joint Committee on Intercollegiate Examinations (JCIE)',
    frequency:
      'Scheduled across specialty-specific annual diets on the JCIE Examinations Calendar: published 2027 sittings include Section 1 CBT on 7 January 2027 (Cardiothoracic Surgery, Urology), 8 January 2027 (Vascular Surgery, Otolaryngology), 26–28 January 2027 (Trauma & Orthopaedic Surgery, General Surgery), 8 July 2027 (Cardiothoracic Surgery; apps 14 January–8 April 2027), and 28 October 2027 (Neurosurgery; apps 20 May–12 August 2027), alongside in-person Section 2 diets in Birmingham (General Surgery, 3 February 2027) and Edinburgh (Trauma & Orthopaedic Surgery, 7 February 2027; Neurosurgery, 4 March 2027)',
    mode: 'both',
    duration:
      'Two-section Intercollegiate Specialty Examination across 10 surgical Specialty Boards (Cardiothoracic Surgery, General Surgery, Neurosurgery, Oral & Maxillofacial Surgery, Otolaryngology, Paediatric Surgery, Plastic Surgery, Trauma & Orthopaedic Surgery, Urology, and Vascular Surgery): Section 1 is a single-best-answer computer-based test (CBT) delivered on the JCIE examination platform; Section 2 is an in-person structured oral and patient-volunteer examination',
    totalMarks:
      'Specialty-board standards supervised by JCIE across all ten surgical specialties: Section 1 results are emailed within six weeks confirming whether candidates achieved the required standard to proceed to Section 2; Section 2 results are emailed within two weeks, and successful candidates receive a certificate officially reported to the four surgical Royal Colleges',
    eligibility:
      'Governed under the statutory requirements of the General Medical Council (GMC) and linked with the Irish Medical Council (IMC) on behalf of the four surgical Royal Colleges of Great Britain and Ireland (RCSEd, RCSEng, RCPSG, and RCSI). Online applications close strictly on published deadlines and require uploading three completed OP29 Structured Reference Forms, a Curriculum Vitae, a Summary of Operative Experience, and photographic ID; eligibility status for Section 1 is confirmed by email within four weeks of the closing date (incomplete documentation transfers the application to the subsequent diet).',
    websiteUrl: 'https://www.jcie.org.uk/content/content.aspx?ID=1',
    costUsd:
      'Examinations up to 31 December 2026: GBP 2,000 total (Section 1 GBP 580 + Section 2 GBP 1,420). Examinations from 1 January 2027: GBP 2,070 total (Section 1 GBP 600 + Section 2 GBP 1,470 — GBP 70 overall increase, GBP 20 Section 1 and GBP 50 Section 2). Full amount is payable online at application and credited to the candidate fee account; JCIE confirms that eligible NHS England resident doctors and dentists retain fee reimbursement entitlement regardless of College of Entry',
    descriptionEn:
      'FRCS (JCIE) comprises the two-section surgical specialty examinations overseen by JCIE for the four surgical Royal Colleges of Great Britain and Ireland. Covering ten surgical specialties — Cardiothoracic Surgery, General Surgery, Neurosurgery, Oral & Maxillofacial Surgery, Otolaryngology, Paediatric Surgery, Plastic Surgery, Trauma & Orthopaedic Surgery, Urology, and Vascular Surgery — the Joint Committee on Intercollegiate Examinations (JCIE) serves the Royal College of Surgeons of Edinburgh, Royal College of Surgeons of England, Royal College of Physicians and Surgeons of Glasgow, and Royal College of Surgeons in Ireland under the statutory framework of the General Medical Council (GMC) alongside the Irish Medical Council (IMC). Each specialty examination comprises two sequential parts: Section 1 single-best-answer computer-based testing (results issued by email within six weeks) followed by in-person Section 2 structured oral and patient-volunteer examinations (results issued within two weeks, with successful completion officially reported to the four surgical Royal Colleges). Published 2027 calendar dates include January Section 1 CBT sittings (7–8 and 26–28 January 2027), Cardiothoracic Section 1 on 8 July 2027 (applications 14 January–8 April 2027), Neurosurgery Section 1 on 28 October 2027 (applications 20 May–12 August 2027), and Section 2 diets in Birmingham and Edinburgh. Candidates must upload three OP29 Structured Reference Forms, a CV, a Summary of Operative Experience, and photo ID by the strict closing date, receiving eligibility confirmation within four weeks. For exams from 1 January 2027, the combined fee rises by GBP 70 from GBP 2,000 to GBP 2,070 (Section 1 GBP 600; Section 2 GBP 1,470), and JCIE confirms that eligible NHS England resident doctors and dentists qualify for examination fee reimbursement regardless of College of Entry. This summary provides general educational guidance, not UK or Irish surgical licensing advice — verify specialty-specific regulations, dates, and GBP fees directly on jcie.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'JCIE — Home (GMC Statutory Role, Four Surgical Royal Colleges & 10 Specialty Boards)',
        url: 'https://www.jcie.org.uk/content/content.aspx?ID=1',
      },
      {
        label: 'JCIE — Examinations Calendar (10 Surgical Specialties & 2027 Section 1/Section 2 Dates)',
        url: 'https://www.jcie.org.uk/calendar/calendar.aspx',
      },
      {
        label: 'JCIE — FAQs (2026 GBP 2,000 vs 2027 GBP 2,070 Fees, 4-Week Eligibility & 6-/2-Week Results)',
        url: 'https://www.jcie.org.uk/content/content.aspx?ID=10',
      },
      {
        label: 'JCIE — News (2027 GBP 70 Fee Update, NHS England Reimbursement & July/Oct 2027 Diets)',
        url: 'https://www.jcie.org.uk/content/content.aspx?ID=7',
      },
      {
        label: 'JCIE — Oral Question Development (Structured Oral Question Writing Guidelines Across 10 Specialties)',
        url: 'https://www.jcie.org.uk/content/content.aspx?ID=6',
      },
      {
        label: 'JCIE — Candidate Applications (3 OP29 Reference Forms, CV, Operative Summary & Policies)',
        url: 'https://www.jcie.org.uk/content/content.aspx?ID=22',
      },
      {
        label: 'JCIE — Links (RCSEd, RCSEng, RCPSG, RCSI, JCST, ISCP, GMC, IMC & Specialty Associations)',
        url: 'https://www.jcie.org.uk/content/content.aspx?ID=11',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'facrrm-acrrm-australia',
    slug: 'facrrm-acrrm-australia',
    shortName: 'ACRRM Fellowship',
    fullName:
      'ACRRM Fellowship Assessments (Rural Generalist Specialist Assessment)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Australian College of Rural and Remote Medicine (ACRRM)',
    frequency:
      'Progressive training-based assessment calendar across Australia with published 2027 sittings: Multiple Choice Question (MCQ) Exam on 17 February 2027 (results 4 March) and 14 July 2027 (enrol 15 March–25 April; results 29 July); Core Generalist Training (CGT) StAMPS on 19–20 June 2027 (enrol 15 February–8 April; results 22 July) and 13–14 November 2027 (enrol 12 July–5 September; results 16 December); AST StAMPS Emergency Medicine on 1 May 2027 (enrol 12 January–21 February; results 27 May) and 9–10 October 2027; AST StAMPS Adult Internal Medicine, Mental Health, Paediatrics, and Surgery on 9 October 2027 (enrol 7 June–18 July; results 4 November). Projects, CBD, and MSF enrolments remain open throughout the year',
    mode: 'both',
    duration:
      'Multi-modality assessment completed progressively through Rural Generalist training in Australia: standardised summative Multiple Choice Question (MCQ) exam (second half of Core Generalist Training), Case Based Discussion (CBD) clinical reasoning assessment, Structured Assessment using Multiple Patient Scenarios (StAMPS — standardised viva set in an invented rural community, “StAMPSville”, backed by published CGT and AST StAMPS Community Profiles and designed as the final summative assessment), Advanced Specialised Training (AST) Projects, Core Logbook (100% essential skills and minimum 75% important skills) plus AST procedural logbooks (Emergency Medicine and Surgery), formative Mini Clinical Evaluation Exercise (miniCEX), and Multi-Source Feedback (MSF)',
    totalMarks:
      'Standardised summative assessment outcomes across MCQ, CBD, StAMPS (CGT and AST), and Projects combined with certified procedural logbook thresholds (100% essential skills and at least 75% important skills) and workplace-based formative feedback (miniCEX and MSF); result release dates are published per sitting on ACRRM’s Assessment Dates and Enrolments schedule',
    eligibility:
      'Assesses knowledge, skills, and attributes required to practise safely and competently as a Rural Generalist across Australia (Australian specialist pathway; not a New Zealand college assessment). Registrars must meet ACRRM’s Assessment Eligibility Policy for each modality, enrol online before published closing dates with full credit-card payment at enrolment, and note that transfers between semesters are not permitted (registrars must withdraw and re-enrol in a later window).',
    websiteUrl:
      'https://www.acrrm.org.au/fellowship/discover-fellowship/assessment',
    costUsd:
      'Published fees ex GST (GST-free for registrars sitting on an ACRRM training pathway; GST applies for AST outside of training): Multiple Choice Question (MCQ) AUD 1,945; Case Based Discussion (CBD) AUD 2,305; Projects AUD 3,590; StAMPS AUD 3,970. Optional preparation activities (ex GST): StAMPS Mock Exam AUD 1,545; StAMPS Study Group AUD 1,165 (registrars withdrawing from CGT StAMPS following Mock StAMPS feedback receive a full CGT StAMPS refund)',
    descriptionEn:
      'ACRRM Fellowship assessments evaluate Rural Generalist practice across Australia through MCQ, CBD, StAMPS, Projects, logbooks, miniCEX, and MSF. Conducted by the Australian College of Rural and Remote Medicine (ACRRM), this Australian medical college assessment does not govern New Zealand registration. Designed to be completed progressively through training, the program integrates standardised examinations with workplace-based assessments: summative Multiple Choice Question (MCQ) testing core generalist applied knowledge, Case Based Discussion (CBD) using clinical case notes, Structured Assessment using Multiple Patient Scenarios (StAMPS — a rural-context viva set in the invented community “StAMPSville”, supported by published CGT and AST StAMPS Community Profiles and intended as the final summative assessment), Advanced Specialised Training (AST) Projects, Core Logbook competency certification (100% of essential skills and at least 75% of important skills) plus AST Emergency Medicine and Surgery logbooks, formative Mini Clinical Evaluation Exercises (miniCEX), and Multi-Source Feedback (MSF). Published 2027 dates include MCQ sittings on 17 February and 14 July 2027, Core Generalist StAMPS on 19–20 June and 13–14 November 2027, AST StAMPS Emergency Medicine on 1 May and 9–10 October 2027, and AST StAMPS Adult Internal Medicine, Mental Health, Paediatrics, and Surgery on 9 October 2027, while Projects, CBD, and MSF enrolments stay open year-round. Published fees (GST-free on an ACRRM pathway; GST applies for AST outside training) are AUD 1,945 for MCQ, AUD 2,305 for CBD, AUD 3,590 for Projects, and AUD 3,970 for StAMPS (optional Mock StAMPS AUD 1,545; Study Group AUD 1,165). Semester transfers are not permitted; candidates must withdraw and re-enrol under ACRRM Assessment Policies. This summary provides general educational guidance, not Australian specialist registration advice — verify active policies, dates, and AUD tariffs directly on acrrm.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ACRRM — Rural Generalist Assessment Overview (Modalities, Logbook 100%/75% & StAMPSville)',
        url: 'https://www.acrrm.org.au/fellowship/discover-fellowship/assessment',
      },
      {
        label: 'ACRRM — Assessment Dates, Enrolments and Fees (2027 Schedule, AUD Tariffs & Refund Policy)',
        url: 'https://www.acrrm.org.au/fellowship/discover-fellowship/assessment/assessment-dates-enrolments',
      },
      {
        label: 'ACRRM — Assessment Policies Hub',
        url: 'https://www.acrrm.org.au/resources/assessment/policies',
      },
      {
        label: 'ACRRM — StAMPS Community Profiles (CGT & AST Community Profiles)',
        url: 'https://www.acrrm.org.au/resources/assessment/stamps-community-profiles',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'ebeem-eusem-europe',
    slug: 'ebeem-eusem-europe',
    shortName: 'EBEEM (EUSEM)',
    fullName:
      'European Board Examination in Emergency Medicine (EBEEM — EUSEM / UEMS-EMERGE)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'European Society for Emergency Medicine (EUSEM) & UEMS Section of Emergency Medicine (EMERGE)',
    frequency:
      'Twice annually per part via remote online delivery with published 2027 dates: Part A Spring on Thursday 18 March 2027 (applications 18 November 2026–5 January 2027) and Part A Fall on Thursday 16 September 2027 (applications 3 May–3 June 2027); Part B Spring on 11–12 June 2027 (applications 1 February–1 March 2027) and Part B Fall on 12–13 November 2027 (applications 20 August–20 September 2027). Part B seats are limited and allocated first come, first served',
    mode: 'online',
    duration:
      'Two-part remote online examination based on the European Core Curriculum / European Training Requirement (ETR) in Emergency Medicine: Part A — 5 hours total (two 2-hour papers separated by a 1-hour break) comprising 200 Single-Best-Answer MCQs on a dedicated remote online portal; Part B — 2 hours virtual via Zoom comprising 6 Structured Oral Examinations (SOEs) of 20 minutes each (5 minutes preparation and 15 minutes examination, judged independently by at least two examiners per station)',
    totalMarks:
      'Part A uses a criterion-referenced passing cut score set per sitting by a minimum 10-expert panel via the Angoff method across 200 Single-Best-Answer MCQs; Part B requires passing at least 5 of 6 independent Structured Oral Examination stations. Passing both parts awards Fellow of the European Board of Emergency Medicine (FEBEM) where UEMS criteria are met, or European Board Certified in Emergency Medicine (EBCEM) otherwise',
    eligibility:
      'Maximum six attempts in total per part. Part A requires at least 18 months of Emergency Medicine experience (trainees may include relevant rotations such as intensive care where part of training), passport copy, English CV, active medical licence from a national governing body, signed supervisor form, and two-year CPD evidence for non-trainees. Part B requires passing Part A within the previous four years plus at least 60 months (five years) full-time EM training or specialist practice (or a portfolio of competence where EM is not yet a national specialty). Full EBEEM (Part A + Part B) is the official EM exit exam in Malta, and Part A is the official theoretical exit exam in Flanders, Belgium; per UEMS-CESMA guidelines, passing does NOT confer an automatic legal licence to practise in any European country (National Competent Authorities govern medical registration).',
    websiteUrl: 'https://eusem.org/ebeem/about-the-ebeem',
    costUsd:
      'Non-refundable pre-registration fee EUR 100 per part plus exam fee: Part A — EUR 600 non-member, EUR 500 national-society country, EUR 400 EUSEM member, EUR 250 EUSEM member in training; Part B — EUR 600 non-member, EUR 500 national-society country, EUR 450 EUSEM member, EUR 300 EUSEM member in training (associate members excluded from training discount; membership must be purchased before registration, with no retroactive refunds). Withdrawals at least 8 weeks prior allow a transfer to the next sitting only; optional UEMS notarial diploma authentication costs EUR 110 plus up to EUR 10 regular mail or EUR 60 courier',
    descriptionEn:
      'EBEEM (EUSEM) is the two-part online European Board Examination in Emergency Medicine run by EMERGE for EUSEM and UEMS Emergency Medicine. Recognised by the Council of European Specialist Medical Assessment (CESMA), its two online parts evaluate specialist Emergency Medicine competence under the European Training Requirement (ETR): Part A consists of 200 Single-Best-Answer MCQs over five hours (two 2-hour papers plus a 1-hour break, Angoff standard-set by at least ten experts) on a dedicated remote portal, and Part B runs virtually via Zoom across six 20-minute Structured Oral Examinations (5 minutes preparation, 15 minutes examination, at least two examiners per station; passing requires >= 5 of 6 stations). Published 2027 dates are 18 March and 16 September 2027 for Part A, and 11–12 June and 12–13 November 2027 for Part B. Candidates have up to six attempts per part; Part A requires 18 months of EM experience and an active national medical licence, while Part B must be completed within four years of passing Part A with at least 60 months (five years) full-time EM training or practice. Passing both parts awards FEBEM or EBCEM post-nominals. Full EBEEM serves as Malta’s official EM exit exam and Part A serves as the official theoretical exit exam in Flanders, Belgium; per UEMS-CESMA rules, passing EBEEM does not grant a legal right to practise in Europe, which remains solely under National Competent Authorities. Fees comprise EUR 100 non-refundable pre-registration plus EUR 250–600 (Part A) or EUR 300–600 (Part B) by EUSEM membership tier. This summary provides general educational guidance, not European medical licensing advice — verify current regulations, deadlines, and EUR tariffs directly on eusem.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EUSEM — About the EBEEM (EMERGE, CESMA, Malta/Flanders Exit Status & Non-Licence Caveat)',
        url: 'https://eusem.org/ebeem/about-the-ebeem',
      },
      {
        label: 'EUSEM — EBEEM Eligibility Requirements (Max 6 Attempts, 18-Mo Part A & 4-Yr/60-Mo Part B)',
        url: 'https://eusem.org/ebeem/eligibility-requirements',
      },
      {
        label: 'EUSEM — EBEEM Part A (2027 Dates, 200 MCQs, 5-Hr Remote Format & Angoff Cut Score)',
        url: 'https://eusem.org/ebeem/part-a',
      },
      {
        label: 'EUSEM — EBEEM Part B (2027 Dates, 6 Zoom SOE Stations, >= 5/6 Pass & 4-Yr Limit)',
        url: 'https://eusem.org/ebeem/part-b',
      },
      {
        label: 'EUSEM — EBEEM Fees (EUR 100 Pre-Registration & Member/Non-Member Exam Tiers)',
        url: 'https://eusem.org/ebeem/fees',
      },
      {
        label: 'EUSEM — EBEEM Regulations (FEBEM/EBCEM Titles, 8-Week Transfer & UEMS Authentication)',
        url: 'https://eusem.org/ebeem/ebeem-regulations',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'upsc-ifos-india',
    slug: 'upsc-ifos-india',
    shortName: 'UPSC IFoS',
    fullName: 'UPSC Indian Forest Service (IFoS) Examination',
    region: 'india',
    domain: 'general',
    conductingBody: 'Union Public Service Commission (UPSC)',
    frequency:
      'Once a year under the UPSC Annual Calendar: per the 2027 UPSC Annual Calendar, IFoS Preliminary 2027 (conducted through the Civil Services [Preliminary] Examination 2027) is scheduled for notification on 13 January 2027, application close on 2 February 2027, and 1-day exam on Sunday 23 May 2027, followed by the 7-day IFoS Main Examination 2027 commencing Sunday 21 November 2027 (the 2026 cycle Notice No. 06/2026-IFoSE dated 4 February 2026 closed 24 February 2026, with Main held across 7 exam days from 22 to 29 November 2026 excluding the 24 November holiday)',
    mode: 'offline',
    duration:
      'Two successive stages: Stage 1 — Civil Services (Preliminary) Examination comprising two objective multiple-choice papers (200 marks each; set in Hindi and English; screening only); Stage 2 — IFoS Main Examination comprising 6 conventional essay written papers of 3 hours each across 7 scheduled exam days (set and answered strictly in English only; scientific non-programmable calculators permitted in conventional papers, prohibited in objective papers) held at 10 centres (Bhopal, Chennai, Delhi, Dispur/Guwahati, Hyderabad, Kolkata, Lucknow, Nagpur, Port Blair, and Shimla), followed by the Personality Test (Interview)',
    totalMarks:
      'Preliminary (screening only, not counted toward final merit): 400 marks across two compulsory 200-mark MCQ papers (General Studies Paper-II requires minimum 33% qualifying marks; 1/3 mark negative penalty per wrong or multi-marked answer; ~12–13× vacancies admitted to Main). Final Merit: 1,700 marks = 1,400 Written Main (Paper I General English 300, Paper II General Knowledge 300, Papers III–VI two chosen subjects from 14 optional subjects × 2 papers × 200 marks each = 800, subject to 6 disallowed subject combinations) + 300 Personality Test (Interview, no minimum qualifying marks; ~2× vacancies summoned)',
    eligibility:
      'Notified under Ministry of Environment, Forest and Climate Change rules (Notice No. 06/2026-IFoSE): Age 21–32 years as on 1 August of the exam year (upper-age relaxation up to 5 years SC/ST, 3 years OBC, 10 years PwBD, plus statutory Defence/Ex-Servicemen provisions). Educational qualification: Bachelor’s degree with at least one of Animal Husbandry & Veterinary Science, Botany, Chemistry, Geology, Mathematics, Physics, Statistics, or Zoology, OR a Bachelor’s degree in Agriculture, Forestry, or Engineering from a statutory/UGC Section 3 university (final-year candidates may sit Prelim/Main and must upload proof within the 15-day post-Main written portal window). Attempt limits: 6 attempts General (9 OBC; 9 General/EWS PwBD; unlimited SC/ST).',
    websiteUrl:
      'https://www.upsc.gov.in/active-examinations/indian-forest-service-main-examination-2026/',
    costUsd:
      'INR 100 for Preliminary Examination and a further INR 200 for candidates admitted to the IFoS Main Examination (payable during the 10-day post-Prelim portal window); Female, SC, ST, and eligible PwBD candidates are fully exempted from examination fees, while OBC and EWS candidates pay the full prescribed fee (fees are non-refundable and cannot be held in reserve for any other examination)',
    descriptionEn:
      'UPSC IFoS (Indian Forest Service Examination) is conducted annually by UPSC via Preliminary screening, six English Main essay papers, and interview. Recruitment to the Indian Forest Service follows rules notified by the Ministry of Environment, Forest and Climate Change (2026 Notice No. 06/2026-IFoSE notified approximately 80 tentative vacancies). Under the published UPSC Annual Calendar 2027, IFoS Preliminary 2027 — screened through the common Civil Services (Preliminary) Examination — is scheduled for notification on 13 January 2027 (closing 2 February 2027) with the 1-day exam on 23 May 2027, followed by the 7-day IFoS Main Examination commencing 21 November 2027. Stage 1 comprises two compulsory 200-mark objective MCQ papers (400 marks total; 33% qualifying threshold in GS Paper-II; one-third negative marking; screening only, admitting about 12–13 times vacancies to Main). Stage 2 determines final merit out of 1,700 marks: six 3-hour conventional essay papers set and answered in English only across 10 centres (Paper I General English 300, Paper II General Knowledge 300, and four 200-mark papers across two subjects chosen from 14 optional science, agriculture, forestry, and engineering subjects subject to six disallowed combinations = 1,400 Written) plus a 300-mark Personality Test. Candidates must be aged 21–32 as on 1 August (with statutory category relaxations), hold a qualifying science, agriculture, forestry, or engineering bachelor’s degree, and apply via Universal Registration Number (URN) and Common Application Form (CAF) on upsconline.nic.in (with mandatory 10-day post-Prelim and 15-day post-Main portal windows and a 5-day QPRep representation window). Fees are INR 100 (Preliminary) and INR 200 (Main), with full exemption for Female, SC, ST, and eligible PwBD applicants. This summary provides general educational guidance, not official Indian civil-service recruitment advice — verify active Gazette notices, syllabus updates, and timelines directly on upsc.gov.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UPSC — Active Examination Page: Indian Forest Service (Main) Examination, 2026',
        url: 'https://www.upsc.gov.in/active-examinations/indian-forest-service-main-examination-2026/',
      },
      {
        label: 'UPSC — Annual Calendar 2027 (IFoS Prelim 23 May & Main 21 November 2027, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf',
      },
      {
        label: 'UPSC — IFoS Examination 2026 Official Notice No. 06/2026-IFoSE (Scheme, Eligibility, Fees & 14 Optionals, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/05/Indian-Forest-Service-Preliminary-Examination-2026-through-CSP-Examination-2026-Notice-E.pdf',
      },
      {
        label: 'UPSC — IFoS Main Examination 2026 Time-Table (22–29 November 2026, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/09/TT-IFSM-26-Engl-170926.pdf',
      },
      {
        label: 'UPSC — Examination Calendar Hub',
        url: 'https://www.upsc.gov.in/examination-calendar/',
      },
    ],
    lastVerified: '2026-12-16',
  },
];
