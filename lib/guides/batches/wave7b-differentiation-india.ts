import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 7B Batch 1 (2026-12-06) — Subject- and statutory-body differentiation
 * for 11 India guides resolving all India same-region full-body Jaccard
 * overlap pairs in the 0.45–0.47 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-06'`).
 */
export const WAVE7B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'bhms-homeopathy-course-guide': {
    descriptionEn:
      'Bachelor of Homoeopathic Medicine and Surgery (BHMS) in India: NCH regulatory oversight, 5.5-year academic and rotatory-internship curriculum, NEET-UG & AACCC seat allotment, and statutory council registration.',
    sections: [
      {
        headingEn: 'Scope of the BHMS Undergraduate Degree in India',
        bodyEn:
          'Bachelor of Homoeopathic Medicine and Surgery (BHMS) is India’s statutory undergraduate degree in homoeopathy within the Ministry of AYUSH higher-education framework. Alongside homoeopathic materia medica, organon of medicine, and repertory, students complete core medical-science subjects including human anatomy, physiology, biochemistry, pathology, microbiology, forensic medicine, and community medicine.\n\nThis guide explains academic structure, regulatory governance, NEET-UG admission, and statutory registration pathways only; it makes no therapeutic claims and always defers clinical standards to official regulatory publications.',
      },
      {
        headingEn: 'Statutory Governance Under the National Commission for Homoeopathy (NCH)',
        bodyEn:
          'Homoeopathic medical education across India is governed by the National Commission for Homoeopathy (NCH, nch.org.in), constituted in 2021 under the Ministry of AYUSH to succeed the erstwhile Central Council of Homoeopathy.\n\nNCH notifies degree regulations, faculty-and-hospital infrastructure norms, annual seat permissions, and institutional recognition registers. Prospective applicants should inspect the current NCH college-recognition list on nch.org.in before locking choices in counselling.',
        bullets: [
          'Statutory regulator: National Commission for Homoeopathy (nch.org.in)',
          'Administrative ministry: Ministry of AYUSH, Government of India',
          'Verify active annual seat permission and hospital recognition on nch.org.in prior to admission',
        ],
      },
      {
        headingEn: 'Five-and-a-Half-Year Academic Phases & Compulsory Rotatory Internship',
        bodyEn:
          'Under NCH undergraduate regulations, BHMS spans five and a half years — combining four and a half years of professional academic instruction with a mandatory one-year compulsory rotatory internship in attached homoeopathic teaching hospitals and community clinics.\n\nEarly professional phases establish foundational biomedical sciences and homoeopathic pharmacy, while senior phases focus on clinical medicine, surgery, obstetrics and gynaecology, homoeopathic repertorisation, and supervised bedside case-taking. Confirm any updated NCH competency-based syllabus circulars directly on nch.org.in.',
      },
      {
        headingEn: 'NEET-UG Qualification, AACCC All-India Counselling & State Quotas',
        bodyEn:
          'Entry to BHMS across India requires qualifying in the National Eligibility cum Entrance Test (NEET-UG, neet.nta.nic.in) administered by the National Testing Agency after Class 12 with Physics, Chemistry, and Biology.\n\nQualified candidates participate in centralised seat allotment: the AYUSH Admissions Central Counselling Committee (AACCC, aaccc.gov.in) conducts counselling for All-India Quota, central-institute, and deemed-university BHMS seats, while designated state AYUSH counselling authorities allocate state-quota seats. Rules change frequently — verify annual PCB qualifying percentiles, age cut-offs, fee schedules, and AACCC round dates on neet.nta.nic.in and aaccc.gov.in before applying.',
      },
      {
        headingEn: 'State/Central Register Enrolment, MD (Hom.) & Public-Health Directions',
        bodyEn:
          'Graduates who pass final university examinations and complete the one-year compulsory rotatory internship apply for statutory practitioner registration with their State Homoeopathic Medical Council or Board (aligned with NCH norms) before entering lawful clinical practice.\n\nRegistered BHMS practitioners work across AYUSH dispensaries, hospital outpatient/inpatient units, research councils, and teaching institutions, or sit national postgraduate entrance tests for Doctor of Medicine in Homoeopathy — MD (Hom.) — or allied Master of Public Health and hospital-administration degrees. No guide can promise clinical placement or earnings; verify registration rules on official council portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is qualifying in NEET-UG compulsory for BHMS admission across India?',
        answerEn:
          'Yes. NEET-UG (neet.nta.nic.in), conducted by the National Testing Agency, is the mandatory single national entrance test for BHMS admission across All-India, deemed, and state-quota colleges.',
      },
      {
        questionEn: 'How are the five and a half years of BHMS divided?',
        answerEn:
          'NCH regulations structure BHMS as four and a half years of academic and clinical coursework followed by a one-year compulsory rotatory internship; verify current phase-wise rules on nch.org.in.',
      },
      {
        questionEn: 'Which statutory commission regulates homoeopathy colleges in India?',
        answerEn:
          'The National Commission for Homoeopathy (NCH, nch.org.in) under the Ministry of AYUSH sets curriculum norms and publishes annual recognition status for homoeopathy colleges.',
      },
      {
        questionEn: 'Which Class 12 subjects are required to sit NEET-UG for BHMS?',
        answerEn:
          'Applicants complete Class 12 (or equivalent) with Physics, Chemistry, and Biology alongside English, meeting the minimum marks and age rules notified in the annual NEET-UG Information Bulletin.',
      },
      {
        questionEn: 'How is BHMS regulated as a professional clinical qualification?',
        answerEn:
          'BHMS is a statutory clinical and biomedical degree governed by the National Commission for Homoeopathy under the Ministry of AYUSH, requiring university examinations, a supervised hospital internship, and state/central register enrolment before practice.',
      },
    ],
  },

  'comedk-uget-exam-guide': {
    descriptionEn:
      'Karnataka private engineering consortium test (COMEDK UGET): Karnataka Professional Colleges Foundation mandate, all-India CBT PCM format, single-window online B.E./B.Tech allotment, and separation from NEET/KCET.',
    sections: [
      {
        headingEn: 'Role of COMEDK UGET in Karnataka Private Engineering Admissions',
        bodyEn:
          'COMEDK Under Graduate Entrance Test (UGET) is an all-India computer-based entrance examination administered by the Consortium of Medical, Engineering and Dental Colleges of Karnataka (comedk.org), established by the Karnataka Professional Colleges Foundation.\n\nWhile the consortium’s historical title mentions medical and dental colleges, MBBS and BDS seats in member institutions are filled exclusively via NEET-UG; COMEDK UGET operates specifically as the merit gateway to undergraduate B.E./B.Tech engineering seats in participating private unaided Karnataka engineering colleges.',
      },
      {
        headingEn: 'All-India Candidature & Class 12 PCM Eligibility',
        bodyEn:
          'Unlike state-domicile quotas, COMEDK UGET engineering seats are open to eligible candidates nationwide who have passed — or are appearing in — Class 12 (2nd PUC or equivalent) with Physics, Chemistry, and Mathematics alongside English and the minimum aggregate marks prescribed by COMEDK.\n\nConfirm supplementary-exam rules, diploma lateral restrictions, and exact qualifying-mark thresholds in the active brochure on comedk.org each cycle.',
        bullets: [
          'Class 12 / 2nd PUC pass or appearing with Physics, Chemistry, Mathematics, and English',
          'All-India candidature open across states for member private engineering seats',
          'MBBS and BDS admissions run via NEET-UG, never through COMEDK UGET',
          'Check current minimum aggregate and category rules on comedk.org',
        ],
      },
      {
        headingEn: 'Computer-Based PCM Paper & Class 11–12 Syllabus Coverage',
        bodyEn:
          'COMEDK UGET runs at designated test centres across India as a single-session Computer-Based Test (CBT) comprising objective multiple-choice items across Physics, Chemistry, and Mathematics anchored in the Class 11 and Class 12 curriculum.\n\nItem counts per subject, total duration, tie-breaking hierarchy, and marking rules (traditionally without negative marking, subject to annual confirmation) are published in the official Information Brochure on comedk.org.',
      },
      {
        headingEn: 'Single-Window Online Consortium Counselling & Seat Decisions',
        bodyEn:
          'Candidates who receive a COMEDK UGET rank card register separately for COMEDK’s centralised online document verification, choice-filling, mock allotment, and multi-round seat-allotment portal.\n\nAllotment at member private engineering colleges follows COMEDK rank order, locked college-branch preferences, and consortium fee-deposit/reporting rules notified for each round.',
      },
      {
        headingEn: 'Official Verification on comedk.org Before Applying',
        bodyEn:
          'Participating member institutions, seat matrices, tuition caps, mock-test links, and counselling round cut-offs are updated every admission year on comedk.org. Rules change frequently — verify every eligibility criterion, fee rule, and deadline directly on comedk.org prior to registration.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does COMEDK UGET cover MBBS or BDS admission in Karnataka?',
        answerEn:
          'No. Medical and dental undergraduate admissions across India run solely through NEET-UG; COMEDK UGET admits students to undergraduate engineering programmes at participating private Karnataka colleges.',
      },
      {
        questionEn: 'Which institutions accept COMEDK UGET ranks?',
        answerEn:
          'Member private unaided engineering colleges affiliated with the Karnataka Professional Colleges Foundation participate in COMEDK UGET allotment; inspect the active college list on comedk.org.',
      },
      {
        questionEn: 'How does COMEDK UGET differ from Karnataka’s KCET?',
        answerEn:
          'KCET is conducted by the Karnataka Examinations Authority (KEA) for state government-quota seats, whereas COMEDK UGET is a private-consortium exam open nationwide for consortium quota seats in member private engineering colleges.',
      },
    ],
  },

  'fci-recruitment-exam-guide': {
    descriptionEn:
      'Food Corporation of India (FCI) direct recruitment on fci.gov.in: Zone-wise Category II Manager and Category III Assistant Grade-III/JE/Steno depots & cadres, Phase-I/Phase-II CBTs, and skill tests.',
    sections: [
      {
        headingEn: 'Food-Grain Supply-Chain Mandate & Zone-Wise FCI Cadres',
        bodyEn:
          'Established to manage national food-grain procurement, buffer-stock warehousing, movement, and public-distribution logistics across India’s North, South, East, West, and North-East zones, the Food Corporation of India (FCI, fci.gov.in) conducts direct public-sector recruitment drives for operational depots, quality-control labs, and regional/zonal offices.\n\nBecause FCI issues separate advertisements by post category — spanning non-executive depot, technical, accounts, junior-engineering, and ministerial staff through to management trainees/managers — candidates must first pinpoint the exact zone, category, and cadre code announced on fci.gov.in.',
      },
      {
        headingEn: 'Category III Non-Executive Streams vs Category II Manager Cadres',
        bodyEn:
          'FCI organises direct recruitment around statutory staff categories. Category III advertisements group non-management cadres such as Assistant Grade-III (General, Accounts, Technical, and Depot), Junior Engineer (Civil Engineering and Electrical/Mechanical Engineering), Stenographer Grade-II, and Hindi/Typist roles. Category II advertisements fill Manager/Management Trainee posts across General, Depot, Movement, Accounts, Technical, Civil Engineering, and Electrical/Mechanical Engineering.\n\nEach cadre carries distinct academic prerequisites — for instance, B.Com. for AG-III (Accounts), agriculture/botany/zoology/biotechnology/biochemistry/food-science credentials for Technical streams, or relevant engineering degrees/diplomas for JE — so verify stream-wise rules in the live fci.gov.in advertisement.',
        bullets: [
          'Category III: Assistant Grade-III (General, Depot, Accounts, Technical), Junior Engineer, Typist & Stenographer',
          'Category II: Manager / Management Trainee across Depot, Movement, General, Accounts, Technical & Engineering',
          'Stream-specific degrees (Commerce, Agriculture/Food Science, Civil/Electrical/Mechanical Engineering) apply per cadre',
          'Candidates normally apply within one notified FCI Zone and one post code per cycle rules',
        ],
      },
      {
        headingEn: 'Cadre-Specific Academic Credentials, Age Caps & Zone Selection',
        bodyEn:
          'Minimum educational qualifications, computer-proficiency requirements, post-wise upper age limits (which differ between Junior Engineer, AG-III, and Manager cadres), statutory reservation relaxations, and benchmark disability suitability tables are fixed as on the crucial cut-off date stated in the FCI notification.\n\nRead the official advertisement on fci.gov.in to confirm nationality criteria, experience rules for specialised Manager streams, and application fee exemptions before submitting an online form.',
        bullets: [
          'Graduate degree for General/Depot AG-III; Commerce or Technical/Engineering credentials for specialist streams',
          'Post-specific upper age caps and statutory relaxations fixed at the notification cut-off date',
          'Computer-proficiency requirement noted across Assistant Grade-III notifications',
          'Online registration and zone selection handled solely via fci.gov.in',
        ],
      },
      {
        headingEn: 'Two-Phase Objective CBTs, Stream Papers, Skill Tests & Interviews',
        bodyEn:
          'FCI selection runs through phased online Computer-Based Tests (Phase I and Phase II). Phase I commonly serves as a sectional-timed objective screening test (English Language, Reasoning Ability, Numerical Aptitude, and General Studies) whose marks qualify candidates for Phase II without counting toward final Category III merit.\n\nPhase II determines merit through either a single general paper (for General/Depot posts) or paired general-plus-post-specific technical/commerce/engineering papers (for Accounts, Technical, and JE cadres), with fractional negative marking in objective phases. Typist and Stenographer posts add qualifying speed/shorthand tests, while Category II Manager drives add post-Phase-II interviews and training evaluation prior to Document Verification.',
        bullets: [
          'Phase I CBT: sectional-timed objective screening test',
          'Phase II CBT: single paper (General/Depot) or dual general + stream-specific paper (Accounts, Technical, JE)',
          'Fractional negative marking applied in objective CBT papers per notice',
          'Qualifying typing/shorthand skill tests for ministerial posts; interview + training for Category II Managers',
        ],
      },
      {
        headingEn: 'Structuring Revision Around Phase-I Speed & Phase-II Domain Depth',
        bodyEn:
          'Because Phase I enforces tight per-section timers, drill rapid accuracy in arithmetic, puzzles, grammar, and static general studies (history, geography, economy, and general science up to middle/secondary level as notified).\n\nIf you apply for Accounts, Technical, or Junior Engineer cadres, allocate dedicated study blocks early to the Phase-II domain syllabus (financial accounting/taxation/auditing, agriculture/entomology/food-preservation chemistry, or core civil/electrical/mechanical engineering) rather than waiting for Phase-I results. No coaching provider can guarantee FCI empanelment.',
      },
      {
        headingEn: 'Checking Official FCI Advertisements & Recruitment Fraud Warnings',
        bodyEn:
          'FCI recruits episodically against sanctioned zonal vacancies rather than on a fixed annual calendar, and routinely publishes cautions warning applicants against fake appointment letters or unofficial websites.\n\nRules change frequently — verify active zone-wise advertisements, paper-combination codes, negative-marking fractions, skill-test speeds, and closing dates exclusively on fci.gov.in before acting.',
        bullets: [
          'Zone-wise vacancy tables and post-code paper mappings',
          'Exact Phase-I qualifying vs Phase-II merit aggregation rules',
          'Skill-test WPM thresholds and Category II interview weightages',
          'Official recruitment portal and corrigenda on fci.gov.in only',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which operational and managerial posts are filled through FCI recruitment?',
        answerEn:
          'FCI recruits Category III non-executive staff (Assistant Grade-III across General, Depot, Accounts, and Technical streams, Junior Engineers, Typists, and Stenographers) and Category II Managers across depot, movement, accounts, technical, and engineering functions.',
      },
      {
        questionEn: 'How do Category II and Category III FCI recruitments differ?',
        answerEn:
          'Category III covers non-management depot, clerical, accounting, and junior-engineering posts selected via CBT phases (plus skill tests where applicable), whereas Category II covers managerial officer cadres that additionally include an interview and management-trainee period.',
      },
      {
        questionEn: 'Do all Assistant Grade-III streams sit the same Phase-II paper?',
        answerEn:
          'No. General and Depot candidates typically sit a common general paper in Phase II, while Accounts, Technical, and Junior Engineer candidates sit an additional post-specific domain paper as specified in the fci.gov.in advertisement.',
      },
      {
        questionEn: 'Is negative marking applied in FCI Phase-I and Phase-II online exams?',
        answerEn:
          'FCI objective CBT notifications specify fractional negative marking for incorrect responses; check the exact deduction rule and whether Phase-I marks are screening-only in the current notice on fci.gov.in.',
      },
      {
        questionEn: 'Can a general BA/BSc graduate apply for every FCI Category III stream?',
        answerEn:
          'General and Depot AG-III streams accept a recognized bachelor’s degree in any discipline with computer proficiency, whereas Accounts, Technical, and Junior Engineer streams require specific commerce, agriculture/science, or engineering qualifications.',
      },
      {
        questionEn: 'Where does FCI publish genuine recruitment notices and admit cards?',
        answerEn:
          'Exclusively in the Current Recruitment section of fci.gov.in (and Employment News); ignore third-party portals claiming direct FCI placement.',
      },
    ],
  },

  'how-foreign-nationals-apply-to-indian-colleges': {
    descriptionEn:
      'Step-by-step overseas admission channels into Indian colleges: Foreign National vs NRI vs OCI/PIO seat pools, Study in India (SII), DASA & ICCR portals, AIU equivalence, and Bureau of Immigration Student Visas.',
    sections: [
      {
        headingEn: 'Supernumerary Overseas Channels vs Domestic Entrance Counselling',
        bodyEn:
          'Applicants holding non-Indian citizenship rarely compete inside domestic Indian citizen seat matrices such as general-category JoSAA or state CET portals. Instead, UGC- and AICTE-regulated Indian institutions allocate dedicated supernumerary international seats or overseas quotas administered by an International Relations / Foreign Students Office or a central Government of India portal.\n\nConsequently, application timelines, qualifying-exam waivers or SAT/GMAT/JEE rules, and USD/INR tuition schedules are governed separately from domestic Indian citizen admissions; always check the target institute’s International Admissions webpage first.',
      },
      {
        headingEn: 'Statutory Overseas Categories: Foreign Nationals, OCI/PIO & NRIs',
        bodyEn:
          'Indian admission brochures draw strict legal distinctions between overseas applicant groups under Ministry of Home Affairs, Ministry of External Affairs (mea.gov.in), and institutional notifications — determining whether you qualify for supernumerary foreign-national seats, NRI-quota seats, or domestic entrance parity.',
        bullets: [
          'Foreign Nationals (FN): passport holders of countries other than India',
          'OCI / PIO cardholders: governed by current Ministry of Home Affairs notifications on parity vs overseas seats',
          'Non-Resident Indians (NRIs): Indian passport holders residing/educated abroad under defined tax/schooling rules',
          'Children of Indian Workers in Gulf Countries (CIWG): distinct concessional sub-quota within DASA technical institutes',
        ],
      },
      {
        headingEn: 'Central Government Portals (Study in India, DASA, ICCR) & Direct Deanships',
        bodyEn:
          'Overseas candidates typically enter through one of three official mechanisms: (1) the Ministry of Education’s Study in India portal (studyinindia.gov.in), aggregating undergraduate, postgraduate, and doctoral seats across partner Indian universities; (2) Direct Admission of Students Abroad (DASA) for centrally funded technical institutions such as NITs, IIITs, and SPAs; or (3) Indian Council for Cultural Relations (ICCR) government scholarships routed via Indian missions.\n\nIn addition, IITs, central universities, and autonomous institutes run direct Foreign Student Portals with institute-specific deadlines. Cross-check which channel your target college uses before paying any application fee.',
      },
      {
        headingEn: 'AIU Credential Equivalence, Transcripts & Bureau of Immigration Student Visas',
        bodyEn:
          'Standard overseas dossiers combine apostilled/attested secondary or bachelor’s transcripts, passport bio-pages, English proficiency proof where schooling was non-English, and — for foreign secondary boards or degrees not already mapped — an Equivalence Certificate from the Association of Indian Universities (AIU).\n\nEnrolment in a full-time degree in India requires an Indian Student Visa (S-Visa) issued against a confirmed admission letter, followed by post-arrival registration on the Bureau of Immigration e-FRRO portal (boi.gov.in) within the statutory window. This is general information, not immigration advice — verify current visa and e-FRRO rules on mea.gov.in and boi.gov.in before travel.',
      },
      {
        headingEn: 'Avoiding Unauthorised Intermediaries & Paid Seat Guarantees',
        bodyEn:
          'Legitimate supernumerary foreign-national, Study in India, DASA, and ICCR seats are allotted solely through transparent merit and eligibility checks on official .gov.in, .ac.in, or .edu.in portals.\n\nReject any consultancy demanding cash for a “guaranteed Indian college seat” or bypassing statutory regulators (such as NEET-UG rules where applicable to medical courses). Rules change frequently — verify annual seat caps, SAARC/CIWG fee concessions, and closing dates directly on studyinindia.gov.in and the institution’s official portal.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do foreign passport holders apply through the same counselling portals as Indian citizens?',
        answerEn:
          'Generally no. Foreign nationals apply through supernumerary international offices, Study in India (studyinindia.gov.in), DASA, or ICCR rather than domestic citizen counselling, though specific regulated degrees (such as medicine) enforce statutory exam rules.',
      },
      {
        questionEn: 'How do Foreign National, OCI, and NRI categories differ in Indian college admissions?',
        answerEn:
          'Foreign nationals hold non-Indian passports, NRIs hold Indian passports while residing/studying abroad, and OCI cardholders follow current Government of India notifications that specify when domestic-exam vs supernumerary-overseas rules apply.',
      },
      {
        questionEn: 'Do SAARC or CIWG applicants pay the same international tuition as other overseas students?',
        answerEn:
          'Many Indian universities and DASA technical institutes publish lower SAARC or CIWG tuition tiers compared with general foreign-national USD fees; verify exact annual schedules on the institute’s official fee circular.',
      },
      {
        questionEn: 'What visa and post-arrival registration apply to international degree students in India?',
        answerEn:
          'Admitted foreign students obtain a regular Indian Student Visa prior to travel and complete online e-FRRO registration with the Bureau of Immigration (boi.gov.in) within the stipulated period after arrival. Verify current rules on official Government of India portals.',
      },
    ],
  },

  'indian-air-force-agniveervayu-guide': {
    descriptionEn:
      'Indian Air Force Agniveervayu (Agnipath airmen-level intake) via CASB (agnipathvayu.cdac.in): Science Subjects vs Other Than Science Subjects STAR CBT, PFT-I/II, Adaptability Tests I & II, and Air Force Medicals.',
    sections: [
      {
        headingEn: 'Airmen-Cadre Scope of IAF Agniveervayu Under the Agnipath Scheme',
        bodyEn:
          'Agniveervayu is the Indian Air Force’s four-year Agnipath engagement route into below-officer airmen trades, distinct from commissioned Air Force officer entries (NDA, CDS, and AFCAT).\n\nSelection combines an all-India online computer-based Phase-I examination with Airmen Selection Centre (ASC) Phase-II physical fitness, written/group Adaptability Tests I and II, and Phase-III Aviation/Air Force Medical Boards across two academic groups: Science Subjects and Other Than Science Subjects.',
        bullets: [
          'Four-year Agnipath airmen-level engagement in the Indian Air Force (non-officer rank)',
          'Subject groups: Science Subjects, Other Than Science Subjects, or Both (for eligible PCM candidates)',
          'Three-phase pipeline: Phase-I online STAR CBT → Phase-II ASC PFT & Adaptability Tests I/II → Phase-III Medical',
        ],
      },
      {
        headingEn: 'Central Airmen Selection Board (CASB) & C-DAC Online Portal',
        bodyEn:
          'Recruitment is administered centrally by the Central Airmen Selection Board (CASB) of the Indian Air Force in technical partnership with C-DAC on agnipathvayu.cdac.in.\n\nIntake advertisements (typically two cycles per year), city-intimation slips, Phase-I/Phase-II admit cards, Provisional Select Lists (PSL), and final Enrolment Lists are released solely on agnipathvayu.cdac.in.',
      },
      {
        headingEn: 'Science vs Other-Than-Science 10+2 / Diploma & Marital-Age Rules',
        bodyEn:
          'For Science Subjects, candidates generally need 10+2 / Intermediate with Mathematics, Physics, and English (or a three-year engineering diploma in specified branches, or a two-year vocational course with Physics and Mathematics) meeting the aggregate and English-subject percentage cut-offs in the notice. For Other Than Science Subjects, 10+2 in any stream with English (or an eligible two-year vocational course) meeting the notified aggregate and English marks qualifies; eligible PCM students may opt for Both groups.\n\nStrict unmarried-status conditions, birth-date windows, height/chest/weight anthropometry, and visual-acuity standards apply to both male and female applicants — verify exact figures in the live CASB notification.',
        bullets: [
          'Science Subjects: 10+2 with Maths, Physics & English, or listed 3-year engineering diploma / 2-year physics-maths vocational course',
          'Other Than Science Subjects: 10+2 in any discipline with required aggregate and English minimum marks',
          'Exact date-of-birth window, unmarried criteria, and gender-specific physical norms set in each agnipathvayu.cdac.in notice',
        ],
      },
      {
        headingEn: 'Phase-I Online Test, Phase-II ASC PFT & Adaptability Tests I/II, and Medicals',
        bodyEn:
          'Phase I is a timed online test with fractional negative marking and normalised marks: Science candidates sit English, Physics, and Mathematics (CBSE 10+2 level); Other Than Science candidates sit English plus Reasoning & General Awareness (RAGA); and candidates opting for Both sit a combined English, Physics, Mathematics, and RAGA paper.\n\nShortlisted candidates report to an Airmen Selection Centre for Phase II: document verification, Physical Fitness Test (timed run plus push-ups, sit-ups, and squats — or gender-specific equivalents notified by CASB), Adaptability Test-I (objective situational response test), and Adaptability Test-II (group-adjustment assessment). Clearing Phase II leads to Phase-III medical examination by an Air Force Medical Team before PSL ranking.',
      },
      {
        headingEn: 'Balancing CBSE 10+2 / RAGA Accuracy With ASC Running & Group Readiness',
        bodyEn:
          'Because CASB enforces individual subject pass marks in Phase I (passing English, Physics, Maths, and/or RAGA separately, not just the total), avoid leaving any single section weak and practise against negative marking on C-DAC sample mock interfaces.\n\nTrain simultaneously for the Phase-II timed run and bodyweight exercises, and practise calm, clear English communication for Adaptability Test-II group discussions. Reject any tout claiming influence over CASB medicals or PSL merit.',
      },
      {
        headingEn: 'Mandatory Pre-Application Checks on agnipathvayu.cdac.in',
        bodyEn:
          'Exact birth-date brackets, minimum Class 12 / English percentages, PFT timings for male and female candidates, NCC bonus marks, and engagement terms are notified fresh for every intake.\n\nRules change frequently — verify the active Agniveervayu intake advertisement in full on agnipathvayu.cdac.in before submitting your online registration.',
        bullets: [
          'Verify exact birth-date eligibility window and minimum English/aggregate percentages',
          'Check individual subject pass-mark rules and multi-shift score normalisation',
          'Confirm male/female PFT standards, visual/medical norms, and registration dates on agnipathvayu.cdac.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a 10+2 Physics-Chemistry-Mathematics student apply for both Agniveervayu groups?',
        answerEn:
          'Candidates meeting the Science Subjects criteria (Maths, Physics, and English) can typically opt either for Science Subjects alone or for Both (Science and Other Than Science) in a single combined Phase-I sitting, as detailed in the CASB notification.',
      },
      {
        questionEn: 'How do the Phase-I papers differ between Science and Other Than Science?',
        answerEn:
          'Science Subjects tests CBSE 10+2-level English, Physics, and Mathematics, whereas Other Than Science tests English alongside Reasoning and General Awareness (RAGA), with individual subject pass cut-offs in each.',
      },
      {
        questionEn: 'What happens during Adaptability Test-I and Adaptability Test-II at the Airmen Selection Centre?',
        answerEn:
          'Held in Phase II after the Physical Fitness Test, Adaptability Test-I assesses written situational responses to Air Force deployment conditions and Adaptability Test-II evaluates group interaction and military team adjustment.',
      },
      {
        questionEn: 'Are three-year engineering diploma holders eligible for Agniveervayu?',
        answerEn:
          'Holders of three-year engineering diplomas in branches listed by CASB (meeting the notified aggregate and English marks) are eligible under the Science Subjects group; check the exact branch list on agnipathvayu.cdac.in.',
      },
      {
        questionEn: 'Does Agniveervayu confer commissioned officer rank in the Indian Air Force?',
        answerEn:
          'No. Agniveervayu is a four-year airmen-level Agnipath engagement; commissioned flying and ground-duty officer entries run separately through NDA, CDS, and AFCAT.',
      },
      {
        questionEn: 'Which website is the sole official portal for Agniveervayu registration?',
        answerEn:
          'All Indian Air Force Agniveervayu notifications, mock tests, registrations, and PSL results are hosted exclusively by CASB on agnipathvayu.cdac.in.',
      },
    ],
  },

  'kea-kcet-counselling-process-explained': {
    descriptionEn:
      'Karnataka Examinations Authority (KEA) UGCET seat allotment on cetonline.karnataka.gov.in/kea: Clause-A to Clause-O eligibility verification, rural/Kannada/HK-371J reservations, mock allotment, and Choice 1–4 rounds.',
    sections: [
      {
        headingEn: 'Overseas, OCI/PIO & NRI Supernumerary Routes Outside KEA CET Quota',
        bodyEn:
          'Foreign passport holders and Non-Resident Indian (NRI) quota applicants generally apply to Karnataka engineering and professional colleges through institute-level NRI/Foreign supernumerary quotas (or DASA for participating NITs/IIITs) rather than domestic KEA government-quota seat pools; OCI/PIO eligibility follows current Government of Karnataka and Supreme Court/KEA brochure clauses.\n\nInternational admittees require a valid Indian Student Visa and institutional equivalence clearance — verify exact overseas clause eligibility directly in the active KEA Information Bulletin on cetonline.karnataka.gov.in/kea/ and the target college’s admissions office.',
      },
      {
        headingEn: 'Scope of KEA UGCET Government-Quota Counselling in Karnataka',
        bodyEn:
          'Administered by the Karnataka Examinations Authority (KEA, cetonline.karnataka.gov.in/kea/), UGCET counselling allocates Karnataka’s statutory government-quota seats across government universities, aided colleges, and the government-fee share inside private unaided and deemed institutions.\n\nBeyond B.E./B.Tech engineering, KEA’s unified portal coordinates state-quota allotments across B.Pharm, Pharm-D, B.Sc. (Hons) Agriculture/Farm Sciences, B.V.Sc. & A.H., B.Sc. Nursing, Yoga & Naturopathy, B.Arch (using NATA), and — via separate KEA UGNEET integration — Karnataka state medical, dental, and AYUSH seats.',
        bullets: [
          'Statutory Karnataka Government authority (cetonline.karnataka.gov.in/kea/) for CET-quota seats',
          'Covers government colleges, aided colleges, and government-quota seats in private/deemed colleges',
          'Spans Engineering, Pharmacy, Farm Sciences, Veterinary, Nursing, Architecture (NATA) & UGNEET streams',
          'Applies Karnataka eligibility clauses, vertical categories, and Kalyana-Karnataka (371J) / Rural / Kannada reservations',
        ],
      },
      {
        headingEn: 'KEA Government-Share Seats vs Private COMEDK Consortium Counselling',
        bodyEn:
          'Even within the same Bengaluru or Mysuru private engineering college, two separate portals fill different seat buckets at different statutory fee tiers: KEA uses KCET ranks to allot the state-regulated government-quota share (primarily for Karnataka-clause candidates), whereas COMEDK uses UGET ranks on comedk.org to allot the private-consortium management share open nationwide.\n\nRanks are non-interchangeable between portals — a KCET rank never enters COMEDK rounds, and a UGET rank never unlocks KEA government-fee seats.',
        bullets: [
          'KEA (KCET rank): Karnataka government-quota seats at state-notified fee tiers across multi-stream colleges',
          'COMEDK (UGET rank): private-consortium B.E./B.Tech seats open nationwide on comedk.org',
          'Zero cross-portal rank transfer between KEA and COMEDK',
          'Eligible Karnataka PCM candidates frequently sit both exams to access both seat pools',
        ],
      },
      {
        headingEn: 'Document Verification, Eligibility Clauses & Verification Slip Generation',
        bodyEn:
          'Before option entry unlocks, KEA verifies each candidate’s Academic Eligibility Clause (the statutory study-years, parent-domicile, Horanadu/Gadinadu Kannadiga, or defence/central-employee clauses in the KEA brochure) alongside vertical category certificates (SC, ST, Cat-1, 2A, 2B, 3A, 3B), Supernumerary Quota (SNQ) family-income certificates, Kalyana-Karnataka Article 371(J) certificates, and horizontal Rural or Kannada-medium study countersignatures.\n\nOnline SATS/RD-number fetching and/or designated verification-centre checks culminate in a unique KEA Verification Slip containing your secret key/access credentials; any reservation left unverified at this step cannot be claimed during seat allotment.',
        bullets: [
          'Match and prove your exact KEA Eligibility Clause (e.g. minimum Karnataka study years or Horanadu/Gadinadu rules)',
          'Lock vertical categories, SNQ tuition-waiver income limits, and Article 371(J) Kalyana-Karnataka status',
          'Ensure Rural (Classes 1–10) and Kannada-medium certificates carry mandatory BEO countersignatures',
          'Download the KEA Verification Slip required to log into the Option Entry portal',
        ],
      },
      {
        headingEn: 'Uncapped Priority Option Entry Across Colleges, Branches & Streams',
        bodyEn:
          'Inside KEA’s Option Entry portal, verified candidates rank college-branch-course codes in strict Priority Numbers (1, 2, 3 …) with no artificial cap on how many choices they list — and where eligible for multiple streams (such as Engineering, Farm Sciences, and Pharmacy), options can be prioritised inside KEA’s integrated preference table.\n\nKEA’s allotment algorithm scans your Priority Numbers strictly from #1 downward against your rank and verified reservation pool, so place aspirational government-quota seats at the top followed by realistic mid-tier and backup colleges.',
        bullets: [
          'Rank college-course codes in true 1-to-N order of personal preference',
          'No upper cap on option count — include realistic backup branches to avoid going unallotted',
          'Algorithm evaluates Priority #1 downward using KCET stream rank and verified reservation buckets',
          'Modify, reorder, or delete options freely until the round’s freeze timestamp',
        ],
      },
      {
        headingEn: 'Interpreting KEA’s Trial Mock Allotment & Modifying Your Priority Stack',
        bodyEn:
          'Before Round 1 locks, KEA runs a full simulation over all submitted options and publishes Mock Allotment results plus indicative mock cut-off PDFs.\n\nTreat Mock Allotment as a diagnostic rehearsal: if a lower-priority college appeared too early because you ordered branches poorly — or if you received no mock seat because your list was too narrow — use KEA’s post-mock edit window to reorder priorities and append realistic government-quota colleges before real Round-1 processing.',
        bullets: [
          'Diagnostic simulation based on live candidate option lists ahead of Round 1',
          'Dedicated post-mock window allows adding, deleting, and reordering Priority Numbers',
          'Final Round-1 cut-offs shift as peers edit their lists after seeing mock outcomes',
          'Download KEA’s mock cut-off PDF to benchmark your rank and category',
        ],
      },
      {
        headingEn: 'Post-Allotment Decisions: Exercising Choice 1, Choice 2, Choice 3 or Choice 4',
        bodyEn:
          'Once real Round-1 (and subsequent round) results publish, every allotted candidate must log in and record one mandatory post-allotment response — Choice 1, Choice 2, Choice 3, or Choice 4 — within the deadline:\n\nChoice 1 accepts the allotted seat permanently (pay fee, download Admission Order, report to college, exit further rounds); Choice 2 holds the current seat safely (paying the fee as notified) while floating upward only for higher-numbered priorities above it in the next round; Choice 3 surrenders the allotted seat completely to re-enter the next round for remaining preferences; and Choice 4 forfeits the seat and exits KEA counselling altogether. Because fee-payment rules and forfeiture penalties intensify in Round 2 and Second Extended Round, read KEA’s live round circular before clicking.',
        bullets: [
          'Choice 1: Satisfied — pay KEA fee, download Admission Order, report to college, exit further rounds',
          'Choice 2: Hold & Upgrade — retain current seat as safety net while competing only for higher priorities above it',
          'Choice 3: Surrender & Re-compete — give up allotted seat and contest next round on modified/remaining options',
          'Choice 4: Quit — decline seat and exit KEA UGCET counselling permanently',
        ],
      },
      {
        headingEn: 'Challan/Online Fee Remittance, College Reporting & Official KEA Checks',
        bodyEn:
          'Candidates selecting Choice 1 (or finalised in later rounds) remit the prescribed KEA fee via online payment or bank challan, download their KEA Admission Order, report physically to the allotted college with original documents before the last reporting hour, and log back into the KEA portal to confirm college joining.\n\nRules change frequently — verify annual fee matrices, SNQ waivers, Second Extended Round surrender penalties, and reporting timestamps directly on cetonline.karnataka.gov.in/kea/ before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does KEA UGCET counselling differ from COMEDK counselling?',
        answerEn:
          'KEA (cetonline.karnataka.gov.in/kea/) is the Karnataka Government authority allotting statutory government-quota seats across government, aided, and private colleges using KCET ranks, whereas COMEDK is a private consortium allotting management/consortium B.E. seats nationwide on UGET ranks.',
      },
      {
        questionEn: 'Does KEA counselling cover courses beyond B.E./B.Tech engineering?',
        answerEn:
          'Yes — KEA’s UGCET and UGNEET portals handle state-quota seat allotment across Engineering, Architecture (with NATA), B.Pharm/Pharm-D, Agriculture & Farm Sciences, Veterinary, Nursing, MBBS/BDS, and AYUSH.',
      },
      {
        questionEn: 'Which Karnataka-specific reservations must be locked during KEA verification?',
        answerEn:
          'Alongside SC/ST/OBC categories (Cat-1 to 3B) and SNQ tuition-waiver income claims, KEA verifies Kalyana-Karnataka Article 371(J), Rural study (Classes 1–10), Kannada-medium, Defence, and Horanadu/Gadinadu clauses.',
      },
      {
        questionEn: 'Does KEA cap the number of college-branch options I can enter?',
        answerEn:
          'No fixed upper limit applies in KEA Option Entry, allowing candidates to rank as many genuine college-and-course preferences as needed to secure an allotment.',
      },
      {
        questionEn: 'What happens to my Round-1 seat if I select Choice 2 versus Choice 3?',
        answerEn:
          'Choice 2 retains your Round-1 seat (cancelled automatically only if a higher Priority Number above it is allotted in the next round), whereas Choice 3 surrenders the Round-1 seat immediately with no fallback if no new seat is allotted next round; confirm round-specific fee rules on KEA’s portal.',
      },
      {
        questionEn: 'Can I use my COMEDK UGET rank inside KEA’s Option Entry portal?',
        answerEn:
          'No. KEA engineering option entry runs strictly on KCET ranks (and NATA/NEET for their respective streams); COMEDK UGET ranks apply only on comedk.org.',
      },
    ],
  },

  'keam-exam-guide': {
    descriptionEn:
      'Kerala KEAM admission process via CEE Kerala (cee.kerala.gov.in): normalised CBT engineering & B.Pharm papers, Plus-Two PCM 50:50 engineering rank integration, NATA/NEET linkage, and CAP allotment.',
    sections: [
      {
        headingEn: 'CEE Kerala’s Unified KEAM Gateway & Stream Split',
        bodyEn:
          'Kerala Engineering Architecture Medical (KEAM) is Kerala’s statutory single-window undergraduate professional admission system administered by the Office of the Commissioner for Entrance Examinations (CEE Kerala, cee.kerala.gov.in).\n\nUnder KEAM’s single online application, CEE conducts its own Computer-Based Test (CBT) specifically for Engineering (B.Tech) and Pharmacy (B.Pharm), while integrating NATA scores with qualifying marks for B.Arch and NEET-UG ranks for MBBS, BDS, Ayurveda, Homoeopathy, Siddha, Unani, Agriculture, Forestry, Veterinary, Fisheries, and Co-operation & Banking.',
      },
      {
        headingEn: 'Keralite, Non-Keralite Category I & II Candidature and Plus-Two Subjects',
        bodyEn:
          'CEE classifies applicants into Keralite, Non-Keralite Category I (NK-I), and Non-Keralite Category II (NK-II), which determines eligibility for government engineering colleges, government-controlled self-financing seats, management seats, and communal/fee-concession reservations.\n\nEngineering applicants complete Higher Secondary (Plus Two or equivalent) with Physics and Mathematics plus Chemistry (or listed technical/computer/biotechnology alternatives where Chemistry was not taken), meeting minimum mark rules in the annual KEAM Prospectus on cee.kerala.gov.in.',
        bullets: [
          'Keralite, NK-I, and NK-II nativity tiers govern seat-pool and fee-concession access',
          'KEAM CBT covers B.Tech Engineering (PCM) and B.Pharm; B.Arch requires NATA and Medical/Allied requires NEET-UG',
          'Upload nativity, community, non-creamy-layer, and income certificates within the KEAM application window',
          'Confirm exact Plus-Two subject minimums in the current KEAM Prospectus on cee.kerala.gov.in',
        ],
      },
      {
        headingEn: 'Multi-Session CBT Normalisation & Plus-Two Marks Integration for B.Tech Rank',
        bodyEn:
          'CEE conducts the KEAM Engineering and Pharmacy entrance across multi-day Computer-Based Test sessions covering higher-secondary Physics, Chemistry, and Mathematics (with Pharmacy using the Physics-and-Chemistry score subsets as notified in the prospectus) and applies statistical multi-session normalisation.\n\nA signature feature of Kerala’s Engineering rank list is equal integration (traditionally 50:50 after board-score standardisation) of normalised KEAM CBT scores with final-year Plus-Two Physics, Chemistry, and Mathematics marks, whereas B.Pharm ranks derive from the normalised KEAM test formula defined in the prospectus. Verify the active year’s exact marking scheme and board-standardisation formula on cee.kerala.gov.in.',
      },
      {
        headingEn: 'Centralised Allotment Process (CAP) Trial & Multi-Phase Seat Allotment',
        bodyEn:
          'Qualified candidates register college-and-branch options inside CEE Kerala’s Centralised Allotment Process (CAP) portal covering Government Engineering Colleges, Aided Colleges, Government Cost-Sharing institutes, and private self-financing colleges (including KTU-affiliated and CUSAT/agricultural university seats as notified).\n\nCAP publishes a Trial Allotment followed by phased online allotments, token-fee remittance to CEE, and physical college joining.',
      },
      {
        headingEn: 'Verifying the Annual KEAM Prospectus on cee.kerala.gov.in',
        bodyEn:
          'Because Kerala periodically updates CBT session timing, negative-marking deductions, board-mark standardisation, and NK-I/NK-II private-college eligibility, rely exclusively on the current Government-approved KEAM Prospectus published on cee.kerala.gov.in before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which courses use the KEAM CBT exam versus NATA or NEET-UG?',
        answerEn:
          'The KEAM Computer-Based Test evaluates Engineering (B.Tech) and Pharmacy (B.Pharm) candidates, while B.Arch ranks combine NATA with qualifying marks and Medical/Agriculture/Veterinary/Fisheries seats allot through NEET-UG inside CEE Kerala’s portal.',
      },
      {
        questionEn: 'How are Class 12 board marks used in the KEAM Engineering rank list?',
        answerEn:
          'For B.Tech Engineering, CEE Kerala combines the normalised KEAM CBT score with board-standardised final-year Higher Secondary Physics, Chemistry, and Mathematics marks under the weighting published in the annual KEAM Prospectus on cee.kerala.gov.in.',
      },
      {
        questionEn: 'Can students from outside Kerala apply for KEAM engineering seats?',
        answerEn:
          'Yes — Non-Keralite Category I (NK-I) and Non-Keralite Category II (NK-II) applicants can apply for the specific private self-financing and government-controlled seat categories opened to them in the KEAM Prospectus.',
      },
    ],
  },

  'lic-aao-ado-exam-guide': {
    descriptionEn:
      'Life Insurance Corporation of India (LIC) officer recruitments on licindia.in: Class-I AAO Generalist & Specialist cadres vs sales-supervisory ADO (Open, Agent & Employee channels), Prelims screening, Mains & Interview.',
    sections: [
      {
        headingEn: 'Administrative Class-I AAO vs Field-Supervisory ADO Roles in LIC',
        bodyEn:
          'Life Insurance Corporation of India (LIC, licindia.in) recruits graduate officers through two structurally distinct examinations: Assistant Administrative Officer (AAO), a Class-I administrative and specialist desk/branch officer cadre, and Apprentice Development Officer (ADO), a field-facing sales-development role that recruits, trains, and supervises LIC insurance agents before confirmation as a Probationary Development Officer.\n\nAAO notifications may open Generalist vacancies alongside specialist streams such as IT, Chartered Accountant, Actuarial, Legal, Rajbhasha, or Engineering, whereas ADO notifications divide vacancies by Zonal/Divisional offices across three intake channels: Open Market, LIC Agents Category, and LIC Employee Category.',
      },
      {
        headingEn: 'Zonal & Central Notifications Hosted on licindia.in Careers',
        bodyEn:
          'LIC issues standalone recruitment notifications — centrally for AAO and zone-wise across its eight zonal jurisdictions for ADO — inside the Careers page of licindia.in.\n\nNeither exam follows a fixed calendar date each year; candidates monitor licindia.in Careers for live advertisements, divisional vacancy breakdowns, online registration links, call letters, and service-bond/probation terms.',
        bullets: [
          'Recruiting corporation: Life Insurance Corporation of India (licindia.in → Careers)',
          'AAO: central Class-I administrative & specialist officer recruitment',
          'ADO: zone- and division-wise sales-development apprenticeship leading to Development Officer cadre',
          'Distinct service bonds, probation rules, and job profiles apply to AAO vs ADO',
        ],
      },
      {
        headingEn: 'Discipline Credentials (AAO) vs Open, Agent & Employee Channels (ADO)',
        bodyEn:
          'AAO Generalist applicants generally need a recognized bachelor’s degree in any discipline, whereas AAO Specialist streams stipulate professional credentials (e.g., LL.B. + bar/experience rules for Legal, ICAI membership for CA, Actuarial paper passes, or B.E./B.Tech/MCA for IT).\n\nFor ADO, Open Market candidates hold a bachelor’s degree (with preference/desirable sales experience noted where applicable), while the LIC Agents and LIC Employee quotas require minimum years of active agency/service and business-production norms specified in the zonal notice, alongside pre-recruitment medical clearance.',
        bullets: [
          'AAO Generalist: bachelor’s degree; AAO Specialist: stream-specific CA/Legal/Actuarial/IT credential',
          'ADO Open Market vs LIC Agents vs LIC Employees: separate experience and agency-tenure criteria',
          'Age limits, category relaxations, and urban/rural divisional rules set per notification',
          'Pre-recruitment medical examination mandatory before final appointment',
        ],
      },
      {
        headingEn: 'Screening Prelims, Insurance-Weighted Mains, Descriptive English & Interview',
        bodyEn:
          'Both AAO and ADO start with a sectional-timed online Preliminary Examination (Reasoning Ability, Quantitative/Numerical Ability, and English Language — where English is frequently qualifying in nature and Phase-I marks act purely as a shortlisting filter for the Main exam).\n\nIn the Main Examination, LIC tests Reasoning, General Knowledge/Current Affairs, Data Analysis & Interpretation (or Numerical Ability), Professional Knowledge (for AAO Specialists), and a dedicated Insurance and Financial Market Awareness paper — plus a qualifying online English Descriptive letter/essay test in AAO. Final merit combines Main Examination marks (excluding qualifying English) with the Personal Interview (and pre-recruitment medical fitness). Verify exact minimum qualifying marks per section — a hallmark of LIC exams — in the current licindia.in notice.',
        bullets: [
          'Phase-I Prelims: qualifying shortlisting stage; English marks often qualifying and excluded from Prelims ranking',
          'Phase-II Mains: objective papers featuring dedicated Insurance & Financial Market Awareness + AAO Descriptive English',
          'LIC enforces minimum qualifying marks per individual section as well as overall cut-offs',
          'Final selection merit combines Main exam objective score and Interview marks',
        ],
      },
      {
        headingEn: 'Preparing for LIC’s Sectional Minimums & Insurance Awareness Paper',
        bodyEn:
          'Two tactical features set LIC apart from IBPS/SBI bank PO exams: (1) strict per-section minimum qualifying marks in both Prelims and Mains, meaning a high score in Reasoning cannot rescue a sub-minimum score in Data Analysis or Insurance Awareness; and (2) the high-scoring Insurance and Financial Market Awareness paper covering life/general insurance principles, IRDAI regulations, ULIPs, riders, public-sector insurance history, and Indian financial markets.\n\nPair timed mock drills with dedicated revision of insurance terminology (or your specialist syllabus for AAO IT/Legal/CA). No external academy guarantees selection.',
      },
      {
        headingEn: 'Confirming Live Rules, Guarantee Bonds & Divisional Quotas on licindia.in',
        bodyEn:
          'Negative-marking rules (which have differed historically between LIC cycles and bank exams), sectional pass marks, undertaking/indemnity bond amounts, and divisional postings change across notifications.\n\nRules change frequently — verify active notifications, negative marking, sectional minimum marks, and eligibility directly on licindia.in Careers before applying.',
        bullets: [
          'Check whether an AAO Generalist, AAO Specialist, or zonal ADO notice is open',
          'Confirm negative-marking rules and per-section minimum qualifying marks',
          'Review probation length, indemnity bond terms, and divisional posting rules',
          'Rely solely on official PDFs published at licindia.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the day-to-day job of an LIC AAO differ from an LIC ADO?',
        answerEn:
          'An AAO is a Class-I administrative or specialist officer handling underwriting, claims, IT, finance, or branch administration, whereas an ADO is a field-sales apprentice tasked with recruiting, training, and driving policy sales through a team of LIC agents.',
      },
      {
        questionEn: 'Are Preliminary marks added to final merit in LIC AAO?',
        answerEn:
          'No — Preliminary exam marks screen candidates for the Main examination only, while final merit is calculated from Main objective marks and Interview scores as specified in the licindia.in notice.',
      },
      {
        questionEn: 'Which specialist cadres has LIC recruited under AAO notifications?',
        answerEn:
          'Alongside Generalist cycles, LIC has issued specialist AAO advertisements for IT, Chartered Accountant, Actuarial, Legal, Assistant Engineers, and Rajbhasha; verify which streams are included in the active notice on licindia.in.',
      },
      {
        questionEn: 'What makes the LIC Main exam syllabus different from a standard bank PO Mains?',
        answerEn:
          'LIC Mains features a dedicated Insurance and Financial Market Awareness section alongside strict per-section minimum qualifying marks across every paper.',
      },
      {
        questionEn: 'Where are official LIC AAO and zonal ADO notifications published?',
        answerEn:
          'Exclusively under the Careers link on LIC’s official portal, licindia.in.',
      },
    ],
  },

  'radiology-and-imaging-technology-courses': {
    descriptionEn:
      'B.Sc. Medical Radiology & Imaging Technology (MRIT / RIT) in India: X-ray, CT, MRI & fluoroscopy modalities, AERB radiation-safety training, NCAHP Act 2021 registration, and hospital diagnostic pathways.',
    sections: [
      {
        headingEn: 'Role of Medical Radiology & Imaging Technologists in Clinical Diagnostics',
        bodyEn:
          'Medical Radiology and Imaging Technology (commonly awarded as B.Sc. Medical Radiology & Imaging Technology, B.Sc. RIT, or B.Sc. MIT) trains allied healthcare technologists to position patients, calibrate exposure parameters, and acquire diagnostic images across radiography (digital X-ray), computed tomography (CT), magnetic resonance imaging (MRI), mammography, fluoroscopy, and interventional cath-lab suites.\n\nTechnologists manage image acquisition, contrast-safety protocols, and radiation protection alongside physician radiologists (who hold MBBS + MD/DNB Radiodiagnosis and sign diagnostic interpretations). This guide provides educational orientation only, never clinical advice.',
      },
      {
        headingEn: 'Academic Coursework, Radiation Physics & Mandatory Hospital Internship',
        bodyEn:
          'Undergraduate B.Sc. imaging degrees combine foundational medical sciences with radiation physics, equipment instrumentation, cross-sectional anatomy, and a compulsory clinical hospital posting/internship inside accredited radiology departments before graduation; diploma tracks (DMRIT) also operate under state paramedical boards.\n\nConfirm total credit hours, semester vs annual structure, and compulsory rotatory internship duration on the awarding university’s and NCAHP’s official portals.',
        bullets: [
          'Radiographic anatomy, cross-sectional CT/MRI anatomy, physiology & pathology',
          'Radiation physics, X-ray tube/detector instrumentation, PACS & digital image processing',
          'Modality protocols across conventional radiography, fluoroscopy, CT, MRI & ultrasound assistance',
          'Radiation dosimetry, shielding, TLD badge monitoring & contrast-media patient safety',
          'Supervised hospital radiology postings culminating in a mandatory clinical internship',
        ],
      },
      {
        headingEn: 'Class 12 Science Prerequisites & Medical/University Entrance Channels',
        bodyEn:
          'Entry to B.Sc. Radiology & Imaging Technology requires passing Class 12 (10+2) in the Science stream — typically Physics, Chemistry, and Biology (with Physics, Chemistry, and Mathematics also accepted at select institutions) — plus meeting minimum aggregate marks and minimum entry age (commonly 17 years by 31 December of the admission year).\n\nCentral institutes (such as AIIMS paramedical tests, JIPMER, or PGIMER), state allied-health counselling cells, CUET-participating universities, and deemed medical universities each run their own entrance test or merit counselling; verify exact dates and PCB/PCM rules on each institute’s official site.',
      },
      {
        headingEn: 'Statutory Oversight Under the NCAHP Act, 2021 & Radiation Safety Norms',
        bodyEn:
          'Medical Radiology and Imaging professionals fall under the statutory purview of the National Commission for Allied and Healthcare Professions (NCAHP, ncahp.abdm.gov.in), established under the NCAHP Act, 2021 to standardise competency-based allied-health curricula and maintain Central and State Allied and Healthcare Professionals Registers.\n\nIn clinical radiation facilities, radiation-safety practices and RSO (Radiological Safety Officer) certifications additionally align with Atomic Energy Regulatory Board (AERB) norms. Always verify college approval and practitioner-registration requirements on ncahp.abdm.gov.in and your state council portal.',
      },
      {
        headingEn: 'Hospital Modality Specialisation, M.Sc. Progression & Research Roles',
        bodyEn:
          'Graduates work as Radiography/CT/MRI Technologists in tertiary hospitals, standalone diagnostic chains, trauma centres, and medical-imaging equipment companies (as clinical applications specialists), or complete M.Sc. Medical Imaging Technology and AERB-recognised radiation-safety qualifications to move into chief-technologist, academic-lecturer, or research roles.\n\nStaffing demand and pay depend on modality skill (especially advanced MRI/CT cardiac and neuro protocols), hospital accreditation, and city — verify recruitment criteria directly with employers and official government hospital notices.',
      },
    ],
    faqs: [
      {
        questionEn: 'What Class 12 subjects are needed for B.Sc. Medical Radiology & Imaging Technology?',
        answerEn:
          'Most medical universities and state paramedical cells require Class 12 with Physics, Chemistry, and Biology (with select universities also accepting PCM); confirm exact subject and age criteria in your target institute’s brochure.',
      },
      {
        questionEn: 'How does an Imaging Technologist’s role differ from a Radiologist’s?',
        answerEn:
          'An Imaging Technologist completes B.Sc. RIT/MRIT to operate X-ray, CT, and MRI scanners safely and acquire diagnostic scans, whereas a Radiologist is an MBBS physician with an MD/DNB in Radiodiagnosis who interprets scans and performs image-guided interventions.',
      },
      {
        questionEn: 'Which statutory commission regulates imaging-technology education in India?',
        answerEn:
          'The National Commission for Allied and Healthcare Professions (NCAHP, ncahp.abdm.gov.in), constituted under the NCAHP Act, 2021, oversees curriculum standards and professional registers for medical imaging technologists.',
      },
      {
        questionEn: 'Is a clinical hospital internship part of B.Sc. Radiology & Imaging Technology?',
        answerEn:
          'Yes — competency-based allied-health degree structures mandate supervised hospital rotations across X-ray, CT, and MRI consoles plus a clinical internship prior to degree conferral.',
      },
    ],
  },

  'robotics-and-mechatronics-engineering': {
    descriptionEn:
      'B.Tech Mechatronics and Robotics & Automation in India: kinematics, embedded C/ROS2, actuators & PLC integration, AICTE approval checks, JEE Main/state CET entry, and GATE M.Tech pathways.',
    sections: [
      {
        headingEn: 'Cyber-Physical Integration in Mechatronics vs Dedicated Robotics Degrees',
        bodyEn:
          'Mechatronics Engineering unites rigid-body mechanisms, analog/digital electronics, real-time microcontrollers, and closed-loop feedback control inside unified electromechanical products — from CNC machining centres and ABS braking modules to surgical manipulators. Robotics and Automation narrows that foundation onto articulated serial/parallel manipulators, autonomous mobile robots (AMRs), Simultaneous Localisation and Mapping (SLAM), and machine vision.\n\nAcross AICTE-approved colleges (aicte.gov.in), students encounter standalone B.Tech titles such as Mechatronics Engineering or Robotics and Automation alongside specialisation tracks inside Mechanical or Electronics departments; always inspect the semester-by-semester syllabus before comparing branches.',
      },
      {
        headingEn: 'Core Syllabus Pillars: Kinematics, Actuators, Embedded Control & ROS',
        bodyEn:
          'Unlike single-domain degrees, a four-year B.Tech in Mechatronics or Robotics divides laboratory and lecture credits across solid mechanics, power/sensor electronics, control theory, and real-time software.',
        bullets: [
          'Kinematics & dynamics of machinery, CAD/CAE solid modelling, hydraulics & pneumatics',
          'Power electronics, servo/stepper/BLDC drives, LiDAR/IMU/encoder interfacing & PCB prototyping',
          'Classical/state-space control systems, industrial PLCs, SCADA & fieldbus networks',
          'Embedded C/C++, Python, Robot Operating System (ROS), computer vision & kinematics simulation',
        ],
      },
      {
        headingEn: 'Industrial Automation, Mobility, Warehouse Robotics & GATE Progression',
        bodyEn:
          'Graduates build, integrate, and commission systems across factory-floor robotic welding/assembly cells, EV traction and mechatronic subsystems, warehouse fulfilment robotics, semiconductor handling tools, and defence/aerospace actuation labs.\n\nFor postgraduate M.Tech, MS (Research), or Ph.D. entry in Robotics, Mechatronics, Control, or Manufacturing at IITs/IISc/NITs, students sit GATE (typically choosing Mechanical [ME], Electronics [EC], Electrical [EE], Instrumentation [IN], or Engineering Sciences [XE] according to target-department eligibility). Employment outcomes depend on hands-on hardware-software portfolio projects rather than the degree title alone.',
      },
      {
        headingEn: 'Evaluating Hardware Labs & Interdisciplinary Workload Fit',
        bodyEn:
          'Mechatronics and Robotics suit applicants who enjoy debugging physical hardware — wiring motor drivers, tuning PID loops on oscilloscopes, machining brackets, and writing C++/Python perception nodes — rather than pure software-only or pure thermal/structural tracks.\n\nWhen shortlisting colleges, verify physical lab inventory (industrial robot arms, PLC benches, embedded microcontroller kits, and maker/student-competition teams) and check which GATE or PSU recruitment branches recognise the exact B.Tech nomenclature offered by that university.',
      },
      {
        headingEn: 'B.Tech Admission via JEE Main, JEE Advanced & State/University Exams',
        bodyEn:
          'Undergraduate admission follows standard Class 12 Physics-Chemistry-Mathematics engineering routes: JEE Main (jeemain.nta.nic.in) and JoSAA/CSAB for participating NITs/IIITs/CFTIs, JEE Advanced for IITs offering interdisciplinary/mechanical-robotics programmes, state CET portals (such as MHT CET, KCET, KEAM, or TNEA), and accredited private-university entrance tests.\n\nConfirm AICTE approval on aicte.gov.in and verify branch-specific seat matrices, lateral-entry diploma rules, and fees on each institute’s official website.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do B.Tech Mechatronics and B.Tech Robotics & Automation differ in focus?',
        answerEn:
          'Mechatronics covers broad electromechanical product design (smart machines, automotive actuators, CNCs, and industrial PLCs), whereas Robotics & Automation concentrates deeper upper-year credits on robot kinematics, path planning, ROS, and autonomous perception.',
      },
      {
        questionEn: 'Should I verify B.Tech nomenclature for PSU or GATE eligibility?',
        answerEn:
          'Yes — while interdisciplinary M.Tech robotics programmes at IITs/NITs accept multiple GATE papers (ME, EE, EC, IN, CS, XE), certain public-sector recruitments list specific AICTE branch titles, so check both AICTE approval and past PSU notifications if government engineering posts are your goal.',
      },
      {
        questionEn: 'How much programming is taught inside a Mechatronics or Robotics degree?',
        answerEn:
          'Substantial applied coding is expected — particularly embedded C/C++ for microcontrollers, Python/ROS for robot control and vision, and ladder logic/structured text for industrial PLCs — paired directly with mechanical and circuit labs.',
      },
      {
        questionEn: 'Does choosing a specialised Robotics B.Tech guarantee higher placement than Mechanical or ECE?',
        answerEn:
          'No branch title guarantees placement or pay; recruiters evaluate demonstrable robotics/control projects, coding proficiency, internships, and the specific institute’s laboratory and industry ecosystem.',
      },
    ],
  },

  'ssc-chsl-exam-guide': {
    descriptionEn:
      'Staff Selection Commission Combined Higher Secondary (10+2) Level (SSC CHSL) on ssc.gov.in: LDC/JSA & DEO Group-C central posts, Tier-I screening CBT, single-day multi-section Tier-II + DEST/Typing Test, and merit rules.',
    sections: [
      {
        headingEn: 'Central Ministerial & Data-Entry Scope of SSC CHSL (10+2)',
        bodyEn:
          'Conducted annually by the Staff Selection Commission (SSC, ssc.gov.in), the Combined Higher Secondary (10+2) Level Examination (CHSL) is the Government of India’s nationwide recruitment gateway into Group C non-gazetted clerical and data-entry posts across Union ministries, attached/subordinate offices, and constitutional/statutory bodies.\n\nCore cadres notified under SSC CHSL include Lower Division Clerk (LDC) / Junior Secretariat Assistant (JSA) and Data Entry Operator (DEO / DEO Grade A), distinct from Class-10 SSC MTS/Havaldar posts and graduate-level SSC CGL Group B/C posts.',
      },
      {
        headingEn: '12th-Standard Eligibility, Science-Maths DEO Rule & Age Cut-Offs',
        bodyEn:
          'Candidates must have passed the 12th Standard or equivalent examination from a recognized Board or University by the cut-off date specified in the annual SSC CHSL notice; note that certain departmental Data Entry Operator posts specifically require 12th Standard pass in the Science stream with Mathematics as a subject, as detailed in the official notice.\n\nAge brackets (commonly 18–27 years as on the crucial date, with statutory SC/ST/OBC/PwBD/Ex-Servicemen relaxations) and nationality norms are fixed in each ssc.gov.in notification.',
        bullets: [
          '12th Standard (10+2) pass from a recognized board; Science with Mathematics required for specified DEO cadres',
          'Mandatory qualifying Typing Test (LDC/JSA) or Data Entry Speed Test — DEST (DEO) in Tier II',
          'Age window and category-wise upper-age relaxations governed by the crucial date in the notice',
          'One-Time Registration (OTR) and online application submitted exclusively on ssc.gov.in',
        ],
      },
      {
        headingEn: 'Two-Tier CBT Architecture: Screening Tier I & Session-Based Tier II + Skill Test',
        bodyEn:
          'Under SSC’s revised two-tier scheme, Tier I is an objective Computer-Based Test (English Language, General Intelligence, Quantitative Aptitude, and General Awareness) with negative marking whose normalised score shortlists candidates for Tier II without counting toward final merit.\n\nTier II is conducted in two sessions on the same day: Session I groups sectionally timed Mathematical Abilities & Reasoning, English Language & General Awareness, and a qualifying Computer Knowledge Module; Session II administers the mandatory qualifying Skill Test (DEST for DEO posts) or Typing Test (English or Hindi key-depression standard on computer for LDC/JSA). Final merit is prepared solely from aggregate performance in the main objective sections of Tier II, subject to clearing every section, Computer Knowledge, and DEST/Typing cut-off.',
      },
      {
        headingEn: 'Online Post-cum-Ministry Option Form & Departmental Document Verification',
        bodyEn:
          'Before final result declaration, Tier-II examinees submit an online Option-cum-Preference Form on ssc.gov.in ranking participating ministries, departments, and LDC/JSA/DEO post codes; candidates who skip preference submission are excluded from final allocation.\n\nFollowing SSC’s final merit allocation, Document Verification (DV) is carried out directly by the allotted User Ministry or Department.',
      },
      {
        headingEn: 'Verifying Current Tier-II Sectional Rules & Vacancies on ssc.gov.in',
        bodyEn:
          'SSC periodically updates negative-marking weights between Tier I and Tier II, key-depression speeds for DEST/Typing exemptions, and ministry-wise vacancy tables.\n\nRules change frequently — verify the active SSC CHSL Notice, syllabus, Computer Knowledge / Typing qualifying cut-offs, and closing dates solely on ssc.gov.in before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which central government posts are filled through SSC CHSL?',
        answerEn:
          'SSC CHSL fills 12th-standard Group C posts including Lower Division Clerk (LDC) / Junior Secretariat Assistant (JSA) and Data Entry Operator (DEO / DEO Grade A) across central ministries and departments.',
      },
      {
        questionEn: 'Do Tier-I marks count toward final post allocation in SSC CHSL?',
        answerEn:
          'Under SSC’s revised scheme, Tier I is a qualifying shortlisting CBT, whereas final merit derives from Tier-II main objective sections provided the candidate also clears the Computer Knowledge Module and DEST/Typing Test; confirm current rules in the active ssc.gov.in notice.',
      },
      {
        questionEn: 'Is the Typing Test or Data Entry Speed Test mandatory for every SSC CHSL candidate?',
        answerEn:
          'Yes — Session II of Tier II administers a mandatory qualifying Typing Test (for LDC/JSA) and/or DEST (for DEO), with PwBD exemptions governed strictly by the medical certificate norms in the SSC notice.',
      },
    ],
  },
};
