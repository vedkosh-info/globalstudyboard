import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 11B (2026-12-07) — USA, Canada & Australia/NZ same-region 0.37–0.39 overlap differentiation (32 guides).
 * Strictly preserves `lastVerified`, Tier-1 `sources`, `sourceUrls`, `audience` tags,
 * and stable `#anchor` IDs while stamping `contentUpdated: '2026-12-07'`.
 */
export const WAVE11B_AMERICAS_ANZ_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── Canada (8 guides) ─────────────────────────────────────────────────────
  'business-and-mba-in-canada': {
    descriptionEn:
      'Undergraduate BCom/BBA commerce schools and MBA/MFin degrees in Canada — direct vs Year-2 entry, GMAC GMAT / ETS GRE waiver checks, April 2026 IRCC co-op study-permit rule, and official verification.',
    sections: [
      {
        headingEn: 'Canadian BCom, BBA, and Bachelor of Management curricula',
        bodyEn:
          'Canadian undergraduate business schools award four-year honours credentials titled Bachelor of Commerce (BCom), Bachelor of Business Administration (BBA), or Bachelor of Management, anchoring years one and two in financial/managerial accounting, corporate finance, micro/macroeconomics, business statistics, marketing, supply-chain operations, and organizational behaviour before upper-year concentrations.\n\nWatch entry timing carefully: many faculties admit high-school seniors directly into Year 1 Commerce, whereas several selective Canadian business schools admit into a pre-business general year and screen into the BCom/BBA cohort only at Year 2 or Year 3 — verify exact admission structure on each school’s calendar.',
      },
      {
        headingEn: 'Full-time, accelerated & executive MBA vs pre-experience Master’s',
        bodyEn:
          'At graduate level, the Canadian Master of Business Administration (MBA) generally expects post-bachelor full-time professional work history (commonly two to five+ years) and runs across 12-month intensive, 16-to-24-month co-op/internship, or part-time executive formats built around case-method seminars, strategy consulting capstones, and leadership labs.\n\nRecent bachelor’s graduates without multi-year work history typically target pre-experience Master of Management (MM), Master of Finance (MFin), or Master of Business Analytics tracks instead; check work-experience minimums, referee rules, and video/live interview stages directly on each business school’s official admissions page.',
      },
      {
        headingEn: 'GMAT (mba.com) and GRE (ets.org) submission vs school-specific waivers',
        bodyEn:
          'Quantitative readiness for Canadian MBA and specialized finance/analytics master’s degrees is frequently benchmarked using the Graduate Management Admission Test (**GMAT**, mba.com/exams/gmat-exam) or **GRE** General Test (ets.org/gre), alongside IELTS/TOEFL/PTE/Duolingo where undergraduate study was not in English.\n\nIndividual faculties publish distinct waiver clauses — for example for CFA/CPA charterholders, high quantitative GPAs from Canadian/recognised STEM or commerce degrees, or senior executive tracks — so verify live test and waiver rules on the target business school’s site before booking an exam.',
        bullets: [
          'GMAT (GMAC) and GRE (ETS) widely accepted across full-time Canadian MBA and MFin cohorts',
          'Conditional waivers vary by school (e.g. CFA levels, CPA designation, or quantitative honours GPA)',
          'Verify current score-reporting codes and waiver eligibility on each faculty’s official page',
        ],
      },
      {
        headingEn: 'Paid business co-op terms and IRCC’s 1 April 2026 work-placement rule',
        bodyEn:
          'Alternating four- or eight-month paid co-op work terms in accounting firms, banks, consumer-goods companies, and consulting practices are a hallmark of many Canadian BCom, BBA, and 20-month MBA tracks.\n\nPer Immigration, Refugees and Citizenship Canada (**canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html**), effective **1 April 2026**, post-secondary international students holding a valid study permit no longer require a separate co-op work permit to complete a mandatory work placement integrated into their academic programme, provided they meet IRCC’s published study-permit conditions. Rules change frequently — this is general information, not immigration advice; verify active IRCC conditions on canada.ca before acting.',
      },
      {
        headingEn: 'CPA / CFA alignment, career realities, and avoiding salary promises',
        bodyEn:
          'Undergraduate BCom/BBA accounting concentrations often map prerequisite courses toward CPA Canada’s Professional Education Program (PEP), while finance streams frequently align coursework with CFA Institute topics; however, professional designations and post-MBA roles in banking, consulting, marketing, or product management require separate exams, recruiting interviews, and labour-market fit.\n\nNo Canadian business degree promises employment or a specific post-graduation salary — consult official school employment reports and Government of Canada labour data directly.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is the GMAT mandatory for every MBA in Canada?',
        answerEn:
          'Many Canadian MBA faculties evaluate GMAT (mba.com) or GRE (ets.org) scores, while offering defined waivers (such as CFA/CPA credentials or strong quantitative GPAs) or executive-track alternatives; check the live admissions page of each target school.',
      },
      {
        questionEn: 'How do Canadian BCom and BBA degrees differ in practice?',
        answerEn:
          'Both are four-year honours undergraduate business degrees covering accounting, finance, marketing, operations, and strategy; whether a university titles its degree BCom or BBA is historical, so compare Year-1 direct entry vs Year-2 delayed entry and co-op schedules instead.',
      },
      {
        questionEn: 'Do international business co-op students still apply for a separate co-op work permit?',
        answerEn:
          'Under IRCC rules effective 1 April 2026 (canada.ca), post-secondary study-permit holders completing a work placement required by their Canadian programme no longer need a separate co-op work permit when meeting IRCC conditions — this is general information, not immigration advice; verify current rules on canada.ca.',
      },
      {
        questionEn: 'Does a Canadian MBA promise post-study management placement?',
        answerEn:
          'No — recruiting outcomes depend on prior industry experience, co-op performance, networking, and hiring cycles, and GSB publishes neither placement promises nor speculative salary figures.',
      },
    ],
  },

  'graduate-funding-in-canada-ta-ra-and-scholarships': {
    descriptionEn:
      'Master’s and PhD funding packages in Canada: thesis vs course-based master’s, unionized TA contracts, PI Tri-Agency RA stipends (NSERC, SSHRC, CIHR), Mitacs Accelerate/Globalink, and IRCC rules.',
    sections: [
      {
        headingEn: 'Thesis-stream funding letters vs self-funded professional Master’s',
        bodyEn:
          'Canadian graduate departments draw a sharp line between **thesis-based research degrees** (MA, MSc, MASc, and PhD) and **course-based / professional Master’s** (such as MEng, MBA, MMgt, or coursework MSc). Doctoral cohorts and many thesis-stream Master’s cohorts receive multi-component departmental funding letters combining base fellowships, Teaching Assistantships (TAs), and supervisor Research Assistantships (RAs), whereas course-based Master’s degrees are predominantly tuition-bearing and self-financed.\n\nRead every written offer letter carefully to separate **committed minimum departmental support** (and whether international tuition differentials are offset) from competitive merit awards.',
      },
      {
        headingEn: 'Unionized Teaching Assistantships (TA) vs supervisor Research Assistantships (RA)',
        bodyEn:
          'A **Teaching Assistantship (TA)** is an hourly employment contract with the university — often governed by a campus graduate-employee collective bargaining agreement setting hourly wages and maximum term hours — covering tutorial instruction, laboratory supervision, proctoring, and marking.\n\nA **Research Assistantship (RA / GRS)** is paid directly out of your thesis supervisor’s external research grant (such as an NSERC Discovery Grant or SSHRC Insight Grant) to support thesis-aligned research. International graduate students performing on-campus TA/RA duties must maintain full-time enrolment and valid IRCC study-permit authorization (**canada.ca/en/immigration-refugees-citizenship/services/study-canada/work.html**) — this is general information, not immigration advice; verify current on-campus work rules on canada.ca.',
      },
      {
        headingEn: 'Evaluating minimum-funding letters, tuition clawbacks & PI grant horizon',
        bodyEn:
          'Before signing a thesis-stream offer, subtract annual international graduate tuition and mandatory campus fees from the headline funding package so you see your **net living stipend** in CAD, and verify how many years (typically 1–2 years for thesis Master’s; 4–5 years for PhD) the department commits to.\n\nBecause RA stipends depend on a Principal Investigator’s active grant cycle, discuss funding continuity, conference travel support, and whether winning an external scholarship tops up or replaces departmental funds before accepting.',
        bullets: [
          'Calculate net CAD living support after deducting international tuition and ancillary/health fees',
          'Separate hourly employment (TA) from tax-exempt/research-grant fellowship components (RA / GRS)',
          'Confirm funding duration (e.g. Years 1–2 MSc vs Years 1–4/5 PhD) and academic-standing renewal rules',
          'Ask prospective thesis advisors directly about multi-year RA grant coverage prior to accepting',
        ],
      },
      {
        headingEn: 'Tri-Agency fellowships (NSERC, SSHRC, CIHR), provincial awards & Mitacs',
        bodyEn:
          'Federal research fellowships run through Canada’s three Tri-Agency councils — **NSERC** (natural sciences & engineering, nserc-crsng.canada.ca), **SSHRC** (social sciences & humanities, sshrc-crsh.canada.ca), and **CIHR** (health research) — alongside harmonized Canada Graduate Research Scholarship tiers and provincial awards (such as Ontario Graduate Scholarships or FRQNT/FRQSC in Quebec); always check citizenship/PR vs international-quota eligibility on each council’s live call.\n\nIn parallel, **Mitacs** (mitacs.ca/programs-resources/programs/) funds paid collaborative industry/non-profit research internships (such as Mitacs Accelerate) open to eligible domestic and international graduate researchers with supervisor and partner-organisation backing.',
      },
      {
        headingEn: 'Aligning departmental stipends with IRCC study-permit proof of funds',
        bodyEn:
          'When applying for a Canadian study permit on **canada.ca**, written departmental funding commitments (official admission + funding letters detailing TA/RA/fellowship CAD amounts) can form part of financial-support documentation alongside personal funds, subject to IRCC’s current cost-of-living thresholds and Provincial Attestation Letter (PAL) exemptions/rules for master’s and doctoral degrees.\n\nRules change frequently — this is general information, not immigration or financial advice; verify current PAL rules, proof-of-funds thresholds, and tuition tables on canada.ca and your university’s School of Graduate Studies website before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do MSc/MASc thesis degrees in Canada offer funding while MEng degrees usually do not?',
        answerEn:
          'Thesis-based MSc/MASc and PhD students generate original research supported by Tri-Agency supervisor grants and departmental TA allocations, whereas course-based MEng and professional master’s degrees are structured as self-funded taught credentials — check each department’s graduate funding page.',
      },
      {
        questionEn: 'How does TA pay differ from an RA stipend at Canadian universities?',
        answerEn:
          'TA income is hourly employment for undergraduate teaching/grading (frequently set by a campus union collective agreement), while RA/GRS support is disbursed from your supervisor’s research grants toward your thesis project.',
      },
      {
        questionEn: 'Do international PhD or thesis Master’s students need a separate work permit for on-campus TA/RA work?',
        answerEn:
          'Eligible full-time study-permit holders verify on-campus employment authorization printed on their study permit per IRCC rules on canada.ca/en/immigration-refugees-citizenship/services/study-canada/work.html — this is general information, not immigration advice.',
      },
      {
        questionEn: 'Are NSERC, SSHRC, and Mitacs open to international graduate students in Canada?',
        answerEn:
          'Many Mitacs collaborative research internships (mitacs.ca) welcome international graduate students enrolled at Canadian partner universities, while federal Tri-Agency awards set distinct citizenship vs international-allocation rules per competition — verify on nserc-crsng.canada.ca and sshrc-crsh.canada.ca.',
      },
      {
        questionEn: 'What does a departmental "funding top-up vs offset" rule mean?',
        answerEn:
          'When you win an internal or external scholarship, some graduate departments add a bonus top-up while reducing part of your base departmental stipend; ask the graduate administrator how external awards adjust your net package.',
      },
    ],
  },

  'olsas-ontario-law-school-application-explained': {
    descriptionEn:
      'OUAC OLSAS guide for Ontario JD law schools (Osgoode, U of T, Ottawa, Queen’s, Western, Windsor, Lakehead, TMU): 4.00 OLSAS GPA conversion, ABS verifiers, LSAT release, and ouac.on.ca deadlines.',
    sections: [
      {
        headingEn: 'Centralized OUAC clearinghouse for all eight Ontario JD faculties',
        bodyEn:
          'Operated by the Ontario Universities’ Application Centre (**ouac.on.ca/guide-application/olsas/**), the **Ontario Law School Application Service (OLSAS)** processes first-year and upper-year Juris Doctor (JD) applications across Ontario’s common-law (and Ottawa civil/dual) faculties through one unified online account.\n\nInstead of mailing duplicate university transcripts and referee forms to each faculty, candidates build one central OLSAS dossier while each selected law school applies its own admission committee holistic or index formula.',
      },
      {
        headingEn: 'Participating Ontario law faculties on OLSAS',
        bodyEn:
          'Inside one OLSAS submission (ouac.on.ca/guide/olsas-about/), applicants tick any combination of Ontario’s participating JD schools — **University of Toronto Faculty of Law**, **Osgoode Hall Law School (York University)**, **University of Ottawa (Common Law / Programme de droit canadien)**, **Queen’s University**, **Western Law**, **University of Windsor (including Dual JD)**, **Bora Laskin Faculty of Law (Lakehead University)**, and **Lincoln Alexander School of Law (Toronto Metropolitan University)**.\n\nEach faculty sets distinct LSAT score cut-offs, last-two-year (L2) vs best-two/three-year (B2/B3) vs cumulative GPA rules, and supplemental video/essay prompts — verify school-specific tabs inside the live OLSAS Guide.',
        bullets: [
          'Eight participating Ontario law schools selectable inside one OLSAS login',
          'Individual faculties weigh CGPA vs L2/B2/B3 GPA and LSAT percentiles independently',
          'Confirm Dual JD, French/bilingual, or Indigenous/integrated-practice streams on ouac.on.ca',
        ],
      },
      {
        headingEn: 'Single transcript intake, CAF references & the OLSAS 4.00 GPA conversion table',
        bodyEn:
          'Applicants arrange official transcripts from **every** undergraduate, graduate, exchange, or college institution ever attended to reach OLSAS directly, and nominate academic/non-academic referees who complete OLSAS’s confidential **Confidential Assessment Form (CAF)** online.\n\nBecause Canadian and foreign universities grade on incompatible scales (percentages, 9-point, 12-point, 4.33, or letter grades), OLSAS converts every undergraduate course mark individually — **course by course**, not from your home transcript’s average — onto the published **OLSAS 4.00 GPA Conversion Scale** before transmitting your academic record to the schools.',
        bullets: [
          'Order official transcripts once to OLSAS for every post-secondary institution attended',
          'Referees upload Confidential Assessment Forms (CAFs) directly through OLSAS links',
          'OLSAS recalculates course-by-course undergraduate marks onto its standardized 4.00 scale',
        ],
      },
      {
        headingEn: 'School-specific Personal Statements + the 32-entry Autobiographical Sketch (ABS)',
        bodyEn:
          'OLSAS separates narrative writing from chronological activity verification. First, you write **school-specific Personal Statements** (plus optional Part B diversity/access statements or TMU/Windsor video/interview supplements) tailored to each chosen faculty’s character-count limit.\n\nSecond, you complete one shared **Autobiographical Sketch (ABS)** cataloguing employment, extracurriculars, community volunteering, research, awards, and other entries since age 16, attaching a reachable **verifier** (name, contact details) to substantiate every factual entry.',
        bullets: [
          'Draft separate Personal Statement essays matching each selected Ontario law school’s exact character cap',
          'Populate the shared Autobiographical Sketch (ABS) with dates, hours, and independent verifiers',
          'Check whether chosen schools (e.g. Lincoln Alexander / TMU) add mandatory online video interviews',
        ],
      },
      {
        headingEn: 'General, Access, Mature & Indigenous admission categories',
        bodyEn:
          'Rather than evaluating every candidate in one undifferentiated pool, Ontario JD faculties maintain distinct admission categories inside OLSAS — typically **General**, **Access / Equity / Discretionary** (where documented medical, financial, systemic, or family barriers affected academic timing or grades), **Mature / Experienced**, and **Indigenous** applicant streams.\n\nSupporting medical/financial documentation for Access categories and community/personal statements for Indigenous streams follow school-by-school instructions on ouac.on.ca/guide/olsas-how-to-apply/.',
        bullets: [
          'General, Access, Mature, and Indigenous categories carry distinct supporting-document rules',
          'Access claims require objective corroborating documentation uploaded per OLSAS instructions',
          'Verify category definitions on each Ontario law school’s official admissions webpage',
        ],
      },
      {
        headingEn: 'Firm November 1 first-year deadline, LSAC LSAT numbers & WES ICAP evaluations',
        bodyEn:
          'First-year Ontario JD applications run on a strict annual autumn deadline (traditionally **early November** on ouac.on.ca — confirm the exact date and 11:59 pm ET cut-off in the live OLSAS calendar), charging an OLSAS base service fee plus a per-law-school choice fee. You enter your **LSAC Account Number** inside OLSAS so Law School Admission Council (**LSAT**) scores (including latest permitted January/November sittings per school) transmit electronically.\n\nDegrees or exchange coursework completed outside Canada and the United States generally require a **World Education Services (WES) Course-by-Course ICAP** evaluation sent directly to OLSAS — confirm exact foreign-transcript exemptions and deadlines on ouac.on.ca.',
        bullets: [
          'Base OUAC OLSAS processing fee + per-faculty selection fee (non-refundable)',
          'Link your LSAC Account Number early and check the latest LSAT sitting month each school accepts',
          'Order WES Course-by-Course ICAP evaluations weeks ahead for undergraduate study outside Canada/USA',
          'Verify the exact annual first-year and upper-year deadlines on ouac.on.ca/guide-application/olsas/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which eight Ontario law schools accept first-year JD applications through OLSAS?',
        answerEn:
          'U of T, Osgoode Hall (York), Ottawa, Queen’s, Western, Windsor, Bora Laskin (Lakehead), and Lincoln Alexander (TMU) all receive first-year JD applications through the single OUAC OLSAS portal (ouac.on.ca).',
      },
      {
        questionEn: 'Why can my OLSAS GPA differ from the GPA printed on my university transcript?',
        answerEn:
          'OLSAS converts each individual undergraduate course grade (rather than your overall university average) using its own published 4.00 conversion table by grading scale, so an A+/A/A- mix can convert differently than on a 4.30 or percentage transcript.',
      },
      {
        questionEn: 'What role do verifiers play on the OLSAS Autobiographical Sketch (ABS)?',
        answerEn:
          'Every employment, volunteer, extracurricular, or award entry on the ABS requires contact details for a person who can confirm your participation and hours if contacted by an Ontario law school.',
      },
      {
        questionEn: 'Does OLSAS administer the LSAT?',
        answerEn:
          'No — you register for and sit the LSAT separately through the Law School Admission Council (LSAC) and enter your LSAC Account Number inside OLSAS so scores release automatically to your selected Ontario schools.',
      },
      {
        questionEn: 'How are undergraduate transcripts from India, the UK, or Europe submitted to OLSAS?',
        answerEn:
          'Transcripts from institutions outside Canada and the USA generally require a WES ICAP Course-by-Course evaluation routed directly to OLSAS alongside English-proficiency evidence where applicable — this is general guidance, not admissions advice; verify exact exemptions on ouac.on.ca.',
      },
      {
        questionEn: 'When should I select the Access or Mature category on OLSAS?',
        answerEn:
          'Select Access when documented barriers (health, disability, financial hardship, caregiving, systemic factors) impacted your academic record, or Mature when meeting a school’s non-traditional work/age definition — verify supporting-document rules per faculty inside OLSAS.',
      },
    ],
  },

  'political-science-and-international-relations-in-canada': {
    descriptionEn:
      'BA Honours in Political Science, International Relations & Public Policy in Canada: 4-year honours vs 3-year major structures, Ottawa/provincial legislative internships & co-op, bilingual options, and Job Bank / IRCC context.',
    sections: [
      {
        headingEn: 'Distinguishing Political Science, International Relations (IR) & Public Policy BAs',
        bodyEn:
          'Across Canadian Arts and Public-Affairs faculties (univcan.ca/about-universities-canada/our-members/), **Political Science** analyses constitutional institutions, elections, political philosophy, and comparative governance; **International Relations (IR) / Global Studies** concentrates on interstate diplomacy, international political economy, security treaties, and multilateral agencies; and **Public Policy / Public Administration** focuses on regulatory design, fiscal budgeting, and programme evaluation.\n\nDepending on the campus, IR sits either as a named concentration inside Political Science or as an interdisciplinary competitive-entry major combining political science, economics, modern history, and language credits.',
        bullets: [
          'Political Science: Canadian federalism/constitutional politics, comparative systems & political theory',
          'International Relations (IR): diplomacy, security studies, trade governance & international law foundations',
          'Public Policy & Administration: quantitative policy evaluation, public finance & regulatory machinery',
        ],
      },
      {
        headingEn: 'Four-year Honours BA vs three-year General BA, thesis seminars & co-op streams',
        bodyEn:
          'Canadian universities differentiate a **four-year Honours BA (120 credits)** from a three-year General/Major BA: the Honours year adds small 4000-level research seminars, quantitative/qualitative research-methods modules, and often an undergraduate **Honours Thesis**, making the four-year Honours BA the standard prerequisite for Canadian MA/MPP/MPPA graduate programmes and competitive JD law-school applications.\n\nSeveral universities (notably in Ottawa, Waterloo, Victoria, and major provincial capitals) embed paid **co-op work terms**, parliamentary/legislative internships, or Model UN/diplomatic simulations — check honours GPA thresholds in the official undergraduate calendar.',
        bullets: [
          'Four-year Honours BA (often with Honours Thesis + quantitative methods) expected for MA/MPP & JD progression',
          'Paid co-op streams placing undergraduates in ministries, NGOs, think tanks, and corporate affairs',
          'French-English bilingual public-affairs options offered at designated bilingual Canadian campuses',
        ],
      },
      {
        headingEn: 'High-leverage joint majors: Economics, Quantitative Methods, Law & Languages',
        bodyEn:
          'Because policy ministries, central banks, and trade consultancies rely heavily on econometrics and data literacy, pairing Political Science or IR with **Economics** (Joint Honours in Political Science & Economics), **Data/Statistical Methods**, **Law & Society**, or **French / another UN working language** substantially widens post-graduation analytical options.\n\nVerify credit overlap caps and second-language proficiency requirements inside your faculty’s official degree planner before Year-2 major declaration.',
      },
      {
        headingEn: 'MPP / MPPA / MA graduate routes, JD law preparation & citizenship rules in public service',
        bodyEn:
          'Graduates enter policy research, NGO/humanitarian programme coordination, government relations, regulatory compliance, trade associations, journalism, or continue into one-to-two-year **Master of Public Policy (MPP)**, **Master of Public Administration (MPA/MPPA)**, international-affairs master’s, or **JD law** degrees (see Government of Canada occupational profiles at jobbank.gc.ca/career-planning/search-job-profile).\n\nNote an important practical boundary for international students: federal diplomatic/foreign-service competitions and security-cleared civil-service appointments prioritize Canadian citizens/permanent residents under statutory public-service rules, whereas private-sector public affairs, NGOs, multilateral bodies, and academic research follow employer and work-permit eligibility — no degree promises a specific career.',
        bullets: [
          'Graduate pathways: MPP, MPA/MPPA, MA International Affairs, or Canadian/overseas JD law school',
          'Private & NGO roles: regulatory affairs, ESG/trade consulting, think tanks, international NGOs',
          'Note statutory citizenship/security-clearance preferences on federal foreign-service & civil-service recruitments',
        ],
      },
      {
        headingEn: 'DLI verification, co-op authorization & IRCC study-permit rules',
        bodyEn:
          'International applicants verify first that their target university holds an active **Designated Learning Institution (DLI)** number eligible for post-graduation pathways on **canada.ca/en/immigration-refugees-citizenship/services/study-canada.html**.\n\nRules governing study permits, Provincial Attestation Letters (PAL), co-op placements, and Post-Graduation Work Permit (PGWP) eligibility change frequently — this is general information, not immigration advice; verify current requirements directly on canada.ca before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is International Relations a separate degree from Political Science at Canadian universities?',
        answerEn:
          'At some Canadian universities IR is an interdisciplinary competitive-entry BA combining political science, economics, history, and languages, while at others it is a concentration inside the Political Science department — check each faculty’s official calendar.',
      },
      {
        questionEn: 'Why should graduate-school or law-school aspirants choose a 4-year Honours BA?',
        answerEn:
          'Canadian MA, MPP/MPA, and PhD admissions routinely require a four-year Honours BA (120 credits) including upper-level seminars and research-methods coursework rather than a three-year General BA.',
      },
      {
        questionEn: 'Can international students work for the Government of Canada after a Political Science BA?',
        answerEn:
          'Federal public-service and foreign-service competitions apply statutory Canadian citizenship/permanent-resident preferences and security clearances, so international graduates commonly look first at NGOs, think tanks, university research, trade associations, and private-sector policy/regulatory teams (subject to valid IRCC work authorization).',
      },
      {
        questionEn: 'Which double majors pair well with Political Science or IR in Canada?',
        answerEn:
          'Joint Honours with Economics, Statistics/Data Analytics, Law & Society, History, or French/modern languages are widely offered across Universities Canada member campuses (univcan.ca).',
      },
    ],
  },

  'prairie-universities-canada-manitoba-saskatchewan': {
    descriptionEn:
      'University of Manitoba (Winnipeg) & University of Saskatchewan (Saskatoon) admissions: direct institutional portals vs ApplyAlberta, University 1 first-year entry, Price Engineering / Asper / Edwards / WCVM, and IRCC PAL rules.',
    sections: [
      {
        headingEn: 'Winnipeg and Saskatoon: U15 public research universities in Manitoba & Saskatchewan',
        bodyEn:
          'Within Canada’s U15 Group of Canadian Research Universities, the **University of Manitoba (UM)** in Winnipeg and the **University of Saskatchewan (USask)** in Saskatoon anchor public doctoral, medical, agricultural, and engineering education across Manitoba and Saskatchewan (distinct from Alberta’s Calgary/Edmonton campuses).\n\nBoth institutions operate multi-faculty Fort Garry (Winnipeg) and Bowl/riverbank (Saskatoon) main campuses with large international cohorts — verify faculty-specific admission averages and seats directly on **umanitoba.ca/admissions** and **admissions.usask.ca**.',
      },
      {
        headingEn: 'University of Manitoba (Winnipeg): Direct Entry vs University 1 (U1)',
        bodyEn:
          'At the **University of Manitoba** (umanitoba.ca/admissions), high-school applicants choose between **Direct Entry** into participating faculties — including the Asper School of Business, Price Faculty of Engineering, Faculty of Science, Faculty of Arts, Agricultural & Food Sciences, and Environmental Design — or **University 1 (U1)**, UM’s flexible first-year transit faculty for students building prerequisite credits toward competitive or Advanced Entry health/professional degrees.\n\nCheck exact country-by-country secondary-grade minimums, Mathematics/Physics/Chemistry prerequisites, co-op streams, and IELTS/TOEFL/Duolingo/PTE scores on umanitoba.ca.',
      },
      {
        headingEn: 'University of Saskatchewan (Saskatoon): Agriculture, Engineering, Edwards & Synchrotron research',
        bodyEn:
          'In Saskatoon, the **University of Saskatchewan** (admissions.usask.ca) houses Arts & Science, the **Edwards School of Business**, Engineering, Agriculture and Bioresources, Kinesiology, Education, Law, Pharmacy & Nutrition, Nursing, Medicine, Dentistry, and the Western College of Veterinary Medicine — alongside national research infrastructure such as the Canadian Light Source synchrotron and VIDO.\n\nWhile Arts & Science, Edwards Business, Engineering, Agriculture, Education, and Kinesiology offer direct high-school entry, clinical health colleges require prior university credits (and some enforce Saskatchewan/Canadian residency restrictions) — verify international seat eligibility on admissions.usask.ca.',
      },
      {
        headingEn: 'Direct UM & USask portals vs Ontario OUAC, BC EPBC & Alberta’s ApplyAlberta',
        bodyEn:
          'Unlike Ontario (OUAC), British Columbia (EducationPlannerBC), or neighbouring Alberta (which routes provincial applications through **applyalberta.ca**), neither Manitoba nor Saskatchewan uses a mandatory province-wide undergraduate clearinghouse for UM or USask.\n\nInstead, international applicants open accounts **directly on UM’s application portal (umanitoba.ca/admissions) and USask’s admissions portal (admissions.usask.ca)**, pay the institutional CAD application fee, upload secondary/post-secondary transcripts, and arrange official test-agency English scores ahead of Fall (September) — or selected Winter (January) / Spring — closing dates.',
        bullets: [
          'Manitoba (UM) & Saskatchewan (USask): apply directly on umanitoba.ca/admissions and admissions.usask.ca',
          'Neighbouring Alberta uses ApplyAlberta (applyalberta.ca); Ontario uses OUAC; BC uses EducationPlannerBC',
          'Verify whether your chosen faculty admits only for September (Fall) or also opens January (Winter) seats',
        ],
      },
      {
        headingEn: 'Program-tiered CAD tuition (students.usask.ca), winter preparedness & IRCC PAL / study permits',
        bodyEn:
          'Both UM and USask bill international undergraduate tuition by **faculty tuition category / credit unit** (consult **students.usask.ca/money/tuition.php** and UM’s fee schedules rather than outdated third-party blogs), paired with campus health-insurance plans and cold-continental winter clothing budgets for Winnipeg and Saskatoon.\n\nAdmitted international undergraduates normally require a Manitoba or Saskatchewan **Provincial Attestation Letter (PAL)** coordinated after paying the university tuition deposit to file an **IRCC study permit** on canada.ca (graduate Master’s/PhD exemptions follow federal IRCC rules). Rules change frequently — this is general information, not immigration advice; verify current IRCC study-permit and PGWP criteria on canada.ca before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do Manitoba and Saskatchewan use ApplyAlberta or OUAC for university admissions?',
        answerEn:
          'No — ApplyAlberta covers Alberta institutions and OUAC covers Ontario; applicants to the University of Manitoba and University of Saskatchewan apply directly through umanitoba.ca/admissions and admissions.usask.ca.',
      },
      {
        questionEn: 'What is University 1 (U1) at the University of Manitoba?',
        answerEn:
          'University 1 is UM’s flexible Year-1 entry option allowing freshmen who either narrowly miss Direct Entry faculty cut-offs or want to test multiple disciplines to complete 24–30 credit hours toward Year-2 transit or Advanced Entry programmes (umanitoba.ca/admissions).',
      },
      {
        questionEn: 'Where do I verify official international tuition rates for USask and UManitoba?',
        answerEn:
          'USask publishes per-credit international tuition categories on students.usask.ca/money/tuition.php and UM publishes faculty fee tables on umanitoba.ca; rates update every academic year.',
      },
      {
        questionEn: 'Can international students enter Medicine, Veterinary Medicine, or Dentistry at USask or UM?',
        answerEn:
          'Many clinical first-professional health seats at provincial Prairie medical/veterinary/dental faculties restrict admission to Canadian citizens/permanent residents or provincial residents — always check citizenship eligibility on admissions.usask.ca and umanitoba.ca before taking prerequisite credits.',
      },
    ],
  },

  'provincial-health-coverage-for-students-in-canada': {
    descriptionEn:
      'Provincial public health plans vs mandatory campus insurance in Canada: BC MSP (monthly International Student Health Fee & 3-month wait), Ontario OHIP exclusion & UHIP, Alberta AHCIP / Saskatchewan / Manitoba rules, and official health-ministry links.',
    sections: [
      {
        headingEn: 'Thirteen separate provincial/territorial health ministries — zero federal student card',
        bodyEn:
          'Under Canada’s constitutional division of powers (**canada.ca/en/immigration-refugees-citizenship/services/settle-canada/health-care.html**), public hospital and physician insurance is administered independently by each of the ten provinces and three territories rather than through a single federal health card.\n\nConsequently, crossing a provincial border changes your entire student-insurance setup: some provinces enrol qualifying study-permit holders into the provincial public plan (sometimes with a monthly international-student levy and an arrival waiting window), whereas others exclude international students from public coverage altogether and mandate university/college group policies. This is general information, not financial or legal advice — verify active eligibility on your destination province’s health-ministry website.',
      },
      {
        headingEn: 'Public-plan provinces: BC Medical Services Plan (MSP) & waiting-period bridge cover',
        bodyEn:
          'In **British Columbia**, international students holding a study permit valid for six months or longer are legally required to apply for BC’s **Medical Services Plan (MSP)** (**www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp**), which bills international K–12 and post-secondary study-permit holders a statutory monthly **International Student Health Fee** via Revenue Services of BC.\n\nCrucially, BC MSP imposes a **coverage waiting period** (ordinarily the balance of the month of arrival in BC plus two full calendar months), so BC institutions automatically enrol new arrivals in temporary private bridge policies (such as iMED) for their first three months. Other provinces (such as Alberta’s AHCIP or Saskatchewan’s Health Card for qualifying permit lengths, whereas Manitoba ended public international-student coverage in favour of campus plans) update student rules periodically — verify your exact province’s official ministry page.',
        bullets: [
          'BC MSP (gov.bc.ca): mandatory application upon arrival for study permits of 6+ months; monthly International Student Health Fee applies',
          'Bridge insurance (e.g. campus iMED) is essential during BC MSP’s arrival-month + 2-month statutory waiting window',
          'Check Alberta, Saskatchewan, Atlantic, or Quebec RAMQ bilateral-agreement rules directly on provincial government sites',
        ],
      },
      {
        headingEn: 'Campus-plan provinces: Ontario OHIP exclusion, UHIP & college group policies',
        bodyEn:
          'In **Ontario**, the **Ontario Health Insurance Plan (OHIP)** (**ontario.ca/page/apply-ohip-and-get-health-card**) generally **does not cover international study-permit holders**.\n\nTo prevent uninsured hospital bills, participating Ontario universities automatically charge and enrol international students and accompanying dependants in the **University Health Insurance Plan (UHIP)**, while Ontario public colleges and non-UHIP campuses mandate equivalent private group plans (such as Guard.me or Morcare) billed directly on your tuition invoice.',
      },
      {
        headingEn: 'Day-one arrival checklist: bridge policies, provincial applications & dependants',
        bodyEn:
          'Uninsured emergency-room or inpatient care in Canadian hospitals costs thousands of dollars per day, so complete three steps immediately upon landing in your study province:',
        bullets: [
          'Ensure travel/campus bridge coverage covers the exact flight date you land in Canada (never wait until orientation week)',
          'Submit your provincial health-card application (e.g. BC MSP online with study-permit scan) during Week 1 so any statutory waiting clock starts immediately',
          'Download your UHIP or college insurance e-card, verify clinic direct-billing lists, and register accompanying spouse/children within the strict 30-day dependant add-on window',
          'Update your provincial health card whenever you extend your IRCC study permit or switch to a PGWP',
        ],
      },
      {
        headingEn: 'Extended health & dental union plans (prescriptions, vision, dental, ambulance)',
        bodyEn:
          'Even after BC MSP, Alberta/Saskatchewan public cards, or Ontario UHIP activate, baseline plans cover **medically necessary physician and hospital care** — they generally **exclude** routine dental work, prescription outpatient drugs, eye exams/eyeglasses, and counseling.\n\nAt most Canadian universities and colleges, the undergraduate or graduate **student union** automatically bills a supplementary **Extended Health & Dental Plan** covering percentage reimbursements on prescriptions, dental cleanings, vision, and paramedical care — check opt-in/opt-out windows on your campus union portal and verify all rules officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are international students studying in Toronto, Ottawa, or Waterloo eligible for OHIP?',
        answerEn:
          'Generally no — Ontario’s public OHIP (ontario.ca/page/apply-ohip-and-get-health-card) excludes international students, so Ontario universities mandate UHIP and Ontario public colleges mandate approved private campus plans.',
      },
      {
        questionEn: 'How long is the BC Medical Services Plan (MSP) waiting period for newly arrived students?',
        answerEn:
          'Under BC MSP rules (gov.bc.ca), coverage typically starts after the remainder of your arrival month plus two full calendar months, during which you must carry private/campus bridge insurance — confirm current MSP rules and monthly International Student Health Fee rates officially.',
      },
      {
        questionEn: 'Is BC MSP free for international study-permit holders?',
        answerEn:
          'No — while BC MSP eliminated premiums for domestic residents, British Columbia charges international students on study permits a monthly International Student Health Fee billed separately from university tuition (verify the current rate on gov.bc.ca).',
      },
      {
        questionEn: 'Do UHIP or provincial cards pay for dental fillings, eyeglasses, and prescriptions?',
        answerEn:
          'Baseline provincial plans and UHIP cover medically necessary doctor and hospital care rather than routine dental, vision, or outpatient prescriptions; those extras are typically covered through your student union’s supplementary Extended Health & Dental Plan.',
      },
      {
        questionEn: 'What happens to my provincial health card if my study permit expires?',
        answerEn:
          'Provincial health cards expire alongside your IRCC study permit; whenever you renew a study permit or receive a Post-Graduation Work Permit, you must upload the new permit to renew provincial coverage.',
      },
    ],
  },

  'study-in-canada-vs-australia': {
    descriptionEn:
      'Neutral statutory comparison of studying in Canada vs Australia: provincial DLI + PAL + IRCC study permit vs federal CRICOS/AQF + CoE + Home Affairs Subclass 500, co-op, OSHC vs provincial health, and PGWP vs Subclass 485.',
    sections: [
      {
        headingEn: 'Comparing two regulated Commonwealth frameworks on statutory facts',
        bodyEn:
          'Canada (**canada.ca**) and Australia (**immi.homeaffairs.gov.au**) both educate large English-medium international cohorts, yet they regulate universities, student visas, health cover, and post-study work through sharply different legal machinery.\n\nThis comparison declares no overall "winner" and constitutes general factual orientation rather than legal or immigration advice — because both Ottawa (IRCC) and Canberra (Department of Home Affairs) have enacted major policy updates across 2024–2026, verify every active threshold on the two official government portals before applying.',
      },
      {
        headingEn: 'Academic calendars, hemispheres & provincial DLI vs national CRICOS/AQF oversight',
        bodyEn:
          'Canada has no federal ministry of education: each **province** charters its own universities and public colleges (commonly four-year Honours Bachelor’s, 1–2 year Master’s, and 2–3 year college diplomas) on a Northern Hemisphere calendar starting mainly in **September (Fall)** and **January (Winter)**.\n\nAustralia regulates qualifications nationally under the 10-level **Australian Qualifications Framework (AQF)** and registers every course open to overseas visa holders on the federal **CRICOS** register (commonly three-year Bachelor’s, four-year Honours/Engineering, and 1.5–2 year Master’s) on a Southern Hemisphere calendar starting mainly in **February/March (Semester 1)** and **July (Semester 2)**.',
        bullets: [
          'Canada: provincial oversight + IRCC Designated Learning Institution (DLI) list; main intakes September & January',
          'Australia: federal AQF levels + mandatory CRICOS course registration; main intakes February/March & July',
          'Compare exact degree duration (e.g. 4-yr Canadian Honours BA/BSc vs 3-yr Australian Bachelor + optional Honours year)',
        ],
      },
      {
        headingEn: 'IRCC Study Permit (LOA + PAL) vs Australian Subclass 500 (CoE + Genuine Student)',
        bodyEn:
          'For **Canada** (**canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html**), applicants secure a Letter of Acceptance from a **DLI**, obtain a **Provincial or Territorial Attestation Letter (PAL/TAL)** where required under federal intake caps, document IRCC’s cost-of-living + tuition funds, and apply online to IRCC.\n\nFor **Australia** (**immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500**), applicants accept an offer and pay a deposit to receive an electronic **Confirmation of Enrolment (CoE)** for a CRICOS course, arrange policy-length **Overseas Student Health Cover (OSHC)** upfront, answer **Genuine Student (GS)** prompts, meet Home Affairs English and AUD financial-capacity bars, and lodge **Subclass 500** inside ImmiAccount. Verify both portals directly before acting.',
        bullets: [
          'Canada (IRCC): DLI Letter of Acceptance + PAL/TAL (where applicable) + IRCC financial proof',
          'Australia (Home Affairs): CRICOS Confirmation of Enrolment (CoE) + upfront OSHC + Genuine Student (GS) responses in ImmiAccount',
          'Neither study permit nor Subclass 500 visa is automatic — check current processing times officially',
        ],
      },
      {
        headingEn: 'Comparing CAD vs AUD total degree budgets and health-cover rules',
        bodyEn:
          'Rather than comparing raw CAD and AUD tuition numbers out of context, calculate **total multi-year cost** = (annual international tuition × exact years of degree) + city rent/living + mandatory health insurance.\n\nNote how health cover differs: Australia requires buying **OSHC** for the entire planned visa length before lodging Subclass 500, whereas Canada splits health coverage province by province (provincial plans like BC MSP vs mandatory campus plans like Ontario UHIP billed per academic year). Check live CAD/AUD financial-capacity floors on canada.ca and immi.homeaffairs.gov.au.',
      },
      {
        headingEn: 'In-study work caps & PGWP (Canada) vs Temporary Graduate Subclass 485 (Australia)',
        bodyEn:
          'In **Canada**, off-campus work-hour limits during regular academic sessions and eligibility for the **Post-Graduation Work Permit (PGWP)** are set by IRCC — note that PGWP eligibility depends on attending a **PGWP-eligible DLI**, meeting IRCC language-test benchmarks, and (for non-degree/college tracks where applicable) alignment with IRCC’s eligible field-of-study rules.\n\nIn **Australia**, Subclass 500 Condition 8105 caps work hours per **fortnight** while your course is in session, and post-study **Temporary Graduate visa (Subclass 485)** streams set strict age ceilings, Australian Study Requirement rules, and English thresholds. Neither country promises permanent residence — verify active rules on canada.ca and immi.homeaffairs.gov.au.',
        bullets: [
          'Canada: weekly off-campus term-time cap + PGWP tied to DLI status, IRCC language scores & programme rules (canada.ca)',
          'Australia: fortnightly term-time work cap (Condition 8105) + Subclass 485 age/English/study rules (immi.homeaffairs.gov.au)',
          'Rules change frequently — treat all visa/work summaries as orientation, never immigration advice',
        ],
      },
      {
        headingEn: 'Practical side-by-side checklist to finalize your shortlist',
        bodyEn:
          'Line up two or three specific admitted/target courses in each country across five concrete variables — intake month (Sept vs Feb), degree length (3 vs 4 years, 1 vs 2-year Master’s), integrated co-op/WIL availability, city climate and housing market, and total CAD vs AUD cost verified on official university fee schedules — before committing deposits.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do intake months differ when applying to Canada and Australia at the same time?',
        answerEn:
          'Canada’s primary academic year begins in September (with smaller January intakes), whereas Australia’s primary academic year begins in February/March (with a large July Semester 2 intake).',
      },
      {
        questionEn: 'Do English test rules differ between university admission and visa filing in Australia and Canada?',
        answerEn:
          'Yes — Australian Subclass 500 visas enforce Home Affairs’ own approved test list (excluding online at-home tests), and Canadian PGWP/visa categories carry specific IRCC language rules alongside university admission bands; verify on both university and government portals.',
      },
      {
        questionEn: 'How are term-time student work hours measured differently in Canada and Australia?',
        answerEn:
          'Canada’s IRCC defines off-campus student work limits per week during regular academic sessions, whereas Australia’s Home Affairs Condition 8105 counts permitted work hours per fortnight while your course is in session — verify current hour caps on canada.ca and immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Does graduating from a Canadian DLI or Australian CRICOS course promise permanent residence?',
        answerEn:
          'No. Post-study work visas (Canada PGWP; Australia Subclass 485) and skilled-migration points systems are separate government processes whose age, language, occupation, and institution criteria change regularly.',
      },
    ],
  },

  'studying-in-ontario-guide': {
    descriptionEn:
      'Studying in Ontario, Canada: public universities via OUAC (ouac.on.ca) vs 24 public colleges via ontariocolleges.ca, OSAP residency rules, UHIP health cover, and IRCC PAL + federal study permits.',
    sections: [
      {
        headingEn: 'Ontario’s university and public-college corridors from Ottawa to Windsor',
        bodyEn:
          'Home to Ottawa (Canada’s federal capital) and Toronto (Ontario’s provincial capital), Ontario hosts Canada’s largest concentration of English- and bilingual French-English public universities and colleges — stretching across the Greater Toronto Area, Ottawa, Waterloo-Kitchener, Hamilton, Kingston, London, Windsor, St. Catharines, Sudbury, and Thunder Bay.\n\nThis guide explains Ontario’s dual application portals (**ouac.on.ca** and **ontariocolleges.ca**), domestic **OSAP** limits, and how provincial **PAL** allocations connect to federal **IRCC** study permits without ranking provinces against one another.',
      },
      {
        headingEn: 'Public degree-granting universities vs Ontario’s 24 Colleges of Applied Arts & Technology',
        bodyEn:
          'Ontario’s public post-secondary system divides cleanly into two statutory sectors: **public universities** (conferring 3- and 4-year Honours Bachelor’s, Master’s, PhD, and MD/JD/BEd degrees) and **24 public Colleges of Applied Arts and Technology / Institutes of Technology** (conferring 1-year Ontario College Certificates, 2-year Diplomas, 3-year Advanced Diplomas, 4-year Honours Bachelor’s degrees, and 1–2 year Ontario College Graduate Certificates).\n\nIf you consult external rankings (such as QS, THE, or Maclean’s), remember those reflect private publisher methodologies rather than Ontario Ministry of Colleges and Universities classifications; for international students, always verify **PGWP-eligibility per DLI and programme** on canada.ca.',
        bullets: [
          'Ontario public universities: Honours Bachelor’s, Master’s, Doctoral & regulated professional degrees',
          'Ontario public colleges: Ontario College Diplomas, Advanced Diplomas, Applied Bachelor’s & Graduate Certificates',
          'Check public-college vs private-partner campus status carefully on IRCC’s DLI list (canada.ca)',
        ],
      },
      {
        headingEn: 'Two centralized Ontario portals: OUAC (universities) vs ontariocolleges.ca (colleges)',
        bodyEn:
          'Undergraduate applicants to Ontario’s public universities apply through the **Ontario Universities’ Application Centre (ouac.on.ca)** — submitting one centralized profile, selecting multiple Ontario university programme codes, and completing school-specific supplemental portals (such as Waterloo AIF or Toronto/McMaster/Western supplements) afterwards.\n\nDomestic applicants to Ontario’s 24 public colleges use **ontariocolleges.ca**, whereas **international applicants to Ontario public colleges** frequently apply through a separate **OCA International / direct college international portal** specified on each college’s website; graduate Master’s/PhD applicants apply directly to each university’s School of Graduate Studies.',
      },
      {
        headingEn: 'Deregulated/tiered tuition, OSAP resident scope (ontario.ca) & UHIP insurance',
        bodyEn:
          'Ontario tuition varies sharply between regulated domestic arts/science caps, higher domestic engineering/commerce/computer-science tiers, and deregulated international schedules — look up exact per-term CAD tables on each institution’s Student Accounts site.\n\nOn the provincial aid side, the **Ontario Student Assistance Program (OSAP, ontario.ca/page/osap-ontario-student-assistance-program)** is restricted to **Canadian citizens, permanent residents, and protected persons meeting Ontario residency rules** (international study-permit holders are ineligible for OSAP and also excluded from public OHIP, joining **UHIP** or mandatory college insurance instead).',
      },
      {
        headingEn: 'Ontario Provincial Attestation Letters (PAL) + federal IRCC study permits',
        bodyEn:
          'Admission is decided by the Ontario university or college, whereas legal permission to study in Canada is decided federally by **Immigration, Refugees and Citizenship Canada (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html)**.\n\nUnder federal study-permit intake caps, most international undergraduate and college applicants admitted to an Ontario DLI must first obtain an **Ontario Provincial Attestation Letter (PAL)** requested through the admitting institution (typically after paying the tuition deposit) before submitting their IRCC study-permit application. Rules change frequently — this is general information, not immigration advice; verify current PAL exemptions and IRCC rules on canada.ca before acting.',
        bullets: [
          'Step 1 (Institutional): OUAC / direct admission offer + deposit → Ontario Provincial Attestation Letter (PAL) where required',
          'Step 2 (Federal): IRCC online study-permit application with LOA, PAL, and financial proof on canada.ca',
          'Verify public-private college partnership exclusions on IRCC’s DLI table before paying deposits',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do I use OUAC versus ontariocolleges.ca or a direct university portal?',
        answerEn:
          'Use ouac.on.ca for undergraduate admission to Ontario public universities; check ontariocolleges.ca vs each college’s dedicated international portal for Ontario’s 24 public colleges; and apply directly to each university’s graduate school for Master’s and PhD degrees.',
      },
      {
        questionEn: 'What is an Ontario College Graduate Certificate compared with a university Master’s degree?',
        answerEn:
          'An Ontario College Graduate Certificate is a 1-to-2-year applied post-bachelor credential awarded by an Ontario public college, distinct from a university Master’s degree (check IRCC PGWP and PAL rules for each credential type on canada.ca).',
      },
      {
        questionEn: 'Are international students on study permits eligible for OSAP in Ontario?',
        answerEn:
          'No — OSAP (ontario.ca/page/osap-ontario-student-assistance-program) is limited to eligible Canadian citizens, permanent residents, and protected persons who meet Ontario residency criteria.',
      },
      {
        questionEn: 'How do Ontario Provincial Attestation Letters (PALs) connect to the IRCC study permit?',
        answerEn:
          'Your admitting Ontario DLI requests your Ontario PAL under its provincial allocation (commonly after offer acceptance/deposit), and you attach that PAL to your federal IRCC study-permit filing on canada.ca — verify current PAL exemptions on canada.ca.',
      },
    ],
  },

  // ── USA (16 guides) ───────────────────────────────────────────────────────
  'college-of-charleston-admission-guide': {
    descriptionEn:
      'College of Charleston (CofC) downtown South Carolina admissions: Common App & CofC portal ED/EA/RD rounds, Grice Marine Lab & Systems/Electrical Engineering, SC LIFE/Palmetto scholarships, and F-1 visas.',
    sections: [
      {
        headingEn: 'Peninsula Charleston schools, Grice Marine Lab & ED / EA / RD freshman review',
        bodyEn:
          'Set across historic peninsula Charleston, South Carolina (charleston.edu), the **College of Charleston (CofC)** blends a public liberal-arts and sciences core with specialized divisions including the **School of Engineering, Computing, and Mathematics** (Systems Engineering, Electrical Engineering, Computer Science, Data Science), the **School of Natural and Environmental Sciences** (anchored by the Grice Marine Laboratory on James Island), the **School of Business**, Languages/Cultures/World Affairs, Humanities & Social Sciences, the Arts, Health Sciences, and Education.\n\nIncoming freshmen submit either the Common App or CofC’s institutional application across binding Early Decision, non-binding Early Action, or Regular Decision under CofC’s test-optional SAT/ACT policy (with optional separate review for the CofC Honors College).',
      },
      {
        headingEn: 'South Carolina in-state vs non-resident billing, Palmetto/LIFE/HOPE & FAFSA',
        bodyEn:
          'CofC’s Treasurer and Financial Aid offices (charleston.edu/cost-aid/index.php) maintain distinct South Carolina resident and out-of-state undergraduate schedules. Eligible in-state graduates combine state **Palmetto Fellows, LIFE, and South Carolina HOPE** awards (including STEM enhancements where eligible), while out-of-state freshmen applying by priority deadlines are screened automatically for institutional merit scholarships.\n\nU.S. citizens and eligible non-citizens file the **FAFSA** (usa.gov/fafsa) for federal Pell Grants, Direct Loans, and CofC institutional aid — verify current South Carolina residency and priority deadlines on charleston.edu.',
      },
      {
        headingEn: 'University of Charleston, S.C. Graduate School degrees & certificates',
        bodyEn:
          'Postgraduate study is administered through the **Graduate School of the University of Charleston, S.C.**, conferring master’s degrees and graduate certificates in Marine Biology, Environmental and Sustainability Studies, Data Science and Analytics, Accountancy, MBA, Historic Preservation (jointly with Clemson), Public Administration, and Teaching, each filed online against programme-specific deadlines.',
        sourceUrls: ['https://charleston.edu/academics/colleges-schools/index.php'],
      },
      {
        headingEn: 'Center for International Education I-20 issuance & English exam options',
        bodyEn:
          'Non-U.S. freshmen and transfers apply via the Common App or CofC portal (charleston.edu/admission/apply/international/index.php), providing evaluated foreign secondary/college records and English-proficiency results from **TOEFL iBT**, **IELTS Academic**, or the **Duolingo English Test**.\n\nAdmitted students submit certified bank/sponsor statements to CofC’s **Center for International Education** for SEVIS Form I-20 issuance ahead of F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify current deadlines and SEVIS rules on charleston.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does the College of Charleston require SAT or ACT scores for Early Action or Regular Decision?',
        answerEn:
          'No — CofC operates a test-optional first-year admission policy across both the Common App and its institutional portal (charleston.edu/admission/index.php).',
      },
      {
        questionEn: 'Which English exams satisfy international undergraduate admission at CofC?',
        answerEn:
          'CofC accepts official TOEFL iBT, IELTS Academic, and Duolingo English Test scores on charleston.edu/admission/apply/international/index.php.',
      },
    ],
  },

  'grinnell-college-admission-guide': {
    descriptionEn:
      'Grinnell College (Iowa) BA admissions: First-Year Tutorial & individually advised open curriculum, $0-fee Common App / QuestBridge ED I, ED II & RD, no-loan domestic aid, and need-aware international F-1 entry.',
    sections: [
      {
        headingEn: 'First-Year Tutorial, individually advised BA curriculum & $0-fee Common App / QuestBridge',
        bodyEn:
          'In Grinnell, Iowa (grinnell.edu), **Grinnell College** replaces distribution checklists with an **individually advised curriculum**: aside from the writing-intensive **First-Year Tutorial** (whose professor becomes your initial academic advisor) and your chosen departmental major, every student co-designs an individual four-year Bachelor of Arts course plan across Science (Computer Science, Biological Chemistry, Mathematics/Statistics, Physics, Psychology), Social Studies (Economics, Political Science, Sociology), and Humanities.\n\nFirst-year candidates apply **free of any application fee** through the Common App or QuestBridge under binding **Early Decision I**, binding **Early Decision II**, or **Regular Decision**, with SAT/ACT submission optional (grinnell.edu/admission/apply/first-year/requirements).',
      },
      {
        headingEn: 'No-loan 100%-need-met domestic financial aid via FAFSA + CSS Profile',
        bodyEn:
          'As a private residential college, Grinnell bills one comprehensive tuition, room, and board schedule regardless of state residency. For U.S. citizens and permanent residents, admission review is **need-blind**, and Grinnell meets **100% of demonstrated institutional need exclusively with grants and campus work-study — packaging zero student loans** (alongside separate merit scholarship consideration).\n\nDomestic aid applicants submit both the **FAFSA** (usa.gov/fafsa) and the **CSS Profile** by their round’s financial-aid deadline — verify current filing dates on grinnell.edu/admission/financial-aid.',
      },
      {
        headingEn: '100% undergraduate BA campus, Mentored Advanced Projects & 3-2 Engineering',
        bodyEn:
          'Because Grinnell operates zero graduate or professional schools, research laboratories, **Mentored Advanced Projects (MAPs)**, and Center for Careers, Life, and Service fellowships are reserved wholly for BA undergraduates; students seeking an engineering B.S. can pair a Grinnell BA with cooperative **3-2 engineering** partner universities, while transfer students matriculate in the autumn semester.',
      },
      {
        headingEn: 'Need-aware international aid, four accepted English exams & Form I-20',
        bodyEn:
          'Non-U.S. citizens apply free via Common App or QuestBridge (grinnell.edu/admission/apply/international), submitting secondary school transcripts and — when secondary instruction was not primarily in English — **TOEFL iBT**, **IELTS Academic**, **Duolingo English Test**, or **Cambridge C1 Advanced** scores. International admission is **need-aware** (CSS Profile required at the time of application if requesting Grinnell institutional grant aid, as international admits cannot add aid requests post-enrolment).\n\nEnrolling international students verify funding to receive SEVIS Form I-20 for F-1 consular interviews. Rules change frequently — this is general information, not immigration advice; verify current dates and SEVIS rules on grinnell.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Grinnell College offer master’s degrees or graduate assistantships?',
        answerEn:
          'No — Grinnell is an exclusively undergraduate residential college awarding solely the four-year Bachelor of Arts (BA) degree (grinnell.edu/academics/majors-concentrations).',
      },
      {
        questionEn: 'Which four English-proficiency exams are accepted for international applicants at Grinnell?',
        answerEn:
          'Grinnell lists TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced on grinnell.edu/admission/apply/international.',
      },
    ],
  },

  'hawaii-pacific-university-admission-guide': {
    descriptionEn:
      'Hawaiʻi Pacific University (HPU) admissions at Aloha Tower (Honolulu) & Makapuʻu Oceanic Institute: Nursing, Marine Science, Associate-to-Doctorate (DPT/OTD/DNP) pathways, private merit tiers, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Aloha Tower waterfront campus, Makapuʻu Oceanic Institute & freshman entry',
        bodyEn:
          'Anchored along Honolulu Harbor at **Aloha Tower Marketplace** on Oʻahu — paired with coastal marine-science laboratories at the **Oceanic Institute at Makapuʻu** — **Hawaiʻi Pacific University (HPU, hpu.edu)** delivers associate, bachelor’s, and advanced degrees across its **School of Nursing**, **College of Natural and Computational Sciences** (Marine Biology, Oceanography, Computer Science, Engineering), **College of Business**, **College of Liberal Arts**, and **College of Professional Studies**.\n\nIncoming freshmen apply via HPU’s portal or the Common App (hpu.edu/undergraduate-admissions/first-year/index.html), checking early priority dates and competitive BSN Nursing science prerequisites.',
      },
      {
        headingEn: 'Unified private tuition, Hawaiʻi / California commitment grants & military TA',
        bodyEn:
          'Because HPU is a private nonprofit university, domestic students from all 50 states face one base tuition rate rather than out-of-state surcharges, offset by automatic academic merit tiers, Hawaiʻi High School / California-Mainland regional commitment scholarships, and dedicated military/veteran Tuition Assistance and Yellow Ribbon programmes (hpu.edu/military-and-veterans/tuition-assistance/index.html).\n\nU.S. citizens and eligible non-citizens file the **FAFSA** (usa.gov/fafsa) to combine federal Pell Grants, Direct Loans, and HPU institutional aid — verify current tuition and award renewal GPA rules on hpu.edu.',
      },
      {
        headingEn: 'Master’s degrees plus centralized PTCAS / OTCAS clinical doctorates (DPT, OTD, DNP)',
        bodyEn:
          'Through HPU Graduate Admissions (hpu.edu/graduate-admissions/index.html), postgraduates pursue MBA, Marine Science, Sustainability, Public Health, and Education master’s tracks, whereas candidates for HPU’s hybrid/accelerated **Doctor of Physical Therapy (DPT)**, **Doctor of Occupational Therapy (OTD)**, and **Doctor of Nursing Practice (DNP)** submit through national CAS portals (PTCAS / OTCAS / NursingCAS) alongside clinical prerequisite checks.',
      },
      {
        headingEn: 'Proof-of-English table (hpu.edu) and OISS Form I-20 issuance in Honolulu',
        bodyEn:
          'International undergraduate and graduate candidates submit academic transcripts and satisfy HPU’s published Proof of English policy (hpu.edu/undergraduate-admissions/international/proof-of-english.html) via **TOEFL iBT**, **IELTS Academic**, **Duolingo English Test**, **PTE Academic**, or qualifying SAT/ACT verbal subscores.\n\nAdmitted students upload passport identification and financial-support statements to receive SEVIS Form I-20 for F-1 student visa appointments. Rules change frequently — this is general information, not immigration advice; verify active deadlines and SEVIS requirements on hpu.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which standardized tests satisfy Hawaiʻi Pacific University’s Proof of English policy?',
        answerEn:
          'HPU’s proof-of-english page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, and qualifying SAT/ACT reading-writing subscores (hpu.edu/undergraduate-admissions/international/proof-of-english.html).',
      },
      {
        questionEn: 'Does HPU confer clinical health doctorates in addition to master’s degrees?',
        answerEn:
          'Yes — alongside associate, bachelor’s, and master’s programmes, HPU confers professional clinical doctorates including the Doctor of Physical Therapy (DPT), Doctor of Occupational Therapy (OTD), and Doctor of Nursing Practice (DNP).',
      },
    ],
  },

  'how-to-get-into-stony-brook-university': {
    descriptionEn:
      'Stony Brook University (SUNY Long Island) first-year admissions: Common App / SUNY App / Coalition App routes, CEAS restricted-major calculus/physics gates, Honors College / WISE / Scholars for Medicine, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Long Island SUNY research center: holistic first-year file review',
        bodyEn:
          'Situated on Suffolk County’s North Shore on Long Island, **Stony Brook University** (stonybrook.edu) is a public doctoral research university within the State University of New York (SUNY) system, heavily sought after for Computer Science, Engineering, Applied Mathematics, Marine/Atmospheric Sciences, Health Professions, and Pre-Med tracks.\n\nFirst-year undergraduate selectors evaluate files holistically — weighing secondary course rigour (AP/IB/Honours math and lab sciences), unweighted/weighted GPA trajectories, essays, teacher/counsellor evaluations, and extracurricular depth rather than a single formula cut-off.',
        bullets: [
          'Public SUNY doctoral research campus on Long Island, New York',
          'Holistic freshman review anchored in secondary curriculum rigour and grade trends',
          'Direct vs restricted-major entry rules vary sharply by college — check before naming your major',
        ],
      },
      {
        headingEn: 'Choosing one portal: Common App, SUNY Application, or Coalition App',
        bodyEn:
          'Domestic first-year applicants file **one** application through the **Common Application**, the **SUNY Application**, or the **Coalition Application** (stonybrook.edu/undergraduate-admissions/apply/first-year.php), while international first-year applicants submit either the **Common App** or the **SUNY App** (stonybrook.edu/undergraduate-admissions/first-year/international.html). Applicants building a multi-campus SUNY list often use the SUNY Application, whereas applicants applying across national private and public universities commonly consolidate in the Common App or Coalition App.\n\nAll routes require a personal essay, an official secondary-school transcript sent by your school, and one teacher or school-counsellor recommendation (two letters for special honours programmes) — verify current application fees and fee-waiver criteria officially.',
        bullets: [
          'Submit one application only: Common App, SUNY Application, or Coalition App (Common App or SUNY App for international freshmen)',
          'Personal essay + official school transcript + 1 counsellor/teacher recommendation required',
          'Activate your Stony Brook StartSBU applicant portal promptly after submission to track checklist items',
        ],
      },
      {
        headingEn: 'Test-optional freshman review vs Scholars for Medicine / Dental SAT-ACT rules',
        bodyEn:
          'Stony Brook has maintained a **test-optional policy** for general first-year admission in recent cycles (stonybrook.edu/undergraduate-admissions/apply/test-optional.php), letting applicants decide whether official SAT or ACT scores strengthen their academic file.\n\nWatch one critical exception: combined-degree pathways such as **Scholars for Medicine (BS/MD)** and **Scholars for Dental Medicine (BS/DDS)** can enforce distinct standardized-testing, GPA, and U.S. citizenship/permanent-residency rules — verify active testing rules on stonybrook.edu prior to applying.',
        bullets: [
          'General freshman review has operated test-optional in recent cycles — confirm your entry term on stonybrook.edu',
          'Self-check combined BS/MD & BS/DDS testing and citizenship prerequisites separately',
          'Submitted SAT/ACT scores must follow Stony Brook’s official reporting instructions',
        ],
      },
      {
        headingEn: 'Restricted majors: CEAS Engineering/CS, College of Business, Creative Writing & Music',
        bodyEn:
          'Listing an intended major on your Stony Brook application triggers major-specific screening. Inside the **College of Engineering and Applied Sciences (CEAS)** — housing Computer Science, Biomedical, Mechanical, Electrical, Computer, Civil, and Chemical & Molecular Engineering — competitive direct/AOI entry expects pre-calculus/calculus and physics/chemistry preparation.\n\nSeparately, the **College of Business** applies restricted freshman criteria, **Creative Writing** reviews a creative writing portfolio, **Music** requires a performance audition, and clinical health schools (**Nursing, Social Welfare, Health Technology & Management**) admit primarily at upper-division undergraduate levels after prerequisite college credits.',
        bullets: [
          'CEAS (Computer Science & Engineering): rigorous secondary Calculus and Physics/lab-science expectations',
          'Creative Writing (writing sample), Music (audition), and Business carry major-specific gates',
          'BS Nursing & clinical health tracks largely admit at upper-division stage rather than freshman fall',
        ],
      },
      {
        headingEn: 'Honors College, WISE, University Scholars & combined BS/MD–BS/DDS tracks',
        bodyEn:
          'High-achieving freshmen can opt into specialized Stony Brook honours communities (stonybrook.edu/commcms/university-honors-programs/admissions.php) — the **Honors College**, **Women in Science and Engineering (WISE)**, **University Scholars**, and the combined **Scholars for Medicine / Scholars for Dental Medicine** tracks.\n\nHonours consideration generally requires **two teacher letters of recommendation** (including a math or science teacher for WISE), supplemental honours statement responses in StartSBU, and meeting Stony Brook’s earlier autumn priority deadline.',
        bullets: [
          'Honors College, WISE, University Scholars & BS/MD–BS/DDS combined scholars tracks',
          'Plan ahead for two teacher recommendations and StartSBU supplemental essay prompts',
          'Honours priority deadlines fall significantly earlier than Regular Decision — verify on stonybrook.edu',
        ],
      },
      {
        headingEn: 'Early Action vs Regular Decision calendars & international Form I-20 steps',
        bodyEn:
          'Stony Brook offers non-binding **Early Action** (typically early November) alongside **Regular Decision** (typically January), aligning honours and merit priority consideration closely with earlier filing windows — check exact annual dates on stonybrook.edu/undergraduate-admissions/apply/.\n\nInternational freshmen file the SUNY App or Common App (stonybrook.edu/undergraduate-admissions/first-year/international.html), demonstrating English proficiency via official **TOEFL, IELTS, Duolingo, SAT, ACT, AP, IB, A-Levels, or PTE Academic** scores unless exempt (note that Stony Brook’s Graduate School requires **IELTS or TOEFL iBT** and does not accept Duolingo for postgraduate entry) and uploading financial documentation in StartSBU/visas portals for **Form I-20** issuance. Rules change frequently — this is general guidance, not immigration advice; verify current SUNY tuition, English minimums, and U.S. F-1 rules on stonybrook.edu and official .gov sites before acting.',
        bullets: [
          'Verify exact Early Action, Honours priority, and Regular Decision dates on stonybrook.edu',
          'International freshmen use Common App or SUNY App + official English proficiency proof',
          'Upload one-year financial proof post-offer for SEVIS Form I-20 issuance',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application portals does Stony Brook University accept for first-year entry?',
        answerEn:
          'Domestic first-year applicants submit one application through the Common Application, the SUNY Application, or the Coalition Application (international first-year applicants submit either the Common App or the SUNY App) — Stony Brook evaluates each accepted platform equally (stonybrook.edu/undergraduate-admissions/apply/first-year.php).',
      },
      {
        questionEn: 'Does Stony Brook’s test-optional policy cover BS/MD Scholars for Medicine?',
        answerEn:
          'While general freshman admission has operated test-optional in recent cycles, combined BS/MD and BS/DDS scholars tracks publish separate testing and eligibility requirements — verify the live cycle rules on stonybrook.edu.',
      },
      {
        questionEn: 'Why is Computer Science or Engineering harder to enter at Stony Brook than undecided liberal arts?',
        answerEn:
          'Majors inside Stony Brook’s College of Engineering and Applied Sciences (CEAS) are restricted-capacity programmes that evaluate calculus and physics readiness directly during freshman review (sometimes offering Area of Interest pathways when direct seats fill).',
      },
      {
        questionEn: 'How many recommendation letters do Stony Brook Honors College and WISE require?',
        answerEn:
          'Honors tracks typically require two teacher recommendation letters (including at least one STEM teacher for WISE) plus supplemental honours responses submitted by the autumn priority date.',
      },
      {
        questionEn: 'Is there a separate international freshman application for Stony Brook?',
        answerEn:
          'No — international freshmen submit the standard SUNY App or Common App, supply official English-proficiency scores (such as TOEFL, IELTS, or Duolingo per stonybrook.edu), and complete financial documentation after admission to receive Form I-20.',
      },
    ],
  },

  'how-to-get-into-university-of-minnesota': {
    descriptionEn:
      'University of Minnesota Twin Cities freshman admissions (admissions.tc.umn.edu): 3-item no-essay Common App file, ranking up to 2 freshman-admitting colleges (Carlson, CSE, CLA, CBS), EA I / EA II dates, and F-1 I-20 rules.',
    sections: [
      {
        headingEn: 'Three-piece freshman application: zero essays and zero recommendation letters',
        bodyEn:
          'Unlike essay-heavy U.S. research universities, the **University of Minnesota Twin Cities** (**admissions.tc.umn.edu/admissions/freshman-admission/freshman-admissions-overview**) evaluates a complete first-year application on **three items only**: (1) the Common Application, (2) the application fee (or waiver), and (3) your **Self-Reported Academic Record** of Grades 9–12 coursework and marks — **requiring neither personal essays nor letters of recommendation**.\n\nBecause admission readers do not read recommendation letters or Common App personal essays in standard holistic course review, accurate self-reporting of course levels (IB/AP/Honours/national boards) and grades carries decisive weight; UMN has also remained **test-optional for freshmen through Fall 2027** per official admissions guidance (confirm your specific entry term on admissions.tc.umn.edu).',
        bullets: [
          'Complete freshman file = Common App + fee/waiver + Self-Reported Academic Record',
          'Zero essays and zero teacher/counsellor recommendation letters required',
          'Test-optional for first-year applicants through Fall 2027 — verify updates on admissions.tc.umn.edu',
        ],
      },
      {
        headingEn: 'Ranking up to two freshman-admitting colleges on your UMN application',
        bodyEn:
          'UMN Twin Cities admits freshmen directly into **eight distinct freshman-admitting colleges** — such as the College of Liberal Arts (CLA), College of Science and Engineering (CSE), Carlson School of Management, College of Biological Sciences (CBS), College of Food, Agricultural and Natural Resource Sciences (CFANS), College of Design, College of Education and Human Development (CEHD), and School of Nursing — rather than an undivided university pool (**admissions.tc.umn.edu/admissions/freshman-admission/frequently-asked-questions-about-how-we-determine-college-admissions**).\n\nOn the application you **rank up to two freshman-admitting colleges**: selectors evaluate you first for Choice #1, then Choice #2 if not offered Choice #1, and may also consider other fitting freshman colleges.',
        bullets: [
          'Freshmen enter one of UMN’s specific freshman-admitting colleges (CSE, Carlson, CBS, CLA, Nursing, etc.)',
          'List Choice #1 and Choice #2 in true order of preference on the Common App',
          'Check which UMN college houses your exact major (e.g. BA Computer Science in CLA vs BS Computer Science in CSE)',
        ],
      },
      {
        headingEn: 'Direct entry into the College of Science and Engineering (cse.umn.edu) & lower-division progression',
        bodyEn:
          'Applicants targeting BS Computer Science, Aerospace, Biomedical, Chemical, Civil, Computer, Electrical, Industrial/Systems, Materials, or Mechanical Engineering rank the **College of Science and Engineering (CSE, cse.umn.edu/college/future-students/information-future-students)** as **Choice #1**, placing their file in CSE’s noticeably more selective quantitative pool.\n\nAdmitted CSE freshmen spend Years 1–2 completing foundational multivariable calculus, physics, chemistry, and introductory computing before applying via technical GPA to their specific CSE department major for upper-division study — confirm current technical GPA major-admission rules on cse.umn.edu.',
        bullets: [
          'Rank CSE #1 for BS Engineering, BS Computer Science, Astrophysics, Physics, Chemistry, or Maths',
          'CSE freshman review weighs four years of secondary mathematics (through calculus) and lab sciences heavily',
          'Admitted CSE students complete lower-division STEM foundations before upper-division major placement',
        ],
      },
      {
        headingEn: 'Early Action I, Early Action II & Regular Decision published decision-by dates',
        bodyEn:
          'UMN Twin Cities structures its freshman cycle around **Early Action I** (typically November 1), **Early Action II** (typically December 1), and **Regular Decision** (typically January 1), pairing each filing deadline with a published **decision-notification ceiling date** (noting that direct-entry Bachelor of Science in Nursing typically requires filing by the earliest November 1 round).\n\nBecause no supplemental essay is needed, submitting by Early Action I secures earliest review for high-demand colleges (CSE, Carlson, CBS, Nursing) and institutional merit scholarships — verify live dates on admissions.tc.umn.edu.',
        bullets: [
          'Three non-binding freshman rounds: Early Action I, Early Action II, and Regular Decision',
          'Check Nursing and competitive-college priority deadlines (commonly November 1)',
          'Verify exact cycle dates and self-reported record completion deadlines on admissions.tc.umn.edu',
        ],
      },
      {
        headingEn: 'International freshmen: country-format grade reporting, English tests & ISSS Form I-20',
        bodyEn:
          'International and overseas applicants complete the identical three-item UMN workflow (reporting grades in their exact national scale — such as Indian Class 9–12 marks, IGCSE/A-Levels, or IB — without converting to a 4.0 GPA) plus official **TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE** results per UMN’s international proficiency page.\n\nAfter admission and enrollment confirmation, UMN’s International Student and Scholar Services (ISSS) collects financial certification to issue **Form I-20** for F-1 visa processing. Rules change frequently — this is general information, not immigration advice; verify current English minimums on admissions.tc.umn.edu and U.S. F-1 rules on studyinthestates.dhs.gov and travel.state.gov before acting.',
        bullets: [
          'Report secondary marks in original national scale + submit TOEFL, IELTS, Duolingo, or PTE per UMN rules',
          'Rank CSE, Carlson, or CBS #1 early if targeting high-demand STEM or business majors',
          'Complete post-confirmation financial steps with UMN ISSS for Form I-20 and verify .gov F-1 rules',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Minnesota Twin Cities really skip essays and teacher recommendations?',
        answerEn:
          'Yes — per admissions.tc.umn.edu, a complete first-year application consists solely of the Common App, the application fee/waiver, and your Self-Reported Academic Record.',
      },
      {
        questionEn: 'What happens if I am not admitted to my first-choice freshman college at UMN?',
        answerEn:
          'UMN automatically evaluates your file next for your second-choice freshman-admitting college (and potentially another fitting UMN freshman college), so always place your most selective target college (such as CSE, Carlson, or Nursing) in Choice #1.',
      },
      {
        questionEn: 'Does CSE admission guarantee my exact engineering or CS major immediately?',
        answerEn:
          'Admission to the College of Science and Engineering (cse.umn.edu) places you directly inside CSE’s lower division, after which students apply to their specific engineering or BS Computer Science major based on Year 1–2 UMN technical GPA.',
      },
      {
        questionEn: 'Through which fall term has UMN Twin Cities confirmed test-optional freshman review?',
        answerEn:
          'UMN Twin Cities’ official freshman overview confirms test-optional SAT/ACT review through Fall 2027; always re-verify your specific entry cycle on admissions.tc.umn.edu before submitting.',
      },
      {
        questionEn: 'Should international students convert Class 10/12 percentages to a 4.0 GPA on UMN’s record?',
        answerEn:
          'No — UMN instructs international applicants to self-report courses and grades exactly as shown on their school mark sheets alongside official English-proficiency scores; F-1 Form I-20 steps follow enrollment confirmation.',
      },
    ],
  },

  'how-to-get-into-usc': {
    descriptionEn:
      'University of Southern California (USC) Los Angeles admissions (admission.usc.edu): Common App + Dornsife/Viterbi short answers, School of Cinematic Arts / Roski / Iovine & Young portfolios, Nov 1 / Dec 1 merit deadlines, and F-1 visas.',
    sections: [
      {
        headingEn: 'Major-specific Common App + USC Writing Supplement (Dornsife, Viterbi, Marshall)',
        bodyEn:
          'First-year applicants to the **University of Southern California (USC)** in Los Angeles (**admission.usc.edu/prospective-students/how-to-apply/**) submit the **Common Application** paired with USC’s embedded **Writing Supplement**: a short academic-interest essay explaining how you plan to pursue your first-choice (and optional second-choice) major at USC, rapid-fire short-answer prompts, and **school-specific essays** triggered when you select majors inside **Dornsife College of Letters, Arts and Sciences** or **Viterbi School of Engineering**.\n\nBecause USC admits directly into undergraduate schools and majors rather than an undivided freshman class, your selected first-choice major dictates both your supplemental prompts and your filing deadline.',
        bullets: [
          'Common Application + USC Writing Supplement tailored to your first-choice major',
          'Dornsife and Viterbi majors trigger additional school-specific supplemental prompts',
          'Admission readers evaluate academic fit against your named major and second-choice option',
        ],
      },
      {
        headingEn: 'SlideRoom faculty reviews: Cinematic Arts, Roski, Thornton, Kaufman & Iovine and Young',
        bodyEn:
          'Several USC schools run parallel faculty artistic or innovation evaluations via SlideRoom alongside central admission review. In the **USC School of Cinematic Arts** (**cinema.usc.edu/admissions/procedures/production/firstyearprocedures.cfm**), Film & Television Production and sister divisions require creative portfolio lists, short character/cinematic writing prompts, or video/visual samples judged on storytelling and personal voice — **never** Hollywood budget polish.\n\nSeparate portfolio, audition, or video-pitch supplements also govern the **Roski School of Art and Design**, **Thornton School of Music**, **Glorya Kaufman School of Dance**, **School of Dramatic Arts**, **Architecture**, the **Iovine and Young Academy**, and Marshall’s **World Bachelor in Business (WBB)** — check each school’s exact SlideRoom checklist early.',
        bullets: [
          'School of Cinematic Arts (cinema.usc.edu): creative portfolio list, short writing/visual supplements & faculty review',
          'Roski, Thornton, Kaufman, Dramatic Arts, Architecture, Iovine & Young, and WBB require separate SlideRoom/audition files',
          'Creative supplements carry strict earlier deadlines independent of Regular Decision',
        ],
      },
      {
        headingEn: 'EA / ED / RD plans & the autumn merit-scholarship cut-off (Nov 1 / Dec 1)',
        bodyEn:
          'USC offers non-binding **Early Action (EA)**, binding **Early Decision** (where applicable on admission.usc.edu — check exact schools participating in ED vs EA), and **Regular Decision (RD)**. Crucially, USC ties **Office of Admission Merit Scholarship** consideration (such as Trustee, Presidential, and Deans tuition awards) to **filing by the early deadline** — historically **November 1** for non-portfolio majors and **December 1** for portfolio/audition/WBB majors, even when those creative schools release decisions on the spring timeline.\n\nMissing the autumn merit/portfolio deadline forfeits major USC Admission merit-scholarship review and closes portfolio majors — verify the current cycle’s exact dates on admission.usc.edu.',
      },
      {
        headingEn: 'Test-optional SAT/ACT choice (admission.usc.edu/test-optional-faq/) & official transcripts',
        bodyEn:
          'Under USC’s **test-optional policy** (**admission.usc.edu/test-optional-faq/**), first-year applicants choose on the Common App whether to include SAT or ACT scores in holistic admission and merit-scholarship review, with USC stating no penalty for applying without test scores.\n\nUnlike self-report-only campuses, USC requires **official secondary-school transcripts** submitted directly by your high school/counsellor (plus mid-year/predicted grade reports) and at least one academic teacher or counsellor recommendation.',
        bullets: [
          'Test-optional SAT/ACT choice applies to both admission and USC merit-scholarship evaluation',
          'Official counsellor-sent transcripts + predicted/mid-year grades + teacher/counsellor recommendation required',
          'Re-confirm current testing policy on admission.usc.edu/test-optional-faq/ before submitting',
        ],
      },
      {
        headingEn: 'International Trojans: merit scholarship eligibility, TOEFL/IELTS/PTE & Form I-20',
        bodyEn:
          'International applicants (**admission.usc.edu/prospective-students/how-to-apply/international-students/**) submit the same Common App + USC Writing Supplement. Although non-U.S. citizens are ineligible for federal/institutional need-based financial aid at USC, **international freshmen who apply by the November 1 / December 1 scholarship deadline compete on equal footing for USC’s holistic non-need Merit Scholarships**.\n\nNon-native English speakers submit **TOEFL iBT, IELTS Academic, or PTE Academic** (unless meeting USC’s SAT/ACT verbal or English-curriculum waiver rules), and admitted students submit financial-support proof for **Form I-20** issuance ahead of **F-1 student visa** interviews (**travel.state.gov**). Rules change frequently — this is general information, not immigration advice; verify current visa and USC requirements on official .gov and usc.edu pages.',
        bullets: [
          'TOEFL iBT, IELTS Academic, or PTE Academic accepted (check score waivers on admission.usc.edu)',
          'Apply by Nov 1 (or Dec 1 for portfolio majors) to qualify for USC non-need Merit Scholarships',
          'Verify F-1 consular rules directly on travel.state.gov and admission.usc.edu',
        ],
      },
      {
        headingEn: 'Aligning major selection, SlideRoom files & specific USC coursework',
        bodyEn:
          'Write your USC academic-interest response around concrete USC seminars, Dornsife minors, Viterbi labs, or interdisciplinary pairings rather than generic Los Angeles praise, and treat Cinematic Arts / Roski / Iovine & Young SlideRoom uploads as half of your application.\n\nNo independent consultant can promise admission or a Trustee/Presidential scholarship at USC — confirm every requirement directly on admission.usc.edu.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Dornsife and Viterbi applicants see extra essays on the USC Writing Supplement?',
        answerEn:
          'Beyond USC’s university-wide academic-interest essay and short-answer prompts, selecting a first- or second-choice major inside Dornsife College or Viterbi Engineering unlocks college-specific supplemental prompts on the Common App.',
      },
      {
        questionEn: 'What creative materials does the USC School of Cinematic Arts evaluate?',
        answerEn:
          'Per cinema.usc.edu, Cinematic Arts divisions evaluate SlideRoom creative supplements — such as a portfolio list of creative work, brief narrative/character writing samples, and division-specific visual or video prompts — alongside your Common App.',
      },
      {
        questionEn: 'If I apply Regular Decision in January, am I still considered for USC Merit Scholarships?',
        answerEn:
          'Generally no for major Office of Admission Merit Scholarships — USC requires submitting by the early autumn deadline (historically Nov 1 for most majors, Dec 1 for portfolio/audition majors) to remain in merit-scholarship review; verify current dates on admission.usc.edu.',
      },
      {
        questionEn: 'Does applying test-optional affect USC Merit Scholarship consideration?',
        answerEn:
          'Per admission.usc.edu/test-optional-faq/, USC states that test-optional applicants receive full consideration for both admission and merit scholarships without disadvantage; confirm active cycle policy on usc.edu.',
      },
      {
        questionEn: 'Are international freshmen eligible for need-based aid or merit scholarships at USC?',
        answerEn:
          'USC does not offer need-based financial aid to international applicants, but international freshmen who meet the Nov 1 / Dec 1 scholarship deadline ARE eligible for USC’s holistic non-need Merit Scholarships (admission.usc.edu).',
      },
    ],
  },

  'northern-arizona-university-admission-guide': {
    descriptionEn:
      'Northern Arizona University (NAU) Flagstaff admissions (nau.edu): 16 Arizona core competency courses, Steve Sanghi Engineering & Nursing, Franke Business, Forestry, WUE tuition, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: '7,000-foot Flagstaff campus, 16-unit Arizona Sweet 16 review & named colleges',
        bodyEn:
          'Set at 7,000 feet in the ponderosa pine mountains of Flagstaff, Arizona (plus statewide and online campuses), **Northern Arizona University (NAU, nau.edu)** delivers undergraduate degrees across **The Steve Sanghi College of Engineering**, **The W. A. Franke College of Business**, the **College of the Environment, Forestry, and Natural Sciences** (a national hub for forestry and climate/earth sciences), the **Maria and Steve Sanghi College of Nursing**, Health and Human Services, Education, Social & Behavioral Sciences, and Arts & Letters.\n\nFirst-year admission (**nau.edu/how-to-apply/first-year/**) evaluates self-reported or transcripted GPA across the **16 Arizona Board of Regents core competency units** (4 English, 4 Maths, 3 Lab Sciences, 2 Social Sciences, 2 World Language, 1 Fine Arts/CTE) without requiring ACT or SAT scores.',
      },
      {
        headingEn: 'Arizona resident rates, Western Undergraduate Exchange (WUE) & Lumberjack Scholars',
        bodyEn:
          'NAU’s Office of Scholarships and Financial Aid (**nau.edu/financial-aid/**) separates tuition across **Arizona residents** (including qualifying Lumberjack tuition-scholarship GPA tiers), **Western Undergraduate Exchange (WUE)** reduced tuition for students from participating Western states/territories, and general non-resident rates.\n\nU.S. citizens and eligible non-citizens file the **FAFSA** (usa.gov/fafsa) alongside NAU’s priority dates to combine federal Pell Grants, Arizona state aid, and institutional scholarships — verify active GPA and residency terms on nau.edu.',
      },
      {
        headingEn: 'Office of Graduate and Professional Studies: Forestry, Astronomy, DPT & OTD',
        bodyEn:
          'Master’s, research-doctoral (PhD in Astronomy & Planetary Science, Forestry, Earth Sciences, Informatics/Bioengineering), EdD, and clinical doctoral (**Doctor of Physical Therapy, Doctor of Occupational Therapy, Physician Assistant**) candidates apply through NAU’s **Office of Graduate and Professional Studies** (**nau.edu/office-graduate-professional-studies/**) and applicable clinical CAS portals.',
      },
      {
        headingEn: 'Center for International Education steps, four English exams & Form I-20',
        bodyEn:
          'International undergraduate and graduate candidates follow **nau.edu/how-to-apply/international/apply-steps/**, uploading official secondary/post-secondary transcripts and demonstrating English readiness via **TOEFL iBT**, **IELTS Academic**, **Duolingo English Test**, or **PTE Academic**.\n\nAdmitted international Lumberjacks upload passport scans and financial-guarantee documentation to receive SEVIS Form I-20 for F-1 consular appointments. Rules change frequently — this is general information, not immigration advice; verify current requirements on nau.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which four English-proficiency tests are listed on NAU’s international application steps?',
        answerEn:
          'NAU accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic on nau.edu/how-to-apply/international/apply-steps/.',
      },
      {
        questionEn: 'How does NAU evaluate first-year academic readiness without SAT or ACT scores?',
        answerEn:
          'NAU evaluates unweighted high-school GPA and completion across the 16 Arizona core academic competency units on nau.edu/how-to-apply/first-year/, treating SAT/ACT scores as optional.',
        sourceUrls: ['https://nau.edu/how-to-apply/first-year/'],
      },
    ],
  },

  'oregon-state-university-admission-guide': {
    descriptionEn:
      'Oregon State University (OSU) Corvallis, Bend (OSU-Cascades) & Hatfield Marine admissions: Beaver Basecamp / Common App test-free merit review, Forestry/Oceanography/Robotics, WUE, PharmD/DVM, and F-1 visas.',
    sections: [
      {
        headingEn: 'Corvallis, Bend (OSU-Cascades) & Newport Hatfield Marine Center: four-grant R1 breadth',
        bodyEn:
          'Holding federal Land-, Sea-, Space-, and Sun-Grant designations from its main campus in **Corvallis**, **OSU-Cascades in Bend**, the **Hatfield Marine Science Center in Newport**, and **OSU Ecampus** (**oregonstate.edu/academics**), **Oregon State University** spans 11 colleges including Engineering (Computer Science, Robotics, Nuclear, Civil, Mechanical, Electrical), Forestry, Earth/Ocean/Atmospheric Sciences, Agricultural Sciences, Science, Business, Liberal Arts, Health, Education, Pharmacy, and **Carlson College of Veterinary Medicine**.\n\nFreshmen apply via **Common App** or OSU’s **Beaver Basecamp** portal (**admissions.oregonstate.edu/admission-requirements**) across Early Action (November) and Regular Decision under holistic **test-optional** review.',
      },
      {
        headingEn: 'Oregon resident rates, competitive WUE awards, ORSAA/FAFSA & ScholarDollars',
        bodyEn:
          'On **admissions.oregonstate.edu/cost-and-aid**, OSU bills distinct Oregon resident and non-resident schedules, automatically screening eligible Western-state freshmen for competitive **Western Undergraduate Exchange (WUE)** awards and out-of-state **Provost / Finley** merit scholarships without requiring SAT or ACT scores.\n\nDomestic students file the **FAFSA** (usa.gov/fafsa) — or ORSAA for eligible Oregon residents — and enter OSU’s **ScholarDollars** portal after admission for Oregon Opportunity Grants, federal aid, and departmental awards; verify current Oregon residency, WUE, and financial-aid deadlines on admissions.oregonstate.edu/cost-and-aid and usa.gov/fafsa.',
      },
      {
        headingEn: 'OSU Graduate Admissions (gradadmissions.oregonstate.edu) vs PharmCAS & VMCAS',
        bodyEn:
          'Research Master’s (MS/MA/MEng/MF) and PhD candidates apply directly through **gradadmissions.oregonstate.edu**, matching faculty labs across oceanography, forestry, robotics, and sciences, whereas first-professional **Doctor of Pharmacy (PharmD)** and **Doctor of Veterinary Medicine (DVM)** applicants file through **PharmCAS** and **VMCAS** plus OSU supplemental steps.',
      },
      {
        headingEn: 'International Beavers: original-language transcripts, English tests & OIS Form I-20',
        bodyEn:
          'International undergraduate (**admissions.oregonstate.edu/international**) and graduate (**gradadmissions.oregonstate.edu/international-students**) applicants upload official transcripts in the original issuing language accompanied by certified English translations, satisfying English requirements via **TOEFL iBT**, **IELTS Academic**, or **Duolingo English Test** (check Graduate School vs undergraduate minimums separately).\n\nAdmitted students document funding with OSU’s **Office of International Services (OIS)** to obtain SEVIS Form I-20 for F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify current rules on oregonstate.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores needed for WUE or Finley/Provost scholarships at Oregon State?',
        answerEn:
          'No — Oregon State evaluates both first-year admission and university merit/WUE scholarship consideration holistically without requiring SAT or ACT scores (admissions.oregonstate.edu/cost-and-aid).',
      },
      {
        questionEn: 'Which portals handle OSU MS/PhD degrees versus Carlson DVM and PharmD?',
        answerEn:
          'MS and PhD candidates apply on gradadmissions.oregonstate.edu, whereas DVM and PharmD candidates apply via VMCAS and PharmCAS respectively.',
      },
    ],
  },

  'portland-state-university-admission-guide': {
    descriptionEn:
      'Portland State University (PSU) South Park Blocks admissions (pdx.edu): Maseeh Engineering & CS, Nohad A. Toulan Urban Planning, joint OHSU-PSU Public Health, 4-tier OR/WA Border/WUE tuition, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Downtown Portland South Park Blocks, Maseeh Engineering & OHSU-PSU Public Health',
        bodyEn:
          'Anchored along the tree-lined **South Park Blocks** in downtown Portland, Oregon (**pdx.edu/academic-programs/a-z**), **Portland State University (PSU)** integrates urban public research across the **Maseeh College of Engineering and Computer Science**, the **College of Urban and Public Affairs** (home to the Nohad A. Toulan School of Urban Studies and Planning and Hatfield School of Government), **The School of Business**, Liberal Arts & Sciences, the Arts, Education, Social Work, and the collaborative **OHSU-PSU School of Public Health**.\n\nFirst-year candidates submit PSU’s institutional application, the Common App, or the Coalition Application (**pdx.edu/admissions/first-year**), qualifying via secondary GPA across Oregon’s standard high-school subject pattern with zero SAT/ACT requirement.',
      },
      {
        headingEn: 'Four domestic billing tiers: Oregon Resident, WA Border Policy, WUE & Tuition-Free Degree',
        bodyEn:
          'PSU Student Finance (**pdx.edu/student-finance/**) operates four distinct domestic undergraduate rate tables: **Oregon Resident** tuition, **Washington Border Policy** reduced tuition for residents of qualifying bordering Washington counties, **Western Undergraduate Exchange (WUE)** rates across Western partner states, and standard non-resident tuition — paired with PSU’s **Tuition-Free Degree** pledge covering standard tuition and mandatory fees for qualifying Pell-eligible Oregon residents.\n\nU.S. citizens and eligible residents submit the **FAFSA** (usa.gov/fafsa) or Oregon ORSAA by priority dates — verify exact county and credit eligibility on pdx.edu/student-finance/.',
      },
      {
        headingEn: 'PSU Graduate School: Urban Planning, MSW, Semiconductor/ECE & joint Public Health',
        bodyEn:
          'Master’s and doctoral candidates in urban and regional planning (MURP), public administration (MPA), semiconductor/electrical and computer engineering, computer science, social work (MSW), and joint OHSU-PSU epidemiology/public health apply directly through **PSU’s Graduate School portal** against departmental review windows.',
        sourceUrls: ['https://www.pdx.edu/academic-programs/a-z'],
      },
      {
        headingEn: 'International Viking checklists (pdx.edu/admissions/international/first-year) & Form I-20',
        bodyEn:
          'International freshmen and transfers upload official original-language secondary/college transcripts with certified English translations and meet PSU’s English proficiency standard through **TOEFL iBT**, **IELTS Academic**, **PTE Academic**, or approved PSU pathway options (**pdx.edu/admissions/international/first-year**).\n\nAdmitted students complete financial verification with PSU’s **Office of International Student and Scholar Services** for SEVIS Form I-20 issuance ahead of F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify active quarter deadlines and SEVIS rules on pdx.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Portland State’s Washington Border Policy differ from WUE tuition?',
        answerEn:
          'PSU’s Student Finance schedule (pdx.edu/student-finance/) sets a dedicated border-county tuition tier for eligible residents of neighbouring Washington counties alongside separate Western Undergraduate Exchange (WUE) rates for wider Western states.',
        sourceUrls: ['https://www.pdx.edu/student-finance/'],
      },
      {
        questionEn: 'Which English exams are listed on PSU’s international freshman requirements page?',
        answerEn:
          'PSU lists TOEFL iBT, IELTS Academic, and PTE Academic (alongside approved pathway options) on pdx.edu/admissions/international/first-year.',
      },
    ],
  },

  'south-dakota-mines-admission-guide': {
    descriptionEn:
      'South Dakota Mines (Rapid City) STEM & Mining admissions (sdsmt.edu): Black Hills engineering/geology/nanoscience departments, math-readiness review, South Dakota Advantage & WUE rates, and Ivanhoe Center I-20s.',
    sections: [
      {
        headingEn: 'Black Hills engineering & earth-science specialization in Rapid City',
        bodyEn:
          'Situated beside the Black Hills and Sanford Underground Research Facility corridor in **Rapid City, South Dakota** (**sdsmt.edu/academics/academic-departments/index.html**), **South Dakota School of Mines and Technology (South Dakota Mines)** is a specialized public STEM university spanning **Mining Engineering & Management**, **Materials & Metallurgical Engineering**, **Geology & Geological Engineering** (with paleontology/museum collections), **Electrical Engineering & Computer Science**, **Leslie A. Rose Mechanical Engineering**, **Karen M. Swindler Chemical & Biological Engineering**, **Civil & Environmental**, **Industrial**, **Nanoscience & Biomedical Engineering**, Physics, Mathematics, and Chemistry/Biology/Health Sciences.\n\nFreshmen apply directly on **sdsmt.edu/admissions-aid/undergraduate-admissions/index.html**, screened on secondary GPA and mathematics readiness (or ACT/SAT math subscores when provided).',
      },
      {
        headingEn: 'South Dakota Advantage, WUE regional parity, Mines Promise & FAFSA',
        bodyEn:
          'On **sdsmt.edu/admissions-aid/tuition-and-fees/index.html**, South Dakota Mines extends in-state-aligned **South Dakota Advantage** and **WUE** tuition tiers to qualifying students across neighbouring Plains, Midwest, and Western states, supplemented by **Mines Promise** need grants and freshman STEM merit scholarships.\n\nU.S. citizens and permanent residents file the **FAFSA** (usa.gov/fafsa) ahead of Mines’ scholarship priority cut-off — verify participating South Dakota Advantage states and GPA renewal terms on sdsmt.edu.',
      },
      {
        headingEn: 'Accelerated BS/MS, Engineering Management & PhD research tracks',
        bodyEn:
          'Through **sdsmt.edu/admissions-aid/graduateadmissions/index.html**, candidates apply for MS, Construction/Engineering Management, accelerated BS/MS, and PhD degrees in Atmospheric & Environmental Sciences, Geology/Geological Engineering, Materials Engineering & Science, Mechanical Engineering, Nanoscience & Nanoengineering, Physics, Data Science, and Chemical & Biological Engineering.',
      },
      {
        headingEn: 'Ivanhoe International Center checklists, English tests & Form I-20',
        bodyEn:
          'International Hardrocker applicants coordinate with the **Ivanhoe International Center** (**sdsmt.edu/admissions-aid/international-students/undergraduate-admissions.html**), providing official transcripts (plus credential evaluations where requested) and English proof from **TOEFL iBT**, **IELTS Academic**, **Duolingo English Test**, **PTE Academic**, or qualifying SAT/ACT verbal scores.\n\nAdmitted students submit certified bank/sponsor proof for SEVIS Form I-20 issuance ahead of F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify current rules on sdsmt.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which English exams satisfy international undergraduate entry at South Dakota Mines?',
        answerEn:
          'South Dakota Mines lists TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and qualifying SAT/ACT verbal subscores on sdsmt.edu/admissions-aid/international-students/undergraduate-admissions.html.',
      },
      {
        questionEn: 'Does South Dakota Mines teach non-STEM humanities degrees or specialize strictly in STEM?',
        answerEn:
          'South Dakota Mines specializes in engineering, physical/earth/biological sciences, computing, and technical/mining management across its Rapid City academic departments (sdsmt.edu).',
        sourceUrls: ['https://www.sdsmt.edu/academics/academic-departments/index.html'],
      },
    ],
  },

  'uc-riverside-admission-guide': {
    descriptionEn:
      'UC Riverside (UCR) admissions (ucr.edu): Oct 1–Nov 30 UC Application A–G & PIQ review, Marlan & Rosemary Bourns Engineering, CNAS agricultural/plant sciences, TAG/CCC transfers, UCR School of Medicine MD, and F-1 I-20s.',
    sections: [
      {
        headingEn: 'Inland Empire UC campus: Bourns Engineering, CNAS & the Nov 30 UC Application',
        bodyEn:
          'Opened in 1954 on the Citrus Experiment Station site in **Riverside, California** (**ucr.edu/history**, **ucr.edu/academics**), the **University of California, Riverside (UCR)** spans the **Marlan and Rosemary Bourns College of Engineering (BCOE)** (Computer Science & Engineering, Bioengineering, Chemical/Environmental, Electrical/Computer, Materials, Mechanical, Robotics), the **College of Natural and Agricultural Sciences (CNAS)**, Humanities/Arts/Social Sciences (CHASS), the School of Business, the School of Education, the School of Public Policy, and the **UCR School of Medicine**.\n\nFirst-year and upper-division transfer applicants file inside the systemwide **University of California Application** during the annual autumn filing window (**admission.universityofcalifornia.edu/campuses-majors/riverside/first-year-admit-data.html**), evaluated test-free (no SAT/ACT in admission or scholarship review) across UC A–G subject grades and Personal Insight Questions (PIQs).',
      },
      {
        headingEn: 'California resident vs Nonresident Supplemental Tuition, CCC transfers & Cal Grant / FAFSA',
        bodyEn:
          'Domestic freshmen complete the 15-course UC A–G college-preparatory sequence, while California Community College juniors align major-preparation sequences (including UCR’s **Transfer Admission Guarantee — TAG** — on participating majors per **admissions.ucr.edu/transfer**).\n\nOn **financialaid.ucr.edu/cost**, UCR separates California-resident tuition from out-of-state **Nonresident Supplemental Tuition**; eligible domestic students file the **FAFSA** or **California Dream Act Application** by California’s spring priority deadline for Cal Grants, UC Blue and Gold Opportunity coverage, Pell Grants, and Highlander institutional aid — verify current residency, TAG, and aid deadlines on ucr.edu and usa.gov/fafsa.',
      },
      {
        headingEn: 'UCR Graduate Division PhD/MS portals vs AMCAS School of Medicine (MD)',
        bodyEn:
          'Master’s and PhD applicants across BCOE, CNAS, CHASS, Education, Public Policy, and A. Gary Anderson Graduate School of Management file through the **UCR Graduate Division** portal by departmental winter deadlines, whereas **Doctor of Medicine (MD)** candidates apply separately via AMCAS and **somsa.ucr.edu/admissionsapplying** (including UCR’s Thomas Haider Early Assurance pipeline for eligible UCR undergraduates).',
      },
      {
        headingEn: 'International Highlanders: literal grade entry, English exams & Form I-20',
        bodyEn:
          'International freshmen and transfers (**admissions.ucr.edu/international**) enter foreign Grade 9–12 / university marks **verbatim in their home grading scale** inside the UC Application without self-converting GPAs, submitting **TOEFL iBT**, **IELTS Academic**, or **Duolingo English Test** scores when required under UC English proficiency rules.\n\nAdmitted F-1 students pay Nonresident Supplemental Tuition and upload financial verification after submitting their Statement of Intent to Register (SIR) to receive SEVIS Form I-20. Rules change frequently — this is general information, not immigration advice; verify current UC and SEVIS rules on admissions.ucr.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does UC Riverside consider SAT or ACT scores for freshman admission?',
        answerEn:
          'No — under University of California policy, UCR is test-free and does not use SAT or ACT scores for freshman admission or UC scholarship selection; English exams or AP/IB scores may still be used post-admission for course placement.',
        sourceUrls: [
          'https://admission.universityofcalifornia.edu/campuses-majors/riverside/first-year-admit-data.html',
        ],
      },
      {
        questionEn: 'How is UCR’s School of Medicine (MD) application separated from the UCR Graduate Division?',
        answerEn:
          'Academic MS/MA/MBA and PhD programmes apply through the UCR Graduate Division, whereas Doctor of Medicine (MD) candidates apply via AMCAS and the UCR School of Medicine at somsa.ucr.edu/admissionsapplying.',
      },
    ],
  },

  'university-of-alabama-at-birmingham-admission-guide': {
    descriptionEn:
      'University of Alabama at Birmingham (UAB) admissions (uab.edu): urban R1 & Heersink academic medical district, Collat Business & Engineering, test-optional freshman entry, DMD/MD/OD clinical schools, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Birmingham medical-and-research district: Collat, Engineering, Arts & Sciences & 6 health schools',
        bodyEn:
          'Anchored across an urban academic medical and research campus in **Birmingham, Alabama** (**uab.edu/home/academics-at-uab**), the **University of Alabama at Birmingham (UAB)** combines undergraduate colleges — **College of Arts and Sciences**, **School of Engineering** (Biomedical, Civil, Electrical/Computer, Materials, Mechanical), **Collat School of Business**, and Education & Human Sciences — with six health-sciences schools: **Marnix E. Heersink School of Medicine**, **School of Dentistry**, **School of Optometry**, **School of Nursing**, **School of Public Health**, and **School of Health Professions**.\n\nFirst-time freshmen apply via **uab.edu/admissions/apply/freshman** (or Common App), choosing between test-optional GPA review and ACT/SAT score submission alongside Honors College, Early Medical School Acceptance, and pre-nursing pathways.',
      },
      {
        headingEn: 'Alabama in-state vs out-of-state billing, STARS/Alabama Transfers & FAFSA',
        bodyEn:
          'On **uab.edu/cost-aid/**, UAB publishes distinct per-credit tuition rates for Alabama residents and non-residents, awarding automatic GPA/test-based and test-optional freshman merit scholarships for applications completed by priority dates while Alabama community-college transfers map credits through Alabama Transfers.\n\nU.S. citizens and permanent residents complete the **FAFSA** (usa.gov/fafsa) to combine federal Pell Grants, Direct Loans, work-study, and UAB institutional aid — verify current scholarship deadlines on uab.edu/cost-aid/.',
      },
      {
        headingEn: 'UAB Graduate School (MS/PhD) vs AMCAS Heersink MD, AADSAS DMD & OptomCAS OD',
        bodyEn:
          'Research Master’s and PhD candidates across interdisciplinary biomedical sciences, computer science, engineering, public health, and Collat business apply through the **UAB Graduate School** (**uab.edu/graduate/**), whereas first-professional clinical doctorates — **MD (Heersink Medicine)**, **DMD (Dentistry)**, and **OD (Optometry)** — use AMCAS, AADSAS, and OptomCAS with separate residency/citizenship and interview rules.',
      },
      {
        headingEn: 'International Blazers (uab.edu/admissions/apply/international/freshman) & ISSS Form I-20',
        bodyEn:
          'International freshmen submit UAB’s online application, official English-translated secondary transcripts, and English-proficiency scores from **TOEFL iBT**, **IELTS Academic**, or the **Duolingo English Test** (**uab.edu/admissions/apply/international/freshman**), while F-1 transfers inside the U.S. add SEVIS status records.\n\nAdmitted international students verify one-year funding against UAB’s cost-of-attendance budget to receive SEVIS Form I-20. Rules change frequently — this is general information, not immigration advice; verify current steps on uab.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which English proficiency tests are accepted for international freshmen at UAB?',
        answerEn:
          'UAB’s international freshman requirements accept TOEFL iBT, IELTS Academic, and the Duolingo English Test on uab.edu/admissions/apply/international/freshman.',
      },
      {
        questionEn: 'Do Heersink MD, Dentistry (DMD), and Optometry (OD) applicants apply through the UAB Graduate School?',
        answerEn:
          'No — MS and PhD degrees apply via uab.edu/graduate/, whereas MD, DMD, and OD clinical doctorates apply through AMCAS, AADSAS, and OptomCAS under each professional school’s admissions office.',
      },
    ],
  },

  'university-of-nevada-las-vegas-admission-guide': {
    descriptionEn:
      'UNLV (Las Vegas, Nevada) admissions (unlv.edu): 3.0 weighted core GPA / ACT-SAT / NV Advanced Diploma freshman routes, Harrah Hospitality, Howard Hughes Engineering, Boyd Law (JD), Kerkorian MD & Dental, WUE, and F-1 I-20s.',
    sections: [
      {
        headingEn: 'Paradise / Las Vegas R1 campus: Harrah Hospitality, Hughes Engineering & 3 freshman routes',
        bodyEn:
          'Minutes east of the Las Vegas Strip in Paradise/Las Vegas, Nevada (**unlv.edu/academics**), the **University of Nevada, Las Vegas (UNLV)** spans the **William F. Harrah College of Hospitality**, the **Howard R. Hughes College of Engineering**, **Lee Business School**, Sciences, Liberal Arts, Fine Arts, Education, Integrated Health Sciences, Nursing, the **William S. Boyd School of Law**, **School of Dental Medicine**, and **Kirk Kerkorian School of Medicine at UNLV**.\n\nOn **unlv.edu/admissions/undergraduate/first-year**, freshmen apply via the Rebel portal or Common App and qualify by meeting **any one** of three benchmarks: a **3.0 weighted core GPA** across 13 core high-school units, qualifying **ACT or SAT** scores, or a **Nevada Advanced Diploma**.',
      },
      {
        headingEn: 'Nevada resident tuition, WUE Plus scholarships, Tuition+ & FAFSA / Alternate Need',
        bodyEn:
          'UNLV’s Paying for College office (**unlv.edu/admissions/paying-for-college**) sets distinct per-credit schedules for Nevada residents (including Nevada Millennium Scholarship coordination), **Western Undergraduate Exchange (WUE)** regional qualifiers, and non-residents, requiring autumn priority filing for **UNLV Tuition+** and Rebel merit awards.\n\nU.S. citizens and permanent residents file the **FAFSA** (usa.gov/fafsa) — or UNLV’s Alternate Need Form for eligible Nevada students — by UNLV’s priority financial-aid deadline; verify current Nevada residency, WUE, and aid deadlines on unlv.edu/admissions/paying-for-college and usa.gov/fafsa.',
      },
      {
        headingEn: 'Grad Rebel Gateway (MS/PhD) vs LSAC Boyd Law, AADSAS Dental & AMCAS Kerkorian MD',
        bodyEn:
          'Academic Master’s and PhD applicants submit through the UNLV Graduate College’s **Grad Rebel Gateway** (**unlv.edu/graduatecollege**), whereas first-professional candidates for **JD (Boyd Law)**, **DMD/DDS (Dental Medicine)**, and **MD (Kirk Kerkorian Medicine)** apply separately through LSAC, AADSAS, and AMCAS.',
      },
      {
        headingEn: 'OISS Form I-20 issuance, NACES credential rules & English proficiency at UNLV',
        bodyEn:
          'International undergraduate (**unlv.edu/admissions/international/undergraduate**) and graduate (**unlv.edu/admissions/international/graduate/english-proficiency**) applicants provide official transcripts (plus NACES course/degree credential evaluations where stipulated) and prove English readiness via **TOEFL iBT**, **IELTS Academic**, **Duolingo English Test**, or **PTE Academic**.\n\nAdmitted Rebels upload financial support documents to UNLV’s **Office of International Students and Scholars (OISS)** for SEVIS Form I-20 issuance ahead of F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify active deadlines and SEVIS rules on unlv.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'What are the three ways a freshman can meet UNLV’s core academic admission standard?',
        answerEn:
          'Per unlv.edu/admissions/undergraduate/first-year, freshmen qualify via a 3.0 weighted GPA across the 13 core academic units, qualifying ACT/SAT scores, OR a Nevada Advanced High School Diploma.',
      },
      {
        questionEn: 'Which first-professional medical, dental, and law schools operate at UNLV?',
        answerEn:
          'UNLV operates the Kirk Kerkorian School of Medicine (MD), the School of Dental Medicine, and the William S. Boyd School of Law (JD) alongside its Graduate College (unlv.edu/academics).',
      },
    ],
  },

  'university-of-rhode-island-admission-guide': {
    descriptionEn:
      'University of Rhode Island (URI) Kingston & Narragansett Bay admissions (uri.edu): Common App Dec 1 Nursing/0-6 PharmD priority dates, 5-year International Engineering Program (IEP), Oceanography, NERSP tuition, and F-1 I-20s.',
    sections: [
      {
        headingEn: 'Kingston & Narragansett Bay campuses: 5-year IEP Engineering, 0–6 PharmD & Common App',
        bodyEn:
          'Spanning its main campus in **Kingston**, the coastal **Narragansett Bay Campus**, and the Feinstein Providence Campus (**uri.edu/academics/colleges-schools-departments/**), the **University of Rhode Island (URI)** is Rhode Island’s public land- and sea-grant research university — home to the five-year dual-degree **International Engineering Program (IEP)** (pairing a BS in Engineering with a BA in German, French, Spanish, Italian, Chinese, or Japanese plus a global internship), an early-assurance **six-year Doctor of Pharmacy (0–6 PharmD)**, direct-entry **Nursing**, Business, Arts & Sciences (Harrington Media), Environment & Life Sciences, Health Sciences, Education, and the **Graduate School of Oceanography**.\n\nFreshmen apply **solely on the Common App** (**web.uri.edu/admission/first-year/**) across Early Action and Regular Decision under test-optional SAT/ACT review, observing strict **early December cut-offs for Nursing and 0–6 PharmD**.',
      },
      {
        headingEn: 'Rhode Island in-state rates, New England Regional (Tuition Break) & FAFSA',
        bodyEn:
          'On **web.uri.edu/admission/paying-for-uri/**, URI separates tuition across Rhode Island residents, **New England Regional Student Program (Tuition Break)** qualifiers from neighbouring New England states in approved specialized majors, and general out-of-state enrollees, automatically screening Common App freshmen for Centennial/merit scholarships.\n\nU.S. citizens and permanent residents submit the **FAFSA** (usa.gov/fafsa) by URI’s priority date for Pell Grants, Rhode Island Promise/state aid, and URI institutional grants — verify current Rhode Island residency, Tuition Break, and aid deadlines on web.uri.edu/admission/paying-for-uri/ and usa.gov/fafsa.',
      },
      {
        headingEn: 'URI Graduate School & Narragansett Bay Graduate School of Oceanography',
        bodyEn:
          'Candidates for MS, MA, MBA, M.O. (Oceanography), PhD, and clinical doctorates (such as Physical Therapy) apply via the **URI Graduate School** (**web.uri.edu/graduate-school/**), aligning directly with Narragansett Bay marine scientists or Kingston engineering/pharmacy/science labs.',
      },
      {
        headingEn: 'Five accepted English exams (web.uri.edu/admission/international/) & OISS Form I-20',
        bodyEn:
          'International Rams apply on the Common App (**web.uri.edu/admission/international/**), uploading secondary/university transcripts in English and proving English proficiency via **TOEFL iBT**, **IELTS Academic**, **Duolingo English Test**, **PTE Academic**, or **Cambridge C1 Advanced**.\n\nAdmitted students complete financial verification with URI’s **Office of International Students and Scholars (OISS)** for SEVIS Form I-20 issuance ahead of F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify current dates and SEVIS rules on web.uri.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why must URI Nursing and 6-year PharmD freshmen apply by early December on the Common App?',
        answerEn:
          'URI caps seats tightly in direct-entry Nursing and its early-assurance 0–6 Doctor of Pharmacy (PharmD), enforcing priority early-December Common App deadlines on web.uri.edu/admission/first-year/.',
      },
      {
        questionEn: 'Which five English-proficiency tests are accepted by URI International Admission?',
        answerEn:
          'URI accepts TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced per web.uri.edu/admission/international/.',
      },
    ],
  },

  'university-of-st-thomas-minnesota-admission-guide': {
    descriptionEn:
      'University of St. Thomas (Saint Paul & Minneapolis, MN) admissions (stthomas.edu): $0-fee Common App / St. Thomas portal, Dougherty 2-year cohort AA, Opus Business, ABET Engineering, Minneapolis Law (JD), and F-1 I-20s.',
    sections: [
      {
        headingEn: 'Saint Paul Summit Avenue & downtown Minneapolis campuses: Opus, Engineering & $0-fee entry',
        bodyEn:
          'Operating twin campuses along Summit Avenue in **Saint Paul** and in **downtown Minneapolis**, Minnesota (**stthomas.edu/academics/index.html**), the **University of St. Thomas** spans the **Opus College of Business**, **School of Engineering** (Civil, Computer, Electrical, Mechanical), **College of Arts and Sciences**, **Morrison Family College of Health** (Susan S. Morrison School of Nursing, Social Work, Exercise Science), **School of Education**, **School of Law**, and **Dougherty Family College**.\n\nFour-year bachelor’s freshmen apply **without an application fee** via the St. Thomas portal or Common App (**stthomas.edu/admissions/undergraduate/index.html**) under Early Action or Regular Decision with test-optional SAT/ACT review.',
      },
      {
        headingEn: 'Single private bachelor’s tuition vs Minneapolis Dougherty Family College cohort AA & FAFSA',
        bodyEn:
          'St. Thomas bills one unified private four-year bachelor’s tuition schedule regardless of state residency paired with multi-year merit scholarships; separately on the Minneapolis campus, **Dougherty Family College** (**dfc.stthomas.edu/admissions-tuition/index.html**) runs a low-tuition cohort **Associate of Arts (AA)** model bundling meals, textbooks, transit, and advising to bridge students into four-year bachelor’s completion.\n\nDomestic students submit the **FAFSA** (usa.gov/fafsa) for federal Pell Grants, **Minnesota State Grants** (for eligible MN residents), and St. Thomas institutional aid — verify current tuition schedules, Dougherty cohort criteria, and financial-aid deadlines on stthomas.edu and usa.gov/fafsa.',
      },
      {
        headingEn: 'Software/Data Science MS, Opus MBA, Doctorates & Minneapolis School of Law (JD/LLM)',
        bodyEn:
          'Postgraduate candidates in Software Engineering, Data Science, Manufacturing/Mechanical Engineering, Opus MBA/MS Business, Counseling Psychology, Social Work, and Education apply via **stthomas.edu/admissions/graduate/index.html**, while **Juris Doctor (JD)** and **LLM** candidates apply via LSAC to the School of Law in downtown Minneapolis.',
      },
      {
        headingEn: 'International Tommies: 5 English exam options, merit awards & OISS Form I-20',
        bodyEn:
          'International undergraduate and graduate candidates (**stthomas.edu/admissions/international/undergraduate/english-proficiency/index.html**) upload academic transcripts, automatic/competitive international merit-scholarship items, and English scores from **TOEFL iBT**, **IELTS Academic**, **Duolingo English Test**, **PTE Academic**, or **Cambridge C1 Advanced**.\n\nAdmitted students verify funding with **Office of International Students & Scholars (OISS)** for SEVIS Form I-20 issuance ahead of F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify current rules on stthomas.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Dougherty Family College fit inside the University of St. Thomas?',
        answerEn:
          'Located on St. Thomas’s downtown Minneapolis campus (dfc.stthomas.edu), Dougherty Family College awards a cohort-based two-year Associate of Arts degree engineered to articulate directly into four-year bachelor’s majors.',
      },
      {
        questionEn: 'Does the University of St. Thomas charge an application fee or require SAT/ACT scores?',
        answerEn:
          'Undergraduate applications on both the St. Thomas portal and Common App carry no application fee, and first-year admission is test-optional (stthomas.edu/admissions/undergraduate/index.html).',
      },
    ],
  },

  'xavier-university-of-louisiana-admission-guide': {
    descriptionEn:
      'Xavier University of Louisiana (XULA) New Orleans admissions (xula.edu): HBCU pre-medical & STEM Arts & Sciences, College of Pharmacy (PharmD), test-optional Common App / XULA freshman review, TOPS/FAFSA, and F-1 I-20s.',
    sections: [
      {
        headingEn: 'New Orleans HBCU pre-medical & STEM hub: Arts & Sciences + Common App entry',
        bodyEn:
          'Situated in **New Orleans, Louisiana** (**xula.edu/academics/collegeprogram.html**), **Xavier University of Louisiana (XULA)** is a private Historically Black University widely recognized for biological sciences, chemistry, pre-medical advising, bioinformatics/computer science, public health, psychology, business, and pharmacy across its **College of Arts and Sciences**, **College of Pharmacy**, and **Graduate School**.\n\nFirst-time freshmen apply via the Common App or XULA’s institutional application (**xula.edu/admissions/undergraduate-admission/firsttimefreshmen/index.html**), evaluated on secondary core coursework and GPA under XULA’s test-optional SAT/ACT policy — confirm current application-fee and waiver terms directly on xula.edu.',
      },
      {
        headingEn: 'Single private tuition schedule, Louisiana TOPS coordination & FAFSA aid',
        bodyEn:
          'XULA’s Office of Student Accounts (**xula.edu/fiscal-services/office-of-student-accounts/**) publishes a single private undergraduate tuition, mandatory fee, and residence-hall schedule regardless of state residency, paired with automatic freshman academic merit scholarships.\n\nU.S. citizens and eligible non-citizens file the **FAFSA** (usa.gov/fafsa) to combine federal Pell Grants, Direct Loans, **Louisiana TOPS** awards (for qualifying Louisiana high-school graduates), and XULA institutional grants — verify current tuition schedules, TOPS eligibility, and financial-aid deadlines on xula.edu and usa.gov/fafsa.',
      },
      {
        headingEn: 'XULA College of Pharmacy (PharmCAS PharmD) & Graduate School master’s tracks',
        bodyEn:
          'After completing required pre-pharmacy chemistry, biology, anatomy, and calculus credits, **Doctor of Pharmacy (PharmD)** candidates apply via **PharmCAS** to XULA’s **College of Pharmacy**, whereas Master’s/graduate candidates in Physician Assistant Studies, Public Health/Health Equity, Pharmaceutical Sciences, Speech-Language Pathology, Counseling, and Education apply through **xula.edu/graduateschool/index.html**.',
      },
      {
        headingEn: 'Center for Intercultural and International Programs (CIIP), English exams & Form I-20',
        bodyEn:
          'Non-U.S. applicants coordinate with XULA Admissions and the **Center for Intercultural and International Programs** (**xula.edu/international-ed/**), submitting course-by-course evaluated foreign transcripts and English-proficiency scores from **TOEFL iBT**, **IELTS Academic**, or the **Duolingo English Test**.\n\nAdmitted students submit certified bank/affidavit documentation covering XULA’s annual cost schedule to obtain SEVIS Form I-20 for F-1 visa appointments. Rules change frequently — this is general information, not immigration advice; verify active deadlines and SEVIS rules on xula.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Xavier University of Louisiana require SAT or ACT scores for first-time freshmen?',
        answerEn:
          'No — XULA evaluates first-time freshman files test-optionally on both the Common App and its institutional portal (xula.edu/admissions/undergraduate-admission/firsttimefreshmen/index.html).',
      },
      {
        questionEn: 'Which English exams are listed on XULA’s international student admissions page?',
        answerEn:
          'XULA accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test alongside evaluated foreign transcripts (xula.edu/international-ed/).',
      },
    ],
  },

  // ── Australia & New Zealand (8 guides) ───────────────────────────────────
  'cost-of-studying-in-australia-for-international-students': {
    descriptionEn:
      'Total AUD budget structure for international study in Australia: CRICOS annual/EFTSL course tuition, Home Affairs Subclass 500 12-month living-cost threshold, upfront multi-year OSHC, VAC charges, and official verification.',
    sections: [
      {
        headingEn: 'Separating CRICOS university tuition from city living & upfront visa charges (AUD)',
        bodyEn:
          'Building an accurate Australian study budget (**studyaustralia.gov.au**) requires keeping three Australian-dollar (**AUD**) cost streams distinct rather than relying on a single blended estimate: (1) **CRICOS-registered international tuition** billed per unit/EFTSL by your university, (2) **city-specific living outlays** (rent, bond, groceries, public transit, utilities), and (3) **upfront pre-departure outlays** — full-duration Overseas Student Health Cover (OSHC) and the Subclass 500 Visa Application Charge (VAC).\n\nBecause every Australian university resets international unit rates each calendar year and Department of Home Affairs revises statutory visa thresholds independently, pull every live AUD figure from the specific university fee schedule and **immi.homeaffairs.gov.au**.',
        bullets: [
          'CRICOS international tuition — billed per study load (1.0 EFTSL standard year) in AUD',
          'Ongoing city expenses — rent, rental bond, groceries, Opal/Myki/go card transit & utilities',
          'Upfront pre-visa charges — multi-year OSHC policy + Subclass 500 Visa Application Charge (VAC)',
        ],
      },
      {
        headingEn: 'How Australian universities price international tuition by EFTSL & discipline band',
        bodyEn:
          'Australian universities quote international coursework fees on an **indicative annual fee (1.0 EFTSL — typically 8 standard units / 48 credit points)** basis, yet charge students semester-by-semester according to the **exact discipline band of each enrolled unit** — meaning clinical medicine, dentistry, veterinary science, laboratory science, and engineering units carry substantially higher AUD rates than humanities, education, or classroom commerce units, and annual indexation clauses commonly increase Year 2–4 unit fees.\n\nBecause quoting a generic national average hides those unit-band and indexation mechanics, open your exact CRICOS course code on the university’s international fee page for your intake year.',
      },
      {
        headingEn: 'Actual city rent vs Home Affairs’ Subclass 500 12-month financial-capacity figure',
        bodyEn:
          'Do not confuse **actual weekly living costs** in Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, or regional campuses with the **statutory Subclass 500 financial-capacity threshold** set by the Australian Department of Home Affairs (**immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500**): for visa lodgement, Home Affairs specifies a fixed 12-month living-cost figure for the primary student (plus defined partner, child, and schooling add-ons where family members accompany you) alongside first-year unpaid tuition and return travel.\n\nHome Affairs updates that statutory AUD living-cost figure periodically — this is general information, not immigration or financial advice; verify the current AUD threshold and acceptable bank/income evidence directly on immi.homeaffairs.gov.au before lodging.',
        bullets: [
          'Market rent & living costs vary sharply between inner Sydney/Melbourne and regional/smaller capitals',
          'Subclass 500 financial-capacity rule requires documenting 12 months of living + Year-1 unpaid tuition + travel',
          'Check partner/dependant and school-age child AUD add-on rules on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'Upfront policy-length OSHC, Student Services & Amenities Fee (SSAF) & VAC',
        bodyEn:
          'Unlike monthly pay-as-you-go health schemes, Condition 8501 on Subclass 500 generally requires purchasing **Overseas Student Health Cover (OSHC)** from an approved Australian insurer covering your **entire planned visa duration (from pre-course arrival through post-course visa expiry)** prior to visa grant.\n\nAdd the university’s annual **Student Services and Amenities Fee (SSAF)**, Home Affairs’ **Subclass 500 Visa Application Charge (VAC)**, biometrics/medical panel-physician fees, four-week Australian rental bond, and lab/clinical uniform costs to your pre-departure cashflow worksheet.',
        bullets: [
          'Upfront OSHC premium covering full visa length (single vs couple vs family OSHC rates differ)',
          'Non-refundable Subclass 500 Visa Application Charge (VAC) + panel-physician medical & biometrics',
          'Annual campus SSAF, 4-week rental bond, and clinical placement travel/immunisation outlays',
        ],
      },
      {
        headingEn: 'Four-step AUD cashflow worksheet (without counting part-time wages toward tuition)',
        bodyEn:
          'Assemble your budget in sequence: (1) multiply your CRICOS course’s official Year-1 EFTSL fee by total course length (allowing for annual university fee indexation), deducting only confirmed written tuition scholarships; (2) check Home Affairs’ current 12-month AUD living-cost figure against real weekly rent in your campus suburb; (3) add full-duration OSHC, VAC, flights, and arrival bond; and (4) treat Condition 8105 fortnightly part-time earnings strictly as pocket-money cushion — never as a substitute for tuition or Subclass 500 proof of funds.',
      },
    ],
    faqs: [
      {
        questionEn: 'What does "1.0 EFTSL indicative annual tuition" mean on an Australian university page?',
        answerEn:
          '1.0 EFTSL represents one standard full-time year of study (typically two semesters / 8 standard units), though universities bill each unit individually and apply annual fee indexation — check the exact CRICOS course page for your intake.',
      },
      {
        questionEn: 'Why must Overseas Student Health Cover (OSHC) be paid upfront for multiple years?',
        answerEn:
          'Department of Home Affairs Subclass 500 rules generally require continuous OSHC covering the full length of your student visa rather than a single semester, making multi-year OSHC a significant upfront pre-visa expense.',
      },
      {
        questionEn: 'Where do I verify the exact AUD financial-capacity amount for Subclass 500?',
        answerEn:
          'Open the "Gather your documents" step on immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500 — Home Affairs sets and periodically adjusts the 12-month primary-applicant, partner, and dependant AUD amounts (general information, not immigration advice).',
      },
      {
        questionEn: 'Can Condition 8105 fortnightly work earnings satisfy the Subclass 500 financial-capacity check?',
        answerEn:
          'No — prospective Subclass 500 applicants must demonstrate genuine upfront access to required tuition, living, and travel funds before arrival and should never depend on local casual work to pay university tuition.',
      },
    ],
  },

  'deakin-university-admission-guide': {
    descriptionEn:
      'Deakin University (Victoria, Australia) international admissions (deakin.edu.au): Melbourne Burwood, Geelong Waterfront/Waurn Ponds & Warrnambool campuses, T1/T2/T3 trimesters, StudyLink vs authorised agents, and Deakin College / DUELI.',
    sections: [
      {
        headingEn: 'Melbourne Burwood, Geelong (Waterfront & Waurn Ponds) & Warrnambool campuses',
        bodyEn:
          'Chartered as an Australian public university in **Victoria** and a member of the Australian Technology Network (**deakin.edu.au/about-deakin/locations/campuses**, **education.gov.au**), **Deakin University** delivers CRICOS-registered on-campus courses across **Melbourne Burwood** (its largest metropolitan site), **Geelong Waurn Ponds** (engineering, medicine/health, regional research precinct), **Geelong Waterfront** (architecture, nursing, business, law), and coastal **Warrnambool** (note that online Cloud Campus study alone does not support an onshore Subclass 500 visa — check CRICOS campus availability per degree).',
      },
      {
        headingEn: 'Course-by-course academic prerequisites on deakin.edu.au',
        bodyEn:
          'Deakin publishes country-specific Year-12 equivalency scores (including CBSE/ISC/state Class 12, IB, GCE A-Levels, and foundation diplomas) alongside undergraduate subject prerequisites (for example mathematics or sciences) and postgraduate bachelor’s-equivalency + work/portfolio rules (**deakin.edu.au/international-students/entry-requirements**).\n\nOpen your exact bachelor’s or master’s course page on deakin.edu.au to verify campus delivery, CRICOS code, certified transcript rules, and any CASPer/interview or portfolio requirements.',
        bullets: [
          'Country-by-country secondary or bachelor’s equivalency checked per Deakin course page',
          'Subject prerequisites (e.g. maths, sciences, or relevant first degree) enforced by faculty',
          'English-proficiency band matched to the specific course tier (see Bands A–D / professional rules)',
          'Certified transcripts, graduation certificates, CV/statement (where requested), and valid passport',
        ],
      },
      {
        headingEn: 'Deakin English-proficiency bands vs Home Affairs Subclass 500 English rules',
        bodyEn:
          'Across **deakin.edu.au/international-students/entry-requirements**, Deakin assigns courses to structured English-proficiency tiers — setting higher overall and sub-band minimums on accredited Nursing, Teaching/Education, Law, and clinical Health degrees than on standard commerce or IT courses.\n\nKeep university admission and immigration separate: if you fall slightly short of Deakin’s direct score you can package **DUELI (Deakin University English Language Institute)** EAP weeks (**deakin.edu.au/study/entry-pathways/deakin-college**), while separately confirming acceptable test types for **Subclass 500** on **immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500**.',
        bullets: [
          'Deakin sets course-specific overall and individual-band minimums on deakin.edu.au',
          'Accredited Nursing, Teaching, and clinical degrees require higher band floors without sub-band dips',
          'DUELI English for Academic Purposes (EAP) pathways can package ahead of eligible Deakin degrees',
          'Verify Department of Home Affairs Subclass 500 approved tests separately on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'Packaged offers via Deakin College (Foundation & Diplomas) and DUELI',
        bodyEn:
          'Located directly on Deakin campuses, **Deakin College** (**deakin.edu.au/study/entry-pathways/deakin-college**) teaches Foundation Programmes (leading into Year 1 of a Deakin bachelor’s degree) and **Diplomas** (in Business, Commerce, Computing, Construction, Design, Engineering, Film/TV, Health Sciences, Communication, Science) engineered to articulate with **up to 8 credit points (Year 1) into Year 2** of linked Deakin bachelor’s degrees upon meeting weighted-average progression marks.\n\nApplicants needing English preparation first can also receive a **packaged offer + linked CoEs** combining DUELI and/or Deakin College with their target Deakin degree — verify exact unit-credit articulation on deakin.edu.au.',
      },
      {
        headingEn: 'Trimester 1 (March), Trimester 2 (July) & Trimester 3 (November) calendars',
        bodyEn:
          'Instead of a two-semester calendar, Deakin runs a **three-trimester academic year** (**deakin.edu.au/study/how-to-apply/application-dates**): **Trimester 1 (March)**, **Trimester 2 (July)**, and **Trimester 3 (November)**, plus medical/semester-specific calendars on select clinical courses — check which trimesters open international intakes for your exact course code.',
      },
      {
        headingEn: 'VTAC + StudyLink (Australian Year 12) vs StudyLink Connect / Deakin-authorised agents',
        bodyEn:
          'Check **deakin.edu.au/study/how-to-apply/international-student-applications** for the exact channel matching your residence and qualification: international students completing **Australian Year 12** (in Australia or offshore) apply via **both VTAC and StudyLink Connect**, Higher Degrees by Research (PhD/Master by Research) follow Deakin’s HDR supervisor-expression workflow, and other coursework applicants check Deakin’s country rules on whether to submit directly in **StudyLink Connect** or through a **Deakin-authorised education agent**.\n\nAfter accepting an offer and receiving your Confirmation of Enrolment (CoE), consult **immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500** for Subclass 500 requirements (general information, not immigration advice).',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Victorian cities host Deakin University’s physical campuses?',
        answerEn:
          'Deakin operates four physical campuses in Victoria — Melbourne Burwood, Geelong Waterfront, Geelong Waurn Ponds, and Warrnambool (deakin.edu.au/about-deakin/locations/campuses) — confirm on-campus CRICOS availability on your course page.',
      },
      {
        questionEn: 'Does every Deakin degree admit new international students in Trimester 3 (November)?',
        answerEn:
          'No — while Deakin operates Trimester 1 (March), Trimester 2 (July), and Trimester 3 (November), individual faculties open international intakes in specific trimesters only; check deakin.edu.au/study/how-to-apply/application-dates and your course page.',
      },
      {
        questionEn: 'Why do some nationalities apply to Deakin via an authorised agent rather than direct StudyLink?',
        answerEn:
          'Deakin’s international application rules (deakin.edu.au/study/how-to-apply/international-student-applications) require applicants from designated countries/regions to lodge via an official Deakin-authorised representative while allowing others to file directly in StudyLink Connect.',
      },
      {
        questionEn: 'Where are Deakin’s exact IELTS and PTE course bands published?',
        answerEn:
          'Each Deakin course page and deakin.edu.au/international-students/entry-requirements specify the English band (overall + minimum sub-score) required for that exact undergraduate or postgraduate course.',
      },
      {
        questionEn: 'How does a Deakin College Diploma connect to Year 2 of a Deakin Bachelor’s degree?',
        answerEn:
          'Completing an aligned Deakin College Diploma and meeting the stated progression WAM transfers agreed credit toward Year 2 of the linked Deakin bachelor’s degree (deakin.edu.au/study/entry-pathways/deakin-college).',
      },
      {
        questionEn: 'Should I check English test acceptance on both Deakin’s website and Home Affairs?',
        answerEn:
          'Yes — check deakin.edu.au/international-students/entry-requirements for course admission AND immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500 separately for approved student-visa English tests.',
      },
    ],
  },

  'english-language-requirements-for-australian-universities': {
    descriptionEn:
      'Australian university admission English vs Home Affairs Subclass 500 visa English: AQF 10-level degrees vs ELICOS bridging, 7 August 2025 Home Affairs approved-test update (no at-home tests), and official verification.',
    sections: [
      {
        headingEn: 'Two independent gatekeepers: Academic Senate admission vs Home Affairs Subclass 500',
        bodyEn:
          'Prospective students bound for Australia navigate **two legally separate English checks**: (1) the **academic admission requirement** set by your university’s Academic Board for a specific CRICOS course, and (2) the **Subclass 500 migration English requirement** enforced by the Australian Department of Home Affairs (**immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language**).\n\nClearing a university’s conditional or online-test rule **never overrides** Home Affairs’ approved test list for a student visa (and vice versa) — check both official sources before paying a test fee.',
        bullets: [
          'Gate 1 (Academic): university- and course-specific overall + sub-band floor on .edu.au admissions pages',
          'Gate 2 (Immigration): Department of Home Affairs Subclass 500 English rules on immi.homeaffairs.gov.au',
          'Always choose a test format and target score that satisfies BOTH gates simultaneously',
        ],
      },
      {
        headingEn: 'Where ELICOS sits beside Australia’s 10-level AQF degree ladder',
        bodyEn:
          'Degree, diploma, and doctoral credentials sit inside the ten-level **Australian Qualifications Framework (AQF, aqf.edu.au/framework/aqf-levels)** (from Certificate I up to Level 7 Bachelor’s, Level 8 Honours/Grad Dip, Level 9 Master’s, and Level 10 Doctoral), whereas intensive English preparation operates in a separate CRICOS-regulated sector: **ELICOS (English Language Intensive Courses for Overseas Students)** (**studyaustralia.gov.au/en/plan-your-studies/australias-education-system**).\n\nApplicants who meet academic prerequisites yet sit 0.5–1.0 IELTS-equivalent band below direct course entry commonly receive a **packaged offer** pairing an approved 10-to-20-week campus **ELICOS / EAP** course ahead of their AQF degree (provided they also meet Home Affairs’ lower packaged-ELICOS visa floor).',
        bullets: [
          'AQF Levels 1–10 govern formal vocational and university qualifications (aqf.edu.au)',
          'ELICOS governs CRICOS-registered academic English bridging courses outside AQF levels',
          'Direct-Entry English for Academic Purposes (EAP) packages require clearing internal exit assessments',
        ],
      },
      {
        headingEn: 'Centre-based English exams accepted across Australian universities',
        bodyEn:
          'For direct coursework and research admission, Australian universities routinely list **IELTS Academic** (ielts.org, including check on One Skill Retake acceptance per campus/board), **PTE Academic**, **TOEFL iBT** (test-centre sittings), and **Cambridge C1 Advanced / C2 Proficiency**, with higher sub-band minimums in Speaking/Listening/Writing on AHPRA-accredited Nursing, Midwifery, Medicine, Pharmacy, Social Work, and Initial Teacher Education degrees.\n\nConfirm exact accepted exam variants, sub-band minimums, and two-year test-date validity windows on your exact course’s .edu.au page.',
        bullets: [
          'Standard university list: IELTS Academic, PTE Academic, centre-based TOEFL iBT & C1 Advanced',
          'Regulated health (AHPRA) & teacher-education degrees enforce stricter sub-band floors and non-waiver rules',
          'Verify whether IELTS One Skill Retake is accepted by both your faculty AND any professional board',
        ],
      },
      {
        headingEn: 'Prior English-medium schooling waivers and why professional boards may still ask for a test',
        bodyEn:
          'Many Australian universities publish English-test waivers for applicants who completed senior secondary or multi-year university qualifications taught and assessed wholly in English in university-listed countries (within a specified recency window such as two to five years).\n\nTreat waivers carefully: first, professional accreditation bodies (such as Nursing/Midwifery or Teaching regulators) often **refuse** generic university English waivers; second, a university waiver does not automatically exempt you from presenting an English test inside ImmiAccount if Home Affairs’ Document Checklist Tool requests one.',
      },
      {
        headingEn: 'Home Affairs Subclass 500 rules: named bands, 7 August 2025 test list & zero at-home tests',
        bodyEn:
          'On **immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language**, the Department of Home Affairs classifies English across five statutory tiers — **Functional, Vocational, Competent, Proficient, and Superior English** — and updated its **approved English language tests and score mappings on 7 August 2025**.\n\nCrucially, Home Affairs **does not accept completely online / at-home English tests** (such as TOEFL iBT Home Edition, IELTS Online, or other remote-proctored sittings) for Australian visa purposes. Because visa score cut-offs for direct Subclass 500 vs packaged ELICOS/foundation streams are set by legislative instrument, verify the live table on immi.homeaffairs.gov.au — this is general information, not immigration advice.',
      },
      {
        headingEn: 'Booking checklist to avoid retaking an ineligible test format',
        bodyEn:
          'Before registering for an exam sitting: (1) check the highest overall and sub-band score across all shortlisted Australian courses; (2) check Home Affairs’ active approved-test list and Subclass 500 Document Checklist Tool on **immi.homeaffairs.gov.au**; (3) book an **in-person test-centre sitting** (never an at-home remote test if applying for a visa); and (4) ensure your test date will remain within validity through both CoE issuance and visa lodgement.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why must I avoid online "at-home" English tests when planning an Australian student visa?',
        answerEn:
          'Per immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language, the Department of Home Affairs rejects completely online/at-home English tests for Australian visa applications, even if an overseas university lists one.',
      },
      {
        questionEn: 'What happened on 7 August 2025 to Australia’s migration English test list?',
        answerEn:
          'Home Affairs updated the approved English tests and score mappings accepted across its Functional–Superior English visa framework from 7 August 2025; check the current test list and transition dates directly on immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'How does an ELICOS packaged offer work if my score is 0.5 band below university entry?',
        answerEn:
          'Universities can bundle a CRICOS-registered ELICOS academic-English bridging course ahead of your AQF degree on packaged CoEs, provided your score meets both the university’s ELICOS entry bar and Home Affairs’ packaged-ELICOS visa minimum.',
      },
      {
        questionEn: 'If a university waives IELTS based on my English-medium schooling, can Home Affairs still require a test?',
        answerEn:
          'Yes — university admission waivers and Subclass 500 immigration evidence rules are separate; check Home Affairs’ Document Checklist Tool on immi.homeaffairs.gov.au (general information, not immigration advice).',
      },
    ],
  },

  'how-to-study-medicine-in-australia-and-new-zealand': {
    descriptionEn:
      'Medical school admissions in Australia & New Zealand: UCAT ANZ (ucat.edu.au) school-leaver MBBS/BMedSc-MD vs ACER GAMSAT (gamsat.acer.org) & GEMSAS graduate-entry MD, Otago HSFY / Auckland MBChB & Waikato, and MMI.',
    sections: [
      {
        headingEn: 'School-leaver (5–6 year) vs Graduate-entry (4-year MD) medical pathways',
        bodyEn:
          'Accredited medical schools across Australia and New Zealand recruit through two distinct structural tracks: **school-leaver / direct-entry primary medical programmes** (typically 5–6 years full-time after Year 12 or equivalent, conferring MBChB, MBBS, or combined BMedSc/MD titles) and **four-year graduate-entry Doctor of Medicine (MD)** programmes open to applicants holding (or completing) a recognised bachelor’s degree.\n\nBecause several universities run exclusively graduate-entry MD intakes while others admit school-leavers (or reserve bonded/provisional seats), check your exact applicant category — **domestic vs international full-fee** — on each medical faculty’s official website first.',
        bullets: [
          'School-leaver direct / provisional route: 5–6 years post-secondary (MBBS, MBChB, or BMedSc + MD)',
          'Graduate-entry route: 4-year Doctor of Medicine (MD) following a completed bachelor’s degree',
          'Domestic CSP/BMP places and international full-fee quotas use separate tests, portals & closing dates',
        ],
      },
      {
        headingEn: 'UCAT ANZ (ucat.edu.au) vs ACER GAMSAT (gamsat.acer.org) / MCAT for international graduate entry',
        bodyEn:
          'For **school-leaver medicine** across participating Australian and New Zealand consortium universities, candidates sit the computer-based **UCAT ANZ** (**ucat.edu.au**) during the annual July–August testing window, currently comprising **Verbal Reasoning, Decision Making, Quantitative Reasoning, and Situational Judgement** (always confirm active subtests and booking March–May deadlines on ucat.edu.au).\n\nFor **graduate-entry MD seats in Australia**, domestic applicants almost universally sit ACER’s **GAMSAT** (**gamsat.acer.org**) — testing Reasoning in Humanities & Social Sciences, Written Communication, and Reasoning in Biological & Physical Sciences in March/September — whereas **international graduate-entry MD applicants** at many Australian medical schools may submit **either GAMSAT or North American MCAT** (and for school-leaver international routes, sometimes **ISAT** vs UCAT ANZ depending on the university) — verify your exact category’s test on the medical school page.',
        bullets: [
          'UCAT ANZ (ucat.edu.au): 4-subtest CBT (VR, DM, QR, SJT) for Consortium school-leaver medicine',
          'GAMSAT (gamsat.acer.org): ACER humanities, essay & bio/physical-science exam for Australian graduate-entry MD',
          'International applicants: check whether your target school specifies ISAT/UCAT ANZ (UG) or GAMSAT/MCAT (PG)',
        ],
      },
      {
        headingEn: 'Australian portals: domestic GEMSAS (gemsas.edu.au) & TACs vs direct international applications',
        bodyEn:
          'In Australia, **GEMSAS** (**gemsas.edu.au**) runs the centralized preference-ranking and weighted-GPA portal for participating graduate-entry medical schools — note that **GEMSAS explicitly serves domestic applicants** (and non-GEMSAS Australian MD schools such as Sydney or Flinders, plus **international graduate-entry MD applicants**, often apply directly to each university or via separate international windows).\n\nSimilarly, domestic school-leaver applicants apply via state Tertiary Admissions Centres (UAC, VTAC, QTAC, SATAC, TISC) alongside UCAT ANZ, whereas international school-leavers check whether to apply directly to the university or via the relevant TAC.',
        bullets: [
          'GEMSAS (gemsas.edu.au): centralized GPA + preference system for domestic graduate-entry MD across member schools',
          'Non-GEMSAS Australian MD schools and most international MD quotas require direct university applications',
          'School-leaver medicine: state TACs (domestic) vs direct/TAC international rules with early closing dates',
        ],
      },
      {
        headingEn: 'New Zealand MBChB pathways: Otago HSFY, Auckland Biomedical/Health Science & Waikato',
        bodyEn:
          'New Zealand’s established six-year **MBChB** degrees sit at the **University of Otago** (**otago.ac.nz/healthsciences/students/professional/medicine**) and the **University of Auckland**, alongside the confirmed **New Zealand Graduate School of Medicine** initiative at the **University of Waikato** (verify active opening timeline on waikato.ac.nz).\n\nUnlike direct Day-1 Australian school-leaver entry, incoming school-leavers at Otago and Auckland first complete a competitive **Year-1 common health year** — Otago’s **Health Sciences First Year (HSFY)** in Dunedin or Auckland’s first-year **BHSc / BSc Biomedical Science** — competing on Year-1 paper grades, **UCAT ANZ**, and interviews (MMI at Auckland; category thresholds at Otago), alongside separate Graduate entry streams; check strict **international seat caps** on otago.ac.nz and auckland.ac.nz.',
        bullets: [
          'University of Otago (HSFY → MBChB Years 2–6) and University of Auckland (Year-1 BHSc/Biomed → MBChB)',
          'University of Waikato graduate-entry medical school confirmed — verify current status officially',
          'Confirm international-student seat caps across Year-1 HSFY/Biomed and Graduate MBChB categories before enrolling',
        ],
      },
      {
        headingEn: 'Multiple Mini Interviews (MMI), clinical compliance & post-degree internship warnings',
        bodyEn:
          'Shortlisted medical candidates almost always complete a **Multiple Mini Interview (MMI)** — timed 6-to-10-station circuits probing ethical reasoning, empathy, teamwork, indigenous/rural health awareness, and communication — combined with academic GPA and UCAT ANZ/GAMSAT/MCAT/ISAT weights.\n\nInternational applicants must also research **post-graduation hospital internship (PGY1) allocation priorities** in Australia and New Zealand plus any home-country medical regulator rules before paying high clinical tuition; no prep provider can promise an MBChB/MD offer or an internship placement. Rules change frequently — this is general information, not medical-licensing, clinical, or immigration advice; verify current admission, internship, and registration rules directly with each medical school, AHPRA/MCNZ, and your home-country medical regulator before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which four subtests currently make up the UCAT ANZ exam?',
        answerEn:
          'Per ucat.edu.au, UCAT ANZ assesses Verbal Reasoning, Decision Making, Quantitative Reasoning, and Situational Judgement in a computer-based sitting — verify current subtests and March–May booking dates on ucat.edu.au.',
      },
      {
        questionEn: 'Can international applicants use GEMSAS to apply to Australian graduate-entry MD schools?',
        answerEn:
          'GEMSAS (gemsas.edu.au) states that its centralized portal is for domestic applicants; international graduate-entry MD candidates normally apply directly to each Australian university (or its authorised representative) using GAMSAT or MCAT per school rules.',
      },
      {
        questionEn: 'How does Otago’s Health Sciences First Year (HSFY) route into MBChB work?',
        answerEn:
          'At the University of Otago (otago.ac.nz/healthsciences/students/professional/medicine), school-leavers enrol first in the prescribed seven-paper HSFY year in Dunedin and sit UCAT ANZ, competing for entry into Year 2 of the MBChB.',
      },
      {
        questionEn: 'What does a medical Multiple Mini Interview (MMI) evaluate?',
        answerEn:
          'An MMI rotates candidates through timed independent stations evaluating structured communication, clinical ethics, empathy, and situational reasoning rather than science recall.',
      },
      {
        questionEn: 'Does graduating with an Australian or NZ medical degree promise a local PGY1 hospital internship for international students?',
        answerEn:
          'No — state/national intern matching systems prioritize domestic graduates ahead of international full-fee graduates, so international applicants must verify current intern-priority tiers and home-country licensing rules before committing.',
      },
    ],
  },

  'lodging-the-subclass-500-in-immiaccount-step-by-step': {
    descriptionEn:
      'Step-by-step ImmiAccount guide for Australia’s Student visa (Subclass 500, Form 157A): CoE & OSHC policy entry, Document Checklist Tool, Genuine Student (GS) answers, VAC payment, TRN tracking & s56 requests.',
    sections: [
      {
        headingEn: 'Creating your personal ImmiAccount for online Form 157A (Subclass 500)',
        bodyEn:
          'Every offshore and onshore application for Australia’s **Student visa (Subclass 500)** is lodged electronically inside **ImmiAccount** (**immi.homeaffairs.gov.au/help-support/tools/immiaccount**), the Department of Home Affairs’ self-service portal replacing paper **Form 157A**.\n\nInside ImmiAccount you draft responses across multiple sittings, attach categorized PDFs, remit the Visa Application Charge (VAC), and receive statutory correspondence. Rules change frequently — this is general information, not immigration advice; verify current eligibility and VAC tariffs on **immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500** before lodging.',
      },
      {
        headingEn: 'Running Home Affairs’ Document Checklist Tool before opening Form 157A',
        bodyEn:
          'On the official Subclass 500 page (**immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500**), run Home Affairs’ **Document Checklist Tool** (selecting your passport country and your CRICOS education provider) so you assemble every required PDF scan before starting your online form:',
        bullets: [
          'Current passport bio-page, national identity card, and travel/employment history dates',
          'Electronic Confirmation of Enrolment (CoE) codes (or packaged ELICOS + main-course CoE codes) — never just an Offer Letter',
          'Drafted word-count-checked answers + supporting evidence for the targeted Genuine Student (GS) prompts',
          'Upfront Overseas Student Health Cover (OSHC) certificate naming your insurer, policy number, and start/end dates',
          'Subclass 500 financial-capacity bank/income proofs and approved test-centre English report (where required by the Checklist Tool)',
          'HAP ID health-examination referral / police clearances if completing upfront checks',
        ],
      },
      {
        headingEn: 'Inside ImmiAccount: entering CoE codes, GS responses, PDF attachments & VAC',
        bodyEn:
          'Once your scans (clean colour PDFs within ImmiAccount’s per-file MB and total-attachment caps, accompanied by NAATI/accredited English translations for non-English documents) are ready, follow the online **Student Visa (500)** wizard inside ImmiAccount:',
        bullets: [
          'Sign in at immi.homeaffairs.gov.au/help-support/tools/immiaccount → New application → Student → Student Visa (500)',
          'Enter your CoE code(s), OSHC policy details, family-unit declarations, education/employment history, and character/health declarations accurately',
          'Complete each structured Genuine Student (GS) question box within Home Affairs’ strict character/word limit and cross-reference uploaded evidence',
          'Attach every supporting PDF under its matching ImmiAccount document category BEFORE clicking Submit (incomplete "decision-ready" files risk refusal without further request)',
          'Pay the Visa Application Charge (VAC) online and record your generated Transaction Reference Number (TRN)',
        ],
      },
      {
        headingEn: 'Post-lodgement: Biometrics letters, HAP ID panel medicals & s56 requests',
        bodyEn:
          'Immediately after payment, check ImmiAccount’s **Messages** tab: Home Affairs automatically generates any required **Biometrics Collection Letter** (strict 14-day booking window in many jurisdictions) and **Health Examinations (HAP ID)** referral for a BUPA/panel physician.\n\nIf a case officer issues a **Request for More Information (s56)** inside ImmiAccount, upload the exact requested file before the stated calendar deadline, and **do not purchase non-refundable flights** until your written Visa Grant Notice appears — check Home Affairs’ Visa Processing Time Guide on **immi.homeaffairs.gov.au**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where does Form 157A appear when lodging Subclass 500 online?',
        answerEn:
          'Form 157A is the statutory designation of the Student visa (Subclass 500) application generated dynamically inside ImmiAccount when you choose New Application → Student → Student Visa (500) on immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Why should I attach all financial, English, and GS evidence BEFORE paying the VAC?',
        answerEn:
          'Case officers can decide a Subclass 500 application solely on the documents attached at lodgement without necessarily issuing a follow-up request, so attach every Checklist Tool item prior to submitting.',
      },
      {
        questionEn: 'Does ImmiAccount save an unfinished Subclass 500 draft?',
        answerEn:
          'Yes — you can save each completed page inside ImmiAccount, review the printable summary for typos against your passport and CoE, attach documents, and pay when ready.',
      },
      {
        questionEn: 'What is a Transaction Reference Number (TRN) in ImmiAccount?',
        answerEn:
          'Your TRN is the unique reference identifier assigned to your online Subclass 500 application, used to track application status, link panel-physician/biometrics steps, and read Home Affairs messages.',
      },
      {
        questionEn: 'How can I check current Subclass 500 processing times?',
        answerEn:
          'Use the official Visa Processing Time Guide on immi.homeaffairs.gov.au (separated into Higher Education, Postgraduate Research, Vocational, etc.); times are historical percentiles, never individual guarantees.',
      },
    ],
  },

  'midwifery-degrees-in-australia-and-new-zealand': {
    descriptionEn:
      'Studying Midwifery in Australia & New Zealand: direct-entry Bachelor of Midwifery vs post-RN graduate routes, Continuity of Care Experiences (CoCE), ANMAC/NMBA (AHPRA) vs Midwifery Council NZ (Te Tatau o te Whare Kahu) registration.',
    sections: [
      {
        headingEn: 'Separate statutory profession from Nursing across Australia and Aotearoa New Zealand',
        bodyEn:
          'Under both Australia’s Health Practitioner Regulation National Law (**nursingmidwiferyboard.gov.au**) and New Zealand’s Health Practitioners Competence Assurance Act (**midwiferycouncil.health.nz**), **Midwifery** is an autonomous, separately titled health profession — not a post-basic ward specialty inside general nursing. Registered Midwives provide primary maternity care across antenatal assessment, intrapartum labour and birth, postpartum recovery, and early neonatal care.\n\nHolding a Bachelor of Nursing alone does **not** permit midwifery practice in either country; you must graduate from an accredited midwifery degree and subsequently obtain registration on the Midwives Register. This guide provides educational and regulatory orientation, never clinical or immigration advice.',
      },
      {
        headingEn: 'Direct-entry Bachelor of Midwifery vs Registered-Nurse graduate-entry tracks',
        bodyEn:
          'Prospective students enter accredited midwifery education via two distinct university structures: (1) a **direct-entry Bachelor of Midwifery (BMid)** (commonly three years in Australia or four years / 480-point tri-semester equivalents in New Zealand, plus four-year dual **Bachelor of Nursing / Bachelor of Midwifery** degrees at selected Australian campuses) open directly after Year 12 without prior nursing study; or (2) a shortened **graduate-entry BMid / Master of Midwifery** for applicants who already hold **local Registered Nurse (RN) registration**.\n\nInternational applicants without existing AHPRA or Nursing Council NZ RN registration normally apply to the **direct-entry Bachelor of Midwifery** — confirm international-student CRICOS/seat availability on each university’s course page.',
        bullets: [
          'Direct-entry Bachelor of Midwifery (or dual BN/BMid in Australia) — zero prior nursing licence required',
          'Post-RN graduate-entry BMid / Grad Dip / Master’s — frequently restricted to locally registered RNs',
          'Check international quota caps early, as hospital maternity-placement seats are strictly capped',
        ],
      },
      {
        headingEn: 'Maternity clinical hours, Continuity of Care Experiences (CoCE) & Lead Maternity Carers',
        bodyEn:
          'Accredited midwifery curricula pair reproductive anatomy/physiology, pharmacology, neonatal resuscitation, and cultural safety (including Aboriginal and Torres Strait Islander health in Australia and Te Tiriti o Waitangi / kahu pokai partnership in Aotearoa New Zealand) with intensive hospital birthing-suite shifts and **Continuity of Care Experiences (CoCE)** — following consenting pregnant women across antenatal appointments, labour/birth (including on-call night/weekend attendance), and postnatal visits.\n\nAfter registration, Australian midwives practise across public/private hospital maternity units, birth centres, and caseload group practices, while New Zealand’s maternity model also features community-based **Lead Maternity Carers (LMCs)** alongside core hospital midwives.',
      },
      {
        headingEn: 'Australia: ANMAC Midwife Accreditation Standards & NMBA / AHPRA registration',
        bodyEn:
          'In Australia, university midwifery programmes are evaluated against the **Australian Nursing and Midwifery Accreditation Council (ANMAC) Midwife Accreditation Standards** (**anmac.org.au/accreditation-standards/midwife**) and approved on the **Nursing and Midwifery Board of Australia (NMBA)** Approved Programs of Study register (**nursingmidwiferyboard.gov.au/accreditation.aspx**).\n\nGraduating from an NMBA-approved Bachelor of Midwifery qualifies you to **apply** to AHPRA/NMBA for registration as a Midwife — subject to meeting NMBA’s **Registration Standard: English Language Skills** (which enforces high overall and per-component IELTS Academic / OET / PTE / TOEFL test-centre rules), criminal-history checks, and recency/insurance declarations.',
        bullets: [
          'Confirm your exact campus & course code sits on NMBA’s Approved Programs of Study list before enrolling',
          'ANMAC standards mandate specific antenatal, birth-attendance, neonatal, and CoCE clinical counts',
          'NMBA/AHPRA registration is a separate post-graduation application with strict NMBA English standards',
        ],
      },
      {
        headingEn: 'New Zealand: Te Tatau o te Whare Kahu (Midwifery Council NZ) Level-7+ degrees',
        bodyEn:
          'In Aotearoa New Zealand, the statutory regulator is **Te Tatau o te Whare Kahu | Midwifery Council of New Zealand** (**midwiferycouncil.health.nz**). Completing a Council-accredited New Zealand Bachelor of Midwifery (NZQF Level 7+, incorporating extensive clinical hours across tertiary and community maternity settings) and passing the **National Midwifery Examination** makes graduates eligible to apply for New Zealand registration and an Annual Practising Certificate (APC).\n\nOverseas-qualified midwives seeking registration without a NZ degree face separate Council international-qualification pathways (restricted recognized jurisdictions, recent post-registration practice hours, competence programmes, and Council English standards) — verify live criteria directly on midwiferycouncil.health.nz.',
      },
      {
        headingEn: 'Pre-application checks: immunization clearance, on-call transport & visa disclaimers',
        bodyEn:
          'Before accepting a midwifery offer, budget for mandatory pre-clinical requirements — Working with Children / Vulnerable Persons checks, national police clearances, full hospital vaccination serology, and reliable local transport for 24-hour on-call Continuity of Care births.\n\nAlthough Registered Midwife appears on skilled-occupation schedules in both countries, migration occupation lists and post-study work rules are set solely by Department of Home Affairs (Australia) and Immigration New Zealand — this is general information, not immigration advice; verify current visa rules officially and reject any agent promising registration or PR.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can school-leavers enter a Bachelor of Midwifery in Australia or NZ without studying nursing first?',
        answerEn:
          'Yes — direct-entry Bachelor of Midwifery (and Australian dual BN/BMid) programmes admit school-leavers directly, whereas shortened post-nursing midwifery pathways normally require an active local RN registration.',
      },
      {
        questionEn: 'What are Continuity of Care Experiences (CoCE) inside an accredited midwifery degree?',
        answerEn:
          'Under ANMAC (anmac.org.au) and NZ Midwifery Council standards, midwifery students partner with a required number of pregnant women longitudinally through antenatal visits, on-call labour/birth, and postnatal checks alongside rostered hospital placements.',
      },
      {
        questionEn: 'How do I verify an Australian midwifery course is approved for AHPRA registration?',
        answerEn:
          'Search the exact university, campus, and qualification title on the Nursing and Midwifery Board of Australia (NMBA) Approved Programs of Study register at nursingmidwiferyboard.gov.au/accreditation.aspx before applying.',
      },
      {
        questionEn: 'Why are English score requirements stricter for midwifery than general degrees?',
        answerEn:
          'Both university faculties (prior to clinical maternity placements) and statutory regulators (NMBA/AHPRA in Australia; Te Tatau o te Whare Kahu in New Zealand) enforce strict health-practitioner English sub-band minimums — verify both sets of scores officially.',
      },
      {
        questionEn: 'Does graduating from an accredited midwifery degree automatically register me or grant a work visa?',
        answerEn:
          'No — post-graduation registration requires a separate application to NMBA/AHPRA or the Midwifery Council of New Zealand (including NZ’s National Midwifery Examination), and post-study visas are governed separately by Home Affairs and Immigration New Zealand.',
      },
    ],
  },

  'new-zealand-student-visa-conditions-explained': {
    descriptionEn:
      'Decoding Immigration New Zealand (INZ) Fee Paying Student Visa eVisa conditions (immigration.govt.nz): named provider/programme/location, Variation of Conditions vs new visa, full-time attendance, and in-study work wording.',
    sections: [
      {
        headingEn: 'Reading your own Immigration New Zealand eVisa letter line by line',
        bodyEn:
          'When **Immigration New Zealand (INZ)** grants a **Fee Paying Student Visa** (**immigration.govt.nz/visas/fee-paying-student-visa/**), your legal permissions are written directly onto your **eVisa** notice rather than inferred from general student blogs.\n\nThis guide explains the statutory clauses printed on an INZ student eVisa — provider/course/campus locks, full-time attendance reporting, work-rights wording, and medical/travel insurance — as general factual information, not licensed New Zealand immigration advice. Rules change periodically; verify active procedures on **immigration.govt.nz/study/once-you-have-a-student-visa/check-or-change-your-student-visa-conditions/** before acting.',
      },
      {
        headingEn: 'Named education provider, programme & campus-location locks (Variation of Conditions)',
        bodyEn:
          'A standard Fee Paying Student Visa ties your permission in New Zealand to **three specific details printed on the eVisa**: the **named education provider**, the **specific programme/course**, and the **campus city/location** (unless you hold a **Pathway Student Visa** explicitly listing up to three consecutive courses with approved pathway providers).\n\nBefore switching courses, dropping to a lower NZQF level, or moving to another university or PTE, check **immigration.govt.nz**: depending on whether you stay at the same provider/level or change providers, you must obtain either an approved **Variation of Conditions (VoC)** or a **brand-new student visa** prior to starting the new study.',
        bullets: [
          'Standard eVisa specifies exact education provider + course title + campus location',
          'Pathway Student Visas cover consecutive courses only as explicitly listed on that eVisa',
          'Apply to INZ for a Variation of Conditions or new Student Visa BEFORE changing course or provider',
        ],
      },
      {
        headingEn: 'Full-time enrolment, satisfactory academic progress & provider reporting to INZ',
        bodyEn:
          'INZ student visa conditions require holders to **remain enrolled full-time, attend scheduled classes, and demonstrate satisfactory academic progress** as assessed by their NZQA/Universities NZ provider.\n\nNew Zealand tertiary institutions are legally obligated to terminate enrolment and notify Immigration New Zealand when a student withdraws, under-loads without approved medical/academic certification, or stops attending — speak with your international student advisor and check INZ rules immediately if illness or academic difficulty arises.',
      },
      {
        headingEn: 'Checking exact work-rights text on your eVisa (term-time hours, breaks & PhD/Research Master’s)',
        bodyEn:
          'Never start paid employment in New Zealand until you read the **Work conditions** line on your own eVisa (**immigration.govt.nz**): qualifying tertiary degree/NZQF-eligible Fee Paying Student Visas commonly state a capped weekly hour limit during term time plus full-time work during scheduled vacations/summer breaks, **Master’s by research and Doctoral (PhD)** student visas typically grant unlimited work hours, and certain short, foundation, or English-language visas grant **zero work rights** (and self-employment / independent contracting on a student visa is generally prohibited).\n\nBecause INZ periodically updates weekly term-time hour caps and NZQF course-eligibility rules, read your exact eVisa text and confirm current rules on **immigration.govt.nz**.',
        bullets: [
          'Check the exact weekly term-time cap and vacation-work wording printed on YOUR eVisa',
          'Research Master’s (thesis) and PhD student visas generally carry unrestricted work hours; some short/pathway visas carry zero work rights',
          'Student visa work conditions normally prohibit working as a self-employed independent contractor',
        ],
      },
      {
        headingEn: 'Mandatory Pastoral Care Code insurance, travel expiry ("Must not arrive after") & compliance',
        bodyEn:
          'Fee Paying Student Visas require holding **approved medical and travel insurance** compliant with New Zealand’s Education (Pastoral Care of Tertiary and International Learners) Code of Practice from the day you depart for New Zealand until your visa expires, alongside tracking both your **visa expiry date** and any **travel conditions**.\n\nWorking above permitted hours, letting insurance lapse, or studying an unauthorized course breaches visa conditions and jeopardizes future New Zealand visas — this is general information, not immigration advice (under NZ law only INZ or licensed/exempt advisers provide individualized advice); verify everything on **immigration.govt.nz** and **studywithnewzealand.govt.nz**.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do I check the exact provider, course, and work conditions attached to my NZ student visa?',
        answerEn:
          'Open your official eVisa letter issued by Immigration New Zealand (or run VisaView / INZ’s online check at immigration.govt.nz) — the exact provider, course, location, expiry, and work hours printed on your eVisa govern your stay.',
      },
      {
        questionEn: 'When can I use a Variation of Conditions (VoC) instead of applying for a new NZ Student Visa?',
        answerEn:
          'INZ rules on immigration.govt.nz distinguish minor course/condition changes from changing education providers or dropping NZQF levels (which frequently require a new Student Visa) — check INZ’s Check or Change Conditions page before altering enrolment.',
      },
      {
        questionEn: 'Can New Zealand Student Visa holders work as self-employed rideshare/delivery contractors?',
        answerEn:
          'Read your eVisa conditions carefully: INZ student work conditions generally require employment under an employment agreement (not self-employment / business operation) and cap term-time hours unless on an eligible Master’s-by-research or PhD visa — verify on immigration.govt.nz.',
      },
      {
        questionEn: 'Why must my medical and travel insurance stay active for the entire length of my NZ student visa?',
        answerEn:
          'Holding compliant travel and medical insurance throughout enrolment and visa validity is both an INZ Fee Paying Student Visa condition and a mandatory institutional requirement under New Zealand’s Pastoral Care Code.',
      },
    ],
  },

  'university-merit-and-equity-scholarships-australia': {
    descriptionEn:
      'Australian university-funded merit and equity/access scholarships vs DFAT Australia Awards & Destination Australia: automatic ATAR/WAM percentage fee waivers, competitive Vice-Chancellor panels, and .edu.au checks.',
    sections: [
      {
        headingEn: 'University-budgeted scholarships vs DFAT Australia Awards & Destination Australia',
        bodyEn:
          'Alongside federal government schemes — **Australia Awards** administered by DFAT (**dfat.gov.au/people-to-people/australia-awards**) for participating developing countries and **Destination Australia** (**education.gov.au/destination-australia**) supporting eligible regional campuses — each of Australia’s public and private universities allocates millions of AUD from its own institutional revenue toward **university merit and equity scholarships** (**studyaustralia.gov.au/en/plan-your-studies/scholarships**).\n\nFor self-funded international coursework applicants, these university-funded percentage fee reductions represent the most widely awarded form of tuition relief, governed entirely by each university’s own terms and conditions rather than federal ministries.',
      },
      {
        headingEn: 'Automatic WAM/grade-tiered fee reductions vs competitive Vice-Chancellor & Faculty awards',
        bodyEn:
          'Australian university **merit scholarships** split into two distinct selection mechanics on .edu.au portals:\n\n**Automatic tiered tuition reductions** assess your secondary average (ATAR equivalent / IB / A-Level / Class 12) or bachelor’s **Weighted Average Mark (WAM) / GPA** automatically during admission screening and print a percentage tuition discount (for example 15%, 20%, or 25% off indicative annual CRICOS tuition) directly inside your Offer Letter — often excluding quota-capped Medicine, Dentistry, Veterinary, or Nursing courses. **Application-based university-wide, Dean’s & Vice-Chancellor’s awards** require a separate scholarship form, personal statements, or references ahead of a strict round cut-off to compete for larger 50%–100% waivers or living stipends.',
        bullets: [
          'Automatic merit tiers: assessed with your course application; printed directly on your Offer Letter if eligible',
          'Competitive application-based awards: separate essay/reference form + fixed round closing date',
          'Check excluded CRICOS courses (clinical medicine, dentistry, nursing & quota degrees are frequently excluded)',
          'Verify ongoing WAM / full-time load retention rules required to keep multi-year discounts active',
        ],
      },
      {
        headingEn: 'Equity, access & financial-hardship bursaries: checking citizenship eligibility',
        bodyEn:
          'Australian universities also operate **equity, access, and accommodation bursaries** weighing low household income, regional/remote schooling, Indigenous status, refugee/humanitarian visas, carer duties, or documented disability.\n\nRead the **Citizenship / Visa status** filter at the top of every equity listing before applying: most pre-enrolment equity scholarships are reserved for Australian citizens, permanent residents, and humanitarian visa holders, whereas onshore emergency hardship grants, accommodation bursaries, or specific international regional/diversity awards explicitly list **International (Subclass 500)** eligibility.',
      },
      {
        headingEn: 'Searching .edu.au scholarship databases & verifying stacking / CoE rules',
        bodyEn:
          'Filter each shortlisted university’s official .edu.au scholarship finder by **Study Level**, **International student**, and **Faculty**, checking whether an award reduces your **Year-1 deposit on the Confirmation of Enrolment (CoE)** and whether two university discounts can stack (most Australian universities apply a "highest single institutional waiver only" non-stacking rule).\n\nBecause discount percentages, eligible nationalities, and WAM cut-offs reset every intake, we publish zero fixed AUD figures here — verify live terms directly on each university’s .edu.au website and **studyaustralia.gov.au**.',
        bullets: [
          'Filter official .edu.au scholarship directories by "International" + your exact intake trimester/semester',
          'Check non-stacking clauses (usually only one institutional tuition reduction applies per student)',
          'Confirm minimum semester credit load and pass-rate rules so a failed unit does not cancel the waiver',
          'Avoid any agent charging fees to "unlock" an automatic Australian university tuition discount',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do I tell whether an Australian university merit scholarship is automatic or needs a separate form?',
        answerEn:
          'Every official .edu.au scholarship listing includes a "How to apply" field stating either "No separate application required — automatically assessed upon course application" or linking a dedicated scholarship portal with a closing date.',
      },
      {
        questionEn: 'Why are most Australian equity scholarships closed to international Subclass 500 applicants?',
        answerEn:
          'Commonwealth-supported equity and widening-participation funds primarily target domestic low-SES, regional, and Indigenous students, though several campuses run separate onshore hardship grants or international accommodation bursaries — check the Citizenship line on each .edu.au page.',
      },
      {
        questionEn: 'How does an Australian percentage tuition-fee reduction show up on my bills?',
        answerEn:
          'Rather than depositing cash into your bank account, the university credits the percentage waiver directly against your enrolled unit tuition fees each semester (subject to maintaining the required WAM and full-time EFTSL load).',
      },
      {
        questionEn: 'Are Medicine, Dentistry, and Nursing usually eligible for automatic Australian merit discounts?',
        answerEn:
          'Frequently no — high-demand quota-capped clinical degrees are commonly listed under "Excluded courses" in automatic international scholarship terms; always read the fine-print exclusions list on the .edu.au page.',
      },
      {
        questionEn: 'Can I combine an automatic university fee discount with DFAT Australia Awards?',
        answerEn:
          'Generally no — Australia Awards (dfat.gov.au) already covers full tuition and carries strict rules against holding concurrent scholarships, and universities likewise restrict stacking multiple institutional waivers; verify combination clauses on both official sites.',
      },
    ],
  },
};
