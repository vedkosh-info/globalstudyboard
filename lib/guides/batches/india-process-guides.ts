import type { Guide } from '../../guides';

// ─────────────────────────────────────────────────────────────────────────────
// India Process & Scholarship Guides (Batch 1D)
//
// Authoritative process explainers covering ICCR A2A scholarships, AIU foreign
// board/degree equivalence, COAP vs CCMT M.Tech. counselling through GATE, and
// CCMN M.Sc. counselling through IIT JAM. Every hard fact is verified against
// live HTTP-200 official Government of India (.gov.in / .nic.in) and statutory
// institute (.ac.in) portals on 2026-11-29.
// ─────────────────────────────────────────────────────────────────────────────

export const INDIA_PROCESS_GUIDES: Guide[] = [
  {
    slug: 'iccr-scholarships-a2a-portal-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'international',
    titleEn: 'ICCR Scholarships & A2A Portal Guide for Studying in India',
    descriptionEn:
      'How foreign nationals apply through the Indian Council for Cultural Relations (ICCR) Admissions to Alumni (A2A) portal across 21 Government of India scholarship schemes.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'What ICCR scholarships cover and who administers them',
        bodyEn:
          'The Indian Council for Cultural Relations (ICCR), an autonomous body of the Government of India, awards more than 3,000 scholarships annually across 21 distinct scholarship schemes to foreign nationals from roughly 180 countries, supporting a combined student body of over 6,000 ICCR scholars enrolled across India in any given academic year.\n\nOf the 21 schemes, six are funded directly from ICCR’s own grant while the remaining schemes are administered on behalf of the Ministry of External Affairs (MEA) and the Ministry of Ayush. Awards span undergraduate, postgraduate and Ph.D. degrees (as well as dedicated Ayush degrees and language/performing-arts diploma or certificate tracks where notified), hosted at empanelled Central and State Universities, IITs, NITs and agricultural institutions.',
        sourceUrls: [
          'https://a2ascholarships.iccr.gov.in/home/page/about-us',
          'https://a2ascholarships.iccr.gov.in/',
        ],
      },
      {
        headingEn: 'How the Admissions to Alumni (A2A) portal works',
        bodyEn:
          'Launched on 17 January 2018, ICCR’s digitized **Admissions to Alumni (A2A) Portal** (`a2ascholarships.iccr.gov.in`) is the single official application gateway — foreign applicants do not pay middlemen or submit paper dossiers outside the portal unless instructed by their local Indian Mission.\n\nInside A2A, prospective scholars create an account for the active registration year, browse empanelled Indian universities and eligible courses under the schemes open to their country of citizenship, and upload certified academic transcripts, English translations, passport bio-pages, medical fitness forms and research proposals (for Ph.D. applicants).',
        bullets: [
          'Check scheme eligibility by nationality: country-specific schemes (such as Africa, neighbouring-country, ASEAN, Commonwealth or Ayush tracks) determine seat quotas and stipend norms.',
          'Verify university-level course prerequisites before shortlisting: IITs and NITs evaluate academic background, mathematics/science preparation and English proficiency independently before accepting an A2A file.',
          'Note restricted disciplines: MBBS, BDS and super-specialty clinical medical seats are generally excluded from standard ICCR cultural/general schemes (whereas BAMS/BHMS/BUMS/BSMS run under dedicated Ministry of Ayush schemes on A2A).',
        ],
        sourceUrls: [
          'https://a2ascholarships.iccr.gov.in/home/page/about-us',
          'https://a2ascholarships.iccr.gov.in/',
          'https://iitr.ac.in/internationalrelations/HowToApply.html',
        ],
      },
      {
        headingEn: 'Two-stage review: university acceptance vs Indian Mission award',
        bodyEn:
          'An application on A2A passes through two distinct checkpoints. First, your chosen empanelled Indian universities/institutes review your academic dossier inside their institutional A2A dashboard — for example, NIT Rourkela and IIT Roorkee route ICCR files to their International Relations and academic departments to confirm programme eligibility.\n\nSecond, once one or more universities mark provisional willingness to admit, the Indian Embassy or High Commission in your home country conducts final scholarship selection, verifies original documents, issues the official Scholarship Offer Letter, and processes the Indian Student Visa (S-Visa) or Research Visa.',
        sourceUrls: [
          'https://a2ascholarships.iccr.gov.in/home/page/about-us',
          'https://www.nitrkl.ac.in/InternationalStudent/',
          'https://iitr.ac.in/internationalrelations/HowToApply.html',
        ],
      },
      {
        headingEn: 'Comparing ICCR A2A, DASA and Study in India (SII)',
        bodyEn:
          'International applicants targeting Indian engineering and science universities often confuse three separate Government of India portals. **ICCR A2A** is strictly for foreign citizens (non-Indian passport holders; NRIs holding Indian passports are not eligible) seeking Government-sponsored scholarships through Indian Missions.\n\nBy contrast, **Direct Admission of Students Abroad (DASA)** is a self-financed/CIWG tuition-based seat allocation scheme for Foreign Nationals, OCIs, PIOs and NRIs into NITs, IIITs, SPAs and CFTIs, while the **Study in India (SII)** portal aggregates fee waivers and direct international seats across partner institutions. Always verify current year deadlines, age limits and visa rules on `a2ascholarships.iccr.gov.in` and with your local Indian Mission.',
        sourceUrls: [
          'https://a2ascholarships.iccr.gov.in/home/page/about-us',
          'https://www.nitrkl.ac.in/InternationalStudent/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Non-Resident Indians (NRIs) holding an Indian passport eligible for ICCR A2A scholarships?',
        answerEn:
          'No. ICCR scholarship schemes on the A2A portal are meant for foreign nationals holding non-Indian citizenship; Indian passport holders (NRIs) instead use schemes such as DASA (including CIWG in Gulf countries) or institutional NRI categories.',
        sourceUrls: [
          'https://a2ascholarships.iccr.gov.in/home/page/about-us',
          'https://www.nitrkl.ac.in/InternationalStudent/',
        ],
      },
      {
        questionEn: 'Does submitting an A2A form guarantee admission at an IIT or NIT?',
        answerEn:
          'No. Empanelled institutes such as IITs and NITs independently review academic transcripts and departmental prerequisites before confirming admission willingness, after which the Indian Mission finalises scholarship allotment.',
        sourceUrls: [
          'https://iitr.ac.in/internationalrelations/HowToApply.html',
          'https://www.nitrkl.ac.in/InternationalStudent/',
        ],
      },
    ],
    keyFacts: [
      { label: 'Official portal', value: 'Admissions to Alumni (A2A) Portal — a2ascholarships.iccr.gov.in' },
      { label: 'Annual scale', value: '3,000+ scholarships/year across 21 schemes for ~180 countries (~6,000 active scholars)' },
      { label: 'Funding bodies', value: 'ICCR (6 schemes directly) + Ministry of External Affairs (MEA) & Ministry of Ayush' },
      { label: 'Degree levels', value: 'Undergraduate, Postgraduate, Ph.D. & notified Ayush / language / performing-arts tracks' },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'gre'],
    relatedCollegeSlugs: ['university-of-delhi', 'jawaharlal-nehru-university', 'banaras-hindu-university', 'iit-roorkee', 'nit-rourkela'],
    relatedGuideSlugs: ['scholarships-for-international-students-in-india', 'student-visa-for-studying-in-india', 'dasa-scheme-for-foreign-and-nri-students'],
    sources: [
      { label: 'ICCR A2A Portal — About Us (21 schemes, 3,000+ annual awards & ~180 countries)', url: 'https://a2ascholarships.iccr.gov.in/home/page/about-us' },
      { label: 'ICCR Admissions to Alumni (A2A) — Official Application Portal', url: 'https://a2ascholarships.iccr.gov.in/' },
      { label: 'NIT Rourkela — International Student Admission Schemes (DASA, ICCR & SII)', url: 'https://www.nitrkl.ac.in/InternationalStudent/' },
      { label: 'IIT Roorkee International Relations — How to Apply (ICCR, SII & Embassy Routes)', url: 'https://iitr.ac.in/internationalrelations/HowToApply.html' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['ICCR scholarship guide', 'A2A portal ICCR India', 'Government of India scholarship foreign students', 'ICCR vs Study in India'],
    tags: ['studying-in-india-as-an-international-student', 'scholarships', 'indian-scholarships-in-depth', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'aiu-equivalence-certificate-foreign-boards-and-degrees-india',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'AIU Equivalence Certificate Guide: Foreign Boards & Degrees',
    descriptionEn:
      'When students with IB, Cambridge A-Levels, overseas high-school diplomas or foreign degrees need an AIU Equivalence Certificate in India — and the four statutory rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'What the AIU Equivalence Certificate is and its statutory mandate',
        bodyEn:
          'Since 1925, the **Association of Indian Universities (AIU)** has served as India’s national body for granting academic equivalence to qualifications awarded by accredited foreign school boards and foreign universities. Under Government of India (MHRD) Gazette Notification **No. F.15-17/94-TS IV dated 13 March 1995**, foreign qualifications equated by AIU are recognized for admission to higher studies in India and for Central Government employment.\n\nIn recent admission cycles, national portals such as UCEED also reference the University Grants Commission’s equivalence portal (`equivalence.ugc.ac.in`) alongside AIU for 10+2 equivalence where applicable — always check which authority your target brochure specifies.',
        sourceUrls: [
          'https://evaluation.aiu.ac.in/',
          'https://www.uceed.iitb.ac.in/2027/eligibility-exam.html',
        ],
      },
      {
        headingEn: 'Who actually needs an AIU Equivalence Certificate (and who does not)',
        bodyEn:
          'Two distinct student groups encounter AIU equivalence requirements during Indian admissions: Class 12 applicants from international or overseas school boards, and bachelor’s/master’s graduates returning to India with a foreign university degree.\n\nFor **Class 12 / senior-secondary applicants**, Indian institutes distinguish between boards listed under the Council of Boards of School Education in India (COBSE) and non-COBSE foreign boards. For example, IISc Bangalore’s B.S. (Research) selection rules state that candidates from a COBSE-recognised board do not need an AIU certificate, whereas foreign nationals or students from non-COBSE overseas boards must upload an AIU Equivalence Certificate by counselling. Similarly, for **postgraduate and MBA admissions**, both CCMT/CCMN (`ccmt.admissions.nic.in`) and Symbiosis (`snaptest.org`) explicitly require NRI and foreign-university degree holders to furnish an AIU Equivalence Certificate.',
        sourceUrls: [
          'https://evaluation.aiu.ac.in/',
          'https://bs-ug.iisc.ac.in/admissions/selection-process',
          'https://ccmt.admissions.nic.in/',
          'https://www.snaptest.org/documents/SNAP-2026-Bulletin.pdf',
        ],
      },
      {
        headingEn: 'AIU’s four mandatory parameters for foreign university degrees',
        bodyEn:
          'Before paying tuition at an overseas university with plans to pursue a master’s degree, Ph.D. or public-sector career in India later, verify that your programme satisfies all four statutory parameters published on `evaluation.aiu.ac.in`:',
        bullets: [
          '(a) Home-country accreditation: the awarding foreign university must be approved, recognised or accredited in its own country.',
          '(b) Full-time regular on-campus mode: the student must have pursued the degree as a full-time regular student on the university’s home campus or a duly approved offshore campus (purely online, distance, or unapproved franchise/external degrees are not accorded equivalence).',
          '(c) Minimum prescribed duration: the programme length must be at least equal to the corresponding Indian university degree duration.',
          '(d) Entry eligibility parity: minimum admission requirements into the foreign degree must be at least equivalent to those prescribed by Indian universities.',
        ],
        sourceUrls: ['https://evaluation.aiu.ac.in/'],
      },
      {
        headingEn: 'How to apply on evaluation.aiu.ac.in — and regulated-profession limits',
        bodyEn:
          'Applications are submitted online on AIU’s Evaluation Portal (`evaluation.aiu.ac.in`), which separates **Foreign Qualification** (overseas bachelor’s/master’s/doctoral degrees), **Foreign School Board** (GCE A-Levels, IB Diploma/Course, US High School Diploma and national overseas 12-year school systems), and **Indian School Board** verification.\n\nKeep one crucial legal boundary in mind: AIU grants *academic* equivalence only. Professional licensing in regulated fields — such as medicine (National Medical Commission — NMC), dentistry (DCI), architecture (Council of Architecture), pharmacy (PCI) and law practice (Bar Council of India) — is governed by each statutory professional council rather than AIU alone. Confirm exact subject combinations (e.g., minimum A-Level passes + O-Levels, or IB Diploma vs IB Certificate rules) on `evaluation.aiu.ac.in` well ahead of counselling deadlines.',
        sourceUrls: [
          'https://evaluation.aiu.ac.in/',
          'https://aiu.ac.in/frontpage/faqs/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are online or distance-learning foreign degrees eligible for an AIU Equivalence Certificate?',
        answerEn:
          'No. Parameter (b) on evaluation.aiu.ac.in requires the foreign degree to have been pursued as a full-time regular student on the university’s origin campus or a duly approved offshore campus.',
        sourceUrls: ['https://evaluation.aiu.ac.in/'],
      },
      {
        questionEn: 'Can an NRI with a foreign B.Tech./B.S. degree participate in CCMT or CCMN counselling?',
        answerEn:
          'Yes — CCMT and CCMN state that NRI candidates holding a foreign degree and a valid GATE or JAM score are eligible, provided the qualifying foreign degree is recognised by the Association of Indian Universities (AIU).',
        sourceUrls: ['https://ccmt.admissions.nic.in/', 'https://ccmn.admissions.nic.in/'],
      },
    ],
    keyFacts: [
      { label: 'Issuing authority', value: 'Association of Indian Universities (AIU) — evaluation.aiu.ac.in' },
      { label: 'Statutory basis', value: 'Govt. of India Gazette Notification No. F.15-17/94-TS IV (13 March 1995)' },
      { label: 'Delivery rule', value: 'Full-time regular on-campus study required (origin or approved offshore campus)' },
      { label: 'Regulated fields', value: 'Academic equivalence only; NMC/BCI/CoA/PCI govern professional practice' },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'uceed', 'gate', 'iit-jam', 'snap'],
    relatedCollegeSlugs: ['iisc-bangalore', 'iit-bombay', 'university-of-delhi', 'symbiosis-international-pune'],
    relatedGuideSlugs: ['oci-and-pio-students-studying-in-india', 'dasa-scheme-for-foreign-and-nri-students'],
    sources: [
      { label: 'AIU Evaluation Portal — Gazette Notification & Four Statutory Equivalence Criteria', url: 'https://evaluation.aiu.ac.in/' },
      { label: 'Association of Indian Universities — Student Information Services FAQs', url: 'https://aiu.ac.in/frontpage/faqs/' },
      { label: 'IISc Bangalore B.S. (Research) — COBSE vs AIU Equivalence Requirement', url: 'https://bs-ug.iisc.ac.in/admissions/selection-process' },
      { label: 'UCEED 2027 — Qualifying Examination (AIU & UGC Equivalence)', url: 'https://www.uceed.iitb.ac.in/2027/eligibility-exam.html' },
      { label: 'CCMT 2026 — AIU Equivalence Rule for NRI Foreign Degrees', url: 'https://ccmt.admissions.nic.in/' },
      { label: 'CCMN 2026 — AIU Equivalence Rule for NRI Foreign Degrees', url: 'https://ccmn.admissions.nic.in/' },
      { label: 'SIU — SNAP 2026 Bulletin (AIU Equivalence for Foreign University Graduates)', url: 'https://www.snaptest.org/documents/SNAP-2026-Bulletin.pdf' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['AIU equivalence certificate', 'evaluation.aiu.ac.in guide', 'foreign degree equivalence India', 'IB A-Level AIU certificate'],
    tags: ['admission-essentials-and-documents', 'college-quality-and-recognition', 'school-and-boards', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'coap-and-ccmt-mtech-counselling-through-gate-explained',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'COAP vs CCMT Explained: M.Tech Counselling Through GATE',
    descriptionEn:
      'How GATE qualifiers apply for M.Tech., M.Arch. and M.Plan. seats across IITs and IISc (via COAP + separate institute portals) versus NITs, IIITs and CFTIs (via CCMT).',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Why GATE qualifiers face two completely different portals',
        bodyEn:
          'Unlike JoSAA at the undergraduate level — where IITs and NITs share a single choice-filling portal — postgraduate engineering admissions using GATE scores split into two separate systems: the **Common Offer Acceptance Portal (COAP)** for IITs and IISc Bangalore, and **Centralized Counselling for M.Tech./M.Arch./M.Plan. Admissions (CCMT)** (`ccmt.admissions.nic.in`) for NITs, IIEST Shibpur, and participating IIITs and CFTIs.\n\nBecause GATE scores remain valid for **three years from the date of result announcement**, candidates holding valid GATE scorecards from any of the three eligible years (for example, 2024, 2025 or 2026 in the 2026 session) can participate in both COAP and CCMT.',
        sourceUrls: [
          'https://ccmt.admissions.nic.in/',
          'https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf',
        ],
      },
      {
        headingEn: 'How COAP works for IITs & IISc: offer viewer, NOT an application form',
        bodyEn:
          'The single costliest mistake GATE qualifiers make is registering on COAP and assuming they have applied to IITs. **COAP is only a common offer-synchronization window, not an admission application portal.**\n\nTo receive an M.Tech. offer at an IIT or IISc, you must: (1) register free on the active year’s COAP portal to generate your unique **COAP Registration ID**, and (2) submit separate online PG applications (and pay separate application fees before March/April deadlines) on every individual institute’s portal — such as `acad.iitb.ac.in/admissions/masters`, `iitmandi.ac.in/admissions/pg-admissions`, `iitbhu.ac.in/dean/doaa/admission/pg` or `iisc.ac.in/admissions/` — quoting that COAP ID.',
        bullets: [
          'Synchronized offer rounds: each participating IIT/IISc uploads its round-wise Teaching Assistantship (TA) offers to COAP simultaneously so you view all offers received in that round in one dashboard.',
          'Three standard round actions: Accept & Freeze (lock your chosen offer and exit further rounds), Retain & Wait (hold an offer temporarily while staying eligible for higher preferences at institutes, subject to round limits), or Reject & Wait.',
          'Categories outside pure GATE cutoffs: IITs such as IIT Bombay distinguish full-time Teaching Assistantship (TA/TAP) seats from Research Assistantship (RA/RAP), M.S. by Research / M.Tech. (Research), and Sponsored (SW) seats, which frequently involve departmental written tests and interviews.',
        ],
        sourceUrls: [
          'https://acad.iitb.ac.in/admissions/masters',
          'https://iitmandi.ac.in/admissions/pg-admissions',
          'https://www.iitbhu.ac.in/dean/doaa/admission/pg',
          'https://www.iisc.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'How CCMT works for NITs, IIEST Shibpur, IIITs & CFTIs',
        bodyEn:
          'By contrast, **CCMT** (`ccmt.admissions.nic.in`) is a true single-window centralized e-counselling system: one online registration and fee covers choice-filling across all NITs, IIEST Shibpur, and participating IIITs and CFTIs for M.Tech., M.Arch. and M.Plan. programmes.\n\nBefore registering, inspect CCMT’s official **Mapping of [Institute, Department, PG Program] vs [GATE Paper & Qualifying Degree]** tool: after registration, the portal displays only those programme choices for which your qualifying bachelor’s discipline and GATE paper code meet Minimum Eligibility Criteria (commonly 6.5 CGPA or 60% for GEN/GEN-EWS/OBC-NCL, and 6.0 CGPA or 55% for SC/ST/PwD). Note CCMT’s strict transcript rule: **if both CGPA and percentage appear on your final mark sheet/grade card, only CGPA is considered.**',
        sourceUrls: ['https://ccmt.admissions.nic.in/'],
      },
      {
        headingEn: 'CCMT Regular, Special & National Spot rounds — plus NRI AIU rule',
        bodyEn:
          'CCMT runs three Regular allotment rounds (with online Seat Acceptance Fee payment, document upload, online verification, and Float/Slide/Freeze willingness options), followed by **Special Rounds** and a **National Spot Round (NSR)** to fill seats left vacant after IIT/COAP migrations.\n\nEligible NRI candidates holding a valid GATE score and an overseas bachelor’s degree can also participate in CCMT provided their foreign degree carries an **Association of Indian Universities (AIU)** equivalence certificate. Note that non-CCMT institutes (such as BITS Pilani HD, IIIT Hyderabad PGEE, or NITK M.Tech. Research) still require separate direct applications. Always verify current round schedules and refund rules in the official CCMT Information Brochure.',
        sourceUrls: ['https://ccmt.admissions.nic.in/'],
      },
    ],
    faqs: [
      {
        questionEn: 'If I register on COAP, do I still have to fill separate application forms for each IIT?',
        answerEn:
          'Yes. COAP only synchronizes and displays offers; you must apply separately on each target IIT’s (and IISc’s) PG admission portal and enter your COAP ID there.',
        sourceUrls: [
          'https://iitmandi.ac.in/admissions/pg-admissions',
          'https://acad.iitb.ac.in/admissions/masters',
        ],
      },
      {
        questionEn: 'If my bachelor’s transcript prints both CGPA and percentage, which one does CCMT check?',
        answerEn:
          'CCMT’s official portal states that when both CGPA and percentage are mentioned on the final mark sheet or grade card, only CGPA is considered for eligibility.',
        sourceUrls: ['https://ccmt.admissions.nic.in/'],
      },
    ],
    keyFacts: [
      { label: 'IIT & IISc portal', value: 'COAP ID + separate online PG applications on each IIT / IISc website' },
      { label: 'NIT / IIIT / CFTI portal', value: 'CCMT — ccmt.admissions.nic.in (single centralized choice-filling form)' },
      { label: 'Accepted GATE scores', value: '3 valid GATE years (e.g. 2024, 2025 & 2026 for the 2026 cycle)' },
      { label: 'CCMT grade rule', value: 'If both CGPA and percentage appear on the final grade card, only CGPA counts' },
    ],
    relatedExamSlugs: ['gate'],
    relatedCollegeSlugs: ['iit-bombay', 'iisc-bangalore', 'iit-mandi', 'iit-bhu-varanasi', 'nit-trichy', 'nit-surathkal', 'nit-rourkela'],
    relatedGuideSlugs: ['career-options-after-gate', 'gate-vs-cat-for-engineers', 'aiu-equivalence-certificate-foreign-boards-and-degrees-india'],
    sources: [
      { label: 'CCMT 2026 — Official Centralized Counselling Portal (3-year GATE rule, CGPA rule & rounds)', url: 'https://ccmt.admissions.nic.in/' },
      { label: 'GATE 2027 Information Brochure (IIT Madras) — Three-Year Score Validity', url: 'https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf' },
      { label: 'IIT Bombay Academic Office — Master Programmes (TA, TAP, RA, RAP & SW Categories)', url: 'https://acad.iitb.ac.in/admissions/masters' },
      { label: 'IIT Mandi — PG Admissions & COAP ID Requirement', url: 'https://iitmandi.ac.in/admissions/pg-admissions' },
      { label: 'IIT (BHU) Varanasi — DOAA PG Admissions & COAP Cutoffs', url: 'https://www.iitbhu.ac.in/dean/doaa/admission/pg' },
      { label: 'IISc Bangalore — Admissions Portal (M.Tech. via GATE & COAP)', url: 'https://www.iisc.ac.in/admissions/' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['COAP vs CCMT', 'M.Tech counselling through GATE', 'ccmt.admissions.nic.in guide', 'IIT M.Tech COAP registration'],
    tags: ['counselling-and-seat-allotment', 'gate', 'engineering'],
  },
  {
    slug: 'ccmn-msc-counselling-through-iit-jam-explained',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'CCMN M.Sc. Counselling Through IIT JAM: NIT & CFTI Guide',
    descriptionEn:
      'How IIT JAM qualifiers secure M.Sc. and M.Sc. (Tech.) seats across NITs, IIEST Shibpur and CFTIs via CCMN — and how it differs from the IIT JAM (JOAPS) portal.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Two separate post-JAM portals: JOAPS (for IITs) vs CCMN (for NITs & CFTIs)',
        bodyEn:
          'Qualifying the Joint Admission Test for Masters (**IIT JAM**) opens admission to two separate centralized seat-allocation portals that run on independent websites and fee schedules.\n\nFirst, the **IIT JAM Admission Portal (JOAPS)** managed by the organizing IIT allocates two-year M.Sc., M.Sc.-Ph.D. Dual Degree and Joint M.Sc.-Ph.D. seats across the IITs. Second, **Centralized Counselling for M.Sc. / M.Sc. (Tech.) Admission (CCMN)** (`ccmn.admissions.nic.in`) allocates M.Sc. and M.Sc. (Tech.) seats across participating **NITs, IIEST Shibpur and CFTIs** — plus specialised programmes such as the three-year M.Tech. in Materials and Metallurgical Engineering at MANIT Bhopal.',
        sourceUrls: [
          'https://ccmn.admissions.nic.in/',
          'https://jam.iitkgp.ac.in/docs/Info_Brochure_v2.pdf',
          'https://vnit.ac.in/academic-programs/',
        ],
      },
      {
        headingEn: 'Current-year JAM score rule (why CCMN differs from CCMT)',
        bodyEn:
          'Although CCMN and CCMT share a twin National Informatics Centre platform and common administrative rules (including refund timelines under Section 12 of their respective brochures), their score-validity rules are completely different: whereas CCMT accepts three years of GATE scores, **CCMN accepts only the current session’s IIT JAM score** (for example, CCMN 2026 accepts JAM 2026 scores only, and JAM 2027 scores apply to 2027–28).\n\nNote also that research institutes such as IISc Bangalore, IISERs and NISER Bhubaneswar are **not** allotted inside CCMN — JAM qualifiers must submit separate direct online applications on those institutes’ own portals.',
        sourceUrls: [
          'https://ccmn.admissions.nic.in/',
          'https://jam.iitkgp.ac.in/docs/Info_Brochure_v2.pdf',
          'https://www.niser.ac.in/acad/admission',
        ],
      },
      {
        headingEn: 'Programme-to-JAM-paper mapping, minimum marks & the CGPA rule',
        bodyEn:
          'Before paying the CCMN registration fee, open the **View Mapping of [Institute, Department, Program] vs [JAM Paper & Qualifying Degree]** and **Special Eligibility/Restrictions** tables on `ccmn.admissions.nic.in`. After login, CCMN filters choices so you only see programmes matching your JAM test paper (Physics, Chemistry, Mathematics, Biotechnology, Economics, Geology or Mathematical Statistics) and undergraduate subject combination.\n\nStandard NIT/CFTI eligibility requires at least 6.5 CGPA or 60% aggregate marks for GEN/GEN-EWS/OBC-NCL (6.0 CGPA or 55% for SC/ST/PwD), and CCMN enforces the same strict rule as CCMT: **if both CGPA and percentage are printed on your final mark sheet/grade card, only CGPA is considered.**',
        sourceUrls: [
          'https://ccmn.admissions.nic.in/',
          'https://ccmn.admissions.nic.in/faq/',
        ],
      },
      {
        headingEn: 'Regular Rounds, Special Rounds, National Spot Round & NRI rules',
        bodyEn:
          'CCMN counselling proceeds through three Regular Rounds (with online Seat Acceptance Fee payment, document verification by allotted-institute officers, and Float/Slide/Freeze willingness choices), followed by **Special Rounds** and a **National Spot Round** in July–August as top rankers accept IIT M.Sc. or IISER/IISc Integrated Ph.D. seats.\n\nNRI candidates who hold an overseas bachelor’s degree alongside a valid current-year JAM score are eligible to participate in CCMN provided their qualifying degree is equated by the **Association of Indian Universities (AIU)**. Always check opening and closing JAM scores from prior rounds on `ccmn.admissions.nic.in` when ordering choices.',
        sourceUrls: [
          'https://ccmn.admissions.nic.in/',
          'https://ccmn.admissions.nic.in/faq/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I use last year’s IIT JAM score to register for CCMN counselling?',
        answerEn:
          'No. Unlike GATE on CCMT, IIT JAM scores are valid for a single academic cycle only — CCMN requires a valid JAM score from the current examination year.',
        sourceUrls: [
          'https://ccmn.admissions.nic.in/',
          'https://jam.iitkgp.ac.in/docs/Info_Brochure_v2.pdf',
        ],
      },
      {
        questionEn: 'Does applying on the IIT JAM portal automatically include NIT M.Sc. seats?',
        answerEn:
          'No. The IIT JAM (JOAPS) admission form covers IITs only; to be considered for M.Sc. or M.Sc. (Tech.) seats at NITs, IIEST Shibpur and participating CFTIs, you must register separately on ccmn.admissions.nic.in.',
        sourceUrls: ['https://ccmn.admissions.nic.in/'],
      },
    ],
    keyFacts: [
      { label: 'Official portal', value: 'CCMN — ccmn.admissions.nic.in (separate from IIT JOAPS)' },
      { label: 'Participating institutes', value: 'NITs, IIEST Shibpur & participating CFTIs (M.Sc., M.Sc. Tech. & MANIT 3-yr M.Tech.)' },
      { label: 'Accepted score', value: 'Current-year IIT JAM score only (1-year validity)' },
      { label: 'Allotment stages', value: '3 Regular Rounds + Special Rounds + National Spot Round' },
    ],
    relatedExamSlugs: ['iit-jam', 'jest'],
    relatedCollegeSlugs: ['nit-trichy', 'nit-surathkal', 'nit-rourkela', 'vnit-nagpur', 'niser-bhubaneswar'],
    relatedGuideSlugs: ['iit-jam-exam-guide', 'coap-and-ccmt-mtech-counselling-through-gate-explained', 'aiu-equivalence-certificate-foreign-boards-and-degrees-india'],
    sources: [
      { label: 'CCMN 2026 — Official Centralized Counselling Portal (JAM mapping, CGPA rule, MANIT M.Tech. & rounds)', url: 'https://ccmn.admissions.nic.in/' },
      { label: 'CCMN 2026 — Official Frequently Asked Questions', url: 'https://ccmn.admissions.nic.in/faq/' },
      { label: 'IIT JAM 2027 Information Brochure (IIT Kharagpur) — Single-Cycle Score Validity', url: 'https://jam.iitkgp.ac.in/docs/Info_Brochure_v2.pdf' },
      { label: 'VNIT Nagpur — Academic Programs (M.Sc. Admission via CCMN)', url: 'https://vnit.ac.in/academic-programs/' },
      { label: 'NISER Bhubaneswar — Separate Direct Admission for JAM/JEST Qualifiers', url: 'https://www.niser.ac.in/acad/admission' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['CCMN counselling guide', 'M.Sc admission NIT through JAM', 'ccmn.admissions.nic.in process', 'JOAPS vs CCMN IIT JAM'],
    tags: ['counselling-and-seat-allotment', 'science-and-research-entrances', 'teaching-and-research'],
  },
];
