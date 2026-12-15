import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 10B Batch 4 (2026-12-06) — Jurisdiction- and institution-specific differentiation
 * for 28 Europe, Russia & CIS, UK & Ireland, and Middle East guides (`europe` 8,
 * `russia` 8, `uk-ireland` 7, `middle-east` 5) resolving all same-region full-body
 * Jaccard overlap pairs in the 0.39–0.41 band.
 *
 * Strictly preserves every verified fact, `sources[]`, section/FAQ `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`).
 */
export const WAVE10B_RUSSIA_EMEA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── Europe (8 guides) ──────────────────────────────────────────────────────
  'germany-student-visa-financial-requirements': {
    descriptionEn:
      'German national student-visa Finanzierungsnachweis (proof of funds): comparing Sperrkonto, recognised stipends & Verpflichtungserklärung, BAföG-linked annual reviews, and Auswärtiges Amt checks. Not immigration advice.',
    sections: [
      {
        headingEn: 'Role of Finanzierungsnachweis in the German National Visa File',
        bodyEn:
          'When non-EU/EEA applicants apply for a German national visa for university study (Visum zu Studienzwecken; auswaertiges-amt.de/en/visa-service), consular officers verify three statutory pillars together: university admission (Zulassungsbescheid), statutory/recognised health insurance, and **Finanzierungsnachweis** — documented proof that your first year’s living costs in Germany are secured.\n\nUnlike single-instrument guides focused only on opening a Sperrkonto or only on non-Sperrkonto exemptions, this overview maps the overall German financial-proof rulebook as general information, not immigration advice — verify live requirements officially.',
      },
      {
        headingEn: 'Menu of Accepted Financial-Proof Instruments',
        bodyEn:
          'German federal guidance on Make it in Germany (make-it-in-germany.com/en/study-vocational-training/studies-in-germany/complete/securing-funding) and Study in Germany (study-in-germany.com/en/plan-your-studies/requirements/proof-of-financing/) recognises multiple evidentiary routes — though individual German embassies and consulates specify which combinations they accept locally:',
        bullets: [
          'Sperrkonto (blocked account releasing a capped monthly payout in Germany)',
          'Full-stipend award certificate from a recognised German/public scholarship body',
          'Formal Verpflichtungserklärung (declaration of commitment lodged at a German Ausländerbehörde by a creditworthy resident sponsor, or mission-specified parental income/bank evidence where accepted)',
        ],
      },
      {
        headingEn: 'Why the Annual Euro Benchmark Adjusts Periodically',
        bodyEn:
          'Germany’s required annual and monthly maintenance benchmark is tied by federal authorities to domestic BAföG student-support reference rates and is revised periodically — so hard-coded euro numbers on blogs go stale quickly.\n\nRead the binding annual and monthly figure in force on the day of your visa appointment directly on auswaertiges-amt.de/en/visa-service and make-it-in-germany.com (noting that preparatory courses or tuition-charging programmes can add extra proof requirements).',
      },
      {
        headingEn: 'Aligning Consular Document Formatting Before Your Appointment',
        bodyEn:
          'Consular refusals or deferrals frequently stem from format mismatches rather than missing savings — such as an unblocked ordinary personal bank statement where the mission mandates a Sperrkonto confirmation, a partial scholarship that leaves an uncovered monthly gap, or an unverified sponsor form.\n\nDownload the exact PDF checklist published by the German embassy or consulate general serving your consular district before transferring funds.',
      },
      {
        headingEn: 'Three Authoritative Portals to Cross-Check Before Filing',
        bodyEn:
          'Cross-reference federal policy on auswaertiges-amt.de/en/visa-service, plain-language financing breakdowns on make-it-in-germany.com, and student orientation on study-in-germany.com — then treat your local German diplomatic mission’s checklist as operationally binding. Rules change; verify on official German government sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why doesn’t this page quote a fixed euro amount for the German student visa?',
        answerEn:
          'German authorities periodically adjust the annual and monthly Finanzierungsnachweis benchmark alongside BAföG revisions; check the current euro sum directly on auswaertiges-amt.de and make-it-in-germany.com.',
      },
      {
        questionEn: 'Which documents can satisfy German student-visa proof of funds?',
        answerEn:
          'Depending on your German diplomatic mission’s checklist, accepted proof commonly includes a Sperrkonto confirmation, an official recognised scholarship letter, or a formal Verpflichtungserklärung from an eligible sponsor (study-in-germany.com).',
      },
      {
        questionEn: 'Is a blocked account (Sperrkonto) mandatory for every German student visa?',
        answerEn:
          'No — while a Sperrkonto is the most widely used method, full recognised scholarships or formal sponsor commitments can substitute where accepted by your German mission. General information only, not immigration advice.',
      },
      {
        questionEn: 'Which authority sets my exact consular document checklist?',
        answerEn:
          'Federal rules come from the German Federal Foreign Office (auswaertiges-amt.de), while the German embassy or consulate responsible for your residence jurisdiction issues the binding appointment checklist.',
      },
    ],
  },

  'spain-student-visa-guide-from-india': {
    descriptionEn:
      'Spanish long-stay national student visa (Visado de Estudios) guide: consular jurisdiction filing, university enrolment + IPREM funds + zero-copay medical cover, post-arrival TIE card, and work rules. Not immigration advice.',
    sections: [
      {
        headingEn: 'Long-Stay Visado de Estudios Scope (> 90 Days in Spain)',
        bodyEn:
          'Non-EU/EEA nationals enrolling in full-time degree, exchange, or accredited academic study in Spain lasting beyond 90 days apply before departure for a Spanish national study visa (exteriores.gob.es/en/Paginas/index.aspx) — distinct from Sweden’s online Migrationsverket permit or France’s Études en France CEF workflow.\n\nFor stays exceeding 180 days, consular checklists add criminal-record and medical-certificate legalisation steps. This guide is general factual orientation, not immigration advice — verify live Spanish consular rules officially.',
      },
      {
        headingEn: 'Territorial Consular Jurisdiction & In-Person Submission',
        bodyEn:
          'Spain partitions visa intake strictly by consular territorial jurisdiction (across Spanish Embassies/Consulates General and their designated BLS/visa-application centres).\n\nApplicants book an appointment in the consular district matching their residence proof and follow that exact Spanish Consulate’s published document sheet on exteriores.gob.es rather than generic Schengen templates.',
        bullets: [
          'Determine the exact Spanish Consulate General covering your state/region of residence (exteriores.gob.es)',
          'Schedule an in-person visa submission slot well ahead of autumn Spanish university start dates',
          'Prepare apostilled/translated civil documents where stays exceed 180 days per consular rules',
        ],
      },
      {
        headingEn: 'Authorised Enrolment, IPREM Financial Means & Full Health Insurance',
        bodyEn:
          'Core Spanish Visado de Estudios files combine an acceptance/enrolment letter from an authorised Spanish university or higher-education centre (universidades.gob.es), proof of paid or covered tuition, financial-means evidence benchmarked by Spanish regulations (linked to Spain’s official IPREM indicator), accommodation details, and comprehensive public/private health insurance authorised to operate in Spain (typically requiring zero co-payments or deductibles).\n\nConfirm exact bank-statement formatting, apostille/sworn-translation (traductor jurado) rules, and medical/PCC certificates on your Spanish Consulate’s webpage.',
      },
      {
        headingEn: 'Post-Arrival Fingerprinting (Toma de Huellas) & the TIE Card',
        bodyEn:
          'When your Spanish study stay exceeds six months, the consular visa stamped in your passport is an initial entry authorisation: after arriving in Spain and registering your address (empadronamiento where required), you book a police/extranjería appointment within the statutory post-entry window to apply for your physical Foreigner Identity Card (**Tarjeta de Identidad de Extranjero, TIE**).\n\nTrack your Foreigner Identity Number (NIE) and TIE renewal windows carefully throughout multi-year degrees.',
      },
      {
        headingEn: 'Authorised Part-Time Work Compatibility & Annual TIE Renewal',
        bodyEn:
          'Under reformed Spanish immigration regulations for higher-education degree students, Spanish study authorisations incorporate specific part-time work provisions compatible with your academic timetable alongside annual TIE renewal tied to passing academic credits, ongoing financial means, and health cover.\n\nBecause exact weekly hour caps and automatic vs requested work authorisation depend on your study category under current Spanish law, verify live provisions on exteriores.gob.es and universidades.gob.es — not immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I submit my Spanish student visa at any Spanish consulate?',
        answerEn:
          'No — you must apply through the specific Spanish Consulate General (or its authorised submission centre) holding jurisdiction over your legal residence area (exteriores.gob.es).',
      },
      {
        questionEn: 'What distinguishes Spanish student-visa health-insurance rules?',
        answerEn:
          'Alongside official Spanish university admission (universidades.gob.es) and IPREM-benchmarked funds, Spanish consulates typically require full medical insurance from an insurer authorised in Spain without co-payments or waiting periods; verify your consulate’s exact wording.',
      },
      {
        questionEn: 'What is the TIE card after arriving in Spain?',
        answerEn:
          'Students whose authorised Spanish stay exceeds six months apply within Spain’s statutory post-arrival window for a physical Tarjeta de Identidad de Extranjero (TIE) residence card.',
      },
      {
        questionEn: 'Are degree students on a Spanish student visa allowed to work part-time?',
        answerEn:
          'Spanish regulations allow eligible higher-education students to work part-time within statutory weekly limits provided work remains compatible with full-time studies; verify current rules on exteriores.gob.es. General information, not immigration advice.',
      },
    ],
  },

  'mbbs-in-georgia-for-indian-students': {
    descriptionEn:
      'Studying 6-year English-medium MD/MBBS in Georgia as an Indian student: Bologna EHEA vs non-EU/EEA recognition distinction, NCEQE/MES oversight, mandatory NTA NEET + NMC FMGL rules, and D3 visa + SDA permit.',
    sections: [
      {
        headingEn: 'EHEA Bologna Participation vs Non-EU / Non-EEA Licensing Status',
        bodyEn:
          'Tbilisi and regional Georgian medical faculties draw large Indian cohorts into six-year English-medium MD (MBBS-equivalent) programmes, making one structural distinction vital upfront: Georgia participates in the European Higher Education Area (ECTS/Bologna framework) — unlike EU member states such as Hungary, however, Georgia is **not** a member of the European Union (EU) or European Economic Area (EEA).\n\nConsequently, a Georgian medical diploma does not confer EU Directive automatic professional recognition across EU member states. For Indian citizens returning home, practice rights hinge entirely on India’s National Medical Commission (nmc.org.in) rulebook; verify live tuition and seat data directly on official portals.',
      },
      {
        headingEn: 'Georgian Ministry Oversight, Six-Year MD Structure & Direct Admissions',
        bodyEn:
          'Authorised Georgian medical universities operate under national education oversight (alongside Georgia’s National Assessment and Examinations Center, naec.ge, for domestic unified exams), admitting international applicants into 360-ECTS / six-year English-medium Physician (MD) programmes without a centralised European entrance test — evaluating 10+2 Physics/Chemistry/Biology marks, English interviews/tests, and ministerial enrollment recognition instead.\n\nConfirm directly with the university that the entire six-year curriculum and hospital clerkship run in English at one authorised Georgian institution.',
        bullets: [
          'Verify institutional authorisation under Georgia’s national higher-education quality/ministry registers (cf. naec.ge)',
          'Admission via 10+2 PCB academic scrutiny and university English interview rather than a pan-EU test',
          'Six-year (360-ECTS) English-medium MD structure — verify full clinical clerkship medium directly',
        ],
      },
      {
        headingEn: 'Mandatory Indian Statutory Gates: NEET-UG, NMC FMGL Norms & FMGE / NExT',
        bodyEn:
          'Under binding National Medical Commission notices (nmc.org.in/page/information-desk-for-students-to-study-abroad), every Indian citizen or OCI must qualify NTA NEET-UG **before** matriculating in Georgia (NMC treats a valid NEET result as the three-year Eligibility Certificate).\n\nTo register with an Indian State Medical Council after graduating, your Georgian programme must satisfy NMC’s Foreign Medical Graduate Licentiate conditions — minimum course duration, English medium, compulsory clinical clerkship/internship at the same institution, and eligibility to practise/register in Georgia itself — followed by passing India’s NBEMS screening exam (FMGE, transitioning to NExT) and completing a supervised Indian internship.',
        bullets: [
          'Pre-admission gate: valid NTA NEET-UG qualifying score (valid 3 years per NMC)',
          'Course compliance: check NMC FMGL rules on duration, same-institution clinical training, and Georgian practice rights (nmc.org.in)',
          'Post-return gate: clear NBEMS FMGE / NExT + compulsory Indian internship + State Medical Council registration',
        ],
      },
      {
        headingEn: 'Georgian D-Category Study Visa (geoconsul.gov.ge) & SDA Study Residence Permit',
        bodyEn:
          'Foreign medical students enter Georgia on an immigration Study Visa (D3 category; geoconsul.gov.ge/en/HtmlPage/html/View?id=956) backed by ministerial enrolment orders, accommodation, health insurance, and financial proof, then apply onshore through Georgia’s Public Service Development Agency (sda.gov.ge/en/products/migration-residence-permits/) for a Study Residence Permit card.\n\nThis section states neutral administrative facts, not immigration advice — verify live consular and SDA timelines on geoconsul.gov.ge and sda.gov.ge before booking travel.',
        bullets: [
          'Pre-departure Georgian D-category immigration study visa via geoconsul.gov.ge',
          'Onshore Study Residence Permit card issued via Public Service Development Agency (sda.gov.ge)',
          'General factual orientation only, not immigration advice — re-verify ahead of travel',
        ],
      },
      {
        headingEn: 'Rejecting "100% FMGE Pass" Marketing & Checking Official Registers',
        bodyEn:
          'GlobalStudyBoard publishes zero rankings of Georgian medical schools and endorses no consultancy: any recruiter promising a "guaranteed seat without NEET", "automatic EU licence", or "100% FMGE/NExT pass" is contradicting statutory law.\n\nVerify Georgian institutional authorization, local Georgian junior-doctor/licensing eligibility under NMC’s FMGL clause, and official fee contracts directly with the university and nmc.org.in.',
        bullets: [
          'Zero institutional rankings or outcome guarantees on GlobalStudyBoard',
          'Walk away from "guaranteed FMGE pass" or "no-NEET admission" claims',
          'Cross-check Georgian licensing compliance against nmc.org.in before paying tuition',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does studying MBBS/MD in Georgia give an European Union (EU) medical degree?',
        answerEn:
          'No — while Georgia participates in the Bologna European Higher Education Area, it is outside the EU and EEA, so Georgian degrees do not carry automatic EU member-state recognition.',
      },
      {
        questionEn: 'Is qualifying NEET-UG compulsory before joining a Georgian medical university?',
        answerEn:
          'Yes — NMC mandates a valid qualifying NEET-UG result (valid for three years as your Eligibility Certificate) for any Indian citizen or OCI entering medicine abroad (nmc.org.in).',
      },
      {
        questionEn: 'Do Georgian medical universities require IMAT or UCAT?',
        answerEn:
          'Generally no — Georgian universities evaluate 10+2 PCB transcripts, English proficiency/interviews, and ministerial enrolment verification directly; confirm exact requirements on the university’s official admissions page.',
      },
      {
        questionEn: 'What steps must a Georgian MD graduate complete to practise in India?',
        answerEn:
          'Meet all NMC FMGL course/Georgian-licensing conditions (nmc.org.in), clear India’s NBEMS screening test (FMGE / NExT), complete the mandated Indian internship, and register with a State Medical Council.',
      },
      {
        questionEn: 'Where do I check official Georgian student-visa and residence-permit rules?',
        answerEn:
          'Use Georgia’s Ministry of Foreign Affairs consular portal (geoconsul.gov.ge) for D-category study visas and the Public Service Development Agency (sda.gov.ge) for onshore study residence permits.',
      },
    ],
  },

  'computer-science-and-it-courses-in-europe': {
    descriptionEn:
      'Studying Bologna-structured Computer Science, AI, Cybersecurity & Software Engineering across Europe (education.ec.europa.eu, ehea.info): 180/240-ECTS BSc & 120-ECTS MSc tracks, math/ECTS prerequisites, and shortlisting.',
    sections: [
      {
        headingEn: 'Why Computing & AI Lead English-Medium Enrolment Across Europe',
        bodyEn:
          'Across the European Higher Education Area (ehea.info) and European Union universities (education.ec.europa.eu/study-in-europe), Computer Science, Data Science, Artificial Intelligence, and Cybersecurity offer one of the deepest selections of English-taught public and technical-university degrees — distinct from general MBA/management schools that weigh post-graduation work experience and GMAT scores.\n\nThis guide explains European ECTS credit structures, quantitative prerequisites, and shortlisting checks without quoting unverified salaries or promising employment.',
      },
      {
        headingEn: 'Bologna Three-Cycle ECTS Architecture (BSc, MSc & Doctoral Research)',
        bodyEn:
          'Under Europe’s three-cycle Bologna framework (ehea.info), first-cycle Bachelor of Science degrees typically span 180 ECTS (three years) or 240 ECTS (four years) across discrete mathematics, linear algebra, algorithms, computer architecture, operating systems, and software engineering, feeding into second-cycle 60-, 90-, or 120-ECTS Master of Science specialisations and third-cycle salaried/funded PhDs:',
        bullets: [
          'Machine Learning, Deep Learning & Data Science',
          'Artificial Intelligence, Robotics & Computer Vision',
          'Cybersecurity, Cryptography & Formal Verification',
          'Distributed Cloud Systems & Software Engineering',
          'Human-Computer Interaction, Embedded Systems & Scientific Computing',
        ],
      },
      {
        headingEn: 'English-Taught Master’s Density vs Growing English Bachelor’s Tracks',
        bodyEn:
          'At second-cycle (MSc) level, public technical and comprehensive universities across Germany, the Nordics, the Netherlands, Italy, Belgium, Austria, Estonia, Poland, and Czechia teach computing overwhelmingly in English, whereas first-cycle (BSc) computing remains split between local-language public faculties and dedicated English-taught BSc tracks.\n\nConfirm instruction language and required IELTS Academic, TOEFL iBT, or Cambridge C1 scores directly on the university’s programme page.',
      },
      {
        headingEn: 'Strict Subject-ECTS Audits vs Holistic Admissions Across Portals',
        bodyEn:
          'A hallmark of continental European MSc Computer Science admissions is **quantitative subject-ECTS auditing**: admissions committees verify how many undergraduate credits you completed specifically in theoretical computer science (automata/complexity), algorithms, calculus/linear algebra/probability, and systems programming — alongside transcripts, motivation letters, and GRE scores only at select quantitative faculties.\n\nRouting varies by country (national portals like Studielink, Universityadmissions.se, Studyinfo.fi, or uni-assist vs direct university portals).',
        bullets: [
          'Consecutive MSc check: explicit credit counts in algorithms, theoretical CS, linear algebra, and calculus/probability',
          'English proficiency proof (IELTS / TOEFL / C1) per university statute',
          'GRE General Test required only by specific selective technical universities — check per course',
          'Verify national-portal vs direct university deadlines early via education.ec.europa.eu/study-in-europe',
        ],
      },
      {
        headingEn: 'Comparing Thesis Research Labs, Statutory Tuition & Attributed Rankings',
        bodyEn:
          'Look past generic degree titles to inspect semester-by-semester ECTS module tables, 30-ECTS master’s thesis research groups, EU/EEA vs non-EU tuition structures, and local computing ecosystems.\n\nWhere global computer-science rankings are consulted, attribute them explicitly to QS or Times Higher Education (THE) as one input alongside ECTS curriculum fit.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are Master’s degrees in Computer Science widely taught in English across Europe?',
        answerEn:
          'Yes — 120-ECTS MSc programmes in CS, AI, Data Science, and Cybersecurity are extensively taught in English across EHEA public and technical universities (education.ec.europa.eu/study-in-europe), while English BSc availability varies by country.',
      },
      {
        questionEn: 'Why do European CS Master’s applications ask for a module-by-module credit breakdown?',
        answerEn:
          'Many European faculties run consecutive Bologna admissions (ehea.info), checking that your bachelor’s transcript meets minimum ECTS thresholds in mathematics, theoretical CS, algorithms, and programming.',
      },
      {
        questionEn: 'Is the GRE compulsory for European Computer Science Master’s programmes?',
        answerEn:
          'Only at specific technical universities that explicitly list GRE Quantitative minimums; the majority of European public CS faculties assess ECTS coursework, GPA, and English scores instead.',
      },
      {
        questionEn: 'Does a European Computer Science degree guarantee a software job or work visa?',
        answerEn:
          'No — employment and post-study residence permits depend on national labour markets, local-language skills where relevant, and each country’s immigration rules.',
      },
    ],
  },

  'italian-government-scholarships-and-university-funding-guide': {
    descriptionEn:
      'Three-tier funding for international students in Italy: national MAECI & Invest Your Talent in Italy (studyinitaly.esteri.it), regional DSU right-to-study grants (ISEE Parificato), university merit/fee bands, and Universitaly.',
    sections: [
      {
        headingEn: 'Italy’s Three-Tier Funding Architecture: National, Regional DSU & University',
        bodyEn:
          'Unlike Spain’s Ministry/AECID scholarship structure, student funding in Italy splits cleanly across three independent administrative layers — allowing international applicants to check national foreign-ministry calls, regional means-tested right-to-study agencies, and university-specific tuition waivers simultaneously:',
        bullets: [
          'National Foreign-Ministry Layer: MAECI Grants for Foreign Citizens & Invest Your Talent in Italy (studyinitaly.esteri.it)',
          'Regional Right-to-Study Layer: DSU (Diritto allo Studio Universitario) regional agencies (such as EDISU Piemonte, ER.GO Emilia-Romagna, DiSCo Lazio, DSU Toscana)',
          'Institutional Layer: university merit fellowships plus ISEE/country-tiered public tuition reductions',
        ],
      },
      {
        headingEn: 'MAECI Annual Bando & "Invest Your Talent in Italy" (IYT)',
        bodyEn:
          'Italy’s Ministry of Foreign Affairs and International Cooperation (MAECI; esteri.it and studyinitaly.esteri.it) publishes an annual Bando offering monthly stipends and public-tuition exemptions to citizens of listed eligible countries entering Laurea Magistrale (2-year Master’s), AFAM arts/music, PhD, research, or Italian language/culture courses.\n\nAlongside the general MAECI call runs **Invest Your Talent in Italy (IYT)** — pairing English-taught Master’s degrees in engineering/high-tech, economics/management, and design/architecture at partner Italian universities with Italian language study and a mandatory corporate internship. Eligible-country lists and age ceilings update every edition on studyinitaly.esteri.it.',
      },
      {
        headingEn: 'Regional DSU (Diritto allo Studio) Means-Tested Grants & ISEE Parificato',
        bodyEn:
          'Administered autonomously by Italy’s 20 regions rather than Rome’s central ministries, regional DSU calls provide need-and-merit packages — full public tuition exemption, campus canteen access, residence accommodation (or housing supplement), and an annual cash grant — to qualifying Italian and international students.\n\nNon-resident international families document household income and real-estate/movable assets via consular-legalised/apostilled certificates converted by an Italian CAF into an **ISEE Parificato** (or country flat-rate bracket where applicable); winning "eligible" status and retaining Year-2 instalments require hitting strict annual CFU (ECTS) credit milestones.',
      },
      {
        headingEn: 'University Merit Fellowships & Income-Scaled Public Tuition Bands',
        bodyEn:
          'Separately from DSU, Italian state universities scale annual tasse universitarie by assessed household economic bracket or country category — often reducing public tuition substantially even without winning a competitive fellowship — and award department or international-excellence scholarships with winter/spring deadlines tied to Round-1 admissions.\n\nInspect both the international scholarships tab and the student-contribution (contribuzione studentesca) regulation PDF on each target Italian university’s website.',
      },
      {
        headingEn: 'Coordinating Scholarship Deadlines with Universitaly Pre-Enrolment',
        bodyEn:
          'Keep Italy’s three parallel tracks synchronised on your calendar: university admission + university merit calls (often winter/early spring), MAECI / IYT calls on studyinitaly.esteri.it, summer regional DSU Bando filings (assembling legalised family-income documents months ahead), and mandatory non-EU visa pre-enrolment on **universitaly.it**.\n\nThis overview provides general educational information, not financial or immigration advice — verify live calls on studyinitaly.esteri.it, esteri.it, universitaly.it, and your Italian consulate.',
        bullets: [
          'Verify country eligibility, age caps, and opening dates on studyinitaly.esteri.it (MAECI & IYT)',
          'Identify the exact regional DSU agency serving your university’s province and prepare legalised family-income papers early',
          'Check university-level excellence awards and income-tiered public tuition regulations',
          'Complete non-EU visa pre-enrolment on universitaly.it in line with Italian consular deadlines',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-EU international Master’s students apply for Italian MAECI scholarships?',
        answerEn:
          'Yes, if their citizenship appears on that year’s eligible-country list and they meet the age and academic rules in the annual MAECI / Invest Your Talent in Italy call on studyinitaly.esteri.it.',
      },
      {
        questionEn: 'How do MAECI scholarships and regional DSU grants differ in Italy?',
        answerEn:
          'MAECI awards are national foreign-ministry merit fellowships (studyinitaly.esteri.it), whereas DSU grants are regional means-tested right-to-study awards assessed via ISEE Parificato through your university region’s DSU agency (and the two generally cannot be stacked simultaneously).',
      },
      {
        questionEn: 'How do Italian public universities calculate reduced tuition fees without a scholarship?',
        answerEn:
          'Most Italian public universities scale annual student contributions using ISEE Parificato family income/asset brackets or country economic bands; verify the contribuzione studentesca notice on your university’s site.',
      },
      {
        questionEn: 'Why aren’t euro stipend amounts hard-coded in this Italy funding guide?',
        answerEn:
          'MAECI monthly stipends, regional DSU thresholds, and university waivers are reset in each annual Bando — read live figures directly on studyinitaly.esteri.it and your regional DSU portal.',
      },
      {
        questionEn: 'Does Universitaly pre-enrolment automatically enter me into scholarships?',
        answerEn:
          'No — universitaly.it handles non-EU university pre-enrolment for Italian D-visa issuance, whereas MAECI, regional DSU, and university scholarship applications must be submitted on their own portals. General information, not immigration advice.',
      },
    ],
  },

  'dutch-scholarships-beyond-holland-scholarship-guide': {
    descriptionEn:
      'Scholarships for studying in the Netherlands via Nuffic Study in NL (studyinnl.org): NL Scholarship (formerly Holland Scholarship), university excellence funds, country-specific Orange Tulip, and bilateral StuNed (noting OKP closure).',
    sections: [
      {
        headingEn: 'Why Dutch Funding Layers Multiple Schemes on Study in NL',
        bodyEn:
          'Because non-EEA students at Dutch research universities (WO) and universities of applied sciences (HBO) pay institutional tuition rather than EU statutory fees — and unlike Austria’s centralised OeAD grants database — Dutch financial aid is anchored around Nuffic’s Study in NL portal (studyinnl.org/finances/scholarships, nuffic.nl/en).\n\nThe headline **NL Scholarship** (formerly titled the Holland Scholarship) is a partial Year-1 contribution co-funded by the Dutch Ministry of Education, Culture and Science and participating institutions, making it essential to check institutional excellence waivers and bilateral funds alongside it:',
        bullets: [
          'NL Scholarship (formerly Holland Scholarship) — partial first-year award for non-EEA Bachelor’s/Master’s entrants',
          'WO / HBO University Excellence & Faculty Tuition Scholarships — institution-specific partial or full waivers',
          'Orange Tulip Scholarship (OTS) — country-specific bundles where active via Nuffic Neso offices',
          'StuNed & bilateral partner-country schemes (noting the broader Orange Knowledge Programme ended in 2024)',
        ],
      },
      {
        headingEn: 'Comparing the NL Scholarship Against University Excellence Waivers',
        bodyEn:
          'You never apply to a central ministry inbox for the NL Scholarship: each participating Dutch WO or HBO institution publishes its own participating faculties, non-EEA eligibility rules, and winter/spring deadline (frequently 1 February or 1 May ahead of September Studielink intake).\n\nFor deeper multi-year or full-tuition support, inspect individual Dutch research universities’ excellence/talent scholarships (such as Amsterdam, Utrecht, Leiden, Delft, Eindhoven, Groningen, or Maastricht faculty funds), which set early December–February deadlines well ahead of regular admission closes.',
      },
      {
        headingEn: 'Country-Bundled Orange Tulip Scheme (OTS) Rounds',
        bodyEn:
          'Where Nuffic Neso offices operate in designated countries, the Orange Tulip Scheme aggregates tuition discounts and waivers donated by participating Dutch universities and corporate sponsors exclusively for citizens/residents of that territory.\n\nBecause participating Dutch faculties and eligible countries change across cycles, check studyinnl.org/finances/scholarships first to verify whether an active OTS round exists for your nationality.',
      },
      {
        headingEn: 'Bilateral StuNed & Post-OKP Development-Cooperation Status',
        bodyEn:
          'Mid-career development grants from the Netherlands are strictly bilateral rather than globally open: **StuNed** (Studeren in Nederland), for example, is tied specifically to Netherlands–Indonesia bilateral cooperation, while the larger multi-country **Orange Knowledge Programme (OKP)** concluded in 2024 and no longer opens new scholarship calls.\n\nIgnore outdated third-party blogs still advertising open OKP deadlines — verify live bilateral eligibility directly on nuffic.nl/en and studyinnl.org.',
      },
      {
        headingEn: 'Filtering Nuffic’s Grantfinder & Aligning Studielink Deadlines',
        bodyEn:
          'Start on Nuffic’s official scholarship finder (studyinnl.org/finances/scholarships), filter by your citizenship and WO/HBO degree level, and note that most Dutch university scholarships require submitting your Studielink + institutional admission file **before** the scholarship deadline:',
        bullets: [
          'Filter Nuffic’s official scholarships directory on studyinnl.org/finances/scholarships by nationality and field',
          'Verify whether an active Orange Tulip or bilateral StuNed call exists for your citizenship',
          'Check participating-faculty lists and 1 Feb / 1 May deadlines for the NL Scholarship on each university’s site',
          'Submit Studielink + university excellence-scholarship files early (often Dec–Feb for September entry)',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Did the Holland Scholarship become the NL Scholarship?',
        answerEn:
          'Yes — Nuffic’s official Study in NL portal (studyinnl.org/finances/scholarships) lists the national co-funded non-EEA entrance scheme as the "NL scholarship (Holland Scholarship)"; verify current participating institutions and Year-1 grant terms per university.',
      },
      {
        questionEn: 'Can applicants from any country apply to the Orange Tulip Scheme?',
        answerEn:
          'No — Orange Tulip rounds operate only in designated Nuffic Neso countries and vary by participating Dutch university each year; confirm active countries on studyinnl.org.',
      },
      {
        questionEn: 'Are Orange Knowledge Programme (OKP) or StuNed open worldwide?',
        answerEn:
          'No — OKP ended in 2024 with no new application rounds, while StuNed is a bilateral partner-country programme; verify live Nuffic programmes on nuffic.nl/en.',
      },
      {
        questionEn: 'Which official Dutch website lists verified university and national scholarships?',
        answerEn:
          'Nuffic’s official Study in NL portal (studyinnl.org/finances/scholarships) and individual Dutch .nl university scholarship pages are the authoritative sources.',
      },
      {
        questionEn: 'Does the NL Scholarship cover full Dutch institutional tuition and living costs?',
        answerEn:
          'No — the NL Scholarship is a partial first-year contribution; students seeking larger waivers must compare each Dutch university’s own excellence/talent funds and confirm exact euro figures officially.',
      },
    ],
  },

  'how-to-study-in-the-nordic-countries': {
    descriptionEn:
      'Studying in Denmark, Finland & Norway compared: separate national portals (studyindenmark.dk, studyinfinland.fi / Studyinfo, studyinnorway.no), EU/EEA vs non-EU tuition rules, and SIRI / Migri / UDI residence permits.',
    sections: [
      {
        headingEn: 'Three Distinct National Systems Across Denmark, Finland & Norway',
        bodyEn:
          'Although international applicants frequently group Denmark, Finland, and Norway together (distinct from Alpine cantonal/federal Switzerland), the three Nordic neighbours run separate higher-education laws, application portals, currencies (DKK, EUR, NOK), and immigration agencies.\n\nApproach Denmark, Finland, and Norway as three independent applications verified on their respective government portals.',
      },
      {
        headingEn: 'National Portals: Study in Denmark, Finnish Studyinfo & Norwegian Søknadsweb',
        bodyEn:
          'Start on each government’s official international study gateway — noting that winter deadlines (often December–January for Finland and Norway, January–March for Denmark) close much earlier for non-EU/EEA applicants than for local applicants:',
        bullets: [
          'Denmark — search English-taught degrees and Optagelse/university portals via studyindenmark.dk',
          'Finland — browse research universities & UAS degrees on studyinfinland.fi (applications lodge on national Studyinfo.fi)',
          'Norway — check public universities/university colleges and local Søknadsweb dates via studyinnorway.no',
          'Confirm course-specific ECTS subject prerequisites and IELTS/TOEFL document upload rules per institution',
        ],
      },
      {
        headingEn: 'EU/EEA Fee Exemption vs Non-EU/EEA Tuition Across All Three Countries',
        bodyEn:
          'Citizenship determines tuition across Denmark, Finland, and Norway: EU/EEA and Swiss citizens generally pay zero tuition at public universities across all three countries, whereas non-EU/EEA degree-seeking students are charged annual institutional tuition in Denmark, Finland, **and** (following Norway’s statutory fee reform) at Norwegian public universities unless exempt under narrow exchange/resident categories.\n\nCompare current tuition schedules and institutional fee-waiver scholarships (especially at Finnish and Danish universities) directly on official university pages.',
      },
      {
        headingEn: 'Post-Offer Study Residence Permits: SIRI (DK), Migri (FI) & UDI (NO)',
        bodyEn:
          'Non-EU/EEA admits apply for a national student residence permit through the destination country’s own immigration directorate — documenting paid first-semester/year tuition (where required) plus full-year living-expense funds in an approved account:',
        bullets: [
          'Denmark — Danish Agency for International Recruitment and Integration, SIRI (nyidanmark.dk)',
          'Finland — Finnish Immigration Service, Migri (migri.fi)',
          'Norway — Norwegian Directorate of Immigration, UDI (udi.no)',
        ],
      },
      {
        headingEn: 'Nordic Living Budgets, English Master’s Depth & Part-Time Work Limits',
        bodyEn:
          'All three countries deliver extensive 120-ECTS English-taught Master’s degrees (and growing English Bachelor’s options, particularly at Finnish UAS and Danish institutions), paired with high urban living costs in Copenhagen, Helsinki, and Oslo — though student housing foundations and subsidised canteens help.\n\nPermitted weekly student work hours are set separately by SIRI, Migri, and UDI. General information only, not immigration advice — verify live maintenance sums and work rules on official government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do non-EU/EEA international students still get tuition-free degrees in Norway, Finland, or Denmark?',
        answerEn:
          'Public-university tuition remains free for EU/EEA and Swiss citizens, whereas non-EU/EEA degree entrants generally pay tuition across Denmark, Finland, and Norway unless exempt or awarded a scholarship; confirm exact fees on official university sites.',
      },
      {
        questionEn: 'Which immigration agency handles student residence permits in each Nordic country?',
        answerEn:
          'SIRI (nyidanmark.dk) in Denmark, Migri (migri.fi) in Finland, and UDI (udi.no) in Norway. General information only, not immigration advice — verify live financial-proof amounts on those official sites.',
      },
      {
        questionEn: 'Are Bachelor’s as well as Master’s programmes taught in English in the Nordics?',
        answerEn:
          'English-taught 120-ECTS Master’s degrees are widespread in all three countries, while English-taught Bachelor’s options are most numerous in Finland (Studyinfo.fi) and selected Danish/Norwegian faculties; check studyindenmark.dk, studyinfinland.fi, and studyinnorway.no.',
      },
      {
        questionEn: 'When do Nordic autumn-intake applications close for non-EU students?',
        answerEn:
          'Non-EU/EEA autumn deadlines commonly fall between December and March depending on the country and university — check studyindenmark.dk, studyinfinland.fi, and studyinnorway.no nine months ahead.',
      },
    ],
  },

  'universityadmissions-se-sweden-application-portal-explained': {
    descriptionEn:
      'Mechanics of Sweden’s national portal (universityadmissions.se): single account across Swedish universities, cascade priority-ranking deletion rule, application-fee vs EU exemption, and First vs Second Admission Rounds.',
    sections: [
      {
        headingEn: 'Centralised Clearinghouse Across Swedish Universities (universityadmissions.se)',
        bodyEn:
          'Unlike broader country-overview guides covering Swedish student life and visas, this guide focuses strictly on the operational mechanics of **University Admissions in Sweden** (universityadmissions.se) — the single national portal run by the Swedish Council for Higher Education (UHR) through which nearly all English-taught Bachelor’s and Master’s programmes across Sweden’s universities are applied to in one combined submission.',
        bullets: [
          'Single national UHR portal covering participating Swedish universities and university colleges',
          'Mix programmes from multiple Swedish cities (e.g. Lund, KTH, Uppsala, Gothenburg, Chalmers) in one ranked form',
          'Check individual course pages only for rare joint/Erasmus Mundus programmes using external consortium forms',
        ],
      },
      {
        headingEn: 'Opening Your Account, Country-Specific Document Rules & Prerequisite Checks',
        bodyEn:
          'International candidates without a Swedish personnummer register on universityadmissions.se with an email login, search the autumn or spring catalogue, and check **both** UHR’s country-specific document upload rules (for example sealed registrar transmission vs portal PDF scans for transcripts from specific countries) and each university’s course-specific prerequisites (such as specific ECTS maths/CS credits, motivation letters, or portfolios).',
        bullets: [
          'Create one email-based account on universityadmissions.se for status messages and Selection Notification PDFs',
          'Read UHR’s Country-Specific Information page so transcripts arrive via the exact required channel',
          'Verify both general English equivalence (e.g. English 6) and university-specific supplemental sheets',
        ],
      },
      {
        headingEn: 'How Sweden’s Cascade Priority-Ranking Rule Automatically Deletes Lower Choices',
        bodyEn:
          'Inside each admission round, universityadmissions.se caps how many Master’s or Bachelor’s programmes you may list and processes them in **strict priority order** (1st choice downward): the moment you are admitted to a higher-ranked choice (up to the round’s credit ceiling), every lower-ranked choice on your list is **automatically deleted** rather than held as backup offers.\n\nConsequently, rank programmes strictly in genuine preference order — placing your dream programme #1 — and confirm current choice/credit caps directly on universityadmissions.se.',
        bullets: [
          'Choices are evaluated top-down in strict numerical preference order',
          'Winning admission to Choice #1 automatically deletes Choices #2 and below',
          'Confirm current Master’s vs Bachelor’s maximum choice counts and 45-credit rules on universityadmissions.se',
        ],
      },
      {
        headingEn: 'Separate Application Deadline vs Supporting-Document & Fee Cutoff',
        bodyEn:
          'Every Swedish round enforces **two sequential timestamps**: first, the course-selection submission deadline; second (roughly two weeks later), the hard receipt deadline for uploading transcripts/English scores **and** clearing the non-EU/EEA/Swiss application fee (or uploading EU/EEA/Swiss citizenship/residence-exemption proof).\n\nUnpaid non-exempt files or late documents move to late-application status and miss competitive scholarship/first-round selection.',
        bullets: [
          'Deadline 1: lock ranked programme selections on universityadmissions.se',
          'Deadline 2 (~2 weeks later): upload all transcripts/English proof AND pay the non-EU/EEA application fee',
          'EU/EEA/Swiss citizens upload passport/ID proof by the fee deadline to activate fee exemption',
        ],
      },
      {
        headingEn: 'Why Non-EU Applicants Must Target the First Admission Round (Oct–Jan)',
        bodyEn:
          'Sweden runs **two admission rounds** per semester: for Autumn entry, the **First Admission Round** (mid-October to mid-January, with March/April results) is built specifically so non-EU/EEA admits have time to compete for Swedish Institute (si.se/en/) / university tuition waivers, pay Semester-1 tuition, and obtain a residence permit from the Swedish Migration Agency (migrationsverket.se/en.html).\n\nThe later Second Admission Round (March–April, July results) leaves insufficient lead time for non-EU residence permits — confirm the live Key Dates calendar on universityadmissions.se.',
        bullets: [
          'First Admission Round (Oct–Jan for Autumn): essential window for non-EU/EEA visa-requiring & scholarship applicants',
          'Second Admission Round (Mar–Apr for Autumn): intended primarily for EU/EEA/Swiss citizens not needing study permits',
          'Verify exact annual opening, fee/document, and Notification of Selection Results dates on universityadmissions.se',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I submit separate applications to KTH, Lund, Uppsala, and Gothenburg?',
        answerEn:
          'No — nearly all English-taught Bachelor’s and Master’s degrees in Sweden share one ranked application and one document upload on universityadmissions.se.',
      },
      {
        questionEn: 'Can I hold multiple Master’s offers on universityadmissions.se and pick later?',
        answerEn:
          'No — under Sweden’s priority-ranking rule, if you are admitted to a higher-ranked full-time programme, all lower-ranked choices are automatically deleted; verify current choice and credit caps on universityadmissions.se.',
      },
      {
        questionEn: 'Do documents and the application fee share the exact same date as submitting choices?',
        answerEn:
          'No — universityadmissions.se sets a course-application deadline followed roughly two weeks later by a binding supporting-document and application-fee/exemption deadline; check the current Key Dates calendar.',
      },
      {
        questionEn: 'Why shouldn’t non-EU students wait for Sweden’s Second Admission Round?',
        answerEn:
          'Second-round autumn results release in July, which is generally too late for non-EU/EEA students to pay tuition and clear Swedish Migration Agency (migrationsverket.se) residence-permit processing before August/September classes.',
      },
    ],
  },

  // ── Russia & CIS (8 guides) ────────────────────────────────────────────────
  'mbbs-in-russia-for-indian-students': {
    descriptionEn:
      'Studying a 6-year Russian General Medicine (Specialist / MBBS-equivalent) degree as an Indian citizen: mandatory pre-admission NTA NEET-UG, NMC FMGL compliance, Russian visa invitation, and NBEMS FMGE/NExT return licensing.',
    sections: [
      {
        headingEn: 'Bridging Russian 6-Year Specialist Medicine with Indian Medical Registration',
        bodyEn:
          'Russian state and federal medical universities teach undergraduate medicine as a six-year clinical General Medicine Specialist qualification combining foundational biomedical sciences with multi-year hospital rotations. For an Indian citizen or OCI intending to return and practise in India, however, Russian university admission is only half the equation: Indian statutory rules decide whether that degree is registrable back home.\n\nTreat Russian medical study as a strict two-jurisdiction compliance bridge verified on nmc.org.in, neet.nta.nic.in, and natboard.edu.in.',
      },
      {
        headingEn: 'Pre-Departure Gate: Qualifying NTA NEET-UG Before Russian Matriculation',
        bodyEn:
          'Indian law mandates qualifying the National Eligibility cum Entrance Test (NEET-UG, conducted by NTA at neet.nta.nic.in) prior to enrolling in any Russian medical faculty if the student intends to seek medical registration in India.\n\nConfirm the current year’s NEET-UG category percentile cut-off and scorecard validity rule directly on neet.nta.nic.in and nmc.org.in before signing any Russian admission contract.',
        bullets: [
          'Compulsory NTA NEET-UG qualification before taking admission in a Russian medical university',
          'Administered annually by the National Testing Agency (neet.nta.nic.in)',
          'Verify live NEET scorecard validity and category cut-offs on official NTA and NMC portals',
        ],
      },
      {
        headingEn: 'Auditing a Russian Medical Course Against NMC FMGL Conditions',
        bodyEn:
          'India’s National Medical Commission (nmc.org.in) enforces Foreign Medical Graduate regulations governing foreign medical courses — including minimum academic duration, continuous full-program English medium of instruction (avoiding bilingual tracks that switch mid-degree into Russian without meeting NMC’s single-medium norm), clinical clerkship/internship at the same institution in Russia, and Russian practitioner-registration parity.\n\nRead NMC’s active foreign-medical gazette notifications and advisories directly on nmc.org.in before paying tuition.',
      },
      {
        headingEn: 'Russian University Entrance Tests, GUVM Invitation & Student Visa',
        bodyEn:
          'On the Russian side, applicants sit the medical university’s chemistry/biology/English entrance tests, sign an official education contract, wait for the university-sponsored migration invitation, and lodge a Russian student visa application at the relevant Russian consulate/visa centre.\n\nThis section states general administrative facts, not immigration advice — verify current Russian student-visa checklists and travel advisories on official diplomatic and university portals.',
      },
      {
        headingEn: 'Post-Graduation Return: NBEMS FMGE / NExT & Indian Internship',
        bodyEn:
          'Holding a Russian General Medicine diploma never grants automatic Indian medical registration: returning graduates must clear India’s statutory screening examination conducted by the National Board of Examinations in Medical Sciences (NBEMS, natboard.edu.in — FMGE, transitioning toward NExT) and complete the mandated supervised Indian clinical internship before State Medical Council registration.\n\nNo university or agent can guarantee licensure — verify current screening rules on nmc.org.in and natboard.edu.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can an Indian citizen join MBBS/General Medicine in Russia without qualifying NEET-UG?',
        answerEn:
          'Not if you intend to practise or register as a doctor in India — qualifying NTA NEET-UG (neet.nta.nic.in) is mandatory under National Medical Commission (nmc.org.in) rules.',
      },
      {
        questionEn: 'Is a Russian General Medicine degree automatically valid for practice in India?',
        answerEn:
          'No — graduates must meet all NMC foreign-medical course conditions, pass the NBEMS screening exam (FMGE / NExT on natboard.edu.in), and finish the required Indian internship to register with a State Medical Council.',
      },
      {
        questionEn: 'Which three Indian portals are authoritative before choosing a Russian medical university?',
        answerEn:
          'Check nmc.org.in for Foreign Medical Graduate regulations and country advisories, neet.nta.nic.in for NEET-UG eligibility, and natboard.edu.in for NBEMS screening-exam rules.',
      },
    ],
  },

  'language-options-in-cis-universities': {
    descriptionEn:
      'Teaching languages across universities in Kazakhstan, Kyrgyzstan, Uzbekistan & Armenia: Kazakh/Kyrgyz/Uzbek/Armenian state tracks, Russian-medium faculties, and English-medium cohorts (nu.edu.kz, ysmu.am).',
    sections: [
      {
        headingEn: 'Trilingual Higher-Education Landscape Across Four CIS Republics',
        bodyEn:
          'Distinct from guides focused solely on Russian-language preparatory faculties inside the Russian Federation, universities across **Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia** operate three parallel teaching-language streams — the republic’s state language, Russian, and English — varying faculty by faculty within the very same campus.\n\nNever infer instruction language from the country name alone; inspect the exact degree track on the university’s official website.',
      },
      {
        headingEn: 'State-Language (Kazakh, Kyrgyz, Uzbek, Armenian) & Russian-Medium Tracks',
        bodyEn:
          'Public comprehensive and technical universities across Central Asia and the South Caucasus deliver domestic cohorts in Kazakh, Kyrgyz, Uzbek, or Armenian alongside extensive Russian-medium departments (cf. regional preparatory norms on studyinrussia.ru/en/).\n\nForeign applicants entering a state-language or Russian-medium track either certify proficiency upfront or complete an institutional one-year foundation/language faculty prior to Year 1.',
        bullets: [
          'State-language cohorts (Kazakh, Kyrgyz, Uzbek, or Armenian) — require national-language proficiency',
          'Russian-medium cohorts — widely offered in STEM/medicine across Central Asia & Armenia with preparatory-year bridges',
          'Confirm preparatory-faculty availability and exit exams per institution',
        ],
      },
      {
        headingEn: 'Dedicated All-English Universities & International Cohorts',
        bodyEn:
          'Alongside national/Russian tracks, dedicated research institutions such as Nazarbayev University in Astana (nu.edu.kz) teach exclusively in English, while specialized faculties such as Yerevan State Medical University in Armenia (ysmu.am/en/) and international tracks in Tashkent, Almaty, and Bishkek run separate English-medium cohorts.\n\nEnglish-medium tracks evaluate IELTS Academic, TOEFL iBT, or institutional English entrance exams — and confirm whether upper-year hospital/ward rotations require conversational Russian or the local language.',
      },
      {
        headingEn: 'Why Kazakhstan, Kyrgyzstan, Uzbekistan & Armenia Cannot Be Grouped as Identical',
        bodyEn:
          'Each republic’s Ministry of Science/Higher Education enforces its own accreditation register, nostrification (credential-recognition) rules, and state-language graduation clauses: Astana’s autonomous English-research model (nu.edu.kz) differs fundamentally from Yerevan’s trilingual Armenian/Russian/English medical model (ysmu.am/en/) or Tashkent’s international branch campuses.',
      },
      {
        headingEn: 'Three-Question Verification Before Signing Any CIS Admission Contract',
        bodyEn:
          'Obtain written confirmation on the official university website of (1) the exact language of lectures, exams, and clinical/lab training across **every** year of the degree, (2) accepted IELTS/TOEFL/Russian/state-language certificates or foundation-year rules, and (3) whether local-language modules are required for graduation.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which languages are used for university teaching in Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia?',
        answerEn:
          'Depending on the university and track, programmes run in the republic’s national language (Kazakh, Kyrgyz, Uzbek, or Armenian), in Russian, or in English — verify programme by programme on official university portals.',
      },
      {
        questionEn: 'Are there 100% English-medium universities in the CIS region?',
        answerEn:
          'Yes — for example Nazarbayev University in Kazakhstan (nu.edu.kz) teaches in English, and universities such as Yerevan State Medical University (ysmu.am/en/) operate dedicated English-medium international tracks.',
      },
      {
        questionEn: 'Do CIS countries share one single language or admissions rule?',
        answerEn:
          'No — Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia are independent countries with separate education ministries, accreditation registers, and language-of-instruction policies.',
      },
      {
        questionEn: 'How can I study a Russian- or national-language degree without prior fluency?',
        answerEn:
          'Many public universities across the region run one-year preparatory language faculties before Year-1 degree study; confirm duration, tuition, and progression exams on the target university’s website.',
      },
    ],
  },

  'software-and-data-science-degrees-in-russia-cis': {
    descriptionEn:
      'Studying civilian Software Engineering, Applied Mathematics, AI & Data Science in Russia and the CIS (studyinrussia.ru, en.itmo.ru, nu.edu.kz): applied-maths & software rigour, math/coding entry, and department checks.',
    sections: [
      {
        headingEn: 'Applied Mathematics, Algorithms & AI Depth Across Russia and the CIS',
        bodyEn:
          'Distinct from broad hardware/telecommunications IT surveys, university departments in **Software Engineering, Applied Mathematics & Informatics, and Data Science / AI** across Russia (studyinrussia.ru/en/, en.itmo.ru) and CIS hubs like Kazakhstan (nu.edu.kz) grow out of a deep mathematical-programming tradition — spanning competitive algorithms, compiler/distributed-systems engineering, statistical machine learning, and computer vision.\n\nInspect each faculty’s exact civilian degree track and module list on its primary website.',
      },
      {
        headingEn: 'Bachelor’s, Specialist & Master’s Tracks Across Technical vs Classical Universities',
        bodyEn:
          'Applicants encounter computing across dedicated IT/technical universities (such as ITMO University in Saint Petersburg, en.itmo.ru), autonomous English-medium research campuses (such as Nazarbayev University, nu.edu.kz), and classical Applied Mathematics & Cybernetics faculties.\n\nFirst-level 4-year Bachelor’s degrees lay heavy foundations in real/linear analysis, discrete math, probability, C++/Python/Java algorithms, and software architecture, while 2-year Master’s tracks specialise in ML engineering, NLP, big-data systems, or high-load software.',
        bullets: [
          '4-year Bachelor’s (and select 5-year Specialist) tracks in Software Engineering or Applied Maths & Informatics',
          '2-year Master’s specialisations in Machine Learning, Data Engineering, NLP, and Software Architecture',
          'Doctoral research tracks inside university AI and photonics/computing labs',
          'Offered across specialist IT universities (e.g. en.itmo.ru) and comprehensive research campuses (e.g. nu.edu.kz)',
        ],
      },
      {
        headingEn: 'Entrance Mathematics Exams, Portfolio / Olympiad Tracks & Prerequisites',
        bodyEn:
          'Admission committees expect strong senior-secondary calculus, algebra, combinatorics, and introductory programming: Russian universities assess international fee-paying or government-scholarship applicants through institutional mathematics/informatics exams (or international Olympiad / Open Doors portfolio competitions at Master’s level), whereas English-medium Kazakhstani campuses like Nazarbayev University weigh international test scores and calculus readiness.\n\nConfirm exact subject exams on the target department’s official admissions page.',
      },
      {
        headingEn: 'English-Medium Computing Tracks vs Preparatory-Faculty Russian Routes',
        bodyEn:
          'English-taught computing degrees are concentrated at Master’s level in Russia (for example at en.itmo.ru) and across all levels at English-medium CIS institutions like Nazarbayev University (nu.edu.kz), while a large share of Russian-Federation undergraduate software degrees remain Russian-taught following a one-year podfak preparatory faculty.',
        bullets: [
          'Verify whether all four Bachelor’s years or two Master’s years run 100% in English',
          'Budget an extra preparatory Russian year (podfak) if choosing a Russian-medium BSc track',
          'Check IELTS/TOEFL vs institutional online English interview rules per programme',
        ],
      },
      {
        headingEn: 'Evaluating Faculty Labs, Capstone Codebases & National Accreditation',
        bodyEn:
          'Judge a software or data-science faculty by its published GitHub/project capstones, machine-learning compute labs, ICPC/data-science coaching culture, and state accreditation with the national education ministry (attribution required if consulting QS or THE subject rankings).\n\nConfirm live tuition, scholarship quotas, and degree duration directly on studyinrussia.ru/en/, en.itmo.ru, nu.edu.kz, or your target campus.',
        bullets: [
          'Compare linear-algebra/statistics depth vs software-engineering project studios in the curriculum',
          'Inspect active AI, algorithms, and systems research laboratories',
          'Verify state higher-education accreditation in the host country',
          'Check current tuition and scholarship windows directly on official university portals',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Data Science and AI Master’s degrees available in English in Russia and Kazakhstan?',
        answerEn:
          'Yes — institutions such as ITMO University in Russia (en.itmo.ru) and Nazarbayev University in Kazakhstan (nu.edu.kz) offer full-English computing and data-science tracks alongside Russian/national-language degrees; verify per course.',
      },
      {
        questionEn: 'Why do Russian and CIS software degrees test so much mathematics at entry?',
        answerEn:
          'Many leading faculties house software and data science alongside Applied Mathematics & Informatics, building machine learning and algorithms directly on calculus, linear algebra, discrete math, and probability.',
      },
      {
        questionEn: 'How does a Russian Bachelor’s degree compare with a Specialist qualification?',
        answerEn:
          'Bachelor’s degrees typically run four years followed by a two-year Master’s, whereas Specialist tracks are integrated five-year qualifications in specific technical fields; inspect the exact credential on studyinrussia.ru/en/ and the university site.',
      },
      {
        questionEn: 'Is IELTS or TOEFL always required for English-taught computing Master’s programmes?',
        answerEn:
          'English-medium universities like nu.edu.kz require official IELTS/TOEFL scores, while certain Russian Master’s tracks accept either international certificates or an institutional English exam/interview — verify per department.',
      },
    ],
  },

  'russia-official-invitation-letter-process-explained': {
    descriptionEn:
      'Administrative mechanics of the Russian GUVM МВД official study entry invitation (приглашение): university-to-GUVM filing, consular telex/electronic transmission, Cyrillic transliteration matching, and kdmid.ru visa link. Not immigration advice.',
    sections: [
      {
        headingEn: 'Statutory Role of GUVM МВД & Why Only the University Can File',
        bodyEn:
          'Unlike an ordinary university offer letter — and distinct from applicant-side checklist guides — the **official Russian entry invitation (приглашение на въезд)** is a state migration instrument issued by Russia’s Main Directorate for Migration Affairs of the Ministry of Internal Affairs (**GUVM / ГУВМ МВД**; cf. studyinrussia.ru/en/, education-in-russia.com, kdmid.ru).\n\nIndividual students cannot petition GUVM directly: once your admission contract or Rossotrudnichestvo state-scholarship directive is confirmed, the university’s international visa department submits the GUVM application (or state-quota MFA directive number) on your behalf. General factual information only, not immigration advice.',
      },
      {
        headingEn: 'Electronic / Telex Consular Transmission vs Printed Forms',
        bodyEn:
          'Today GUVM predominantly issues **electronic invitations** bearing a unique digital/barcode number (or MFA telex directive for state-scholarship recipients on education-in-russia.com) routed directly into the Russian Ministry of Foreign Affairs consular system (kdmid.ru) for the exact city/consulate you nominated.\n\nBecause an invitation is locked to one specific Russian diplomatic post (e.g. New Delhi vs Mumbai vs Chennai, or your home-country capital), notify your university before filing which exact Russian Consulate or visa centre will process your passport.',
      },
      {
        headingEn: 'Zero-Tolerance Passport & Cyrillic Transliteration Matching',
        bodyEn:
          'GUVM encodes your biographical data, Russian Cyrillic name transliteration, passport serial number, passport expiry window (check Russia’s minimum post-visa passport validity rule, commonly 18 months from visa start), host university TIN/region, and single-entry study window.\n\nAny discrepancy — a renewed passport number, transposed birth date, or nominating the wrong consular city — forces GUVM re-issuance before the consulate can print a visa:',
        bullets: [
          'Exact Latin name order and Russian Cyrillic transliteration matching your current passport',
          'Passport number, issue date, and extended validity window required by Russian consular rules (kdmid.ru)',
          'Exact Russian Consulate / city where you will lodge your physical passport',
          'Legal name and federal subject (oblast/republic/city) of the inviting Russian university',
          'Stated purpose of entry ("учёба" / study) and single-entry validity window',
        ],
      },
      {
        headingEn: 'Multi-Week GUVM Statutory Processing Clock & Flight Caution',
        bodyEn:
          'Statutory GUVM background/registration review takes **several weeks** from the date the university’s migration officer lodges a complete file (separate from the university’s prior admission/contract review).\n\nNever purchase non-refundable air tickets before both the GUVM invitation has cleared and your physical passport carries the issued Russian student visa sticker.',
      },
      {
        headingEn: 'Handing Off the GUVM Reference to the Russian Consulate (kdmid.ru)',
        bodyEn:
          'Once the university emails your electronic GUVM PDF (or state-quota MFA directive number), inspect every character immediately, complete the online consular visa form under kdmid.ru rules (alongside required medical/HIV certificate rules for study visas), and obtain your initial single-entry Russian student visa — which the university’s visa office later extends into a multi-entry visa after arrival and migration registration.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can an applicant or private agent apply to GUVM МВД directly for a study invitation?',
        answerEn:
          'No — only the accredited Russian admitting university (or the Ministry/Rossotrudnichestvo channel on education-in-russia.com) can lodge an official study invitation request.',
      },
      {
        questionEn: 'Why must I choose my exact Russian Consulate city before the university requests the invitation?',
        answerEn:
          'GUVM and MFA electronic invitations (kdmid.ru) are routed to one nominated Russian diplomatic mission; changing consulates afterwards normally requires the university to request a Consular-post amendment or fresh invitation.',
      },
      {
        questionEn: 'What if I renew my passport while GUVM is processing my invitation?',
        answerEn:
          'Alert the university’s international visa office immediately — an invitation bearing an old passport number will be rejected at the Russian consulate, so renew expiring passports before submitting your admission scan.',
      },
      {
        questionEn: 'Why does the initial Russian student visa usually show ~90 days single entry?',
        answerEn:
          'Under Russian migration procedure (studyinrussia.ru/en/, kdmid.ru), consulates issue an initial single-entry student visa against the GUVM invitation so you can travel to campus, complete local migration/medical steps, and have the university extend it onshore into a multi-entry study visa.',
      },
    ],
  },

  'top-universities-in-russia-for-international-students': {
    descriptionEn:
      'Shortlisting comprehensive, STEM & social-science Russian universities for international students (studyinrussia.ru): MSU, MIPT, HSE, ITMO & Skoltech profiles, QS/THE attribution, and English vs podfak tracks.',
    sections: [
      {
        headingEn: 'Russia’s State Study Portal (studyinrussia.ru) & Degree Cycles',
        bodyEn:
          'Distinct from engineering-only shortlists, Russia’s higher-education system spans comprehensive classical universities, specialized physics/IT institutes, and social-science/economics research universities offering Bachelor’s, 5-year Specialist, Master’s, and Aspirantura (doctoral) degrees.\n\nUse the Russian Ministry of Science and Higher Education’s official portal, **Study in Russia** (studyinrussia.ru/en/), to filter accredited institutions before verifying every syllabus and contract rule on the university’s own .ru website.',
      },
      {
        headingEn: 'Five Internationally Profiled Russian Universities Across Disciplines',
        bodyEn:
          'GlobalStudyBoard names no single "best" university because optimal fit differs sharply between fundamental humanities/sciences, quantitative economics, and photonics/AI — here is how five widely searched Russian institutions differ in academic profile:',
        bullets: [
          'Lomonosov Moscow State University (MSU) — Russia’s largest classical comprehensive university across natural sciences, mathematics, and humanities',
          'Moscow Institute of Physics and Technology (MIPT) — specialised theoretical/applied physics, mathematics, and aerospace/computer technology',
          'HSE University (Higher School of Economics) — economics, finance, social sciences, design, and computer/data science with extensive English-taught tracks',
          'ITMO University (Saint Petersburg) — computer science, software engineering, photonics, and robotics',
          'Skoltech — English-medium graduate-only (MSc & PhD) science and engineering institute in Moscow',
        ],
      },
      {
        headingEn: 'English-Medium Graduate Suites vs Preparatory Faculty (Podfak) Russian Tracks',
        bodyEn:
          'Graduate-focused campuses like Skoltech and multi-campus universities like HSE and ITMO teach dozens of Master’s (and selected Bachelor’s) programmes entirely in English — typically evaluating IELTS/TOEFL or institutional English interviews — whereas classical faculties at MSU or regional federal universities teach many undergraduate tracks in Russian following a one-year preparatory faculty (podfak).',
      },
      {
        headingEn: 'Reading QS (topuniversities.com) & THE (timeshighereducation.com) Tables Critically',
        bodyEn:
          'Independent ranking agencies — **QS World University Rankings** (topuniversities.com/world-university-rankings) and **Times Higher Education** (timeshighereducation.com/world-university-rankings) — weight faculty-student ratios, citation volume, and reputation surveys differently each year.\n\nAlways attribute any rank to QS or THE with its publication year, and look at **subject-level** tables rather than overall rank when comparing specialist institutes like MIPT or ITMO against giant classical universities.',
      },
      {
        headingEn: 'Direct University & Government Scholarship Channels — Avoiding Paid Brokers',
        bodyEn:
          'Shortlist by matching your field and teaching language on studyinrussia.ru/en/, then apply either directly to the university’s international admissions office (fee-paying contract or Olympiad/portfolio waiver) or through Russia’s official government quota portal.\n\nReject any third-party recruiter charging fees for a "guaranteed seat or state scholarship".',
      },
    ],
    faqs: [
      {
        questionEn: 'Why shouldn’t international applicants rely on one overall "No. 1 university in Russia" label?',
        answerEn:
          'Russian universities are often specialised: classical comprehensive MSU differs fundamentally from graduate-only English-medium Skoltech, economics/CS-focused HSE, or IT/photonics-focused ITMO; attribute any rank to QS (topuniversities.com) or THE (timeshighereducation.com) and match your subject.',
      },
      {
        questionEn: 'Which Russian universities offer substantial English-taught Master’s portfolios?',
        answerEn:
          'Institutions such as Skoltech, HSE University, and ITMO University run extensive English-taught MSc tracks (searchable across Russia on studyinrussia.ru/en/); verify language requirements per programme.',
      },
      {
        questionEn: 'Where should I start searching accredited Russian degree programmes?',
        answerEn:
          'Begin on the Russian government’s official Study in Russia catalogue (studyinrussia.ru/en/) and cross-check tuition, entrance exams, and contract terms directly on each university’s official website.',
      },
      {
        questionEn: 'Can I apply to a Russian-taught degree if I speak zero Russian today?',
        answerEn:
          'Yes — most Russian state and federal universities run a one-year Preparatory Faculty (podfak) teaching intensive Russian plus STEM/humanities terminology before Year-1 degree matriculation.',
      },
    ],
  },

  'mbbs-abroad-eligibility-neet-and-nmc-rules': {
    descriptionEn:
      'Pre-departure India-side statutory checklist before starting MBBS abroad: NTA NEET-UG Eligibility Certificate rule (neet.nta.nic.in), NMC Foreign Medical Graduate Gazette norms (nmc.org.in), 10+2 PCB + English, and licensing alignment.',
    sections: [
      {
        headingEn: 'Why Indian Statutory Eligibility Precedes Every Foreign Offer Letter',
        bodyEn:
          'Unlike destination-specific guides for Russia or Uzbekistan, this page isolates the **pre-departure Indian legal checklist** that governs every overseas undergraduate medical seat when an Indian citizen or OCI intends to seek Indian medical registration later.\n\nTwo statutory Indian bodies set those pre-departure gates — the **National Testing Agency** (neet.nta.nic.in) and the **National Medical Commission** (nmc.org.in) — regardless of what an overseas university’s marketing brochure accepts.',
      },
      {
        headingEn: 'Gate 1 — Valid NTA NEET-UG Qualification Before Overseas Enrollment',
        bodyEn:
          'Under NMC regulations, qualifying **NEET-UG** (neet.nta.nic.in) prior to joining a foreign medical institution serves as the statutory Eligibility Certificate prerequisite for Indian citizens and OCIs.\n\nEnrolling abroad first and planning to "clear NEET next year" breaches NMC pre-admission sequence rules — confirm live NEET score validity windows and category qualifying percentiles on neet.nta.nic.in and nmc.org.in before paying any overseas deposit.',
        bullets: [
          'Exam authority: National Testing Agency (neet.nta.nic.in)',
          'Sequence rule: qualify NEET-UG before matriculating in an overseas primary medical course',
          'Check current multi-year NEET validity for foreign medical admission directly on nmc.org.in',
        ],
      },
      {
        headingEn: 'Gate 2 — Auditing the Foreign Course Against NMC Gazette Regulations',
        bodyEn:
          'Before signing an overseas contract, audit the foreign programme clause by clause against NMC’s **Foreign Medical Graduate Licentiate Regulations** and public advisories on nmc.org.in — verifying minimum academic duration, 100% English medium of instruction, hands-on clinical clerkship/internship completed in the **same** foreign institution/country without splitting pre-clinical and clinical years across countries, and local host-country medical-registration parity.\n\nRead NMC’s primary Gazette PDFs on nmc.org.in rather than agent paraphrases.',
      },
      {
        headingEn: 'Gate 3 — 10+2 PCB + English Subject Norms & Age Floor',
        bodyEn:
          'Alongside NEET-UG, verify that your senior-secondary (10+2 / equivalent) mark sheet satisfies NMC’s subject-and-age baseline — Physics, Chemistry, Biology/Biotechnology (with practicals), and English from a recognised board, plus minimum age 17 by 31 December of the admission year — before checking the foreign university’s own apostille and consular visa documents.',
      },
      {
        headingEn: 'Connecting Pre-Departure Compliance to Post-Graduation FMGE / NExT',
        bodyEn:
          'Every pre-departure NMC rule is audited again five to six years later when you apply to sit India’s screening/licentiate exam (FMGE under NBEMS, transitioning to NExT) and complete your compulsory Indian internship for State Medical Council registration.\n\nAny non-compliant foreign transfer, online-only clinical semester, or missing pre-admission NEET can permanently block Indian licensure. This guide provides general factual orientation only, not legal, regulatory, or immigration advice — verify every clause directly on nmc.org.in and neet.nta.nic.in upfront.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I take admission in MBBS abroad this year and qualify NEET-UG next year?',
        answerEn:
          'Under NMC rules for Indian citizens/OCIs intending to practise in India, you must hold a valid qualifying NEET-UG result (neet.nta.nic.in) before entering the foreign medical course; confirm live circulars on nmc.org.in.',
      },
      {
        questionEn: 'Which NMC clauses trip up students choosing foreign medical universities?',
        answerEn:
          'Students must verify on nmc.org.in that the foreign course meets minimum duration, full English medium, entire course + clinical training in the same institution/country (no cross-border splitting), and host-country registration eligibility.',
      },
      {
        questionEn: 'Where should I verify 10+2 PCB percentage and age minimums for MBBS abroad?',
        answerEn:
          'Read the current NEET-UG Information Bulletin on neet.nta.nic.in together with NMC’s Foreign Medical Graduate regulations on nmc.org.in rather than relying on third-party summaries.',
      },
    ],
  },

  'studying-medicine-in-russia-cis-overview': {
    descriptionEn:
      'Neutral regional orientation to undergraduate medical education across Russia, Kazakhstan, Kyrgyzstan, Uzbekistan & Armenia: zero clinical advice, national-ministry accreditation checks, and NMC + NEET + NBEMS rules.',
    sections: [
      {
        headingEn: 'Scope of This Regional Orientation Across Five Countries (Zero Clinical Content)',
        bodyEn:
          'Distinct from language-medium deep dives or single-country guides, this regional orientation maps how undergraduate medical study is regulated across **Russia, Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia** as a single high-level reference.\n\nIt contains zero clinical, diagnostic, or treatment advice, ranks no destination or university above another, and points Indian-licensure seekers back to statutory authorities (nmc.org.in, neet.nta.nic.in, natboard.edu.in).',
      },
      {
        headingEn: 'Why Home-Country Licensing Rules (NEET & NMC) Govern From Day One',
        bodyEn:
          'Medicine is a statutorily regulated profession in every jurisdiction: an Indian student planning to return home must satisfy NTA **NEET-UG** (neet.nta.nic.in) prior to departure and verify that the target Russian, Kazakh, Kyrgyz, Uzbek, or Armenian medical programme complies with **National Medical Commission** (nmc.org.in) course-structure, clinical-rotation, and host-country-licensing norms (while non-Indian international students must check their own home medical council’s foreign-graduate rules).',
        bullets: [
          'Indian citizens/OCIs: pre-admission NEET-UG qualification on neet.nta.nic.in is compulsory',
          'NMC (nmc.org.in) sets binding foreign course-duration, medium, and host-licence rules',
          'Non-Indian students must likewise check their own national medical regulator before enrolling',
        ],
      },
      {
        headingEn: 'Post-Graduation Screening (NBEMS FMGE / NExT) & Supervised Internship',
        bodyEn:
          'Graduating from a medical university in Moscow, Kazan, Almaty, Bishkek, Tashkent, Samarkand, or Yerevan confers an academic medical qualification — not an Indian licence to practise. Returning graduates must clear India’s statutory screening/exit examination administered by **NBEMS** (natboard.edu.in — FMGE, moving toward NExT) and complete the required Indian rotating internship prior to State Medical Council registration.\n\nThis page is general educational orientation, not legal or professional advice — verify active rules on nmc.org.in and natboard.edu.in.',
      },
      {
        headingEn: 'Red-Flag Broker Claims: Why Recognition & Licensure Are Never Guaranteed',
        bodyEn:
          'Across the Russia & CIS medical-admissions market, walk away immediately from intermediaries advertising "MCI/NMC-guaranteed seats", "direct final-year transfers", or "guaranteed licensing pass rates" for a consultancy fee.\n\nNMC does not publish an "approved overseas college endorsement list" anymore — compliance depends on meeting the statutory NMC regulations in force on nmc.org.in.',
      },
      {
        headingEn: 'Four-Step Due Diligence Across Russia, Kazakhstan, Kyrgyzstan, Uzbekistan & Armenia',
        bodyEn:
          'Evaluate any prospective medical faculty across the five countries through primary official registers only:',
        bullets: [
          'Verify state medical/higher-education accreditation with that republic’s national Ministry of Health / Education',
          'Confirm hospital teaching-bed access, full-degree teaching language, and official contract tuition directly with the university',
          'Cross-check host-country practitioner licensing eligibility against NMC’s FMGL clauses on nmc.org.in',
          'Re-verify volatile tuition, visa, and screening rules on primary .gov / .org.in portals before acting',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NEET-UG apply across Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia as well as Russia?',
        answerEn:
          'Yes — for Indian citizens and OCIs intending to return and practise in India, qualifying NEET-UG (neet.nta.nic.in) is mandatory regardless of which overseas country they study medicine in (nmc.org.in).',
      },
      {
        questionEn: 'Which Indian body conducts the medical screening exam upon return from Russia or the CIS?',
        answerEn:
          'The National Board of Examinations in Medical Sciences (NBEMS, natboard.edu.in) administers FMGE (transitioning under NMC policy toward NExT) ahead of Indian internship and State Medical Council registration.',
      },
      {
        questionEn: 'Does NMC endorse a fixed list of "approved" CIS medical colleges that guarantee recognition?',
        answerEn:
          'No — eligibility to register in India depends on meeting NMC’s statutory Foreign Medical Graduate regulations (nmc.org.in), NEET-UG, and NBEMS screening rather than any agent’s "approved list".',
      },
      {
        questionEn: 'Does this overview provide medical advice or rank CIS medical universities?',
        answerEn:
          'Neither — this page is strictly an educational-pathway and regulatory overview containing zero clinical/medical information and zero institutional rankings.',
      },
    ],
  },

  'studying-chemistry-in-russia-and-cis': {
    descriptionEn:
      'Studying Pure Chemistry, Materials Chemistry & Chemical Technology in Russia and the CIS (studyinrussia.ru, msu.ru): synthetic/spectroscopy labs, fundamental chemistry vs process-engineering tracks, and entry.',
    sections: [
      {
        headingEn: 'Synthetic, Physical & Analytical Laboratory Spine of CIS Chemistry Degrees',
        bodyEn:
          'Distinct from organismal biology, genetics, or clinical life-science tracks, university Chemistry faculties in Russia (studyinrussia.ru/en/, msu.ru/en/) and CIS republics train students from Year 1 inside wet-synthesis, titration, chromatography, and spectroscopy laboratories alongside calculus, differential equations, and quantum/chemical physics.\n\nConfirm semester laboratory hours, safety protocols, and language medium directly on each faculty’s official curriculum page.',
      },
      {
        headingEn: 'Fundamental Chemistry Faculties vs Chemical-Technology Institutes',
        bodyEn:
          'Russian and CIS higher education draws a sharp structural line between **Fundamental Chemistry** (taught at classical universities like Lomonosov MSU, msu.ru/en/, covering organic, inorganic, physical, analytical, polymer, and radiochemistry) and **Chemical Technology / Petrochemical Process Engineering** (taught at specialised chemical-technology universities focusing on reactor stoichiometry, unit operations, catalysis, and industrial scale-up):',
        bullets: [
          'Organic, bioorganic & medicinal synthesis chemistry',
          'Inorganic, coordination, solid-state & materials chemistry',
          'Physical chemistry, quantum chemistry, electrochemistry & chemical kinetics',
          'Analytical chemistry, mass spectrometry & NMR/optical spectroscopy',
          'Chemical technology & petrochemical process engineering — industrial reactor/plant design',
        ],
      },
      {
        headingEn: 'Chair Allocation (Kafedra), Academy Research Links & Qualifying Thesis (VKR)',
        bodyEn:
          'In classic Russian chemistry faculties, upper-year Bachelor’s and integrated 5-year Specialist students affiliate with a specific kafedra (departmental chair) or partner Academy of Sciences chemical-physics / organic-chemistry institute to execute original bench synthesis or instrumental measurements defended in a final state qualifying thesis (VKR).\n\nInspect NMR, X-ray diffraction, and catalysis instrumentation published on the faculty’s official research pages.',
      },
      {
        headingEn: '4-Year Bachelor’s vs 5-Year Fundamental Specialist & Language Routes',
        bodyEn:
          'Notably in Russia, fundamental chemistry is offered both as a 4-year Bachelor’s + 2-year Master’s sequence and, at flagship classical faculties like MSU (msu.ru/en/), as an integrated **5-year Fundamental & Applied Chemistry Specialist** qualification.\n\nUndergraduate chemistry is predominantly Russian-taught (accessible via a 1-year podfak preparatory faculty teaching scientific Russian + chemistry/maths), while selected MSc/PhD materials and catalysis tracks run in English requiring IELTS (ielts.org) or institutional exams; check studyinrussia.ru/en/ and education-in-russia.com.',
      },
      {
        headingEn: 'R&D Synthesis, Analytical QA, Polymers/Materials & Doctoral Directions',
        bodyEn:
          'Graduates pursue analytical quality-control and instrumentation laboratories, polymer/battery/catalysis materials R&D, pharmaceutical synthesis, petrochemical process roles, or funded MSc and Aspirantura PhD research.\n\nNo degree guarantees a specific role; verify active entrance exams (Chemistry + Mathematics/Russian) and state-scholarship calls on education-in-russia.com and official university sites.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Fundamental Chemistry and Chemical Technology degrees differ in Russia?',
        answerEn:
          'Fundamental Chemistry (at classical universities such as msu.ru/en/) investigates molecular structure, synthesis, kinetics, and spectroscopy, whereas Chemical Technology focuses on industrial chemical reactors, mass transfer, and plant-scale process engineering.',
      },
      {
        questionEn: 'Do Russian chemistry undergraduates complete an experimental laboratory thesis?',
        answerEn:
          'Yes — students progress from Year-1 inorganic/analytical/organic wet labs into a departmental chair (kafedra) research project defended as a qualifying thesis; check exact lab credits per university.',
      },
      {
        questionEn: 'Are Chemistry degrees in Russia taught in Russian or English?',
        answerEn:
          'Most undergraduate Bachelor’s and 5-year Specialist Chemistry tracks teach in Russian (preceded by a 1-year preparatory faculty if needed), whereas selected MSc and PhD materials/chemistry tracks run in English (often requesting IELTS, ielts.org, or university exams); verify on studyinrussia.ru/en/.',
      },
      {
        questionEn: 'Where can international students apply for state-funded Chemistry study in Russia?',
        answerEn:
          'Check Russia’s official government scholarship portal (education-in-russia.com) alongside general programme listings on studyinrussia.ru/en/.',
      },
    ],
  },

  // ── UK & Ireland (7 guides) ────────────────────────────────────────────────
  'scholarships-to-study-in-the-uk-for-international-students': {
    descriptionEn:
      'International scholarships for UK universities: FCDO Chevening (chevening.org), Commonwealth (cscuk.fcdo.gov.uk) & British Council GREAT (study-uk.britishcouncil.org) vs institutional fee discounts, secular rules, and scam checks.',
    sections: [
      {
        headingEn: 'UK Funding Split: FCDO / British Council National Schemes vs University Bursaries',
        bodyEn:
          'Distinct from Ireland’s HEA Government of Ireland International Education Scholarships, UK international student funding divides into **national flagship fellowships** (backed by the UK Foreign, Commonwealth & Development Office and the British Council, concentrated overwhelmingly at 1-year taught Master’s and PhD level) and **institutional university awards** (automatic or competitive fee waivers offered directly by individual UK universities).\n\nBecause full-ride UK undergraduate awards for overseas fee-payers are scarce, bachelor’s applicants focus primarily on university-specific international merit discounts.',
      },
      {
        headingEn: 'Three Flagship UK National Schemes: Chevening, Commonwealth & GREAT',
        bodyEn:
          'Each headline UK national scheme runs on its own portal, country list, work-experience or development-impact rule, and autumn/winter application calendar:',
        bullets: [
          'Chevening Scholarships (chevening.org/scholarships/) — FCDO-funded full awards for a 1-year taught UK Master’s (typically requiring prior work experience and home-country return commitment)',
          'Commonwealth Scholarships (cscuk.fcdo.gov.uk/scholarships/) — FCDO-funded Master’s, Split-Site, Distance, and PhD fellowships for citizens of eligible Commonwealth nations (often routed via national nominating agencies)',
          'GREAT Scholarships (study-uk.britishcouncil.org/scholarships-funding/great-scholarships) — co-funded tuition awards (whose minimum GBP value is set in each annual British Council call) for 1-year taught Master’s study at partner UK universities for designated nationalities',
        ],
      },
      {
        headingEn: 'Institutional UK University Vice-Chancellor, Regional & Departmental Awards',
        bodyEn:
          'Nearly every UK university publishes an International Scholarships Finder on its .ac.uk site — spanning automatic regional fee reductions (deducted from Year-1 tuition on your CAS), competitive Vice-Chancellor partial or full taught-Master’s tuition waivers, and UKRI/college doctoral studentships.\n\nNote that holding a full UK university scholarship can often be evidenced on your Confirmation of Acceptance for Studies (CAS) or award letter at the UK Student visa stage — check deadlines early, as competitive Master’s scholarships often close months before course start.',
      },
      {
        headingEn: 'Secular, Published Selection Criteria & Yearly Eligibility Updates',
        bodyEn:
          'Official UK national and .ac.uk scholarships assess secular, transparent criteria — honours degree classification (e.g. UK 2:1 / First equivalent), leadership or work-experience hours (Chevening), development impact (Commonwealth), nationality/domicile, and unconditional/conditional UK university offers.\n\nEligible countries, participating GREAT universities, and stipend figures reset every cycle — confirm live numbers directly on chevening.org, cscuk.fcdo.gov.uk, and study-uk.britishcouncil.org.',
      },
      {
        headingEn: 'Spotting Scholarship Fraud: Zero Application Fees & Zero Guarantees',
        bodyEn:
          'Chevening, the Commonwealth Scholarship Commission, the British Council, and UK universities never charge an "award processing fee" and never authorise paid consultants to "guarantee" selection.\n\nSubmit applications exclusively on official .org, .gov.uk, and .ac.uk portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Chevening, Commonwealth, and GREAT Scholarships differ?',
        answerEn:
          'Chevening (chevening.org) funds 1-year UK Master’s degrees for emerging leaders with work experience; Commonwealth Scholarships (cscuk.fcdo.gov.uk) fund eligible Commonwealth citizens with development-focused Master’s/PhD routes; and GREAT Scholarships (study-uk.britishcouncil.org) offer co-funded Master’s tuition awards at partner UK universities for designated countries.',
      },
      {
        questionEn: 'Do Chevening or GREAT Scholarships fund three-year UK undergraduate degrees?',
        answerEn:
          'No — Chevening and GREAT cover 1-year postgraduate taught Master’s degrees; international undergraduates instead check individual UK .ac.uk university merit scholarships.',
      },
      {
        questionEn: 'Can an admissions agency guarantee a UK scholarship for a fee?',
        answerEn:
          'Never — legitimate UK government and university scholarships are free to apply for and strictly merit/criteria-assessed; treat any paid guarantee as fraud.',
      },
      {
        questionEn: 'Where do I check participating UK universities and deadlines for GREAT Scholarships?',
        answerEn:
          'The British Council updates participating UK universities, eligible passport countries, and deadlines each cycle on study-uk.britishcouncil.org/scholarships-funding/great-scholarships.',
      },
    ],
  },

  'ielts-for-uk-and-ireland-study-and-visa': {
    descriptionEn:
      'IELTS Academic vs IELTS for UKVI (SELT) for UK and Ireland university admissions & visas: 0–9 overall and sub-band rules, UKVI Higher Education Provider self-assessment vs SELT routes, Irish Stamp 2 separation, and two-year validity.',
    sections: [
      {
        headingEn: 'Four-Skill 0–9 Band Structure Under the Official IELTS Partners (ielts.org)',
        bodyEn:
          'Jointly owned by the British Council, IDP, and Cambridge (ielts.org), IELTS Academic evaluates Listening, Reading, Writing, and Speaking (with a live human examiner interview) on half-band increments up to Band 9.0 — distinct from computer-scored TOEFL iBT or PTE Academic.\n\nDegree applicants use **IELTS Academic** rather than IELTS General Training.',
      },
      {
        headingEn: 'Standard IELTS Academic vs UKVI-Approved SELT ("IELTS for UKVI")',
        bodyEn:
          'For the United Kingdom (gov.uk/student-visa), test-centre choice matters as much as test content: **IELTS Academic** and **IELTS for UKVI (Academic)** use identical questions, timing, and examiners, but IELTS for UKVI is administered under UK Visas and Immigration Secure English Language Test (SELT) security protocols and prints a **UKVI reference number** on the Test Report Form.\n\nDegree-level (RQF Level 6+) UK universities holding a Student Sponsor Track Record can often assess standard IELTS Academic themselves on your CAS, whereas pre-sessional English, foundation, or below-degree (RQF Level 3–5) Student-visa courses typically mandate IELTS for UKVI. General information only, not immigration advice — confirm with your UK university and gov.uk/student-visa before booking.',
      },
      {
        headingEn: 'Overall Band vs Strict Per-Skill Floors (Writing & Speaking Traps)',
        bodyEn:
          'UK and Irish course pages almost never state an overall band alone: offers read "Overall X.X with no component below Y.Y" (and law, journalism, medicine, dentistry, nursing, and initial teacher education frequently demand higher Writing or Speaking bands).\n\nCheck your university’s policy on **IELTS One Skill Retake** before booking one, as individual faculties and UKVI/regulators set specific rules.',
      },
      {
        headingEn: 'Using IELTS Academic for Irish Universities & Irish Immigration (irishimmigration.ie)',
        bodyEn:
          'Ireland does not use the UK’s UKVI SELT label: Irish universities and QQI-validated colleges accept standard **IELTS Academic** against their own course-band tables, while visa-requiring non-EEA students separately satisfy **Irish Immigration Service** (irishimmigration.ie) study-visa English rules (which enforce their own minimum score and two-year recency rules independent of conditional college offers).\n\nVerify both your Irish institution’s table and irishimmigration.ie.',
      },
      {
        headingEn: 'Recommended Two-Year Verification Window & Pre-Booking Sequence',
        bodyEn:
          'IELTS partners establish a recommended **two-year** result-verification window from the test date (ielts.org/organisations/ielts-for-organisations/verifying-ielts-results), and UK/Irish universities commonly measure that two-year clock up to the **course start date** rather than the application date.\n\nConfirm (1) required overall + per-skill bands, (2) standard IELTS Academic vs IELTS for UKVI (SELT), and (3) two-year validity relative to September/January enrolment before booking on ielts.org.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are the questions harder on IELTS for UKVI than on standard IELTS Academic?',
        answerEn:
          'No — test format, difficulty, and scoring are identical; IELTS for UKVI is taken at a UKVI-approved SELT centre so it carries a UKVI number required for below-degree/pre-sessional or specified UK immigration routes (gov.uk/student-visa).',
      },
      {
        questionEn: 'Why did a UK university reject my IELTS when I met the overall band?',
        answerEn:
          'UK and Irish courses enforce minimum sub-bands across Listening, Reading, Writing, and Speaking alongside the overall band; falling 0.5 short in one skill (often Writing) misses direct entry unless pre-sessional bridging applies.',
      },
      {
        questionEn: 'Do degree-level UK Student visa applicants always need IELTS for UKVI?',
        answerEn:
          'Many UK universities with a track record of compliance can self-assess English for RQF Level 6+ degrees using standard IELTS Academic, whereas RQF Level 3–5 or standalone pre-sessional courses typically require a UKVI SELT; confirm with your university and gov.uk/student-visa.',
      },
      {
        questionEn: 'Do Irish universities require "IELTS for UKVI", and how long are scores valid?',
        answerEn:
          'No — Ireland is separate from UKVI and accepts standard IELTS Academic, generally within the two-year window (ielts.org, irishimmigration.ie); verify both university and Irish study-visa rules.',
      },
    ],
  },

  'how-to-get-admission-in-lse': {
    descriptionEn:
      'London School of Economics and Political Science (LSE) admissions: 1895 specialist social-science Russell Group focus, single Houghton Street Aldwych campus, A-Level/IB Maths & TMUA/LNAT checks, UCAS selection, and UK Student visa.',
    sections: [
      {
        headingEn: '1895 Specialist Social-Science Focus Within the Russell Group',
        bodyEn:
          'Founded in 1895 (lse.ac.uk/about-lse) and a member of the Russell Group (russellgroup.ac.uk/about/our-universities/), the London School of Economics and Political Science (LSE) differs fundamentally from multi-faculty neighbours like King’s College London or UCL: **LSE teaches zero clinical medicine, wet-lab natural sciences, or traditional engineering**.\n\nEvery undergraduate and graduate department on lse.ac.uk centres on the social sciences and quantitative/analytical allied disciplines — economics, econometrics, finance, accounting, management, law, government, international relations, economic history, sociology, anthropology, geography & environment, psychological/behavioural science, mathematics, statistics, and data science. Attribute any global social-science ranking explicitly to QS or THE.',
      },
      {
        headingEn: 'Compact Aldwych / Houghton Street Estate & Heavy Quantitative Weighting',
        bodyEn:
          'All LSE teaching, the British Library of Political and Economic Science, and student union life sit on one walkable central-London estate around **Houghton Street in Aldwych** — steps from the Royal Courts of Justice, Westminster, and the City.\n\nAcademically, quantitative LSE degrees (BSc Economics, Econometrics & Mathematical Economics, Finance, Actuarial Science, Data Science, Mathematics & Economics) place intense weight on **higher-level Mathematics** (A-Level Mathematics — and often Further Mathematics — IB Higher Level Mathematics: Analysis and Approaches, or CBSE/ISC high-ninety Mathematics scores, plus admissions tests where listed on lse.ac.uk).',
        bullets: [
          'Single dense central-London campus centred on Houghton Street, Aldwych (no suburban split sites)',
          'Exclusively social sciences, law, management, mathematics/statistics & data science',
          'Quantitative BSc degrees demand top-band calculus/pure mathematics (e.g. A-Level Further Maths / IB HL AA)',
          'Verify compulsory admissions tests (such as LNAT for LLB Law or TMUA where listed) per course on lse.ac.uk',
        ],
      },
      {
        headingEn: 'UCAS Undergraduate Selection (No Routine Interviews) vs Direct Graduate Portal',
        bodyEn:
          'All undergraduate applications go through **UCAS** (ucas.com) using LSE’s institution code: unlike Oxbridge, LSE conducts **no routine undergraduate interviews**, making subject combination, achieved/predicted grades, your academic reference, and an intellectually focused, subject-specific UCAS personal statement decisive (if your UCAS statement targets a non-LSE subject like Medicine elsewhere, LSE rejects it).\n\nTaught Master’s (MSc/MPA/LLM) and PhD applications lodge directly on LSE’s graduate admissions system (many rolling until seats fill).',
      },
      {
        headingEn: 'Higher-Band English Requirements, Central-London Budgets & LSE Financial Support',
        bodyEn:
          'LSE sets demanding English-proficiency bands across Listening, Reading, Writing, and Speaking (via IELTS Academic, TOEFL iBT, PTE Academic, or C1/C2 where required).\n\nReview overseas tuition and central-London accommodation budgets exclusively on lse.ac.uk’s official fees and Undergraduate Support Scheme / Graduate Support Scheme pages — never pay third parties claiming "guaranteed LSE placement".',
      },
      {
        headingEn: 'CAS Issuance, Immigration Health Surcharge & UK Student Visa (gov.uk/student-visa)',
        bodyEn:
          'Unconditionally accepted international degree students receive a Confirmation of Acceptance for Studies (CAS) from LSE to apply for a UK Student visa (gov.uk/student-visa), budgeting for the visa fee, Immigration Health Surcharge (IHS), and London-tier UKVI maintenance funds.\n\nThis overview is general information, not immigration advice — verify live UKVI London maintenance thresholds and CAS rules on gov.uk/student-visa.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I study Computer Engineering, Medicine, or Wet-Lab Biology at LSE?',
        answerEn:
          'No — LSE (lse.ac.uk/about-lse) is a specialist social-science university covering economics, finance, law, politics, international relations, management, sociology, geography, statistics, mathematics, and data science.',
      },
      {
        questionEn: 'Why is Further Mathematics / IB HL Analysis & Approaches so important at LSE?',
        answerEn:
          'Quantitative LSE degrees (Economics, Finance, Actuarial Science, Data Science, Maths & Economics) expect advanced calculus/proof preparation and may require or strongly prefer Further Mathematics / IB HL AA (plus TMUA where specified on lse.ac.uk).',
      },
      {
        questionEn: 'Is LSE spread across suburban campuses or one central-London site?',
        answerEn:
          'One compact urban campus centred around Houghton Street in Aldwych, central London (lse.ac.uk/about-lse).',
      },
      {
        questionEn: 'Does LSE interview undergraduate UCAS applicants?',
        answerEn:
          'LSE does not routinely interview undergraduate UCAS (ucas.com) applicants, deciding on grades, subject rigour, references, personal statements, and course-specific tests (such as LNAT for LLB Law — check your exact BSc/LLB page on lse.ac.uk).',
      },
    ],
  },

  'uk-vs-ireland-for-international-students': {
    descriptionEn:
      'Structural reference comparing study in the United Kingdom and Ireland: UCAS (ucas.com) vs CAO/direct non-EU entry (cao.ie), 3/4-year Honours & NFQ frameworks, GBP vs EUR, and UKVI CAS vs Irish Stamp 2 rules.',
    sections: [
      {
        headingEn: 'Structural Side-by-Side: United Kingdom vs Republic of Ireland',
        bodyEn:
          'While decision-framework guides focus on personal career trade-offs, this structural reference contrasts the **institutional, admissions, currency, and immigration mechanics** of two sovereign study destinations — the **United Kingdom** (England, Scotland, Wales, Northern Ireland; GBP currency, non-EU) and the **Republic of Ireland** (EUR eurozone member inside the European Union).\n\nNote carefully that **Northern Ireland** (e.g. Belfast) is part of the UK (UCAS, GBP, UK Student visa), whereas **Dublin, Cork, Galway, and Limerick** are in the Republic of Ireland (EUR, Irish immigration).',
      },
      {
        headingEn: 'Undergraduate & Postgraduate Portals: UCAS (ucas.com) vs CAO (cao.ie) / Direct Non-EU',
        bodyEn:
          'Application plumbing differs sharply at undergraduate level: in the UK, nearly all full-time bachelor’s applicants (both home and international) apply through **UCAS** (ucas.com) within a capped choice list. In the Republic of Ireland, EU/EEA school-leavers apply via the **Central Applications Office** (cao.ie), whereas **non-EU international undergraduates normally apply directly** to each Irish university’s international portal rather than CAO.\n\nTaught Master’s and PhD applications are predominantly direct-to-university in both countries.',
        bullets: [
          'UK undergraduate (including Northern Ireland): centralised via UCAS (ucas.com)',
          'Ireland undergraduate: CAO (cao.ie) for EU/EEA cohorts; direct university portals for most non-EU international applicants',
          'Postgraduate Master’s & PhD (both countries): predominantly direct to each university’s online portal',
        ],
      },
      {
        headingEn: 'Qualification Frameworks & Typical Honours / Master’s Durations',
        bodyEn:
          'In England, Wales, and Northern Ireland (RQF/FHEQ Level 6), standard Bachelor’s Honours degrees run **three years** (four with a sandwich placement year), whereas **Scotland** (SCQF) runs **four-year** Honours degrees. In Ireland (QQI National Framework of Qualifications Level 8), Honours Bachelor’s degrees commonly span **three or four years** depending on faculty and placement.\n\nAcross both countries, full-time taught Master’s degrees (RQF Level 7 / Irish NFQ Level 9) commonly compress into **12 intensive months**.',
      },
      {
        headingEn: 'English-Medium Teaching & Divergent Visa Language Rules',
        bodyEn:
          'Both systems teach in English and accept IELTS Academic, TOEFL iBT, PTE Academic, and Cambridge English at university level — though UK below-degree/pre-sessional routes invoke UKVI **SELT** rules, while Ireland separates institutional offer English from Irish study-visa English rules.',
      },
      {
        headingEn: 'Separate Visa Systems: UKVI CAS + IHS (gov.uk) vs Irish D-Visa + Stamp 2 (irishimmigration.ie)',
        bodyEn:
          'A UK visa is not valid in the Republic of Ireland and vice versa (outside narrow nationality-specific schemes): UK degree students obtain a Confirmation of Acceptance for Studies (CAS), pay the Immigration Health Surcharge (IHS), and apply on **gov.uk/student-visa**; non-EEA students bound for Ireland pay tuition via approved escrow/college channels, hold private medical insurance, apply for an Irish Long-Stay Study (D) Visa (where visa-required), and register onshore for an IRP **Stamp 2** permission (**irishimmigration.ie**).\n\nGeneral information only, not immigration advice — verify both countries’ post-study work routes (UK Graduate route vs Ireland Third Level Graduate Programme) on gov.uk and irishimmigration.ie.',
      },
      {
        headingEn: 'Comparing Total Multi-Year GBP vs EUR Cost & Course Fit',
        bodyEn:
          'Put shortlisted UK and Irish courses into a single comparison sheet: convert total 3- vs 4-year Honours (or 1-year Master’s) tuition + IHS/private health insurance + city housing (London/Dublin vs regional UK/Irish cities) from GBP and EUR, and confirm module accreditation on official .ac.uk and .ie pages.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is Belfast / Northern Ireland under the UK system or the Republic of Ireland system?',
        answerEn:
          'Northern Ireland is part of the United Kingdom — using UCAS (ucas.com), pounds sterling (GBP), and the UK Student visa (gov.uk/student-visa) — whereas Dublin, Cork, Galway, and Limerick are in the Republic of Ireland (EUR, irishimmigration.ie).',
      },
      {
        questionEn: 'Do non-EU international undergraduates apply to Ireland via CAO like UCAS?',
        answerEn:
          'While UK international undergraduates apply through UCAS (ucas.com), non-EU international undergraduates applying to Irish universities normally apply directly to each Irish institution rather than CAO (cao.ie; verify per course).',
      },
      {
        questionEn: 'How do Honours Bachelor’s and Taught Master’s durations compare?',
        answerEn:
          'Honours Bachelor’s degrees are typically 3 years in England/Wales/Northern Ireland, 4 years in Scotland, and 3–4 years in Ireland (NFQ Level 8), while taught Master’s degrees are commonly 1 full calendar year in both.',
      },
      {
        questionEn: 'Does a UK Student visa allow me to study or work in Dublin?',
        answerEn:
          'No — the UK (gov.uk/student-visa) and the Republic of Ireland (irishimmigration.ie) operate completely separate student-visa, health-cover, and post-study graduate permissions. General information, not immigration advice.',
      },
    ],
  },

  'why-scottish-degrees-take-four-years-explained': {
    descriptionEn:
      'Pedagogy and curriculum mechanics of Scotland’s four-year MA/BSc Honours degree (study.ed.ac.uk, gla.ac.uk): Years 1–2 outside-subject breadth, Junior/Senior Honours specialisation, Year-2 direct entry, and 4-year budgeting.',
    sections: [
      {
        headingEn: 'Historical Pedagogy Behind Scotland’s Four-Year Honours Curriculum',
        bodyEn:
          'Unlike destination overviews surveying Scottish cities and universities, this curriculum guide explains **why** Scottish undergraduate Honours degrees (including the traditional Scottish undergraduate Master of Arts, MA (Hons) in arts/humanities/social sciences alongside BSc/BEng (Hons); study.ed.ac.uk/undergraduate, gla.ac.uk/undergraduate/) span **four academic years** under the Scottish Credit and Qualifications Framework (SCQF) rather than England’s three-year narrow-entry model.\n\nHistorically aligned to Scottish Highers (taken at Year 12/S5) and inspiring the four-year North American liberal-arts college structure, the Scottish degree builds deliberate interdisciplinary breadth into Years 1 and 2 before Honours depth.',
      },
      {
        headingEn: 'Sub-Honours Breadth (Years 1–2) vs Junior & Senior Honours (Years 3–4)',
        bodyEn:
          'At ancient and comprehensive Scottish universities (such as Edinburgh, study.ed.ac.uk/undergraduate, and Glasgow, gla.ac.uk/undergraduate/), non-clinical flexible degrees split into two two-year halves: during **Sub-Honours (Years 1–2)** you take your intended principal subject alongside two "outside" or elective subjects — often allowed to pivot your final single- or joint-Honours degree to one of those second subjects if you meet progression grades into **Junior Honours (Year 3)** and **Senior Honours (Year 4)**.',
        bullets: [
          'Sub-Honours (Years 1–2): take your primary subject alongside outside/elective subjects across the faculty',
          'Honours entry gate (end of Year 2): progress into Single or Joint Honours based on Year-2 grades',
          'Junior & Senior Honours (Years 3–4): specialist seminars, research labs, and final-year Honours dissertation',
          'Note: Scottish ancient universities title four-year undergraduate arts/social-science degrees "MA (Hons)" — an undergraduate Honours degree, not a postgraduate Master’s',
          'Clinical/accredited degrees (Medicine, Dentistry, Vet Med, Nursing, Law, Engineering) have tighter fixed curricula — check course pages',
        ],
      },
      {
        headingEn: 'Direct Second-Year (Point-of-Entry 2) Admission for High-Scoring A-Level / IB Applicants',
        bodyEn:
          'Because Year 1 bridges broad foundations, several Scottish science, engineering, and selected humanities faculties offer **Direct Second-Year Entry** (selecting Point of Entry 2 on UCAS, ucas.com) to applicants presenting top-band three A-Levels, high IB Higher Level scores, or Advanced Highers in exact prerequisite subjects — compressing the Scottish Honours degree to **three years**.\n\nDirect Year-2 entry is unavailable in certain faculties and forfeits Sub-Honours subject-switching flexibility; check exact Point-of-Entry 2 tables on study.ed.ac.uk/undergraduate and gla.ac.uk/undergraduate/.',
      },
      {
        headingEn: 'Four-Year Tuition, IHS & Study-Abroad Year Implications',
        bodyEn:
          'Unless admitted directly into Year 2 (or where a university caps Year-4 international fee structures on specific schemes), a four-year Scottish degree entails **four years of tuition, accommodation, and UK Student-visa Immigration Health Surcharge (IHS)** rather than three — while making Junior-Honours international exchange years fit naturally inside a four-year arc.\n\nVerify total four-year fee status rules directly on each Scottish .ac.uk fees page.',
      },
      {
        headingEn: 'Applying on UCAS (ucas.com): Point of Entry Codes & Qualification Tables',
        bodyEn:
          'All full-time Scottish undergraduate applications go through **UCAS** (ucas.com), where you specify Point of Entry 1 (standard four-year start) or 2 (direct second-year entry where eligible).\n\nConfirm CBSE/ISC, IB, AP, or A-Level subject thresholds and English-test bands directly on study.ed.ac.uk/undergraduate, gla.ac.uk/undergraduate/, or your target Scottish university.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Scottish ancient universities call an undergraduate arts degree an "MA (Hons)"?',
        answerEn:
          'At Scottish ancient universities (including Edinburgh and Glasgow; study.ed.ac.uk/undergraduate, gla.ac.uk/undergraduate/), the four-year undergraduate Honours degree in arts, humanities, and social sciences is traditionally titled Master of Arts, MA (Hons) — equivalent in level to a BA (Hons) elsewhere in the UK.',
      },
      {
        questionEn: 'How does Direct Second-Year Entry shorten a Scottish Honours degree to three years?',
        answerEn:
          'On eligible BSc/BEng (and selected other) degrees, applicants with high A-Level, IB HL, or equivalent scores in exact subjects can apply for Point of Entry 2 on UCAS (ucas.com), entering Year 2 directly and graduating in three years; verify availability per course.',
      },
      {
        questionEn: 'Does a four-year Scottish degree mean an extra year of living and visa IHS costs?',
        answerEn:
          'On a standard Year-1 entry, yes — budget four academic years of living expenses, accommodation, UKVI IHS, and published annual tuition (confirming fee tables on each .ac.uk site).',
      },
      {
        questionEn: 'Can every Scottish student switch majors freely at the end of Year 2?',
        answerEn:
          'Flexible MA and BSc structures allow switching into an outside subject taken across Years 1–2 if you meet Honours progression grades and seat capacity, whereas accredited clinical/engineering/law tracks have fixed curricula.',
      },
    ],
  },

  'gdc-registration-for-overseas-dentists-overseas-registration-exam-ore': {
    descriptionEn:
      'UK General Dental Council (GDC) registration for overseas BDS dentists via the two-part Overseas Registration Exam (ORE; gdc-uk.org): Part 1 CBT, Part 2 clinicals under UCL Consultants (from Aug 2026), IELTS/OET, and Dental Council Ireland contrast.',
    sections: [
      {
        headingEn: 'Statutory UK Dental Licensure (GDC) vs Enrolling in a Dental Degree',
        bodyEn:
          'Distinct from UK pharmacist OSPAP conversion diplomas or undergraduate BDS admissions, this guide covers **already-qualified overseas dentists** (such as Indian BDS graduates) applying to join the **General Dental Council (GDC)** Dentists Register to practise legally in the United Kingdom (gdc-uk.org/registration/overseas-registration-exam).\n\nUnless eligible under narrow recognised-qualification transitional routes, overseas dentists qualify via the GDC’s two-part **Overseas Registration Exam (ORE)**. General orientation only, not regulatory or legal advice — verify every rule on gdc-uk.org.',
        bullets: [
          'Statutory UK dental regulator: General Dental Council (gdc-uk.org)',
          'Target outcome: full GDC Dentists Register entry for holders of non-UK primary dental degrees',
          'No mandatory 1-year university conversion diploma (unlike GPhC pharmacy OSPAP) — assessment is via the two-part ORE',
        ],
      },
      {
        headingEn: 'ORE Part 1: Two-Paper Computer-Based Applied Dental Science Exam',
        bodyEn:
          'ORE Part 1 (gdc-uk.org/registration/overseas-registration-exam/ore-part-1) is a computer-based written examination benchmarked against GDC Preparing for Practice / Safe Practitioner UK BDS outcomes — testing clinically applied biomedical sciences, human diseases, law/ethics, radiology, and clinical dentistry.\n\nCandidates must pass ORE Part 1 before booking ORE Part 2, and strict attempt limits plus a statutory expiry clock between passing Part 1 and completing Part 2 apply — confirm current sitting rules on gdc-uk.org.',
        bullets: [
          'Benchmarked to newly qualified UK BDS graduate learning outcomes',
          'ORE Part 1: computer-based written papers testing clinically applied dental science and law/ethics',
          'Passing Part 1 unlocks Part 2 subject to GDC’s attempt caps and validity window (gdc-uk.org)',
        ],
      },
      {
        headingEn: 'ORE Part 2 Practical Clinicals & UCL Consultants Provider Transition (Aug 2026)',
        bodyEn:
          'ORE Part 2 is an intensive multi-day in-person clinical examination evaluating operative dental manikin exercises, OSCE stations, diagnosis and treatment planning, and medical emergencies (including CPR).\n\nCrucially, the GDC confirmed **UCL Consultants** as the new contracted ORE delivery provider across both Part 1 and Part 2 (gdc-uk.org/news-blogs/news/detail/2025/11/05/preferred-bidder-for-overseas-registration-examination-(ore)-confirmed), with sittings under the new contract scheduled from **August 2026** — meaning candidate capacity, booking windows, London venues, and candidate fees supersede older pre-2026 consortium information.',
        bullets: [
          'ORE Part 2: multi-day hands-on dental manikin, OSCE, treatment-planning, and medical-emergencies assessment',
          'Contract transition: UCL Consultants confirmed by GDC with new-arrangement sittings from August 2026',
          'Check live booking releases and revised Part 1 / Part 2 fees solely on gdc-uk.org',
        ],
      },
      {
        headingEn: 'GDC English Standards (IELTS / OET), Clinical Experience & Good Standing',
        bodyEn:
          'Entering the ORE candidate list and subsequently registering with the GDC requires meeting the GDC’s strict English-language standard (commonly Academic IELTS or OET Dentistry in a single valid sitting, or accepted evidence), ENIC/primary-qualification verification, minimum clinical hours/references, Certificate of Current Professional Status (Good Standing) from your home dental council, health/immunisation clearance, and professional indemnity.',
        bullets: [
          'GDC English evidence: IELTS Academic or OET (Dentistry) meeting GDC overall + per-skill floors within validity',
          'Primary BDS verification, clinical-experience references, and home-regulator Certificate of Good Standing',
          'Verify active GDC English bands and document validity windows on gdc-uk.org',
        ],
      },
      {
        headingEn: 'Separating GDC Registration From UK Visas (Exam Visitor vs Skilled Worker)',
        bodyEn:
          'Holding an ORE booking or GDC registration number grants zero UK immigration status: overseas candidates typically check UK visitor rules to sit in-person ORE sittings in London, and after passing Part 2 + GDC registration generally require employer sponsorship (such as the UK Skilled Worker visa, plus separate NHS Performers List steps for NHS England general dental work).\n\nGeneral information only, not immigration advice — verify UK immigration rules on GOV.UK.',
        bullets: [
          'GDC registration grants professional dental practice entitlement, not UK right to work',
          'Post-registration dental employment typically uses UK Skilled Worker employer sponsorship (verify on GOV.UK)',
          'General orientation only — not immigration advice',
        ],
      },
      {
        headingEn: 'Republic of Ireland Uses a Separate Regulator: Dental Council Examination',
        bodyEn:
          'Neither GDC registration nor the UK ORE entitles you to practise in Dublin, Cork, or Galway: the Republic of Ireland is regulated independently by the **Dental Council of Ireland** (dentalcouncil.ie/registration/dentists), where non-exempt non-EEA dentists sit the separate **Dental Council Examination for Dentists**.',
        bullets: [
          'United Kingdom (including Northern Ireland): General Dental Council + ORE (gdc-uk.org)',
          'Republic of Ireland: Dental Council of Ireland + Dental Council Examination (dentalcouncil.ie/registration/dentists)',
          'Non-interchangeable registers — commit your exam prep budget to your target jurisdiction',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the UK Overseas Registration Exam (ORE) test?',
        answerEn:
          'Run by the General Dental Council (gdc-uk.org/registration/overseas-registration-exam), the ORE tests non-recognised overseas dentists to UK BDS standard across a computer-based Part 1 written exam and a multi-day in-person Part 2 clinical/manikin/OSCE exam.',
      },
      {
        questionEn: 'Who runs the ORE from August 2026 onwards?',
        answerEn:
          'The GDC confirmed UCL Consultants as the new ORE provider for both Part 1 and Part 2, with first sittings under the new arrangements confirmed from August 2026 (gdc-uk.org) — check gdc-uk.org for updated fees and sitting dates.',
      },
      {
        questionEn: 'Does GDC registration require enrolling in a UK university conversion course?',
        answerEn:
          'No — unlike UK pharmacy’s OSPAP diploma, overseas dentists qualify via the GDC’s two-part ORE examination (or LDS RCS where applicable) rather than a mandatory university degree; see our UK Dentistry degree guide if you are a school-leaver seeking a 5-year BDS.',
      },
      {
        questionEn: 'Which English exams satisfy GDC registration rules?',
        answerEn:
          'Candidates commonly present Academic IELTS or OET (Dentistry) meeting the GDC’s strict single-sitting overall and sub-skill minimums within its validity window — verify exact current bands on gdc-uk.org.',
      },
      {
        questionEn: 'Can I use a UK ORE pass to register as a dentist in the Republic of Ireland?',
        answerEn:
          'No — the Republic of Ireland is regulated separately by the Dental Council of Ireland (dentalcouncil.ie/registration/dentists), which runs its own Dental Council Examination.',
      },
      {
        questionEn: 'Can a private manikin coaching academy guarantee an ORE slot or GDC pass?',
        answerEn:
          'No — ORE seat booking and exam grading are controlled exclusively by the GDC and its official exam provider; treat any "guaranteed booking/pass" claim with caution.',
      },
    ],
  },

  'postgraduate-loans-and-funding-uk-and-ireland-explained': {
    descriptionEn:
      'Broader postgraduate funding architecture across the UK and Ireland: GOV.UK Master’s & Doctoral lump-sum loans, UKRI funded PhD studentships (ukri.org), Irish SUSI PG fee contributions (susi.ie), and stacking rules.',
    sections: [
      {
        headingEn: 'How Postgraduate Funding Differs From Split Undergraduate Fee + Maintenance Loans',
        bodyEn:
          'While narrower guides look purely at government Master’s loan eligibility, this wider funding overview maps **how loans, UKRI research council studentships, university bursaries, and Irish SUSI grants fit together** across Master’s and PhD study.\n\nCrucially, unlike undergraduate Student Finance (which pays full regulated tuition directly to the university plus a separate means-tested living loan), UK postgraduate statutory loans (gov.uk/masters-loan, gov.uk/doctoral-loan) pay **one capped non-means-tested contribution** directly to the eligible student across the whole course.',
        bullets: [
          'Single capped course-wide contribution paid to the student — not separate full-tuition + living loans',
          'Distinct statutory rules across Student Finance England, Wales, Northern Ireland, and SAAS Scotland',
          'Distinct schemes for Master’s (gov.uk/masters-loan) vs Doctoral PhD study (gov.uk/doctoral-loan)',
        ],
      },
      {
        headingEn: 'GOV.UK Postgraduate Master’s Loan vs Postgraduate Doctoral Loan',
        bodyEn:
          'Eligible UK home/settled-status residents meeting age, three-year ordinary-residence, prior-qualification (no existing equivalent Master’s or PhD), and full-course rules receive three instalments per academic year paid into their UK bank account to allocate between tuition and rent.\n\nRepayment is income-contingent alongside tax/PAYE under the dedicated **Postgraduate Loan repayment plan** (which carries its own statutory threshold and percentage separate from undergraduate Plan 1/2/4/5 loans — verify live figures on gov.uk/masters-loan and gov.uk/doctoral-loan).',
        bullets: [
          'Separate Master’s Loan (gov.uk/masters-loan) and Doctoral Loan (gov.uk/doctoral-loan) caps updated yearly',
          'Disbursed in instalments directly to your bank account after university registration confirmation',
          'Dedicated Postgraduate Loan income-contingent repayment threshold — check gov.uk before borrowing',
        ],
      },
      {
        headingEn: 'UKRI Doctoral Studentships (ukri.org), Charities & University PG Bursaries',
        bodyEn:
          'Because a statutory Master’s loan often barely covers (or falls short of) high-demand MSc tuition, and because most full-time UK PhD candidates seek **salaried/stipend studentships** rather than self-borrowing, layer non-repayable routes first — notably **UK Research and Innovation (UKRI)** Doctoral Training Partnerships / Centres for Doctoral Training (ukri.org/manage-your-award/support-for-ukri-funded-students/, which cover tuition plus a tax-free annual living stipend, with capped international-student allocations up to UKRI limits).\n\nNote that receiving UKRI Research Council funding normally **disqualifies** you from simultaneously taking out a GOV.UK Postgraduate Doctoral Loan.',
        bullets: [
          'UKRI Research Council PhD studentships (ukri.org) — tuition + annual stipend (cannot be stacked with a UK Doctoral Loan)',
          'University alumni tuition discounts (offered by many institutions to returning graduates — verify per university) and competitive MSc scholarships',
          'Learned-society, charitable-trust, NHS Learning Support (allied-health PG pre-registration), and employer awards',
        ],
      },
      {
        headingEn: 'Republic of Ireland Postgraduate Funding: SUSI Fee Grants (susi.ie) & Research Awards',
        bodyEn:
          'Ireland operates no UK-style universal state Master’s loan: instead, qualifying Irish/EU-resident students meeting strict household-income reckonable thresholds apply to **Student Universal Support Ireland** (susi.ie) for either a flat-rate Postgraduate Fee Contribution or the higher Special Rate of Grant on approved NFQ Level 8–10 courses.\n\nResearch Master’s and PhD candidates in Ireland compete separately for national research-agency fellowships (Taighde Éireann – Research Ireland / legacy IRC and SFI streams) and university doctoral stipends.',
        bullets: [
          'SUSI (susi.ie): means-tested Postgraduate Fee Contribution or Special Rate support on approved Irish courses',
          'Irish Research Master’s & PhDs: competitive national and institutional fee-waiver + stipend fellowships',
          'Verify annual income reckonable bands and SUSI priority closing dates on susi.ie',
        ],
      },
      {
        headingEn: 'Building a Gap-Free Postgraduate Budget & Checking Non-Stacking Clauses',
        bodyEn:
          'Subtract confirmed alumni waivers, scholarships, or SUSI/Master’s-loan instalments from **total tuition + 12 months of rent/living costs**, and inspect non-stacking rules (such as UKRI vs Doctoral Loan exclusions) before enrolling.\n\nThis guide provides general educational information, not regulated financial advice — verify live ceilings and repayment terms on gov.uk/masters-loan, gov.uk/doctoral-loan, ukri.org, and susi.ie.',
        bullets: [
          'Calculate 12-month tuition + rent gap before relying on a capped Master’s contribution',
          'Check public-fund stacking bans (e.g. UKRI studentships vs GOV.UK Doctoral Loans; NHS bursaries vs Master’s Loans)',
          'Confirm residence eligibility — international Student-visa entrants do not qualify for UK/SUSI domestic loans/grants',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why doesn’t a UK Postgraduate Master’s Loan pay my university directly like undergraduate Student Finance?',
        answerEn:
          'GOV.UK’s Postgraduate Master’s Loan (gov.uk/masters-loan) is a single capped contribution paid in instalments to your bank account; if your MSc tuition exceeds the loan cap, you must fund the tuition and living gap yourself.',
      },
      {
        questionEn: 'Can I hold both a UKRI PhD studentship and a GOV.UK Postgraduate Doctoral Loan?',
        answerEn:
          'Generally no — students receiving UKRI Research Council studentship funding (ukri.org) are ineligible for the GOV.UK Postgraduate Doctoral Loan (gov.uk/doctoral-loan); check exact public-funding exclusions on GOV.UK.',
      },
      {
        questionEn: 'Can international students win UKRI-funded PhD studentships in the UK?',
        answerEn:
          'UKRI Doctoral Training Partnerships can allocate a capped percentage of UKRI studentships (ukri.org) to international PhD applicants alongside university tuition-difference waivers; confirm international eligibility per DTP advert.',
      },
      {
        questionEn: 'How does Irish SUSI postgraduate support differ from the UK Master’s Loan?',
        answerEn:
          'SUSI (susi.ie) provides means-tested non-repayable postgraduate fee contributions (and Special Rate grants for the lowest income band) to eligible residents rather than an income-contingent loan.',
      },
      {
        questionEn: 'Do overseas international students on a UK Student visa or Irish Stamp 2 get GOV.UK PG loans or SUSI?',
        answerEn:
          'No — both GOV.UK postgraduate loans and SUSI enforce strict UK/Irish/EU nationality and multi-year ordinary-residence rules, so international visa students use scholarships, UKRI international PhD places, or home-country funding.',
      },
    ],
  },

  // ── Middle East (5 guides) ─────────────────────────────────────────────────
  'degree-equivalency-and-recognition-in-the-gulf': {
    descriptionEn:
      'Academic recognition & equivalency of foreign university degrees across GCC higher-education ministries (UAE MoHESR u.ae/mohesr.gov.ae, Oman MoHERI, Kuwait MoHE): how equivalency differs from consular attestation, Master’s/PhD & licensing triggers.',
    sections: [
      {
        headingEn: 'Academic Recognition (Equivalency) vs Chain-of-Seals Attestation',
        bodyEn:
          'While document-attestation guides cover authenticating signatures and stamps through foreign ministries and embassies, **university degree recognition / equivalency** is a substantive **academic audit** by a Gulf state’s higher-education ministry (such as the UAE’s recognition system on u.ae/en/information-and-services/education/higher-education/recognition-system-for-university-certificates) confirming that your foreign Bachelor’s, Master’s, or PhD meets local higher-education quality, accreditation, and mode-of-study standards.\n\nDepending on your Gulf destination and goal, you may need consular attestation, ministerial degree recognition, or both.',
      },
      {
        headingEn: 'Competent Higher-Education Authorities Across the Six GCC States',
        bodyEn:
          'Each Gulf Cooperation Council state operates its own digital recognition portal and verification partners (such as DataFlow/QuadraBay primary-source checks in the UAE): in the **United Arab Emirates**, university certificate recognition runs under the **Ministry of Higher Education and Scientific Research** (mohesr.gov.ae/en/ and u.ae); in **Oman**, the **Ministry of Higher Education, Research and Innovation** (moheri.gov.om); and in **Kuwait**, the **Ministry of Higher Education** (mohe.edu.kw) — alongside Bahrain’s Higher Education Council, Qatar’s Ministry of Education and Higher Education, and Saudi Arabia’s Ministry of Education.',
      },
      {
        headingEn: 'Three Triggers: Master’s/PhD Admission, Regulated Licensing & Golden/Work Visas',
        bodyEn:
          'You encounter ministerial degree recognition in three distinct Gulf scenarios: (1) enrolling in a CAA/ministry-accredited **Master’s or PhD** in the Gulf using a foreign Bachelor’s degree; (2) applying to **health, engineering, legal, or teaching regulators** that require higher-education recognition alongside primary-source verification; and (3) qualifying for public-sector posts or specialized residence categories (such as graduate/skilled visa tiers in the UAE where u.ae specifies MoHESR recognition).',
      },
      {
        headingEn: 'Core Dossier: Transcripts, Study-Mode Proof & Prior Attestations',
        bodyEn:
          'GCC ministry portals audit how and where you earned credits — not merely the parchment:',
        bullets: [
          'Original Bachelor’s/Master’s/PhD parchment with required home-country and Gulf-embassy/MOFA attestations where specified',
          'Complete semester-by-semester academic transcripts showing credit hours, transfer credits, and study mode (on-campus vs distance)',
          'Certified Arabic or English translations where documents were issued in another language',
          'Primary-source verification authorization (e.g. UAE MoHESR verification partner reference) and passport/ID scans',
        ],
      },
      {
        headingEn: 'Accreditation Lists, Distance-Learning Rules & Non-Guarantee Boundaries',
        bodyEn:
          'Higher-education ministries verify that your home university held statutory accreditation during your years of study and apply specific criteria to online/distance degrees, split-campus franchises, or unaccredited pathways (UAE’s updated recognition system on u.ae, for example, ties verification streams to university ranking/accreditation tiers and specialization).\n\nSecuring a Recognition Certificate confirms academic comparability only — university admission, regulator licensing, and employment remain independent decisions.',
      },
      {
        headingEn: 'Applying Direct on Official Government Portals Only',
        bodyEn:
          'Initiate primary-source verification and ministry recognition weeks ahead of postgraduate intake or visa deadlines directly on u.ae, mohesr.gov.ae/en/, moheri.gov.om, mohe.edu.kw, or your destination’s .gov portal — rejecting any broker claiming "guaranteed instant equivalency".\n\nThis guide provides general factual orientation only, not legal, regulatory, or immigration advice — verify current ministerial equivalency and licensing rules directly on the official portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does MOFA embassy attestation replace MoHESR university degree recognition in the UAE?',
        answerEn:
          'No — consular/MOFA attestation verifies that signatures and seals on your certificate are genuine, whereas UAE MoHESR recognition (u.ae, mohesr.gov.ae/en/) evaluates the academic standing and accreditation of your foreign degree.',
      },
      {
        questionEn: 'Which UAE ministry issues university certificate recognition?',
        answerEn:
          'The UAE Ministry of Higher Education and Scientific Research (mohesr.gov.ae/en/, detailed on u.ae/en/information-and-services/education/higher-education/recognition-system-for-university-certificates), while Oman uses MoHERI (moheri.gov.om) and Kuwait uses MoHE (mohe.edu.kw).',
      },
      {
        questionEn: 'Does a Gulf degree equivalency certificate guarantee clinical or engineering licensure?',
        answerEn:
          'No — health authorities, engineering societies, and postgraduate faculties apply their own exams, experience rules, and GPA gates on top of degree recognition.',
      },
      {
        questionEn: 'Why should I check distance-learning or franchise rules before applying for Gulf equivalency?',
        answerEn:
          'GCC higher-education ministries apply distinct verification rules to online/distance, credit-transfer, and transnational branch degrees — read the live criteria on u.ae, moheri.gov.om, or mohe.edu.kw before paying fees.',
      },
    ],
  },

  'uae-student-visa-guide': {
    descriptionEn:
      'UAE student residence visa guide (u.ae, icp.gov.ae): university vs UAE-resident parent sponsorship, 1-year renewable validity, mandatory 18+ medical fitness test & ICP Emirates ID biometrics, and work-permit rules. Not immigration advice.',
    sections: [
      {
        headingEn: 'Two Sponsorship Routes on u.ae: Accredited Campus vs UAE-Resident Parent',
        bodyEn:
          'Distinct from Qatar’s QF/university sponsorship system, the official UAE Government portal (u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-studying-in-the-uae) defines two sponsorship channels for international university students in the Emirates: sponsorship by the **accredited UAE university or college** admitting you (handled via its Student Affairs / Visa Office across Dubai, Abu Dhabi, Sharjah, Ajman, or RAK), OR sponsorship by a **UAE-resident parent** meeting official parental-sponsorship rules.',
      },
      {
        headingEn: 'Annual Validity & Renewal on Official Continuation-of-Study Proof',
        bodyEn:
          'Standard UAE student residence visas are issued for **one year at a time** and renewed annually upon official continuation-of-study confirmation from your UAE higher-education institution (separate from multi-year Golden Residence tracks for qualifying top performers):',
        bullets: [
          'Visa sponsor: your accredited UAE university/free-zone authority OR a qualifying UAE-resident parent (u.ae)',
          'Standard duration: 1-year residence permit, renewable annually with official enrolment proof',
          'Entry permit issued first so offshore admits can travel into the UAE to complete onshore medical & ID steps',
        ],
      },
      {
        headingEn: 'Onshore Medical Fitness Screening (18+) & ICP Emirates ID Biometrics',
        bodyEn:
          'Entering the UAE on your initial student entry permit triggers three mandatory onshore steps coordinated with the **Federal Authority for Identity, Citizenship, Customs & Port Security** (icp.gov.ae/en/; Dubai campuses coordinate via GDRFA/free-zone channels): passing an official government **medical fitness test** (mandatory for applicants aged 18+; u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/general-provisions-for-the-residence-visa/medical-test), clearing security screening, and completing biometrics for your **Emirates ID** card plus mandatory health insurance.',
        bullets: [
          'Government Preventive Medicine / DHA / SEHA medical fitness blood & chest X-ray test (age 18+)',
          'Federal/emirate security clearance and mandatory student health insurance',
          'Biometric fingerprinting and Emirates ID issuance via ICP (icp.gov.ae/en/)',
        ],
      },
      {
        headingEn: 'Refundable Visa Deposits, Emirate Charges & Official Verification',
        bodyEn:
          'University-sponsored student visas commonly bundle entry-permit, medical-test, Emirates ID, health-insurance, and refundable visa-security deposit items that vary between mainland institutions and Dubai free-zone clusters.\n\nThis guide quotes no fixed dirham fees and constitutes general educational information, not immigration advice — verify current costs and overstay/cancellation rules on u.ae, icp.gov.ae/en/, and your university’s visa handbook.',
      },
      {
        headingEn: 'Work-Permit Authorisation & Maintaining Full-Time Enrolment',
        bodyEn:
          'Holding a UAE student residence visa does **not** automatically authorise off-campus employment: any part-time work or paid internship outside campus requires explicit work-permit/NOC authorisation under UAE labour and free-zone rules alongside maintaining full-time course attendance.\n\nConfirm current student work-permit rules with your university’s career/visa office and u.ae before accepting any role.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can a UAE university sponsor my student residence visa if I have no relatives in the Emirates?',
        answerEn:
          'Yes — per u.ae, accredited UAE universities and colleges sponsor admitted international students directly (while students whose parents reside in the UAE may alternatively check parental sponsorship rules).',
      },
      {
        questionEn: 'What happens after I fly into the UAE on my student entry permit?',
        answerEn:
          'Applicants aged 18 and above complete an official UAE medical fitness test (u.ae), security screening, health-insurance activation, and ICP Emirates ID biometrics (icp.gov.ae/en/) to finalise their residence visa.',
      },
      {
        questionEn: 'Is a standard UAE student visa issued for the entire 4-year degree upfront?',
        answerEn:
          'Standard UAE student residence visas are generally issued for one year at a time and renewed annually against official proof of continued enrolment (u.ae).',
      },
      {
        questionEn: 'Can I work part-time in Dubai or Abu Dhabi on a student visa alone?',
        answerEn:
          'Not without proper UAE labour/free-zone work authorisation and sponsor/university NOC where required — verify live rules on u.ae and icp.gov.ae/en/. General information, not immigration advice.',
      },
    ],
  },

  'uae-golden-visa-outstanding-students-category-explained': {
    descriptionEn:
      'UAE Golden Residence "Outstanding Students" category (u.ae, icp.gov.ae): UAE high-school national toppers vs MoE-classified university cGPA tiers, self-sponsored long-term status, and family sponsorship.',
    sections: [
      {
        headingEn: 'Self-Sponsored Long-Term Golden Residence vs Annual Student Visas',
        bodyEn:
          'While a separate guide covers external global-university graduate tracks, this page focuses specifically on the official **Golden Visa for Outstanding Students** scheme documented on the UAE Government portal (u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-studying-in-the-uae/golden-visa-for-outstanding-students and icp.gov.ae/en/services/golden-visa/).\n\nUnlike a 1-year institution-sponsored student visa, Golden Residence grants qualifying high-performing school leavers and university students a long-term (5- or 10-year per category), **self-sponsored** UAE residency. General information only, not immigration advice — verify live ICP/u.ae thresholds before applying.',
      },
      {
        headingEn: 'Two Statutory Sub-Tracks: UAE High-School Toppers vs Accredited University Students',
        bodyEn:
          'The UAE Government splits the Outstanding Students service on u.ae into two distinct educational levels — secondary school and university:',
        bullets: [
          'High-school topper track: national-level top performers in UAE public or private secondary schools backed by a UAE Ministry of Education recommendation (typically granting a 5-year renewable Golden Visa)',
          'UAE university track: outstanding students/recent graduates from accredited UAE universities meeting strict cumulative GPA bars (typically 10-year Golden Residence on u.ae)',
          'Ministry of Education university classification (Class A vs Class B) governs which exact cGPA cut-off applies on u.ae',
          'Supported by MoE recommendation / accredited graduation certificate and verified academic transcript',
        ],
      },
      {
        headingEn: 'How MoE University Classification (Class A / B) Sets the cGPA Bar',
        bodyEn:
          'On the university track, UAE authorities tie the required cumulative GPA directly to how the UAE Ministry of Education classifies the awarding university (for example distinguishing Class A vs Class B rated UAE universities, alongside graduation-recency windows).\n\nOn the secondary-school track, eligibility hinges on achieving the published national top-percentage threshold in a recognised UAE secondary curriculum plus official Ministry of Education endorsement — confirm current cGPA and percentage numbers directly on u.ae and icp.gov.ae.',
        bullets: [
          'Check your UAE university’s official Ministry of Education A/B classification before comparing your cGPA',
          'Check graduation-recency limits (how recently you graduated when lodging the Golden Visa request)',
          'Secondary-school applicants verify UAE MoE top-performer endorsement criteria on u.ae',
          'All numerical GPA and percentage cut-offs are governed by ICP / u.ae and can be updated officially',
        ],
      },
      {
        headingEn: 'Who Uses This Track (and Family Sponsorship Scope)',
        bodyEn:
          'This category serves high-scoring students graduating from UAE secondary schools or accredited UAE universities who want long-term residence continuity (and, where permitted under u.ae Golden Residence rules, the ability to sponsor eligible family members subject to financial/housing conditions where applicable) without depending on an employer or annual campus sponsor.',
      },
      {
        headingEn: 'Verifying ICP Eligibility Checks Before Submitting Nomination Fees',
        bodyEn:
          'Run ICP’s official Golden Residency eligibility tool on icp.gov.ae/en/services/golden-visa/ (or GDRFA Dubai for Dubai-issued records) and read u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa first.\n\nNo consultancy can guarantee Golden Residence approval — final adjudication rests solely with ICP / UAE immigration authorities.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does the UAE Outstanding Students Golden Visa cover both high-school and university students?',
        answerEn:
          'Yes — u.ae documents a secondary-school national-topper track (with Ministry of Education recommendation) and an accredited-university high-cGPA track (icp.gov.ae/en/services/golden-visa/).',
      },
      {
        questionEn: 'Why does my UAE university’s Ministry of Education rating affect the required GPA?',
        answerEn:
          'Under u.ae rules for UAE universities, the cumulative GPA threshold varies according to whether the Ministry of Education classifies the university in Class A or Class B — check current classifications on u.ae and icp.gov.ae.',
      },
      {
        questionEn: 'Are high-school and university Golden Visas issued for the same number of years?',
        answerEn:
          'u.ae distinguishes 5-year Golden Residence on the outstanding high-school track from 10-year Golden Residence on the university track; confirm live durations and renewal conditions on u.ae and icp.gov.ae.',
      },
      {
        questionEn: 'Does a Golden Residence holder need a university or employer visa sponsor?',
        answerEn:
          'No — UAE Golden Residence is a self-sponsored long-term residence permit (u.ae).',
      },
      {
        questionEn: 'Can a private typing or visa agency guarantee Golden Visa approval?',
        answerEn:
          'No — eligibility verification and issuance rest exclusively with UAE federal/emirate authorities (icp.gov.ae, u.ae). General information only, not immigration advice.',
      },
    ],
  },

  'how-to-get-admission-in-bits-pilani-dubai': {
    descriptionEn:
      'BITS Pilani, Dubai Campus (DIAC) B.E. First Degree admissions (bits-dubai.ac.ae): Class 12 board-merit entry WITHOUT mandatory BITSAT, 60%/50% PCM or PCB rules, IELTS/TOEFL & UAE exemptions, and Sept/Feb intakes.',
    sections: [
      {
        headingEn: 'DIAC Branch Campus of BITS Pilani (bits-dubai.ac.ae)',
        bodyEn:
          'Operating inside **Dubai International Academic City (DIAC)**, **BITS Pilani, Dubai Campus** (bits-dubai.ac.ae/admissions/) is the international constituent campus of Birla Institute of Technology and Science, Pilani — distinct from Manipal Academy of Higher Education’s multi-faculty design/media/business Dubai campus — conferring BITS Pilani B.E., M.E., MBA, and Ph.D. degrees under Dubai’s KHDA / academic free-zone licensing framework.\n\nConfirm current tuition, hostel, and merit-scholarship slabs directly on bits-dubai.ac.ae.',
        bullets: [
          'Constituent international campus of BITS Pilani located in Dubai International Academic City (DIAC)',
          'Administers Dubai-campus B.E., M.E., MBA & Ph.D. admissions locally via admission.bitspilanidubai.ae',
          'Check live dirham tuition and scholarship slabs in the current Admission Bulletin on bits-dubai.ac.ae',
        ],
      },
      {
        headingEn: 'Headline Distinction From Pilani, Goa & Hyderabad: No BITSAT Required for Admission',
        bodyEn:
          'Whereas BITS Pilani’s three Indian campuses (Pilani, K. K. Birla Goa, and Hyderabad) admit B.E. freshmen strictly on **BITSAT** computer-based entrance scores, **BITS Pilani, Dubai Campus does NOT require BITSAT for admission** (bits-dubai.ac.ae/admissions/be/).\n\nDubai B.E. offers are ranked directly on qualifying Grade 12 / A-Level / IB board marks — while an optional BITSAT score (if you took one) unlocks separate BITSAT-linked tuition/hostel scholarship slabs.',
        bullets: [
          'Pilani, Goa & Hyderabad require BITSAT; BITS Pilani Dubai admits on Class 12 / equivalent board merit',
          'Students who skipped BITSAT remain fully eligible to apply for B.E. seats in Dubai',
          'Optional BITSAT scores can still qualify admitted students for dedicated merit fee waivers',
        ],
      },
      {
        headingEn: 'B.E. First Degree 60% Aggregate & 50% Per-Subject PCM / PCB Formula',
        bodyEn:
          'Under bits-dubai.ac.ae/admissions/be/, B.E. First Degree applicants present Grade 12 / GCE A-Levels / IB Diploma or recognised board equivalents (CBSE, ISC, state boards, Cambridge, Edexcel, American, or UAE MoE) with **at least 60% overall aggregate** plus **at least 60% aggregate across Physics, Mathematics, and Chemistry / Biology / Computer Science (and a minimum 50% in each of those three subjects individually)** — with B.E. Biotechnology accepting Physics, Biology, and Chemistry without Mathematics.\n\nApplicants from non-English-medium schools submit **IELTS 6.0** or **TOEFL iBT 61** (with published English-score exemptions for qualifying UAE MoE curriculum students).',
        bullets: [
          'Minimum 60% overall Grade 12 / equivalent aggregate from a recognised board',
          'Minimum 60% aggregate in PCM (or Physics + Maths + Biology/CS) with >= 50% in each subject (PCB allowed for Biotechnology)',
          'Non-English-medium schooling: IELTS 6.0 or TOEFL iBT 61 (check UAE MoE English exemption rules on bits-dubai.ac.ae)',
        ],
      },
      {
        headingEn: 'Filing Online on admission.bitspilanidubai.ae & Merit-List Offers',
        bodyEn:
          'Submit your B.E. application exclusively on the official BITS Dubai portal (**admission.bitspilanidubai.ae**): read the active Admission Bulletin, complete branch preferences, pay the application fee, and upload Grade 12 & Grade 10 mark sheets, passport bio-page, English test report (if non-exempt), and optional BITSAT scorecard.\n\nBITS Dubai compiles board-normalised merit lists and issues branch offers and campus-sponsored UAE student-visa instructions inside the official portal.',
        bullets: [
          'Official online portal: admission.bitspilanidubai.ae (use only bits-dubai.ac.ae & bitspilanidubai.ae domains)',
          'Upload clear scans of Class 10 & Class 12 transcripts, passport, and IELTS/TOEFL or optional BITSAT report',
          'Branch allocation follows qualifying-exam merit across your ranked B.E. preferences',
        ],
      },
      {
        headingEn: 'Autumn (September) & Spring (February) Intakes Plus Onward Degree Recognition',
        bodyEn:
          'Unlike Indian engineering campuses limited to a single July/August intake, BITS Pilani Dubai opens **two annual intakes** — First Semester (September) and Second Semester (February) — alongside Practice School industry internships.\n\nWithin Dubai, the campus is licensed in DIAC under Dubai’s higher-education framework; if you plan postgraduate study, public-sector work, or professional registration in the UAE mainland, India, or a third country, verify onward recognition/equivalency rules directly with the receiving ministry or regulator.',
        bullets: [
          'Two entry windows per year: First Semester (Autumn/September) and Second Semester (Spring/February)',
          'Licensed inside Dubai International Academic City (DIAC) under Dubai’s higher-education framework',
          'Check receiving-authority equivalency rules early if planning mainland UAE public-sector or overseas licensing',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I get B.E. admission at BITS Pilani Dubai without writing BITSAT?',
        answerEn:
          'Yes — BITSAT is not required for admission to BITS Pilani, Dubai Campus (bits-dubai.ac.ae/admissions/be/); admission is based on Grade 12 / equivalent board marks, while optional BITSAT scores count toward merit scholarships.',
      },
      {
        questionEn: 'What Class 12 subject marks are required for B.E. at BITS Dubai?',
        answerEn:
          'Generally at least 60% overall aggregate plus 60% aggregate in Physics, Mathematics, and Chemistry/Biology/Computer Science with at least 50% in each subject individually (Biotechnology accepts PCB without Maths; verify per branch on bits-dubai.ac.ae/admissions/be/).',
      },
      {
        questionEn: 'Does BITS Pilani Dubai have one intake a year or two?',
        answerEn:
          'Two — an Autumn (First Semester) intake and a Spring (Second Semester) intake, each with published deadlines on bits-dubai.ac.ae/admissions/.',
      },
      {
        questionEn: 'Who needs IELTS 6.0 or TOEFL iBT 61 at BITS Pilani Dubai?',
        answerEn:
          'Applicants whose qualifying secondary schooling was not in English typically present IELTS 6.0 or TOEFL iBT 61, subject to published UAE MoE English-mark exemptions on bits-dubai.ac.ae/admissions/be/.',
      },
      {
        questionEn: 'How is the BITS Pilani Dubai degree licensed and recognised?',
        answerEn:
          'The campus operates as a licensed institution in Dubai International Academic City while the degree is awarded by BITS Pilani; verify onward equivalency rules with the relevant ministry or authority in your target country.',
      },
    ],
  },

  'how-academic-free-zones-work-in-dubai': {
    descriptionEn:
      'Regulatory mechanics of Dubai’s education free zones — DIAC & Dubai Knowledge Park (TECOM), KHDA Higher Education Permits & UQAIB quality assurance (khda.gov.ae), and federal MoHESR/CAA coexistence (mohesr.gov.ae, u.ae).',
    sections: [
      {
        headingEn: 'Purpose-Built Education Free Zones in Dubai: DIAC & Dubai Knowledge Park',
        bodyEn:
          'Rather than comparing every mainland vs free-zone campus across the entire GCC, this institutional model guide explains specifically **how Dubai’s dedicated education free zones operate** under Dubai and UAE law (u.ae/en/information-and-services/education).\n\nTwo purpose-built TECOM Group clusters — **Dubai International Academic City (DIAC)** and **Dubai Knowledge Park (DKP)** — act as geographic licensing authorities where international branch universities and private higher-education providers establish physical Dubai campuses.',
        bullets: [],
      },
      {
        headingEn: 'Commercial Free-Zone Licensing vs Home-Campus Transnational Awarding',
        bodyEn:
          'Inside DIAC or Dubai Knowledge Park, the free-zone authority grants the institution its commercial operating licence and purpose-built teaching/residence estate under one roof, enabling UK, Australian, Indian, European, or North American universities to deliver transnational degrees in Dubai without incorporating across multiple municipal jurisdictions.',
        bullets: [
          'Commercial operating licence issued by the geographic free-zone authority (e.g. DIAC or Dubai Knowledge Park)',
          'Concentrates lecture halls, labs, student residences, and free-zone student-visa sponsorship in one hub',
          'Hosts both transnational international branch campuses and Dubai-based institutions',
          'Students apply directly to the university’s Dubai admissions office — never to the free-zone landlord',
        ],
      },
      {
        headingEn: 'KHDA Academic Authorization & UQAIB Home-Campus Parity Review (khda.gov.ae)',
        bodyEn:
          'Commercial registration inside DIAC or DKP is separate from **academic quality regulation**: in the Emirate of Dubai, the **Knowledge and Human Development Authority (KHDA, khda.gov.ae/en)** issues Academic Permits and publishes the official Higher Education Directory.\n\nThrough KHDA’s **University Quality Assurance International Board (UQAIB)**, transnational branch programmes are audited to verify that curriculum, assessment standards, and the final degree parchment match those awarded at the home-country parent university.',
        bullets: [],
      },
      {
        headingEn: 'How Dubai’s KHDA / UQAIB Path Interacts with Federal MoHESR / CAA',
        bodyEn:
          'The UAE runs two coexisting legal frameworks for higher education (khda.gov.ae/en, mohesr.gov.ae/En/Pages/Home.aspx, u.ae/en/information-and-services/education): federal licensure/programme accreditation by the **Commission for Academic Accreditation (CAA)** under **MoHESR** nationwide, and **KHDA / UQAIB** authorization inside Dubai’s free zones (noting that several Dubai free-zone campuses now also hold dual KHDA + federal CAA accreditation, while KHDA-certified degrees are attested within Dubai for Dubai private-sector use).',
        bullets: [
          'Federal nationwide path: Commission for Academic Accreditation (CAA) under MoHESR (mohesr.gov.ae)',
          'Dubai free-zone path: KHDA Academic Permit + UQAIB home-university parity review (khda.gov.ae/en)',
          'Some Dubai free-zone campuses hold KHDA authorization alone while others also hold federal CAA accreditation',
          'Check whether federal MoHESR equivalency/recognition applies if targeting federal/other-emirate public roles',
        ],
      },
      {
        headingEn: 'Three Pre-Application Checks on khda.gov.ae & mohesr.gov.ae',
        bodyEn:
          'Before paying a Dubai campus deposit, search the exact degree title on **khda.gov.ae/en** to confirm an active KHDA Academic Permit, check **mohesr.gov.ae** to see whether the campus/programme also holds federal CAA accreditation (or how MoHESR’s recognition system treats the home university’s award on u.ae), and verify who awards the final degree parchment.',
        bullets: [],
      },
    ],
    faqs: [
      {
        questionEn: 'Who regulates academic quality inside Dubai International Academic City and Knowledge Park?',
        answerEn:
          'Dubai’s Knowledge and Human Development Authority (KHDA, khda.gov.ae/en) regulates private higher education in Dubai’s free zones, using its UQAIB board to verify alignment with home-campus academic standards (separate from or alongside federal MoHESR/CAA status on mohesr.gov.ae).',
      },
      {
        questionEn: 'What is the difference between TECOM (DIAC/DKP) and KHDA?',
        answerEn:
          'DIAC and Dubai Knowledge Park (part of TECOM Group) manage the physical free-zone cluster and commercial operating licences, whereas KHDA (khda.gov.ae/en) is the Dubai government regulator overseeing academic permits and quality assurance.',
      },
      {
        questionEn: 'Do students submit an extra application to DIAC or KHDA to study at a free-zone university?',
        answerEn:
          'No — applicants apply directly to the university’s Dubai campus admissions office (and the campus coordinates free-zone student-visa sponsorship upon enrolment).',
      },
      {
        questionEn: 'Is every institution inside a Dubai education free zone a foreign branch campus?',
        answerEn:
          'While many DIAC and Knowledge Park tenants are transnational branches of overseas universities, Dubai’s free zones also license locally established universities and executive/vocational institutes — check khda.gov.ae/en for each provider’s exact status.',
      },
    ],
  },
};
