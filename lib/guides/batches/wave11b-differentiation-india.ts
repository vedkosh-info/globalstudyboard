import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 11B (2026-12-07) — India same-region 0.37–0.39 overlap differentiation (9 guides).
 * Strictly preserves `lastVerified`, Tier-1 `sources`, `sourceUrls`, `audience` tags,
 * and stable `#anchor` IDs while stamping `contentUpdated: '2026-12-07'`.
 */
export const WAVE11B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'acca-guide-for-indian-students': {
    descriptionEn:
      'ACCA global accountancy credential for Indian candidates — Applied Knowledge, Applied Skills, Strategic Professional Essentials/Options, EPSM, PER objectives, and accaglobal.com verification.',
    sections: [
      {
        headingEn: 'Association of Chartered Certified Accountants (ACCA) credential overview',
        bodyEn:
          'Conferred by the UK-headquartered Association of Chartered Certified Accountants (accaglobal.com), the ACCA Qualification trains finance and public-practice professionals in IFRS reporting, assurance, corporate taxation, and strategic business leadership, with computer-based test centres operating across major Indian cities.\n\nEarning full ACCA letters combines three components: clearing the examination tiers (or holding approved paper exemptions), completing the online Ethics and Professional Skills Module (EPSM), and logging verified workplace experience under the Practical Experience Requirement (PER). Rules, GBP billings, and syllabus updates rest solely with ACCA — check accaglobal.com prior to opening a MyACCA student account.',
        bullets: [
          'International IFRS, assurance, and strategic finance credential issued by ACCA Global',
          'Combines tiered computer-based papers, the online EPSM unit, and logged PER workplace objectives',
          'Sat at ACCA-approved computer-based exam venues across India and worldwide',
        ],
      },
      {
        headingEn: 'Applied Knowledge, Applied Skills, and Strategic Professional papers',
        bodyEn:
          'ACCA divides its examination pathway into three sequential tiers. Applied Knowledge covers Business and Technology (BT), Management Accounting (MA), and Financial Accounting (FA) via on-demand computer-based sittings. Applied Skills builds technical depth across Corporate and Business Law (LW), Performance Management (PM), Taxation (TX), Financial Reporting (FR), Audit and Assurance (AA), and Financial Management (FM).\n\nAt the senior tier, Strategic Professional pairs two compulsory Essentials — Strategic Business Leader (SBL) and Strategic Business Reporting (SBR) — with two electives chosen from Advanced Financial Management (AFM), Advanced Performance Management (APM), Advanced Taxation (ATX), and Advanced Audit and Assurance (AAA). Because ACCA refreshes paper blueprints periodically, confirm current syllabus codes on accaglobal.com/gb/en/student/getting-started/acca-qualification-structure.html.',
        bullets: [
          'Applied Knowledge: BT, MA, and FA foundational papers',
          'Applied Skills: LW, PM, TX, FR, AA, and FM intermediate technical papers',
          'Strategic Professional: SBL and SBR Essentials plus two Options from AFM, APM, ATX, or AAA',
        ],
      },
      {
        headingEn: 'Prior-degree paper exemptions via the ACCA Exemptions Calculator',
        bodyEn:
          'Graduates and finalists holding recognised Indian university degrees (such as B.Com, BBA, or M.Com) or statutory Indian accounting credentials may receive conditional paper exemptions across Applied Knowledge and selected Applied Skills papers, though Strategic Professional papers are never exempted.\n\nExemption awards depend on your exact awarding university, graduation cohort year, and transcript subjects rather than informal coaching charts, and exempted papers still incur per-paper exemption charges. Run your institution and graduation year through ACCA’s official Exemptions Calculator on accaglobal.com before budgeting.',
      },
      {
        headingEn: 'Ethics and Professional Skills Module (EPSM) plus Practical Experience (PER)',
        bodyEn:
          'Candidates complete ACCA’s interactive Ethics and Professional Skills Module (EPSM) — recommended ahead of attempting Strategic Professional — to practise ethical reasoning, commercial communication, and data-led decision cases.\n\nIn parallel, full membership requires satisfying ACCA’s Practical Experience Requirement (PER): logging verified months of relevant accounting, audit, tax, or finance employment alongside signed-off performance objectives supervised by a qualified practical experience supervisor inside MyACCA. Confirm exact month counts and objective sign-off rules on accaglobal.com.',
      },
      {
        headingEn: 'GBP fee planning, quarterly sittings, and realistic career scope',
        bodyEn:
          'MyACCA collects initial registration, annual student subscription, exemption fees, and session exam entries in pounds sterling (GBP), with early vs standard booking windows across ACCA’s March, June, September, and December exam quarters. Because GBP tariffs and currency conversion move, consult ACCA’s live fee schedule directly on accaglobal.com.\n\nNo tuition partner can promise first-time passes or a fixed completion timeline. Note also that statutory audit signing rights in India remain governed by Indian law (ICAI), whereas ACCA frequently serves multinational GCCs, Big Four global delivery practices, and cross-border FP&A teams; verify every regulatory boundary and fee on accaglobal.com before enrolling.',
        bullets: [
          'GBP initial registration, annual subscription, and quarterly session fees vary — check accaglobal.com',
          'Four annual session windows (March, June, September, December) plus on-demand foundation sittings',
          'No learning provider can promise exam passes or placement outcomes',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are the three examination tiers of the ACCA Qualification arranged?',
        answerEn:
          'Candidates progress from Applied Knowledge (BT, MA, FA) through Applied Skills (LW, PM, TX, FR, AA, FM) to Strategic Professional (compulsory SBL and SBR plus two electives from AFM, APM, ATX, and AAA), alongside EPSM and PER. Confirm the active syllabus structure on accaglobal.com.',
      },
      {
        questionEn: 'How do Indian B.Com or statutory accounting students check ACCA paper exemptions?',
        answerEn:
          'Enter your exact awarding university or professional body and completion year into the official Exemptions Calculator on accaglobal.com; exemptions apply only up to Applied Skills and carry per-paper exemption fees.',
      },
      {
        questionEn: 'Why are ACCA registration and exam fees checked in GBP on the official portal?',
        answerEn:
          'ACCA bills initial registration, annual student subscriptions, exemption charges, and quarterly exam entries in GBP through MyACCA, and tariffs differ between early and standard entry deadlines — verify live figures on accaglobal.com.',
      },
      {
        questionEn: 'Can Practical Experience Requirement (PER) time be logged before finishing all ACCA exams?',
        answerEn:
          'Yes — relevant accounting, finance, tax, or assurance employment gained before, during, or after sitting ACCA papers can count toward PER once signed off by an eligible supervisor in MyACCA; check current PER rules on accaglobal.com.',
      },
    ],
  },

  'bca-course-guide': {
    descriptionEn:
      'Bachelor of Computer Applications (BCA) in India — 3-year and NEP 4-year software curricula, 10+2 Mathematics rules, CUET UG / university tests, NIMCET/MCA progression, and ugc.gov.in checks.',
    sections: [
      {
        headingEn: 'Undergraduate software and application-development focus of a BCA',
        bodyEn:
          'A Bachelor of Computer Applications (BCA) is an undergraduate computing degree centred on software construction, relational databases, web stacks, and enterprise IT rather than hardware circuit design. Historically structured across six semesters (three years), an increasing roster of Indian universities now also offer a four-year NEP-aligned BCA (Honours / Honours with Research) under University Grants Commission (ugc.gov.in) curriculum frameworks.\n\nProgrammes run across central, state, deemed, and autonomous colleges, with programming stacks and lab electives set by each institution’s board of studies — verify exact semester credits and exit options on the target university website.',
      },
      {
        headingEn: 'Class 12 subject prerequisites and CUET UG vs institutional entry',
        bodyEn:
          'Applicants need a recognised 10+2 pass; while several universities require Class 12 Mathematics, Statistics, Computer Science, or Informatics Practices, others admit candidates from non-Mathematics streams with bridge mathematics modules in Semester 1.\n\nCentral universities participating in NTA’s Common University Entrance Test admit BCA cohorts on CUET UG domain/general test combinations published at cuet.nta.nic.in, whereas state universities and private/deemed institutes conduct standalone computer-aptitude tests or allocate seats on Class 12 board merit. Confirm your target college’s exact subject mapping on cuet.nta.nic.in and its admission brochure.',
        bullets: [
          'Participating central universities: NTA CUET UG subject mapping on cuet.nta.nic.in',
          'State, deemed, and autonomous institutes: institutional aptitude tests or 10+2 merit lists',
          'Check whether Class 12 Mathematics or Computer Science is mandatory at each shortlisted college',
        ],
      },
      {
        headingEn: 'Core programming, systems, and capstone laboratory modules',
        bodyEn:
          'BCA syllabi pair procedural and object-oriented coding labs with systems and discrete-math coursework. Across semesters, students write code in C, C++, Java, or Python while studying data structures and algorithms, relational database management systems (SQL), operating systems, TCP/IP computer networks, software-engineering lifecycles, and full-stack web or mobile development.\n\nFinal semesters typically require a supervised software capstone project and coding-lab viva, with optional electives in cloud deployment, cybersecurity, or machine-learning libraries depending on the university.',
        bullets: [
          'Coding foundations: C, C++, Java, Python, and object-oriented design labs',
          'Systems backbone: data structures, SQL/DBMS, operating systems, TCP/IP networking, software lifecycle',
          'Capstone delivery: full-stack web/mobile builds and final-year software project viva',
        ],
      },
      {
        headingEn: 'Postgraduate MCA / NIMCET pathways and software-industry roles',
        bodyEn:
          'Many BCA graduates advance to a two-year Master of Computer Applications (MCA) — including NIT MCA seats allocated through NIMCET or CUET PG central-university seats — to match four-year engineering depth, while others pursue an M.Sc. in Computer Science/Data Science or management entrance tests such as CAT.\n\nGraduates entering industry directly compete for junior software-developer, QA automation, front-end/back-end web, database-support, and cloud-operations roles; hiring outcomes depend on coding proficiency, Git portfolios, internships, and employer recruitment criteria, and no college or degree promises placement.',
        bullets: [
          'Postgraduate progression: MCA (via NIMCET / CUET PG / state CETs), M.Sc. CS, or MBA',
          'Software entry roles: application developer, QA/test automation, web developer, cloud/IT operations',
          'Open-source repositories and internships weigh heavily alongside university transcripts',
        ],
      },
      {
        headingEn: 'Weighing BCA against B.Sc. Computer Science and 4-year B.Tech. CSE',
        bodyEn:
          'Indian school-leavers comparing computing degrees weigh three distinct academic tracks. BCA emphasises applied coding, databases, and web application delivery; B.Sc. Computer Science leans harder into mathematical foundations, formal theory of computation, and science electives; and four-year B.Tech./B.E. Computer Science & Engineering adds physics/engineering sciences, computer architecture, VLSI/embedded exposure, and JEE/state-CET entry.\n\nSelect among them based on whether you hold 10+2 Physics-Chemistry-Mathematics, your target entrance exams, and each specific department’s laboratory curriculum verified on official institutional websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-Mathematics Class 12 students apply for a BCA in India?',
        answerEn:
          'Policy differs by university: some require Class 12 Mathematics (or Computer Science / Informatics Practices), while others admit candidates from Arts or Commerce streams and add foundational mathematics in year one. Verify exact subject eligibility on each college’s official website and cuet.nta.nic.in.',
      },
      {
        questionEn: 'How do BCA and MCA connect in India’s higher-education structure?',
        answerEn:
          'BCA is an undergraduate degree entered after Class 12 (three years, or four years under NEP Honours structures), whereas MCA is a postgraduate master’s degree entered via exams such as NIMCET, CUET PG, or state CETs — check eligibility rules per exam.',
      },
      {
        questionEn: 'Does completing a BCA promise a software-engineering job?',
        answerEn:
          'No degree promises employment. BCA graduates enter software development, QA, web, and IT-support roles based on algorithmic coding ability, project portfolios, internships, and prevailing hiring conditions.',
      },
    ],
  },

  'how-to-get-admission-in-nit-surathkal': {
    descriptionEn:
      'NITK Surathkal (Mangaluru) admissions: JEE Main Paper 1 via JoSAA/CSAB (Karnataka 50% Home State), GATE/CCMT M.Tech., NITK M.Tech. (Research), JAM/CCMN M.Sc., SOM MBA, Ph.D., and DASA.',
    sections: [
      {
        headingEn: 'Coastal Mangaluru campus (NH-66) and NITK academic departments',
        bodyEn:
          'Founded in 1960 as Karnataka Regional Engineering College along National Highway 66 beside the Arabian Sea at Surathkal (Mangaluru) and designated an Institute of National Importance under the NIT Act, 2007, National Institute of Technology Karnataka (nitk.ac.in) awards four-year B.Tech. degrees across Computer Science & Engineering, Artificial Intelligence, Information Technology, Computational & Data Science, Electronics & Communication, Electrical & Electronics, Mechanical, Chemical, Civil, Mining, and Metallurgical & Materials Engineering, alongside M.Tech., M.Tech. (Research), M.Sc., MBA, and Ph.D. programmes.',
      },
      {
        headingEn: 'Karnataka Home State vs Other State B.Tech. allocation via JoSAA & CSAB',
        bodyEn:
          'Domestic undergraduate B.Tech. admission at NITK Surathkal relies exclusively on NTA JEE (Main) Paper 1 All-India and category ranks counselled centrally through JoSAA (followed by CSAB Special rounds for vacant NIT+ seats). Half of domestic seats sit in the Karnataka Home State pool (for candidates whose Class 12 qualifying school lies in Karnataka) and half in the Other State pool. Cut-offs and eligibility rules change each cycle — verify current NITK seat matrices on nitk.ac.in/btech and josaa.nic.in.',
      },
      {
        headingEn: 'CCMT M.Tech., direct NITK M.Tech. (Research), CCMN M.Sc., SOM MBA & Ph.D.',
        bodyEn:
          'Coursework two-year M.Tech. seats are allotted centrally on GATE scores through CCMT, whereas NITK’s thesis-intensive M.Tech. (Research) and externally sponsored seats apply directly on nitk.ac.in/mtech for departmental written tests and interviews. Two-year M.Sc. Physics and Chemistry cohorts enter on IIT JAM ranks via CCMN; NITK’s School of Humanities, Social Sciences and Management shortlists MBA applicants on CAT/MAT/CMAT scores plus group discussion and personal interview (nitk.ac.in/mba); and regular/Visvesvaraya Ph.D. notifications open on nitk.ac.in/phd-admission — confirm every cycle deadline officially.',
      },
      {
        headingEn: 'Foreign national, OCI/PIO & NRI undergraduate entry through DASA, ICCR & SII',
        bodyEn:
          'Eligible foreign nationals, OCI/PIO cardholders, and NRI candidates educated abroad apply for supernumerary undergraduate B.Tech. seats at NITK Surathkal via Direct Admission of Students Abroad (DASA, including Children of Indian Workers in Gulf — CIWG — fee categories), Indian Council for Cultural Relations (ICCR) fellowships, or the Study in India portal. Rules and USD/INR tuition schedules change frequently — this is general information, not immigration advice; verify current DASA, student-visa, and NITK reporting steps on dasanit.org and nitk.ac.in/btech before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can Karnataka students enter NITK Surathkal B.Tech. using KCET ranks?',
        answerEn:
          'No. Even under NITK Surathkal’s 50% Karnataka Home State quota, domestic B.Tech. allotment uses JEE (Main) Paper 1 ranks through JoSAA and CSAB rather than Karnataka CET (nitk.ac.in/btech).',
      },
      {
        questionEn: 'How do regular M.Tech. and M.Tech. (Research) admissions differ at NITK Surathkal?',
        answerEn:
          'Regular coursework M.Tech. seats fill centrally through CCMT using valid GATE scores, while M.Tech. (Research) is a research-thesis programme applied for directly via NITK Surathkal notifications with departmental screening (nitk.ac.in/mtech).',
      },
    ],
  },

  'how-to-prepare-for-ugc-net': {
    descriptionEn:
      'NTA UGC NET preparation guide: 10-unit Teaching & Research Aptitude Paper 1, humanities/commerce/social-science Paper 2 syllabus mapping, single-session 3-hour sitting, and ugcnet.nta.nic.in checks.',
    sections: [
      {
        headingEn: 'Three statutory uses of NTA UGC NET: JRF, Assistant Professor & PhD Category 3',
        bodyEn:
          'Administered twice yearly by the National Testing Agency (ugcnet.nta.nic.in) across more than eighty humanities, social-science, commerce, language, law, education, and computer-applications subjects, UGC NET classifies successful candidates into three categories: Junior Research Fellowship (JRF) with Assistant Professor eligibility, Assistant Professor eligibility without JRF, and Ph.D.-admission-only scorecards.\n\nPaper 1 assesses generic teaching and research aptitude common to every candidate, while Paper 2 tests postgraduate-level mastery of your elected subject code in a single three-hour sitting without a break. Download the current Information Bulletin and subject PDF from ugcnet.nta.nic.in before building a study calendar, as NTA controls question counts, mode, and marking rules.',
      },
      {
        headingEn: 'Sequencing the ten units of Paper 1 (Teaching & Research Aptitude)',
        bodyEn:
          'Paper 1 spans ten defined syllabus units: Teaching Aptitude, Research Aptitude, Reading Comprehension, Communication, Mathematical Reasoning & Aptitude, Logical Reasoning (including Indian logic/Pramanas), Data Interpretation, Information & Communication Technology (ICT), People, Development & Environment, and the Higher Education System.\n\nTreat Data Interpretation, Reading Comprehension, and Mathematical/Logical Reasoning as daily timed drills, while building short recall sheets for statutory higher-education commissions, NEP structures, environmental conventions, and ICT terminology directly from the official Paper 1 syllabus.',
        bullets: [
          'Drill tabular Data Interpretation and Reading Comprehension passages against a stopwatch daily',
          'Study formal Western and classical Indian logic (Pramanas, Hetvabhasa) inside Logical Reasoning',
          'Keep concise fact cards on UGC/regulatory bodies, environmental treaties, and ICT acronyms',
          'Cross off all ten official Paper 1 units rather than leaving factual sections unreviewed',
        ],
      },
      {
        headingEn: 'Structuring postgraduate depth across your chosen Paper 2 code',
        bodyEn:
          'Because Paper 2 carries twice the weight of Paper 1, map all ten units of your specific subject code from ugcnet.nta.nic.in into foundational postgraduate textbooks, canonical thinkers/texts, chronological developments, and assertion-reason or match-the-following traps.\n\nBuild one-page unit summaries linking theories, authors, statutory milestones, and methodological debates rather than rote bullet lists, ensuring weaker units receive scheduled weekly blocks.',
      },
      {
        headingEn: 'Full-sitting 180-minute mock tests and previous-year paper diagnostics',
        bodyEn:
          'Practise official NTA previous-year question papers in a single uninterrupted 180-minute block so you learn how quickly to clear Paper 1 without starving Paper 2 of reading time on multi-statement and comprehension-linked questions.\n\nLog every error by unit and error type (conceptual gap, misread "not/incorrect" stem, or time crunch), and check the active Information Bulletin on ugcnet.nta.nic.in for whether negative marking applies in your cycle — no coaching material can promise JRF or Assistant Professor cut-offs.',
      },
      {
        headingEn: 'Spaced revision cycles and tracking official NTA notifications',
        bodyEn:
          'Pair weekday Paper 2 unit blocks with daily 45-minute Paper 1 practice and weekend cumulative revision so early units do not fade before exam week. Reserve the final three weeks for full-length mocks and error-notebook review.\n\nMonitor ugcnet.nta.nic.in and nta.ac.in directly for application windows, city-intimation slips, admit cards, provisional answer-key challenges, and category/subject percentile cut-offs — verify all exam-day rules on the official NTA portal.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where are the official UGC NET subject syllabi and Information Bulletin published?',
        answerEn:
          'The National Testing Agency publishes the active Information Bulletin, subject codes, and downloadable Paper 1 and Paper 2 syllabi on ugcnet.nta.nic.in — always verify the current cycle’s rules there.',
      },
      {
        questionEn: 'Are Paper 1 and Paper 2 sat separately or in one continuous session?',
        answerEn:
          'Both papers are delivered consecutively in one single three-hour session with Paper 1 common to all subjects and Paper 2 matched to your chosen postgraduate discipline; confirm exact question counts and mode in the current NTA bulletin.',
      },
      {
        questionEn: 'Is paid coaching mandatory to qualify in UGC NET?',
        answerEn:
          'No. Candidates regularly prepare independently using the official NTA syllabus PDFs, postgraduate textbooks, and previous-year papers, though qualification depends on relative cycle cut-offs and no method promises selection.',
      },
      {
        questionEn: 'How do JRF, Assistant Professor, and PhD-only eligibility differ in UGC NET results?',
        answerEn:
          'NTA declares separate merit tiers: top-scoring candidates within JRF age norms qualify for Junior Research Fellowship plus Assistant Professor, the next tier qualifies for Assistant Professor plus PhD admission, and a third tier qualifies for PhD admission scoring — check exact rules on ugcnet.nta.nic.in.',
      },
    ],
  },

  'iiser-aptitude-test-iat-exam-guide': {
    descriptionEn:
      'IISER Aptitude Test (IAT) guide: sole entrance to 5-year BS-MS, 4-year BS, and IISER Bhopal B.Tech across Berhampur, Bhopal, Kolkata, Mohali, Pune, TVM & Tirupati on iiseradmission.in.',
    sections: [
      {
        headingEn: 'Unified IAT gateway to all seven autonomous IISER campuses',
        bodyEn:
          'Established by the Ministry of Education under the NITSER Act, the seven Indian Institutes of Science Education and Research — Berhampur, Bhopal, Kolkata, Mohali, Pune, Thiruvananthapuram, and Tirupati — pair foundational science coursework with laboratory thesis research.\n\nFrom the 2024 cycle onward, the IISER Aptitude Test (IAT) serves as the single unified admission test across the IISER network, retiring the legacy KVPY and JEE Advanced admission channels (and participating partner programmes listed in a given year’s brochure also draw from IAT ranks). Verify the active year’s participating institutes and seat matrix on iiseradmission.in before registering.',
      },
      {
        headingEn: 'Five-year BS-MS dual degrees alongside 4-year BS and IISER Bhopal B.Tech',
        bodyEn:
          'Core intake across all seven campuses centres on the five-year BS-MS dual degree, where early semesters require pre-major foundation courses across Physics, Chemistry, Mathematics, Biology, Earth/Environmental, and Computational sciences before major declaration and a dedicated fifth-year MS research thesis.\n\nDepending on the campus and annual brochure, IAT ranks also allocate seats to specialized four-year BS degrees (such as Economic Sciences or Computational/Data tracks) and four-year Engineering Sciences / B.Tech tracks at IISER Bhopal — check each institute’s exact major rules on iiseradmission.in and campus websites such as iiserpune.ac.in.',
        bullets: [
          'Five-year integrated BS-MS dual degree terminating in a full-year research thesis',
          'Four-year BS and IISER Bhopal B.Tech options offered per campus brochure',
          'Common multi-disciplinary foundation semesters before choosing a discipline major',
          'Verify campus-wise major quotas and pre-major rules on iiseradmission.in',
        ],
      },
      {
        headingEn: 'Class 12 science-stream eligibility and category relaxations',
        bodyEn:
          'Applicants must hold (or appear for) a recognised Class 12 / equivalent science-stream certificate within the qualifying years stated in the current IAT Information Brochure, having taken at least three subjects among Biology, Chemistry, Mathematics, and Physics.\n\nA minimum Class 12 aggregate percentage applies for General/EWS/OBC-NCL candidates with a lowered statutory threshold for SC, ST, and PwD categories, plus branch-specific Mathematics requirements for certain BS/B.Tech programmes — confirm exact cut-off years and percentages on iiseradmission.in.',
        bullets: [
          'Class 12 science pass/appearance within the brochure’s permitted qualifying years',
          'Minimum three subjects among Physics, Chemistry, Mathematics, and Biology at 10+2',
          'Category-differentiated Class 12 aggregate percentage floor (relaxed for SC/ST/PwD)',
          'Check extra 10+2 Mathematics prerequisites for B.Tech / Economic Sciences tracks',
        ],
      },
      {
        headingEn: 'Equal four-subject CBT structure (PCMB) and negative marking',
        bodyEn:
          'Delivered as a centre-based Computer-Based Test (CBT), the IAT evaluates Physics, Chemistry, Mathematics, and Biology with equal section weight across single-choice objective questions, counting all four sections toward the total IAT score regardless of whether you took Biology or Mathematics in Class 12.\n\nBecause incorrect responses deduct marks under the brochure’s negative-marking rule, strategic fourth-subject preparation (or selective high-confidence attempts) strongly influences counselling rank — confirm exact question counts, marks, and duration in the current brochure at iiseradmission.in.',
        bullets: [
          'Single-sitting CBT spanning Physics, Chemistry, Mathematics, and Biology equally',
          'Total IAT rank sums marks from all four sections with negative marking for wrong choices',
          'Verify exact total marks, per-question +/– scheme, and test duration on iiseradmission.in',
        ],
      },
      {
        headingEn: 'Online IAT portal filing, NCERT-plus preparation, and Joint Counselling',
        bodyEn:
          'Candidates submit one online form on iiseradmission.in, upload category/academic documents, sit the CBT, and later enter campus-and-programme preferences in Joint Admissions Committee (JAC) online counselling rounds.\n\nAnchor preparation in conceptual NCERT Class 11–12 mastery across PCMB, supplemented by official IAT mock/past papers hosted on iiseradmission.in; no external test series can promise an IISER allotment.',
        bullets: [
          'Register, download hall tickets, and fill preference lists exclusively on iiseradmission.in',
          'Build conceptual NCERT Class 11–12 command across Physics, Chemistry, Maths, and Biology',
          'Practise official IAT mock interfaces to calibrate cross-section accuracy',
        ],
      },
      {
        headingEn: 'DST INSPIRE-SHE fellowship eligibility for natural-science admits',
        bodyEn:
          'BS-MS enrollees majoring in natural and basic sciences who meet Department of Science & Technology (DST) rank/board criteria may apply separately for the INSPIRE Scholarship for Higher Education (SHE) via online-inspire.gov.in, which pairs an annual scholarship with summer research mentorship support.\n\nINSPIRE-SHE eligibility cut-offs, eligible disciplines (excluding engineering/economics degrees), and continuation GPA rules rest entirely with DST — verify live terms on online-inspire.gov.in before budgeting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Have the KVPY and JEE Advanced channels to IISERs been discontinued?',
        answerEn:
          'Yes — since 2024, admission to the IISER BS-MS, BS, and B.Tech programmes runs solely through the IISER Aptitude Test (IAT) on iiseradmission.in; confirm current rules in the annual brochure.',
      },
      {
        questionEn: 'Which seven IISER campuses participate in the unified IAT counselling?',
        answerEn:
          'Berhampur, Bhopal, Kolkata, Mohali, Pune, Thiruvananthapuram, and Tirupati allocate seats from a single IAT merit list (alongside any partner programmes notified in that cycle’s brochure on iiseradmission.in).',
      },
      {
        questionEn: 'Do PCM students lose marks if they skip Biology on the IAT?',
        answerEn:
          'All four sections (Physics, Chemistry, Mathematics, Biology) carry equal marks toward the aggregate IAT score, though attempting Biology is optional — unattempted items score zero while wrong answers incur negative marking. Check the exact marking scheme on iiseradmission.in.',
      },
      {
        questionEn: 'Where are the exact Class 12 aggregate cut-offs and qualifying years published?',
        answerEn:
          'The Joint Admissions Committee publishes exact General/OBC-NCL/EWS and SC/ST/PwD Class 12 percentage thresholds and eligible passing years in each cycle’s Information Brochure on iiseradmission.in.',
      },
      {
        questionEn: 'Do all IISER BS-MS students automatically receive the INSPIRE-SHE scholarship?',
        answerEn:
          'No — INSPIRE-SHE is administered separately by the Department of Science & Technology (online-inspire.gov.in) subject to DST’s own rank/eligibility criteria and natural-science major rules; verify current terms officially.',
      },
    ],
  },

  'ini-cet-exam-guide': {
    descriptionEn:
      'AIIMS INI-CET guide: January & July CBT sessions, PAAR registration on aiimsexams.ac.in, MD/MS/MCh(6-yr)/DM(6-yr)/MDS seats across AIIMS, PGIMER, JIPMER, NIMHANS & SCTIMST.',
    sections: [
      {
        headingEn: 'AIIMS-conducted INI-CET vs NBEMS NEET-PG: two non-overlapping tracks',
        bodyEn:
          'Conducted by the Examination Section of AIIMS New Delhi (aiimsexams.ac.in), the Institutes of National Importance Combined Entrance Test (INI-CET) allocates postgraduate clinical, para-clinical, pre-clinical, and dental seats across statutory Institutes of National Importance — completely outside NBEMS NEET-PG and MCC state/all-India counselling.\n\nUnlike annual NEET-PG cycles, INI-CET runs biannually for January and July academic intakes, operating its own Prospective Applicants Advanced Registration (PAAR) workflow, CBT examination, and online seat-allocation rounds on aiimsexams.ac.in.',
      },
      {
        headingEn: 'Participating statutory INIs: AIIMS network, PGIMER, JIPMER, NIMHANS & SCTIMST',
        bodyEn:
          'Each January and July INI-CET session pools postgraduate seats across AIIMS New Delhi and the regional AIIMS campuses, PGIMER Chandigarh, JIPMER Puducherry (jipmer.edu.in), NIMHANS Bengaluru, and SCTIMST Thiruvananthapuram.\n\nBecause departmental vacancies, sponsored/foreign-national seats, and roster reservations change every six months, rely exclusively on the Part A and Part B prospectuses and dynamic seat matrices posted on aiimsexams.ac.in for the active session.',
        bullets: [
          'AIIMS New Delhi plus participating functional AIIMS institutes nationwide',
          'PGIMER Chandigarh and JIPMER Puducherry',
          'NIMHANS Bengaluru (neurosciences/psychiatry) and SCTIMST Thiruvananthapuram',
          'Session-specific General, OBC, SC, ST, EWS, PwBD, Sponsored & Foreign National seat tables on aiimsexams.ac.in',
        ],
      },
      {
        headingEn: 'Postgraduate degrees covered: MD, MS, MDS, and 6-year DM / MCh',
        bodyEn:
          'MBBS qualifiers compete via INI-CET for three-year Doctor of Medicine (MD) and Master of Surgery (MS) residencies as well as direct post-MBBS six-year Doctorate of Medicine (DM) and Magister Chirurgiae (MCh) tracks offered at designated INIs, while BDS qualifiers sit the dental INI-CET paper for Master of Dental Surgery (MDS) specialities.\n\nNote that post-MD/MS three-year super-speciality fellowships use the separate INI-SS examination rather than INI-CET — confirm exact specialty availability per institute in the session prospectus.',
      },
      {
        headingEn: 'MBBS/BDS aggregate thresholds, rotating internship cut-offs & NMC registration',
        bodyEn:
          'Applicants must hold an NMC/DCI-recognised MBBS (or BDS for MDS) degree, provisional or permanent medical/dental council registration, and completion of the mandatory 12-month compulsory rotating internship on or before the exact session cut-off date notified by AIIMS (commonly 31 January for January intakes and 31 July for July intakes, subject to each prospectus).\n\nMinimum aggregate marks across professional MBBS/BDS examinations differ between UR/OBC/EWS and SC/ST categories; verify exact percentage bands, OCI/Foreign National rules, and internship certificates in the active AIIMS INI-CET Part A prospectus.',
        bullets: [
          'NMC-recognised MBBS degree (or DCI-recognised BDS degree for MDS)',
          '12-month rotating internship completed strictly by the session’s notified cut-off date',
          'Category-specific minimum aggregate marks across MBBS/BDS university exams',
          'Verify Sponsored/Deputed and Foreign National NOC rules in Part B of each INI prospectus',
        ],
      },
      {
        headingEn: 'Single-shift CBT clinical integration and negative-marking discipline',
        bodyEn:
          'INI-CET delivers an objective multiple-choice Computer-Based Test spanning pre-clinical (Anatomy, Physiology, Biochemistry), para-clinical (Pathology, Pharmacology, Microbiology, Forensic Medicine, Community Medicine), and clinical medicine/surgery/allied disciplines, frequently testing multi-concept clinical vignettes and image-based diagnostics.\n\nWrong responses incur negative marking (historically –1/3 of the question’s positive weight — always verify the exact Question/Duration/Marking table in the current session’s AIIMS Information Brochure before exam day).',
        bullets: [
          'Centre-based single-shift CBT integrating pre-clinical, para-clinical, and clinical MBBS subjects',
          'High density of clinical vignettes, lab-panel interpretation, and diagnostic images',
          'Strict negative marking penalises low-probability guessing — confirm exact scheme on aiimsexams.ac.in',
        ],
      },
      {
        headingEn: 'PAAR Basic Registration, Examination Unique Code (EUC), and online counselling',
        bodyEn:
          'AIIMS uses a multi-step PAAR portal on aiimsexams.ac.in: candidates complete one-time Basic Registration (image/ID verification), generate a session-specific Examination Unique Code (EUC), fill Final Registration with internship/degree details and fee payment, and — if qualified — participate in AIIMS-administered mock, first, second, and open seat-allocation rounds.\n\nNo coaching institute can promise an INI residency rank; track addendum notices and counselling cut-offs solely on aiimsexams.ac.in and jipmer.edu.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can a NEET-PG rank be used to claim an AIIMS, PGIMER, or JIPMER MD/MS seat?',
        answerEn:
          'No — postgraduate MD, MS, MDS, and 6-year DM/MCh seats at AIIMS campuses, PGIMER, JIPMER, NIMHANS, and SCTIMST are filled exclusively through AIIMS New Delhi’s INI-CET on aiimsexams.ac.in.',
      },
      {
        questionEn: 'Why does INI-CET run twice every calendar year?',
        answerEn:
          'Participating INIs admit postgraduate residents in two academic cycles — the January session (typically examined in November) and the July session (typically examined in May) — each with its own EUC generation and seat matrix.',
      },
      {
        questionEn: 'Are Master of Dental Surgery (MDS) seats included inside INI-CET?',
        answerEn:
          'Yes — eligible BDS graduates who satisfy the internship cut-off sit the dental INI-CET paper for MDS seats at participating AIIMS, PGIMER, and JIPMER dental departments; verify exact MDS vacancies per session prospectus.',
      },
      {
        questionEn: 'Where do I confirm the exact question count and negative-marking fraction for INI-CET?',
        answerEn:
          'AIIMS publishes the authoritative duration, total MCQs, positive/negative marking scheme, and tie-breaking rules in each session’s INI-CET Prospectus Part A on aiimsexams.ac.in.',
      },
      {
        questionEn: 'What is PAAR and the Examination Unique Code (EUC) on aiimsexams.ac.in?',
        answerEn:
          'PAAR separates one-time Basic Registration (identity and photograph approval) from session-specific Final Registration, which requires generating a fresh Examination Unique Code (EUC) on aiimsexams.ac.in within the announced window.',
      },
    ],
  },

  'isi-admission-bstat-bmath-guide': {
    descriptionEn:
      'Indian Statistical Institute (ISI) B.Stat (Hons.) Kolkata & B.Math (Hons.) Bengaluru guide: UGA objective + UGB proof-writing papers, INMO olympiad waiver, interviews, and admission.isical.ac.in checks.',
    sections: [
      {
        headingEn: 'Direct ISI admission to B.Stat (Kolkata) and B.Math (Bengaluru)',
        bodyEn:
          'Operating as an Institute of National Importance headquartered in Kolkata (isical.ac.in), the Indian Statistical Institute conducts its own standalone admission process for two specialized three-year honours degrees: Bachelor of Statistics — B.Stat (Hons.) — taught at ISI Kolkata, and Bachelor of Mathematics — B.Math (Hons.) — taught at ISI Bengaluru (alongside newer quantitative programmes such as BSDS under separate portal rules).\n\nNeither B.Stat nor B.Math participates in JoSAA or NTA CUET; selection runs entirely through ISI’s own written papers (UGA and UGB) and panel interviews administered via admission.isical.ac.in.',
      },
      {
        headingEn: 'Proof-based honours curricula and progression to M.Stat / M.Math',
        bodyEn:
          'B.Stat (Hons.) and B.Math (Hons.) immerse undergraduates from Semester 1 in axiomatic real and complex analysis, linear and abstract algebra, combinatorics, measure-theoretic probability, and — on the Kolkata B.Stat track — parametric/non-parametric statistical inference, stochastic processes, and survey methodology, paired with computing courses.\n\nGraduates meeting ISI’s internal academic benchmarks commonly progress into ISI’s M.Stat or M.Math tracks or enter doctoral programmes worldwide in mathematics, statistics, theoretical computer science, and quantitative economics — confirm current credit rules on admission.isical.ac.in/Programs/BStat.html.',
        bullets: [
          'B.Stat (Hons.) hosted solely at ISI Kolkata; B.Math (Hons.) hosted solely at ISI Bengaluru',
          'Proof-centric coursework across real analysis, abstract algebra, probability, and statistical theory',
          'Direct academic foundation for M.Stat, M.Math, and doctoral research',
        ],
      },
      {
        headingEn: '10+2 Mathematics & English prerequisite plus INMO Olympiad written-test waiver',
        bodyEn:
          'Applicants must have completed (or be completing before admission) 10+2 Higher Secondary or an equivalent recognized board qualification with Mathematics and English as subjects.\n\nISI’s Admission Rules also publish a dedicated Olympiad channel: Indian National Mathematical Olympiad (INMO) awardees trained through HBCSE under the eligible cohorts specified in the annual ISI Prospectus may qualify for a waiver of the UGA/UGB written papers and proceed directly to the interview stage — verify exact INMO waiver rules on admission.isical.ac.in.',
        bullets: [
          '10+2 or equivalent board completion with Mathematics and English mandatory',
          'Eligible HBCSE INMO awardees may qualify for written-test waiver per annual Admission Rules',
          'Confirm category reservations and overseas-applicant procedures in the live ISI Prospectus',
        ],
      },
      {
        headingEn: 'Same-day UGA (MCQ) + UGB (proof-writing) two-stage gate and interview',
        bodyEn:
          'On exam day, candidates sit two mathematics papers: the morning **UGA** paper (multiple-choice questions) and the afternoon **UGB** paper (long-form descriptive proof and problem-solving questions requiring complete mathematical arguments).\n\nISI enforces a strict two-stage evaluation rule: UGB answer booklets are graded only for candidates who clear the category-wise UGA cut-off, after which composite UGA + UGB scores shortlist candidates for in-person interviews (or merit allocation rules as notified in the current Selection Policy on admission.isical.ac.in).',
        bullets: [
          'Morning UGA (objective MCQ mathematics) + afternoon UGB (descriptive proof-based mathematics)',
          'UGB scripts are evaluated strictly for candidates clearing the UGA cut-off threshold',
          'Shortlisted candidates attend ISI panel interviews per the annual Selection Policy PDF',
          'Download official 2023–2026 UGA & UGB sample/past papers from admission.isical.ac.in',
        ],
      },
      {
        headingEn: 'Zero-tuition honours tradition, monthly stipends, and preparation',
        bodyEn:
          'Historically, B.Stat (Hons.) and B.Math (Hons.) charge zero tuition fees for domestic admits and provide a monthly academic stipend plus an annual contingency/book grant contingent on semester conduct and grade progression — confirm exact current fee/stipend clauses and overseas-student tuition in the active ISI Prospectus on admission.isical.ac.in.\n\nPrepare by writing complete, logically airtight proofs across number theory, combinatorics, Euclidean/coordinate geometry, inequalities, polynomials, and calculus using ISI’s archived UGA/UGB papers; no coaching centre can promise selection.',
        bullets: [
          'Verify current tuition-waiver, monthly stipend, and contingency-grant terms in the live ISI Prospectus',
          'Submit applications, category certificates, and centre choices on admission.isical.ac.in',
          'Practise rigorous step-by-step proof writing for UGB alongside timed UGA accuracy',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which ISI campuses teach B.Stat (Hons.) and B.Math (Hons.)?',
        answerEn:
          'B.Stat (Hons.) is taught at ISI Kolkata and B.Math (Hons.) is taught at ISI Bengaluru, both admitting via ISI’s standalone UGA + UGB test on admission.isical.ac.in rather than JEE or CUET.',
      },
      {
        questionEn: 'How do the UGA and UGB written papers interact in ISI undergraduate selection?',
        answerEn:
          'Candidates sit UGA (multiple-choice) and UGB (descriptive proof-writing) on the same day, but ISI evaluates UGB booklets only for candidates who clear the UGA cut-off before shortlisting for interviews — check the annual Selection Policy on admission.isical.ac.in.',
      },
      {
        questionEn: 'Do INMO awardees still have to sit UGA and UGB?',
        answerEn:
          'Under ISI’s published Waiver of Written Tests policy, qualifying INMO awardees from specified HBCSE cohorts may be exempted from UGA/UGB and called directly to interviews; verify exact eligibility in the current ISI Prospectus.',
      },
      {
        questionEn: 'Are B.Stat and B.Math students awarded a monthly stipend at ISI?',
        answerEn:
          'ISI’s B.Stat and B.Math brochures traditionally include tuition-free study (for domestic admits) plus a monthly stipend and annual book grant subject to academic standing — always confirm exact current amounts in the official ISI Prospectus.',
      },
      {
        questionEn: 'What is the most reliable preparation source for UGA and UGB?',
        answerEn:
          'ISI publishes official syllabi and recent UGA and UGB question papers directly on admission.isical.ac.in/Programs/BStat.html; practise writing full proofs under timed conditions.',
      },
    ],
  },

  'josaa-counselling-process-explained': {
    descriptionEn:
      'JoSAA centralized engineering seat allocation (josaa.nic.in): JEE Advanced IIT ranks vs JEE Main NIT+ (NITs, IIITs, Other-GFTIs) ranks, Freeze/Float/Slide rules, PAF, and CSAB Special rounds.',
    sections: [
      {
        headingEn: 'Separate non-JoSAA channels for DASA, CIWG, ICCR, and Study in India applicants',
        bodyEn:
          'Foreign nationals, OCI/PIO cardholders applying on supernumerary international seats, and NRI students educated outside India generally apply through Direct Admission of Students Abroad (DASA / CIWG), ICCR fellowships, Study in India, or JEE (Advanced) Foreign National supernumerary portals rather than standard domestic JoSAA rounds, and non-citizen students require an Indian student visa. Rules change frequently — this is general information, not immigration advice; verify current eligibility, tuition schedules, and visa formalities on josaa.nic.in, jeeadv.ac.in, dasanit.org, and official Government of India portals before acting.',
      },
      {
        headingEn: 'Unified IIT + NIT+ matrix: two distinct JEE rank lists inside one portal',
        bodyEn:
          'Constituted by the Ministry of Education at josaa.nic.in, the Joint Seat Allocation Authority (JoSAA) runs a single multi-round algorithm covering two distinct institute groups: the Indian Institutes of Technology (allotted strictly on JEE Advanced CRL/category ranks per jeeadv.ac.in) and the NIT+ system — National Institutes of Technology, Indian Institutes of Information Technology (IIITs), and Other-Government Funded Technical Institutes (Other-GFTIs) — allotted on JEE (Main) Paper 1/Paper 2 ranks (including Home State and Other State pools at NITs).',
      },
      {
        headingEn: 'Registration, mock seat allocation, locking, SAF/PAF & document checks',
        bodyEn:
          'Every JoSAA Business Rules cycle executes a strict online sequence on josaa.nic.in — verify exact round dates and Seat Acceptance Fee / Partial Admission Fee deadlines in the active Business Rules PDF:',
        bullets: [
          'Sign in on josaa.nic.in with JEE (Main) / JEE (Advanced) credentials and verify pre-populated category, gender-pool (Female-Only supernumerary vs Gender-Neutral), and state-of-eligibility data.',
          'Build and reorder institute-branch combinations, inspect Mock Seat Allocation 1 & 2 cut-off signals, and lock your final preference list before Choice Locking closes.',
          'Upon first seat allotment, select Freeze, Float, or Slide, upload Class 12/category/medical certificates, pay the Seat Acceptance Fee (SAF), and respond promptly to online Document Verification Officer queries.',
          'At the end of NIT+ rounds, remit the Partial Admission Fee (PAF) on josaa.nic.in to retain an allotted NIT/IIIT/GFTI seat, or complete IIT reporting steps per jeeadv.ac.in.',
        ],
      },
      {
        headingEn: 'True-preference ordering under the Gale-Shapley allocation algorithm',
        bodyEn:
          'Because JoSAA’s deferred-acceptance algorithm scans your locked list strictly from Choice #1 downward against your rank and category/gender pool, ranking a "safe" branch above a dream branch permanently blocks you from the lower-numbered dream choice once allotted. List every acceptable IIT/NIT/IIIT/GFTI programme in genuine preference order — never by last year’s closing OR-CR ranks.',
      },
      {
        headingEn: 'Post-JoSAA NIT+ vacancies: CSAB Special Rounds 1 & 2',
        bodyEn:
          'Once JoSAA’s final round closes (which is the terminal round for all IITs), the Central Seat Allocation Board (CSAB) opens a separate registration and fresh choice-filling window to allocate unfilled NIT, IIIT, and Other-GFTI seats across CSAB Special Rounds on JEE (Main) ranks. Confirm fee-adjustment rules between JoSAA SAF/PAF and CSAB Special Round Participation Fees on josaa.nic.in and the official CSAB portal.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does JoSAA combine IIT and NIT/IIIT/GFTI counselling in one form?',
        answerEn:
          'Candidates qualified in JEE (Advanced) see both IIT and NIT+ academic programmes in one preference list on josaa.nic.in (with IIT choices evaluated on JEE Advanced rank and NIT+ choices on JEE Main rank), whereas JEE-Main-only qualifiers see NIT, IIIT, and Other-GFTI choices.',
      },
      {
        questionEn: 'How do Freeze, Float, and Slide differ after a JoSAA round allotment?',
        answerEn:
          'Freeze locks your current institute and branch permanently; Float retains your current seat while considering all higher-numbered choices across any institute in subsequent rounds; and Slide retains your seat while considering only higher-numbered branches inside the same allotted institute.',
      },
      {
        questionEn: 'Are IIT vacancies included in CSAB Special Rounds after JoSAA ends?',
        answerEn:
          'No — IIT seat allocation concludes in the final JoSAA round; CSAB Special Rounds cover only remaining vacancies across NITs, IIITs, and Other-GFTIs through a separate CSAB registration.',
      },
    ],
  },

  'rrb-alp-exam-guide': {
    descriptionEn:
      'Indian Railways RRB ALP recruitment guide: Matriculation + NCVT/SCVT ITI or engineering diploma eligibility, CBT-1 screening, CBT-2 Part A + qualifying Trade Part B, RDSO CBAT T-scores, and A-1 vision.',
    sections: [
      {
        headingEn: 'Safety-category Assistant Loco Pilot (ALP) footplate recruitment in Indian Railways',
        bodyEn:
          'Issued under Centralized Employment Notifications (CEN) by the Ministry of Railways, the RRB Assistant Loco Pilot (ALP) recruitment selects footplate technical crew who assist Loco Pilots in operating electric and diesel traction, monitoring cab signalling, and inspecting rolling-stock safety.\n\nUnlike non-technical clerical (RRB NTPC) or Level-1 track recruitment, ALP combines engineering/trade testing with mandatory RDSO psychometric aptitude batteries and Indian Railways’ highest visual-acuity category (A-1) — confirm zone-wise railway vacancies in the active CEN on rrcb.gov.in.',
      },
      {
        headingEn: 'Railway Recruitment Control Board (RRCB) and regional RRB zones',
        bodyEn:
          'Policy coordination rests with the Railway Recruitment Control Board (rrcb.gov.in), while candidate applications, zone selection, CBT scheduling, answer-key objections, and provisional panels run through the unified RRB portal (rrb.indianrailways.gov.in) and the 21 regional Railway Recruitment Board websites.\n\nCandidates normally select one participating RRB / Railway Zone per CEN cycle — rely solely on official RRB notifications rather than third-party vacancy rumours.',
      },
      {
        headingEn: 'Matriculation + NCVT/SCVT ITI trades, Act Apprenticeships & engineering diplomas',
        bodyEn:
          'Technical eligibility requires Matriculation / SSLC plus an NCVT/SCVT-recognised ITI certificate (or completed Course Completed Act Apprenticeship) in CEN-listed trades — such as Fitter, Electrician, Instrument Mechanic, Millwright/Maintenance Mechanic, Mechanic (Radio & TV / Electronics / Motor Vehicle / Diesel), Wireman, Tractor Mechanic, Armature & Coil Winder, Refrigeration & AC Mechanic — OR a three-year Engineering Diploma / degree in Mechanical, Electrical, Electronics, or Automobile streams as specified in the CEN Annexure.\n\nPurely civil-engineering or computer-science credentials without a listed ALP trade/stream are generally ineligible, and A-1 medical fitness forbids lasik/corneal surgery or colour-vision defects — verify every trade row, age window, and medical clause in the official CEN PDF.',
        bullets: [
          'Matriculation/SSLC + NCVT/SCVT ITI or Act Apprenticeship in notified traction/electrical/mechanical trades',
          'Or 3-year Engineering Diploma / B.E./B.Tech in Mechanical, Electrical, Electronics, or Automobile combinations per CEN',
          'Strict Indian Railway Medical Manual A-1 visual acuity (6/6 without glasses, fogging, colour & night vision)',
          'Verify age limits, OBC/SC/ST/ExSM relaxations, and CBT fee-refund rules on rrb.indianrailways.gov.in',
        ],
      },
      {
        headingEn: 'Five-stage pipeline: CBT-1, CBT-2 (Part A + Qualifying Trade Part B), RDSO CBAT, DV & A-1 Medical',
        bodyEn:
          'Selection advances sequentially across five gates. **First Stage CBT (CBT-1)** screens candidates across Mathematics, General Intelligence & Reasoning, General Science, and General Awareness on current affairs. Shortlisted candidates sit **Second Stage CBT (CBT-2)** in one sitting split into **Part A** (Mathematics, Reasoning, Basic Science & Engineering drawing/units/IT literacy, and Current Affairs — counted toward merit) and **Part B** (DGT-syllabus qualifying trade paper; failing Part B’s qualifying mark disqualifies the candidate regardless of Part A score).\n\nQualifiers then take the **Computer-Based Aptitude Test (CBAT)** — psychometric test batteries (memory, depth perception, concentration, perceptual speed, following directions) requiring a minimum T-score per battery with zero negative marking on CBAT — before composite Part A + CBAT merit shortlisting for Document Verification and Railway Hospital A-1 Medical Examination.',
        bullets: [
          'CBT-1: zone-wise shortlisting gate with negative marking on objective questions',
          'CBT-2 Part A (merit-counting Basic Science & Engineering + aptitude) + Part B (mandatory DGT trade qualifier)',
          'CBAT: RDSO psychometric batteries requiring minimum qualifying T-scores in every battery (no negative marking)',
          'Final panel: weighted CBT-2 Part A + CBAT composite followed by Document Verification & A-1 Railway Medical',
        ],
      },
      {
        headingEn: 'Balancing Basic Science & Engineering, DGT trade theory, and CBAT drills',
        bodyEn:
          'Split study time across three distinct pillars: speed and negative-marking control for CBT-1 and CBT-2 Part A (especially engineering drawing projections, levers/machines, occupational safety, and basic electricity), DGT/NCVT trade textbook mastery so Part B’s qualifying bar is cleared comfortably, and timed RDSO-pattern psychometric drills ahead of CBAT.\n\nSchedule a preliminary ophthalmic check against CEN A-1 vision rules early, and ignore any agent claiming paid railway appointments — RRB panels are strictly merit-generated.',
        bullets: [
          'Master CBT-2 Part A’s Basic Science & Engineering syllabus (drawing, units, mass/density, heat, electricity)',
          'Revise DGT syllabus theory for your chosen CBT-2 Part B trade paper',
          'Practise perceptual-speed, memory, and spatial-orientation batteries for CBAT',
          'Check unaided 6/6 vision and colour-vision criteria against the CEN medical annexure before applying',
        ],
      },
      {
        headingEn: 'Checking the live CEN PDF on rrcb.gov.in and rrb.indianrailways.gov.in',
        bodyEn:
          'Every recruitment cycle updates zone-wise ALP vacancies, normalized scoring formulas, CBT-1 to CBT-2 shortlisting multiples (commonly 15x), CBT-2 to CBAT multiples (commonly 8x), Part A/CBAT merit weights (such as 70:30), and bank-account fee-refund rules after appearing in CBT-1.\n\nRules change frequently — verify eligible ITI/diploma trades, age cut-off dates, negative-marking fractions, CBAT T-score rules, and A-1 medical norms directly in the current official CEN on rrcb.gov.in and rrb.indianrailways.gov.in before acting.',
        bullets: [
          'Annexure-listed NCVT/SCVT ITI trades and eligible engineering diploma/degree combinations',
          'Zone-wise vacancy tables, age cut-off dates, and CBT-1 attendance fee-refund terms',
          'Exact CBT-1 / CBT-2 question tables, Part B qualifying percentage, and 70:30 Part A + CBAT weighting',
          'A-1 medical & vision exclusions (including refractive-surgery rules) in the official CEN',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which technical qualifications make a candidate eligible for RRB ALP?',
        answerEn:
          'Candidates generally require Matriculation/SSLC plus an NCVT/SCVT ITI (or Act Apprenticeship) in a CEN-listed trade, or a recognized 3-year Diploma / Engineering Degree in Mechanical, Electrical, Electronics, or Automobile streams — verify the exact trade matrix in the live CEN on rrb.indianrailways.gov.in.',
      },
      {
        questionEn: 'How does the RDSO Computer-Based Aptitude Test (CBAT) work in ALP selection?',
        answerEn:
          'Delivered in English and Hindi without negative marking after CBT-2, CBAT administers multiple psychometric test batteries; candidates must clear the minimum T-score in every battery independently to remain in the composite ALP merit calculation.',
      },
      {
        questionEn: 'Why can a high CBT-2 Part A score still fail if Part B is neglected?',
        answerEn:
          'CBT-2 Part B tests DGT-aligned trade knowledge and acts as a mandatory qualifying gate — falling below Part B’s qualifying mark eliminates the candidate even with a top Part A score (confirm exact percentages in the official CEN).',
      },
      {
        questionEn: 'What does Indian Railways’ A-1 medical category require for Assistant Loco Pilots?',
        answerEn:
          'A-1 is Indian Railways’ strictest footplate medical standard, assessing physical fitness alongside unaided distant/near visual acuity, colour vision, binocular vision, field of vision, night vision, and mesopic vision — verify current exclusions in the CEN PDF.',
      },
      {
        questionEn: 'Where are official RRB ALP zone vacancies, fees, and admit cards released?',
        answerEn:
          'Exclusively on rrcb.gov.in, rrb.indianrailways.gov.in, and the 21 regional RRB portals; vacancies, age cut-offs, and fee-refund rules vary by CEN cycle.',
      },
    ],
  },
};
