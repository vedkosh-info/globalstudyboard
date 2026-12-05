import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 6B Batch 3 (2026-12-04) — Institutional-, disciplinary-, and statutory-body
 * differentiation for 19 Peer-Destination hub guides across `australia-nz` (6),
 * `uk-ireland` (4), `canada` (3), `russia` (2), `middle-east` (2), and `europe` (2),
 * resolving all remaining same-region full-body Jaccard overlap pairs in the
 * 0.47–0.50 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-04'`).
 */
export const WAVE6B_PEERS_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── Russia & CIS (2) ────────────────────────────────────────────────────────
  'civil-engineering-and-architecture-degrees-in-russia-cis': {
    descriptionEn:
      'Studying civil engineering, structural construction, urban planning, and architecture in Russia and the CIS: integrated Specialist vs Bachelor/Master formats, architectural studio & site practice, national accreditation, and professional licensing verification.',
    sections: [
      {
        headingEn: 'Built-Environment Disciplines Across Russian & CIS Universities',
        bodyEn:
          'Universities across Russia and the CIS maintain dedicated faculties for civil and structural engineering, industrial and residential construction technology, transport and municipal infrastructure, urban planning, and architectural design.\n\nBecause degree titles, studio tracks, and engineering specialisations differ across institutions and CIS jurisdictions, inspect each university’s official academic catalogue (see studyinrussia.ru/en/, msu.ru/en/, and gov.kz) rather than assuming uniform course lists.',
      },
      {
        headingEn: 'Integrated Specialist Diplomas vs Two-Tier Bachelor/Master Structures',
        bodyEn:
          'Built-environment applicants in the region encounter two parallel qualification structures: single-cycle longer integrated Specialist diplomas (widespread in architecture and specialised structural/transport construction tracks) alongside two-cycle Bachelor’s plus optional Master’s degrees.\n\nWhether a specific faculty awards an integrated Specialist qualification or a Bachelor/Master sequence — and the exact study duration in years — is set at the university and national-ministry level; verify your programme’s exact degree format on its official admissions page.',
      },
      {
        headingEn: 'Structural Mechanics Labs, Architectural Design Studios & Site Practicums',
        bodyEn:
          'Civil and construction engineering syllabi anchor early semesters in engineering mathematics, structural mechanics, geotechnics, strength of materials, and structural analysis before advancing into reinforced-concrete/steel design and construction management. Architecture tracks pair building technology with architectural design studios, technical/freehand drawing, visual modelling, and architectural history and theory.\n\nSupervised materials-testing labs, studio critiques, surveying fieldwork, and on-site construction practicums form core graduation requirements — review the official curriculum table for exact studio and field hours.',
      },
      {
        headingEn: 'State Accreditation, Russian/National vs English Medium & Preparatory Years',
        bodyEn:
          'Before applying, confirm state accreditation of both the institution and the exact civil-engineering or architecture programme under the host country’s national education authority.\n\nCheck teaching medium carefully: while selected degrees run in English, many studio and structural tracks teach in Russian or the national CIS language (with one-year preparatory language faculties commonly available prior to Year 1). Confirm current tuition and programme length directly on official university portals.',
      },
      {
        headingEn: 'Regulated Architectural & Structural Licensing After Graduation',
        bodyEn:
          'Both architecture and structural/civil engineering are regulated professions across most jurisdictions worldwide, where holding an academic degree is only one step toward statutory registration, chartership, or chamber licensing.\n\nReject any agency promising guaranteed job placement or automatic international licence equivalence — verify post-graduation registration rules directly with the statutory architecture or engineering regulator in the country where you intend to practise.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do architecture programmes in Russia and the CIS use the Specialist or Bachelor/Master model?',
        answerEn:
          'Many architectural and specialised construction faculties award longer integrated Specialist diplomas, while others use Bachelor’s and Master’s degrees; confirm the exact qualification structure and duration on your target university’s official site.',
      },
      {
        questionEn: 'Can I study civil engineering or architecture in English in the region?',
        answerEn:
          'Selected universities offer English-medium tracks, whereas many studio and construction faculties teach in Russian or the national language (preceded by an optional preparatory language year). Check each programme’s official page.',
      },
      {
        questionEn: 'What accreditation checks matter before enrolling?',
        answerEn:
          'Verify active state accreditation with the host country’s national higher-education authority alongside any statutory requirements set by architectural or engineering registration bodies in the country where you plan to work.',
      },
      {
        questionEn: 'Does graduating automatically license me as an architect or civil engineer abroad?',
        answerEn:
          'No — architectural and civil-engineering practice is regulated nationally in most countries through separate credential assessments, supervised practice, or licensing exams. Check your target jurisdiction’s statutory regulator.',
      },
    ],
  },

  'studying-physics-in-russia-and-cis': {
    descriptionEn:
      'Studying undergraduate and graduate physics in Russia and the CIS: mathematical-physics core, theoretical vs experimental vs engineering-physics tracks, research-institute laboratory integration, and official portal verification.',
    sections: [
      {
        headingEn: 'Mathematical-Physics Core Across Regional Physics Faculties',
        bodyEn:
          'Physics faculties across Russia and the CIS (including specialized technical-physics institutions such as MIPT at mipt.ru/english/ and classical state universities) anchor their early years in intensive mathematical analysis, linear algebra, differential equations, classical mechanics, electrodynamics, thermodynamics, quantum mechanics, and statistical physics paired with physics teaching laboratories.\n\nAfter common foundational semesters, students branch into departmental concentrations whose exact names, course lists, and teaching languages must be verified on each university’s official programme page.',
      },
      {
        headingEn: 'Comparing Theoretical, Experimental & Engineering-Physics Streams',
        bodyEn:
          'Theoretical physics streams concentrate on analytical formulations, field/quantum formalisms, and computational simulation of physical systems. Experimental and applied physics streams emphasise precision measurement, detector/instrumentation design, and laboratory diagnostics. Engineering-physics streams bridge fundamental physics with applied domains such as photonics/optics, solid-state electronics, plasma/energy systems, and advanced materials.\n\nInspect each faculty’s departmental chairs and published syllabi to see how early specialisation begins.',
      },
      {
        headingEn: 'Base-Department & Research-Institute Laboratory Integration',
        bodyEn:
          'A hallmark of physics education in the region is close integration between university faculties and external scientific research institutes: upper-year undergraduates regularly attach to active laboratories or research groups to complete semester research assignments and defend a final qualifying thesis.\n\nReview the partner laboratories, supervisor rosters, and undergraduate thesis topics published on official university portals when comparing departments.',
      },
      {
        headingEn: 'Russian vs English Instruction, Degree Formats & Entrance Routes',
        bodyEn:
          'Depending on the institution and degree level, physics programmes run in Russian (often preceded by a one-year Russian-medium preparatory faculty for international entrants) or in English (typically requiring IELTS — see ielts.org — TOEFL, or institutional English screening), structured either as Bachelor’s/Master’s degrees or integrated Specialist tracks.\n\nConfirm entrance exams, Olympiad/state-scholarship routes (see studyinrussia.ru/en/ and education-in-russia.com), tuition, and deadlines directly on official sources.',
      },
      {
        headingEn: 'Doctoral Research & Quantitative Technical Career Directions',
        bodyEn:
          'Physics training develops mathematical modelling, experimental instrumentation, and computational problem-solving valued across Master’s/doctoral physics research as well as optics, semiconductor, software/quantitative modelling, and R&D engineering sectors.\n\nNo programme guarantees a research fellowship or industry post — verify graduate progression and admission rules directly on official university websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is Russian fluency required to study physics in Russia or the CIS?',
        answerEn:
          'Russian-taught physics faculties require Russian proficiency (commonly built during a preparatory foundation year), whereas designated English-medium physics programmes assess English proficiency instead. Check your chosen university’s official course page.',
      },
      {
        questionEn: 'How do theoretical, experimental, and engineering-physics tracks differ?',
        answerEn:
          'Theoretical physics centres on mathematical and computational modelling, experimental physics focuses on instrumentation and laboratory measurement, and engineering physics applies physical principles to optics, electronics, materials, or energy technologies.',
      },
      {
        questionEn: 'Do undergraduate physics students join active research laboratories?',
        answerEn:
          'Yes at many regional universities, where upper-year coursework connects students to faculty or partner-institute laboratories culminating in a defended qualifying thesis; confirm lab arrangements on each institution’s website.',
      },
      {
        questionEn: 'What graduate paths follow a regional physics degree?',
        answerEn:
          'Graduates commonly pursue Master’s and doctoral research in physics or transition into quantitative, computational, optical, or engineering R&D roles depending on specialisation; confirm graduate requirements on official university portals.',
      },
    ],
  },

  // ── UK & Ireland (4) ────────────────────────────────────────────────────────
  'how-to-get-admission-in-university-of-nottingham': {
    descriptionEn:
      'University of Nottingham international admissions: UCAS code N84 across University Park, Jubilee & Sutton Bonington UK campuses, Ningbo (China) & Malaysia campus distinction, Kaplan International College pathways, CELE English, and UK Student visas.',
    sections: [
      {
        headingEn: 'Nottingham’s UK Parkland Campuses & Tri-Country University Network',
        bodyEn:
          'A founding member of the UK’s Russell Group, the University of Nottingham (nottingham.ac.uk) combines its flagship green University Park Campus, contemporary Jubilee Campus (business, computer science, education), Sutton Bonington Campus (biosciences and veterinary medicine), and Queen’s Medical Centre teaching hospital site in England with full degree-awarding overseas campuses in Ningbo (China) and Malaysia (the first British university campus established in Malaysia; see nottingham.ac.uk/about/campuses/campuses.aspx).\n\nThis guide covers international admission to Nottingham’s UK campuses across medicine, pharmacy, veterinary science, STEM, business, and humanities without quoting fixed grade/fee figures that change each cycle.',
      },
      {
        headingEn: 'UCAS Undergraduate (Code N84) vs Direct Postgraduate Portal',
        bodyEn:
          'Full-time undergraduate applications to Nottingham’s UK campuses go through UCAS using institution code N84 paired with your chosen programme’s UCAS course code, personal statement, academic reference, and achieved/predicted school qualifications.\n\nTaught postgraduate (Master’s) applicants apply directly through Nottingham’s online postgraduate portal (nottingham.ac.uk/pgstudy/how-to-apply/taught.aspx), uploading degree transcripts, certificates, references, and personal statements per school deadlines.',
      },
      {
        headingEn: 'How the UK, Ningbo China & Malaysia Campuses Handle Applications',
        bodyEn:
          'Candidates apply to one specific campus rather than a pooled Tri-Campus queue: UK undergraduate entry uses UCAS (N84), whereas University of Nottingham Ningbo China and University of Nottingham Malaysia operate separate direct application portals and fee structures.\n\nInter-campus exchange or transfer opportunities are governed strictly by degree-specific academic regulations and are never guaranteed — confirm availability on your exact course page prior to applying.',
      },
      {
        headingEn: 'University of Nottingham International College (Kaplan) Foundation Routes',
        bodyEn:
          'International school-leavers whose national secondary diploma requires a preparatory bridge before UK Year 1 can apply to foundation pathways at the University of Nottingham International College, situated adjacent to University Park Campus in partnership with Kaplan International Colleges.\n\nClinical and regulated degrees (such as medicine, veterinary medicine, or selected health tracks) enforce specialized entry rules and may exclude standard foundation progression — verify eligible target degrees on official Nottingham pages.',
      },
      {
        headingEn: 'Course-Tiered IELTS Bands & CELE Pre-Sessional English',
        bodyEn:
          'Every Nottingham degree page specifies its exact IELTS Academic overall and component band tier alongside accepted alternative English qualifications.\n\nApplicants holding conditional offers slightly below their course’s English band can enrol in pre-sessional academic English courses delivered by Nottingham’s Centre for English Language Education (CELE) — check accepted tests and CELE dates on nottingham.ac.uk/studywithus/international-applicants/.',
      },
      {
        headingEn: 'Meeting Offer Conditions, CAS Issuance & GOV.UK Student Visa',
        bodyEn:
          'After satisfying academic and English conditions and accepting your UK campus offer, Nottingham issues a Confirmation of Acceptance for Studies (CAS) for your UK Student visa application.\n\nThis is general factual information, not immigration advice — UK immigration rules change frequently, so verify current financial, health-surcharge, and visa requirements directly on official GOV.UK Student visa pages before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'What UCAS institution code applies to the University of Nottingham?',
        answerEn:
          'Use UCAS institution code N84 alongside your target course’s specific UCAS code when applying to Nottingham’s UK undergraduate degrees.',
      },
      {
        questionEn: 'Do Nottingham’s China and Malaysia campuses use UCAS code N84?',
        answerEn:
          'No — UCAS N84 covers the UK campuses; Nottingham’s Ningbo (China) and Malaysia campuses run independent application systems, and any inter-campus study/transfer options must be verified per course.',
      },
      {
        questionEn: 'What foundation option exists if my school certificate is not accepted for direct UK Year 1 entry?',
        answerEn:
          'The University of Nottingham International College (next to University Park, operated with Kaplan International Colleges) offers foundation pathways into many degrees, though clinical/regulated courses carry separate rules — verify progression terms officially.',
      },
      {
        questionEn: 'How do postgraduate taught applications differ from undergraduate UCAS?',
        answerEn:
          'Postgraduate taught Master’s applicants submit directly via Nottingham’s own online application portal (nottingham.ac.uk/pgstudy/how-to-apply/taught.aspx) rather than UCAS.',
      },
      {
        questionEn: 'Where do I confirm course English tiers and pre-sessional CELE courses?',
        answerEn:
          'Check the specific degree page on nottingham.ac.uk for required IELTS/alternative English bands and CELE pre-sessional eligibility.',
      },
    ],
  },

  'how-to-get-admission-in-dublin-city-university': {
    descriptionEn:
      'Dublin City University (DCU) admissions guide: CAO undergraduate route (EU/EFTA/UK) vs direct non-EU international portal, case-by-case postgraduate review, International Foundation Certificate (IFC), and Ireland’s Stamp 2 / Stamp 1G framework.',
    sections: [
      {
        headingEn: 'Dublin City University’s Profile in Computing, Business & Analytics',
        bodyEn:
          'Located on Dublin’s northside across its integrated north Dublin campus network, Dublin City University (DCU, dcu.ie) is an Irish public university recognized for computing, data analytics, engineering, business, communications, and education, welcoming substantial international undergraduate and Master’s cohorts.\n\nConfirm all current programme prerequisites, tuition fees, and deadlines directly on dcu.ie/registry/how-to-apply-dcu before applying.',
      },
      {
        headingEn: 'Splitting Undergraduate Routes: Central Applications Office (CAO) vs Direct Non-EU',
        bodyEn:
          'Undergraduate routing at DCU depends on qualification origin and immigration status: candidates presenting EU, EFTA, or UK school-leaving qualifications apply centrally through Ireland’s Central Applications Office (CAO).\n\nCandidates presenting qualifications awarded outside the EU/EFTA/UK — or applicants who require an Irish study visa — apply directly to DCU as international undergraduate applicants (dcu.ie/registry/international-admissions-undergraduate-and-postgraduate) under separate direct-application deadlines.',
      },
      {
        headingEn: 'Direct Postgraduate Applications & Individual Dossier Assessment',
        bodyEn:
          'All taught and research postgraduate applications go directly through DCU’s student application portal (dcu.ie/registry/international-postgraduate-admissions), never through the CAO.\n\nEach Master’s programme states its required honours bachelor’s classification and subject background, and non-EU postgraduate files are evaluated individually on complete uploaded transcripts, references, and supporting evidence — submit complete documentation early so assessment is not delayed.',
      },
      {
        headingEn: 'English Proficiency Evidence & DCU’s International Foundation Certificate (IFC)',
        bodyEn:
          'Applicants from non-English-native jurisdictions submit programme-approved English test scores at the band specified on their target DCU course page.\n\nInternational school-leavers whose secondary credentials do not yet meet direct undergraduate entry can apply for DCU’s International Foundation Certificate (IFC), which builds academic and English readiness and provides structured conditional progression into target DCU bachelor’s degrees upon meeting published IFC module and progression standards — confirm active progression criteria on dcu.ie.',
      },
      {
        headingEn: 'Sequencing Direct Deadlines, Tuition Deposits & Irish Study Visa Lead Times',
        bodyEn:
          'While CAO applicants follow national CAO closing dates, visa-requiring non-EU undergraduate and postgraduate applicants should apply well ahead of DCU’s published international deadlines so conditional/firm offers, fee deposits, and Irish study-visa processing finish comfortably before September orientation.',
      },
      {
        headingEn: 'Irish Student Permission (Stamp 2) & Third Level Graduate Programme (Stamp 1G)',
        bodyEn:
          'Full-time non-EEA degree students in Dublin register post-arrival with Irish Immigration under Stamp 2 student permission (irishimmigration.ie), which sets statutory term-time and holiday part-time work caps.\n\nUpon completing a recognized Irish degree award, eligible non-EEA graduates may apply under Ireland’s Third Level Graduate Programme (Stamp 1G) to seek graduate employment for a defined period. Rules, financial thresholds, and durations change frequently — verify everything directly on irishimmigration.ie; this is general information, not immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'When do I use the CAO versus applying directly to DCU?',
        answerEn:
          'EU/EFTA/UK undergraduate qualification holders apply via CAO, whereas non-EU qualification holders (and visa-requiring undergraduates) plus all postgraduate applicants apply directly through DCU’s own admissions portals on dcu.ie.',
      },
      {
        questionEn: 'How are non-EU Master’s applications evaluated at DCU?',
        answerEn:
          'DCU assesses non-EU postgraduate applications individually against each programme’s published honours-degree and subject prerequisites once a complete application and supporting documents are submitted on dcu.ie.',
      },
      {
        questionEn: 'Where do I check DCU’s accepted English tests and minimum bands?',
        answerEn:
          'Each DCU course page and registry admissions page specifies accepted English tests and faculty-specific overall/sub-skill minimums — verify directly on dcu.ie.',
      },
      {
        questionEn: 'How does DCU’s International Foundation Certificate (IFC) work?',
        answerEn:
          'The IFC prepares international school-leavers who do not yet meet direct bachelor’s entry, offering structured progression to target DCU undergraduate degrees upon meeting published IFC progression standards — check current terms on dcu.ie.',
      },
      {
        questionEn: 'What work rights attach to Stamp 2 student permission in Ireland?',
        answerEn:
          'Non-EEA degree students registered on Stamp 2 hold statutory part-time work permissions set by Irish Immigration rather than the university; confirm active term and holiday hour limits on irishimmigration.ie (general information, not immigration advice).',
      },
      {
        questionEn: 'What is Ireland’s Stamp 1G Third Level Graduate Programme?',
        answerEn:
          'Eligible non-EEA graduates of qualifying Irish higher-education awards may apply for Stamp 1G permission to remain and seek graduate-level work for a defined period; verify current eligibility and duration on irishimmigration.ie.',
      },
    ],
  },

  'how-to-get-admission-in-university-of-edinburgh': {
    descriptionEn:
      'University of Edinburgh international admissions: Scottish 4-year undergraduate honours structure via UCAS, direct postgraduate Degree Finder applications, English-language tiers, fee-status rules, and GOV.UK Student visas.',
    sections: [
      {
        headingEn: 'Edinburgh’s Russell Group Profile & Four-Year Scottish Honours Structure',
        bodyEn:
          'Situated in Scotland’s capital, the University of Edinburgh (ed.ac.uk) is a historic public research university and Russell Group member organised across arts, humanities and social sciences, science and engineering, and medicine and veterinary medicine.\n\nCrucially, most undergraduate honours degrees at Edinburgh follow Scotland’s four-year honours curriculum (offering broader Year 1–2 subject flexibility before honours specialisation in Years 3–4) rather than the three-year bachelor’s model standard in England and Wales — confirm exact degree length on ed.ac.uk.',
      },
      {
        headingEn: 'Undergraduate Admissions Through UCAS (ucas.com)',
        bodyEn:
          'All full-time undergraduate applications to the University of Edinburgh submit through UCAS (ucas.com) rather than a direct institutional form, combining course choices, a personal statement, and an academic reference.\n\nEdinburgh’s undergraduate Degree Finder publishes standard and minimum entry grades across Scottish Highers/Advanced Highers, GCE A-Levels, International Baccalaureate, and country-by-country overseas secondary diplomas — check subject prerequisites on ed.ac.uk before applying.',
      },
      {
        headingEn: 'Direct Online Applications for Taught & Research Postgraduate Degrees',
        bodyEn:
          'Master’s (MSc, MA, LLM) and Ph.D. candidates apply directly via Edinburgh’s online postgraduate Degree Finder on ed.ac.uk rather than UCAS.\n\nIndividual schools set undergraduate honours equivalence benchmarks, reference requirements, research proposals, and staged selection round deadlines — verify closing dates on your exact programme page.',
      },
      {
        headingEn: 'Approved English Proficiency Certificates & Transcript Evidence',
        bodyEn:
          'Non-native English applicants demonstrate language readiness via Edinburgh-approved tests — such as IELTS Academic, TOEFL iBT, or PTE Academic — calibrated to the specific overall and component band tier printed on each Degree Finder entry, alongside official academic transcripts and graduation certificates.',
      },
      {
        headingEn: 'Fee-Status Classification, Scholarships & UK Student Visa (CAS)',
        bodyEn:
          'Tuition varies by Scottish/RUK/International fee-status classification and degree laboratory/clinical band; review current fees and Edinburgh Global scholarships directly on ed.ac.uk.\n\nInternational students requiring immigration permission receive a Confirmation of Acceptance for Studies (CAS) from Edinburgh to apply for the UK Student visa — general information only, not immigration advice; verify active rules on gov.uk/student-visa before making plans.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students apply to the University of Edinburgh via UCAS or directly?',
        answerEn:
          'Full-time undergraduate applicants apply centrally via UCAS (ucas.com), whereas postgraduate taught and research applicants apply directly via Edinburgh’s Degree Finder on ed.ac.uk.',
      },
      {
        questionEn: 'Why are most University of Edinburgh bachelor’s/MA honours degrees four years long?',
        answerEn:
          'Edinburgh follows Scotland’s four-year honours degree tradition rather than the three-year model typical in England and Wales; check exact duration on your chosen ed.ac.uk course page.',
      },
      {
        questionEn: 'Which English tests are accepted by the University of Edinburgh?',
        answerEn:
          'Edinburgh accepts recognized English tests including IELTS Academic, TOEFL iBT, and PTE Academic within validity windows and band tiers published per programme on ed.ac.uk.',
      },
      {
        questionEn: 'Where do I confirm UK Student visa rules after receiving an Edinburgh offer?',
        answerEn:
          'After Edinburgh issues your CAS, verify all current UK Student visa financial, English, and healthcare-surcharge rules directly on gov.uk/student-visa (general information, not immigration advice).',
      },
    ],
  },

  'nmc-registration-for-internationally-trained-nurses-cbt-and-osce': {
    descriptionEn:
      'Joining the UK Nursing and Midwifery Council (NMC) register as an internationally educated nurse: Part 1 overseas Computer-Based Test (CBT), Part 2 UK in-person OSCE, IELTS/OET rules, Skilled Worker visa separation, and Ireland NMBI comparison.',
    sections: [
      {
        headingEn: 'Practitioner Registration With the UK NMC vs Studying a Nursing Degree',
        bodyEn:
          'This guide addresses qualified nurses who completed pre-registration nursing training outside the UK and seek statutory registration with the UK Nursing and Midwifery Council (NMC, nmc.org.uk) to practise legally across England, Scotland, Wales, and Northern Ireland — an assessment route distinct from enrolling in a UK university nursing degree.\n\nOverseas-qualified applicants complete NMC eligibility/qualification verification, health and character declarations, English-language evidence, and the two-part field-specific Test of Competence. Confirm every active rule directly on nmc.org.uk.',
      },
      {
        headingEn: 'Test of Competence Part 1: Computer-Based Test (CBT) Sat Worldwide',
        bodyEn:
          'Once NMC confirms initial eligibility in your nursing field (Adult, Children’s, Mental Health, or Learning Disabilities nursing, or Midwifery), Part 1 of the Test of Competence is a multiple-choice Computer-Based Test bookable at authorised test centres across many countries worldwide — allowing most candidates to clear Part 1 before relocating.\n\nThe CBT pairs clinical nursing knowledge with applied numeracy; verify current part splits, pass rules, and validity windows directly on nmc.org.uk/registration/joining-the-register/.',
      },
      {
        headingEn: 'Test of Competence Part 2: In-Person Clinical OSCE in the UK',
        bodyEn:
          'Part 2 is a practical, station-based Objective Structured Clinical Examination (OSCE) assessing safe patient assessment, planning, implementation, evaluation, and clinical skills in simulated scenarios — conducted strictly in person at NMC-approved UK OSCE test centres.\n\nInternational nurses frequently travel to the UK under employer sponsorship before sitting their OSCE; check current station counts, resit limits, and overall application validity timelines on nmc.org.uk.',
      },
      {
        headingEn: 'NMC English-Language Pathways: IELTS Academic, OET & Qualification Evidence',
        bodyEn:
          'Every applicant must satisfy NMC’s statutory English-language standard (nmc.org.uk/registration/joining-the-register/english-language-requirements/) — most commonly through IELTS Academic or the Occupational English Test (OET) meeting NMC’s exact per-skill thresholds (including permitted two-sitting score-combining rules), or through qualifying English-taught nursing training and registered practice in an NMC-recognised majority-English country.',
      },
      {
        headingEn: 'Why NMC Registration & UK Work Visas Are Separate Processes',
        bodyEn:
          'Holding an NMC PIN authorises professional nursing practice but grants zero UK immigration status on its own: non-UK/Irish citizens generally require separate employer sponsorship (commonly under the Health and Care / Skilled Worker immigration route).\n\nBecause UK Home Office sponsorship, salary, and dependant rules change regularly, verify current immigration requirements directly on GOV.UK — this page provides general guidance, not immigration or registration advice.',
      },
      {
        headingEn: 'How the Republic of Ireland’s NMBI Pathway Differs From the UK NMC',
        bodyEn:
          'NMC registration covers the United Kingdom only (including Northern Ireland), NOT the Republic of Ireland. Practising in the Republic of Ireland requires separate registration with the Nursing and Midwifery Board of Ireland (NMBI, nmbi.ie).\n\nInstead of NMC’s CBT + UK OSCE model, NMBI’s overseas-trained pathway evaluates qualification comparability first and typically requires a Compensation Measure — choosing between a supervised Period of Adaptation in an Irish clinical setting or an NMBI Aptitude Test. Follow nmbi.ie for Ireland and nmc.org.uk for the UK.',
      },
    ],
    faqs: [
      {
        questionEn: 'How is the NMC Test of Competence structured?',
        answerEn:
          'It comprises two field-specific parts: Part 1 is a Computer-Based Test (clinical + numeracy) available at test centres worldwide, and Part 2 is a practical station-based OSCE sat in person at an approved UK centre. Confirm active rules on nmc.org.uk.',
      },
      {
        questionEn: 'Can I sit both the CBT and the OSCE outside the UK?',
        answerEn:
          'Part 1 (CBT) can be sat internationally before travelling, whereas Part 2 (OSCE) must be taken in person at an NMC-approved test centre inside the United Kingdom.',
      },
      {
        questionEn: 'Does this NMC route apply if I have not yet trained as a nurse?',
        answerEn:
          'No — the Test of Competence is strictly for nurses who already hold a recognized nursing qualification outside the UK; prospective students without a nursing qualification apply to pre-registration nursing degrees via UCAS/CAO.',
      },
      {
        questionEn: 'Which English tests are accepted by the UK NMC?',
        answerEn:
          'IELTS Academic and OET (at NMC’s published per-skill bands and score-combining rules), alongside defined English-taught qualification/practice routes listed on nmc.org.uk.',
      },
      {
        questionEn: 'Does UK NMC registration allow me to work as a nurse in Dublin or Cork?',
        answerEn:
          'No — the Republic of Ireland is regulated separately by NMBI (nmbi.ie), which uses credential recognition plus a supervised adaptation period or aptitude test rather than NMC’s CBT + OSCE.',
      },
      {
        questionEn: 'Can an agency guarantee NMC registration or an OSCE pass?',
        answerEn:
          'Never — registration and exam outcomes rest solely with the Nursing and Midwifery Council; treat any “guaranteed PIN” offer with caution.',
      },
    ],
  },

  // ── Australia & New Zealand (6) ─────────────────────────────────────────────
  'student-accommodation-in-australia-guide': {
    descriptionEn:
      'Student housing in Australia: university residential colleges & halls, Purpose-Built Student Accommodation (PBSA), private state-regulated share-house leases & rental bonds, homestay, and Study Australia cost verification.',
    sections: [
      {
        headingEn: 'Comparing Australia’s Four Core Student Housing Models',
        bodyEn:
          'Students arriving at Australian universities choose across four established housing models: university-operated halls and residential colleges, private Purpose-Built Student Accommodation (PBSA), private off-campus share-house or apartment tenancies, and hosted homestays.\n\nStart every housing search on your admitting Australian university’s official accommodation portal (for example study.unimelb.edu.au/accommodation) and the Australian Government’s Study Australia resource (studyaustralia.gov.au), which list verified providers and tenancy advisory services.',
      },
      {
        headingEn: 'University Halls of Residence & Catered Residential Colleges',
        bodyEn:
          'On-campus university residences and affiliated residential colleges place students within walking distance of lecture theatres and libraries, typically bundling utilities, Wi-Fi, residential student-wellbeing support, academic tutorials, and (in traditional colleges) meal plans into one contract.\n\nBecause first-year allocations fill months before Semester 1 (February/March) and Semester 2 (July), submit residential applications as soon as university housing portals open.',
      },
      {
        headingEn: 'Private Off-Campus Share Houses, State Bond Authorities & PBSA Studios',
        bodyEn:
          'Renting a room in a suburban share house or private flat offers broader price flexibility and neighbourhood choice, while Purpose-Built Student Accommodation (PBSA) buildings near inner-city campuses offer furnished studios or cluster flats with all-inclusive utility billing and 24-hour reception.\n\nResidential tenancies in Australia are governed by state and territory tenancy statutes (NSW, Victoria, Queensland, WA, SA, ACT, Tasmania, NT), where upfront rental bonds must be lodged with the official state/territory bond authority rather than kept privately by a landlord. Never wire bond or rent money before inspecting a property in person or through your university’s verified housing service.',
      },
      {
        headingEn: 'Registered Homestay Placements for Initial Arrival',
        bodyEn:
          'Living with a vetted Australian host household in a homestay often includes a furnished bedroom and selected daily meals, offering structured local orientation during a student’s first semester (and mandatory approved welfare arrangements where applicable to younger students) — check providers endorsed by your university.',
      },
      {
        headingEn: 'Weekly Rent Structures, Upfront Establishment Costs & Study Australia Guidance',
        bodyEn:
          'Australian rents are normally advertised per week (even when paid fortnightly or calendar-monthly) and vary sharply between Sydney/Melbourne inner suburbs and regional university cities, as well as whether electricity, gas, water, and NBN internet are bundled.\n\nCheck current indicative living-cost ranges on studyaustralia.gov.au and your university’s cost-of-living page, budgeting separately for upfront bond (commonly equivalent to several weeks’ rent), advance rent, linen, and public-transport concession cards.',
      },
      {
        headingEn: 'Booking Short-Stay Arrival Housing & Weighing Commute Costs',
        bodyEn:
          'Unless moving directly into a university hall or verified PBSA contract, book one to two weeks of temporary arrival accommodation first so you can inspect suburban rentals in person, read written state tenancy agreements line by line, and compare train/tram/bus commute times against weekly rent savings.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do university colleges, PBSA, and private share houses compare in Australia?',
        answerEn:
          'University halls/colleges and PBSA buildings bundle utilities, furniture, and campus proximity at structured rates, whereas private off-campus share houses offer greater independence and suburb choice under state residential-tenancy leases.',
      },
      {
        questionEn: 'Where do I verify realistic Australian student rent and living budgets?',
        answerEn:
          'Consult the Australian Government’s Study Australia portal (studyaustralia.gov.au) alongside your admitting university’s official accommodation and living-costs pages, remembering Australian rents are quoted weekly.',
      },
      {
        questionEn: 'How are residential rental bonds protected in Australia?',
        answerEn:
          'Under Australian state and territory tenancy laws, a formal rental bond is lodged with the relevant state/territory government bond authority and refunded at lease end subject to property condition and paid rent.',
      },
      {
        questionEn: 'How do international students avoid Australian rental scams before flying?',
        answerEn:
          'Book only university-managed housing, verified PBSA operators, or short-stay arrival rooms before landing — never transfer deposits for unseen private listings on social media, and use your university’s free tenancy-advice service.',
      },
    ],
  },

  'skilled-migration-to-australia-points-system-guide': {
    descriptionEn:
      'Australia’s General Skilled Migration points framework: SkillSelect Expressions of Interest (EOIs), Subclass 189 vs 190 vs 491 visas, skills assessments & Skilled Occupation Lists, and Department of Home Affairs verification.',
    sections: [
      {
        headingEn: 'Overview of Points-Tested General Skilled Migration in Australia',
        bodyEn:
          'Australia’s three General Skilled Migration (GSM) pathways — Skilled Independent (subclass 189), Skilled Nominated (subclass 190), and Skilled Work Regional (Provisional) (subclass 491) — allocate visa invitations competitively through a statutory points test administered by the Department of Home Affairs (immi.homeaffairs.gov.au).\n\nThis guide summarises official GSM mechanics for general orientation only and is not immigration advice; migration regulations, occupation lists, and invitation settings change regularly and must be verified on immi.homeaffairs.gov.au.',
      },
      {
        headingEn: 'SkillSelect Expressions of Interest (EOIs), Occupation Lists & Skills Assessments',
        bodyEn:
          'Prospective GSM applicants cannot lodge a subclass 189, 190, or 491 visa application cold: they first lodge an online Expression of Interest (EOI) in SkillSelect (immi.homeaffairs.gov.au/visas/working-in-australia/skillselect) nominating an eligible occupation on the relevant Skilled Occupation List backed by a positive skills assessment from that occupation’s designated assessing authority.\n\nAn EOI is not a visa application and grants no bridging visa; visa lodgement opens only if Home Affairs (or a nominating state/territory) issues a formal invitation.',
      },
      {
        headingEn: 'Core Factors Assessed on the Home Affairs Points Calculator',
        bodyEn:
          'SkillSelect awards points across statutory attributes including age band at invitation, English proficiency tier, skilled employment tenure (overseas and Australian), recognised educational qualifications (plus Australian study, specialist STEM research, regional study, credentialled community language, partner skills, or state/regional nomination where eligible).\n\nMeeting the statutory minimum pool threshold makes an EOI eligible for consideration, whereas actual round cut-offs fluctuate across occupations and invitation rounds — calculate indicative totals only on the official Home Affairs Points Calculator (immi.homeaffairs.gov.au/help-support/tools/points-calculator).',
      },
      {
        headingEn: 'Comparing Subclass 189 (Independent), Subclass 190 (State Nominated) & Subclass 491 (Regional)',
        bodyEn:
          'Subclass 189 is a direct permanent residence visa requiring neither state nomination nor family sponsorship. Subclass 190 is a direct permanent residence visa requiring nomination by an Australian state or territory government. Subclass 491 is a provisional regional visa requiring either state/territory regional nomination or sponsorship by an eligible family member residing in a designated regional area, offering a subsequent permanent-residence pathway (subclass 191) once regional residence and compliance conditions are satisfied.',
      },
      {
        headingEn: 'Why Australian Study Never Guarantees Skilled Migration & Official Verification',
        bodyEn:
          'Completing an Australian degree never guarantees an occupation-list slot, skills assessment, state nomination, or SkillSelect invitation; migration eligibility is assessed strictly against the laws in force when you submit an EOI and receive an invitation.\n\nVerify all occupation lists, state nomination criteria, points tables, and visa fees directly on immi.homeaffairs.gov.au before making study or career decisions — general information only, not immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Australian skilled visas use the SkillSelect points test?',
        answerEn:
          'Subclass 189 (Skilled Independent), Subclass 190 (Skilled Nominated), and Subclass 491 (Skilled Work Regional Provisional) all operate via SkillSelect EOIs and the Home Affairs points test.',
      },
      {
        questionEn: 'Does reaching the minimum statutory points score guarantee an invitation?',
        answerEn:
          'No — reaching the minimum pool threshold only allows you to submit a valid EOI; actual invitation scores vary by occupation ceiling, round, and state/territory nomination priorities. Check immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Does graduating from an Australian university automatically lead to PR?',
        answerEn:
          'No. While eligible Australian qualifications can contribute Australian-study points, GSM requires a listed skilled occupation, positive skills assessment, competitive points, and a formal invitation — no course guarantees permanent residence.',
      },
      {
        questionEn: 'Where is the authoritative points table and occupation list published?',
        answerEn:
          'Exclusively on the Australian Department of Home Affairs website at immi.homeaffairs.gov.au.',
      },
    ],
  },

  'university-of-auckland-admission-guide': {
    descriptionEn:
      'University of Auckland (Waipapa Taumata Rau) international admissions: eight faculties in New Zealand’s largest city, online portal application & Offer of Place sequence, country-specific entry & English rules, and Immigration New Zealand student visas.',
    sections: [
      {
        headingEn: 'Waipapa Taumata Rau — The University of Auckland’s Faculties',
        bodyEn:
          'Based in central Auckland, New Zealand’s largest metropolitan hub, the University of Auckland (Waipapa Taumata Rau, auckland.ac.nz) is New Zealand’s largest comprehensive public research university, teaching undergraduate and postgraduate degrees across Arts, Business and Economics, Creative Arts and Industries, Education and Social Work, Engineering, Law, Medical and Health Sciences, and Science.\n\nConfirm active degree structures, prerequisites, and intakes directly on auckland.ac.nz/en/study/applications-and-admissions.html.',
      },
      {
        headingEn: 'Two-Phase International Portal Sequence: Application to Offer of Place',
        bodyEn:
          'International candidates submit applications directly through the University of Auckland’s online admissions portal (auckland.ac.nz): select your target qualification and intake semester, upload academic records and identity/English documents, await departmental assessment, and formally accept your Offer of Place prior to course enrolment.',
      },
      {
        headingEn: 'Overseas Qualification Equivalencies & Programme-Specific English Bands',
        bodyEn:
          'Undergraduate entry benchmarks are mapped country by country against New Zealand University Entrance equivalents (with competitive rank-score or subject prerequisites on Engineering, Commerce, Law, and Health Sciences tracks), while postgraduate entry assesses recognized bachelor’s degrees and GPA equivalence.\n\nInternational applicants whose prior study does not waive English testing submit recognized scores (such as IELTS Academic, TOEFL iBT, or PTE Academic) meeting the exact overall and sub-band minimums published on their chosen auckland.ac.nz programme page.',
      },
      {
        headingEn: 'International Tuition Schedules, Auckland Scholarships & Semester Deadlines',
        bodyEn:
          'International tuition fees vary by faculty subject band and credit load and are published annually alongside University of Auckland International Student Excellence and postgraduate scholarships on auckland.ac.nz.\n\nCheck Semester One (February/March) and Semester Two (July) closing dates directly on the official admissions calendar rather than third-party sites.',
      },
      {
        headingEn: 'Fee Payment, Receipt & Immigration New Zealand Fee-Paying Student Visa',
        bodyEn:
          'After accepting an unconditional Offer of Place and arranging approved medical/travel insurance and tuition payment as instructed, international on-campus students apply for a New Zealand Student Visa via Immigration New Zealand (immigration.govt.nz/study/study-visas/).\n\nThis is general factual information, not immigration advice — New Zealand immigration rules and living-funds evidence change periodically, so verify all current requirements directly on immigration.govt.nz before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do international students apply to the University of Auckland?',
        answerEn:
          'Apply directly online at auckland.ac.nz/en/study/applications-and-admissions.html by selecting your programme, uploading transcripts and English proof, and accepting an Offer of Place if admitted.',
      },
      {
        questionEn: 'Does every University of Auckland degree use the same IELTS score?',
        answerEn:
          'No — accepted English tests and minimum overall/band scores differ between standard undergraduate, teaching/health/law, and postgraduate programmes; check your exact course page on auckland.ac.nz.',
      },
      {
        questionEn: 'Where are official international tuition fees and scholarships listed?',
        answerEn:
          'International course fees and scholarship closing dates are updated annually on the University of Auckland’s official study pages at auckland.ac.nz.',
      },
      {
        questionEn: 'Which authority processes student visas for the University of Auckland?',
        answerEn:
          'Immigration New Zealand (immigration.govt.nz/study/study-visas/) sets and processes Fee-Paying Student Visa requirements — verify active financial, health, and insurance rules officially (general information, not immigration advice).',
      },
    ],
  },

  'ielts-for-australia-and-new-zealand-guide': {
    descriptionEn:
      'Using IELTS Academic for university admission and student visas in Australia and New Zealand: 0–9 four-skill band scoring, Academic vs General Training modules, examiner-led Speaking, One Skill Retake checks, and official portal verification.',
    sections: [
      {
        headingEn: 'Four-Skill 0–9 Band Scoring & Choosing IELTS Academic',
        bodyEn:
          'Jointly owned and administered globally via ielts.org, the International English Language Testing System (IELTS) grades Listening, Reading, Writing, and Speaking individually on a 0–9 half-band scale alongside a rounded overall band average.\n\nApplicants targeting bachelor’s, honours, master’s, or doctoral degrees in Australia and New Zealand almost always sit IELTS Academic rather than IELTS General Training (though specific vocational, migration, or pathway streams may specify module rules — confirm the exact module before booking).',
      },
      {
        headingEn: 'University Admissions vs Separate Immigration Visa Recognition',
        bodyEn:
          'IELTS Academic is accepted across Australian and New Zealand universities and institutes of technology as proof of academic English proficiency, and IELTS also sits on the English-test lists maintained by Australia’s Department of Home Affairs (immi.homeaffairs.gov.au) and Immigration New Zealand (immigration.govt.nz).\n\nCrucially, university admissions offices and national visa authorities maintain independent policies (including whether online/remote test formats or One Skill Retake reports are accepted) — check both your university’s course page and the relevant government immigration portal.',
      },
      {
        headingEn: 'Course-Specific Overall & Individual Sub-Band Thresholds',
        bodyEn:
          'Universities enforce two simultaneous hurdles: a minimum overall band AND minimum sub-scores in each of Listening, Reading, Writing, and Speaking. Accredited professional degrees — such as nursing, medicine, initial teacher education, law, and social work — routinely set stricter sub-band floors than generalist degrees.\n\nSeparately, government student-visa streams publish their own minimum test thresholds on immi.homeaffairs.gov.au and immigration.govt.nz — look up active band tables directly on official sources.',
      },
      {
        headingEn: 'Paper vs IELTS on Computer at Test Centres & Live Examiner Speaking',
        bodyEn:
          'Candidates book test dates at authorised centres via ielts.org in either IELTS on Paper or IELTS on Computer format for Listening, Reading, and Writing, paired with a live one-to-one Speaking interview conducted by a certificated human examiner (as distinct from fully automated AI-scored English tests).\n\nConfirm centre availability, passport ID rules, test fees, and result turnaround times directly on ielts.org.',
      },
      {
        headingEn: 'Recommended Two-Year Validity Window & Retake Planning',
        bodyEn:
          'Under IELTS partner guidance (ielts.org/organisations/ielts-for-organisations/verifying-ielts-results), receiving organisations are recommended to treat IELTS Test Report Forms as current for two years from the test date, while universities and immigration departments enforce their own exact score-age rules at application or visa lodgement.\n\nIf one component falls short, check explicitly whether both your target university AND your visa authority accept IELTS One Skill Retake before relying on a single-skill resit versus a full four-skill sitting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is IELTS Academic accepted across Australian and New Zealand universities?',
        answerEn:
          'IELTS Academic is widely recognised across universities in both countries, though you should always confirm accepted test editions (such as centre-based vs online or One Skill Retake) on your specific course page.',
      },
      {
        questionEn: 'Why do universities list both an overall band and minimum sub-scores?',
        answerEn:
          'Most courses require clearing both an overall IELTS band and a floor in every individual skill (with accredited degrees like nursing, teaching, and law setting higher sub-band rules); check official course pages and immigration sites.',
      },
      {
        questionEn: 'When is IELTS Academic required instead of IELTS General Training?',
        answerEn:
          'Higher-education degree entry normally requires IELTS Academic, whereas IELTS General Training is used mostly in specific vocational or skilled-migration contexts — verify on your institution and visa portal before booking.',
      },
      {
        questionEn: 'Where do I verify IELTS student-visa rules for Australia and New Zealand?',
        answerEn:
          'Confirm Australia’s Subclass 500 English rules on immi.homeaffairs.gov.au and New Zealand’s Student Visa English rules on immigration.govt.nz (general information, not immigration advice).',
      },
    ],
  },

  'university-of-sydney-admission-guide': {
    descriptionEn:
      'University of Sydney international admissions: Group of Eight (Go8) research university in NSW, direct vs authorised-agent portal steps, overseas Year-12/degree equivalence, NAATI-certified translations, CoE + OSHC, and Subclass 500 visas.',
    sections: [
      {
        headingEn: 'Group of Eight Research Profile in Camperdown/Darlington, NSW',
        bodyEn:
          'Located in Sydney, New South Wales, the University of Sydney (sydney.edu.au) is Australia’s oldest university and a member of the research-intensive Group of Eight (Go8), awarding bachelor’s, professional master’s, and research degrees across arts and social sciences, business, engineering, medicine and health, law, science, architecture/design, and music.\n\nVerify current course prerequisites, indicative international entry scores, and semester intakes directly on sydney.edu.au/study/applying/how-to-apply/international-students.html.',
      },
      {
        headingEn: 'End-to-End International Application Sequence on Sydney Student',
        bodyEn:
          'International applicants select their degree on the University of Sydney Course Search, confirm Semester 1 or Semester 2 closing deadlines, compile academic and English documentation, and lodge an online application either directly via the University’s portal or through a University-authorised overseas representative.\n\nSuccessful applicants receive either a conditional offer (listing remaining final-transcript or English conditions) or an unconditional offer, followed by fee-deposit acceptance, Confirmation of Enrolment (CoE) issuance, Overseas Student Health Cover (OSHC), and Subclass 500 visa lodgement.',
      },
      {
        headingEn: 'Recognised Overseas Qualifications, English Tiers & Genuine Student Alignment',
        bodyEn:
          'Undergraduate international offers convert recognized overseas secondary credentials (such as CBSE/ISC Class 12, GCE A-Levels, IB Diploma, SAT/ACT + AP, and national diplomas) into course-specific entry thresholds alongside subject prerequisites, while postgraduate coursework assesses bachelor’s GPA equivalence.\n\nApplicants must satisfy both the University’s course-tiered English proficiency standard and the Australian Government’s Genuine Student (GS) integrity criteria — confirm active English tables on sydney.edu.au.',
      },
      {
        headingEn: 'Official Transcripts, NAATI-Accredited Translations & Foundation Pathways',
        bodyEn:
          'Supporting uploads include official academic transcripts, completion certificates, English test reports, and passport bio-pages; documents issued in languages other than English require certified translations by a government-accredited translator (such as a NAATI-accredited translator in Australia or recognised official equivalent).\n\nSchool-leavers requiring academic or English preparation prior to Year 1 can check University of Sydney Foundation Program pathways and credit/RPL policies on sydney.edu.au.',
      },
      {
        headingEn: 'Accepting Your Offer, OSHC & Australian Student Visa (Subclass 500)',
        bodyEn:
          'Upon accepting an unconditional offer, paying the initial tuition deposit, and securing Overseas Student Health Cover (OSHC) for the full visa length, the University issues your electronic Confirmation of Enrolment (CoE) required to apply for Australia’s Student visa (subclass 500, immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500).\n\nThis is general factual information, not immigration advice — Home Affairs financial, English, and Genuine Student rules change frequently, so verify everything on immi.homeaffairs.gov.au before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'What are the core steps to apply to the University of Sydney as an international student?',
        answerEn:
          'Verify course requirements and deadlines on sydney.edu.au, upload transcripts and English scores (directly or via an authorised representative), satisfy any conditional-offer items, arrange OSHC to receive your CoE, and apply for your Subclass 500 visa.',
      },
      {
        questionEn: 'Does the University of Sydney publish one single international cut-off score?',
        answerEn:
          'No — overseas secondary qualification equivalents and postgraduate GPA thresholds are set individually for each degree on sydney.edu.au’s course pages.',
      },
      {
        questionEn: 'Who can translate non-English transcripts for a University of Sydney application?',
        answerEn:
          'Documents not issued in English generally require certified translation by a government-accredited translator (such as a NAATI-accredited translator or recognized equivalent) per sydney.edu.au guidelines.',
      },
      {
        questionEn: 'Is applying through an authorised representative mandatory?',
        answerEn:
          'No — international applicants may apply either directly through the University of Sydney’s online portal or via an official University-authorised representative listed on sydney.edu.au.',
      },
    ],
  },

  'studying-in-australia-after-12th-from-india': {
    descriptionEn:
      'Undergraduate study in Australia after Indian Class 12 (CBSE, ISC & State Boards): direct bachelor’s vs foundation/diploma pathways, IELTS/PTE/TOEFL rules, CoE + OSHC steps, Subclass 500 Genuine Student rules, and funding planning.',
    sections: [
      {
        headingEn: 'Direct Bachelor’s Entry vs Diploma/Foundation Bridges After Indian Class 12',
        bodyEn:
          'Students completing Indian Class 12 boards (CBSE, CISCE/ISC, and recognized State Boards) can apply directly into three-year Australian bachelor’s degrees or four-year honours/engineering degrees where their Class 12 aggregate and prerequisite subjects meet the university’s published India entry table.\n\nApplicants whose board marks or subject mix fall slightly below direct Year-1 entry often enter via an accredited university Foundation Program or 1-year Higher Education Diploma (which can articulate into Year 2 of partnered bachelor’s degrees — confirm exact articulation rules per institution via studyaustralia.gov.au).',
      },
      {
        headingEn: 'Step 1 — Mapping Indian Board Aggregates & Semester 1 vs Semester 2 Intakes',
        bodyEn:
          'Australia’s academic year centres on two primary intakes: Semester 1 (commencing February/March) and Semester 2 (commencing July), with selected universities also running trimester intakes.\n\nShortlist CRICOS-registered bachelor’s courses on studyaustralia.gov.au and each university’s India country page, checking how that faculty calculates best-four Academic Class 12 subject averages and whether Class 12 Mathematics/Sciences are mandatory.',
      },
      {
        headingEn: 'Step 2 — Clearing University & Visa English Proficiency Benchmarks',
        bodyEn:
          'Indian undergraduate applicants typically sit IELTS Academic (ielts.org), PTE Academic, or TOEFL iBT (and check carefully whether any Senior Secondary English board-mark waiver at a university also satisfies separate Home Affairs Subclass 500 visa English evidence rules).\n\nConfirm exact overall and per-skill minimums on both your target university’s course page and immi.homeaffairs.gov.au before booking your test.',
      },
      {
        headingEn: 'Step 3 — Conditional/Unconditional Offers, Acceptance & Electronic CoE',
        bodyEn:
          'Many Class-12 students apply initially with Class 10, Class 11, and school predicted Class 12 scores to secure a Conditional Offer, upgrading to an Unconditional Offer once official Class 12 board mark sheets release.\n\nAccepting an unconditional offer and completing initial fee-deposit and Overseas Student Health Cover (OSHC) steps triggers issuance of your electronic Confirmation of Enrolment (CoE) required for visa lodgement.',
      },
      {
        headingEn: 'Step 4 — Australian Student Visa (Subclass 500) & Genuine Student Requirement',
        bodyEn:
          'Holding your CoE and OSHC policy, you lodge the Australian Student visa (subclass 500) online via ImmiAccount (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500), addressing the Australian Government’s Genuine Student (GS) assessment alongside statutory financial-capacity, English, medical-exam, and character checks.\n\nThis is general factual information, not immigration advice — Home Affairs evidentiary levels, financial thresholds, and visa application charges change regularly; verify every requirement on immi.homeaffairs.gov.au before applying.',
      },
      {
        headingEn: 'Step 5 — Structuring Tuition, Living Funds, Education Loans & Scholarships',
        bodyEn:
          'Build your multi-year AUD budget directly from official university international fee schedules and Study Australia (studyaustralia.gov.au) living-cost guidance, combining family savings, sanctioned bank education loans, and merit-based Australian university undergraduate scholarships.\n\nNever trust any consultant promising “guaranteed admission”, “guaranteed scholarships”, or “guaranteed Subclass 500 visas” — verify all figures directly on official university and Australian Government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'What Class 12 board percentage is required for Australian universities?',
        answerEn:
          'Each Australian university and degree sets its own CBSE, ISC, and State Board percentage calculation (often across best four academic subjects) alongside foundation/diploma alternatives — check each university’s official India entry table.',
      },
      {
        questionEn: 'Which English exams do Indian Class 12 applicants use for Australia?',
        answerEn:
          'IELTS Academic, PTE Academic, and TOEFL iBT are widely accepted, though exact accepted tests and sub-scores must be verified on both your university course page and immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Is a foundation year compulsory between Indian Class 12 and an Australian bachelor’s?',
        answerEn:
          'No — most Australian bachelor’s degrees accept qualifying CBSE/ISC/State Board Class 12 results directly into Year 1, while foundation or diploma pathways serve students who miss direct subject or grade cut-offs.',
      },
      {
        questionEn: 'Which visa applies to full-time bachelor’s degrees in Australia?',
        answerEn:
          'Full-time international students apply for the Australian Student visa (subclass 500) after receiving an electronic Confirmation of Enrolment (CoE) and arranging OSHC; confirm active rules on immi.homeaffairs.gov.au (general information, not immigration advice).',
      },
    ],
  },

  // ── Canada (3) ──────────────────────────────────────────────────────────────
  'chemistry-degrees-in-canada-for-international-students': {
    descriptionEn:
      'Studying B.Sc. Chemistry in Canada: organic, analytical, physical, inorganic & materials streams, wet-lab & spectroscopy hours, final-year honours thesis vs co-op work terms, CSC professional context, and IRCC verification.',
    sections: [
      {
        headingEn: 'Core Sub-Disciplines Inside a Canadian B.Sc. Chemistry Curriculum',
        bodyEn:
          'Canadian universities (univcan.ca) structure four-year Bachelor of Science (B.Sc.) Chemistry programmes around the classic pillars of chemical science — organic, inorganic, physical, analytical, and biological chemistry — underpinned in Year 1 by calculus, linear algebra, and foundational physics.\n\nUpper-year undergraduates tailor coursework toward synthetic organic/medicinal chemistry, instrumental analytical chemistry, quantum/computational physical chemistry, catalysis, polymer/materials science, or chemical biology — review credit maps directly on each university’s Department of Chemistry website.',
      },
      {
        headingEn: 'Teaching Laboratories, Spectroscopy Instrumentation & Honours Thesis Research',
        bodyEn:
          'Few undergraduate STEM majors log as many supervised bench hours as B.Sc. Chemistry: weekly multi-hour wet-lab sessions train students in organic synthesis, air-free manipulation, titrimetry, chromatography (GC/HPLC), NMR, IR, UV-Vis, and mass spectrometry alongside WHMIS chemical-safety protocols and lab-notebook rigour.\n\nStudents admitted into four-year Honours Chemistry tracks typically complete a two-semester senior undergraduate research thesis inside a faculty investigator’s laboratory — confirm minimum GPA progression thresholds on official department pages.',
      },
      {
        headingEn: 'Interdisciplinary Streams & Canadian Society for Chemistry (CSC) Context',
        bodyEn:
          'Many Canadian faculties offer specialized B.Sc. variants in Environmental Chemistry, Materials & Nanoscience, Pharmaceutical/Medicinal Chemistry, or Biochemistry.\n\nAcross provinces, numerous Honours Chemistry curricula are accredited at the national level (such as Canadian Society for Chemistry accreditation) to align academic coursework with provincial professional-chemist designations — verify whether a specific degree stream carries accreditation directly in the university’s academic calendar.',
      },
      {
        headingEn: 'Direct-Entry vs First-Year General Science & English Requirements',
        bodyEn:
          'Upper-secondary applicants generally present senior-level Chemistry, Mathematics (Calculus/Pre-Calculus), and Physics alongside English-proficiency scores (IELTS Academic, TOEFL iBT, PTE Academic, or Duolingo/CAEL where accepted by the institution).\n\nNote whether your target Canadian university admits directly into Chemistry from high school or places Year-1 entrants into a broad Faculty of Science cohort with competitive end-of-Year-1 major declaration — confirm exact prerequisites on official admissions pages.',
      },
      {
        headingEn: 'Co-op Work Terms, Graduate Research & Analytical/Industrial Pathways',
        bodyEn:
          'Graduates pursue funded M.Sc./Ph.D. chemistry research, professional health/pharmacy/education schools, or analytical QA/QC, pharmaceutical formulation, battery/materials R&D, environmental testing, and chemical-process roles (see federal occupational profiles on jobbank.gc.ca; no degree guarantees employment).\n\nWhere a chemistry degree includes paid Co-op work terms, international students require a valid IRCC co-op/intern work permit alongside their study permit (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html — general information, not immigration advice; verify active IRCC rules officially).',
      },
    ],
    faqs: [
      {
        questionEn: 'How much laboratory work is involved in a Canadian B.Sc. Chemistry degree?',
        answerEn:
          'B.Sc. Chemistry is heavily bench-intensive across all four years, progressing from foundational synthesis and analytical labs to advanced spectroscopy/chromatography instrumentation and optional senior honours research labs.',
      },
      {
        questionEn: 'How does an Honours B.Sc. Chemistry differ from a Major/General B.Sc.?',
        answerEn:
          'Honours streams require higher credit depth, stricter GPA standing, and usually a supervised final-year faculty laboratory thesis — often preferred for direct M.Sc./Ph.D. graduate admission and professional-chemist pathways.',
      },
      {
        questionEn: 'Which specialized chemistry streams are common at Canadian universities?',
        answerEn:
          'Common concentrations include medicinal/pharmaceutical chemistry, materials and nanoscience, analytical/environmental chemistry, and chemical biology — check each university’s undergraduate calendar.',
      },
      {
        questionEn: 'What immigration rule governs paid Chemistry Co-op placements in Canada?',
        answerEn:
          'International students completing mandatory co-op or internship work terms require IRCC work authorisation (co-op work permit) in addition to their study permit — confirm current rules on canada.ca (general information, not immigration advice).',
      },
      {
        questionEn: 'Where can I research neutral Canadian labour-market data for chemists?',
        answerEn:
          'Use the Government of Canada’s official Job Bank (jobbank.gc.ca) alongside provincial chemistry association resources rather than unverified third-party salary blogs.',
      },
    ],
  },

  'university-of-toronto-admission-guide': {
    descriptionEn:
      'University of Toronto (U of T) international admissions: St. George, Mississauga (UTM) & Scarborough (UTSC) campuses, OUAC undergraduate vs SGS graduate portals, supplemental profiles, English policy, and IRCC study permits.',
    sections: [
      {
        headingEn: 'Tri-Campus U15 Architecture: St. George, UTM & UTSC',
        bodyEn:
          'Anchored in the Greater Toronto Area and a founding member of Canada’s U15 research universities, the University of Toronto (future.utoronto.ca) operates across three distinct campuses: historic downtown St. George (comprising Arts & Science colleges plus Applied Science & Engineering, Architecture, Kinesiology, and Music), University of Toronto Mississauga (UTM), and University of Toronto Scarborough (UTSC, noted for co-op programmes).\n\nBecause admission categories, co-op options, prerequisites, and deadlines vary across the three campuses and faculties, always verify details on the exact division’s official U of T page.',
      },
      {
        headingEn: 'OUAC Undergraduate Submission + JOIN U of T Portal vs Direct Graduate Portals',
        bodyEn:
          'International undergraduate applicants typically file their initial application through the Ontario Universities’ Application Centre (OUAC) — or U of T’s International Application where eligible for U of T-only applicants — and then log in to U of T’s JOIN / Engineering Applicant Portal to upload transcripts, English scores, and supplemental profiles.\n\nMaster’s and Ph.D. applicants bypass OUAC entirely, applying directly through U of T’s School of Graduate Studies (SGS) / departmental portals.',
      },
      {
        headingEn: 'Admission Categories, Subject Prerequisites & Supplemental Profiles',
        bodyEn:
          'U of T evaluates undergraduate candidates inside specific Admission Categories (such as Computer Science, Rotman Commerce, Engineering tracks, Life Sciences, or Humanities) rather than a single university-wide cut-off.\n\nCompetitive divisions — including St. George Engineering (Online Student Profile), Rotman Commerce, Computer Science, Architecture, and UTSC Co-op management/computing — require compulsory supplemental essays, video/timed responses, or portfolios alongside senior-secondary prerequisite subjects.',
      },
      {
        headingEn: 'English-Language Proficiency Tests & Exemption Criteria',
        bodyEn:
          'Applicants educated outside recognized English-medium school systems submit official scores from U of T’s approved test list (future.utoronto.ca/apply/english-language-requirements/ — including IELTS Academic, TOEFL iBT, CAEL, Cambridge C1/C2, or Duolingo where listed, plus U of T International Foundation Program pathways for eligible strong academics).\n\nVerify exact overall and writing/sub-band minimums and multi-year English-schooling exemption rules before booking a test.',
      },
      {
        headingEn: 'Annual Deadlines, International Tuition & IRCC Study Permit Verification',
        bodyEn:
          'Early recommended submission windows, firm document deadlines, OUAC/U of T supplemental fees, and international tuition schedules change every admission cycle on future.utoronto.ca.\n\nAdmitted international students follow Government of Canada (IRCC) study-permit rules (including Provincial Attestation Letter requirements where applicable; see canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html) — general information only, not immigration advice; verify all active IRCC rules officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which portal do international undergraduate vs graduate students use for U of T?',
        answerEn:
          'Undergraduates generally apply via OUAC (followed by document/supplemental submission on U of T’s JOIN / Engineering portal), whereas graduate applicants apply directly to U of T’s School of Graduate Studies.',
      },
      {
        questionEn: 'Is there one minimum grade percentage that guarantees entry to U of T?',
        answerEn:
          'No — every campus (St. George, UTM, UTSC) and admission category evaluates country-specific transcripts, prerequisite subjects, and (where required) supplemental profiles competitively each year.',
      },
      {
        questionEn: 'Where do I check U of T’s accepted English tests and exemptions?',
        answerEn:
          'Consult future.utoronto.ca/apply/english-language-requirements/ for current IELTS, TOEFL, CAEL, Cambridge, and English-medium schooling exemption policies.',
      },
      {
        questionEn: 'Where are official U of T international tuition fees and deadlines published?',
        answerEn:
          'Check future.utoronto.ca and U of T’s institutional planning/fees schedules for current-year deadlines, supplemental fees, and programme tuition.',
      },
    ],
  },

  'working-while-studying-in-canada': {
    descriptionEn:
      'IRCC student work rules in Canada: study-permit work conditions at Designated Learning Institutions (DLIs), on-campus vs off-campus distinctions, the 24-hour/week academic-session cap introduced in 2024, scheduled breaks, and Service Canada SIN steps.',
    sections: [
      {
        headingEn: 'Factual IRCC Overview Only — Verify Your Own Study Permit Conditions',
        bodyEn:
          'This guide summarises official Immigration, Refugees and Citizenship Canada (IRCC, canada.ca/en/immigration-refugees-citizenship/services/study-canada/work.html) rules governing student employment in Canada as general factual orientation — never legal or immigration advice.\n\nBecause federal student-work regulations changed in 2024 and remain subject to policy updates, always verify active eligibility on canada.ca before accepting a single shift.',
      },
      {
        headingEn: 'Full-Time DLI Enrolment & Explicit Work Remarks Printed on Your Study Permit',
        bodyEn:
          'Eligible international students do not normally hold a separate open work permit for regular part-time jobs; instead, work authorisation flows directly from explicit remarks printed on a valid Canadian Study Permit.\n\nTo qualify, you must generally be enrolled full time in an eligible post-secondary academic, vocational, or professional degree/diploma/certificate programme at a Designated Learning Institution (DLI) and have actually started your programme of study (students enrolled solely in ESL/FSL prerequisite courses or visiting/exchange status face strict exclusions — check canada.ca). If a permit omits the required work remark, request an amendment/check IRCC rules before working.',
      },
      {
        headingEn: 'On-Campus Employment vs Off-Campus Employment',
        bodyEn:
          'IRCC distinguishes sharply between on-campus work (working inside the physical boundaries of the DLI campus where you are registered — for the university/college, a faculty lab, a student union, or a private business contracted to provide on-campus services) and off-campus work (working for any employer outside campus boundaries; see canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html).\n\nEligible full-time public post-secondary DLI students face no IRCC weekly hour cap solely on on-campus jobs, whereas off-campus hours during regular academic terms are strictly capped by federal regulation.',
      },
      {
        headingEn: 'The 24-Hour-Per-Week Off-Campus Cap (Updated in 2024) & Scheduled Breaks',
        bodyEn:
          'In 2024, the Government of Canada updated the off-campus work limit during regular academic sessions to up to 24 hours per week (replacing the older 20-hour rule and ending temporary pandemic-era waivers).\n\nDuring institutionally scheduled academic breaks — such as winter holiday break, reading week, or a scheduled summer break between full-time terms — eligible students who held full-time status immediately before the break and return to full-time status immediately after may generally work full time off campus. Confirm exact active hour limits, final-semester part-time exceptions, and break definitions on canada.ca before relying on them.',
      },
      {
        headingEn: 'Applying for Your Nine-Digit Social Insurance Number (SIN) via Service Canada',
        bodyEn:
          'Before an employer can pay wages legally and remit statutory tax/CPP/EI deductions, authorised international students must obtain a nine-digit Social Insurance Number (SIN) from Service Canada (canada.ca/en/employment-social-development/services/sin.html) using their passport and work-authorising study permit.\n\nGuard your SIN strictly against identity theft — share it only with verified employers, financial institutions for tax slips, and government agencies.',
      },
      {
        headingEn: 'Protecting Your Immigration Compliance When Enrolment Changes',
        bodyEn:
          'Working more than the permitted weekly off-campus hours during term — or continuing to work after dropping to unauthorized part-time enrolment, taking an unscheduled leave, or completing your final course requirements — breaches study-permit conditions and can jeopardise future Post-Graduation Work Permit (PGWP) or residency applications.\n\nWhenever your DLI, programme, or course load changes, stop and re-confirm your work authorisation directly on canada.ca and with your DLI’s Regulated International Student Immigration Advisor.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the off-campus weekly work limit during regular classes in Canada?',
        answerEn:
          'IRCC updated the regular academic-session off-campus cap in 2024 to up to 24 hours per week (up from the historical 20-hour cap). Because IRCC rules can change, verify the active weekly limit on canada.ca before working (general information, not immigration advice).',
      },
      {
        questionEn: 'Do I apply for a separate work permit for regular part-time jobs?',
        answerEn:
          'Not for standard on-campus or off-campus student work when your Study Permit carries the authorizing work condition (though mandatory Co-op / internship placements require a separate Co-op Work Permit). Read the conditions printed on your permit.',
      },
      {
        questionEn: 'When is full-time off-campus work allowed for international students?',
        answerEn:
          'Generally during scheduled institutional breaks (such as summer or winter holidays), provided you maintain eligible full-time DLI status immediately before and immediately after the break — confirm exact rules on canada.ca.',
      },
      {
        questionEn: 'How do I get a Social Insurance Number (SIN) to start working?',
        answerEn:
          'Apply free of charge through Service Canada (canada.ca/en/employment-social-development/services/sin.html) once you hold a valid study permit bearing on-campus/off-campus work authorisation.',
      },
    ],
  },

  // ── Middle East (2) ─────────────────────────────────────────────────────────
  'computer-science-and-ai-studies-in-the-gulf': {
    descriptionEn:
      'Studying Computer Science, Software Engineering, Cybersecurity & Artificial Intelligence at GCC universities: MBZUAI & Khalifa University UAE research anchors, math/SAT/English entry, lab & capstone criteria, and official portal checks.',
    sections: [
      {
        headingEn: 'Undergraduate & Graduate Computing Disciplines Across GCC Campuses',
        bodyEn:
          'Universities across the Gulf Cooperation Council — the UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait — offer accredited bachelor’s, master’s, and doctoral tracks spanning Computer Science, Software Engineering, Cybersecurity, Cloud/Network Systems, Data Science, and dedicated Artificial Intelligence.\n\nMost internationally oriented public and branch campuses deliver computing curricula in English; check individual college catalogues for exact degree titles and ABET/national ministry accreditation.',
      },
      {
        headingEn: 'Dedicated AI & STEM Research Anchors: MBZUAI & Khalifa University',
        bodyEn:
          'Within the UAE, Mohamed bin Zayed University of Artificial Intelligence (MBZUAI, mbzuai.ac.ae) in Abu Dhabi operates as a specialized graduate research university offering MSc and Ph.D. degrees across Machine Learning, Computer Vision, Natural Language Processing, Robotics, and Computer Science, while Khalifa University (ku.ac.ae) runs comprehensive BSc, MSc, and Ph.D. computing, cybersecurity, and AI-integrated engineering programmes.\n\nAlongside specialized research institutes, national flagships and international branch campuses across the wider GCC teach undergraduate and master’s computer science — verify active degree lists on each official website.',
      },
      {
        headingEn: 'Mathematics Prerequisites, SAT/ACT/GRE Policies & English Benchmarks',
        bodyEn:
          'Undergraduate computer-science and software-engineering admissions prioritise upper-secondary mathematics and physics/science grades, often paired with SAT/ACT or institutional math placement exams plus IELTS Academic or TOEFL iBT scores for English-medium instruction.\n\nGraduate computing and AI admissions require a quantitative bachelor’s degree (computing, electrical engineering, or mathematics), programming competence, transcripts, references, and — where required or optional per school — GRE General scores and technical interviews. Confirm active score rules on each admissions portal.',
      },
      {
        headingEn: 'Evaluating GPU/Robotics Infrastructure, Capstones & Faculty Publications',
        bodyEn:
          'Because “AI” and “Computer Science” labels cover everything from IT application coursework to foundational deep-learning research, inspect course syllabi for algorithms, operating systems, systems programming, linear algebra/optimization, senior software capstones, industrial internships, and (at MS/Ph.D. level) active faculty publications and compute/robotics labs.\n\nAvoid choosing solely on marketing slogans; no degree guarantees specific tech salaries or placements.',
      },
      {
        headingEn: 'Confirming Annual Tuition, Graduate Fellowships & GCC Student Visas Officially',
        bodyEn:
          'Tuition schedules, merit scholarships, funded graduate research fellowships, and intake deadlines change every academic year across GCC institutions.\n\nVerify all admission and funding terms directly on official university portals (such as mbzuai.ac.ae and ku.ac.ae), and confirm student-residence visa rules on the host GCC country’s official government portal — general guidance only, not immigration or career advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which UAE university is dedicated specifically to graduate Artificial Intelligence research?',
        answerEn:
          'Mohamed bin Zayed University of Artificial Intelligence (MBZUAI, mbzuai.ac.ae) in Abu Dhabi is a graduate-level research university focused on AI (Machine Learning, Computer Vision, NLP, Robotics, and CS), alongside STEM universities such as Khalifa University (ku.ac.ae).',
      },
      {
        questionEn: 'Are Computer Science degrees in the Gulf taught in English?',
        answerEn:
          'Yes at the vast majority of internationally oriented public, private, and branch universities across the GCC (typically requiring IELTS or TOEFL), while selected national tracks teach in Arabic — confirm on each course page.',
      },
      {
        questionEn: 'Are funded fellowships available for graduate AI study in the Gulf?',
        answerEn:
          'Research-intensive graduate institutions in the region publish competitive tuition-waiver and stipend packages for admitted MSc/Ph.D. cohorts; verify current coverage and eligibility directly on official university sites and never pay third parties for “guaranteed” scholarships.',
      },
      {
        questionEn: 'Does an AI or Computer Science degree guarantee employment in the Gulf?',
        answerEn:
          'No — graduate hiring depends on software/research skills, internships, employer sponsorship rules, and market conditions; verify official career-services and graduate-visa rules directly on institutional and government portals.',
      },
    ],
  },

  'mathematics-statistics-and-data-science-degrees-in-the-gulf': {
    descriptionEn:
      'Studying pure/applied mathematics, statistics, and data science at GCC universities: theoretical proof vs statistical inference vs computational analytics curricula, KAUST/Qatar University/UAE contexts, entry tests, and official verification.',
    sections: [
      {
        headingEn: 'Quantitative Degree Landscape Across the Six GCC States',
        bodyEn:
          'Public flagships, graduate research universities, and international campuses across the United Arab Emirates, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait (see kaust.edu.sa, qu.edu.qa, and u.ae/en/information-and-services/education) award quantitative degrees spanning Pure & Applied Mathematics, Actuarial/Financial Mathematics, Statistics, and Data Science & Analytics.\n\nWhile most quantitative STEM tracks teach in English, selected national-university tracks operate in Arabic or bilingual formats — check departmental pages for exact degree titles and language media.',
      },
      {
        headingEn: 'Separating Pure/Applied Mathematics, Statistical Science & Data Science',
        bodyEn:
          'Pure mathematics centres on rigorous proof across real/complex analysis, abstract algebra, topology, and geometry, whereas applied mathematics focuses on differential equations, numerical analysis, scientific computing, and mathematical modelling.\n\nStatistics programmes focus on probability theory, experimental design, regression, and Bayesian/frequentist inference, while Data Science degrees blend mathematical statistics with Python/R/SQL data engineering, machine-learning pipelines, and large-scale data visualisation. Compare module lists semester by semester before choosing.',
      },
      {
        headingEn: 'Mathematical Proof, Stochastic Modelling & Computational Tooling Built',
        bodyEn:
          'Across all three tracks, students develop formal quantitative reasoning, mathematical proof, and uncertainty quantification; statistics and data-science majors add hands-on database querying, statistical computing, and applied capstone modelling on real-world datasets.\n\nCheck each university’s published curriculum if coding intensity or actuarial/statistical software laboratories matter to your goals.',
      },
      {
        headingEn: 'Calculus Prerequisites, Placement/Standardised Tests & Graduate Research',
        bodyEn:
          'Undergraduate applicants need strong upper-secondary mathematics (calculus/algebra) transcripts, frequently accompanied by SAT/ACT or institutional math placement tests (such as at Qatar University) plus IELTS or TOEFL for English-taught tracks; postgraduate research universities (such as KAUST in Applied Mathematics and Computational Science / Statistics at kaust.edu.sa) evaluate quantitative bachelor’s transcripts, research statements, references, and optional/programme-specific GRE scores.\n\nGraduates enter analytics, finance/actuarial analysis, scientific computing, education, and postgraduate research — we publish no salary promises, as outcomes vary by employer and country.',
      },
      {
        headingEn: 'Confirming Annual Admission Rules, Tuition & GCC Residence Visas Officially',
        bodyEn:
          'Intake windows, tuition, scholarship/fellowship terms, and admission thresholds change annually across GCC universities — verify every detail directly on official university websites.\n\nStudent-visa and post-study residency rules change frequently across the six GCC jurisdictions; confirm current immigration requirements on each country’s official government portal (such as u.ae) before acting — general guidance only, not legal or immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is Data Science offered as a standalone bachelor’s degree or inside Mathematics/CS?',
        answerEn:
          'Both models exist across GCC universities: some award a dedicated BSc in Data Science, while others house it as a concentration inside Mathematics, Statistics, or Computer Science — check each institution’s official catalogue.',
      },
      {
        questionEn: 'What school mathematics background is expected for quantitative degrees?',
        answerEn:
          'Strong senior-secondary mathematics grades (and often SAT/ACT or university math placement testing) are expected for undergraduate entry; confirm exact subject and grade floors on official admissions pages.',
      },
      {
        questionEn: 'What language are Mathematics and Statistics degrees taught in across the Gulf?',
        answerEn:
          'Many GCC quantitative STEM programmes teach in English (requiring IELTS or TOEFL), while certain national-university tracks teach in Arabic — confirm the language of instruction per programme.',
      },
      {
        questionEn: 'How much programming is included in a Mathematics vs Data Science degree?',
        answerEn:
          'Data Science and Applied Statistics tracks embed substantial programming and data-handling coursework, whereas pure mathematics tracks emphasise theoretical proof with fewer compulsory coding modules — inspect course outlines carefully.',
      },
    ],
  },

  // ── Europe (2) ──────────────────────────────────────────────────────────────
  'italy-student-visa-guide-from-india': {
    descriptionEn:
      'Italy National Long-Stay Study Visa (Type D) guide: Universitaly online pre-enrolment validation, consular Type D application & financial/insurance checks, post-arrival Permesso di Soggiorno steps, and Vistoperitalia verification.',
    sections: [
      {
        headingEn: 'Sequence of Italy’s Long-Stay National Study Visa (Type D)',
        bodyEn:
          'Non-EU international students enrolling in full-time Italian degree courses exceeding 90 days apply for Italy’s National Long-Stay Study Visa (Type D), linking university pre-enrolment validation on Italy’s national Universitaly portal (universitaly.it) to an in-person consular visa filing guided by the Italian Ministry of Foreign Affairs visa portal (vistoperitalia.esteri.it) and post-arrival residence registration.\n\nThis guide provides neutral factual orientation only and is not immigration advice — verify active consular checklists and deadlines on universitaly.it and vistoperitalia.esteri.it before acting.',
      },
      {
        headingEn: 'Step 1 — Online Pre-Enrolment Summary via Universitaly (universitaly.it)',
        bodyEn:
          'Visa-requiring non-EU degree applicants create an account on universitaly.it, nominate their single target Italian university, degree programme, and responsible Italian embassy/consulate, and upload academic diplomas, transcripts, and language/admission documents.\n\nYour Italian university reviews and validates the Universitaly pre-enrolment summary online, forwarding it digitally into the consular system — watch university-specific pre-enrolment cut-offs closely.',
      },
      {
        headingEn: 'Step 2 — Lodging the Type D Study Visa File at Your Italian Consulate',
        bodyEn:
          'Once your Universitaly summary is validated, book a Type D study-visa appointment with the territorially competent Italian embassy/consulate (or its authorised visa-application centre).\n\nConsular checklists on vistoperitalia.esteri.it and mission websites typically cover your passport, validated Universitaly summary, degree value/comparability certificates (such as CIMEA or Declaration of Value as specified), proof of accommodation, health insurance, and documented financial means — follow your exact consulate’s active checklist.',
      },
      {
        headingEn: 'Step 3 — Applying for the Permesso di Soggiorno After Arriving in Italy',
        bodyEn:
          'Entering Italy on a Type D visa is not the final administrative step: non-EU students staying long-term must apply promptly post-arrival (within the statutory window set by Italian law) for their Italian residence permit for study — the Permesso di Soggiorno — through designated post-office kit / Questura immigration procedures.\n\nTrack your post-arrival receipt, biometrics appointment, and Italian tax-code / health-cover steps carefully with your university’s international welcome desk.',
      },
      {
        headingEn: 'Part-Time Student Work Caps, Annual Permit Renewal & Official Checks',
        bodyEn:
          'Italian law permits holders of a study Permesso di Soggiorno to undertake limited part-time employment subject to statutory weekly/annual hour ceilings, and multi-year degree students renew their Permesso annually by documenting required exam credits, health cover, and financial sufficiency.\n\nBecause minimum financial subsistence figures, insurance rules, and renewal credit rules are updated officially, confirm every current rule on vistoperitalia.esteri.it, universitaly.it, and your Italian consulate — general information only, not immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why is Universitaly pre-enrolment mandatory before applying for an Italian Type D visa?',
        answerEn:
          'Universitaly (universitaly.it) is Italy’s official Ministry-backed portal through which Italian universities validate non-EU degree candidates’ admission and transmit pre-enrolment confirmation to Italian embassies/consulates.',
      },
      {
        questionEn: 'Where do I check the exact documents needed for my Italian Type D study visa?',
        answerEn:
          'Use Italy’s official Ministry of Foreign Affairs visa portal (vistoperitalia.esteri.it) together with the checklist published by the specific Italian embassy or consulate serving your residence jurisdiction.',
      },
      {
        questionEn: 'What is the Permesso di Soggiorno after landing in Italy?',
        answerEn:
          'It is the mandatory Italian residence permit for study applied for shortly after arriving in Italy on a long-stay Type D visa; confirm exact filing deadlines and fees on official Italian government channels.',
      },
      {
        questionEn: 'Where is the annual financial-means requirement for an Italian student visa published?',
        answerEn:
          'Minimum subsistence amounts and accepted bank/sponsorship proofs are set by Italian authorities and listed on vistoperitalia.esteri.it and consular checklists — verify current figures officially (general information, not immigration advice).',
      },
    ],
  },

  'how-to-get-admission-in-ku-leuven': {
    descriptionEn:
      'KU Leuven (Flanders, Belgium) international admissions: non-Flemish diploma screening via Admissions Office vs direct registration, Leuven & multi-campus Flanders degrees, English-taught Master’s/Bachelor’s rules, and kuleuven.be deadlines.',
    sections: [
      {
        headingEn: 'KU Leuven’s Multi-Campus Flemish Research Network in Belgium',
        bodyEn:
          'Headquartered in the university city of Leuven with campuses across Flanders and Brussels (including Brussels, Antwerp, Ghent, Kortrijk, Geel, Hasselt/Diepenbeek, Aalst, Sint-Katelijne-Waver, and Bruges), KU Leuven (kuleuven.be/english/application) is Belgium’s largest research university, offering a wide portfolio of English-taught Master’s, advanced Master’s, doctoral, and selected English-taught Bachelor’s degrees alongside Dutch-medium programmes.\n\nConfirm active programme requirements, fees, and deadlines directly on kuleuven.be/english/application.',
      },
      {
        headingEn: 'Distinguishing Non-Flemish Diploma Applications From Direct Belgian Registration',
        bodyEn:
          'KU Leuven routes applicants strictly by prior diploma origin rather than nationality alone: candidates holding a non-Belgian (non-Flemish) secondary or university diploma must complete formal academic credential evaluation through KU Leuven’s International Admissions portal before registering, whereas holders of qualifying Flemish diplomas follow direct registration.\n\nStart on kuleuven.be/english/application to select the exact track matching your diploma.',
      },
      {
        headingEn: 'Checking Faculty-Specific Academic Prerequisites & Quantitative Tests',
        bodyEn:
          'Every KU Leuven degree publishes its own prior-degree discipline requirements, credit prerequisites, and any mandatory standardized tests (for example GMAT/GRE or mathematics requirements on selected engineering, business/economics, or science tracks).\n\nRead the Admission Requirements tab on your specific KU Leuven programme catalogue page carefully before starting an online file.',
      },
      {
        headingEn: 'Submitting Complete Digital Dossiers & Application Processing Fees',
        bodyEn:
          'Non-Flemish degree holders open a web account in KU Leuven’s online application tool, upload official transcripts, diplomas, course descriptions, motivation letters, CVs, and language/test reports as PDFs, and pay KU Leuven’s non-refundable application processing fee (checking official fee-waiver categories where applicable on kuleuven.be/english/application).',
      },
      {
        headingEn: 'English (IELTS / TOEFL / Cambridge) vs Dutch Language Proof',
        bodyEn:
          'English-taught bachelor’s and master’s programmes require official English test scores — commonly TOEFL iBT, IELTS Academic, or Cambridge C1/C2 — verified directly with the testing body, unless you hold a qualifying degree from a country on KU Leuven’s published English-exemption list; Dutch-taught degrees enforce Dutch proficiency levels.\n\nVerify exact faculty score floors on KU Leuven’s official language-requirements page.',
      },
      {
        headingEn: 'Non-EEA vs EEA Deadlines, Differentiated Tuition & Master Mind / KU Leuven Scholarships',
        bodyEn:
          'KU Leuven enforces earlier spring application deadlines for non-EEA citizens requiring a Belgian long-stay student visa than for EEA citizens, and differentiates annual tuition between EEA/assimilated categories and non-EEA international fee schedules (for Belgian student-visa requirements, rules change frequently — verify on official Belgian government and embassy immigration portals before acting; general information, not immigration advice).\n\nExplore external Flemish/institutional awards (such as Flanders Master Mind or Science@Leuven scholarships) with their own early winter deadlines directly on kuleuven.be/english/application.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which KU Leuven portal applies if I earned my degree outside Belgium?',
        answerEn:
          'Holders of non-Belgian (non-Flemish) diplomas submit a formal digital evaluation file via KU Leuven’s International Admissions online application system on kuleuven.be/english/application.',
      },
      {
        questionEn: 'Are all KU Leuven programmes taught in the city of Leuven?',
        answerEn:
          'While Leuven is the historic main campus, KU Leuven also delivers specific engineering technology, business, arts, and architecture programmes on campuses in Brussels, Antwerp, Ghent, Kortrijk, and across Flanders — check the campus field on each course page.',
      },
      {
        questionEn: 'What qualifications are needed for an English-taught Master’s at KU Leuven?',
        answerEn:
          'Generally an academic research bachelor’s degree in a closely matching discipline, verified English proficiency, and any programme-specific GMAT/GRE or syllabus-credit requirements listed in KU Leuven’s programme book.',
      },
      {
        questionEn: 'Which English tests are accepted by KU Leuven?',
        answerEn:
          'KU Leuven commonly accepts IELTS Academic, TOEFL iBT, and Cambridge English qualifications (subject to faculty score minimums and published diploma exemptions on kuleuven.be/english/application).',
      },
      {
        questionEn: 'Why do non-EEA applicants face earlier KU Leuven deadlines than EEA applicants?',
        answerEn:
          'Non-EEA applicants require extra lead time for non-Flemish credential evaluation and Belgian student-visa processing; check exact non-EEA versus EEA closing dates per programme on kuleuven.be/english/application.',
      },
    ],
  },
};
