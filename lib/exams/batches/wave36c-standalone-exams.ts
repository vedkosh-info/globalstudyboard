import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 36C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 297 -> 303 exams,
 * crossing the 300+ published exams milestone):
 *   1. acca-uk                — ACCA Qualification Examinations [UK & Ireland]
 *   2. nbce-chiropractic-usa  — NBCE Parts I–IV & Physiotherapy Examinations [USA]
 *   3. cia-actuary-canada     — Canadian Institute of Actuaries (ACIA Capstone & FCIA) [Canada]
 *   4. ccea-chiropractic-anz  — CCEA Competency-Based Assessment (Chiropractic) [Australia & New Zealand]
 *   5. ebsq-surgery-europe    — UEMS European Board of Surgery Qualification (EBSQ / FEBS) [Europe]
 *   6. upsc-cge-india         — UPSC Combined Geo-Scientist Examination [India]
 *
 * Every fact, statutory citation, fee, timetable, attempt/time limit, eligibility rule, and URL
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * soft404=false, exactMatch=true) official Tier-1 regulator HTML & English PDF sources on 2026-12-16.
 */
export const WAVE36C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'acca-uk',
    slug: 'acca-uk',
    shortName: 'ACCA Exams',
    fullName:
      'Association of Chartered Certified Accountants (ACCA) Qualification Examinations',
    region: 'uk-ireland',
    domain: 'management',
    conductingBody: 'Association of Chartered Certified Accountants (ACCA)',
    frequency:
      'On-demand Computer-Based Exams (CBEs) year-round for Applied Knowledge (BT, MA, FA) and UK/Global LW; four annual session sittings (March, June, September, December) for Applied Skills and Strategic Professional (max 4 exams per quarterly cycle and 8 distinct exams per calendar year). March 2027 runs 1–5 March 2027 (entries open 10 Nov 2026; standard deadline 1 Feb 2027, late deadline 8 Feb 2027 at 23:59 UK time; results 12 April 2027); June and December offer all exam variants while March and September offer limited variants',
    mode: 'online',
    duration:
      'Three sequential computer-based exam (CBE) levels delivered at ACCA exam centres (with remote invigilation available in designated locations without exam centre provision): Applied Knowledge (BT, MA, FA — on-demand CBEs), Applied Skills (LW, PM, TX, FR, AA, FM — sessional CBEs except on-demand LW variants), and Strategic Professional (Essentials SBR and SBL, plus Options from AFM, APM, ATX, and AAA). Exams within a level may be taken in any order, but all outstanding papers in a level must be completed or entered before entering the next level; complemented by the Ethics and Professional Skills Module (EPSM) and 36 months of Practical Experience Requirement (PER)',
    totalMarks:
      'On-demand CBE results display immediately on screen and upload to myACCA within 72 hours; sessional CBE results release approximately six weeks after each sitting (12 April 2027 for March 2027; SMS result opt-in closes 7 days before release). Applied Knowledge, Applied Skills, and FIA passes never expire; Strategic Professional carries a seven-year completion rule from the first Strategic Professional pass (with stricter five-year stage rules for UK and Ireland registered auditor status)',
    eligibility:
      'Open to registered ACCA students meeting ACCA minimum entrance requirements; students who do not meet direct entry start on Foundations in Accountancy (FIA) and complete FBT, FMA, and FFA to progress into Applied Skills. Eligible prior degrees or qualifications may earn per-exam exemptions (for UK and Ireland practising certificate and audit qualification, exemptions must be based on qualifications less than five years old). To qualify for ACCA membership, candidates must pass all required exams, complete the Ethics and Professional Skills Module (EPSM — open after Applied Knowledge), and record 36 months of supervised Practical Experience Requirement (PER) plus 9 performance objectives (5 Essentials and 4 Technical) in MyExperience. ACCA notes that from 2027 the ACCA Qualification is changing; check accaglobal.com for redesign transition rules.',
    websiteUrl:
      'https://www.accaglobal.com/gb/en/qualifications/glance/acca/overview.html',
    costUsd:
      'Published GBP fees (verify regional tariffs on accaglobal.com): Initial registration GBP 89; Re-registration GBP 89; Annual student subscription 2027 GBP 146; Exemption fees GBP 86 per Applied Knowledge exam and GBP 114 per Applied Skills exam; Ethics and Professional Skills Module (EPSM) GBP 83; Applied Knowledge on-demand CBE centre fees are set locally by exam centres; March 2027 sessional standard / late entry (closes 1 Feb / 8 Feb 2027 at 23:59 GMT) — Applied Skills GBP 160 / GBP 409, Strategic Business Leader (SBL) GBP 282 / GBP 467, Strategic Business Reporting (SBR) and Options (AFM, APM, ATX, AAA) GBP 208 / GBP 467; Affiliate annual subscription 2027 GBP 171 (first 3 years) / GBP 342 permanent; Membership admission GBP 342 and annual subscription GBP 342',
    descriptionEn:
      'ACCA Exams are the Association of Chartered Certified Accountants’ three-level computer-based qualifying exams for Chartered Certified Accountants. Delivered as Computer-Based Exams (CBEs) at ACCA exam centres — with remote invigilation available in designated locations lacking centre provision — the qualification advances sequentially across Applied Knowledge (BT, MA, FA on-demand CBEs with immediate results uploaded within 72 hours), Applied Skills (LW, PM, TX, FR, AA, FM), and Strategic Professional (Essentials SBR and SBL, plus Options from AFM, APM, ATX, and AAA). Students may enter up to 4 exams per quarterly cycle (1 Jan–31 Mar, 1 Apr–30 Jun, 1 Jul–30 Sep, 1 Oct–31 Dec) and up to 8 distinct exams per calendar year; March 2027 sessional exams run 1–5 March 2027 (standard close 1 February, late close 8 February at 23:59 UK time; results 12 April 2027), while June and December offer all exam variants. Candidates without direct-entry qualifications begin through Foundations in Accountancy (FIA: FBT, FMA, FFA), and membership also requires the Ethics and Professional Skills Module (EPSM, GBP 83) plus 36 months of supervised Practical Experience Requirement (PER) and 9 performance objectives (5 Essentials and 4 Technical) signed off in MyExperience. Applied Knowledge and Applied Skills passes never expire, whereas Strategic Professional passes carry a seven-year completion window from the first Strategic Professional pass (with five-year stage and exemption rules aligned to Financial Reporting Council and Irish Auditing and Accounting Supervisory Authority requirements for UK and Ireland registered auditor status). Published 2027 GBP fees include GBP 89 registration, GBP 146 annual student subscription, GBP 160 Applied Skills standard entry, GBP 282 SBL, and GBP 208 SBR/Options; ACCA also notes that the qualification is being redesigned from 2027. This summary provides general educational guidance, not UK, Irish, or international accounting licensure, audit, or immigration advice — confirm active syllabi, 2027 redesign updates, exemptions, and regional fees directly on accaglobal.com.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ACCA — ACCA Qualification Overview (Structure & 2027 Redesign Notice)',
        url: 'https://www.accaglobal.com/gb/en/qualifications/glance/acca/overview.html',
      },
      {
        label: 'ACCA — About Our Exams (On-Demand vs Session CBEs & Immediate 72-Hour Results)',
        url: 'https://www.accaglobal.com/gb/en/student/exam-entry-and-administration/about-our-exams.html',
      },
      {
        label: 'ACCA — Important Dates (March 2027 Entry Deadlines, Exam Dates & 12 April Results)',
        url: 'https://www.accaglobal.com/gb/en/student/getting-started/important-dates.html',
      },
      {
        label: 'ACCA — Fees and Charges (2027 GBP Registration, Subscription, Exemption, EPSM & Exam Tariff)',
        url: 'https://www.accaglobal.com/gb/en/qualifications/accountancy-career/fees/fees-charges.html',
      },
      {
        label: 'ACCA — Exam Progression Rules (4/Cycle, 8/Year, Sequential Levels & FIA Route)',
        url: 'https://www.accaglobal.com/gb/en/student/exam-entry-and-administration/enter-an-exam/exam-progression-rules.html',
      },
      {
        label: 'ACCA — Time Limits (7-Year Strategic Professional Rule & 5-Year UK/Ireland Audit Qualification Rules)',
        url: 'https://www.accaglobal.com/gb/en/student/getting-started/rules-and-regulations-for-students/time-limits.html',
      },
      {
        label: 'ACCA — Exam Availability and Booking (Exam Centres & Remote Exam Eligibility)',
        url: 'https://www.accaglobal.com/gb/en/student/exam-entry-and-administration/enter-an-exam/exam-availability-and-booking.html',
      },
      {
        label: 'ACCA — Practical Experience Requirement (36 Months PER & 9 Performance Objectives)',
        url: 'https://www.accaglobal.com/gb/en/student/practical-experience-per.html',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'nbce-chiropractic-usa',
    slug: 'nbce-chiropractic-usa',
    shortName: 'NBCE Exams',
    fullName:
      'National Board of Chiropractic Examiners (NBCE) Parts I–IV & Physiotherapy Examinations',
    region: 'usa',
    domain: 'medicine',
    conductingBody: 'National Board of Chiropractic Examiners (NBCE)',
    frequency:
      'Parts I, II, III (with DXI), and Physiotherapy run in monthly computer-based testing windows across January–December 2027 at Prometric centers (16-day testing windows most months, plus selected 2-day on-campus chiropractic college weekends); scheduling and rescheduling close 17 days before the test date at 4:00 p.m. MT. Part IV operates 48 weeks per year (Friday–Sunday, 7:30 a.m.–5:30 p.m. MT) at the centralized NBCE Assessment Center in Greeley, Colorado',
    mode: 'online',
    duration:
      'Four sequential national licensing Parts plus elective Physiotherapy (Parts I–III and Physiotherapy are computer-based at Prometric/campus; Part IV is an in-person clinical practical in Greeley, Colorado): Part I Basic Sciences CBT (255 questions across 6 domains; 3 hours 26 minutes testing in a 4-hour appointment); Part II Clinical Sciences CBT (255 questions across 6 domains; 3 hours 26 minutes testing in a 4-hour appointment); Part III with Diagnostic Imaging Interpretation (DXI) CBT (80 TMCQs, 20 EMCQs, and 30 DXI sets; 4 hours testing in a 4-hour 31-minute appointment); Part IV Practical Exam (7 Case Management encounters — 2 min door chart, 14 min encounter, 6 min SOAP note — plus 1 Technique Station — 2 min door chart, 14 min for 10 adjustment set-ups); Physiotherapy (PHT) CBT (90 MCQs; 75 minutes testing in a 90-minute appointment)',
    totalMarks:
      'Recommended passing score of at least 375 across Part I (6 basic science domains), Part II (6 clinical science domains), Part III with DXI (80% clinical vignette items across 9 categories + 20% DXI across 6 categories), Part IV (practical clinical encounters and technique), and Physiotherapy; individual U.S. state licensing boards establish their own passing and licensure standards. Part IV scores release 4 weeks after the appointment date',
    eligibility:
      'Enrolled students and graduates of accredited chiropractic colleges: Part I opens in the second year of study; Part II opens in the third year; Part III requires completing Part I and being within 9 months of graduation; Part IV requires passing Part I and being within 6 months of graduation (or graduated); elective Physiotherapy (PHT) requires completing at least 120 hours of recognized physiotherapy instruction. CBT appointments at Prometric may be rescheduled or cancelled at no charge 30+ days before the appointment, for USD 50 (paid to Prometric) at 29–18 days prior, and with no changes or refunds at 17 days or less. NBCE also administers specialty SPEC and Acupuncture examinations.',
    websiteUrl: 'https://www.mynbce.org/prepare/',
    costUsd:
      'Published NBCE USD examination fees: Part I USD 710; Part II USD 710; Part III USD 710; Part IV USD 1,585; Physiotherapy (PHT) USD 450; SPEC USD 1,500; Acupuncture USD 750. Optional Prometric reschedule/cancellation fee at 29–18 days prior is USD 50 (free 30+ days prior; no changes or refunds within 17 days). Optional practice sample tests cost USD 15 per Part I/II domain or Physiotherapy/SPEC/Acupuncture (USD 60 for all Part I or Part II domains; Part III sample items free)',
    descriptionEn:
      'NBCE Exams (Parts I–IV and Physiotherapy) are the National Board of Chiropractic Examiners’ national licensing exams for U.S. chiropractic licensure. Administered through computer-based testing (CBT) at Prometric test centers and accredited chiropractic colleges for Parts I, II, III (with DXI), and Physiotherapy — alongside centralized in-person practical testing for Part IV at the NBCE Assessment Center in Greeley, Colorado (operating 48 weeks per year, Friday–Sunday, 7:30 a.m.–5:30 p.m. MT) — the sequence evaluates basic sciences, clinical knowledge, diagnostic imaging, and patient-care skills. Part I (2nd-year eligibility, USD 710) and Part II (3rd-year eligibility, USD 710) each contain 255 questions across six domains in a 3-hour 26-minute testing session (4-hour appointment). Part III with DXI (USD 710; requires Part I and being within 9 months of graduation) spans 4 testing hours across 80 TMCQs, 20 EMCQs (80% across 9 clinical categories), and 30 Diagnostic Imaging Interpretation sets (20% across 6 categories). Part IV (USD 1,585; requires Part I and being within 6 months of graduation or graduated) comprises 7 Case Management encounters (2-minute door chart, 14-minute encounter, 6-minute SOAP note) plus 1 Technique Station (10 adjustment set-ups in 14 minutes), releasing scores 4 weeks after the appointment. Elective Physiotherapy (USD 450; requires 120 hours of recognized instruction) tests 90 MCQs in 75 minutes, and monthly 2027 CBT windows close scheduling 17 days prior at 4:00 p.m. MT (USD 50 Prometric reschedule fee 29–18 days prior). NBCE publishes a recommended passing score of 375 across Parts I–IV and Physiotherapy while individual U.S. state boards set final licensure standards. This summary provides general educational guidance, not U.S. state chiropractic licensure or immigration advice — confirm active state board score rules and schedules directly on mynbce.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'NBCE — Prepare & Exam Application Overview',
        url: 'https://www.mynbce.org/prepare/',
      },
      {
        label: 'NBCE — Part I Basic Sciences Exam (255 Questions, 6 Domains, 3h 26m & 375 Score)',
        url: 'https://www.mynbce.org/part-i/',
      },
      {
        label: 'NBCE — Part II Clinical Sciences Exam (255 Questions, 6 Domains, 3h 26m & 375 Score)',
        url: 'https://www.mynbce.org/part-ii-exam/',
      },
      {
        label: 'NBCE — Part III with DXI (80 TMCQ, 20 EMCQ, 30 DXI Sets, 4 Hours & 375 Score)',
        url: 'https://www.mynbce.org/pt-iii/',
      },
      {
        label: 'NBCE — Part IV Practical Exam (Greeley Assessment Center, 7 Case Management + Technique & 4-Week Release)',
        url: 'https://www.mynbce.org/part-iv-exam/',
      },
      {
        label: 'NBCE — Physiotherapy (PHT) Exam (120 Hours Instruction, 90 MCQs & 75 Minutes)',
        url: 'https://www.mynbce.org/physiotherapy/',
      },
      {
        label: 'NBCE — 2027 CBT Dates & Deadlines (Monthly Prometric Windows & 17-Day Cutoff)',
        url: 'https://www.mynbce.org/deadlines-cbt/',
      },
      {
        label: 'NBCE — Fee Schedules (Parts I–IV, Physiotherapy, SPEC, Acupuncture & Sample Tests)',
        url: 'https://www.mynbce.org/fee-schedules/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'cia-actuary-canada',
    slug: 'cia-actuary-canada',
    shortName: 'CIA Actuarial Exams',
    fullName:
      'Canadian Institute of Actuaries (CIA) ACIA Capstone & FCIA Qualifying Examinations',
    region: 'canada',
    domain: 'management',
    conductingBody: 'Canadian Institute of Actuaries (CIA)',
    frequency:
      'Offered twice annually in spring and fall as bilingual (English and French) virtual examinations. Published Spring 2027 dates: ACIA Capstone Exam 22–24 March 2027 (registration deadline 8 February 2027 at 23:59); FCIA Exam 1 across 30 March–15 April 2027 (F1FIE 30 Mar, F1GB 6 Apr, F1RET 8 Apr, F1PC 13 Apr, F1ILA 15 Apr); FCIA Exam 3 across 11–20 May 2027 (F3GB 11 May, F3RET 13 May, F3PC 18 May, F3ILA/F3FIE/F3BNK 20 May). Professionalism Workshops run January–June and September–November',
    mode: 'online',
    duration:
      'Bilingual (English and French) virtual examinations: ACIA Capstone Exam is a two-day virtual examination testing integrated actuarial concepts and communication skills for Associate (ACIA) candidates; FCIA Exams F1–F3 (with published Spring 2027 Exam 1 and Exam 3 running as four-hour virtual open-book specialized track examinations) span Group Benefits (GB), Retirement Benefits (RET), Property and Casualty Insurance (PC), Individual Life Insurance and Annuities (ILA), Finance, Investments and Enterprise Risk Management (FIE), and Banking Applications (BNK), complemented by asynchronous ACIA/FCIA Modules 1 & 2, the Professionalism Workshop, and the Advanced Professionalism and Leadership Course (APLC)',
    totalMarks:
      'Graded pass/fail per sitting; CIA publishes aggregate sitting participation and pass-rate summaries (Spring 2026 ACIA Capstone: 43% across 95 eligible participants; Spring 2026 FCIA exams: 48% across 184 eligible participants). Examination appeals carry a non-refundable administrative fee of approximately CAD 300',
    eligibility:
      'Candidates must hold CIA Student, Candidate, or ACIA membership to register for CIA educational products. Student membership (no annual fee) serves students enrolled in CIA-accredited Canadian actuarial university programs and remains available up to two years post-graduation; Candidate membership (CAD 75 annual fee plus CAD 75 application fee) serves others and requires enrolling in a CIA educational product within two years to maintain good standing. Three qualification pathways lead to ACIA and FCIA: Pathway 1 (CIA-accredited actuarial degree + ACIA Modules 1 & 2 + ACIA Capstone Exam + Professionalism Workshop, followed by FCIA Modules 1 & 2, FCIA Exams F1–F3, APLC, and 3 years experience in the last 6 years including 12 months Canadian experience while ACIA in the last 3 years); Pathway 2 (SOA/CAS preliminary credits or associate/designation holders from recognized or non-recognized IAA bodies; legacy UAP credits confirmed by 31 October 2023 do not lapse); and Pathway 3A/3B (recognized Fellows from ASSA, CAS, DAV, IAAust, IFoA, SAI, or SOA).',
    websiteUrl: 'https://www.cia-ica.ca/becoming-a-member/courses-and-exams/',
    costUsd:
      'Published CIA CAD education fees (updated 1 April 2026, reviewed annually; subject to applicable taxes): ACIA Capstone Exam Spring 2027 CAD 1,430 (CAD 200 cancellation admin fee); ACIA Module 1 CAD 765 (retake CAD 382.50); ACIA Module 2 CAD 1,275 (retake CAD 637.50); Professionalism Workshop CAD 825–840; FCIA Exams Spring 2027 CAD 1,375 per exam (CAD 200 cancellation admin fee); FCIA Modules 1 & 2 CAD 1,430 each (retake CAD 715 each); APLC CAD 1,955; Examination appeal approx. CAD 300. Annual membership fees (1 April 2026–31 March 2027, GST/HST-exempt): Student CAD 0; Candidate CAD 75/yr (+ CAD 75 non-refundable app fee); Associate (<5 yrs) CAD 465 / (>=5 yrs) CAD 1,325 (+ CAD 75 app fee); Fellow CAD 1,575 (+ CAD 150 app fee)',
    descriptionEn:
      'CIA Actuarial Exams are the Canadian Institute of Actuaries’ bilingual virtual exams for Associate (ACIA) and Fellow (FCIA) qualification in Canada. Offered twice yearly in spring and fall in English and French, CIA’s examination system comprises the two-day virtual ACIA Capstone Exam (Spring 2027: 22–24 March 2027, registration closing 8 February 2027 at 23:59) and FCIA track examinations F1–F3 (with published Spring 2027 Exam 1 and Exam 3 running as four-hour virtual open-book exams) across six specialized tracks: Group Benefits (GB), Retirement Benefits (RET), Property and Casualty Insurance (PC), Individual Life Insurance and Annuities (ILA), Finance, Investments and Enterprise Risk Management (FIE), and Banking Applications (BNK) — with Spring 2027 FCIA Exam 1 running 30 March–15 April 2027 and FCIA Exam 3 running 11–20 May 2027. Candidates progress through three qualification pathways: Pathway 1 (CIA-accredited actuarial science university degree, ACIA Modules 1 & 2, ACIA Capstone Exam, and CIA Professionalism Workshop, then FCIA Modules 1 & 2, FCIA Exams F1–F3, the Advanced Professionalism and Leadership Course [APLC], and 3 years of experience within 6 years including 12 months of Canadian experience while ACIA in the last 3 years), Pathway 2 (SOA/CAS preliminary credits or associate/IAA actuarial designations, with legacy UAP credits confirmed by 31 October 2023 never lapsing), or Pathway 3A/3B (recognized Fellows from ASSA, CAS, DAV, IAAust, IFoA, SAI, or SOA). Registration requires CIA Student (CAD 0), Candidate (CAD 75/year + CAD 75 application fee), or ACIA membership; published Spring 2027 education fees are CAD 1,430 for the ACIA Capstone Exam and CAD 1,375 per FCIA exam (plus applicable taxes; module retakes at 50%; CAD 200 exam cancellation admin fee; approx. CAD 300 appeal fee). This summary provides general educational guidance, not Canadian actuarial credentialing, financial, or immigration advice — confirm active syllabi, transition rules, and annual CAD fees directly on cia-ica.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CIA — Courses and Exams Catalogue (Spring 2027 Virtual Bilingual Schedule)',
        url: 'https://www.cia-ica.ca/becoming-a-member/courses-and-exams/',
      },
      {
        label: 'CIA — Qualification Pathways (Pathways 1, 2 & 3 Experience / Fast-Track to ACIA and FCIA)',
        url: 'https://www.cia-ica.ca/becoming-a-member/qualification-pathways/',
      },
      {
        label: 'CIA — Becoming a Student or Candidate (Enrolment & 2-Year Product Rule)',
        url: 'https://www.cia-ica.ca/becoming-a-member/becoming-a-student-or-candidate/',
      },
      {
        label: 'CIA — ACIA Capstone Exam (22–24 March 2027, 2-Day Virtual Bilingual Format & 8 Feb Deadline)',
        url: 'https://www.cia-ica.ca/courses-and-exams/acia-capstone-exam-2/',
      },
      {
        label: 'CIA — FCIA Exam 1 (30 March–15 April 2027, 4-Hour Virtual Open-Book Tracks)',
        url: 'https://www.cia-ica.ca/courses-and-exams/fcia-exam-1/',
      },
      {
        label: 'CIA — FCIA Exam 3 (11–20 May 2027, 4-Hour Virtual Open-Book Tracks)',
        url: 'https://www.cia-ica.ca/courses-and-exams/fcia-exam-3/',
      },
      {
        label: 'CIA — Fees for CIA Education Programs (Spring 2027 CAD 1,430 Capstone, CAD 1,375 FCIA & Cancellation Policy)',
        url: 'https://www.cia-ica.ca/becoming-a-member/fees-for-cia-education-programs/',
      },
      {
        label: 'CIA — Membership Fees (2026–2027 Annual Student, Candidate, ACIA & FCIA CAD Dues)',
        url: 'https://www.cia-ica.ca/being-a-member/membership-fees/',
      },
      {
        label: 'CIA — ACIA and FCIA Exam Results (2024–2026 Sitting Participation & Pass Rates)',
        url: 'https://www.cia-ica.ca/becoming-a-member/courses-and-exams/acia-and-fcia-exam-results/',
      },
      {
        label: 'CIA — Education FAQ (Pathways 3A/3B, Non-Lapsing UAP Credits & Experience Rules)',
        url: 'https://www.cia-ica.ca/becoming-a-member/education-faq/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'ccea-chiropractic-anz',
    slug: 'ccea-chiropractic-anz',
    shortName: 'CCEA Chiropractic',
    fullName:
      'Council on Chiropractic Education Australasia (CCEA) Competency-Based Assessment',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Council on Chiropractic Education Australasia (CCEA)',
    frequency:
      'Three scheduled in-person Stage 2 Competency-Based Assessment sessions per year rotating across Australia and New Zealand (four consecutive days per session): published sessions include Auckland (New Zealand College of Chiropractic, 30 June–3 July 2026, enrolment due 18 May 2026), Perth (Murdoch University, 23–27 November 2026, enrolment due 12 October 2026), and Sydney (Macquarie University, 8–12 February 2027, enrolment due 18 December 2026). Stage 1 Desktop Audit runs year-round and takes up to six weeks after all documents and payment are received',
    mode: 'offline',
    duration:
      'Two-stage skills assessment: Stage 1 Desktop Audit (electronic qualification review from country of residence via Forms A–E) followed by in-person Stage 2 Competency-Based Assessment in English over four consecutive days across three parts (10 sections): Part 1 Written Basic Competency (Section 1 Principles of Chiropractic 1 hour; Section 2 Basic Sciences 2 hours — MCQs, short answers, short essays), Part 2 Written Clinical Competency (Sections 3–4 Neurology/Orthopaedics & Differential Diagnosis 2 hours each; Sections 5–6 Diagnostic Imaging & Radiographic Practice 1 hour each — MCQs, short answers, EMQs, short essays), and Part 3 Practical Clinical Competency (Section 7 Clinical Cases viva voce 1 hour; Section 8 Manipulative Skills demonstration 30 min; Section 9 Image Interpretation 30 min; Section 10 Radiographic Positioning live demonstration 15 min), plus mandatory Cultural Safety Training from June 2026',
    totalMarks:
      'Pass mark of 50% for each written section in Part 1 and Part 2, plus demonstrated competency across all four Part 3 practical clinical sections assessed by academic and clinical panels. Email results release up to 28 days post-assessment; full competence yields an official Assessment Letter and Certificate of Attainment for registration and/or skilled migration (ANZSCO 252111), though separate registration with Ahpra/Chiropractic Board of Australia or the New Zealand Chiropractic Board is required',
    eligibility:
      'Applies to overseas-qualified chiropractors seeking skilled migration (ANZSCO 252111 for the Australian Department of Home Affairs or Immigration New Zealand) and/or registration with the Chiropractic Board of Australia (under the Health Practitioner Regulation National Law Act 2009) or New Zealand Chiropractic Board (under the Health Practitioners Competence Assurance Act 2003); recent ANZ accredited graduates or unrestricted ANZ registrants applying via Form A are exempt from Stage 2. CCEA notes chiropractic work experience references are no longer required. Stage 2 requires a successful Stage 1 Desktop Audit issued within the prior 3 years plus mandatory Cultural Safety Training (introduced from the June 2026 Auckland session). Candidates have up to 3 attempts per Stage 2 section and must achieve full competence within 3 years and 1 month from their initial Stage 2 sitting (supplementary written assessments may be offered within 28 days of results).',
    websiteUrl: 'https://www.ccea.com.au/overview-of-assessment-process',
    costUsd:
      'Published AUD GST-free fees from 1 July 2025 (CCEA notes CPI fee adjustments apply from 1 July 2026 for 2026/27 — confirm active fees on ccea.com.au): Stage 1 Desktop Audit (non-refundable) — Form A AUD 884, Form B AUD 1,009, Form C AUD 1,446, Form D AUD 499, Form E AUD 2,226 (practical only) or AUD 3,557 (written and practical); Stage 2 Competency-Based Assessment — Part 1 AUD 447, Part 2 AUD 1,331, Part 3 AUD 2,226, Mandatory Cultural Safety Training AUD 370; Supplementary/Resits — Part 1 AUD 447/paper, Part 2 AUD 1,331 all (Sections 3–4 AUD 374/paper; Sections 5–6 AUD 291/paper), Part 3 AUD 2,226 all (Section 7 AUD 728; Sections 8–10 AUD 499 each); Appeals — Stage 1 AUD 281, Stage 2 AUD 562; Certificate re-issue AUD 83',
    descriptionEn:
      'CCEA Chiropractic Assessment is the two-stage skills exam for overseas chiropractors seeking registration or migration in Australia and New Zealand. Administered by the Council on Chiropractic Education Australasia (CCEA) — the assessing authority for Chiropractor (ANZSCO 252111) for Australia’s Department of Home Affairs and the statutory assessment body for the Chiropractic Board of Australia (under the Health Practitioner Regulation National Law Act 2009) and the New Zealand Chiropractic Board (under the Health Practitioners Competence Assurance Act 2003) — the process opens with Stage 1 Desktop Audit (electronic Forms A–E processed within up to six weeks; chiropractic work experience references are no longer required, and outcomes remain valid for 3 years to begin Stage 2). Overseas-qualified candidates who require Stage 2 complete an in-person four-day English Competency-Based Assessment held three times yearly across rotating ANZ hosts (Auckland June–July 2026, Perth November 2026, and Sydney 8–12 February 2027 at Macquarie University) alongside mandatory Cultural Safety Training (effective from June 2026). Stage 2 spans 10 sections across three parts: Part 1 Written Basic Competency (1-hour and 2-hour papers, 50% pass mark), Part 2 Written Clinical Competency (two 2-hour and two 1-hour papers, 50% pass mark each), and Part 3 Practical Clinical Competency (1-hour clinical viva, 30-min manipulative technique set-up, 30-min image interpretation, and 15-min live radiographic positioning). Candidates have up to 3 attempts per Stage 2 section within 3 years and 1 month of their first sitting (results release by email up to 28 days later; supplementary written exams may be offered within 28 days). Published GST-free baseline fees from 1 July 2025 (subject to 1 July 2026 CPI adjustment) include AUD 884–1,446 for Forms A–C, AUD 447/1,331/2,226 for Stage 2 Parts 1–3, and AUD 370 for Cultural Safety Training. This summary provides general educational guidance, not Australian or New Zealand healthcare registration or immigration advice — confirm CPI-adjusted 2026/27 AUD fees, visa subclasses, and registration rules directly on ccea.com.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CCEA — Overview of Assessment Process (Two-Stage Desktop Audit & Stage 2 Process)',
        url: 'https://www.ccea.com.au/overview-of-assessment-process',
      },
      {
        label: 'CCEA — Skills Assessment Requirements (Forms A–E, June 2026 CST & Removal of Work References)',
        url: 'https://www.ccea.com.au/skills-assessment-requirements',
      },
      {
        label: 'CCEA — Assessment Forms and Fees (AUD Fee Schedule & 1 July 2026 CPI Adjustment Notice)',
        url: 'https://www.ccea.com.au/assessment-forms-and-fees',
      },
      {
        label: 'CCEA — Session 2 Competency-Based Assessment (Auckland, 30 June–3 July 2026)',
        url: 'https://www.ccea.com.au/session-2-competency-based-assessment-auckland-new-zealand',
      },
      {
        label: 'CCEA — Session 3 Competency-Based Assessment (Perth, 23–27 November 2026)',
        url: 'https://www.ccea.com.au/session-3-competency-based-assessment',
      },
      {
        label: 'CCEA — Session 1 Competency-Based Assessment (Sydney, 8–12 February 2027)',
        url: 'https://www.ccea.com.au/session1-competency-based-assessment-sydney-nsw-australia',
      },
      {
        label: 'CCEA — Candidate Guide (Statutory Authority, 3-Year Stage 1, 10-Section Stage 2, 50% Pass Mark, 3-Attempt / 3-Yr-1-Mo Limit & GST-Free Fees, PDF)',
        url: 'https://static1.squarespace.com/static/619ad68aad4524745de58b0d/t/69b10a6e43c7fd5056f85825/1784115803713/28SP+2611+CCEA+-+Candidate+Guide+Update+-+Web++V2.pdf',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'ebsq-surgery-europe',
    slug: 'ebsq-surgery-europe',
    shortName: 'UEMS EBSQ Surgery',
    fullName:
      'European Board of Surgery Qualification (UEMS-EBSQ — Fellow of the European Board of Surgery, FEBS)',
    region: 'europe',
    domain: 'medicine',
    conductingBody:
      'European Union of Medical Specialists (UEMS) Section of Surgery',
    frequency:
      'Held annually (or semi-annually in selected divisions) per surgical specialty across European host cities and online written sittings via the QuizOne portal (first-come, first-served limited places). Published 2026–2027 sittings include: Coloproctology 20 March 2027 (Istanbul, Türkiye; cap 40 candidates; 1-year retake wait after failure), General Surgery 1–3 September 2027 (Ankara, Türkiye; application deadline 30 April 2027), Surgical Oncology 2027 online written (date TBA) with German oral in September 2027 (Hamburg, Germany) and multi-language oral 9 November 2027 (Vienna, Austria), and Breast Surgery 2026 online written (24 April 2026) plus onsite Vienna oral (24–25 October 2026; optional OSCE)',
    mode: 'both',
    duration:
      'Two-step validation across 12 UEMS surgical specialties (Breast Surgery, Surgical Oncology, Endocrine Surgery, Emergency Surgery, General Surgery, HPB Surgery, Coloproctology, Upper GI Surgery, Trauma Surgery, Abdominal Wall Surgery, Metabolic-Bariatric Surgery, Minimally Invasive Surgery, plus Transplantation’s 4 boards): Part I Eligibility review on QuizOne followed by specialty-specific Part II Written (online or onsite) and Oral exams. Examples: General Surgery (2 days: 3-hour 150 Type-A MCQ written + 9 nine-minute clinical oral stations, English only); Surgical Oncology (online 120-min 60-MCQ written in 7 languages with no negative marking + four 15-min oral tasks: 2 clinical cases and 2 scientific papers provided 1 hour prior); Coloproctology (1-hour written case discussion + 30-min general clinical viva + 30-min academic paper viva, English only)',
    totalMarks:
      'Passing standards vary by surgical division (for example, Surgical Oncology applies Angoff standard setting, typically 55%–65% on the written MCQ with no negative marking; Coloproctology requires at least 60% on each of the three parts and at least 66% overall with the written case counting double). Results release by email within 2 weeks and FEBS certificates dispatch within 2 months (3-month error-correction reissue window; lost certificate re-issue EUR 300 via DHL). UEMS explicitly notes that the Fellow of the European Board of Surgery (FEBS) title has no automatic legal recognition and confers no automatic right to practise in the EU or any other country',
    eligibility:
      'Open to specialist surgical trainees and certified surgeons meeting their division’s postgraduate training floor, signed supervisor operative logbook, primary medical qualification, medical registration, CV, and trainer declarations uploaded as complete PDFs on QuizOne (no email documents or late submissions accepted). Specialty requirements vary: General Surgery requires 6 postgraduate training years; Coloproctology requires 7 years (at least 5 in specialist surgical units plus 2+ in coloproctology) for applicants from/working/trained in an EU, UEMS, or associated UEMS country; Surgical Oncology accepts European and non-European licensed surgeons with CCST and at least 2 years in a designated surgical oncology center (or 3 years outside one). Approved eligibility is specialty-specific and remains valid for two years (24 months) for sitting or postponing without re-paying the eligibility fee.',
    websiteUrl: 'https://uemssurg.org/whatwedo/ebsq-examinations/',
    costUsd:
      'Published specialty-specific EUR fees payable via PayPal on QuizOne (all fees non-refundable; manual payment authorized only where PayPal is unavailable): General Surgery EUR 1,200 total (EUR 450 Eligibility + EUR 750 Examination); Breast Surgery EUR 1,000 total (EUR 150 Eligibility + EUR 350 Written + EUR 500 Oral; optional OSCE EUR 250); Coloproctology EUR 900 total from 2027 (EUR 200 Eligibility + EUR 700 Examination). Transferring exam fees to a later sitting within the 24-month eligibility window incurs a EUR 90 administration fee if cancelled ahead of the specialty notice cutoff (30 days General Surgery/Breast; 90 days Coloproctology); lost certificate re-issue costs EUR 300',
    descriptionEn:
      'UEMS EBSQ Surgery comprises the European Board of Surgery Qualification specialty exams conferring Fellow of the European Board of Surgery (FEBS). Organized across 12 surgical divisions and working groups of the UEMS Section of Surgery (including General Surgery, Surgical Oncology, Breast Surgery, Coloproctology, HPB, Upper GI, Endocrine, Emergency, Trauma, Abdominal Wall, Metabolic-Bariatric, Minimally Invasive Surgery, and Transplantation’s four European Boards), every EBSQ examination follows a two-step process via QuizOne: Part I Eligibility review (complete PDF upload of credentials, trainer declarations, and supervisor-signed operative logbook; approved eligibility is specialty-specific and valid for two years) followed by specialty-specific Part II Written and Oral examinations. Published 2026–2027 sittings include Coloproctology on 20 March 2027 in Istanbul (max 40 candidates; 1-hour written case + two 30-min vivas; >= 60% per part and >= 66% weighted overall; EUR 900 total; 1-year retake wait after failure), General Surgery on 1–3 September 2027 in Ankara (deadline 30 April 2027; 3-hour 150-MCQ written + 9 nine-minute clinical oral stations; EUR 1,200 total), Surgical Oncology (2027 online 120-min 60-MCQ written in 7 languages with Angoff standard setting, no negative marking, plus four 15-min oral tasks in Hamburg [Sep 2027, German] or Vienna [9 Nov 2027, multi-language]), and Breast Surgery (2026 online written + Vienna oral; EUR 1,000 total plus EUR 250 optional OSCE). Results release by email within 2 weeks and FEBS certificates arrive within 2 months (EUR 300 DHL re-issue if lost). UEMS states clearly that FEBS is a high-level European standard-setting diploma with no automatic legal recognition or right to independent practice in the EU or any other country. This summary provides general educational guidance, not European specialist medical licensure or immigration advice — confirm active specialty syllabi, deadlines, and EUR fees directly on uemssurg.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UEMS Section of Surgery — EBSQ Examinations & FEBS Legal Status Overview',
        url: 'https://uemssurg.org/whatwedo/ebsq-examinations/',
      },
      {
        label: 'UEMS Section of Surgery — 12 Surgical Specialties & 4 Transplantation Boards',
        url: 'https://uemssurg.org/surgicalspecialties/',
      },
      {
        label: 'UEMS Section of Surgery — EBSQ FAQ (QuizOne, 2-Year Eligibility, 2-Week Results & 2-Month Certificates)',
        url: 'https://uemssurg.org/whatwedo/ebsq-examinations/faq/',
      },
      {
        label: 'UEMS Section of Surgery — General Surgery EBSQ (1–3 Sep 2027 Ankara, 150 MCQs + 9 Stations & EUR 1,200 Fee)',
        url: 'https://uemssurg.org/surgicalspecialties/general-surgery/ebsq-examinations/',
      },
      {
        label: 'UEMS Section of Surgery — Surgical Oncology EBSQ (2027 Online 60 MCQs, 7 Languages, Angoff Pass & Vienna/Hamburg Oral)',
        url: 'https://uemssurg.org/surgicalspecialties/surgical-oncology/ebsq-examinations/',
      },
      {
        label: 'UEMS Section of Surgery — Breast Surgery EBSQ (Online Written, Vienna Oral, EUR 1,000 Fee & EUR 250 OSCE)',
        url: 'https://uemssurg.org/surgicalspecialties/breast-surgery/ebsq-examinations/',
      },
      {
        label: 'UEMS Section of Surgery — Coloproctology EBSQ (20 Mar 2027 Istanbul, 7-Yr Training, 60%/66% Pass & EUR 900 Fee)',
        url: 'https://uemssurg.org/surgicalspecialties/coloproctology/ebsq-examinations/',
      },
    ],
    lastVerified: '2026-12-16',
  },

  {
    id: 'upsc-cge-india',
    slug: 'upsc-cge-india',
    shortName: 'UPSC Geo-Scientist',
    fullName:
      'UPSC Combined Geo-Scientist Examination (Preliminary, Main & Personality Test)',
    region: 'india',
    domain: 'science',
    conductingBody: 'Union Public Service Commission (UPSC)',
    frequency:
      'Once annually under Gazette of India notification (Ministry of Mines Rules): Combined Geo-Scientist Examination 2027 (Examination Notice No. 01/2027-GEOL, notified 2 September 2026; applications closed 22 September 2026 at 06:00 PM) holds Stage-I Preliminary (one day, 21 centres) on Sunday, 10 January 2027 (Paper-I 09:30–11:30 AM, Paper-II 02:00–04:00 PM) and Stage-II Main (9 centres) on 19 & 20 June 2027',
    mode: 'offline',
    duration:
      'Three-stage examination set and answered in English only recruiting into Category-I posts in the Geological Survey of India (Ministry of Mines) and Category-II posts in the Central Ground Water Board (Ministry of Jal Shakti): Stage-I Preliminary (two 2-hour objective MCQ papers on OMR sheets with black ball pen totaling 400 marks — Paper-I General Studies 100 marks + Paper-II stream-specific Geology/Hydrogeology, Geophysics, or Chemistry 300 marks; calculators prohibited; 1/3 negative marking); Stage-II Main (three 3-hour conventional descriptive papers × 200 marks = 600 marks per stream; non-programmable pocket calculators allowed); Stage-III Personality Test/Interview (200 marks)',
    totalMarks:
      '1,200 marks combined for final order of merit: Stage-I Preliminary 400 marks (counted in final merit; approx. 6–7× vacancies advance to Main based on minimum qualifying marks in both papers), Stage-II Main 600 marks (mandatory appearance in all three papers or candidature stands rejected), and Stage-III Personality Test/Interview 200 marks. Wrong answers in objective papers deduct one-third (1/3) of question marks; blank answers carry no penalty',
    eligibility:
      'Age limit 21–32 years as on 1 January 2027 (born 2 January 1995 to 1 January 2006), with up to 5 years upper-age relaxation for eligible Geological Survey of India / Central Ground Water Board government servants and statutory relaxations (5 years SC/ST, 3 years OBC, 10 years eligible PwBD, and specified ex-servicemen relaxations under Gazette rules). Minimum educational qualification: recognized Master’s degree (minimum two years post-graduation or integrated Master’s) in Geology/Applied Geology/Marine Geology/Hydrogeology/Earth Science/Geochemistry, Physics/Applied Physics/Geophysics, or Chemistry/Applied/Analytical Chemistry depending on the Group A or Group B post. Final-year candidates may apply provisionally and must upload passing proof on the Common Application Form (CAF) within 10 days after Stage-II Main results. Applications file online solely at upsconline.nic.in using a lifetime Universal Registration Number (URN), CAF, and Examination Specific Module (no withdrawal or post-submission edit allowed; mandatory face authentication at venue; entry closes 30 minutes prior).',
    websiteUrl:
      'https://www.upsc.gov.in/active-examinations/combined-geo-scientist-preliminary-examination-2027-2/',
    costUsd:
      'INR 200 (payable via net banking, Visa/Master/RuPay credit or debit card, or UPI); fee is non-refundable and cannot be held in reserve for any other examination or selection. Female candidates and SC, ST, and PwBD candidates are fully exempted from paying the examination fee (no fee exemption applies to OBC or EWS candidates)',
    descriptionEn:
      'UPSC Geo-Scientist is India’s annual three-stage examination for Group A and Group B geology, geophysics, chemistry, and hydrogeology posts. Conducted by the Union Public Service Commission — a constitutional body established under Article 315 of the Constitution of India — under Ministry of Mines Gazette Rules, the examination recruits into Category-I posts in the Geological Survey of India (Geologist, Geophysicist, Chemist, and Assistant Group B posts) and Category-II posts in the Central Ground Water Board under the Ministry of Jal Shakti (Scientist B Hydrogeology/Chemical/Geophysics and Assistant Group B posts). Under Examination Notice No. 01/2027-GEOL (notified 2 September 2026; applications closed 22 September 2026 via upsconline.nic.in using Universal Registration Number [URN] and Common Application Form [CAF], with no post-submission withdrawal or edits), the 2027 cycle holds Stage-I Preliminary on Sunday, 10 January 2027 across 21 centres (Paper-I General Studies 09:30–11:30 AM, 100 marks; Paper-II stream-specific subject 02:00–04:00 PM, 300 marks; OMR sheet with black ball pen; one-third negative marking; calculators barred) and Stage-II Main on 19 & 20 June 2027 across 9 centres (three 3-hour conventional descriptive papers in English totaling 600 marks; non-programmable pocket calculators allowed), followed by a 200-mark Stage-III Personality Test/Interview (1,200 marks combined for final merit, with Stage-I marks counted and roughly 6–7× vacancies advancing to Main). Candidates must be aged 21–32 on 1 January 2027 (with departmental and statutory relaxations) and hold a recognized Master’s or integrated Master’s degree in the relevant earth/physical/chemical science stream (final-year candidates upload passing proof within 10 days after Stage-II results); mandatory venue face authentication and a 30-minute pre-exam entry cutoff apply, with a 5-day online portal for question-paper and provisional answer-key representations (days 3–7 post-exam). The examination fee is INR 200 (non-refundable; female, SC, ST, and PwBD candidates are exempt). This summary provides general educational guidance, not Indian civil-service or legal advice — confirm active Gazette rules, physical standards, and centre notices directly on upsc.gov.in.',
    collegesAccepting: [],
    sources: [
      {
        label: 'UPSC — Combined Geo-Scientist (Preliminary) Examination, 2027 Portal (Notice 01/2027-GEOL & Key Dates)',
        url: 'https://www.upsc.gov.in/active-examinations/combined-geo-scientist-preliminary-examination-2027-2/',
      },
      {
        label: 'UPSC — Combined Geo-Scientist Examination, 2027 Official Notice (01/2027-GEOL: Plan, 1,200 Marks, Age, Qualifications & INR 200 Fee, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/08/Notif-CGSPE-2027-Engl-020926.pdf',
      },
      {
        label: 'UPSC — Combined Geo-Scientist (Preliminary) Examination, 2027 Official Time Table (10 January 2027 Sessions, PDF)',
        url: 'https://www.upsc.gov.in/uploads/2026/10/TT-CGeoScnstPre-2027-Engl-261026.pdf',
      },
      {
        label: 'UPSC — Active Examinations Portal',
        url: 'https://www.upsc.gov.in/active-examinations/',
      },
      {
        label: 'UPSC — Examination Calendar',
        url: 'https://www.upsc.gov.in/examination-calendar/',
      },
    ],
    lastVerified: '2026-12-16',
  },
];
