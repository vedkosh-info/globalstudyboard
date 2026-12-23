import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 6B Batch 1 (2026-12-04) — Subject- and statutory-body differentiation
 * for 15 India hub guides resolving all India same-region full-body Jaccard
 * overlap pairs in the 0.47–0.50 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-04'`).
 */
export const WAVE6B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {

  'rrb-je-exam-guide': {
    descriptionEn:
      'Indian Railways Junior Engineer (JE) recruitment via Railway Recruitment Boards (RRBs): diploma/degree Exam-Group mapping, screening CBT-1, technical-merit CBT-2, Document Verification, and Railway Medical standards.',
    sections: [
      {
        headingEn: 'Technical Supervisory Scope of RRB Junior Engineer Recruitment',
        bodyEn:
          'Railway Recruitment Board Junior Engineer (RRB JE) drives serve as Indian Railways’ dedicated technical gateway for engineering diploma holders and engineering graduates entering Junior Engineer and allied technical posts across railway engineering departments.\n\nWhat distinguishes RRB JE from non-technical railway recruitment (RRB NTPC) or Level-1 recruitment is its discipline-aligned Exam-Group architecture: your qualifying engineering credential maps you to a defined Exam Group, and Stage-2 technical questions test that specific group’s engineering domain. Exact post titles, railway departments, and Exam-Group tables are published in each official RRB notification.',
      },
      {
        headingEn: 'Regional RRB Execution Under RRCB Coordination',
        bodyEn:
          'RRB JE drives are administered by regional Railway Recruitment Boards (RRBs) under the coordination of the Railway Recruitment Control Board (RRCB, rrcb.gov.in) within the Ministry of Railways. Candidates select one participating RRB region at registration and sit centralised computer-based sessions.\n\nAll binding notices, online registration links, Exam-Group annexures, e-call letters, provisional answer keys, and merit lists appear exclusively on rrcb.gov.in, the unified portal rrb.indianrailways.gov.in, and official regional RRB websites.',
      },
      {
        headingEn: 'Engineering Diploma/Degree Mapping & Official CEN Eligibility',
        bodyEn:
          'Candidature rests on technical qualification: most posts require a recognized engineering diploma or engineering degree in a listed branch, while certain allied technical posts specify their own science or engineering credentials in the official table that maps qualifications to Exam Groups and eligible posts.\n\nNationality rules (open to Indian citizens and categories specified in the notice), lower/upper age limits, category-wise age relaxations, and examination fee rules are set per notification. Read the active recruitment notification carefully on rrcb.gov.in to verify which Exam Group and posts match your exact diploma or degree before submitting an application.',
      },
      {
        headingEn: 'Four-Step Selection: Screening CBT-1, Decisive CBT-2, DV & Medical',
        bodyEn:
          'Selection advances through CBT-1, CBT-2, Document Verification (DV), and a Railway Medical Examination.\n\nCBT-1 functions purely as an objective screening round covering Mathematics, General Intelligence & Reasoning, General Awareness, and General Science — shortlisting candidates for CBT-2 without carrying marks into final merit. CBT-2 determines merit ranking by pairing general-awareness/science/foundation items with a substantial technical paper drawn from your assigned Exam Group, with negative marking applied across the CBTs. Candidates shortlisted on CBT-2 scores undergo Document Verification and post-specific medical fitness testing. Confirm exact question distributions, durations, negative-marking deductions, and qualifying cut-offs in the official notification.',
      },
      {
        headingEn: 'Focusing Preparation on Your Assigned Engineering Exam Group',
        bodyEn:
          'Because CBT-2’s discipline-specific technical component drives final merit, anchor your study schedule on core diploma/undergraduate engineering subjects listed under your Exam Group while keeping quantitative aptitude, reasoning, general science, and general awareness sharp enough to clear CBT-1 cleanly.\n\nPractise full-length computer-based papers under strict timers to minimise negative-marking losses. No private coaching course or guide guarantees railway empanelment; selection depends entirely on official RRB merit and medical clearance.',
      },
      {
        headingEn: 'Pre-Application Verification on Official RRB Portals',
        bodyEn:
          'Eligible engineering branches, Exam-Group mappings, zone-wise vacancies, age cut-offs, fee rules, and CBT section weights are set fresh in every recruitment cycle.\n\nRules change frequently — verify your eligible Exam Group, vacancy breakdown, age relaxations, application fees, CBT-1/CBT-2 negative marking, and dates directly on rrcb.gov.in and rrb.indianrailways.gov.in before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'What educational background is required for RRB JE?',
        answerEn:
          'Candidates generally hold a recognized diploma or degree in a relevant engineering branch (with specific science/technical qualifications listed for certain allied posts). Check the qualification-to-Exam-Group table in the active RRB notification before applying.',
      },
      {
        questionEn: 'How does the Exam-Group system work in RRB JE?',
        answerEn:
          'The official notification clusters related engineering branches into Exam Groups; your qualifying branch fixes your Exam Group and determines which technical syllabus you sit during CBT-2.',
      },
      {
        questionEn: 'What are the selection stages in RRB JE?',
        answerEn:
          'Selection comprises CBT-1 (screening only), CBT-2 (technical + general paper counting toward final merit), Document Verification, and a Railway Medical Examination.',
      },
      {
        questionEn: 'Does negative marking apply in RRB JE CBTs?',
        answerEn:
          'Yes — wrong answers in the computer-based tests attract fractional negative marking. Verify the exact deduction fraction and minimum qualifying percentages in the current RRB notification.',
      },
      {
        questionEn: 'Where can I confirm current vacancies, age limits, and fees?',
        answerEn:
          'Because vacancies, age bands, category relaxations, and fees change across recruitment cycles, consult only the current official notification on rrcb.gov.in and rrb.indianrailways.gov.in.',
      },
    ],
  },

  'ssc-gd-constable-exam-guide': {
    descriptionEn:
      'SSC Constable (GD) recruitment across CAPFs, SSF, Rifleman (GD) in Assam Rifles & Sepoy in NCB: Class-10 matriculation eligibility, objective CBE, force-conducted PET/PST & DME stages, and ssc.gov.in verification.',
    sections: [
      {
        headingEn: 'Matriculation-Level Uniformed Recruitment Through SSC GD Constable',
        bodyEn:
          'The SSC Constable (General Duty) drive is India’s high-volume Class-10 uniformed entry examination, filling Constable (GD) vacancies across Central Armed Police Forces and the Secretariat Security Force, Rifleman (GD) posts in Assam Rifles, and — when notified — Sepoy (GD) posts in the Narcotics Control Bureau.\n\nUnlike graduate-level SSC recruitment (such as CGL or Sub-Inspector CPO) or Class-12 clerical CHSL drives, SSC GD Constable admits matriculate candidates through an objective Computer-Based Examination paired with field physical and medical screening.',
      },
      {
        headingEn: 'SSC Examination Role & Participating Uniformed Forces',
        bodyEn:
          'Online applications and the Computer-Based Examination (CBE) are run by the Staff Selection Commission via ssc.gov.in, whereas subsequent Physical Efficiency Tests, Physical Standard Tests, and medical examinations are administered by the participating forces.\n\nParticipating organisations across cycles have encompassed BSF, CRPF, CISF, ITBP, SSB, NIA (when notified), Secretariat Security Force (SSF), Assam Rifles (Rifleman GD), and Narcotics Control Bureau (Sepoy GD). Because the participating-force list and vacancy matrix shift each recruitment cycle, confirm the exact current list inside the active notice on ssc.gov.in.',
      },
      {
        headingEn: 'Class-10 Qualification, Citizenship & Force Physical Norms',
        bodyEn:
          'Applicants must have passed Class 10 (Matriculation) from a recognized school board and meet the Indian citizenship/nationality clauses set out in the SSC notice.\n\nLower and upper age limits, category-wise age relaxations, height/chest measurement norms, PET race distances/timings, and medical standards differ by gender, category, and region in every notification — verify all figures directly on ssc.gov.in rather than relying on coaching summaries.',
      },
      {
        headingEn: 'Sequential Stages: Objective CBE, Qualifying PET/PST & Detailed Medical',
        bodyEn:
          'Stage 1 is SSC’s objective Computer-Based Examination (CBE) assessing General Intelligence & Reasoning, General Knowledge & General Awareness, Elementary Mathematics, and English/Hindi comprehension, with negative marking deducted per wrong response.\n\nShortlisted CBE qualifiers proceed to the Physical Efficiency Test (PET timed run) and Physical Standard Test (PST height and, where applicable, chest measurements), followed by Document Verification and a Detailed Medical Examination (DME). Confirm current item counts, marks, durations, and physical benchmarks in the active SSC notification.',
      },
      {
        headingEn: 'Pairing Class-10 CBT Accuracy With Progressive Running Readiness',
        bodyEn:
          'Solid preparation combines Class-10 fundamentals across arithmetic, reasoning, general awareness, and language with timed mock CBTs that keep negative marking under control.\n\nBecause PET and PST are mandatory qualifying hurdles, build safe, steady running endurance alongside written study well ahead of test day. No coaching centre, book, or app can guarantee empanelment — disciplined practice and meeting physical/medical standards determine selection.',
      },
      {
        headingEn: 'Cycle-Specific Rules to Confirm on ssc.gov.in Before Applying',
        bodyEn:
          'Verify directly in the active notification on ssc.gov.in: age reckoning dates and relaxations, exact PST/PET standards, participating forces and state/category vacancies, CBE regional-language options, negative marking, application fees, and closing deadlines.\n\nBecause every recruitment cycle updates these rules, treat ssc.gov.in and the official Gazette/SSC notice as your sole authoritative source.',
      },
    ],
    faqs: [
      {
        questionEn: 'What minimum education is needed for SSC GD Constable?',
        answerEn:
          'Candidates must have passed Class 10 (Matriculation) from a recognized board, alongside meeting the age and citizenship rules published in the active notification on ssc.gov.in.',
      },
      {
        questionEn: 'Which uniformed organisations recruit via SSC GD Constable?',
        answerEn:
          'Notifications cover Constable (GD) in CAPFs (BSF, CRPF, CISF, ITBP, SSB) and SSF, Rifleman (GD) in Assam Rifles, and — in applicable cycles — Sepoy (GD) in NCB. Confirm the exact participating forces in the current notice on ssc.gov.in.',
      },
      {
        questionEn: 'What is the stage-by-stage selection sequence?',
        answerEn:
          'An SSC-conducted Computer-Based Examination (CBE), followed by force-conducted Physical Efficiency Test (PET), Physical Standard Test (PST), and Detailed Medical Examination (DME).',
      },
      {
        questionEn: 'Does the SSC GD CBE carry negative marking?',
        answerEn:
          'Yes — incorrect answers in the Computer-Based Examination incur negative marking. Check the exact deduction per question in the current official notification on ssc.gov.in.',
      },
      {
        questionEn: 'Where do I verify official PET race timings and height/chest rules?',
        answerEn:
          'Exclusively inside the active recruitment notification PDF published on ssc.gov.in, as physical standards, vacancies, and dates are notified fresh per cycle.',
      },
    ],
  },

  'upsc-engineering-services-ese-guide': {
    descriptionEn:
      'UPSC Engineering Services Examination (ESE / IES) guide: Civil, Mechanical, Electrical & E&T disciplines, Preliminary + Conventional Main + Personality Test scheme, engineering degree eligibility, and upsc.gov.in verification.',
    sections: [
      {
        headingEn: 'Central Technical Cadres Recruited Through UPSC ESE (IES)',
        bodyEn:
          'The Engineering Services Examination (ESE) — whose selected officers staff the Indian Engineering Services (IES) — recruits graduate engineers into Group-A and designated Group-B technical officer posts across ministries of the Government of India.\n\nAppointed officers manage central engineering operations across public works, defence engineering, water resources, power, telecommunications, roads, and allied technical departments notified each cycle. Unlike generalist exams, candidates compete strictly inside their chosen engineering branch.',
      },
      {
        headingEn: 'Constitutional Administration by UPSC (upsc.gov.in)',
        bodyEn:
          'ESE is administered annually by the Union Public Service Commission (upsc.gov.in). UPSC’s annual ESE Examination Notice defines participating technical services, discipline-wise provisional vacancies, eligibility clauses, stage dates, and fees, with online registration submitted exclusively via UPSC’s official application portal.',
      },
      {
        headingEn: 'Four Statutory Engineering Branches (Civil, Mechanical, Electrical, E&T)',
        bodyEn:
          'Every applicant registers and competes inside one of four engineering disciplines: Civil Engineering, Mechanical Engineering, Electrical Engineering, or Electronics & Telecommunication Engineering.\n\nYour selected branch governs both your technical examination papers and which central engineering services you are eligible to be allotted, as mapped in the annual UPSC notification; graduates from allied engineering streams should inspect the official notice to confirm branch mapping.',
      },
      {
        headingEn: 'Engineering Qualification, Age Bounds & Service Medical Standards',
        bodyEn:
          'Candidates need a recognized Bachelor’s degree in Engineering (or specified equivalent institutional passes explicitly listed in the UPSC notice), with final-year students generally permitted to apply provisionally subject to producing passing proof within the notified timeline.\n\nLower and upper age limits (with category relaxations), citizenship conditions, and service-specific physical/medical fitness standards apply in every cycle — read exact current figures directly from the active ESE notification on upsc.gov.in.',
      },
      {
        headingEn: 'Three-Stage Examination Architecture: Objective Prelims, Conventional Mains & Interview',
        bodyEn:
          'Candidates progress across three sequential stages:\n\nStage I (Preliminary Examination) comprises objective multiple-choice papers pairing a General Studies & Engineering Aptitude paper with a discipline-specific engineering paper. Stage II (Main Examination) consists of conventional descriptive written papers in your engineering branch. Stage III is the UPSC Personality Test (interview). Paper counts, durations, negative-marking rules, and stage-wise mark weights toward final merit are specified in UPSC’s official scheme of examination on upsc.gov.in.',
      },
      {
        headingEn: 'Combining Core Engineering Depth With Conventional Answer Writing',
        bodyEn:
          'Effective ESE preparation builds conceptual command across your branch’s official UPSC syllabus — serving both objective Preliminary accuracy and full-derivation descriptive Main answers — alongside steady study of the Preliminary General Studies & Engineering Aptitude units.\n\nUse UPSC’s official syllabus and archived question papers on upsc.gov.in to calibrate pacing; no coaching institute can guarantee selection in a competitive national merit list.',
      },
      {
        headingEn: 'Verifying Cycle-Specific Rules on upsc.gov.in',
        bodyEn:
          'Participating technical services, branch vacancies, age reckoning dates, fees, and examination schemes can shift across cycles.\n\nRules and figures change between cycles — verify every clause directly in the current official ESE notification on upsc.gov.in before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do the terms ESE and IES relate to each other?',
        answerEn:
          'Engineering Services Examination (ESE) is UPSC’s official examination name, while Indian Engineering Services (IES) refers to the central government engineering cadres joined by successful ESE candidates.',
      },
      {
        questionEn: 'What academic qualification is required for UPSC ESE?',
        answerEn:
          'A recognized engineering degree (or specified equivalent qualification listed in the UPSC notice) alongside meeting age, nationality, and medical conditions; final-year engineering students may generally apply provisionally per UPSC rules on upsc.gov.in.',
      },
      {
        questionEn: 'Which four engineering disciplines are tested in ESE?',
        answerEn:
          'Civil Engineering, Mechanical Engineering, Electrical Engineering, and Electronics & Telecommunication Engineering — each mapped to specific central technical services in the annual notice.',
      },
      {
        questionEn: 'What are the three stages of UPSC ESE?',
        answerEn:
          'Stage I Preliminary Examination (objective papers), Stage II Main Examination (conventional descriptive engineering papers), and Stage III Personality Test (interview), governed by the official UPSC scheme.',
      },
      {
        questionEn: 'Which central government sectors recruit through ESE?',
        answerEn:
          'Technical Group-A and Group-B engineering services spanning public works, defence engineering, water engineering, power, telecommunications, roads, and allied departments listed in that year’s UPSC notification.',
      },
      {
        questionEn: 'Where do I access the official ESE notification and application link?',
        answerEn:
          'Exclusively on the Union Public Service Commission website at upsc.gov.in and the official online application portal linked there.',
      },
    ],
  },

  'how-to-become-an-ifs-officer-foreign-service': {
    descriptionEn:
      'Entering the Indian Foreign Service (IFS): UPSC Civil Services Examination (CSE) three-stage selection & service-preference allocation, SSIFS diplomatic training in New Delhi, foreign-language assignment, and MEA verification.',
    sections: [
      {
        headingEn: 'Diplomatic & Consular Role of the Indian Foreign Service',
        bodyEn:
          'The Indian Foreign Service (IFS) is the central civil service of the Government of India entrusted with India’s external representation — staffing Indian embassies, high commissions, consulates, and multilateral missions abroad alongside Ministry of External Affairs (MEA, mea.gov.in) divisions in New Delhi.\n\nOfficers handle bilateral diplomacy, consular support for Indian citizens overseas, trade and cultural engagement, and multilateral organisations. This guide outlines the official recruitment pathway as general factual guidance, not career or policy advice.',
      },
      {
        headingEn: 'Selection via the UPSC Civil Services Examination (CSE)',
        bodyEn:
          'All direct recruitment into the IFS runs through the annual Civil Services Examination (CSE) conducted by the Union Public Service Commission (upsc.gov.in), where IFS sits alongside IAS, IPS, and allied central services.\n\nCandidates clear three sequential stages: Preliminary Examination (objective screening), Main Examination (descriptive written papers including optional subjects), and the UPSC Personality Test (interview). Service allocation to IFS depends on combined Main + Interview merit rank and the candidate’s stated service preference. Confirm annual paper structures and rules in the official UPSC CSE notice.',
      },
      {
        headingEn: 'Citizenship, Any-Stream Degree & UPSC Age/Attempt Rules',
        bodyEn:
          'Applicants generally hold Indian citizenship (with narrow statutory exceptions detailed in the UPSC notification) and a recognized Bachelor’s degree in any academic discipline; final-year undergraduates can typically apply for Prelims subject to submitting proof of graduation before the Main examination.\n\nUpper/lower age bounds and maximum attempt limits differ by reservation category and are governed strictly by the annual Gazette notice — verify exact current figures on upsc.gov.in rather than third-party pages.',
      },
      {
        headingEn: 'SSIFS Diplomatic Training, Foreign Language & Overseas Missions',
        bodyEn:
          'Following the common civil-services foundation course, IFS Officer Trainees complete specialized diplomatic induction at the Sushma Swaraj Institute of Foreign Service (SSIFS, ssifs.mea.gov.in) under the Ministry of External Affairs in New Delhi.\n\nInduction covers diplomatic practice, international relations, foreign languages, and mission administration, after which officers receive a compulsory foreign-language assignment and alternate career postings between MEA headquarters and Indian missions abroad.',
      },
      {
        headingEn: 'CSE Preparation Approach & Official UPSC/MEA Verification',
        bodyEn:
          'Because IFS recruits through UPSC CSE, preparation centres on multi-paper General Studies mastery, an Optional Subject, structured essay and descriptive answer practice, and sustained current-affairs analysis.\n\nNo coaching programme or publication can guarantee selection in a national merit exam. Confirm every date, fee, syllabus clause, and eligibility rule directly against the active UPSC CSE Notification on upsc.gov.in and mea.gov.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Indian Foreign Service have its own separate entrance exam?',
        answerEn:
          'No — IFS officers are recruited through the common UPSC Civil Services Examination (upsc.gov.in) based on final CSE merit rank and candidate service preferences.',
      },
      {
        questionEn: 'Which undergraduate degree is required for the IFS?',
        answerEn:
          'A Bachelor’s degree in any discipline from a recognized university satisfies the educational requirement; verify exact eligibility wording in the current UPSC CSE notification.',
      },
      {
        questionEn: 'How many IFS vacancies are announced each year?',
        answerEn:
          'IFS vacancy counts vary every recruitment cycle and are notified officially by UPSC — check the active CSE notification on upsc.gov.in rather than unofficial estimates.',
      },
      {
        questionEn: 'Where do newly selected IFS officers undergo diplomatic training?',
        answerEn:
          'After the common foundation course, specialized induction takes place at the Sushma Swaraj Institute of Foreign Service (SSIFS, ssifs.mea.gov.in) under the Ministry of External Affairs in New Delhi.',
      },
      {
        questionEn: 'Are final-year college students eligible to sit UPSC CSE for IFS?',
        answerEn:
          'Final-year undergraduates may generally appear in the Preliminary stage provided they submit proof of passing their degree within the Main-exam deadline specified in the UPSC notice on upsc.gov.in.',
      },
    ],
  },

  'epfo-recruitment-exam-guide': {
    descriptionEn:
      'Employees’ Provident Fund Organisation (EPFO) recruitment overview: direct-recruitment Social Security Assistant (SSA) & Stenographer drives versus UPSC-conducted Enforcement/Accounts Officer (EO/AO) & APFC exams.',
    sections: [
      {
        headingEn: 'EPFO’s Statutory Role & Dual Recruitment Architecture',
        bodyEn:
          'Operating as a statutory organisation under the Ministry of Labour and Employment, the Employees’ Provident Fund Organisation (epfo.gov.in) administers provident-fund, pension, and deposit-linked insurance schemes across India’s organised workforce.\n\nCrucially, EPFO vacancies do not all share one exam authority: non-officer clerical/stenographic cadres are recruited directly by EPFO, whereas officer-grade Enforcement/Accounts and Assistant Commissioner posts have been recruited through the Union Public Service Commission (UPSC, upsc.gov.in). Always identify your target post’s conducting body first.',
      },
      {
        headingEn: 'Direct-Recruitment Posts (SSA, Stenographer) vs UPSC Officer Posts (EO/AO, APFC)',
        bodyEn:
          'Within direct recruitment, EPFO advertises Social Security Assistant (SSA — graduate administrative data and member-service work) and Stenographer posts, conducting computer-based and skill tests either directly or via an authorised testing agency.\n\nWithin the officer cadre, Enforcement Officer / Accounts Officer (EO/AO — provident-fund compliance and accounts) and Assistant Provident Fund Commissioner (APFC — senior supervisory officer) have been recruited by UPSC. Check active notifications to see which posts and conducting bodies are open in a given cycle.',
      },
      {
        headingEn: 'Post-Wise Degree, Shorthand & Age Eligibility',
        bodyEn:
          'Academic and skill prerequisites depend on the specific post: SSA generally requires a recognized graduate degree (plus typing/data-entry proficiency), Stenographer adds shorthand dictation/transcription requirements, and UPSC-route EO/AO and APFC posts require a Bachelor’s degree alongside any desirable qualifications noted in the UPSC advertisement.\n\nAge caps, category-wise relaxations, and citizenship rules differ by post and cycle — verify exact clauses on epfo.gov.in/recruitments/ or upsc.gov.in.',
      },
      {
        headingEn: 'Selection Design: Direct CBT + Skill Test vs UPSC Recruitment Test + Interview',
        bodyEn:
          'Direct-recruitment SSA and Stenographer drives typically pair an objective Computer-Based Test with a post-specific typing/data-entry or stenography dictation-and-transcription skill stage, with exact papers, marks, and negative marking published in EPFO’s notice.\n\nUPSC-conducted EO/AO and APFC drives have used an objective written Recruitment Test (RT) followed by a Personality Test / Interview, combining RT and interview marks per UPSC’s notified formula. Always read the scheme in the specific post’s official advertisement.',
      },
      {
        headingEn: 'Matching Preparation to Your Target Post & Conducting Body',
        bodyEn:
          'Lock your target post first and study strictly from its official syllabus: pair timed CBT practice in reasoning, quantitative aptitude, English, and general awareness with consistent typing or shorthand drills for SSA/Stenographer, or focus on the graduate-level accounting, labour-welfare, and general-studies units notified by UPSC for EO/AO and APFC.\n\nNo coaching course or website can guarantee selection — accurate alignment with the official notice and skill benchmarks is what counts.',
      },
      {
        headingEn: 'Authoritative EPFO & UPSC Portals for Cycle Verification',
        bodyEn:
          'Open posts, conducting agencies, eligibility rules, skill-test speeds, vacancies, fees, and dates are set fresh whenever a drive is advertised. Verify direct-recruitment notices on epfo.gov.in/recruitments/ (epfindia.gov.in) and officer notices on upsc.gov.in before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which major posts are recruited into EPFO?',
        answerEn:
          'Direct recruitment covers non-officer posts such as Social Security Assistant (SSA) and Stenographer, while officer posts such as Enforcement Officer / Accounts Officer (EO/AO) and Assistant Provident Fund Commissioner (APFC) have been recruited via UPSC.',
      },
      {
        questionEn: 'Does UPSC or EPFO conduct the exam?',
        answerEn:
          'SSA and Stenographer drives run under EPFO’s direct recruitment (epfo.gov.in / epfindia.gov.in), whereas EO/AO and APFC officer drives have been conducted by UPSC (upsc.gov.in). Confirm the conducting body in each post’s notice.',
      },
      {
        questionEn: 'What qualification is required for EPFO Social Security Assistant (SSA)?',
        answerEn:
          'SSA generally requires a recognized Bachelor’s degree plus meeting typing/data-entry and age conditions specified in the active EPFO notification.',
      },
      {
        questionEn: 'How are UPSC EPFO EO/AO and APFC candidates selected?',
        answerEn:
          'Selection has combined an objective written Recruitment Test (RT) conducted by UPSC with an interview/personality test under the mark weighting published in UPSC’s recruitment notice.',
      },
      {
        questionEn: 'Is a stenography skill test mandatory for EPFO Stenographer?',
        answerEn:
          'Yes — shortlisted written-test qualifiers sit a shorthand dictation and transcription skill test at the speed standards published in the official EPFO notice.',
      },
      {
        questionEn: 'Where should I verify genuine EPFO notifications and dates?',
        answerEn:
          'Use epfo.gov.in/recruitments/ (epfindia.gov.in) for direct EPFO drives and upsc.gov.in for UPSC-conducted EO/AO and APFC drives.',
      },
    ],
  },
};
