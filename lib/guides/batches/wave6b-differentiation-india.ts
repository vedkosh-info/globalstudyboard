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
  'mht-cet-exam-guide': {
    descriptionEn:
      'Maharashtra State CET Cell undergraduate test overview: PCM engineering and pharmacy paper groups, Maharashtra State Board Class 11–12 curriculum weighting, multi-shift computer-based delivery, and Centralised Admission Process (CAP) seat allocation.',
    sections: [
      {
        headingEn: 'Role of MHT CET in Maharashtra Undergraduate Admissions',
        bodyEn:
          'Administered by the State Common Entrance Test Cell of the Government of Maharashtra (cetcell.mahacet.org), MHT CET (Maharashtra Common Entrance Test) governs admission to first-year professional degree programmes across Maharashtra — chiefly Bachelor of Engineering / Bachelor of Technology (B.E./B.Tech) and pharmacy courses.\n\nEngineering aspirants sit the PCM subject combination (Physics, Chemistry, Mathematics). Within Maharashtra’s engineering admission ecosystem, MHT CET functions as the state’s primary entrance test alongside JEE Main.',
      },
      {
        headingEn: 'Maharashtra Candidature, Domicile Rules & Subject Prerequisites',
        bodyEn:
          'Applicants who have completed — or are currently appearing in — Class 12 (HSC or equivalent) with the prescribed subject combination may register for the relevant MHT CET group; B.E./B.Tech entry requires Physics and Mathematics paired with Chemistry, Biology, or an approved vocational/technical subject.\n\nState-quota seats, Maharashtra domicile definitions, and reserved-category rules are set annually by the State CET Cell. Always verify your candidature category and exact subject eligibility in the current MHT CET Information Brochure on cetcell.mahacet.org.',
      },
      {
        headingEn: 'Computer-Based Format & Maharashtra State Board Class 11–12 Weighting',
        bodyEn:
          'MHT CET is delivered entirely as a Computer-Based Test (CBT). Its question bank follows the Maharashtra State Board Class 11 and Class 12 syllabi for the chosen subjects, assigning substantially greater weightage to Class 12 chapters than to foundational Class 11 topics.\n\nQuestion counts, per-item marks, session duration, and the marking scheme are notified each year in the official State CET Cell brochure — confirm the active cycle’s pattern on cetcell.mahacet.org before finalising your revision plan.',
      },
      {
        headingEn: 'Seat Allotment via the Centralised Admission Process (CAP)',
        bodyEn:
          'After results, MHT CET scores feed directly into Maharashtra’s state-wide Centralised Admission Process (CAP). Across successive CAP allotment rounds, participating Maharashtra engineering and pharmacy colleges allocate seats according to candidate merit, ranked college-and-branch option preferences, and applicable reservation categories.\n\nCAP registration dates, document verification rules, and round schedules are published separately by the State CET Cell each admission cycle.',
      },
      {
        headingEn: 'Authoritative Maharashtra CET Cell Brochure & Annual Checks',
        bodyEn:
          'Every binding rule — eligibility categories, PCM/PCB paper structure, syllabus weightage, marking rules, CAP option rounds, and deadlines — lives in the official MHT CET Information Brochure on cetcell.mahacet.org. Use this overview for orientation and confirm all current-cycle specifics on the official State CET Cell website prior to applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is MHT CET restricted exclusively to Maharashtra domicile applicants?',
        answerEn:
          'MHT CET primarily serves colleges in Maharashtra, where state-quota eligibility and domicile categories are governed by the State CET Cell. The share of Maharashtra-state seats versus All-India seats is specified in the annual official brochure on cetcell.mahacet.org.',
      },
      {
        questionEn: 'Should Maharashtra engineering aspirants sit MHT CET, JEE Main, or both?',
        answerEn:
          'Both MHT CET and JEE Main scores participate in Maharashtra’s CAP engineering admission process under distinct quota rules defined by the State CET Cell, so many aspirants sit both exams to maximise college options. Check current CAP score rules on cetcell.mahacet.org.',
      },
      {
        questionEn: 'Which school board curriculum anchors the MHT CET syllabus?',
        answerEn:
          'The MHT CET syllabus is anchored in the Maharashtra State Board Class 11 and Class 12 curriculum for Physics, Chemistry, Mathematics, and Biology. Refer directly to the syllabus published inside the current State CET Cell brochure.',
      },
    ],
  },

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

  'sociology-courses-and-careers': {
    descriptionEn:
      'Studying B.A. Sociology in India: sociological theory and empirical social-research methods, CUET UG central-university admissions, M.A./MSW/policy progression, UGC NET Sociology, and social-research career fields.',
    sections: [
      {
        headingEn: 'Academic Focus of Undergraduate Sociology Programmes',
        bodyEn:
          'Sociology examines how human societies, kinship networks, economic and educational institutions, communities, and patterns of social change operate — relying on systematic empirical investigation rather than everyday assumptions.\n\nIn Indian universities, a B.A. Sociology curriculum typically combines classical and contemporary sociological theory with qualitative and quantitative social-research methods and thematic papers on social institutions. Because paper titles, credit structures, and electives vary across universities, review each institution’s official syllabus before applying.',
      },
      {
        headingEn: 'CUET UG & University-Specific Undergraduate Entry in India',
        bodyEn:
          'Central universities (including the University of Delhi via admission.uod.ac.in) admit B.A. Sociology cohorts predominantly through the Common University Entrance Test (CUET UG, cuet.nta.nic.in) conducted by the National Testing Agency, applying university-defined language and domain-subject rules.\n\nState public universities, autonomous colleges, and private or deemed universities may admit via Class 12 board merit or institutional admission tests. Because subject mappings, eligibility criteria, and cut-offs change every cycle, confirm current rules on cuet.nta.nic.in and each university’s admissions portal.',
      },
      {
        headingEn: 'Analytical & Empirical Field-Research Skills Developed',
        bodyEn:
          'Coursework trains students to design observations and surveys, gather and interpret qualitative and quantitative social data, compare multiple perspectives across communities, and communicate evidence-based findings clearly.\n\nAcademic sociology approaches social institutions analytically and respectfully — studying communities and structures objectively without judging or stereotyping any group.',
      },
      {
        headingEn: 'Postgraduate Pathways & UGC NET in Sociology',
        bodyEn:
          'Graduates frequently advance to an M.A. in Sociology, Social Work, Development Studies, or Public Policy, or pair their social-science foundation with postgraduate degrees in law or management.\n\nStudents targeting college lecturing or doctoral research sit the NTA-administered UGC NET in Sociology (ugcnet.nta.nic.in), which determines eligibility for the Junior Research Fellowship (JRF), Assistant Professor recruitment, and Ph.D. admission categories. Verify current Master’s eligibility and exam rules on ugcnet.nta.nic.in.',
      },
      {
        headingEn: 'Development, Social Research, Policy & Corporate Career Directions',
        bodyEn:
          'Sociology graduates contribute across empirical social and market research, development and non-profit organisations, social work, human resources, journalism, education, and public-policy analysis, alongside civil-services preparation where Indian society and social issues feature prominently.\n\nCareer outcomes depend on individual skills, internships, and postgraduate study — no degree guarantees a specific job, so treat these sectors as areas to explore.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Class 12 streams are eligible for B.A. Sociology?',
        answerEn:
          'Most universities open B.A. Sociology to applicants from Arts/Humanities, Science, and Commerce streams alike, subject to university-specific Class 12 and CUET UG subject-combination rules. Check each target university’s prospectus before applying.',
      },
      {
        questionEn: 'How does central-university admission to B.A. Sociology work?',
        answerEn:
          'Participating central universities admit via NTA’s CUET UG (cuet.nta.nic.in) paired with institutional counselling portals (such as admission.uod.ac.in), while state, deemed, and private universities may run separate processes.',
      },
      {
        questionEn: 'Which professional fields employ Sociology graduates?',
        answerEn:
          'Common fields include social and market research, non-profit and development programmes, social work, human resources, policy research, journalism, and education, shaped by your skills and further qualifications.',
      },
      {
        questionEn: 'How do Sociology graduates qualify for university teaching or JRF?',
        answerEn:
          'After completing (or entering the final year of) a Master’s degree, candidates sit UGC NET in Sociology (ugcnet.nta.nic.in), conducted by NTA for UGC, covering JRF, Assistant Professor eligibility, and Ph.D. admission. Confirm current criteria on the official UGC NET portal.',
      },
    ],
  },

  'ts-eamcet-exam-guide': {
    descriptionEn:
      'Telangana TG EAPCET (formerly TS EAMCET) overview: JNTU Hyderabad administration for TGCHE, Engineering (MPC) and Agriculture & Pharmacy streams, Telangana Intermediate CBT syllabus, and online counselling.',
    sections: [
      {
        headingEn: 'From TS EAMCET to TG EAPCET Under TGCHE',
        bodyEn:
          'Renamed TG EAPCET in 2024, the Telangana Engineering, Agriculture and Pharmacy Common Entrance Test (formerly TS EAMCET) is conducted by JNTU Hyderabad on behalf of the Telangana Council of Higher Education (TGCHE, eapcet.tgche.ac.in).\n\nIt serves as Telangana’s state-wide computer-based entrance gateway into undergraduate engineering, agriculture, and pharmacy degree programmes; engineering candidates sit the Mathematics, Physics, and Chemistry (MPC) stream.',
      },
      {
        headingEn: 'Qualifying Intermediate Subjects & Telangana Eligibility Rules',
        bodyEn:
          'Applicants who have passed or are appearing in Class 12 (Intermediate or equivalent) with the required subject group may apply — Mathematics, Physics, and Chemistry for the Engineering stream, and biology-based combinations for the Agriculture & Pharmacy stream.\n\nTelangana local/domicile rules, category reservations, and minimum qualifying criteria apply; verify exact stream eligibility in the current official instruction booklet on eapcet.tgche.ac.in.',
      },
      {
        headingEn: 'Computer-Based Examination & Telangana Intermediate Syllabus',
        bodyEn:
          'TG EAPCET runs as an online Computer-Based Test built around the Telangana Intermediate (Class 11 and Class 12) curriculum for the chosen stream subjects.\n\nTotal questions, marks, test duration, and the marking scheme are published annually in the official TG EAPCET bulletin — confirm the active cycle’s pattern on eapcet.tgche.ac.in before planning your preparation.',
      },
      {
        headingEn: 'Rank-Based Online Counselling Under TGCHE',
        bodyEn:
          'After rank cards are issued, TG EAPCET ranks feed into centralised online admission counselling overseen under TGCHE, allocating college and course seats according to merit rank, candidate web options, reservation category, and seat availability across phases.',
      },
      {
        headingEn: 'Confirming Official TGCHE Notifications & Portals',
        bodyEn:
          'All authoritative details — eligibility clauses, CBT pattern, subject syllabi, application windows, and counselling schedules — are published on eapcet.tgche.ac.in under TGCHE. Treat this page as a structural overview and confirm every current rule and portal URL officially before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Was TS EAMCET officially renamed TG EAPCET?',
        answerEn:
          'Yes — Telangana’s entrance test was renamed from TS EAMCET to TG EAPCET in 2024 while continuing to govern undergraduate engineering, agriculture, and pharmacy admissions across Telangana. Check eapcet.tgche.ac.in for current notices.',
      },
      {
        questionEn: 'Are MBBS or BDS medical seats allotted through TG EAPCET?',
        answerEn:
          'No. Undergraduate medical and dental (MBBS/BDS) admissions require NEET-UG; TG EAPCET covers engineering, agriculture, and pharmacy streams as notified on eapcet.tgche.ac.in.',
      },
      {
        questionEn: 'Which body administers TG EAPCET?',
        answerEn:
          'JNTU Hyderabad conducts TG EAPCET on behalf of the Telangana Council of Higher Education (TGCHE). Verify current dates and rules on eapcet.tgche.ac.in.',
      },
    ],
  },

  'bums-unani-medicine-course-guide': {
    descriptionEn:
      'Bachelor of Unani Medicine and Surgery (BUMS) in India: NCISM statutory regulation under the Ministry of AYUSH, academic plus rotatory-internship phases, NEET-UG and AACCC seat allotment, and practitioner registration.',
    sections: [
      {
        headingEn: 'Academic Scope of the BUMS Undergraduate Degree',
        bodyEn:
          'Bachelor of Unani Medicine and Surgery (BUMS) is India’s regulated undergraduate medical degree in the Unani system of medicine, recognized within the Ministry of AYUSH healthcare education framework.\n\nDelivered as a secular, structured academic and hospital-based curriculum, the programme pairs Unani diagnostic, pharmacological, and clinical principles with foundational biomedical sciences including human anatomy, physiology, and pathology.\n\nThis guide covers degree structure, admission, and regulatory pathways only; it makes no claims regarding clinical efficacy and directs readers to official statutory and academic bodies.',
      },
      {
        headingEn: 'Statutory Governance Under NCISM (Ministry of AYUSH)',
        bodyEn:
          'Unani medical education across India is governed by the National Commission for Indian System of Medicine (NCISM, ncismindia.org), a statutory commission under the Ministry of AYUSH constituted in 2021 to replace the former Central Council of Indian Medicine.\n\nNCISM sets minimum undergraduate standards, curriculum regulations, and annual college recognition across Ayurveda, Unani, Siddha, and Sowa-Rigpa institutions. Always confirm a college’s active recognition status on ncismindia.org before listing it in counselling.',
      },
      {
        headingEn: 'Multi-Year Academic Phases & Compulsory Rotatory Internship',
        bodyEn:
          'Under NCISM regulations for the Unani stream, BUMS comprises a multi-year academic curriculum followed by a mandatory supervised rotatory clinical internship prior to degree completion.\n\nCoursework progresses from foundational medical sciences into core Unani diagnostic, therapeutic, and clinical disciplines alongside hospital postings. Because exact phase durations, language/subject clauses, and internship rules are set by NCISM regulations and subject to revision, verify the active MSE-Unani curriculum directly on ncismindia.org.',
      },
      {
        headingEn: 'NEET-UG Entry & AACCC / State Quota Counselling',
        bodyEn:
          'Admission to BUMS nationwide routes exclusively through NEET-UG (neet.nta.nic.in), administered by the National Testing Agency as the single national entrance test for undergraduate AYUSH degrees.\n\nApplicants generally require Class 12 passes with Physics, Chemistry, and Biology alongside the qualifying percentile, age, and subject rules published in the annual NEET-UG and AYUSH counselling bulletins. Seat allotment runs through the AYUSH Admissions Central Counselling Committee (AACCC, aaccc.gov.in) for All India Quota and central/deemed seats, and through respective state counselling authorities for state-quota seats. Verify current cut-offs, fees, and eligibility on neet.nta.nic.in and aaccc.gov.in.',
      },
      {
        headingEn: 'Statutory Registration, Postgraduate Study & Practice Pathways',
        bodyEn:
          'Upon completing all academic phases and the compulsory rotatory internship, graduates complete statutory registration with the competent state board or council as required by law before entering clinical practice.\n\nCommon post-BUMS directions include clinical practice, hospital and public-health AYUSH posts, academic/research roles, or postgraduate study in Unani specialties (via AIAPGET) and allied health administration. Confirm current registration and practice regulations on official statutory portals; this overview provides academic guidance only and makes no career or clinical guarantees.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is NEET-UG mandatory for BUMS admission in India?',
        answerEn:
          'Yes — NTA’s NEET-UG (neet.nta.nic.in) is the mandatory national entrance examination for undergraduate AYUSH programmes including BUMS. Verify annual schedules and qualifying criteria on the official NEET website.',
      },
      {
        questionEn: 'Which statutory commission regulates BUMS colleges?',
        answerEn:
          'The National Commission for Indian System of Medicine (NCISM, ncismindia.org) under the Ministry of AYUSH regulates Unani curriculum standards and annual college recognition.',
      },
      {
        questionEn: 'How is the BUMS curriculum structured as a regulated medical degree?',
        answerEn:
          'BUMS is a secular, state-regulated academic and clinical degree governed by NCISM under the Ministry of AYUSH, combining foundational modern medical sciences with Unani diagnostic and therapeutic disciplines plus a compulsory rotatory internship.',
      },
      {
        questionEn: 'Which Class 12 subjects are needed to apply for BUMS?',
        answerEn:
          'Applicants generally need Class 12 Physics, Chemistry, and Biology alongside the qualifying score, age, and stream requirements specified in the annual NEET-UG and AACCC/NCISM bulletins — confirm exact current clauses on neet.nta.nic.in and aaccc.gov.in.',
      },
      {
        questionEn: 'What is the overall structure and duration of BUMS?',
        answerEn:
          'BUMS is a multi-year undergraduate programme pairing structured academic phases with a compulsory rotatory clinical internship under NCISM regulations. Confirm exact current duration and syllabus regulations on ncismindia.org.',
      },
    ],
  },

  'history-courses-and-careers': {
    descriptionEn:
      'Studying B.A. History in India: primary-source criticism and historiography across periods, CUET UG central-university admissions, M.A./Archaeology/Archival Studies pathways, UGC NET History, and heritage or editorial careers.',
    sections: [
      {
        headingEn: 'Historical Periods, Primary Sources & Historiographical Scope',
        bodyEn:
          'Academic History investigates past societies, institutions, ideas, and long-run transformations through primary documents, inscriptions, material artefacts, and critical historiography.\n\nUndergraduate B.A. History curricula in India span multiple chronological eras and thematic papers while introducing historical research methods. Because compulsory papers, period electives, and credit frameworks are set individually by each university, consult the official departmental syllabus before applying.',
      },
      {
        headingEn: 'CUET UG Central-University Admissions & State/Private Routes',
        bodyEn:
          'Central universities (including the University of Delhi via admission.uod.ac.in) admit B.A. History cohorts primarily through NTA’s Common University Entrance Test (CUET UG, cuet.nta.nic.in), applying institution-specific subject combinations and eligibility rules.\n\nState universities, autonomous colleges, and private or deemed universities may admit via Class 12 board scores or university-administered tests. Because subject requirements and cut-offs shift annually, verify current admission criteria on cuet.nta.nic.in and each target university’s portal.',
      },
      {
        headingEn: 'Archival Reading, Source Evaluation & Evidence-Based Writing',
        bodyEn:
          'Studying History builds disciplined analytical reading, source corroboration, synthesis of complex documentary records, and structured argumentative writing.\n\nAcademic history is taught strictly from verifiable historical evidence, examining past developments factually without promoting any partisan viewpoint.',
      },
      {
        headingEn: 'Postgraduate Specialisations: M.A. History, Archaeology, Archives & UGC NET',
        bodyEn:
          'After a B.A., graduates pursue M.A. programmes in History, Archaeology, Archival Studies, or Museology, or transition into law, public policy, or management.\n\nCandidates aiming for college lecturing or doctoral fellowships sit NTA’s UGC NET in History (ugcnet.nta.nic.in), which determines eligibility across Junior Research Fellowship (JRF), Assistant Professor recruitment, and Ph.D. admission categories. Verify current Master’s eligibility and test rules on ugcnet.nta.nic.in.',
      },
      {
        headingEn: 'Museums, Archives, Publishing, Journalism & Civil-Services Preparation',
        bodyEn:
          'History graduates work across archives, museums and cultural-heritage management, academic and trade publishing, journalism, school and higher education, and research, alongside civil-services preparation where historical topics appear in the general-studies and optional syllabi.\n\nOutcomes depend on further study, specialised training, and individual effort — no degree guarantees a specific role.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are Science and Commerce Class 12 students eligible for B.A. History?',
        answerEn:
          'Most Indian universities open B.A. History to applicants across Class 12 streams, subject to each university’s published CUET UG or board-mark eligibility rules. Confirm specific university criteria before applying.',
      },
      {
        questionEn: 'How are B.A. History seats allotted at central versus state universities?',
        answerEn:
          'Central universities generally use NTA’s CUET UG (cuet.nta.nic.in) alongside university seat-allocation portals, whereas state, private, and deemed universities may follow Class 12 merit or institutional entrance procedures.',
      },
      {
        questionEn: 'How does an undergraduate History degree relate to civil-services exams?',
        answerEn:
          'Historical periods feature in general-studies and optional-subject syllabi and build analytical essay-writing habits, though the degree is an academic programme and never guarantees any competitive-exam outcome.',
      },
      {
        questionEn: 'What route leads to college lecturing or research in History?',
        answerEn:
          'After a Master’s degree, NTA’s UGC NET in History (ugcnet.nta.nic.in) assesses eligibility for Junior Research Fellowship (JRF), Assistant Professor posts, and Ph.D. entry. Confirm current rules on the official UGC NET website.',
      },
    ],
  },

  'ugc-net-jrf-exam-guide': {
    descriptionEn:
      'NTA UGC NET & Junior Research Fellowship (JRF) guide: the three-category qualification structure (JRF + Assistant Professor, Assistant Professor + Ph.D., and Ph.D.-only), single-session Paper I & Paper II CBT design, Master’s eligibility, and fellowship tenure.',
    sections: [
      {
        headingEn: 'Three Qualification Categories Determined by UGC NET',
        bodyEn:
          'Administered nationally by the National Testing Agency (NTA) on behalf of the University Grants Commission (ugcnet.nta.nic.in), the UGC National Eligibility Test evaluates Indian nationals across three distinct outcome categories:\n\nCategory 1 qualifies top-scoring candidates who also satisfy the JRF age cap for both Junior Research Fellowship (JRF) award and Assistant Professor appointment. Category 2 qualifies candidates meeting the NET cut-off for Assistant Professor appointment and Ph.D. admission (without JRF). Category 3 qualifies candidates meeting a third threshold strictly for Ph.D. admission consideration (without JRF or Assistant Professor eligibility).\n\nSubject-wise thresholds for all three categories are declared by NTA/UGC after each cycle — verify active rules on ugcnet.nta.nic.in.',
      },
      {
        headingEn: 'Single-Session Computer-Based Structure: Paper I & Paper II',
        bodyEn:
          'UGC NET runs in Computer-Based Test (CBT) mode across humanities, social sciences, languages, commerce, education, and allied university disciplines, combining two papers inside a single continuous sitting:\n\nPaper I is common to every candidate, assessing teaching and research aptitude, comprehension, reasoning, and general awareness. Paper II is discipline-specific, testing postgraduate-depth knowledge in your selected subject code. Exact item counts, marks per item, duration, and marking rules (including whether negative marking applies) are published each cycle in the official bulletin on ugcnet.nta.nic.in.',
      },
      {
        headingEn: 'How JRF Awardees Differ From Assistant-Professor & Ph.D.-Only Qualifiers',
        bodyEn:
          'Placement across the three bands depends on both score cut-offs and JRF age eligibility. Only Category-1 qualifiers within the prescribed JRF upper age limit receive a Junior Research Fellowship award alongside Assistant Professor eligibility; Category-2 qualifiers earn Assistant Professor + Ph.D. eligibility without fellowship funding, and Category-3 qualifiers receive Ph.D.-admission eligibility only under that cycle’s UGC norms.\n\nJRF age limits, category-wise relaxations, and category validity rules are specified in each cycle’s official Information Bulletin — confirm them directly on ugcnet.nta.nic.in.',
      },
      {
        headingEn: 'Master’s Degree Percentage Thresholds & Final-Year Applicants',
        bodyEn:
          'Applicants must hold — or be enrolled in the qualifying final year of — a Master’s degree in a relevant discipline from a recognized university meeting the minimum aggregate marks set in the current bulletin, with statutory relaxations for SC/ST/OBC-NCL/PwD/Transgender categories.\n\nBecause minimum qualifying percentages, eligible equivalent qualifications, and age criteria can be updated between cycles, read the active Information Bulletin on ugcnet.nta.nic.in before submitting your form.',
      },
      {
        headingEn: 'Applying Assistant Professor Certificates & Two-Stage JRF Tenure',
        bodyEn:
          'Under UGC faculty recruitment norms, a valid UGC NET Assistant Professor certificate serves as a core eligibility credential when universities, colleges, and State Public Service Commissions advertise college/university lecturing posts.\n\nCandidates awarded NET-JRF can activate funded doctoral research at eligible universities and research institutions across a two-stage fellowship tenure, where progression to the second stage depends on committee review of satisfactory research progress. Consult ugcnet.nta.nic.in and UGC portals for current fellowship activation rules.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do UGC NET and CSIR NET divide academic subjects?',
        answerEn:
          'CSIR NET covers five core science disciplines — Chemical Sciences, Earth Sciences, Life Sciences, Mathematical Sciences, and Physical Sciences — whereas UGC NET covers humanities, social sciences, languages, commerce, education, and remaining university disciplines.',
      },
      {
        questionEn: 'Do I need a Ph.D. before sitting UGC NET?',
        answerEn:
          'No — a Master’s degree (or final-year Master’s status) in the relevant subject is the baseline academic qualification to appear in UGC NET, though institutions may require a Ph.D. for promotion to senior faculty ranks.',
      },
      {
        questionEn: 'Does qualifying UGC NET guarantee an Assistant Professor appointment?',
        answerEn:
          'No. UGC NET satisfies minimum statutory eligibility to apply for Assistant Professor vacancies; actual appointment depends on institutional recruitment notifications, vacancies, and selection-committee merit.',
      },
    ],
  },

  'jee-main-exam-pattern-and-syllabus': {
    descriptionEn:
      'NTA JEE Main Paper 1 (B.E./B.Tech) structure: Physics, Chemistry & Mathematics 300-mark 3-hour CBT layout, Section A MCQs vs Section B numerical-answer items, +4/−1 marking, Paper 2 contrast, and official syllabus PDFs.',
    sections: [
      {
        headingEn: 'Three-Hour, 300-Mark Paper 1 (B.E./B.Tech) CBT Layout',
        bodyEn:
          'Conducted as a Computer-Based Test by the National Testing Agency (jeemain.nta.nic.in), JEE Main Paper 1 (for B.E./B.Tech admission) runs for three hours and carries 300 total marks distributed equally across Physics, Chemistry, and Mathematics. Inside each of the three subjects, items split into Section A (multiple-choice questions) and Section B (numerical-answer questions).',
      },
      {
        headingEn: 'Scoring Rules (+4 / −1) & Section B Verification',
        bodyEn:
          'JEE Main Paper 1 applies a +4 / −1 scoring rule: four marks awarded for a correct response, one mark deducted for an incorrect response, and zero marks for unattempted items. Because NTA sets exact attempt counts and negative-marking clauses for Section B numerical questions in each cycle’s Information Bulletin, verify the current year’s Section B rules directly on jeemain.nta.nic.in.',
      },
      {
        headingEn: 'Equal Subject Weighting & Separate Paper 2 (B.Arch / B.Planning)',
        bodyEn:
          'Physics, Chemistry, and Mathematics carry identical mark weightage in Paper 1. Candidates targeting Bachelor of Architecture (B.Arch) or Bachelor of Planning (B.Planning) sit JEE Main Paper 2 instead, which pairs mathematics and aptitude testing with dedicated drawing or planning components under its own separate exam pattern.',
      },
      {
        headingEn: 'Downloading the Official NTA Class 11–12 Syllabus PDF',
        bodyEn:
          'NTA publishes the authoritative JEE Main syllabus on jeemain.nta.nic.in, drawn from Class 11 and Class 12 Physics, Chemistry, and Mathematics curricula. Because NTA periodically revises chapter lists, always download the latest official syllabus PDF directly from jeemain.nta.nic.in rather than using archived third-party copies.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does JEE Main deduct marks for wrong answers?',
        answerEn:
          'Yes — JEE Main uses +4 marks for a correct response and −1 mark for an incorrect response. Confirm exact current-year rules for the numerical-value section in the official bulletin on jeemain.nta.nic.in.',
      },
      {
        questionEn: 'What is the exam duration and mode of JEE Main Paper 1?',
        answerEn:
          'JEE Main Paper 1 is a three-hour examination administered online as a Computer-Based Test (CBT).',
      },
      {
        questionEn: 'Where is the official JEE Main syllabus hosted?',
        answerEn:
          'The binding chapter-wise syllabus PDF is published by the National Testing Agency on jeemain.nta.nic.in — always check the current cycle’s release for any syllabus revisions.',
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

  'wbjee-counselling-process-explained': {
    descriptionEn:
      'WBJEEB single-window online e-Counselling in West Bengal (wbjeeb.nic.in): portal registration, combined college-branch choice locking, round-wise seat allotment, upgradation vs freeze rules, physical reporting, and mop-up rounds.',
    sections: [
      {
        headingEn: 'International, NRI & OCI/PIO Supernumerary Channels',
        bodyEn:
          'Centralised WBJEEB e-Counselling allocates domestic merit seats to candidates ranked in the West Bengal Joint Entrance Examination. Foreign nationals, NRIs, and OCI/PIO candidates normally apply outside WBJEEB merit rounds through supernumerary or foreign-national/NRI channels administered directly by individual West Bengal universities or institutes.\n\nHolders of foreign passports or NRI status should contact the foreign-students office of their target West Bengal institution regarding direct eligibility, documents, tuition, and Indian student-visa requirements.\n\nRules for international applicants change and vary across institutes — always verify current procedures directly with the university and official government visa portals before applying.',
      },
      {
        headingEn: 'How WBJEEB Single-Window e-Counselling Pools West Bengal Seats',
        bodyEn:
          'Earning a WBJEE rank card is only the first step; seat allocation happens through the separate online single-window e-Counselling portal operated by the West Bengal Joint Entrance Examinations Board on wbjeeb.nic.in.\n\nUnder this single-window architecture, WBJEEB pools undergraduate engineering & technology, pharmacy, and architecture seats across participating West Bengal state universities, government colleges, and self-financing private institutes into one unified portal.\n\nApplicants register once and build one consolidated preference list rather than submitting separate college forms. Because round counts, fees, and dates are notified fresh annually, confirm current specifics in the active WBJEEB counselling notice.',
      },
      {
        headingEn: 'Step 1 — Portal Registration, Credential Check & Fee Payment',
        bodyEn:
          'Counselling opens with online registration on wbjeeb.nic.in within the published window: log in using your WBJEE credentials, verify academic and personal entries, and pay the online counselling registration fee.\n\nReview domicile, category, and special-quota entries carefully because they govern which state and institute seats appear in your eligible pool. Verify the current registration fee and closing timestamp on wbjeeb.nic.in before paying.',
      },
      {
        headingEn: 'Step 2 — Ordering College-Branch Choices & Locking Your List',
        bodyEn:
          'Inside the choice-filling module, filter eligible institute-and-branch combinations and rank them strictly in order of genuine preference from top choice downward.\n\nPreference order drives allotment: the algorithm evaluates choices sequentially from #1 downward and assigns the highest-ranked option your merit rank and category can secure, so never rank an unwanted branch above a preferred one.\n\nLock your ordered list before the deadline closes. Where WBJEEB provides an indicative mock allotment prior to locking, use it only to audit preference order — never as a guaranteed allotment.',
      },
      {
        headingEn: 'Step 3 — Round Allotment, Freeze Acceptance vs Upgradation',
        bodyEn:
          'WBJEEB declares round-wise allotments based on merit rank, locked preference order, category, and seat availability.\n\nCandidates satisfied with their allotted seat accept and freeze admission, whereas candidates holding a lower-ranked choice who wish to be considered for higher preferences in the next round can opt into upgradation — retaining their current allotment as a floor while competing solely for choices ranked higher on their locked list.\n\nExact accept/freeze/upgrade declarations and round counts are defined annually; read WBJEEB’s round instructions carefully before submitting your choice.',
      },
      {
        headingEn: 'Step 4 — Seat-Acceptance Payment, Document Verification & Mop-Up Round',
        bodyEn:
          'An allotment must be confirmed within the round deadline by paying the online seat-acceptance deposit and completing mandatory document verification and reporting (conducted online, at designated help/reporting centres, or in person at the allotted institute as specified that year, checking original WBJEE rank card, Class 10/12 certificates, domicile, and category proofs).\n\nMissing the acceptance or reporting window forfeits the allotted seat. Residual vacancies after regular rounds are typically offered in a separate Mop-Up / spot round notified on wbjeeb.nic.in — verify all current-cycle fees, reporting modes, and round dates officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is a valid WBJEE rank required for WBJEEB single-window counselling?',
        answerEn:
          'Yes — the main WBJEEB single-window e-Counselling allocates seats to WBJEE-ranked candidates (alongside any notified quota channels stated in that year’s WBJEEB counselling brochure on wbjeeb.nic.in).',
      },
      {
        questionEn: 'How many allotment rounds does WBJEEB conduct?',
        answerEn:
          'WBJEEB typically runs main allotment and upgradation rounds followed by a later Mop-Up round for remaining vacancies, with the exact round count published annually on wbjeeb.nic.in.',
      },
      {
        questionEn: 'How does the upgradation option protect my current allotment?',
        answerEn:
          'Accepting with upgradation keeps your currently verified seat while checking whether a higher-ranked preference from your locked list opens in the subsequent round; read the active round guidelines on wbjeeb.nic.in for exact procedural steps.',
      },
      {
        questionEn: 'Where do I check the current counselling registration and seat-acceptance fees?',
        answerEn:
          'Registration and seat-acceptance amounts are set annually by WBJEEB and can vary by category; verify exact current figures in the official counselling notification on wbjeeb.nic.in before paying.',
      },
      {
        questionEn: 'Which original documents are verified during reporting?',
        answerEn:
          'Standard checks cover your WBJEE rank card, Class 10 and Class 12 mark sheets/certificates, photo ID, and any claimed domicile or category proformas as listed in WBJEEB’s round reporting notice.',
      },
      {
        questionEn: 'Should NRI or foreign-national students use WBJEEB merit counselling?',
        answerEn:
          'Generally no — international, NRI, and OCI/PIO candidates normally apply directly through individual West Bengal institutes’ foreign/NRI admission offices and confirm Indian student-visa requirements on official government sources.',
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

  'xat-exam-guide': {
    descriptionEn:
      'Xavier Aptitude Test (XAT) conducted by XLRI Jamshedpur for XAMI: Decision-Making section design, any-stream 3-year bachelor’s eligibility, XLRI & associate B-school shortlisting, and xatonline.in verification.',
    sections: [
      {
        headingEn: 'Role of XAT in XLRI & XAMI Management Admissions',
        bodyEn:
          'Conducted nationally by XLRI Jamshedpur (xlri.ac.in) on behalf of the Xavier Association of Management Institutes (XAMI) through xatonline.in, the Xavier Aptitude Test (XAT) is one of India’s longest-established postgraduate management entrance examinations.\n\nGraduates across engineering, commerce, science, and humanities sit XAT to compete for MBA/PGDM seats at XLRI and a wide network of XAMI member and participating management institutes nationwide. Always confirm current-cycle bulletins and dates on xatonline.in.',
      },
      {
        headingEn: 'Distinctive Computer-Based Design Featuring Decision Making',
        bodyEn:
          'Unlike pure speed-aptitude MBA tests such as CMAT or MAT, XAT is distinguished by its dedicated Decision-Making component — scenario-based problems evaluating balanced managerial and ethical judgement — alongside verbal, logical, quantitative, and general-awareness assessment.\n\nDelivered as a Computer-Based Test, XAT sets exact question counts, section titles, duration, and marking rules (including wrong-answer deductions and unattempted-item rules) fresh each cycle in the official XAT Information Bulletin on xatonline.in.',
      },
      {
        headingEn: 'Any-Discipline 3-Year Bachelor’s Eligibility & Final-Year Students',
        bodyEn:
          'Applicants need a recognized Bachelor’s degree of at least three years’ duration (or equivalent) in any academic stream; final-year undergraduate students may also apply provided they complete degree requirements within the deadline stipulated by the admitting institute.\n\nXAT itself sets no upper age cap and imposes no undergraduate stream restriction, though individual XAT-accepting B-schools may publish additional programme-specific eligibility rules — confirm exact current wording in the official XAT bulletin on xatonline.in.',
      },
      {
        headingEn: 'Institute Shortlisting, GD/PI Weightings & Cut-Off Reality',
        bodyEn:
          'XLRI and participating B-schools use XAT scores to shortlist applicants for subsequent selection stages — typically combining group discussions, written assessments, or personal interviews with academic history and work profile under each institute’s independent weighting formula.\n\nNo coaching provider or guide can guarantee admission; treat third-party cut-off tables as historical context only and verify each B-school’s current selection policy on its official admissions website.',
      },
      {
        headingEn: 'Verifying Annual Dates, Fees & Participating Institutes on xatonline.in',
        bodyEn:
          'Registration windows, test fees, participating B-school lists, and section marking rules are updated every admission cycle — confirm all binding details directly on xatonline.in and xlri.ac.in before registering.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which institute conducts XAT?',
        answerEn:
          'XLRI Jamshedpur administers XAT on behalf of the Xavier Association of Management Institutes (XAMI) via the official portal xatonline.in.',
      },
      {
        questionEn: 'Are non-engineering graduates eligible for XAT?',
        answerEn:
          'Yes — XAT is open to three-year Bachelor’s degree holders (and eligible final-year undergraduates) from arts, commerce, science, engineering, and all other recognized disciplines. Confirm current clauses on xatonline.in.',
      },
      {
        questionEn: 'How does negative marking work in XAT?',
        answerEn:
          'XAT historically applies negative marking for wrong answers alongside specific rules on unattempted questions beyond a threshold; verify the exact marking scheme in the current XAT Information Bulletin on xatonline.in.',
      },
      {
        questionEn: 'Which B-schools accept XAT scores besides XLRI?',
        answerEn:
          'Alongside XLRI, numerous XAMI member institutes and participating management schools across India accept XAT scores, each setting its own application form, cut-offs, and post-exam selection rounds.',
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

  'neet-mds-exam-guide': {
    descriptionEn:
      'NBEMS NEET-MDS dental postgraduate entrance guide: statutory mandate under the Dentists Act 1948, BDS + State Dental Council registration & internship cut-off, computer-based BDS syllabus paper, and MCC/State MDS counselling.',
    sections: [
      {
        headingEn: 'Single National Dental PG Entrance Under the Dentists Act, 1948',
        bodyEn:
          'Conducted by the National Board of Examinations in Medical Sciences (NBEMS, natboard.edu.in), NEET-MDS (National Eligibility-cum-Entrance Test — Master of Dental Surgery) is India’s statutory single-window eligibility-cum-ranking test prescribed under the Dentists Act, 1948 for Master of Dental Surgery (MDS) admissions.\n\nBDS graduates pursuing clinical and para-clinical dental specialisations — including orthodontics, oral and maxillofacial surgery, prosthodontics, periodontics, conservative dentistry, and allied branches — qualify and earn counselling merit ranks through NEET-MDS.',
      },
      {
        headingEn: 'NEET-MDS vs NEET-PG & INI-CET Dental Seats',
        bodyEn:
          'Whereas NEET-PG governs MBBS-based postgraduate medical admissions, NEET-MDS is dedicated exclusively to BDS-based dental postgraduate seats with separate eligibility and counselling.\n\nAcross India, NEET-MDS scores fill All India Quota dental seats, state-quota government and private dental seats, and central/deemed dental university seats — while MDS seats at Institutes of National Importance (INIs) are admitted separately through INI-CET.',
      },
      {
        headingEn: 'BDS Degree, State Dental Council Registration & Internship Cut-Off',
        bodyEn:
          'Candidates must possess a recognized Bachelor of Dental Surgery (BDS) degree, hold provisional or permanent registration with a State Dental Council (or DCI), and finish their twelve-month compulsory rotatory internship at an approved dental college on or before the session’s notified cut-off date.\n\nBecause the annual internship-completion cut-off date and registration clauses govern application acceptance, verify exact eligibility wording directly inside the active NBEMS NEET-MDS Information Bulletin on natboard.edu.in.',
      },
      {
        headingEn: 'Single-Paper Computer-Based Test Across Pre-Clinical, Para-Clinical & Clinical BDS Subjects',
        bodyEn:
          'NEET-MDS runs as an online Computer-Based Test (CBT) featuring a single objective multiple-choice paper drawn across the complete BDS curriculum — pre-clinical biomedical sciences, para-clinical dental sciences, and clinical dental specialties — with negative marking deducted for incorrect responses.\n\nExact question counts, total marks, section timers, duration, and negative-marking rules are set in each session’s NBEMS Information Bulletin on natboard.edu.in — verify the current pattern before locking your study schedule.',
      },
      {
        headingEn: 'Merit Counselling: MCC All-India / Deemed Rounds & State Dental Quotas',
        bodyEn:
          'Qualified candidates register separately for the counselling authorities governing their target seats: the Medical Counselling Committee (MCC) under the Directorate General of Health Services conducts All India Quota and central/deemed university MDS counselling, while state authorities run state-quota government and private dental counselling.\n\nSeat matrices, category cut-offs, service bonds, and fee schedules change every cycle — check current official MCC and state notifications before locking choices.',
      },
      {
        headingEn: 'Full-BDS Revision Discipline & Online NBEMS Registration',
        bodyEn:
          'Strong NEET-MDS ranks come from comprehensive revision across basic medical and clinical BDS subjects paired with timed MCQ accuracy under negative marking; no coaching course can assure a rank or specialty seat.\n\nApplications, fee payments, admit cards, and scorecards are handled entirely online on natboard.edu.in within the announced session dates.',
      },
    ],
    faqs: [
      {
        questionEn: 'What does NEET-MDS qualify you for?',
        answerEn:
          'NEET-MDS is India’s single statutory eligibility-cum-ranking examination (conducted by NBEMS under the Dentists Act, 1948) for admission to postgraduate MDS dental courses outside separate INI-CET institutes.',
      },
      {
        questionEn: 'How does NEET-MDS differ from NEET-PG?',
        answerEn:
          'NEET-MDS admits BDS dental graduates into MDS dental specialisations, whereas NEET-PG admits MBBS medical graduates into MD/MS/DNB medical postgraduate courses.',
      },
      {
        questionEn: 'What are the core eligibility requirements for NEET-MDS?',
        answerEn:
          'A recognized BDS degree, provisional or permanent registration with a State Dental Council, and completion of the compulsory rotatory internship by the cut-off date published in the NBEMS NEET-MDS Information Bulletin.',
      },
      {
        questionEn: 'Which bodies allocate MDS seats after NEET-MDS results?',
        answerEn:
          'The Medical Counselling Committee (MCC) runs All India Quota and central/deemed dental counselling, while state counselling authorities allocate state-quota dental seats. Verify current round schedules officially.',
      },
      {
        questionEn: 'Where do candidates register online for NEET-MDS?',
        answerEn:
          'Exclusively on the official National Board of Examinations in Medical Sciences portal at natboard.edu.in.',
      },
    ],
  },
};
