import type { Guide } from '@/lib/guides';

/**
 * Wave 38B — 17 Net-New 1:1 Paired Institutional Admission Guides (4,123 -> 4,140 guides)
 * plus 1 existing-guide enrichment (`chonnam-national-university-admission-guide`) and joint-guide
 * cross-link (`unist-and-gist-admission-guide`) paired with the 18 Wave 38B secular regional
 * city-hub unlocker colleges (1,358 -> 1,376 colleges), unlocking 6 brand-new regional city
 * directories (483 -> 489 published place pages, advancing toward 490):
 *   - USA (6): Jacksonville, Florida & Sacramento, California
 *   - Europe (3): Leipzig, Germany
 *   - East & Southeast Asia (3): Gwangju, South Korea (2 net-new + 1 enriched CNU guide)
 *   - India (6): Belagavi, Karnataka & Thanjavur, Tamil Nadu
 *
 * Every fact, academic unit, fee, deadline, test policy, accreditation disclosure, and URL was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16.
 */
export const WAVE38B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. University of North Florida — Jacksonville, Florida, USA ───────────
  {
    slug: 'university-of-north-florida-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of North Florida (UNF) Admission Guide: Colleges & Dates',
    descriptionEn:
      'UNF Jacksonville admissions: 6 academic colleges, 100+ degrees, UNF & Common App portals, 2027 freshman/transfer deadlines & Graduate School paths.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & location', value: '1 UNF Drive, Jacksonville, FL 32224 (public Florida university)' },
      { label: 'Academic structure', value: '6 colleges; 100+ degrees; half of UG degrees in STEM or healthcare' },
      { label: '2027 freshman dates', value: 'Opened Jul 1, 2026; Standard Dec 16, 2026; Final Apr 1, 2027' },
      { label: 'Application portals', value: 'UNF Application or Common App (freshmen); STARS record upload' },
    ],
    sections: [
      {
        headingEn: 'Six academic colleges, STEM and healthcare breadth, and experiential learning',
        bodyEn:
          'Located at **1 UNF Drive, Jacksonville, Florida**, the **University of North Florida (UNF)** offers **100+ degree programmes** with half of its undergraduate degrees in **STEM or healthcare** and guaranteed internships or hands-on experiences starting with the Fall 2025 entering class.\n\n- **Academic colleges:** **Brooks College of Health**, **Coggin College of Business**, **College of Arts and Sciences**, **College of Computing, Engineering and Construction**, **Silverfield College of Education and Human Services**, and **Hicks Honors College**.\n- **Graduate School scope:** Alongside bachelor’s degrees, the UNF Graduate School offers graduate degrees, graduate certificates, graduate microcertificates, dual-degree programmes, accelerated bachelor’s-to-master’s tracks, and non-degree or transient graduate study options.',
        sourceUrls: [
          'https://www.unf.edu/about/index.html',
          'https://www.unf.edu/academics/index.html',
          'https://www.unf.edu/graduateschool/',
        ],
      },
      {
        headingEn: 'Application portals and 2027 freshman, transfer, and graduate deadlines',
        bodyEn:
          'Undergraduate freshmen apply via the **UNF Application** or **Common App** and submit self-reported academic records through **STARS** (Office of Admissions: **admissions@unf.edu**). All application materials must be received — not merely postmarked — by close of business on the published cutoff date.\n\n- **Summer & Fall 2027 freshmen (opened July 1, 2026):** Standard deadline **December 16, 2026** (materials December 16, 2026; decisions released **January 13, 2027** at 5 p.m. EST); Final deadline **April 1, 2027** (materials April 15, 2027; rolling decisions).\n- **Transfer deadlines:** **Spring 2027** November 1, 2026 (materials November 15; classes January 6, 2027); **Summer 2027** April 1, 2027 (materials April 15; classes May 10, 2027); **Fall 2027** July 1, 2027 (materials July 15, 2027).\n- **Graduate funding & waivers:** The UNF Graduate School publishes graduate assistantships, fellowships, employer reimbursement plans, the Across State Lines Achievement Waiver, and Out-of-State Tuition Waivers for eligible fellowships.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1/J-1 immigration advice — verify active deadlines, residency rules, and programme-specific cutoffs directly on unf.edu.',
        sourceUrls: [
          'https://www.unf.edu/apply/index.html',
          'https://www.unf.edu/admissions/deadlines.html',
          'https://www.unf.edu/graduateschool/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the Summer and Fall 2027 freshman deadlines at the University of North Florida?',
        answerEn:
          'Summer and Fall 2027 applications opened July 1, 2026 with a Standard deadline of December 16, 2026 (decision release January 13, 2027) and a Final deadline of April 1, 2027 (materials due April 15, 2027); verify updates on unf.edu.',
        sourceUrls: ['https://www.unf.edu/admissions/deadlines.html'],
      },
      {
        questionEn: 'Which six academic colleges operate at UNF?',
        answerEn:
          'UNF comprises Brooks College of Health, Coggin College of Business, College of Arts and Sciences, College of Computing, Engineering and Construction, Silverfield College of Education and Human Services, and Hicks Honors College.',
        sourceUrls: ['https://www.unf.edu/academics/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-north-florida'],
    relatedGuideSlugs: [
      'jacksonville-university-admission-guide',
      'florida-state-college-at-jacksonville-admission-guide',
    ],
    sources: [
      { label: 'UNF — About the University of North Florida', url: 'https://www.unf.edu/about/index.html' },
      { label: 'UNF — Colleges and Programs (6 Colleges)', url: 'https://www.unf.edu/academics/index.html' },
      { label: 'UNF — Apply to UNF (UNF Application, Common App & STARS)', url: 'https://www.unf.edu/apply/index.html' },
      { label: 'UNF — Admission Deadlines (2027 Freshman & Transfer)', url: 'https://www.unf.edu/admissions/deadlines.html' },
      { label: 'UNF — The Graduate School Overview & Waivers', url: 'https://www.unf.edu/graduateschool/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of North Florida admission guide', 'UNF Jacksonville deadlines colleges'],
  },

  // ── 2. Jacksonville University — Jacksonville, Florida, USA ───────────────
  {
    slug: 'jacksonville-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Jacksonville University Admission Guide: Colleges & Visa Support',
    descriptionEn:
      'Jacksonville University (est. 1934) admissions: 5 colleges, College of Law, Keigwin Nursing, graduate/professional tracks & F-1/J-1 ISS support.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: '2800 University Blvd N, Jacksonville, FL 32211 (established 1934)' },
      { label: 'Academic structure', value: '5 colleges incl. College of Law, Keigwin Nursing & Cost Honors' },
      { label: 'Degree breadth', value: 'Undergraduate, graduate & professional degrees (MBA, MPP, DNP, J.D.)' },
      { label: 'International community', value: '200+ international students from 61 countries; F-1 & J-1 ISS advising' },
    ],
    sections: [
      {
        headingEn: 'Five colleges, specialized institutes, and degree portfolio',
        bodyEn:
          'Established in **1934** at **2800 University Blvd N, Jacksonville, Florida**, **Jacksonville University (JU)** is a private university organized into five colleges and specialized institutes:\n\n- **Colleges:** **Linda Berry Stein College of Arts & Sciences**, **Davis College of Business & Technology**, **Brooks Rehabilitation College of Healthcare Sciences** (including the **Keigwin School of Nursing**), **College of Law**, and **Cost Honors College**.\n- **Research & policy institutes:** **Haskell Public Policy Institute**, **Marine Science Research Institute**, and the **STEAM Institute**.\n- **Undergraduate, graduate, and professional programmes:** Undergraduate majors span arts, sciences, aviation, business, computing, and nursing, while Graduate & Professional Studies includes **MBA**, **Master in Public Policy (MPP)**, **MSN**, **DNP**, **DBA**, **M.S.D.**, and **Juris Doctor (J.D.)** degrees.',
        sourceUrls: [
          'https://www.ju.edu/about/',
          'https://www.ju.edu/academics/colleges/index.php',
          'https://www.ju.edu/academics/programs/undergraduate.php',
          'https://www.ju.edu/academics/programs/graduate.php',
        ],
      },
      {
        headingEn: 'Admissions pathways, financial services, and F-1/J-1 international advising',
        bodyEn:
          'Prospective students apply through the **Office of Admissions** across dedicated Undergraduate, Graduate & Professional Studies, and International Admissions tracks.\n\n- **Tuition & financial services:** **Financial Services** (**sfs@ju.edu**) publishes separate Undergraduate Tuition, Professional Studies Tuition, and Graduate Tuition schedules alongside the Net Price Calculator, payment options, scholarships, and student health insurance policies.\n- **International Student Services (ISS):** JU enrolls **200+ international students from 61 countries**, and ISS advises enrolled undergraduate, graduate, and professional students maintaining **F-1** or **J-1** visa status.\n\nThis guide provides general educational guidance, not U.S. immigration, legal, or financial aid advice — confirm active tuition schedules, admission deadlines, and visa procedures directly on ju.edu.',
        sourceUrls: [
          'https://www.ju.edu/admissions/index.php',
          'https://www.ju.edu/international/index.php',
          'https://www.ju.edu/financialservices/tuition/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which academic colleges and institutes make up Jacksonville University?',
        answerEn:
          'JU comprises the Linda Berry Stein College of Arts & Sciences, Davis College of Business & Technology, Brooks Rehabilitation College of Healthcare Sciences (including the Keigwin School of Nursing), College of Law, and Cost Honors College, alongside the Haskell Public Policy Institute, Marine Science Research Institute, and STEAM Institute.',
        sourceUrls: ['https://www.ju.edu/academics/colleges/index.php'],
      },
      {
        questionEn: 'Does Jacksonville University support F-1 and J-1 international students?',
        answerEn:
          'Yes. JU International Student Services advises 200+ international students from 61 countries holding F-1 or J-1 visas across undergraduate, graduate, and professional degree programmes; confirm current admission requirements on ju.edu.',
        sourceUrls: ['https://www.ju.edu/international/index.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['jacksonville-university'],
    relatedGuideSlugs: [
      'university-of-north-florida-admission-guide',
      'florida-state-college-at-jacksonville-admission-guide',
    ],
    sources: [
      { label: 'Jacksonville University — About JU (Established 1934)', url: 'https://www.ju.edu/about/' },
      { label: 'Jacksonville University — Colleges & Institutes', url: 'https://www.ju.edu/academics/colleges/index.php' },
      { label: 'Jacksonville University — Undergraduate Programs', url: 'https://www.ju.edu/academics/programs/undergraduate.php' },
      { label: 'Jacksonville University — Graduate & Professional Programs', url: 'https://www.ju.edu/academics/programs/graduate.php' },
      { label: 'Jacksonville University — Office of Admissions', url: 'https://www.ju.edu/admissions/index.php' },
      { label: 'Jacksonville University — International Student Services (F-1 & J-1)', url: 'https://www.ju.edu/international/index.php' },
      { label: 'Jacksonville University — Tuition & Costs (Financial Services)', url: 'https://www.ju.edu/financialservices/tuition/index.php' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Jacksonville University admission guide', 'JU Florida colleges law nursing'],
  },

  // ── 3. Florida State College at Jacksonville — Jacksonville, FL, USA ──────
  {
    slug: 'florida-state-college-at-jacksonville-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'FSCJ Admission Guide: Associate, Bachelor’s & Per-Credit Tuition',
    descriptionEn:
      'Florida State College at Jacksonville (FSCJ) admissions: SACSCOC associate & bachelor’s degrees, USD 25/80 app fees & per-credit tuition rates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Accreditation', value: 'SACSCOC-accredited for associate and baccalaureate degrees' },
      { label: 'Degree pathways', value: 'A.A., A.S., 13 B.A.S./B.S./B.S.N. bachelor’s & workforce certs' },
      { label: 'Application fees', value: 'USD 25 U.S. citizens (dual-enrolled exempt); USD 80 international' },
      { label: 'Per-credit tuition', value: 'In-state USD 104.88 lower / USD 116.52 upper; non-res USD 401.27' },
    ],
    sections: [
      {
        headingEn: 'SACSCOC accreditation, associate tracks, and baccalaureate degrees',
        bodyEn:
          '**Florida State College at Jacksonville (FSCJ)** is accredited by the **Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)** to award associate and baccalaureate degrees alongside career certificates and diplomas.\n\n- **Associate & workforce credentials:** Students pursue university-transfer **Associate in Arts (A.A.)** degrees, career-focused **Associate in Science (A.S.)** degrees, and **Workforce Education** certificates across FSCJ’s Areas of Study.\n- **Baccalaureate degrees (B.A.S., B.S., B.S.N.):** Published bachelor’s programmes include **B.A.S.** tracks in Computer Systems Networking, Digital Media, Information Systems Technology, Logistics, Public Safety Management, and Supervision and Management; **B.S.N.** in Nursing; and **B.S.** tracks in Biomedical Sciences, Business Administration, Communication & Media, Early Childhood Education, Financial Services, and Human Services.',
        sourceUrls: [
          'https://www.fscj.edu/admissions',
          'https://www.fscj.edu/academics/areas-of-study',
          'https://www.fscj.edu/academics/bachelors-degrees',
          'https://www.fscj.edu/academics/workforce-education',
        ],
      },
      {
        headingEn: 'Application fees, published per-credit tuition rates, and scholarships',
        bodyEn:
          'First-year and transfer applicants submit an online application, Florida residency declaration for tuition purposes, and official high school/college transcripts (**admissions@fscj.edu**).\n\n- **One-time non-refundable application fees:** **USD 25** for U.S. citizens (College Credit or Career Certificate; dual-enrolled high school students are exempt) and **USD 80** for international students. FSCJ does not accept application fee waivers.\n- **Lower-division credit tuition (unchanged since Fall 2018–19):** **USD 104.88/credit** for Florida residents, **USD 401.27/credit** for non-residents, and **USD 218.55/credit** for non-resident online courses and eligible Georgia residents (full-time 12-credit in-state load approximately **USD 1,259** before books/lab fees).\n- **Upper-division baccalaureate tuition:** **USD 116.52/credit** for Florida residents, **USD 401.27/credit** for non-residents, and **USD 227.09/credit** for non-resident online courses and eligible Georgia residents.\n- **Scholarships:** FSCJ administers institutional and foundation awards through **ScholarshipUniverse**.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — verify active District Board of Trustees tuition schedules and enrolment requirements directly on fscj.edu.',
        sourceUrls: [
          'https://www.fscj.edu/admissions',
          'https://www.fscj.edu/student-financial-services/tuition-and-fees',
          'https://www.fscj.edu/financial-aid/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are FSCJ’s application fees and does FSCJ accept fee waivers?',
        answerEn:
          'FSCJ charges a one-time non-refundable application fee of USD 25 for U.S. citizens and USD 80 for international students; dual-enrolled high school students are exempt, and FSCJ does not accept application fee waivers.',
        sourceUrls: ['https://www.fscj.edu/student-financial-services/tuition-and-fees'],
      },
      {
        questionEn: 'What are FSCJ’s published in-state and non-resident per-credit tuition rates?',
        answerEn:
          'Lower-division credit courses are published at USD 104.88/credit in-state and USD 401.27/credit non-resident; upper-division bachelor’s courses are USD 116.52/credit in-state and USD 401.27/credit non-resident (USD 218.55 lower / USD 227.09 upper for non-resident online and eligible Georgia residents).',
        sourceUrls: ['https://www.fscj.edu/student-financial-services/tuition-and-fees'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['florida-state-college-at-jacksonville'],
    relatedGuideSlugs: [
      'university-of-north-florida-admission-guide',
      'jacksonville-university-admission-guide',
    ],
    sources: [
      { label: 'FSCJ — Admissions & SACSCOC Accreditation', url: 'https://www.fscj.edu/admissions' },
      { label: 'FSCJ — Areas of Study', url: 'https://www.fscj.edu/academics/areas-of-study' },
      { label: 'FSCJ — Bachelor’s Degrees (B.A.S., B.S., B.S.N.)', url: 'https://www.fscj.edu/academics/bachelors-degrees' },
      { label: 'FSCJ — Workforce Education & Certificates', url: 'https://www.fscj.edu/academics/workforce-education' },
      { label: 'FSCJ — Tuition and Fees (Credit-Hour & Application Fees)', url: 'https://www.fscj.edu/student-financial-services/tuition-and-fees' },
      { label: 'FSCJ — Scholarships & ScholarshipUniverse', url: 'https://www.fscj.edu/financial-aid/scholarships' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['FSCJ admission guide', 'Florida State College at Jacksonville tuition bachelor'],
  },

  // ── 4. California State University, Sacramento — Sacramento, CA, USA ──────
  {
    slug: 'california-state-university-sacramento-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Sacramento State (CSU) Admission Guide: Colleges, Grad & IPGE',
    descriptionEn:
      'CSU Sacramento (Sacramento State) admissions: 180+ degree programs across 8 colleges, 50+ graduate degrees, Spring/Fall 2027 terms & F-1/J-1 IPGE.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & system', value: 'Sacramento, CA (California State University; WSCUC accredited)' },
      { label: 'Academic structure', value: '180+ degree programs across 8 colleges; 25:1 faculty-student ratio' },
      { label: 'Graduate scope', value: '50+ master’s, doctoral & credential programs via Graduate Studies' },
      { label: 'International office', value: 'IPGE coordinates international admissions and F-1/J-1 advising' },
    ],
    sections: [
      {
        headingEn: 'Eight colleges, 180+ degree programmes, and graduate breadth',
        bodyEn:
          '**California State University, Sacramento (Sacramento State)** in California’s capital city is a WSCUC-accredited CSU campus enrolling students across **180+ degree programmes** with a **25:1 faculty-student ratio** and an average class size of **33**.\n\n- **Eight colleges:** **Arts & Letters**, **Business**, **Continuing Education**, **Education**, **Engineering & Computer Science**, **Health & Human Services**, **Natural Sciences & Mathematics**, and **Social Sciences & Interdisciplinary Studies**.\n- **Undergraduate & Graduate Studies:** Undergraduate Studies supports degree progress and advising across bachelor’s majors, while the **Office of Graduate Studies** serves as the admissions and degree evaluation office for **50+ graduate degree and credential programmes**.',
        sourceUrls: [
          'https://www.csus.edu/apply/',
          'https://www.csus.edu/academic-affairs/',
          'https://www.csus.edu/undergraduate-studies/',
          'https://www.csus.edu/graduate-studies/',
        ],
      },
      {
        headingEn: 'Spring and Fall 2027 admissions, Bursar billing, and IPGE international support',
        bodyEn:
          'Prospective students apply online for **Spring 2027** or **Fall 2027** across undergraduate, returning, graduate, and international applicant pathways.\n\n- **Costs & financial aid:** **Enrollment Costs & Fees** (Bursar’s Office: **bursar@csus.edu**) publishes payment, refund, and tuition/living-cost resources, while **Financial Aid & Scholarships** manages financial aid verification, Satisfactory Academic Progress (SAP), fee deferments, and the Net Price Calculator.\n- **International Programs & Global Engagement (IPGE):** IPGE coordinates international admissions, **F-1 and J-1 immigration updates**, study abroad, and global campus partnerships.\n\nThis guide provides general educational guidance, not U.S. immigration or financial aid advice — verify active Cal State Apply filing windows, CSU tuition schedules, and visa instructions directly on csus.edu.',
        sourceUrls: [
          'https://www.csus.edu/apply/',
          'https://www.csus.edu/apply/enrollment-costs-fees/',
          'https://www.csus.edu/apply/financial-aid-scholarships/',
          'https://www.csus.edu/international-programs-global-engagement/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many academic colleges and degree programmes does Sacramento State offer?',
        answerEn:
          'Sacramento State offers more than 180 academic degree programmes across eight colleges (seven academic colleges plus Continuing Education), including over 50 graduate degree and credential programmes administered through the Office of Graduate Studies.',
        sourceUrls: [
          'https://www.csus.edu/apply/',
          'https://www.csus.edu/graduate-studies/',
        ],
      },
      {
        questionEn: 'Which office handles international admissions and F-1/J-1 immigration at CSU Sacramento?',
        answerEn:
          'International Programs and Global Engagement (IPGE) serves as Sacramento State’s central hub for international admissions, F-1 and J-1 immigration support, and global partnerships; check active timelines on csus.edu.',
        sourceUrls: ['https://www.csus.edu/international-programs-global-engagement/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['california-state-university-sacramento'],
    relatedGuideSlugs: [
      'sacramento-city-college-admission-guide',
      'american-river-college-admission-guide',
    ],
    sources: [
      { label: 'Sacramento State — Apply to Sacramento State (180+ Programs)', url: 'https://www.csus.edu/apply/' },
      { label: 'Sacramento State — Division of Academic Affairs', url: 'https://www.csus.edu/academic-affairs/' },
      { label: 'Sacramento State — Undergraduate Studies', url: 'https://www.csus.edu/undergraduate-studies/' },
      { label: 'Sacramento State — Office of Graduate Studies (50+ Programs)', url: 'https://www.csus.edu/graduate-studies/' },
      { label: 'Sacramento State — International Programs & Global Engagement (IPGE)', url: 'https://www.csus.edu/international-programs-global-engagement/' },
      { label: 'Sacramento State — Enrollment Costs & Fees (Bursar)', url: 'https://www.csus.edu/apply/enrollment-costs-fees/' },
      { label: 'Sacramento State — Financial Aid & Scholarships', url: 'https://www.csus.edu/apply/financial-aid-scholarships/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['CSU Sacramento admission guide', 'Sacramento State colleges graduate IPGE'],
  },

  // ── 5. Sacramento City College — Sacramento, CA, USA ──────────────────────
  {
    slug: 'sacramento-city-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Sacramento City College Admission Guide: Meta Majors & Transfer',
    descriptionEn:
      'Sacramento City College (est. 1916) admissions: OpenCCC open-access entry, 5 Meta Majors, CSU AD-T & TAG transfer, USD 46/unit & SEVP F-1 status.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & history', value: '3835 Freeport Blvd, Sacramento (since 1916; Davis & West Sac Centers)' },
      { label: 'Five Meta Majors', value: 'Arts & Comm, Business, Health, People & Society, Science/Math/Eng' },
      { label: 'Transfer & entry', value: 'OpenCCC (no min GPA; HS diploma or age 18+); CSU AD-T & TAG' },
      { label: 'Resident fee & F-1', value: 'CA resident USD 46/unit; SEVP-authorized for non-immigrant students' },
    ],
    sections: [
      {
        headingEn: 'Centennial Sacramento campus, five Meta Majors, and transfer guarantees',
        bodyEn:
          'Serving the Sacramento region since **1916** (moving to its permanent **3835 Freeport Boulevard** campus in **1926**, alongside the **Davis Center**, **West Sacramento Center**, and online delivery), **Sacramento City College (SCC)** enrolls more than **20,000 students** within the Los Rios Community College District.\n\n- **Five Meta Majors:** **Arts and Communication**, **Business and Industry**, **Health and Health Professions**, **People and Society**, and **Science, Math, and Engineering**.\n- **Credentials & university transfer:** SCC awards Associate of Arts, Associate of Science, and career certificates alongside **Associate Degrees for Transfer (AD-T)** guaranteeing admission within the **California State University (CSU)** system and **Transfer Agreement Guarantees (TAG)** with participating four-year universities.',
        sourceUrls: [
          'https://scc.losrios.edu/about-us',
          'https://scc.losrios.edu/our-history',
          'https://scc.losrios.edu/academics',
          'https://scc.losrios.edu/apply',
        ],
      },
      {
        headingEn: 'OpenCCC open-access application, resident unit fee, and SEVP status',
        bodyEn:
          'All California community colleges share the **OpenCCC** online application, and submitting a single Los Rios application enables students to take classes across Los Rios district colleges.\n\n- **Open-access eligibility:** Applicants with a high school diploma (or equivalent) or age **18+** receive guaranteed admission with **no minimum GPA requirement**; high school and adult school students may take up to **11 units** per semester.\n- **Filing windows & financial aid:** Application windows open in **early September** for the following spring semester and **February** for summer/fall; students use **FAFSA** or the **California Dream Act** application for aid.\n- **Fees & international authorization:** California resident enrolment fees are published at **USD 46 per unit**, and SCC is **SEVP**-authorized to enroll non-immigrant international students under non-resident tuition schedules.\n\nThis guide provides general educational guidance, not U.S. immigration or financial aid advice — verify active enrolment fees, residency criteria, and semester calendars directly on scc.losrios.edu.',
        sourceUrls: [
          'https://scc.losrios.edu/future-students',
          'https://scc.losrios.edu/admissions',
          'https://scc.losrios.edu/our-history',
          'https://scc.losrios.edu/apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Sacramento City College require a minimum GPA for admission?',
        answerEn:
          'No. SCC’s Future Student FAQ states that applicants with a high school diploma (or equivalent) or who are at least 18 years old have guaranteed admission through OpenCCC with no minimum GPA requirement.',
        sourceUrls: ['https://scc.losrios.edu/future-students'],
      },
      {
        questionEn: 'What are the five Meta Majors at Sacramento City College?',
        answerEn:
          'SCC organizes programmes into five Meta Majors: Arts and Communication, Business and Industry, Health and Health Professions, People and Society, and Science, Math, and Engineering.',
        sourceUrls: ['https://scc.losrios.edu/apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['sacramento-city-college'],
    relatedGuideSlugs: [
      'california-state-university-sacramento-admission-guide',
      'american-river-college-admission-guide',
    ],
    sources: [
      { label: 'Sacramento City College — About Us (20,000+ Students & Centers)', url: 'https://scc.losrios.edu/about-us' },
      { label: 'Sacramento City College — Our History (1916, 1926 & SEVP)', url: 'https://scc.losrios.edu/our-history' },
      { label: 'Sacramento City College — Academics (AD-T & TAG Transfer)', url: 'https://scc.losrios.edu/academics' },
      { label: 'Sacramento City College — Admissions & USD 46/Unit Fee', url: 'https://scc.losrios.edu/admissions' },
      { label: 'Sacramento City College — Apply & Five Meta Majors', url: 'https://scc.losrios.edu/apply' },
      { label: 'Sacramento City College — Future Student FAQ (OpenCCC & Windows)', url: 'https://scc.losrios.edu/future-students' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Sacramento City College admission guide', 'SCC Los Rios Meta Majors AD-T'],
  },

  // ── 6. American River College — Sacramento, CA, USA ───────────────────────
  {
    slug: 'american-river-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'American River College Admission Guide: HomeBases, Fees & Dates',
    descriptionEn:
      'American River College (Sacramento) admissions: 8 HomeBases, AD-T & TAG transfer, USD 46/395 per-unit tuition, 2026–27 dates & FAFSA/CADAA aid.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses', value: '4700 College Oak Dr, Sacramento + Mather, McClellan & Natomas Centers' },
      { label: 'Academic structure', value: '8 HomeBases; associate degrees, career certificates, AD-T & TAG' },
      { label: 'Per-unit tuition', value: 'CA resident USD 46/unit; non-resident USD 395/unit' },
      { label: '2026–27 terms', value: 'Fall 2026 Aug 22–Dec 17; Spring 2027 Jan 16–May 20; Summer Jun 7–Aug 5' },
    ],
    sections: [
      {
        headingEn: 'Eight HomeBases, Sacramento centres, and university transfer paths',
        bodyEn:
          'Part of the Los Rios Community College District at **4700 College Oak Drive, Sacramento, CA 95841** (with additional instruction at the **Mather**, **McClellan**, and **Natomas** Centers), **American River College (ARC)** organizes associate degrees, certificates, and university transfer tracks into **eight HomeBases**.\n\n- **Eight HomeBases:** **Arts**, **Business**, **Health and Education**, **Language & Communication**, **Manufacturing, Construction, and Transportation**, **People, Culture & Society**, **Public Service**, and **STEM**.\n- **Transfer pathways:** Students prepare for upper-division university study via **Associate Degrees for Transfer (AD-T)** to CSU campuses and **Transfer Agreement Guarantees (TAG)** alongside workforce career certificates.',
        sourceUrls: [
          'https://arc.losrios.edu/academics',
          'https://arc.losrios.edu/academics/programs-majors',
          'https://arc.losrios.edu/admissions/academic-calendar-and-deadlines',
        ],
      },
      {
        headingEn: 'Applicant pathways, per-unit tuition rates, aid, and 2026–27 term dates',
        bodyEn:
          'ARC’s Get Started and Apply guide routes first-time college students, transfer students, returning students, ESL learners, **F-1 international students**, and high school/adult dual-enrollment students (up to **11 units** per semester).\n\n- **Published per-unit tuition:** **USD 46 per unit** for California residents and **USD 395 per unit** for non-residents.\n- **Financial aid & billing:** Financial Aid (**financialaid@arc.losrios.edu**) processes **FAFSA**, **California Dream Act Application (CADAA)**, Promise Programs, Federal Work-Study, scholarships, Student Payment Plans, and a Net Price Calculator.\n- **2026–2027 academic calendar:** **Fall 2026** August 22 – December 17, 2026; **Spring 2027** January 16 – May 20, 2027; **Summer 2027** June 7 – August 5, 2027.\n\nThis guide provides general educational guidance, not U.S. immigration or financial aid advice — confirm active enrollment deadlines and tuition rates directly on arc.losrios.edu.',
        sourceUrls: [
          'https://arc.losrios.edu/admissions',
          'https://arc.losrios.edu/admissions/get-started-and-apply',
          'https://arc.losrios.edu/admissions/financial-aid-and-fees',
          'https://arc.losrios.edu/admissions/academic-calendar-and-deadlines',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the published resident and non-resident tuition fees at American River College?',
        answerEn:
          'American River College Admissions publishes California resident tuition at USD 46 per unit and non-resident tuition at USD 395 per unit; verify current district fee schedules on arc.losrios.edu.',
        sourceUrls: ['https://arc.losrios.edu/admissions'],
      },
      {
        questionEn: 'When do the Spring 2027 and Summer 2027 semesters run at American River College?',
        answerEn:
          'Spring 2027 runs January 16 to May 20, 2027, and Summer 2027 runs June 7 to August 5, 2027 (following Fall 2026 from August 22 to December 17, 2026).',
        sourceUrls: ['https://arc.losrios.edu/admissions/academic-calendar-and-deadlines'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['american-river-college'],
    relatedGuideSlugs: [
      'california-state-university-sacramento-admission-guide',
      'sacramento-city-college-admission-guide',
    ],
    sources: [
      { label: 'American River College — Academics & Transfer Pathways', url: 'https://arc.losrios.edu/academics' },
      { label: 'American River College — Programs and Majors Directory', url: 'https://arc.losrios.edu/academics/programs-majors' },
      { label: 'American River College — Admissions & USD 46/395 Tuition', url: 'https://arc.losrios.edu/admissions' },
      { label: 'American River College — Get Started and Apply (HomeBases & F-1)', url: 'https://arc.losrios.edu/admissions/get-started-and-apply' },
      { label: 'American River College — Financial Aid and Fees (FAFSA & CADAA)', url: 'https://arc.losrios.edu/admissions/financial-aid-and-fees' },
      { label: 'American River College — 2026–2027 Academic Calendar & Centers', url: 'https://arc.losrios.edu/admissions/academic-calendar-and-deadlines' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['American River College admission guide', 'ARC Sacramento HomeBases tuition 2027'],
  },

  // ── 7. HTWK Leipzig — Leipzig, Germany ────────────────────────────────────
  {
    slug: 'htwk-leipzig-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HTWK Leipzig Admission Guide: Six Faculties, Degrees & Costs',
    descriptionEn:
      'HTWK Leipzig (est. 1992) admissions: 6 faculties, ~6,300 students, Bachelor/Master/dual degrees, EUR 0 first-degree tuition & GradZ doctorates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: 'Leipzig, Saxony (re-founded 1992; ~6,300 students; 6 faculties)' },
      { label: 'Degree formats', value: 'Accredited Bachelor’s, Master’s, cooperative/dual & GradZ PhD support' },
      { label: 'Tuition policy', value: 'No tuition for first degree; semester contribution; EUR 500 long-term fee' },
      { label: 'Global network', value: '~130 worldwide partner universities; EUA member; Erasmus+ & PROMOS' },
    ],
    sections: [
      {
        headingEn: 'Six faculties, practice-oriented degrees, and cooperative doctorates',
        bodyEn:
          'Re-founded in **1992** in Leipzig, Saxony, **Hochschule für Technik, Wirtschaft und Kultur Leipzig (HTWK Leipzig)** enrolls roughly **6,300 students** across **six faculties** delivering accredited practice-oriented Bachelor’s, Master’s, and cooperative/dual programmes (primarily taught in German).\n\n- **Six faculties:** **Architecture and Social Sciences**, **Civil Engineering (Bauwesen)**, **Digital Transformation**, **Computer Science and Media**, **Engineering**, and **Business Administration and Industrial Engineering**.\n- **Degree catalogue:** Regular Bachelor’s (B.A., B.Eng., B.Sc.) and Master’s (M.A., M.Eng., M.Sc.) degrees span Architecture, Civil/Electrical/Mechanical/Energy Engineering, Computer Science, Media Informatics, Book & Media Publishing, International Management, Museology, Social Work, and Industrial Engineering, alongside dual practice-integrated/training-integrated engineering tracks.\n- **Doctoral support:** The **Graduate Centre (GradZ)** (**gradz@htwk-leipzig.de**) supports cooperative doctoral candidates and early-career researchers.',
        sourceUrls: [
          'https://www.htwk-leipzig.de/en/hochschule/about-htwk',
          'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur',
          'https://www.htwk-leipzig.de/en/studieren/studiengaenge',
          'https://www.htwk-leipzig.de/en/research-1/doctorates-and-young-academics',
        ],
      },
      {
        headingEn: 'Application routes, first-degree fee exemption, and international mobility',
        bodyEn:
          'Applicants apply online through HTWK Leipzig’s admission portal, using **HochschulStart / DoSV** where local numerus clausus (NC) selection applies and checking supplementary pre-internship or aptitude-test rules for **Architecture**.\n\n- **Tuition & semester fees:** HTWK Leipzig charges **no tuition fees for a first degree**; enrolled students pay the semester contribution each term. Exceeding the standard period of study by more than four semesters incurs a **EUR 500 per-semester** long-term study fee, and continuing-education Master’s tracks such as Museum Education charge tuition.\n- **International pathways & mobility:** Incoming degree-seeking (**Direktstudium**) and exchange (**Teilstudium**) students are supported by the Academic International Office across **around 130 partner universities** worldwide (HTWK Leipzig is a full **European University Association** member), with **Erasmus+**, **PROMOS**, **Deutschlandstipendium**, and Saxon Student Mobility funding schemes.\n\nThis guide provides general educational guidance, not German immigration or financial advice — verify active NC cutoffs, German-language requirements, and semester contribution amounts directly on htwk-leipzig.de.',
        sourceUrls: [
          'https://www.htwk-leipzig.de/en/studieren/bewerbung-auswahlverfahren',
          'https://www.htwk-leipzig.de/en/studieren/studienfinanzierung',
          'https://www.htwk-leipzig.de/en/international/incoming-wege-an-die-htwk-leipzig',
          'https://www.htwk-leipzig.de/en/international/hochschulkooperationen',
          'https://www.htwk-leipzig.de/en/international/foerderprogramme',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does HTWK Leipzig charge tuition fees for first-degree Bachelor’s or Master’s students?',
        answerEn:
          'No. HTWK Leipzig charges no tuition fees for a first degree (students pay the mandatory semester contribution); however, exceeding the standard study duration by more than four semesters incurs a EUR 500 per-semester long-term fee, and continuing-education Master’s programmes charge tuition.',
        sourceUrls: ['https://www.htwk-leipzig.de/en/studieren/studienfinanzierung'],
      },
      {
        questionEn: 'What are the six faculties at HTWK Leipzig?',
        answerEn:
          'HTWK Leipzig is structured into six faculties: Architecture and Social Sciences, Civil Engineering (Bauwesen), Digital Transformation, Computer Science and Media, Engineering, and Business Administration and Industrial Engineering.',
        sourceUrls: ['https://www.htwk-leipzig.de/en/hochschule/organisation-struktur'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['htwk-leipzig'],
    relatedGuideSlugs: [
      'hmt-leipzig-admission-guide',
      'hhl-leipzig-admission-guide',
    ],
    sources: [
      { label: 'HTWK Leipzig — About HTWK (1992 Re-founding & ~6,300 Students)', url: 'https://www.htwk-leipzig.de/en/hochschule/about-htwk' },
      { label: 'HTWK Leipzig — Organisation & Six Faculties', url: 'https://www.htwk-leipzig.de/en/hochschule/organisation-struktur' },
      { label: 'HTWK Leipzig — Degree Programmes (Bachelor, Master & Dual)', url: 'https://www.htwk-leipzig.de/en/studieren/studiengaenge' },
      { label: 'HTWK Leipzig — Application & Selection Procedures', url: 'https://www.htwk-leipzig.de/en/studieren/bewerbung-auswahlverfahren' },
      { label: 'HTWK Leipzig — Student Finance & EUR 500 Long-Term Fee Policy', url: 'https://www.htwk-leipzig.de/en/studieren/studienfinanzierung' },
      { label: 'HTWK Leipzig — Incoming International Pathways', url: 'https://www.htwk-leipzig.de/en/international/incoming-wege-an-die-htwk-leipzig' },
      { label: 'HTWK Leipzig — Around 130 Partner Universities & EUA Membership', url: 'https://www.htwk-leipzig.de/en/international/hochschulkooperationen' },
      { label: 'HTWK Leipzig — Erasmus+, PROMOS & Saxon Mobility Programmes', url: 'https://www.htwk-leipzig.de/en/international/foerderprogramme' },
      { label: 'HTWK Leipzig — Cooperative Doctorates & GradZ', url: 'https://www.htwk-leipzig.de/en/research-1/doctorates-and-young-academics' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['HTWK Leipzig admission guide', 'Leipzig University of Applied Sciences faculties fees'],
  },

  // ── 8. HMT Leipzig — Leipzig, Germany ─────────────────────────────────────
  {
    slug: 'hmt-leipzig-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HMT Leipzig Admission Guide: Music, Drama, Auditions & Visas',
    descriptionEn:
      'HMT Leipzig conservatory admissions: ~1,300 students (1/3 international), Music, Drama & Teacher Training windows, guest fees & German visa rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Conservatory scale', value: 'Grassistraße 8, Leipzig; ~1,300 students (one-third international)' },
      { label: 'Core disciplines', value: 'Classical/Early Music, Jazz, Conducting, Composition, Musicology & Drama' },
      { label: 'Key filing windows', value: 'Drama Nov 1–30 (next winter); M.A. Musicology May 1–31; winter UG entry' },
      { label: 'Visa & health rules', value: 'Student applicant visa required (no tourist conversion); German health cover' },
    ],
    sections: [
      {
        headingEn: 'Music, Drama “Hans Otto”, and joint Teacher Training structure',
        bodyEn:
          'The **University of Music and Theatre “Felix Mendelssohn Bartholdy” Leipzig (HMT Leipzig)** at **Grassistraße 8, 04107 Leipzig** enrolls nearly **1,300 students** — about **one-third from abroad** — across three faculties.\n\n- **Institutes & departments:** Early Music, Wind Instruments & Percussion, Strings & Harp, Piano & Conducting, Classical Voice & Music Theatre, Composition & Music Theory, Jazz & Popular Music, Dramaturgy, **Drama Institute “Hans Otto”**, Institute for Musicology, and Institute for Music Pedagogy.\n- **Teacher training joint enrolment:** All music teacher training programmes (**Gymnasium** and **Oberschule**) are studied in cooperation with **Leipzig University (UL)**; applicants apply only through HMT Leipzig and subsequently complete secondary enrolment at UL from September to finalize registration.',
        sourceUrls: [
          'https://www.hmt-leipzig.de/en/studies',
          'https://www.hmt-leipzig.de/en/studies/studienangebot',
          'https://www.hmt-leipzig.de/en/university/internationales',
          'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/immatrikulation',
        ],
      },
      {
        headingEn: 'Application windows, guest student fees, visas, and APS rules',
        bodyEn:
          'Degree applications for Music, Teacher Training, Dramaturgy, and Drama are accepted exclusively through HMT Leipzig’s **online application portal** alongside mandatory artistic/aptitude entrance examinations.\n\n- **Published filing windows:** First-semester undergraduate entry is generally **winter semester only**; **Drama at the Hans Otto Institute** accepts applications **November 1–30** for the following winter semester, and the **Master’s in Musicology** accepts applications **May 1–31**.\n- **Guest auditor status:** Applications to the Student Secretariat (Room 113) are due **February 28** (summer) or **August 31** (winter); lectures cost **EUR 50** (Leipzig University students exempt), while individual/small-group guest lessons run up to **4 semesters** with semester contribution payment.\n- **Non-EU visas, health insurance & APS:** International applicants must enter on a **student applicant visa** (tourist visas cannot be converted into student visas), show proof of financial security, and arrange electronic confirmation of **German health insurance** (travel insurance is insufficient). Chinese applicants for purely artistic degrees complete the **APS artist procedure**, while teacher-training candidates follow the standard APS procedure.\n\nThis guide provides general educational guidance, not German immigration or legal advice — verify active audition dates, semester contributions, and embassy visa rules directly on hmt-leipzig.de.',
        sourceUrls: [
          'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/application',
          'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/immatrikulation',
          'https://www.hmt-leipzig.de/en/studium/vor-dem-studium/semesterbeitrag-studiengebuehren-stipendien',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-EU applicants enter Germany on a tourist visa to enrol at HMT Leipzig?',
        answerEn:
          'No. HMT Leipzig’s enrolment guide states that applicants must obtain a German student applicant visa through the German Embassy in their home country; tourist visas cannot be changed to student visas in Germany.',
        sourceUrls: ['https://www.hmt-leipzig.de/en/studies/vor-dem-studium/immatrikulation'],
      },
      {
        questionEn: 'When are applications open for Drama and Master Musicology at HMT Leipzig?',
        answerEn:
          'Applications for Drama at the Hans Otto Institute are accepted November 1–30 for the following winter semester, and applications for the Master’s in Musicology are accepted May 1–31 via HMT Leipzig’s online application portal.',
        sourceUrls: ['https://www.hmt-leipzig.de/en/studies/vor-dem-studium/application'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hmt-leipzig'],
    relatedGuideSlugs: [
      'htwk-leipzig-admission-guide',
      'hhl-leipzig-admission-guide',
    ],
    sources: [
      { label: 'HMT Leipzig — Studies Overview & Academic Institutes', url: 'https://www.hmt-leipzig.de/en/studies' },
      { label: 'HMT Leipzig — Study Programmes Catalogue', url: 'https://www.hmt-leipzig.de/en/studies/studienangebot' },
      { label: 'HMT Leipzig — Application Windows & Guest Student Fees', url: 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/application' },
      { label: 'HMT Leipzig — Semester Contribution, Fees & Scholarships', url: 'https://www.hmt-leipzig.de/en/studium/vor-dem-studium/semesterbeitrag-studiengebuehren-stipendien' },
      { label: 'HMT Leipzig — International Office (~1,300 Students & Erasmus+)', url: 'https://www.hmt-leipzig.de/en/university/internationales' },
      { label: 'HMT Leipzig — Enrolment, Joint UL Registration, Visas & APS', url: 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/immatrikulation' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['HMT Leipzig admission guide', 'Leipzig conservatory music drama auditions visa'],
  },

  // ── 9. HHL Leipzig Graduate School of Management — Leipzig, Germany ───────
  {
    slug: 'hhl-leipzig-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HHL Leipzig Admission Guide: MiM, MBA, GMAT/GRE & Early Bird',
    descriptionEn:
      'HHL Leipzig (est. 1898, AACSB) admissions: English MiM, M.Sc. Finance & MBA tracks, GMAT/GRE/HHL test, Anabin H+, APS & Early Bird discounts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & status', value: 'Est. 1898 (re-established 1992); private university; AACSB accredited' },
      { label: 'Student community', value: '862 students (31% international as of 09/2026); Leipzig, Cologne, Munich' },
      { label: 'Admission test', value: 'Valid GMAT, GRE, or HHL Entry Test required plus admissions interview' },
      { label: 'Early Bird & deposits', value: 'MiM up to EUR 4,500 (EUR 3k dep.); MBA up to EUR 6,000 (EUR 3.5k dep.)' },
    ],
    sections: [
      {
        headingEn: 'AACSB accreditation and English-taught Master and MBA tracks',
        bodyEn:
          'Founded in **1898** as Handelshochschule Leipzig and re-established in **1992**, **HHL Leipzig Graduate School of Management** is a private, state-approved university-level business school accredited by **AACSB** and the **German Accreditation Council** with doctoral and habilitation rights, enrolling **862 students** (**31% international** as of September 2026) across study locations in **Leipzig**, **Cologne**, and **Munich**.\n\n- **Master programmes:** Full-time and part-time **Master in Management** (tracks in General Management, Finance, Strategy & Business Consulting, and Future Mobility), Full-time **Master in Entrepreneurship**, and Full-time **Master in Finance** (**15-month Fast Track** or **21–24-month Advanced Track** with a term abroad and mandatory internship).\n- **MBA programmes (September start, English-taught, open to all first degrees):** **Full-time MBA** (General, Finance, or AI; **15-month Fast Track [90 ECTS]** or **up to 21-month Advanced Track [120 ECTS]**) and **Part-time MBA** (**27–33 months**, **90 ECTS**, 17 weekends & 2 residential weeks).',
        sourceUrls: [
          'https://www.hhl.de/about-hhl/',
          'https://www.hhl.de/programs/master-programs/',
          'https://www.hhl.de/programs/mba-program/',
          'https://www.hhl.de/programs/full-time-master-finance/',
        ],
      },
      {
        headingEn: 'GMAT/GRE requirements, Anabin/APS checks, and Early Bird schedule',
        bodyEn:
          'Applicants may begin the online application before taking their admission test, but a valid **GMAT**, **GRE**, or **HHL Entry Test** score plus an HHL admissions interview is required for admission (HHL does not routinely waive the admissions test).\n\n- **International degree & APS verification:** Applicants with foreign undergraduate degrees must confirm their university holds **“H+”** status in Germany’s **Anabin** database; applicants from **China, India, and Vietnam** must also obtain an **APS certificate** to study at a German university.\n- **Full-Time Master in Management (EUR 38,500):** Early Bird discounts (all documents, tests, and interview completed by January 31, March 31, or June 30 respectively) offer **EUR 4,500** (November 30), **EUR 3,000** (January 31), or **EUR 1,500** (March 31). Admitted students pay a **EUR 3,000 down payment** plus **four instalments** over two years.\n- **Full-Time Master in Finance (EUR 32,400 Fast Track / EUR 38,500 Advanced Track):** Early Bird savings are **EUR 3,150** (Fast Track) / **EUR 4,500** (Advanced Track) for November 30, **EUR 2,100 / EUR 3,000** for January 31, and **EUR 1,050 / EUR 1,500** for March 31, with a **EUR 3,000 down payment** followed by **three instalments** on Fast Track or **four instalments** over two years on Advanced Track.\n- **Full-Time MBA (EUR 43,500):** Early Bird discounts are **EUR 6,000** (November 30), **EUR 4,500** (January 31), and **EUR 1,500** (March 31), with a **EUR 3,500 down payment** followed by **three instalments** at the start of Terms 1, 3, and 5.\n\nThis guide provides general educational guidance, not German visa, financial, or tax advice — confirm active tuition figures, scholarship eligibility, and APS timelines directly on hhl.de.',
        sourceUrls: [
          'https://www.hhl.de/programs/master-programs/',
          'https://www.hhl.de/programs/full-time-master-in-management/',
          'https://www.hhl.de/programs/full-time-mba-program/',
          'https://www.hhl.de/programs/full-time-master-finance/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is GMAT or GRE required for HHL Leipzig Master and MBA programmes?',
        answerEn:
          'Yes. Applicants for HHL’s Master in Management, Master in Finance, and Full-time MBA must submit a valid GMAT, GRE, or HHL Entry Test score and pass the HHL admissions interview; HHL notes that test waivers are not routinely granted.',
        sourceUrls: [
          'https://www.hhl.de/programs/full-time-master-in-management/',
          'https://www.hhl.de/programs/full-time-mba-program/',
        ],
      },
      {
        questionEn: 'Which international applicants need an APS certificate for HHL Leipzig?',
        answerEn:
          'HHL Master Programs states that foreign bachelor’s universities must hold Anabin “H+” status and that applicants from China, India, and Vietnam require an APS certificate to study at a German university.',
        sourceUrls: ['https://www.hhl.de/programs/master-programs/'],
      },
    ],
    relatedExamSlugs: ['gmat', 'gre'],
    relatedCollegeSlugs: ['hhl-leipzig'],
    relatedGuideSlugs: [
      'htwk-leipzig-admission-guide',
      'hmt-leipzig-admission-guide',
    ],
    sources: [
      { label: 'HHL Leipzig — About HHL (1898 Founding, 1992 Re-establishment & AACSB)', url: 'https://www.hhl.de/about-hhl/' },
      { label: 'HHL Leipzig — Master Programs (Anabin H+ & APS Requirements)', url: 'https://www.hhl.de/programs/master-programs/' },
      { label: 'HHL Leipzig — Full-Time Master in Management (GMAT/GRE & Early Bird)', url: 'https://www.hhl.de/programs/full-time-master-in-management/' },
      { label: 'HHL Leipzig — MBA Programs Overview (Full-Time & Part-Time Tracks)', url: 'https://www.hhl.de/programs/mba-program/' },
      { label: 'HHL Leipzig — Full-Time MBA Curriculum & Test Policy', url: 'https://www.hhl.de/programs/full-time-mba-program/' },
      { label: 'HHL Leipzig — Full-Time Master in Finance (Fast & Advanced Tracks)', url: 'https://www.hhl.de/programs/full-time-master-finance/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['HHL Leipzig admission guide', 'HHL MiM MBA GMAT GRE APS Early Bird'],
  },

  // ── 10. Gwangju Institute of Science and Technology (GIST) — Gwangju, KR ──
  {
    slug: 'gist-gwangju-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'GIST Gwangju Admission Guide: Colleges, 2027 Windows & Degrees',
    descriptionEn:
      'GIST (Gwangju, South Korea) admissions: 5 STEM colleges, 2027 Fall international UG (Dec 1–Jan 29) & graduate windows, coursework & durations.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & location', value: '123 Cheomdangwagi-ro, Buk-gu, Gwangju 61005, South Korea' },
      { label: 'Academic structure', value: 'Colleges of AI, Natural Sciences, Engineering, Life Sciences & Humanities' },
      { label: '2027 Fall Int’l UG', value: 'Dec 1, 2026 – Jan 29, 2027 (KST) via iuadm online portal' },
      { label: 'Graduate durations', value: 'Min 2 sem Master / 4 sem PhD / 6 sem Integrated (max 3 / 7 / 8 yrs)' },
    ],
    sections: [
      {
        headingEn: 'Five STEM colleges and graduate coursework durations',
        bodyEn:
          '**Gwangju Institute of Science and Technology (GIST)** at **123 Cheomdangwagi-ro, Buk-gu, Gwangju** organizes science, engineering, and interdisciplinary education into five academic units:\n\n- **College of Artificial Intelligence:** Department of AI, Department of AX, Department of Electrical Engineering and Computer Science (EECS), Department of Semiconductor Engineering, and Graduate School of AI Policy and Strategy.\n- **College of Natural Sciences:** Physics and Photon Science, Chemistry, and Mathematical Sciences.\n- **College of Engineering:** Materials Science and Engineering, Mechanical and Robotics Engineering, and Environment and Energy Engineering.\n- **College of Life Sciences and Medical Engineering & School of Humanities and Social Sciences:** Life Sciences, Biomedical Science and Engineering, Integrative Neuroscience & Physiology, plus liberal arts and social sciences.\n- **Graduate coursework rules:** GIST runs at least **32 school weeks per year** with enrolments in **February and August**; shortest full-time course periods are **2 semesters** (Master’s), **4 semesters** (Doctoral), and **6 semesters** (Integrated M.S.-Ph.D.), with maximum periods of **3 years**, **7 years**, and **8 years** respectively.',
        sourceUrls: [
          'https://www.gist.ac.kr/en/html/sub01/0101.html',
          'https://www.gist.ac.kr/en/html/sub03/03010101.html',
          'https://www.gist.ac.kr/en/html/sub03/03010301.html',
          'https://www.gist.ac.kr/en/html/sub05/050201.html',
        ],
      },
      {
        headingEn: 'International undergraduate and graduate application portals and 2027 windows',
        bodyEn:
          'GIST maintains dedicated English-language portals for **International Undergraduate Admissions**, **International Graduate Admissions**, Student Exchange, and the Global Intern Program (Section of Admissions, GIST College A, Room 323).\n\n- **International Undergraduate (2027 Fall intake):** Applications on **iuadm** run **December 1, 2026 – January 29, 2027 (Korea Standard Time)**, alongside dedicated scholarship, housing, and health-insurance guidance.\n- **International Graduate (iadm):** Prospective Master’s, Ph.D., and Integrated M.S.-Ph.D. applicants register two referees on the GIST online application system (recommendation letters are accepted only electronically via GIST’s referee workflow); the **2027 Spring** graduate application window ran **September 7 – October 7, 2026 (KST)**.\n\nThis guide provides general educational guidance, not South Korean D-2 visa or scholarship advice — verify active intake guidelines, required documents, and tuition/scholarship terms directly on gist.ac.kr.',
        sourceUrls: [
          'https://www.gist.ac.kr/en/html/sub02/0202.html',
          'https://www.gist.ac.kr/iuadm/',
          'https://www.gist.ac.kr/iadm/main.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is the 2027 Fall international undergraduate application window at GIST?',
        answerEn:
          'GIST’s International Undergraduate portal publishes the 2027 Fall intake application window from Tuesday, December 1, 2026 through Friday, January 29, 2027 (KST); verify exact cutoffs on gist.ac.kr/iuadm/.',
        sourceUrls: ['https://www.gist.ac.kr/iuadm/'],
      },
      {
        questionEn: 'What are the minimum and maximum graduate study durations at GIST?',
        answerEn:
          'GIST Coursework Info specifies minimum full-time durations of 2 semesters (Master’s), 4 semesters (Doctoral), and 6 semesters (Integrated M.S.-Ph.D.), with maximum durations of 3 years, 7 years, and 8 years respectively.',
        sourceUrls: ['https://www.gist.ac.kr/en/html/sub05/050201.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['gist-gwangju'],
    relatedGuideSlugs: [
      'chonnam-national-university-admission-guide',
      'chosun-university-admission-guide',
    ],
    sources: [
      { label: 'GIST — Campus Overview & Address', url: 'https://www.gist.ac.kr/en/html/sub01/0101.html' },
      { label: 'GIST — Admissions Hub (UG, Graduate & Exchange)', url: 'https://www.gist.ac.kr/en/html/sub02/0202.html' },
      { label: 'GIST — International Undergraduate Admissions (2027 Fall)', url: 'https://www.gist.ac.kr/iuadm/' },
      { label: 'GIST — International Graduate Admissions (2027 Spring)', url: 'https://www.gist.ac.kr/iadm/main.html' },
      { label: 'GIST — College of AI & Academic Colleges (EECS)', url: 'https://www.gist.ac.kr/en/html/sub03/03010101.html' },
      { label: 'GIST — College of Engineering (Materials Science)', url: 'https://www.gist.ac.kr/en/html/sub03/03010301.html' },
      { label: 'GIST — Coursework Info & Graduate Durations', url: 'https://www.gist.ac.kr/en/html/sub05/050201.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['GIST Gwangju admission guide', 'Gwangju Institute of Science and Technology 2027'],
  },

  // ── 11. Chonnam National University — enriched via applyWave38BExistingGuideLinks (existing canonical guide)

  // ── 12. Chosun University — Gwangju, South Korea ──────────────────────────
  {
    slug: 'chosun-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Chosun University Admission Guide: 14 Colleges & Gwangju Campus',
    descriptionEn:
      'Chosun University (est. 1946, Gwangju) admissions: 14 undergraduate colleges, 10 graduate schools, international entry notes & graduate calendar.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & campus', value: 'Founded Sep 9, 1946 in Dong-gu, Gwangju (72,000 citizen founders)' },
      { label: 'Academic structure', value: '14 undergraduate colleges & 10 graduate schools; teaching hospitals' },
      { label: 'International caveats', value: 'Medicine, Dentistry, Pharmacy & Education exclude standard int’l UG' },
      { label: 'Admissions contact', value: 'International Office (admission@chosun.ac.kr; intl.exchange@chosun.ac.kr)' },
    ],
    sections: [
      {
        headingEn: '1946 founding and 14 undergraduate colleges in Gwangju',
        bodyEn:
          'Founded on **September 9, 1946** by **72,000 citizens** as the first private university in the Honam region (located in Dong-gu, Gwangju), **Chosun University** operates **14 undergraduate colleges** and **10 graduate schools** alongside Chosun University Hospital and Chosun University Dental Hospital.\n\n- **Undergraduate colleges:** Global Humanities; Natural Science and Public Health and Safety; Law and Social Science; Business; Engineering; IT Convergence; Education; Medicine; Dentistry; Pharmacy; Art, Design; Physical Education; General Education; and Future Society Convergence.\n- **Graduate schools:** Graduate programmes span humanities and social sciences, natural sciences, engineering, arts and sports, medical science, and interdisciplinary education-research-industry clusters.',
        sourceUrls: [
          'https://www3.chosun.ac.kr/eng/1845/subview.do',
          'https://www3.chosun.ac.kr/eng/1847/subview.do',
          'https://www3.chosun.ac.kr/eng/1855/subview.do',
        ],
      },
      {
        headingEn: 'International admissions scope and graduate school notices',
        bodyEn:
          'International degree and exchange applicants coordinate with Chosun University’s **International Office** (**admission@chosun.ac.kr** for degree admissions; **intl.exchange@chosun.ac.kr** for exchange programmes).\n\n- **Restricted professional tracks:** Prospective international undergraduates should check college-level eligibility carefully, as **Medicine**, **Dentistry**, **Pharmacy**, and **Education** are excluded from standard open international bachelor’s admission.\n- **Graduate School procedures:** International master’s and doctoral students follow semester notices posted on the English Graduate School board covering application calendars, internal **CSU-TOPIK** language assessments, and thesis examination timelines.\n\nThis guide provides general educational guidance, not South Korean D-2 visa advice — verify active intake schedules, Korean/English proficiency rules, and tuition directly on www3.chosun.ac.kr.',
        sourceUrls: [
          'https://www3.chosun.ac.kr/eng/1855/subview.do',
          'https://www3.chosun.ac.kr/eng/3024/subview.do',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was Chosun University founded and how many colleges does it have?',
        answerEn:
          'Chosun University was founded on September 9, 1946 in Gwangju by 72,000 founding citizens and comprises 14 undergraduate colleges and 10 graduate schools.',
        sourceUrls: [
          'https://www3.chosun.ac.kr/eng/1847/subview.do',
          'https://www3.chosun.ac.kr/eng/1855/subview.do',
        ],
      },
      {
        questionEn: 'Are all 14 colleges at Chosun University open to standard international undergraduate entry?',
        answerEn:
          'No. Chosun University’s colleges directory notes that Medicine, Dentistry, Pharmacy, and Education do not follow standard open international undergraduate admission; confirm active major lists with admission@chosun.ac.kr.',
        sourceUrls: ['https://www3.chosun.ac.kr/eng/1855/subview.do'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['chosun-university'],
    relatedGuideSlugs: [
      'gist-gwangju-admission-guide',
      'chonnam-national-university-admission-guide',
    ],
    sources: [
      { label: 'Chosun University — Welcome & Overview', url: 'https://www3.chosun.ac.kr/eng/1845/subview.do' },
      { label: 'Chosun University — Ideals & Objectives (September 9, 1946 Founding)', url: 'https://www3.chosun.ac.kr/eng/1847/subview.do' },
      { label: 'Chosun University — 14 Undergraduate Colleges', url: 'https://www3.chosun.ac.kr/eng/1855/subview.do' },
      { label: 'Chosun University — Graduate School Notices & CSU-TOPIK', url: 'https://www3.chosun.ac.kr/eng/3024/subview.do' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Chosun University admission guide', 'Chosun University Gwangju 14 colleges'],
  },

  // ── 13. Visvesvaraya Technological University (VTU) — Belagavi, India ─────
  {
    slug: 'vtu-belagavi-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'VTU Belagavi Admission Guide: Regional Centres & Eligibility Fees',
    descriptionEn:
      'VTU Belagavi (est. 1998) guide: 154 affiliated & 46 autonomous colleges, 4 regional centres, UG/PG Eligibility Certificate fees (INR) & SSP aid.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Headquarters & scale', value: 'Belagavi (est. 1998); 154 affiliated, 46 autonomous & 3 constituent' },
      { label: 'Disciplines & reach', value: '37 UG & 96 PG disciplines; Ph.D./M.Sc. (Engg.); 300,000+ students' },
      { label: 'Regional centres', value: 'Belagavi, Bengaluru, Kalaburagi & Mysuru regional/PG centres' },
      { label: 'Eligibility cert fees', value: 'Karnataka INR 1,000; Non-Karnataka/SAARC INR 2,500; Foreign INR 12,500' },
    ],
    sections: [
      {
        headingEn: 'Karnataka’s technological university network, departments, and PG centres',
        bodyEn:
          'Established in **1998** with headquarters in **Belagavi**, **Visvesvaraya Technological University (VTU)** oversees **154 affiliated colleges**, **46 autonomous colleges**, and **3 constituent colleges** across Karnataka, enrolling over **300,000 students** in **37 undergraduate disciplines**, **96 postgraduate disciplines**, and **Ph.D. / M.Sc. (Engg.)** research programmes across **7 faculties**.\n\n- **Four regional centres & PG centres:** VTU operates regional centres in **Belagavi**, **Bengaluru**, **Kalaburagi**, and **Mysuru**, alongside PG studies centres (including Muddenahalli and Talakal) and direct university departments in Aerospace, Civil, Computer Science, Electronics & Communications, Mechanical Engineering, Applied Science, and Management Studies.\n- **Degree range:** VTU regulates B.E./B.Tech., B.Arch., B.Plan., B.Des., B.Sc. (Honours), B.Voc., BBA, BCA, M.Tech., MBA, MCA, M.Arch., M.Plan., M.Sc., and Post Graduate Certificate Programmes (such as IT & Networking Engineering).',
        sourceUrls: [
          'https://vtu.ac.in/en/about-vtu/',
          'https://vtu.ac.in/en/post-graduate-certificate-programs/',
        ],
      },
      {
        headingEn: 'UG/PG Eligibility Certificate processing fees, registration, and student welfare',
        bodyEn:
          'Students entering VTU UG or PG programmes from outside qualifying streams or non-VTU institutions obtain an official **VTU Eligibility Certificate** from the **Registrar, VTU, Belagavi** by submitting an application with attested 10+2 marks cards (plus all semester marks cards and degree certificate for PG) and paying the online processing fee:\n\n- **Karnataka applicants:** **INR 1,000** (UG or PG).\n- **Non-Karnataka & SAARC applicants:** **INR 2,500** (UG or PG).\n- **Foreign National / PIO / NRI applicants:** **INR 12,500** (UG or PG).\n- **Registration fees & scholarships:** VTU publishes annual UG & PG registration and academic activity fee circulars on **vtu.ac.in**, while its Student Welfare Section coordinates **Karnataka State Scholarship Portal (SSP)** verification, Research Scholars Scholarships, and UGC grievance redressal.\n\nThis guide provides general educational guidance, not legal or state counselling advice — verify active Karnataka state seat-allotment notifications and VTU fee circulars directly on vtu.ac.in.',
        sourceUrls: [
          'https://vtu.ac.in/en/eligibility-for-ug-and-pg-courses/',
          'https://vtu.ac.in/en/ug-pg-registration-other-fee/',
          'https://vtu.ac.in/en/students-welfare-section/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the VTU Eligibility Certificate online processing fees for UG and PG courses?',
        answerEn:
          'VTU Belagavi publishes online processing fees of INR 1,000 for Karnataka candidates, INR 2,500 for Non-Karnataka and SAARC candidates, and INR 12,500 for Foreign National, PIO, and NRI candidates for both UG and PG eligibility certificates.',
        sourceUrls: ['https://vtu.ac.in/en/eligibility-for-ug-and-pg-courses/'],
      },
      {
        questionEn: 'Where are VTU’s four regional centres located?',
        answerEn:
          'Visvesvaraya Technological University operates four regional centres across Karnataka in Belagavi, Bengaluru, Kalaburagi, and Mysuru.',
        sourceUrls: ['https://vtu.ac.in/en/about-vtu/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['vtu-belagavi'],
    relatedGuideSlugs: [
      'kaher-belagavi-admission-guide',
      'bims-belagavi-admission-guide',
    ],
    sources: [
      { label: 'VTU Belagavi — About VTU (1998 Founding, Colleges & Regional Centres)', url: 'https://vtu.ac.in/en/about-vtu/' },
      { label: 'VTU Belagavi — UG & PG Eligibility Certificate Fees', url: 'https://vtu.ac.in/en/eligibility-for-ug-and-pg-courses/' },
      { label: 'VTU Belagavi — UG & PG Registration & Academic Fees', url: 'https://vtu.ac.in/en/ug-pg-registration-other-fee/' },
      { label: 'VTU Belagavi — Post Graduate Certificate Programs', url: 'https://vtu.ac.in/en/post-graduate-certificate-programs/' },
      { label: 'VTU Belagavi — Student Welfare Section & SSP Verification', url: 'https://vtu.ac.in/en/students-welfare-section/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['VTU Belagavi admission guide', 'Visvesvaraya Technological University eligibility fees'],
  },

  // ── 14. KAHER — Belagavi, Karnataka, India ────────────────────────────────
  {
    slug: 'kaher-belagavi-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'KAHER Belagavi Admission Guide: Health Colleges & AY 2026–27 Fees',
    descriptionEn:
      'KAHER (KLE Academy of Higher Education & Research, Belagavi) admissions: NAAC A+, 11 institutions, 157+ courses, AY 2026–27 fees & international office.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Accreditation & status', value: 'Deemed-to-be-University; NAAC A+; UGC 12B; Ministry Category A' },
      { label: 'Institutional scale', value: '11 institutions; 800+ faculty; 6,000+ students; 157+ programs' },
      { label: 'Flagship health units', value: 'JNMC Belagavi, VK Dental, Pharmacy, Nursing, Physio, Ayurveda, Homoeopathy' },
      { label: 'International office', value: 'Dedicated admissions, FRRO/visa support & international housing' },
    ],
    sections: [
      {
        headingEn: 'Eleven constituent institutions and 157+ health-sciences programmes',
        bodyEn:
          '**KLE Academy of Higher Education and Research (KAHER)** at the **JNMC Campus, Nehru Nagar, Belagavi – 590 010** is a **NAAC A+** accredited, **UGC Section 12B** recognized Deemed-to-be-University (sponsored by KLE Society) with **800+ faculty** and **6,000+ students** enrolled across **11 constituent institutions** and **157+ programmes**.\n\n- **Clinical & health colleges:** **Jawaharlal Nehru Medical College (JNMC Belagavi)** and **KLE JGMM Medical College (Hubballi)** (MBBS, MD/MS, DM/M.Ch., B.PH/M.PH), **KLE VK Institute of Dental Sciences** (BDS, MDS), **KLE Colleges of Pharmacy** (Belagavi, Hubballi, Bengaluru — B.Pharm., Pharm.D., M.Pharm.), **KLE Institutes of Nursing Sciences** & **Physiotherapy**, **KLE Shri BMK Ayurveda Mahavidyalaya** (BAMS, MD/MS), **KLE Homoeopathic Medical College** (BHMS), and **School of Allied Health Sciences**.\n- **Interdisciplinary programmes:** KAHER also offers **B.Sc. in Biostatistics & Population Sciences** (10+2 with 50% in Statistics/Mathematics, 45% SC/ST/OBC, shortlisting plus interview), **B.Sc. / BBA in Hotel Management**, and **B.F.A. in Hindustani Classical Music (Vocal)**.',
        sourceUrls: [
          'https://kaher.edu.in/about-kaher/',
          'https://kaher.edu.in/courses/',
        ],
      },
      {
        headingEn: 'AY 2026–27 fee schedules, hostel details, and KAHER International Office',
        bodyEn:
          'KAHER publishes dedicated **AY 2026–27** fee structures and hostel fee schedules on **kaher.edu.in** covering UG and PG Allied Health Sciences, Physiotherapy, Nursing, Pharmacy, Interdisciplinary Science, and PG Diploma/Fellowship courses, alongside separate hostel circulars for JNMC, Dental, Pharmacy, Physiotherapy, Allied Health, BHMS, and JGMMC Hubballi.\n\n- **International Admissions:** The **KAHER International Office** serves as a single-window support hub for international scholars across Medicine, Dentistry, Pharmacy, Nursing, Physiotherapy, Ayurveda, and Allied Health Sciences — assisting with course selection, eligibility verification, **FRRO/visa compliance**, international student housing, and clinical exchange collaborations (including a global partnership with Thomas Jefferson University, USA).\n\nThis guide provides general educational guidance, not Indian medical counselling or visa advice — verify active statutory MCC/KEA seat allotments, AY 2026–27 tuition circulars, and eligibility criteria directly on kaher.edu.in.',
        sourceUrls: [
          'https://kaher.edu.in/about-kaher/',
          'https://kaher.edu.in/international-admissions/',
          'https://kaher.edu.in/fee-structure-of-pharmacy-nursing-physiotherapy-allied-health-science-courses/',
          'https://kaher.edu.in/hostel-fees-details-for-ay-2026-27/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What accreditation and recognition does KAHER Belagavi hold?',
        answerEn:
          'KAHER is accredited with an A+ Grade by NAAC, holds Category A recognition from the Ministry of Education, Government of India, and is recognized under Section 12B of the UGC Act 1956.',
        sourceUrls: ['https://kaher.edu.in/about-kaher/'],
      },
      {
        questionEn: 'What support does the KAHER International Office provide to overseas students?',
        answerEn:
          'The KAHER International Office assists international applicants with course selection, eligibility verification, FRRO/visa compliance, dedicated international housing, health insurance coordination, and clinical exchange programmes.',
        sourceUrls: ['https://kaher.edu.in/international-admissions/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kaher-belagavi'],
    relatedGuideSlugs: [
      'vtu-belagavi-admission-guide',
      'bims-belagavi-admission-guide',
    ],
    sources: [
      { label: 'KAHER Belagavi — About KAHER (NAAC A+, UGC 12B & 157+ Programs)', url: 'https://kaher.edu.in/about-kaher/' },
      { label: 'KAHER Belagavi — Health Science & Interdisciplinary Courses', url: 'https://kaher.edu.in/courses/' },
      { label: 'KAHER Belagavi — International Admissions & FRRO Support', url: 'https://kaher.edu.in/international-admissions/' },
      { label: 'KAHER Belagavi — AY 2026–27 Fee Structure (Pharma, Nursing, Physio & Allied)', url: 'https://kaher.edu.in/fee-structure-of-pharmacy-nursing-physiotherapy-allied-health-science-courses/' },
      { label: 'KAHER Belagavi — Hostel Fees Details for AY 2026–27', url: 'https://kaher.edu.in/hostel-fees-details-for-ay-2026-27/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['KAHER Belagavi admission guide', 'KLE University Belagavi JNMC courses fees'],
  },

  // ── 15. Belagavi Institute of Medical Sciences (BIMS) — Belagavi, India ───
  {
    slug: 'bims-belagavi-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'BIMS Belagavi Admission Guide: 200 MBBS, 102 MD/MS & Nursing',
    descriptionEn:
      'BIMS Belagavi (est. 2005, NMC & RGUHS) admissions: 200 MBBS seats, 20 MD/MS specialties (102 seats 2026–27, NEET-PG), Nursing & Paramedical.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & campus', value: 'Est. 2005 (Govt. of Karnataka); 33.25 acres; RGUHS & NMC recognized' },
      { label: 'UG Medical (MBBS)', value: '200 recognized seats (85% State Quota / 15% All India Quota)' },
      { label: 'PG Medical (2026–27)', value: '102 seats across 20 MD/MS specialties via AIQ, KEA & In-Service (NEET-PG)' },
      { label: 'Nursing & Paramedical', value: 'GNM 80, B.Sc. Nursing 100, M.Sc. Nursing 25; 4 Paramedical diplomas (80)' },
    ],
    sections: [
      {
        headingEn: 'Government medical college profile, 200 MBBS seats, and allied health intakes',
        bodyEn:
          'Established in **2005** by the **Government of Karnataka** on a **33.25-acre** campus beside the Civil Hospital in Belagavi, **Belagavi Institute of Medical Sciences (BIMS)** is affiliated with **Rajiv Gandhi University of Health Sciences (RGUHS), Bengaluru** and recognized by the **National Medical Commission (NMC)**, with more than **2,500 MBBS** and **300+ postgraduate** alumni.\n\n- **MBBS (200 recognized seats):** Seats are divided across the **85% Karnataka State Quota** and **15% All India Quota**; candidates must reach **17 years of age** by December 31 of the admission year and pass 10+2/2nd PUC with Physics, Chemistry, Biology, and English (**50% PCB** general; **40%** SC/ST/Category-1).\n- **Nursing courses:** **General Nursing (GNM)** 80 seats, **B.Sc. Nursing** 100 seats, and **M.Sc. Nursing** 25 seats.\n- **Paramedical diplomas (80 total seats):** **20 seats each** in Medical Laboratory Technology, Medical Imaging Technology, Health Inspector, and Medical Records Technology, filled via state-level **Paramedical Board** counselling (10+2/Plus II for diplomas).',
        sourceUrls: [
          'https://bimsbelgaum.karnataka.gov.in/13/%F0%9F%A9%BA-bims-belagavi/en',
          'https://bimsbelgaum.karnataka.gov.in/7/%F0%9F%8E%93-under-graduate-course%F0%9F%A7%91%E2%80%8D%F0%9F%8E%93/en',
          'https://bimsbelgaum.karnataka.gov.in/17/%F0%9F%91%A8%F0%9F%8F%BB%E2%80%8D%F0%9F%8F%ADnursing-courses%F0%9F%91%A8%F0%9F%8F%BB%E2%80%8D%F0%9F%8F%AD/en',
          'https://bimsbelgaum.karnataka.gov.in/12/%F0%9F%8F%A5paramedical-course%F0%9F%8F%A5/en',
        ],
      },
      {
        headingEn: 'Postgraduate MD/MS 2026–27 seat matrix, NEET-PG, and RGUHS eligibility',
        bodyEn:
          'For the **2026–27** academic year, BIMS publishes **102 postgraduate MD/MS seats** across **20 pre-clinical, para-clinical, and clinical specialties** — including M.S. Orthopedics (10), M.D. General Medicine (9), M.D. Paediatrics (9), M.S. Obstetrics & Gynecology (9), M.S. General Surgery (8), M.D. Anaesthesia (7), M.D. Pathology (6), M.D. Community Medicine (6), M.D. Microbiology (5), M.D. Dermatology (5), M.D. Radio Diagnosis (5), M.D. Psychiatry (4), M.S. Ophthalmology (4), M.D. Respiratory Medicine (3), and 2 seats each in Anatomy, Physiology, Biochemistry, Pharmacology, Forensic Medicine, and ENT.\n\n- **Allotment & reporting:** Candidates allotted seats via **All India Quota (AIQ)**, **Karnataka State Quota (KEA)**, or **In-Service Quota** report to the **Academic Section (2nd Floor, Administrative Block, 10:00 AM–5:00 PM)** with their **NEET-PG Admission Ticket**, **NEET-PG Score Card**, allotment order, and digital document copies.\n- **Non-RGUHS graduates:** Candidates graduating from any university other than RGUHS, Bengaluru must obtain a compulsory **RGUHS Eligibility Certificate** prior to admission.\n\nThis guide provides general educational guidance, not medical counselling advice — verify active NMC seat matrices, All India Quota (AIQ) and KEA NEET schedules, and reporting notices directly on bimsbelgaum.karnataka.gov.in.',
        sourceUrls: [
          'https://bimsbelgaum.karnataka.gov.in/11/%F0%9F%8E%93post-graduate-course-%F0%9F%91%A9%E2%80%8D%F0%9F%8E%93/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many postgraduate MD/MS seats does BIMS Belagavi publish for 2026–27?',
        answerEn:
          'BIMS Belagavi publishes 102 MD/MS postgraduate seats across 20 pre-clinical, para-clinical, and clinical specialties for AY 2026–27, filled through All India Quota (AIQ), Karnataka State Quota (KEA), and In-Service Quota using NEET-PG.',
        sourceUrls: ['https://bimsbelgaum.karnataka.gov.in/11/%F0%9F%8E%93post-graduate-course-%F0%9F%91%A9%E2%80%8D%F0%9F%8E%93/en'],
      },
      {
        questionEn: 'Do non-RGUHS MBBS graduates need an extra certificate for PG admission at BIMS Belagavi?',
        answerEn:
          'Yes. BIMS Postgraduate Admissions 2026–27 states that candidates from any university other than Rajiv Gandhi University of Health Sciences (RGUHS), Bengaluru must obtain and submit a compulsory RGUHS Eligibility Certificate at admission.',
        sourceUrls: ['https://bimsbelgaum.karnataka.gov.in/11/%F0%9F%8E%93post-graduate-course-%F0%9F%91%A9%E2%80%8D%F0%9F%8E%93/en'],
      },
    ],
    relatedExamSlugs: ['neet-pg'],
    relatedCollegeSlugs: ['bims-belagavi'],
    relatedGuideSlugs: [
      'vtu-belagavi-admission-guide',
      'kaher-belagavi-admission-guide',
    ],
    sources: [
      { label: 'BIMS Belagavi — About BIMS (2005 Founding, RGUHS & NMC)', url: 'https://bimsbelgaum.karnataka.gov.in/13/%F0%9F%A9%BA-bims-belagavi/en' },
      { label: 'BIMS Belagavi — Undergraduate MBBS Course (200 Seats & Quotas)', url: 'https://bimsbelgaum.karnataka.gov.in/7/%F0%9F%8E%93-under-graduate-course%F0%9F%A7%91%E2%80%8D%F0%9F%8E%93/en' },
      { label: 'BIMS Belagavi — Postgraduate MD/MS Admissions 2026–27 (102 Seats & NEET-PG)', url: 'https://bimsbelgaum.karnataka.gov.in/11/%F0%9F%8E%93post-graduate-course-%F0%9F%91%A9%E2%80%8D%F0%9F%8E%93/en' },
      { label: 'BIMS Belagavi — Nursing Courses (GNM, B.Sc. & M.Sc.)', url: 'https://bimsbelgaum.karnataka.gov.in/17/%F0%9F%91%A8%F0%9F%8F%BB%E2%80%8D%F0%9F%8F%ADnursing-courses%F0%9F%91%A8%F0%9F%8F%BB%E2%80%8D%F0%9F%8F%AD/en' },
      { label: 'BIMS Belagavi — Paramedical Diploma Courses (80 Seats)', url: 'https://bimsbelgaum.karnataka.gov.in/12/%F0%9F%8F%A5paramedical-course%F0%9F%8F%A5/en' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['BIMS Belagavi admission guide', 'Belagavi Institute of Medical Sciences MBBS MD MS'],
  },

  // ── 16. SASTRA Deemed University — Thanjavur, Tamil Nadu, India ───────────
  {
    slug: 'sastra-deemed-university-thanjavur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'SASTRA Deemed University Admission Guide: Schools, Fees & Ph.D.',
    descriptionEn:
      'SASTRA Thanjavur (est. 1984, NAAC A++) admissions: 9 academic schools, Kumbakonam & Chennai campuses, semester INR fees, GATE stipend & Ph.D. rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Tirumalaisamudram, Thanjavur (est. 1984; Deemed 2001; NAAC A++ 3.76)' },
      { label: 'Academic structure', value: '9 schools + CARISM & CeNTAB; SRC Kumbakonam & Chennai campuses' },
      { label: 'Published tuition', value: 'B.Tech. INR 85,000/sem; MCA INR 50,000/sem; M.Sc. INR 20,000/sem' },
      { label: 'GATE & Ph.D. rules', value: 'INR 12,400/mo GATE M.Tech. stipend; GATE/NET exempt from Ph.D. test' },
    ],
    sections: [
      {
        headingEn: 'NAAC A++ Category I status, nine schools, and multi-campus programmes',
        bodyEn:
          'Starting in **1984** and conferred **Deemed-to-be-University** status in **2001** under Section 3 of the UGC Act 1956, **SASTRA Deemed University** at **Tirumalaisamudram, Thanjavur – 613401** holds **NAAC A++ (3.76/4.00, fourth cycle)** accreditation, **UGC Category I Graded Autonomy**, and **IET (UK)** accreditation across twelve engineering programmes, alongside its **Srinivasa Ramanujan Centre (SRC)** at Kumbakonam and a **Chennai** campus.\n\n- **Academic schools:** Chemical & Biotechnology; Civil Engineering; Mechanical Engineering; Electrical & Electronics Engineering; Computing; Management; Law; Education; and Arts, Sciences, Humanities & Education (SASHE), plus **CARISM** and **CeNTAB** research centres.\n- **Degree breadth:** Thanjavur offers B.Tech., Integrated M.Tech., M.Tech., B.Optom./M.Optom., 5-year Integrated Law (**B.A., B.B.A., B.Com. LL.B. Hons.**), Integrated B.Ed., B.Com., B.Sc., M.Sc. (2-year & 5-year Integrated), MBA, MCA, and Ph.D. degrees, plus the **Semester Abroad Programme (SAP)** offering travel reimbursement and a **USD 200/month** per diem for final-semester foreign research projects.',
        sourceUrls: [
          'https://www.sastra.edu/about-us/sastra.html',
          'https://www.sastra.edu/academics/schools.html',
          'https://www.sastra.edu/admissions/ug-pg.html',
          'https://www.sastra.edu/academics/academic-flexibility.html',
        ],
      },
      {
        headingEn: 'Semester tuition, hostel fees, GATE stipend, and Ph.D. test exemptions',
        bodyEn:
          'SASTRA publishes transparent semester tuition and annual hostel lodging schedules on **sastra.edu**:\n\n- **Thanjavur published semester tuition:** **B.Tech. / Integrated M.Tech.** **INR 85,000/semester** (5% annual increase from Year II) plus **INR 10,000** one-time development fee; **MCA** **INR 50,000/semester**; **B.Optom.** **INR 55,000/semester**; **M.Optom.** **INR 75,000/semester**; **B.Com. (CA/BFSI)** **INR 40,000/semester**; **B.Sc./B.Com. B.Ed.** **INR 25,000/semester**; **M.Sc. / Integrated M.Sc.** **INR 20,000/semester**.\n- **GATE M.Tech. stipend & Ph.D. exemptions:** Eligible **GATE**-qualified M.Tech. students receive a published **INR 12,400 monthly stipend**. For Ph.D. admissions (governed by a five-member Doctoral Committee), candidates qualified in **UGC-NET (incl. JRF)**, **UGC-CSIR NET (incl. JRF)**, **GATE**, or **UPSC** are exempted from the written entrance test.\n- **Hostel lodging fees:** Non-AC rooms range from **INR 16,000** (3/4-in-1) to **INR 30,000** (single bath-attached), and AC rooms range from **INR 55,000** to **INR 90,000**.\n\nThis guide provides general educational guidance, not financial advice — verify active admission streams, annual escalations, and hostel charges directly on sastra.edu.',
        sourceUrls: [
          'https://www.sastra.edu/admissions/fee-structure.html',
          'https://www.sastra.edu/admissions/hostel-fees.html',
          'https://www.sastra.edu/admissions/ph-d-programmes.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the published B.Tech. tuition fee at SASTRA Deemed University, Thanjavur?',
        answerEn:
          'SASTRA publishes B.Tech. and Integrated M.Tech. tuition at INR 85,000 per semester (with a 5% annual increase from the second year), plus INR 1,000/year sports and unit test fee, INR 10,000 one-time development fee, and admission-time special/registration fees.',
        sourceUrls: ['https://www.sastra.edu/admissions/fee-structure.html'],
      },
      {
        questionEn: 'Are GATE-qualified candidates exempted from SASTRA’s Ph.D. written test?',
        answerEn:
          'Yes. SASTRA Ph.D. regulations state that candidates qualified in UGC-NET (including JRF), UGC-CSIR NET (including JRF), GATE, UPSC, or another recognized competitive exam are exempted from the written entrance test.',
        sourceUrls: ['https://www.sastra.edu/admissions/ph-d-programmes.html'],
      },
    ],
    relatedExamSlugs: ['gate'],
    relatedCollegeSlugs: ['sastra-deemed-university-thanjavur'],
    relatedGuideSlugs: [
      'tamil-university-thanjavur-admission-guide',
      'pmist-thanjavur-admission-guide',
    ],
    sources: [
      { label: 'SASTRA — About SASTRA (1984 Founding, 2001 Deemed & NAAC A++)', url: 'https://www.sastra.edu/about-us/sastra.html' },
      { label: 'SASTRA — Academic Schools & Research Centres', url: 'https://www.sastra.edu/academics/schools.html' },
      { label: 'SASTRA — UG & PG Programmes (Thanjavur, Kumbakonam & Chennai)', url: 'https://www.sastra.edu/admissions/ug-pg.html' },
      { label: 'SASTRA — Academic Flexibility & Semester Abroad Programme', url: 'https://www.sastra.edu/academics/academic-flexibility.html' },
      { label: 'SASTRA — Semester Fee Structure & GATE Stipend', url: 'https://www.sastra.edu/admissions/fee-structure.html' },
      { label: 'SASTRA — Hostel Lodging Fees', url: 'https://www.sastra.edu/admissions/hostel-fees.html' },
      { label: 'SASTRA — Ph.D. Programmes & GATE/NET Exemption Rules', url: 'https://www.sastra.edu/admissions/ph-d-programmes.html' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['SASTRA Thanjavur admission guide', 'SASTRA Deemed University fees B.Tech GATE PhD'],
  },

  // ── 17. Tamil University — Thanjavur, Tamil Nadu, India ───────────────────
  {
    slug: 'tamil-university-thanjavur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Tamil University Thanjavur Admission Guide: 5 Faculties & TURCET',
    descriptionEn:
      'Tamil University, Thanjavur (est. 1981) admissions: 5 faculties, Manuscriptology, Archaeology, Siddha, CS, B.Ed./M.Ed. & TURCET Ph.D. track.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & campus', value: 'Thanjavur – 613010 (Tamil University Act, September 1981; UGC recognized)' },
      { label: 'Five faculties', value: 'Arts, Manuscriptology, Developing Tamil, Language & Science' },
      { label: 'Degree levels', value: 'Certificate, Diploma, B.Ed./M.Ed., M.A., M.Sc., M.F.A., M.S.W. & Ph.D.' },
      { label: 'Doctoral entry', value: 'Ph.D. Rules & Regulations 2022 and TURCET entrance syllabus' },
    ],
    sections: [
      {
        headingEn: '1981 statutory founding and five specialized faculties',
        bodyEn:
          'Established under the **Tamil University Act** in **September 1981** on the outskirts of **Thanjavur** with statutory recognition from the **University Grants Commission (UGC)**, **Tamil University** combines specialized research in Tamil linguistics, archaeology, manuscriptology, and performing arts with science, education, and social-work degrees across **five faculties**.\n\n- **Faculty of Arts:** Sculpture (M.F.A.), Music (Master of Music, diplomas/certificates), and Drama (Master of Performing Arts).\n- **Faculty of Manuscriptology:** Palmleaf Manuscriptology, Rare Paper Manuscriptology (Diploma in Archival Management), Epigraphy & Archaeology, and Maritime History & Marine Archaeology.\n- **Faculty of Developing Tamil:** Tamil Studies in Foreign Countries, Translation (PG Diploma), Lexicography, Social Sciences (M.S.W.), Scientific Tamil, and **Education & Management** (**B.Ed. & M.Ed.**).\n- **Faculty of Language:** Literature (M.A. & Integrated M.A.), Linguistics, Tribal Research, Folklore, and Indian Languages & Comparative Literature.\n- **Faculty of Science:** Siddha Medicine, Ancient Science, Industries & Earth Sciences (M.Sc. Applied Geology), Architecture, **Computer Science** (M.Sc. CS), Environmental & Herbal Science (M.Sc.), and Library & Information Science.',
        sourceUrls: [
          'https://www.tamiluniversity.ac.in/english/arial-roots-2/history/',
          'https://www.tamiluniversity.ac.in/english/education-2/courses/',
          'https://www.tamiluniversity.ac.in/english/academic-programmes/',
        ],
      },
      {
        headingEn: 'PG, B.Ed./M.Ed., and TURCET Ph.D. admission workflows',
        bodyEn:
          'Prospective students apply across three primary admission workflows published on **tamiluniversity.ac.in** (Admission Section telephone **04362-227089**, Thanjavur – 613010).\n\n- **Postgraduate, Integrated, Diploma & Certificate programmes:** Admissions follow the annual prospectus with online and offline application options.\n- **Teacher education:** **B.Ed.** and **M.Ed.** seats are offered through Tamil University’s common B.Ed./M.Ed. prospectus and application notices (including 2026–27 B.Ed./M.Ed. prospectus postings on the university portal).\n- **Doctoral (Ph.D.) admissions:** Doctoral admissions follow **Ph.D. Rules and Regulations 2022** alongside the **TURCET** syllabus and model papers.\n\nThis guide provides general educational guidance, not official Tamil Nadu state counselling advice — verify active 2026–27 prospectus dates, fee schedules, and TURCET notifications directly on tamiluniversity.ac.in.',
        sourceUrls: [
          'https://www.tamiluniversity.ac.in/english/admission/',
          'https://www.tamiluniversity.ac.in/english/phd-programmes/',
          'https://www.tamiluniversity.ac.in/english/contact-us/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the five faculties at Tamil University, Thanjavur?',
        answerEn:
          'Tamil University is organized into five faculties: Faculty of Arts, Faculty of Manuscriptology, Faculty of Developing Tamil, Faculty of Language, and Faculty of Science.',
        sourceUrls: ['https://www.tamiluniversity.ac.in/english/education-2/courses/'],
      },
      {
        questionEn: 'How are Ph.D. candidates admitted to Tamil University, Thanjavur?',
        answerEn:
          'Doctoral candidates apply under Tamil University’s Ph.D. Rules and Regulations 2022 and prepare for TURCET using the syllabus and model papers published on the university’s Ph.D. Programmes page.',
        sourceUrls: ['https://www.tamiluniversity.ac.in/english/phd-programmes/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tamil-university-thanjavur'],
    relatedGuideSlugs: [
      'sastra-deemed-university-thanjavur-admission-guide',
      'pmist-thanjavur-admission-guide',
    ],
    sources: [
      { label: 'Tamil University — History (September 1981 Act & UGC Status)', url: 'https://www.tamiluniversity.ac.in/english/arial-roots-2/history/' },
      { label: 'Tamil University — Five Faculties & Departments', url: 'https://www.tamiluniversity.ac.in/english/education-2/courses/' },
      { label: 'Tamil University — Academic Programmes & Syllabi', url: 'https://www.tamiluniversity.ac.in/english/academic-programmes/' },
      { label: 'Tamil University — Admissions (PG, B.Ed./M.Ed. & TURCET)', url: 'https://www.tamiluniversity.ac.in/english/admission/' },
      { label: 'Tamil University — Ph.D. Programmes & TURCET Rules', url: 'https://www.tamiluniversity.ac.in/english/phd-programmes/' },
      { label: 'Tamil University — Contact Us (Admission Section)', url: 'https://www.tamiluniversity.ac.in/english/contact-us/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Tamil University Thanjavur admission guide', 'Tamil University 5 faculties TURCET'],
  },

  // ── 18. PMIST — Thanjavur, Tamil Nadu, India ──────────────────────────────
  {
    slug: 'pmist-thanjavur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'PMIST Thanjavur Admission Guide: Entrance Tests, Fees & Awards',
    descriptionEn:
      'PMIST (Periyar Maniammai Institute of Science & Technology, Thanjavur) admissions: 6 faculties, JEE/GATE/NATA/CUET/CAT/TANCET & first-year INR fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & scale', value: 'Periyar Nagar, Vallam, Thanjavur – 613403 (114.85-acre campus; 6 faculties)' },
      { label: 'Entrance pathways', value: 'B.Tech. JEE Main/PMESE; B.Arch. NATA/JEE P2; UG CUET; MBA CAT/MAT/TANCET' },
      { label: '1st-yr INR fees', value: 'B.Tech. INR 115k–149k; B.Arch. INR 146k; M.Tech. INR 63.5k–80.5k; BCA 47k' },
      { label: 'Scholarship renewal', value: 'All-pass record + minimum 80% attendance each academic year' },
    ],
    sections: [
      {
        headingEn: 'Six academic faculties and published entrance-exam requirements',
        bodyEn:
          '**Periyar Maniammai Institute of Science & Technology (PMIST)** at **Periyar Nagar, Vallam, Thanjavur – 613 403** (**114.85 acres**) operates six academic faculties: **Architecture and Planning**, **Engineering and Technology**, **Computing Sciences and Applications**, **Commerce**, **Management Studies**, and **Science and Humanities**, alongside dual-degree and modular PG credit-banking options.\n\n- **Engineering (B.Tech. 4-year / Lateral 3-year & M.Tech. 2-year):** B.Tech. covers Aerospace, Biotechnology, Civil, CSE (plus AI & ML and Cyber Security), AI & Data Science, ECE, EEE, and Mechanical Engineering, with preference to **PMESE**, **JEE Main**, or other state/national engineering tests; M.Tech. gives preference to **PMESE**, **GATE**, or **TANCET**.\n- **Architecture (B.Arch. 40 seats & M.Arch. 20 seats):** B.Arch. requires 10+2 PCM with **50% aggregate** (or 10+3 Diploma with Math, 50%) plus qualifying **NATA** or **JEE Main Paper II** (**5%** intake earmarked for NRI/PIO/Foreign Nationals under Criteria II). M.Arch. requires a Council of Architecture-approved B.Arch. (50% general; 45% reserved).\n- **Computing, Sciences, Humanities, Commerce & Management:** UG seats (B.Sc., BCA, B.Com., BBA, B.A., B.Ed., 4-year Integrated B.Sc. B.Ed.) use 10+2 merit alongside **PMESE/CUET** or equivalent state/national scores; **MBA (Specialization Electives, 180 intake)** uses qualifying bachelor’s merit (50% general; 45% reserved), while **MBA Dual Specialization** requires qualifying in **PMIST Entrance Examination, TANCET, MAT, CAT**, or equivalent.',
        sourceUrls: [
          'https://www.pmu.edu/about/',
          'https://www.pmu.edu/admission/',
          'https://www.pmu.edu/admission/engineering.aspx',
          'https://www.pmu.edu/admission/architecture.aspx',
          'https://www.pmu.edu/admission/sciences_applications.aspx',
          'https://www.pmu.edu/admission/sciences_humanities.aspx',
          'https://www.pmu.edu/admission/Commerce.aspx',
          'https://www.pmu.edu/admission/management.aspx',
        ],
      },
      {
        headingEn: 'Published first-year INR tuition schedule and scholarship renewal rules',
        bodyEn:
          'PMIST publishes semester-wise and total first-year fees on **programmefees.aspx**:\n\n- **Engineering & Architecture (First-Year Total):** **B.Tech. CSE / AI & ML / Cyber Security / AI & Data Science** **INR 149,000**; **B.Arch.** **INR 146,000**; **B.Tech. ECE** **INR 136,000**; **Biotechnology** **INR 126,000**; **Aerospace / EEE** **INR 120,000**; **Civil / Mechanical** **INR 115,000**; **M.Arch.** **INR 95,000**; **M.Tech. CSE** **INR 80,500**; other M.Tech. tracks **INR 63,500**.\n- **Computing, Sciences, Arts & Education (First-Year Total):** **MCA** **INR 80,000**; **B.Sc. AI** **INR 71,500**; **B.Sc. Animation & Multimedia** **INR 56,500**; **B.Ed. / Integrated B.Sc. B.Ed.** **INR 52,000**; **BCA / B.Sc. CS / Data Science** **INR 47,000**; **M.Sc. CS / Physics / Chemistry / Math** **INR 32,500**; **Science & Humanities B.Sc. / B.A.** **INR 24,000**.\n- **Scholarships policy:** PMIST awards merit, first-graduate, sports, women, single-parent, alumni, and socio-economic scholarships (based on 12th marks plus JEE/PMIST Entrance Test for B.Tech. and PMIST Entrance Test for non-engineering UG). Continuation requires an **all-pass record** and **minimum 80% attendance** in the prior academic year; discontinuing before completion requires refunding received scholarship amounts prior to Transfer Certificate issuance.\n\nThis guide provides general educational guidance, not financial advice — verify active academic-year fees, counselling schedules, and scholarship criteria directly on pmu.edu.',
        sourceUrls: [
          'https://www.pmu.edu/admission/programmefees.aspx',
          'https://www.pmu.edu/admission/Scholarship.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance tests are accepted for B.Arch. and MBA Dual Specialization at PMIST?',
        answerEn:
          'B.Arch. (40 seats) requires qualifying in NATA or JEE Main Paper II alongside 10+2 PCM (50% aggregate), while MBA Dual Specialization mandates qualifying in PMIST Entrance Examination, TANCET, MAT, CAT, or an equivalent exam.',
        sourceUrls: [
          'https://www.pmu.edu/admission/architecture.aspx',
          'https://www.pmu.edu/admission/management.aspx',
        ],
      },
      {
        questionEn: 'What conditions apply to renewing PMIST student scholarships each year?',
        answerEn:
          'PMIST’s scholarship rules require an all-pass academic record and at least 80% attendance in the previous academic year; students who discontinue before finishing their programme must refund the scholarship received before a Transfer Certificate is issued.',
        sourceUrls: ['https://www.pmu.edu/admission/Scholarship.aspx'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'nata', 'cuet-ug', 'cat', 'mat', 'tancet'],
    relatedCollegeSlugs: ['pmist-thanjavur'],
    relatedGuideSlugs: [
      'sastra-deemed-university-thanjavur-admission-guide',
      'tamil-university-thanjavur-admission-guide',
    ],
    sources: [
      { label: 'PMIST Thanjavur — About PMIST & Six Faculties', url: 'https://www.pmu.edu/about/' },
      { label: 'PMIST Thanjavur — Admissions Overview & 114.85-Acre Campus', url: 'https://www.pmu.edu/admission/' },
      { label: 'PMIST Thanjavur — Engineering Admissions (B.Tech., M.Tech., JEE, GATE, TANCET)', url: 'https://www.pmu.edu/admission/engineering.aspx' },
      { label: 'PMIST Thanjavur — Architecture Admissions (B.Arch., M.Arch. & NATA)', url: 'https://www.pmu.edu/admission/architecture.aspx' },
      { label: 'PMIST Thanjavur — Computing Sciences Admissions (BCA, MCA & CUET)', url: 'https://www.pmu.edu/admission/sciences_applications.aspx' },
      { label: 'PMIST Thanjavur — Science & Humanities Admissions (B.Sc., B.A., B.Ed.)', url: 'https://www.pmu.edu/admission/sciences_humanities.aspx' },
      { label: 'PMIST Thanjavur — Commerce Admissions (B.Com. & M.Com.)', url: 'https://www.pmu.edu/admission/Commerce.aspx' },
      { label: 'PMIST Thanjavur — Management Admissions (BBA, MBA 180, CAT, MAT, TANCET)', url: 'https://www.pmu.edu/admission/management.aspx' },
      { label: 'PMIST Thanjavur — Programme Fees Schedule (First-Year INR)', url: 'https://www.pmu.edu/admission/programmefees.aspx' },
      { label: 'PMIST Thanjavur — Scholarships & 80% Attendance Renewal Policy', url: 'https://www.pmu.edu/admission/Scholarship.aspx' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['PMIST Thanjavur admission guide', 'Periyar Maniammai University fees NATA JEE CAT'],
  },
];

/**
 * Merge-first enrichment for existing canonical Gwangju guides (Constitution §11.1a):
 * links `chonnam-national-university-admission-guide` directly to the new Wave 38B
 * `chonnam-national-university` profile, sibling Gwangju guides, and `topik` exam, and
 * cross-links `unist-and-gist-admission-guide` to the new `gist-gwangju` profile/guide.
 */
export function applyWave38BExistingGuideLinks(guide: Guide): Guide {
  if (guide.slug === 'chonnam-national-university-admission-guide') {
    return {
      ...guide,
      descriptionEn:
        'Chonnam National University (Gwangju & Yeosu) international admissions: campuses, Korean-language study, TOPIK & official sources.',
      relatedCollegeSlugs: Array.from(
        new Set(['chonnam-national-university', ...guide.relatedCollegeSlugs]),
      ),
      relatedExamSlugs: Array.from(new Set([...guide.relatedExamSlugs, 'topik'])),
      relatedGuideSlugs: Array.from(
        new Set([
          ...guide.relatedGuideSlugs,
          'gist-gwangju-admission-guide',
          'chosun-university-admission-guide',
        ]),
      ),
      ...(guide.lastVerified < '2026-12-16' ? { contentUpdated: '2026-12-16' } : {}),
    };
  }
  if (guide.slug === 'unist-and-gist-admission-guide') {
    return {
      ...guide,
      relatedCollegeSlugs: Array.from(
        new Set(['gist-gwangju', ...guide.relatedCollegeSlugs]),
      ),
      relatedGuideSlugs: Array.from(
        new Set([...guide.relatedGuideSlugs, 'gist-gwangju-admission-guide']),
      ),
      ...(guide.lastVerified < '2026-12-16' ? { contentUpdated: '2026-12-16' } : {}),
    };
  }
  return guide;
}
