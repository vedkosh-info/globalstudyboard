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

  'indian-air-force-agniveervayu-guide': {
    descriptionEn:
      'Indian Air Force Agniveervayu (Agnipath airmen-level intake) via CASB (iafrecruitment.edcil.co.in): Science Subjects vs Other Than Science Subjects STAR CBT, PFT-I/II, Adaptability Tests I & II, and Air Force Medicals.',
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
        headingEn: 'Central Airmen Selection Board (CASB) & Online Portal',
        bodyEn:
          'Recruitment is administered centrally by the Central Airmen Selection Board (CASB) of the Indian Air Force on iafrecruitment.edcil.co.in.\n\nIntake advertisements (typically two cycles per year), city-intimation slips, Phase-I/Phase-II admit cards, Provisional Select Lists (PSL), and final Enrolment Lists are released solely on iafrecruitment.edcil.co.in.',
      },
      {
        headingEn: 'Science vs Other-Than-Science 10+2 / Diploma & Marital-Age Rules',
        bodyEn:
          'For Science Subjects, candidates generally need 10+2 / Intermediate with Mathematics, Physics, and English (or a three-year engineering diploma in specified branches, or a two-year vocational course with Physics and Mathematics) meeting the aggregate and English-subject percentage cut-offs in the notice. For Other Than Science Subjects, 10+2 in any stream with English (or an eligible two-year vocational course) meeting the notified aggregate and English marks qualifies; eligible PCM students may opt for Both groups.\n\nStrict unmarried-status conditions, birth-date windows, height/chest/weight anthropometry, and visual-acuity standards apply to both male and female applicants — verify exact figures in the live CASB notification.',
        bullets: [
          'Science Subjects: 10+2 with Maths, Physics & English, or listed 3-year engineering diploma / 2-year physics-maths vocational course',
          'Other Than Science Subjects: 10+2 in any discipline with required aggregate and English minimum marks',
          'Exact date-of-birth window, unmarried criteria, and gender-specific physical norms set in each iafrecruitment.edcil.co.in notice',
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
          'Because CASB enforces individual subject pass marks in Phase I (passing English, Physics, Maths, and/or RAGA separately, not just the total), avoid leaving any single section weak and practise against negative marking on official sample mock tests.\n\nTrain simultaneously for the Phase-II timed run and bodyweight exercises, and practise calm, clear English communication for Adaptability Test-II group discussions. Reject any tout claiming influence over CASB medicals or PSL merit.',
      },
      {
        headingEn: 'Mandatory Pre-Application Checks on iafrecruitment.edcil.co.in',
        bodyEn:
          'Exact birth-date brackets, minimum Class 12 / English percentages, PFT timings for male and female candidates, NCC bonus marks, and engagement terms are notified fresh for every intake.\n\nRules change frequently — verify the active Agniveervayu intake advertisement in full on iafrecruitment.edcil.co.in before submitting your online registration.',
        bullets: [
          'Verify exact birth-date eligibility window and minimum English/aggregate percentages',
          'Check individual subject pass-mark rules and multi-shift score normalisation',
          'Confirm male/female PFT standards, visual/medical norms, and registration dates on iafrecruitment.edcil.co.in',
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
          'Holders of three-year engineering diplomas in branches listed by CASB (meeting the notified aggregate and English marks) are eligible under the Science Subjects group; check the exact branch list on iafrecruitment.edcil.co.in.',
      },
      {
        questionEn: 'Does Agniveervayu confer commissioned officer rank in the Indian Air Force?',
        answerEn:
          'No. Agniveervayu is a four-year airmen-level Agnipath engagement; commissioned flying and ground-duty officer entries run separately through NDA, CDS, and AFCAT.',
      },
      {
        questionEn: 'Which website is the sole official portal for Agniveervayu registration?',
        answerEn:
          'All Indian Air Force Agniveervayu notifications, mock tests, registrations, and PSL results are hosted exclusively by CASB on iafrecruitment.edcil.co.in.',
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
