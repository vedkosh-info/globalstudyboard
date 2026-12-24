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

  'agnipath-agniveer-scheme-recruitment-guide': {
    descriptionEn:
      'Tri-service Agnipath recruitment architecture in India: separate Army (joinindianarmy.nic.in), Navy (joinindiannavy.gov.in) and IAF CASB (iafrecruitment.edcil.co.in) Agniveer rallies, CBT, PFT and medical stages.',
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
          'Despite sharing the Agnipath policy umbrella, the Armed Forces do not conduct a single combined entrance test. Each service administers independent recruitment cycles, trade notifications, and online application portals:\n\nArmy Recruiting Offices publish rally and online Common Entrance Exam notifications on joinindianarmy.nic.in; the Directorate of Manpower Planning and Recruitment runs Indian Navy SSR and MR batches on joinindiannavy.gov.in; and the Central Airmen Selection Board (CASB) conducts Agniveervayu intakes on iafrecruitment.edcil.co.in.',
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
          'Effective preparation pairs syllabus-aligned computer-based test practice (Class 10 or Class 12 mathematics, physics, English, reasoning, and general awareness matched to your chosen trade) with progressive outdoor running and callisthenic conditioning built well ahead of rally dates.\n\nNo private coaching centre, defence academy, or intermediary can influence military merit lists or guarantee enrolment. Disregard any paid “assured selection” claim and rely exclusively on sample papers and syllabi hosted on joinindianarmy.nic.in, joinindiannavy.gov.in, and iafrecruitment.edcil.co.in.',
      },
      {
        headingEn: 'Pre-Application Verification Checklist on Official Defence Portals',
        bodyEn:
          'Intake windows, birth-date ranges, trade vacancies, women’s entry availability per branch, examination fees, and physical-test timings are revised between batches. Rules change frequently — verify every eligibility norm, domicile/rally zone rule, and deadline directly on joinindianarmy.nic.in, joinindiannavy.gov.in, or iafrecruitment.edcil.co.in before submitting an application.',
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
          'No. There is no combined Agnipath exam; candidates apply separately on joinindianarmy.nic.in (Army), joinindiannavy.gov.in (Navy), or iafrecruitment.edcil.co.in (Air Force CASB) under each force’s independent notification.',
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
          'Register solely on joinindianarmy.nic.in for the Indian Army, joinindiannavy.gov.in for the Indian Navy, and iafrecruitment.edcil.co.in for Indian Air Force Agniveervayu; never submit fees or documents on unofficial portals.',
      },
      {
        questionEn: 'Can a private defence coaching academy guarantee Agniveer selection?',
        answerEn:
          'No. Armed Forces selection depends strictly on candidate performance across CBT, physical fitness, adaptability, medical boards, and final merit lists; any guarantee of selection is fraudulent.',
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
