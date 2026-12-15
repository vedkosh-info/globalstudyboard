import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 32C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 273 -> 279 exams):
 *   1. mrcpi-ireland          — Membership of the Royal College of Physicians of Ireland (MRCPI) in General Medicine [UK & Ireland]
 *   2. apmle-usa              — American Podiatric Medical Licensing Examination (APMLE Parts I–III) [USA]
 *   3. copr-paramedic-canada  — Canadian Organization of Paramedic Regulators (COPR) Entry to Practice Examinations [Canada]
 *   4. facem-acem-anz         — Fellowship of the Australasian College for Emergency Medicine (FACEM) Examinations [Australia & New Zealand]
 *   5. febu-urology-europe    — Fellow of the European Board of Urology (FEBU) Examinations [Europe]
 *   6. dchk-le-hong-kong      — Dental Council of Hong Kong Licensing Examination (Parts I–III) [East & Southeast Asia]
 *
 * Every fact, statutory clause, fee, timetable, attempt cap, currency window, and URL was verified
 * directly against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official Tier-1 regulator HTML sources on 2026-12-15.
 */
export const WAVE32C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcpi-ireland',
    slug: 'mrcpi-ireland',
    shortName: 'MRCPI',
    fullName:
      'Membership of the Royal College of Physicians of Ireland (MRCPI) in General Medicine',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody: 'Royal College of Physicians of Ireland (RCPI)',
    frequency:
      'Three diets annually per component for 2027: Part I Written (15 Apr, 19 Aug & 9 Dec 2027, remote invigilation worldwide), Part II Written (19 Mar, 24 Jun & 28 Oct 2027, remote invigilation worldwide), Part II Clinical in Ireland (22 Jan–27 Feb, 21 May–25 Jun & 17 Sep–22 Oct 2027), plus scheduled International Part II Clinical sittings (2027 TBC across UAE, Oman, Malaysia, Saudi Arabia & Bahrain)',
    mode: 'online',
    duration:
      'Three progressive components: Part I Written is one 3-hour paper of 100 Single Best Answer (SBA) questions; Part II Written lasts 5 hours total across two 2.5-hour papers of 75 SBA questions each (150 questions total, with a 90-minute break under remote invigilation); Part II Clinical comprises two 25-minute long cases (20 min history/examination + 5 min discussion) and five 10-minute short cases (four patient stations and one communication/ethics role-player station: 6 min examination + 4 min examiner questioning)',
    totalMarks:
      'Written papers (Part I and Part II Written) use five-option Single Best Answer clinical vignettes with equal weighting per question and no negative marking; Part II Clinical evaluates history taking, physical examination, investigation/management discussion, and communication/ethics across seven clinical stations. Part I results are emailed three weeks after the exam date',
    eligibility:
      'Candidates may sit Part I Written from six months after graduating with a primary medical degree (uploading an attested copy of their degree or Medical Council of Ireland/UK registration, with official English translations where applicable). Entry to Part II Written requires passing MRCPI General Medicine Part I or MRCPI Paediatrics Part I within the previous six years (or holding an accepted exemption such as MRCP[UK], MRCPath, MRCPCH, FRACP, FRCP[C], FCP[SA], Arab/Saudi/Omani/Kuwait Boards in Medicine or Paediatrics, MRCPsych, FCPS Medicine/Paediatrics [Pakistan], American Boards in Internal Medicine/Paediatrics, or MMed [Malaysia]; FRACP holders may also apply for Part II Written exemption). Entry to Part II Clinical requires passing MRCPI General Medicine Part II Written within the previous three years; where clinical places are oversubscribed, RCPI prioritises Basic Specialist Training doctors, then candidates with one attempt remaining, then earliest Part II Written pass dates. Candidates requiring a visa to attend clinical sittings are responsible for timely visa arrangements (no refund or transfer for visa-related non-attendance).',
    websiteUrl:
      'https://www.rcpi.ie/Learn-and-Develop/Examinations/RCPI-Examinations/MRCPI-in-General-Medicine/Overview',
    costUsd:
      '2026–2027 RCPI Examination Schedule fees (EUR): Part I Written EUR 730; Part II Written EUR 750; Part II Clinical (Ireland) EUR 865; Part II Clinical (International) EUR 1,480. Candidates sitting remote written exams within India are billed an additional 18% Indian GST (payable within 7 working days of RCPI’s payment request following verification); exam candidates working in Ireland may apply for reimbursement upon passing via the HSE Clinical Course and Examination Refund Scheme',
    descriptionEn:
      'MRCPI in General Medicine is the Royal College of Physicians of Ireland’s three-part postgraduate medical examination for specialist training. Accredited by the Irish Medical Council as a core requirement for Basic and Higher Specialist Training in Ireland, MRCPI in General Medicine is also recognised by the UK General Medical Council (GMC) so international medical graduates holding the qualification can apply for full UK medical registration with a licence to practise. Part I Written (100 five-option Single Best Answer questions over 3 hours, at least 75% direct hospital clinical care alongside basic sciences) and Part II Written (two 2.5-hour papers of 75 longer diagnostic/management SBA vignettes each, separated by a 90-minute break) are delivered worldwide via remote invigilation using TestReach on a candidate’s own webcam-equipped computer in a private room free of integrated security cameras (such as CCTV; no headphones, multiple screens, or scrap paper; virtual notepad provided). Part II Clinical runs in person in Ireland and scheduled international centres (Malaysia, Saudi Arabia, UAE, Oman, and Bahrain in 2027 TBC) across two 25-minute long cases and five 10-minute short cases including a communication and ethics station. Published 2027 fees are EUR 730 for Part I, EUR 750 for Part II Written, EUR 865 for Part II Clinical in Ireland, and EUR 1,480 internationally (candidates sitting remote exams inside India must also settle 18% Indian GST within 7 working days of RCPI’s post-verification payment request). Part I passes remain valid for six years to enter Part II Written, and Part II Written passes remain valid for three years to enter Part II Clinical. This summary provides general educational guidance, not Irish/UK medical registration, tax, or immigration advice — confirm active calendars, regulations, and visa requirements directly on rcpi.ie.',
    collegesAccepting: [],
    sources: [
      {
        label: 'RCPI — MRCPI in General Medicine Overview (Irish Medical Council & UK GMC Recognition)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/RCPI-Examinations/MRCPI-in-General-Medicine/Overview',
      },
      {
        label: 'RCPI — General Medicine Part I Format (100 SBAs, 3 Hours, 6-Month Eligibility & Exemptions)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/RCPI-Examinations/MRCPI-in-General-Medicine/Exam-Format/General-Medicine-Part-I',
      },
      {
        label: 'RCPI — General Medicine Part II Written Format (150 SBAs, 5 Hours & 6-Year Part I Validity)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/RCPI-Examinations/MRCPI-in-General-Medicine/Exam-Format/General-Medicine-Part-II-Written',
      },
      {
        label: 'RCPI — General Medicine Part II Clinical Format (2 Long & 5 Short Cases, 3-Year Window & Visa Rule)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/RCPI-Examinations/MRCPI-in-General-Medicine/Exam-Format/General-Medicine-Part-II-Clinical',
      },
      {
        label: 'RCPI — MRCPI General Medicine Exam Applications (2026 Fee Update, 18% India GST & HSE Refund)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/RCPI-Examinations/MRCPI-in-General-Medicine/Exam-Applications',
      },
      {
        label: 'RCPI — Examinations Schedule (2026–2027 General Medicine Dates, Centres & EUR Fees)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/Examinations-Schedule',
      },
      {
        label: 'RCPI — Remote Invigilation (TestReach Requirements, Room Rules & Virtual Notepad)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/Remote-Invigilation',
      },
      {
        label: 'RCPI — MRCPI General Medicine Information and Resources (Policies & Procedures)',
        url: 'https://www.rcpi.ie/Learn-and-Develop/Examinations/RCPI-Examinations/MRCPI-in-General-Medicine/Information-and-Resources',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'apmle-usa',
    slug: 'apmle-usa',
    shortName: 'APMLE',
    fullName:
      'American Podiatric Medical Licensing Examination (APMLE Parts I–III)',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Board of Podiatric Medical Examiners (NBPME)',
    frequency:
      'Scheduled national testing windows annually at Meazure Learning test centers: 2027 Part I (Jul 7–9 & Oct 6–8, 2027), Part II (Jan 6–8, Feb 10–12 & Mar 31–Apr 2, 2027), and Part III (May 13 & Dec 1–3, 2027; state board deadlines may differ)',
    mode: 'online',
    duration:
      'Three computer-based parts (Part I Basic Sciences, Part II Clinical Knowledge & Skills, and Part III Clinical Competence); each testing appointment lasts up to 5 hours (4 hours of testing plus 1 hour for check-in, breaks, and a short questionnaire). Note: NBPME has officially terminated the Part II Clinical Skills Patient Encounter Examination (CSPE)',
    totalMarks:
      'Criterion-referenced scaled scoring (not graded on a curve) with a minimum passing scaled score of 75; results are reported strictly Pass/Fail (no numerical scores) roughly three weeks after testing via Meazure Connect, with diagnostic competence indicators issued on failing score reports',
    eligibility:
      'Limited to students and graduates of colleges of podiatric medicine accredited by the Council on Podiatric Medical Education (CPME) of the American Podiatric Medical Association. Initial Part I eligibility requires dean confirmation as an enrolled second-year student (or equivalent training); Part II requires passing Part I plus dean confirmation as a second-semester fourth-year student; Part III requires passing Parts I and II (including Part II CSPE where applicable for Classes 2015 and 2017–2020) plus state board or third-party authorization where required (Massachusetts, Florida, and Illinois require board/vendor approval; other participating states do not). Graduates of non-U.S. programs are generally ineligible unless completing additional training through a CPME-accredited school or program. NBPME imposes no national limit on exam attempts, though individual state licensing boards may set restrictions. ADA testing accommodations require dean approval and 30 days’ advance notice at no extra charge.',
    websiteUrl: 'https://apmle.com/what-is-on-the-exam/',
    costUsd:
      'USD 925 per examination part (Part I, Part II, or Part III, payable to Meazure Learning via MasterCard, Visa, or American Express); additional service fees: Rescheduling USD 50 (same exam date at another center up to 2 days prior), Transfer USD 100 (plus USD 50 cancellation of an existing appointment), Cancellation USD 50, Score Recheck USD 100',
    descriptionEn:
      'APMLE is the three-part national podiatric medical licensing examination administered by the National Board of Podiatric Medical Examiners. Delivered in computer-based format at Meazure Learning test centers, the series evaluates entry-level readiness and safe, independent podiatric practice across Part I Basic Sciences (General and Lower Extremity Anatomy, Biochemistry, Physiology, Microbiology & Immunology, Pathology, and Pharmacology), Part II Clinical Knowledge & Skills (Medicine, Radiology, Orthopedics/Biomechanics/Sports Medicine, Anesthesia & Surgery, and Community Health, Jurisprudence & Research — the former Part II CSPE having been officially terminated by NBPME), and Part III Clinical Competence (case presentations, radiographs, and photographs for unsupervised practice). Each part costs USD 925, and appointments run up to five hours including four hours of testing; candidates receive a Notice to Schedule roughly 60 days ahead and must present current government-issued photo ID (such as a driver’s license, passport, or state ID) matching their registration exactly. Criterion-referenced scores require a scaled minimum of 75 to pass and release strictly Pass/Fail about three weeks after testing in Meazure Connect (Part I/II passes are reported to schools, fails to both schools and CASPR, and Part III scores to the applicable state board), with no-fee Connect score sharing within the year score reports remain visible and NBPME score-confirmation assistance for legacy Prometric examinees. While NBPME sets no attempt cap and publishes no score expiry, individual U.S. state podiatric boards govern licensure timelines and restrictions. This summary provides general educational guidance, not U.S. state podiatric licensure or immigration advice — confirm active schedules, state board deadlines, and the Policies & Procedures Manual directly on apmle.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'APMLE / NBPME — What Is on the Exam (Parts I–III Content Domains & CSPE Termination)',
        url: 'https://apmle.com/what-is-on-the-exam/',
      },
      {
        label: 'APMLE / NBPME — Costs & Schedule (USD 925 Fees, Service Charges & 2027 Exam Dates)',
        url: 'https://apmle.com/costs-schedule/',
      },
      {
        label: 'APMLE / NBPME — Registration & Scheduling (CPME Eligibility, International Rule & 5-Hour Appointment)',
        url: 'https://apmle.com/registration-scheduling/',
      },
      {
        label: 'APMLE / NBPME — Score Release Dates (2026–2027 Release Calendar, Pass/Fail & Free Sharing)',
        url: 'https://apmle.com/score-release-dates/',
      },
      {
        label: 'APMLE / NBPME — After the Exam (75 Passing Standard, Criterion-Referenced Scoring & Attempt Policy)',
        url: 'https://apmle.com/after-the-exam/',
      },
      {
        label: 'APMLE / NBPME — Frequently Asked Questions (Part I–III Eligibility, MA/FL/IL Approval & ADA Rules)',
        url: 'https://apmle.com/faq/',
      },
      {
        label: 'APMLE / NBPME — About APMLE (Practice Analysis Validation & Licensing Board Use)',
        url: 'https://apmle.com/about/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'copr-paramedic-canada',
    slug: 'copr-paramedic-canada',
    shortName: 'COPR',
    fullName:
      'Canadian Organization of Paramedic Regulators (COPR) Entry to Practice Examinations (EMR, PCP & ACP)',
    region: 'canada',
    domain: 'medicine',
    conductingBody: 'Canadian Organization of Paramedic Regulators (COPR)',
    frequency:
      'Five scheduled sittings annually across Canada: 2027 dates are Feb 10, Apr 14, Jun 16, Sep 1, and Nov 10, 2027 (2028 dates: Feb 9, Apr 19, Jun 28, Sep 6, and Nov 15, 2028); applications & payment close ~4 weeks prior at 4:00 p.m. CST (no late applications), and graduation documentation, seat reservations & refund requests close 14 calendar days prior at 11:59 p.m. CST',
    mode: 'online',
    duration:
      'Virtually proctored computer-based examination delivered via Meazure Learning using the Guardian Browser (candidates log in 30 minutes before their reserved time with valid, non-expired government-issued photo ID). Exact item counts, competency area weightings, cognitive complexity targets, and sitting duration per designation (EMR, PCP, ACP) are published in the official COPR Examination Blueprints and Entry to Practice Examination Handbook',
    totalMarks:
      'Reported as Pass/Fail status in the COPR Applicant Portal (“My Exams”) alongside a downloadable PDF Individual Score Report (“My Documents”), released simultaneously across Canada. Unsuccessful candidates may request paid manual verification rescoring (CAD 100 plus tax) or submit a formal process-based review within 45 calendar days (followed by Board appeal where applicable)',
    eligibility:
      'Open to graduates of Canadian paramedic programs approved by a legislatively regulated province or listed on Accreditation Canada’s accredited/registered paramedic programs list, internationally educated candidates advised to proceed after completing COPR’s Paramedicine Equivalency Assessment System (PEAS), or individuals authorized directly by a Canadian paramedic regulator. Students may apply before graduation provided official signed graduation documentation (transcript stating completion, graduation certificate, or authorized school letter) is uploaded at least 14 calendar days before the exam. Candidates may attempt the exam three times within one year of completing their program (refresher courses or retaking a program do not reset the count or one-year limit); a fourth/subsequent attempt or any sitting more than one year post-graduation requires a signed provincial regulator Examination Eligibility Confirmation Letter. COPR administers EMR in AB, SK, MB, NS, and NL, and PCP/ACP in BC, AB, SK, MB, NS, PE, and NL; Ontario, Quebec, and New Brunswick administer separate provincial processes (contact those provincial regulators directly for registration and international assessment).',
    websiteUrl: 'https://copr.ca/information-and-application-process/',
    costUsd:
      'PCP CPCF Examination: CAD 650 plus applicable taxes per attempt (includes a CAD 150 plus taxes non-refundable administrative fee; payable online individually by credit card, Visa Debit, or Mastercard Debit — no group employer payments; refund of 100% minus administrative fee if cancelled at least 14 calendar days prior). Manual verification rescoring: CAD 100 plus tax. Confirm current EMR and ACP fees in the COPR Applicant Portal',
    descriptionEn:
      'COPR administers Canada’s Entry to Practice Examinations for EMR, Primary Care Paramedic (PCP), and Advanced Care Paramedic (ACP) candidates. The Emergency Medical Responder (EMR) examination is used in Alberta, Saskatchewan, Manitoba, Nova Scotia, and Newfoundland and Labrador, while the Primary Care Paramedic (PCP) and Advanced Care Paramedic (ACP) examinations are used in British Columbia, Alberta, Saskatchewan, Manitoba, Nova Scotia, Prince Edward Island, and Newfoundland and Labrador (Ontario, Quebec, and New Brunswick use separate provincial regulatory processes). Both EMR and PCP examinations have fully transitioned from the former National Occupational Competency Profile (NOCP) to the Canadian Paramedic Competence Framework (CPCF) — graduates of NOCP-based programs may still sit the CPCF exams — while ACP is scheduled to transition to the CPCF in June 2027. COPR holds five sittings per year (2027: February 10, April 14, June 16, September 1, and November 10; 2028: February 9, April 19, June 28, September 6, and November 15), delivered via Meazure Learning virtual proctoring on the Guardian Browser; applying is a two-step process combining COPR portal registration (~4 weeks before the exam by 4:00 p.m. CST) and Meazure seat reservation plus graduation proof at least 14 calendar days ahead. Each PCP CPCF attempt costs CAD 650 plus applicable taxes (including a CAD 150 non-refundable administrative fee), and candidates receive up to three attempts within one year of graduation before requiring a provincial regulator Examination Eligibility Confirmation Letter. Internationally educated paramedics pursuing registration in participating provinces apply first through COPR’s Paramedicine Equivalency Assessment System (PEAS). Passing a COPR examination does not by itself grant registration, licensure, or certification. This summary provides general educational guidance, not Canadian provincial licensure or immigration advice — confirm provincial regulator rules and current handbooks directly on copr.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'COPR — Entry to Practice Examinations Overview (EMR, PCP & ACP Participating Provinces & CPCF Transition)',
        url: 'https://copr.ca/information-and-application-process/',
      },
      {
        label: 'COPR — PCP CPCF Examination Process (CAD 650 Fee, 3-Attempt/1-Year Rule, Guardian Browser & Reviews)',
        url: 'https://copr.ca/pcp-cpcf-examination/',
      },
      {
        label: 'COPR — Examination Dates and Deadlines (2027 & 2028 Five-Sitting Schedules & Deadlines)',
        url: 'https://copr.ca/examinations-emr-pcp-acp/examination-dates/',
      },
      {
        label: 'COPR — Examination Blueprints (CPCF & NOCP Competency and Cognitive Complexity Structure)',
        url: 'https://copr.ca/examinations-emr-pcp-acp/blueprints/',
      },
      {
        label: 'COPR — International Assessments (Paramedicine Equivalency Assessment System — PEAS)',
        url: 'https://copr.ca/international-assessments/',
      },
      {
        label: 'COPR — Canadian Paramedic Competence Framework (Eight Areas of Competence & Regulation)',
        url: 'https://copr.ca/regulation-of-paramedics-canada/',
      },
      {
        label: 'COPR — Annual Exam Pass Rates (EMR, PCP & ACP Published Outcomes)',
        url: 'https://copr.ca/examinations-emr-pcp-acp/annual-exam-pass-rates/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'facem-acem-anz',
    slug: 'facem-acem-anz',
    shortName: 'ACEM FACEM',
    fullName:
      'Fellowship of the Australasian College for Emergency Medicine (FACEM) Examinations',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Australasian College for Emergency Medicine (ACEM)',
    frequency:
      'Two sittings annually per component across 2027: Primary Written (12 Feb & 6 Aug 2027), Primary Oral Integrated Viva (6–7 May & 4–5 Nov 2027, Cliftons Sydney), Fellowship Written (21 May & 19 Nov 2027), and Fellowship Clinical OSCE (16–19 Mar & 7–10 Sep 2027, Cliftons Sydney)',
    mode: 'online',
    duration:
      'Four examinations across two tiers: Primary Written is 6 hours (two 3-hour online integrated papers of up to 180 SCQ/MCQs each, up to 360 questions total); Primary Oral (Integrated Viva) is 40 minutes across four 10-minute verbal basic-science stations (~1 hour including examiner marking time); Fellowship Written is 6 hours (two 180-minute papers: one Short Answer Questions [SAQ] exam and one Select Choice Question [SCQ/MCQ] exam); Fellowship Clinical (OSCE) is 132 minutes total over two consecutive days across up to 12 clinical stations of 11 minutes each (4 min reading + 7 min assessment)',
    totalMarks:
      'Criterion-referenced standard setting (candidates must meet a predefined performance standard rather than a fixed pass quota); Primary exams assess the four basic sciences (anatomy, pathology, physiology, pharmacology) while Fellowship Written and OSCE assess junior-consultant emergency medicine knowledge, history taking, physical examination, challenging communication, resuscitation, and teaching/advice case-based discussions',
    eligibility:
      'Candidates must be enrolled ACEM FACEM trainees (or Specialist International Medical Graduates meeting Regulation C1.6.6 fellowship exam criteria), hold current medical registration in Australia or Aotearoa New Zealand, have no financial debts to ACEM, and not be on a Wellbeing Interruption to Training between application and sitting. Stage requirements apply: Primary Written and Viva are attempted in Training Stage 1 (Primary Written must be passed before Primary Viva, which also requires ACEM Core Values, Indigenous Health and Cultural Competence, and Assessing Cultural Competence modules); Fellowship Written requires Training Stage 3 plus Critical Care Airway Management, Clinical Supervision, Giving Feedback, and Ultrasound modules; Fellowship Clinical OSCE requires Training Stage 4 plus the Clinical Leadership module and Paediatric Emergency Requirement (PER). Maximum attempts: three each for Primary Written, Primary Viva, and Fellowship Written, and four for Fellowship Clinical OSCE (attempts prior to 1 January 2018 are not counted; failing the final attempt may lead to consideration for removal from the FACEM Training Program).',
    websiteUrl:
      'https://acem.org.au/education-and-training/current-facem-trainees/facem-examinations/',
    costUsd:
      '2027 Training Year (1 Feb–31 Jan, GST-exempt, payable in AUD on ACEM’s Fees and Payments schedule): Primary Written AUD 2,491; Primary Integrated Viva AUD 2,761; Fellowship Written AUD 3,265; Fellowship Clinical OSCE AUD 4,619 (OSCE Video Review AUD 846). (ACEM’s FACEM examinations overview page lists prior-cycle figures of AUD 2,400 / 2,660 / 3,145 / 4,450 — confirm active invoiced fees in the ACEM portal)',
    descriptionEn:
      'ACEM FACEM examinations are the Australasian College for Emergency Medicine’s Primary and Fellowship specialist exams in Australia and New Zealand. Designed for trainees in the flexible five-year FACEM Training Program and eligible Specialist International Medical Graduates (SIMGs), the pathway spans two criterion-referenced tiers. At Training Stage 1, candidates pass the Primary Written Examination (two 3-hour online integrated papers of up to 360 Select Choice Questions across anatomy, pathology, physiology, and pharmacology at Cliftons venues in Adelaide, Auckland, Brisbane, Melbourne, Perth, and Sydney) before sitting the Primary Oral Integrated Viva (four 10-minute verbal stations, roughly one hour with marking time). At junior-consultant level, Stage 3 trainees sit the Fellowship Written Examination (two 180-minute papers: one SAQ and one SCQ/MCQ at the six Australasian Cliftons venues), and Stage 4 trainees who have completed the Clinical Leadership module and Paediatric Emergency Requirement (PER) sit the Fellowship Clinical OSCE (up to 12 eleven-minute stations over two consecutive days, totalling 132 minutes, covering history, physical examination, resuscitation, communication, and teaching/advice standardised case-based discussions). Maximum attempt limits are three each for Primary Written, Primary Viva, and Fellowship Written, and four for the Fellowship OSCE (pre-2018 attempts excluded). Under ACEM’s 2027 Training Year fee schedule, GST-exempt examination fees are AUD 2,491 (Primary Written), AUD 2,761 (Primary Viva), AUD 3,265 (Fellowship Written), and AUD 4,619 (Fellowship OSCE), with withdrawal without financial penalty closing on each sitting’s application close date. This summary provides general educational guidance, not Australian/New Zealand medical registration or immigration advice — confirm active Regulation G rules, SIMG pathways, and current fees directly on acem.org.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ACEM — FACEM Examinations (Primary & Fellowship Formats, 2026–2027 Dates, Venues & Attempt Caps)',
        url: 'https://acem.org.au/education-and-training/current-facem-trainees/facem-examinations/',
      },
      {
        label: 'ACEM — FACEM Training Program (Five-Year Specialist Emergency Medicine Pathway)',
        url: 'https://acem.org.au/education-and-training/acem-training-programs/facem-training-program/',
      },
      {
        label: 'ACEM — Fees and Payments (2027 Training Year AUD Examination Fees & GST Exemption)',
        url: 'https://acem.org.au/membership/current-members/fees-and-payments/',
      },
      {
        label: 'ACEM — Assessment of Specialist International Medical Graduates (SIMG Pathway)',
        url: 'https://acem.org.au/education-and-training/international-qualified-specialists/assessment-of-specialist-international-medical-graduates/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'febu-urology-europe',
    slug: 'febu-urology-europe',
    shortName: 'FEBU',
    fullName:
      'Fellow of the European Board of Urology (FEBU) Examinations (Part 1 Written & Part 2 Oral)',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'European Board of Urology (EBU)',
    frequency:
      'Annual European sittings: Part 1 Written next scheduled for 11 November 2027 (14:30–16:30 CET; registration opens July 2027) and Part 2 Oral next scheduled for Saturday 12 June 2027 in Leuven, Belgium (09:00–18:00; registration open through 15 February 2027, capped at 320 candidates first-come first-served)',
    mode: 'online',
    duration:
      'Two sequential parts: Part 1 Written is a 2-hour closed-book web-based examination (110 single-best-answer MCQs) delivered remotely with online proctoring via assessmentQ (Televic); Part 2 Oral is an in-person case-based examination evaluating four pre-recorded clinical cases before a team of two urologists in an approximately 60-minute session (subject to candidate sequestering)',
    totalMarks:
      'Part 1 Written applies cohort-based standard setting (using cohort mean and standard deviation) with no negative marking and a published 85% average success rate; Part 2 Oral assesses diagnostic ability, clinical judgement, and decision-making, with the final FEBU outcome determined from performance across both Written and Oral exams. Part 1 results release by email within three weeks; Part 2 results release in August and digital diplomas in September',
    eligibility:
      'Reserved to candidates trained or certified in an EBU member country who meet one of two criteria: (1) final-year urology residents enrolled in an official national urology training programme completing training no later than October of the following year (October 2027 for the June 2027 Oral sitting, attested by Programme Director statement), or (2) certified urologists holding a national specialist diploma in urology issued in an EBU member country. (Urologists certified in non-EBU countries take separate FEBU International examinations.) Part 2 Oral entry additionally requires passing Part 1 Written within the preceding five years (2022–2026 for the June 2027 sitting) plus uploading an English CV, 51×51 mm photo, completed EBU Logbook, and proof of status. Part 1 is offered in German and English (plus co-organised national exams in Austria, Hungary, Poland, Switzerland, and Türkiye); Part 2 Oral runs in Dutch, English, French, German, Greek, Italian, Portuguese, and Spanish (plus co-organised national exit exams in Hungary, Poland, and Türkiye).',
    websiteUrl: 'https://www.ebu.com/examination/febu/',
    costUsd:
      'Part 1 Written: EUR 600 regular fee or EUR 550 reduced fee (for residents trained at an EBU-Certified Residency Training Programme in Urology); Part 2 Oral: EUR 675 registration fee',
    descriptionEn:
      'FEBU is the European Board of Urology’s two-part postgraduate examination (Part 1 Written and Part 2 Oral) for urology residents and specialists. Conducted under the Union Européenne des Médecins Spécialistes (UEMS) Section of Urology for candidates trained or certified in EBU member countries (with separate FEBU International sittings for non-EBU countries), the qualification is awarded as a recognised Mark of Quality rather than a statutory licence to practise urology. Part 1 Written tests 110 single-best-answer MCQs in two hours (14:30–16:30 CET) as a closed-book remotely proctored web exam via Televic’s assessmentQ platform, using cohort-based standard setting with no negative marking (next sitting 11 November 2027; EUR 600 regular or EUR 550 reduced for EBU-certified residency programmes; results emailed within three weeks). Part 2 Oral is an in-person case-based clinical examination (next sitting 12 June 2027 in Leuven, Belgium; EUR 675; capped at 320 first-come first-served candidates across eight European languages) in which two urologists assess four pre-recorded clinical cases over roughly 60 minutes under EBU’s sequestering policy; national co-organised exit options also operate in Austria, Hungary, Poland, Switzerland, and Türkiye (Part 1) and Hungary, Poland, and Türkiye (Part 2). Candidates must sit Part 2 within five years of passing Part 1, and FEBU diplomas issued from 2025 onward carry five-year validity subject to revalidation via 200 CME credits in the EU-ACME database (passing Part 2 awards 30 credits). Procedural appeals (excluding academic judgement) must be emailed within 10 working days. This summary provides general educational guidance, not European medical licensing or immigration advice — confirm national recognition, member-country lists, and current dates directly on ebu.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'EBU — Fellow of the EBU (FEBU) Overview (Eligibility, 5-Year Window, Mark of Quality & Revalidation)',
        url: 'https://www.ebu.com/examination/febu/',
      },
      {
        label: 'EBU — FEBU Part 1 Written Exam (110 SBAs, assessmentQ Proctoring & Cohort Standard Setting)',
        url: 'https://www.ebu.com/examination/part-1-written-exam/',
      },
      {
        label: 'EBU — Important Information Part 1 Written Exam (11 Nov 2027, EUR 600/550 & National Co-Organised Exams)',
        url: 'https://www.ebu.com/examination/part-1-written-exam/important-information-part-1/',
      },
      {
        label: 'EBU — FEBU Part 2 Oral Exam (4 Pre-Recorded Clinical Cases, ~60 Minutes & Sequestering)',
        url: 'https://www.ebu.com/examination/part-2-oral-exam/',
      },
      {
        label: 'EBU — Important Information Part 2 Oral Exam (12 Jun 2027 Leuven, EUR 675, 320 Cap & 8 Languages)',
        url: 'https://www.ebu.com/examination/part-2-oral-exam/important-information-part-2-oral-exam/',
      },
      {
        label: 'EBU — Examinations Regulations (Procedural Appeal Grounds, 10-Day Window & Panel Hearing)',
        url: 'https://www.ebu.com/examinations-regulations/',
      },
    ],
    lastVerified: '2026-12-15',
  },

  {
    id: 'dchk-le-hong-kong',
    slug: 'dchk-le-hong-kong',
    shortName: 'DCHK LE',
    fullName:
      'Dental Council of Hong Kong Licensing Examination (Parts I–III)',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody: 'Dental Council of Hong Kong (DCHK)',
    frequency:
      'Normally held twice annually in Hong Kong — first sitting usually April to July and second sitting usually September to December (e.g., 2026 Second Sitting Part I Written on 15 October 2026 and Part II Practical on 14–18 December 2026); all three parts must be sat in Hong Kong, and approved eligibility is sitting-specific and non-transferable',
    mode: 'offline',
    duration:
      'Three separate parts sat in Hong Kong: Part I Written Test has two five-option Single Best Answer MCQ papers across eight subjects (Paper 1: three parts of 20 questions / 20 minutes each; Paper 2: five parts of 50 questions each, 1 hour per part); Part II Practical Test assesses manual dexterity across five simulated-clinical sections (with full instruments issued, phantom-head procedures, mandatory PPE, and possible viva voce); Part III Clinical Examination covers three sections via MCQs (Paediatric Dentistry & Orthodontics) and structured viva voce (Conservative/Periodontology/Prosthodontics and Oral & Maxillofacial Surgery; no live patients)',
    totalMarks:
      'Part-by-part pass/fail assessment mapped to DCHK’s “Competences for the Hong Kong Dentists” blueprint; candidates who fail individual papers/sections in Parts I, II, or III may re-sit only unsuccessful components while retaining partial pass credits for four diets or four years (whichever occurs first). Results are sent individually by email and registered post, with a 14-day appeal window',
    eligibility:
      'Established under Section 7A of the Dentists Registration Ordinance (Cap. 156). Applicants must have completed not less than four years of full-time approved dental training, hold a dental degree or qualification acceptable to the Council, be of good character, and pay the prescribed fee. DCHK maintains no pre-approved list of dental schools — every application is assessed individually by the Examination Committee for that specific sitting. Original signed application forms (Form 1 new Part I, Form 2 re-sit Part I, Form 3 Parts II/III) and Notary Public–notarized (or Secretariat-verified) supporting documents plus Certificates of Good Standing dated within three months (sent directly by every current/past dental council) must arrive by registered post or hand delivery during the application window (no fax, email, or late submissions). Candidates must pass Part I before applying to Part II alone or Parts II and III together (sitting Part III alone requires having passed Part II). The Council may refuse any applicant who fails any one part five times. Under Section 8B of the Ordinance, Licensing Examination passers must satisfactorily complete a Period of Assessment (normally 12 months) under Provisional Registration before applying for Full Registration.',
    websiteUrl: 'https://www.dchk.org.hk/en/le/index.html',
    costUsd:
      'HKD 10,650 per examination part (Part I Written, Part II Practical, and Part III Clinical are charged separately at HKD 10,650 each, effective 1 January 2025; payable upon eligibility confirmation)',
    descriptionEn:
      'DCHK LE is the Dental Council of Hong Kong’s three-part statutory Licensing Examination for non-locally trained dentists seeking registration. Set under Section 7A of Hong Kong’s Dentists Registration Ordinance (Cap. 156) and held normally twice annually in Hong Kong (April–July and September–December), the examination requires candidates to have completed at least four years of full-time dental training and hold an acceptable dental qualification, assessed individually by the Examination Committee with no pre-approved school list. Part I Written Test comprises two bilingual (English and Chinese) Single Best Answer MCQ papers covering eight subjects (Paper 1: three 20-question, 20-minute parts; Paper 2: five 50-question parts, 1 hour per part). After passing Part I, candidates may apply for Part II Practical Test alone or Parts II and III together (sitting Part III alone requires a Part II pass). Part II tests manual dexterity across five dental disciplines on phantom heads (with full instruments supplied and mandatory PPE) in Hong Kong’s designated dental hospital simulation laboratory, while Part III evaluates clinical decision-making across three sections via MCQs and structured viva voce without live patients (both Parts II and III allow English or Cantonese selected on the application form). Each part costs HKD 10,650 (effective 1 January 2025). Candidates may retain partial passes across Parts I, II, and III for four diets or four years, whichever occurs first, subject to the Council’s authority to bar applicants who fail any single part five times. DCHK does not issue past papers or run revision courses; passers subsequently complete a Section 8B Period of Assessment (normally 12 months) under Provisional Registration to qualify for Full Registration. This summary provides general educational guidance, not Hong Kong dental registration or immigration advice — confirm active sitting dates, Candidate’s Guides, and Cap. 156 requirements directly on dchk.org.hk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'DCHK — Licensing Examination Statutory Mandate (Section 7A, Dentists Registration Ordinance)',
        url: 'https://www.dchk.org.hk/en/le/index.html',
      },
      {
        label: 'DCHK — General Information (Twice-Annual Schedule, Three Parts & Language Options)',
        url: 'https://www.dchk.org.hk/en/le/general.html',
      },
      {
        label: 'DCHK — Eligibility for Application (4-Year Full-Time Training, Good Character & 5-Failure Rule)',
        url: 'https://www.dchk.org.hk/en/le/eligibility.html',
      },
      {
        label: 'DCHK — Application Procedures & Fees (HKD 10,650 Per Part, Forms 1–3 & Document Notarization)',
        url: 'https://www.dchk.org.hk/en/le/application.html',
      },
      {
        label: 'DCHK — Part I Written Test (Two Papers, 8 Subjects & Four-Diet/Four-Year Partial Pass Policy)',
        url: 'https://www.dchk.org.hk/en/le/written.html',
      },
      {
        label: 'DCHK — Part II Practical Test (Five Sections, Phantom Head, PPE & Four-Diet/Four-Year Policy)',
        url: 'https://www.dchk.org.hk/en/le/test.html',
      },
      {
        label: 'DCHK — Part III Clinical Examination (Three Sections, Structured Viva, No Live Patients & Partial Pass)',
        url: 'https://www.dchk.org.hk/en/le/clinical_examination.html',
      },
      {
        label: 'DCHK — Examination Results & Appeals (Email/Registered Post Notification & 14-Day Appeal Window)',
        url: 'https://www.dchk.org.hk/en/le/results.html',
      },
      {
        label: 'DCHK — Licensing Examination FAQ (Individual EC Assessment, Sitting Sequence & No Past Papers)',
        url: 'https://www.dchk.org.hk/en/le/faq.html',
      },
      {
        label: 'DCHK — Internship and Period of Assessment (Section 8B 12-Month Period of Assessment)',
        url: 'https://www.dchk.org.hk/en/internship/index.html',
      },
      {
        label: 'DCHK — Registration of Dentists (General Register Parts 1–5 & Specialist Register)',
        url: 'https://www.dchk.org.hk/en/registration/registration_requirements.html',
      },
      {
        label: 'DCHK — What’s New & Statutory Notices (Dentists Registration Ordinance, Cap. 156)',
        url: 'https://www.dchk.org.hk/en/whats_new/index.html',
      },
    ],
    lastVerified: '2026-12-15',
  },
];
