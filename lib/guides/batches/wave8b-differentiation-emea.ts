import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 8B Batch 4 (2026-12-06) — Institution-, ministry-portal-, and regulator-specific
 * differentiation for 21 guides across Middle East (9), Europe (5), UK & Ireland (4),
 * and Russia & CIS (3) resolving all same-region full-body Jaccard overlap pairs in
 * the 0.43–0.45 band.
 *
 * Strictly preserves every verified fact, `sources[]`, section/FAQ `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`).
 */
export const WAVE8B_EMEA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ===========================================================================
  // MIDDLE EAST (9 guides)
  // ===========================================================================
  'how-to-get-admission-in-khalifa-university': {
    descriptionEn:
      'Khalifa University in Abu Dhabi (ku.ac.ae/admissions): English-medium engineering, AI, computing, physical sciences & MD programmes, separate undergraduate vs postgraduate portals, scholarship verification, and ICP residence visas.',
    sections: [
      {
        headingEn: 'Abu Dhabi’s STEM, Artificial Intelligence & Medical Research University',
        bodyEn:
          'Khalifa University (ku.ac.ae) is a public research-intensive university in Abu Dhabi, UAE, concentrated in engineering, computing and artificial intelligence, physical/mathematical sciences, and medicine/health sciences across bachelor’s, master’s, and doctoral levels.\n\nInstruction runs in English across all colleges; verify the active degree catalogue, admission thresholds, and intake deadlines directly on ku.ac.ae/admissions each academic cycle.',
      },
      {
        headingEn: 'Matching Secondary STEM Subjects or Prior Degrees to Your Target Track',
        bodyEn:
          'Undergraduate selection evaluates senior-secondary academic performance — placing particular weight on mathematics, physics, and science preparation for engineering and computing majors — alongside certified English proficiency.\n\nPostgraduate master’s, PhD, and Doctor of Medicine tracks set degree-background, GPA, research-statement, and test rules per college on ku.ac.ae/admissions.',
        bullets: [
          'Identify your exact bachelor’s, master’s, PhD, or MD programme on ku.ac.ae/admissions',
          'Audit programme-specific secondary STEM subjects or bachelor’s/master’s degree prerequisites',
          'Check minimum GPA/grade equivalencies and required standardised tests per college',
          'Confirm accepted English-proficiency certificates and validity dates before applying',
        ],
      },
      {
        headingEn: 'Separate Undergraduate & Postgraduate Online Portals at ku.ac.ae',
        bodyEn:
          'Khalifa University operates two distinct online application systems — one dedicated to undergraduate freshman/transfer candidates and a separate graduate portal for master’s, doctoral, and MD applicants. Register an applicant profile, upload transcripts, passport identification, and test reports, and submit before your intake’s published cutoff on ku.ac.ae/admissions.',
      },
      {
        headingEn: 'Verifying Khalifa University Tuition & Tiered Scholarship Terms',
        bodyEn:
          'Khalifa University publishes current undergraduate and graduate tuition schedules alongside competitive merit scholarship tiers on ku.ac.ae. Because fee waivers, stipends, and commitment terms vary across degree levels and academic years, rely solely on official Khalifa University pages — never pay any intermediary promising a “guaranteed” Khalifa scholarship.',
      },
      {
        headingEn: 'UAE Student Residence Visa Coordination With ICP',
        bodyEn:
          'Following offer acceptance, international students coordinate UAE student residence-visa sponsorship with Khalifa University ahead of semester registration; residency and identity governance sits nationally with the UAE’s Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) and the official UAE Government portal.\n\nRules change frequently — this is general information, not immigration advice; verify current visa and medical-fitness steps on official UAE Government websites and with Khalifa University.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the language of instruction at Khalifa University in Abu Dhabi?',
        answerEn:
          'Khalifa University teaches in English across its bachelor’s, master’s, and doctoral programmes, requiring accepted English-proficiency proof where prior schooling does not waive testing; check ku.ac.ae/admissions.',
      },
      {
        questionEn: 'Which academic disciplines form Khalifa University’s core?',
        answerEn:
          'Khalifa University focuses on engineering, physical and computing sciences, artificial intelligence, and medicine/health sciences; inspect current degree listings on ku.ac.ae.',
      },
      {
        questionEn: 'Where are Khalifa University’s current scholarship tiers published?',
        answerEn:
          'Official scholarship eligibility, coverage tiers, and renewal conditions are published directly on ku.ac.ae/admissions and change across cycles; reject any paid third-party scholarship guarantee.',
      },
      {
        questionEn: 'How are undergraduate and postgraduate applications submitted to Khalifa University?',
        answerEn:
          'Applicants submit online via Khalifa University’s separate undergraduate and postgraduate admissions portals on ku.ac.ae/admissions within the published intake window.',
      },
    ],
  },

  'scholarships-for-international-students-in-qatar': {
    descriptionEn:
      'Applicant strategy for international student scholarships in Qatar: comparing undergraduate merit aid vs graduate assistantships across qu.edu.qa, qf.org.qa & edu.gov.qa, secular academic tests, and scam prevention.',
    sections: [
      {
        headingEn: 'Mapping Funding Providers Across Doha’s Higher-Education Ecosystem',
        bodyEn:
          'International students seeking funded study in Qatar encounter three distinct institutional layers: the public national campus at Qatar University (qu.edu.qa), Qatar Foundation’s Education City ecosystem (qf.org.qa, anchoring Hamad Bin Khalifa University and partner branch campuses), and national policy frameworks documented by the Ministry of Education and Higher Education (edu.gov.qa).\n\nBecause each campus governs its own financial-aid budget independently, your funding search always tracks the exact institution where you seek admission.',
        bullets: [
          'National public sector: Qatar University admissions & scholarship office (qu.edu.qa)',
          'Qatar Foundation ecosystem: HBKU and Education City campuses (qf.org.qa)',
          'Branch campuses administer aid under their own home-university and Doha campus policies',
        ],
      },
      {
        headingEn: 'Locating Authoritative Cycle-by-Cycle Award Calls',
        bodyEn:
          'Rather than quoting static stipend or tuition-waiver numbers that expire between academic years, verify active terms directly on qu.edu.qa, qf.org.qa, and individual branch-campus financial-aid pages.\n\nConfirm whether an award covers tuition alone, campus housing, flights, or stipends, and note separate scholarship cutoffs that close earlier than general admission.',
        bullets: [
          'Check qu.edu.qa for Qatar University’s annual international merit/tuition scholarship windows',
          'Check qf.org.qa and hbku.edu.qa for Education City funding and need/merit schemes',
          'Check each international branch campus’s Doha website for campus-specific financial aid',
        ],
      },
      {
        headingEn: 'Structural Difference Between Bachelor’s Merit Aid & Graduate Assistantships',
        bodyEn:
          'Funding mechanics in Qatar shift sharply by study tier: undergraduate awards generally attach to incoming secondary-school GPA, standardized-test performance, or documented financial-aid assessments at admission, whereas master’s and PhD support frequently takes the form of competitive graduate research fellowships or laboratory assistantships tied to faculty projects.\n\nReview the exact funding mechanism for your degree level before building your budget.',
      },
      {
        headingEn: 'Academic Transcripts, Secular Selection & Test Readiness (IELTS/TOEFL/SAT/GRE/GMAT)',
        bodyEn:
          'All institutional scholarships in Qatar evaluate candidates on secular, published academic criteria — secondary or university transcripts, English proficiency (IELTS or TOEFL for English-taught tracks), and programme-specific SAT, ACT, GRE, or GMAT scores where required — never on community affiliation.\n\nRequest certified transcripts and test score reports months ahead of early scholarship deadlines.',
        bullets: [
          'Satisfy all academic course prerequisites and GPA floors for the underlying degree',
          'Submit official IELTS or TOEFL results for English-medium programmes',
          'Confirm whether SAT (undergraduate) or GRE/GMAT (graduate) strengthens or is required for your track',
        ],
      },
      {
        headingEn: 'Zero-Fee Legitimate Portals & Scam Warning Signs',
        bodyEn:
          'Legitimate scholarships in Qatar never charge an “award reservation” or “guaranteed grant” fee to a private broker. File all admission and financial-support forms solely on official qu.edu.qa, qf.org.qa, hbku.edu.qa, or branch-campus portals — final award decisions rest exclusively with each institution.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities in Qatar enrol international degree students?',
        answerEn:
          'International students apply to Qatar University (qu.edu.qa), Hamad Bin Khalifa University, and the international partner branch campuses in Qatar Foundation’s Education City (qf.org.qa), each setting independent admission and aid rules.',
      },
      {
        questionEn: 'Where are current scholarship benefits and deadlines published in Qatar?',
        answerEn:
          'Directly on each institution’s official portal — qu.edu.qa for Qatar University, qf.org.qa / hbku.edu.qa for Education City, and individual branch-campus websites.',
      },
      {
        questionEn: 'Which standardized tests support scholarship applications in Qatar?',
        answerEn:
          'English-medium tracks commonly require IELTS or TOEFL, while select undergraduate majors consider SAT scores and select graduate schools require or weigh GRE/GMAT scores; check your exact programme page.',
      },
      {
        questionEn: 'Can an external consultancy guarantee a scholarship in Doha?',
        answerEn:
          'No — no agent can guarantee admission or financial aid in Qatar, and any request to pay for a “guaranteed scholarship” is a scam.',
      },
    ],
  },

  'best-universities-in-qatar-for-international-students': {
    descriptionEn:
      'Comparing university models in Doha, Qatar for international students: public Qatar University (qu.edu.qa), Qatar Foundation’s Education City international branch campuses (qf.org.qa), and research-led HBKU (hbku.edu.qa).',
    sections: [
      {
        headingEn: 'Comparing Institutional Models Rather Than Headline Rankings',
        bodyEn:
          'Higher education for international applicants in Doha centres on three distinct institutional models: a comprehensive national public university, specialized international university branch campuses inside Education City, and a homegrown graduate-and-research university. While several appear in annual QS and Times Higher Education (THE) tables (always attributed to those ranking bodies), your subject, teaching language (English vs Arabic), and degree-awarding structure matter far more than a single rank.',
      },
      {
        headingEn: 'Qatar University (qu.edu.qa): Comprehensive Public National Campus',
        bodyEn:
          'Qatar University (QU, qu.edu.qa) is Qatar’s flagship public university in northern Doha, spanning Engineering, Business and Economics, Medicine, Dental/Health Sciences, Pharmacy, Arts and Sciences, Law, and Education.\n\nMedium of instruction varies by college and major — Engineering, Medicine, and several scientific tracks teach in English, whereas humanities, law, and select social-science tracks teach in Arabic. Check QS/THE subject attributions alongside QU’s official medium-of-instruction and international transcript rules on qu.edu.qa.',
      },
      {
        headingEn: 'Education City Partner Branch Campuses (qf.org.qa): Home-Institution Degrees',
        bodyEn:
          'Developed in Doha by Qatar Foundation (qf.org.qa), Education City brings together dedicated branch campuses of established international universities — each focusing on specialized disciplines such as engineering, computer science, business, international affairs, media/communication, fine arts/design, or medicine.\n\nCrucially, each Education City partner campus applies its own home-university admission standards and confers its home-institution degree; browse the campus roster on qf.org.qa and submit directly on the chosen branch campus’s admissions portal.',
      },
      {
        headingEn: 'Hamad Bin Khalifa University (hbku.edu.qa): Research-Led QF University',
        bodyEn:
          'Also anchored inside Education City, Hamad Bin Khalifa University (HBKU, hbku.edu.qa) is Qatar Foundation’s research-intensive university, delivering English-medium master’s, doctoral, JD, and selected bachelor’s degrees across Science and Engineering, Computing, Health and Life Sciences, Public Policy, Law, and Humanities/Social Sciences.\n\nVerify active degree lists, deadlines, and funding terms directly on hbku.edu.qa.',
      },
      {
        headingEn: 'Decentralised Applications & Official Qatar Student Entry Rules',
        bodyEn:
          'Qatar has no single UCAS-style central portal: applicants file separate online applications, transcripts, ID copies, and IELTS/TOEFL scores directly with Qatar University, HBKU, or the target Education City branch campus.\n\nAdmitted international students complete Qatar student entry and residence formalities through their sponsoring university under official Qatari government regulations. Rules change frequently — this is general information, not immigration advice; verify visa requirements on official Qatar government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Education City partner campuses award degrees in Doha?',
        answerEn:
          'Hosted by Qatar Foundation (qf.org.qa), each international partner campus in Education City runs independent admissions for its specialist majors and confers the degree of its home university.',
      },
      {
        questionEn: 'Are all Qatar University programmes taught in English?',
        answerEn:
          'No — Qatar University (qu.edu.qa) teaches engineering, medicine, and several sciences in English while teaching law, education, and several humanities/social-science tracks in Arabic; confirm medium of instruction per major on qu.edu.qa.',
      },
      {
        questionEn: 'How does HBKU differ from Qatar University?',
        answerEn:
          'Qatar University is Qatar’s broad public national university across Arabic- and English-taught faculties, whereas Hamad Bin Khalifa University (hbku.edu.qa) is an English-medium research university inside Qatar Foundation’s Education City focused heavily on graduate and selected undergraduate study.',
      },
      {
        questionEn: 'Where should applicants confirm current Doha university deadlines and rankings?',
        answerEn:
          'Check admission rules and deadlines directly on qu.edu.qa, hbku.edu.qa, and qf.org.qa partner sites, and read rankings directly from the issuing body (QS or THE) for the current year.',
      },
    ],
  },

  'cost-of-living-for-students-in-qatar-and-saudi-arabia': {
    descriptionEn:
      'Monthly student expense planning in Qatar (Doha, edu.gov.qa) and Saudi Arabia (Riyadh, Jeddah & Dhahran, studyinsaudi.sa): campus dorms vs shared flats, Doha & Riyadh Metro cards, cooling utilities, and residence-permit insurance.',
    sections: [
      {
        headingEn: 'Range-Based Student Budgeting Across Doha, Riyadh, Jeddah & Dhahran',
        bodyEn:
          'Students planning degree study in Qatar or Saudi Arabia should model monthly living outlays using low-to-high city ranges rather than a single flat estimate. International cohorts in Qatar cluster around Doha and Education City, whereas Saudi cohorts span Riyadh, Red Sea coastal Jeddah, and the Eastern Province hub of Dhahran (home to institutions such as KFUPM).\n\nConsult Saudi Arabia’s Study in Saudi portal (studyinsaudi.sa/en) and Qatar’s Ministry of Education and Higher Education (edu.gov.qa/en) alongside admitting-university housing pages before locking a budget.',
      },
      {
        headingEn: 'Six Recurring Monthly & Annual Expense Lines',
        bodyEn:
          'Across both Gulf states, non-tuition student spending breaks into six predictable lines whose totals shift sharply depending on whether campus housing is subsidised:',
        bullets: [
          'Housing — subsidised university dormitories vs private shared apartments (typically the largest budget item)',
          'Groceries & dining — campus cafeterias and home cooking vs commercial dining',
          'Public transit & commuting — Doha Metro / Riyadh Metro smartcards, municipal buses, and ride-hailing',
          'Utilities & telecoms — summer air-conditioning electricity loads, water, and mobile/fibre data',
          'Mandatory health cover — medical insurance tied to student residence-permit issuance',
          'Course materials & personal buffer — textbooks, lab supplies, and return travel',
        ],
      },
      {
        headingEn: 'Campus Dormitories vs Private Rentals & Metro Commuting in Doha and Riyadh',
        bodyEn:
          'Securing on-campus university residences — or receiving housing inside a scholarship package — dramatically reduces monthly cash outflow compared with leasing private apartments in central Doha or northern Riyadh; verify exact housing inclusion in your offer letter.\n\nBoth Doha and Riyadh operate modern automated metro lines integrated with feeder buses and rechargeable transit cards, making proximity to a metro station or university shuttle corridor a practical way to contain daily transport costs.',
      },
      {
        headingEn: 'Verifying Live Figures & One-Off Arrival Buffers on Official Portals',
        bodyEn:
          'Combine university dormitory/meal-plan tables with official national portals — studyinsaudi.sa/en for Saudi Arabia and edu.gov.qa/en (plus Hukoomi) for Qatar — and add an arrival buffer for security deposits, residence-permit medicals/ID fees, and room setup.\n\nPrices and residence-insurance rules change frequently — verify every figure on official university and government websites before committing; this guide provides general budgeting orientation, not financial or immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which costs more for an international student — Doha or Riyadh?',
        answerEn:
          'Monthly spending depends far more on whether you live in subsidised campus dormitories versus private city rentals than on headline city averages; compare official housing and meal rates from your admitting universities in Doha and Riyadh.',
      },
      {
        questionEn: 'Do Saudi or Qatari university scholarships automatically include free housing and stipends?',
        answerEn:
          'Coverage differs completely by institution and scholarship tier — some awards include campus accommodation and stipends while others waive tuition only; read your exact official offer terms on studyinsaudi.sa or the university website.',
      },
      {
        questionEn: 'Which official portals publish student living guidance for Saudi Arabia and Qatar?',
        answerEn:
          'Check Saudi Arabia’s Ministry of Education Study in Saudi portal (studyinsaudi.sa/en), Qatar’s Ministry of Education and Higher Education (edu.gov.qa/en) and Hukoomi, plus your admitting university’s official housing and fee pages.',
      },
    ],
  },

  'gmat-for-gulf-business-schools': {
    descriptionEn:
      'Using the GMAC GMAT (mba.com/exams/gmat-exam) and ETS GRE (ets.org/gre.html) for MBA and business master’s admission across the UAE, Saudi Arabia, Qatar, Oman, Bahrain & Kuwait: waivers, holistic review, and timelines.',
    sections: [
      {
        headingEn: 'Role of the GMAC GMAT Across GCC Graduate Business Admissions',
        bodyEn:
          'Administered globally by the Graduate Management Admission Council (GMAC, mba.com/exams/gmat-exam), the GMAT measures quantitative, verbal, and data-insights reasoning for graduate management study.\n\nAcross business schools in the UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait, GMAT policies are decentralized: select full-time MBAs and quantitative master’s programmes require an official score, others accept alternative tests, and many offer conditional waivers or test-free entry.',
      },
      {
        headingEn: 'Full-Time MBAs, Specialized Finance/Analytics Master’s & GRE/Waiver Policies',
        bodyEn:
          'GMAT scores appear most frequently on checklists for full-time MBAs, Executive MBAs, and M.Sc. Finance, Management, or Business Analytics degrees at internationally accredited Gulf business schools.\n\nMany GCC graduate business faculties accept the ETS GRE General Test (ets.org/gre.html) as a direct alternative to the GMAT, and several grant GMAT waivers to applicants holding high undergraduate GPAs from accredited universities, quantitative credentials (such as CFA/CPA charters), or extensive managerial experience.',
        bullets: [
          'Referenced primarily by MBA and specialized M.Sc. Finance/Management/Analytics programmes',
          'ETS GRE General Test (ets.org/gre.html) is widely accepted alongside the GMAT — confirm per school',
          'Published GPA, professional-charter, or executive-experience waivers exist at select schools',
        ],
      },
      {
        headingEn: 'Holistic Committee Evaluation Rather Than a Single Gulf Cutoff',
        bodyEn:
          'No uniform GMAT minimum applies across Gulf universities: admissions committees weigh test scores holistically alongside bachelor’s transcripts, post-graduation work progression, leadership essays, recommender letters, and admissions interviews.\n\nBecause score medians and optional/mandatory rules shift between intakes, verify current test policies directly on your target school’s official admissions page rather than third-party summaries.',
      },
      {
        headingEn: 'Auditing Official MBA Checklists & Requesting Written Waiver Decisions',
        bodyEn:
          'Inspect the exact “Admission Requirements” page of each shortlisted Gulf MBA or M.Sc. programme to confirm three operational points: whether GMAT is mandatory or optional, whether ETS GRE is accepted equally, and the institution’s official GMAC/ETS score-reporting code.\n\nWhere formal waiver clauses apply to your GPA or work history, submit the school’s official waiver request ahead of the round deadline — remembering that neither a waiver nor a high GMAT score guarantees admission.',
        bullets: [
          'Verify mandatory vs optional GMAT status and GRE equivalence on the official MBA checklist',
          'Check formal GPA or work-experience waiver eligibility rules in writing',
          'Confirm official GMAC/ETS score-recipient codes with the graduate admissions office',
        ],
      },
      {
        headingEn: 'Booking on mba.com, Score-Delivery Buffers & Test-Security Compliance',
        bodyEn:
          'Register exclusively through your official GMAC account on mba.com/exams/gmat-exam, building multi-week lead time for preparation, potential retakes, and official score transmission ahead of round cutoffs.\n\nRely strictly on legitimate preparation resources and obey all GMAC/ETS testing-integrity rules, as score cancellations void university applications; confirm current USD test fees, centre availability, and reporting timelines directly on mba.com and ets.org.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is the GMAT mandatory at every business school in the UAE, Saudi Arabia, or Qatar?',
        answerEn:
          'No — while select Gulf MBA and specialized master’s programmes require GMAT scores, others accept the GRE, grant GPA/experience waivers, or admit without standardized management tests; verify on each school’s official website.',
      },
      {
        questionEn: 'Do Gulf MBA programmes accept the ETS GRE in place of the GMAT?',
        answerEn:
          'Many Gulf business schools accept the ETS GRE General Test (ets.org/gre.html) alongside the GMAT, though equivalence rules are set school-by-school — confirm on the official admissions checklist.',
      },
      {
        questionEn: 'Why doesn’t this guide list a fixed GMAT cutoff for Gulf MBAs?',
        answerEn:
          'Each Gulf university sets independent holistic expectations (or competitive ranges) that change across intakes; check the current official programme page for any published minimum or median.',
      },
      {
        questionEn: 'Where do candidates book the GMAT and check official exam fees?',
        answerEn:
          'Candidates register, check current test centres, review fees, and dispatch official score reports exclusively on GMAC’s official portal at mba.com/exams/gmat-exam.',
      },
    ],
  },

  'graphic-and-visual-communication-design-in-the-gulf': {
    descriptionEn:
      'Studying BFA / BDes Graphic, Visual Communication & Multimedia Design across the GCC (aus.edu, mohesr.gov.ae, qu.edu.qa): typography, branding & UI/UX studios, fine-arts vs interior contrast, ministry accreditation, and portfolios.',
    sections: [
      {
        headingEn: 'BFA, BDes & BA Visual Communication Curricula Across the Six GCC States',
        bodyEn:
          'Universities across the UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait deliver undergraduate design education through Bachelor of Fine Arts (BFA), Bachelor of Design (BDes), or Bachelor of Arts degrees in Graphic Design, Visual Communication, Digital Media, or Multimedia Design.\n\nCoursework trains students to solve visual-messaging problems across print, identity systems, packaging, motion graphics, and interactive screens — check exact studio sequences on each university’s official curriculum page.',
        bullets: [
          'Bilingual Arabic/Latin typography, editorial grids, and page composition',
          'Brand identity systems, packaging, and information graphics',
          'Illustration, studio photography, and art direction',
          'Motion graphics, time-based video, and interactive digital media',
          'User-interface (UI) and user-experience (UX) interaction studios where offered',
        ],
      },
      {
        headingEn: 'Critique-Driven Studio Pedagogy & Digital/Print Toolchains',
        bodyEn:
          'Unlike lecture-heavy humanities degrees, GCC visual-communication programmes revolve around multi-hour design studios: students research a creative brief, iterate thumbnails and physical mockups, master vector, raster, editorial-layout, motion, and UI-prototyping software, defend work in faculty critiques (“crits”), and assemble a senior capstone exhibition/portfolio.\n\nBecause studio software suites and fabrication labs evolve rapidly, confirm current lab facilities directly on official department pages.',
        bullets: [
          'Industry vector, raster-imaging, and multi-page editorial layout toolchains',
          'Motion-design and interactive UI/UX prototyping suites in digital-track studios',
          'Analogue ideation: observational drawing, calligraphy/lettering foundations, and physical mockups',
          'Iterative studio critiques culminating in a senior graduation portfolio',
        ],
      },
      {
        headingEn: 'Distinguishing Visual Communication From Fine Arts & Interior Design',
        bodyEn:
          'Before choosing a major inside a Gulf art-and-design college, separate three neighbouring studio tracks: Graphic / Visual Communication Design responds to communication briefs across brand, print, motion, and digital interfaces; Studio Fine Arts centres on autonomous gallery practice (painting, sculpture, printmaking, installation); and Interior Design engineers three-dimensional architectural interiors, lighting, and spatial materials.\n\nInspect year-by-year studio credits carefully so your degree matches the medium you want to practise.',
      },
      {
        headingEn: 'Ministry Licensing (MOHESR / KHDA & GCC Peers) and Language Medium',
        bodyEn:
          'Always verify statutory institutional and programme accreditation in the host country — such as federal Ministry of Higher Education and Scientific Research (mohesr.gov.ae) licensure and Emirate-level regulators like Dubai’s KHDA in the UAE, or national ministries in Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait — alongside any international design accreditation claimed.\n\nDedicated design faculties such as the College of Architecture, Art and Design at American University of Sharjah (aus.edu) and international campuses teach in English, while public universities (such as tracks at Qatar University, qu.edu.qa) may teach in Arabic or bilingual formats.',
        bullets: [
          'Verify national ministry licensure (e.g. mohesr.gov.ae in the UAE) and Emirate approvals for every degree',
          'Cross-check any claimed international art/design accreditation on the accreditor’s official register',
          'Confirm English vs Arabic studio instruction per university (e.g. aus.edu vs public national faculties)',
          'Compare printmaking/photo/fabrication workshops and internship links across campuses',
        ],
      },
      {
        headingEn: 'Direct University Filing, Creative Portfolio Rules & Student Visas',
        bodyEn:
          'International applicants submit secondary-school certificates, transcripts, passport ID, and IELTS/TOEFL scores (for English-medium studios) directly through each university’s admissions portal; check early whether your chosen BFA/BDes requires a creative portfolio at freshman entry or places freshmen into a common foundation studio year first.\n\nAdmitted students arrange student residence sponsorship through their university and national immigration portals. Rules change frequently — this is general information, not immigration advice; verify fees, portfolio briefs, and visa rules on official university and government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do “Graphic Design” and “Visual Communication” degree titles differ in the Gulf?',
        answerEn:
          'Both share core typography and branding studios; “Visual Communication” often explicitly signals broader motion, interactive, and digital-media studios alongside print/identity work — check the exact course list on the university’s official website.',
      },
      {
        questionEn: 'Can international students study Graphic Design in English in the GCC?',
        answerEn:
          'Yes — American University of Sharjah (aus.edu) and numerous private and international campuses across the Gulf teach design in English, whereas select public universities offer Arabic or bilingual tracks; confirm medium of instruction officially.',
      },
      {
        questionEn: 'Which digital and manual tools are taught in GCC graphic-design degrees?',
        answerEn:
          'Curricula pair industry vector, photo-editing, editorial-layout, and (where offered) motion/UI-prototyping tools with hand sketching, lettering, and studio critique; check current studio syllabi on the official programme page.',
      },
      {
        questionEn: 'How does Visual Communication Design differ from Fine Arts?',
        answerEn:
          'Visual communication solves audience-facing communication, branding, and interface briefs, whereas Fine Arts focuses on self-directed studio art (painting, sculpture, installation) without commercial client constraints.',
      },
      {
        questionEn: 'Is an art portfolio mandatory at application for every Gulf graphic-design degree?',
        answerEn:
          'Policies vary — some colleges require a portfolio at initial admission, while others admit on secondary grades and run a first-year foundation studio review; confirm portfolio rules on the official admissions page.',
      },
    ],
  },

  'gulf-government-scholarships-for-international-students': {
    descriptionEn:
      'Ministry-coordinated government scholarship portals across the GCC: Saudi Arabia’s Study in Saudi platform (studyinsaudi.sa), UAE (u.ae / mohesr.gov.ae), Qatar (edu.gov.qa), Oman, Bahrain & Kuwait — secular academic rules and scam cautions.',
    sections: [
      {
        headingEn: 'Ministry-Coordinated Schemes vs Single-University Fee Waivers',
        bodyEn:
          'Across the Gulf Cooperation Council (GCC), public funding for international students operates at two distinct administrative levels: national ministry-coordinated scholarship platforms that span multiple public universities, and standalone institutional scholarships managed by individual universities.\n\nBecause eligible nationalities, degree levels, and stipend components are set per cycle by sovereign ministries, this guide maps the official government portals rather than quoting fixed figures.',
        bullets: [
          'National ministry platforms coordinate multi-university state scholarship quotas',
          'Each GCC state publishes independent eligibility and cycle rules on its own .gov/.sa/.ae/.qa portal',
          'Verify active schemes, covered costs, and closing dates directly on official ministry portals',
        ],
      },
      {
        headingEn: 'Saudi Arabia’s Centralised “Study in Saudi” Ministry Platform',
        bodyEn:
          'Saudi Arabia’s Ministry of Education operates a unified national gateway for international applicants — the official Study in Saudi platform (studyinsaudi.sa/en) — consolidating participating Saudi public universities, eligible bachelor’s and postgraduate majors, and state-funded scholarship tracks in one official portal.\n\nTreat studyinsaudi.sa/en as the sole authoritative reference for Saudi government scholarship eligibility, document specifications, and application windows.',
        bullets: [
          'Official national gateway: studyinsaudi.sa/en',
          'Administered directly by the Ministry of Education of Saudi Arabia',
          'Integrates participating Saudi public universities and international scholarship pathways',
        ],
      },
      {
        headingEn: 'Official Ministry Gateways in the UAE, Qatar, Oman, Bahrain & Kuwait',
        bodyEn:
          'In the remaining five GCC states, international applicants verify state-backed or public-university scholarship availability by checking each nation’s official government education portal alongside flagship public universities, rather than relying on unverified third-party scheme names:',
        bullets: [
          'United Arab Emirates: official UAE portal (u.ae/en) & Ministry of Higher Education and Scientific Research (mohesr.gov.ae)',
          'Qatar: Ministry of Education and Higher Education (edu.gov.qa) alongside Qatar University & Qatar Foundation',
          'Oman: moheri.gov.om · Bahrain: moe.gov.bh · Kuwait: mohe.edu.kw',
        ],
      },
      {
        headingEn: 'Secular Academic Merit & Programme-Level Language Proof',
        bodyEn:
          'GCC government-linked and public-university scholarship pathways evaluate candidates on secular, published academic qualifications — senior-secondary or university transcripts, age/medical/documentary compliance, and programme-specific language proof (such as IELTS or TOEFL for English-taught majors, or Arabic proficiency where instruction is in Arabic) — not on community background.\n\nVerify exact test and attestation rules on the official portal for your target country and university.',
        bullets: [
          'Selection rests on academic transcripts, document compliance, and programme prerequisites',
          'English-taught tracks commonly require IELTS or TOEFL scores verified per university',
          'Published eligibility criteria are secular and qualification-based',
        ],
      },
      {
        headingEn: 'Filing Free on Official Portals, Scam Red Flags & Visa Separation',
        bodyEn:
          'Genuine Gulf ministry and public-university scholarship portals never demand upfront broker payments to “unlock” or “guarantee” a state grant. Submit applications exclusively through official `.gov` / ministry platforms (such as studyinsaudi.sa/en) and accredited university websites.\n\nDecisions rest solely with official authorities, and student entry/residence visas remain governed by national immigration agencies. Rules change frequently — this is general information, not immigration or financial advice; verify every requirement on the official government source.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does a Gulf government scholarship differ from a university tuition discount?',
        answerEn:
          'A government scholarship is funded or coordinated through a national ministry framework (such as Saudi Arabia’s Ministry of Education route on studyinsaudi.sa/en) rather than a single private campus’s tuition rebate.',
      },
      {
        questionEn: 'Which website is the official portal for Saudi government scholarships?',
        answerEn:
          'Saudi Arabia’s Ministry of Education publishes participating universities, eligible programmes, and international scholarship applications on studyinsaudi.sa/en.',
      },
      {
        questionEn: 'Where should I check public scholarship options in the UAE, Qatar, Oman, Bahrain, or Kuwait?',
        answerEn:
          'Start on each country’s official government/ministry portal (u.ae/en & mohesr.gov.ae, edu.gov.qa, moheri.gov.om, moe.gov.bh, mohe.edu.kw) and the official admissions pages of flagship public universities in that country.',
      },
      {
        questionEn: 'How are international applicants evaluated for Gulf government scholarships?',
        answerEn:
          'Applicants are assessed on secular academic qualifications, transcripts, programme prerequisites, and required language/test certificates published on the official portal — not on community background.',
      },
      {
        questionEn: 'Can a private agency guarantee a Saudi or Gulf government scholarship for a fee?',
        answerEn:
          'No — paying any intermediary for a “guaranteed” government scholarship is a scam; apply directly through official government and university websites.',
      },
    ],
  },

  'how-to-get-admission-in-hamad-bin-khalifa-university': {
    descriptionEn:
      'Hamad Bin Khalifa University (HBKU, hbku.edu.qa/en/admissions) in Doha’s Education City: colleges & Qatar Foundation research institutes, English-medium bachelor’s/master’s/PhD tracks, GRE/IELTS rules, funding, and Hukoomi residence checks.',
    sections: [
      {
        headingEn: 'Research-Intensive Architecture Inside Qatar Foundation’s Education City',
        bodyEn:
          'Hamad Bin Khalifa University (HBKU, hbku.edu.qa/en) is a homegrown, English-medium research university founded within Qatar Foundation’s Education City in Doha. Its academic colleges — spanning Science and Engineering, Computing, Health and Life Sciences, Law, Public Policy, Humanities and Social Sciences, and Management/Economics — operate alongside specialized national Qatar Foundation research institutes.\n\nEspecially for master’s and doctoral applicants, alignment between your academic background and active HBKU research groups shapes selection.',
      },
      {
        headingEn: 'Undergraduate Majors vs Graduate Master’s, Doctoral & Law Degrees',
        bodyEn:
          'Although HBKU was built with a strong postgraduate and doctoral research mandate, it confers both selected bachelor’s degrees (such as Computer Engineering / Science & Engineering tracks) and an extensive suite of master’s, Juris Doctor, and PhD degrees across its colleges.\n\nConfirm exact degree availability, prerequisite disciplines, and college-specific deadlines on hbku.edu.qa/en/admissions before starting an application.',
        bullets: [
          'Selected English-medium undergraduate bachelor’s programmes',
          'Extensive master’s, professional doctoral, and research PhD degrees across HBKU colleges',
          'Direct collaboration with Qatar Foundation national research institutes in Education City',
        ],
      },
      {
        headingEn: 'Academic Transcripts, IELTS/TOEFL, Research Statements & GRE Policies',
        bodyEn:
          'Undergraduate committees review senior-secondary transcripts, mathematics/science preparation, standardized tests, and English scores; graduate committees review accredited bachelor’s/master’s transcripts, statements of research purpose, academic recommendation letters, CVs, and faculty interviews.\n\nWhere prior degrees were not completed at exempted English-medium institutions, IELTS Academic or TOEFL iBT scores are normally required, and designated Science/Engineering or Management graduate programmes require or weigh GRE/GMAT results — verify exact per-programme checklists on hbku.edu.qa/en/admissions.',
        bullets: [
          'Certified secondary records (undergraduate) or degree transcripts & diplomas (graduate)',
          'Official IELTS or TOEFL score report unless eligible for an HBKU medium-of-instruction exemption',
          'Statement of purpose, CV/research writing sample, and recommender letters for graduate entry',
          'Programme-specific standardized tests (such as GRE/GMAT or SAT/ACT) where specified on hbku.edu.qa',
        ],
      },
      {
        headingEn: 'Separate International vs Resident Deadlines on HBKU’s Online Portal',
        bodyEn:
          'HBKU administers applications online at hbku.edu.qa/en/admissions, publishing distinct international closing dates (which close earlier to allow visa sponsorship) versus Qatari/resident closing dates, as well as separate undergraduate and graduate calendars.\n\nDigitise transcripts, passport copies, statements, and recommender contact details early so referees upload letters ahead of the international cutoff.',
        bullets: [
          'Verify the earlier international-applicant deadline vs resident deadline for your level on hbku.edu.qa/en/admissions',
          'Open an online HBKU application account for your specific college and degree',
          'Upload certified transcripts, passport, statement of purpose, and test scores',
          'Ensure academic referees submit recommendation letters through HBKU’s portal before cutoff',
        ],
      },
      {
        headingEn: 'Merit Funding, Secular Criteria & Anti-Scam Precautions',
        bodyEn:
          'HBKU and Qatar Foundation publish competitive merit scholarships and graduate research fellowships on hbku.edu.qa/en/admissions, evaluated strictly on secular, published academic and research criteria. Coverage tiers and stipends change across academic cycles — rely solely on official HBKU notices and never pay any third party claiming a “guaranteed” award.',
      },
      {
        headingEn: 'Qatar Student Residence Formalities & Hukoomi Verification',
        bodyEn:
          'Admitted international students coordinate Qatari student entry-visa and residence-permit steps through HBKU’s student-affairs team in line with State of Qatar regulations (see Qatar’s official Hukoomi government portal, hukoomi.gov.qa/en), and observe campus and local laws.\n\nRules change frequently — this is general information, not immigration advice; verify all entry and residence requirements on hukoomi.gov.qa/en and official Qatari government websites before travel.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Hamad Bin Khalifa University admit undergraduates as well as postgraduates?',
        answerEn:
          'Yes — while HBKU has a prominent master’s and doctoral research profile inside Education City, it also offers selected undergraduate bachelor’s programmes; check hbku.edu.qa/en/admissions for the current list.',
      },
      {
        questionEn: 'Which language is used for teaching at HBKU?',
        answerEn:
          'English is HBKU’s primary language of instruction, so applicants educated outside exempted English-medium systems normally submit IELTS or TOEFL scores; verify exact score floors per programme on hbku.edu.qa/en/admissions.',
      },
      {
        questionEn: 'Is the GRE required for all HBKU graduate programmes?',
        answerEn:
          'No — GRE (or GMAT) requirements are set individually by college and degree on hbku.edu.qa/en/admissions, with technical and quantitative graduate programmes most likely to require or recommend a score.',
      },
      {
        questionEn: 'How are HBKU scholarships awarded, and can an agent guarantee one?',
        answerEn:
          'HBKU evaluates funding on published, secular academic/research merit, with coverage set per cycle on hbku.edu.qa; no agent can guarantee admission or funding, so never pay for such claims.',
      },
    ],
  },

  'qatar-university-and-education-city-scholarships': {
    descriptionEn:
      'Comparing institutional scholarship mechanics at Qatar University (qu.edu.qa/en-us/) versus Qatar Foundation / HBKU (hbku.edu.qa/en) and Education City partner campuses in Doha: separate portals, dossier prep, and scam safety.',
    sections: [
      {
        headingEn: 'Two Separate Institutional Scholarship Tracks in Doha',
        bodyEn:
          'Doha’s scholarship options for international students divide across two separate institutional tracks: public national scholarships administered by Qatar University (qu.edu.qa/en-us/), and Education City scholarships/aid administered by Qatar Foundation, Hamad Bin Khalifa University (hbku.edu.qa/en), and individual international partner campuses.\n\nBecause there is zero shared application portal linking Qatar University with Education City, candidates apply separately through each target institution’s official system.',
      },
      {
        headingEn: 'Qatar University (qu.edu.qa/en-us/): National-University Scholarship Categories',
        bodyEn:
          'Qatar University publishes dedicated scholarship categories for international and resident applicants on qu.edu.qa/en-us/, evaluated on secular academic achievement and college admission criteria.\n\nBecause annual scholarship windows, original high-school transcript attestation rules, and covered benefits (tuition exemption, campus housing, or textbook/transport support) are updated each cycle by QU, read the live scholarship regulations directly on qu.edu.qa/en-us/.',
      },
      {
        headingEn: 'Education City: Qatar Foundation, HBKU & Partner-Campus Financial Aid',
        bodyEn:
          'Across Education City, funding governance is split between HBKU and the international partner branch campuses: HBKU publishes graduate fellowships and undergraduate merit support on hbku.edu.qa/en, whereas each international branch campus administers its own institutional aid and/or coordinates with Qatar Foundation student-financial-services schemes.\n\nInspect both your chosen branch campus’s financial-aid page and official Qatar Foundation notices before applying.',
        bullets: [
          'Qatar Foundation — overarching Education City student-funding initiatives',
          'Hamad Bin Khalifa University (hbku.edu.qa/en) — merit scholarships & graduate research funding',
          'Education City partner campuses — independent admissions and campus-specific financial aid',
        ],
      },
      {
        headingEn: 'Synchronizing Admission & Financial-Support Dossiers',
        bodyEn:
          'Across both QU and Education City, scholarship consideration is tightly coupled to early admission rounds: applicants assemble certified transcripts, IELTS/TOEFL proof (or Arabic proof where applicable at QU), personal essays, recommendation letters, and — for HBKU research funding — a focused graduate research proposal.\n\nAll evaluations rest strictly on secular academic and admission criteria; missing the earlier international scholarship cutoff usually restricts you to self-funded review.',
      },
      {
        headingEn: 'Official Verification, Zero-Broker Safety & Qatari Visa Compliance',
        bodyEn:
          'Confirm current scholarship benefits, GPA retention thresholds, and deadlines exclusively on qu.edu.qa/en-us/, hbku.edu.qa/en, and official Qatar Foundation / partner-campus domains — never pay any broker claiming a “guaranteed” Doha scholarship.\n\nStudent entry and residence permits tied to scholarship sponsorship follow State of Qatar government regulations. Rules change frequently — this is general information, not immigration advice; verify visa terms on official Qatari government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where does Qatar University publish international scholarship rules?',
        answerEn:
          'Qatar University publishes active international scholarship categories, transcript-attestation instructions, and deadlines directly on qu.edu.qa/en-us/, assessed on secular academic criteria.',
      },
      {
        questionEn: 'How does Education City’s structure differ from Qatar University?',
        answerEn:
          'Qatar University is Qatar’s single public national university, whereas Education City (developed by Qatar Foundation) houses research-focused HBKU (hbku.edu.qa/en) alongside independent international university branch campuses.',
      },
      {
        questionEn: 'Can one scholarship form cover both Qatar University and HBKU?',
        answerEn:
          'No — Qatar University, HBKU, and each Education City branch campus operate completely separate admission and financial-support portals.',
      },
      {
        questionEn: 'What is the clearest sign of a Qatar scholarship scam?',
        answerEn:
          'Any third party requesting money for a “guaranteed” Qatar University, HBKU, or Qatar Foundation scholarship is fraudulent; legitimate awards are applied for directly on official institutional websites.',
      },
    ],
  },

  // ===========================================================================
  // EUROPE (5 guides)
  // ===========================================================================
  'how-to-get-admission-in-university-of-amsterdam': {
    descriptionEn:
      'University of Amsterdam (UvA, uva.nl/en/openprogrammes) admission guide: national Studielink registration + MyInfo/SIS steps, Dutch VWO/WO equivalence, Numerus Fixus early selection, English tests, and IND residence permits.',
    sections: [
      {
        headingEn: 'Public Research Breadth in Amsterdam & Official Verification',
        bodyEn:
          'The University of Amsterdam (UvA, uva.nl/en/openprogrammes) is a major Dutch public research university delivering one of continental Europe’s largest English-taught bachelor’s and master’s catalogues across economics/business, social sciences, law, humanities, science, and informatics (alongside Dutch-medium tracks). Where QS or THE rankings are noted, attribute them strictly to those external bodies.\n\nBecause diploma-equivalency tables, selection caps, and statutory/institutional tuition rates update annually, verify every detail on uva.nl and Nuffic’s Study in NL portal (studyinnl.org/).',
      },
      {
        headingEn: 'Two-Part Dutch Filing: National Studielink + UvA’s Application Portal',
        bodyEn:
          'Applying to UvA involves a mandatory two-system workflow: you first register your personal details and chosen CROHO degree code in Studielink — the Netherlands’ national higher-education enrolment system — after which UvA emails login instructions to complete your academic dossier upload inside UvA’s own application portal.\n\nSubmitting Studielink alone without completing UvA’s portal step (or vice versa) leaves your application incomplete.',
        bullets: [
          'Step 1: Register your chosen degree programme in the Dutch national Studielink portal',
          'Step 2: Watch for UvA’s automated email and submit transcripts/documents in UvA’s own portal',
          'Follow the exact sequence and document format on uva.nl/en/openprogrammes for your specific degree',
        ],
      },
      {
        headingEn: 'Dutch VWO Equivalence (Bachelor’s) & Research-University Bachelor’s (Master’s)',
        bodyEn:
          'Dutch research universities (WO) assess prior credentials against national academic tiers: UvA bachelor’s entry requires an upper-secondary diploma evaluated as equivalent to the Dutch pre-university VWO diploma (which for several non-EU boards requires specific subject tracks, APs, or a first year of university study) plus mathematics/subject prerequisites.\n\nMaster’s entry requires a recognised research-oriented bachelor’s degree meeting specific ECTS credit prerequisites in the discipline — verify country-by-country diploma mappings directly on uva.nl.',
      },
      {
        headingEn: 'Numerus Fixus Capped Degrees & Early January Selection Deadlines',
        bodyEn:
          'High-demand UvA bachelor’s (and selective master’s) programmes operate under a Numerus Fixus — a fixed annual seat cap filled via competitive selection tests, curriculum sampling, or holistic ranking rather than simple threshold admission.\n\nNumerus Fixus degrees close months earlier than regular non-selective programmes (typically mid-January in Studielink) and limit how many Dutch Numerus Fixus courses you can apply to per year — check uva.nl/en/openprogrammes well in advance.',
      },
      {
        headingEn: 'English/Dutch Test Rules & Sponsor-Led Dutch Residence Permits',
        bodyEn:
          'English-taught UvA degrees require official IELTS Academic, TOEFL iBT, or Cambridge English scores (unless exempt by qualifying diploma), whereas Dutch-taught tracks require NT2/Dutch certification, with sub-score minimums set per faculty.\n\nFor non-EU/EEA admits staying over 90 days, UvA acts as the recognised sponsor guiding your Dutch entry visa (MVV) and student residence-permit submission to the Dutch immigration authority (IND; see studyinnl.org/). Rules change frequently — this is general information, not immigration advice; verify current financial-proof and visa rules on official Dutch government sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is registering in Studielink sufficient on its own to apply to UvA?',
        answerEn:
          'No — after registering your degree in the national Studielink platform, most UvA programmes require completing a second dossier-and-fee submission inside UvA’s own online application system; follow uva.nl/en/openprogrammes.',
      },
      {
        questionEn: 'How does a Numerus Fixus programme at UvA work?',
        answerEn:
          'Numerus Fixus programmes cap annual intake numbers, enforce a much earlier Studielink application deadline, and rank eligible applicants through UvA’s published selection assessment.',
      },
      {
        questionEn: 'Does the University of Amsterdam offer degrees taught fully in English?',
        answerEn:
          'Yes — UvA runs extensive English-taught bachelor’s and master’s programmes (catalogued at uva.nl/en/openprogrammes), each specifying accepted English tests and minimum overall/component scores.',
      },
      {
        questionEn: 'Where should non-EU students verify UvA deadlines and Dutch visa rules?',
        answerEn:
          'Verify academic deadlines on uva.nl/en/openprogrammes and verify Dutch MVV/residence-permit rules on Nuffic’s Study in NL (studyinnl.org/) and official Dutch government immigration pages; this is general information, not immigration advice.',
      },
    ],
  },

  'apply-to-eth-zurich-international': {
    descriptionEn:
      'Applying to ETH Zurich as an international student (ethz.ch): ETH Admissions Ordinance diploma review, examination-free vs reduced/comprehensive entrance exam, German bachelor’s vs English master’s language rules, and deadlines.',
    sections: [
      {
        headingEn: 'Swiss Federal Institute of Technology in Zurich (ETH Zurich)',
        bodyEn:
          'ETH Zurich (Eidgenössische Technische Hochschule Zürich, ethz.ch/en/studies/bachelor.html) is Switzerland’s German-speaking federal science, engineering, mathematics, computer-science, and architecture university in Zurich. Rankings from QS or Times Higher Education (THE) are external publications by those bodies, whereas binding admission rules sit solely inside ETH Zurich’s official portals.\n\nVerify country-by-country qualification rules and registration windows directly on ethz.ch before preparing documents.',
      },
      {
        headingEn: 'Diploma Screening Under the ETH Admissions Ordinance',
        bodyEn:
          'Undergraduate admission for holders of non-Swiss upper-secondary school-leaving certificates is governed by the ETH Admissions Ordinance (ethz.ch/en/studies/registration-application/bachelor.html). Rather than applying a single global GPA cutoff, the ETH Admissions Office evaluates your exact national matriculation certificate, subject combination (mathematics, sciences, languages), grades, and any required university-admission proof.\n\nDepending on that country-specific ruling, ETH classifies an applicant into direct examination-free admission, a reduced entrance examination, or a comprehensive entrance examination.',
        bullets: [
          'Examination-free admission: available only where your foreign diploma, subjects, and grades satisfy ETH’s country matrix',
          'Reduced or comprehensive ETH entrance examination: required where country/subject/university-proof criteria are not fully met',
          'Formal classification is issued solely by the ETH Admissions Office upon application review',
        ],
      },
      {
        headingEn: 'Reduced vs Comprehensive ETH Entrance Examination in Switzerland',
        bodyEn:
          'Applicants whose secondary certificate does not qualify for direct examination-free entry may be invited to sit ETH Zurich’s in-person entrance examination: either the Reduced Entrance Examination (covering core mathematics and sciences) or the Comprehensive Entrance Examination (spanning additional humanities/language papers alongside STEM).\n\nBecause country matrices, subject syllabi, examination language, and registration lead times are strict and updated periodically, verify your exact country entry on ethz.ch/en/studies/registration-application/bachelor.html.',
      },
      {
        headingEn: 'German C1 Requirement for Bachelor’s vs English-Taught Master’s',
        bodyEn:
          'Language rules diverge sharply between undergraduate and postgraduate entry at ETH Zurich: bachelor’s instruction runs predominantly in German, requiring recognised advanced German certification (alongside strong reading/working English for upper-year lectures), whereas the majority of ETH Master’s programmes run in English and require recognised English-proficiency scores instead.\n\nCheck ETH’s official list of recognised German (Goethe, TestDaF, ÖSD, DSH, etc.) and English certificates and exact deadline timing on ethz.ch.',
      },
      {
        headingEn: 'eApply Submission, Deadlines & Cantonal Student Visa Separation',
        bodyEn:
          'Candidates submit certified diplomas, subject-hour transcripts, language certificates, and the non-refundable processing fee via ETH’s online application portal strictly within the bachelor’s or master’s application window on ethz.ch (note earlier autumn/winter windows for non-Swiss bachelor’s diplomas and master’s cohorts).\n\nNon-EU/EFTA admits subsequently apply for a Swiss national Type D student entry visa and Zurich cantonal residence permit; rules change frequently — this is general information, not immigration advice, so verify visa requirements with official Swiss federal/embassy authorities.',
      },
    ],
    faqs: [
      {
        questionEn: 'Must every international bachelor’s applicant take the ETH Zurich entrance exam?',
        answerEn:
          'No — recognised upper-secondary diplomas meeting ETH’s exact subject, grade, and university-admission conditions qualify for examination-free entry, whereas other diplomas require the reduced or comprehensive entrance exam per ethz.ch/en/studies/registration-application/bachelor.html.',
      },
      {
        questionEn: 'Are ETH Zurich bachelor’s degrees taught in English or German?',
        answerEn:
          'ETH Zurich bachelor’s degrees are taught primarily in German (requiring recognised German proficiency at admission plus working English), whereas most ETH master’s programmes are taught in English; confirm accepted language certificates on ethz.ch.',
      },
      {
        questionEn: 'Does meeting ETH Zurich’s minimum published criteria guarantee a place?',
        answerEn:
          'No guide or intermediary can guarantee admission — formal assessment under the ETH Admissions Ordinance (and competitive selection for master’s degrees) rests solely with ETH Zurich on ethz.ch.',
      },
      {
        questionEn: 'Where is ETH Zurich’s country-by-country diploma table published?',
        answerEn:
          'On ethz.ch under Studies → Registration and application → Bachelor (referencing the ETH Admissions Ordinance and swissuniversities country matrices); verify there before applying.',
      },
    ],
  },

  'how-to-study-in-hungary-complete-guide': {
    descriptionEn:
      'Studying in Hungary for international students: Tempus Public Foundation directory (studyinhungary.hu), English-taught Bologna & one-tier medical/engineering degrees, Stipendium Hungaricum (stipendiumhungaricum.hu), and OIF residence permits.',
    sections: [
      {
        headingEn: 'Bologna Degrees & One-Tier English Medical/STEM Programmes in Hungary',
        bodyEn:
          'Coordinated internationally through the Tempus Public Foundation’s official Study in Hungary portal (studyinhungary.hu), Hungarian universities follow the European Higher Education Area (Bologna) three-cycle structure — Bachelor’s, Master’s, and Doctoral — alongside undivided five-to-six-year “one-tier master’s” degrees in General Medicine, Dentistry, Pharmacy, and Veterinary Medicine.\n\nPublic and state-recognised universities in Budapest, Debrecen, Szeged, and Pécs host hundreds of English-taught programmes across health sciences, engineering, IT, business, agriculture, and humanities.',
        bullets: [
          'Long-standing English-taught one-tier degrees in medicine, dentistry, pharmacy, and veterinary science plus STEM/business',
          'Official national programme finder: studyinhungary.hu (Tempus Public Foundation)',
          'European ECTS credit system across Bachelor’s, Master’s, one-tier Master’s, and PhD degrees',
        ],
      },
      {
        headingEn: 'Decentralised University Entrance Exams (Biology/Chemistry & Oral Interviews)',
        bodyEn:
          'International applicants do not use a domestic Hungarian Felvi.hu clearinghouse; instead, after filtering English-taught courses on studyinhungary.hu, you apply directly on each Hungarian university’s international portal.\n\nAdmission to English-taught medical, dental, veterinary, and STEM faculties normally involves university-set written entrance tests (commonly Biology, Chemistry, Physics, or Mathematics) paired with faculty oral interviews — confirm exact exam syllabi, sample papers, and sitting dates on each university’s admissions page.',
        bullets: [
          'Filter accredited English-medium degrees by level and discipline on studyinhungary.hu',
          'Submit separate online applications directly to each Hungarian university',
          'Prepare for institutional written/oral science entrance exams on medical and STEM tracks',
        ],
      },
      {
        headingEn: 'Secondary/Bachelor Recognition, Apostille Legalisation & English Proof',
        bodyEn:
          'Universities verify that your secondary-school certificate (for bachelor’s / one-tier entry) or bachelor’s diploma (for master’s entry) grants higher-education access in its issuing country, and commonly require Hague Apostille or diplomatic legalisation plus certified translations prior to enrolment.\n\nEnglish-taught degrees assess English proficiency via IELTS, TOEFL, equivalent certificates, or institutional oral/written English evaluations — verify exact rules per faculty.',
        bullets: [
          'Academic diplomas must grant access to the target study cycle and satisfy institutional recognition checks',
          'Hague Apostille (common for Indian and international documents) or consular legalisation — confirm timing per university',
          'English proficiency verified via IELTS/TOEFL or the university’s own entrance assessment',
        ],
      },
      {
        headingEn: 'Stipendium Hungaricum Government Scholarship (stipendiumhungaricum.hu)',
        bodyEn:
          'Hungary’s flagship state award — Stipendium Hungaricum (stipendiumhungaricum.hu) — funds international students across bachelor’s, master’s, one-tier master’s, and doctoral tracks under bilateral educational agreements with partner Sending Countries/Territories (including India’s official Ministry/UGC sending-partner nomination route).\n\nApplicants must apply simultaneously on stipendiumhungaricum.hu and through their home country’s designated Sending Partner by the annual January-cycle Call for Applications deadline. Selection is competitive and strictly secular/academic — never for sale or guaranteed by an agent.',
        bullets: [
          'Covers full-degree bachelor’s, master’s, one-tier master’s, and doctoral study under bilateral partner quotas',
          'Requires dual compliance: stipendiumhungaricum.hu application + home Sending Partner nomination (e.g. India partner agency)',
          'Check current tuition exemption, HUF stipend, housing, and medical benefits in the official Call for Applications',
          'Strictly secular, merit-based state scholarship — reject any paid “guarantee”',
        ],
      },
      {
        headingEn: 'Schengen Long-Stay Entry (Type D) & Hungarian Study Residence Permit',
        bodyEn:
          'Because Hungary belongs to the Schengen Area, non-EU/EEA citizens enrolling for longer than 90 days apply via a Hungarian embassy/consulate for a residence permit for the purpose of studies (and the linked single-entry D visa to collect the residence card upon arrival), processed under Hungary’s National Directorate-General for Aliens Policing.\n\nDossiers typically include university admission/tuition proof, accommodation contract, health insurance, and financial capacity (or official Stipendium Hungaricum award letter). Rules change frequently — this is general information, not immigration advice; verify current consular checklists on official Hungarian government websites.',
        bullets: [
          'Non-EU/EEA degree students (>90 days): Type D entry + residence permit for the purpose of studies',
          'Competent immigration authority: National Directorate-General for Aliens Policing',
          'Verify current consular checklists and Enter Hungary portal steps on official government sites',
        ],
      },
      {
        headingEn: 'Comparing Budapest vs Regional University Towns on Official Fee Schedules',
        bodyEn:
          'Self-funded international tuition in Hungary varies sharply by discipline — humanities, business, and IT charge far less per semester than English-taught medicine, dentistry, or veterinary programmes — while rent in Budapest generally exceeds regional university cities such as Debrecen, Szeged, or Pécs.\n\nVerify current EUR/USD semester fees directly on each university’s official website and separately budget for rent, health insurance, and living expenses.',
        bullets: [
          'Semester tuition is discipline-specific, with clinical medical/dental programmes in higher fee bands',
          'Compare Budapest living expenses against regional university centres (Debrecen, Szeged, Pécs)',
          'Confirm current academic-year tuition and refund terms directly on official university pages',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does admission work for English-taught Medicine or Dentistry in Hungary?',
        answerEn:
          'Hungarian medical universities deliver undivided English-taught one-tier programmes and admit competitively via their own written Biology/Chemistry/English entrance tests and oral interviews; check exact assessment rules on each university’s website (and check home-country medical regulator rules such as India’s NMC if returning home).',
      },
      {
        questionEn: 'How do students apply for the Stipendium Hungaricum scholarship?',
        answerEn:
          'Eligible citizens of partner countries submit online at stipendiumhungaricum.hu AND satisfy their home country’s official Sending Partner nomination process within the annual Call for Applications window; awards are secular, competitive, and never sold.',
      },
      {
        questionEn: 'Is there one centralized portal for self-funded university applications in Hungary?',
        answerEn:
          'Use studyinhungary.hu to search accredited English-taught programmes, then submit your self-funded application directly through each Hungarian university’s own international admissions system.',
      },
      {
        questionEn: 'Which authority handles Hungarian student residence permits for non-EU citizens?',
        answerEn:
          'Hungary’s National Directorate-General for Aliens Policing oversees study residence permits (arranged via Hungarian consulates for stays over 90 days); this is general information, not immigration advice — verify rules on official government websites.',
      },
      {
        questionEn: 'Is Hungarian language fluency required to enrol in an English-taught degree in Hungary?',
        answerEn:
          'Not for admission to English-medium bachelor’s or master’s degrees (which test English instead), though one-tier medical/dental degrees build compulsory Hungarian medical-communication classes into the curriculum for hospital patient rotations.',
      },
    ],
  },

  'mbbs-in-europe-for-indian-students-neet-and-nmc-rules': {
    descriptionEn:
      'Studying primary medicine (MBBS/MD) in Europe as an Indian or OCI student: mandatory pre-admission NEET-UG (neet.nta.nic.in), NMC FMGL rules (nmc.org.in), FMGE/NExT screening (natboard.edu.in), EU vs EHEA routes, and scam warnings.',
    sections: [
      {
        headingEn: 'Balancing European University Admission With Binding India-Side NMC Law',
        bodyEn:
          '“MBBS in Europe” spans dozens of separate national medical systems — each with distinct entrance tests, tuition, and hospital languages — yet every Indian citizen or Overseas Citizen of India (OCI) aiming to register as a doctor in India is bound by one statutory rulebook: the National Medical Commission (NMC, nmc.org.in).\n\nBefore paying any overseas deposit, verify both the European faculty’s accredited admission mechanics and every India-side requirement across NEET-UG (neet.nta.nic.in), NMC’s Foreign Medical Graduate Licentiate (FMGL) framework, and NBEMS screening exams (natboard.edu.in).',
      },
      {
        headingEn: 'Compulsory Pre-Admission NEET-UG Qualification (Three-Year Validity)',
        bodyEn:
          'Under statutory NMC regulations (nmc.org.in/page/information-desk-for-students-to-study-abroad), any Indian citizen or OCI enrolling in an undergraduate medical qualification outside India must qualify NEET-UG (neet.nta.nic.in) BEFORE taking admission.\n\nNMC treats the qualified NEET-UG scorecard itself as the required Eligibility Certificate, stating a validity window of three years from result declaration — while emphasizing that NEET qualification is strictly an entry prerequisite and confers zero automatic recognition of the foreign college or automatic Indian registration.',
        bullets: [
          'Qualifying NEET-UG prior to foreign medical admission is mandatory for Indian citizens and OCIs — verify on nmc.org.in',
          'Qualified NEET-UG result serves as the Eligibility Certificate (valid for three years per NMC guidance)',
          'NEET eligibility alone does not validate a non-compliant foreign medical course',
        ],
      },
      {
        headingEn: 'NMC FMGL Course Conditions, FMGE / NExT Screening & Indian Internship',
        bodyEn:
          'Returning to practise in India follows a strict statutory chain documented on nmc.org.in/registration/ and natboard.edu.in: complete an NMC-compliant primary medical degree + clinical clerkship abroad, obtain license/registration eligibility in that exact host country, pass India’s statutory screening/exit test (currently FMGE administered by NBEMS, transitioning to NExT as notified), and complete the mandatory supervised Indian internship before State Medical Council / National Medical Register enrolment.\n\nCrucially, NMC attaches non-negotiable conditions to the foreign course itself — including minimum duration, English medium of instruction, mandatory clinical subjects, local-country practice registration eligibility, and completing the entire degree and internship inside the same institution/country without split-campus transfers. Verify current FMGL clauses directly on nmc.org.in.',
        bullets: [
          'Screening exam: NBEMS FMGE today, transitioning to NExT per official notifications on natboard.edu.in & nmc.org.in',
          'Post-screening Indian clinical internship precedes State Medical Council / National Medical Register registration',
          'Audit every foreign university against NMC’s course-duration, English-medium, no-transfer, and host-licensing rules on nmc.org.in',
        ],
      },
      {
        headingEn: 'EU Member States (Italy IMAT, Poland, Hungary, Romania) vs Non-EU EHEA (Georgia)',
        bodyEn:
          'European medical destinations divide structurally into European Union (EU) member states — such as Italy, Poland, Hungary, and Romania, governed under EU professional-qualification directives — and non-EU/non-EEA countries participating in the European Higher Education Area (EHEA), such as Georgia. That jurisdictional boundary shapes intra-European degree mobility and host-country post-graduation licensing rules (which in turn interact with NMC host-licensing clauses).\n\nEntrance mechanics vary sharply: public English-taught MD seats in Italy use the national IMAT exam; Polish medical universities set written Biology/Chemistry papers; Hungarian faculties combine written Biology/Chemistry exams with oral interviews; and Georgian universities run institutional English/science interviews without an EU-wide exam — yet India’s pre-admission NEET-UG rule applies identically across all of them.',
        bullets: [
          'Jurisdictional split: EU member states (Italy, Poland, Hungary, Romania) vs non-EU EHEA countries (e.g. Georgia)',
          'Poland: institutional written Biology & Chemistry entrance papers at many public medical universities',
          'Hungary: institutional written Biology/Chemistry exam paired with an oral faculty interview',
          'Italy: national IMAT exam for public English MD seats; Georgia: institutional screening (NEET still mandatory for Indians)',
        ],
      },
      {
        headingEn: 'End-to-End English Lectures vs Hospital Patient-Language Modules',
        bodyEn:
          'While public and accredited medical faculties across Italy, Poland, Hungary, Romania, and Georgia run dedicated six-year English-taught MD curricula for international cohorts, bedside history-taking in Years 3–6 takes place with local hospital patients — so faculties embed compulsory Polish, Hungarian, Italian, Romanian, or Georgian medical-language classes.\n\nConfirm in writing on the university’s official syllabus that theoretical and clinical instruction satisfies NMC’s full English-medium requirement (nmc.org.in), alongside the faculty’s IELTS/TOEFL entry rules.',
      },
      {
        headingEn: 'Rejecting “No-NEET” or “Guaranteed FMGE/Seat” Claims',
        bodyEn:
          'Any intermediary advertising “MBBS in Europe without NEET for Indian citizens”, “guaranteed FMGE/NExT pass”, or split-country transfer schemes directly contradicts NMC regulations — walk away immediately.\n\nRules change frequently — this guide provides general educational orientation only, never legal, medical, or immigration advice; verify every clause directly on nmc.org.in, neet.nta.nic.in, natboard.edu.in, and the university’s official website before paying any fee.',
        bullets: [
          'Zero legitimate agency or university can guarantee admission, FMGE/NExT clearance, or Indian medical registration',
          '“MBBS abroad without NEET” pitches aimed at Indian practice violate statutory NMC rules',
          'Cross-check host-country medical licensing eligibility and NMC advisories on nmc.org.in before enrolling',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Must Indian citizens and OCIs qualify NEET-UG before starting medicine in Europe?',
        answerEn:
          'Yes — under NMC rules (nmc.org.in), qualifying NEET-UG (neet.nta.nic.in) prior to admission is compulsory for Indian citizens and OCIs seeking a foreign primary medical qualification, with NMC stating three-year scorecard validity as the Eligibility Certificate.',
      },
      {
        questionEn: 'What steps follow a European MD degree before practising medicine in India?',
        answerEn:
          'Graduates must satisfy NMC’s foreign-medical-graduate course and host-country licensing conditions, pass the prescribed Indian screening/exit test (FMGE today, transitioning to NExT per natboard.edu.in / nmc.org.in), complete the required Indian internship, and register with a State Medical Council.',
      },
      {
        questionEn: 'How do Poland, Hungary, Romania, and Italy differ jurisdictionally from Georgia?',
        answerEn:
          'Poland, Hungary, Romania, and Italy are European Union member states, whereas Georgia participates in the European Higher Education Area outside the EU/EEA — a factual legal distinction affecting European recognition and local licensing frameworks.',
      },
      {
        questionEn: 'Which entrance tests apply to English-taught medical faculties across Europe?',
        answerEn:
          'Italy uses the national IMAT for most public English MD programmes, Polish medical universities commonly test Biology and Chemistry, Hungarian faculties pair written Biology/Chemistry papers with oral interviews, and Georgian universities run institutional assessments — verify per university.',
      },
      {
        questionEn: 'Are “MBBS in Europe without NEET” or “guaranteed NMC registration” offers legitimate?',
        answerEn:
          'No — any such claim aimed at Indian students planning to practise in India conflicts with statutory NMC rules; verify every requirement directly on nmc.org.in, neet.nta.nic.in, and natboard.edu.in.',
      },
    ],
  },

  'national-type-d-visa-vs-schengen-short-stay-for-students': {
    descriptionEn:
      'National Long-Stay Student Visa (Type D) vs Schengen Short-Stay Visa (Type C) in Europe: 90/180-day short-course limits, degree residence-permit conversion, intra-Schengen travel, and official EU/national portals.',
    sections: [
      {
        headingEn: 'Legal Boundary Between Schengen Short-Stay (Type C) & National Long-Stay (Type D)',
        bodyEn:
          'Non-EU/EEA students travelling to continental Europe encounter two legally distinct visa regimes documented on the EU Immigration Portal (home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en): harmonized Schengen short-stay visas (Type C) for brief stays, and national long-stay visas (Type D) or study residence permits governed by the domestic immigration statute of the specific host state (such as France on france-visas.gouv.fr or Germany on auswaertiges-amt.de).\n\nApplying under the wrong category causes refusals or prevents degree enrolment. This guide provides general factual orientation only — not immigration advice; verify your exact category with the host country’s embassy or immigration authority.',
      },
      {
        headingEn: 'Narrow Study Cases Where a Schengen Short-Stay (Type C) Applies',
        bodyEn:
          'A Schengen Type C visa covers temporary stays within the standard Schengen short-stay ceiling — commonly up to 90 days inside any rolling 180-day period — where the visitor departs before the short-stay limit expires.\n\nIn academic terms, Type C fits only self-contained short courses (such as a three-week summer school or brief language/exchange module) that finish completely inside the short-stay window and do not lead into full-degree enrolment. Confirm day-count rules and nationality visa-waiver exceptions on official consular portals.',
        bullets: [
          'Short summer/winter university schools completed well within the 90/180-day ceiling',
          'Brief standalone language courses or research visits with confirmed departure',
          'Never suitable for a multi-semester degree or any stay requiring post-arrival residence conversion',
        ],
      },
      {
        headingEn: 'Why Full Bachelor’s, Master’s & PhD Students Require a National Type D Visa',
        bodyEn:
          'Every multi-semester bachelor’s, master’s, or doctoral programme exceeds 90 days and therefore requires a National Long-Stay (Type D) student visa — or direct pre-arrival study residence permit — issued by the exact European state hosting your university (see france-visas.gouv.fr/en/visa-de-long-sejour and auswaertiges-amt.de/en/visa-service).\n\nCrucially, Type D provides the legal bridge to post-arrival municipal registration and residence-card issuance (or VLS-TS validation in France); entering on a short-stay Type C visa (or visa-free tourist entry where barred by national law) normally cannot be converted onshore into a student residence permit.',
      },
      {
        headingEn: 'Intra-Schengen Short Visits vs Single-Country Study & Work Rights',
        bodyEn:
          'While a valid Type D national visa or residence card issued by a Schengen member state generally permits short tourist/conference visits across other Schengen states (commonly up to 90 days in any 180-day rolling window), your right to reside, enrol full-time, and take permitted student part-time work remains strictly restricted to the issuing state.\n\nKeep EU membership and Schengen membership distinct as well (for instance, Ireland and Cyprus sit outside the Schengen Area with entirely separate national visa regimes) — verify cross-border mobility rules officially before travelling.',
      },
      {
        headingEn: 'Consular Verification Before Booking Visa Appointments',
        bodyEn:
          'Match your application strictly to programme length: self-contained sub-90-day summer schools check Type C rules, while degree and semester-exchange students apply early for the host state’s National Type D visa / study residence permit using official university admission, blocked-account/financial, and insurance proofs.\n\nUse home-affairs.ec.europa.eu for EU orientation, then follow the binding national portal (such as france-visas.gouv.fr or auswaertiges-amt.de). Rules change frequently — verify on official government sources before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I start a European bachelor’s or master’s degree on a Schengen Type C visa?',
        answerEn:
          'Generally no — Type C covers short stays only, whereas full degrees require a National Long-Stay (Type D) visa or study residence permit from your host country; this is general information, not immigration advice — verify with the host embassy.',
      },
      {
        questionEn: 'What separates a Type C visa from a Type D visa in Europe?',
        answerEn:
          'Type C is a short-stay Schengen visa (commonly up to 90 days in 180 days) governed by the Schengen Visa Code, whereas Type D is a national long-stay visa issued under one country’s domestic law for multi-month/multi-year purposes such as degree study.',
      },
      {
        questionEn: 'Can a Schengen tourist/short-stay visa be converted into a student residence permit after arrival?',
        answerEn:
          'Normally no — European states generally require non-EU degree students to obtain a National Type D student visa or pre-arrival residence approval through their home consulate before entering to convert/register.',
      },
      {
        questionEn: 'Does a national Type D student visa from Germany or France allow short trips in Schengen?',
        answerEn:
          'Holders of a valid Type D visa or residence permit issued by a Schengen state may generally make short visits to other Schengen countries (commonly up to 90 days in any 180-day period), while study and work rights stay tied to the issuing country — verify current rules officially.',
      },
    ],
  },

  // ===========================================================================
  // UK & IRELAND (4 guides)
  // ===========================================================================
  'how-to-get-admission-in-queen-mary-university-of-london': {
    descriptionEn:
      'Applying to Queen Mary University of London (QMUL, qmul.ac.uk): Russell Group Mile End/Whitechapel campuses, UCAS code Q50 vs direct postgraduate entry, Barts Medicine/Dentistry UCAT selection, IFY pathways, and CAS/Student visa.',
    sections: [
      {
        headingEn: 'Russell Group London University Anchored at Mile End & Barts',
        bodyEn:
          'Queen Mary University of London (QMUL, qmul.ac.uk) is a Russell Group public research university in London with established faculties across Law, Medicine and Dentistry (Barts and The London School of Medicine and Dentistry), Engineering and Computer Science, Business and Management, and Humanities/Social Sciences.\n\nWhere rankings are referenced, attribute them to QS or THE for that specific year; confirm annual course-specific grades and overseas tuition directly on qmul.ac.uk.',
        bullets: [
          'Russell Group research university with self-contained London campuses',
          'Established faculties in Law, Barts Medicine/Dentistry, Computer Science, Engineering, Business & Humanities',
          'Verify external rankings with QS/THE and verify live entry grades on qmul.ac.uk',
        ],
      },
      {
        headingEn: 'Undergraduate UCAS Filing (Code Q50) vs Direct Postgraduate Portal',
        bodyEn:
          'Undergraduate bachelor’s and integrated-master’s candidates apply centrally via UCAS (qmul.ac.uk/undergraduate/apply/how-to-apply/) using Queen Mary’s UCAS institution code Q50 paired with the specific UCAS course code, submitting academic transcripts/predicted grades, personal statement, and referee report by the applicable October (Medicine/Dentistry) or January UCAS deadline.\n\nPostgraduate taught (MSc, MA, LLM) and research applicants bypass UCAS and apply directly via the “Apply now” portal on QMUL’s online course finder with degree transcripts, references, CV, and statement of purpose.',
        bullets: [
          'Undergraduate degrees: apply via UCAS quoting institution code Q50',
          'Postgraduate taught & PhD degrees: apply directly on QMUL’s course-finder page',
          'Upload transcripts, academic references, personal statement/SOP, and English scores',
          'Observe earlier October UCAS deadlines for Medicine/Dentistry vs standard January equal-consideration dates',
        ],
      },
      {
        headingEn: 'Barts and The London Medicine & Dentistry Selection (Mandatory UCAT)',
        bodyEn:
          'Medicine (MBBS) and Dentistry (BDS) at Queen Mary sit inside Barts and The London School of Medicine and Dentistry (qmul.ac.uk/fmd/study/undergraduate/courses/a100/selection-criteria/) and enforce stricter timelines and caps than non-clinical degrees. Every applicant must sit the University Clinical Aptitude Test (UCAT) in the summer/autumn preceding UCAS submission unless granted a formal faculty exemption.\n\nInternational medical and dental seats are capped by UK statutory targets and intensely competitive — Barts combines academic tariff/subject attainment with UCAT performance and structured interviews. Check the exact annual selection weighting on qmul.ac.uk/fmd/ before booking UCAT.',
        bullets: [
          'Delivered by Barts and The London School of Medicine and Dentistry',
          'Sitting the UCAT in the application year is compulsory alongside Chemistry/Biology/science grades',
          'International MBBS/BDS places are strictly capped and selected via UCAT + academic + interview stages',
          'Read current-cycle UCAT tariff/decile rules directly on qmul.ac.uk/fmd/',
        ],
      },
      {
        headingEn: 'On-Campus International Foundation Year (IFY) & Pre-Master’s Routes',
        bodyEn:
          'International school-leavers whose national Class 12 / secondary certificate requires a bridging year before three-year UK honours entry can apply to Queen Mary’s integrated International Foundation Year (IFY, qmul.ac.uk/international-students/pathway-programmes/ify/), taught on campus by QMUL academics across Science & Engineering and Humanities & Social Sciences strands (alongside Pre-Master’s graduate diplomas).\n\nMeeting the pathway’s module-grade and English progression thresholds enables entry into paired QMUL bachelor’s degrees; verify eligible progression lists on qmul.ac.uk.',
        bullets: [
          'QMUL-taught International Foundation Year (qmul.ac.uk/international-students/pathway-programmes/ify/) on the London campus',
          'Dedicated subject strands in Science & Engineering and Humanities & Social Sciences (plus Pre-Master’s options)',
          'Progression into paired QMUL honours degrees requires clearing stated pathway grade thresholds',
          'Verify eligible progression degrees (note clinical exclusions) and SELT English rules before applying',
        ],
      },
      {
        headingEn: 'Course-Banded English Proficiency & UKVI SELT Rules',
        bodyEn:
          'QMUL groups degrees into distinct English-language score bands (with Law, Medicine/Dentistry, and selected Humanities/Business courses demanding higher overall and writing sub-scores than standard STEM degrees), accepting IELTS Academic, TOEFL iBT, PTE Academic, or qualifying school-board English waivers — while foundation courses below degree level may specifically require a UKVI-approved Secure English Language Test (SELT).\n\nCheck exact band requirements on your QMUL course page.',
        bullets: [
          'English overall and writing/component minimums vary by QMUL faculty band',
          'Check whether direct degree IELTS/TOEFL or a UKVI SELT is required (especially for IFY pathways)',
          'Confirm accepted tests and score validity windows on qmul.ac.uk before booking',
        ],
      },
      {
        headingEn: 'Clearing Offer Conditions, CAS Issuance & GOV.UK Student Visa',
        bodyEn:
          'Once you satisfy academic and English conditions (and ATAS clearance for applicable postgraduate STEM fields) and pay any required tuition deposit, QMUL issues your Confirmation of Acceptance for Studies (CAS, qmul.ac.uk/international-students/how-to-apply/cas-and-visa/) to support your UK Student visa filing.\n\nRules change frequently — this is general information, not immigration advice; verify current London maintenance-fund rates, Immigration Health Surcharge, and Student visa rules on GOV.UK and qmul.ac.uk before acting.',
        bullets: [
          'Satisfy conditional grades/English (and ATAS where applicable) and accept your QMUL offer',
          'Receive your Confirmation of Acceptance for Studies (CAS) from QMUL',
          'Verify London financial-maintenance and UK Student visa rules on GOV.UK before applying',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which UCAS code identifies Queen Mary University of London?',
        answerEn:
          'Queen Mary’s UCAS institution code is Q50, entered alongside your chosen programme’s UCAS course code at qmul.ac.uk/undergraduate/apply/how-to-apply/.',
      },
      {
        questionEn: 'Is the UCAT mandatory for Barts Medicine and Dentistry at Queen Mary?',
        answerEn:
          'Yes — applicants to Medicine and Dentistry at Barts and The London must sit the UCAT in the application cycle (unless formally exempted) alongside meeting science grade thresholds; check qmul.ac.uk/fmd/study/undergraduate/courses/a100/selection-criteria/.',
      },
      {
        questionEn: 'Do MSc, MA, and LLM applicants apply to QMUL through UCAS?',
        answerEn:
          'No — UCAS handles undergraduate applications (code Q50), whereas postgraduate taught and PhD candidates apply directly via the online portal linked on each QMUL course-finder page.',
      },
      {
        questionEn: 'How does Queen Mary’s International Foundation Year (IFY) work?',
        answerEn:
          'Taught on campus by QMUL staff (qmul.ac.uk/international-students/pathway-programmes/ify/), the IFY bridges international secondary qualifications into eligible QMUL undergraduate degrees upon meeting published progression grades.',
      },
      {
        questionEn: 'Where are Indian Class 12, IB, and A-Level entry requirements listed for QMUL?',
        answerEn:
          'Entry grades change annually by subject — inspect the exact course page and QMUL’s country-specific qualification tables on qmul.ac.uk for current CBSE/CISCE, IB, and A-Level benchmarks.',
      },
    ],
  },

  'how-to-study-in-uk-from-india': {
    descriptionEn:
      'Step-by-step route for Indian students applying to UK universities: UCAS undergraduate vs direct MSc/MA portals (ucas.com), CBSE/CISCE English & IELTS rules, CAS & GOV.UK Student visa (gov.uk/student-visa), and official budgeting.',
    sections: [
      {
        headingEn: 'End-to-End Sequence From Indian School/College to UK Enrolment',
        bodyEn:
          'Moving from an Indian senior-secondary board (CBSE, CISCE, IB, or state board) or Indian bachelor’s degree into a UK university follows four clear stages: shortlisting courses (often three-year bachelor’s in England/Wales/NI, four-year in Scotland, and one-year taught master’s), submitting via UCAS or direct postgraduate portals, clearing academic and English conditions for CAS issuance, and lodging the UK Student visa on gov.uk/student-visa.',
      },
      {
        headingEn: 'Stage 1 — Centralized UCAS (Undergraduate) vs Direct Portals (Postgraduate)',
        bodyEn:
          'Undergraduate applicants across the UK submit one consolidated application through UCAS (ucas.com), selecting multiple course choices supported by Class 10/12 records (or predicted Class 12 marks), one structured personal statement, and an academic reference within official October/January UCAS deadlines.\n\nIndian graduates applying for one-year MSc, MA, LLM, or MBA degrees normally apply directly on each UK university’s own portal with semester-wise bachelor’s mark sheets, degree/provisional certificates, references, and statements of purpose.',
      },
      {
        headingEn: 'Stage 2 — Course-Specific IELTS / PTE / TOEFL & Class 12 English Waivers',
        bodyEn:
          'UK universities set English-proficiency standards per course: candidates commonly submit IELTS Academic, PTE Academic, or TOEFL iBT, while select universities waive separate testing for high CBSE/CISCE Class 12 English marks on non-SELT degree visas — always verify your exact course’s current policy on the university’s official India/international page rather than assuming a waiver.',
        bullets: [
          'Undergraduate route: UCAS application (ucas.com) + Class 12 marks + accepted English proof',
          'Postgraduate route: direct university portal + Indian bachelor’s transcripts + accepted English proof',
        ],
      },
      {
        headingEn: 'Stage 3 — CAS Sponsorship & Official GOV.UK Student Visa Checks',
        bodyEn:
          'After you meet conditional grades/English, pay any required tuition deposit, and obtain ATAS clearance where applicable, the licensed UK sponsor university issues your Confirmation of Acceptance for Studies (CAS) for the UK Student visa (gov.uk/student-visa).\n\nUK Home Office rules cover the confirmation of acceptance, financial maintenance evidence, and any health-related steps. Rules change frequently — this is general information, not immigration advice; verify every visa requirement directly on gov.uk/student-visa before applying.',
      },
      {
        headingEn: 'Stage 4 — Tuition, Living Costs & Official Scholarship Verification',
        bodyEn:
          'Build your GBP budget solely from each university’s current international fee schedule plus official UKVI maintenance benchmarks, checking institutional India merit scholarships alongside official bilateral awards (such as Chevening, Commonwealth, or GREAT scholarships) well ahead of autumn/winter closing dates.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do Indian students use UCAS for both bachelor’s and master’s applications in the UK?',
        answerEn:
          'Undergraduate bachelor’s applications run through UCAS (ucas.com), whereas most taught master’s (MSc/MA/MBA) and PhD applications are submitted directly on each UK university’s own online portal.',
      },
      {
        questionEn: 'Which visa applies to Indian students enrolling full-time at a UK university?',
        answerEn:
          'Full-time degree students apply for the UK Student visa sponsored via a university CAS; verify current financial, TB-test, and Immigration Health Surcharge rules directly on gov.uk/student-visa.',
      },
      {
        questionEn: 'How long do UK bachelor’s and master’s degrees typically run?',
        answerEn:
          'Many honours bachelor’s degrees in England, Wales, and Northern Ireland run three years (four years in Scotland or with a placement year), and many taught master’s degrees run about one year — confirm exact duration on your course page.',
      },
    ],
  },

  'post-study-work-options-in-the-uk-and-ireland': {
    descriptionEn:
      'Comparing post-study work permissions in the UK (Graduate Route on gov.uk/graduate-visa, including the 1 Jan 2027 18-month change) and Ireland (Third Level Graduate Programme / Stamp 1G on irishimmigration.ie), plus onward sponsored work routes. Not immigration advice.',
    sections: [
      {
        headingEn: 'Separate Sovereign Post-Study Schemes in the UK and Ireland',
        bodyEn:
          'Graduates completing eligible higher-education awards in the United Kingdom or the Republic of Ireland can apply for dedicated unsponsored post-study permissions to remain and work (or seek graduate employment) before transitioning to employer-sponsored visas.\n\nBecause the UK Home Office (gov.uk/graduate-visa) and Ireland’s Department of Justice / Irish Immigration Service (irishimmigration.ie) operate completely independent legal systems whose durations, fees, and dependant rules change periodically, treat this comparison as neutral factual orientation only — never immigration advice.',
      },
      {
        headingEn: 'United Kingdom: Unsponsored Graduate Route & the 1 January 2027 Rule Change',
        bodyEn:
          'Under the UK Graduate Route (gov.uk/graduate-visa), Student-visa holders who successfully complete an eligible UK bachelor’s, master’s, or doctoral qualification at a compliant higher-education provider with a track record of compliance apply onshore before their Student visa expires — with zero job offer or salary threshold required for the Graduate visa itself.\n\nCrucial official duration rule on GOV.UK: a Graduate visa grants **2 years** for applications submitted on or before **31 December 2026**, **18 months** for applications submitted on or after **1 January 2027**, and **3 years** for PhD or other doctoral qualifications. Confirm current application fees, per-year Immigration Health Surcharge rates, and dependant restrictions directly on gov.uk/graduate-visa.',
        bullets: [
          'Unsponsored post-study permission — no employer sponsor or job offer needed at application',
          'Permits work across most roles and skill levels (excluding professional sportsperson rules)',
          'Duration on GOV.UK: 2 years (apply ≤31 Dec 2026) vs 18 months (apply ≥1 Jan 2027); 3 years for PhD/doctoral awards',
          'Must be submitted from inside the UK after university completion reporting and before Student permission expires',
        ],
      },
      {
        headingEn: 'Ireland: Third Level Graduate Programme (Stamp 1G Permission)',
        bodyEn:
          'In the Republic of Ireland, eligible non-EEA graduates who complete an eligible Irish higher-education award apply under the Third Level Graduate Programme for **Stamp 1G** immigration permission (irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/student-permission/).\n\nStamp 1G generally allows full-time work in Ireland while seeking graduate-level employment; the length granted can depend on the level of award completed, and eligibility rules, durations, and registration deadlines are set by the Irish authorities — verify live terms on irishimmigration.ie.',
        bullets: [
          'Confers Stamp 1G permission in Ireland to work full-time while seeking graduate employment',
          'Permitted length can depend on the level of award completed — verify on irishimmigration.ie',
          'Apply within the required timeframe after official university results',
          'Intended as a post-study bridge toward a longer-term employment permission',
        ],
      },
      {
        headingEn: 'Transitioning Afterward to Sponsored Employment Visas',
        bodyEn:
          'Neither the UK Graduate Route nor Ireland’s Stamp 1G extends indefinitely or counts by itself as permanent settlement without onward sponsorship. Graduates intending to stay longer normally secure qualifying sponsored employment — applying in the UK for a **Skilled Worker** visa (meeting licensed-sponsor, occupation-code, and statutory salary thresholds on GOV.UK), or in Ireland for a **Critical Skills** or **General Employment Permit** via Ireland’s Department of Enterprise, Trade and Employment before switching residence stamp.\n\nNo degree or post-study permission guarantees employer sponsorship — check current salary and occupation thresholds officially.',
      },
      {
        headingEn: 'Verifying Dates, Fees & Eligibility Before Choosing Your Course',
        bodyEn:
          'When comparing a UK offer (especially cohorts graduating around the 31 December 2026 / 1 January 2027 Graduate Route rule change) against an Irish university offer, verify four official items side by side: exact post-study duration for your award, application and health-surcharge fees, permitted work conditions, and onward sponsored routes.\n\nRules change frequently — verify every detail directly on gov.uk/graduate-visa and irishimmigration.ie before making academic or financial commitments.',
        bullets: [
          'Match your expected application date against GOV.UK’s 31 Dec 2026 / 1 Jan 2027 Graduate Route cutoff and Ireland’s award-level rules',
          'Verify provider compliance status and eligible qualification type before enrolling',
          'Authoritative sources: gov.uk/graduate-visa (UK) and irishimmigration.ie (Ireland)',
          'Treat post-study permissions as temporary career-launch bridges, never guaranteed settlement',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the official post-study work routes in the UK and Ireland?',
        answerEn:
          'The United Kingdom operates the Graduate Route (gov.uk/graduate-visa) and Ireland operates the Third Level Graduate Programme granting Stamp 1G (irishimmigration.ie), each subject to course, provider, and onshore-application rules.',
      },
      {
        questionEn: 'How long does the UK Graduate visa last compared with Ireland’s Stamp 1G?',
        answerEn:
          'On GOV.UK, the UK Graduate visa lasts 2 years if applied for on or before 31 December 2026, 18 months if applied for on or after 1 January 2027, and 3 years for PhDs; Ireland’s Stamp 1G duration can depend on your award level — compare both directly on gov.uk/graduate-visa and irishimmigration.ie.',
      },
      {
        questionEn: 'What happens when a UK Graduate visa or Irish Stamp 1G expires?',
        answerEn:
          'Neither can be extended as an unsponsored post-study visa once its maximum period ends; graduates wishing to continue working must qualify for a separate route such as the UK Skilled Worker visa or an Irish employment permit.',
      },
      {
        questionEn: 'Is a job offer required to apply for the UK Graduate Route or Ireland’s Stamp 1G?',
        answerEn:
          'No job offer is required to apply for the UK Graduate Route or initial Irish Stamp 1G permission, whereas onward routes (UK Skilled Worker or Irish employment permits) require a qualifying job/sponsor; verify on gov.uk and irishimmigration.ie. This is general information, not immigration advice.',
      },
    ],
  },

  'studying-in-the-uk-vs-other-destinations': {
    descriptionEn:
      'Structured framework for comparing UK universities (ucas.com, gov.uk) against other global study destinations: 3-year bachelor’s & 1-year master’s duration, total degree cost, admissions tests, and visa/work rules.',
    sections: [
      {
        headingEn: 'Evaluating the UK Against Global Peers Using Objective Variables',
        bodyEn:
          'Deciding between the United Kingdom and North American, European, Asia-Pacific, or domestic destinations works best when you evaluate five concrete structural variables side by side — total years to degree, all-in tuition plus maintenance cashflow, medium of instruction, subject entrance tests, and student/post-study visa rules — rather than relying on broad country stereotypes.\n\nBecause tuition, test policies, and immigration rules shift regularly across all destinations, populate your comparison exclusively from official sources.',
      },
      {
        headingEn: 'Compressed Degree Timelines: Three-Year Honours & One-Year Master’s',
        bodyEn:
          'The sharpest structural contrast between the UK and four-year/two-year higher-education systems sits in degree length: across England, Wales, and Northern Ireland, standard honours bachelor’s degrees run three years (four years in Scotland or when adding an optional industry placement/abroad year), and most taught master’s (MSc, MA, LLM, MBA) degrees finish in 12 consecutive months.\n\nShorter duration concentrates major-specific study from Day 1 and reduces years of living expenses, whereas four-year bachelor’s and two-year master’s systems abroad build in broader general-education electives or multi-summer internships — inspect official course structures for your subject.',
        bullets: [
          'UK norm: 3-year honours bachelor’s (4 years in Scotland / sandwich year) & 12-month taught master’s',
          'Many peer destinations: 4-year broad bachelor’s & 1.5-to-2-year taught master’s',
          'Compare curriculum depth, thesis/internship windows, and home-country equivalence per course',
        ],
      },
      {
        headingEn: 'Comparing Total Degree Outlay Rather Than Single-Year Tuition',
        bodyEn:
          'Comparing annual international tuition in isolation distorts total cost: a one-year UK master’s with higher annual GBP tuition involves one year of rent and living costs, whereas a lower-annual-fee two-year master’s elsewhere involves two years of rent — while select continental European public universities charge minimal statutory fees paired with blocked-account living proofs.\n\nCalculate total multi-year tuition, health-surcharge/insurance fees, and city living proofs from official university fee schedules and government immigration pages.',
      },
      {
        headingEn: 'English Medium & Subject-Specific Admissions Tests (UCAS, UCAT, LNAT & Peers)',
        bodyEn:
          'All UK and Irish universities teach in English (requiring IELTS, TOEFL, PTE, or accepted English waivers), whereas non-Anglophone European and Asian destinations split between English-taught international tracks and local-language faculties (German, French, Japanese, Korean) that expand campus and part-time options.\n\nCheck centralized filing and subject tests too: UK undergraduate entry uses UCAS (ucas.com/applying) plus subject tests such as UCAT (medicine/dentistry), LNAT (law), or TMUA/ESAT at select faculties, contrasting with US SAT/ACT holistic apps or European diploma-equivalence formulas.',
        bullets: [
          'UK: 100% English-medium instruction; course-banded English tests apply unless waived',
          'Continental Europe & East Asia: mix of English tracks and local-language programmes',
          'Subject entrance tests vary sharply (UK UCAT/LNAT vs US SAT/GRE/GMAT vs national exams)',
        ],
      },
      {
        headingEn: 'Comparing Student Work Caps & Post-Graduation Visa Rules',
        bodyEn:
          'Every destination sets independent legal rules for term-time work hours, dependant accompaniment, health surcharges, and post-study work visas — in the UK, those sit on gov.uk/student-visa and gov.uk/graduate-visa.\n\nBecause governments adjust post-study durations, financial thresholds, and skilled-worker salary floors frequently, treat all immigration summaries as general information (never immigration advice) and read each country’s official `.gov` immigration website directly.',
      },
      {
        headingEn: 'Assembling a Five-Row Official Decision Matrix',
        bodyEn:
          'List your actual shortlisted offers across countries and fill five verified rows: accredited curriculum & duration, total net cost after confirmed scholarships, language/test requirements, campus/city environment, and current official student/post-study visa terms.\n\nReject any recruiter claiming “guaranteed visas, scholarships, or jobs” in any country — rely solely on official university and government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is studying in the UK objectively better than studying in the US, Canada, Europe, or Australia?',
        answerEn:
          'No single country wins for every student — compare specific offers on degree length, net multi-year cost, language preference, admissions tests, and official visa/post-study rules on gov.uk and peer government portals.',
      },
      {
        questionEn: 'Why are UK degrees often faster to complete than degrees in other countries?',
        answerEn:
          'Most honours bachelor’s degrees in England, Wales, and Northern Ireland specialize immediately over three years (four in Scotland) and most taught master’s programmes run 12 months year-round, compared with four-year bachelor’s and two-year master’s models common elsewhere.',
      },
      {
        questionEn: 'Which English and admissions tests apply to UK university applications?',
        answerEn:
          'International applicants normally submit IELTS, TOEFL, or PTE (unless exempted by an accepted qualification), while competitive undergraduate subjects on ucas.com/applying may require tests such as UCAT or LNAT — confirm per course and on gov.uk/student-visa.',
      },
      {
        questionEn: 'Where should I verify current UK visa and post-study rules against other destinations?',
        answerEn:
          'Check gov.uk/student-visa and gov.uk/graduate-visa directly alongside the official national immigration portals of each peer country you are considering; this is general information, not immigration advice.',
      },
    ],
  },

  // ===========================================================================
  // RUSSIA & CIS (3 guides)
  // ===========================================================================
  'fully-funded-options-in-russia-and-cis': {
    descriptionEn:
      'State-funded and merit-waiver study pathways across Russia and the CIS: Russian Government Scholarship (“quota” on education-in-russia.com), Open Doors graduate olympiad (od.globaluni.ru), university waivers, and CIS ministry schemes.',
    sections: [
      {
        headingEn: 'Unpacking What “Fully Funded” Actually Covers vs Leaves Out',
        bodyEn:
          'Across Russia and Commonwealth of Independent States (CIS) study destinations, the phrase “fully funded” is often used loosely online: a state quota seat may waive full academic tuition (plus a preparatory Russian-language year and standard academic stipend) while leaving international flights, medical insurance, dormitory utilities, and personal living costs to the student.\n\nAlways audit the exact official terms of each award for the current intake year (studyinrussia.ru/en/) before assuming zero out-of-pocket expense.',
      },
      {
        headingEn: 'Russian Government Scholarship (“Quota” via education-in-russia.com)',
        bodyEn:
          'Russia’s primary state-funded route for foreign nationals is the Russian Government Scholarship — widely termed the state “quota” — coordinated internationally through Rossotrudnichestvo / Russian Houses and submitted directly on the official state portal education-in-russia.com.\n\nQuota awards span bachelor’s, specialist, master’s, doctoral, and preparatory Russian-language tracks; country-by-country seat allocations, selection tests/portfolio stages, and stipend terms are published annually on education-in-russia.com.',
        bullets: [
          'State-budget tuition-free study places allocated annually to international candidates',
          'Official free registration & selection portal: education-in-russia.com (Rossotrudnichestvo)',
          'Verify country quota windows, covered preparatory-year rules, and stipends officially each cycle',
        ],
      },
      {
        headingEn: 'Global Universities Open Doors Olympiad (od.globaluni.ru) & Campus Waivers',
        bodyEn:
          'Postgraduate and postdoctoral/doctoral STEM, economics, and humanities candidates have a second competitive tuition-free track: the International Olympiad of the Global Universities Association — **Open Doors: Russian Scholarship Project** (od.globaluni.ru) — whose winners and prize-winners qualify for early tuition-free master’s or PhD admission across participating leading Russian research universities (in English or Russian tracks).\n\nSeparately, individual public universities in Russia and the CIS publish partial or full institutional merit tuition waivers on their own international admissions portals.',
      },
      {
        headingEn: 'Sovereign Ministry & University Grants in Kazakhstan, Kyrgyzstan, Uzbekistan & Armenia',
        bodyEn:
          'Each CIS republic outside the Russian Federation administers completely independent higher-education scholarships: Kazakhstan’s Ministry of Science and Higher Education (and flagship universities in Astana and Almaty), alongside public ministries and universities in Kyrgyzstan, Uzbekistan, and Armenia, publish their own state scholarship calls and merit tuition exemptions.\n\nNever conflate Russia’s education-in-russia.com quota with Kazakh, Uzbek, Kyrgyz, or Armenian ministry portals — verify each destination’s official ministry and university sites directly.',
      },
      {
        headingEn: 'Secular Merit Selection, Zero-Fee Portals & Scam Prevention',
        bodyEn:
          'Legitimate quota seats, Open Doors olympiad entries, and university merit waivers evaluate candidates on secular academic records, portfolios, and competitive exams — and official portals (education-in-russia.com, od.globaluni.ru, and university websites) charge zero fee to register for a state scholarship.\n\nAnyone demanding agent fees to “buy” or “guarantee” a Russian quota seat is running a scam. Rules change frequently — this is general information, not legal or immigration advice; verify every scholarship condition and student-visa rule on official government sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which official portals handle state-funded study in Russia?',
        answerEn:
          'The two primary multi-university portals in Russia are the Russian Government Scholarship quota portal (education-in-russia.com) across degree levels and the Open Doors international olympiad (od.globaluni.ru) for master’s and PhD tracks, alongside individual university waivers.',
      },
      {
        questionEn: 'Does a Russian Government Scholarship quota cover flights, insurance, and full living costs?',
        answerEn:
          'Coverage is defined strictly in each cycle’s official terms on education-in-russia.com and studyinrussia.ru/en/ — tuition waivers and standard academic stipends generally do not cover airfare, mandatory medical insurance, or full city living costs, so verify every line item officially.',
      },
      {
        questionEn: 'Do Kazakhstan, Uzbekistan, Kyrgyzstan, and Armenia use Russia’s quota portal?',
        answerEn:
          'No — each sovereign CIS country operates its own ministry scholarship programmes and university merit awards under separate national portals and eligibility rules.',
      },
      {
        questionEn: 'Can a recruitment agency sell or guarantee a Russian Government Scholarship seat?',
        answerEn:
          'No — registration on education-in-russia.com and od.globaluni.ru is free and competitive; never pay any intermediary claiming a guaranteed funded seat.',
      },
    ],
  },

  'nursing-degrees-in-russia-cis-study-routes-and-recognition': {
    descriptionEn:
      'Studying Nursing (Sestrinskoe delo) in Russia and the CIS: secondary-vocational college vs ~4-year Bachelor of Nursing (e.g. english.spbu.ru), Russian clinical-ward language reality, and India-side INC Act 1947 Section 11(2)(a) equivalency (indiannursingcouncil.org).',
    sections: [
      {
        headingEn: 'Two-Tier Nursing Structure (Sestrinskoe Delo) & Study-vs-Licensure Split',
        bodyEn:
          'Across Russia and CIS health-education systems, nursing — termed Sestrinskoe delo — is delivered at two distinct qualification tiers: mid-level medical colleges awarding secondary-vocational nursing diplomas, and university faculties awarding higher-education Bachelor of Nursing degrees (such as the undergraduate track documented at St Petersburg State University, english.spbu.ru/admission/programms/undergraduate/nursing).\n\nThis guide covers academic structure, hospital-language realities, and statutory India-side equivalency checks only — never clinical advice or employment promises. Earning a foreign nursing diploma or degree never automatically registers you as a nurse in India.',
        bullets: [
          'Sestrinskoe delo operates at two non-interchangeable tiers: secondary-vocational college vs university Bachelor of Nursing',
          'Educational guidance only — zero clinical advice and zero job/salary promises',
          'Practising in India requires separate statutory Indian Nursing Council (INC) equivalency and State Nursing Council registration',
        ],
      },
      {
        headingEn: 'Distinguishing Four-Year University Bachelor of Nursing From Vocational Colleges',
        bodyEn:
          'Higher-education Bachelor of Nursing programmes at accredited Russian/CIS universities typically span around four years of full-time academic, biomedical, and clinical nursing training, whereas secondary-vocational medical colleges award shorter mid-level credentials.\n\nBecause foreign-qualification regulators (including India’s INC) scrutinise exact degree level, total academic years, and theory-versus-clinical clock hours, obtain written confirmation from the university’s official admissions office specifying the exact state qualification level and duration before enrolling.',
        bullets: [
          'Higher-education tier: university Bachelor of Nursing (commonly around four years)',
          'Secondary-vocational tier: shorter medical-college nursing qualification — not equivalent to a university bachelor’s',
          'Verify exact state diploma title, duration, and clock-hour breakdown in writing from official university channels',
        ],
      },
      {
        headingEn: 'Hospital Bedside Communication & Preparatory Russian-Language Year',
        bodyEn:
          'Even where a university advertises bilingual or English-medium classroom lectures, nursing requires continuous bedside patient communication, nursing-chart documentation, and ward handovers inside Russian- or local-language teaching hospitals.\n\nConsequently, international nursing students normally need working Russian (commonly completing a pre-degree preparatory faculty year in Russian language, biology, and chemistry and continuing clinical Russian alongside degree study). Confirm the exact language of instruction across all clinical placement years directly with the faculty.',
        bullets: [
          'Hospital clinical rotations require practical Russian communication with patients and ward staff',
          'Many international entrants complete a 1-year Russian + science preparatory faculty first',
          'Verify clinical-rotation arrangements and language rules across all four years before paying tuition',
        ],
      },
      {
        headingEn: 'India-Side Recognition: INC Act 1947 Section 11(2)(a) Equivalency & NRTS',
        bodyEn:
          'Lawful nursing practice in India requires statutory registration governed by the Indian Nursing Council (INC) under the Indian Nursing Council Act, 1947 (indiannursingcouncil.org/equivalency and nrts.indiannursingcouncil.gov.in/inc/). For Indian citizens holding foreign nursing qualifications, INC’s equivalence committee evaluates each application case-by-case under **Section 11(2)(a)** of the Act — verifying curriculum parity and authenticating credentials directly with the foreign awarding authority before granting (or declining) registration approval.\n\nApplicants must submit INC’s prescribed transcript proforma stamped and completed by the awarding university (converting all theory and supervised clinical credits into clock hours) alongside the statutory evaluation fee. (Separately, **Section 11(2)(b)** covers temporary, institution-bound permission for foreign nationals.) Once INC grants equivalency, candidates register with the relevant State Nursing Council. Rules change frequently — this is general information, not professional-licensing or legal advice; verify current INC syllabus/hour norms directly on indiannursingcouncil.org/equivalency.',
        bullets: [
          'Statutory Indian regulator: Indian Nursing Council under the INC Act, 1947 (Section 11(2)(a) for Indian citizens)',
          'Mandatory university-stamped transcript proforma converting theory & practical credits into clock hours + fee',
          'State Nursing Council registration (and NRTS enrolment at nrts.indiannursingcouncil.gov.in/inc/) follows INC equivalency',
          'Verify current INC foreign-equivalency circulars on indiannursingcouncil.org/equivalency prior to studying abroad',
        ],
      },
      {
        headingEn: 'Pre-Enrolment Audit Checklist & Zero-Guarantee Caution',
        bodyEn:
          'Before committing to any Russia or CIS nursing programme, compare the university’s official theory-and-clinical hour syllabus line by line against current INC B.Sc. Nursing equivalency benchmarks on indiannursingcouncil.org/equivalency, and confirm clinical-placement hospital access in writing.\n\nNo recruiter, agent, or university can guarantee INC Section 11(2)(a) equivalency, State Nursing Council registration, or hospital jobs — walk away from anyone making such promises.',
        bullets: [
          'Obtain official written confirmation of Bachelor degree status, duration, clinical hours, and teaching language',
          'Audit current INC Section 11(2)(a) equivalency checklists and State Nursing Council rules yourself',
          'Reject any agent claiming “guaranteed INC approval” or “guaranteed nursing placement”',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do nursing qualifications in Russia and the CIS split by level?',
        answerEn:
          'Nursing (Sestrinskoe delo) is offered both as a shorter secondary-vocational medical-college qualification and as a higher-education university Bachelor of Nursing (commonly around four years, e.g. english.spbu.ru); verify the exact qualification tier before applying.',
      },
      {
        questionEn: 'Does a Russian or CIS Bachelor of Nursing automatically allow practice in India?',
        answerEn:
          'No — Indian citizens must apply to the Indian Nursing Council for individual equivalency assessment under Section 11(2)(a) of the INC Act, 1947 (indiannursingcouncil.org/equivalency) and subsequently register with their State Nursing Council.',
      },
      {
        questionEn: 'What documents does the Indian Nursing Council require for foreign equivalency?',
        answerEn:
          'INC’s equivalence committee reviews an official university-stamped transcript proforma (with theory and clinical credits converted into clock hours), direct awarding-authority verification, and the prescribed fee — check live requirements on indiannursingcouncil.org/equivalency.',
      },
      {
        questionEn: 'Why is Russian language proficiency essential for nursing study in Russia?',
        answerEn:
          'Supervised hospital nursing placements require speaking directly with local patients and ward teams, so working Russian (often started in a preparatory year) is practically indispensable even where English/bilingual lectures exist.',
      },
      {
        questionEn: 'Why must Indian applicants avoid confusing vocational nursing with a Bachelor of Nursing?',
        answerEn:
          'Secondary-vocational nursing and four-year higher-education Bachelor of Nursing carry different academic levels, durations, and clinical hours, which directly affect later INC equivalency scrutiny.',
      },
    ],
  },

  'student-guide-to-living-in-moscow': {
    descriptionEn:
      'Practical daily-life orientation for international students in Moscow (studyinrussia.ru/en/, msu.ru/en/): Moscow Metro Latin/Cyrillic navigation & student passes, university dormitories vs metro-line flats, heated continental winters, and arrival registration.',
    sections: [
      {
        headingEn: 'Navigating Moscow’s Integrated Metro, Rail & Student Transit Cards',
        bodyEn:
          'Daily student commuting across Moscow revolves around the Moscow Metro, Moscow Central Circle / Central Diameters suburban rail, trams, and surface buses. Station maps, platform indicators, and carriage announcements display route names in both Cyrillic and the Latin alphabet, running high-frequency trains from early morning past midnight.\n\nEnrolled full-time students typically use rechargeable smartcards and check eligibility through their university international office for Moscow’s discounted monthly student transit pass — verify current fare tariffs and card-issuance steps locally.',
      },
      {
        headingEn: 'University Dormitories vs Renting Along Direct Metro Corridors',
        bodyEn:
          'Moscow’s major research campuses — such as Lomonosov Moscow State University on Sparrow Hills (msu.ru/en/) and specialist technical/medical institutes across central and outer districts — assign international dormitory rooms directly through university housing offices where campus capacity permits.\n\nStudents who rent private shared flats instead prioritize walking access to a Metro or Central Diameter station on their faculty’s line alongside neighbourhood supermarkets and pharmacies; confirm dormitory eligibility, monthly utility rules, and contract terms directly with your university’s housing office.',
        bullets: [
          'Check dormitory availability, application steps, and room occupancy early with your university',
          'Map door-to-campus Metro travel times before signing any private flat lease',
          'Confirm heating, internet, and registration support inside dormitory or private-lease terms',
        ],
      },
      {
        headingEn: 'Continental Sub-Zero Winters & Centrally Heated Indoor Life',
        bodyEn:
          'Moscow experiences a continental four-season climate: warm, long-daylight summers contrast with snowy sub-zero winters and short December–January daylight. Because lecture buildings, student dormitories, supermarkets, and Metro stations maintain strong central heating throughout winter, indoor study stays comfortable while outdoor commuting demands insulated winter coats, thermal layers, gloves, and non-slip waterproof boots.\n\nStudents arriving in autumn from tropical or warm climates often buy heavy winter coats and boots locally in Moscow before November frosts.',
      },
      {
        headingEn: 'Capital-City Cost Structure & University-Verified Budgeting',
        bodyEn:
          'As Russia’s largest metropolis, Moscow carries higher private rent, café, and service prices than regional Russian university cities — making the difference between a subsidised university dormitory bed and a private flat the single biggest swing in a student’s monthly budget.\n\nRather than relying on stale online price lists, build your monthly budget from the current dormitory, canteen, medical-insurance, and textbook estimates published by your admitting Moscow university and studyinrussia.ru/en/.',
      },
      {
        headingEn: 'University International-Office Onboarding & Mandatory Arrival Registration',
        bodyEn:
          'During your first days in Moscow, your university’s international office guides dormitory check-in, mandatory medical-insurance/health formalities, campus ID cards, and statutory migration registration — time-sensitive administrative steps every foreign student must complete promptly upon each entry and address change.\n\nRules change frequently — this guide is general practical information, not immigration or legal advice; confirm current arrival, visa-extension, and registration deadlines with your university’s international office and official Russian government portals (studyinrussia.ru/en/, education-in-russia.com).',
        bullets: [
          'Report immediately on arrival to your university’s international office for migration-registration deadlines',
          'Carry passport, migration card, visa, and digital backups securely as instructed by your university',
          'Learn basic Cyrillic reading and everyday Russian phrases for pharmacies, groceries, and campus admin',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can new international students navigate the Moscow Metro before learning fluent Russian?',
        answerEn:
          'Yes — Moscow Metro stations and trains feature bilingual Cyrillic and Latin-alphabet signage alongside multi-language transit navigation apps, though learning the Cyrillic alphabet in your first week makes street and bus travel much smoother.',
      },
      {
        questionEn: 'How do university dormitories in Moscow compare with renting a private apartment?',
        answerEn:
          'University dormitories (allocated via your university’s housing office) are substantially lower-cost and simplify migration registration, whereas private rentals near Metro stations offer greater privacy at much higher capital-city market rents; confirm campus housing availability directly with your university.',
      },
      {
        questionEn: 'How should students from warm climates prepare for Moscow’s winter?',
        answerEn:
          'Expect sustained sub-zero outdoor temperatures, snow, and short winter daylight paired with warm centrally heated buildings — budget in autumn for a proper insulated winter coat, thermal layers, hat/gloves, and waterproof winter boots.',
      },
      {
        questionEn: 'Where should I verify realistic monthly living expenses for Moscow?',
        answerEn:
          'Because living costs depend heavily on dormitory placement vs private rent and fluctuate over time, verify current dormitory, insurance, and living-cost guidance directly with your admitting university (e.g. msu.ru/en/) and studyinrussia.ru/en/.',
      },
    ],
  },
};
