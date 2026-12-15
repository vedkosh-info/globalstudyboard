import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 12B (2026-12-07) — India same-region 0.35–0.37 overlap differentiation (22 guides).
 * Strictly preserves lastVerified, Tier-1 sources, section/FAQ sourceUrls, audience tags,
 * and stable #anchor IDs while driving every unresolved India Jaccard pair below 0.3500.
 */
export const WAVE12B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'coap-and-ccmt-mtech-counselling-through-gate-explained': {
    descriptionEn:
      'Postgraduate GATE seat allocation in India — COAP offer synchronization plus separate IIT/IISc departmental portals versus single-window CCMT e-counselling for NITs, IIEST, IIITs, and CFTIs.',
    sections: [
      {
        headingEn: 'Why postgraduate GATE admissions bifurcate between COAP and CCMT',
        bodyEn:
          'Postgraduate M.Tech., M.Arch., and M.Plan. recruitment based on Graduate Aptitude Test in Engineering (GATE) scorecards splits into two unlinked digital workflows. Older and newer IITs alongside IISc Bengaluru synchronize departmental Teaching Assistantship offers on the Common Offer Acceptance Portal (COAP), whereas NITs (such as NIT Tiruchirappalli, NIT Karnataka Surathkal, and NIT Rourkela), IIEST Shibpur, and participating IIITs/GFTIs allocate seats centrally via ccmt.admissions.nic.in.\n\nPer the GATE 2027 Information Brochure (gate2027ib.iitm.ac.in/GATE2027-IB.pdf), a GATE scorecard stays valid for three years calculated strictly from the result-declaration date rather than the sitting date, allowing qualifiers holding active scorecards from any of the three permitted years to enter both systems.',
        sourceUrls: [
          'https://ccmt.admissions.nic.in/',
          'https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf',
        ],
      },
      {
        headingEn: 'COAP mechanics at IITs and IISc: synchronization dashboard, never an application form',
        bodyEn:
          'Creating a profile on COAP alone submits zero M.Tech. applications. COAP functions strictly as a synchronized multi-round offer-viewing dashboard across participating IITs and IISc Bengaluru.\n\nApplicants first open a zero-fee COAP profile to obtain their alphanumeric COAP Registration ID, and subsequently lodge separate fee-paid postgraduate forms on each target campus portal — for instance acad.iitb.ac.in/admissions/masters (IIT Bombay), iitmandi.ac.in/admissions/pg-admissions (IIT Mandi), iitbhu.ac.in/dean/doaa/admission/pg (IIT BHU Varanasi), and iisc.ac.in/admissions/ (IISc Bengaluru) — entering that exact COAP Registration ID before individual March or April cut-offs.',
        bullets: [
          'Simultaneous round windows: participating IITs and IISc push Teaching Assistantship (TA) offers to your COAP dashboard together.',
          'Round decision controls: Accept and Freeze locks one offer permanently; Retain and Wait holds a provisional offer within permitted round caps while awaiting higher-ranked campus applications; Reject and Wait declines current offers.',
          'Non-COAP research and sponsored tracks: IIT Bombay and peer IITs classify seats into TA/TAP, Research Assistantship (RA/RAP), M.S. by Research, and Sponsored (SW) cohorts that often require campus written tests or technical interviews.',
        ],
        sourceUrls: [
          'https://acad.iitb.ac.in/admissions/masters',
          'https://iitmandi.ac.in/admissions/pg-admissions',
          'https://www.iitbhu.ac.in/dean/doaa/admission/pg',
          'https://www.iisc.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'Single-window CCMT registration, GATE-paper mapping, and the strict CGPA rule',
        bodyEn:
          'CCMT (ccmt.admissions.nic.in) operates as a unified single-application e-counselling engine: one portal fee unlocks ordered branch preferences across participating NITs, IIEST Shibpur, IIITs, and technical CFTIs for M.Tech., M.Arch., and M.Plan. degrees.\n\nPrior to remitting the CCMT fee, filter the official Mapping of Institute, Department, and PG Programme against GATE Paper Code and Qualifying Degree on ccmt.admissions.nic.in. Only combinations satisfying Minimum Eligibility Criteria (typically 6.5 CGPA or 60 percent for GEN/GEN-EWS/OBC-NCL, and 6.0 CGPA or 55 percent for SC/ST/PwD) populate your choice screen. Enforce CCMT’s transcript rule carefully: whenever an undergraduate grade card prints both CGPA and percentage, scrutiny officers evaluate CGPA exclusively.',
        sourceUrls: ['https://ccmt.admissions.nic.in/'],
      },
      {
        headingEn: 'CCMT Regular, Special, and National Spot Rounds plus NRI AIU equivalence',
        bodyEn:
          'CCMT executes three Regular rounds (involving Seat Acceptance Fee remittance, PDF credential upload, remote document scrutiny, and Float/Slide/Freeze willingness flags), succeeded by Special Rounds and a final National Spot Round (NSR) capturing vacancies created when dual-qualified candidates migrate to IITs via COAP.\n\nGATE-qualified NRI candidates holding overseas engineering degrees may enter CCMT provided they furnish an Association of Indian Universities (AIU) equivalence certificate, whereas standalone campuses outside CCMT (such as BITS Pilani Higher Degree or IIIT Hyderabad PGEE) run independent portals. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on ccmt.admissions.nic.in.',
        sourceUrls: ['https://ccmt.admissions.nic.in/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does opening a COAP Registration ID automatically enter me into IIT M.Tech. selection?',
        answerEn:
          'No. COAP only aggregates and synchronizes round-wise offers; you must file separate postgraduate forms and pay individual application fees on each IIT and IISc admissions website while quoting your COAP Registration ID.',
        sourceUrls: [
          'https://iitmandi.ac.in/admissions/pg-admissions',
          'https://acad.iitb.ac.in/admissions/masters',
        ],
      },
      {
        questionEn: 'Which metric governs CCMT eligibility when my final bachelor transcript shows both CGPA and percentage?',
        answerEn:
          'Under official rules published on ccmt.admissions.nic.in, whenever both CGPA and percentage appear on the final degree grade sheet, CCMT evaluates CGPA alone.',
        sourceUrls: ['https://ccmt.admissions.nic.in/'],
      },
    ],
  },

  'csab-special-rounds-explained': {
    descriptionEn:
      'CSAB Special Rounds on csab.nic.in after JoSAA — NIT+ System vacancy matrix (NITs, IIEST, IIITs, SPAs, GFTIs), mandatory fresh enrolment, fee reconciliation, willingness controls, and CSAB-NEUT distinction.',
    sections: [
      {
        headingEn: 'Overseas passport holders, OCI/PIO cardholders, and NRI engineering channels',
        bodyEn:
          'Domestic CSAB Special Rounds serve Indian-citizen JEE (Main) rank holders competing for post-JoSAA vacancies across the NIT+ System. Foreign citizens, OCI/PIO cardholders, and eligible NRIs targeting NIT Tiruchirappalli or peer NIT, IIIT, SPA, and GFTI campuses apply through dedicated international schemes — principally Direct Admission of Students Abroad (DASA) or designated CSAB supernumerary foreign-seat windows — rather than domestic CRL/category Special Rounds.\n\nInternational admittees require a valid Indian Student Visa prior to campus matriculation. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on csab.nic.in and official Government of India visa portals.',
        sourceUrls: ['https://csab.nic.in/', 'https://csab.nic.in/csab-special/'],
      },
      {
        headingEn: 'Role of CSAB Special Rounds once JoSAA rounds conclude',
        bodyEn:
          'Immediately after the Joint Seat Allocation Authority (josaa.nic.in) closes its final NIT+ reporting window, the Central Seat Allocation Board activates CSAB Special Rounds on csab.nic.in/csab-special/ to liquidate unfilled B.Tech., B.E., B.Arch., and B.Plan. seats across the NIT+ System (NITs, IIEST, IIITs, SPAs, and GFTIs).\n\nEnrolment never rolls over automatically from JoSAA. Even if you participated in every JoSAA round, entering CSAB Special requires logging into csab.nic.in/csab-special/, paying CSAB’s dedicated Special Round enrolment/participation deposit, and constructing a brand-new preference list against the published NIT+ vacancy PDF.',
        sourceUrls: ['https://csab.nic.in/csab-special/', 'https://josaa.nic.in/'],
      },
      {
        headingEn: 'Unallotted JEE (Main) qualifiers, JoSAA seat-holders, and CSAB-NEUT separation',
        bodyEn:
          'Two JEE (Main)-qualified groups evaluate CSAB Special: candidates who finished JoSAA with zero allotment (or cancelled/withdrew earlier) and candidates holding a verified JoSAA NIT+ seat who seek an upward branch or campus move under CSAB’s annual seat-retention and forfeiture rules.\n\nSeparately, the board administers CSAB-NEUT (csab.nic.in/csab-neut/) for AICTE-earmarked supernumerary/reserved technical seats serving domiciled applicants of eight North-Eastern states and designated Union Territories lacking comparable engineering facilities. CSAB-NEUT operates on its own domicile rules and portal timeline, distinct from open NIT+ Special Rounds.',
        sourceUrls: ['https://csab.nic.in/csab-special/', 'https://csab.nic.in/csab-neut/'],
      },
      {
        headingEn: 'Structural differences between JoSAA and CSAB Special allocation',
        bodyEn:
          'First, IIT undergraduate seats rely exclusively on JEE (Advanced) and close permanently inside JoSAA (josaa.nic.in); CSAB Special covers only JEE (Main)-linked NIT+ System institutions. Second, your earlier JoSAA choice sequence disappears — you rank choices afresh strictly from branches showing non-zero post-JoSAA vacancies (plus potential cascade vacancies generated when seated students upgrade).\n\nThird, CSAB Business Rules establish distinct fee-adjustment accounting: prior JoSAA Seat Acceptance Fee (SAF) or Partial Admission Fee (PAF) payments are reconciled against CSAB Special Participation and Institute Admission deposits according to strict refund/forfeiture clauses published annually on csab.nic.in.',
        sourceUrls: ['https://csab.nic.in/', 'https://josaa.nic.in/'],
      },
      {
        headingEn: 'Vacancy-matrix strategy, willingness options, and physical reporting windows',
        bodyEn:
          'Track csab.nic.in during the final week of JoSAA PAF payment because CSAB Special registration typically spans only a few days. Inspect the published category-wise vacancy chart, include both currently vacant NIT+ branches and realistic cascade-upgrade branches in strict order of academic preference, and lock choices before the server cut-off.\n\nBetween Special Round-I and Special Round-II, exercise CSAB’s exact willingness flags (such as Freeze, Slide, Float, or Surrender rules notified in that cycle’s brochure), upload required category/income/medical PDFs promptly, and complete final physical reporting at the allotted NIT, IIIT, or GFTI so your deposit and seat are not forfeited.',
        bullets: [
          'Complete fresh registration and participation-fee payment on csab.nic.in/csab-special/ post-JoSAA',
          'IIT seats never enter CSAB Special — scope is strictly NITs, IIEST, IIITs, SPAs, and GFTIs',
          'Re-order choices from scratch using the official post-JoSAA NIT+ vacancy matrix',
          'Check annual JoSAA SAF/PAF fee-adjustment and forfeiture clauses in CSAB Business Rules',
          'Confirm Special Round-I, Round-II, and physical-institute reporting dates directly on csab.nic.in',
        ],
        sourceUrls: ['https://csab.nic.in/', 'https://csab.nic.in/csab-special/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does my JoSAA choice list carry forward into CSAB Special Rounds automatically?',
        answerEn:
          'No. JoSAA choice lists expire when JoSAA ends; candidates must register afresh on csab.nic.in/csab-special/, remit CSAB’s required participation deposit, and submit a newly ordered NIT+ preference list.',
        sourceUrls: ['https://csab.nic.in/csab-special/'],
      },
      {
        questionEn: 'Are vacant IIT B.Tech. seats ever offered during CSAB Special Rounds?',
        answerEn:
          'No. IIT undergraduate seats are governed by JEE (Advanced) and conclude inside JoSAA (josaa.nic.in); CSAB Special allocates JEE (Main)-based NIT, IIEST, IIIT, SPA, and GFTI vacancies only.',
        sourceUrls: ['https://csab.nic.in/', 'https://josaa.nic.in/'],
      },
      {
        questionEn: 'Can a student who already secured an NIT+ seat in JoSAA enter CSAB Special to upgrade?',
        answerEn:
          'CSAB’s annual Business Rules specify how verified JoSAA NIT+ seat-holders may compete in CSAB Special Rounds and how their previously paid JoSAA SAF/PAF amounts adjust if upgraded or retained; read the active year’s brochure on csab.nic.in before opting in.',
        sourceUrls: ['https://csab.nic.in/csab-special/'],
      },
      {
        questionEn: 'How does CSAB-NEUT differ from CSAB Special Rounds?',
        answerEn:
          'CSAB Special fills post-JoSAA NIT+ System vacancies nationwide, whereas CSAB-NEUT (csab.nic.in/csab-neut/) allocates earmarked seats across AICTE-approved institutes for eligible residents of North-Eastern states and notified Union Territories.',
        sourceUrls: ['https://csab.nic.in/csab-neut/'],
      },
      {
        questionEn: 'Is a separate entrance test held for CSAB Special Rounds?',
        answerEn:
          'No separate test exists. Allotment relies on your current-cycle NTA JEE (Main) Paper 1 (B.E./B.Tech.) or Paper 2A/2B (B.Arch./B.Plan.) All-India CRL and category rank per CSAB eligibility rules.',
        sourceUrls: ['https://csab.nic.in/'],
      },
      {
        questionEn: 'Where is the official post-JoSAA NIT+ vacant-seat PDF published?',
        answerEn:
          'CSAB publishes the institute-, branch-, gender-pool-, and category-wise post-JoSAA vacancy matrix alongside the Special Round timetable directly on csab.nic.in/csab-special/.',
        sourceUrls: ['https://csab.nic.in/csab-special/'],
      },
    ],
  },

  'jac-delhi-counselling-process-explained': {
    descriptionEn:
      'JAC Delhi B.Tech. and B.Arch. admissions on jacdelhi.admissions.nic.in — DTU, NSUT (Dwarka/East/West), IIIT-Delhi bonus rules, IGDTUW, DSEU, NCT Class-12 schooling quota, campus scrutiny, and spot round.',
    sections: [
      {
        headingEn: 'Overseas passport holders, OCI/PIO, and NRI portals outside domestic JAC Delhi',
        bodyEn:
          'Domestic rounds on jacdelhi.admissions.nic.in allocate NCT of Delhi state-university engineering and architecture seats strictly through NTA JEE (Main) ranks. Foreign citizens, OCI/PIO cardholders, and NRIs instead apply via DASA or individual international cells operated by DTU, NSUT, IIIT-Delhi, and IGDTUW, where each Delhi campus publishes separate supernumerary overseas seat counts, SAT/JEE criteria, and USD/INR tuition schedules on its own international admissions page.\n\nNon-Indian passport holders admitted to a New Delhi campus require an Indian Student Visa ahead of registration. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on jacdelhi.admissions.nic.in and official Government of India visa portals.',
        bullets: [
          'Foreign, OCI/PIO, and NRI applicants use DASA or dedicated DTU, NSUT, IIIT-Delhi, and IGDTUW overseas cells',
          'Check campus-specific international brochures for supernumerary intake and qualifying test rules',
          'Confirm Indian Student Visa norms on official Government of India portals prior to travel',
        ],
        sourceUrls: ['https://jacdelhi.admissions.nic.in/'],
      },
      {
        headingEn: 'Joint NCT of Delhi technical university consortium outside JoSAA',
        bodyEn:
          'Five NCT of Delhi government-supported institutions — Delhi Technological University (DTU, Bawana Road), Netaji Subhas University of Technology (NSUT Dwarka Main, Geeta Colony East, and Jaffarpur West campuses), Indraprastha Institute of Information Technology Delhi (IIIT-Delhi, Okhla Phase-III), Indira Gandhi Delhi Technical University for Women (IGDTUW, Kashmere Gate), and participating B.Tech. departments of Delhi Skill and Entrepreneurship University (DSEU) — operate as Delhi state universities rather than central NITs.\n\nConsequently, they sit outside JoSAA and pool their B.Tech. (and notified B.Arch.) admissions under one Joint Admission Committee portal at jacdelhi.admissions.nic.in.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/'],
      },
      {
        headingEn: 'NCT Delhi vs Outside-Delhi Class-12 school-location quota and IIIT-Delhi bonus points',
        bodyEn:
          'During registration on jacdelhi.admissions.nic.in, applicants sign in with their NTA JEE (Main) application number, remit the one-time JAC Delhi registration fee, and get tagged into either the Delhi Region pool (defined by passing the qualifying Class 12 board examination from a recognised school or NIOS study centre physically situated inside the National Capital Territory of Delhi) or the Outside-Delhi Region pool.\n\nApplicants rank a single combined preference queue spanning DTU, NSUT’s three Delhi campuses, IIIT-Delhi, IGDTUW (women candidates only), and DSEU. While DTU, NSUT, IGDTUW, and DSEU B.Tech. allotments rank straight JEE (Main) Paper 1 CRL/category standings, IIIT-Delhi computes its own IIIT-D merit list blending JEE (Main) percentile with verified Olympiad, competitive-programming, chess, national-sports, or board/cultural bonus points where specified in the annual JAC Delhi brochure.',
        bullets: [
          'Class 12 school or NIOS study-centre address inside NCT of Delhi governs Delhi Region quota status',
          'Single preference queue spans DTU, NSUT (Main/East/West), IIIT-Delhi, IGDTUW, and DSEU',
          'Review IIIT-Delhi bonus-point documentation rules and B.Arch. Paper 2A/NATA norms in the official brochure',
        ],
        sourceUrls: ['https://jacdelhi.admissions.nic.in/', 'https://jacdelhi.admissions.nic.in/schedule/'],
      },
      {
        headingEn: 'Iterative online seat allocation, campus Freeze lock, and upward movement',
        bodyEn:
          'JAC Delhi executes numbered online allotment rounds published on jacdelhi.admissions.nic.in/schedule/, matching JEE (Main) CRL rank (or IIIT-Delhi composite merit), NCT schooling region, Defence (CW) / PwD / EWS / OBC-NCL / SC / ST sub-quotas, and preference order.\n\nOnce a candidate remits the seat-acceptance deposit and clears scrutiny, filing an online Freeze option locks that exact campus-and-discipline permanently; leaving the preference open for automatic upgradation retains the verified seat while testing higher-ranked choices across subsequent regular rounds and the post-round internal intra-university branch upgrade.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/schedule/'],
      },
      {
        headingEn: 'In-person Delhi campus document scrutiny and NCT OBC-NCL / CW certificate checks',
        bodyEn:
          'First-time allottees in any JAC Delhi round must pay the online seat-acceptance deposit and report on their exact category-and-region calendar day published at jacdelhi.admissions.nic.in/schedule/ — customarily in person at the allotted Delhi campus auditorium (DTU, NSUT, IIIT-Delhi, or IGDTUW) unless online scrutiny is announced.\n\nCommittees inspect original Class 10/12 mark sheets (verifying the NCT of Delhi school address), JEE (Main) scorecard, medical fitness proforma, Defence (CW) priority-category endorsements, and NCT-valid reservation certificates (note JAC Delhi’s strict rule regarding authority-issued Delhi OBC-NCL and EWS certificates). Missing either the deposit payment or your physical reporting slot cancels the allotment immediately.',
        bullets: [
          'Remit the JAC Delhi seat-acceptance deposit prior to your assigned physical/online scrutiny day',
          'Carry original Class 12 mark sheet proving NCT Delhi school address plus valid CW/OBC-NCL/EWS/SC/ST/PwD proofs',
          'Track exact reporting campus and time slots on jacdelhi.admissions.nic.in/schedule/',
        ],
        sourceUrls: ['https://jacdelhi.admissions.nic.in/', 'https://jacdelhi.admissions.nic.in/schedule/'],
      },
      {
        headingEn: 'Statutory refund cut-off, balance university tuition, and the JAC Delhi Spot Round',
        bodyEn:
          'JAC Delhi publishes a firm last-withdrawal date on jacdelhi.admissions.nic.in/schedule/: surrendering an accepted seat online before that timestamp qualifies for acceptance-fee refund (less processing deductions), whereas post-deadline withdrawals forfeit the entire deposit. Confirmed students remit balance first-year university dues directly to DTU, NSUT, IIIT-Delhi, IGDTUW, or DSEU.\n\nAny seats left vacant after internal branch upgradation enter the JAC Delhi Spot Round, where category-conversion and spot-demand-draft/online deposit rules apply; check live vacant-seat PDFs directly on jacdelhi.admissions.nic.in.',
        bullets: [
          'Note the statutory withdrawal cut-off on jacdelhi.admissions.nic.in/schedule/ before forfeiting refund rights',
          'Pay remaining first-year campus tuition directly to your final allotted Delhi university',
          'Inspect official Spot Round vacancy charts and non-refundable spot-fee rules on jacdelhi.admissions.nic.in',
        ],
        sourceUrls: ['https://jacdelhi.admissions.nic.in/', 'https://jacdelhi.admissions.nic.in/schedule/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Why are DTU, NSUT, IIIT-Delhi, and IGDTUW absent from JoSAA choice filling?',
        answerEn:
          'They are statutory universities created by NCT of Delhi legislation rather than central NITs/IIITs, so they run unified JEE (Main)-based admissions independently at jacdelhi.admissions.nic.in.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/'],
      },
      {
        questionEn: 'How does IIIT-Delhi merit calculation in JAC Delhi differ from DTU and NSUT?',
        answerEn:
          'DTU, NSUT, IGDTUW, and DSEU rank straight NTA JEE (Main) Paper 1 standings for B.Tech., whereas IIIT-Delhi applies JEE (Main) percentile alongside notified Olympiad, coding, sports, chess, or academic bonus points detailed in the annual JAC Delhi brochure.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/'],
      },
      {
        questionEn: 'Does living in Delhi qualify me for the JAC Delhi Region quota if my Class 12 school was in Noida or Gurugram?',
        answerEn:
          'No. JAC Delhi defines Delhi Region eligibility by the physical address of the school or NIOS study centre from which you passed Class 12 (inside NCT of Delhi versus outside NCT), not by residential domicile.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/'],
      },
      {
        questionEn: 'Where are JAC Delhi physical reporting dates and the fee-withdrawal refund cut-off posted?',
        answerEn:
          'Round-wise physical scrutiny venues, seat-acceptance deposit amounts, and the final withdrawal date eligible for fee refund appear each cycle on jacdelhi.admissions.nic.in/schedule/.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/schedule/'],
      },
      {
        questionEn: 'What happens when I submit a Freeze declaration on the JAC Delhi portal?',
        answerEn:
          'Freezing permanently locks your verified institute and branch and removes you from upward sliding, whereas declining to Freeze keeps your verified seat safe while allowing automatic movement to higher-ranked choices.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/'],
      },
      {
        questionEn: 'Through which portal do foreign nationals, OCI cardholders, and NRIs apply to DTU, NSUT, or IIIT-Delhi?',
        answerEn:
          'Overseas citizens, OCI/PIO cardholders, and NRIs apply via DASA or each Delhi university’s dedicated international admissions office rather than domestic JAC Delhi rounds, and confirm Indian Student Visa rules on Government of India portals.',
        sourceUrls: ['https://jacdelhi.admissions.nic.in/'],
      },
    ],
  },

  'ibps-so-specialist-officer-exam-guide': {
    descriptionEn:
      'IBPS CRP SPL Specialist Officer Scale-I recruitment on ibps.in — IT, Agricultural Field, Rajbhasha, Law, HR/Personnel, and Marketing cadres, Professional Knowledge Mains, descriptive papers, and panel interviews.',
    sections: [
      {
        headingEn: 'CRP SPL: lateral domain-specialist officer recruitment for public-sector banks',
        bodyEn:
          'Under its Common Recruitment Process for Specialist Officers (CRP SPL), the Institute of Banking Personnel Selection (ibps.in) selects technical and professional cadres into Junior Management Grade Scale-I (JMGS-I) across participating nationalised public-sector banks.\n\nWhereas generalist probationary or clerical drives place graduates into retail branch operations, CRP SPL hires credentialed subject practitioners directly into six functional headquarters, regional, and field verticals: I.T. Officer, Agricultural Field Officer (AFO), Rajbhasha Adhikari, Law Officer, HR/Personnel Officer, and Marketing Officer.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Centralized IBPS examination authority and participating bank allotment',
        bodyEn:
          'IBPS administers computer-based testing, cutoff shortlisting, nodal-bank interviews, and merit-cum-preference provisional allotment centrally via ibps.in on behalf of participating public-sector banks.\n\nConsistent with IBPS CRP allotment rules, a cycle’s provisional allotment and reserve panel remain operative for up to one year from provisional allotment or until a fresh allotment notice supersedes it, whichever occurs earlier. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Cadre-specific professional degrees and Bar / postgraduate stipulations',
        bodyEn:
          'An applicant may apply for only one Specialist Officer post per CRP SPL cycle, and academic prerequisites bind tightly to that cadre. I.T. Officer applicants require notified four-year computing/electronics engineering degrees, postgraduate computing degrees, or DOEACC accreditations; Agricultural Field Officer candidates hold four-year graduation in agriculture, horticulture, animal husbandry, veterinary science, dairy, fishery, agri-marketing, or allied farm disciplines; Law Officer candidates require an LL.B. degree coupled with Bar Council Advocate enrolment.\n\nSimilarly, Rajbhasha Adhikari mandates specified postgraduate Hindi/Sanskrit and English degree combinations, while HR/Personnel and Marketing Officers require two-year full-time postgraduate management/PGDM/MSW/labour-law specializations with the exact discipline wording printed in the annual CRP SPL PDF on ibps.in.',
        bullets: [
          'I.T. Officer (Scale-I): four-year computing/electronics degree, PG computing degree, or notified DOEACC level',
          'Agricultural Field Officer (Scale-I): four-year graduation in agriculture or notified allied farm/veterinary sciences',
          'Law Officer (Scale-I): recognised LL.B. degree plus active enrolment as an Advocate with Bar Council',
          'Rajbhasha Adhikari (Scale-I): postgraduate Hindi/Sanskrit qualification with English at degree level per notice',
          'HR/Personnel and Marketing Officers (Scale-I): full-time two-year MBA/PGDM/PGDBA/PMIR/MSW specialization per notice',
        ],
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Three-tier CRP SPL pipeline: qualifying Prelims, Professional Knowledge Mains, and Interview',
        bodyEn:
          'CRP SPL selection unfolds across three sequential filters. Stage-1 Online Preliminary CBT serves solely as a qualifying gate (its marks never carry forward into final allotment, and IBPS splits Preliminary section combinations between Law Officer / Rajbhasha Adhikari versus I.T., Agriculture, HR, and Marketing posts).\n\nStage-2 Online Main Examination focuses exclusively on your cadre’s Professional Knowledge syllabus: I.T., Agriculture, HR, and Marketing candidates sit an objective Professional Knowledge CBT, whereas Law Officer and Rajbhasha Adhikari candidates complete both objective items and an online keyboarded descriptive Professional Knowledge paper. Wrong objective responses incur fractional penalties, and combined Stage-2 Mains plus Stage-3 nodal-bank personal interview scores determine provisional bank allotment.',
        bullets: [
          'Stage-1 Prelims CBT: qualifying gate only; sectional blueprint differs for Law/Rajbhasha vs technical/MBA posts',
          'Stage-2 Mains: tests domain Professional Knowledge alone (objective + descriptive keyboarded test for Law and Rajbhasha)',
          'Stage-3 Personal Interview: coordinated by nodal public-sector banks with IBPS',
          'Final Scale-I allotment blends Stage-2 Professional Knowledge Mains and Stage-3 Interview weights per CRP SPL notice',
        ],
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Domain-first preparation for Professional Knowledge and nodal-bank interviews',
        bodyEn:
          'Because Stage-1 Prelims clears sectional and overall cutoffs without contributing to final merit, decisive differentiation happens inside Stage-2 Professional Knowledge and the domain interview. I.T. candidates drill DBMS, SQL, data communications, operating systems, cybersecurity, and software engineering; AFO candidates revise agronomy, soil science, NABARD/priority-sector farm-credit norms, seed technology, and animal husbandry; Law candidates study banking statutes (SARFAESI, Negotiable Instruments, RBI Act, DRT, Insolvency and Bankruptcy Code, contract and mortgage law).\n\nRajbhasha candidates practise bilingual financial translation and official-language implementation statutes on screen, while HR and Marketing candidates anchor industrial-relations legislation or financial-services marketing analytics alongside simulated CBT papers. No coaching institute or study manual assures selection.',
        bullets: [
          'Clear Stage-1 sectional cutoffs efficiently so rehearsal time concentrates on Stage-2 Professional Knowledge',
          'Map undergraduate/postgraduate technical statutes, NABARD/banking norms, or IT/HR frameworks to CRP SPL papers',
          'Practise timed on-screen descriptive drafting if entering Law Officer or Rajbhasha Adhikari streams',
          'Prepare banking-context domain case answers ahead of the nodal public-sector bank interview panel',
        ],
        sourceUrls: ['https://ibps.in'],
      },
      {
        headingEn: 'Annual CRP SPL notification audit checklist on ibps.in',
        bodyEn:
          'Prior to submitting an online CRP SPL form, download the signed PDF advertisement from the CRP Specialist Officers tab on ibps.in and verify: exact cut-off birthdates and reserved-category age relaxations, degree-completion cut-off date, participating bank-wise and category-wise vacancy tables (including zero-vacancy/NR rows), sectional duration and penalty rules, Mains-to-Interview weightage ratio, and biometric/handwritten-declaration upload dimensions.',
        sourceUrls: ['https://ibps.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which posts fall under the IBPS CRP SPL Specialist Officer examination?',
        answerEn:
          'CRP SPL recruits Junior Management Grade Scale-I domain officers across participating public-sector banks — customarily I.T. Officer, Agricultural Field Officer (AFO), Rajbhasha Adhikari, Law Officer, HR/Personnel Officer, and Marketing Officer, as notified on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'How does CRP SPL Specialist Officer selection differ from generalist IBPS PO recruitment?',
        answerEn:
          'Generalist PO testing evaluates broad aptitude and essay/comprehension across all graduates, whereas CRP SPL restricts each post to domain degree-holders and dedicates the entire Stage-2 Main Examination to cadre-specific Professional Knowledge.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Can I apply for two IBPS SO cadres (for instance IT Officer and Marketing Officer) in the same cycle?',
        answerEn:
          'Check the active CRP SPL notification carefully — IBPS stipulates whether a candidate is restricted to applying for one Specialist Officer post code per cycle on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Do Preliminary CBT scores count toward final IBPS SO bank allotment?',
        answerEn:
          'No. Stage-1 Prelims operates strictly as a shortlisting filter for Stage-2 Mains; final Scale-I merit combines Stage-2 Professional Knowledge Mains and Stage-3 Interview scores in the ratio published on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Which IBPS SO cadres include a descriptive keyboarded paper in Stage-2 Mains?',
        answerEn:
          'Law Officer and Rajbhasha Adhikari Mains schedules include a descriptive Professional Knowledge component alongside objective items, whereas I.T., Agriculture, HR, and Marketing Mains run in objective CBT format — verify current blueprints on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
      {
        questionEn: 'Where are bank-wise Specialist Officer vacancies and Degree cut-off dates published?',
        answerEn:
          'Participating public-sector bank vacancy matrices, degree-completion cut-off dates, application charges, and CBT test windows appear exclusively in the annual CRP SPL notification PDF on ibps.in.',
        sourceUrls: ['https://ibps.in'],
      },
    ],
  },

  'ojee-exam-and-counselling-guide': {
    descriptionEn:
      'Odisha Joint Entrance Examination (OJEE) on ojee.nic.in — 2007 Odisha Act statutory mandate, B.Pharm/B.CAT/LE-Tech/MBA/MCA/M.Tech CBT papers, plus OJEEB state e-counselling for JEE Main and NEET UG ranks.',
    sections: [
      {
        headingEn: 'Statutory mandate of OJEEB under the Odisha Act of 2007',
        bodyEn:
          'Constituted under the Odisha Professional Educational Institutions (Regulation of Admission and Fixation of Fee) Act, 2007, the Odisha Joint Entrance Examination Board (OJEEB, ojee.nic.in / ojee.nic.in/about-ojee/) administers state-regulated technical, pharmaceutical, management, architecture, computer-application, and medical seat allocations across government and private institutions in Odisha.\n\nUnlike single-syllabus state engineering tests, OJEEB fulfils two distinct statutory roles: administering Odisha’s own Computer-Based Test (OJEE CBT) for designated state entrance streams, and operating Odisha’s centralized state-quota e-counselling desk for programmes admitting via NTA national ranks. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on ojee.nic.in.',
        sourceUrls: ['https://ojee.nic.in/', 'https://ojee.nic.in/about-ojee/'],
      },
      {
        headingEn: 'Programmes tested directly by OJEE CBT vs allotted via national JEE/NEET/GATE/CAT ranks',
        bodyEn:
          'Understanding which Odisha courses sit an OJEE CBT paper versus which rely on an external national test prevents missed registrations. OJEEB conducts dedicated CBT papers for first-year B.Pharm, B.CAT (Bachelor of Film and Television — Cinematography, Sound Recording and Design, and Film Editing), Lateral Entry B.Tech. (LE-Tech for three-year engineering diploma or B.Sc. graduates), Lateral Entry B.Pharm (LE-Pharm for D.Pharm diploma holders), Odisha nursing tiers, and postgraduate MBA, MCA, Integrated MBA, M.Tech., M.Arch., M.Plan., M.Pharm., and M.Sc. Computer Science seats.\n\nConversely, first-year Odisha B.Tech. seats draw primary merit from NTA JEE (Main) (with Special/2nd OJEE CBT conducted only for residual post-JEE private-college vacancies when notified), and Odisha state-quota MBBS, BDS, BAMS, and BHMS medical allotments run through OJEEB counselling strictly on NTA NEET (UG) ranks.',
        bullets: [
          'Direct OJEE UG/Lateral CBTs: B.Pharm, B.CAT film/sound streams, LE-Tech (diploma/B.Sc. to 2nd-year B.Tech.), LE-Pharm, nursing',
          'Direct OJEE PG CBTs: MBA, Integrated MBA, MCA, M.Tech., M.Arch., M.Plan., M.Pharm., M.Sc. Computer Science',
          'National-rank Odisha counselling via OJEEB: first-year B.Tech. (JEE Main), MBBS/BDS/AYUSH (NEET UG), plus GATE/GPAT/CAT quotas per brochure',
          'Special OJEE (2nd OJEE): supplementary vacancy CBT scheduled separately on ojee.nic.in/information/ when notified',
        ],
        sourceUrls: ['https://ojee.nic.in/', 'https://ojee.nic.in/information/'],
      },
      {
        headingEn: 'Odisha nativity rules, outlying-Odia provisions, and stream-specific academic thresholds',
        bodyEn:
          'Because OJEE bundles over a dozen degree verticals, qualifying criteria hinge on both your academic transcript and Odisha residency rules published at ojee.nic.in/information/. Government-college seats and state-quota reservations generally require an Odisha Resident/Nativity Certificate (or Outlying Odia Tract / state-government-employee exemptions defined in the brochure), whereas notified private-institute outside-state quotas carry distinct eligibility clauses.\n\nAcademically, first-year B.Pharm checks 10+2 Physics and Chemistry with Mathematics or Biology; LE-Tech specifies AICTE-approved three-year engineering diploma or B.Sc. (with Class 12 Mathematics) minimum aggregates; and MBA, MCA, M.Tech., and M.Pharm. tables define exact qualifying bachelor’s disciplines and reserved-category mark relaxations.',
        sourceUrls: ['https://ojee.nic.in/information/'],
      },
      {
        headingEn: 'Course-coded OJEE CBT papers and discipline-aligned syllabus preparation',
        bodyEn:
          'When filing the online OJEE form (Forms A through E/course-coded entries on ojee.nic.in), your chosen degree assigns your exact CBT subject paper. B.Pharm candidates sit Physics, Chemistry, and Mathematics/Biology modules; LE-Tech Diploma candidates sit Engineering Mathematics, Engineering Mechanics, and Basic Electrical/Electronics Engineering; MBA candidates tackle Verbal Reasoning, Analytical Reasoning, General Knowledge, and Quantitative Comprehension; MCA candidates add Computer Awareness and Higher Mathematics; and M.Tech./M.Pharm. candidates face branch-specific technical MCQs.\n\nDownload the current year’s OJEE Syllabus PDF from ojee.nic.in/information/ to confirm exact item counts, per-question positive/negative scoring, and shift timings rather than relying on recycled third-party notes. No coaching centre assures a particular state rank.',
        sourceUrls: ['https://ojee.nic.in/', 'https://ojee.nic.in/information/'],
      },
      {
        headingEn: 'OJEEB centralized web counselling, nodal document verification, and part-admission deposits',
        bodyEn:
          'Holding an OJEE rank card (or JEE Main / NEET UG scorecard for Odisha state seats) grants zero admission until you register in the corresponding track-wise OJEEB web-counselling window on ojee.nic.in. Separate portals open on staggered dates for B.Tech./B.Arch./B.Pharm, LE-Tech, MBA/MCA/M.Tech./M.Pharm, and Odisha MBBS/BDS medical counselling.\n\nEach track proceeds through online counselling registration, mock allotment feedback, final choice locking, round-wise seat allocation, online Freeze vs Float selection, part-admission/university fee deposit, and remote or nodal-centre document scrutiny of Odisha nativity, income (for TFW Tuition Fee Waiver claims), Green Card, Defence, PwD, and SC/ST certificates before reporting to the allotted Odisha college.',
        sourceUrls: ['https://ojee.nic.in/'],
      },
      {
        headingEn: 'Frequent Odisha applicant pitfalls across Form codes, TFW claims, and Special OJEE',
        bodyEn:
          'Three avoidable procedural errors disrupt Odisha admissions every season: selecting the wrong OJEE application form code (for instance mixing first-year B.Tech. JEE Main counselling with LE-Tech lateral entry), lacking a valid revenue-authority Odisha Resident Certificate or Tuition Fee Waiver (TFW) parental-income certificate during nodal verification, and missing the choice-locking cut-off before final round processing.\n\nAssemble scanned PDFs in OJEEB’s exact file-size limits ahead of result day and track live addendum notices directly on ojee.nic.in.',
        bullets: [
          'Match your exact OJEE Form code and CBT syllabus PDF on ojee.nic.in/information/',
          'Distinguish first-year JEE Main / NEET UG Odisha counselling tracks from direct OJEE CBT tracks',
          'Obtain valid Odisha Nativity, TFW income, Green Card, or category certificates prior to nodal scrutiny',
          'Lock ordered Odisha college-and-branch choices before each track’s published server deadline',
        ],
        sourceUrls: ['https://ojee.nic.in/', 'https://ojee.nic.in/information/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate and postgraduate degrees are covered by OJEEB in Odisha?',
        answerEn:
          'OJEEB runs CBT entrance papers for B.Pharm, B.CAT, Lateral-Entry B.Tech. and B.Pharm, nursing, MBA, Integrated MBA, MCA, M.Tech., M.Arch., M.Plan., M.Pharm., and M.Sc. Computer Science, while also conducting Odisha state counselling for JEE (Main) B.Tech. and NEET (UG) MBBS/BDS/AYUSH seats on ojee.nic.in.',
        sourceUrls: ['https://ojee.nic.in/', 'https://ojee.nic.in/about-ojee/'],
      },
      {
        questionEn: 'Under what legal authority does OJEEB regulate admissions across Odisha colleges?',
        answerEn:
          'OJEEB operates as a statutory committee constituted under the Odisha Professional Educational Institutions (Regulation of Admission and Fixation of Fee) Act, 2007; review its mandate at ojee.nic.in/about-ojee/.',
        sourceUrls: ['https://ojee.nic.in/about-ojee/'],
      },
      {
        questionEn: 'Do first-year B.Tech. aspirants in Odisha sit OJEE or NTA JEE (Main)?',
        answerEn:
          'Primary merit for first-year B.Tech. across Odisha government and private engineering colleges uses NTA JEE (Main) ranks allotted via OJEEB web counselling, with Special (2nd) OJEE CBT held only for residual vacancies when notified on ojee.nic.in.',
        sourceUrls: ['https://ojee.nic.in/', 'https://ojee.nic.in/information/'],
      },
      {
        questionEn: 'Does every OJEE candidate answer the same computer-based question paper?',
        answerEn:
          'No. OJEE delivers distinct discipline-coded CBT papers for B.Pharm, LE-Tech, MBA, MCA, M.Tech., M.Pharm., and B.CAT; download your specific paper’s syllabus and scoring rules from ojee.nic.in/information/.',
        sourceUrls: ['https://ojee.nic.in/information/'],
      },
      {
        questionEn: 'How are Tuition Fee Waiver (TFW) and Odisha state-quota seats verified during OJEE counselling?',
        answerEn:
          'Allotted candidates upload Odisha Nativity/Resident certificates, TFW parental-income proofs, and category credentials for online or nodal-centre OJEEB scrutiny and remit the notified part-admission deposit within the round window on ojee.nic.in.',
        sourceUrls: ['https://ojee.nic.in/'],
      },
      {
        questionEn: 'How does OJEEB handle MBBS and BDS medical seats in Odisha?',
        answerEn:
          'OJEE conducts no medical entrance exam of its own; instead, OJEEB administers Odisha’s 85 percent state-quota medical and dental counselling strictly on NTA NEET (UG) ranks — confirm dates on ojee.nic.in.',
        sourceUrls: ['https://ojee.nic.in/'],
      },
    ],
  },

  'dasa-scheme-for-foreign-and-nri-students': {
    descriptionEn:
      'Ministry of Education Direct Admission of Students Abroad (DASA) on dasanit.org — foreign national, OCI/PIO, NRI, and CIWG Gulf-worker sub-quota seats across NITs, IIITs, SPAs, and CFTIs.',
    sections: [
      {
        headingEn: 'Ministry of Education DASA coordinating framework on dasanit.org',
        bodyEn:
          'Direct Admission of Students Abroad (DASA, dasanit.org) is the Ministry of Education, Government of India single-window overseas seat-allotment scheme for undergraduate B.Tech., B.E., B.Arch., and B.Plan. degrees (plus notified postgraduate tracks where scheduled) across Centrally Funded Technical Institutions.\n\nAdministered annually by a rotating coordinating NIT or IIIT designated by the Ministry of Education, DASA operates completely outside domestic JoSAA/CSAB CRL seat pools and complements India’s broader international-student outreach on studyinindia.gov.in.',
        sourceUrls: ['https://dasanit.org/', 'https://www.studyinindia.gov.in/'],
      },
      {
        headingEn: 'Participating NITs, IIITs, SPAs, and specialized central technical campuses',
        bodyEn:
          'Each admission season, the coordinating institute publishes an institute-and-branch DASA intake directory on dasanit.org spanning National Institutes of Technology (NITs), Indian Institutes of Information Technology (IIITs), Schools of Planning and Architecture (SPAs), and selected autonomous or central technical institutions (note that IITs do not allot seats through DASA).',
        bullets: [
          'National Institutes of Technology (NITs) across engineering and architecture departments',
          'Indian Institutes of Information Technology (IIITs) covering computing and electronics streams',
          'Schools of Planning and Architecture (SPAs) for B.Arch. and B.Plan. intakes',
          'Notified Centrally Funded Technical Institutions (CFTIs) listed in the annual dasanit.org matrix',
        ],
        sourceUrls: ['https://dasanit.org/'],
      },
      {
        headingEn: 'Foreign passport, OCI/PIO, overseas-schooled NRI, and CIWG Gulf sub-quota rules',
        bodyEn:
          'DASA eligibility hinges on two pillars: passport/residency status and qualifying academic/entrance scores. Eligible cohorts encompass foreign nationals, OCI/PIO cardholders, Indian nationals who completed their prescribed final years of senior-secondary schooling (such as Class 11 and Class 12 equivalent) abroad, and the dedicated Children of Indian Workers in Gulf Countries (CIWG) sub-quota (requiring documented parental employment in notified Gulf states).\n\nApplicants must clear senior-secondary Physics and Mathematics (plus a prescribed third subject) meeting DASA’s CGPA/percentage equivalence and submit the standardized entrance score mandated in that cycle’s brochure (check dasanit.org to confirm current JEE Main CRL rank rules and exact birthdate/schooling windows).',
        sourceUrls: ['https://dasanit.org/'],
      },
      {
        headingEn: 'Differential DASA vs CIWG tuition tariffs, multi-round allotment, and spot vacancies',
        bodyEn:
          'DASA maintains an independent supernumerary seat matrix and differential tuition schedule distinct from domestic Indian-citizen fees: standard foreign/NRI DASA seats (including SAARC country fee concessions where notified) are billed in USD or equivalent INR tranches, whereas verified CIWG sub-quota seats carry domestic-aligned INR tuition structures set by the Ministry of Education.\n\nBecause exact USD/INR tuition slabs, initial registration deposits, multi-round choice-locking calendars, internal sliding, and spot-round refund deductions are revised annually, read the live brochure directly on dasanit.org before wiring funds.',
        sourceUrls: ['https://dasanit.org/'],
      },
      {
        headingEn: 'Direct portal submission, Indian Student Visa compliance, and anti-touting caution',
        bodyEn:
          'Submit forms, credential scans, and fee remittances exclusively through dasanit.org (and cross-reference official international-arrival guidance on studyinindia.gov.in). No overseas consultancy, recruiter, or intermediary holds discretionary DASA seats or assures admission — allotment follows strict merit ranking across locked choices.\n\nForeign-passport and applicable overseas admittees must also secure the appropriate Indian Student Visa / FRRO registration ahead of campus reporting. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on dasanit.org and studyinindia.gov.in.',
        sourceUrls: ['https://dasanit.org/', 'https://www.studyinindia.gov.in/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which applicant groups qualify under DASA and its CIWG sub-quota?',
        answerEn:
          'DASA serves foreign passport holders, OCI/PIO cardholders, Indian citizens who completed the stipulated senior-secondary years abroad, and Children of Indian Workers in Gulf Countries (CIWG) meeting parental Gulf-employment proof rules on dasanit.org.',
        sourceUrls: ['https://dasanit.org/'],
      },
      {
        questionEn: 'Does DASA allocate seats at IITs or share a login with domestic JoSAA?',
        answerEn:
          'Neither. IITs manage foreign admissions separately outside DASA, and DASA runs its own coordinating portal at dasanit.org completely independent of domestic JoSAA/CSAB choice filling.',
        sourceUrls: ['https://dasanit.org/'],
      },
      {
        questionEn: 'Which standardized entrance test score ranks DASA engineering and architecture applicants?',
        answerEn:
          'The Ministry of Education specifies the required ranking examination (such as NTA JEE Main Paper 1 / Paper 2 CRL ranks) and subject grades in each cycle’s brochure; verify the active criterion directly on dasanit.org.',
        sourceUrls: ['https://dasanit.org/'],
      },
      {
        questionEn: 'How do standard DASA tuition tariffs differ from CIWG and SAARC fee tiers?',
        answerEn:
          'DASA publishes separate annual tuition schedules for standard overseas/NRI seats, SAARC-national concessions, and domestic-linked CIWG Gulf-worker sub-quota seats; consult the live fee table on dasanit.org before budgeting.',
        sourceUrls: ['https://dasanit.org/'],
      },
    ],
  },

  'how-to-become-a-medical-specialist-in-india': {
    descriptionEn:
      'Clinical pathway from MBBS and CRMI rotating internship to broad-specialty residency in India — NBEMS NEET-PG, MCC PG counselling, MD/MS vs DNB dissertation training, and NMC EMRB additional-qualification registration.',
    sections: [
      {
        headingEn: 'Statutory governance of broad-specialty physicians under NMC and NBEMS',
        bodyEn:
          'Practising as a clinical or paraclinical specialist in India — across disciplines such as General Medicine, Paediatrics, Radio-Diagnosis, Dermatology, Obstetrics and Gynaecology, General Surgery, Orthopaedics, Ophthalmology, ENT, or Anaesthesiology — requires completing formal three-year postgraduate residency training after MBBS and registering that postgraduate credential on the medical register.\n\nStatutory oversight rests with the National Medical Commission (NMC, nmc.org.in/registration/) through its Postgraduate Medical Education Board (PGMEB) and Ethics and Medical Registration Board (EMRB), alongside the National Board of Examinations in Medical Sciences (NBEMS, natboard.edu.in/viewnbeexam?exam=neetpg).',
        sourceUrls: [
          'https://www.nmc.org.in/registration/',
          'https://natboard.edu.in/viewnbeexam?exam=neetpg',
        ],
      },
      {
        headingEn: 'Stage 1 — MBBS curriculum, 12-month CRMI ward rotations, and permanent SMC license',
        bodyEn:
          'Every specialist trajectory starts with an NMC-recognised Bachelor of Medicine and Bachelor of Surgery (MBBS) degree followed by the mandatory 12-month Compulsory Rotating Medical Internship (CRMI). During CRMI, interns log supervised clinical postings across internal medicine, surgery, obstetrics-gynaecology, paediatrics, orthopaedics, emergency casualty, and rural/community health centres.\n\nCompleting CRMI before the annual cut-off date announced by NBEMS — and converting provisional internship registration into a permanent State Medical Council (SMC) / NMC registration number — is a hard statutory prerequisite for postgraduate seat allotment (and note any forthcoming National Exit Test transition notices published by NMC).',
        sourceUrls: ['https://www.nmc.org.in/registration/'],
      },
      {
        headingEn: 'Stage 2 — NBEMS NEET-PG computer-based ranking and MCC vs State PG counselling',
        bodyEn:
          'Admission to broad-specialty MD, MS, PG Diploma, and post-MBBS DNB residencies flows through the single-window National Eligibility-cum-Entrance Test (Postgraduate) — NEET-PG — administered by NBEMS (natboard.edu.in/viewnbeexam?exam=neetpg) across pre-clinical, para-clinical, and clinical MBBS subjects.\n\nSeat allocation splits across two authorities: the Medical Counselling Committee (mcc.nic.in/pg-medical-counselling/) conducts centralized online rounds for All India Quota government seats, central and deemed medical universities, Armed Forces Medical Services institutions, and NBEMS-accredited DNB hospital seats, while individual State Medical Counselling Directorates allot state-domicile government and private medical-college quotas.',
        bullets: [
          'NBEMS NEET-PG (natboard.edu.in): single national CBT ranking for broad-specialty MD, MS, and post-MBBS DNB intakes',
          'MCC PG portal (mcc.nic.in/pg-medical-counselling/): All India Quota, Central/Deemed Universities, AFMS, and NBEMS DNB hospital seats',
          'State PG medical directorates: state-quota government and private college seats (plus in-service doctor incentives where notified)',
        ],
        sourceUrls: [
          'https://natboard.edu.in/viewnbeexam?exam=neetpg',
          'https://mcc.nic.in/pg-medical-counselling/',
        ],
      },
      {
        headingEn: 'Stage 3 — Three-year residency competencies, thesis dissertation, and MD/MS vs DNB',
        bodyEn:
          'Broad-specialty training runs as a supervised hospital residency encompassing ward rounds, outpatient clinics, emergency on-call duties, surgical/procedural logbooks, District Residency Programme (DRP) postings where mandated by PGMEB regulations, a research thesis/protocol dissertation, and final theory plus bedside clinical exit examinations.\n\nMedical colleges affiliated to health universities award Doctor of Medicine (MD) in non-surgical branches and Master of Surgery (MS) in surgical branches, whereas NBEMS-accredited multi-specialty teaching hospitals confer the Diplomate of National Board (DNB). The NMC Act defines statutory recognition and academic faculty-appointment equivalence criteria between MD/MS and DNB (varying by teaching hospital bed-strength norms — check active NMC Teacher Eligibility Qualifications rules).',
        sourceUrls: [
          'https://www.nmc.org.in/registration/',
          'https://natboard.edu.in/viewnbeexam?exam=neetpg',
        ],
      },
      {
        headingEn: 'Stage 4 — Registering Additional Qualifications with your SMC and NMC EMRB',
        bodyEn:
          'Passing final MD, MS, or DNB exit examinations does not legally entitle a doctor to display or practise under a specialist designation until that degree is formally endorsed as an Additional Qualification on the State Medical Register and the NMC National Medical Register via nmc.org.in/registration/.\n\nGraduates must also verify whether their state government medical-college seat carried a executed post-PG rural service or Senior Residency bond prior to original certificate release.',
        sourceUrls: ['https://www.nmc.org.in/registration/'],
      },
      {
        headingEn: 'Stage 5 — Senior Residency (SRship), consultant practice, and optional sub-specialization',
        bodyEn:
          'Newly registered specialists commonly complete a post-PG Senior Residency (SRship) at a teaching medical college — mandatory under NMC faculty norms before appointment as an Assistant Professor — or enter hospital consultant practice, diagnostic medicine, or clinical research, with optional tertiary sub-specialty entry (DM, MCh, or DrNB) available later.\n\nNo guide or test score assures a specific specialty branch or hospital post. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on nmc.org.in, natboard.edu.in, and mcc.nic.in.',
        sourceUrls: [
          'https://www.nmc.org.in/registration/',
          'https://natboard.edu.in/viewnbeexam?exam=neetpg',
          'https://mcc.nic.in/pg-medical-counselling/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the mandatory licensing milestones between Class 12 and independent medical-specialist practice in India?',
        answerEn:
          'Complete an NMC-recognised MBBS plus 12-month CRMI internship, obtain permanent State Medical Council registration, qualify NBEMS NEET-PG for an MD, MS, or DNB residency via MCC or state PG counselling, clear residency exit exams, and register your Additional Qualification through your SMC and nmc.org.in/registration/.',
        sourceUrls: [
          'https://www.nmc.org.in/registration/',
          'https://mcc.nic.in/pg-medical-counselling/',
        ],
      },
      {
        questionEn: 'Which authorities conduct the NEET-PG exam and All India Quota PG medical seat allotment?',
        answerEn:
          'NBEMS administers the NEET-PG computer-based test (natboard.edu.in/viewnbeexam?exam=neetpg), while the Medical Counselling Committee (mcc.nic.in/pg-medical-counselling/) conducts online All India Quota, Central/Deemed University, and DNB hospital seat allotment.',
        sourceUrls: [
          'https://natboard.edu.in/viewnbeexam?exam=neetpg',
          'https://mcc.nic.in/pg-medical-counselling/',
        ],
      },
      {
        questionEn: 'Why must an MD, MS, or DNB graduate file an Additional Qualification application on NMC/SMC portals?',
        answerEn:
          'Under NMC registration regulations, a postgraduate specialist degree must be officially recorded as an Additional Qualification alongside your base MBBS license with your State Medical Council and NMC EMRB (nmc.org.in/registration/) before practising as a registered specialist.',
        sourceUrls: ['https://www.nmc.org.in/registration/'],
      },
      {
        questionEn: 'Is Senior Residency (SRship) required after completing MD, MS, or DNB?',
        answerEn:
          'While registered MD/MS/DNB holders may enter clinical practice, NMC Teacher Eligibility Qualifications require specified Senior Residency experience at a recognised medical institution for academic faculty appointments (Assistant Professor); confirm active durations on nmc.org.in.',
        sourceUrls: ['https://www.nmc.org.in/registration/'],
      },
    ],
  },

  'ayush-courses-and-careers': {
    descriptionEn:
      'Ministry of AYUSH undergraduate degrees (BAMS, BHMS, BUMS, BSMS, BSRMS, BNYS) — NCISM and NCH statutory commissions, NTA NEET-UG entry, AACCC central counselling, and clinical/AIAPGET pathways.',
    sections: [
      {
        headingEn: 'Statutory healthcare systems administered under the Ministry of AYUSH',
        bodyEn:
          'The Ministry of AYUSH, Government of India (ayush.gov.in) oversees university-level education, clinical standards, pharmacopoeia research, and practitioner governance across Ayurveda, Yoga and Naturopathy, Unani, Siddha, Sowa-Rigpa, and Homoeopathy.\n\nEach AYUSH undergraduate qualification operates strictly as a secular, statutory university degree combining anatomical, physiological, pathological, pharmacological, and system-specific diagnostic sciences with supervised hospital outpatient and inpatient postings. We make zero comparative therapeutic claims across medical systems — consult official commission statutes directly.',
        sourceUrls: ['https://ayush.gov.in/'],
      },
      {
        headingEn: 'Undergraduate AYUSH bachelor credentials and mandatory clinical rotating internship',
        bodyEn:
          'Every regulated AYUSH bachelor’s programme couples multi-professional academic phases (divided into professional university examinations) with a compulsory 12-month rotating clinical internship at attached teaching hospitals and dispensaries:',
        bullets: [
          'BAMS (Bachelor of Ayurvedic Medicine and Surgery) — Ayurvedic diagnostics, dravyaguna pharmacology, kayachikitsa, and shalya/shalakya clinical departments',
          'BHMS (Bachelor of Homoeopathic Medicine and Surgery) — Organon principles, homoeopathic materia medica, repertory, and allied medical sciences',
          'BUMS (Bachelor of Unani Medicine and Surgery) — Kulliyat, Ilmul Advia pharmacotherapy, Moalajat medicine, and Jarahat clinical training',
          'BSMS (Bachelor of Siddha Medicine and Surgery) and BSRMS (Bachelor of Sowa-Rigpa Medicine and Surgery) — statutory Siddha and Sowa-Rigpa clinical curricula',
          'BNYS (Bachelor of Naturopathy and Yogic Sciences) — drugless lifestyle therapeutics, hydrotherapy, clinical nutrition, and physiological yoga therapy',
        ],
        sourceUrls: ['https://ayush.gov.in/', 'https://ncismindia.org/', 'https://nch.org.in/'],
      },
      {
        headingEn: 'NCISM and NCH statutory regulators and annual college-permission audits',
        bodyEn:
          'Parliament enacted two dedicated statutory commissions to enforce Minimum Standards of Education (MSE), faculty ratios, teaching-hospital bed occupancy, and practitioner registers. The National Commission for Indian System of Medicine (ncismindia.org) regulates Ayurveda, Unani, Siddha, and Sowa-Rigpa institutions (BAMS, BUMS, BSMS, BSRMS), while the National Commission for Homoeopathy (nch.org.in) regulates Homoeopathy medical colleges (BHMS).\n\nBNYS programmes operate through state health/affiliating universities aligned with Ministry of AYUSH councils (ayush.gov.in). Because NCISM and NCH grant or withhold seat-intake permissions annually, verify a campus’s active academic-year permission status on ncismindia.org or nch.org.in prior to locking counselling choices.',
        bullets: [
          'NCISM (ncismindia.org): statutory regulator for BAMS, BUMS, BSMS, and BSRMS curricula, exit exams, and practitioner registers',
          'NCH (nch.org.in): statutory regulator for BHMS colleges, minimum education standards, and homoeopathy registration',
          'Ministry of AYUSH / State Health Universities (ayush.gov.in): oversight framework for BNYS programmes',
        ],
        sourceUrls: ['https://ncismindia.org/', 'https://nch.org.in/', 'https://ayush.gov.in/'],
      },
      {
        headingEn: 'NTA NEET-UG qualification and AACCC vs State AYUSH counselling portals',
        bodyEn:
          'Undergraduate intake into BAMS, BHMS, BUMS, BSMS, and BSRMS seats nationwide requires qualifying NTA NEET (UG) (neet.nta.nic.in) after passing Class 12 with Physics, Chemistry, and Biology/Biotechnology (plus language stipulations notified by NCISM/NCH for specific streams such as Urdu/Arabic/Persian bridge provisions in BUMS or Tamil bridge provisions in BSMS).\n\nCentralized seat allotment for All India Quota government, government-aided, national institutes, central universities, and deemed-university AYUSH seats runs through the AYUSH Admissions Central Counselling Committee (AACCC), whereas 85 percent state-quota government and private-college seats run through state AYUSH counselling authorities (note that BNYS admission varies by state between NEET-UG and Class 12 PCB merit).',
        sourceUrls: ['https://neet.nta.nic.in/', 'https://ncismindia.org/', 'https://nch.org.in/'],
      },
      {
        headingEn: 'Practitioner registration, National AYUSH Mission roles, and AIAPGET postgraduate study',
        bodyEn:
          'Following degree completion, mandatory internship sign-off, and any notified National Exit Test (NExT-AYUSH) licensing rule under the NCISM/NCH Acts, graduates register with their respective State Board/Council and central NCISM or NCH register before independent clinical practice.\n\nRegistered practitioners work across National AYUSH Mission dispensaries, CGHS/state Wellness Centres, integrated hospital departments, CCRAS/CCRH/CCRUM/CCRS/CCRYN central research councils, AYUSH drug manufacturing and pharmacovigilance, or sit NTA’s All India AYUSH Post Graduate Entrance Test (AIAPGET) for three-year MD/MS specializations.',
        sourceUrls: ['https://ayush.gov.in/', 'https://ncismindia.org/', 'https://nch.org.in/'],
      },
      {
        headingEn: 'Evaluating teaching-hospital patient load and verifying official notifications',
        bodyEn:
          'When comparing AYUSH colleges during AACCC or state choice filling, inspect outpatient/inpatient hospital caseload, herbal-garden/pharmacy dissection and formulation laboratories, annual NCISM/NCH seat-permission letters, and state tuition caps rather than unverified placement pitches — no institution promises clinical earnings or government postings.\n\nThis guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on ayush.gov.in, ncismindia.org, nch.org.in, and neet.nta.nic.in.',
        sourceUrls: [
          'https://ayush.gov.in/',
          'https://ncismindia.org/',
          'https://nch.org.in/',
          'https://neet.nta.nic.in/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate bachelor degrees fall under the Ministry of AYUSH framework?',
        answerEn:
          'The regulated bachelor tracks are BAMS (Ayurveda), BHMS (Homoeopathy), BUMS (Unani), BSMS (Siddha), BSRMS (Sowa-Rigpa), and BNYS (Naturopathy and Yogic Sciences); see ayush.gov.in.',
        sourceUrls: ['https://ayush.gov.in/'],
      },
      {
        questionEn: 'Is qualifying NTA NEET-UG mandatory for BAMS, BHMS, BUMS, and BSMS admission?',
        answerEn:
          'Yes. NCISM and NCH regulations mandate qualifying NTA NEET (UG) (neet.nta.nic.in) for admission to BAMS, BHMS, BUMS, BSMS, and BSRMS seats across India, while BNYS routes vary by state notification.',
        sourceUrls: ['https://neet.nta.nic.in/', 'https://ncismindia.org/', 'https://nch.org.in/'],
      },
      {
        questionEn: 'Where do I verify whether a BAMS or BHMS college holds valid approval for the current session?',
        answerEn:
          'Check annual academic-year college permission lists directly on ncismindia.org (for BAMS, BUMS, BSMS, BSRMS) and nch.org.in (for BHMS) prior to filling counselling preferences.',
        sourceUrls: ['https://ncismindia.org/', 'https://nch.org.in/'],
      },
      {
        questionEn: 'Does MCC or AACCC allot All India Quota AYUSH undergraduate seats?',
        answerEn:
          'All India Quota, central-university, national-institute, and deemed-university AYUSH undergraduate seats are allotted centrally by the AYUSH Admissions Central Counselling Committee (AACCC) under the Ministry of AYUSH, separate from MCC MBBS/BDS rounds.',
        sourceUrls: ['https://ayush.gov.in/', 'https://neet.nta.nic.in/'],
      },
      {
        questionEn: 'Are AYUSH degrees taught as secular, statutory clinical curricula?',
        answerEn:
          'Yes. BAMS, BHMS, BUMS, BSMS, BSRMS, and BNYS are strictly secular, university-affiliated clinical and biomedical degree programmes governed by statutory parliament acts under NCISM, NCH, and the Ministry of AYUSH.',
        sourceUrls: ['https://ayush.gov.in/', 'https://ncismindia.org/', 'https://nch.org.in/'],
      },
    ],
  },

  'devops-engineer-career-guide': {
    descriptionEn:
      'DevOps, SRE, and Release Engineering for students in India — CI/CD automation, GitOps, Docker/Kubernetes, Terraform IaC, observability SLOs, CNCF CKA/CKAD, AWS/Azure DevOps credentials, and SWAYAM foundations.',
    sections: [
      {
        headingEn: 'Release automation, CI/CD delivery, and Site Reliability Engineering scope',
        bodyEn:
          'DevOps and Site Reliability Engineering (SRE) unite application build automation with production systems reliability so software commits progress from version-control pull requests through automated unit/security gates into zero-downtime production deployments.\n\nDay-to-day responsibilities span authoring Continuous Integration and Continuous Delivery (CI/CD) workflows, codifying declarative cloud infrastructure, orchestrating container clusters, instrumenting latency/error telemetry, and running blameless incident response alongside platform and product squads.',
        bullets: [
          'Core mission: reproducible CI/CD build-test-release pipelines, declarative infrastructure, and production uptime',
          'Deployment patterns: blue-green cutovers, progressive canary rollouts, feature flags, and automated rollback',
          'Adjacent engineering titles: Site Reliability Engineer (SRE), Platform Engineer, Build and Release Engineer, DevSecOps Engineer',
        ],
        sourceUrls: ['https://www.cncf.io/training/certification/'],
      },
      {
        headingEn: 'Technical stack: POSIX internals, GitOps, OCI containers, Kubernetes, IaC, and observability',
        bodyEn:
          'Production DevOps hinges on composable open-source and cloud-native tooling rather than GUI administration. Engineers work fluently with Linux kernel/systemd/networking internals (processes, cgroups, namespaces, DNS, TLS, iptables), Bash and Python/Go automation scripts, Git branching workflows, and CI runners (such as GitHub Actions, GitLab CI, or Jenkins).\n\nWorkloads package into Open Container Initiative (OCI) Docker images scheduled onto Kubernetes clusters via Helm charts and GitOps controllers (Argo CD or Flux), provisioned reproducibly through Infrastructure-as-Code (Terraform/OpenTofu and Ansible), and monitored against Service-Level Objectives (SLOs) and error budgets using Prometheus, Grafana, and OpenTelemetry traces.',
        bullets: [
          'OS and scripting: Linux POSIX shell, networking/TLS debugging, Git workflows, Bash and Python/Go automation',
          'Containers and orchestration: multi-stage Docker/OCI builds, Kubernetes pods/Ingress/RBAC, Helm, and GitOps reconciliation',
          'Declarative provisioning: Terraform/OpenTofu state management, Ansible playbooks, and secrets/SBOM vulnerability scanning',
          'Observability telemetry: Prometheus metrics, Grafana alerting, OpenTelemetry distributed traces, and SLO error budgets',
        ],
        sourceUrls: ['https://www.cncf.io/training/certification/', 'https://aws.amazon.com/certification/'],
      },
      {
        headingEn: 'Academic preparation via SWAYAM/NPTEL and lateral entry routes in India',
        bodyEn:
          'Indian universities rarely confer a standalone undergraduate degree titled DevOps; hiring pipelines recruit B.Tech./B.E., MCA, BCA, and M.Sc. computing graduates into junior Platform/SRE, Backend Software, Build-Release, or Linux/NOC Engineering roles where engineers take ownership of deployment automation.\n\nUndergraduate students can reinforce operating-system kernels, TCP/IP protocols, distributed systems, and software-testing theory at zero lecture cost through Ministry of Education NPTEL and SWAYAM modules on swayam.gov.in, pairing coursework with self-hosted Kubernetes/CI homelabs on public Git repositories.',
        bullets: [
          'Typical campus entry: junior SRE/Platform tracks or lateral transition from backend software, QA automation, or Linux operations',
          'Zero-cost theory baseline: NPTEL/SWAYAM courses in Operating Systems, Computer Networks, and Software Engineering (swayam.gov.in)',
          'Portfolio proof: public repositories showing containerized microservices, Terraform modules, CI checks, and monitoring dashboards',
        ],
        sourceUrls: ['https://swayam.gov.in/'],
      },
      {
        headingEn: 'Performance-based CNCF Kubernetes exams and AWS / Microsoft DevOps credentials',
        bodyEn:
          'Hands-on vendor-neutral and hyperscaler certifications benchmark concrete operational fluency when paired with real repositories. The Cloud Native Computing Foundation (cncf.io/training/certification/) administers live command-line performance exams — Certified Kubernetes Administrator (CKA), Certified Kubernetes Application Developer (CKAD), and Certified Kubernetes Security Specialist (CKS), plus entry-level KCNA.\n\nOn managed cloud platforms, Amazon Web Services offers AWS Certified DevOps Engineer — Professional (aws.amazon.com/certification/), and Microsoft offers Microsoft Certified: DevOps Engineer Expert / AZ-400 (learn.microsoft.com/en-us/credentials/certifications/). Because exam domains, proctoring rules, retake policies, and USD/INR vouchers change periodically, verify active blueprints directly on those official portals.',
        bullets: [
          'CNCF live-terminal exams (cncf.io/training/certification/): CKA, CKAD, and CKS (plus foundational KCNA)',
          'AWS track (aws.amazon.com/certification/): AWS Certified DevOps Engineer — Professional',
          'Microsoft track (learn.microsoft.com/en-us/credentials/certifications/): DevOps Engineer Expert (Exam AZ-400)',
        ],
        sourceUrls: [
          'https://www.cncf.io/training/certification/',
          'https://aws.amazon.com/certification/',
          'https://learn.microsoft.com/en-us/credentials/certifications/',
        ],
      },
      {
        headingEn: 'Sequencing hands-on labs and realistic hiring expectations',
        bodyEn:
          'Progress sequentially: master Linux command-line diagnostics, TCP/IP, Git, and Python/Bash first; containerize a two-tier web service with automated unit/lint/security CI gates second; provision its network and Kubernetes cluster declaratively with IaC and Prometheus/Grafana alerts third.\n\nNo bootcamp or certificate promises an SRE or DevOps job offer — technical interviews probe live troubleshooting of broken containers, failing CI runners, DNS/TLS misconfigurations, and Terraform drift. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on cncf.io, aws.amazon.com, learn.microsoft.com, and swayam.gov.in.',
        sourceUrls: [
          'https://www.cncf.io/training/certification/',
          'https://swayam.gov.in/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Indian universities offer a separate AICTE degree for DevOps Engineering?',
        answerEn:
          'DevOps is an operational engineering discipline rather than a separate statutory degree; practitioners typically study B.Tech./B.E., BCA, or MCA computing fundamentals (supplemented by NPTEL/SWAYAM modules on swayam.gov.in) and build hands-on CI/CD, Linux, container, and IaC projects.',
        sourceUrls: ['https://swayam.gov.in/'],
      },
      {
        questionEn: 'How much programming and scripting does a DevOps or SRE role require?',
        answerEn:
          'Engineers write POSIX shell scripts, Python or Go automation utilities, YAML/HCL declarative manifests (Kubernetes, GitHub Actions, Terraform), and automated test/deployment hooks daily, alongside reading application stack traces during outages.',
        sourceUrls: ['https://www.cncf.io/training/certification/'],
      },
      {
        questionEn: 'How does CNCF CKA/CKAD testing differ from multiple-choice cloud exams?',
        answerEn:
          'CKA, CKAD, and CKS on cncf.io/training/certification/ are proctored live-terminal performance exams where candidates debug and configure real Kubernetes clusters from the command line, complementing role-based credentials on aws.amazon.com/certification/ and learn.microsoft.com.',
        sourceUrls: [
          'https://www.cncf.io/training/certification/',
          'https://aws.amazon.com/certification/',
          'https://learn.microsoft.com/en-us/credentials/certifications/',
        ],
      },
      {
        questionEn: 'How can a final-year student demonstrate DevOps readiness without prior production employment?',
        answerEn:
          'Publish an end-to-end repository featuring a containerized service, automated CI tests and container vulnerability scans, declarative Terraform/Helm deployment manifests, Prometheus/Grafana SLO dashboards, and clear architecture runbooks.',
        sourceUrls: ['https://www.cncf.io/training/certification/', 'https://swayam.gov.in/'],
      },
    ],
  },

  'mba-in-business-analytics': {
    descriptionEn:
      'MBA and PGP in Business Analytics in India — econometrics, linear optimisation, SQL/BI decision modelling, causal experimentation, MBA vs M.Tech/M.Sc. Data Science comparison, and CAT (iimcat.ac.in / iima.ac.in) checks.',
    sections: [
      {
        headingEn: 'Quantitative management decision-making in MBA / PGDM Business Analytics',
        bodyEn:
          'An MBA (or IIM Post Graduate Programme / PGDM) specializing in Business Analytics merges first-year core functional management — corporate finance, microeconomics, cost accounting, marketing strategy, and supply-chain operations — with statistical inference, mathematical optimisation, and structured commercial data modelling.\n\nOffered either as a dedicated two-year analytics cohort or as a second-year elective concentration across Indian management schools (such as IIM campuses and peer AICTE/university B-schools; inspect programme structures on iima.ac.in), the curriculum trains managers to translate ambiguous P&L trade-offs into testable quantitative decisions.',
        sourceUrls: ['https://www.iima.ac.in', 'https://iimcat.ac.in'],
      },
      {
        headingEn: 'Core quantitative methods, optimisation, and analytics modules taught',
        bodyEn:
          'Alongside case-method leadership and accounting foundations, Business Analytics coursework centres on applied statistical and operations-research toolkits tailored to enterprise datasets:',
        bullets: [
          'Probability distributions, hypothesis testing, multivariate regression, and time-series econometrics',
          'Linear, integer, and network optimisation plus Monte Carlo risk simulation in spreadsheet and solver environments',
          'Relational SQL querying, dimensional data warehousing schemas, and interactive BI executive dashboarding',
          'Supervised classification/forecasting (churn, credit scoring, demand planning) and A/B causal experimentation',
          'Domain vertical labs: dynamic revenue pricing, omni-channel attribution, supply-chain inventory, and risk analytics',
        ],
        sourceUrls: ['https://www.iima.ac.in'],
      },
      {
        headingEn: 'Commercial functions where Business Analytics graduates contribute',
        bodyEn:
          'Enterprises deploy analytics-trained MBA graduates at the boundary between technical data-engineering teams and revenue/operations owners. The functional examples below illustrate typical problem spaces without implying assured placement or compensation figures:',
        bullets: [
          'Commercial strategy and revenue-management teams running price-elasticity and promotion-lift experiments',
          'Product management and growth analytics diagnosing funnel conversion, cohort retention, and feature adoption',
          'Supply-chain, procurement, and logistics planning optimizing multi-echelon safety stock and routing',
          'Retail banking, fintech, and insurance portfolio teams evaluating credit-underwriting scorecards and delinquency risk',
          'Management-consulting practices executing data-backed market-sizing, operational turnaround, and M&A due diligence',
        ],
        sourceUrls: ['https://www.iima.ac.in'],
      },
      {
        headingEn: 'MBA Business Analytics vs M.Tech. / M.Sc. Data Science and Machine Learning',
        bodyEn:
          'Applicants frequently weigh an MBA in Business Analytics against an M.Tech. or M.Sc. in Data Science. M.Tech./M.Sc. Data Science programmes emphasize algorithmic complexity, deep-learning neural architectures, distributed Spark/cloud engineering, and production MLOps deployment.\n\nBy contrast, MBA Business Analytics prioritizes commercial problem framing, capital-allocation ROI, experiment governance, stakeholder persuasion, and cross-functional P&L ownership using Python/R/SQL alongside managerial case studies. Compare semester credit tables and prerequisite mathematics directly on each target school’s official domain before choosing.',
        sourceUrls: ['https://www.iima.ac.in', 'https://iimcat.ac.in'],
      },
      {
        headingEn: 'CAT admission mechanics and pre-application curriculum verification',
        bodyEn:
          'Admission to national Indian MBA/PGP Business Analytics tracks flows primarily through the Common Admission Test (CAT, iimcat.ac.in — where a CAT scorecard remains valid until 31 December of the following calendar year per the CAT Information Bulletin), supplemented at individual B-schools by Quantitative/Written Ability Tests, Personal Interviews, academic diversity/work-experience weights, or institution-specific management tests.\n\nNo specialization promises campus recruitment outcomes or salary slabs. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on iimcat.ac.in and iima.ac.in.',
        sourceUrls: ['https://iimcat.ac.in', 'https://www.iima.ac.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does an MBA in Business Analytics differ from an M.Sc. or M.Tech. in Data Science?',
        answerEn:
          'MBA Business Analytics pairs core management disciplines (finance, marketing, operations, strategy) with econometrics, SQL/BI, and decision optimisation, whereas M.Tech./M.Sc. Data Science delves deeper into software engineering, deep-learning algorithms, and production ML infrastructure.',
        sourceUrls: ['https://www.iima.ac.in'],
      },
      {
        questionEn: 'Is prior software-development experience mandatory for MBA Business Analytics tracks?',
        answerEn:
          'Prerequisites vary by B-school: several general MBA analytics concentrations teach SQL, R/Python, and statistical modelling from scratch during Term 1, whereas dedicated specialist PGP-Business Analytics cohorts may stipulate Class 12/undergraduate mathematics or work-experience preferences — verify each school’s official brochure.',
        sourceUrls: ['https://www.iima.ac.in', 'https://iimcat.ac.in'],
      },
      {
        questionEn: 'Does choosing a Business Analytics specialization assure a data-scientist or consulting offer?',
        answerEn:
          'No. No MBA concentration promises a specific job title, recruiter shortlist, or pay package; hiring depends on individual quantitative fluency, case/SQL interviews, prior profile, and market demand.',
        sourceUrls: ['https://www.iima.ac.in'],
      },
      {
        questionEn: 'Which national entrance test anchors admission to IIM and top Indian MBA Business Analytics programmes?',
        answerEn:
          'IIMs (including programmes detailed on iima.ac.in and sister IIM portals) and numerous Indian management institutes shortlist candidates via CAT (iimcat.ac.in), followed by institute-specific written assessments and interviews.',
        sourceUrls: ['https://iimcat.ac.in', 'https://www.iima.ac.in'],
      },
    ],
  },

  'sociology-courses-and-careers': {
    descriptionEn:
      'B.A. (Hons.) and M.A. Sociology in India — sociological theory, ethnographic fieldwork and household survey methods, NTA CUET-UG / DU CSAS entry, NTA UGC-NET Sociology, and social-impact research careers.',
    sections: [
      {
        headingEn: 'Scope of Sociology: social structures, kinship, demography, and institutional change',
        bodyEn:
          'Undergraduate Sociology investigates how human collectives organize kinship and household networks, agrarian and urban livelihoods, labour markets, educational stratification, demographic transitions, civic governance, and digital communication through systematic empirical evidence.\n\nAcross Indian central and state universities (including four-year NEP FYUP B.A. Honours frameworks), Sociology syllabi weave classical and contemporary social theory together with quantitative survey statistics, ethnographic fieldwork practicums, and thematic papers on rural-urban transformation in India. Inspect semester paper lists directly on target university portals such as admission.uod.ac.in.',
        sourceUrls: ['https://admission.uod.ac.in/'],
      },
      {
        headingEn: 'NTA CUET (UG) subject mapping, DU CSAS allocation, and state university routes',
        bodyEn:
          'Admission to B.A. (Hons.) Sociology across central universities — such as the University of Delhi’s Common Seat Allocation System (CSAS) on admission.uod.ac.in — relies on NTA’s Common University Entrance Test (CUET UG, cuet.nta.nic.in, whose score applies strictly to that single admission year), matching one required language paper with three Class-12 domain papers according to university-published subject matrices.\n\nApplicants from Humanities, Science, and Commerce backgrounds alike generally qualify provided their CUET (UG) papers mirror subjects cleared in Class 12 (where mandated by the admitting university), while non-CUET state and autonomous colleges publish independent board-merit or institutional notifications.',
        sourceUrls: ['https://cuet.nta.nic.in/', 'https://admission.uod.ac.in/'],
      },
      {
        headingEn: 'Ethnographic fieldwork, household survey sampling, and objective social inquiry',
        bodyEn:
          'Sociological training builds dual methodological rigour: qualitative participant observation, ethnographic field-note coding, and semi-structured key-informant interviewing paired with probability sampling design, structured household questionnaires, cross-tabulation, and secondary microdata analysis (such as Census and large-scale socio-economic survey datasets).\n\nThroughout fieldwork and seminar writing, academic sociology analyses diverse communities and institutions with strict empirical neutrality, research-ethics consent protocols, and zero stereotyping or value judgment.',
        sourceUrls: ['https://admission.uod.ac.in/'],
      },
      {
        headingEn: 'M.A. Sociology, MSW / Demography progression, and NTA UGC-NET Sociology',
        bodyEn:
          'Honours graduates commonly progress into M.A. Sociology, Master of Social Work (MSW), Population and Demographic Studies, Development Studies, Urban Policy, Media Studies, or three-year LL.B. / MBA tracks.\n\nMaster’s students and graduates pursuing doctoral research or university teaching sit NTA’s UGC-NET in Sociology (ugcnet.nta.nic.in), which partitions qualifiers across three UGC categories: Junior Research Fellowship (JRF, valid three years from the JRF Award Letter issue date) plus Assistant Professor eligibility, Assistant Professor eligibility (lifetime validity) plus one-year Ph.D. admission marks, or one-year Ph.D.-admission marks only.',
        sourceUrls: ['https://ugcnet.nta.nic.in/'],
      },
      {
        headingEn: 'Applied social-impact M&E, consumer ethnography, policy research, and verify notice',
        bodyEn:
          'Trained sociologists work across development-sector Monitoring, Evaluation, and Learning (MEL) units, CSR baseline/endline impact assessments, UX and qualitative consumer-insights agencies, demographic and public-health survey organisations, human-resources analytics, journalism, and civil-services preparation.\n\nIndividual career trajectories reflect field-research portfolios, statistical software skills, internships, and postgraduate study — no degree assures a particular job offer. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on cuet.nta.nic.in, admission.uod.ac.in, and ugcnet.nta.nic.in.',
        sourceUrls: [
          'https://cuet.nta.nic.in/',
          'https://admission.uod.ac.in/',
          'https://ugcnet.nta.nic.in/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Class 12 Science or Commerce students apply for B.A. (Hons.) Sociology through CUET (UG)?',
        answerEn:
          'Yes. Central universities such as the University of Delhi (admission.uod.ac.in) generally welcome Science, Commerce, and Humanities Class 12 students into B.A. (Hons.) Sociology provided they sit the required language and Class-12-mapped domain papers in NTA CUET (UG) (cuet.nta.nic.in).',
        sourceUrls: ['https://cuet.nta.nic.in/', 'https://admission.uod.ac.in/'],
      },
      {
        questionEn: 'How do central universities allot B.A. Sociology seats after CUET (UG) results?',
        answerEn:
          'Qualifiers register separately on each target university’s admission portal — for example DU’s CSAS portal at admission.uod.ac.in — using their CUET (UG) application number to submit ordered college-and-programme preferences.',
        sourceUrls: ['https://cuet.nta.nic.in/', 'https://admission.uod.ac.in/'],
      },
      {
        questionEn: 'What research methods differentiate undergraduate Sociology from purely textual humanities degrees?',
        answerEn:
          'Sociology combines social theory with primary empirical data collection — participant observation, ethnographic interviewing, probability survey sampling, questionnaire design, and socio-economic dataset analysis, applicable across CSR/NGO M&E, UX research, and policy think tanks.',
        sourceUrls: ['https://admission.uod.ac.in/'],
      },
      {
        questionEn: 'How does NTA UGC-NET in Sociology govern JRF, Assistant Professor, and Ph.D. eligibility?',
        answerEn:
          'Master’s finalists and graduates sit UGC-NET Sociology on ugcnet.nta.nic.in; Assistant Professor eligibility carries lifetime validity, Category-2/3 NET Ph.D. marks remain valid one year from declaration, and a JRF offer holds three years from JRF Award Letter issuance.',
        sourceUrls: ['https://ugcnet.nta.nic.in/'],
      },
    ],
  },

  'how-to-become-an-irs-officer': {
    descriptionEn:
      'Indian Revenue Service career pathway via UPSC CSE (upsc.gov.in) — IRS (Income Tax) under CBDT (incometax.gov.in) vs IRS (Customs and Indirect Taxes) under CBIC (cbic.gov.in), NADT and NACIN probationer academies.',
    sections: [
      {
        headingEn: 'Fiscal mandate of the Indian Revenue Service across CBDT and CBIC',
        bodyEn:
          'Functioning under the Department of Revenue, Ministry of Finance, the Indian Revenue Service (IRS) constitutes the Union Government’s Group A civil-service leadership responsible for statutory tax administration, fiscal compliance, cross-border tariff enforcement, and economic-offence investigation.\n\nThe service comprises two separate functional cadres: IRS (Income Tax), governed by the Central Board of Direct Taxes (CBDT, incometax.gov.in) for corporate/personal income taxation, faceless assessment, international transfer pricing, and tax-evasion investigation; and IRS (Customs and Indirect Taxes), governed by the Central Board of Indirect Taxes and Customs (CBIC, cbic.gov.in) for Central GST (CGST) commissionerates, seaport/airport/land-border Customs clearance, anti-smuggling enforcement, and GST intelligence.',
        sourceUrls: ['https://www.incometax.gov.in/', 'https://www.cbic.gov.in/'],
      },
      {
        headingEn: 'Recruitment via UPSC Civil Services Examination (CSE) and DAF cadre preference',
        bodyEn:
          'Neither CBDT nor CBIC holds a standalone officer entrance exam; both IRS (IT) and IRS (C&IT) recruit directly through the annual three-stage Civil Services Examination (CSE) administered by the Union Public Service Commission (upsc.gov.in).\n\nCandidates clear the objective Preliminary screening papers (GS Paper-I merit plus qualifying CSAT Paper-II), write nine descriptive Main Examination papers (qualifying languages, Essay, four General Studies papers, and two Optional-subject papers), and appear before the UPSC Personality Test board, with final allotment to IRS (IT) or IRS (C&IT) determined by composite Mains-plus-Interview rank, category vacancy allocation, and the service order locked in the Detailed Application Form (DAF).',
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        headingEn: 'UPSC CSE statutory citizenship, any-stream graduation, and attempt caps',
        bodyEn:
          'IRS allotment does not stipulate a B.Com., CA, Economics, or LL.B. background — a bachelor’s degree in any recognised university discipline (arts, engineering, medicine, pure science, commerce, or law) satisfies UPSC’s academic threshold, and final-year undergraduates may sit CSE Prelims subject to furnishing degree proof by the Mains cut-off stipulated in the annual gazette notice.\n\nApplicants must satisfy UPSC’s Indian citizenship / notified nationality rules for IRS Group A services, physical/medical standards published in the CSE Gazette Notification, and category-specific age ceilings and cumulative CSE attempt caps on upsc.gov.in.',
        bullets: [
          'Nationality: Indian citizen or eligible category exactly as defined for IRS in the UPSC CSE Gazette Notification',
          'Academic degree: graduation in any discipline from a statutory/recognised university (no commerce/tax prerequisite)',
          'Age window, cumulative attempt limits, and medical standards: governed strictly by annual rules on upsc.gov.in',
        ],
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        headingEn: 'Probationer training at NADT Nagpur vs NACIN and field commissionerate postings',
        bodyEn:
          'Following the common Civil Services Foundation Course, IRS Officer Trainees diverge to specialized fiscal academies aligned with their allotted board. IRS (Income Tax) probationers undergo intensive induction at the National Academy of Direct Taxes (NADT) in Nagpur covering Income-tax statutes, corporate financial accounting, digital tax forensics, international taxation treaties, and Investigation Wing procedures (incometax.gov.in).\n\nIRS (Customs and Indirect Taxes) probationers train at the National Academy of Customs, Indirect Taxes and Narcotics (NACIN) across CGST law, Customs Tariff classification, World Customs Organization trade-facilitation protocols, border cargo risk-management, and anti-narcotics/anti-smuggling enforcement (cbic.gov.in), before assuming Assistant Commissioner charges across field commissionerates, DGGI/DRI intelligence units, or Ministry of Finance deputations.',
        sourceUrls: [
          'https://upsc.gov.in/',
          'https://www.incometax.gov.in/',
          'https://www.cbic.gov.in/',
        ],
      },
      {
        headingEn: 'CSE syllabus preparation and verifying official Gazette notifications',
        bodyEn:
          'Preparation follows the full UPSC CSE blueprint — mastering NCERT and standard polity, macroeconomic/fiscal budget analysis, ethics, and an analytical Optional subject while practising timed descriptive answer-writing and reading Union Budget / Economic Survey releases.\n\nNo coaching programme assures a UPSC rank or specific IRS branch allocation. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on upsc.gov.in, incometax.gov.in, and cbic.gov.in.',
        sourceUrls: [
          'https://upsc.gov.in/',
          'https://www.incometax.gov.in/',
          'https://www.cbic.gov.in/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UPSC or the Ministry of Finance conduct a separate entrance test for IRS officers?',
        answerEn:
          'No. Both IRS (Income Tax) and IRS (Customs and Indirect Taxes) Group A cadres are recruited exclusively through the annual UPSC Civil Services Examination (upsc.gov.in) based on CSE merit rank and DAF service preferences.',
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        questionEn: 'How do the statutory mandates of IRS (IT) and IRS (Customs and Indirect Taxes) differ?',
        answerEn:
          'IRS (Income Tax) operates under CBDT (incometax.gov.in) administering direct corporate/personal income taxes and tax-evasion investigations, whereas IRS (C&IT) operates under CBIC (cbic.gov.in) administering Central GST, border/port Customs tariffs, and anti-smuggling/GST intelligence.',
        sourceUrls: ['https://www.incometax.gov.in/', 'https://www.cbic.gov.in/'],
      },
      {
        questionEn: 'Are engineering, humanities, or medical graduates eligible for the Indian Revenue Service without commerce degrees?',
        answerEn:
          'Yes. Any bachelor’s degree from a recognised university satisfies UPSC CSE academic eligibility; specialized accounting, direct-tax, and GST/Customs jurisprudence are taught during probation at NADT or NACIN.',
        sourceUrls: ['https://upsc.gov.in/'],
      },
      {
        questionEn: 'Which academies train newly inducted IRS Officer Trainees?',
        answerEn:
          'After the common Foundation Course, IRS (Income Tax) probationers train at the National Academy of Direct Taxes (NADT, Nagpur), while IRS (Customs and Indirect Taxes) probationers train at the National Academy of Customs, Indirect Taxes and Narcotics (NACIN).',
        sourceUrls: ['https://www.incometax.gov.in/', 'https://www.cbic.gov.in/'],
      },
      {
        questionEn: 'Where are annual IRS (IT) and IRS (C&IT) vacancy counts published?',
        answerEn:
          'Service-wise and category-wise vacancy tables change every year and are notified officially through UPSC Civil Services Examination Gazette releases and DoPT cadre allocations — check upsc.gov.in directly.',
        sourceUrls: ['https://upsc.gov.in/'],
      },
    ],
  },

  'snap-exam-guide': {
    descriptionEn:
      'Symbiosis National Aptitude Test (SNAP) on snaptest.org — SIU Pune (siu.edu.in) CBT blueprint, multi-sitting best-score retention rules, separate institute-programme fee registration, and GE-PI selection.',
    sections: [
      {
        headingEn: 'SNAP role across Symbiosis International (Deemed University) MBA cohorts',
        bodyEn:
          'Administered by Symbiosis International (Deemed University), Pune (siu.edu.in), the Symbiosis National Aptitude Test (SNAP, snaptest.org) serves as the mandatory national computer-based entrance filter for two-year residential and specialist MBA programmes across SIU’s constituent management institutes in Pune, Bengaluru, Nashik, Hyderabad, Noida, and Nagpur.\n\nClearing SNAP represents Stage-1 shortlisting only; every constituent Symbiosis B-school independently shortlists SNAP percentiles for its own Stage-2 Group Exercise and Personal Interaction (GE-PI) rounds.',
        sourceUrls: ['https://www.snaptest.org/', 'https://www.siu.edu.in/'],
      },
      {
        headingEn: 'SNAP speed-oriented CBT sections and multi-sitting best-score framework',
        bodyEn:
          'SNAP runs as a compact, non-adaptive, speed-intensive objective Computer-Based Test partitioned across three aptitude domains: General English (Reading Comprehension, Verbal Reasoning, and Verbal Ability), Analytical and Logical Reasoning, and Quantitative, Data Interpretation, and Data Sufficiency, with fractional negative marking deducted for incorrect responses.\n\nIn recent admission seasons on snaptest.org, SIU has scheduled up to three separate December CBT test dates: candidates who register for multiple sittings have their highest raw/percentile performance automatically retained for merit calculation without cross-sitting penalty — confirm the current season’s exact sitting count, total questions, minute limit, and per-item scoring directly in the live SNAP test bulletin on snaptest.org.',
        bullets: [
          'Testing authority: Symbiosis International (Deemed University), Pune via snaptest.org',
          'Three CBT domains: General English; Analytical and Logical Reasoning; Quantitative, DI, and Data Sufficiency',
          'Objective MCQ format with fractional negative marking (no on-screen sectional timer lock unless notified)',
          'Check snaptest.org for current-cycle December sitting options and highest-score retention rules',
        ],
        sourceUrls: ['https://www.snaptest.org/'],
      },
      {
        headingEn: 'Undergraduate percentage norms, final-year provisionals, and AIU foreign equivalence',
        bodyEn:
          'General-category applicants require a bachelor’s degree from any statutory university or institution of national importance meeting SIU’s minimum aggregate mark threshold (customarily 50 percent, with statutory relaxation to 45 percent for Scheduled Caste and Scheduled Tribe applicants — verify programme-specific prerequisites such as engineering graduation for operations/technology tracks on snaptest.org).\n\nFinal-year undergraduates awaiting final-semester transcripts may sit SNAP provisionally subject to meeting degree-completion deadlines, while candidates holding overseas bachelor’s degrees or applying as foreign nationals/NRIs/OCIs must satisfy Association of Indian Universities (AIU) equivalence and Symbiosis Centre for International Education rules on siu.edu.in.',
        sourceUrls: ['https://www.snaptest.org/', 'https://www.siu.edu.in/'],
      },
      {
        headingEn: 'Mandatory two-step registration: SNAP test fee plus individual SIU programme forms',
        bodyEn:
          'The single most common procedural mistake among SNAP takers is paying the SNAP exam fee on snaptest.org without registering separately for target constituent institutes and MBA programmes. Each Symbiosis management institute enforces its own programme-registration fee and closing deadline — which frequently falls BEFORE the SNAP CBT test dates.\n\nOnce SNAP percentiles release, only those institute-programme combinations you paid for prior to their individual cut-offs consider your score for Stage-2 Group Exercise (GE) and Personal Interaction (PI) shortlists (verify composite SNAP-plus-GE-PI weightage tables on each constituent institute’s official siu.edu.in subdomain, and note that no coaching class or percentile assures admission).',
        sourceUrls: ['https://www.snaptest.org/', 'https://www.siu.edu.in/'],
      },
      {
        headingEn: 'Official Symbiosis portals for calendar, mock interface, and verification',
        bodyEn:
          'Per-test registration charges, per-programme application fees, official SNAP mock-test links, admit-card download windows, and participating SIU MBA intake tables update every autumn exclusively on snaptest.org and siu.edu.in.\n\nThis guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on snaptest.org and siu.edu.in.',
        sourceUrls: ['https://www.snaptest.org/', 'https://www.siu.edu.in/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university administers the SNAP entrance test and accepts its scores?',
        answerEn:
          'Symbiosis International (Deemed University), Pune (siu.edu.in) conducts SNAP via snaptest.org exclusively for admission to postgraduate MBA programmes at SIU’s constituent management institutes.',
        sourceUrls: ['https://www.snaptest.org/', 'https://www.siu.edu.in/'],
      },
      {
        questionEn: 'If I pay the SNAP test fee, am I automatically considered by every Symbiosis MBA campus?',
        answerEn:
          'No. Alongside the SNAP exam fee, you must select and pay separate programme-registration fees for each targeted Symbiosis institute before that institute’s individual closing date on snaptest.org.',
        sourceUrls: ['https://www.snaptest.org/'],
      },
      {
        questionEn: 'Are final-year undergraduate students permitted to sit SNAP?',
        answerEn:
          'Yes, final-year bachelor’s students may appear provisionally provided they furnish final degree proof meeting the minimum aggregate percentage within SIU’s stipulated verification deadline on snaptest.org.',
        sourceUrls: ['https://www.snaptest.org/'],
      },
      {
        questionEn: 'How are scores counted if a candidate sits multiple SNAP test dates in one admission cycle?',
        answerEn:
          'When SIU offers multiple SNAP sittings in a cycle, the candidate’s highest score across attempted sittings is retained for Stage-2 shortlisting without penalty — confirm the active year’s multi-attempt clause on snaptest.org.',
        sourceUrls: ['https://www.snaptest.org/'],
      },
    ],
  },

  'how-to-apply-for-an-education-loan': {
    descriptionEn:
      'Step-by-step education-loan execution in India — CELAF submission on vidyalakshmi.co.in, collateral-free QHEI routing on pmvidyalaxmi.co.in, co-borrower KYC/ITR underwriting packet, sanction-letter audit, and semester-tranche disbursement.',
    sections: [
      {
        headingEn: 'Pre-application step: computing net borrowing against the official fee demand schedule',
        bodyEn:
          'Retail bank underwriting for higher-education credit starts once you hold a provisional seat-allotment or university offer letter paired with the registrar’s itemized semester-wise fee schedule (tuition, hostel accommodation, mess charges, library/laboratory deposits, caution money, and essential study equipment).\n\nSubtract confirmed scholarships, fee waivers, and planned family margin contribution first so you request only the net principal needed — minimizing simple-interest accrual during study years. All rate benchmarks, margin ratios, and sanction caps rest with licensed lenders and government scheme portals.',
        sourceUrls: ['https://www.vidyalakshmi.co.in', 'https://www.education.gov.in'],
      },
      {
        headingEn: 'Route A — Multi-bank CELAF filing on the Vidya Lakshmi portal',
        bodyEn:
          'Developed jointly under the Ministry of Finance, the Department of Higher Education (education.gov.in), and the Indian Banks’ Association (IBA) — and hosted by Protean eGov Technologies at vidyalakshmi.co.in — the Vidya Lakshmi Portal provides a single-window digital application desk across participating scheduled commercial banks.\n\nApplicants create a student login, complete the IBA-standardised Common Education Loan Application Form (CELAF) once, filter bank loan schemes by domestic/abroad study and requested principal slab, route that single CELAF simultaneously to multiple chosen bank branches, and monitor document queries or sanction updates inside the portal dashboard.',
        bullets: [
          'Open a verified student account on vidyalakshmi.co.in and complete the single IBA-prescribed CELAF',
          'Filter participating public-sector and private bank products by study location and loan slab',
          'Route one CELAF to multiple bank branches simultaneously without re-typing application data',
          'Respond to branch credit-officer document remarks directly via your Vidya Lakshmi status dashboard',
        ],
        sourceUrls: ['https://www.vidyalakshmi.co.in'],
      },
      {
        headingEn: 'Route B — PM-Vidyalaxmi QHEI scheme portal and direct bank digital underwriting',
        bodyEn:
          'Students securing merit-based admission into notified Quality Higher Education Institutions (QHEIs) published by the Department of Higher Education (education.gov.in) should check the dedicated PM-Vidyalaxmi platform at pmvidyalaxmi.co.in, which processes collateral-free, third-party-guarantor-free education loans alongside central credit-cover and income-linked interest-subvention benefits.\n\nApplicants targeting non-QHEI programmes or bespoke secured/overseas loan structures may also apply directly via a public-sector, private, regional rural, or scheduled cooperative bank’s branch desk; in every channel, the lending bank performs independent credit appraisal.',
        sourceUrls: ['https://pmvidyalaxmi.co.in', 'https://www.education.gov.in'],
      },
      {
        headingEn: 'Assembling the student and parental co-borrower underwriting dossier',
        bodyEn:
          'Incomplete co-borrower paperwork is the leading cause of delayed loan sanctions ahead of semester fee deadlines. Credit officers typically verify two parallel folders — the student’s academic/admission proof and the parent or guardian co-applicant’s KYC, credit-bureau history, and income documentation — adding legal title, encumbrance, and approved-valuer reports only when the requested principal exceeds unsecured scheme thresholds:',
        bullets: [
          'Admission folder: seat-allotment/offer letter, entrance scorecard, and signed semester-wise institutional fee schedule',
          'Student KYC and academics: PAN, Aadhaar, address proof, passport (if studying abroad), and Class 10/12/degree mark sheets',
          'Co-borrower financial folder: PAN/Aadhaar, recent bank-account statements, salary slips/Form-16/ITR filings, or revenue-authority income certificate (required for central interest-subvention claims)',
          'Security packet (only above unsecured/collateral-free limits): registered property title chain, non-encumbrance certificate, or pledged fixed-deposit/LIC receipts',
        ],
        sourceUrls: ['https://www.vidyalakshmi.co.in', 'https://pmvidyalaxmi.co.in'],
      },
      {
        headingEn: 'Auditing the sanction letter, moratorium interest rules, and direct-to-registrar tranches',
        bodyEn:
          'Before executing a loan agreement, review every clause of the bank’s written Sanction Letter: external benchmark floating rate (EBLR/repo-linked rate plus spread), borrower margin-money share on each tranche, processing or legal/valuation deductions, simple-interest servicing discounts during the moratorium window (course duration plus the stipulated post-study grace months), prepayment zero-penalty terms, and EMI tenure.\n\nDisbursement rarely transfers as a lump sum to the student; instead, you submit each semester’s university demand invoice so the branch remits tuition directly to the institution’s account (or hostel/vendor account). This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on vidyalakshmi.co.in, pmvidyalaxmi.co.in, and education.gov.in.',
        sourceUrls: [
          'https://www.vidyalakshmi.co.in',
          'https://pmvidyalaxmi.co.in',
          'https://www.education.gov.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the CELAF form on vidyalakshmi.co.in prevent duplicate paperwork across banks?',
        answerEn:
          'CELAF is the Indian Banks’ Association Common Education Loan Application Form hosted on vidyalakshmi.co.in; filling it once allows you to transmit identical loan applications to multiple participating banks and track branch decisions from one dashboard.',
        sourceUrls: ['https://www.vidyalakshmi.co.in'],
      },
      {
        questionEn: 'How does pmvidyalaxmi.co.in differ from the older Vidya Lakshmi portal?',
        answerEn:
          'pmvidyalaxmi.co.in is the Government of India’s dedicated digital platform for collateral-free, guarantor-free loans and notified interest-subvention support for students admitted to listed Quality Higher Education Institutions (QHEIs), whereas vidyalakshmi.co.in aggregates general IBA bank loan schemes.',
        sourceUrls: ['https://pmvidyalaxmi.co.in', 'https://www.vidyalakshmi.co.in'],
      },
      {
        questionEn: 'Can a bank disburse an education loan before I receive an official admission or allotment letter?',
        answerEn:
          'While select private/public lenders issue conditional pre-admission assessment letters for overseas visa proof, final loan sanction and tranche disbursement require a confirmed institutional admission/allotment letter and official fee demand schedule.',
        sourceUrls: ['https://www.vidyalakshmi.co.in'],
      },
      {
        questionEn: 'Does submitting an application on Vidya Lakshmi or PM-Vidyalaxmi assure loan approval?',
        answerEn:
          'No. Portal submission routes your file to the chosen bank, which independently evaluates course/institution eligibility, co-borrower credit/KYC checks, and scheme rules before issuing or declining a sanction letter.',
        sourceUrls: ['https://www.vidyalakshmi.co.in', 'https://pmvidyalaxmi.co.in'],
      },
    ],
  },

  'courses-after-12th-pcb': {
    descriptionEn:
      'Undergraduate degree map after Class 12 Physics, Chemistry, and Biology (PCB) in India — NTA NEET-UG clinical degrees (MBBS, BDS, AYUSH, BVSc) alongside non-NEET pharmacy, agriculture, allied-health, and bioscience honours pathways.',
    sections: [
      {
        headingEn: 'Mapping the Class 12 Physics-Chemistry-Biology (PCB) undergraduate landscape',
        bodyEn:
          'Completing senior-secondary schooling with Physics, Chemistry, and Biology (or Biotechnology) unlocks four distinct higher-education clusters in India: statutory clinical medicine and dentistry, pharmaceutical formulation and regulatory sciences, rehabilitation and diagnostic allied-health professions, and agricultural/molecular bioscience degrees.\n\nUnderstanding which undergraduate degrees mandate NTA NEET (UG) (neet.nta.nic.in) versus which admit via CUET (UG), state CETs, or Class 12 board aggregates lets PCB students run parallel applications without single-exam bottleneck risk.',
        sourceUrls: ['https://neet.nta.nic.in'],
      },
      {
        headingEn: 'Clinical degrees requiring NTA NEET (UG): MBBS, BDS, AYUSH, BVSc, and select B.Sc. Nursing',
        bodyEn:
          'Statutory clinical doctorates and dental/traditional-medicine bachelor tracks share one annual national entrance test — NTA NEET (UG) on neet.nta.nic.in (whose percentile applies strictly to that academic session for Indian colleges, while NMC treats a qualifying result as valid three years from declaration for MBBS abroad).\n\nOne NEET (UG) scorecard feeds MCC and state-directorate counselling for MBBS (spanning AIIMS New Delhi, central/state government colleges, and private/deemed medical universities), BDS dental surgery, AYUSH bachelor degrees (BAMS, BHMS, BUMS, BSMS via AACCC/state boards), Veterinary Council of India 15 percent All-India-Quota BVSc and AH livestock medicine seats, Armed Forces MNS nursing, and participating B.Sc. (Hons.) Nursing institutes.',
        sourceUrls: ['https://neet.nta.nic.in'],
      },
      {
        headingEn: 'Non-NEET PCB degrees: Pharmacy, ICAR/State Farm Sciences, Allied Health, and Bioscience Honours',
        bodyEn:
          'Dozens of regulated healthcare, agricultural, and laboratory degrees admit PCB school-leavers entirely outside NEET (UG) — relying instead on NTA CUET (UG), state technical/farm CETs (such as KCET, MHT-CET, AP/TG EAPCET, OJEE), institutional entrances, or Class 12 PCB aggregates. Confirm individual university subject rules before applying:',
        bullets: [
          'Pharmaceutical sciences: four-year B.Pharm and six-year clinical Pharm.D (admitting PCB as well as PCM cohorts via state CETs, CUET-UG, or institute portals)',
          'Allied and rehabilitation health: Bachelor of Physiotherapy (BPT), Occupational Therapy (BOT), Optometry (B.Optom), Medical Lab Technology (BMLT), Radiology/Imaging, Perfusion, and Operation-Theatre Technology',
          'Agricultural and earth biosciences: four-year B.Sc. (Hons.) Agriculture, Horticulture, Forestry, Fisheries (BFSc), Sericulture, and Community/Food Nutrition',
          'Pure and molecular biosciences: B.Sc. (Hons.) / four-year NEP BS in Biotechnology, Microbiology, Genetics, Biochemistry, Zoology, Botany, Forensic Science, and Environmental Science (plus B.Tech. Biotechnology/Bioinformatics at select campuses open to PCB)',
        ],
        sourceUrls: ['https://neet.nta.nic.in'],
      },
      {
        headingEn: 'Comparing degree horizons, statutory council licensure, and PCMB prerequisites',
        bodyEn:
          'Weigh total qualification timelines honestly: clinical MBBS/BDS/BAMS/BVSc pathways span five to five-and-a-half years including compulsory internships and often continue into postgraduate residencies, whereas four-year B.Pharm, B.Sc. Agriculture, Allied-Health, or NEP four-year BS research degrees connect earlier to laboratory, hospital, agribusiness, or M.Sc./MBA progression (and note that core non-biotech B.Tech. branches require Class 12 Mathematics / PCMB).\n\nNo undergraduate stream promises a seat or starting compensation. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on neet.nta.nic.in and target university portals.',
        sourceUrls: ['https://neet.nta.nic.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which PCB undergraduate courses legally mandate qualifying NTA NEET (UG)?',
        answerEn:
          'NEET (UG) (neet.nta.nic.in) is compulsory for MBBS (including AIIMS New Delhi), BDS, BAMS, BHMS, BUMS, BSMS, VCI All-India-Quota BVSc, and designated B.Sc. Nursing seats, whereas B.Pharm, B.Sc. Agriculture, most allied-health degrees, and B.Sc. bioscience honours typically admit via CUET (UG), state CETs, or Class 12 merit.',
        sourceUrls: ['https://neet.nta.nic.in'],
      },
      {
        questionEn: 'What four-year professional degrees can a Class 12 PCB student enter without sitting NEET?',
        answerEn:
          'Major non-NEET four-year options include B.Pharm, B.Sc. (Hons.) Agriculture/Horticulture/Forestry/Fisheries, allied-health degrees (Optometry, Medical Lab Technology, Radiology, Physiotherapy where non-NEET), NEP four-year BS in Biotechnology/Microbiology/Biochemistry/Forensic Science, and B.Tech. Biotechnology at eligible universities.',
        sourceUrls: ['https://neet.nta.nic.in'],
      },
      {
        questionEn: 'Are Class 12 PCB students without Mathematics eligible for B.Tech. engineering branches?',
        answerEn:
          'Core B.Tech. disciplines (such as Computer Science, Mechanical, Civil, or Electrical) generally mandate Class 12 Mathematics (PCM/PCMB), though select universities admit pure-PCB candidates into B.Tech. Biotechnology, Bioinformatics, or Food Technology — check each university’s official prospectus.',
        sourceUrls: ['https://neet.nta.nic.in'],
      },
    ],
  },

  'mechanical-engineering-career-scope': {
    descriptionEn:
      'B.Tech. and B.E. Mechanical Engineering in India — AICTE thermal, continuum-mechanics, and CNC/CAD-CAE curriculum pillars, EV/aerospace/robotics domains, GATE (ME/XE) three-year validity, and JEE entry checks.',
    sections: [
      {
        headingEn: 'Continuum mechanics, thermo-fluids, kinematics, and manufacturing pillars',
        bodyEn:
          'Under All India Council for Technical Education (aicte.gov.in) model undergraduate frameworks and IIT/NIT Senate curricula, Mechanical Engineering governs the physical modelling, structural integrity, energy conversion, and precision fabrication of moving machinery and thermal plants.\n\nEight-semester coursework anchors four quantitative pillars: solid mechanics and machine-element stress analysis; engineering thermodynamics, internal/external heat-and-mass transfer, and incompressible/compressible fluid dynamics; theory of mechanisms, kinematics, and mechanical vibration control; and metallurgy, polymers/composites, metrology, and subtractive/additive manufacturing.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        headingEn: 'Industrial domains: CAE/CFD simulation, EV thermal systems, aerospace, and mechatronics',
        bodyEn:
          'Modern mechanical departments pair machine-shop, foundry, wind-tunnel, and IC/thermal test-rig laboratories with three-dimensional parametric CAD modelling, Finite Element Analysis (FEA) structural solvers, Computational Fluid Dynamics (CFD) meshes, and PLC/robotic actuator programming across diverse industrial verticals:',
        bullets: [
          'Automotive and electric mobility: battery-pack thermal management, NVH vibration damping, chassis crashworthiness FEA, and drivetrain design',
          'Aerospace, defence, and propulsion: gas-turbine/turbomachinery aerodynamics, composite airframe structures, and flight-actuator mechanisms',
          'Process, HVAC, and energy infrastructure: heat exchangers, cryogenic/refrigeration cycles, steam/hydro turbines, and renewable balance-of-plant engineering',
          'Advanced manufacturing and robotics: multi-axis CNC toolpaths, industrial kinematic arms, additive metal sintering, and Six-Sigma/NDT reliability inspection',
        ],
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        headingEn: 'GATE (ME and XE) three-year scorecard validity, IIT M.Tech./M.S. research, and PSU cadres',
        bodyEn:
          'Graduates targeting deep R&D or central technical enterprises sit the Graduate Aptitude Test in Engineering in Mechanical Engineering (ME) or Engineering Sciences (XE — solid mechanics, fluid mechanics, thermodynamics, materials science), whose scorecard remains valid for three years from result announcement.\n\nA valid GATE scorecard underpins COAP/CCMT admission into specialized M.Tech. or M.S. by Research tracks (thermal sciences, computational mechanics, micro-manufacturing, robotics, aerospace) at institutions such as IIT Bombay and IIT Madras, while central public-sector enterprises publish annual GATE-linked graduate-engineer recruitment notices.',
        sourceUrls: ['https://www.aicte.gov.in', 'https://jeemain.nta.nic.in'],
      },
      {
        headingEn: 'PCM undergraduate entry via NTA JEE (Main), JEE (Advanced), and AICTE verification',
        bodyEn:
          'Undergraduate B.Tech./B.E. Mechanical Engineering seats require Class 12 Physics, Chemistry, and Mathematics, admitting through NTA JEE (Main) (jeemain.nta.nic.in) for NITs and GFTIs, JEE (Advanced) for campuses such as IIT Bombay and IIT Madras, or state/university engineering CBTs. Before enrolling in an affiliated college, confirm active AICTE programme approval on aicte.gov.in and inspect physical thermo-fluid, metrology, and CAD/CAE lab infrastructure.\n\nIndustrial hiring fluctuates with capital-expenditure cycles and no branch label promises fixed packages. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on jeemain.nta.nic.in and aicte.gov.in.',
        sourceUrls: ['https://jeemain.nta.nic.in', 'https://www.aicte.gov.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'How has B.Tech. Mechanical Engineering coursework evolved beyond conventional workshop machining?',
        answerEn:
          'Contemporary AICTE and IIT/NIT syllabi integrate 3D CAD, Finite Element Analysis (FEA), Computational Fluid Dynamics (CFD), EV battery-thermal modelling, composite materials, CNC/additive manufacturing, and mechatronic control systems alongside classical thermodynamics and solid mechanics.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        questionEn: 'Which GATE paper codes serve Mechanical Engineering graduates for M.Tech. and PSU applications?',
        answerEn:
          'Most graduates sit GATE Mechanical Engineering (ME) — or pair it with Engineering Sciences (XE) where permitted — using the three-year-valid GATE scorecard for IIT/NIT M.Tech. or M.S. research seats and notified PSU executive recruitments.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        questionEn: 'Do Mechanical Engineering graduates work outside plant manufacturing?',
        answerEn:
          'Yes. Alongside R&D, CAE/CFD simulation, automotive/EV, aerospace, and plant reliability roles, mechanical engineers routinely enter supply-chain operations, product management, industrial automation, and quantitative analytics.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
    ],
  },

  'information-technology-vs-computer-science': {
    descriptionEn:
      'B.Tech. Information Technology (IT) vs Computer Science and Engineering (CSE) in India — AICTE syllabus overlap, automata/compiler/architecture vs enterprise network/security emphasis, GATE CS parity, and JoSAA/CET choice audit.',
    sections: [
      {
        headingEn: 'Shared eight-semester software spine across B.Tech. CSE and B.Tech. IT',
        bodyEn:
          'Under All India Council for Technical Education (aicte.gov.in) undergraduate model curricula and state technical university credit schemes, Computer Science and Engineering (CSE) and Information Technology (IT) share roughly three-quarters of their foundational programming and systems coursework.\n\nStudents in both departments complete discrete mathematics, linear algebra, C/C++/Java/Python programming, data structures and asymptotic algorithm design, relational database management systems (RDBMS/SQL), operating-system process/memory scheduling, object-oriented software engineering, and TCP/IP computer networks.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        headingEn: 'Core syllabus divergence: CSE theoretical/hardware stack vs IT enterprise/network architecture',
        bodyEn:
          'Where a university operates separate CSE and IT departments, divergence typically surfaces across four to six third- and fourth-year compulsory papers rather than introductory coding labs. CSE curricula look downward toward formal computation models and processor interfaces, whereas IT curricula look outward toward distributed enterprise infrastructure, service integration, and information assurance:',
        bullets: [
          'Typical CSE-distinctive core papers: Formal Languages and Automata Theory, Compiler Design (lexical/syntax/codegen phases), Digital Logic and Microprocessor/Instruction-Set Computer Organization, and Parallel/High-Performance Computing',
          'Typical IT-distinctive core papers: Enterprise Web and Middleware Technologies, Network Administration and Directory Protocols, Information Security Governance and Cryptography Applications, Cloud Service Orchestration, and Enterprise Data Integration',
          'Identical shared core: Data Structures, Design and Analysis of Algorithms, Operating Systems, DBMS, Computer Networks, and Software Engineering',
          'Elective convergence: Final-year AI/ML, Data Science, Cloud, and Cybersecurity baskets are frequently open to both departments',
        ],
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        headingEn: 'Campus coding-placement parity and unified GATE (CS) postgraduate eligibility',
        bodyEn:
          'During on-campus and off-campus engineering recruitment in India, software-product firms, SaaS startups, cloud/DevOps consultancies, banking technology centres, and analytics employers almost universally open identical Online Assessment (OA) coding rounds to B.Tech. CSE and B.Tech. IT cohorts alike.\n\nFor postgraduate research, GATE merges both disciplines into one single national examination paper — Computer Science and Information Technology (Paper Code CS) — meaning B.Tech. IT and B.Tech. CSE graduates compete on the exact same footing for M.Tech. and M.S. seats across IITs, IISc, NITs, and IIITs.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        headingEn: 'Why JoSAA and state-CET seat matrices list CSE, IT, or both',
        bodyEn:
          'During NTA JEE (Main) / JoSAA or state CET (MHT-CET, KCET, WBJEE, JAC Delhi) preference ordering, you will notice that IITs and several NITs house only a CSE department, whereas select NITs, IIITs (such as IIIT Allahabad’s long-running B.Tech. IT tradition), and state/affiliated colleges run both CSE and IT side by side.\n\nBecause applicants reflexively rank CSE higher on preference forms, B.Tech. IT at a stronger autonomous campus often closes at a slightly wider rank than B.Tech. CSE at that same campus while sharing the same placement cell, coding clubs, and elective laboratories.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        headingEn: 'Auditing semester credit PDFs and AICTE approval before locking choices',
        bodyEn:
          'Download the eight-semester PDF syllabus from each shortlisted college’s academic website: if compiler construction, computer architecture, and formal theory excite you, lean toward CSE; if cloud networking, web systems, and enterprise security appeal — or if B.Tech. IT unlocks a stronger overall institute — IT delivers virtually indistinguishable software mobility. Confirm active institutional and course-level approval directly on aicte.gov.in.\n\nNeither branch title assures software hiring without problem-solving and project execution. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on aicte.gov.in.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do software-product recruiters or GATE M.Tech. admissions treat B.Tech. IT differently from B.Tech. CSE?',
        answerEn:
          'Campus software coding assessments generally group B.Tech. CSE and B.Tech. IT together, and GATE conducts one unified paper — Computer Science and Information Technology (CS) — making both degrees eligible for postgraduate CSE admissions.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        questionEn: 'Which specific semester subjects usually appear in CSE but may be optional or absent in IT?',
        answerEn:
          'CSE syllabi more consistently mandate Compiler Design, Theory of Computation / Automata, and low-level Computer Architecture / Microprocessor interfacing, whereas IT syllabi often substitute enterprise web/middleware, network administration, and information-systems management — verify each university’s AICTE-aligned syllabus PDF.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
      {
        questionEn: 'Should I pick B.Tech. IT at a stronger engineering institute over B.Tech. CSE at a lower-preference college?',
        answerEn:
          'Compare faculty lab infrastructure, eight-semester elective baskets, peer coding culture, and verified AICTE approval (aicte.gov.in); because CSE and IT share core algorithms, OS, DBMS, and networks, institutional learning environment and personal project depth outweigh the branch title.',
        sourceUrls: ['https://www.aicte.gov.in'],
      },
    ],
  },

  'csir-net-exam-guide': {
    descriptionEn:
      'Joint CSIR-UGC NET on csirnet.nta.nic.in — Chemical, Earth, Life, Mathematical, and Physical Sciences, Part A/B/C single-session CBT, Category 1/2/3 JRF (2-year), Assistant Professor (lifetime), and Ph.D. (1-year) validity rules.',
    sections: [
      {
        headingEn: 'Joint CSIR-UGC NET three-category qualification framework and exact validity rules',
        bodyEn:
          'Administered by the National Testing Agency on csirnet.nta.nic.in on behalf of the Council of Scientific and Industrial Research (CSIR), the Joint CSIR-UGC National Eligibility Test classifies qualifiers across three statutory outcome tiers: Category-1 (award of Junior Research Fellowship plus eligibility for Assistant Professor appointment), Category-2 (eligibility for Assistant Professor appointment plus Ph.D. admission marks, without JRF stipend), and Category-3 (Ph.D. admission marks only, conferring neither JRF nor Assistant Professor Lectureship status).\n\nUnder official CSIR-HRDG and NTA June bulletin rules, Assistant Professor eligibility never expires; Category-2 and Category-3 NET marks used toward Ph.D. admission remain valid strictly for one year from result declaration; and a CSIR JRF-NET fellowship certificate holds two years from the effective date printed on the certificate.',
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
      {
        headingEn: 'Five natural and mathematical science papers tested exclusively by CSIR-UGC NET',
        bodyEn:
          'While humanities, commerce, languages, and social sciences sit UGC-NET, candidates in core natural, earth, and mathematical sciences register under one of five dedicated Joint CSIR-UGC NET papers on csirnet.nta.nic.in:',
        bullets: [
          'Chemical Sciences — inorganic, organic, physical, and interdisciplinary analytical/supramolecular chemistry',
          'Earth, Atmospheric, Ocean and Planetary Sciences — geology, geophysics, meteorology, oceanography, and physical geography',
          'Life Sciences — biochemistry, molecular/cell biology, genetics, plant/animal physiology, developmental biology, ecology, and evolution',
          'Mathematical Sciences — real/complex analysis, linear/abstract algebra, differential equations, topology, and mathematical statistics',
          'Physical Sciences — classical/quantum mechanics, electromagnetic theory, statistical physics, electronics, atomic/molecular, condensed-matter, and nuclear/particle physics',
        ],
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
      {
        headingEn: 'Single-sitting CBT architecture: Part A aptitude, Part B core MCQs, and Part C analytical problems',
        bodyEn:
          'Every CSIR-UGC NET paper runs as a three-hour Computer-Based Test partitioned into three internal sections attempted within one uninterrupted sitting. Part A (identical across all five disciplines) assesses scientific/graphical reasoning, series, geometry, and quantitative data analysis. Part B tests conventional graduate-level subject concepts.\n\nPart C differentiates CSIR-UGC NET sharply from purely recall-driven tests: it presents higher-order analytical research scenarios demanding multi-step derivations or experimental interpretation (including multiple-select items without negative marking in Mathematical Sciences Part C where notified, alongside internal choice-cap limits across Parts A, B, and C — verify exact per-paper item caps and negative-marking fractions in the current csirnet.nta.nic.in bulletin).',
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
      {
        headingEn: 'JRF age ceiling vs lifetime Lectureship and CSIR/UGC fellowship slot partitioning',
        bodyEn:
          'Category-1 JRF candidates face a statutory upper age ceiling on the notified reference date (with prescribed age relaxations for OBC-NCL, SC, ST, PwD, Third Gender, and women applicants), whereas Category-2 Assistant Professor and Category-3 Ph.D.-only entries impose zero upper age restriction.\n\nAmong Category-1 qualifiers, fellowships partition across CSIR-funded and UGC-funded JRF rosters according to official bulletin rules, converting from JRF to Senior Research Fellowship (SRF) only after doctoral registration and satisfactory two-year institutional research review.',
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
      {
        headingEn: 'Eligible STEM degrees (M.Sc., Integrated BS-MS, 4-year BS, B.E./B.Tech., B.Pharm., MBBS) and verification',
        bodyEn:
          'Beyond M.Sc. graduates and Result-Awaited Master’s enrollees in the five covered sciences, CSIR-UGC NET bulletins specify eligibility pathways for Integrated BS-MS, four-year BS, B.E./B.Tech., B.Pharm., and MBBS degree holders (noting carefully which four-year bachelor tracks qualify strictly for JRF/Ph.D. categories versus UGC Master’s-linked Assistant Professor categories).\n\nClearing CSIR-UGC NET establishes statutory fellowship/recruitment eligibility without promising an institute Ph.D. seat or faculty post. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on csirnet.nta.nic.in.',
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do the subject list and JRF certificate validity of CSIR-UGC NET differ from UGC-NET?',
        answerEn:
          'CSIR-UGC NET (csirnet.nta.nic.in) covers exclusively five STEM papers — Chemical, Earth/Atmospheric/Ocean/Planetary, Life, Mathematical, and Physical Sciences — and a CSIR JRF-NET certificate holds two years from its printed effective date (while Assistant Professor eligibility never expires and Category-2/3 Ph.D. marks last one year from result declaration).',
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
      {
        questionEn: 'Are B.E./B.Tech., four-year BS, B.Pharm., or MBBS graduates eligible to sit CSIR-UGC NET?',
        answerEn:
          'CSIR-UGC NET information bulletins permit notified four-year BS, B.E./B.Tech., B.Pharm., and MBBS holders meeting minimum percentage thresholds to appear under specified outcome categories (such as JRF/Ph.D. rules); verify your exact degree-to-category mapping in the active bulletin on csirnet.nta.nic.in.',
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
      {
        questionEn: 'What does qualifying in Category-3 of CSIR-UGC NET entitle a candidate to?',
        answerEn:
          'Category-3 qualifiers earn normalized NET marks usable for Ph.D. admission interviews for one year from result declaration, without receiving a JRF fellowship stipend or an Assistant Professor Lectureship certificate.',
        sourceUrls: ['https://csirnet.nta.nic.in'],
      },
    ],
  },

  'b-pharm-pharmacy-course-guide': {
    descriptionEn:
      'B.Pharm and D.Pharm curricula under the Pharmacy Act 1948 and Pharmacy Council of India (pci.nic.in) — PCM/PCB 10+2 admission routes, eight-semester pharmaceutics/pharmacology/analysis labs, lateral entry, and section-12 PCI approval checks.',
    sections: [
      {
        headingEn: 'Statutory pharmacy qualifications under the Pharmacy Act, 1948 and PCI',
        bodyEn:
          'The Pharmacy Council of India (PCI, pci.nic.in), constituted under the Pharmacy Act, 1948, prescribes uniform Education Regulations, inspects laboratory and faculty infrastructure, grants section-12 course approvals for pharmacist registration, and oversees the Central Register alongside State Pharmacy Councils.\n\nProspective students compare four PCI-regulated academic tiers depending on whether they seek retail/hospital dispensing registration, industrial pharmaceutical formulation and quality validation, or ward-based clinical pharmacotherapy:',
        bullets: [
          'D.Pharm (Diploma in Pharmacy): two-year post-10+2 diploma plus mandated practical hospital/dispensary hours for baseline State Pharmacy Council registration',
          'B.Pharm (Bachelor of Pharmacy): eight-semester (four-year) credit-based undergraduate degree covering drug synthesis, dosage formulation, analytical instrumentation, and pharmacology',
          'B.Pharm Lateral Entry: direct third-semester (second-year) B.Pharm admission reserved for PCI-approved D.Pharm graduates',
          'M.Pharm (two-year postgraduate research/industry specialization) and Pharm.D (six-year clinical Doctor of Pharmacy including ward internship)',
        ],
        sourceUrls: ['https://www.pci.nic.in'],
      },
      {
        headingEn: 'Class 12 PCM or PCB eligibility and state CET / CUET-UG admission channels',
        bodyEn:
          'Unlike MBBS or BDS — which require Class 12 Biology — PCI B.Pharm and D.Pharm regulations admit Class 12 Science pass-outs holding Physics and Chemistry paired with EITHER Mathematics (PCM) OR Biology (PCB), provided they satisfy minimum age and statutory board criteria.\n\nSeat allocation decentralized across states: Maharashtra (MHT-CET), Karnataka (KCET), Odisha (OJEE), West Bengal (WBJEE), Gujarat (GUJCET), Kerala (KEAM), and Andhra Pradesh/Telangana (EAPCET) allot B.Pharm seats through state CET portals; central and participating universities admit via NTA CUET (UG); while select institutes reference Class 12 science merit or NTA NEET (UG) (neet.nta.nic.in) scores where notified.',
        sourceUrls: ['https://www.pci.nic.in', 'https://neet.nta.nic.in'],
      },
      {
        headingEn: 'Eight-semester PCI B.Pharm syllabus and instrumental wet-lab coursework',
        bodyEn:
          'PCI’s uniform B.Pharm syllabus balances lecture theory with extensive multi-hour wet-laboratory practicals across four foundational pharmaceutical departments. Pharmaceutics covers physical pharmacy, solid/liquid/parenteral dosage formulation, tablet compression/coating, biopharmaceutics, and novel drug-delivery systems. Pharmaceutical Chemistry and Pharmaceutical Analysis train students in organic medicinal synthesis, pharmacopoeial titrimetry, and UV-Vis, FTIR, and HPLC chromatographic assays.\n\nPharmacology investigates receptor pharmacodynamics, ADME pharmacokinetics, pathophysiology, and preclinical/clinical toxicology, while Pharmacognosy and Phytochemistry examine crude botanical microscopy, extraction, and herbal standardization — rounded out by industrial GMP manufacturing rules, pharmaceutical jurisprudence, and industrial/hospital practice school modules.',
        sourceUrls: ['https://www.pci.nic.in'],
      },
      {
        headingEn: 'Pharmaceutical manufacturing, QA/QC, regulatory affairs, dispensing, and GPAT / M.Pharm',
        bodyEn:
          'Upon enrolling on the State Pharmacy Council register, B.Pharm graduates work across bulk-drug (API) and finished-dosage GMP manufacturing plants, analytical Quality Control (QC) and Quality Assurance (QA) validation labs, regulatory dossier compilation (CDSCO and international pharmacopoeial filings), pharmacovigilance adverse-event reporting, clinical-trial data management, and hospital/community dispensing, or sit GPAT/university entrances for M.Pharm specializations.\n\nThis overview outlines academic and regulated sector structure without making clinical-treatment assertions, job assurances, or compensation claims.',
        sourceUrls: ['https://www.pci.nic.in'],
      },
      {
        headingEn: 'Verifying PCI section-12 institution approval before fee remittance',
        bodyEn:
          'Before accepting a B.Pharm or D.Pharm seat at any government, autonomous, or private pharmacy college, verify that the exact institution and intake hold current Pharmacy Council of India approval under Section 12 of the Pharmacy Act, 1948 on pci.nic.in — graduating from an unapproved course blocks State Pharmacy Council registration.\n\nThis guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on pci.nic.in and neet.nta.nic.in.',
        sourceUrls: ['https://www.pci.nic.in', 'https://neet.nta.nic.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do two-year D.Pharm and four-year B.Pharm differ in scope and lateral progression?',
        answerEn:
          'D.Pharm is a two-year diploma tailored to community/hospital dispensing and pharmacist registration (with lateral-entry eligibility into second-year B.Pharm), whereas the eight-semester B.Pharm degree adds medicinal synthesis, HPLC/spectroscopic analysis, industrial GMP formulation, QA/QC, regulatory affairs, and M.Pharm eligibility under PCI norms (pci.nic.in).',
        sourceUrls: ['https://www.pci.nic.in'],
      },
      {
        questionEn: 'Can Class 12 PCM (Mathematics without Biology) students enrol in B.Pharm, and is NEET mandatory?',
        answerEn:
          'Yes — PCI B.Pharm eligibility accepts Class 12 Physics and Chemistry with either Mathematics (PCM) or Biology (PCB), and admission typically runs via state CETs (MHT-CET, KCET, OJEE, WBJEE, EAPCET), CUET (UG), or Class 12 merit rather than universal NEET requirement; check each state/institute notice.',
        sourceUrls: ['https://www.pci.nic.in', 'https://neet.nta.nic.in'],
      },
      {
        questionEn: 'Why must applicants check Section 12 approval on pci.nic.in before joining a pharmacy college?',
        answerEn:
          'State Pharmacy Councils register graduates as licensed pharmacists only when their exact college and degree hold active Pharmacy Council of India approval under the Pharmacy Act, 1948 — verify approved institution lists directly on pci.nic.in.',
        sourceUrls: ['https://www.pci.nic.in'],
      },
    ],
  },

  'how-to-prepare-for-jee-main': {
    descriptionEn:
      'NTA JEE (Main) Paper 1 B.E./B.Tech. preparation via jeemain.nta.nic.in — rationalized NCERT PCM alignment, MCQ vs Numerical-Value Answer (NVA) drills, January/April two-session strategy, and equi-percentile shift normalisation.',
    sections: [
      {
        headingEn: 'Aligning Class 11–12 NCERT PCM texts with the current NTA JEE (Main) syllabus PDF',
        bodyEn:
          'Every effective JEE (Main) Paper 1 (B.E./B.Tech.) study plan starts by downloading the active-cycle Information Bulletin and Syllabus PDF from jeemain.nta.nic.in and cross-checking retained versus rationalized chapters across Class 11 and Class 12 NCERT Physics, Chemistry, and Mathematics.\n\nNote also that NTA JEE (Main) scores are valid solely for the immediately following academic year (for instance 2026–27 per §1.3 of the JEE Main Information Bulletin), and NTA schedules two independent computer-based windows — Session 1 (January) and Session 2 (April) — retaining a dual-session candidate’s higher total NTA percentile for CRL rank computation.',
        bullets: [
          'Audit retained vs omitted topics directly in the current Syllabus PDF on jeemain.nta.nic.in prior to buying problem books',
          'Treat Class 11–12 NCERT Chemistry, Physics, and Mathematics exercises and exemplars as your baseline syllabus anchor',
          'Plan syllabus completion ahead of Session 1 (January) while reserving Session 2 (April) for targeted percentile improvement',
        ],
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
      {
        headingEn: 'Subject-specific problem engineering: Calculus/Vectors, Mechanics/Electrodynamics, and Three-Branch Chemistry',
        bodyEn:
          'Although Physics, Chemistry, and Mathematics carry equal marks inside Paper 1, each subject demands a distinct problem-solving cadence. Mathematics items regularly chain multiple concepts — combining definite integrals with functional equations, 3D vector/plane geometry with matrices and determinants, or conic sections with complex numbers and probability — requiring timed multi-line algebraic execution.\n\nPhysics rewards clean free-body/circuit modelling and dimensional verification across rotational mechanics, gravitation, thermodynamics, electrostatics, current/RC-RL circuits, magnetism, optics, and modern physics/semiconductors. Chemistry splits cleanly: Inorganic rewards verbatim mastery of NCERT periodic/coordination/d-and-f-block exceptions, Organic requires arrow-pushing reaction mechanisms and stereochemical selectivity, and Physical Chemistry tests rapid arithmetic precision inside numerical-value items covering mole stoichiometry, electrochemistry, thermodynamics, solutions, and chemical kinetics.',
        bullets: [
          'Mathematics: build multi-step algebraic speed across differential/integral calculus, 3D vectors, matrices/determinants, conics, and probability',
          'Physics: pair derivation fluency with numerical problem sets across mechanics, electrodynamics, optics, thermal physics, and modern physics',
          'Chemistry: combine line-by-line NCERT Inorganic/Organic mastery with integer/rounded Physical Chemistry calculations',
        ],
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
      {
        headingEn: 'On-screen CBT execution, palette state management, and MCQ vs Numerical-Value calibration',
        bodyEn:
          'JEE (Main) Paper 1 combines four-option single-correct Multiple-Choice Questions (MCQs) with keyboard-entered Numerical-Value Answer (NVA) items inside a strict three-hour CBT window. Read the active bulletin’s marking rules on jeemain.nta.nic.in carefully to confirm whether NVA items carry negative marking and no internal optional choice in the current cycle, plus exact integer-rounding instructions.\n\nRehearse full three-hour sittings using NTA’s colour-coded screen palette (Not Visited, Not Answered, Answered, Marked for Review): execute an initial high-accuracy sweep through direct Chemistry and Physics items within the first 80–90 minutes so lengthier Mathematics integrals never starve easier questions of clock time, and log every post-mock mistake by root cause (concept gap, sign/rounding slip, or misread prompt).',
        bullets: [
          'Simulate full three-hour CBT papers on a desktop screen with physical rough-sheet constraints',
          'Confirm current-cycle negative-marking and rounding rules for keyboard-entered Numerical-Value Answer (NVA) items on jeemain.nta.nic.in',
          'Use a two-pass question-palette sweep so multi-step Mathematics items do not crowd out rapid Chemistry and Physics points',
          'Maintain a post-test error ledger separating conceptual blind spots from algebraic or unit-conversion slips',
        ],
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
      {
        headingEn: 'Leveraging January Session-1 response sheets ahead of April Session-2 and JEE (Advanced)',
        bodyEn:
          'After Session 1 concludes in January, NTA publishes candidate recorded-response PDFs and provisional answer keys on jeemain.nta.nic.in. Auditing your exact January shift paper reveals which high-frequency topics cost marks under live pressure, letting you balance March Class 12 board practicals/theory alongside targeted April Session-2 drills.\n\nCandidates clearing JEE (Main) Paper 1 category percentile cut-offs concurrently unlock eligibility to sit rotational-IIT JEE (Advanced) (jeeadv.ac.in) for IIT seats while keeping their best JEE (Main) CRL rank active for NIT, IIIT, and GFTI JoSAA rounds.',
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
      {
        headingEn: 'Equi-percentile multi-shift normalisation and official NTA verification',
        bodyEn:
          'Because JEE (Main) runs across multiple morning and afternoon CBT shifts of varying difficulty, NTA converts raw shift totals into seven-decimal NTA Percentiles via equi-percentile normalisation — meaning identical raw scores across different shifts yield different percentiles, and no coaching app or test series assures a specific CRL rank or JoSAA closing cutoff.\n\nThis guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on jeemain.nta.nic.in.',
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'How far do Class 11–12 NCERT textbooks carry a candidate in JEE (Main) Paper 1?',
        answerEn:
          'NCERT chapters and Exemplar exercises form the indispensable syllabus baseline — especially for Inorganic and Organic Chemistry — while Physics and particularly Mathematics require substantial multi-concept problem practice and archived NTA JEE (Main) shift papers beyond textbook exercises.',
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
      {
        questionEn: 'How does sitting both January (Session 1) and April (Session 2) JEE (Main) windows affect my CRL rank?',
        answerEn:
          'Sitting both sessions is optional; if you appear in both January and April within the same cycle, NTA automatically uses the higher of your two total NTA Percentiles to compute your final Common Rank List (CRL) standing — confirm registration dates on jeemain.nta.nic.in.',
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
      {
        questionEn: 'Can students prepare competitively for JEE (Main) through self-study without commercial coaching?',
        answerEn:
          'Yes — disciplined self-study combining NCERT PCM texts, the official syllabus PDF on jeemain.nta.nic.in, archived multi-shift NTA question papers, and timed CBT error-log analysis equips independent learners without requiring commercial classroom enrolment.',
        sourceUrls: ['https://jeemain.nta.nic.in'],
      },
    ],
  },

  'pm-and-central-government-scholarships-overview': {
    descriptionEn:
      'Union-funded scholarships for students in India — National Scholarship Portal (scholarships.gov.in) One-Time Registration (OTR), PFMS-DBT bank seeding, PM-USP CSSS (education.gov.in), INO/SNO e-verification, and zero-fee scam safeguards.',
    sections: [
      {
        headingEn: 'Nationwide portability of Union-Ministry scholarships vs state-domicile grants',
        bodyEn:
          'Central government scholarships are non-repayable student stipends financed out of the Union Budget and administered by central ministries and statutory councils — principally the Department of Higher Education (education.gov.in), Ministry of Social Justice and Empowerment, Ministry of Tribal Affairs, Department of Empowerment of Persons with Disabilities, AICTE, UGC, and Department of Science and Technology.\n\nUnlike state-treasury schemes restricted to local domicile portals, Union-tier awards remain portable across state borders whenever a student enrols at an AISHE/AICTE/UGC-recognised campus anywhere in India.',
        sourceUrls: ['https://scholarships.gov.in', 'https://www.education.gov.in'],
      },
      {
        headingEn: 'National Scholarship Portal (NSP) One-Time Registration (OTR) and PFMS-DBT payout flow',
        bodyEn:
          'Hosted on scholarships.gov.in under the National e-Governance Plan, the National Scholarship Portal (NSP) unifies scheme discovery, fresh and annual-renewal filing, institutional scrutiny, and automated Direct Benefit Transfer (DBT) disbursement routed through the Public Financial Management System (PFMS).\n\nApplicants first generate a persistent 14-digit NSP One-Time Registration (OTR) ID via Aadhaar e-KYC / NSP Face-Authentication app verification, and ensure their savings bank account is actively NPCI Aadhaar-seeded (DBT-enabled) — because PFMS pushes approved stipends by Aadhaar Payment Bridge mapping rather than manual IFSC cheques.',
        bullets: [
          'Single Union portal: scholarships.gov.in (paired with persistent 14-digit NSP OTR registration)',
          'Payment rail: PFMS Aadhaar Payment Bridge Direct Benefit Transfer (requires NPCI Aadhaar-seeded student bank account)',
          'Lifecycle coverage: fresh first-year awards plus mandatory annual continuation/renewal verification',
          'Check live scheme opening and Institute Nodal Officer cut-off dates directly on scholarships.gov.in',
        ],
        sourceUrls: ['https://scholarships.gov.in'],
      },
      {
        headingEn: 'Major Union scheme verticals: PM-USP CSSS, Pre/Post-Matric, Top-Class, AICTE, and UGC tracks',
        bodyEn:
          'NSP groups central schemes by sponsoring Union Ministry and academic stage. Under the Department of Higher Education (education.gov.in), the PM-USP Central Sector Scheme of Scholarships for College and University Students (CSSS) supports undergraduate and postgraduate students falling within the top Class-12 board percentile band subject to parental annual-income ceilings and non-availing of parallel stipends.\n\nAlongside PM-USP CSSS, NSP hosts central Pre-Matric, Post-Matric, and Top-Class Education schemes (under the Ministries of Social Justice, Tribal Affairs, and Persons with Disabilities), AICTE technical-degree schemes (such as Pragati for women, Saksham for PwD, and Swanath), and UGC regional/fellowship schemes (such as Ishan Uday for the North-Eastern Region), while specialized science fellowships such as DST INSPIRE operate on dedicated central portals notified on education.gov.in.',
        sourceUrls: ['https://scholarships.gov.in', 'https://www.education.gov.in'],
      },
      {
        headingEn: 'Two-level Institute Nodal Officer (INO) and State/District Nodal Officer (SNO/DNO) verification',
        bodyEn:
          'Clicking final submit on scholarships.gov.in does not place an application straight into the ministry merit list. Every NSP submission traverses a mandatory two-level digital audit: Level-1 verification by your school, college, or university’s registered Institute Nodal Officer (INO — checking AISHE/UDISE institution onboarding, bonafide student attendance, previous-year mark sheets, and fee receipts), followed by Level-2 scrutiny by the State, District, or Ministry Nodal Officer (SNO/DNO — validating revenue-authority income and category certificates).\n\nMonitor your NSP login dashboard continuously between submission and the published INO verification deadline so any Marked Defective query is rectified before the portal locks.',
        sourceUrls: ['https://scholarships.gov.in'],
      },
      {
        headingEn: 'Zero-fee official filing, anti-touting warnings, and single-stipend exclusivity rules',
        bodyEn:
          'Generating an NSP OTR ID and submitting fresh or renewal scholarship forms on scholarships.gov.in cost zero rupees. Reject any agent, cyber-cafe intermediary, WhatsApp link, or look-alike domain demanding processing charges or promising assured selection — Union merit lists execute algorithmically against published board-percentile, quota, and income rules, and holding two central government scholarships simultaneously violates standard exclusivity clauses (tuition fee-waiver compatibility rules are stated per scheme PDF).\n\nThis guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on scholarships.gov.in and education.gov.in.',
        sourceUrls: ['https://scholarships.gov.in', 'https://www.education.gov.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'What are NSP OTR and NPCI Aadhaar bank-seeding on scholarships.gov.in?',
        answerEn:
          'NSP One-Time Registration (OTR) assigns a permanent unique applicant ID across academic years via Aadhaar e-KYC/face authentication on scholarships.gov.in, while NPCI Aadhaar bank-seeding links your student account to PFMS so approved stipends arrive via Direct Benefit Transfer.',
        sourceUrls: ['https://scholarships.gov.in'],
      },
      {
        questionEn: 'Why can a submitted NSP application still fail if my college Institute Nodal Officer (INO) misses the deadline?',
        answerEn:
          'Ministry merit engines process only applications digitally verified at Level-1 by your enrolled institution’s registered INO and Level-2 by the designated SNO/DNO before each window closes on scholarships.gov.in.',
        sourceUrls: ['https://scholarships.gov.in'],
      },
      {
        questionEn: 'Does any Union ministry charge an application fee or authorize agents for NSP scholarships?',
        answerEn:
          'Never. Every central scheme on scholarships.gov.in and education.gov.in is 100 percent free to apply for; anyone requesting money to file, expedite, or promise a government scholarship is running a fraud.',
        sourceUrls: ['https://scholarships.gov.in', 'https://www.education.gov.in'],
      },
    ],
  },

  'list-of-entrance-exams-after-12th-in-india': {
    descriptionEn:
      'Directory of post-Class-12 undergraduate entrance exams in India — NTA tests (JEE Main, NEET-UG, CUET-UG, NCHM JEE, NIFTEE on nta.ac.in), JEE Advanced, CLAT (consortiumofnlus.ac.in), AILET, state CETs, and single-cycle score validity.',
    sections: [
      {
        headingEn: 'International passport holders, OCI/PIO, and NRI school-leaver test exceptions',
        bodyEn:
          'Most entrance tests catalogued below rank domestic Indian-citizen cohorts. Foreign passport holders, OCI/PIO cardholders, and overseas-educated NRIs frequently enter engineering, humanities, and management campuses via DASA (for NITs, IIITs, SPAs, and CFTIs), Study in India, or university international-student offices — though statutory clinical rules (such as NMC NEET-UG qualification for MBBS/BDS/AYUSH in India) bind NRI/OCI seats as notified.\n\nForeign passport holders admitted to Indian universities require a valid Indian Student Visa prior to enrolment. This guide provides general educational information, not legal, financial, or professional-licensing advice — verify current notifications directly on nta.ac.in, consortiumofnlus.ac.in, and official Government of India portals.',
        sourceUrls: ['https://nta.ac.in', 'https://consortiumofnlus.ac.in'],
      },
      {
        headingEn: 'How post-10+2 undergraduate tests group by statutory regulator and single-year validity',
        bodyEn:
          'Indian undergraduate admissions partition tests by statutory degree family rather than one universal school-leaving score, and registration calendars stretch from five-year law entrances in December (during Class 12) through engineering, multidisciplinary university, design, and medical sittings between January and June.\n\nCrucially, undergraduate rank cards in India — including NTA JEE (Main), JEE (Advanced), NTA CUET (UG), CLAT, AILET, BITSAT, VITEEE, and state CETs (MHT-CET, KCET, WBJEE, AP EAPCET, TG EAPCET) — remain valid strictly for admission to that single commencing academic session (with NMC’s three-year NEET-UG validity window applying solely to Indian citizens pursuing MBBS abroad).',
        sourceUrls: ['https://nta.ac.in', 'https://consortiumofnlus.ac.in'],
      },
      {
        headingEn: 'B.E. / B.Tech. / B.Arch. / B.Plan. cluster: NTA JEE, rotational-IIT JEE Advanced, state CETs, and deemed CBTs',
        bodyEn:
          'National engineering and architecture entry splits across two sequential tiers: NTA JEE (Main) (nta.ac.in — Paper 1 for B.E./B.Tech. and Paper 2A/2B for B.Arch./B.Plan. across NITs, IIITs, SPAs, and GFTIs, offered across two annual CBT windows where the higher percentile counts) and rotational-IIT JEE (Advanced) (restricted to top JEE Main Paper 1 qualifiers competing for IIT seats, plus the Architecture Aptitude Test and one-year SC/ST/PwD preparatory-course track).\n\nIn parallel, state statutory authorities conduct single-session engineering/pharmacy CETs — Maharashtra State CET Cell MHT-CET (retaining the better percentile across two sittings), Karnataka KEA KCET, West Bengal WBJEEB WBJEE, Andhra Pradesh APSCHE AP EAPCET, Telangana TGCHE TG EAPCET, Kerala KEAM, and Gujarat GUJCET — while autonomous/deemed universities run BITSAT (BITS Pilani, Goa, Hyderabad), VITEEE (VIT), and COMEDK UGET (Karnataka private engineering consortium).',
        bullets: [
          'NTA JEE (Main) (nta.ac.in): Paper 1 B.E./B.Tech. and Paper 2A/2B B.Arch./B.Plan. for NITs, IIITs, SPAs, GFTIs',
          'JEE (Advanced): second-tier IIT entrance exclusively for top JEE (Main) Paper 1 qualifiers',
          'State statutory CETs: MHT-CET (Maharashtra), KCET (Karnataka), WBJEE (West Bengal), AP EAPCET, TG EAPCET, KEAM, GUJCET',
          'Deemed/private university CBTs: BITSAT (BITS Pilani campuses), VITEEE (VIT), and COMEDK UGET',
        ],
        sourceUrls: ['https://nta.ac.in'],
      },
      {
        headingEn: 'Clinical medicine, dentistry, AYUSH, veterinary, and allied-health tests',
        bodyEn:
          'NTA NEET (UG) (nta.ac.in) functions as the sole statutory pen-and-paper national test for every MBBS (including AIIMS and JIPMER campuses), BDS dental, and AYUSH (BAMS, BHMS, BUMS, BSMS, BSRMS) seat across government, central, deemed, and private medical colleges in India, as well as Veterinary Council of India All-India-Quota BVSc seats and Armed Forces MNS nursing.\n\nBy contrast, four-year B.Pharm, B.Sc. Nursing outside NEET-adopting campuses, and allied-health degrees (Physiotherapy, Optometry, Medical Lab Technology) draw merit from state CET pharmacy/nursing papers, NTA CUET (UG), or institutional entrances.',
        bullets: [
          'NTA NEET (UG) (nta.ac.in): mandatory single national test for MBBS (including AIIMS/JIPMER), BDS, BAMS, BHMS, BUMS, BSMS',
          'VCI BVSc All-India Quota and participating B.Sc. (Hons.) Nursing seats: ranked from the same NEET (UG) scorecard',
          'B.Pharm and non-NEET allied-health programmes: state CETs (MHT-CET, KCET, WBJEE, OJEE, EAPCET) or CUET (UG)',
        ],
        sourceUrls: ['https://nta.ac.in'],
      },
      {
        headingEn: 'Multidisciplinary BA, B.Sc., B.Com., and integrated BS-MS entrances led by CUET (UG)',
        bodyEn:
          'NTA’s Common University Entrance Test — CUET (UG) (nta.ac.in) — delivers language, Class-12 domain-subject, and General Aptitude CBT modules used by central universities (including University of Delhi, BHU Varanasi, JNU, and University of Allahabad) plus participating state, deemed, and private universities for B.A., B.Sc., B.Com., BBA/BMS, and four-year NEP honours degrees.\n\nDedicated pure-science research institutes additionally administer the IISER Aptitude Test (IAT) for five-year BS-MS dual degrees and NEST for NISER Bhubaneswar / UM-DAE CEBS.',
        bullets: [
          'NTA CUET (UG) (nta.ac.in): single-session score for Central Universities (DU, BHU, JNU, etc.) and participating state/deemed campuses',
          'Pure-science research entrances: IISER Aptitude Test (IAT) and NEST (NISER / UM-DAE CEBS)',
          'Non-CUET state affiliating colleges: verify Class 12 board-merit vs state-portal schedules directly',
        ],
        sourceUrls: ['https://nta.ac.in'],
      },
      {
        headingEn: 'Five-year Integrated Law (CLAT, AILET), Design (NID, NIFTEE, UCEED), Architecture (NATA), and Hospitality',
        bodyEn:
          'Five-year integrated B.A./BBA/B.Sc. LL.B. (Hons.) testing opens earliest — scheduled in December for the academic year commencing the next July: the Consortium of National Law Universities conducts CLAT (consortiumofnlus.ac.in) across participating NLUs, while National Law University Delhi conducts AILET separately for its New Delhi intake (and Maharashtra/private law faculties run MH-CET Law, SLAT, or LSAT-aligned tests).\n\nCreative, spatial, and hospitality cohorts sit Council of Architecture NATA (alongside JEE Main Paper 2A for B.Arch.), NTA NIFTEE for National Institute of Fashion Technology campuses (nta.ac.in), NID DAT (Prelims plus Studio Mains) for National Institute of Design, IIT Bombay UCEED for B.Des., NTA NCHM JEE (nta.ac.in) for IHM hotel-management institutes, and IIM IPMAT / JIPMAT for five-year Integrated Programmes in Management.',
        bullets: [
          'CLAT (consortiumofnlus.ac.in) and AILET (NLU Delhi): December sittings for 5-year integrated LL.B. (Hons.) cohorts starting the following academic year',
          'Design and Architecture: NTA NIFTEE (NIFT), NID DAT, IIT Bombay UCEED (B.Des.), and COA NATA (B.Arch.)',
          'Hospitality and 5-year Management: NTA NCHM JEE (IHM campuses, nta.ac.in) and IIM IPMAT / JIPMAT (nta.ac.in)',
        ],
        sourceUrls: ['https://consortiumofnlus.ac.in', 'https://nta.ac.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which single test covers B.A., B.Sc., and B.Com. admissions across Indian central universities after Class 12?',
        answerEn:
          'NTA CUET (UG) (nta.ac.in) serves as the mandatory single-year entrance examination across central universities (such as Delhi University, BHU, and JNU) and participating state/deemed/private universities; check each university’s required language-and-domain subject combination before registering.',
        sourceUrls: ['https://nta.ac.in'],
      },
      {
        questionEn: 'Why must Class 12 law aspirants register for CLAT and AILET months earlier than JEE or CUET?',
        answerEn:
          'The Consortium of NLUs (consortiumofnlus.ac.in) holds CLAT — and NLU Delhi holds AILET — in early December of the preceding calendar year for five-year integrated LL.B. cohorts commencing the following July, meaning Class 12 students apply during autumn of Class 12.',
        sourceUrls: ['https://consortiumofnlus.ac.in'],
      },
      {
        questionEn: 'Can a Class 12 PCM candidate sit NTA JEE (Main), multiple state CETs, and private university CBTs in the same year?',
        answerEn:
          'Yes — JEE (Main) (nta.ac.in), BITSAT, VITEEE, COMEDK UGET, and state CETs (subject to each state’s domicile versus All-India/outside-state quota eligibility clauses) operate independent rank lists valid for that single admission year.',
        sourceUrls: ['https://nta.ac.in'],
      },
    ],
  },
};
