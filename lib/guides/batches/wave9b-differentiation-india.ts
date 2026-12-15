import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 9B Batch 1 (2026-12-06) — Subject- and statutory-body differentiation
 * for 12 India guides resolving all India same-region full-body Jaccard
 * overlap pairs in the 0.41–0.43 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-06'`).
 */
export const WAVE9B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'npat-exam-guide-nmims': {
    descriptionEn:
      'SVKM’s NMIMS NPAT undergraduate entrance test: BBA, B.Com (Hons), B.Sc Finance/Economics & integrated BBA-MBA pathways, best-of-three retake rule, and portal verification on npat.nmims.edu.',
    sections: [
      {
        headingEn: 'Scope of SVKM’s NMIMS NPAT vs Postgraduate SNAP',
        bodyEn:
          'NPAT (National Test for Programs After Twelfth) is the university-level computer-based entrance examination administered by SVKM’s Narsee Monjee Institute of Management Studies (NMIMS), a deemed-to-be university, for post-Class-12 entry into undergraduate and integrated degree tracks.\n\nApplicants occasionally conflate NPAT with SNAP: SNAP belongs to a separate deemed university’s postgraduate MBA ecosystem, whereas NPAT governs post-secondary admission into NMIMS’s commerce, management, finance, economics, and liberal-arts bachelor’s cohorts.',
        bullets: [
          'Institution-specific undergraduate & integrated-degree test run by SVKM’s NMIMS',
          'Targeted at Class 12 school-leavers entering bachelor’s or five-year integrated tracks',
          'Completely separate from postgraduate MBA entrance tests such as SNAP',
        ],
      },
      {
        headingEn: 'Participating NMIMS Schools, Degrees & Multi-City Campuses',
        bodyEn:
          'A single NPAT candidature connects to undergraduate offerings across NMIMS’s multi-campus network — spanning BBA and specialised management streams, B.Com (Hons), B.Sc (Finance), B.Sc (Economics), BA (Hons) Liberal Arts, and the integrated BBA-MBA programme.\n\nMathematics in Class 12 is mandatory for quantitative degrees such as B.Sc Finance and B.Sc Economics while optional for select humanities tracks, and campus seat matrices differ across NMIMS locations. Always review the live school-and-campus matrix on npat.nmims.edu before selecting preferences.',
        bullets: [
          'Covers BBA variants, B.Com (Hons), B.Sc Finance, B.Sc Economics, and BA Liberal Arts',
          'Includes the five-year integrated BBA-MBA management pathway',
          'Seat availability and degree combinations vary across NMIMS city campuses',
          'Check live campus-by-programme offerings on npat.nmims.edu',
        ],
      },
      {
        headingEn: 'CBT Test Architecture & Best-of-Three Retake Mechanism',
        bodyEn:
          'NPAT runs as a centre-delivered computer-based test assessing three core aptitude domains: Quantitative & Numerical Ability, Logical Reasoning, and Proficiency in the English Language.\n\nUnlike single-day entrance tests, NMIMS permits one initial sitting plus up to two retake sittings within the notified testing window, automatically crediting the candidate’s highest score across attempts toward merit preparation. Confirm exact section item counts, composite timing, and marking rules in the active NPAT handout on npat.nmims.edu.',
        bullets: [
          'Centre-based CBT evaluating numerical ability, logical reasoning, and English proficiency',
          'Permits one primary sitting plus two retakes within the testing window',
          'NMIMS counts the highest composite score achieved across attempts',
          'Verify current question counts, duration, and marking rules on npat.nmims.edu',
        ],
      },
      {
        headingEn: 'Programme-Specific Class 12 Clauses & Mathematics Rules',
        bodyEn:
          'Baseline eligibility requires passing 10+2 or an equivalent examination from a recognised board, paired with programme-specific minimum aggregate percentages and subject prerequisites. Quantitative commerce, finance, economics, and integrated management degrees enforce specific Class 12 Mathematics/Statistics clauses and higher aggregate bars than general tracks.\n\nBecause minimum percentage cut-offs, upper-age ceilings, and single-sitting board rules are set per school in NMIMS’s annual handout, match your 10+2 mark sheet directly against the official clause on nmims.edu before paying school fees.',
        bullets: [
          'Requires a recognised 10+2 / equivalent senior-secondary pass',
          'Subject prerequisites (such as Class 12 Mathematics/Statistics) depend on the chosen school',
          'Integrated and quantitative degrees often stipulate higher Class 12 aggregates',
          'Confirm exact age and aggregate clauses on npat.nmims.edu',
        ],
      },
      {
        headingEn: 'Online Account Creation, School Selection & Slot Scheduling',
        bodyEn:
          'Candidates open an applicant profile on npat.nmims.edu, choose the NMIMS schools and campus preferences they wish to be ranked for, remit the base test fee (plus any additional school/retake fees), and schedule examination slots inside the testing window before downloading the admit card.\n\nPost-examination merit lists are released school-wise and campus-wise on the NMIMS dashboard, where shortlisted applicants upload verification documents and remit admission fees within strict offer deadlines.',
        bullets: [
          'Create an NPAT login on npat.nmims.edu and tick target NMIMS schools/campuses',
          'Pay primary registration and any retake/multi-school fees online',
          'Schedule CBT dates and download the slot-specific admit card',
          'Track school-wise merit calls for document verification and fee payment',
        ],
      },
      {
        headingEn: 'Staged Retake Strategy & Pre-Payment Checks',
        bodyEn:
          'Spacing your primary NPAT date early enough in the window leaves room to diagnose speed bottlenecks across quantitative arithmetic, analytical puzzles, and reading comprehension before sitting a scheduled retake.\n\nTesting windows, per-school fee slabs, retake charges, and refund rules change every admission cycle. Treat npat.nmims.edu and nmims.edu as the sole authoritative sources — no coaching provider can assure an NMIMS merit call.',
        bullets: [
          'Balance speed drills across numerical aptitude, reasoning sets, and English usage',
          'Space attempts across the testing window if booking optional retakes',
          'Re-verify testing dates, school fees, and refund rules on npat.nmims.edu before paying',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does NMIMS NPAT differ from SNAP?',
        answerEn:
          'NPAT is SVKM’s NMIMS undergraduate and integrated-degree entrance test taken after Class 12, whereas SNAP is a postgraduate MBA entrance test for a different university group. School-leavers targeting NMIMS BBA, B.Com, B.Sc Finance, or B.Sc Economics sit NPAT.',
      },
      {
        questionEn: 'How does the NPAT retake policy work?',
        answerEn:
          'NMIMS allows one main attempt plus up to two retakes within the notified testing window, and the highest score achieved across your sittings is counted for merit ranking. Confirm active retake limits and fees on npat.nmims.edu.',
      },
      {
        questionEn: 'Which undergraduate degrees admit through NPAT?',
        answerEn:
          'NPAT covers NMIMS undergraduate and five-year integrated offerings including BBA variants, B.Com (Hons), B.Sc (Finance), B.Sc (Economics), integrated BBA-MBA, and BA (Liberal Arts) across participating NMIMS campuses; verify current campus availability on npat.nmims.edu.',
      },
      {
        questionEn: 'Is Class 12 Mathematics compulsory for every NPAT course?',
        answerEn:
          'No — quantitative tracks such as finance, economics, and certain management degrees require Class 12 Mathematics or Statistics, while select liberal-arts tracks do not. Check the exact subject clause for your target NMIMS school before registering.',
      },
      {
        questionEn: 'Where should I check current NPAT registration fees and exam dates?',
        answerEn:
          'Per-school registration slabs, retake fees, and slot-booking windows are revised each cycle and published exclusively on npat.nmims.edu; confirm the active schedule there before submitting payment.',
      },
    ],
  },

  'iit-vs-nit-which-is-better': {
    descriptionEn:
      'Comparing Indian Institutes of Technology (IITs) and National Institutes of Technology (NITs): JEE Advanced vs JEE Main entry, Home-State vs All-India quotas in JoSAA, and branch-level trade-offs.',
    sections: [
      {
        headingEn: 'Two-Tier JEE Advanced vs Direct JEE Main Entry',
        bodyEn:
          'Although both engineering systems allocate seats through the Joint Seat Allocation Authority (josaa.nic.in), their qualifying examinations diverge. Entering an IIT B.Tech or BS programme requires clearing the JEE Main cut-off and then securing an All-India Rank in JEE Advanced (jeeadv.ac.in), whereas NIT B.Tech and B.Arch seats are allotted directly from JEE Main Paper 1 / Paper 2A ranks without JEE Advanced.',
        bullets: [
          'IIT undergraduate admission: qualify JEE Main → rank in JEE Advanced → JoSAA allotment',
          'NIT undergraduate admission: rank directly in JEE Main → JoSAA (and CSAB special-round) allotment',
        ],
      },
      {
        headingEn: 'Statutory Status & All-India vs Home-State Seat Pools',
        bodyEn:
          'Both IITs and NITs hold statutory status as centrally funded Institutes of National Importance governed by their respective parliamentary Acts. Structurally, IIT seats are allotted on an All-India basis without state domicile quotas, whereas NITs split sanctioned intake into a 50% Home-State quota (based on the state where the candidate completed Class 12) and a 50% Other-State quota inside JoSAA.',
      },
      {
        headingEn: 'Practical Trade-Offs Between Specific Campuses & Engineering Branches',
        bodyEn:
          'In real JoSAA choice-filling, applicants rarely compare "all IITs" against "all NITs"; instead, they weigh a core or interdisciplinary branch at a newer or mid-generation IIT against Computer Science, Electronics, Electrical, or Mechanical Engineering at an established NIT:',
        bullets: [
          'Curriculum alignment — whether the allotted four-year syllabus matches the engineering discipline you actually want to study',
          'Institute generation and laboratory infrastructure across individual IIT and NIT campuses',
          'Home-State vs Other-State rank dynamics in NITs alongside CSAB special vacant-seat rounds',
          'Departmental electives, minor/double-major flexibility, and campus location',
          'Published tuition waivers, hostel charges, and academic rules on each institute’s official site',
        ],
      },
      {
        headingEn: 'Ordering Realistic Preferences in JoSAA Choice-Filling',
        bodyEn:
          'Opening and closing ranks shift every admission cycle across categories, gender-neutral and female-only supernumerary pools, and branches. Build your JoSAA preference list strictly in true order of academic preference — comparing specific institute-plus-branch pairs on josaa.nic.in and individual IIT/NIT websites rather than relying on broad labels.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do IITs and NITs use the same qualifying exam and counselling portal?',
        answerEn:
          'Both participate in unified JoSAA counselling (josaa.nic.in), but NITs allot seats directly on JEE Main ranks (with Home-State and Other-State quotas), whereas IITs require qualifying JEE Main and ranking in JEE Advanced (jeeadv.ac.in).',
      },
      {
        questionEn: 'How should I weigh engineering branch against IIT vs NIT tag?',
        answerEn:
          'Compare the concrete institute-and-branch pairs attainable near your rank — inspecting departmental syllabi, minor/elective rules, and campus infrastructure — and rank choices on josaa.nic.in in your genuine order of preference.',
      },
      {
        questionEn: 'Are both IITs and NITs centrally funded statutory institutions?',
        answerEn:
          'Yes. Both the Indian Institutes of Technology and the National Institutes of Technology are statutory Institutes of National Importance funded by the Government of India.',
      },
    ],
  },

  'mba-in-finance-specialisation': {
    descriptionEn:
      'MBA / PGDM in Finance in India: core accounting and corporate-finance curriculum, capital-markets and risk electives, treasury/banking/research roles, and how it differs from ICAI CA or CFA.',
    sections: [
      {
        headingEn: 'Structure of a Finance Major or Concentration Inside an MBA / PGDM',
        bodyEn:
          'An MBA (or AICTE-approved / IIM PGDM-equivalent MBA) in Finance pairs a multi-disciplinary first-year management core — micro- and macroeconomics, financial reporting, quantitative methods, operations, marketing, and strategy — with second-year electives and capstone projects focused on corporate capital allocation and financial markets.\n\nSome Indian business schools admit cohorts into a dedicated MBA (Financial Management) or MBA (Finance) track from Day 1, while IIMs and general PGDM institutes allow students to build a finance concentration through Term IV–VI elective bidding. Inspect each institute’s official academic handbook before applying.',
      },
      {
        headingEn: 'Core Accounting Foundations & Second-Year Finance Electives',
        bodyEn:
          'After completing compulsory financial and managerial accounting modules in the first year, finance-track students choose quantitative and institutional electives tailored to corporate or capital-market work. Typical coursework spans:',
        bullets: [
          'Corporate financial policy, cost of capital, dividend policy, and capital budgeting',
          'Financial statement analysis, forensic accounting, and reporting standards',
          'Fixed-income securities, equity derivatives, and institutional portfolio theory',
          'Commercial banking operations, credit appraisal, and financial intermediation',
          'Business valuation, mergers and acquisitions (M&A), and distressed restructuring',
          'Spreadsheet financial modelling, project finance, and enterprise risk management',
        ],
      },
      {
        headingEn: 'Corporate Treasury, Banking, Advisory & Research Functions',
        bodyEn:
          'Graduates taking finance concentrations typically interview across corporate finance teams, regulated financial institutions, and transaction-advisory practices. Representative functional areas — offered as academic context rather than any placement or pay assurance — include:',
        bullets: [
          'Corporate treasury, FP&A (financial planning and analysis), and controller tracks in industry',
          'Wholesale/corporate credit, retail banking products, and transaction banking',
          'Sell-side or buy-side equity research, credit-rating analysis, and fixed-income desks',
          'Transaction advisory, due diligence, valuation, and project-finance structuring',
          'Market-risk, credit-risk, internal audit, and regulatory-compliance units',
        ],
      },
      {
        headingEn: 'Comparing MBA Finance with Statutory CA (ICAI) & CFA Credentials',
        bodyEn:
          'Students frequently weigh an MBA in Finance against Chartered Accountancy (ICAI) or the CFA charter. Statutory audit, tax attestation, and accounting sign-off belong exclusively to ICAI Chartered Accountants, while CFA exams focus specifically on investment analysis and portfolio management; an MBA develops broader managerial, strategic, and cross-functional leadership alongside financial electives.\n\nCandidates from engineering, science, humanities, and commerce backgrounds routinely combine an MBA with prior work experience or professional exams depending on their career goals.',
      },
      {
        headingEn: 'Checking Entrance Exams, Elective Depth & Official Disclosures',
        bodyEn:
          'Admission to leading Indian MBA programmes runs through CAT (iimcat.ac.in) for IIMs and participating schools, alongside XAT, GMAT, CMAT, or university-level tests. Before applying, review the school’s published elective catalogue, Bloomberg/finance-lab infrastructure, tuition fees, and audited placement disclosures on its official website (such as iima.ac.in).\n\nThis guide provides educational orientation only, not financial or career advice, and no MBA specialisation guarantees employment or remuneration; verify all eligibility and fee rules on official institute portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does an MBA in Finance restrict graduates to investment banking?',
        answerEn:
          'No. Corporate FP&A and treasury in manufacturing/technology firms, commercial credit, credit ratings, valuation advisory, and risk management all draw on MBA finance coursework; review each school’s elective list to judge breadth.',
      },
      {
        questionEn: 'Can engineering or humanities graduates pursue an MBA in Finance?',
        answerEn:
          'Yes. CAT (iimcat.ac.in) and most general MBA programmes accept bachelor’s graduates from any recognised stream who meet the minimum aggregate percentage, teaching foundational accounting and economics in the first-year core. Confirm school-specific rules officially.',
      },
      {
        questionEn: 'Does choosing Finance guarantee higher MBA campus placements?',
        answerEn:
          'No degree or specialisation guarantees job offers or compensation levels. Recruiting outcomes depend on prior profile, quantitative proficiency, internships, and macroeconomic hiring cycles.',
      },
      {
        questionEn: 'How does an MBA in Finance differ from ICAI CA or the CFA programme?',
        answerEn:
          'An MBA is a postgraduate general-management degree with finance electives, whereas CA is a statutory accounting/audit qualification under ICAI and CFA is a global investment-management credential. Each serves a distinct functional scope.',
      },
    ],
  },

  'mining-engineering-career-scope': {
    descriptionEn:
      'B.Tech / M.Tech Mining Engineering in India: opencast and underground rock mechanics, mine ventilation, DGMS statutory Mines Act competency certificates, and JEE Main / Advanced / GATE entry.',
    sections: [
      {
        headingEn: 'Surface & Underground Mineral Extraction Engineering',
        bodyEn:
          'Mining engineering encompasses the geological evaluation, rock-mechanics design, excavation scheduling, and environmental rehabilitation of both opencast (surface) pits and underground shaft/adit workings for coal, iron ore, bauxite, limestone, and base-metal deposits.\n\nTaught at select IITs, NITs, and state engineering colleges under AICTE norms (aicte.gov.in), the discipline blends applied structural geology, geomechanics, blasting engineering, and statutory mine-environment control. Always consult each institute’s official department syllabus for exact laboratory and mine-camp requirements.',
      },
      {
        headingEn: 'Technical Syllabus: Geomechanics, Ventilation & Mine Planning',
        bodyEn:
          'Undergraduate B.Tech Mining Engineering curricula pair foundational engineering mechanics and surveying with specialised extraction, ground-control, and mine-digitalisation coursework:',
        bullets: [
          'Structural geology, mine surveying, geostatistics, and ore-body reserve estimation',
          'Rock mechanics, strata control, slope stability, and opencast/underground mine planning',
          'Drilling and blasting engineering, bulk material-handling machinery, and mineral beneficiation',
          'Subsurface mine ventilation networks, gas/dust hazard control, and mine-closure reclamation',
        ],
      },
      {
        headingEn: 'Public & Private Mineral Producers, GATE MN & DGMS Statutory Certificates',
        bodyEn:
          'Graduates enter coal, iron-ore, non-ferrous metal, cement-limestone, and mining-machinery or explosive-engineering organisations, alongside postgraduate research or PSU recruitment through the dedicated GATE Mining Engineering (MN) paper.\n\nOperational mine-management positions in India are governed by the Mines Act and regulations enforced by the Directorate General of Mines Safety (DGMS, dgms.gov.in), where progression into statutory Underground or Opencast Manager roles requires prescribed practical mine experience and DGMS First/Second Class Manager’s Certificates of Competency. Rules change frequently — verify current competency-exemption and experience notifications on dgms.gov.in.',
      },
      {
        headingEn: 'Field Conditions, Industrial Safety Responsibility & Branch Fit',
        bodyEn:
          'Mining engineering suits applicants drawn to geomechanics, heavy earthmoving systems, fleet-dispatch optimisation, and field engineering at mineral-bearing sites that are frequently situated outside metropolitan centres, under strict statutory safety protocols.\n\nNo engineering discipline guarantees public-sector recruitment or fixed compensation; outcomes depend on technical grounding, vocational mine training, GATE performance, and commodity-sector hiring cycles. This guide is academic information only, not career advice.',
      },
      {
        headingEn: 'Undergraduate JEE / State CET Entry & Medical-Fitness Checks',
        bodyEn:
          'Undergraduate B.Tech (and dual-degree) Mining Engineering seats admit Class 12 Physics-Chemistry-Mathematics qualifiers through JEE Advanced (for IITs including IIT ISM Dhanbad, IIT Kharagpur, and IIT BHU), JEE Main (jeemain.nta.nic.in) via JoSAA/CSAB for NITs, and state CET counselling.\n\nSome mining departments specify visual and physical-fitness standards in JoSAA / institute information brochures for underground mine-training eligibility — verify all medical, academic, and DGMS-related rules on jeemain.nta.nic.in, dgms.gov.in, and the institute’s official site before locking choices.',
      },
    ],
    faqs: [
      {
        questionEn: 'What technical work do mining engineers perform?',
        answerEn:
          'Mining engineers model ore reserves, design opencast benches and underground stopes, engineer drilling-blasting and ventilation systems, manage heavy haulage equipment, and enforce strata-control and environmental reclamation standards.',
      },
      {
        questionEn: 'What role does DGMS play in a mining engineer’s career in India?',
        answerEn:
          'The Directorate General of Mines Safety (dgms.gov.in), under the Ministry of Labour and Employment, enforces the Mines Act and issues statutory First and Second Class Mine Manager’s Certificates of Competency required for statutory supervisory posts; verify active rules on dgms.gov.in.',
      },
      {
        questionEn: 'Are mining engineering roles primarily field- and site-based?',
        answerEn:
          'Operational production, blasting, and safety roles are based at mineral-lease locations outside major cities, while mine-planning software, equipment OEM, consulting, and research roles also operate from corporate or academic centres.',
      },
      {
        questionEn: 'Which GATE paper is used for M.Tech and PSU recruitment in mining?',
        answerEn:
          'Graduates sit the dedicated GATE Mining Engineering (MN) paper used by IITs/NITs for M.Tech admissions and by participating mineral-sector public enterprises; no branch guarantees PSU selection, so check live notifications officially.',
      },
    ],
  },

  'ap-ts-lawcet-exam-guide': {
    descriptionEn:
      'AP LAWCET (APSCHE / SPMVV) and TG/TS LAWCET (TGCHE / Osmania University): 5-year vs 3-year LLB streams, AP/TG PGLCET for LLM, CBT legal-aptitude sections, and web counselling.',
    sections: [
      {
        headingEn: 'Separate State Law CETs for Andhra Pradesh & Telangana',
        bodyEn:
          'Andhra Pradesh and Telangana administer distinct state-level Law Common Entrance Tests governing LLB admissions across their affiliated state universities and approved law colleges, separate from the national CLAT/AILET NLU portals.\n\nAP LAWCET is conducted by Sri Padmavati Mahila Visvavidyalayam (SPMVV), Tirupati, on behalf of the Andhra Pradesh State Council of Higher Education (cets.apsche.ap.gov.in/LAWCET/), whereas TG LAWCET (historically TS LAWCET) is conducted by Osmania University, Hyderabad, on behalf of the Telangana Council of Higher Education (lawcet.tgche.ac.in). Follow the portal of the specific state whose law colleges you are targeting.',
      },
      {
        headingEn: 'Choosing Between 5-Year Integrated LLB & 3-Year Unitary LLB',
        bodyEn:
          'Both state councils hold separate CBT papers and separate seat-allotment pools for two Bar Council of India-recognised undergraduate legal streams: the 5-year integrated degree (such as BA LLB or BBA LLB) entered right after Intermediate / Class 12, and the 3-year unitary LLB entered after completing a bachelor’s degree.\n\nCandidates register for the paper matching their academic stage, and category-wise qualifying marks differ between General, OBC/BC, and SC/ST applicants. Confirm stream-specific eligibility on cets.apsche.ap.gov.in or lawcet.tgche.ac.in before submitting the form.',
      },
      {
        headingEn: 'Qualifying Percentages, Pattern of Schooling & Local-Area Rules',
        bodyEn:
          'Five-year LLB applicants require a recognised 10+2 / Intermediate pass, while three-year LLB applicants require a recognised 10+2+3 (or council-specified equivalent) bachelor’s degree meeting the council’s category-wise minimum aggregate percentage. Final-year Intermediate or degree students may apply provisionally subject to producing pass certificates at counselling.\n\nState presidential-order / local and non-local area definitions (such as Andhra University / Sri Venkateswara University regions in AP or Osmania University local rules in Telangana) govern state-quota reservation categories; verify how your study history maps to local status in the official brochure.',
      },
      {
        headingEn: 'Three-Part CBT Syllabus: Mental Ability, Current Affairs & Legal Aptitude',
        bodyEn:
          'Both AP LAWCET and TG LAWCET run as objective computer-based tests offered typically in English and Telugu (plus Urdu in notified Telangana streams), evaluating three sections: General Knowledge and Mental Ability, Current Affairs, and Aptitude for the Study of Law (constitutional basics, legal principles, and fact-principle application).\n\nExact item splits across the three parts, duration, qualifying cut-off marks, and tie-break rules are published independently by APSCHE and TGCHE in their annual notifications — check cets.apsche.ap.gov.in/LAWCET/ or lawcet.tgche.ac.in directly rather than relying on coaching estimates.',
      },
      {
        headingEn: 'APSCHE & TGCHE Centralised Web Counselling & Certificate Verification',
        bodyEn:
          'Securing a LAWCET rank qualifies you for the respective council’s online web-counselling portal, which runs separately after results: rank-holders pay the counselling processing fee, upload academic, study/residence, and caste/EWS certificates for verification, enter web options across university and private law colleges, and download provisional allotment orders.\n\nAllotted candidates must pay tuition fees and report physically with original certificates within the notified window; unverified claims or missed reporting dates forfeit the allotted seat.',
      },
      {
        headingEn: 'Postgraduate LLM Entry via AP PGLCET & TG PGLCET',
        bodyEn:
          'Law graduates holding a 3-year or 5-year LLB who want a Master of Laws (LLM) sit a separate postgraduate paper — AP PGLCET (cets.apsche.ap.gov.in) or TG PGLCET (lawcet.tgche.ac.in) — convened alongside LAWCET by SPMVV and Osmania University.\n\nPGLCET tests jurisprudence, constitutional law, public international law, mercantile law, labour law, and crimes/torts rather than beginner legal aptitude, and conducts its own LLM web counselling.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities conduct AP LAWCET and TG/TS LAWCET?',
        answerEn:
          'SPMVV, Tirupati, conducts AP LAWCET for APSCHE (cets.apsche.ap.gov.in/LAWCET/) covering Andhra Pradesh law colleges, while Osmania University, Hyderabad, conducts TG LAWCET for TGCHE (lawcet.tgche.ac.in) covering Telangana law colleges.',
      },
      {
        questionEn: 'Who takes the 5-year LAWCET versus the 3-year LAWCET?',
        answerEn:
          'Intermediate / Class 12 completers sit the 5-year integrated LLB LAWCET, while candidates who have completed (or are finishing) a bachelor’s degree sit the 3-year LLB LAWCET; each stream has its own merit list and college pool.',
      },
      {
        questionEn: 'Does LAWCET require prior memorisation of statute books?',
        answerEn:
          'The LLB papers focus on General Knowledge and Mental Ability, Current Affairs, and Legal Aptitude (including basic constitutional awareness and principle-fact reasoning) rather than advanced LLB coursework; verify the exact section weights on cets.apsche.ap.gov.in or lawcet.tgche.ac.in.',
      },
      {
        questionEn: 'Is there an upper age limit in AP LAWCET or TG LAWCET?',
        answerEn:
          'Age-limit and provisional-appearance clauses follow Bar Council of India norms and council notifications for that academic year; read the active eligibility clause on the official AP or Telangana LAWCET website before applying.',
      },
      {
        questionEn: 'How does seat allotment happen after AP or TG LAWCET results?',
        answerEn:
          'APSCHE and TGCHE run separate online web-counselling portals involving certificate verification, web-option entry in preference order, seat allotment by rank/local-area/reservation, tuition payment, and physical college reporting.',
      },
      {
        questionEn: 'Which test covers LLM admission in Andhra Pradesh and Telangana?',
        answerEn:
          'LLM applicants with an LLB degree sit AP PGLCET or TG PGLCET, notified on the same APSCHE and TGCHE portals with a doctrinal law syllabus and separate postgraduate counselling.',
      },
    ],
  },

  'uptac-aktu-counselling-process-explained': {
    descriptionEn:
      'UPTAC centralised counselling for AKTU-affiliated Uttar Pradesh technical institutes: JEE Main / CUET / NATA eligibility, choice locking, Freeze vs Float retention, internal sliding, and spot rounds.',
    sections: [
      {
        headingEn: 'Foreign Nationals, OCI/PIO & NRI Supernumerary Channels',
        bodyEn:
          'Centralised UPTAC merit rounds serve domestic entrance-exam qualifiers applying to Uttar Pradesh technical colleges. Foreign nationals, OCI/PIO cardholders, and NRI-sponsored applicants generally apply outside regular UPTAC merit rounds through institute-level supernumerary / NRI admission cells at AKTU constituent or affiliated colleges (while centrally funded institutes in UP may participate in DASA).\n\nInternational applicants admitted to an AKTU-affiliated institution must secure an Indian Student Visa before enrolment. Rules change frequently — verify NRI/foreign eligibility, fee structures, and visa documentation directly with the target institute and official Government of India portals before applying.',
        bullets: [
          'Foreign/NRI/OCI admissions are generally processed via institute-level supernumerary quotas rather than regular UPTAC rounds',
          'Centrally funded institutes in UP follow separate national channels such as DASA where applicable',
          'Confirm Indian Student Visa rules on official Government of India sources — general information, not immigration advice',
        ],
      },
      {
        headingEn: 'Scope of UPTAC & Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
        bodyEn:
          'Uttar Pradesh Technical Admission Counselling (UPTAC), coordinated with Dr. A.P.J. Abdul Kalam Technical University (aktu.ac.in) on the NIC counselling platform (admissions.nic.in / uptac.admissions.nic.in), is the unified state seat-allotment window for AKTU-affiliated engineering, architecture, pharmacy, management, and computer-application colleges across Uttar Pradesh.\n\nRather than filing separate college forms across hundreds of Uttar Pradesh institutes, eligible candidates register once on the UPTAC portal, undergo online document verification, and compete across sequential allotment rounds.',
      },
      {
        headingEn: 'Qualifying Entrance Scores (JEE Main, NATA, CUET) & Online Registration',
        bodyEn:
          'UPTAC maps different technical degrees to designated national entrance tests: first-year B.Tech seats primarily draw on JEE Main ranks, B.Arch seats draw on NATA / JEE Main Paper 2A as notified, and programmes such as B.Pharm, BHMCT, BFAD, BFA, MBA, MCA, and lateral-entry B.Tech use CUET UG / CUET PG scores per the annual Uttar Pradesh Government order.\n\nApplicants register on the active UPTAC NIC portal using their entrance-exam application number, upload Class 10/12 or graduation mark sheets plus UP domicile, category (SC/ST/OBC-NCL/EWS), and sub-category (Armed Forces, Freedom Fighter, PwD, Tuition Fee Waiver) certificates, and pay the non-refundable counselling registration fee.',
        bullets: [
          'Match your target degree (B.Tech, B.Arch, B.Pharm, MBA, MCA) to the notified JEE Main / NATA / CUET score',
          'Upload UP domicile, category, Rural Weightage, and Fee-Waiver (FW) certificates during online verification',
          'Verify the current cycle’s registration fee and deadline on aktu.ac.in and admissions.nic.in',
        ],
      },
      {
        headingEn: 'Ordering & Locking Institute–Branch Choices Across Uttar Pradesh',
        bodyEn:
          'Once online document verification clears without unresolved queries, the choice-filling dashboard opens the list of AKTU constituent institutes, state government engineering colleges (RECs), other participating state universities, and private colleges for which you qualify.\n\nArrange institute-and-branch (including Tuition Fee Waiver FW-code seats where eligible) strictly in descending order of true preference and lock your list before the round deadline; the allotment algorithm scans downward from Choice 1 and assigns the highest available option matching your rank and reservation pool.',
      },
      {
        headingEn: 'Seat Confirmation Fee, Freeze vs Float Options & Withdrawal Rules',
        bodyEn:
          'Candidates allotted a seat remit the notified seat-confirmation fee online within the round window to retain the allotment — non-payment cancels the allotted seat — and select their willingness option.\n\nChoosing Freeze locks the allotted institute and branch permanently and exits subsequent upgradation rounds. Choosing Float retains the currently allotted seat as a provisional fallback while keeping higher-ranked choices active for upward movement in the next round (if upgraded, the prior seat vacates automatically). Check the current UPTAC information brochure for round-specific refund/withdrawal cut-offs.',
      },
      {
        headingEn: 'Physical Institute Reporting, Internal Sliding & Special Vacant-Seat Rounds',
        bodyEn:
          'Following the designated main rounds, candidates with frozen or final allotted seats report physically at the allotted Uttar Pradesh institute with original certificates and balance institute fees within the mandatory reporting dates.\n\nReported candidates inside government/participating institutes may opt into branch-level internal sliding if offered that year, after which UPTAC conducts separate registration-and-payment special / spot rounds for seats remaining vacant on an All-India open basis. Confirm the exact round calendar on aktu.ac.in and admissions.nic.in before acting.',
        bullets: [
          'Pay the online seat-confirmation fee on time and complete physical reporting with original documents',
          'Check eligibility for post-reporting internal branch sliding inside your allotted institute',
          'Monitor special / spot round notices on aktu.ac.in for vacant government and private seats',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which authority coordinates UPTAC counselling in Uttar Pradesh?',
        answerEn:
          'UPTAC is coordinated through Dr. A.P.J. Abdul Kalam Technical University (aktu.ac.in) on the NIC counselling infrastructure (admissions.nic.in / uptac.admissions.nic.in) for admission to AKTU-affiliated and participating Uttar Pradesh technical institutions.',
      },
      {
        questionEn: 'Which entrance exams are accepted in UPTAC counselling?',
        answerEn:
          'First-year B.Tech admissions primarily use JEE Main ranks, B.Arch uses NATA / JEE Main Paper 2A as notified, and courses such as B.Pharm, MBA, MCA, and lateral-entry tracks use CUET UG or CUET PG per the current UPTAC brochure; verify exact paper mappings officially.',
      },
      {
        questionEn: 'How do Freeze and Float differ after a UPTAC seat allotment?',
        answerEn:
          'Freeze finalises your allotted college and branch immediately, whereas Float holds your current allotment (once you pay the seat-confirmation fee) while letting the system check your higher-ranked choices in the next round. Confirm exact round rules in the active UPTAC brochure.',
      },
      {
        questionEn: 'What happens to vacant seats after the main UPTAC rounds?',
        answerEn:
          'Institutes may run internal branch sliding among physically reported students, followed by UPTAC special / spot rounds for unfilled government and private seats under separate participation rules announced on aktu.ac.in.',
      },
      {
        questionEn: 'Where do I verify UPTAC registration and seat-confirmation fees?',
        answerEn:
          'Registration fees, category-wise seat-confirmation deposits, and withdrawal-refund deductions are set anew each admission year; check the official UPTAC information brochure linked from aktu.ac.in before paying.',
      },
      {
        questionEn: 'Do foreign nationals or NRI candidates participate in regular UPTAC rounds?',
        answerEn:
          'Foreign nationals, OCI/PIO, and NRI candidates typically apply through institute-managed supernumerary / NRI channels (or DASA at participating central institutes) rather than domestic UPTAC merit rounds; confirm institute rules and Indian Student Visa requirements on official portals.',
      },
    ],
  },

  'wbjee-exam-guide': {
    descriptionEn:
      'West Bengal Joint Entrance Examination (WBJEE) by WBJEEB: Paper I (Mathematics) & Paper II (Physics/Chemistry) OMR category-1/2/3 questions, GMR vs PMR ranks, domicile rules, and e-counselling.',
    sections: [
      {
        headingEn: 'Role of WBJEE & the West Bengal Joint Entrance Examinations Board',
        bodyEn:
          'The West Bengal Joint Entrance Examination (WBJEE), conducted annually by the West Bengal Joint Entrance Examinations Board (wbjeeb.nic.in), is the statutory state entrance test for undergraduate admission to Engineering & Technology, Pharmacy, and Architecture degrees across state universities (including Jadavpur University and Kalyani/Burdwan/Calcutta university departments), government engineering colleges, and self-financing institutes in West Bengal.',
      },
      {
        headingEn: '10+2 Subject Prerequisites, Age Rules & West Bengal Domicile Quotas',
        bodyEn:
          'Applicants must have passed or be appearing in 10+2 from a recognised board with Physics and Mathematics alongside Chemistry, Biotechnology, Biology, Computer Science, or another WBJEEB-approved technical vocational subject, meeting institute- and council-specific minimum marks and lower age limits (with an upper age limit applicable only to Marine Engineering).\n\nWhile candidates from across India may sit WBJEE for open-category seats in private institutes and select university pools, seats in West Bengal government engineering/pharmacy colleges and Tuition Fee Waiver (TFW) / reserved-category seats require a valid West Bengal domicile certificate in WBJEEB’s prescribed proforma.',
        bullets: [
          '10+2 pass/appearing with Physics, Mathematics, and an approved third science/technical subject',
          'Covers B.E./B.Tech, B.Pharm, and 5-year B.Arch (alongside NATA qualification for Architecture)',
          'West Bengal domicile proforma mandatory for state-government colleges, TFW, and reserved quotas',
          'Verify institute-specific subject percentages (such as Jadavpur University clauses) on wbjeeb.nic.in',
        ],
      },
      {
        headingEn: 'Two-Paper Offline OMR Pattern & Category I / II / III Question Types',
        bodyEn:
          'Unlike computer-based state tests, WBJEE is conducted offline on OMR sheets across two same-day papers: Paper I (Mathematics) and Paper II (Physics and Chemistry combined). Questions are grouped into distinctive marking categories — single-correct MCQs with fractional negative marking alongside higher-weightage and multiple-correct MCQs where partial/no-negative marking rules apply.\n\nSitting both Paper I and Paper II earns a General Merit Rank (GMR) for Engineering and Architecture, whereas Paper II alone yields a Pharmacy Merit Rank (PMR) for select pharmacy seats. Check the current WBJEE Information Bulletin on wbjeeb.nic.in for exact marks and category-wise scoring.',
      },
      {
        headingEn: 'WBJEEB Centralised Online E-Counselling & Mop-Up Rounds',
        bodyEn:
          'After GMR and PMR rank cards are issued, WBJEEB runs centralised online e-counselling (including separate JEE Main / NATA seat pools where notified): candidates register, pay the counselling fee, fill and lock institute–branch choices, receive round-1 allotment, pay the seat-acceptance fee, report at the allotted institute for physical document verification (choosing Yes/No upgradation), and optionally enter round-2 or the mop-up round.',
      },
      {
        headingEn: 'Verifying Official Information Bulletins & Seat Matrices on wbjeeb.nic.in',
        bodyEn:
          'Individual universities inside WBJEEB counselling — notably Jadavpur University — enforce higher Class 12 subject-mark thresholds than the baseline board minimum. Download the current WBJEE Information Bulletin, Counselling Notification, and participating-institute seat matrix directly from wbjeeb.nic.in before registering or locking choices.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between GMR and PMR in WBJEE?',
        answerEn:
          'WBJEE has two OMR papers: Paper I (Mathematics) and Paper II (Physics & Chemistry). Appearing in both papers generates a General Merit Rank (GMR) for Engineering/Architecture and Pharmacy, while appearing only in Paper II generates a Pharmacy Merit Rank (PMR); confirm exact rules on wbjeeb.nic.in.',
      },
      {
        questionEn: 'Is NATA also needed for B.Arch admission through WBJEEB counselling?',
        answerEn:
          'Yes — Council of Architecture norms require a valid NATA qualification (or notified national architecture test) alongside WBJEE eligibility for 5-year B.Arch seats in West Bengal; check the active WBJEE Information Bulletin on wbjeeb.nic.in.',
      },
      {
        questionEn: 'Can students from outside West Bengal appear for WBJEE?',
        answerEn:
          'All-India candidates may sit WBJEE for open-category seats in self-financing colleges and eligible university departments, whereas government engineering colleges, TFW seats, and state-reserved categories require West Bengal domicile under WBJEEB’s proforma.',
      },
    ],
  },

  'tnea-counselling-process-explained': {
    descriptionEn:
      'Tamil Nadu Engineering Admissions (TNEA) by DoTE on tneaonline.org: 200-mark normalised Class 12 PCM score, TFC verification, random-number tie-breaker, rank-grouped rounds, and Anna University NRI/FN route.',
    sections: [
      {
        headingEn: 'Foreign Nationals, OCI/PIO & CIWGC Admissions via Anna University CFA',
        bodyEn:
          'Domestic TNEA rank lists on tneaonline.org do not cover Foreign Nationals (FN), Non-Resident Indians (NRI), OCI/PIO cardholders, or Children of Indian Workers in Gulf Countries (CIWGC). For Anna University’s four university departments (CEG, ACTech, MIT, SAP) and participating colleges, those categories apply separately through Anna University’s Centre for Admissions (cfa.annauniv.edu) under supernumerary intake norms.\n\nForeign-passport holders admitted to study in Tamil Nadu also require an Indian Student Visa. Rules change frequently — verify eligibility, fee schedules, and visa paperwork directly on cfa.annauniv.edu and official Government of India portals before applying.',
      },
      {
        headingEn: 'How DoTE Runs Exam-Free Class 12 Merit Counselling Across Tamil Nadu',
        bodyEn:
          'Tamil Nadu Engineering Admissions (TNEA), administered by the Directorate of Technical Education (DoTE), Chennai, via tneaonline.org, is the single-window online counselling system for first-year B.E. / B.Tech seats across Anna University departments, government and government-aided engineering colleges, central technical institutes in the state, and convener-quota seats in self-financing engineering colleges.\n\nUnlike states that hold a separate engineering CET, TNEA derives its merit score solely from normalised Class 12 (HSC or equivalent) marks in Mathematics, Physics, and Chemistry scaled to 200 (Mathematics weighted to 100, Physics to 50, and Chemistry to 50).',
        bullets: [
          'Administered by DoTE, Government of Tamil Nadu, on tneaonline.org',
          'Covers Anna University campuses, government/aided colleges, and self-financing convener seats',
          'Uses a 200-mark normalised Class 12 Mathematics + Physics + Chemistry composite (no entrance test)',
          'Handles registration, TFC verification, choice locking, and allotment online',
        ],
      },
      {
        headingEn: 'Online Registration, Certificate Upload & TNEA Facilitation Centres (TFCs)',
        bodyEn:
          'Candidates create an application on tneaonline.org, enter HSC / CBSE / CISCE roll details and Class 12 PCM marks, pay the registration fee, and upload digital copies of Class 10 and 12 mark sheets, Transfer Certificate, Permanent Community Certificate, Nativity Certificate (where applicable), First-Graduate certificate, and Government-School 7.5% horizontal-quota records.\n\nDoTE verifies uploaded certificates online through TNEA Facilitation Centres (TFCs), calling candidates to a nearby TFC only when document discrepancies or special-reservation checks (such as eminent sports persons or differently-abled boards) require physical inspection.',
        bullets: [
          'Register on tneaonline.org and upload HSC/10+2 mark sheets, TC, and community/nativity certificates',
          'Certificates are verified by TNEA Facilitation Centres (TFCs) online or in person where flagged',
          'Special-category claims (Sports, Differently-Abled, Ex-Servicemen, 7.5% Govt School) undergo dedicated scrutiny',
          'Check the current TNEA Information Brochure on tneaonline.org for mandatory certificate formats',
        ],
      },
      {
        headingEn: 'Ten-Digit Random Number & Multi-Step Tie-Break Sequence',
        bodyEn:
          'Because tens of thousands of applicants cluster on identical 200-scale PCM cut-offs across HSC and central boards (after statutory board-mark normalisation where applicable), DoTE generates a unique computerised random number for every verified TNEA applicant prior to rank publication.\n\nTies on the 200-point composite are broken sequentially — starting with scaled Mathematics marks, then scaled Physics marks, then the optional fourth subject score, date of birth (older candidate first), and finally the assigned TNEA random number — to publish an unambiguous rank list.',
      },
      {
        headingEn: 'Rank-Grouped Counselling Rounds, Choice Preparation & Tentative Allotment',
        bodyEn:
          'General academic and vocational counselling runs across sequential online rounds grouped by rank bands. Within your assigned round’s choice-filling window, you add college-code and branch-code pairs from across Tamil Nadu in strict order of personal preference and lock the list.\n\nDoTE’s allotment engine processes choices by overall/community rank and reservation matrix to issue a Tentative Allotment on your dashboard; because you can only be allotted a college-branch code present on your list, include sufficient realistic choices in true priority order.',
        bullets: [
          'Counselling opens in sequential rank-band rounds on tneaonline.org',
          'Search colleges by TNEA 4-digit counselling code and arrange branches in genuine priority order',
          'Tentative allotment reflects your 200-mark rank, Tamil Nadu community category, and locked list',
          'Only college–branch combinations entered before choice locking are considered',
        ],
      },
      {
        headingEn: 'Tentative Allotment Confirmation (Accept / Upward) & College Reporting',
        bodyEn:
          'Within the short confirmation window following Tentative Allotment, candidates must select one of TNEA’s confirmation actions — such as accepting and joining the allotted college, accepting with upward movement within the same round’s vacant higher choices, declining current allotment to move to upward/next-round pools, or quitting counselling.\n\nOnce the Provisional Allotment Order (or TFC fee-payment order) is generated, pay the initial tuition deposit and report physically to the allotted engineering college or TFC with original certificates before the deadline, or the allotment lapses.',
      },
      {
        headingEn: 'Tamil Nadu Community Quotas, 7.5% Preferential Pool & Supplementary Counselling',
        bodyEn:
          'TNEA implements Tamil Nadu’s statutory community reservation matrix (OC, BC, BCM, MBC & DNC, SC, SCA, ST) alongside the 7.5% preferential horizontal reservation for students who studied Classes 6 to 12 in Tamil Nadu government schools, vocational streams, and management-quota rules in self-financing colleges.\n\nDoTE also holds online Supplementary Counselling (for late/compartment HSC qualifiers and unallotted candidates) plus an SCA-to-SC conversion round. Dates, cut-off trends, and fee rules change annually — verify every step directly on tneaonline.org.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Tamil Nadu conduct a separate entrance exam for TNEA B.E./B.Tech seats?',
        answerEn:
          'No. TNEA ranks candidates on normalised Class 12 marks out of 200 (Mathematics 100 + Physics 50 + Chemistry 50) without a separate state entrance test; confirm exact board-normalisation rules on tneaonline.org.',
      },
      {
        questionEn: 'Why does TNEA issue a random number to every applicant?',
        answerEn:
          'When candidates share identical 200-point PCM aggregates, Mathematics marks, Physics marks, fourth-subject scores, and dates of birth, TNEA uses the computer-assigned random number as the final tie-breaker to assign unique ranks.',
      },
      {
        questionEn: 'What is the tie-break order in the TNEA rank list?',
        answerEn:
          'Ties on the 200-mark composite are resolved sequentially using Mathematics percentage, Physics percentage, the optional fourth-subject score, older date of birth, and finally the TNEA random number; verify the current year’s brochure on tneaonline.org.',
      },
      {
        questionEn: 'Is there a limit on how many college–branch choices I can enter in TNEA?',
        answerEn:
          'TNEA lets you add as many eligible 4-digit college and branch combinations as you wish during your round’s choice-filling window; listing every acceptable option in genuine preference order reduces the risk of going unallotted.',
      },
      {
        questionEn: 'What options appear when a TNEA Tentative Allotment is released?',
        answerEn:
          'Candidates must log in within the confirmation window to choose between accepting and joining, accepting while requesting upward movement to higher preferences, or moving to subsequent rounds per DoTE’s active confirmation rules, followed by Provisional Allotment reporting.',
      },
      {
        questionEn: 'Where do I check the 7.5% government-school quota and Supplementary Counselling dates?',
        answerEn:
          'DoTE publishes separate schedules for Special Reservation, the 7.5% Tamil Nadu government-school preferential pool, General Rounds, and Supplementary Counselling exclusively on tneaonline.org each cycle.',
      },
    ],
  },

  'how-to-become-an-ias-officer': {
    descriptionEn:
      'Joining the Indian Administrative Service (IAS): UPSC Civil Services Examination (Prelims GS/CSAT, 9-paper Mains & Personality Test), LBSNAA Mussoorie training, and cadre allocation.',
    sections: [
      {
        headingEn: 'Constitutional Entry to the IAS via the UPSC Civil Services Examination',
        bodyEn:
          'The Indian Administrative Service (IAS) is one of India’s three All-India Services (alongside the IPS and Indian Forest Service), serving both the Union Government and state cadres across district administration, secretariat policy formulation, and public-enterprise governance.\n\nDirect recruitment to the regular IAS cadre occurs exclusively through the annual Civil Services Examination (CSE) conducted by the Union Public Service Commission (upsc.gov.in), which uses a single merit process to allocate candidates across the IAS, IFS, IPS, and Central Group A & B services.',
      },
      {
        headingEn: 'Three-Stage CSE Selection: Prelims (GS + CSAT), Written Mains & Interview',
        bodyEn:
          'Every CSE cycle runs over roughly a year across three sequential elimination stages published in UPSC’s Gazette notification:\n\nStage 1 (Civil Services Preliminary Examination) comprises two objective OMR papers — General Studies Paper I (counted for Mains shortlisting) and General Studies Paper II / CSAT (a qualifying aptitude paper with a fixed qualifying threshold). Stage 2 (Main Examination) is a multi-day descriptive written examination comprising qualifying Indian-language and English papers plus seven merit-counted papers (Essay, four General Studies papers, and two papers of one chosen Optional Subject). Stage 3 is the UPSC Board Personality Test (Interview) in New Delhi; combined Mains-plus-Interview marks determine final service ranking.',
        bullets: [
          'Prelims: two objective OMR papers — GS Paper I (merit screening) + CSAT Paper II (qualifying)',
          'Mains: two qualifying language papers + Essay, GS I–IV, and Optional Paper I–II (descriptive)',
          'Personality Test: oral interview before a UPSC board; Mains + Interview decide final rank',
        ],
      },
      {
        headingEn: 'Graduation Requirement, Citizenship, Age Caps & Permitted Attempts',
        bodyEn:
          'For appointment to the IAS (and IPS), the CSE notification stipulates Indian citizenship alongside a bachelor’s degree from a statutory central/state/deemed university or equivalent qualification recognised by the Government of India (final-year undergraduates may sit Prelims subject to submitting proof of passing before Mains).\n\nMinimum and upper age limits (reckoned on the cut-off date in the notification) and the lifetime ceiling on CSE attempts vary across General/EWS, OBC, SC/ST, and PwBD categories — verify exact figures in the live UPSC CSE Gazette notification on upsc.gov.in.',
      },
      {
        headingEn: 'LBSNAA Mussoorie Foundation Course, District Training & Cadre Allocation',
        bodyEn:
          'Candidates allotted to the IAS report as Officer Trainees to the Lal Bahadur Shastri National Academy of Administration (LBSNAA) in Mussoorie for the joint Foundation Course and Phase-I professional training, followed by roughly a year of supervised district practical training in their allotted state/joint cadre (assigned under the Department of Personnel & Training cadre-allocation policy) and Phase-II return at LBSNAA.',
      },
      {
        headingEn: 'Structuring Syllabus-Led Preparation Without Coaching Guarantees',
        bodyEn:
          'Preparing for the IAS centres on mastering the verbatim UPSC Prelims and Mains GS I–IV syllabus lines, choosing one sustainable Optional Subject early, integrating analytical current-affairs notes with static polity/economy/history/geography texts, and practising timed descriptive answer writing.\n\nAnnual IAS vacancies represent a small fraction of CSE test-takers, and no coaching institute can guarantee selection. Rely directly on official UPSC notifications, syllabi, and past question papers at upsc.gov.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can fresh graduates join the regular IAS cadre without taking the UPSC CSE?',
        answerEn:
          'No. Regular direct-recruitment entry into the Indian Administrative Service is conducted solely through the three-stage UPSC Civil Services Examination notified on upsc.gov.in (aside from statutory state-civil-service promotion/induction quotas for serving state officers).',
      },
      {
        questionEn: 'What counts as an attempt in the UPSC Civil Services Examination?',
        answerEn:
          'Appearing in at least one paper of the Preliminary Examination counts as an attempt toward your category’s permitted limit (merely submitting the form without sitting a Prelims paper does not). Check category-wise attempt caps in the current UPSC notification on upsc.gov.in.',
      },
      {
        questionEn: 'Where are newly selected IAS Officer Trainees trained?',
        answerEn:
          'IAS Officer Trainees complete their Foundation Course and professional phases at the Lal Bahadur Shastri National Academy of Administration (LBSNAA) in Mussoorie, interleaved with district field attachment in their allotted state or joint cadre.',
      },
    ],
  },

  'sebi-grade-a-exam-guide': {
    descriptionEn:
      'SEBI Grade A (Assistant Manager) recruitment: General, Legal, IT, Research, Engineering & Rajbhasha streams, Phase I dual-cutoff screening, Phase II descriptive/stream papers, and Interview.',
    sections: [
      {
        headingEn: 'SEBI’s Capital-Markets Mandate & Multi-Stream Grade A Recruitment',
        bodyEn:
          'The Securities and Exchange Board of India (SEBI) is India’s statutory capital- and securities-market regulator overseeing stock exchanges, mutual funds, listed issuers, and market intermediaries. To staff its regulatory departments, SEBI recruits Officer Grade A (Assistant Manager) cadres through its own national examination.\n\nUnlike generalist banking PO exams, SEBI Grade A partitions vacancies across specialist and general streams — historically General, Legal, Information Technology, Research, Official Language (Rajbhasha), and Engineering (Electrical/Civil) — combining a shared aptitude paper with domain-specific regulatory, financial, legal, or coding assessments.',
      },
      {
        headingEn: 'Recruitment Cycle Notifications on sebi.gov.in (Careers Section)',
        bodyEn:
          'SEBI publishes its Grade A recruitment advertisements, detailed syllabi, Phase I and Phase II information handouts, call letters, and merit lists directly under the Careers section of sebi.gov.in.\n\nBecause SEBI notifies Grade A vacancies according to internal cadre requirements rather than on a guaranteed calendar month each year, verify live openings and stream-wise post counts solely on sebi.gov.in.',
        bullets: [
          'Statutory recruiting authority: Securities and Exchange Board of India (SEBI)',
          'Authoritative portal: sebi.gov.in → Careers',
          'Cadre level: Officer Grade A (Assistant Manager)',
          'Stream-partitioned vacancies across General and specialist disciplines',
        ],
      },
      {
        headingEn: 'Stream-Specific Academic Qualifications (Master’s, LLB, B.Tech, CA/CFA/CS)',
        bodyEn:
          'Qualifying degrees in SEBI Grade A depend strictly on the stream applied for: recent General-stream notifications have accepted a Master’s degree in specified disciplines, a Bachelor’s in Law or Engineering, or professional credentials such as CA / CFA / CS / Cost Accountancy; the Legal stream requires an LLB; the Information Technology stream requires B.E./B.Tech or a Bachelor’s plus postgraduate computing degree; and Research, Rajbhasha, and Engineering streams stipulate specialised master’s or engineering degrees.\n\nUpper-age ceilings, category relaxations, and rules on whether candidates may apply across multiple streams are defined anew in each SEBI advertisement — read the official table on sebi.gov.in line by line before paying the fee.',
        bullets: [
          'General stream typically accepts specified Master’s, B.E./B.Tech, LLB, or CA/CFA/CS/ICWA credentials',
          'Legal, IT, Research, Rajbhasha, and Engineering streams enforce dedicated degree prerequisites',
          'Upper age limits and multi-stream application rules are fixed per SEBI advertisement',
          'Confirm exact qualification wording on sebi.gov.in before submitting',
        ],
      },
      {
        headingEn: 'Three-Phase Selection: Qualifying Phase I, Merit Phase II & Phase III Interview',
        bodyEn:
          'SEBI Grade A selection runs across Phase I (online screening), Phase II (online merit examination), and Phase III (Interview).\n\nIn recent General and specialist patterns, Phase I features two objective papers with negative marking — Paper 1 (General Awareness with financial-sector focus, English, Quantitative Aptitude, and Reasoning) and Paper 2 (stream syllabus: Commerce, Accountancy, Management, Finance, Costing, Companies Act & Economics for General; or domain subjects / IT coding as notified) — applying fixed sectional/paper minimum qualifying percentages plus an aggregate cut-off strictly for screening. Phase II comprises Paper 1 (online keyboard-typed Descriptive English) and Paper 2 (high-weightage stream paper, including coding tests for IT in notified cycles); final selection combines weighted Phase II and Phase III Interview scores.',
        bullets: [
          'Phase I: Paper 1 (aptitude + financial GA) & Paper 2 (stream subjects) — screening only, with minimum percentage bars',
          'Phase II: Paper 1 (Descriptive English) & Paper 2 (merit-heavy stream/coding paper)',
          'Phase III: Personal Interview (with optional Hindi/English election)',
          'Confirm exact paper weights and cut-off formulas in the active sebi.gov.in handout',
        ],
      },
      {
        headingEn: 'Balancing Phase I Qualifying Cut-Offs with Deep Stream-Paper Study',
        bodyEn:
          'Because Phase I Paper 2 and Phase II Paper 2 share the core stream syllabus (such as Companies Act provisions, Indian Accounting Standards, costing, corporate finance, and securities-market economics in the General stream, or data structures/coding in IT), serious aspirants study the stream subjects to Phase-II depth from Day 1 while maintaining timed mock accuracy for Phase I Paper 1 and keyboard drafting for Descriptive English.\n\nNo coaching course can guarantee shortlisting in a small-vacancy regulator recruitment; anchor your study plan in SEBI’s official syllabus PDF and information handouts.',
      },
      {
        headingEn: 'Pre-Application Checklist on sebi.gov.in',
        bodyEn:
          'Before applying, open the active Grade A PDF on sebi.gov.in to confirm open streams, category-wise vacancies, degree-completion cut-off dates, Phase I minimum paper-1/paper-2/aggregate qualifying percentages, Phase II paper format, probation bond/service conditions, and fee rules.\n\nExam structures and stream syllabi can change between notifications — always verify directly on sebi.gov.in.',
        bullets: [
          'Check open streams, category vacancies, and degree-completion cut-off date',
          'Verify Phase I minimum paper-wise and aggregate qualifying percentages',
          'Confirm Phase II stream syllabus (including any IT coding platform rules) and weights',
          'Download official notices and handouts solely from sebi.gov.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialist and general streams are offered in SEBI Grade A?',
        answerEn:
          'SEBI Grade A advertisements have covered General, Legal, Information Technology, Research, Official Language (Rajbhasha), and Engineering streams, though not every stream opens in every recruitment cycle; check the live vacancy table on sebi.gov.in.',
      },
      {
        questionEn: 'How does SEBI Grade A differ structurally from RBI Grade B?',
        answerEn:
          'SEBI regulates securities markets and uses a two-paper stream-heavy Phase I (with fixed minimum qualifying percentage bars) where General-stream Paper 2 covers Accountancy, Costing, Companies Act, Finance, Management, and Economics, whereas RBI Grade B is central-banking focused with a single aptitude-heavy Phase I paper. Compare both official notifications directly.',
      },
      {
        questionEn: 'Do Phase I marks count toward final SEBI Grade A merit?',
        answerEn:
          'In recent SEBI Grade A patterns, Phase I serves purely as a qualifying screening stage to shortlist candidates for Phase II, while final merit combines weighted Phase II marks and the Phase III Interview; confirm the active cycle’s weightage rule on sebi.gov.in.',
      },
      {
        questionEn: 'Does SEBI Grade A carry negative marking in objective papers?',
        answerEn:
          'Yes — objective MCQs in Phase I (and objective Phase II papers) apply negative marking as specified in SEBI’s information handout; check the exact deduction per paper on sebi.gov.in before exam day.',
      },
      {
        questionEn: 'Where are official SEBI Grade A syllabi and handouts published?',
        answerEn:
          'Every advertisement, stream-wise syllabus appendix, Phase I/II information handout, and result PDF is published under the Careers section of sebi.gov.in.',
      },
    ],
  },

  'list-of-national-law-universities': {
    descriptionEn:
      'National Law Universities (NLUs) in India: state-legislature autonomy, 5-year integrated BA/BBA/B.Sc LLB & 1-year LLM tracks, Consortium CLAT vs NLU Delhi AILET, and neutral shortlisting.',
    sections: [
      {
        headingEn: 'Statutory State-Legislature Structure of India’s NLUs',
        bodyEn:
          'India’s National Law Universities (NLUs) are autonomous public law universities established under individual State Legislature Acts (with the Chief Justice of India or High Court Chief Justice typically serving as Visitor/Chancellor) and recognised by the UGC and Bar Council of India to deliver residential five-year integrated undergraduate law degrees, one-year LLMs, and doctoral research.\n\nBeginning with the National Law School of India University (NLSIU), Bengaluru, established in 1987, the NLU network has expanded across more than twenty states; nearly all participate in the Consortium of National Law Universities’ Common Law Admission Test (CLAT, consortiumofnlus.ac.in), while National Law University, Delhi, conducts its own All India Law Entrance Test (AILET).',
      },
      {
        headingEn: 'Illustrative Participating NLUs Across Regions',
        bodyEn:
          'Because newly enacted state NLUs join the Consortium periodically and individual campuses offer distinct combinations of B.A. LL.B. (Hons.), B.B.A. LL.B. (Hons.), B.Com. LL.B., B.Sc. LL.B., or 3-year LL.B. tracks, consult the live Participating Universities directory on consortiumofnlus.ac.in (plus nludelhi.ac.in) for the complete roster. Long-established campuses include:',
        bullets: [
          'National Law School of India University (NLSIU), Bengaluru — CLAT Consortium member (plus separate 3-year LLB NLSAT)',
          'NALSAR University of Law, Hyderabad — CLAT Consortium member',
          'National Law University, Delhi (NLUD) — separate AILET admission portal',
          'The West Bengal National University of Juridical Sciences (WBNUJS), Kolkata — CLAT Consortium member',
          'National Law University, Jodhpur (NLUJ) — CLAT Consortium member',
          'Gujarat National Law University (GNLU), Gandhinagar (and Silvassa campus) — CLAT Consortium member',
        ],
      },
      {
        headingEn: 'CLAT Centralised Counselling, State Domicile Quotas & AILET',
        bodyEn:
          'Undergraduate (5-year integrated LLB after 10+2) and postgraduate (LLM after LLB) seats across Consortium NLUs are allotted through centralised online CLAT admissions counselling on consortiumofnlus.ac.in across multiple allotment lists using Freeze, Float, and Exit options, whereas NLU Delhi runs independent AILET counselling.\n\nMany state-enacted NLUs reserve a statutory proportion of seats for state-domicile candidates alongside All-India categories, and several maintain separate Foreign National / NRI / OCI supernumerary channels — inspect each NLU’s brochure on consortiumofnlus.ac.in before ordering preferences.',
      },
      {
        headingEn: 'Comparing NLUs on Verifiable Academic & Financial Facts',
        bodyEn:
          'Avoid informal "tier" blogs when ordering your CLAT preference list. Instead, compare participating NLUs using verifiable disclosures on consortiumofnlus.ac.in and each university’s official website: exact integrated degree streams offered, total residential tuition and hostel fees, state-domicile vs All-India seat splits, moot-court/clinic and exchange rules, and campus infrastructure.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where can I check the exact current count of NLUs participating in CLAT?',
        answerEn:
          'Open the Participating Universities page on consortiumofnlus.ac.in for the current cycle’s Consortium roster, seat matrices, and fee brochures, remembering that National Law University, Delhi, admits separately via AILET.',
      },
      {
        questionEn: 'Do all NLUs admit through CLAT?',
        answerEn:
          'Almost all NLUs admit 5-year integrated LLB and LLM cohorts through CLAT (consortiumofnlus.ac.in); National Law University, Delhi, conducts AILET instead, and select 3-year unitary LLB programmes (such as NLSIU’s 3-year LL.B. via NLSAT) run their own institutional test.',
      },
      {
        questionEn: 'Which was the first National Law University established in India?',
        answerEn:
          'The National Law School of India University (NLSIU) in Bengaluru, established under Karnataka statute in 1987, pioneered the autonomous five-year integrated NLU model in India.',
      },
    ],
  },

  'bba-course-guide': {
    descriptionEn:
      'Bachelor of Business Administration (BBA) in India: 3-year / NEP 4-year Honours structure, AICTE & UGC frameworks, CUET UG / IPMAT / NPAT / SET entry routes, and BBA vs B.Com vs BMS.',
    sections: [
      {
        headingEn: 'Structure of the BBA Degree Under UGC & AICTE Frameworks',
        bodyEn:
          'The Bachelor of Business Administration (BBA) is an undergraduate management degree offered across central universities, state universities, deemed-to-be universities, and affiliated colleges in India — structured either as a traditional three-year (six-semester) degree or as a four-year NEP 2020 Honours / Honours-with-Research curriculum (ugc.gov.in), with undergraduate management institutions also brought under AICTE regulatory norms.\n\nUnlike general arts or pure accounting degrees, the BBA centres on organisational decision-making across marketing, corporate finance, operations, human resources, and business analytics.',
      },
      {
        headingEn: 'Class 12 Eligibility & Entrance Routes (CUET UG, IPMAT, NPAT, SET)',
        bodyEn:
          'Most universities welcome Class 12 completers from Science, Commerce, or Humanities streams who meet the institution’s minimum aggregate percentage, though select quantitative BBA / BMS programmes stipulate Class 12 Mathematics or Applied Mathematics.\n\nCentral universities (such as Delhi University’s BMS/BBA-FIA via CSAS) admit through NTA’s CUET UG (cuet.nta.nic.in); several IIMs offer five-year Integrated Programmes in Management (IPM) via IPMAT / JIPMAT; deemed and state universities conduct tests such as NMIMS NPAT, Symbiosis SET, Christ entrance, or GGSIPU CET; and many state-affiliated colleges admit on Class 12 merit or state CETs.',
        bullets: [
          'Central universities: CUET UG (cuet.nta.nic.in) — check mandatory General Test / Mathematics / Language mapping per university',
          'Integrated 5-year BBA-MBA at participating IIMs: IPMAT / JIPMAT',
          'Deemed & state universities: NPAT, SET, IPU CET, state CETs, or Class 12 merit — verify on the college site',
        ],
      },
      {
        headingEn: 'Semester Coursework, Case Pedagogy & Summer Internships',
        bodyEn:
          'Early BBA semesters build a quantitative and economic base — micro- and macroeconomics, financial and cost accounting, business statistics, business law, and organisational behaviour — before branching into functional electives (finance, marketing, HR, supply chain, international business, or analytics).\n\nPrograms typically require presentation-led case work, a compulsory corporate summer internship after the second year, and a final-year dissertation or capstone project (extended into research or advanced electives in NEP four-year Honours tracks).',
        bullets: [
          'Foundation semesters: economics, accounting, business statistics, commercial law, OB',
          'Experiential learning: mandatory summer corporate internship and capstone project',
          'Final-year electives: finance, marketing, HR, operations/supply chain, or business analytics',
        ],
      },
      {
        headingEn: 'Post-BBA Progression: MBA Entrance Tests, Professional Charters & Corporate Entry',
        bodyEn:
          'Graduates follow three main post-BBA paths depending on individual aptitude and market demand:\n\nMany sit postgraduate management exams — CAT, XAT, GMAT, CMAT, SNAP, NMAT, or CUET PG — either directly or after gaining one to three years of corporate work experience.\n\nOthers enter analyst, sales/marketing, operations, HR, banking, or consulting-support roles via campus or off-campus recruitment, or pair their BBA with professional credentials (CFA, ACCA, CMA, CS, or CA). No undergraduate degree guarantees campus placement or a specific salary.',
        bullets: [
          'Postgraduate MBA / PGDM admission via CAT, XAT, GMAT, CMAT, or CUET PG',
          'Entry-level analyst, commercial operations, sales/marketing, banking, and HR roles',
          'Parallel professional certifications such as CFA, CMA (ICMAI), CS (ICSI), or CA (ICAI)',
        ],
      },
      {
        headingEn: 'Choosing Between BBA, B.Com (Hons) & BMS',
        bodyEn:
          'BBA, B.Com (Hons), and BMS (Bachelor of Management Studies) overlap in commerce fundamentals yet serve distinct academic preferences.\n\nBBA and BMS emphasise case-based functional management, organisational leadership, marketing, and operations (with BMS at select central/state universities carrying heavier quantitative economics and mathematics prerequisites), whereas B.Com (Hons) goes far deeper into statutory financial reporting, corporate/direct/indirect taxation, auditing, and cost accounting. Compare the exact semester syllabus, Class 12 Mathematics rules, and fee schedule on each university’s official website before choosing.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are Science and Humanities students eligible for BBA in India?',
        answerEn:
          'Yes — most BBA programmes accept Class 12 graduates from Science, Commerce, or Arts/Humanities streams, provided they meet the minimum percentage and any Mathematics requirement set by that specific university.',
      },
      {
        questionEn: 'When is CUET UG required for BBA admission?',
        answerEn:
          'CUET UG (cuet.nta.nic.in) is mandatory for BBA/BMS seats at participating central universities (and adopting state/deemed universities), whereas other deemed universities, IIM IPM tracks, and state colleges use their own entrance tests or Class 12 merit; verify on the target institution’s official portal.',
      },
      {
        questionEn: 'Does completing a BBA give an advantage in MBA admissions?',
        answerEn:
          'A BBA builds familiarity with accounting, economics, and management frameworks taught in an MBA, and academic-diversity rules at some business schools treat non-engineering degrees distinctly; however, MBA admissions welcome graduates from every discipline and weigh entrance scores, academics, and work experience together.',
      },
    ],
  },
};
