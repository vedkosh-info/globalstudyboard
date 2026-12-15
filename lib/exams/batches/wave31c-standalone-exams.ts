import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 31C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 267 -> 273 exams):
 *   1. mrcem-frcem-uk   — Membership & Fellowship of the Royal College of Emergency Medicine (MRCEM & FRCEM) [UK & Ireland]
 *   2. nbeo-usa         — National Board of Examiners in Optometry Licensure Exams (Parts I–III) [USA]
 *   3. ndaeb-canada     — National Dental Assisting Examining Board Theory Exam & Clinical Practice Evaluation [Canada]
 *   4. fracgp-australia — Fellowship of the Royal Australian College of General Practitioners (AKT, KFP & CCE) [Australia & New Zealand]
 *   5. edir-europe      — European Diploma in Radiology (EDiR), European Board of Radiology [Europe]
 *   6. icmai-cma-india  — ICMAI Cost and Management Accountancy Examinations (Foundation, Intermediate & Final) [India]
 *
 * Every fact, statutory clause, fee, timetable, attempt cap, currency window, and URL was verified
 * directly against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official Tier-1 regulator HTML and PDF sources on 2026-12-15.
 */
export const WAVE31C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcem-frcem-uk',
    slug: 'mrcem-frcem-uk',
    shortName: 'MRCEM & FRCEM',
    fullName:
      'Membership and Fellowship of the Royal College of Emergency Medicine (MRCEM & FRCEM)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of Emergency Medicine (RCEM)',
    frequency:
      'Multiple sittings annually per component with 7-day application windows opening at 10am UK time and closing at 4pm UK time (no late applications); 2027 diets include MRCEM Primary (Apr & Oct), MRCEM SBA (Jan, Jun & Dec), MRCEM OSCE (London Jan, May–Jun & Oct; Chennai Feb; Hyderabad Jul), FRCEM SBA (May & Oct), and FRCEM OSCE (London Apr–May & Nov)',
    mode: 'online',
    duration:
      'Five postgraduate components across two tiers (MRCEM in order, followed by FRCEM in either order): MRCEM Primary (3 hours, 180 single best answer [SBA] questions in one paper), MRCEM SBA (4 hours: two 2-hour papers with a 1-hour break, 180 SBA questions), and MRCEM OSCE (2 hours 42 minutes: 16 eight-minute clinical stations with 1 minute reading time each plus 2 rest stations), followed by FRCEM SBA (4 hours: two 2-hour papers with a 1-hour break, 180 SBA questions) and FRCEM OSCE (2 hours 42 minutes: 16 eight-minute stations with 1 minute reading time each plus 2 rest stations)',
    totalMarks:
      'Theory papers (MRCEM Primary, MRCEM SBA, FRCEM SBA) are machine marked with 1 mark per correct answer and no negative marking, standard-set via the Angoff method (+1 Standard Error of Measurement on MRCEM SBA and FRCEM SBA); MRCEM and FRCEM OSCEs use domain-based marking scored 0–10 per station (maximum 160 marks across 16 stations), standard-set via borderline regression +1 SEM (FRCEM OSCE additionally requires passing at least one resuscitation station)',
    eligibility:
      'All candidates must hold a Primary Medical Qualification accepted by the General Medical Council (GMC) and meet component criteria at the point of application: Provisional or Full medical registration for MRCEM Primary; Full Medical Registration with a Licence to Practice plus 2 years post-PMQ experience (and MRCEM Primary pass within 7 years) for MRCEM SBA; 6 months FTE Emergency Medicine above Foundation Training (plus MRCEM Primary and SBA within 7 years) for MRCEM OSCE; and completed MRCEM (or eligible 2016–2021 equivalent) within 7 years plus either 12 months FTE Higher Specialty Training EM at application (or, for FRCEM SBA only, an ARCP outcome recommending progression to ST5 on ePortfolio at application with 12 months FTE Higher Specialty Training EM by the exam date) for UK trainees or 4 years FTE EM training (including 1 year at higher specialty level) for non-trainees for FRCEM SBA and FRCEM OSCE (which may be sat in either order). RCEM advises that IELTS Level 7 is the expected English standard. GMC rules cap attempts at six per MRCEM component and four per FRCEM component (one Chief Examiner additional attempt may be requested at least 4 weeks before the application window opens, alongside an AoMRC neurodiverse-diagnosis pathway). Seven-year currency applies to complete MRCEM from Primary, to pass the first FRCEM component after MRCEM, and to pass the second FRCEM component (maintained while in UK training).',
    websiteUrl: 'https://rcem.ac.uk/rcem-examinations/',
    costUsd:
      '2027 RCEM Exam Fees (paid-up membership 24 hours prior required for member rates; applicable country-of-residence VAT/GST/digital services tax added): Theory Exams UK GBP 444 (Member) / GBP 543 (Non-Member), International GBP 502 (Member) / GBP 630 (Non-Member); OSCE Exams UK GBP 606 (Member) / GBP 702 (Non-Member), International GBP 1,161 (Member) / GBP 1,392 (Non-Member)',
    descriptionEn:
      'MRCEM & FRCEM are the Royal College of Emergency Medicine’s postgraduate Membership and Fellowship examinations for emergency medicine doctors. The pathway spans two levels mapped to the RCEM Emergency Medicine Curriculum: Membership (MRCEM) requires passing MRCEM Primary, MRCEM SBA, and MRCEM OSCE in order, while Fellowship (FRCEM) requires passing FRCEM SBA and FRCEM OSCE in either order. Written theory papers (180 single best answer MCQs each, with no negative marking) are delivered worldwide at Surpass Assessment computer-based test centres; MRCEM OSCE runs in London, Kuala Lumpur, Chennai, and Hyderabad, whereas FRCEM OSCE is delivered only in London, UK. Application windows open at 10am UK time for seven days and close automatically at 4pm UK time with no late applications. Under RCEM’s 2027 fee schedule, UK Theory exams cost GBP 444 (Member) or GBP 543 (Non-Member) and International Theory exams cost GBP 502 (Member) or GBP 630 (Non-Member); UK OSCEs cost GBP 606 (Member) or GBP 702 (Non-Member) and International OSCEs cost GBP 1,161 (Member) or GBP 1,392 (Non-Member), with local taxes assessed by the candidate’s country of residence rather than exam location (eligible NHS England resident doctors working toward CCT may also claim reimbursement for their first two approved sittings taken on or after 1 April 2026 through their employer). Results and downloadable letters release on RCEM accounts five to eight weeks after the exam (never by phone or email), followed within one week by detailed station/curriculum feedback letters. Candidates are limited to six attempts per MRCEM component and four per FRCEM component under GMC rules, alongside seven-year currency windows across each progression stage. This summary provides general educational guidance, not UK medical registration, tax, or immigration advice — confirm active 2027–2028 dates, fees, and GMC requirements directly on rcem.ac.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCEM — Examinations Overview (MRCEM & FRCEM Structure)',
        url: 'https://rcem.ac.uk/rcem-examinations/',
      },
      {
        label: 'RCEM — MRCEM Exams (Primary, SBA & OSCE Format, Surpass Centres, OSCE Locations & Standard Setting)',
        url: 'https://rcem.ac.uk/mrcem-exams/',
      },
      {
        label: 'RCEM — FRCEM Exams (SBA & London-Only OSCE Format, Resuscitation Station Rule & Standard Setting)',
        url: 'https://rcem.ac.uk/frcem-exams/',
      },
      {
        label: 'RCEM — Exam Eligibility and Currency (GMC Requirements, Experience Table & Seven-Year Currency)',
        url: 'https://rcem.ac.uk/exam-eligibility-and-adjustments/',
      },
      {
        label: 'RCEM — Exam Calendar & Fees (2026–2028 Dates, 2027 GBP Fees, NHS Reimbursement & International Tax)',
        url: 'https://rcem.ac.uk/exam-calendar-fees/',
      },
      {
        label: 'RCEM — Additional Attempts (6 MRCEM & 4 FRCEM Limits, Chief Examiner & Neurodiverse Pathways)',
        url: 'https://rcem.ac.uk/additional-attempts/',
      },
      {
        label: 'RCEM — Results, Feedback and Awarding (Domain-Based 160-Mark OSCE Scale & Feedback Letters)',
        url: 'https://rcem.ac.uk/results-feedback-and-awarding/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'nbeo-usa',
    slug: 'nbeo-usa',
    shortName: 'NBEO',
    fullName:
      'National Board of Examiners in Optometry Licensure Examinations (Part I ABS, Part II PAM/TMOD & Part III PEPS)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Board of Examiners in Optometry (NBEO)',
    frequency:
      'Scheduled national administrations across the academic year for computer-based Part I ABS and Part II PAM/TMOD at Pearson testing centers (with Part I ABS student eligibility starting in the March third-year sitting) and scheduled clinical appointments for Part III PEPS at NBEO’s National Center of Clinical Testing in Optometry (NCCTO)',
    mode: 'online',
    duration:
      'Three-part core licensure sequence: Part I ABS is a one-day computer-based exam of 370 items (350 scored + 20 pre-test) across two 4-hour sessions (185 items each, plus a 15-minute tutorial/NDA and optional 45-minute break); Part II PAM/TMOD is a one-day computer-based exam of 350 case-based items (including ~120 embedded TMOD items) across two 3.5-hour sessions of 175 items each (standalone TMOD is 120 items in one session); Part III PEPS evaluates clinical skills and patient encounters in person at the NCCTO',
    totalMarks:
      'Equated across forms (not graded on a curve): Part I ABS and Part II PAM scores are converted to a 100 to 900 scale with anything above 300 passing (Part II PAM issues both an overall PAM score/decision and a separate TMOD breakout score/decision); Part III PEPS reports pass/fail without scale scores (failing candidates receive proximity feedback)',
    eligibility:
      'Entry-into-the-profession exams (Part I ABS, Part II PAM/TMOD, Part III PEPS, ISE, and LSPE) serve optometric licensure candidates in three categories: (1) Student candidates enrolled in a professional optometric degree program with Accreditation Council on Optometric Education (ACOE) status of Accredited, Accredited with Conditions, or Preliminary Approval may sit Part I ABS starting with the March administration of their third professional year and Part II PAM/TMOD, Part III PEPS, ISE, and LSPE during their academic year of graduation (with institutional confirmation); (2) Graduate candidates from an ACOE Accredited or Accredited with Conditions program; and (3) Sponsored candidates (non-ACOE students or graduates) sponsored directly by a state optometry licensure board or an eligible ACOE optometric program. Under NBEO’s Six-Time Limit Policy, candidates must pass each entry-into-the-profession exam within six attempts (embedded and standalone TMOD attempts combine; Part III CSE and PEPS attempts combine); after six attempts, candidates may submit at most one Board Committee petition (USD 300 non-refundable fee) with an ACOE Chief Academic/Executive Officer sponsor and remediation plan. Passing scores may not be retaken without a written state board request or notarized affidavit and NBEO exception.',
    websiteUrl: 'https://optometry.org/exams/',
    costUsd:
      'NBEO rates for examinations administered beginning August 2026: Part I ABS USD 1,490; Part II PAM USD 1,490; Part III PEPS USD 1,490; standalone TMOD USD 630; ISE USD 350; LSPE Laser Section USD 1,270; LSPE Surgical Section USD 1,270; ACMO USD 1,100 (USD 670 in residency); Remote Online State Law Exam (OSLE) USD 45 (non-refundable); Late Registration Fee USD 400 (non-refundable)',
    descriptionEn:
      'NBEO is the three-part US national optometry licensure examination series administered by the National Board of Examiners in Optometry. Used by state optometry licensing boards across the United States, the core sequence comprises Part I Applied Basic Science (ABS — 350 scored plus 20 unscored pre-test items over two 4-hour Pearson computer-based sessions, including 10–15% multiple-response items with no partial credit), Part II Patient Assessment and Management with embedded Treatment and Management of Ocular Disease (PAM/TMOD — 350 case-based items over two 3.5-hour Pearson sessions generating separate PAM and TMOD pass/fail decisions, plus a 120-item standalone TMOD option), and Part III Patient Encounters and Performance Skills (PEPS — simulated-live clinical encounters at NBEO’s National Center of Clinical Testing in Optometry, NCCTO). NBEO also administers scope-of-practice and specialty exams including the Injection Skills Examination (ISE), Laser and Surgical Procedures Examination (LSPE), Remote Online State Law Exam (OSLE), and Advanced Competence in Medical Optometry (ACMO). Under NBEO’s fee schedule effective August 2026, Parts I, II, and III each cost USD 1,490, standalone TMOD costs USD 630, and non-refundable late registration adds USD 400 (with full refund on written withdrawal at least 30 days prior, 20% service fee 14–29 days prior, and forfeiture inside 14 days). Part I and Part II scores scale from 100 to 900 (above 300 passes) and post online roughly seven weeks after administration, while Part III PEPS/ISE/LSPE results release in the first full week two months after testing. Candidates are capped at six attempts per exam under NBEO’s Six-Time Limit Policy. This summary provides general educational guidance, not U.S. state optometry licensure or immigration advice — confirm state board requirements and current exam calendars directly on optometry.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NBEO — Exam Information Hub (Parts I–III, ISE, LSPE, OSLE & ACMO)',
        url: 'https://optometry.org/exams/',
      },
      {
        label: 'NBEO — Part I ABS (370 Items, Two 4-Hour Pearson Sessions & Item Format)',
        url: 'https://optometry.org/exams/part-i-abs/',
      },
      {
        label: 'NBEO — Part II PAM/TMOD (350 Case Items, Two 3.5-Hour Sessions & Standalone 120-Item TMOD)',
        url: 'https://optometry.org/exams/part-ii-pam-tmod/',
      },
      {
        label: 'NBEO — Part III PEPS (Simulated-Live Patient Encounters at NCCTO)',
        url: 'https://optometry.org/exams/part-iii-peps/',
      },
      {
        label: 'NBEO — Exam Fees (Rates Effective Beginning August 2026)',
        url: 'https://optometry.org/exams/exam-fees/',
      },
      {
        label: 'NBEO — Exam Policies & Eligibility (ACOE Eligibility, Six-Time Limit & Withdrawal Rules)',
        url: 'https://optometry.org/exams/exam-policies-eligibility/',
      },
      {
        label: 'NBEO — Scoring & Reporting (100–900 Scale, >300 Pass & Score Release Timelines)',
        url: 'https://optometry.org/exams/scoring-reporting/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'ndaeb-canada',
    slug: 'ndaeb-canada',
    shortName: 'NDAEB',
    fullName:
      'National Dental Assisting Examining Board Theory Examination and Clinical Practice Evaluation (CPE)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'National Dental Assisting Examining Board (NDAEB)',
    frequency:
      'Four scheduled Theory Exam sessions in 2027 (Mar 23–25, Jun 23–25, Sep 22–24, and Dec 8–10, 2027; registration opens Jan 4, 2027 at 10:00 a.m. ET for all four 2027 sittings on one form); Clinical Practice Evaluation (CPE) runs 3–4 times annually at up to nine Canadian sites plus year-round registration at the Ottawa Innovation and Testing Centre',
    mode: 'online',
    duration:
      'Three-day scheduled Canadian Theory Exam sittings (delivered at Canadian exam sites or offsite online remote proctoring if a preferred site is unavailable) plus the hands-on nine-skill Clinical Practice Evaluation (CPE) required for non-registered program graduates; confirm individual sitting duration in the current NDAEB Candidate Handbook',
    totalMarks:
      'Pass/fail national NDAEB Certificate awarded upon completing the Theory Examination (and all nine standardized clinical skills in the CPE Part I for graduates of non-registered/non-CDAC programs under NDAEB’s January 1, 2026 policy); confirm detailed scoring blueprints in the NDAEB Candidate Handbook',
    eligibility:
      'Applicants must be qualified as intra-oral (Level II) dental assistants through formal education covering 15 mandatory competencies (chairside Level I assisting, dental radiographs, oral hygiene instruction, oral-health nutritional counseling, dental dam, coronal polishing, anti-cariogenic agents, study-model impressions, matrix/wedges, treatment liners/acid etch/bonding, pit and fissure sealants, desensitizing agents, topical anaesthetic, vital tooth whitening with trays, and suture removal). Current students may apply before graduation with a school letter confirming course completion prior to the exam date; missing skills require formal upgrading at an eligible program. Effective January 1, 2026, candidates who have not graduated from a Commission on Dental Accreditation of Canada (CDAC)-accredited program are non-registered program graduates and must complete the CPE (Part I) before gaining eligibility for the Theory Examination (Part II) (existing registered non-accredited Canadian programs remain bridged until December 31, 2030, after which CDAC accreditation is mandatory from January 1, 2031). Neither the Theory Exam nor the CPE is available outside Canada. Candidates seeking a fourth Theory Exam attempt without re-completing a full educational program must submit a Fourth Remedial Examination Attempt request with a remediation plan, supporting documents, and CAD 50 fee.',
    websiteUrl: 'https://ndaeb.ca/theory-exam/',
    costUsd:
      'Effective January 1, 2027 (CAD): Theory Exam CAD 750 March sitting (CAD 650 exam + CAD 100 non-refundable application) or CAD 795 June sitting onward (CAD 695 + CAD 100; identical rewrite fees; Fourth Remedial Attempt request CAD 50; withdrawal >=15 days prior CAD 210); CPE full 9-skill session CAD 1,785 Ottawa Innovation & Testing Centre or CAD 1,795 national sites (includes CAD 100 application; <=4-skill retake CAD 365/skill + CAD 100; >=5 skills pays full fee); Non-Registered Credential Assessment CAD 375 (non-refundable)',
    descriptionEn:
      'NDAEB is Canada’s national dental assisting credentialing examination pathway administered by the National Dental Assisting Examining Board. Although NDAEB is an examining board rather than a licensing regulator, all Canadian Dental Assisting Regulatory Authorities (CDARA) outside Quebec require initial dental assistant registrants to hold the NDAEB certificate; in Ontario (where dental assisting is unregulated), the Royal College of Dental Surgeons of Ontario (RCDSO) requires dentists to assign Level II duties to NDAEB certificate holders (separate provincial HARP X-ray certification also applies), while Quebec and the three territories do not regulate dental assisting. Effective January 1, 2026, candidates who did not graduate from a CDAC-accredited program must complete the hands-on nine-skill Clinical Practice Evaluation (CPE, Part I — covering digital radiographs, study-model impressions, dental dam, coronal polishing, treatment liner, matrix band/wedge, topical fluoride gel, pit and fissure sealant, and topical anesthetic) before sitting the Theory Examination (Part II), with existing registered non-accredited Canadian programs bridged through December 31, 2030. Neither exam is offered outside Canada. In 2027, Theory Exam registration opens January 4, 2027 (10:00 a.m. ET) for four sessions — March 23–25 (deadline Feb 1), June 23–25 (May 3), September 22–24 (Jul 30), and December 8–10 (Oct 18, 4:30 p.m. ET) — costing CAD 750 in March and CAD 795 from June onward, while the full CPE costs CAD 1,785 in Ottawa or CAD 1,795 at national sites (plus CAD 375 credential assessment for non-registered program graduates). This summary provides general educational guidance, not Canadian provincial licensure or immigration advice — confirm provincial CDARA requirements and current Candidate Handbooks directly on ndaeb.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NDAEB — Theory Exam (Canadian Sites, January 1, 2026 CPE-First Policy & 2031 CDAC Transition)',
        url: 'https://ndaeb.ca/theory-exam/',
      },
      {
        label: 'NDAEB — Theory Exam Schedule (2027 Session Dates & Application Deadlines)',
        url: 'https://ndaeb.ca/theory-exam/theory-exam-schedule/',
      },
      {
        label: 'NDAEB — Clinical Practice Evaluation (9 Clinical Skills & Canadian CPE Sites)',
        url: 'https://ndaeb.ca/clinical-practice-evaluation/',
      },
      {
        label: 'NDAEB — Schedule of Fees (Effective January 1, 2027 Theory, CPE & Assessment Fees)',
        url: 'https://ndaeb.ca/fees/',
      },
      {
        label: 'NDAEB — Registered Program Graduates (15 Mandatory Level II Intra-Oral Skills)',
        url: 'https://ndaeb.ca/graduates-of-registered-programs/',
      },
      {
        label: 'NDAEB — Registration & Licensure (Provincial CDARA Requirements, Ontario RCDSO/HARP & Quebec/Territories)',
        url: 'https://ndaeb.ca/registration-licensure/',
      },
      {
        label: 'NDAEB — Request for Consideration of a Fourth Remedial Examination Attempt',
        url: 'https://ndaeb.ca/theory-exam/request-for-consideration-of-a-fourth-remedial-examination-attempt-form/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'fracgp-australia',
    slug: 'fracgp-australia',
    shortName: 'FRACGP',
    fullName:
      'Fellowship of the Royal Australian College of General Practitioners Examinations (AKT, KFP & CCE)',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Royal Australian College of General Practitioners (RACGP)',
    frequency:
      'Two exam cycles per year (semester 1 and semester 2; no late enrolments): 2027.1 AKT Jan 15, KFP Jan 16, CCE Jun 18–20, 2027; 2027.2 AKT Jul 2, KFP Jul 3, CCE Nov 12–14, 2027',
    mode: 'both',
    duration:
      'Three Fellowship segments: paper-based Applied Knowledge Test (AKT, 150 single best answer questions) and paper-based Key Feature Problem (KFP, 70 unrelated multiple selection questions) on consecutive days, followed by the online Zoom Clinical Competency Exam (CCE — nine clinical cases [4 examiner case discussions + 5 role-player encounters], each 15 minutes plus 5 minutes reading time; transitioning from 2027.1 to a single allocated exam day instead of two weekends)',
    totalMarks:
      'AKT and KFP are auto-marked and standard-set by actively practicing Fellows (pass marks and raw scores are not published); candidates receive Pass or Fail plus a score band from F4 (lowest fail) to P4 (highest pass), alongside standardized GP examiner marking across all nine CCE clinical cases',
    eligibility:
      'Candidates must hold current Australian medical registration throughout the assessment process (disclosing any restrictions or changes) and satisfy exam eligibility under an approved RACGP pathway: Australian General Practice Training (AGPT), Remote Vocational Training Scheme (RVTS), Practice Experience Program (PEP-Standard or PEP-Specialist), or Fellowship Support Program (FSP). All enrolments undergo eligibility audits at the close of enrolment (ineligible applicants are automatically withdrawn with an AUD 100 withdrawal fee per segment). Passing both AKT and KFP is a mandatory prerequisite for undertaking the CCE (candidates enrolled in CCE while awaiting AKT/KFP results are automatically withdrawn with a full refund if unsuccessful). Candidates have six enrolments over three years (excluding approved leave or suspended candidacy semesters) to pass all three Fellowship exam segments; failing to complete within these limits ends FRACGP eligibility.',
    websiteUrl:
      'https://www.racgp.org.au/education/fracgp-exams/fellowship-exams/akt-and-kfp-exams',
    costUsd:
      '2027.1 RACGP published fees (AUD; 2027.2 fees TBC): AKT AUD 2,868, KFP AUD 2,868, CCE AUD 5,866; withdrawal >=20 business days before exam refunds fee minus AUD 100 per segment (non-refundable thereafter)',
    descriptionEn:
      'FRACGP is the three-segment Australian general practice Fellowship examination series run by the Royal Australian College of General Practitioners. Leading to Fellowship of the RACGP (FRACGP), the assessment sequence pairs two paper-based written examinations — the Applied Knowledge Test (AKT, 150 single best answer questions) and the Key Feature Problem exam (KFP, 70 unrelated multiple selection questions), both completed on computer-readable bubble sheets using RACGP-supplied pens — with the online Zoom Clinical Competency Exam (CCE). The CCE assesses nine clinical cases (four case discussions with an examiner and five clinical encounters with a role-player, each 15 minutes plus 5 minutes reading time) and transitions from the 2027.1 cycle to single-day completion (candidates allocated one day within a three-day window rather than two consecutive weekends). The 6th edition RACGP curriculum and syllabus remains current across both 2027.1 and 2027.2 assessments. Published 2027.1 fees are AUD 2,868 each for AKT (15 January 2027) and KFP (16 January 2027) and AUD 5,866 for CCE (18–20 June 2027, enrolments 18 February–22 March 2027), with 2027.2 dates set for 2–3 July (AKT/KFP) and 12–14 November 2027 (CCE, fees TBC) and no late enrolments accepted. Written results are issued as Pass/Fail plus a band from F4 to P4 without raw scores or published pass marks. Candidates must maintain current Australian medical registration, pass AKT and KFP before sitting CCE, and complete all three segments within six enrolments across three years. This summary provides general educational guidance, not Australian medical registration or migration advice — confirm pathway rules, 2027.2 fees, and Fellowship Exam Handbooks directly on racgp.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RACGP — Applied Knowledge Test (AKT) and Key Feature Problem (KFP) Exams (Format, Paper Delivery & F4–P4 Bands)',
        url: 'https://www.racgp.org.au/education/fracgp-exams/fellowship-exams/akt-and-kfp-exams',
      },
      {
        label: 'RACGP — Clinical Competency Exam (CCE) (Zoom Delivery, 9 Cases & 2027.1 Single-Day Shift)',
        url: 'https://www.racgp.org.au/education/fracgp-exams/fellowship-exams/clinical-competency-exam',
      },
      {
        label: 'RACGP — Exam Dates and Enrolments (2027.1 & 2027.2 Schedule, AUD Fees & Special Arrangements)',
        url: 'https://www.racgp.org.au/education/fracgp-exams/sitting-your-exams/exam-dates-and-enrolments',
      },
      {
        label: 'RACGP — Eligibility, Withdrawals and Candidacy (Pathways, Australian Registration & 3-Year / 6-Enrolment Limit)',
        url: 'https://www.racgp.org.au/education/fracgp-exams/sitting-your-exams/eligibility-withdrawals-and-candidacy',
      },
      {
        label: 'RACGP — Planning for Your Exam (6th Edition 2027 Syllabus & Free Preparation Toolkit)',
        url: 'https://www.racgp.org.au/education/fracgp-exams/exam-resources/planning-for-your-exam',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'edir-europe',
    slug: 'edir-europe',
    shortName: 'EDiR',
    fullName: 'European Diploma in Radiology (EDiR)',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'European Board of Radiology (EBR)',
    frequency:
      'Multiple scheduled sittings throughout 2027 across Europe and international centres (including Barcelona Jan & Jul, Dubai Jan, Poland Jan/May/Sep, ECR 2027 Mar, Chennai & New Delhi Mar & Nov, Stockholm Mar, Madrid Apr, Munich Apr & Sep, and Ankara May)',
    mode: 'online',
    duration:
      '275 minutes (4 hours 35 minutes) of computer-based testing across three components on one exam day, separated by 15-minute breaks: 78 Multiple Response Questions (95 minutes), 24 Short Cases (90 minutes), and 10 Clinically Oriented Reasoning Evaluation (CORE) cases (90 minutes)',
    totalMarks:
      'Two separately passed parts with no negative marking: Part 1 Weighted Written Score (70% MRQs [1 pt each] + 30% Short Cases; pass mark = Mean minus 1 SD, typically ~53%, bounded at 50% min / 60% max) and Part 2 CORE (10 cases x 10 pts; pass mark = Mean minus 1 SD, typically ~58%, bounded at 55% min / 70% max, plus >=8/10 cases completed, >=50% scoring >=5 pts, <=1 mandatory-case unsafe score subject to review, and <=2 cases <=1.5 pts)',
    eligibility:
      'Open to licensed radiologists with over four years of training/supervised professional experience and radiology residents in at least their fifth year of national radiology training at the time of the examination. Candidates must hold active membership of the relevant national radiological society AND European Society of Radiology (ESR) full, corresponding, or in-training membership during the examination year, and submit English documentation (proof of training / Certificate of Completion of Training, proof of supervised staff experience if training was under five years, proof of active national society membership, and passport scan) with full payment before the closing deadline. Certain partnered sittings carry society-specific rules (such as TRD exclusivity in Ankara or special conditions for PLTR, SERAM, and IRIA members).',
    websiteUrl: 'https://www.myebr.org/edir',
    costUsd:
      'Standard EBR fee: EUR 500 for full ESR members and ESR members in training (with active national radiological society membership) or EUR 1,100 for corresponding ESR members; selected 2027 international venues add local organisational fees (Dubai EUR 1,100 all ESR members + USD 140 onsite TEPTH fee; Chennai & New Delhi INR 30,000 local fee)',
    descriptionEn:
      'EDiR is the European Diploma in Radiology, an international postgraduate certification administered by the European Board of Radiology (EBR). Officially and fully endorsed by the European Union of Medical Specialists (UEMS) and the European Society of Radiology (ESR), EDiR benchmarks general radiology knowledge and clinical competence against the ESR European Training Curriculum (Level I–II) across 13 subspecialty categories (abdominal, breast, cardiac, chest/thorax, head and neck, imaging physics/radiation safety, imaging pharmacology, interventional and vascular, management, musculoskeletal, paediatrics, urogenital, and neuroradiology). The single-day computer-based examination consists of 78 Multiple Response Questions (95 minutes), 24 Short Cases (90 minutes), and 10 Clinically Oriented Reasoning Evaluation (CORE) cases (90 minutes) with 15-minute breaks between components and no negative marking. Candidates must pass both Part 1 (Weighted Written Score: 70% MRQs + 30% Short Cases, pass mark bounded 50%–60%) and Part 2 (CORE, pass mark bounded 55%–70% plus minimum case-completion and patient-safety rules); individual score reports arrive within 27 calendar days, and score enquiries/appeals apply only to the CORE section. EDiR holds official equivalence with the Polish, Dutch, and Flemish national board examinations, the written component of the Croatian and Slovenian national boards, and the image interpretation section of the Finnish national examination, alongside recognition by IRIA (India) and PMC (Pakistan). Standard fees are EUR 500 for full and in-training ESR members or EUR 1,100 for corresponding ESR members (non-refundable after closing; force majeure reassignment allows at most two consecutive postponements in the same year), with venue-specific local fees in Dubai (USD 140) and India (INR 30,000). This summary provides general educational guidance, not European medical registration or visa advice — confirm active 2027 dates, membership prerequisites, and national board rules directly on myebr.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EBR — European Diploma in Radiology (EDiR) Overview (UEMS & ESR Endorsement)',
        url: 'https://www.myebr.org/edir',
      },
      {
        label: 'EBR — All About the Examination (3 Components, WWS/CORE Scoring, Unsafe-Case Rules & Appeals)',
        url: 'https://www.myebr.org/edir/all-about-the-examination',
      },
      {
        label: 'EBR — Examination Calendar (2027 European & International Dates and Local Venue Fees)',
        url: 'https://www.myebr.org/edir/examination-calendar',
      },
      {
        label: 'EBR — Application Guide (5th-Year Training Eligibility, Documentation & EUR 500/1,100 Fees)',
        url: 'https://www.myebr.org/edir/our-guide-for-your-application',
      },
      {
        label: 'EBR — EDiR FAQs (Component Timings, 13 Subspecialties, National Equivalence & 27-Day Results)',
        url: 'https://www.myebr.org/edir/faqs',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'icmai-cma-india',
    slug: 'icmai-cma-india',
    shortName: 'ICMAI CMA',
    fullName:
      'Cost and Management Accountancy Examinations (ICMAI CMA Foundation, Intermediate & Final)',
    region: 'india',
    domain: 'management',
    conductingBody: 'The Institute of Cost Accountants of India (ICMAI)',
    frequency:
      'Held twice yearly in June and December; course admission cut-offs are 31 January (for June exam) and 31 July (for December exam) of the same calendar year, with coaching enrolment required at least 4 months before the exam month',
    mode: 'offline',
    duration:
      'Three progressive levels under Syllabus 2022 (20 papers total): Foundation comprises 4 papers in two 2-hour offline OMR sessions on one day (10:00–12:00 and 14:00–16:00 IST, 50 MCQs per paper); Intermediate (8 papers across Groups I & II) and Final (8 papers across Groups III & IV) are 3-hour offline centre-based written papers held on alternate dates per group (Final 10:00–13:00 IST; Intermediate 14:00–17:00 IST)',
    totalMarks:
      'Foundation carries 400 marks (4 papers x 100 marks; 50 MCQs x 2 marks per paper, no negative marking); Intermediate carries 800 marks (8 papers x 100 marks across 2 groups); Final carries 800 marks (7 core papers + 1 chosen elective P20A/P20B/P20C x 100 marks across 2 groups)',
    eligibility:
      'Foundation requires passing Class 10 or equivalent from a recognised Board or Institution, and passing Senior Secondary School (10+2) from a recognised Board (or a Central Government-recognised equivalent, the National Diploma in Commerce from AICTE or an AICTE-authorised State Board of Technical Education, or the Diploma in Rural Service from the National Council of Rural Higher Education); students may also take provisional admission to Foundation with 36 months to convert to regular status, and Foundation exemptions apply to candidates who passed ICSI Foundation, ICAI Intermediate, or Intermediate direct-entry qualifications. Intermediate requires 10+2 plus ICMAI Foundation, OR CAT Foundation (Entry Level) Part I, OR a recognised university degree (any discipline other than music, dancing, photography, painting, sculpture and the like), OR pursuing Engineering after completing 2nd year / Semester IV or qualified Engineers (candidates awaiting degree results get 18 months provisional status). Candidates must complete mandatory Postal or Oral Coaching (enrolling at least 4 months before exams; foreign students must take Postal Coaching only; Oral Coaching spans 4 months with >=240 lecture hours of 45 minutes per group and a 40% minimum per subject in coaching tests) to earn a Coaching Completion Certificate. Practical training starts from the Intermediate level.',
    websiteUrl: 'https://icmai.in/ClntStudents/Overview',
    costUsd:
      'Examination fees (online form free; late fee INR 500): Foundation INR 1,500 inland / USD 100 overseas; Intermediate INR 1,500 (1 group) or INR 2,800 (2 groups) inland / USD 100 or USD 150 overseas; Final INR 1,800 (1 group) or INR 3,200 (2 groups) inland / USD 100 or USD 150 overseas. Separate Course Tuition Fees (subject to GST): Foundation INR 6,000 (USD 250), Intermediate INR 23,100 (USD 1,100), Final INR 25,000 (USD 800); Practical Training registration INR 2,500 (USD 40)',
    descriptionEn:
      'ICMAI CMA is India’s three-level Cost and Management Accountancy examination series conducted by The Institute of Cost Accountants of India. Established as a statutory body under an Act of Parliament with headquarters in New Delhi and Directorate of Studies in Kolkata, ICMAI conducts Foundation, Intermediate, and Final examinations twice yearly in June and December under Syllabus 2022 across Indian examination centres and three overseas centres (Bahrain, Dubai, and Muscat). All exam applications and payments are submitted online only, while testing is offline centre-based: Foundation uses offline OMR sheets on a single day (four 100-mark papers of 50 MCQs each, two marks per question, no negative marking), whereas Intermediate (Groups I–II, Papers 5–12) and Final (Groups III–IV, Papers 13–19 plus one selected elective Paper 20A/20B/20C) consist of 3-hour papers scheduled on alternate dates per group. Per ICMAI’s published fee structure and December 2026 notifications, inland examination fees are INR 1,500 for Foundation, INR 1,500 (one group) or INR 2,800 (both groups) for Intermediate, and INR 1,800 (one group) or INR 3,200 (both groups) for Final (overseas: USD 100 single group / Foundation or USD 150 both groups; late fee INR 500 during the late window), separate from Postal/Oral course tuition fees (INR 6,000 Foundation, INR 23,100 Intermediate, INR 25,000 Final, subject to GST). ICMAI reports UGC recognition of the CMA qualification as equivalent to a postgraduate degree, UK ENIC recognition as equivalent to a Master’s degree in the UK and UAE, and reciprocal exemption/MoU frameworks with IGNOU, ICSI, ACCA (UK), IPA (Australia), and CISI (UK). This summary provides general educational guidance, not Indian statutory practice or tax advice — confirm active June/December 2027 timetables, passing regulations, and practical training requirements directly on icmai.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ICMAI — Examination Directorate Overview (Notifications, Centres & Exam Governance)',
        url: 'https://icmai.in/ClntStudents/Overview',
      },
      {
        label: 'ICMAI — CMA Course Eligibility (Foundation, Direct-Entry Intermediate & Provisional Conversion Windows)',
        url: 'https://icmai.in/ClntStudents/CourseEligibility',
      },
      {
        label: 'ICMAI — Course Duration & Delivery (Postal vs Oral Coaching, 4-Month Rule & 240 Lecture Hours)',
        url: 'https://icmai.in/ClntStudents/CourseDurationDelivery',
      },
      {
        label: 'ICMAI — Examination Guidelines (100-Mark Written Paper Structure & Compulsory Question Rules)',
        url: 'https://icmai.in/ClntStudents/ExaminationGuidelines',
      },
      {
        label: 'ICMAI — Amalgamated Fees Structure (Annexure IX, Tuition, Exam, Training & Denovo Fees, PDF)',
        url: 'https://cdn.icmai.in/upload/students/CMA_Couse_fees.pdf',
      },
      {
        label: 'ICMAI — Foundation Examination Time Table & Programme (Syllabus 2022 OMR Pattern & Centres, PDF)',
        url: 'https://cdn.icmai.in/upload/students/DECEMBER_2026_FOUNDATION_20260813143427.pdf',
      },
      {
        label: 'ICMAI — Intermediate & Final Examination Time Table & Programme (Syllabus 2022 Papers 5–20 & Fees, PDF)',
        url: 'https://cdn.icmai.in/upload/students/December_2026_Inter_Final_20260813143653.pdf',
      },
      {
        label: 'ICMAI — CMA Profile (Statutory Status, Syllabus 2022 Papers, Jan 31/Jul 31 Admission Cut-Offs & MoUs, PDF)',
        url: 'https://cdn.icmai.in/upload/students/CMA_Profile_2024.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
