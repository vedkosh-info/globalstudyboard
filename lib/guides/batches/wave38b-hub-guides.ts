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
