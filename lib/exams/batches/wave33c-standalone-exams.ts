import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 33C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 279 -> 285 exams):
 *   1. frcophth-uk     — Fellowship of the Royal College of Ophthalmologists (FRCOphth) [UK & Ireland]
 *   2. nbdhe-usa       — National Board Dental Hygiene Examination (NBDHE) [USA]
 *   3. cmre-canada     — Canadian Midwifery Registration Examination (CMRE) [Canada]
 *   4. franzcr-anz     — Fellowship of the Royal Australian and New Zealand College of Radiologists (FRANZCR) Examinations [Australia & New Zealand]
 *   5. ebo-febo-europe — European Board of Ophthalmology Diploma Examination (FEBO) [Europe & UK/Ireland]
 *   6. icai-ca-india   — ICAI Chartered Accountancy Examinations (Foundation, Intermediate & Final) [India]
 *
 * Every fact, statutory citation, fee, timetable, attempt cap, eligibility rule, and URL was
 * verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official Tier-1 regulator HTML & PDF sources on 2026-12-15.
 */
export const WAVE33C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'frcophth-uk',
    slug: 'frcophth-uk',
    shortName: 'FRCOphth',
    fullName:
      'Fellowship of The Royal College of Ophthalmologists (FRCOphth) Examinations',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of Ophthalmologists (RCOphth)',
    frequency:
      'Multiple scheduled diets annually across UK and overseas centres (e.g., 2027 calendar includes Part 1 FRCOphth on 20 Jan 2027 plus further 2027 online sittings; Refraction Certificate in Singapore [11–12 Jan 2027] and Dubai [22–23 Mar 2027]; Part 2 Oral in Singapore [15–16 Jan 2027], Dubai [19–20 Mar 2027], and Eastbourne UK [12–16 Apr 2027]; Part 2 Written typically held twice annually)',
    mode: 'both',
    duration:
      'Four sequential components: Part 1 FRCOphth has two 2-hour online-proctored MCQ papers (90 questions each, sat on the same day with a 1-hour break); Refraction Certificate is an in-person 10-station timed OSCE using real patients and retinoscopy simulators; Part 2 Written has two 90-question MCQ papers sat online on the same day; Part 2 Oral comprises a 5-station Structured Viva (10 minutes per station) and a 6-station OSCE (five 20-minute clinical stations plus one 10-minute communication skills station)',
    totalMarks:
      'Criterion-referenced pass marks set in advance via the Ebel method for Part 1 and Part 2 Written (Part 2 Written requires the pass mark plus one standard error of measurement). Part 2 Oral sets separate pass marks for the Structured Viva and OSCE (both must be passed; limited cross-compensation applies if passing OSCE and overall mark while marginally within 1 SEM on Viva, never vice versa). Candidates passing Part 1 and Part 2 Written earn the CertRCOphth post-nominal; FRCOphth is awarded upon completing all four components, and College membership is required to use the FRCOphth post-nominals',
    eligibility:
      'Part 1 FRCOphth is open to medically qualified doctors holding a medical qualification approved by the UK General Medical Council (GMC) or Irish Medical Council (IMC) (no prior ophthalmology experience required; UK Ophthalmic Specialist Training [OST] trainees must pass before entering year 3). Refraction Certificate requires a GMC/IMC-approved medical qualification, an attested degree from a medical school listed in the World Directory of Medical Schools, or eligible optometrist qualification (optometrists registered with the UK General Optical Council [GOC] in the past five years are exempt; OST trainees must pass before year 4). Part 2 Written requires passing Part 1 (intended for OST years 4–7 or equivalent ophthalmology experience). Part 2 Oral requires passing Part 1, Refraction Certificate, and Part 2 Written (OST trainees must pass both Part 2 components by mid-ST6). Attempt caps: maximum 6 attempts for Part 1 and Refraction Certificate (pre-August 2013 Part 1 attempts excluded) and maximum 4 attempts for Part 2 Written and Part 2 Oral, with at most ONE additional attempt permitted after reaching the cap upon submitting evidence of additional educational experience, supervisor support, and a completed Personal Development Plan (PDP).',
    websiteUrl: 'https://www.rcophth.ac.uk/exams/rcophth-exams/',
    costUsd:
      '2027 RCOphth Exam Fees (all fees include applicable taxes; Member / Non-member, GBP): Part 1 Written & Part 2 Written (UK & rest of world) GBP 762 / GBP 953 (Dubai GBP 838 / GBP 1,047; India GBP 941 / GBP 1,176); UK Refraction Certificate GBP 945 / GBP 1,181 (Singapore/Malaysia GBP 1,645 / GBP 2,056; Dubai GBP 1,727 / GBP 2,159; India GBP 1,461 / GBP 1,826; Egypt/Pakistan GBP 1,238 / GBP 1,548); UK Part 2 Oral GBP 1,465 / GBP 1,831 (Singapore/Malaysia GBP 3,273 / GBP 4,091; Dubai GBP 3,437 / GBP 4,296; India GBP 3,011 / GBP 3,764; Egypt/Pakistan GBP 2,552 / GBP 3,190)',
    descriptionEn:
      'FRCOphth is the Royal College of Ophthalmologists’ UK specialist examination spanning Part 1, Refraction Certificate, and Part 2 Written and Oral. Serving as the main professional qualification for ophthalmologists in the UK, Fellowship requires completing all four components, with College membership required to use the FRCOphth post-nominals (while passing Part 1 and Part 2 Written awards the Certificate of The Royal College of Ophthalmologists, CertRCOphth). Part 1 FRCOphth tests basic and clinical sciences relevant to the first two years of Ophthalmic Specialist Training (OST) across two 2-hour, 90-question online-proctored MCQ papers on one day (1-hour break), open to GMC- or IMC-approved medical graduates. The Refraction Certificate evaluates practical clinical retinoscopy and subjective refraction in a 10-station in-person OSCE (taken before or after Part 1; GOC-registered optometrists from the past five years are exempt). Part 2 Written tests applied clinical diagnosis and management via two 90-question online MCQ papers on one day (requiring Part 1 first), and Part 2 Oral assesses clinical reasoning, judgement, and communication through five 10-minute structured viva stations plus six OSCE stations (five 20-minute clinical stations and one 10-minute communication station with a simulated patient, ophthalmologist, and lay examiner). Under RCOphth’s 2027 fee schedule, UK Member/Non-member fees are GBP 762/GBP 953 for Part 1 or Part 2 Written, GBP 945/GBP 1,181 for Refraction Certificate, and GBP 1,465/GBP 1,831 for Part 2 Oral (with distinct centre tariffs for Singapore, Malaysia, Dubai, India, Egypt, and Pakistan). RCOphth caps attempts at six for Part 1 and Refraction Certificate and four for Part 2 Written and Oral, allowing at most one evidence-based additional attempt. Under RCOphth examination terms, withdrawals must be emailed before 17:00 on the closing date with no refunds thereafter except in documented exceptional circumstances (which incur a 20% administration charge plus a GBP 50 online provider cancellation charge for written exams), while cancelling a pre-booked duplicate sitting after passing incurs a 50% cancellation fee. This summary provides general educational guidance, not UK medical registration or immigration advice — confirm active diets, information packs, and OST regulations directly on rcophth.ac.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCOphth — RCOphth Exams Overview (FRCOphth Route & CertRCOphth)',
        url: 'https://www.rcophth.ac.uk/exams/rcophth-exams/',
      },
      {
        label: 'RCOphth — Exams Calendar (2027 UK & International Dates)',
        url: 'https://www.rcophth.ac.uk/exams/exams-calendar/',
      },
      {
        label: 'RCOphth — Part 1 FRCOphth Exam (2x90 MCQs, 2 Hours Each & Eligibility)',
        url: 'https://www.rcophth.ac.uk/exams/rcophth-exams/part-1-frcophth-exam/',
      },
      {
        label: 'RCOphth — Refraction Certificate (10-Station OSCE & GOC Exemption)',
        url: 'https://www.rcophth.ac.uk/exams/rcophth-exams/refraction-certificate/',
      },
      {
        label: 'RCOphth — Part 2 FRCOphth Written Exam (2x90 MCQs, Ebel + 1 SEM & CertRCOphth)',
        url: 'https://www.rcophth.ac.uk/exams/rcophth-exams/part-2-frcophth-written-exam/',
      },
      {
        label: 'RCOphth — Part 2 FRCOphth Oral Exam (5-Station Viva, 6-Station OSCE & Cross-Compensation)',
        url: 'https://www.rcophth.ac.uk/exams/rcophth-exams/part-2-frcophth-oral-exam/',
      },
      {
        label: 'RCOphth — 2027 Exam Fees Schedule (UK & Overseas Member / Non-Member GBP Tariffs, PDF)',
        url: 'https://www.rcophth.ac.uk/wp-content/uploads/2026/10/2027-exam-fees-1.pdf',
      },
      {
        label: 'RCOphth — Additional Examination Attempt Information (6/4 Attempt Caps & One Final Attempt, PDF)',
        url: 'https://www.rcophth.ac.uk/wp-content/uploads/2026/06/Additional-Examination-Attempt-Information-Updated-June-2026.pdf',
      },
      {
        label: 'RCOphth — Examinations Terms and Conditions (Withdrawal & Cancellation Policy, PDF)',
        url: 'https://www.rcophth.ac.uk/wp-content/uploads/2026/06/Examinations-Terms-and-Conditions.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'nbdhe-usa',
    slug: 'nbdhe-usa',
    shortName: 'NBDHE',
    fullName: 'National Board Dental Hygiene Examination (NBDHE)',
    region: 'usa',
    domain: 'medicine',
    conductingBody:
      'Joint Commission on National Dental Examinations (JCNDE) and ADA Department of Testing Services (DTS)',
    frequency:
      'Computer-based testing by appointment within a six-month eligibility window at authorized Pearson VUE test centers (one 45-day eligibility extension available per application for USD 150)',
    mode: 'online',
    duration:
      '9 hours total administration time (7 hours 30 minutes of active testing across two sessions, plus an optional 15-minute tutorial, optional 15-minute intra-session breaks, optional 30-minute break between sessions, and post-exam survey): Session One delivers 200 discipline-based items (3 hours 30 minutes) and Session Two delivers 150 case-based items across 12–15 patient cases (4 hours)',
    totalMarks:
      '350 multiple-choice items (some experimental unscored items indistinguishable from scored items; no penalty for guessing); criterion-referenced scoring with a minimum passing scale score of 75, reported strictly as Pass or Fail in 3–4 weeks via the candidate’s DENTPIN account (diagnostic performance information is supplied only on failing reports)',
    eligibility:
      'Candidates must register for a DENTPIN and qualify as either: (1) a current student in a dental hygiene program accredited by the Commission on Dental Accreditation (CODA) certified by the program director (or designee) as prepared in all NBDHE disciplines, (2) a graduate of a CODA-accredited dental hygiene program providing graduation verification, or (3) an eligible candidate educated outside a CODA-accredited program following the international verification procedures in the NBDHE Candidate Guide (subject to the USD 435 international processing fee). Candidates who have passed the NBDHE may not retake it unless required by a state board or regulatory agency. Under JCNDE’s Five Years/Five Attempts Eligibility Rule, candidates must pass within five years of their first attempt or within five attempts, whichever comes first, observing a minimum 60-day wait between unsuccessful attempts and a maximum of four administrations in any 12-month period; subsequent to the fifth year or fifth attempt, candidates may test once every six months after their most recent attempt.',
    websiteUrl: 'https://jcnde.ada.org/nbdhe',
    costUsd:
      'NBDHE 2026 Candidate Guide fees (USD, non-refundable & non-transferable): Examination Fee USD 600 (includes official results reporting to the candidate, three licensing jurisdictions selected at application, and the candidate’s CODA-accredited program); Processing Fee for International Candidates (non-CODA programs) USD 435; Eligibility Extension (45 days, one per application) USD 150; Additional Results Report Fee USD 55 per recipient',
    descriptionEn:
      'NBDHE is the Joint Commission on National Dental Examinations’ national written examination for dental hygiene licensure in the United States. Overseen by the JCNDE (an independent agency of the American Dental Association) in collaboration with the Department of Testing Services (DTS) and administered by appointment within a six-month eligibility window at authorized Pearson VUE test centers, the NBDHE is intended to fulfill or partially fulfill the written licensure examination requirement across U.S. states (with updated Test Specifications published for November 2026 implementation). The 350-item multiple-choice exam runs nine hours total (seven hours 30 minutes of active testing across Session One’s 200 discipline-based items in 3 hours 30 minutes and Session Two’s 150 patient-case items in 4 hours, with optional tutorial and scheduled breaks). Candidates create a personal DENTPIN to apply, pay USD 600 (covering official reporting to three licensing jurisdictions selected at application; candidates from non-CODA programs pay an additional USD 435 international processing fee, 45-day eligibility extensions cost USD 150, and extra jurisdiction reports cost USD 55 each), and receive Pass/Fail criterion-referenced results (minimum passing scale score of 75, no guessing penalty) within three to four weeks (with a 30-day window to request a results audit). Under JCNDE’s Five Years/Five Attempts Eligibility Rule, candidates must pass within five years of their first attempt or five attempts, whichever comes first, waiting at least 60 days between failed attempts (maximum four sittings in any 12-month period); subsequent to the fifth year or fifth attempt, candidates may test once every six months after their most recent attempt. This summary provides general educational guidance, not U.S. state dental hygiene licensure or immigration advice — confirm state board requirements and current fees directly on jcnde.ada.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'JCNDE / ADA — National Board Dental Hygiene Examination (NBDHE) Overview & Nov 2026 Updates',
        url: 'https://jcnde.ada.org/nbdhe',
      },
      {
        label: 'JCNDE / ADA — Prepare for the NBDHE (Pearson VUE Delivery & Official Resources)',
        url: 'https://jcnde.ada.org/nbdhe/nbdhe-prepare',
      },
      {
        label: 'JCNDE / ADA — Apply for the NBDHE (DENTPIN & Scheduling Steps)',
        url: 'https://jcnde.ada.org/nbdhe/nbdhe-apply',
      },
      {
        label: 'JCNDE / ADA — NBDHE Results (3–4 Week Turnaround, Pass/Fail & Audit Requests)',
        url: 'https://jcnde.ada.org/nbdhe/nbdhe-results',
      },
      {
        label: 'JCNDE / ADA — NBDHE 2026 Candidate Guide (USD 600/435 Fees, 350 Items, 9 Hours & 5-Year/5-Attempt Rule, PDF)',
        url: 'https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/nbdhe_candidate_guide.pdf',
      },
      {
        label: 'JCNDE / ADA — National Board Examinations Scoring FAQ (Minimum Passing Scale Score 75, PDF)',
        url: 'https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/scoring_nbde_faq.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'cmre-canada',
    slug: 'cmre-canada',
    shortName: 'CMRE',
    fullName: 'Canadian Midwifery Registration Examination (CMRE)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Midwifery Regulators Council (CMRC)',
    frequency:
      'Twice annually across Canada: 2027 exam dates are 12 May 2027 (registration 17 Feb–24 Mar 2027; withdrawal deadline 14 Apr 2027) and 27 October 2027 (registration 17 Jul–21 Aug 2027; withdrawal deadline 11 Sep 2027)',
    mode: 'online',
    duration:
      '4 hours 45 minutes exam length (5 hours 15 minutes total seat time including one 30-minute break halfway through): computer-based 180-item multiple-choice examination combining independent items and three-to-six-item clinical cases (slightly more than half set in out-of-hospital settings and the remainder in hospital settings), delivered via Meazure Learning’s secure platform with access to exam items in both English and French',
    totalMarks:
      '180 multiple-choice items aligned to the seven competency categories (80 competencies) in the Canadian Competencies for Midwives; passing scores are established via formal standard setting (so exact cut scores may vary slightly across forms), and Pass/Fail reports are distributed within six weeks (re-scoring may be requested within 14 days for CAD 75)',
    eligibility:
      'Open to Canadian-educated and internationally-educated midwives: Canadian-educated candidates must have completed or be enrolled in good standing in the final term of a Canadian Baccalaureate Midwifery Education Program approved or recognized by a provincial or territorial midwifery regulatory authority; internationally-educated candidates must be in good standing in the final stage of a regulator-approved Canadian bridging or assessment program. Candidates may retake the CMRE multiple times (paying the full exam fee each time), but after three sittings must provide evidence of additional relevant education to CMRC before re-registering. Under CMRC’s provincial registration requirements chart, CMRE is required for initial registration in British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Nova Scotia, and New Brunswick (as well as Nunavut via CMRE or unrestricted Canadian registration), whereas Quebec and Yukon list No for CMRE (confirm active provincial rules directly with each regulatory college).',
    websiteUrl: 'https://cmrc-ccosf.ca/registration-exam',
    costUsd:
      'CAD 992.50 for 2026 (payable via INTERAC e-transfer to the CMRE Administrator; CMRC notes the fee will increase by 5% annually in 2027); optional score re-scoring request within 14 days of results release: CAD 75; accommodation requests carry no fee (candidates cover supporting documentation costs)',
    descriptionEn:
      'CMRE is the Canadian Midwifery Registration Examination administered twice annually by the Canadian Midwifery Regulators Council across Canada. Designed to assess entry-level proficiency against the 80 competencies (seven competency categories) in the Canadian Competencies for Midwives, the computer-based 180-item multiple-choice exam is constructed and delivered with Meazure Learning in both English and French, mixing independent items and clinical cases with slightly more than half set in out-of-hospital care and the rest in hospital settings. For 2027, sittings are scheduled on 12 May 2027 (registration 17 February–24 March; withdrawal deadline 14 April) and 27 October 2027 (registration 17 July–21 August; withdrawal deadline 11 September). The 2026 cost-recovery fee is CAD 992.50 (scheduled to rise 5% annually in 2027), and Pass/Fail reports release within six weeks (formal re-scoring is available within 14 days for CAD 75). Eligible candidates include final-term students or graduates of approved Canadian baccalaureate midwifery programs and internationally educated midwives in the final stage of an approved Canadian bridging or assessment program; after three sittings, candidates must present evidence of additional relevant education before re-registering. CMRC’s initial registration requirements chart confirms CMRE is required in British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Nova Scotia, and New Brunswick (while Quebec and Yukon do not require it; provincial regulators may also set additional registration conditions). This summary provides general educational guidance, not Canadian provincial licensure or immigration advice — confirm current provincial registration rules and 2027 fees directly on cmrc-ccosf.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CMRC — Canadian Midwifery Registration Exam (2027 Dates, CAD 992.50 Fee, 3-Sitting Rule & Eligibility)',
        url: 'https://cmrc-ccosf.ca/registration-exam',
      },
      {
        label: 'CMRC — Midwifery Registration in Canada (Provincial & Territorial Regulatory Overview)',
        url: 'https://cmrc-ccosf.ca/registration',
      },
      {
        label: 'CMRC — Canadian Midwifery Regulators Directory',
        url: 'https://cmrc-ccosf.ca/links',
      },
      {
        label: 'CMRC — Requirements for Initial Registration as a Midwife in a Canadian Jurisdiction (Chart, PDF)',
        url: 'https://cmrc-ccosf.ca/sites/default/files/pdf/Registration%20Requirements%20Initial%202022.pdf',
      },
      {
        label: 'CMRC — Blueprint for the Canadian Midwifery Registration Examination (7 Categories / 80 Competencies, PDF)',
        url: 'https://cmrc-ccosf.ca/sites/default/files/pdf/CMRC%20Blueprint%20Condensed%20-Website_v4.pdf',
      },
      {
        label: 'CMRC — 2024 CMRE Technical Report (180 Items, Meazure Learning Delivery & Standard Setting, PDF)',
        url: 'https://cmrc-ccosf.ca/sites/default/files/pdf/2024%20CMRE%20Technical%20Report_final.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'franzcr-anz',
    slug: 'franzcr-anz',
    shortName: 'FRANZCR',
    fullName:
      'Fellowship of the Royal Australian and New Zealand College of Radiologists (FRANZCR) Examinations',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody:
      'Royal Australian and New Zealand College of Radiologists (RANZCR)',
    frequency:
      'Two Clinical Radiology sittings annually in 2027: Sitting 1 — Phase 2 Written 28–29 Jan 2027, Phase 1 (Anatomy & Applied Imaging Technology) 8–9 Apr 2027, Phase 2 OSCER 31 May–4 Jun 2027; Sitting 2 — Phase 2 Written 15–16 Jul 2027, Phase 1 7–8 Oct 2027, Phase 2 OSCER 8–12 Nov 2027 (Clifton venues in Australia, New Zealand & Singapore for written papers; face-to-face Sydney venue for OSCER)',
    mode: 'both',
    duration:
      'Progressive specialist clinical radiology examinations across Phase 1 and Phase 2: Phase 1 comprises two separate written papers (Anatomy and Applied Imaging Technology, sat on consecutive days); Phase 2 Written comprises Pathology (Day 1) plus Clinical Radiology MCQ and Case Reporting (Day 2); Phase 2 OSCER is a two-day capstone clinical examination consisting of seven 25-minute stations (four stations Day 1, three stations Day 2; ~8–10 cases per station across Abdominal, Neuroradiology/Head & Neck, Thoracic & Cardiovascular, Breast, Obstetrics & Gynaecology, Musculoskeletal, and Paediatrics)',
    totalMarks:
      'Phase 1 and Phase 2 Written examinations evaluate trainees through structured written assessments (Anatomy, Applied Imaging Technology, Pathology, Clinical Radiology MCQ, and Case Reporting). Phase 2 OSCER stations use linear regression across 50+ data points per sitting to determine station cut scores across six domains (Observation/Perception, Analysis, Interpretation/Diagnostic Reasoning, Clinical Judgement/Management & Safe Patient Care, Applied Sciences in Radiology, and Professional and Intrinsic roles). Results are released via ePortfolio on published sitting dates',
    eligibility:
      'Candidates must be financial members of RANZCR (annual subscriptions and training fees current) and not subject to a Remediation Plan. Phase 1 requires acceptance into a RANZCR-accredited training position by the application date; both Phase 1 papers must be passed to progress to Phase 2. Phase 2 Written requires Phase 2 status in an accredited position plus at least 12 months of accredited training for Pathology and at least 24 months for Clinical Radiology MCQ and Case Reporting. Phase 2 OSCER requires passing all Phase 2 Written examinations beforehand. International Medical Graduates (IMGs) may apply for Phase 2 examinations if they are overseas-trained specialists holding current medical registration assessed as partially comparable via RANZCR’s Specialist Recognition pathway (having commenced approved upskilling where required, or holding New Zealand vocational scope of practice via the relevant pathway).',
    websiteUrl:
      'https://www.ranzcr.com/education-training/clinical-radiology-examinations/',
    costUsd:
      'Calendar Year 2027 RANZCR Examination Fees (AUD GST-free / NZD): Clinical Radiology Phase 1 Full Sitting AUD 4,700 / NZD 5,995 (Anatomy or AIT only AUD 2,625 / NZD 3,245); Phase 2 Written Full Sitting AUD 5,410 / NZD 6,900 (MCQ + Case Reporting bundle AUD 3,995 / NZD 5,090; single paper AUD 2,045 / NZD 2,605); Phase 2 OSCER Full Sitting AUD 6,710 / NZD 8,295 (single-topic re-sit AUD 1,340 / NZD 1,650 up to 5–6 topics AUD 5,065 / NZD 6,260). Radiation Oncology 2027 fees: Phase 1 Three Papers AUD 4,700 / NZD 6,010; Phase 2 Full Sitting AUD 8,390 / NZD 10,710. Admission to Fellowship fee (from 1 Jul 2026): AUD 6,330 / NZD 7,825 plus AUD 55 / NZD 57.50 admin charge',
    descriptionEn:
      'FRANZCR examinations are the Royal Australian and New Zealand College of Radiologists’ Phase 1 and Phase 2 specialist radiology assessments. Conducted twice each year for accredited clinical radiology trainees across Australia, Aotearoa New Zealand, and Singapore — as well as eligible overseas-trained Specialist International Medical Graduates (SIMGs) assessed as partially comparable — the Clinical Radiology pathway begins with Phase 1 written examinations in Anatomy and Applied Imaging Technology (8–9 April and 7–8 October 2027 at Clifton venues across Australia, New Zealand, and Singapore). Trainees who complete Phase 1 and meet minimum accredited-training thresholds (12 months for Pathology; 24 months for Clinical Radiology MCQ and Case Reporting) advance to Phase 2 Written (28–29 January and 15–16 July 2027), followed after passing all written components by the capstone Phase 2 Objective Structured Clinical Examination in Radiology (OSCER, 31 May–4 June and 8–12 November 2027 face-to-face in Sydney). The OSCER spans seven 25-minute topic stations (Abdominal, Neuroradiology/Head & Neck, Thoracic & Cardiovascular, Breast, Obstetrics & Gynaecology, Musculoskeletal, and Paediatrics; approximately 8–10 cases each) split across two days (four stations Day 1, three stations Day 2). Published Calendar Year 2027 GST-free Clinical Radiology full-sitting fees are AUD 4,700 / NZD 5,995 (Phase 1), AUD 5,410 / NZD 6,900 (Phase 2 Written), and AUD 6,710 / NZD 8,295 (Phase 2 OSCER), alongside separate Radiation Oncology Phase 1 and Phase 2 examinations. This summary provides general educational guidance, not Australian/New Zealand specialist medical registration or immigration advice — confirm active Training Program Handbooks, IMG pathways, and fee updates directly on ranzcr.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RANZCR — Clinical Radiology Examinations Overview',
        url: 'https://www.ranzcr.com/education-training/clinical-radiology-examinations/',
      },
      {
        label: 'RANZCR — Clinical Radiology Phase 1 Examinations (Anatomy & AIT, Apr 2027 & Eligibility)',
        url: 'https://www.ranzcr.com/education-training/clinical-radiology-examinations/phase-1/',
      },
      {
        label: 'RANZCR — Clinical Radiology Phase 2 Written (Pathology, MCQ & Case Reporting, 12/24-Month Rules)',
        url: 'https://www.ranzcr.com/education-training/clinical-radiology-examinations/phase-2-written/',
      },
      {
        label: 'RANZCR — Clinical Radiology Phase 2 OSCER (7 Stations, 25 Min Each, 2 Days & IMG Eligibility)',
        url: 'https://www.ranzcr.com/education-training/clinical-radiology-examinations/phase-2-oscer/',
      },
      {
        label: 'RANZCR — Clinical Radiology Examinations Schedule (2027 Sitting 1 & Sitting 2 Dates & Venues)',
        url: 'https://www.ranzcr.com/education-training/clinical-radiology-examinations/schedule/',
      },
      {
        label: 'RANZCR — Membership & Calendar Year 2027 Examination Fees (AUD & NZD Tables)',
        url: 'https://www.ranzcr.com/membership-community/membership-fees/',
      },
      {
        label: 'RANZCR — Radiation Oncology Training Program Examinations',
        url: 'https://www.ranzcr.com/education-training/radiation-oncology-training-program/examinations/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'ebo-febo-europe',
    slug: 'ebo-febo-europe',
    shortName: 'FEBO',
    fullName:
      'European Board of Ophthalmology Diploma Examination (EBOD / FEBO)',
    region: 'europe',
    regions: ['europe', 'uk-ireland'],
    domain: 'medicine',
    conductingBody: 'European Board of Ophthalmology (EBO)',
    frequency:
      'Twice annually across Europe: 2027 Spring Exam (Online) on Friday 14 May 2027 (applications 1 Oct–15 Dec 2026 at 18:00 CET) and 2027 Autumn Exam (In Person in Berlin) on Friday 1 October 2027 (applications open 15 Mar 2027 and close when capacity is reached or 31 May 2027 at 18:00 CEST, whichever comes first)',
    mode: 'both',
    duration:
      'Both parts are completed in one day via the Speedwell eSystem: Part I (Written MCQ & SBA) lasts 2 hours (2.5 hours if an onsite technical fault requires paper fallback) with 60 questions (30 traditional multiple true/false MCQs and 30 Single Best Answer questions); Part II (Viva Voce / Online Clinical Cases) assesses 8 standardised clinical cases across 4 stations in 60 minutes onsite (oral) or 80 minutes online (typed free-text responses)',
    totalMarks:
      'Weighted 40% to Part I (Written MCQ & SBA, no negative marking) and 60% to Part II (Viva Voce / Clinical Cases), rescaled so average minus one standard deviation equals 6. Passing requires scoring at least 6 in Part I AND achieving an overall score of 6 or above (candidates may score below 6 in at most ONE Part II station if their overall score remains above 6). In-person results release the following day',
    eligibility:
      'Open to two groups qualified to practise or training in an eligible European country (EU member states, Norway, Switzerland, Turkey, Serbia, and the United Kingdom — confirmed by the relevant EBO National Delegate): (1) Certified Specialists in Ophthalmology who already hold specialist certification at the time of application (German Specialists upload specialist certification; French Specialists upload a CV; UK Specialists must be on the GMC Specialist Register), and (2) Residents in their FINAL YEAR OF RESIDENCY at the time of the exam (uploading a Head of Department Approval Letter; Swiss final-year residents apply via the Swiss Society of Ophthalmology [SOG]; UK trainees are eligible in their fourth year of formal training with a training number and Deanery/Head of Department/Delegate approval). Notable national rules: Irish trainees are eligible from their fourth or subsequent year of training after passing MRCSI and must pass EBO to apply to the Medical Council of Ireland for inclusion on the specialist division register; Polish applicants who completed residency more than five years before the exam must supply a Centre for Medical Examinations (CEM) Certificate of Eligibility because EBO is automatically recognised as equivalent to Poland’s National Specialization Exam (PES). Passing residents receive a temporary certificate until submitting certified national specialist registration to their National Delegate for the final FEBO diploma.',
    websiteUrl: 'https://www.ebo-online.org/ebo-exam/',
    costUsd:
      'EUR 600 standard fee for 2027 (EUR 400 reduced fee for residents from EBO-accredited centres), payable online by credit card; non-refundable and non-transferable (limited seats allocated first-come, first-served)',
    descriptionEn:
      'FEBO (European Board of Ophthalmology Diploma) is the comprehensive written and clinical-case ophthalmology examination across Europe. Administered twice annually by the European Board of Ophthalmology under UEMS harmonisation standards for specialists and final-year ophthalmology residents trained in EU member states, Norway, Switzerland, Turkey, Serbia, or the United Kingdom, the 2027 calendar pairs an online Spring sitting on Friday 14 May 2027 (applications 1 October–15 December 2026) with an in-person Autumn sitting in Berlin on Friday 1 October 2027 (applications 15 March–31 May 2027 or until capacity fills first-come, first-served). Both components are taken on a single day through the Speedwell eSystem: Part I (40% weighting, 2 hours, no negative marking) comprises 60 questions (30 multiple true/false MCQs and 30 Single Best Answer questions) across eight ophthalmology syllabus domains, while Part II (60% weighting) evaluates eight standardised clinical cases across four stations in 60 minutes face-to-face or 80 minutes online (remotely proctored on Windows 10+ or Mac laptops via Google Chrome with webcam and microphone, 1.5 Mbps minimum broadband). Candidates must score at least 6 in Part I and 6 overall to pass (at most one Part II station may fall below 6 if the overall score stays above 6). The 2027 examination fee is EUR 600 (EUR 400 reduced fee for residents from EBO-accredited centres), non-refundable and non-transferable. Passing is required for Irish trainees seeking specialist division registration with the Medical Council of Ireland and receives automatic equivalence to Poland’s National Specialization Exam (PES), while Swiss final-year residents apply via the Swiss Society of Ophthalmology (SOG); residents who pass receive a temporary certificate until confirming national specialist registration with their EBO National Delegate. This summary provides general educational guidance, not European or UK/Irish medical licensing advice — confirm national delegate criteria and active 2027 deadlines directly on ebo-online.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EBO — EBO Exam Hub & Brussels Secretariat',
        url: 'https://www.ebo-online.org/ebo-exam/',
      },
      {
        label: 'EBO — 2027 Exam Application Announcement (14 May Online & 1 Oct Berlin In-Person Dates)',
        url: 'https://www.ebo-online.org/news/ebo-application-2027/',
      },
      {
        label: 'EBO — Structure of Examination (60-Question Part I, 8-Case Part II, 40/60 Weighting & Rescaling)',
        url: 'https://www.ebo-online.org/ebo-exam/structure-of-examination/',
      },
      {
        label: 'EBO — Exam Eligibility (EU, Norway, Switzerland, Turkey, Serbia & UK; Ireland Register & Poland PES Rules)',
        url: 'https://www.ebo-online.org/ebo-exam/eligibility-to-sit-exam/',
      },
      {
        label: 'EBO — Fee Payment (EUR 600 Online Credit Card Fee & Capacity Policy)',
        url: 'https://www.ebo-online.org/ebo-exam/fee-payment/',
      },
      {
        label: 'EBO — Instructions & Rules for Online EBO Exams (Remote Proctoring & Device Standards)',
        url: 'https://www.ebo-online.org/ebo-exam/instructions-rules-for-online-ebo-exams/',
      },
      {
        label: 'EBO — Syllabus & Recommended Reading (Eight Ophthalmology Domains)',
        url: 'https://www.ebo-online.org/ebo-exam/curriculum-recommended-reading/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'icai-ca-india',
    slug: 'icai-ca-india',
    shortName: 'ICAI CA',
    fullName:
      'Institute of Chartered Accountants of India (ICAI) Chartered Accountancy Examinations (Foundation, Intermediate & Final)',
    region: 'india',
    domain: 'management',
    conductingBody: 'Institute of Chartered Accountants of India (ICAI)',
    frequency:
      'Scheduled national and overseas sittings under the New Scheme of Education and Training (2023 Regulations): January 2027 Foundation runs on 3, 5, 7 & 9 January 2027 (2:00 PM IST start) alongside January 2027 Intermediate (SSP online exam forms 3–16 Nov 2026 without late fee; 17–19 Nov 2026 with late fee; correction window 20–22 Nov 2026)',
    mode: 'offline',
    duration:
      'Three progressive examination levels: Foundation comprises 4 papers — Papers 1 & 2 (Accounting; Business Laws, subjective, 3 hours each with 15-minute advance reading time from 1:45 PM IST) and Papers 3 & 4 (Quantitative Aptitude; Business Economics, objective with negative marking, 2 hours each, no advance reading time); Intermediate comprises 6 papers across 2 groups (3 hours each, 2:00–5:00 PM IST; Papers 3 Taxation and 6 Financial/Strategic Management split into two answer books); Final comprises 6 papers across 2 groups (plus four Self-Paced Online Modules Sets A–D)',
    totalMarks:
      'Passing a level or group requires at least 40% marks in each paper and at least 50% marks in the aggregate of all papers of that group/level at one sitting. Candidates appearing in all papers of an Intermediate or Final Group/Unit who secure at least 60% in any paper earn an exemption in that paper for the next three following examinations (with an online Permanent Exemption option window via SSP; no paper exemption applies in Foundation)',
    eligibility:
      'Foundation (January 2027): registered with the ICAI Board of Studies on or before 1 September 2026 (or converted from CPT) and passed or appeared in Class 12 (Senior Secondary 10+2) from a recognised board (4 months study period; Class 12 admit card/mark sheet uploaded on SSP). Intermediate (January 2027): 8 months of study period as of the first day of the examination month (registered on or before 1 May 2026 under Foundation route after passing Foundation, or Direct Entry route; course codes NEWINT23/CONINT23 on SSP). Final: pass both groups of Intermediate, complete ICITSS and two-year Practical Training, qualify all four Self-Paced Online Modules and Advanced ICITSS, and sit Final after completing six months from the end of Practical Training.',
    websiteUrl: 'https://www.icai.org/post/new-scheme-of-education-and-training',
    costUsd:
      'January 2027 Examination Fees (online via SSP): Foundation — INR 1,500 (India), INR 2,200 (Kathmandu), USD 325 (Bahrain & Dubai); Intermediate — INR 1,500 one group / INR 2,700 both groups (India), INR 2,200 / INR 3,400 (Kathmandu), USD 325 / USD 500 (Dubai & Bahrain); late fee INR 600 (USD 10). Course registration fees (Prospectus): Foundation INR 9,000 (USD 720 overseas), Intermediate INR 18,000 (USD 1,000), Final INR 22,000 (USD 1,100)',
    descriptionEn:
      'ICAI CA examinations are the Institute of Chartered Accountants of India’s three-tier statutory Foundation, Intermediate, and Final assessments. Aligned with International Education Standards (IES 1–8) and India’s NEP 2020 under the Chartered Accountants Regulations, 1988 (as amended in 2023), the pathway progresses across three levels administered through ICAI’s Self Service Portal (SSP, eservices.icai.org) at Indian centres plus overseas centres in Dubai, Bahrain, and Kathmandu. Foundation comprises four papers (Accounting and Business Laws — 3 hours each, subjective, with 15-minute advance reading time; Quantitative Aptitude and Business Economics — 2 hours each, objective with negative marking; January 2027 dates 3, 5, 7, and 9 January 2027; exam fee INR 1,500 in India, INR 2,200 in Kathmandu, USD 325 in Bahrain/Dubai). Intermediate spans six 3-hour papers across two groups (Advanced Accounting, Corporate & Other Laws, Taxation, Cost & Management Accounting, Auditing & Ethics, and Financial Management & Strategic Management; January 2027 exam fee INR 1,500 single group / INR 2,700 both groups in India; 8-month study eligibility). Following both Intermediate groups, ICITSS, two years of Practical Training, four Self-Paced Online Modules (Sets A–D), and Advanced ICITSS, candidates enter the six-paper Final examination (including the multi-disciplinary Integrated Business Solutions paper). Passing requires at least 40% in each paper and 50% in aggregate, while scoring 60% or above after sitting all papers of an Intermediate or Final group grants a paper exemption across the next three following exams (with permanent-exemption windows on SSP; no paper exemption applies in Foundation). This summary provides general educational guidance, not Indian statutory registration or tax advice — confirm active exam dates, SSP circulars, and fee charts directly on icai.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ICAI — New Scheme of Education and Training Overview',
        url: 'https://www.icai.org/post/new-scheme-of-education-and-training',
      },
      {
        label: 'ICAI — January 2027 CA Examinations Hub',
        url: 'https://www.icai.org/post/exam-jan-2027',
      },
      {
        label: 'ICAI — Foundation Examination January 2027 Guidance Notes (Dates, Timings & INR/USD Fees, PDF)',
        url: 'https://resource.cdn.icai.org/94625exam-aps6448-fnd-guide-jan2027.pdf',
      },
      {
        label: 'ICAI — Intermediate Examination January 2027 Guidance Notes (6 Papers, Timings & Fees, PDF)',
        url: 'https://resource.cdn.icai.org/94939exam-aps6448-inter-guide-jan2027.pdf',
      },
      {
        label: 'ICAI — Foundation & Intermediate January 2027 Eligibility & SSP Prerequisites (PDF)',
        url: 'https://resource.cdn.icai.org/94618exam-aps6448-fnd-int-jan2027.pdf',
      },
      {
        label: 'ICAI — Intermediate Permanent Exemption Window January 2027 Important Dates (PDF)',
        url: 'https://resource.cdn.icai.org/94623exam-aps6448-imp-date-jan2027.pdf',
      },
      {
        label: 'ICAI — New Scheme Prospectus (40%/50% Passing, 60% 3-Exam Exemption, Final 6 Papers & Course Fees, PDF)',
        url: 'https://resource.cdn.icai.org/75086bos60514-icai-prospectus-new.pdf',
      },
      {
        label: 'ICAI — Scheme of Education and Training Summary (IES 1–8, NEP 2020 & SPOM Sets A–D, PDF)',
        url: 'https://resource.cdn.icai.org/82379bos66434.pdf',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
