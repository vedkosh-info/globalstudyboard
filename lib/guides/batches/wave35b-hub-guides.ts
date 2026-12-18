import type { Guide } from '@/lib/guides';

/**
 * Wave 35B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,042 -> 4,060 guides)
 * paired with the 18 Wave 35B secular regional city-hub unlocker colleges (1,304 -> 1,322 colleges),
 * unlocking 6 brand-new regional city directories crossing 470+ place pages (465 -> 471):
 *   - USA (6): Worcester, Massachusetts (Massachusetts's 3rd city hub) & Tampa, Florida (Florida's 2nd city hub)
 *   - Europe (3): Cologne, Germany (Germany's 7th city hub)
 *   - East & Southeast Asia (3): Busan, South Korea (South Korea's 5th city hub)
 *   - India (6): Coimbatore, Tamil Nadu (Tamil Nadu's 5th city hub) & Vadodara, Gujarat (Gujarat's 4th city hub)
 *
 * Every fact, academic unit, fee, deadline, test policy, accreditation disclosure, and URL was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-16.
 */
export const WAVE35B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Worcester Polytechnic Institute (WPI) — Worcester, Massachusetts, USA ──
  {
    slug: 'worcester-polytechnic-institute-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'WPI Admission Guide: Deadlines, Schools & Graduate Rules',
    descriptionEn:
      'Worcester Polytechnic Institute (WPI) admissions: 18 departments, 4 schools, Common App ED/EA/RD dates, USD 25,000 ED award & USD 70 grad fee.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: 'Worcester, Massachusetts (founded 1865; private project-based STEM university; 13:1 ratio)' },
      { label: 'Academic structure', value: '4 schools (Engineering, Arts & Sciences, Business, Global) & 18 departments; 70+ BA–PhD programs' },
      { label: 'First-year deadlines', value: 'Common App: ED I / EA I Nov 1; ED II / EA II Jan 5; Regular Decision Feb 1; January entry available' },
      { label: 'Graduate application', value: 'USD 70 fee (waived for designated online programs); deadlines & GRE/GMAT/English rules vary by program' },
    ],
    sections: [
      {
        headingEn: 'Project-based STEM curriculum across four schools and 18 departments',
        bodyEn:
          'Founded in **1865** in **Worcester, Massachusetts**, **Worcester Polytechnic Institute (WPI)** delivers a project-based curriculum spanning **four schools**, **18 academic departments**, and more than **70 undergraduate and graduate degree programs** leading to the **BA, BS, MS, ME, MBA, MFA, and PhD**, with a **13:1 student-to-faculty ratio** and seven-week academic terms.\n\n- **Four schools & 18 departments:** WPI is organised across the **School of Engineering**, **School of Arts & Sciences**, **The Business School**, and **The Global School** (alongside global project centers across six continents). Academic departments include Aerospace Engineering, Biology & Biotechnology, Biomedical Engineering, Chemical Engineering, Chemistry & Biochemistry, Civil, Environmental & Architectural Engineering, Computer Science, Electrical & Computer Engineering, Fire Protection Engineering, Humanities & Arts, Integrative & Global Studies, Mathematical Sciences, Mechanical & Materials Engineering, Physical Education, Physics, Robotics Engineering, Social Science & Policy Studies, and The Business School, alongside interdisciplinary programmes in Artificial Intelligence (AI), Bioinformatics & Computational Biology, Cybersecurity, Data Science, Environmental Engineering, and Industrial Engineering.',
        sourceUrls: [
          'https://www.wpi.edu/about',
          'https://www.wpi.edu/academics',
          'https://www.wpi.edu/academics/schools-departments-programs',
        ],
      },
      {
        headingEn: 'Common App first-year rounds, Early Decision award, and graduate requirements',
        bodyEn:
          'All first-year applicants apply to WPI through the **Common Application**, with a minimum enrollment age of **16** by the start of New Student Orientation / Move-In Day and an optional **January entrance** track.\n\n- **First-year deadlines & decision dates:** **Early Decision I** (**November 1**; decision early December; enroll **January 15**), **Early Action I** (**November 1**; decision mid December; enroll **May 1**), **Early Decision II** (**January 5**; decision mid February; enroll **March 15**), **Early Action II** (**January 5**; decision mid February; enroll **May 1**), and **Regular Decision** (**February 1**; decision mid March; enroll **May 1**). Admitted binding **Early Decision** applicants receive a minimum **USD 25,000** annual scholarship (**USD 100,000+** over four years). Financial aid spans merit scholarships, grants, on-campus employment, loans, and payment plans.\n- **Graduate checklist & test policies:** Most graduate programs require post-secondary transcripts, a statement of purpose, a résumé, program-specific letters of recommendation, and a **USD 70** application fee (waived for designated online programs); deadlines vary by program (for example, Aerospace Engineering M.S. runs rolling admissions with **January 15** Fall and **October 15** Spring priority dates for funding). **GRE/GMAT** rules vary by programme (ETS institution code **3969**; some doctoral tracks require GRE or GMAT). International graduate applicants whose native language is not English submit official **TOEFL**, **IELTS**, or **Duolingo** scores (most programs: TOEFL 4.5, IELTS 6.5, or Duolingo 115; Business Masters: IELTS 7, TOEFL iBT 4.5 [90 in the Business School section], or Duolingo 125 [115 in the Business School section]; Business PhD: IELTS 7.5 or TOEFL iBT 4.5 [100 in the Business School section], Duolingo not accepted).\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm active tuition, program-specific GRE/GMAT/English rules, and visa documentation directly on wpi.edu.',
        sourceUrls: [
          'https://www.wpi.edu/admissions/undergraduate/apply',
          'https://www.wpi.edu/admissions/financial-aid',
          'https://www.wpi.edu/admissions/graduate/application-requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are WPI’s undergraduate application deadlines and Early Decision scholarship terms?',
        answerEn:
          'WPI’s Common Application rounds close November 1 (ED I and EA I), January 5 (ED II and EA II), and February 1 (Regular Decision). Students admitted via binding Early Decision receive a minimum USD 25,000 scholarship per year (USD 100,000+ over four years).',
        sourceUrls: ['https://www.wpi.edu/admissions/undergraduate/apply'],
      },
      {
        questionEn: 'How much is WPI’s graduate application fee?',
        answerEn:
          'WPI lists a USD 70 graduate application fee for on-campus programs (waived for designated online programs such as the online Aerospace Engineering M.S.); confirm department-specific fee waivers and deadlines on wpi.edu.',
        sourceUrls: ['https://www.wpi.edu/admissions/graduate/application-requirements'],
      },
    ],
    relatedExamSlugs: ['gre', 'gmat', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['worcester-polytechnic-institute'],
    relatedGuideSlugs: [
      'clark-university-admission-guide',
      'worcester-state-university-admission-guide',
    ],
    sources: [
      { label: 'WPI — About WPI (1865 & Project-Based Learning)', url: 'https://www.wpi.edu/about' },
      { label: 'WPI — Academics (18 Departments, 70+ Programs & BA–PhD)', url: 'https://www.wpi.edu/academics' },
      { label: 'WPI — Schools, Departments & Programs Directory', url: 'https://www.wpi.edu/academics/schools-departments-programs' },
      { label: 'WPI — Undergraduate Application Overview & Deadlines', url: 'https://www.wpi.edu/admissions/undergraduate/apply' },
      { label: 'WPI — Financial Aid Overview', url: 'https://www.wpi.edu/admissions/financial-aid' },
      { label: 'WPI — Graduate Application Requirements & USD 70 Fee', url: 'https://www.wpi.edu/admissions/graduate/application-requirements' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['WPI admission guide', 'Worcester Polytechnic Institute deadlines Common App'],
  },

  // ── 2. Clark University — Worcester, Massachusetts, USA ───────────────────
  {
    slug: 'clark-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Clark University Admission Guide: Deadlines & English',
    descriptionEn:
      'Clark University (Worcester, MA) admissions: USD 0 international fee, Nov 1 EA/ED I & Jan 15 RD dates, test-optional SAT/ACT & TOEFL/IELTS indicators.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: 'Worcester, MA (founded 1887; 2,112 UG & 1,163 grad students; 9:1 ratio; avg UG class 18)' },
      { label: 'Academic structure', value: 'Arts & Sciences, School of Business, Climate/Environment & Society, Becker Design & Professional Studies' },
      { label: 'First-year rounds', value: 'Common App or Coalition with Scoir; ED I & EA Nov 1; ED II & Regular Decision Jan 15; USD 0 intl fee' },
      { label: 'English & testing', value: 'SAT (003279)/ACT (1808) optional; indicators TOEFL 85 (or 4.5 Jan 2026 scale), IELTS 6.5, DET 120, PTE 61' },
    ],
    sections: [
      {
        headingEn: 'Research university with a liberal arts core and five academic divisions',
        bodyEn:
          'Founded in **1887** in **Worcester, Massachusetts** (**950 Main Street**) as the first all-graduate school in the United States, **Clark University** enrols **2,112 undergraduate** and **1,163 graduate** students with a **9:1 student-to-faculty ratio**, an average undergraduate class size of **18**, and **44 undergraduate majors**, plus **Degree in 3** and **4+1 Accelerated Master’s** pathways.\n\n- **Schools & academic units:** **Arts and Sciences** (Biochemistry & Molecular Biology, Biology, Gustaf H. Carlson School of Chemistry, Computer Science, Education, English, History, Language, Literature & Culture, Mathematics, Philosophy, Physics, Political Science, Francis L. Hiatt School of Psychology, Sociology, and Visual & Performing Arts), **School of Business**, **School of Climate, Environment and Society** (including the Graduate School of Geography, Sustainability & Social Justice, and Economics), **Becker School of Design and Technology**, and **School of Professional Studies**.',
        sourceUrls: [
          'https://www.clarku.edu/about/',
          'https://www.clarku.edu/academics/',
          'https://www.clarku.edu/academics/schools-and-departments/',
        ],
      },
      {
        headingEn: 'Undergraduate deadlines, fee-free international application, and English indicators',
        bodyEn:
          'First-year domestic and international applicants apply via the **Common Application** or **Coalition Application with Scoir**, submitting transcripts, two recommendations (counselor plus one teacher, or two academic teachers if no counselor is available), and an optional interview; **SAT (code 003279)** and **ACT (code 1808)** scores are optional for all students.\n\n- **Admission rounds:** **Early Decision I** (**November 1**; late December release), **Early Action** (**November 1**; mid-January release), **Early Decision II** (**January 15**; early March release), and **Regular Decision** (**January 15**; late March release); **Transfer** admissions run rolling **February 1–June 1** (Fall) and **September 1–November 1** (Spring).\n- **International checklist & holistic English review:** Clark defines international students as non-U.S. citizens and non-U.S. permanent residents, charges **no application fee**, and requires the last three years of transcripts, Certification of Finances (plus the International Student Aid Application if seeking aid), and official English scores for non-native speakers. General proficiency indicators are **TOEFL iBT 85** (no sub-score below 20) or **4.5 overall** (no sub-score below 4) on the January 2026 scale, **IELTS 6.5** (sub-scores 6+), **Duolingo 120** (sub-scores 100+), or **PTE 61** (sub-scores 55+), with a 1–4 semester **English for Academic Success (EAS)** bridge where recommended. Graduate programmes (master’s and Ph.D.) manage separate school-level deadlines and merit scholarships via **gradadmissions@clarku.edu**.\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm active tuition, program requirements, and visa steps directly on clarku.edu.',
        sourceUrls: [
          'https://www.clarku.edu/undergraduate-admissions/apply/',
          'https://www.clarku.edu/undergraduate-admissions/apply/international-students/',
          'https://www.clarku.edu/graduate-admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Clark University charge an application fee for international undergraduates?',
        answerEn:
          'No. Clark University’s international undergraduate checklist states there is no application fee on either the Common Application or Coalition Application with Scoir, and international applicants follow the same November 1 and January 15 deadlines.',
        sourceUrls: ['https://www.clarku.edu/undergraduate-admissions/apply/international-students/'],
      },
      {
        questionEn: 'What English proficiency scores does Clark University list as general indicators?',
        answerEn:
          'Clark evaluates English proficiency holistically and cites general indicators of TOEFL iBT 85 (no sub-score below 20) or 4.5 (no sub-score below 4) on the January 2026 scale, IELTS 6.5 (sub-scores 6+), Duolingo 120 (sub-scores 100+), or PTE 61 (sub-scores 55+).',
        sourceUrls: ['https://www.clarku.edu/undergraduate-admissions/apply/international-students/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['clark-university'],
    relatedGuideSlugs: [
      'worcester-polytechnic-institute-admission-guide',
      'worcester-state-university-admission-guide',
    ],
    sources: [
      { label: 'Clark University — About Clark (1887, Enrollment & 9:1 Ratio)', url: 'https://www.clarku.edu/about/' },
      { label: 'Clark University — Academics (4+1 Accelerated Master’s & Core)', url: 'https://www.clarku.edu/academics/' },
      { label: 'Clark University — Schools and Departments Directory', url: 'https://www.clarku.edu/academics/schools-and-departments/' },
      { label: 'Clark University — Undergraduate Apply Checklist & Deadlines', url: 'https://www.clarku.edu/undergraduate-admissions/apply/' },
      { label: 'Clark University — International Undergraduate Admissions & English Tests', url: 'https://www.clarku.edu/undergraduate-admissions/apply/international-students/' },
      { label: 'Clark University — Graduate Admissions Overview', url: 'https://www.clarku.edu/graduate-admissions/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Clark University admission guide', 'Clark Worcester MA deadlines TOEFL IELTS'],
  },

  // ── 3. Worcester State University — Worcester, Massachusetts, USA ─────────
  {
    slug: 'worcester-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Worcester State University Admission Guide: UG & Grad',
    descriptionEn:
      'Worcester State University (MA) admissions: 1874 public university, MDHE & test-optional UG entry, USD 50 grad fee, F-1 April 1 / Jan 15 deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: '486 Chandler St, Worcester, MA (founded 1874; state university status 2010; 5,611 students)' },
      { label: 'Academic structure', value: '95+ UG majors/minors (B.A., B.S., B.S.N.) & 30+ graduate programs (M.S., M.A., M.Ed., Ed.S.)' },
      { label: 'UG & grad routes', value: 'MDHE 17-unit UG standard; SAT (3524)/ACT (1914) optional; USD 50 online graduate application fee' },
      { label: 'International UG', value: 'Fall deadline April 1 (Nursing/Occupational Studies Jan 15 firm, Fall only); est. 2024–25 COA USD 34,900' },
    ],
    sections: [
      {
        headingEn: 'Massachusetts public university established in 1874 and academic schools',
        bodyEn:
          'Founded in **1874** as the **Worcester Normal School** (becoming Worcester State Teachers College in 1932, Worcester State College in 1963, and **Worcester State University** in **2010**), the university sits at **486 Chandler Street, Worcester, Massachusetts**, enrolling **5,611 students** with a **15:1 student-to-faculty ratio**.\n\n- **Academic schools & programmes:** **School of Science, Technology & Health**, **School of Humanities & Social Sciences**, **Education, Liberal & Interdisciplinary Studies**, the **Graduate School** (plus 4-Plus accelerated degrees and Continuing Education), and applied centers such as the **Center for Community Media** and **Speech-Language-Hearing Center**, spanning **95+ undergraduate majors and minors** (including the **MajorPlus** two-program-in-four-years pathway) and **30+ graduate programmes**.',
        sourceUrls: [
          'https://www.worcester.edu/about/history/',
          'https://www.worcester.edu/admissions-aid/at-a-glance/',
          'https://www.worcester.edu/academics/',
        ],
      },
      {
        headingEn: 'First-year MDHE standards, international F-1 deadlines, and graduate requirements',
        bodyEn:
          'Worcester State evaluates first-year undergraduate applicants under **Massachusetts Department of Higher Education (MDHE)** standards requiring at least **17 college-preparatory high school units** and official high school transcripts.\n\n- **Undergraduate testing & Nursing/BSOS rule:** **SAT (CEEB #3524)** and **ACT (code 1914)** scores are **optional** (personal essay and recommendations are recommended, not required); **TOEFL** or **IELTS** score reports are required when prior education was not in English. **Nursing (BSN)** and **Occupational Studies (BSOS)** do not accept Spring (January) applications.\n- **International undergraduate rules:** Defined as sponsored full-time **F-1 or J-1** students (minimum 12 credits/semester, at most one online class/semester, up to 20 hours/week on-campus work during term), international undergraduate applicants must submit all documents by **April 1** for Fall entry and **January 15 (firm)** for Fall-only Nursing and Occupational Studies; Spring entry is limited to eligible U.S.-based ESL/transfer/change-of-status or visa-deferred applicants. Published 2024–25 estimated full-time undergraduate annual cost of attendance is **USD 34,900** (subject to change).\n- **Graduate admissions:** Applicants submit the online graduate application with a **USD 50** application fee, official baccalaureate transcripts (**official course-by-course transcript evaluation** required for all international transcripts), and **two letters of recommendation** (**three** for M.S. in Management and M.Ed. in School Leadership and Administration).\n\nThis guide provides general educational guidance, not U.S. financial aid or F-1 immigration advice — confirm current tuition schedules, deadlines, and visa steps directly on worcester.edu.',
        sourceUrls: [
          'https://www.worcester.edu/admissions-aid/undergraduate-admissions/first-year-students/',
          'https://www.worcester.edu/admissions-aid/international-applicants/',
          'https://www.worcester.edu/graduate/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Worcester State University’s international undergraduate deadlines?',
        answerEn:
          'International undergraduate applicants must submit all required documents by April 1 for Fall (September) entry, or by January 15 (firm) for Fall-only Nursing and Occupational Studies; Spring international entry is restricted to eligible U.S.-based or visa-deferred students.',
        sourceUrls: ['https://www.worcester.edu/admissions-aid/international-applicants/'],
      },
      {
        questionEn: 'What credentials are required for Worcester State University graduate admission?',
        answerEn:
          'Graduate applicants submit the online application, a USD 50 application fee, official baccalaureate and post-secondary transcripts (with an official course-by-course evaluation for international transcripts), and two letters of recommendation (three for M.S. in Management and M.Ed. in School Leadership and Administration).',
        sourceUrls: ['https://www.worcester.edu/graduate/admissions/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['worcester-state-university'],
    relatedGuideSlugs: [
      'worcester-polytechnic-institute-admission-guide',
      'clark-university-admission-guide',
    ],
    sources: [
      { label: 'Worcester State University — History (1874 & 2010 University Status)', url: 'https://www.worcester.edu/about/history/' },
      { label: 'Worcester State University — At a Glance (5,611 Students & 15:1 Ratio)', url: 'https://www.worcester.edu/admissions-aid/at-a-glance/' },
      { label: 'Worcester State University — Academics & Schools', url: 'https://www.worcester.edu/academics/' },
      { label: 'Worcester State University — First-Year Admissions (MDHE & Test-Optional)', url: 'https://www.worcester.edu/admissions-aid/undergraduate-admissions/first-year-students/' },
      { label: 'Worcester State University — International Applicants (F-1 Rules & Deadlines)', url: 'https://www.worcester.edu/admissions-aid/international-applicants/' },
      { label: 'Worcester State University — Graduate Admissions (USD 50 Fee & Credentials)', url: 'https://www.worcester.edu/graduate/admissions/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Worcester State University admission guide', 'Worcester State MA international F-1 graduate'],
  },

  // ── 4. University of South Florida — Tampa, Florida, USA ──────────────────
  {
    slug: 'university-of-south-florida-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of South Florida (USF) Admission Guide (2027)',
    descriptionEn:
      'University of South Florida (Tampa) admissions: AAU public university, SAT/ACT/CLT & STARS rules, Fall/Summer 2027 deadlines, USD 30 fee & graduate steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Founded 1956; Tampa main campus (+ St. Petersburg); AAU member; nearly 50,000 students' },
      { label: 'Accreditation & scale', value: 'SACSCOC / CC&U accredited; 14 colleges, 200+ programs, USF Health & students from 138 countries' },
      { label: 'Freshman tests & fee', value: 'USF app or Common App; USD 30 fee; STARS (or intl transcripts) & official SAT, ACT, or CLT scores' },
      { label: 'Fall/Summer 2027', value: 'Early Action Nov 2, 2026; Regular Dec 16, 2026; Scholarship Jan 15, 2027; Rolling Mar 1, 2027' },
    ],
    sections: [
      {
        headingEn: 'AAU public research university across 14 colleges and USF Health in Tampa Bay',
        bodyEn:
          'Founded in **1956**, the **University of South Florida (USF)** is an **Association of American Universities (AAU)** member public research university serving nearly **50,000 students** across its main campus in **Tampa** and its **St. Petersburg** branch campus, with international students representing **138 countries**.\n\n- **Academic & health infrastructure:** Accredited to award associate, baccalaureate, master’s, specialist, and doctoral degrees, USF offers more than **200 programs** across **14 colleges** (including **240+ undergraduate programs** cited on its international hub). **USF Health** — Tampa Bay’s academic medical center in partnership with Tampa General Hospital — unites the **Morsani College of Medicine**, **College of Nursing**, **College of Public Health**, **Taneja College of Pharmacy**, **School of Physical Therapy & Rehabilitation Sciences**, and **Biomedical Sciences Graduate & Postdoctoral Programs**.',
        sourceUrls: [
          'https://www.usf.edu/about-usf/index.aspx',
          'https://www.usf.edu/about-usf/facts-statistics.aspx',
          'https://www.usf.edu/admissions/international/index.aspx',
        ],
      },
      {
        headingEn: 'Fall/Summer 2027 freshman deadlines, SAT/ACT/CLT & STARS steps, and graduate application',
        bodyEn:
          'First-year applicants submit either the **USF online application** or the **Common App** (no preference between the two) with a nonrefundable **USD 30** application fee (or eligible SAT/ACT/CLT fee waiver), complete the **Self-Reported Transcript and Academic Record System (STARS)** (applicants with non-U.S. high school coursework instead submit official institutional transcripts), and send official **SAT, ACT, or CLT** scores directly from the testing agency.\n\n- **Fall/Summer 2027 freshman timetable:** **Early Action** closes **November 2, 2026** (materials **November 16**, decisions **December 9**); **Regular Decision** closes **December 16, 2026** (materials **January 15, 2027**, decisions **February 10**); **Scholarship Consideration** closes **January 15, 2027** for automatic merit-scholarship review; **Rolling** closes **March 1, 2027** (materials **March 15**).\n- **Admitted 2026 profile & graduate entry:** USF recalculates core high school GPA (adding 1.0 quality point for AP/IB/AICE/Dual Enrollment and 0.5 for Honors) and reports Fall 2026 admitted middle ranges of **4.13–4.58 GPA**, **1290–1420 SAT**, **28–32 ACT**, and **92–100 CLT** (Summer 2026: **3.71–4.29 GPA**, **1140–1230 SAT**, **23–26 ACT**, **72–84 CLT**). **Graduate applicants** submit the USF Online Graduate Application with a **USD 30** fee (card/E-Check, or Flywire for international banks) and official prior transcripts.\n\nThis guide provides general educational guidance, not U.S. financial or F-1 immigration advice — confirm Florida residency rules, tuition rates, and international visa requirements directly on usf.edu.',
        sourceUrls: [
          'https://www.usf.edu/admissions/freshmen/admission-information/how-to-apply.aspx',
          'https://www.usf.edu/admissions/freshmen/admission-information/dates-deadlines.aspx',
          'https://www.usf.edu/admissions/freshmen/admission-information/academic-requirements.aspx',
          'https://www.usf.edu/admissions/graduate/admission-information/how-to-apply.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of South Florida require standardized test scores for freshman admission?',
        answerEn:
          'Yes. Step 4 of USF’s freshman application instructions requires submitting official SAT, ACT, or CLT test scores directly from the testing service to be considered for admission.',
        sourceUrls: ['https://www.usf.edu/admissions/freshmen/admission-information/how-to-apply.aspx'],
      },
      {
        questionEn: 'What is the USF Fall/Summer 2027 Scholarship Consideration Deadline?',
        answerEn:
          'USF publishes January 15, 2027 as the Scholarship Consideration Deadline for Fall/Summer 2027 freshmen to be automatically considered for merit-based admissions scholarships.',
        sourceUrls: ['https://www.usf.edu/admissions/freshmen/admission-information/dates-deadlines.aspx'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'clt'],
    relatedCollegeSlugs: ['university-of-south-florida'],
    relatedGuideSlugs: [
      'university-of-tampa-admission-guide',
      'hillsborough-college-admission-guide',
    ],
    sources: [
      { label: 'USF — About USF (1956, AAU, 14 Colleges & USF Health)', url: 'https://www.usf.edu/about-usf/index.aspx' },
      { label: 'USF — Facts and Statistics (CC&U Accreditation & Scale)', url: 'https://www.usf.edu/about-usf/facts-statistics.aspx' },
      { label: 'USF — International Students Overview (138 Countries)', url: 'https://www.usf.edu/admissions/international/index.aspx' },
      { label: 'USF — Freshman How to Apply (Common App, USD 30, STARS & SAT/ACT/CLT)', url: 'https://www.usf.edu/admissions/freshmen/admission-information/how-to-apply.aspx' },
      { label: 'USF — Freshman Dates & Deadlines (Fall/Summer 2027)', url: 'https://www.usf.edu/admissions/freshmen/admission-information/dates-deadlines.aspx' },
      { label: 'USF — Freshman Academic Requirements & 2026 Admitted Profile', url: 'https://www.usf.edu/admissions/freshmen/admission-information/academic-requirements.aspx' },
      { label: 'USF — Graduate How to Apply (USD 30 Fee & Flywire)', url: 'https://www.usf.edu/admissions/graduate/admission-information/how-to-apply.aspx' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of South Florida admission guide', 'USF Tampa 2027 deadlines SAT ACT CLT'],
  },

  // ── 5. The University of Tampa — Tampa, Florida, USA ──────────────────────
  {
    slug: 'university-of-tampa-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Tampa Admission Guide: Deadlines & 2026–27 Fees',
    descriptionEn:
      'University of Tampa admissions: Four-College Model, test-optional Common App, Nov 1 ED / Nov 15 EA / Jan 15 RD dates & 2026–27 USD 34,716 tuition.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Founded 1931; 401 W. Kennedy Blvd., Tampa, Florida (independent private university; ~11,429 students)' },
      { label: 'Academic structure', value: 'Four-College Model: Arts & Letters, Natural & Health Sciences, Social Sciences/Math/Ed & Sykes Business' },
      { label: 'Fall dates & fee', value: 'ED Nov 1 (Jan 15 deposit), EA Nov 15 & RD Jan 15 (May 1 deposit); USD 40 fee; SAT/ACT optional' },
      { label: '2026–27 UG costs', value: 'USD 34,716 tuition (12–18 cr) + USD 2,544 mandatory fees + USD 15,572 housing/food (USD 52,832 direct)' },
    ],
    sections: [
      {
        headingEn: 'UTampa’s Four-College Model and 200+ programmes on Tampa’s riverfront',
        bodyEn:
          'Operating since **1931** on a riverfront campus in Tampa (**401 W. Kennedy Blvd., Tampa, FL 33606**), **The University of Tampa (UTampa)** is a medium-sized independent private university enrolling approximately **11,429 students** (including a **10% international** student body) across more than **200 academic programs**.\n\n- **Four-College Model:** UTampa organizes its undergraduate and graduate schools into the **College of Arts and Letters**, **College of Natural and Health Sciences**, **College of Social Sciences, Mathematics and Education**, and **Sykes College of Business**, complemented by **Spartan Studies** general education and the **Office of Graduate and Continuing Studies** (which conducts holistic admission by individual college/department requirements).',
        sourceUrls: [
          'https://www.ut.edu/about-utampa',
          'https://www.ut.edu/academics/academic-colleges-and-structure',
          'https://www.ut.edu/admissions/undergraduate-international-admissions',
          'https://www.ut.edu/graduate-degrees',
        ],
      },
      {
        headingEn: 'First-year application rounds, supplemental majors, and 2026–27 cost of attendance',
        bodyEn:
          'First-year candidates apply starting mid-August via the **Common Application**, **Coalition Application**, or **UTampa’s online application** with a **USD 40** nonrefundable fee, official high school transcript or **GED** results, and essay; **SAT and ACT scores are optional**.\n\n- **Application rounds & special majors:** Fall deadlines are **November 1** (Early Decision; **January 15** enrollment deposit), **November 15** (Early Action), and **January 15** (Regular Decision — decisions by end of March; **May 1** enrollment deposit for Early Action and Regular Decision; rolling evaluation after January 15 and for spring entry). Separate departmental steps apply to **Education** (after 30 credits), **Nursing** (after pre-nursing prerequisites), and **Music, Musical Theatre, Theatre, and Dance** (audition required).\n- **2026–27 full-time UG estimated costs:** Full-time tuition (**12–18 credit hours**) is **USD 34,716** plus **USD 2,544** mandatory fees and **USD 15,572** on-campus housing and food (**USD 52,832** total direct on-campus cost; **USD 37,260** direct off-campus/with relative). UTampa notes that about **92%** of students receive aid (generally U.S. citizens/permanent residents), while **international students must furnish proof of available funds**.\n\nThis guide provides general educational guidance, not U.S. financial or F-1 immigration advice — confirm active tuition schedules, graduate catalog criteria, and international financial documentation directly on ut.edu.',
        sourceUrls: [
          'https://www.ut.edu/admissions/first-year-admissions',
          'https://www.ut.edu/admissions/tuition-and-costs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is The University of Tampa test-optional for SAT and ACT scores?',
        answerEn:
          'Yes. UTampa states that it is test-optional for first-year admission and lists official SAT and/or ACT score reports as optional documents alongside completed application, USD 40 fee, official transcript or GED results, and essay.',
        sourceUrls: ['https://www.ut.edu/admissions/first-year-admissions'],
      },
      {
        questionEn: 'What are UTampa’s estimated 2026–27 direct costs for on-campus undergraduates?',
        answerEn:
          'UTampa’s 2026–2027 Cost of Attendance estimates USD 34,716 tuition (12–18 credits), USD 2,544 mandatory fees, and USD 15,572 on-campus housing and food, totaling USD 52,832 in direct costs.',
        sourceUrls: ['https://www.ut.edu/admissions/tuition-and-costs'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ged'],
    relatedCollegeSlugs: ['university-of-tampa'],
    relatedGuideSlugs: [
      'university-of-south-florida-admission-guide',
      'hillsborough-college-admission-guide',
    ],
    sources: [
      { label: 'The University of Tampa — About UTampa (11,429 Students)', url: 'https://www.ut.edu/about-utampa' },
      { label: 'The University of Tampa — Academic Colleges and Structure (1931 & Four-College Model)', url: 'https://www.ut.edu/academics/academic-colleges-and-structure' },
      { label: 'The University of Tampa — Undergraduate International Admissions', url: 'https://www.ut.edu/admissions/undergraduate-international-admissions' },
      { label: 'The University of Tampa — Graduate School Overview', url: 'https://www.ut.edu/graduate-degrees' },
      { label: 'The University of Tampa — First-Year Admissions (Deadlines, USD 40 Fee & Test-Optional)', url: 'https://www.ut.edu/admissions/first-year-admissions' },
      { label: 'The University of Tampa — Tuition and Costs (2026–2027 Undergraduate COA)', url: 'https://www.ut.edu/admissions/tuition-and-costs' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Tampa admission guide', 'UTampa 2026 2027 tuition deadlines Four-College'],
  },

  // ── 6. Hillsborough College — Tampa, Florida, USA ─────────────────────────
  {
    slug: 'hillsborough-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Hillsborough College (Tampa) Admission Guide: Degrees & F-1',
    descriptionEn:
      'Hillsborough College (Tampa Bay) admissions: open-access Florida State College pathways, 200+ degrees (BSN, AA, AS) & separate F-1 international route.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & system', value: 'Founded 1968; 5 campuses across Hillsborough County / Tampa Bay (Florida State College System)' },
      { label: 'Scale & offerings', value: '47,000+ students/year; 200+ pathways including B.S. in Nursing, AA transfer, AS & PSAV certificates' },
      { label: 'Admission tracks', value: 'Open-access General Application, Dual Enrollment, Public Safety Academies & separate F-1 International' },
      { label: 'Onboarding portal', value: 'MyHC Portal for Hawkmail and Workday course registration; statewide university transfer articulation' },
    ],
    sections: [
      {
        headingEn: 'Five Tampa Bay campuses and 200+ transfer, career, and BSN pathways',
        bodyEn:
          'Founded in **1968**, **Hillsborough College (HC)** is the fifth-largest community college in **Florida’s State College System**, serving more than **47,000 students annually** across five campuses (**Brandon**, **Dale Mabry**, **Plant City**, **SouthShore**, and **Ybor City**), three satellite locations, and **HC Online**.\n\n- **Degrees & academic clusters:** HC delivers more than **200 academic pathways** — including a **Bachelor of Science in Nursing**, university-transfer **Associate in Arts (AA)** degrees preparing students to enter four-year universities as juniors, career-oriented **Associate in Science (AS)** degrees, college credit certificates, and postsecondary adult vocational (PSAV) certificates across **Accounting and Business**, **Architecture and Building Trades**, **Education**, **Engineering**, **Health and Medical**, **Information Technology**, **Law**, **Math and Science**, **Humanities**, **Social and Behavioral Sciences**, and **Visual Arts and Design**.',
        sourceUrls: [
          'https://www.hcfl.edu/about-us/index.php',
          'https://www.hcfl.edu/academics/types-degrees-hcc.php',
        ],
      },
      {
        headingEn: 'Open-access application tracks, MyHC onboarding, and separate F-1 international route',
        bodyEn:
          'Hillsborough College operates an **open-access** mission with distinct application forms tailored to student status.\n\n- **Domestic & specialized applications:** Degree-seeking (associate/certificate), non-degree, and transient students file the **General Application**; local Florida high school students use the **Dual Enrollment** application; law-enforcement and firefighting candidates apply via the **Public Safety Academy** (Law Academy / Fire Academy); and continuing-education courses through the Institute for Corporate and Continuing Education require no formal admission application. Accepted students activate their **MyHC Portal** login to access Hawkmail and register in **Workday**.\n- **Important F-1 international rule:** HC explicitly instructs students who hold or require an **F-1 visa** to **stop before using the General Application** and apply instead through the **Center for International Education**’s dedicated International Students application.\n\nThis guide provides general educational guidance, not U.S. financial or F-1 immigration advice — confirm Florida residency rules, Health Science selective admission criteria, tuition schedules, and F-1 deadlines directly on hcfl.edu.',
        sourceUrls: [
          'https://www.hcfl.edu/about-us/mission-vision-and-values.php',
          'https://www.hcfl.edu/admissions/apply-hcc.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should prospective F-1 international students submit Hillsborough College’s General Application?',
        answerEn:
          'No. Hillsborough College explicitly states that applicants who hold or need an F-1 visa should not submit the General Application and must instead apply through the Center for International Education’s dedicated International Students process.',
        sourceUrls: ['https://www.hcfl.edu/admissions/apply-hcc.php'],
      },
      {
        questionEn: 'Does Hillsborough College offer a bachelor’s degree in addition to associate degrees?',
        answerEn:
          'Yes. Alongside Associate in Arts (AA), Associate in Science (AS), and technical certificate pathways across more than 200 options, Hillsborough College’s About page confirms it offers a Bachelor of Science in Nursing.',
        sourceUrls: ['https://www.hcfl.edu/about-us/index.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hillsborough-college'],
    relatedGuideSlugs: [
      'university-of-south-florida-admission-guide',
      'university-of-tampa-admission-guide',
    ],
    sources: [
      { label: 'Hillsborough College — About Us (1968, 47,000+ Students, 5 Campuses & BSN)', url: 'https://www.hcfl.edu/about-us/index.php' },
      { label: 'Hillsborough College — Mission, Vision and Values (Open Access)', url: 'https://www.hcfl.edu/about-us/mission-vision-and-values.php' },
      { label: 'Hillsborough College — Types of Degrees & Academic Subject Clusters', url: 'https://www.hcfl.edu/academics/types-degrees-hcc.php' },
      { label: 'Hillsborough College — Apply to Hillsborough College (General, Dual, F-1 & Workday)', url: 'https://www.hcfl.edu/admissions/apply-hcc.php' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Hillsborough College Tampa admission guide', 'HCFL open access AA AS F-1'],
  },

  // ── 7. University of Cologne — Cologne, Germany (Europe) ──────────────────
  {
    slug: 'university-of-cologne-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Cologne Admission Guide: Faculties & Apply',
    descriptionEn:
      'University of Cologne (Universität zu Köln) admissions: 44,000 students, 6 faculties, 5 Clusters of Excellence, Abitur & international application routes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & scale', value: 'Cologne, Germany (re-founded 1919; comprehensive public research university; ~44,000 students)' },
      { label: 'Academic structure', value: '6 faculties (Economics/Social Sciences, Humanities, Law, Natural Sciences, Medicine & Education)' },
      { label: 'Research & quality', value: '5 Clusters of Excellence, 46 graduate schools, 19 CRCs/Transregios & AQAS System Accreditation' },
      { label: 'Application channels', value: 'Student Application & Registration Office (Abitur) & International Office (BA/StEx, MA, PhD)' },
    ],
    sections: [
      {
        headingEn: 'Six faculties and research scale at the University of Cologne',
        bodyEn:
          'Re-founded as a comprehensive public research university in **1919** in Cologne and the Rhineland, the **University of Cologne (Universität zu Köln)** brings together approximately **610 professors**, **44,000 students**, and **3,500 administrative staff** across **six faculties**, **five Clusters of Excellence**, **46 graduate schools**, and **19 Collaborative Research Centres / Transregios**.\n\n- **Degree breadth & accreditation:** Holding **AQAS System Accreditation** (alongside CEMS and EQUIS labels in management and German U15 research membership), the university’s six faculties deliver **Bachelor’s**, **State Examination (Staatsexamen)**, **Master’s**, and **teacher-training** degrees across economics, social sciences, humanities, law, natural sciences, and medicine — including interdisciplinary and **English-taught** collaborative degree programmes.',
        sourceUrls: [
          'https://uni-koeln.de/en/university/at-a-glance',
          'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html',
          'https://studieninteressierte.uni-koeln.de/application_admission__enrolment/index_eng.html',
        ],
      },
      {
        headingEn: 'Abitur vs international application channels and KLIPS 2.0 campus portal',
        bodyEn:
          'Application procedures at the University of Cologne depend on whether the candidate holds a German or foreign entrance qualification.\n\n- **German qualification holders:** Applicants with a German higher education entrance qualification (typically the **Abitur**) apply and enrol through the **Student Application and Registration Office**.\n- **International degree-seeking applicants:** Prospective international students follow the dedicated **International Applications** tracks organised separately for **Bachelor / State Examination**, **Master**, **Doctoral / PhD**, advanced semester, and degree-change applicants, supported by Cologne’s International Office covering student health insurance, **Studienstart International**, German-as-a-foreign-language courses, accommodation, and residence procedures (with course management handled via **KLIPS 2.0**).\n\nThis guide provides general educational guidance, not German legal or immigration advice — confirm active semester deadlines, German/English proficiency levels, semester contributions, and visa rules directly on uni-koeln.de.',
        sourceUrls: [
          'https://studieninteressierte.uni-koeln.de/application_admission__enrolment/index_eng.html',
          'https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/international-applications',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Cologne offer English-taught degree programmes?',
        answerEn:
          'Yes. The University of Cologne’s Degree Programmes A to Z states that its six faculties offer interdisciplinary and international collaborative degree programmes, including programmes taught in English.',
        sourceUrls: ['https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html'],
      },
      {
        questionEn: 'Which office handles applications from students without a German Abitur?',
        answerEn:
          'While German Abitur holders apply through the Student Application and Registration Office, international applicants apply via the University of Cologne’s dedicated International Applications pathways for Bachelor/State Examination, Master, and Doctoral/PhD programmes.',
        sourceUrls: [
          'https://studieninteressierte.uni-koeln.de/application_admission__enrolment/index_eng.html',
          'https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/international-applications',
        ],
      },
    ],
    relatedExamSlugs: ['german-abitur'],
    relatedCollegeSlugs: ['university-of-cologne'],
    relatedGuideSlugs: [
      'th-koln-admission-guide',
      'german-sport-university-cologne-admission-guide',
    ],
    sources: [
      { label: 'University of Cologne — At a Glance (1919, 6 Faculties, 44,000 Students & 5 Clusters)', url: 'https://uni-koeln.de/en/university/at-a-glance' },
      { label: 'University of Cologne — Degree Programmes A to Z (6 Faculty Domains & English Tracks)', url: 'https://studieninteressierte.uni-koeln.de/range_of_courses/index_eng.html' },
      { label: 'University of Cologne — Application, Admission & Enrolment (Abitur & AQAS)', url: 'https://studieninteressierte.uni-koeln.de/application_admission__enrolment/index_eng.html' },
      { label: 'University of Cologne — International Applications Portal', url: 'https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/international-applications' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['University of Cologne admission guide', 'Universität zu Köln international Abitur'],
  },

  // ── 8. TH Köln — University of Applied Sciences — Cologne, Germany ────────
  {
    slug: 'th-koln-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'TH Köln Admission Guide: 90+ Degrees & International Apply',
    descriptionEn:
      'TH Köln (Cologne) admissions: 90+ Bachelor’s & Master’s degrees across 11 faculties, Abitur/Fachhochschulreife & foreign certificate paths, Summer 2027.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & type', value: 'Public University of Applied Sciences: Cologne (Deutz, Südstadt, Mülheim), Leverkusen & Gummersbach' },
      { label: 'Academic breadth', value: '90+ Bachelor’s & Master’s degrees across 11 faculties + Graduate Center (founded 2016)' },
      { label: 'Entry credentials', value: 'Abitur, Fachhochschulreife, or recognized equivalent foreign qualification' },
      { label: 'Language & intake', value: 'Mostly German-taught (+ English tracks); Summer Semester 2027 applications open' },
    ],
    sections: [
      {
        headingEn: 'Eleven applied-sciences faculties across Cologne, Leverkusen, and Gummersbach',
        bodyEn:
          '**TH Köln — University of Applied Sciences** operates campuses across **Cologne** (Deutz, Südstadt, and Mülheim), **Leverkusen**, and **Gummersbach**, offering **more than 90 Bachelor’s and Master’s degree programs** in German and English across full-time, part-time, professional, and training-integrated formats, plus doctoral qualification support through its **Graduate Center** (founded in 2016).\n\n- **Eleven faculties:** Applied Natural Sciences; Applied Social Sciences; Architecture; Automotive Systems and Production; Business, Economics and Law; Computer Science and Engineering Science; Cultural Sciences; Information Science and Communication Studies; Information, Media and Electrical Engineering; Process Engineering, Energy and Mechanical Systems; and Spatial Development and Infrastructure Systems.',
        sourceUrls: [
          'https://www.th-koeln.de/en/about_134114.php',
          'https://www.th-koeln.de/en/academics/academics_5792.php',
          'https://www.th-koeln.de/en/academics/programs_5797.php',
        ],
      },
      {
        headingEn: 'Application pathways, German language expectations, and financing support',
        bodyEn:
          'TH Köln announces that **Summer Semester 2027** applications are open for prospective first-year students, with exact application channels determined by citizenship, target degree, and prior academic certificates.\n\n- **Domestic & international qualification rules:** Standard entry requires the **Abitur**, **Fachhochschulreife**, or an equivalent recognized qualification. Applicants with **foreign educational certificates** seeking a full Bachelor’s or Master’s degree verify eligibility through TH Köln’s **Team International Degree-Seeking Students** (separate advisory routes also assist refugee applicants). Because most programs are taught in German, an excellent command of German is required unless entering a designated English-taught track.\n- **Financing & student services:** Enrolled students receive a discounted **Deutschlandticket** for local public transport across Germany, with financing and housing guidance covering **BAföG**, the **Deutschlandstipendium**, KSTW (Cologne Student Services) dormitories, and AStA advising.\n\nThis guide provides general educational guidance, not German legal, financial, or visa advice — confirm exact programme deadlines, uni-assist/portal routes, and residence-permit steps directly on th-koeln.de.',
        sourceUrls: [
          'https://www.th-koeln.de/en/academics/application--admission_139431.php',
          'https://www.th-koeln.de/en/academics/international-prospective-students_138074.php',
          'https://www.th-koeln.de/en/academics/financing-and-housing_138072.php',
          'https://www.th-koeln.de/en/academics/academics_5792.php',
          'https://www.th-koeln.de/en/academics/programs_5797.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What entrance qualifications does TH Köln accept for Bachelor’s admission?',
        answerEn:
          'TH Köln states that applicants require the Abitur, Fachhochschulreife, or an educational background recognized as equivalent; international applicants holding foreign certificates are advised by the Team International Degree-Seeking Students.',
        sourceUrls: [
          'https://www.th-koeln.de/en/academics/application--admission_139431.php',
          'https://www.th-koeln.de/en/academics/international-prospective-students_138074.php',
        ],
      },
      {
        questionEn: 'Where are TH Köln’s campuses located?',
        answerEn:
          'TH Köln operates campuses in Cologne (Deutz, Südstadt, and Mülheim), Leverkusen, and Gummersbach.',
        sourceUrls: [
          'https://www.th-koeln.de/en/about_134114.php',
          'https://www.th-koeln.de/en/academics/programs_5797.php',
        ],
      },
    ],
    relatedExamSlugs: ['german-abitur'],
    relatedCollegeSlugs: ['th-koln'],
    relatedGuideSlugs: [
      'university-of-cologne-admission-guide',
      'german-sport-university-cologne-admission-guide',
    ],
    sources: [
      { label: 'TH Köln — About TH Köln (Cologne, Leverkusen & Gummersbach Campuses)', url: 'https://www.th-koeln.de/en/about_134114.php' },
      { label: 'TH Köln — Academics (Summer 2027, Deutschlandticket & Graduate Center)', url: 'https://www.th-koeln.de/en/academics/academics_5792.php' },
      { label: 'TH Köln — All Degree Programs at a Glance (90+ Degrees & 11 Faculties)', url: 'https://www.th-koeln.de/en/academics/programs_5797.php' },
      { label: 'TH Köln — Application & Admission (Abitur, Fachhochschulreife & Language)', url: 'https://www.th-koeln.de/en/academics/application--admission_139431.php' },
      { label: 'TH Köln — International Prospective Students', url: 'https://www.th-koeln.de/en/academics/international-prospective-students_138074.php' },
      { label: 'TH Köln — Financing and Housing (BAföG, Deutschlandstipendium & KSTW)', url: 'https://www.th-koeln.de/en/academics/financing-and-housing_138072.php' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['TH Köln admission guide', 'TH Koeln Cologne 11 faculties international'],
  },

  // ── 9. German Sport University Cologne — Cologne, Germany (Europe) ────────
  {
    slug: 'german-sport-university-cologne-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'German Sport University Cologne Admission Guide (GSU)',
    descriptionEn:
      'German Sport University Cologne (GSU / Spoho) admissions: 5 BA/BSc degrees (physical aptitude test), 4 English Master’s tracks & PE teacher training.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Focus & scale', value: 'Founded 1947 in Cologne; Germany’s only dedicated sport university; 5,964 students & 19 institutes' },
      { label: 'Undergraduate entry', value: '5 six-semester BA/BSc degrees + PE teacher training; requires Abitur/equivalent & Physical aptitude test' },
      { label: 'English Master’s', value: 'M.Sc. Sport Management, Human Technology in Sports & Medicine, Psychology, & M.A. Intl Sport Dev.' },
      { label: 'Master’s cohort', value: '8 four-semester consecutive Master’s programmes (winter-semester start; limited to 30 places each)' },
    ],
    sections: [
      {
        headingEn: 'Germany’s sole sport university: 19 institutes, five Bachelor’s, and teacher training',
        bodyEn:
          'Founded in **1947** in Cologne’s green belt, the **German Sport University Cologne (GSU / Spoho)** is Germany’s only university dedicated exclusively to sport and physical activity, enrolling **5,964 students** across **19 academic institutes**.\n\n- **Five six-semester Bachelor’s programmes (all admission-restricted):** **Teaching sport and physical activity in leisure and grassroots sport**; **Sport and Health in Prevention and Treatment**; **Sports Management and Sports Communication**; **Sports Journalism**; and **Sports Science and Performance**.\n- **Mandatory Physical aptitude test:** GSU states that applicants for **all five Bachelor’s programmes** must hold the **Abitur** (or recognized equivalent) and submit proof of having passed the **Physical aptitude test** at the time of application.\n- **Teacher training:** GSU also delivers Physical Education teacher training (Bachelor’s + Master’s) across all five German school types, pairing PE with a second teaching subject at the University of Cologne or University of Siegen.',
        sourceUrls: [
          'https://www.dshs-koeln.de/en/university/profile/',
          'https://www.dshs-koeln.de/en/studying/before-starting-university',
          'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme',
        ],
      },
      {
        headingEn: 'Consecutive Master’s programmes (English and German) and International Office support',
        bodyEn:
          'Alongside six postgraduate Master’s and doctoral programmes, GSU runs **eight four-semester full-time consecutive Master’s programmes** (M.A. or M.Sc.), each enrolling in the **winter semester** and capped at **30 places per degree programme**.\n\n- **Four English-taught Master’s tracks:** **M.Sc. Sport Management**, **M.Sc. Human Technology in Sports and Medicine**, **M.Sc. Psychology in Sport and Exercise**, and **M.A. International Sport Development and Politics** (alongside German-taught tracks such as M.Sc. Sports Tourism and Destination Management and M.A. Sport, Media and Communication Research).\n- **International Office:** Prospective international degree-seeking and exchange students (across 60+ partner universities) are advised on admission, enrolment, Erasmus+, and orientation by GSU’s **International Office** (Main Building, first floor).\n\nThis guide provides general educational guidance, not German immigration or sports-licensure advice — confirm physical aptitude test booking windows, Master’s prerequisites, and residence-permit requirements directly on dshs-koeln.de.',
        sourceUrls: [
          'https://www.dshs-koeln.de/en/studying',
          'https://www.dshs-koeln.de/en/studying/before-starting-university',
          'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme',
          'https://www.dshs-koeln.de/en/university/organisation/points-of-contact-and-services/international-office',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the Physical aptitude test required for all five Bachelor’s programmes at German Sport University Cologne?',
        answerEn:
          'Yes. GSU explicitly states that proof of passing the Physical aptitude test at the time of application is required for admission to all five Bachelor’s degree programmes in sport science.',
        sourceUrls: ['https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme'],
      },
      {
        questionEn: 'Which consecutive Master’s programmes at GSU Cologne are taught in English?',
        answerEn:
          'GSU lists four English-taught consecutive Master’s programmes: M.Sc. Sport Management, M.Sc. Human Technology in Sports and Medicine, M.Sc. Psychology in Sport and Exercise, and M.A. International Sport Development and Politics.',
        sourceUrls: ['https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme'],
      },
    ],
    relatedExamSlugs: ['german-abitur'],
    relatedCollegeSlugs: ['german-sport-university-cologne'],
    relatedGuideSlugs: [
      'university-of-cologne-admission-guide',
      'th-koln-admission-guide',
    ],
    sources: [
      { label: 'German Sport University Cologne — Profile (1947, 5,964 Students & 19 Institutes)', url: 'https://www.dshs-koeln.de/en/university/profile/' },
      { label: 'German Sport University Cologne — Studying Overview & 60+ Partners', url: 'https://www.dshs-koeln.de/en/studying' },
      { label: 'German Sport University Cologne — Before Starting University (Teacher Training, BA & 30-Seat MA)', url: 'https://www.dshs-koeln.de/en/studying/before-starting-university' },
      { label: 'German Sport University Cologne — Bachelor’s Programmes & Physical Aptitude Test', url: 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme' },
      { label: 'German Sport University Cologne — Master’s Programmes (English & German Tracks)', url: 'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme' },
      { label: 'German Sport University Cologne — International Office Services', url: 'https://www.dshs-koeln.de/en/university/organisation/points-of-contact-and-services/international-office' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['German Sport University Cologne admission guide', 'DSHS Spoho aptitude test English masters'],
  },

  // ── 10. Pusan National University — Busan, South Korea ────────────────────
  {
    slug: 'pusan-national-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Pusan National University (PNU) Admission Guide: Colleges & Aid',
    descriptionEn:
      'Pusan National University (Busan) admissions: 16 undergraduate colleges (100 depts), 87 master’s & 82 PhD programs, and TOPIK/TOEFL/IELTS scholarships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Geumjeong-gu, Busan, South Korea (national comprehensive public research university)' },
      { label: 'Undergraduate scale', value: '16 undergraduate colleges spanning 100 departments (Humanities, Engineering, Medicine, Business, Nano)' },
      { label: 'Graduate breadth', value: 'General Graduate School (87 master’s & 82 doctoral programs) + 5 professional & 9 special graduate schools' },
      { label: 'Intl scholarships', value: 'Automatic admission-document review: TOPIK Lv.4/5/6 tuition waivers; DGS TOEFL iBT 80 / IELTS 5.5' },
    ],
    sections: [
      {
        headingEn: 'Sixteen undergraduate colleges, 87 master’s, and 82 doctoral programmes in Busan',
        bodyEn:
          'Located at **2, Busandaehak-ro 63beon-gil, Geumjeong-gu, Busan**, **Pusan National University (PNU)** is a national public research university guided by its core motto of Truth, Freedom, and Service.\n\n- **Undergraduate colleges (16 colleges, 100 departments):** Spanning the Colleges of **Humanities**, **Social Sciences**, **Natural Sciences**, **Engineering**, **Education**, **Pharmacy**, **Arts**, **Nanoscience and Nanotechnology**, **Natural Resource and Life Sciences**, **Nursing**, **Business**, **Economics and International Trade**, **Human Ecology**, plus the **School of Medicine** and **School of Global Studies**.\n- **Graduate & professional schools:** PNU’s **General Graduate School** delivers **87 master’s** and **82 doctoral** degree programmes, complemented by **five Professional Graduate Schools** (International Studies, Dentistry, Korean Medicine, Law, and Data Science) and **nine Special Graduate Schools** (Business, Economics and International Trade, Public Administration, Education, Industry, Environment, Technology Entrepreneurship, Finance, and Convergence in Biomedical Science).',
        sourceUrls: [
          'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN072',
          'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
          'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN020',
          'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/SpecialGraduate.do?mCode=MN021',
        ],
      },
      {
        headingEn: 'International admission scholarships based on TOPIK, TOEFL iBT, and IELTS',
        bodyEn:
          'Pusan National University evaluates incoming international undergraduate and transfer candidates automatically for tuition-deduction scholarships during admission review — **no separate scholarship application is needed** for new/transfer entrants.\n\n- **New & transfer international awards (first semester):** **TOPIK Level 6** qualifies for **Full tuition**, **TOPIK Level 5** for **Full tuition II**, and **TOPIK Level 4** for **Full tuition I** (applied as a tuition deduction); students with strong grades admitted through Special Admission for International Students receive Full tuition continued by academic standing.\n- **Enrolled international awards:** Continuing international undergraduates maintain eligibility with **TOPIK Level 4 or above**, while students in the **Department of Global Studies (DGS)** may qualify with either TOPIK Level 4+ or official English scores (**TOEFL iBT 80**, **IELTS 5.5**, **NEWTEPS 326**, or **TOEIC 675** or above). Note that PNU states scholarship amounts are subject to change.\n\nThis guide provides general educational guidance, not South Korean immigration or financial advice — confirm current semester admission calendars, tuition tables, and D-2 visa documentation directly on pusan.ac.kr.',
        sourceUrls: [
          'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many colleges and graduate programmes does Pusan National University operate?',
        answerEn:
          'PNU operates 16 undergraduate colleges with 100 departments, a General Graduate School offering 87 master’s and 82 doctoral programmes, five Professional Graduate Schools, and nine Special Graduate Schools.',
        sourceUrls: [
          'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019',
          'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN020',
          'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/SpecialGraduate.do?mCode=MN021',
        ],
      },
      {
        questionEn: 'Do new international undergraduates need a separate application for PNU TOPIK scholarships?',
        answerEn:
          'No. PNU’s scholarship table states that no separate application is required for new and transfer international student scholarships — candidates are evaluated automatically using their admission documents (TOPIK Level 4, 5, or 6).',
        sourceUrls: ['https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016'],
      },
    ],
    relatedExamSlugs: ['topik', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['pusan-national-university'],
    relatedGuideSlugs: [
      'pukyong-national-university-admission-guide',
      'dong-eui-university-admission-guide',
    ],
    sources: [
      { label: 'Pusan National University — Spirit & Vision Overview', url: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN072' },
      { label: 'Pusan National University — Undergraduate Colleges (16 Colleges, 100 Departments)', url: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN019' },
      { label: 'Pusan National University — General Graduate School (87 Master’s & 82 Doctoral)', url: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN020' },
      { label: 'Pusan National University — Professional & Special Graduate Schools', url: 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/SpecialGraduate.do?mCode=MN021' },
      { label: 'Pusan National University — International Scholarship Programs (TOPIK / TOEFL / IELTS)', url: 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Pusan National University admission guide', 'PNU Busan TOPIK scholarship 16 colleges'],
  },

  // ── 11. Pukyong National University — Busan, South Korea ──────────────────
  {
    slug: 'pukyong-national-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Pukyong National University (PKNU) Admission Guide: Busan',
    descriptionEn:
      'Pukyong National University (Busan) overview: national university formed in 1996, ~22,000 students, engineering & marine sciences, FAO WFU & calendar.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origin & status', value: 'Nam-gu, Busan (national public university integrated in 1996 from 1924 & 1941 roots; ~22,000 students)' },
      { label: 'Campuses', value: 'Daeyeon Campus (45 Yongso-ro), Yongdang Campus (365 Shinseon-ro), plus Gijang & Goseong centers' },
      { label: 'Core colleges', value: 'Engineering, Natural Sciences, Humanities & Social Sciences, Business, Fisheries & Marine Tech' },
      { label: 'Specialized track', value: 'Graduate School of Global Fisheries (FAO World Fisheries University) + 5 specialized graduate schools' },
    ],
    sections: [
      {
        headingEn: 'Busan’s engineering, marine, and fisheries national university across four sites',
        bodyEn:
          '**Pukyong National University (PKNU)** was established in **1996** through the integration of **Busan National University of Technology** (founded 1924) and the **National Fisheries University of Busan** (opened 1941). Serving approximately **22,000 students** across **573 professors**, PKNU operates four sites: **Daeyeon Campus** (45 Yongso-ro, Nam-gu, Busan — core education and research), **Yongdang Campus** (365 Shinseon-ro, Nam-gu — industry-university research), **Gijang Campus** (Fisheries Sciences R&D Center), and **Goseong Campus** (Fisheries Sciences Technology Center).\n\n- **Academic colleges & graduate schools:** Undergraduate colleges span **Engineering** (largest undergraduate division), **Humanities and Social Sciences**, **Natural Sciences**, **Business Administration**, **Fisheries Sciences**, **Environmental and Marine Sciences and Technology**, and **Future Convergence**, alongside the **General Graduate School** and specialized graduate schools in **Education**, **Industry**, **Business**, **International Studies**, **Management of Technology**, and **Global Fisheries**.',
        sourceUrls: [
          'https://www.pknu.ac.kr/eng/11',
          'https://www.pknu.ac.kr/eng/12',
          'https://www.pknu.ac.kr/eng/15',
          'https://www.pknu.ac.kr/eng/330',
        ],
      },
      {
        headingEn: 'FAO World Fisheries University graduate track and semester structure',
        bodyEn:
          'At Yongdang Campus (Hanmir Building), PKNU hosts the **Graduate School of Global Fisheries / FAO World Fisheries University (FAO WFU)**, developed under a Republic of Korea–FAO partnership to train fisheries and aquaculture professionals from FAO Member States in sustainable fisheries policy and Blue Growth.\n\n- **Academic calendar rhythm:** PKNU runs on South Korea’s standard two-semester cycle — **Spring Semester** opens in early March (following February course registration, tuition payment, and Freshman Convocation) and **Fall Semester** opens in early September, with Winter and Summer intersessions and dedicated thesis-examination windows for graduate candidates.\n\nThis guide provides general educational guidance, not South Korean immigration or financial advice — confirm current domestic/international admission announcements, TOPIK/English prerequisites, tuition tables, and D-2 student visa rules directly on pknu.ac.kr.',
        sourceUrls: [
          'https://www.pknu.ac.kr/eng/329',
          'https://www.pknu.ac.kr/eng/17',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Pukyong National University’s main campuses in Busan?',
        answerEn:
          'PKNU’s two primary Busan campuses are Daeyeon Campus (45 Yongso-ro, Nam-gu, Busan) and Yongdang Campus (365 Shinseon-ro, Nam-gu, Busan), complemented by fisheries research sites in Gijang and Goseong.',
        sourceUrls: [
          'https://www.pknu.ac.kr/eng/12',
          'https://www.pknu.ac.kr/eng/15',
        ],
      },
      {
        questionEn: 'What is PKNU’s Graduate School of Global Fisheries (FAO World Fisheries University)?',
        answerEn:
          'Located at PKNU’s Yongdang Campus, the Graduate School of Global Fisheries / FAO World Fisheries University is a Korea–FAO initiative training international professionals in sustainable fisheries development and policy.',
        sourceUrls: ['https://www.pknu.ac.kr/eng/329'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['pukyong-national-university'],
    relatedGuideSlugs: [
      'pusan-national-university-admission-guide',
      'dong-eui-university-admission-guide',
    ],
    sources: [
      { label: 'Pukyong National University — Facts About PKNU (Colleges & Statistics)', url: 'https://www.pknu.ac.kr/eng/11' },
      { label: 'Pukyong National University — Briefing (1996 Integration & 4 Campuses)', url: 'https://www.pknu.ac.kr/eng/12' },
      { label: 'Pukyong National University — Campus Information (Daeyeon & Yongdang)', url: 'https://www.pknu.ac.kr/eng/15' },
      { label: 'Pukyong National University — Academic Calendar', url: 'https://www.pknu.ac.kr/eng/17' },
      { label: 'Pukyong National University — Graduate School of Global Fisheries (FAO WFU)', url: 'https://www.pknu.ac.kr/eng/329' },
      { label: 'Pukyong National University — English Structure Sitemap', url: 'https://www.pknu.ac.kr/eng/330' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Pukyong National University admission guide', 'PKNU Busan marine engineering FAO WFU'],
  },

  // ── 12. Dong-Eui University — Busan, South Korea ──────────────────────────
  {
    slug: 'dong-eui-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Dong-Eui University (Busan) Admission Guide: Colleges & Info',
    descriptionEn:
      'Dong-Eui University (Busan) overview: founded 1977, 9 undergraduate colleges, Graduate & Specialized Schools, teaching hospitals & international office.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & origin', value: 'Busan, South Korea (comprehensive private university founded in 1977)' },
      { label: 'Undergraduate structure', value: '9 colleges spanning Engineering, Software Convergence, Korean Medicine, Nursing, Business & Arts' },
      { label: 'Graduate & clinical', value: 'General Graduate School + 6 Specialized Graduate Schools; Yang-jung Campus teaching hospitals' },
      { label: 'International support', value: 'Office of External & International Affairs (foreign admission, exchange & Hyomin Residence Hall)' },
    ],
    sections: [
      {
        headingEn: 'Nine undergraduate colleges, graduate schools, and teaching hospitals in Busan',
        bodyEn:
          'Founded in **1977** in Busan, **Dong-Eui University (DEU)** is a comprehensive private university combining industrial engineering, software convergence, healthcare, business, humanities, and creative arts.\n\n- **Nine undergraduate colleges:** **College of Humanities and Social Sciences**, **College of Business & Economics**, **College of Future Convergence**, **College of Nursing, Healthcare Sciences and Human Ecology**, **College of Korean Medicine**, **College of Engineering**, **College of Software Convergence**, **College of Art, Design and Sport Science**, and **Free Major College of Convergence**.\n- **Graduate schools & clinical facilities:** DEU’s **Graduate School** offers master’s and doctoral degrees across engineering, computing, naval architecture, nursing, Korean medicine, law, international trade, finance, business administration, and humanities, complemented by **six Specialized Graduate Schools** (Business Administration, Public Administration and Social Welfare, Industry & Culture, Education, National Safety & Security Policy, and Real Estate). On its **Yang-jung Campus**, DEU operates the **Hospital of Oriental Medicine** and **Dong-eui Hospital** integrating Western and Korean clinical training.',
        sourceUrls: [
          'https://www.deu.ac.kr/eng/sub01_02.do',
          'https://www.deu.ac.kr/eng/sub02_01.do',
          'https://www.deu.ac.kr/eng/sub02_02.do',
          'https://www.deu.ac.kr/eng/sub02_03.do',
          'https://www.deu.ac.kr/eng/sub03_03.do',
        ],
      },
      {
        headingEn: 'International admission coordination, library resources, and student housing',
        bodyEn:
          'Foreign student admission, exchange agreements, and campus arrival services at Dong-Eui University are administered by the **Office of External and International Affairs**.\n\n- **Campus facilities & dormitories:** DEU’s ten-level **Central Library** holds over **1.1 million volumes** and more than **2,000 seats**, while on-campus accommodation includes **Hyomin Residence Hall** (accommodating **500 students** and 30 faculty) and **Haengbok Residence Hall**.\n- **Global network:** The Office of External and International Affairs coordinates foreign student admissions, housing arrangements, and academic exchanges with international partner universities across Asia, Europe, and the Americas.\n\nThis guide provides general educational guidance, not South Korean immigration or clinical-licensure advice — confirm active semester admission guidelines, Korean/English proficiency levels, tuition schedules, and D-2 student visa steps directly on deu.ac.kr.',
        sourceUrls: [
          'https://www.deu.ac.kr/eng/sub03_01_01.do',
          'https://www.deu.ac.kr/eng/sub04_01.do',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which office handles foreign student admissions at Dong-Eui University?',
        answerEn:
          'Dong-Eui University’s Office of External and International Affairs administers foreign student admission, accommodation arrangements, and international academic exchange agreements.',
        sourceUrls: ['https://www.deu.ac.kr/eng/sub04_01.do'],
      },
      {
        questionEn: 'Does Dong-Eui University operate its own teaching hospitals?',
        answerEn:
          'Yes. On its Yang-jung Campus, Dong-Eui University operates the Hospital of Oriental Medicine and Dong-eui Hospital alongside its College of Oriental / Korean Medicine.',
        sourceUrls: ['https://www.deu.ac.kr/eng/sub03_03.do'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['dong-eui-university'],
    relatedGuideSlugs: [
      'pusan-national-university-admission-guide',
      'pukyong-national-university-admission-guide',
    ],
    sources: [
      { label: 'Dong-Eui University — Overview & Founding (1977, Busan)', url: 'https://www.deu.ac.kr/eng/sub01_02.do' },
      { label: 'Dong-Eui University — Undergraduate Schools (9 Colleges)', url: 'https://www.deu.ac.kr/eng/sub02_01.do' },
      { label: 'Dong-Eui University — Graduate School Departments', url: 'https://www.deu.ac.kr/eng/sub02_02.do' },
      { label: 'Dong-Eui University — Specialized Graduate Schools', url: 'https://www.deu.ac.kr/eng/sub02_03.do' },
      { label: 'Dong-Eui University — Central Library & Residence Halls', url: 'https://www.deu.ac.kr/eng/sub03_01_01.do' },
      { label: 'Dong-Eui University — Yang-jung Campus Hospitals', url: 'https://www.deu.ac.kr/eng/sub03_03.do' },
      { label: 'Dong-Eui University — Office of External & International Affairs', url: 'https://www.deu.ac.kr/eng/sub04_01.do' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Dong-Eui University Busan admission guide', 'DEU South Korea 9 colleges international'],
  },

  // ── 13. Bharathiar University — Coimbatore, Tamil Nadu, India ─────────────
  {
    slug: 'bharathiar-university-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Bharathiar University Admission Guide: PG, UG & Ph.D.',
    descriptionEn:
      'Bharathiar University (Coimbatore) admissions: NAAC A++ state university, 39 depts, AY 2026–27 PG fee (INR 400 / INR 200 SC/ST), B.Sc. Blended & Ph.D.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Status & accreditation', value: 'Coimbatore, Tamil Nadu (est. Feb 1982; UGC-recognised 1985; NAAC A++ Grade in 4th cycle)' },
      { label: 'University scale', value: '39 university departments (54 PG + M.Phil. + Ph.D. programmes) & 147 affiliated colleges' },
      { label: 'AY 2026–27 PG fee', value: 'INR 400 per programme (INR 200 for SC/ST with community certificate) at fms.b-u.ac.in/admission' },
      { label: 'UG & international', value: 'B.Sc. (Blended) w/ Univ. of Melbourne, B.Voc. degrees & BU-CIA international SII/ICCR channel' },
    ],
    sections: [
      {
        headingEn: 'NAAC A++ state public university with 39 departments and 147 affiliated colleges',
        bodyEn:
          'Established in **February 1982** by the Government of Tamil Nadu under the **Bharathiar University Act, 1981** (and recognised by the UGC in 1985), **Bharathiar University** in **Coimbatore** is accredited **NAAC A++** in its fourth cycle.\n\n- **Academic structure:** The university operates **39 campus departments** offering **54 postgraduate programmes** alongside M.Phil. and Ph.D. research, and serves as an affiliating university overseeing **147 affiliated colleges** across Coimbatore, Erode, Tirupur, and The Nilgiris.\n- **Campus undergraduate offerings:** On-campus UG options include **B.Voc. Multimedia and Animation**, **B.Voc. Business Process and Data Analytics**, and **B.Sc. (Blended)** programmes in **Physics**, **Chemistry**, and **Bio-sciences** offered in collaboration with the **University of Melbourne, Australia**.',
        sourceUrls: [
          'https://b-u.ac.in/273/about-bu',
          'https://b-u.ac.in/146/ug-admission',
        ],
      },
      {
        headingEn: 'AY 2026–27 PG registration fees, Ph.D. admissions, and Centre for International Affairs',
        bodyEn:
          'Bharathiar University manages separate online application routes for postgraduate, doctoral, and international applicants.\n\n- **PG Admission (AY 2026–27):** Candidates submit separate online registrations per programme at **fms.b-u.ac.in/admission** with a registration fee of **INR 400** per application (**INR 200** for SC/ST candidates enclosing a community certificate). Selection is based on the university entrance examination or qualifying UG marks up to Semester V (semester pattern) / Year II (non-semester pattern); queries are handled via **buadmission@buc.edu.in**.\n- **Ph.D. & international channels:** Doctoral admissions span university departments, affiliated colleges (Coimbatore, Erode, Tirupur, The Nilgiris, and Pollachi), and recognised research institutions (published 2026 online window **June 10–July 18, 2026**; support desk 0422-2428170). Foreign students apply through the **Centre for International Affairs (BU-CIA)**, including via **Study in India (SII)** and **ICCR** channels.\n\nThis guide provides general educational guidance, not Indian legal or financial advice — confirm active admission prospectuses, entrance test schedules, and scholarship remittance rules directly on b-u.ac.in.',
        sourceUrls: [
          'https://b-u.ac.in/146/pg-admission',
          'https://b-u.ac.in/297/research-admission',
          'https://b-u.ac.in/148/about-us-centre-international-affairs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Bharathiar University AY 2026–27 PG online registration fee?',
        answerEn:
          'Bharathiar University’s AY 2026–27 PG Admission procedure sets the online registration fee at INR 400 per programme (INR 200 for SC/ST candidates enclosing a photocopy of their community certificate), payable online via fms.b-u.ac.in/admission.',
        sourceUrls: ['https://b-u.ac.in/146/pg-admission'],
      },
      {
        questionEn: 'Which campus undergraduate programmes does Bharathiar University list on its UG Admission page?',
        answerEn:
          'Bharathiar University lists B.Voc. Multimedia and Animation, B.Voc. Business Process and Data Analytics, and B.Sc. (Blended) degrees in Physics, Chemistry, and Bio-sciences conducted in collaboration with the University of Melbourne, Australia.',
        sourceUrls: ['https://b-u.ac.in/146/ug-admission'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['bharathiar-university'],
    relatedGuideSlugs: [
      'tamil-nadu-agricultural-university-admission-guide',
      'government-college-of-technology-coimbatore-admission-guide',
    ],
    sources: [
      { label: 'Bharathiar University — About BU (1982, NAAC A++, 39 Departments & 147 Colleges)', url: 'https://b-u.ac.in/273/about-bu' },
      { label: 'Bharathiar University — UG / B.Voc. & B.Sc. (Blended) Admission', url: 'https://b-u.ac.in/146/ug-admission' },
      { label: 'Bharathiar University — PG Admission Procedure (AY 2026–27)', url: 'https://b-u.ac.in/146/pg-admission' },
      { label: 'Bharathiar University — Research (Ph.D.) Admission', url: 'https://b-u.ac.in/297/research-admission' },
      { label: 'Bharathiar University — Centre for International Affairs (SII & ICCR)', url: 'https://b-u.ac.in/148/about-us-centre-international-affairs' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Bharathiar University Coimbatore admission guide', 'BU 2026 2027 PG PhD BSc Blended'],
  },

  // ── 14. Tamil Nadu Agricultural University — Coimbatore, Tamil Nadu, India ─
  {
    slug: 'tamil-nadu-agricultural-university-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'TNAU Coimbatore Admission Guide: 10+2 Counselling & Degrees',
    descriptionEn:
      'TNAU Coimbatore admissions: 12 B.Sc. Hons. & B.Tech. degrees, no entrance test for Tamil Nadu natives (ICAR for other states) & 28 Ph.D. programmes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & origin', value: 'Lawley Road, Coimbatore 641003 (1868 Saidapet genesis; established as TNAU in 1971)' },
      { label: 'UG degree portfolio', value: '6 B.Sc. (Hons.) & 6 B.Tech. programmes across Agriculture, Horticulture, Forestry, Food & Biotech' },
      { label: 'UG selection rule', value: 'Tamil Nadu natives: NO entrance exam (10+2 counselling); other states: ICAR entrance exam' },
      { label: 'Doctoral breadth', value: 'School of Post Graduate Studies (SPGS), Coimbatore offers 28 Ph.D. disciplines' },
    ],
    sections: [
      {
        headingEn: 'Twelve undergraduate agricultural and engineering degrees at TNAU',
        bodyEn:
          'Tracing its origins to an **1868** agricultural school at Saidapet later relocated to Coimbatore (affiliated to Madras University in 1920, recognised as a Postgraduate Centre in 1958, and formally established as a state agricultural university in **1971**), **Tamil Nadu Agricultural University (TNAU)** is headquartered at **Lawley Road, Coimbatore 641003**.\n\n- **Six B.Sc. (Hons.) degrees:** **Agriculture**, **Horticulture**, **Agri Business Management**, **Forestry**, **Sericulture**, and **Food, Nutrition and Dietetics**.\n- **Six B.Tech. degrees:** **Agricultural Engineering**, **Energy and Environmental Engineering**, **Food Technology**, **Agricultural Information Technology**, **Biotechnology**, and **Bioinformatics**.',
        sourceUrls: [
          'https://tnau.ac.in/about-tnau/',
          'https://tnau.ac.in/bachelors-degree/',
        ],
      },
      {
        headingEn: 'Undergraduate 10+2 counselling vs ICAR other-state rule and 28 Ph.D. programmes',
        bodyEn:
          'TNAU’s undergraduate admission instructions distinguish clearly between Tamil Nadu native applicants and applicants from other Indian states.\n\n- **Tamil Nadu native applicants:** TNAU states there is **no entrance examination** — applicants who studied in regular, full-time formal education are selected on **qualifying 10+2 board examination performance** through online counselling activated on TNAU’s official website after board results.\n- **Other-state applicants:** Candidates from other states must appear for the entrance examination conducted by **ICAR** and apply via the official ICAR portal.\n- **Doctoral study:** TNAU’s **School of Post Graduate Studies (SPGS)** in Coimbatore offers **28 Ph.D. programmes** spanning Agronomy, Genetics & Plant Breeding, Soil Science, Agricultural Economics, Entomology, Plant Pathology, Biotechnology, Remote Sensing & GIS, Nano Science, Horticulture, Forestry, Sericulture, Farm Machinery, Renewable Energy Engineering, and Food & Nutrition.\n\nThis guide provides general educational guidance, not Indian regulatory advice — confirm current UG/PG counselling calendars, nativity criteria, and seat matrices directly on tnau.ac.in.',
        sourceUrls: [
          'https://tnau.ac.in/admission/',
          'https://tnau.ac.in/doctoral-programmes/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is an entrance exam required for Tamil Nadu native students applying for UG programmes at TNAU?',
        answerEn:
          'No. TNAU’s Admission page explicitly states there is no entrance examination for Tamil Nadu native candidates — undergraduate admission is based on qualifying 10+2 performance through TNAU online counselling (candidates from other states apply via the ICAR entrance examination).',
        sourceUrls: ['https://tnau.ac.in/admission/'],
      },
      {
        questionEn: 'How many doctoral programmes does TNAU’s School of Post Graduate Studies offer?',
        answerEn:
          'TNAU’s Doctoral Programmes page lists 28 Ph.D. programmes offered through the School of Post Graduate Studies (SPGS) at TNAU Coimbatore.',
        sourceUrls: ['https://tnau.ac.in/doctoral-programmes/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tamil-nadu-agricultural-university'],
    relatedGuideSlugs: [
      'bharathiar-university-admission-guide',
      'government-college-of-technology-coimbatore-admission-guide',
    ],
    sources: [
      { label: 'TNAU — About TNAU (1868 Genesis & 1971 Establishment)', url: 'https://tnau.ac.in/about-tnau/' },
      { label: 'TNAU — Bachelor’s Degree Programmes (12 B.Sc. Hons. & B.Tech. Degrees)', url: 'https://tnau.ac.in/bachelors-degree/' },
      { label: 'TNAU — Undergraduate Admission Rules (10+2 Counselling & ICAR)', url: 'https://tnau.ac.in/admission/' },
      { label: 'TNAU — School of Post Graduate Studies (28 Doctoral Programmes)', url: 'https://tnau.ac.in/doctoral-programmes/' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['TNAU Coimbatore admission guide', 'Tamil Nadu Agricultural University 10+2 ICAR'],
  },

  // ── 15. Government College of Technology, Coimbatore — Tamil Nadu, India ──
  {
    slug: 'government-college-of-technology-coimbatore-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'GCT Coimbatore Admission Guide: B.E., B.Tech. & M.E.',
    descriptionEn:
      'Government College of Technology, Coimbatore (est. 1945) overview: 10 UG & 11 PG engineering programmes, Ph.D. research, departments & 2026–27 fee notices.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origin & status', value: 'Coimbatore, Tamil Nadu (started July 1945 as Arthur Hope College of Technology; public engineering college)' },
      { label: 'Academic scale', value: '10 undergraduate programmes (B.E./B.Tech.), 11 M.E. postgraduate programmes & Ph.D. research' },
      { label: 'Core branches', value: 'Civil, Mechanical, EEE, ECE, EIE, Production, CSE, CSE (AIML), IT & Industrial Biotechnology' },
      { label: 'Research & fees', value: 'World Bank TEQIP Phase II funded + Student Research Foundation; 2026–27 fee schedules on gct.ac.in' },
    ],
    sections: [
      {
        headingEn: 'Public engineering heritage since 1945 and ten undergraduate departments',
        bodyEn:
          'Started in **July 1945** as the Arthur Hope College of Technology, **Government College of Technology, Coimbatore (GCT)** is a public engineering institution in Tamil Nadu supported by World Bank **TEQIP Phase II** funding (INR 12.5 crore plus two Centres of Excellence funded at INR 5 crore each) and its on-campus **Student Research Foundation (SRF)**.\n\n- **Ten undergraduate programmes (B.E. / B.Tech.):** **B.E. Civil Engineering**, **B.E. Mechanical Engineering**, **B.E. Electrical and Electronics Engineering (EEE)**, **B.E. Electronics and Communication Engineering (ECE)**, **B.E. Electronics and Instrumentation Engineering (EIE)**, **B.E. Production Engineering**, **B.E. Computer Science and Engineering (CSE)**, **B.E. CSE (AIML)**, **B.Tech. Information Technology (IT)**, and **B.Tech. Industrial Biotechnology (IBT)**, supported by Science and Humanities departments (Mathematics, Physics, Chemistry, English, and Tamil).',
        sourceUrls: [
          'https://gct.ac.in/about-institute',
          'https://gct.ac.in/departments',
        ],
      },
      {
        headingEn: 'Eleven M.E. postgraduate specialisations, Ph.D. supervision, and 2026–27 fee circulars',
        bodyEn:
          'Alongside undergraduate degrees, GCT Coimbatore delivers **11 M.E. postgraduate programmes** and offers recognised research supervisors for **Ph.D. programmes** across all engineering branches.\n\n- **Eleven M.E. specialisations:** **Environmental**, **Geotechnical**, and **Structural Engineering** (Civil); **Engineering Design**, **Manufacturing**, and **Thermal Engineering** (Mechanical); **Power Electronics and Drives** and **Power Systems Engineering** (EEE); **Applied Electronics** and **VLSI Design** (ECE); and **M.E. Computer Science and Engineering** (CSE).\n- **2026–27 fee structure disclosures:** GCT publishes category-wise **2026–2027 Academic Year Bonafide & Fee Structure** PDFs (covering loan and scholarship schedules across FG, SC/ST, NFG, BC, and MBC categories) alongside its general full-time UG/PG and part-time B.E. fee circulars.\n\nThis guide provides general educational guidance, not Indian regulatory or financial advice — confirm current state engineering counselling cutoffs, eligibility rules, and active 2026–27 fee PDFs directly on gct.ac.in.',
        sourceUrls: [
          'https://gct.ac.in/about-institute',
          'https://gct.ac.in/departments',
          'https://gct.ac.in/fee-structure',
          'https://gct.ac.in/2026-2027-academic-year-bonafide-fee-structure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many undergraduate and postgraduate engineering programmes does GCT Coimbatore offer?',
        answerEn:
          'GCT Coimbatore’s About and Departments pages confirm it offers 10 undergraduate programmes (8 B.E. and 2 B.Tech. degrees) and 11 M.E. postgraduate programmes, plus Ph.D. research across all branches.',
        sourceUrls: [
          'https://gct.ac.in/about-institute',
          'https://gct.ac.in/departments',
        ],
      },
      {
        questionEn: 'Does GCT Coimbatore offer Computer Science with AI & Machine Learning?',
        answerEn:
          'Yes. GCT Coimbatore’s Departments directory lists both Department of CSE (B.E. CSE and M.E. CSE) and Department of CSE (AIML) offering B.E. CSE (AIML).',
        sourceUrls: ['https://gct.ac.in/departments'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['government-college-of-technology-coimbatore'],
    relatedGuideSlugs: [
      'bharathiar-university-admission-guide',
      'tamil-nadu-agricultural-university-admission-guide',
    ],
    sources: [
      { label: 'GCT Coimbatore — About the Institute (1945, 10 UG & 11 PG Programmes)', url: 'https://gct.ac.in/about-institute' },
      { label: 'GCT Coimbatore — Academic Departments & Specialisations', url: 'https://gct.ac.in/departments' },
      { label: 'GCT Coimbatore — Fee Structure Circulars', url: 'https://gct.ac.in/fee-structure' },
      { label: 'GCT Coimbatore — 2026–2027 Academic Year Bonafide & Fee Structure', url: 'https://gct.ac.in/2026-2027-academic-year-bonafide-fee-structure' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['GCT Coimbatore admission guide', 'Government College of Technology Coimbatore BE ME'],
  },

  // ── 16. The Maharaja Sayajirao University of Baroda — Vadodara, Gujarat ───
  {
    slug: 'maharaja-sayajirao-university-of-baroda-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'MSU Baroda Admission Guide: 14 Faculties, NAAC A+ & Courses',
    descriptionEn:
      'MSU Baroda (Vadodara) guide: est. 1949, English-medium NAAC A+ (CGPA 3.43) State University, 14 faculties, 111 departments & CBCS/HPP admission paths.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Pratapgunj, Vadodara 390002 (est. April 30, 1949; English-medium unitary residential State University)' },
      { label: 'Accreditation', value: 'NAAC Grade A+ with CGPA 3.43 (Cycle IV, 2022); 1 main + 6 satellite campuses over 275 acres' },
      { label: 'Academic structure', value: '14 faculties, 111 departments, 3 constituent colleges, 8 institutes & 46,000+ students' },
      { label: 'Admission channels', value: 'MSUB Admission Portal, professional-course tracks, Ph.D. admissions & Office of Intl Affairs / ICCR' },
    ],
    sections: [
      {
        headingEn: 'English-medium unitary residential State University across 14 faculties in Vadodara',
        bodyEn:
          'Established on **April 30, 1949** (building on Baroda College founded in 1881 and Kalabhavan in 1909) and headquartered at **Pratapgunj, Vadodara, Gujarat 390002**, **The Maharaja Sayajirao University of Baroda (MSUB)** is Gujarat’s English-medium unitary residential State University, accredited **NAAC Grade A+ (CGPA 3.43, Cycle IV, 2022)** across **one main and six satellite campuses** covering **275 acres**.\n\n- **Fourteen faculties (111 departments, 46,000+ students):** **Arts**, **Science**, **Education and Psychology**, **Commerce**, **Medicine**, **Technology and Engineering**, **Law**, **Fine Arts**, **Family and Community Sciences**, **Social Work**, **Performing Arts**, **Management Studies**, **Journalism and Communication**, and **Pharmacy** — alongside **three constituent colleges** (including Polytechnic and Padra College) and **eight institutes** (such as the Water Resources Engineering and Management Institute and Dr. Vikram Sarabhai Institute of Cell and Molecular Biology).',
        sourceUrls: [
          'https://msubaroda.ac.in/Accreditation',
          'https://msubaroda.ac.in/Brief_Profile_of_MSUB',
          'https://msubaroda.ac.in/Academic_Structure_of_MSU',
        ],
      },
      {
        headingEn: 'Engineering, science, management, and CBCS / Higher Payment Programme routes',
        bodyEn:
          'MSU Baroda operates under the **Choice Based Credit System (CBCS)** across both Grant-in-Aid and **Higher Payment Programmes (HPP)** from diploma and bachelor’s through master’s and Ph.D. levels.\n\n- **Flagship faculty offerings:** The **Faculty of Technology and Engineering (FTE)** spans **15 departments** (Civil, Mechanical, Electrical, CSE, Chemical, Metallurgical & Materials, Textile, Architecture, Applied Sciences, and WREMI) offering B.E., B.Arch., Diploma, M.E., MCA, M.Sc., MURP, and Ph.D. degrees; the **Faculty of Science** delivers B.Sc. (NEP/Honors), BCA (HPP), Integrated M.Sc., M.Sc. (including Bio-Chemistry and Medical Biotechnology), and Ph.D.; and the **Faculty of Management Studies** offers MBA, Executive MBA, and Ph.D.\n- **Admission portals:** Prospective candidates apply via the **MSUB Portal**, Gujarat professional-course channels, dedicated **Ph.D. Admissions**, or the **Office of International Affairs** (including ICCR foreign-student tracks).\n\nThis guide provides general educational guidance, not Indian regulatory or financial advice — confirm faculty-specific entrance tests, merit rules, and active 2026–27 calendars directly on msubaroda.ac.in.',
        sourceUrls: [
          'https://msubaroda.ac.in/Brief_Profile_of_MSUB',
          'https://msubaroda.ac.in/academics/FTE',
          'https://msubaroda.ac.in/academics/FOS',
          'https://msubaroda.ac.in/academics/FMS',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is MSU Baroda’s current NAAC accreditation grade?',
        answerEn:
          'MSU Baroda’s Accreditation page confirms that the university holds NAAC Grade A+ with a CGPA of 3.43 in Cycle IV (awarded in 2022).',
        sourceUrls: ['https://msubaroda.ac.in/Accreditation'],
      },
      {
        questionEn: 'What is the medium of instruction at The Maharaja Sayajirao University of Baroda?',
        answerEn:
          'MSU Baroda’s Accreditation and Brief Profile pages describe it as a unitary residential State University with English as its medium of instruction.',
        sourceUrls: [
          'https://msubaroda.ac.in/Accreditation',
          'https://msubaroda.ac.in/Brief_Profile_of_MSUB',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['maharaja-sayajirao-university-of-baroda'],
    relatedGuideSlugs: [
      'gati-shakti-vishwavidyalaya-admission-guide',
      'central-university-of-gujarat-admission-guide',
    ],
    sources: [
      { label: 'MSU Baroda — Accreditation (1949, NAAC A+ CGPA 3.43 Cycle IV)', url: 'https://msubaroda.ac.in/Accreditation' },
      { label: 'MSU Baroda — Brief Profile (14 Faculties, 111 Departments, 46,000+ Students)', url: 'https://msubaroda.ac.in/Brief_Profile_of_MSUB' },
      { label: 'MSU Baroda — Academic Structure (14 Faculties & Institutes)', url: 'https://msubaroda.ac.in/Academic_Structure_of_MSU' },
      { label: 'MSU Baroda — Faculty of Technology and Engineering (FTE)', url: 'https://msubaroda.ac.in/academics/FTE' },
      { label: 'MSU Baroda — Faculty of Science (FOS)', url: 'https://msubaroda.ac.in/academics/FOS' },
      { label: 'MSU Baroda — Faculty of Management Studies (FMS)', url: 'https://msubaroda.ac.in/academics/FMS' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['MSU Baroda admission guide', 'Maharaja Sayajirao University Vadodara 14 faculties'],
  },

  // ── 17. Gati Shakti Vishwavidyalaya — Vadodara, Gujarat, India ────────────
  {
    slug: 'gati-shakti-vishwavidyalaya-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Gati Shakti Vishwavidyalaya Admission Guide: JEE, MBA & Fees',
    descriptionEn:
      'Gati Shakti Vishwavidyalaya (Vadodara) admissions: Central University under Ministry of Railways, JEE Main/JoSAA B.Tech., MBA & AY 2026–27 INR fees.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Status & campus', value: 'Lalbaug, Vadodara 390004 (Central University under Ministry of Railways; Act of Parliament, 2022)' },
      { label: 'B.Tech. entry', value: 'JEE (Main) via JoSAA / CSAB counselling only — no separate GSV B.Tech. entrance test' },
      { label: 'MBA & PG entry', value: 'Regular MBA: IMU-CET / CUET-PG / CAT / XAT / MAT + GSV Test & PI via gsvadm.samarth.edu.in' },
      { label: 'AY 2026–27 fees', value: 'B.Tech. tuition INR 153,100/yr (total INR 176,600 day / INR 266,200 hosteller); MBA INR 214,300/yr' },
    ],
    sections: [
      {
        headingEn: 'India’s transport and logistics Central University under the Ministry of Railways',
        bodyEn:
          'Established by Act of Parliament (**Central Universities Amendment Act, 2022**) as a **Central University under the Ministry of Railways** at **Lalbaug, Vadodara 390004**, **Gati Shakti Vishwavidyalaya (GSV)** delivers sector-focused transport, rail, aviation, maritime, and logistics education using Indian Railways Centralized Training Institutes.\n\n- **Degree portfolio:** **Seven regular B.Tech. degrees** — Civil, ECE, Mechanical, and Electrical Engineering (each with Rail Engineering specialization), Artificial Intelligence & Data Science (Transportation and Logistics), Aviation Engineering, and Maritime Engineering; **two regular MBA degrees** (Logistics & Supply Chain Management, and Ports & Shipping Logistics jointly with IMU Chennai); **Working Professional M.Tech. & MBA** tracks (Intelligent Transport System, Railway, Bridge & Tunnel, Roads & Highway, Multi-modal, Metro Rail, Aviation Operations, Infrastructure Asset, Digital Maritime); and **Ph.D.** programmes in Engineering and Management. Residential hostel facilities are available for all UG students and female PG students.',
        sourceUrls: [
          'https://gsv.ac.in/about-gsv',
          'https://www.gsv.ac.in/fee-structure',
        ],
      },
      {
        headingEn: 'JEE Main JoSAA/CSAB B.Tech. counselling, PG Samarth selection, and AY 2026–27 fees',
        bodyEn:
          'GSV publishes distinct statutory admission workflows across its undergraduate, management, working-professional, and doctoral programmes.\n\n- **B.Tech. admissions:** Candidates must qualify **JEE (Main)** and participate in **JoSAA / CSAB** counselling — GSV explicitly conducts **no separate entrance test** for B.Tech. admissions.\n- **Regular MBA & PG/Ph.D. (via gsvadm.samarth.edu.in):** Regular MBA initial screening uses valid **IMU-CET, CUET-PG, CAT, XAT, or MAT** scores, followed by an online Entrance Test and Personal Interview (final merit: **50% Entrance Test + 20% PI + 10% Work Experience + 10% Class 12 + 10% Class 10**). Working Professional M.Tech./MBA selection weights GSV Entrance Test (50%) + Personal Interview (50%); Regular Ph.D. uses Written Test, Presentation, and PI; Working Professional Ph.D. uses GSV Entrance Test (min 50%) + Viva-voce.\n- **Published AY 2026–27 annual fees:** **B.Tech.** tuition is **INR 153,100/year** (Day Scholar total **INR 176,600**; Hosteller Double Sharing total **INR 266,200**; Triple Sharing **INR 251,650**, including refundable INR 10,000 caution deposit and INR 5,000 medical insurance). **Regular MBA** tuition is **INR 214,300/year** (Day Scholar total **INR 247,800**; female hostel/mess/electricity optional extra); **Working Professional MBA** tuition is **INR 250,000/year**.\n\nThis guide provides general educational guidance, not Indian regulatory or financial advice — confirm active JoSAA/CSAB schedules, Samarth deadlines, and merit-cum-means aid rules directly on gsv.ac.in.',
        sourceUrls: [
          'https://gsv.ac.in/admissionprocedure',
          'https://www.gsv.ac.in/fee-structure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Gati Shakti Vishwavidyalaya conduct its own entrance exam for B.Tech. admissions?',
        answerEn:
          'No. GSV’s Admission Procedure states that B.Tech. admissions are conducted exclusively using JEE (Main) scores through JoSAA / CSAB counselling, with no separate GSV B.Tech. entrance test.',
        sourceUrls: ['https://gsv.ac.in/admissionprocedure'],
      },
      {
        questionEn: 'Which national test scores are accepted for initial screening into GSV’s Regular MBA?',
        answerEn:
          'GSV accepts valid IMU-CET, CUET-PG, CAT, XAT, or MAT scores for initial Regular MBA screening, followed by an online Entrance Test (50% weight) and Personal Interview (20% weight) alongside work experience and Class 10/12 scores.',
        sourceUrls: ['https://gsv.ac.in/admissionprocedure'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'cuet-pg', 'cat', 'xat', 'mat'],
    relatedCollegeSlugs: ['gati-shakti-vishwavidyalaya'],
    relatedGuideSlugs: [
      'maharaja-sayajirao-university-of-baroda-admission-guide',
      'central-university-of-gujarat-admission-guide',
    ],
    sources: [
      { label: 'Gati Shakti Vishwavidyalaya — About GSV (Central University under Ministry of Railways)', url: 'https://gsv.ac.in/about-gsv' },
      { label: 'Gati Shakti Vishwavidyalaya — Admission Procedure (JEE Main / JoSAA & Samarth PG)', url: 'https://gsv.ac.in/admissionprocedure' },
      { label: 'Gati Shakti Vishwavidyalaya — AY 2026–27 Fee Structure (B.Tech. & MBA)', url: 'https://www.gsv.ac.in/fee-structure' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Gati Shakti Vishwavidyalaya Vadodara admission guide', 'GSV JEE Main JoSAA MBA fees'],
  },

  // ── 18. Central University of Gujarat — Vadodara, Gujarat, India ──────────
  {
    slug: 'central-university-of-gujarat-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Central University of Gujarat Admission Guide: CUET & Schools',
    descriptionEn:
      'Central University of Gujarat (Kundhela, Vadodara) admissions: Central Universities Act (2009), 11 academic schools, NTA CUET UG/PG & Ph.D. programmes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & statute', value: 'Kundhela, Vadodara, Gujarat (established by Parliament under Central Universities Act, 2009)' },
      { label: 'Academic structure', value: '11 schools covering Sciences, Nano Sciences, Languages, Social Sciences, Education & Security' },
      { label: 'UG & PG entrance', value: 'NTA Common University Entrance Test (CUET UG & CUET PG) for AY 2026–27 admissions' },
      { label: 'Degree portfolio', value: 'B.A. (Hons. with Research), M.A., M.Sc., M.Ed., M.Lib.I.Sc. & Ph.D. across schools' },
    ],
    sections: [
      {
        headingEn: 'Parliament-established Central University at Kundhela, Vadodara across 11 schools',
        bodyEn:
          'Established by the Parliament of India through the **Central Universities Act (2009)**, **Central University of Gujarat (CUG)** operates from its main campus in **Kundhela, Vadodara, Gujarat**, with a statutory mandate focused on integrated and interdisciplinary teaching and research.\n\n- **Academic schools:** CUG organizes undergraduate, postgraduate, and doctoral programmes across **11 schools**: **Applied Material Sciences** (M.Sc. Industrial Chemistry, Ph.D.), **Chemical Sciences** (M.Sc., Ph.D.), **Education** (M.Ed., Ph.D.), **Environment and Sustainable Development** (M.Sc., Ph.D.), **International Studies** (M.A. Politics & International Relations, Ph.D.), **Language, Literature and Culture Studies** (B.A. Hons. with Research in Chinese & German Studies; M.A./Ph.D. in Chinese, Comparative Literature, English, German Studies, Gujarati, and Hindi), **Library and Information Science** (M.Lib.I.Sc., Ph.D.), **Life Sciences** (M.Sc., Ph.D.), **Nano Sciences** (M.Sc., Ph.D.), **National Security Studies** (M.A. Defence & Strategic Studies, Ph.D.), and **Social Sciences** (B.A. Hons. with Research in Social Management; M.A. Economics, Political Science, Social Work, Sociology; Ph.D.).',
        sourceUrls: [
          'https://www.cug.ac.in/about.php',
          'https://www.cug.ac.in/schools.php',
        ],
      },
      {
        headingEn: 'AY 2026–27 NTA CUET UG/PG admissions and Samarth counselling workflow',
        bodyEn:
          'Central University of Gujarat participates in the **National Testing Agency’s Common University Entrance Test (CUET)** as its single-window entrance gateway for both undergraduate and postgraduate admissions.\n\n- **UG & PG admissions (AY 2026–27):** Candidates sit for **NTA CUET UG** (for B.A. Honours with Research programmes) or **NTA CUET PG** (for M.A., M.Sc., M.Ed., and M.Lib.I.Sc. programmes), then complete university registration and counselling via CUG’s **Samarth** admission portal; general admission enquiries are handled via **admission@cug.ac.in**.\n- **Doctoral & international pathways:** Separate **Ph.D. Admission** notifications are published per school alongside Study in India registration links for international applicants.\n\nThis guide provides general educational guidance, not Indian statutory or financial advice — confirm active CUET subject-mapping rules, counselling deadlines, and campus transport/hostel notices directly on cug.ac.in.',
        sourceUrls: [
          'https://www.cug.ac.in/admission.php',
          'https://www.cug.ac.in/about.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Central University of Gujarat’s main campus located?',
        answerEn:
          'Central University of Gujarat’s About page confirms that the university operates from its main campus in Kundhela, Vadodara, Gujarat.',
        sourceUrls: ['https://www.cug.ac.in/about.php'],
      },
      {
        questionEn: 'Which entrance exam does Central University of Gujarat use for UG and PG admission?',
        answerEn:
          'CUG’s Admissions page states that Academic Year 2026–27 undergraduate and postgraduate admissions use the Common University Entrance Test (CUET) conducted by the National Testing Agency (NTA).',
        sourceUrls: ['https://www.cug.ac.in/admission.php'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg'],
    relatedCollegeSlugs: ['central-university-of-gujarat'],
    relatedGuideSlugs: [
      'maharaja-sayajirao-university-of-baroda-admission-guide',
      'gati-shakti-vishwavidyalaya-admission-guide',
    ],
    sources: [
      { label: 'Central University of Gujarat — About CUG (Act 2009 & Kundhela, Vadodara Campus)', url: 'https://www.cug.ac.in/about.php' },
      { label: 'Central University of Gujarat — Academic Schools and Programmes', url: 'https://www.cug.ac.in/schools.php' },
      { label: 'Central University of Gujarat — Admissions (AY 2026–27 NTA CUET UG & PG)', url: 'https://www.cug.ac.in/admission.php' },
    ],
    lastVerified: '2026-12-16',
    keywords: ['Central University of Gujarat Vadodara admission guide', 'CUG Kundhela CUET UG PG'],
  },
];
