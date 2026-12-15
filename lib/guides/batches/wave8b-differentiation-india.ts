import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 8B Batch 1 (2026-12-06) — Subject- and statutory-body differentiation
 * for 13 India guides resolving all India same-region full-body Jaccard
 * overlap pairs in the 0.43–0.45 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-06'`).
 */
export const WAVE8B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'bnys-naturopathy-and-yoga-course-guide': {
    descriptionEn:
      'Bachelor of Naturopathy and Yogic Sciences (BNYS) in India: Ministry of AYUSH policy scope, academic and compulsory hospital-internship phases, NEET-UG & AACCC seat allocation, and statutory practice rules.',
    sections: [
      {
        headingEn: 'Scope of the BNYS Undergraduate Qualification',
        bodyEn:
          'Bachelor of Naturopathy and Yogic Sciences (BNYS) is an undergraduate clinical and health-science degree taught across Indian universities within the Government of India’s AYUSH higher-education system. Students study human anatomy, physiology, pathology, and diagnostic fundamentals alongside structured coursework in clinical naturopathy, hydrotherapy, nutrition science, and physiological yoga therapy.\n\nWithin the BNYS syllabus, yoga is delivered exclusively as a secular, physiology- and rehabilitation-oriented clinical subject rather than a religious practice. This guide covers academic structure, NEET-UG admission, and regulatory checks only; it makes no therapeutic or medical claims and defers clinical standards to official publications.',
      },
      {
        headingEn: 'Multi-Year Academic Curriculum & Compulsory Clinical Internship',
        bodyEn:
          'BNYS programmes combine multi-year classroom, laboratory, and teaching-hospital instruction with a mandatory supervised rotatory internship prior to degree conferral. Academic modules move from foundational biomedical sciences — human anatomy, physiology, biochemistry, and microbiology — into naturopathic modalities, clinical yoga rehabilitation, dietetics, and outpatient/inpatient case observation.\n\nThe compulsory internship places final-stage trainees under faculty supervision in attached naturopathy and yoga hospitals. Because exact phase divisions, credit hours, and internship ordinances can be updated by affiliating health universities and Ministry of AYUSH advisories, verify the active syllabus directly on ayush.gov.in and the offering university’s portal.',
        bullets: [
          'Integrates biomedical sciences with clinical naturopathy and secular yoga rehabilitation',
          'Multi-year academic instruction followed by a mandatory supervised hospital internship',
          'Confirm current phase duration and university ordinances on ayush.gov.in and institute portals',
        ],
      },
      {
        headingEn: 'Ministry of AYUSH Policy Framework & Institutional Recognition Checks',
        bodyEn:
          'Policy direction, research councils, and educational standards for naturopathy and yogic sciences sit under the Ministry of AYUSH, Government of India (ayush.gov.in), alongside state health-science universities and state registration boards.\n\nBecause institutional affiliation, hospital bed-strength norms, and state practitioner registers differ across states and evolve over time, applicants should verify both state health-university affiliation and Ministry of AYUSH recognition status on official portals before accepting a BNYS seat.',
      },
      {
        headingEn: 'NEET-UG Entry Criteria, AACCC Counselling & State Quota Channels',
        bodyEn:
          'Entry to BNYS seats across India generally runs through the National Eligibility cum Entrance Test (NEET-UG, neet.nta.nic.in) administered by the National Testing Agency for AYUSH undergraduate admissions. Applicants complete Class 12 (or equivalent) with Physics, Chemistry, and Biology and satisfy the minimum PCB percentage and age norms notified in the annual NEET-UG Information Bulletin.\n\nSeat allotment operates through centralised counselling — All-India Quota and participating central/deemed seats via the AYUSH Admissions Central Counselling Committee (aaccc.gov.in), and state-quota seats through designated state AYUSH counselling authorities, while select autonomous institutions publish separate admission notices. Rules change frequently — verify current cut-offs, institutional requirements, and fee schedules on neet.nta.nic.in, aaccc.gov.in, and the college’s official website before applying.',
      },
      {
        headingEn: 'Post-Graduation Practice Registration, MD Specialisations & Allied Roles',
        bodyEn:
          'After passing final university examinations and finishing the compulsory clinical internship, BNYS graduates pursue practitioner registration under applicable state naturopathy/AYUSH board statutes before undertaking independent clinical work.\n\nCareer directions span AYUSH hospital departments, integrative rehabilitation centres, lifestyle-medicine units, research institutes, and postgraduate study in clinical naturopathy, yoga science, Master of Public Health, or hospital management. This guide provides educational information only — not medical, legal, or career advice — and no programme guarantees registration or employment; confirm state registration statutes on official government sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is qualifying in NEET-UG required for BNYS admission in India?',
        answerEn:
          'BNYS admissions generally use NEET-UG (neet.nta.nic.in), conducted by the National Testing Agency for AYUSH undergraduate courses, alongside AACCC or state AYUSH counselling; check whether a specific university publishes any additional admission rule on its official website.',
      },
      {
        questionEn: 'Does BNYS teach yoga from a religious perspective?',
        answerEn:
          'No. Within BNYS under the Ministry of AYUSH framework, yoga is taught strictly as a secular academic, physiological, and clinical rehabilitation discipline with no religious component.',
      },
      {
        questionEn: 'Which senior-secondary subjects are required to apply for BNYS?',
        answerEn:
          'Applicants typically complete Class 12 with Physics, Chemistry, and Biology and meet the qualifying percentile and age conditions specified in the current NEET-UG Information Bulletin on neet.nta.nic.in.',
      },
      {
        questionEn: 'How is the BNYS degree structured across academic study and internship?',
        answerEn:
          'BNYS comprises a multi-year academic and clinical-training phase followed by a compulsory supervised internship; confirm the exact duration and syllabus regulations on ayush.gov.in and the affiliating university’s official website.',
      },
      {
        questionEn: 'Which government ministry oversees BNYS policy in India?',
        answerEn:
          'Naturopathy and yogic-science education sits within the AYUSH systems overseen by the Ministry of AYUSH, Government of India (ayush.gov.in), alongside affiliating state universities; verify each college’s current recognition status officially before enrolling.',
      },
    ],
  },

  'environmental-engineering-career-guide': {
    descriptionEn:
      'Undergraduate and postgraduate Environmental Engineering in India: municipal water-and-wastewater design, air-quality and hazardous-waste engineering, EIA compliance roles, and JEE/GATE entry routes.',
    sections: [
      {
        headingEn: 'Discipline Scope: Water, Air Quality & Waste-Treatment Systems',
        bodyEn:
          'Environmental engineering applies fluid mechanics, chemical reaction engineering, microbiology, and civil infrastructure design to safeguard municipal water supplies, treat domestic and industrial effluents, abate atmospheric emissions, and engineer solid and hazardous waste facilities.\n\nAcross AICTE-regulated technical institutions and IITs/NITs, the discipline appears either as a standalone four-year B.Tech / B.E. in Environmental Engineering or as an undergraduate track and M.Tech specialisation anchored in Civil or Chemical Engineering departments. Inspect each institute’s official academic ordinance to confirm exact degree nomenclature and laboratory depth.',
      },
      {
        headingEn: 'Core Engineering Coursework & Laboratory Sequence',
        bodyEn:
          'Undergraduate curricula pair foundational engineering mathematics, hydraulics, and environmental chemistry with treatment-plant design studios, air-dispersion modelling, and statutory impact-assessment methods. Typical technical modules include:',
        bullets: [
          'Potable water treatment hydraulics, coagulation-filtration, and municipal distribution networks',
          'Biological and physico-chemical domestic/industrial wastewater treatment and sludge handling',
          'Particulate and gaseous air-pollution control equipment, stack monitoring, and dispersion analysis',
          'Engineered sanitary landfills, hazardous-waste containment, and Environmental Impact Assessment (EIA)',
        ],
      },
      {
        headingEn: 'Municipal Utilities, Industrial ETP/STP Design & Compliance Roles',
        bodyEn:
          'Graduates work on municipal water-supply and sewerage boards, industrial effluent-treatment and zero-liquid-discharge (ETP/CETP) installations, air-quality and emissions-monitoring consultancies, urban solid-waste remediation projects, and ESG or statutory environmental-clearance teams.\n\nMany engineers also sit GATE (including the dedicated Environmental Science and Engineering paper) for M.Tech/MS research or public-sector technical recruitment. Hiring demand fluctuates with municipal capital budgets, industrial pollution-control enforcement, and individual project-design proficiency rather than degree title alone.',
      },
      {
        headingEn: 'Evaluating Academic Fit Before Choosing the Branch',
        bodyEn:
          'Environmental engineering suits students who enjoy combining quantitative civil hydraulics, aqueous chemistry, and microbial process kinetics with field sampling, treatment-plant sizing, and regulatory compliance documentation.\n\nNo engineering branch guarantees placement or pay levels; career progression depends on analytical rigor, design-software and laboratory competence, and the infrastructure or industrial sectors you target. This guide offers academic orientation only, not career or financial advice.',
      },
      {
        headingEn: 'B.Tech & M.Tech Admission Pathways in India',
        bodyEn:
          'Undergraduate seats in standalone Environmental Engineering (or Civil Engineering with environmental electives) admit candidates via JEE Main (jeemain.nta.nic.in), JEE Advanced for IITs, and state or university engineering entrance tests followed by centralised seat counselling.\n\nRules change frequently — verify current AICTE-approved intake matrices (aicte.gov.in), branch titles, Class 12 PCM eligibility, and counselling schedules directly on jeemain.nta.nic.in and each institute’s official admissions website before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'What engineering systems does an environmental engineer design?',
        answerEn:
          'Environmental engineers design and operate municipal water-purification plants, sewage and industrial effluent treatment facilities, air-pollution abatement equipment, engineered waste-disposal systems, and environmental-impact monitoring programmes.',
      },
      {
        questionEn: 'Is Environmental Engineering offered as a standalone B.Tech or inside Civil Engineering?',
        answerEn:
          'Both models operate in India: select IITs, DTU, NITs, and state colleges run a dedicated B.Tech in Environmental Engineering, while many others deliver it through Civil Engineering electives and M.Tech programmes. Check each college’s official curriculum.',
      },
      {
        questionEn: 'Which employers recruit environmental engineering graduates?',
        answerEn:
          'Municipal water and sanitation utilities, industrial effluent-treatment and EPC contractors, environmental-impact consultancies, infrastructure developers, and research institutes recruit in this domain, with openings varying by region and project cycle.',
      },
      {
        questionEn: 'Does choosing Environmental Engineering guarantee public- or private-sector placement?',
        answerEn:
          'No branch guarantees jobs or compensation. Long-term prospects depend on your quantitative treatment-design skills, laboratory and regulatory knowledge, GATE or project credentials, and prevailing infrastructure demand.',
      },
    ],
  },

  'acpc-gujarat-counselling-process-explained': {
    descriptionEn:
      'Gujarat ACPC centralised e-Counselling (gujacpc.admissions.nic.in) for B.E./B.Tech and B.Pharm/Pharm.D: GUJCET and JEE Main merit lists, Cyber Help Centres, mock choice trial, token tuition fee, and reshuffling/mop-up.',
    sections: [
      {
        headingEn: 'Separate Institute-Level NRI & Supernumerary Channels Outside ACPC',
        bodyEn:
          'The centralised Gujarat Admission Committee for Professional Courses (ACPC) portal described on this page governs domestic merit-quota admissions for Gujarat-eligible engineering and pharmacy candidates. Non-Resident Indians (NRIs), foreign nationals, and OCI/PIO applicants generally apply through institute-administered NRI quotas or central supernumerary schemes rather than ACPC’s state merit rounds.\n\nProspective international or NRI candidates should check the target Gujarat university’s dedicated NRI/international cell (and DASA notices where Centrally Funded Technical Institutions are involved) for separate eligibility, equivalency certificates, and fee rules.\n\nAdmitted foreign passport holders must obtain an appropriate Indian Student Visa prior to arrival. Rules change frequently — this is general educational information, not immigration advice; verify visa and quota rules on official Government of India portals and the institute’s website before applying.',
        bullets: [
          'Institute-managed NRI and foreign-national quotas operate separately from state ACPC merit allotment',
          'Confirm NRI sponsorship documents, equivalence certificates, and DASA applicability directly with each Gujarat institute',
          'Verify Indian Student Visa rules on official Government of India websites prior to travel',
        ],
      },
      {
        headingEn: 'Mandate of Gujarat ACPC Across Degree Engineering & Pharmacy',
        bodyEn:
          'Constituted by the Government of Gujarat (acpc.gujarat.gov.in), the Admission Committee for Professional Courses conducts single-window online registration and seat allotment on gujacpc.admissions.nic.in for state-quota and participating All-India seats in Degree Engineering (B.E./B.Tech) and Degree/Diploma Pharmacy (gujacpc.admissions.nic.in/pharmacy/).\n\nSitting GUJCET or JEE Main alone does not allocate a college seat; eligible candidates must register on the NIC-hosted ACPC portal, pass document scrutiny, and submit one prioritised institute-branch preference list covering government, grant-in-aid, autonomous, and unaided colleges across Gujarat.',
      },
      {
        headingEn: 'Stage 1 — NIC Portal Registration, Merit Formula & Cyber Help Centres',
        bodyEn:
          'Applicants open a candidate profile on gujacpc.admissions.nic.in during the notified registration window, enter Class 12 science board and entrance credentials, upload scanned certificates, and pay the non-refundable ACPC registration charge online.\n\nACPC prepares separate merit lists according to Gujarat government admission notifications — combining GUJCET percentiles and Class 12 theory marks for state-quota seats, alongside designated JEE Main merit seats in engineering. Candidates who need assistance with document uploads or category verification can use ACPC’s notified Cyber Help Centres across Gujarat; confirm the active merit weighting, help-centre directory, and registration deadline on gujacpc.admissions.nic.in.',
        bullets: [
          'Register online on gujacpc.admissions.nic.in and pay the notified counselling fee within the deadline',
          'State-quota merit combines GUJCET and Class 12 board marks per Gujarat government rules, with separate JEE Main seat categories',
          'Rely exclusively on official ACPC Cyber Help Centres for document and portal assistance',
        ],
      },
      {
        headingEn: 'Stage 2 — Trial Mock Round Analysis & Locking Real Preferences',
        bodyEn:
          'Ahead of Round 1, ACPC conducts a non-binding trial (mock) allotment round. Candidates enter a draft sequence of Gujarat college-and-branch codes and receive a simulated cutoff readout showing where their provisional merit rank would clear.\n\nBecause mock outcomes carry zero seat rights, candidates revise, reorder, add, or prune institute-branch codes before locking choices for the first actual allotment round. Rank choices strictly in true preference order from top to bottom and verify mock and Round-1 locking timestamps on gujacpc.admissions.nic.in.',
      },
      {
        headingEn: 'Stage 3 — Actual Round Allotment, Token Tuition Payment & Reshuffling Consent',
        bodyEn:
          'ACPC executes computerised seat allotment using merit rank, reservation category, and locked preference order. Candidates log into gujacpc.admissions.nic.in to download their allotment letter and confirm the seat within the stipulated payment window by remitting the prescribed token tuition fee online (or zero-fee confirmation where statutory exemption applies).\n\nDepending on whether you wish to finalise the allotted Gujarat college or enter subsequent reshuffling rounds for higher preferences, you record your formal online consent exactly as specified in that year’s ACPC round instructions. Unconfirmed seats automatically cancel after the round deadline.',
        bullets: [
          'Computerised allotment evaluates merit rank, category reservation, and locked choice sequence',
          'Remit the prescribed token tuition fee and generate the admission slip before the round cutoff',
          'Select final confirmation or reshuffling participation strictly per current ACPC portal instructions',
        ],
      },
      {
        headingEn: 'Stage 4 — Original Credential Scrutiny, Institute Reporting & Offline/Online Mop-Up',
        bodyEn:
          'Confirmed candidates report with original Class 10/12 mark sheets, GUJCET/JEE scorecards, school-leaving certificate, and Gujarat domicile/category/income certificates at the allotted institute or designated verification centre per the round schedule.\n\nUnfilled government and unaided seats remaining after regular reshuffling rounds are notified for an ACPC mop-up round (and regulated institute-level vacant-seat admissions thereafter). Rules change frequently — verify every round date, token fee, participating college matrix, and pharmacy/engineering brochure on gujacpc.admissions.nic.in and acpc.gujarat.gov.in before acting.',
        bullets: [
          'Present original academic, entrance, domicile, and category certificates during scheduled reporting',
          'Track post-reshuffling vacant-seat matrices for the official ACPC mop-up round',
          'Confirm annual engineering and pharmacy rules directly on gujacpc.admissions.nic.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Gujarat courses are allotted through the gujacpc.admissions.nic.in portal?',
        answerEn:
          'Gujarat ACPC administers centralised online registration and counselling for Degree Engineering (B.E./B.Tech) and Pharmacy admissions across government, grant-in-aid, and unaided institutions in Gujarat, publishing dedicated schedules for each stream on gujacpc.admissions.nic.in.',
      },
      {
        questionEn: 'How are GUJCET and JEE Main used in Gujarat ACPC engineering counselling?',
        answerEn:
          'Gujarat state-quota seats follow ACPC’s notified composite merit of GUJCET and qualifying Class 12 marks, while a designated share of seats considers JEE Main rank under Gujarat admission rules; check the current year’s official ACPC brochure for exact seat splits and weightings.',
      },
      {
        questionEn: 'Does an ACPC mock-round allotment reserve a real engineering or pharmacy seat?',
        answerEn:
          'No. The ACPC mock round is purely an indicative simulation based on trial choices so candidates can refine their preference order before locking choices for actual Round-1 allotment.',
      },
      {
        questionEn: 'What role do Gujarat ACPC Cyber Help Centres play?',
        answerEn:
          'ACPC notifies official Cyber Help Centres at colleges across Gujarat to assist applicants free of charge with online registration, choice-filling mechanics, and document verification queries; verify the active centre list on acpc.gujarat.gov.in.',
      },
      {
        questionEn: 'How are unfilled Gujarat seats handled after regular ACPC reshuffling rounds?',
        answerEn:
          'Vacant seats after the main and reshuffling rounds are published on gujacpc.admissions.nic.in for an official mop-up round (followed, where notified, by ACPC-regulated vacant-seat guidelines at institutes).',
      },
      {
        questionEn: 'Do NRI or foreign-national applicants apply through ACPC state merit rounds?',
        answerEn:
          'Generally no. NRI and foreign-national seats at Gujarat colleges are processed through separate institute-managed NRI/supernumerary notifications (or DASA where applicable), alongside official Government of India student-visa rules.',
      },
    ],
  },

  'agnipath-agniveer-scheme-recruitment-guide': {
    descriptionEn:
      'Tri-service Agnipath recruitment architecture in India: separate Army (joinindianarmy.nic.in), Navy (joinindiannavy.gov.in) and IAF CASB (agnipathvayu.cdac.in) Agniveer rallies, CBT, PFT and medical stages.',
    sections: [
      {
        headingEn: 'Structure of the Tri-Service Agnipath Enrolment Framework',
        bodyEn:
          'Agnipath is the Government of India’s unified defence human-resource framework for enrolling personnel below commissioned-officer rank — designated as Agniveers — across the Indian Army, the Indian Navy, and the Indian Air Force.\n\nEnrolment operates on a fixed-tenure service engagement governed by statutory terms, training curricula, pay-and-corpus rules, and post-tenure retention screening notified officially by the three Armed Forces. This guide outlines the recruitment architecture across all three services and defers every mutable age, educational, and service-condition figure to official defence portals.',
        bullets: [
          'Tri-service non-officer enrolment framework covering Army, Navy, and Air Force',
          'Enrolled personnel serve under the statutory Agniveer designation and fixed-engagement terms',
          'Service-specific pay, corpus, and retention rules are governed strictly by official notifications',
        ],
      },
      {
        headingEn: 'Three Separate Recruiting Authorities & Official Portals (No Combined Exam)',
        bodyEn:
          'Despite sharing the Agnipath policy umbrella, the Armed Forces do not conduct a single combined entrance test. Each service administers independent recruitment cycles, trade notifications, and online application portals:\n\nArmy Recruiting Offices publish rally and online Common Entrance Exam notifications on joinindianarmy.nic.in; the Directorate of Manpower Planning and Recruitment runs Indian Navy SSR and MR batches on joinindiannavy.gov.in; and the Central Airmen Selection Board (CASB) conducts Agniveervayu intakes on agnipathvayu.cdac.in.',
      },
      {
        headingEn: 'Core Eligibility Dimensions Across Trades (Verify Per Cycle)',
        bodyEn:
          'Each service notification specifies trade-wise eligibility across citizenship, birth-date window, schooling stream, marital status, and anthropometric/medical standards. Enrolment is open to eligible Indian citizens (and categories expressly listed in official Army/Navy/IAF notifications).\n\nAcademic prerequisites depend on the trade: General Duty, Tradesman, MR, SSR, Technical, and Science/Other-than-Science Air Force streams variously require Class 10, Class 12 (with Physics/Mathematics where technical), or recognized ITI/diploma qualifications. Because birth-date cut-offs and minimum subject marks change per intake batch, verify them directly in the active notification PDF.',
        bullets: [
          'Citizenship and marital-status conditions strictly as stated in each service’s intake rally notice',
          'Trade-specific schooling benchmarks spanning Class 10, Class 12 (PCM or non-science), and ITI/diploma',
          'Height, chest, weight, visual acuity, and medical fitness norms verified at military medical boards',
        ],
      },
      {
        headingEn: 'Comparison of Army, Navy & Air Force Selection Pipelines',
        bodyEn:
          'All three services combine a computer-based written screening test with physical endurance testing, trade/adaptability checks, military medical examination, and original document verification, though stage sequencing differs by force.\n\nIndian Army recruitment begins with the online Agniveer Common Entrance Exam (CEE) before physical rally screening and medicals; Indian Navy Agniveer (SSR/MR) runs shortlisting/CBT followed by PFT and recruitment medicals; and Indian Air Force Agniveervayu runs Phase-I online Science/Non-Science papers followed by Phase-II PFT, Adaptability Tests I & II, and medicals.',
      },
      {
        headingEn: 'Balanced Academic CBT & Physical Conditioning Preparation',
        bodyEn:
          'Effective preparation pairs syllabus-aligned computer-based test practice (Class 10 or Class 12 mathematics, physics, English, reasoning, and general awareness matched to your chosen trade) with progressive outdoor running and callisthenic conditioning built well ahead of rally dates.\n\nNo private coaching centre, defence academy, or intermediary can influence military merit lists or guarantee enrolment. Disregard any paid “assured selection” claim and rely exclusively on sample papers and syllabi hosted on joinindianarmy.nic.in, joinindiannavy.gov.in, and agnipathvayu.cdac.in.',
      },
      {
        headingEn: 'Pre-Application Verification Checklist on Official Defence Portals',
        bodyEn:
          'Intake windows, birth-date ranges, trade vacancies, women’s entry availability per branch, examination fees, and physical-test timings are revised between batches. Rules change frequently — verify every eligibility norm, domicile/rally zone rule, and deadline directly on joinindianarmy.nic.in, joinindiannavy.gov.in, or agnipathvayu.cdac.in before submitting an application.',
        bullets: [
          'Exact date-of-birth window, schooling stream, and aggregate/subject marks for your chosen trade',
          'Service-specific running times, strength drills, and military medical standards',
          'Official online registration window, examination fee, and admit-card instructions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does one single application cover Army, Navy, and Air Force Agniveer recruitment?',
        answerEn:
          'No. There is no combined Agnipath exam; candidates apply separately on joinindianarmy.nic.in (Army), joinindiannavy.gov.in (Navy), or agnipathvayu.cdac.in (Air Force CASB) under each force’s independent notification.',
      },
      {
        questionEn: 'What citizenship and age rules govern Agniveer recruitment?',
        answerEn:
          'Eligibility covers Indian citizens (and categories specified in official defence notifications) who fall within the exact birth-date window and educational/medical norms published for that specific intake batch.',
      },
      {
        questionEn: 'Can women apply under the Agnipath scheme across the three services?',
        answerEn:
          'All three services notify Agniveer intakes open to eligible women candidates across designated branches and trades; inspect the active Army, Navy, or Air Force notification on the official portal to confirm branch-wise eligibility.',
      },
      {
        questionEn: 'How do the Army, Navy, and Air Force Agniveer stages differ?',
        answerEn:
          'Army soldier recruitment pairs the online Agniveer CEE with zone rallies and medicals; Navy recruits via SSR and MR intakes with CBT, PFT, and medicals; and Air Force Agniveervayu runs Phase-I CBT, Phase-II PFT plus Adaptability Tests, and medical boards.',
      },
      {
        questionEn: 'Which websites are the only legitimate portals for Agniveer registration?',
        answerEn:
          'Register solely on joinindianarmy.nic.in for the Indian Army, joinindiannavy.gov.in for the Indian Navy, and agnipathvayu.cdac.in for Indian Air Force Agniveervayu; never submit fees or documents on unofficial portals.',
      },
      {
        questionEn: 'Can a private defence coaching academy guarantee Agniveer selection?',
        answerEn:
          'No. Armed Forces selection depends strictly on candidate performance across CBT, physical fitness, adaptability, medical boards, and final merit lists; any guarantee of selection is fraudulent.',
      },
    ],
  },

  'ceed-exam-guide': {
    descriptionEn:
      'IIT Bombay Common Entrance Examination for Design (CEED, ceed.iitb.ac.in) for M.Des and design PhD entry: Part A CBT screening, Part B studio/sketching answer-book evaluation, eligibility, and institute interviews.',
    sections: [
      {
        headingEn: 'Purpose of CEED in Postgraduate Design Admissions',
        bodyEn:
          'The Common Entrance Examination for Design (CEED) is an annual national design-aptitude assessment administered by Indian Institute of Technology Bombay (ceed.iitb.ac.in) on behalf of the Ministry of Education. Qualifying in CEED serves as the gateway credential for Master of Design (M.Des) — and select PhD in Design — admissions across participating IITs, IISc, and result-sharing schools.\n\nRather than testing rote subject memory from a single undergraduate branch, CEED evaluates visual perception, spatial reasoning, form sensitivity, creative problem-solving, freehand sketching, and design communication. Check ceed.iitb.ac.in each autumn for the official Information Brochure.',
      },
      {
        headingEn: 'Two-Part Assessment Format: Part A CBT Screening & Part B Studio Paper',
        bodyEn:
          'CEED runs in a single sitting divided into two sequential components. Part A is a computer-based objective test featuring Numerical Answer Type (NAT), Multiple Select Question (MSQ), and Multiple Choice Question (MCQ) items covering visualization, environmental/social design awareness, analytical reasoning, and observation.\n\nPart B consists of subjective design-problem, sketching, form-generation, and communication exercises completed manually in a physical answer booklet provided at the test centre. Part A functions as a qualifying cutoff gate — Part B booklets are evaluated only for candidates who clear the Part A category threshold, and the final CEED score formula is notified annually in the IIT Bombay brochure.',
        bullets: [
          'Part A (Computer-Based): NAT, MSQ, and MCQ items on visual-spatial reasoning, observation, and design awareness',
          'Part B (Answer Booklet): freehand drawing, product/interaction ideation, and visual-communication problems',
          'Part B scripts are graded only for candidates meeting IIT Bombay’s Part A shortlisting cut-off',
        ],
      },
      {
        headingEn: 'Qualifying Degree Eligibility & Score Validity Rules',
        bodyEn:
          'Because CEED targets postgraduate design study, candidates must have completed — or be appearing in the final year of — a recognised degree, diploma, or postgraduate degree programme of the minimum post-10+2 duration stipulated by IIT Bombay in the Information Brochure.\n\nCEED generally imposes no upper age cap or attempt ceiling, and Indian as well as foreign nationals may sit the examination subject to individual admitting-institute eligibility rules. A qualified CEED scorecard remains valid for a fixed period from result declaration; confirm exact degree-duration rules and scorecard validity on ceed.iitb.ac.in.',
        bullets: [
          'Open to graduates and final-year students holding a qualifying post-10+2 degree/diploma per brochure norms',
          'No restriction on undergraduate discipline for sitting CEED (individual M.Des streams set specific prerequisites)',
          'Verify official CEED scorecard validity duration on ceed.iitb.ac.in before applying to departments',
        ],
      },
      {
        headingEn: 'Participating IITs, IISc & Result-Sharing Design Schools',
        bodyEn:
          'Participating institutions — including IDC School of Design at IIT Bombay, IISc Bengaluru, and design departments across IIT Delhi, IIT Guwahati, IIT Hyderabad, IIT Kanpur, IIT Roorkee, IIT Jodhpur, and IIITDM Jabalpur, alongside notified result-sharing universities — use CEED scores to shortlist M.Des and PhD applicants.\n\nBecause participating and result-sharing institutions — as well as discipline-specific degree prerequisites for Industrial, Communication, Interaction, Mobility, or Animation Design — change across academic years, consult the authoritative list on ceed.iitb.ac.in.',
        bullets: [
          'Used for M.Des and PhD shortlisting at participating IIT design schools and IISc',
          'Accepted by notified result-sharing universities for independent postgraduate design admissions',
          'Check ceed.iitb.ac.in and departmental brochures for stream-wise B.Tech/B.Des/B.Arch/BFA prerequisites',
        ],
      },
      {
        headingEn: 'Separate Institute Applications, Portfolio Reviews & Studio Tests',
        bodyEn:
          'Earning a CEED rank does not trigger centralised seat allotment. Qualified candidates must submit separate online applications directly to each target IIT or design institute within its departmental deadline.\n\nAdmitting departments typically invite shortlisted CEED qualifiers for on-campus or online studio design tasks, portfolio reviews, and faculty interviews before publishing final M.Des offers. Rules change frequently — no CEED score guarantees admission; verify departmental weightings, portfolio rules, fees, and dates on ceed.iitb.ac.in and each institute’s admission portal.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does CEED differ from UCEED?',
        answerEn:
          'Although IIT Bombay conducts both examinations, UCEED is the undergraduate entrance test for Bachelor of Design (B.Des) after Class 12, whereas CEED is the postgraduate entrance test for Master of Design (M.Des) and select PhD programmes after a qualifying degree.',
      },
      {
        questionEn: 'Can engineering, architecture, or arts graduates sit CEED?',
        answerEn:
          'Yes. CEED is open to candidates from any discipline who meet the minimum post-10+2 degree or diploma duration stated in the IIT Bombay CEED brochure, though individual M.Des specialisations at IITs/IISc specify their own eligible degree streams.',
      },
      {
        questionEn: 'Is there centralised seat counselling after CEED results are declared?',
        answerEn:
          'No. Unlike UCEED’s joint B.Des seat allocation, CEED qualifiers apply individually to each IIT or result-sharing institute and complete that department’s studio test, portfolio review, and interview process.',
      },
      {
        questionEn: 'How long can I use a qualified CEED scorecard?',
        answerEn:
          'IIT Bombay specifies the exact validity window of a CEED scorecard (measured from the result declaration date) in the annual CEED Information Brochure on ceed.iitb.ac.in; verify the current rule there.',
      },
      {
        questionEn: 'Where are official CEED past question papers and syllabus updates published?',
        answerEn:
          'Official past Part A and Part B question papers, draft/final answer keys, fee schedules, and the current Information Brochure are published exclusively on ceed.iitb.ac.in.',
      },
    ],
  },

  'cmat-exam-guide': {
    descriptionEn:
      'NTA Common Management Admission Test (CMAT, cmat.nta.nic.in) for AICTE-approved MBA/PGDM seats: five-domain CBT syllabus including Innovation & Entrepreneurship, graduate eligibility, and institute GD/PI selection.',
    sections: [
      {
        headingEn: 'Role of NTA CMAT in Indian MBA & PGDM Admissions',
        bodyEn:
          'The Common Management Admission Test (CMAT) is a national computer-based management entrance examination administered by the National Testing Agency (cmat.nta.nic.in). Scores are accepted across AICTE-approved PGDM institutions (aicte.gov.in), state-university MBA departments, and participating private business schools across India.\n\nUnlike single-university management tests tied to one consortium, CMAT serves as a broad national score accepted both in state centralised MBA counselling (such as Maharashtra, Gujarat, and other states where notified) and in direct PGDM institutional admissions.',
      },
      {
        headingEn: 'Five-Domain Computer-Based Paper Including Innovation & Entrepreneurship',
        bodyEn:
          'CMAT is delivered at NTA test centres as a single-session Computer-Based Test (CBT). A distinctive feature of CMAT’s syllabus is its five-domain structure: Quantitative Techniques & Data Interpretation, Logical Reasoning, Language Comprehension, General Awareness, and a dedicated mandatory section on Innovation & Entrepreneurship.\n\nTotal item counts, sectional distribution, test duration, positive marks per correct response, and negative-marking deductions are published annually in the NTA CMAT Information Bulletin on cmat.nta.nic.in — verify the current cycle’s exact marking grid there before practising.',
        bullets: [
          'Administered nationwide by the National Testing Agency (cmat.nta.nic.in) in CBT mode',
          'Five tested domains: Quant & DI, Logical Reasoning, Language Comprehension, General Awareness, and Innovation & Entrepreneurship',
          'Confirm exact item counts, duration, and negative-marking rules in the current NTA Information Bulletin',
        ],
      },
      {
        headingEn: 'Bachelor’s Degree Eligibility & Final-Year Candidature',
        bodyEn:
          'CMAT is open to Indian citizens holding a bachelor’s degree in any academic discipline from a UGC-recognised university, alongside final-year undergraduate students whose final results will be declared ahead of the admitting institute’s enrolment deadline.\n\nCMAT imposes no upper age restriction at the exam level, while participating AICTE-approved colleges and state MBA admission cells enforce their own minimum graduation-percentage and category-relaxation thresholds. Confirm current eligibility wording in the NTA bulletin on cmat.nta.nic.in.',
      },
      {
        headingEn: 'How Business Schools & State Counselling Authorities Use CMAT Percentiles',
        bodyEn:
          'NTA issues a CMAT scorecard reporting sectional and overall NTA scores/percentiles; NTA itself does not conduct MBA seat allotment. Candidates apply separately either to participating PGDM/MBA institutes — which combine CMAT percentiles with Group Discussion (GD), Written Ability Tests (WAT), Personal Interviews (PI), academic consistency, and work experience — or through state CET MBA counselling portals that accept All-India CMAT ranks.\n\nNo CMAT percentile guarantees a management seat; institutional cut-offs shift each admission cycle with applicant volume and seat matrices.',
      },
      {
        headingEn: 'Official Verification on cmat.nta.nic.in & aicte.gov.in',
        bodyEn:
          'Registration windows, exam-city choices, category application fees, answer-key challenge rules, and accepting-institute directories change every cycle. Rules change frequently — verify all official CMAT notifications on cmat.nta.nic.in and verify AICTE programme approval on aicte.gov.in before paying tuition to any business school.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which agency conducts CMAT and which institutions accept it?',
        answerEn:
          'The National Testing Agency conducts CMAT (cmat.nta.nic.in), and AICTE-approved PGDM institutes, university MBA departments, and notified state MBA counselling portals accept CMAT scores.',
      },
      {
        questionEn: 'What makes CMAT’s syllabus distinct from several other MBA entrance exams?',
        answerEn:
          'Alongside Quantitative Techniques & DI, Logical Reasoning, Language Comprehension, and General Awareness, CMAT includes both General Awareness and a dedicated Innovation & Entrepreneurship section; confirm current section rules on cmat.nta.nic.in.',
      },
      {
        questionEn: 'Are final-year bachelor’s students from non-commerce streams eligible for CMAT?',
        answerEn:
          'Yes. Graduates and final-year bachelor’s students from any recognised stream may sit CMAT, provided they satisfy individual business-school graduation-mark and document-submission deadlines.',
      },
      {
        questionEn: 'Where should I check CMAT’s current negative-marking rule and fee?',
        answerEn:
          'Marking schemes, question counts, and category-wise registration fees are defined each year in the official NTA CMAT Information Bulletin published on cmat.nta.nic.in.',
      },
    ],
  },

  'gujcet-exam-guide': {
    descriptionEn:
      'Gujarat Common Entrance Test (GUJCET) conducted by GSEB (gseb.org): pen-and-paper OMR test in Class 12 Physics, Chemistry, Maths/Biology, and composite merit counselling via Gujarat ACPC.',
    sections: [
      {
        headingEn: 'Role of GSEB’s GUJCET in Gujarat Engineering & Pharmacy Entry',
        bodyEn:
          'Gujarat Common Entrance Test (GUJCET) is the statutory state-level entrance test administered by the Gujarat Secondary and Higher Secondary Education Board (GSEB, gseb.org) for admission to undergraduate Degree Engineering (B.E./B.Tech) and Degree/Diploma Pharmacy programmes across Gujarat.\n\nWhile GSEB conducts the examination and publishes GUJCET marks and percentile ranks, centralised seat allotment is carried out separately by the Admission Committee for Professional Courses (ACPC, gujacpc.admissions.nic.in).',
      },
      {
        headingEn: 'Higher Secondary Science Stream & Gujarat Domicile Eligibility',
        bodyEn:
          'Candidates who have passed or are appearing in Class 12 (HSC Science stream or recognized equivalent board) select their subject group according to target degree: Group A (Physics, Chemistry, Mathematics) for engineering, or Group B / AB (including Biology) for relevant pharmacy tracks.\n\nDomicile, schooling-location categories, and minimum qualifying aggregate norms for state-quota seats are governed by Government of Gujarat notifications published via GSEB and ACPC — verify your exact eligibility category prior to filling the GUJCET form.',
        bullets: [
          'Class 12 HSC Science stream pass or appearing status from GSEB, CBSE, CISCE, or recognised board',
          'Physics, Chemistry, and Mathematics (Group A) for B.E./B.Tech; Biology/Maths per ACPC norms for Pharmacy',
          'Centralised post-exam merit list and choice allotment administered on gujacpc.admissions.nic.in',
          'Confirm Gujarat domicile and category rules in the annual GSEB/ACPC notification',
        ],
      },
      {
        headingEn: 'Offline OMR Pen-and-Paper Test & NCERT/GSEB Class 12 Syllabus',
        bodyEn:
          'Unlike computer-based national entrances, GUJCET is conducted across district centres in offline pen-and-paper mode using optical mark recognition (OMR) sheets with multiple-choice questions available in English, Hindi, and Gujarati mediums.\n\nQuestions draw on the prescribed Class 12 Science curriculum in Physics, Chemistry, and Mathematics/Biology. Exact paper splits, per-question marks, negative-marking deductions, and session timings are notified annually by GSEB — confirm the current booklet on gseb.org.',
      },
      {
        headingEn: 'Composite GUJCET + Board Merit Calculation in ACPC Counselling',
        bodyEn:
          'After GSEB releases GUJCET scorecards, candidates register separately on gujacpc.admissions.nic.in. For Gujarat state-quota seats, ACPC computes a composite merit rank blending Class 12 science theory percentiles and GUJCET percentiles in the ratio notified by the state government (alongside designated JEE Main All-India/state seat buckets where applicable).\n\nAllotment proceeds through ACPC’s online mock round and regular reshuffling rounds.',
      },
      {
        headingEn: 'Authoritative Gujarat Portals for Dates, Fees & Answer Keys',
        bodyEn:
          'GUJCET registration portals, fee payment gateways, provisional OMR answer keys, and ACPC counselling schedules update every academic cycle. Rules change frequently — verify every date, syllabus notice, and merit formula directly on gseb.org and gujacpc.admissions.nic.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Gujarat bodies conduct the GUJCET exam vs engineering/pharmacy seat allotment?',
        answerEn:
          'The Gujarat Secondary and Higher Secondary Education Board (GSEB, gseb.org) conducts the GUJCET exam and issues scorecards, while the Admission Committee for Professional Courses (ACPC, gujacpc.admissions.nic.in) runs online merit-list preparation and college seat allotment.',
      },
      {
        questionEn: 'Is GUJCET conducted on computers or on OMR sheets?',
        answerEn:
          'GUJCET is conducted as an offline pen-and-paper multiple-choice examination using OMR answer sheets; always confirm the current year’s official GSEB information booklet for any procedural updates.',
      },
      {
        questionEn: 'How do GUJCET scores interact with Class 12 board marks and JEE Main in Gujarat?',
        answerEn:
          'Gujarat ACPC builds state-quota engineering and pharmacy merit from GUJCET and Class 12 theory percentiles under the state government’s notified weighting, while separate designated engineering seat categories consider JEE Main ranks; verify exact rules on gujacpc.admissions.nic.in.',
      },
    ],
  },

  'ibps-rrb-exam-guide': {
    descriptionEn:
      'IBPS Common Recruitment Process for Regional Rural Banks (CRP RRBs, ibps.in): Office Assistant (Multipurpose) and Officer Scale I, II & III posts, state local-language proficiency, and stage-wise selection.',
    sections: [
      {
        headingEn: 'Mandate of CRP RRBs for India’s Regional Rural Banking Network',
        bodyEn:
          'The IBPS RRB examination — formally the Common Recruitment Process for Regional Rural Banks (CRP RRBs) — is conducted by the Institute of Banking Personnel Selection (ibps.in) to recruit clerical and officer personnel across participating Regional Rural Banks sponsored by public-sector banks and state/central governments.\n\nCRP RRBs covers two distinct cadres: Office Assistant (Multipurpose) at clerical entry, and Group A Officers across Scale I (Assistant Manager), Scale II (General Banking Officer and Specialist Officers), and Scale III (Senior Manager). It runs on its own notification calendar separate from commercial-bank IBPS PO, Clerk, and SO recruitments.',
      },
      {
        headingEn: 'Centralised IBPS Testing Combined With State-Specific RRB Allocation',
        bodyEn:
          'IBPS administers the online registration, computer-based examinations, and interview coordination (with NABARD and sponsor banks for Officer cadres) centrally via ibps.in, while vacancies are notified bank-by-bank and state-by-state.\n\nBecause each candidate applies against a specific state/UT’s participating Regional Rural Bank pool, state-level cut-offs and local-language proficiency play a decisive role in provisional allotment.',
      },
      {
        headingEn: 'Cadre Hierarchy & Mandatory State Local-Language Proficiency',
        bodyEn:
          'Office Assistant (Multipurpose) and Officer Scale I are open to bachelor’s graduates from recognised universities without prior work-experience prerequisites, whereas Officer Scale II (General Banking as well as IT, CA, Law, Treasury, Marketing, and Agricultural Officer streams) and Officer Scale III require specified post-qualification banking/professional experience and stream credentials.\n\nBecause Regional Rural Banks serve rural, agricultural, and semi-urban borrowers directly in state languages, candidates for Office Assistant and Officer Scale I must demonstrate proficiency (reading, writing, and speaking) in the notified local language of their chosen state/UT — verified through school-board subject records or a qualifying language proficiency check as stipulated in the IBPS CRP RRB notification.',
        bullets: [
          'Office Assistant (Multipurpose): state-cadre clerical role open to graduates',
          'Officer Scale I (Assistant Manager): direct graduate-entry rural bank officer',
          'Officer Scale II & Scale III: experienced banking and specialist officer cadres per notification norms',
          'Mandatory local-language proficiency for the applied state/UT per IBPS rules',
          'Citizenship, age bands, and category relaxations strictly governed by ibps.in notifications',
        ],
      },
      {
        headingEn: 'Post-Wise Selection Architecture: Prelims, Mains & Single-Exam Tracks',
        bodyEn:
          'Selection stages vary across cadres: Office Assistant (Multipurpose) uses a two-stage Preliminary CBT plus Main CBT with zero interview — final state allotment rests entirely on Main CBT scores. Officer Scale I uses a three-stage Preliminary CBT (qualifying), Main CBT, and common interview. Officer Scale II and Scale III skip Prelims and use a Single Online Examination followed by an interview.\n\nPreliminary papers test Reasoning and Numerical/Quantitative Aptitude only (no English section in Prelims), whereas Main/Single papers add General/Financial Awareness, Computer Knowledge, an option between English Language or Hindi Language, and professional-knowledge modules for Scale II Specialists, with objective negative marking.',
        bullets: [
          'Office Assistant: Prelims + Mains only (no interview; 100% merit from Mains)',
          'Officer Scale I: Prelims (Reasoning + Quant screening) + Mains + Interview',
          'Officer Scale II & III: Single Online Examination + Interview',
          'Language choice in Mains/Single paper: candidates opt between English Language or Hindi Language',
          'Confirm exact question counts, sectional/composite timers, and negative marking on ibps.in',
        ],
      },
      {
        headingEn: 'Targeted Preparation Strategy for Rural-Bank CBT Speed & Domain Papers',
        bodyEn:
          'Because RRB Preliminary papers test solely Reasoning and Quantitative/Numerical Aptitude under tight composite/sectional clocks, high calculation speed and puzzle accuracy drive shortlisting. For Mains and Single-level papers, candidates layer rural banking, priority-sector lending, NABARD/RBI circulars, computer fundamentals, and either English or Hindi comprehension — plus domain-specific revision for Scale II Specialist Officers.\n\nSelect a state only where you genuinely meet the official local-language rule. No coaching course guarantees provisional allotment; outcomes rest strictly on normalised CBT/interview merit.',
        bullets: [
          'Build rapid accuracy in Reasoning and Quantitative/Numerical Aptitude for Prelims cut-offs',
          'Study banking, financial, and rural-credit awareness plus Computer Knowledge for Mains',
          'Choose deliberately between the English Language and Hindi Language Mains option',
          'Prepare specialist domain syllabi and banking interviews for Scale II and Scale III',
          'Verify state local-language eligibility before locking your applied state on ibps.in',
        ],
      },
      {
        headingEn: 'Pre-Registration Verification on Official ibps.in Notifications',
        bodyEn:
          'State-wise and bank-wise RRB vacancy tables (including sponsor-bank revisions), birth-date cut-offs, experience calculation dates for Scale II/III, local-language lists, and registration fees change every CRP cycle. Rules change frequently — verify every official detail in the current CRP RRBs notification PDF on ibps.in before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which posts are recruited through the IBPS CRP RRB notification?',
        answerEn:
          'IBPS CRP RRBs recruits Office Assistants (Multipurpose) and Group A Officers in Scale I (Assistant Manager), Scale II (General Banking & Specialist Officers), and Scale III (Senior Manager) for participating Regional Rural Banks via ibps.in.',
      },
      {
        questionEn: 'How does IBPS RRB differ structurally from IBPS PO, Clerk, and SO?',
        answerEn:
          'IBPS RRB recruits specifically for state-anchored Regional Rural Banks rather than nationalised commercial banks, omits English from Preliminary papers, offers an English-or-Hindi language choice in Mains, and enforces state local-language proficiency.',
      },
      {
        questionEn: 'Which IBPS RRB cadres include an interview?',
        answerEn:
          'Office Assistant (Multipurpose) has no interview — allotment uses Main exam marks alone — while Officer Scale I (Prelims + Mains + Interview) and Officer Scale II/III (Single Exam + Interview) include a personal interview coordinated by IBPS with nodal RRBs and NABARD.',
      },
      {
        questionEn: 'How is the state local-language requirement checked in IBPS RRB?',
        answerEn:
          'Candidates who studied the notified state local language at Class 8/10/12 level typically satisfy the documentary norm, while others must clear the local-language proficiency test prior to joining, strictly as specified in the active ibps.in notification.',
      },
      {
        questionEn: 'Do Officer Scale I and Scale II have different experience requirements?',
        answerEn:
          'Yes. Officer Scale I and Office Assistant are fresh-graduate entry cadres, whereas Officer Scale II and Scale III require relevant post-qualification experience and stream degrees defined in the official IBPS notification.',
      },
      {
        questionEn: 'Where are state-wise Regional Rural Bank vacancies and exam dates published?',
        answerEn:
          'Participating RRB lists, category/state vacancy matrices, fee schedules, and exam dates are published exclusively in the annual CRP RRBs notification on ibps.in.',
      },
    ],
  },

  'instrumentation-engineering-overview': {
    descriptionEn:
      'Undergraduate and postgraduate Instrumentation Engineering in India: industrial sensors, PLC/DCS/SCADA process automation, feedback control systems, sector applications, and JEE/GATE entry.',
    sections: [
      {
        headingEn: 'Discipline Scope: Industrial Sensing, Metrology & Process Control',
        bodyEn:
          'Instrumentation engineering centres on the physics, electronics, and closed-loop control architectures used to measure and regulate industrial process variables — flow rate, pressure, temperature, liquid level, pH, vibration, and chemical composition — in real-time manufacturing and energy plants.\n\nIndian universities and IITs/NITs offer the curriculum under titles such as Instrumentation Engineering, Electronics and Instrumentation Engineering (EIE), Instrumentation and Control Engineering (ICE), or Electrical and Instrumentation Engineering. Check each college’s AICTE/senate syllabus to see whether its emphasis leans toward process-plant automation or embedded electronic instrumentation.',
      },
      {
        headingEn: 'Core Sensors, Signal-Conditioning & Automation Subjects',
        bodyEn:
          'Curricula bridge analog/digital electronics and electrical machines with transducer physics, industrial networking, and multivariable control theory. Core laboratory and lecture modules typically span:',
        bullets: [
          'Resistive, capacitive, piezoelectric, optical, and ultrasonic sensors and precision metrology',
          'Low-noise analog instrumentation amplifiers, A/D conversion, and digital signal processing',
          'Linear, nonlinear, and PID feedback control systems plus state-space modelling',
          'Programmable Logic Controllers (PLCs), Distributed Control Systems (DCS), SCADA, and industrial fieldbuses',
        ],
      },
      {
        headingEn: 'Process Refineries, Semiconductor Fab, Robotics & GATE IN Pathways',
        bodyEn:
          'Instrumentation and control engineers commission and maintain safety-critical loops across petrochemical refineries, thermal/renewable power stations, pharmaceutical bioreactors, steel/cement plants, water utilities, factory robotics, and aerospace or biomedical test-bench instrumentation.\n\nGraduates also sit the dedicated Instrumentation Engineering (IN) paper in GATE for M.Tech/MS admission in control, robotics, or microelectronics and for public-sector undertaking (PSU) technical recruitment where notified. Outcomes depend on hands-on calibration, PLC/DCS coding, and control-design competence rather than branch title alone.',
      },
      {
        headingEn: 'Assessing Aptitude for Measurement & Closed-Loop Automation',
        bodyEn:
          'This discipline fits students who enjoy circuit analysis, differential equations, microcontroller interfacing, and translating physical plant phenomena into reliable sensor-to-actuator control loops.\n\nNo engineering branch guarantees a specific employer, PSU role, or salary package; career trajectories reflect individual engineering skill, internships, and industrial capital cycles. This overview provides educational guidance only.',
      },
      {
        headingEn: 'Undergraduate B.Tech/B.E. Entry Routes & Institute Checks',
        bodyEn:
          'Admission to B.Tech / B.E. programmes in Instrumentation, EIE, or ICE follows India’s standard Class 12 PCM engineering channels — JEE Main (jeemain.nta.nic.in) for NITs/IIITs/GFTIs, JEE Advanced for IITs offering Instrumentation, and state CETs or university entrances followed by centralised counselling.\n\nRules change frequently — verify AICTE approval (aicte.gov.in), exact department nomenclature, GATE eligibility mappings, and admission cut-offs directly on jeemain.nta.nic.in and each institute’s official website before locking choices.',
      },
    ],
    faqs: [
      {
        questionEn: 'What technical systems do instrumentation and control engineers build?',
        answerEn:
          'They specify transducers, design signal-conditioning circuits, tune PID/advanced control loops, and program PLC, DCS, and SCADA architectures that automate and safeguard industrial plants and test systems.',
      },
      {
        questionEn: 'How does Electronics & Instrumentation (EIE) differ from general Electronics & Communication (ECE)?',
        answerEn:
          'While both share analog/digital circuit and microprocessor foundations, ECE emphasises RF, wireless telecom, and VLSI communication systems, whereas EIE/Instrumentation specialises in sensor metrology, process control, actuators, and industrial automation.',
      },
      {
        questionEn: 'Which industrial sectors employ instrumentation engineers?',
        answerEn:
          'Refineries and petrochemicals, power generation, pharmaceuticals, food processing, factory automation, aerospace testing, and industrial-control vendors employ instrumentation skills, subject to sector hiring cycles.',
      },
      {
        questionEn: 'Does GATE include a dedicated paper for Instrumentation Engineering?',
        answerEn:
          'Yes — GATE includes an Instrumentation Engineering (IN) paper used for postgraduate M.Tech/MS admissions and notified PSU recruitments; verify eligible paper codes on the official GATE and employer portals each year.',
      },
    ],
  },

  'jac-delhi-counselling-process-explained': {
    descriptionEn:
      'Joint Admission Committee Delhi (JAC Delhi, jacdelhi.admissions.nic.in) B.Tech/B.Arch counselling across DTU, NSUT, IIIT-Delhi, IGDTUW and DSEU: JEE Main merit, Delhi vs Outside-Delhi region rules, upgradation, and spot round.',
    sections: [
      {
        headingEn: 'DASA & Institute-Specific Foreign/NRI Portals Outside JAC Delhi',
        bodyEn:
          'JAC Delhi counselling on jacdelhi.admissions.nic.in allocates domestic JEE Main merit seats across Delhi government-funded technical universities. Foreign nationals, Overseas Citizens of India (OCI/PIO), and Non-Resident Indians (NRIs) generally apply through separate institute-managed international portals (such as DASA or IIIT-Delhi/DTU/NSUT international admission channels) rather than the domestic JAC Delhi choice-filling rounds.\n\nCheck each participating Delhi university’s dedicated international admissions brochure for SAT/JEE eligibility, tuition schedules, and supernumerary seat counts.\n\nForeign passport holders admitted to a Delhi campus must secure an Indian Student Visa before enrolment. Rules change frequently — this is general information, not immigration advice; verify visa and international-quota requirements on official Government of India portals and the university’s website.',
        bullets: [
          'International, OCI/PIO, and NRI admissions run via DASA or individual DTU/NSUT/IIIT-D/IGDTUW international cells',
          'Confirm international eligibility tests, supernumerary quotas, and tuition directly on each Delhi institute’s website',
          'Verify Indian Student Visa requirements on official Government of India sources before travelling',
        ],
      },
      {
        headingEn: 'Single-Window Delhi Technical University Counselling (DTU, NSUT, IIIT-D, IGDTUW, DSEU)',
        bodyEn:
          'Because Delhi’s state technical universities — Delhi Technological University (DTU), Netaji Subhas University of Technology (NSUT), Indraprastha Institute of Information Technology Delhi (IIIT-Delhi), Indira Gandhi Delhi Technical University for Women (IGDTUW), and participating B.Tech programmes of Delhi Skill and Entrepreneurship University (DSEU) — sit outside JoSAA, they jointly administer admission through the Joint Admission Committee, Delhi (jacdelhi.admissions.nic.in).\n\nOne online JAC Delhi registration and one unified branch-preference list cover all participating Delhi campuses on the basis of NTA JEE Main ranks (with IIIT-Delhi bonus-point rules where notified in the brochure).',
      },
      {
        headingEn: 'Step 1 — Online JAC Registration, Delhi Region Tagging & Unified Choice List',
        bodyEn:
          'Within the notified registration window on jacdelhi.admissions.nic.in (jacdelhi.admissions.nic.in/schedule/), candidates authenticate with their JEE Main application number, pay the non-refundable registration-cum-counselling fee, and declare their schooling region — Delhi Region (qualifying Class 12 passed from a school located inside NCT of Delhi) vs Outside-Delhi Region — alongside category/sub-category claims and women-only eligibility for IGDTUW.\n\nCandidates then build and order a single consolidated preference list of university-and-branch combinations across DTU, NSUT (Main, East, and West campuses), IIIT-Delhi, IGDTUW, and DSEU. Verify whether fresh registration reopens between rounds on the current year’s official schedule.',
        bullets: [
          'Authenticate with JEE Main credentials on jacdelhi.admissions.nic.in and pay the counselling registration fee',
          'School location of Class 12 determines Delhi Region vs Outside-Delhi Region seat-pool eligibility',
          'Rank DTU, NSUT, IIIT-D, IGDTUW, and DSEU branches in genuine preference order before the locking deadline',
        ],
      },
      {
        headingEn: 'Step 2 — Multi-Round Seat Allotment, Freeze vs Float Upgradation',
        bodyEn:
          'JAC Delhi runs sequential online allotment rounds followed by an internal branch-upgradation stage and, where vacancies persist, a Spot Round. Allotment evaluates JEE Main CRL rank (or IIIT-Delhi merit per brochure), region quota, reservation category, and locked preference sequence.\n\nCandidates allotted a seat who wish to lock that exact branch submit an online Freeze declaration after fee payment and verification; those who accept their current allotment while remaining eligible for automatic movement to higher-ranked preferences in subsequent rounds retain Float/upgradation status.',
      },
      {
        headingEn: 'Step 3 — Seat-Acceptance Fee Payment & Physical/Online Document Scrutiny',
        bodyEn:
          'Every newly allotted candidate must remit the JAC Delhi seat-acceptance fee online and complete document verification strictly within the round’s published date-and-category slot — typically requiring physical reporting at the allotted Delhi university venue (or online verification if notified for that cycle).\n\nVerification officers inspect original Class 10/12 mark sheets (checking NCT of Delhi school address for Delhi-region claims), JEE Main scorecard, medical fitness certificate, and Delhi-valid OBC-NCL/SC/ST/EWS/Defence/PwD certificates. Failure to pay the acceptance fee or clear verification forfeits the seat and blocks further regular rounds.',
        bullets: [
          'Pay the JAC Delhi seat-acceptance fee online before the round’s scheduled verification deadline',
          'Present original Class 10/12 certificates (proving NCT Delhi school location where claimed), JEE scorecard, and category proofs',
          'Follow exact venue/online reporting slots on jacdelhi.admissions.nic.in/schedule/ to avoid seat cancellation',
        ],
      },
      {
        headingEn: 'Step 4 — Balance Institute Tuition, Commencement & Vacant-Seat Spot Round',
        bodyEn:
          'Once regular rounds and internal upgradation conclude, admitted students pay the balance first-year university fee at their final allotted Delhi institute to confirm matriculation.\n\nAny B.Tech/B.Arch seats remaining unfilled after withdrawal cut-offs are published on jacdelhi.admissions.nic.in for the JAC Delhi Spot Round under dedicated spot-fee and non-refund rules. Rules change frequently — verify participating institutes, withdrawal refund cut-offs, IIIT-Delhi bonus criteria, and spot-round instructions directly on jacdelhi.admissions.nic.in.',
        bullets: [
          'Remit balance annual tuition at DTU, NSUT, IIIT-Delhi, IGDTUW, or DSEU per final admission notice',
          'Monitor official vacant-seat PDFs ahead of the JAC Delhi Spot Round',
          'Verify current withdrawal deadlines, seat-acceptance fees, and participating campuses on jacdelhi.admissions.nic.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why aren’t DTU, NSUT, IIIT-Delhi, and IGDTUW allotted through JoSAA?',
        answerEn:
          'Because they are NCT of Delhi state universities rather than centrally funded NITs/IIITs, they conduct their own combined JEE Main-based counselling through JAC Delhi (jacdelhi.admissions.nic.in), alongside participating DSEU programmes.',
      },
      {
        questionEn: 'Which entrance score governs B.Tech and B.Arch allotment in JAC Delhi?',
        answerEn:
          'B.Tech seats across DTU, NSUT, IGDTUW, DSEU, and IIIT-Delhi use NTA JEE Main Paper 1 ranks (with IIIT-Delhi’s notified bonus system where applicable), while B.Arch seats follow the JEE Main Paper 2 / NATA rules published in the annual JAC Delhi brochure.',
      },
      {
        questionEn: 'How is Delhi Region vs Outside-Delhi Region eligibility defined in JAC Delhi?',
        answerEn:
          'Region status is determined by the physical location of the school/study centre from which you passed Class 12 (inside NCT of Delhi vs outside Delhi), not residential address alone; verify exact NIOS and category rules in the JAC Delhi Information Brochure.',
      },
      {
        questionEn: 'Where do I check the current JAC Delhi seat-acceptance fee and withdrawal refund date?',
        answerEn:
          'Registration fees, seat-acceptance deposits, and the statutory withdrawal deadline for fee refunds are revised each year and published on jacdelhi.admissions.nic.in/schedule/.',
      },
      {
        questionEn: 'How does Freeze differ from Float/upgradation in JAC Delhi?',
        answerEn:
          'Freezing locks your currently allotted institute-and-branch permanently, whereas keeping Float/upgradation retains your verified seat while allowing automatic upward movement to higher preferences in later rounds.',
      },
      {
        questionEn: 'Should foreign nationals, OCIs, or NRIs apply through JAC Delhi regular rounds?',
        answerEn:
          'Generally no — foreign nationals, OCIs, and NRIs apply through DASA or individual DTU, NSUT, IIIT-Delhi, and IGDTUW international admission portals, and verify Indian Student Visa rules on official government websites.',
      },
    ],
  },

  'nabard-grade-a-b-exam-guide': {
    descriptionEn:
      'NABARD Grade A (Assistant Manager — RDBS/Rajbhasha/Specialist) and Grade B (Manager) recruitment on nabard.org: Prelims merit-vs-qualifying split, ESI & ARD syllabus, descriptive Mains, and interview.',
    sections: [
      {
        headingEn: 'Mandate of NABARD & Its Grade A / Grade B Officer Cadres',
        bodyEn:
          'The National Bank for Agriculture and Rural Development (NABARD, nabard.org) is India’s apex statutory development financial institution supervising rural credit, cooperative banks, Regional Rural Banks, watershed/climate finance, and rural infrastructure funds. NABARD recruits officers into Grade A (Assistant Manager — chiefly Rural Development Banking Service, RDBS, alongside Rajbhasha and specialist streams) and Grade B (Manager).\n\nWhat separates NABARD officer exams from commercial-bank PO or capital-market regulatory tests is the centrality of Economic & Social Issues (ESI) and Agriculture & Rural Development (ARD) — testing agronomy, soil/water conservation, rural credit architecture, local rural governance and development schemes, and macro-social indicators.',
      },
      {
        headingEn: 'Direct Recruitment Notifications on nabard.org Careers',
        bodyEn:
          'NABARD administers its own recruitment notifications, online registration links, information handouts, and phase-wise result PDFs directly under the Career Notices section of nabard.org.\n\nUnlike annual university entrance calendars, Grade A and Grade B notifications open strictly according to NABARD’s sanctioned cadre vacancies — Grade A cycles occur more regularly than Grade B Manager notifications, so aspirants monitor nabard.org directly rather than relying on speculative dates.',
        bullets: [
          'Statutory recruiting authority: National Bank for Agriculture and Rural Development (nabard.org)',
          'Authoritative portal: Career Notices section on nabard.org',
          'Officer entry levels: Grade A (Assistant Manager — RDBS & specialist streams) and Grade B (Manager)',
          'Vacancy release is requirement-driven rather than tied to a fixed calendar date',
        ],
      },
      {
        headingEn: 'Stream-Wise Academic Qualifications, Age Bands & Nationality Rules',
        bodyEn:
          'Each NABARD advertisement defines stream-specific academic degrees, minimum aggregate marks, and age cut-offs. Generalist RDBS Grade A posts typically accept bachelor’s graduates from any recognised discipline meeting the notified percentage norm, whereas specialist RDBS verticals (Agriculture Engineering, Fisheries, Forestry, Animal Husbandry, Land Development, Finance/CA, IT, Law) and Grade B Manager posts prescribe stream degrees or postgraduate/experience criteria.\n\nRecruitment is governed by official Indian citizenship/eligibility clauses and statutory category age/percentage relaxations published in the active nabard.org advertisement — verify every threshold there before paying the application fee.',
        bullets: [
          'Generalist RDBS stream open to recognised bachelor’s graduates; specialist verticals require domain degrees',
          'Grade B (Manager) prescribes higher academic and/or experience criteria per notification',
          'Age limits, cut-off reference dates, and category relaxations strictly per nabard.org',
          'Verify stream-wise minimum marks and single-stream application restrictions officially',
        ],
      },
      {
        headingEn: 'Three-Phase Selection: Prelims Merit/Qualifying Split, Descriptive Mains & Interview',
        bodyEn:
          'NABARD officer selection progresses through Phase I (Preliminary online screening), Phase II (Main examination — objective plus keyboard-typed descriptive answers), and Phase III (Psychometric test/Personal Interview).\n\nA hallmark of NABARD’s Preliminary paper is its split between qualifying sections (typically Reasoning, English, Computer Knowledge, Quantitative Aptitude, and Decision Making, which require clearing sectional cut-offs) and merit sections (General Awareness, Economic & Social Issues with rural focus, and Agriculture & Rural Development with rural India focus), whose combined score determines Phase-II shortlisting. Phase II pairs an online descriptive English writing paper with objective-plus-descriptive ESI/ARD (or specialist stream) papers, followed by the final interview.',
        bullets: [
          'Phase I (Preliminary CBT): qualifying aptitude/decision-making sections + merit-ranking GA, ESI, and ARD sections',
          'Phase II (Main Exam): keyboard-typed English descriptive paper + objective and descriptive ESI/ARD or specialist stream paper',
          'Phase III: Personal Interview (plus psychometric profile where notified)',
          'Confirm exact paper counts, marks, negative marking, and Grade A vs Grade B differences in the current nabard.org handout',
        ],
      },
      {
        headingEn: 'Structuring Preparation Around ESI, ARD & Keyboard Descriptive Writing',
        bodyEn:
          'Because Phase-I shortlisting hinges on GA, ESI, and ARD while still requiring minimum sectional scores across the qualifying aptitude blocks, balanced time allocation is essential. Candidates combine foundational agronomy, irrigation, animal husbandry, forestry, and rural-economy study with official Ministry of Agriculture, Economic Survey, RBI/NABARD Annual Report facts, and timed keyboard essay/answer typing practice for Phase II.\n\nNo coaching programme or test series can promise final selection; results depend entirely on competitive Phase-II and Interview merit.',
      },
      {
        headingEn: 'Mandatory Verification Checklist on nabard.org',
        bodyEn:
          'Stream availability, vacancy counts, Phase-I merit-vs-qualifying section designations, Phase-II descriptive word limits, and application fees can be revised in any recruitment cycle. Rules change frequently — verify every eligibility clause, syllabus topic, and schedule directly in the official Career Notice on nabard.org before acting.',
        bullets: [
          'Active notification status for Grade A (RDBS/Rajbhasha/Legal) or Grade B (Manager)',
          'Discipline-wise degree prerequisites, minimum marks, and age-limit reference date',
          'Exact Phase-I qualifying vs merit sections and Phase-II descriptive keyboard pattern',
          'Official online registration link and information handout on nabard.org',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does NABARD Grade A differ from NABARD Grade B?',
        answerEn:
          'Grade A recruits Assistant Managers (across RDBS generalist/specialist verticals and Rajbhasha) with larger and more frequent intakes, whereas Grade B recruits Managers at a senior officer tier with higher qualification/experience norms; check active notifications on nabard.org.',
      },
      {
        questionEn: 'What distinguishes NABARD’s syllabus from RBI Grade B or commercial-bank PO exams?',
        answerEn:
          'NABARD places heavy shortlisting and Phase-II weight on Agriculture & Rural Development (ARD) — covering crop science, soil/water engineering, allied rural sectors, and cooperative credit — alongside rural-focused Economic & Social Issues (ESI).',
      },
      {
        questionEn: 'Do non-agriculture graduates qualify for NABARD Grade A (Generalist) posts?',
        answerEn:
          'Yes — the General stream under RDBS typically accepts bachelor’s degrees in any recognised discipline meeting the notified marks norm, though all generalist candidates are still tested on the ARD and ESI syllabus; verify current rules on nabard.org.',
      },
      {
        questionEn: 'How are Phase-I sections divided between qualifying and merit in NABARD Grade A?',
        answerEn:
          'Recent notifications treat aptitude/decision-making/computer/English sections as sectional-cutoff qualifiers while using General Awareness, ESI, and ARD marks to shortlist candidates for Phase II; always confirm the current cycle’s exact split in the official nabard.org brochure.',
      },
      {
        questionEn: 'Does NABARD publish a fixed annual exam calendar?',
        answerEn:
          'No. NABARD issues Grade A and Grade B advertisements on the Career Notices page of nabard.org whenever board-approved vacancies arise rather than on a guaranteed annual date.',
      },
    ],
  },

  'nutrition-and-dietetics-course-guide': {
    descriptionEn:
      'Studying B.Sc / M.Sc Nutrition & Dietetics in India: clinical and food-science syllabus, Indian Dietetic Association (IDA, idaindia.com) Registered Dietitian (RD) internship and exam route, and hospital/public-health roles.',
    sections: [
      {
        headingEn: 'Academic Scope of Nutrition Science & Clinical Dietetics in India',
        bodyEn:
          'Nutrition and dietetics examines human macronutrient and micronutrient metabolism, medical nutrition therapy, food biochemistry, and community nutrition surveillance across hospitals, maternal-child public-health missions, institutional food service, and regulated food formulation.\n\nIndian universities offer undergraduate entry through B.Sc Nutrition and Dietetics, B.Sc Clinical Nutrition and Dietetics, B.Sc Food Science and Nutrition, or B.Sc Home Science (Food & Nutrition), followed by postgraduate M.Sc / PG Diploma specialisations. This guide provides academic and credential orientation only — never clinical, medical, or dietary treatment advice.',
      },
      {
        headingEn: 'Undergraduate Laboratory, Clinical & Food-Service Coursework',
        bodyEn:
          'Bachelor’s curricula pair human physiology, nutritional biochemistry, and food microbiology labs with therapeutic diet-planning practicals and institutional hospital/catering exposure. Confirm credit structures and clinical-posting hours on the awarding university’s website; core academic modules typically span:',
        bullets: [
          'Human physiology, nutritional biochemistry, and lifecycle macro/micronutrient metabolism',
          'Food composition, preservation chemistry, quality testing, and food-safety microbiology',
          'Therapeutic / clinical nutrition planning and community public-health nutrition assessment',
          'Institutional hospital diet-kitchen operations and food-service management',
          'Supervised laboratory practicals, dietary case studies, and hospital/field attachments',
        ],
      },
      {
        headingEn: 'Registered Dietitian (RD) Credential via the Indian Dietetic Association (IDA)',
        bodyEn:
          'Graduates targeting hospital clinical-dietetics careers frequently pursue the Registered Dietitian (RD) professional credential administered by the Indian Dietetic Association’s Registration Board (idaindia.com/rd-eligibility/ and idaindia.com/registration/rd-exam/).\n\nQualifying to sit the IDA RD examination generally requires prescribed undergraduate and postgraduate/PG-diploma coursework in foods, nutrition, and dietetics, IDA life membership, and completion of an IDA-recognised hospital dietetics internship (or stipulated supervised clinical experience) before clearing the national RD papers. Rules change frequently — verify recognised internship hospitals, coursework prerequisites, and exam windows directly on idaindia.com and check applicable National Commission for Allied and Healthcare Professions (NCAHP) updates.',
      },
      {
        headingEn: 'Class 12 Eligibility & University Admission Channels',
        bodyEn:
          'Entry to B.Sc Nutrition and Dietetics or Clinical Nutrition programmes follows Class 12 completion — predominantly requiring Physics, Chemistry, and Biology (or Home Science / Chemistry combinations at select universities where Home Science tracks are offered).\n\nCentral, state, and deemed universities admit applicants via CUET-UG, state higher-education portals, institutional entrance tests, or Class 12 merit lists. Verify exact subject prerequisites, seat counts, and fee schedules on each university’s official admissions page before applying.',
      },
      {
        headingEn: 'Hospital Dietetics, Public-Health Missions & Food-Sector Pathways',
        bodyEn:
          'Qualified graduates and M.Sc / RD holders work in hospital clinical nutrition and ICU/outpatient dietetics teams, maternal and child community-nutrition programmes, sports-science centres, institutional catering, and regulatory/R&D nutrition labelling in the food industry, or pursue doctoral research.\n\nHospital clinical-dietitian appointments commonly favour an M.Sc in Clinical Nutrition/Dietetics alongside the IDA RD credential. No degree guarantees employment or compensation levels; verify employer and statutory registration requirements directly on official portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Class 12 subjects are needed for B.Sc Nutrition and Dietetics in India?',
        answerEn:
          'Most B.Sc Clinical Nutrition and Dietetics degrees require Class 12 with Physics, Chemistry, and Biology, while certain B.Sc Home Science (Food & Nutrition) programmes accept broader subject combinations; confirm exact prerequisites on the target university’s official site.',
      },
      {
        questionEn: 'Who awards the Registered Dietitian (RD) credential in India and how do you qualify?',
        answerEn:
          'The Indian Dietetic Association (IDA) Registration Board administers the RD exam (idaindia.com/registration/rd-exam/) for candidates who complete prescribed nutrition/dietetics coursework, IDA membership, and a recognised hospital dietetics internship per idaindia.com/rd-eligibility/.',
      },
      {
        questionEn: 'Is the RD exam required before starting an undergraduate B.Sc in Nutrition?',
        answerEn:
          'No. B.Sc Nutrition and Dietetics is the foundational university degree; the IDA Registered Dietitian (RD) credential is a post-degree clinical qualification pursued after eligible higher coursework and supervised hospital internship.',
      },
      {
        questionEn: 'Do undergraduate nutrition degrees include laboratory and hospital dietetics training?',
        answerEn:
          'Yes — university curricula combine nutritional biochemistry and food-microbiology labs with therapeutic diet-planning practicals and supervised hospital/community attachments; check exact clinical hours on each college’s syllabus page.',
      },
    ],
  },

  'rbi-grade-b-exam-guide': {
    descriptionEn:
      'Reserve Bank of India Officers in Grade B recruitment (opportunities.rbi.org.in): General (DR), DEPR and DSIM streams, RBI Services Board three-stage selection, and central-bank syllabus structure.',
    sections: [
      {
        headingEn: 'Central-Bank Officer Recruitment Across General, DEPR & DSIM Cadres',
        bodyEn:
          'The Reserve Bank of India Services Board conducts the RBI Grade B examination (opportunities.rbi.org.in) to recruit direct-entry Managers (Officers in Grade B) into India’s central bank and monetary authority. Notifications cover three distinct cadres: Officers in Grade B (DR) — General, Department of Economic and Policy Research (DEPR), and Department of Statistics and Information Management (DSIM).',
      },
      {
        headingEn: 'Stream-Specific Academic Degrees, Attempt Caps & Age Norms',
        bodyEn:
          'Academic prerequisites separate the generalist and research cadres: Grade B (DR) — General requires a recognised bachelor’s degree (or equivalent technical/professional qualification) meeting the minimum aggregate marks notified by RBI, whereas DEPR requires prescribed master’s/doctoral qualifications in Economics/Econometrics/Finance and DSIM requires prescribed postgraduate qualifications in Statistics/Mathematical Statistics/Econometrics/Data Science.\n\nAge windows, category relaxations, M.Phil/PhD age concessions, and maximum Phase-I attempt caps for unreserved candidates are defined strictly in each cycle’s official RBI Services Board advertisement on opportunities.rbi.org.in.',
        bullets: [
          'Grade B (DR) — General: bachelor’s degree in any discipline meeting RBI’s notified marks threshold',
          'DEPR stream: postgraduate qualifications in Economics, Econometrics, or allied quantitative finance per notification',
          'DSIM stream: postgraduate qualifications in Statistics, Mathematical Statistics, or allied quantitative fields',
          'Verify age cut-offs, unreserved attempt limits, and category norms on opportunities.rbi.org.in',
        ],
      },
      {
        headingEn: 'Three-Stage RBI Services Board Selection: Phase I, Hybrid Phase II & Interview',
        bodyEn:
          'All three streams follow a three-stage merit pipeline — Phase I screening, Phase II specialised written examination, and a final Personal Interview before the RBI Services Board — though paper architectures differ sharply by cadre.\n\nFor Grade B (General), Phase I is a four-section objective CBT (General Awareness, English, Quantitative Aptitude, Reasoning), and Phase II combines objective-plus-keyboard-typed descriptive papers in Economic & Social Issues (ESI) and Finance & Management (FM) alongside a descriptive English writing paper; DEPR and DSIM run specialised quantitative economics and statistics objective/descriptive papers.',
      },
      {
        headingEn: 'Authoritative Verification on opportunities.rbi.org.in',
        bodyEn:
          'Vacancy distributions across General/DEPR/DSIM, Phase-II syllabus reading lists, sectional timers, and interview weightings are updated exclusively on the Reserve Bank of India’s official recruitment portal (opportunities.rbi.org.in). Rules change frequently — verify every eligibility norm, exam date, and pattern officially before applying; no guide or coaching guarantees central-bank selection.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which three officer streams are recruited under RBI Grade B?',
        answerEn:
          'The Reserve Bank of India Services Board recruits Officers in Grade B across General (DR), Department of Economic and Policy Research (DEPR), and Department of Statistics and Information Management (DSIM) via opportunities.rbi.org.in.',
      },
      {
        questionEn: 'Do I need a master’s degree to apply for RBI Grade B (General)?',
        answerEn:
          'No — Grade B (DR) General is open to bachelor’s graduates from any recognised stream meeting RBI’s notified percentage norm, whereas DEPR and DSIM require specified postgraduate degrees in economics or statistics disciplines.',
      },
      {
        questionEn: 'How are Phase I and Phase II structured in RBI Grade B?',
        answerEn:
          'Phase I is a qualifying objective screening test, followed by Phase II (combining objective and keyboard-typed descriptive papers in ESI, Finance & Management, and English for General, or specialised Economics/Statistics papers for DEPR/DSIM) and an RBI Services Board interview; confirm exact details on opportunities.rbi.org.in.',
      },
    ],
  },
};
