import type { Guide } from '@/lib/guides';

/**
 * Wave 41B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,203 -> 4,221 guides)
 * paired with the 18 Wave 41B secular regional city-hub unlocker colleges (1,412 -> 1,430 colleges),
 * unlocking 6 brand-new regional city directories (501 -> 507 published place pages):
 *   - USA (3): Fresno, California
 *   - Europe (9): Bochum & Potsdam, Germany, and Salzburg, Austria
 *   - East & Southeast Asia (3): Petaling Jaya, Malaysia
 *   - India (3): Solapur, Maharashtra
 *
 * Every fact, academic unit, fee, deadline, test policy, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-21 in scratch/wave41b-consolidated-provenance.json (75/75 PASS).
 */
export const WAVE41B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. California State University, Fresno ────────────────────────────────
  {
    slug: 'california-state-university-fresno-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'California State University, Fresno (Fresno State) Admission Guide',
    descriptionEn:
      'Fresno State admissions: founded 1911, eight colleges, 74 bachelor’s & 3 doctoral degrees, Cal State Apply Oct 1–Jan 15 Fall 2027 dates & F-1 steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & classification', value: 'Fresno, California — public R2 doctoral university (founded 1911; ~25,000 students)' },
      { label: 'Eight schools & colleges', value: 'Arts & Humanities, Business, Agriculture, Education, Engineering, Health, Science/Math, Social Sciences' },
      { label: 'Degree portfolio', value: '74 bachelor’s, 49–50 master’s (About & Academic Affairs), Educational Specialist, 3 doctorates, 8 advanced certificates' },
      { label: 'Fall 2027 Cal State Apply', value: 'Oct 1, 2026–Jan 15, 2027 (freshmen, transfer, returning; closed to 2nd baccalaureate)' },
    ],
    sections: [
      {
        headingEn: 'Eight schools and colleges and degree portfolio',
        bodyEn:
          '**California State University, Fresno (Fresno State)**, founded in **1911**, is an R2 doctoral public university serving California’s Central Valley, enrolling nearly **25,000 students** and graduating approximately **6,000** annually.\n\n- **Eight academic units:** **College of Arts and Humanities**, **College of Health and Human Services**, **College of Science and Mathematics**, **College of Social Sciences**, **Craig School of Business**, **Jordan College of Agricultural Sciences and Technology**, **Kremen School of Education and Human Development**, and **Lyles College of Engineering**.\n- **Undergraduate & graduate degrees:** Fresno State’s institutional overview lists **74 bachelor’s degrees**, **49 master’s degrees**, and **three doctoral programs**, while Academic Affairs’ Degrees and Programs hub lists **50 master’s degree programs**, an **Educational Specialist** degree, **Doctorate of Educational Leadership**, **Doctorate of Physical Therapy**, **Doctor of Nursing Practice**, and **8 certificates of advanced study**.',
        sourceUrls: [
          'https://www.fresnostate.edu/about.html',
          'https://www.fresnostate.edu/academics.html',
          'https://academics.fresnostate.edu/degrees-programs/index.html',
        ],
      },
      {
        headingEn: 'Cal State Apply Fall 2027 dates and international pathways',
        bodyEn:
          'Undergraduate applicants apply online via **Cal State Apply** (selecting the **Fall 2027** term, whose cycle opens on August 1).\n\n- **Fall 2027 submission window:** Open **October 1, 2026 to January 15, 2027** for freshmen, transfer, and returning applicants; Fresno State notes Fall 2027 is **not open for second baccalaureate applicants**.\n- **Completion requirement:** All applicants must complete admission requirements by the end of **Spring 2027** (transfer students with Summer 2027 in-progress coursework plan for Spring 2028 instead).\n- **International & financial aid:** International applicants seeking an **F-1 or J-1 visa** follow separate deadlines and steps via **Continuing and Global Education**; Fresno State notes more than **80% of students** receive financial aid.\n\nThis guide provides general educational guidance, not U.S. financial-aid or immigration advice — verify active Cal State Apply dates, residency rules, and programme criteria directly on fresnostate.edu.',
        sourceUrls: [
          'https://studentaffairs.fresnostate.edu/are/index.html',
          'https://www.fresnostate.edu/about.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is Fresno State’s Fall 2027 undergraduate application window?',
        answerEn:
          'Fresno State’s Undergraduate Admissions portal states that Fall 2027 freshmen, transfer, and returning applicants submit applications via Cal State Apply from October 1, 2026 to January 15, 2027, with requirements completed by the end of Spring 2027.',
        sourceUrls: ['https://studentaffairs.fresnostate.edu/are/index.html'],
      },
      {
        questionEn: 'Which doctoral programmes does Fresno State list under Academic Affairs?',
        answerEn:
          'Academic Affairs lists three doctoral degrees—Doctorate of Educational Leadership, Doctorate of Physical Therapy, and Doctor of Nursing Practice—alongside an Educational Specialist degree, master’s programmes, and eight certificates of advanced study.',
        sourceUrls: ['https://academics.fresnostate.edu/degrees-programs/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['california-state-university-fresno'],
    relatedGuideSlugs: ['fresno-city-college-admission-guide', 'clovis-community-college-admission-guide'],
    sources: [
      { label: 'Fresno State — About Us (Founded 1911 & Institutional Scale)', url: 'https://www.fresnostate.edu/about.html' },
      { label: 'Fresno State — Academics (Eight Schools and Colleges)', url: 'https://www.fresnostate.edu/academics.html' },
      { label: 'Fresno State Academic Affairs — Degrees and Programs', url: 'https://academics.fresnostate.edu/degrees-programs/index.html' },
      { label: 'Fresno State — Undergraduate Admissions (Fall 2027 Cycle)', url: 'https://studentaffairs.fresnostate.edu/are/index.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Fresno State admission guide', 'California State University Fresno Cal State Apply Fall 2027'],
  },

  // ── 2. Fresno City College ────────────────────────────────────────────────
  {
    slug: 'fresno-city-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Fresno City College (FCC) Admission Guide',
    descriptionEn:
      'Fresno City College admissions: California’s first community college (1910), nine divisions, Ram Pathways, AA/AS & AAT/AST transfer degrees, USD 46/unit.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founded & campus', value: 'Est. 1910 (first California Community College) — 103-acre Fresno campus, 25,000+ students' },
      { label: 'Degrees & transfer', value: 'Associate in Arts (AA), Associate in Science (AS), guaranteed-transfer AAT/AST & transfer agreements' },
      { label: 'Academic structure', value: 'Nine academic divisions organised across seven Ram Pathways' },
      { label: 'Published fee & aid', value: 'USD 46 per unit; California College Promise Grant fee waivers & USD 88M+ aid (2023–24)' },
    ],
    sections: [
      {
        headingEn: 'Nine academic divisions, Ram Pathways, and university transfer tracks',
        bodyEn:
          '**Fresno City College (FCC)**—established in **1910** as California’s first community college and designated a Hispanic-Serving Institution—serves **25,000+ students** on a **103-acre** campus with 31 buildings and nearly 350 full-time plus 600+ part-time faculty.\n\n- **Degree awards:** Awards **Associate in Arts (AA)**, **Associate in Science (AS)**, career-technical certificates (including 20- to 30-week Career & Technology Center training tracks), and **Associate Degrees for Transfer (AST and AAT)** with guaranteed transfer to four-year institutions, plus transfer agreements to select **University of California** and **California State University** campuses.\n- **Nine divisions:** **Allied Health, Physical Education, and Athletics (APA)**, **Applied Technology (AT)**, **Business Division (BUS)**, **Fine, Performing, and Communication Arts (FPCA)**, **Humanities (HUM)**, **Math, Science, and Engineering (MSE)**, **Social Sciences (SOC)**, **Career & Technology Center (CTC)**, and **Library (LRC)**, grouped into seven **Ram Pathways** (Arts/Communication/Language, Business, Career Tech & Trades, Culture/Education/Society, First Responders, Healthcare & Wellness, STEM).',
        sourceUrls: [
          'https://www.fresnocitycollege.edu/about/index.html',
          'https://www.fresnocitycollege.edu/academics/index.html',
        ],
      },
      {
        headingEn: 'Admissions, USD 46 per-unit fees, and financial aid',
        bodyEn:
          'Students apply online through FCC’s **Admissions & Aid** hub and register for classes on campus or online (including 25-month transfer pathways).\n\n- **Published enrolment fee:** FCC’s Admissions & Aid page lists enrolment fees at **USD 46 per unit**, alongside **California College Promise Grant** fee waivers, need-based grants, merit scholarships, work-study, and student loans.\n- **Aid volume (2023–24):** FCC reports over **USD 88 million** in financial aid and scholarships awarded in 2023–24 (including Promise Grant waivers, grants, scholarships, and loans) and notes its status as the largest feeder institution to Fresno State.\n\nThis guide provides general educational guidance, not California residency or financial-aid advice — verify current resident/non-resident tuition rates, international student procedures, and transfer requirements directly on fresnocitycollege.edu.',
        sourceUrls: ['https://www.fresnocitycollege.edu/admissions-aid/index.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'What transfer degrees does Fresno City College offer?',
        answerEn:
          'Fresno City College offers Associate in Arts (AA), Associate in Science (AS), and Associate Degrees for Transfer (AST and AAT) with guaranteed transfer to four-year institutions, alongside transfer agreements to select University of California and California State University campuses.',
        sourceUrls: [
          'https://www.fresnocitycollege.edu/academics/index.html',
          'https://www.fresnocitycollege.edu/about/index.html',
        ],
      },
      {
        questionEn: 'What per-unit enrolment fee does Fresno City College list?',
        answerEn:
          'FCC’s Admissions & Aid portal lists enrolment fees at USD 46 per unit, with the California College Promise Grant allowing enrolment fees to be waived for eligible students.',
        sourceUrls: ['https://www.fresnocitycollege.edu/admissions-aid/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['fresno-city-college'],
    relatedGuideSlugs: ['california-state-university-fresno-admission-guide', 'clovis-community-college-admission-guide'],
    sources: [
      { label: 'Fresno City College — About FCC (Founded 1910 & Highlights)', url: 'https://www.fresnocitycollege.edu/about/index.html' },
      { label: 'Fresno City College — Academics (Ram Pathways & Nine Divisions)', url: 'https://www.fresnocitycollege.edu/academics/index.html' },
      { label: 'Fresno City College — Admissions & Aid (Fees & 2023–24 Aid)', url: 'https://www.fresnocitycollege.edu/admissions-aid/index.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Fresno City College admission guide', 'FCC Fresno Ram Pathways USD 46 per unit AAT AST'],
  },

  // ── 3. Clovis Community College ───────────────────────────────────────────
  {
    slug: 'clovis-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Clovis Community College (CCC) Admission Guide',
    descriptionEn:
      'Clovis Community College (Fresno, CA) admissions: 39 associate degrees, 32+ CSU/UC transfer degrees, four divisions, online entry & residency rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'District & campuses', value: 'SCCCD (113th CA community college) — Main Campus in Fresno (CA 93730) & Herndon Campus in Clovis' },
      { label: 'Programme scale', value: '600+ classes, 39 Associate Degrees, 45+ Certificates of Achievement, 32+ Transfer Degrees' },
      { label: 'Four academic divisions', value: 'Natural & Health Sciences, Physical & Computational Sciences, Social Sciences, Humanities & Athletics' },
      { label: 'Admissions & dual credit', value: 'Online application under 1 hour; High School Enrichment for grades 10–12' },
    ],
    sections: [
      {
        headingEn: 'Fresno campus, SCCCD network, and four academic divisions',
        bodyEn:
          '**Clovis Community College (CCC)** is California’s **113th community college**, joining Fresno City College, Reedley College, and Madera Community College within the **State Center Community College District (SCCCD)**. Its **Main Campus** sits at **10309 N. Willow Ave., Fresno, CA 93730**, alongside the **Herndon Campus** in Clovis.\n\n- **Degrees & certificates:** Offers **over 600 classes**, **39 Associate Degree Programs**, **over 45 Certificate of Achievement Programs**, and **over 32 Associate Degree for Transfer Programs** to CSU and UC campuses.\n- **Four divisions:** **Natural & Health Sciences** (biology, environmental science, health science, occupational therapy assistant), **Physical & Computational Sciences and Distance Education** (chemistry, computer science, engineering, information systems, mathematics, physics, automation/robotics/mechatronics), **Social Sciences & Dual Enrollment** (accounting, business administration, economics, education, psychology, sociology), and **Humanities and Athletics** (art, communication/journalism, English, film, music, world languages).',
        sourceUrls: [
          'https://www.cloviscollege.edu/about/index.html',
          'https://www.cloviscollege.edu/about/contact.html',
          'https://www.cloviscollege.edu/academics/index.html',
        ],
      },
      {
        headingEn: 'Online admissions, California residency, and High School Enrichment',
        bodyEn:
          'First-semester applicants apply online through **Admissions and Records** (a process CCC notes takes under an hour) and use Academic Counseling and Student Educational Planning (SEP) to map degree or transfer routes.\n\n- **Residency classification:** Under California state law, every applicant and enrolled student must supply information and evidence to determine California residency status for tuition purposes.\n- **High School Enrichment:** Students in **10th, 11th, and 12th grades** can apply to enrol in college courses and earn college credit while still in high school.\n\nThis guide provides general educational guidance, not California residency or financial-aid advice — verify current Steps to Enroll, Cost of Attendance, and international admission rules directly on cloviscollege.edu.',
        sourceUrls: ['https://www.cloviscollege.edu/admissions-and-aid/index.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Clovis Community College’s main campus located?',
        answerEn:
          'Clovis Community College’s Main Campus is located at 10309 N. Willow Ave., Fresno, CA 93730, with a second Herndon Campus at 390 W. Fir Ave., Clovis, CA 93611.',
        sourceUrls: ['https://www.cloviscollege.edu/about/contact.html'],
      },
      {
        questionEn: 'How many transfer degree programmes does Clovis Community College offer?',
        answerEn:
          'CCC lists 39 Associate Degree Programs, over 45 Certificate of Achievement Programs, and over 32 Associate Degree for Transfer Programs to CSU and UC campuses.',
        sourceUrls: ['https://www.cloviscollege.edu/about/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['clovis-community-college'],
    relatedGuideSlugs: ['california-state-university-fresno-admission-guide', 'fresno-city-college-admission-guide'],
    sources: [
      { label: 'Clovis Community College — About Us (SCCCD & Degree Counts)', url: 'https://www.cloviscollege.edu/about/index.html' },
      { label: 'Clovis Community College — Contact Us (Fresno & Clovis Campuses)', url: 'https://www.cloviscollege.edu/about/contact.html' },
      { label: 'Clovis Community College — Academic Resources (Four Divisions)', url: 'https://www.cloviscollege.edu/academics/index.html' },
      { label: 'Clovis Community College — Admissions and Records', url: 'https://www.cloviscollege.edu/admissions-and-aid/index.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Clovis Community College admission guide', 'CCC Fresno CA 93730 SCCCD Associate Degree for Transfer'],
  },

  // ── 4. Ruhr University Bochum (RUB) ───────────────────────────────────────
  {
    slug: 'ruhr-university-bochum-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Ruhr University Bochum (RUB) Admission Guide',
    descriptionEn:
      'Ruhr University Bochum admissions: 37,653 students across 21 faculties, 22 double/joint degrees, 6,739 international students & RUBiss orientation.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Scale & status', value: 'Bochum, Germany — 37,653 students, 6,471 staff, 4.5-sq-km campus, public-law corporation (since 2007)' },
      { label: 'Academic scope', value: '21 faculties spanning humanities, social sciences, natural sciences, engineering, and medicine' },
      { label: 'International profile', value: '6,739 international students, 819 international PhD/visiting researchers, 22 double/joint degrees' },
      { label: 'Student support', value: 'International Office advising, counselling teams & RUBiss pre-semester orientation days' },
    ],
    sections: [
      {
        headingEn: '21 faculties, research scale, and international partnerships',
        bodyEn:
          '**Ruhr University Bochum (RUB)** is one of Germany’s largest public research universities (holding legal status as a corporation under public law since 1 January 2007), enrolling **37,653 students** with **6,471 staff** on a **4.5-square-kilometre** campus.\n\n- **Disciplinary breadth:** **21 faculties** cover the full university spectrum across **humanities and social sciences**, **natural sciences**, **engineering**, and **medicine**, supported by **22 double and joint degrees** and **300+ international institutional partnerships**.\n- **Research output:** RUB reports **EUR 797 million** in total 2024 funds (including **EUR 187 million** in third-party funding), **11 Collaborative Research Centres and Transregios** (lead university for 8), and **36 ERC projects**, alongside **6,739 international students** and **819 international PhD students and visiting researchers**.',
        sourceUrls: [
          'https://uni.ruhr-uni-bochum.de/en/facts-and-figures',
          'https://einrichtungen.ruhr-uni-bochum.de/en',
        ],
      },
      {
        headingEn: 'Prospective student orientation and international student services',
        bodyEn:
          'RUB’s English-language prospective-student portal connects domestic and international applicants to programme catalogues, counselling, financing, accommodation, and onboarding.\n\n- **First-semester onboarding:** Newly enrolled students access orientation courses, specialised study-counselling teams, and the central university course catalogue.\n- **International Office & RUBiss:** The **International Office** advises international degree-seeking applicants on German study entry, while **RUBiss (RUB - international student services)** organises orientation days before each semester begins.\n\nThis guide provides general educational guidance, not German immigration or statutory admission advice — verify degree-specific entry criteria, language proofs, and semester deadlines directly on ruhr-uni-bochum.de.',
        sourceUrls: [
          'https://studium.ruhr-uni-bochum.de/en/offers-prospective-students',
          'https://studium.ruhr-uni-bochum.de/en/studying-rub',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many students and faculties does Ruhr University Bochum have?',
        answerEn:
          'RUB’s Facts and Figures page reports 37,653 enrolled students (including 6,739 international students) across 21 faculties, plus 22 double and joint degree programmes.',
        sourceUrls: ['https://uni.ruhr-uni-bochum.de/en/facts-and-figures'],
      },
      {
        questionEn: 'Which offices support new international students at RUB?',
        answerEn:
          'The International Office advises prospective international students on studying in Germany, and RUBiss (RUB - international student services) organises orientation days before the semester starts.',
        sourceUrls: [
          'https://studium.ruhr-uni-bochum.de/en/offers-prospective-students',
          'https://studium.ruhr-uni-bochum.de/en/studying-rub',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['ruhr-university-bochum'],
    relatedGuideSlugs: ['bochum-university-of-applied-sciences-admission-guide', 'georg-agricola-university-of-applied-sciences-admission-guide'],
    sources: [
      { label: 'RUB — Facts and Figures (Students, Faculties & Research)', url: 'https://uni.ruhr-uni-bochum.de/en/facts-and-figures' },
      { label: 'RUB — Institutions & Disciplinary Spectrum', url: 'https://einrichtungen.ruhr-uni-bochum.de/en' },
      { label: 'RUB — Offers for Prospective Students', url: 'https://studium.ruhr-uni-bochum.de/en/offers-prospective-students' },
      { label: 'RUB — Studying at RUB & RUBiss Orientation', url: 'https://studium.ruhr-uni-bochum.de/en/studying-rub' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Ruhr University Bochum admission guide', 'RUB Germany 21 faculties RUBiss international students'],
  },

  // ── 5. Bochum University of Applied Sciences ──────────────────────────────
  {
    slug: 'bochum-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Bochum University of Applied Sciences Admission Guide',
    descriptionEn:
      'Bochum UAS (Hochschule Bochum) admissions: 36 Bachelor’s & 27 Master’s across 8 departments, 3 campuses, NC vs non-NC counts & International Office.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Locations', value: 'Central Campus Bochum (39 programmes), Health Campus Bochum (20), Velbert / Heiligenhaus (5)' },
      { label: 'Degree portfolio', value: '36 Bachelor’s and 27 Master’s degrees across 8 academic departments' },
      { label: 'Admission modes', value: '23 NC-restricted (15 Bachelor’s, 8 Master’s) & 40 non-NC (21 Bachelor’s, 19 Master’s)' },
      { label: 'Semester starts', value: '59 Winter-semester starts (35 Bachelor’s, 24 Master’s) & 22 Summer starts (5 B, 17 M)' },
    ],
    sections: [
      {
        headingEn: 'Eight departments and three campus locations',
        bodyEn:
          '**Bochum University of Applied Sciences (Hochschule Bochum)** lists **36 Bachelor’s** and **27 Master’s** programmes across **Central Campus Bochum** (39), **Health Campus Bochum** (20), and **Velbert / Heiligenhaus** (5).\n\n- **Eight departments:** **Department of Architecture** (3 programmes), **Department of Business and Management** (11), **Department of Civil and Environmental Engineering** (9), **Department of Electrical Engineering and Computer Science** (12), **Department of Geodesy** (3), **Department of Health Sciences** (9), **Department of Mechatronics and Mechanical Engineering** (5), and **Department of Nursing, Midwifery and Therapy Sciences** (11).\n- **Study durations:** Standard programme lengths range from **6 to 9 semesters** for Bachelor’s tracks (including dual and VERBUND models) and **2 to 6 semesters** for Master’s tracks.',
        sourceUrls: [
          'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/',
          'https://www.hochschule-bochum.de/en/studies/study-programmes/bachelors-degree/',
          'https://www.hochschule-bochum.de/en/studies/study-programmes/masters-degree/',
        ],
      },
      {
        headingEn: 'NC vs non-NC admission modes and international degree-seeking guidance',
        bodyEn:
          'Hochschule Bochum distinguishes restricted-admission (**NC**) and open (**non-NC**) intakes across both degree levels.\n\n- **Admission split:** **23 programmes** carry an admission restriction (NC: 15 Bachelor’s, 8 Master’s) and **40 programmes** operate without admission restriction (non-NC: 21 Bachelor’s, 19 Master’s); **59** allow Winter-semester entry and **22** allow Summer-semester entry (17 of them Master’s tracks).\n- **International applicants:** The **International Office** guides international degree-seeking students from degree selection through application, enrolment, and arrival, while one- to two-semester exchange visitors follow a separate exchange workflow.\n\nThis guide provides general educational guidance, not German immigration or statutory admission advice — check active application windows and language requirements per programme directly on hochschule-bochum.de.',
        sourceUrls: [
          'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/',
          'https://www.hochschule-bochum.de/en/international/studying-at-bo-uas/international-applicants/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many Bachelor’s and Master’s programmes does Hochschule Bochum list?',
        answerEn:
          'The Studies Overview lists 36 Bachelor’s and 27 Master’s programmes across eight departments and three campus locations (Central Campus Bochum, Health Campus Bochum, and Velbert / Heiligenhaus).',
        sourceUrls: ['https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/'],
      },
      {
        questionEn: 'Are all degree programmes at Bochum University of Applied Sciences NC-restricted?',
        answerEn:
          'No. Hochschule Bochum lists 23 programmes with admission restriction (NC) and 40 programmes without admission restriction (non-NC).',
        sourceUrls: ['https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['bochum-university-of-applied-sciences'],
    relatedGuideSlugs: ['ruhr-university-bochum-admission-guide', 'georg-agricola-university-of-applied-sciences-admission-guide'],
    sources: [
      { label: 'Hochschule Bochum — Studies Overview (8 Departments)', url: 'https://www.hochschule-bochum.de/en/studies/study-programmes/studies-overview/' },
      { label: 'Hochschule Bochum — Bachelor’s Degree Programmes', url: 'https://www.hochschule-bochum.de/en/studies/study-programmes/bachelors-degree/' },
      { label: 'Hochschule Bochum — Master’s Degree Programmes', url: 'https://www.hochschule-bochum.de/en/studies/study-programmes/masters-degree/' },
      { label: 'Hochschule Bochum — International Degree Seeking Students', url: 'https://www.hochschule-bochum.de/en/international/studying-at-bo-uas/international-applicants/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Bochum University of Applied Sciences admission guide', 'Hochschule Bochum 8 departments NC non-NC'],
  },

  // ── 6. Georg Agricola University of Applied Sciences (THGA) ───────────────
  {
    slug: 'georg-agricola-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Georg Agricola University of Applied Sciences (THGA) Admission Guide',
    descriptionEn:
      'THGA Bochum admissions: 9 tuition-free engineering Bachelor’s (no numerus clausus) & 7 Master’s degrees, meine.thga.de enrolment & Summer 2027 dates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Status & location', value: 'State-recognised university of DMT-LB — Herner Straße 45, 44787 Bochum, Germany' },
      { label: 'Degrees & tuition', value: '9 Bachelor’s (no tuition fees, no numerus clausus) & 7 Master’s programmes' },
      { label: 'English-taught Master’s', value: 'Georesource Engineering taught largely in English; international Material Engineering & Conservation Science Master’s' },
      { label: 'Portal & 2027 dates', value: 'meine.thga.de — Summer 2027 enrolment 16 Nov 2026–28 Feb 2027 (starts 1 Mar 2027)' },
    ],
    sections: [
      {
        headingEn: 'Nine open-enrolment Bachelor’s and seven Master’s engineering programmes',
        bodyEn:
          '**Georg Agricola University of Applied Sciences (THGA)** is a state-recognised university of the **DMT Society for Teaching and Education (DMT-LB)** in **Bochum**.\n\n- **Nine Bachelor’s degrees:** THGA states that it charges **no tuition fees** and has **no Numerus Clausus**—applicants meeting admission requirements can enrol directly in tracks including Applied Material Sciences, Mechanical Engineering, Electrical Engineering, Computer Engineering, Geotechnical Engineering and Applied Geology, and Mineral Resource Extracting and Recycling.\n- **Seven Master’s degrees:** Specialised postgraduate tracks include Electrical Engineering and Information Technology, Mechanical Engineering, Process and Environmental Engineering, **Material Engineering and Conservation Science** (international Master’s), and **Georesource Engineering** (noted as **taught largely in English**).',
        sourceUrls: [
          'https://www.thga.de/en/imprint-1',
          'https://www.thga.de/en/degree-programs/bachelor/overview',
          'https://www.thga.de/en/degree-programs/overview',
        ],
      },
      {
        headingEn: 'Direct enrolment via meine.thga.de and 2027 semester calendar',
        bodyEn:
          'Both Bachelor’s and Master’s candidates register online via **meine.thga.de**.\n\n- **Published enrolment timelines:** Registration typically opens **early May** for the winter semester and **mid-November** for the summer semester; for **Summer semester 2027**, enrolment runs **16 November 2026 to 28 February 2027** (semester starts **1 March 2027**, lectures **30 March–17 July 2027**). **Winter semester 2027/28** runs **1 September 2027 to 29 February 2028** (lectures **27 September 2027–5 February 2028**).\n- **Programme exceptions:** **Operational Safety Management** and international applicants for **Material Engineering and Conservation Science** follow separate deadlines published on their respective programme pages.\n\nThis guide provides general educational guidance, not German immigration or statutory admission advice — verify current admission requirements, language rules, and semester contribution fees directly on thga.de.',
        sourceUrls: [
          'https://www.thga.de/en/degree-programs/before-you-study/enrolment-procedure',
          'https://www.thga.de/en/international-matters/degree-seeking-students/dates-and-deadlines',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does THGA charge tuition fees or apply Numerus Clausus for Bachelor’s degrees?',
        answerEn:
          'THGA’s Bachelor Program Overview states that the university does not charge tuition fees and does not have a Numerus Clausus process; applicants who meet admission requirements can enrol directly via meine.thga.de.',
        sourceUrls: [
          'https://www.thga.de/en/degree-programs/bachelor/overview',
          'https://www.thga.de/en/degree-programs/before-you-study/enrolment-procedure',
        ],
      },
      {
        questionEn: 'Which THGA Master’s programme is highlighted as largely English-taught?',
        answerEn:
          'THGA’s Master Program Overview notes that Georesource Engineering combines engineering and geoscientific expertise and is taught largely in English.',
        sourceUrls: ['https://www.thga.de/en/degree-programs/overview'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['georg-agricola-university-of-applied-sciences'],
    relatedGuideSlugs: ['ruhr-university-bochum-admission-guide', 'bochum-university-of-applied-sciences-admission-guide'],
    sources: [
      { label: 'THGA — Imprint (DMT-LB State-Recognised University)', url: 'https://www.thga.de/en/imprint-1' },
      { label: 'THGA — Bachelor Program Overview', url: 'https://www.thga.de/en/degree-programs/bachelor/overview' },
      { label: 'THGA — Master Program Overview', url: 'https://www.thga.de/en/degree-programs/overview' },
      { label: 'THGA — Enrolment Procedure (meine.thga.de)', url: 'https://www.thga.de/en/degree-programs/before-you-study/enrolment-procedure' },
      { label: 'THGA — Important Dates and Deadlines', url: 'https://www.thga.de/en/international-matters/degree-seeking-students/dates-and-deadlines' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['THGA Bochum admission guide', 'Georg Agricola University of Applied Sciences meine.thga.de'],
  },

  // ── 7. University of Potsdam ──────────────────────────────────────────────
  {
    slug: 'university-of-potsdam-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Potsdam Admission Guide',
    descriptionEn:
      'University of Potsdam admissions: seven faculties (incl. joint Health Sciences) across three campuses, tuition-free degrees, NC, Abitur & vocational entry.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Three Potsdam campuses', value: 'Am Neuen Palais (Arts), Golm (Science & Human Sciences), Griebnitzsee (Law, Econ/Soc, Digital Eng)' },
      { label: 'Quality & tuition', value: 'System-accredited since 2012; study programmes free of charge (except select continuing education)' },
      { label: 'Degree routes', value: 'Single/double Bachelor’s, Master’s, Teacher Training, First State Exam in Law & Doctoral' },
      { label: 'Entry pathways', value: 'NC Bachelor’s/Law, Master’s, doctoral enrolment, international & vocationally qualified routes' },
    ],
    sections: [
      {
        headingEn: 'Seven faculties across three Potsdam campuses and joint health collaboration',
        bodyEn:
          'The **University of Potsdam**—system-accredited since **2012**—operates across three locations in Potsdam and states that **all study programmes are free of charge** except a few continuing-education courses.\n\n- **Am Neuen Palais:** Home to the **Faculty of Arts** (interdisciplinary cultural studies).\n- **Golm:** Home to the **Faculty of Science** (mathematics and natural sciences) and **Faculty of Human Sciences**.\n- **Griebnitzsee:** Home to the **Faculty of Economics and Social Sciences**, the **Law Faculty** (including a French-law programme component alongside the **First State Examination in Law** and Bachelor of Law), and the **Faculty of Digital Engineering**.\n- **Joint Faculty of Health Sciences:** Operated jointly by the Brandenburg University of Technology Cottbus-Senftenberg, the Brandenburg Medical School Theodor Fontane, and the University of Potsdam.',
        sourceUrls: [
          'https://www.uni-potsdam.de/en/up-in-portrait/faculties',
          'https://www.uni-potsdam.de/en/studium/what-to-study/overview',
        ],
      },
      {
        headingEn: 'Application, Abitur, Numerus Clausus, and international routes',
        bodyEn:
          'The University of Potsdam’s **Application & Enrollment Overview** separates entry workflows by degree level and applicant background.\n\n- **Undergraduate & Law:** Covers **Numerus Clausus (NC)** restricted Bachelor’s and **First State Examination in Law** applications, single- and double-degree Bachelor’s options, teacher-training tracks, and **vocationally qualified entry** for applicants without a German university entry qualification (**Abitur**).\n- **Postgraduate, Doctoral & International:** Provides dedicated Master’s application rules, doctoral enrolment workflows, entrance-examination guidance, and specific requirements for prospective international students.\n\nThis guide provides general educational guidance, not German immigration or statutory admission advice — verify active NC deadlines, semester fees, and language requirements directly on uni-potsdam.de.',
        sourceUrls: ['https://www.uni-potsdam.de/en/studium/application-enrollment/overview'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Potsdam charge tuition fees for regular degree programmes?',
        answerEn:
          'The University of Potsdam’s What to Study overview states that all study programmes are free of charge, with the exception of a few continuing-education courses.',
        sourceUrls: ['https://www.uni-potsdam.de/en/studium/what-to-study/overview'],
      },
      {
        questionEn: 'How are the University of Potsdam’s faculties organised across its locations?',
        answerEn:
          'Am Neuen Palais houses the Faculty of Arts; Golm houses the Faculty of Science and Faculty of Human Sciences; Griebnitzsee houses the Faculty of Economics and Social Sciences, Law Faculty, and Faculty of Digital Engineering; and the University of Potsdam also participates in the joint Faculty of Health Sciences.',
        sourceUrls: ['https://www.uni-potsdam.de/en/up-in-portrait/faculties'],
      },
    ],
    relatedExamSlugs: ['german-abitur'],
    relatedCollegeSlugs: ['university-of-potsdam'],
    relatedGuideSlugs: ['university-of-applied-sciences-potsdam-admission-guide', 'film-university-babelsberg-konrad-wolf-admission-guide'],
    sources: [
      { label: 'University of Potsdam — Faculties & Three Campuses', url: 'https://www.uni-potsdam.de/en/up-in-portrait/faculties' },
      { label: 'University of Potsdam — What to Study Overview', url: 'https://www.uni-potsdam.de/en/studium/what-to-study/overview' },
      { label: 'University of Potsdam — Application & Enrollment Overview', url: 'https://www.uni-potsdam.de/en/studium/application-enrollment/overview' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Potsdam admission guide', 'Potsdam 7 faculties Golm Griebnitzsee Abitur NC'],
  },

  // ── 8. University of Applied Sciences Potsdam (FH Potsdam) ────────────────
  {
    slug: 'university-of-applied-sciences-potsdam-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Applied Sciences Potsdam (FH Potsdam) Admission Guide',
    descriptionEn:
      'FH Potsdam admissions: ~3,600 students across 5 departments, 21 Bachelor’s & 12 Master’s degrees, MyCampus portal, German/bilingual tracks & lottery.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Scale', value: 'Potsdam, Germany — around 3,600 students supervised by 100+ professors' },
      { label: 'Five departments', value: 'Social & Educational Sciences, CITY | BUILDING | CULTURE, Civil Engineering, Design, Information Sciences' },
      { label: 'Degree portfolio', value: '21 Bachelor’s & 12 Master’s (full-time, part-time, blended, dual); primarily German (Design MA German/English)' },
      { label: 'Portal & lottery', value: 'MyCampus portal; vacant-seat lottery from Sep (Winter) / Mar (Summer); service deferrals' },
    ],
    sections: [
      {
        headingEn: 'Five departments and practice-oriented degree formats',
        bodyEn:
          '**University of Applied Sciences Potsdam (FH Potsdam)** enrols around **3,600 students** supervised by **more than 100 professors** across **five departments**.\n\n- **Five departments:** **Social and Educational Sciences Department** (9 programmes), **CITY | BUILDING | CULTURE Department** (6), **Civil Engineering Department** (7), **Design Department** (6), and **Information Sciences Department** (5).\n- **Degree & study formats:** Offers **21 Bachelor’s** and **12 Master’s** degrees across full-time (30), part-time (14), blended-learning (6), dual-study (5), and continuing-education (1) tracks; published entries in the programme finder list **German** as the primary teaching language, with **Design (MA)** listed in **German and English**.',
        sourceUrls: [
          'https://www.fh-potsdam.de/en/study-further-education/departments',
          'https://www.fh-potsdam.de/en/study-further-education/degree-programmes',
        ],
      },
      {
        headingEn: 'MyCampus applications, deadlines, waiting semester, and lottery procedure',
        bodyEn:
          'Applicants apply online through FH Potsdam’s **MyCampus** portal under programme-specific calendars.\n\n- **Sample published windows:** The degree finder lists **15 May–15 July** for restricted-admission Winter Bachelor’s tracks such as Architecture and Urban Design (BA) and Arts Management and Cultural Work (BA), **15 May–15 June** for Architecture and Urban Design (MA), and **15 June–30 August** for open-admission Archival Studies (BA).\n- **Lottery & service deferrals:** If seats remain vacant after regular allocation, FH Potsdam runs a **lottery procedure** announced in MyCampus from **September** (Winter) and **March** (Summer). Applicants entering volunteer, aid, or eligible family-care service can hold an admission offer in MyCampus for the following year.\n\nThis guide provides general educational guidance, not German immigration or statutory admission advice — confirm active deadlines, contributions, and German-language requirements directly on fh-potsdam.de.',
        sourceUrls: [
          'https://www.fh-potsdam.de/en/study-further-education/application',
          'https://www.fh-potsdam.de/en/study-further-education/degree-programmes',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does FH Potsdam’s lottery procedure for vacant places work?',
        answerEn:
          'When places remain open after main allocation, FH Potsdam announces a lottery procedure in MyCampus from September (Winter semester) and March (Summer semester) for applicants without an offer or who have not yet applied.',
        sourceUrls: ['https://www.fh-potsdam.de/en/study-further-education/application'],
      },
      {
        questionEn: 'How many departments and degrees does FH Potsdam offer?',
        answerEn:
          'FH Potsdam operates five departments offering 21 Bachelor’s and 12 Master’s degree programmes across full-time, part-time, blended, and dual-study modes.',
        sourceUrls: [
          'https://www.fh-potsdam.de/en/study-further-education/departments',
          'https://www.fh-potsdam.de/en/study-further-education/degree-programmes',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-applied-sciences-potsdam'],
    relatedGuideSlugs: ['university-of-potsdam-admission-guide', 'film-university-babelsberg-konrad-wolf-admission-guide'],
    sources: [
      { label: 'FH Potsdam — Five Departments', url: 'https://www.fh-potsdam.de/en/study-further-education/departments' },
      { label: 'FH Potsdam — Degree Programmes & Deadlines', url: 'https://www.fh-potsdam.de/en/study-further-education/degree-programmes' },
      { label: 'FH Potsdam — Application, MyCampus & Lottery Procedure', url: 'https://www.fh-potsdam.de/en/study-further-education/application' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['FH Potsdam admission guide', 'University of Applied Sciences Potsdam MyCampus lottery'],
  },

  // ── 9. Film University Babelsberg KONRAD WOLF ─────────────────────────────
  {
    slug: 'film-university-babelsberg-konrad-wolf-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Film University Babelsberg KONRAD WOLF Admission Guide',
    descriptionEn:
      'Film University Babelsberg (Potsdam) admissions: Germany’s only film university (1954), 11 Bachelor’s & 12 Master’s tracks, PrepClass & single-offer rule.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & location', value: 'Babelsberg, Potsdam — Germany’s only university dedicated exclusively to film (since 1954)' },
      { label: 'Bachelor’s (11 tracks)', value: 'Acting, Animation, Cinematography, Digital Media Culture, Directing, Editing, Production, Screenwriting, Set Design, Sound Design, Visual Effects' },
      { label: 'Master’s (12 tracks) & PhD', value: 'Creative Technologies, Film Heritage, Film Music, Media Studies, Directing, Cinematography, Meisterschüler, PhD & PrepClass' },
      { label: 'Selection rule', value: 'Online portal; once-per-period eligibility assessment; multiple applications allowed, max 1 offer' },
    ],
    sections: [
      {
        headingEn: 'Dedicated film university and Bachelor’s/Master’s portfolio',
        bodyEn:
          '**Film University Babelsberg KONRAD WOLF** has operated in the Babelsberg media hub of **Potsdam** since **1954** and describes itself as Germany’s only university dedicated exclusively to film, combining artistic practice with audiovisual media research across **Bachelor’s, Master’s, Meisterschüler, and PhD** programmes.\n\n- **11 Bachelor’s programmes:** **Acting**, **Animation**, **Cinematography**, **Digital Media Culture**, **Directing**, **Editing**, **Production**, **Screenwriting/Dramaturgy**, **Set Design**, **Sound Design for Audiovisual Media**, and **Visual Effects & Virtual Productions**.\n- **12 Master’s programmes & PrepClass:** Covers **Cinematography**, **Creative Technologies**, **Directing**, **Direction for Animation**, **Editing**, **Film Heritage**, **Film Music**, **Media Studies**, **Production**, **Screenwriting / Dramaturgy**, **Set / Production Design**, and **Sound Design for audiovisual media**, plus **Filmuni Summer School** and **PrepClass**.',
        sourceUrls: [
          'https://www.filmuniversitaet.de/en/about-us/about-us',
          'https://www.filmuniversitaet.de/en/studies/study-programs/bachelor-programs',
          'https://www.filmuniversitaet.de/en/studies/application',
        ],
      },
      {
        headingEn: 'Online portal, admission tests, and single-programme offer rule',
        bodyEn:
          'All domestic and international applicants apply via the **Film University’s online application portal**.\n\n- **Eligibility assessment:** Conducted **only once per application period**; each degree programme sets its own portfolio, creative task, and admission-test requirements.\n- **Multiple applications, single admission:** Applicants may apply to **several degree programmes**, but if they pass admission tests for more than one programme, they will be **admitted to only one programme**.\n- **Foreign certificates:** Separate portal sections cover application deadlines, administration fees, admission criteria, and applying with foreign certificates.\n\nThis guide provides general educational guidance, not German immigration or artistic-assessment advice — verify programme-specific deadlines, portfolio briefs, and language criteria directly on filmuniversitaet.de.',
        sourceUrls: ['https://www.filmuniversitaet.de/en/studies/application'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can applicants apply to more than one degree at Film University Babelsberg?',
        answerEn:
          'Yes. You may apply for several degree programmes if you meet each programme’s requirements, but the Application page notes that if you pass admission tests for multiple programmes, you will be admitted to only one.',
        sourceUrls: ['https://www.filmuniversitaet.de/en/studies/application'],
      },
      {
        questionEn: 'How many Bachelor’s programmes does Film University Babelsberg offer?',
        answerEn:
          'The Bachelor Programs page lists 11 undergraduate tracks spanning Acting, Animation, Cinematography, Digital Media Culture, Directing, Editing, Production, Screenwriting/Dramaturgy, Set Design, Sound Design for Audiovisual Media, and Visual Effects & Virtual Productions.',
        sourceUrls: ['https://www.filmuniversitaet.de/en/studies/study-programs/bachelor-programs'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['film-university-babelsberg-konrad-wolf'],
    relatedGuideSlugs: ['university-of-potsdam-admission-guide', 'university-of-applied-sciences-potsdam-admission-guide'],
    sources: [
      { label: 'Film University Babelsberg — About Us (Since 1954)', url: 'https://www.filmuniversitaet.de/en/about-us/about-us' },
      { label: 'Film University Babelsberg — Bachelor Programs', url: 'https://www.filmuniversitaet.de/en/studies/study-programs/bachelor-programs' },
      { label: 'Film University Babelsberg — Application Portal & Rules', url: 'https://www.filmuniversitaet.de/en/studies/application' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Film University Babelsberg admission guide', 'Filmuniversitaet Konrad Wolf Potsdam Bachelor Master'],
  },

  // ── 10. Paris Lodron University of Salzburg (PLUS) ────────────────────────
  {
    slug: 'paris-lodron-university-of-salzburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Paris Lodron University of Salzburg (PLUS) Admission Guide',
    descriptionEn:
      'University of Salzburg (PLUS) admissions: founded 1622 (re-opened 1962), 6 faculties & 34 departments, Bachelor’s/Master’s/Doctoral & Teacher Training.',
    readMinutes: 4,
    keyFacts: [
      { label: 'History & campus', value: 'Founded 1622, re-opened 1962 — Kapitelgasse 4-6, 5020 Salzburg (Salzburg’s largest university)' },
      { label: 'Academic scale', value: 'Six faculties and 34 departments' },
      { label: 'Secular faculties mapped', value: 'Arts & Humanities (7 depts), Digital & Analytical Sciences (4), Law/Business/Econ (7), Natural & Life Sciences (6), Social Sciences (6)' },
      { label: 'Degree levels', value: 'Bachelor’s, Master’s, Diploma, Doctoral, non-degree & 26-subject Teacher’s Training' },
    ],
    sections: [
      {
        headingEn: 'Six-faculty structure and 34 departments in Salzburg',
        bodyEn:
          'Founded in **1622** and re-opened in **1962**, the **Paris Lodron University of Salzburg (PLUS)** is the largest higher-education institution in Salzburg (Kapitelgasse 4-6, 5020 Salzburg), organised across **six faculties and 34 departments**.\n\n- **Mapped secular faculties:** **Faculty of Arts and Humanities** (7 departments), **Faculty of Digital and Analytical Sciences** (4 departments), **Faculty of Law, Business and Economics** (7 departments), **Faculty of Natural and Life Sciences** (6 departments), and **Faculty of Social Sciences** (6 departments).\n- **Degree breadth:** Offers **Bachelor’s**, **Master’s**, **Diploma**, and **Doctoral** degrees, non-degree and university training courses, and a comprehensive **Teacher’s Training Programme** allowing students to combine subjects from a pool of **26 subjects**.',
        sourceUrls: [
          'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en',
          'https://www.plus.ac.at/studium/studienangebot/?lang=en',
        ],
      },
      {
        headingEn: 'Choice of studies, enrolment documentation, and Office of Admissions',
        bodyEn:
          'Prospective students use PLUS’s **Choice of Studies and Enrolment** hub for an overview of all study programmes, general enrolment information, required documents, and contact points for studying in Salzburg.\n\n- **Admissions guidance:** PLUS’s Study Programmes page directs questions concerning its study programmes to the **Office of Admissions**, and points to its study folder for curricula, modes of study, enrolment steps, and practical living guidance in Salzburg.\n\nThis guide provides general educational guidance, not Austrian immigration or statutory admission advice — confirm active enrolment windows, tuition or student-union fees, and credential requirements directly on plus.ac.at.',
        sourceUrls: [
          'https://www.plus.ac.at/studium/vor-dem-studium-3/?lang=en',
          'https://www.plus.ac.at/studium/studienangebot/?lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many faculties and departments operate at the University of Salzburg?',
        answerEn:
          'The University of Salzburg (PLUS) operates six faculties comprising 34 departments, offering Bachelor’s, Master’s, Diploma, Doctoral, and Teacher’s Training programmes.',
        sourceUrls: [
          'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en',
          'https://www.plus.ac.at/studium/studienangebot/?lang=en',
        ],
      },
      {
        questionEn: 'How many subjects are offered in PLUS’s Teacher’s Training Programme?',
        answerEn:
          'PLUS’s Study Programmes overview states that its Teacher’s Training Programme allows students to combine subjects freely across a range of 26 subjects.',
        sourceUrls: ['https://www.plus.ac.at/studium/studienangebot/?lang=en'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['paris-lodron-university-of-salzburg'],
    relatedGuideSlugs: ['mozarteum-university-salzburg-admission-guide', 'paracelsus-medical-private-university-admission-guide'],
    sources: [
      { label: 'PLUS Salzburg — Faculties (6 Faculties, 34 Departments)', url: 'https://www.plus.ac.at/the-university-of-salzburg/faculties/?lang=en' },
      { label: 'PLUS Salzburg — Study Programmes & Teacher Training', url: 'https://www.plus.ac.at/studium/studienangebot/?lang=en' },
      { label: 'PLUS Salzburg — Choice of Studies and Enrolment', url: 'https://www.plus.ac.at/studium/vor-dem-studium-3/?lang=en' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Salzburg PLUS admission guide', 'Paris Lodron University of Salzburg Austria faculties'],
  },

  // ── 11. Mozarteum University Salzburg ─────────────────────────────────────
  {
    slug: 'mozarteum-university-salzburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Mozarteum University Salzburg Admission Guide',
    descriptionEn:
      'Mozarteum University Salzburg admissions: 16 music, performing arts & fine arts departments across Salzburg & Innsbruck, plus 2026/27 & Summer 2027 dates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Focus & campuses', value: 'Public arts & music university — Salzburg with additional departments in Innsbruck' },
      { label: '16 departments + prep', value: 'Instrumental/Vocal/Conducting/Composition, Early Music, Opera, Fine Arts, Scenography, Orff & Thomas Bernhard Institutes' },
      { label: 'Winter 2026/27 dates', value: 'Semester 1 Oct 2026–28 Feb 2027; general admission 6 Jul–5 Sep 2026; continuation by 31 Oct 2026' },
      { label: 'Summer 2027 dates', value: 'Semester 1 Mar–30 Sep 2027; general admission 7 Jan–5 Feb 2027; teaching 1 Mar–30 Jun 2027' },
    ],
    sections: [
      {
        headingEn: '16 artistic and academic departments in Salzburg and Innsbruck',
        bodyEn:
          '**Mozarteum University Salzburg** offers conservatory and university-level training across music, theatre, fine arts, design, and arts education through **16 departments** plus **Pre-College Salzburg**.\n\n- **Music & musicology:** **Early Music**, **Brass, Wind & Percussion Studies**, **Conducting, Choir Conducting & Wind Orchestra Conducting**, **Vocal Studies**, **Composition & Music Theory**, **String Studies**, **Keyboard Studies**, and **Musicology**.\n- **Performing arts, design & arts education:** **Opera & Music Theater**, **Thomas Bernhard Institute**, **Scenography**, **Fine Arts & Design Salzburg**, **Fine Arts & Design [Bildnerische] Innsbruck**, **Music Education Salzburg**, **Music Education Innsbruck**, and **Elemental Music & Dance Education - Orff Institute**.',
        sourceUrls: [
          'https://www.moz.ac.at/en/study',
          'https://www.moz.ac.at/en/study/departments',
        ],
      },
      {
        headingEn: 'Published 2026/27 and Summer 2027 admission and semester dates',
        bodyEn:
          'Mozarteum publishes fixed semester calendars covering admission, continuation reporting, and course registration.\n\n- **Winter semester 2026/27:** Semester runs **1 October 2026 to 28 February 2027**; general admission **6 July–5 September 2026**; continuation reporting closes **31 October 2026**; course registration **8–30 September 2026**; semester break **1–28 February 2027**.\n- **Summer semester 2027:** Semester runs **1 March to 30 September 2027**; general admission **7 January–5 February 2027**; continuation reporting **7 January–31 March 2027**; class registration **1–25 February 2027**; teaching **1 March–30 June 2027**.\n\nThis guide provides general educational guidance, not Austrian immigration or audition advice — confirm programme-specific entrance-exam registration deadlines, audition repertoire, and language requirements directly on moz.ac.at.',
        sourceUrls: ['https://www.moz.ac.at/en/study/semester-dates'],
      },
    ],
    faqs: [
      {
        questionEn: 'When is Mozarteum University’s Summer 2027 general admission period?',
        answerEn:
          'Mozarteum’s Semester Dates page lists the Summer semester 2027 general admission period as 7 January 2027 to 5 February 2027, with teaching from 1 March to 30 June 2027.',
        sourceUrls: ['https://www.moz.ac.at/en/study/semester-dates'],
      },
      {
        questionEn: 'Does Mozarteum University operate departments outside Salzburg?',
        answerEn:
          'Yes. Alongside its Salzburg departments and Pre-College Salzburg, the Departments page lists Fine Arts & Design [Bildnerische] Innsbruck and Music Education Innsbruck.',
        sourceUrls: ['https://www.moz.ac.at/en/study/departments'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['mozarteum-university-salzburg'],
    relatedGuideSlugs: ['paris-lodron-university-of-salzburg-admission-guide', 'paracelsus-medical-private-university-admission-guide'],
    sources: [
      { label: 'Mozarteum University — Studies Overview', url: 'https://www.moz.ac.at/en/study' },
      { label: 'Mozarteum University — Departments', url: 'https://www.moz.ac.at/en/study/departments' },
      { label: 'Mozarteum University — Semester Dates & Deadlines', url: 'https://www.moz.ac.at/en/study/semester-dates' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Mozarteum University Salzburg admission guide', 'Mozarteum Austria semester dates 2027 departments'],
  },

  // ── 12. Paracelsus Medical Private University (PMU) ───────────────────────
  {
    slug: 'paracelsus-medical-private-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Paracelsus Medical Private University (PMU) Admission Guide',
    descriptionEn:
      'PMU Salzburg admissions: founded 2002, 2,050 students, Human Medicine, Pharmacy, Nursing Science, Public Health & Ph.D. tracks with Salzburg Hospital link.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founded & campuses', value: 'Founded 2002 in Salzburg (second Human Medicine location in Nuremberg since 2014)' },
      { label: 'Community scale', value: '2,050 matriculated students, 5,400 graduates, 470 employees across Salzburg & Nuremberg' },
      { label: 'Core health disciplines', value: 'Human Medicine, Pharmacy & Pharmaceutical Sciences, Nursing Science, Public Health & Applied AI in Healthcare' },
      { label: 'Clinical & doctoral', value: 'Direct link to University Hospital Salzburg; Ph.D. in Medical Science & Nursing Sciences' },
    ],
    sections: [
      {
        headingEn: 'Interprofessional health sciences portfolio and hospital links',
        bodyEn:
          '**Paracelsus Medical Private University (PMU)**—founded in **Salzburg in 2002**, with a second Faculty of Human Medicine campus established in **Nuremberg in 2014** in cooperation with Klinikum Nuremberg—enrols **2,050 matriculated students** with **5,400 graduates** and **470 employees**.\n\n- **Bachelor’s & Master’s degrees:** **Human Medicine** (Bachelor’s and Master’s), **Pharmacy and Pharmaceutical Sciences** (Bachelor’s and Master’s), **Nursing Science** (Online Bachelor’s, Master’s, and Advanced Nursing Practice), **Public Health** (Master’s), plus continuing-education Master’s programmes in **Early Life Care** and **Applied AI in Healthcare**.\n- **Doctoral & PMU Academy tracks:** Ph.D. programmes in **Medical Science**, **Nursing Practice & Leadership**, and **Nursing & Allied Health Sciences**, alongside PMU Academy university courses.',
        sourceUrls: [
          'https://www.pmu.ac.at/en/about-the-pmu/university',
          'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs',
        ],
      },
      {
        headingEn: 'Small-group clinical training and study structure',
        bodyEn:
          'PMU’s Salzburg campus combines **Human Medicine**, **Pharmacy**, and **Nursing Science** on a single campus with direct clinical integration at **University Hospital Salzburg**.\n\n- **Study environment:** PMU highlights small student groups, fixed laboratory places, personal mentoring, and international research collaborations including partnerships such as the Mayo Clinic.\n\nThis guide provides general educational guidance, not Austrian medical-licensing or immigration advice — verify entrance-test schedules, tuition fees, and German/English language requirements for each PMU programme directly on pmu.ac.at.',
        sourceUrls: ['https://www.pmu.ac.at/en/studies-further-education/studying-at-the-pmu'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which three core disciplines are taught on PMU’s Salzburg campus?',
        answerEn:
          'PMU’s founding campus in Salzburg brings together Human Medicine, Nursing Science, and Pharmacy and Pharmaceutical Sciences alongside University Hospital Salzburg, plus postgraduate Public Health and doctoral programmes.',
        sourceUrls: [
          'https://www.pmu.ac.at/en/studies-further-education/studying-at-the-pmu',
          'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs',
        ],
      },
      {
        questionEn: 'Does PMU offer Ph.D. programmes alongside Human Medicine?',
        answerEn:
          'Yes. PMU’s degree overview lists Ph.D. programmes in Medical Science, Nursing Practice & Leadership, and Nursing & Allied Health Sciences.',
        sourceUrls: ['https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['paracelsus-medical-private-university'],
    relatedGuideSlugs: ['paris-lodron-university-of-salzburg-admission-guide', 'mozarteum-university-salzburg-admission-guide'],
    sources: [
      { label: 'PMU — About the University (Est. 2002 & Scale)', url: 'https://www.pmu.ac.at/en/about-the-pmu/university' },
      { label: 'PMU — Overview of All Degree Programs', url: 'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs' },
      { label: 'PMU — Studying at the PMU (Salzburg Campus)', url: 'https://www.pmu.ac.at/en/studies-further-education/studying-at-the-pmu' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Paracelsus Medical Private University Salzburg admission guide', 'PMU Austria Human Medicine Pharmacy Nursing'],
  },

  // ── 13. First City University College ─────────────────────────────────────
  {
    slug: 'first-city-university-college-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'First City University College (Petaling Jaya) Admission Guide',
    descriptionEn:
      'First City UC (Petaling Jaya, Malaysia) admissions: DKU031(B), 4 faculties, 26 programmes, Jan/May/Sep intakes & 3-step Malaysian/international forms.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & registration', value: 'No. 1, Persiaran Bukit Utama, Bandar Utama, 47800 Petaling Jaya, Selangor (DKU031(B))' },
      { label: 'Four faculties', value: 'Business & Communication (10), Design & Built Environment (8), Computer Science & Tech (7), Language (1)' },
      { label: '26 listed programmes', value: '3 Foundation, 6 Diploma, 12 Degree, 4 Postgraduate & 1 Intensive English Programme' },
      { label: 'Intakes & workflow', value: 'January, May & September intakes (25 full-time, 4 part-time); online or PDF application' },
    ],
    sections: [
      {
        headingEn: 'Four faculties and 26 listed programmes in Bandar Utama',
        bodyEn:
          '**First City University College** (DKU031(B)) operates at **No. 1, Persiaran Bukit Utama, Bandar Utama, 47800 Petaling Jaya, Selangor, Malaysia**, serving both Malaysian and international students.\n\n- **Four faculties (26 programmes):** **Business & Communication** (10 programmes—including BA (Hons) Business Management, Marketing, Mass Communication, and BSc (Hons) Accounting), **Design & Built Environment** (8—including Graphic Design, Interior Architecture and Design, Fashion Marketing, and Furniture and Product Design), **Computer Science & Technology** (7—including Software Engineering, AI, IoT, Intelligent Systems, and Information Systems), and **Language** (1—Intensive English Programme).\n- **Qualification levels:** **3 Foundation**, **6 Diploma**, **12 Degree**, **4 Postgraduate**, and **1 Intensive English Programme** offered across **25 full-time** and **4 part-time** study modes.',
        sourceUrls: [
          'https://firstcity.edu.my/about-us/',
          'https://firstcity.edu.my/programmes/',
          'https://firstcity.edu.my/contact-us/',
        ],
      },
      {
        headingEn: 'Three-step admission workflow and January, May, and September intakes',
        bodyEn:
          'First City University College runs **January**, **May**, and **September** intakes across its 26 listed programmes.\n\n- **Step 1 — Select programme:** Review course prerequisites, entry requirements, curriculum, and pathways in the Programmes directory.\n- **Step 2 — Submit application:** Complete the **Malaysian Student Application Form** or **International Student Application Form** either online or using the downloadable PDF forms.\n- **Step 3 — Track status:** Monitor application status online by entering your passport number in the status tracker.\n\nThis guide provides general educational guidance, not Malaysian student-pass or financial-aid advice — verify programme entry grades, tuition fees, and Malaysian student-visa steps directly on firstcity.edu.my.',
        sourceUrls: [
          'https://firstcity.edu.my/admissions/',
          'https://firstcity.edu.my/programmes/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When are First City University College’s annual intakes?',
        answerEn:
          'First City University College’s Programmes directory lists January, May, and September intakes across its 26 Foundation, Diploma, Degree, Postgraduate, and Intensive English programmes.',
        sourceUrls: ['https://firstcity.edu.my/programmes/'],
      },
      {
        questionEn: 'How do international applicants apply and track their First City UC application?',
        answerEn:
          'International applicants select their programme, submit the International Student Application Form online or via downloadable PDF, and check application status by entering their passport number on firstcity.edu.my.',
        sourceUrls: ['https://firstcity.edu.my/admissions/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['first-city-university-college'],
    relatedGuideSlugs: ['university-malaysia-of-computer-science-and-engineering-admission-guide', 'brickfields-asia-college-admission-guide'],
    sources: [
      { label: 'First City UC — About Us', url: 'https://firstcity.edu.my/about-us/' },
      { label: 'First City UC — Programmes Directory (4 Faculties, 26 Programmes)', url: 'https://firstcity.edu.my/programmes/' },
      { label: 'First City UC — Admissions (3-Step Application)', url: 'https://firstcity.edu.my/admissions/' },
      { label: 'First City UC — Contact Us (Bandar Utama, Petaling Jaya)', url: 'https://firstcity.edu.my/contact-us/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['First City University College admission guide', 'First City UC Petaling Jaya Bandar Utama Malaysia'],
  },

  // ── 14. University Malaysia of Computer Science & Engineering (UNIMY) ─────
  {
    slug: 'university-malaysia-of-computer-science-and-engineering-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'UNIMY (Petaling Jaya) Admission Guide',
    descriptionEn:
      'UNIMY (Petaling Jaya, Malaysia) admissions: Artificial Intelligence, Cybersecurity, Software & Computer Engineering Foundation to Doctoral & 6-step portal.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location', value: 'Petaling Jaya, Selangor, Malaysia (VSQ @ PJ City Centre, Jalan Utara, Section 14, 46200)' },
      { label: 'Undergraduate portfolio', value: 'Foundation in Computing & Engineering, 8 Diplomas, 11 Honours Bachelor’s (incl. Cybersecurity ODL)' },
      { label: 'Postgraduate degrees', value: 'Master of Business Administration, Master in Computing, Master of Science in Engineering & 4 Doctoral tracks' },
      { label: 'Admissions workflow', value: '6-step online process: apply, documents, fees, visa guidance, onboarding & orientation' },
    ],
    sections: [
      {
        headingEn: 'Technology-focused degrees from Foundation to Doctoral level',
        bodyEn:
          '**University Malaysia of Computer Science & Engineering (UNIMY)**—operating in **Petaling Jaya, Selangor** (**VSQ @ PJ City Centre, Jalan Utara, Section 14, 46200**)—focuses on computing, engineering, interactive media, and business administration.\n\n- **Foundation & Diplomas:** **Foundation in Computing and Engineering** plus eight Diplomas in IT, IT (Cybersecurity), Software Engineering, Game Development, Interactive and Digital Media, Digital Marketing, Robotics and Automation, and Financial Technology.\n- **Honours Bachelor’s degrees:** **Bachelor of Applied Artificial Intelligence with Honours**, **Bachelor of Computer Science (Hons)**, **Bachelor of Computer Science (Data Science) with Honours**, **Bachelor of Software Engineering (Hons)**, **Bachelor in Information Technology (Cyber Security) with Honours** (on-campus and ODL), **Bachelor of Computer Engineering (Hons)**, **Bachelor of Game Development (Game Technology) with Honours**, **Bachelor of Multimedia (Interactive Media) with Honours**, **Bachelor of Business Administration (Management Information Systems) with Honours**, and **Bachelor of Business Administration (Financial Technology) with Honours**.\n- **Postgraduate degrees:** **Master of Business Administration (By Coursework)**, **Master in Computing** (coursework or research), **Master of Science in Engineering**, and **Doctor of Philosophy** programmes in Computing, Engineering, Business Management, and Applied Artificial Intelligence.',
        sourceUrls: [
          'https://www.unimy.edu.my/study-at-unimy/',
          'https://www.unimy.edu.my/privacy-policy/',
        ],
      },
      {
        headingEn: 'Six-step online application and international student services',
        bodyEn:
          'UNIMY outlines a **six-step admission workflow** for prospective students.\n\n- **Application & documents:** Choose a programme, create an account, submit the online application, and upload **academic transcripts**, **identification**, **English language proficiency proof**, and a **passport-size photograph**.\n- **Fees, visa & arrival:** After reviewing tuition options and completing payment, international students receive offer-letter support, Malaysian student-visa guidance, accommodation assistance, health-insurance information, airport pickup, pre-arrival onboarding, and orientation.\n\nThis guide provides general educational guidance, not Malaysian student-pass or financial-aid advice — verify current programme entry criteria, intake dates, and tuition schedules directly on unimy.edu.my.',
        sourceUrls: [
          'https://www.unimy.edu.my/apply/',
          'https://www.unimy.edu.my/international-student/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What documents does UNIMY require during online application?',
        answerEn:
          'UNIMY’s How to Apply page lists academic transcripts, an identification document, English language proficiency proof, a passport-size photograph, and any programme-specific additional documents.',
        sourceUrls: ['https://www.unimy.edu.my/apply/'],
      },
      {
        questionEn: 'Does UNIMY offer doctoral programmes?',
        answerEn:
          'Yes. UNIMY lists Doctor of Philosophy programmes in Computing, Engineering, Business Management, and Applied Artificial Intelligence alongside Master’s, Honours Bachelor’s, Diploma, and Foundation tracks.',
        sourceUrls: ['https://www.unimy.edu.my/study-at-unimy/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-malaysia-of-computer-science-and-engineering'],
    relatedGuideSlugs: ['first-city-university-college-admission-guide', 'brickfields-asia-college-admission-guide'],
    sources: [
      { label: 'UNIMY — Study at UNIMY (Full Programme Portfolio)', url: 'https://www.unimy.edu.my/study-at-unimy/' },
      { label: 'UNIMY — How to Apply (6-Step Process & Required Documents)', url: 'https://www.unimy.edu.my/apply/' },
      { label: 'UNIMY — International Student Journey', url: 'https://www.unimy.edu.my/international-student/' },
      { label: 'UNIMY — Privacy Policy Notice (Petaling Jaya, Selangor Address)', url: 'https://www.unimy.edu.my/privacy-policy/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['UNIMY admission guide', 'University Malaysia of Computer Science and Engineering Petaling Jaya'],
  },

  // ── 15. Brickfields Asia College (BAC) ────────────────────────────────────
  {
    slug: 'brickfields-asia-college-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Brickfields Asia College (BAC) Admission Guide',
    descriptionEn:
      'Brickfields Asia College (Petaling Jaya) admissions: founded 1979, UK Transfer Law & Business degrees, University of London LLB, CLP, UK Bar & MBA/LLM.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founded & campus', value: 'Est. 1979 — VSQ @ PJ City Centre, B-02-07, Jalan Utara, 46200 Petaling Jaya, Selangor' },
      { label: 'Law pathways', value: 'Cambridge A Levels, Foundation in Law, UK Transfer Degree, University of London LLB (Hons), CLP, UK Bar & LLM' },
      { label: 'Business pathways', value: 'Foundation, UK Transfer Business, Business Administration (Financial Technology & Management Information Systems), MBA, DBA & Doctoral' },
      { label: 'Global network', value: '25+ UK & Malaysian partner universities (business), 90+ student nationalities, visa & housing aid' },
    ],
    sections: [
      {
        headingEn: 'Specialist law and business degree pathways in Petaling Jaya',
        bodyEn:
          'Founded in **1979** and located at **VSQ @ PJ City Centre, Jalan Utara, 46200 Petaling Jaya, Selangor**, **Brickfields Asia College (BAC)** focuses on law, legal practice, and business pathways alongside UK and Malaysian partner institutions.\n\n- **Law portfolio:** **Cambridge A Levels**, **Foundation in Law**, **UK Transfer Degree Programme (Law)**, **LLB (Hons) University of London**, **Certificate in Legal Practice (CLP)**, **CLP + LLM**, **UK Bar** preparation, and ODL postgraduate law tracks (**LLM**, **Master of Corporate Law & Governance**, and **MBA in Corporate Law** in collaboration with Veritas University College).\n- **Business portfolio:** **Foundation in Business**, **UK Transfer Degree Programme (Business)** (with **25+ UK and Malaysian partner universities**), **Bachelor of Business Administration (Financial Technology) with Honours**, **Bachelor of Business Administration (Management Information Systems) (Honours)**, **BA (Hons) Business Administration (ODL)**, **MBA** (conventional, digital transformation, digital marketing), **Doctor of Business Administration (DBA) (ODL)**, and **Doctor of Philosophy in Business Management**.',
        sourceUrls: [
          'https://www.bac.edu.my/about-bac/',
          'https://www.bac.edu.my/law/',
          'https://www.bac.edu.my/business/',
        ],
      },
      {
        headingEn: 'Online application and domestic and international student support',
        bodyEn:
          'BAC’s **Student Support** hub provides online application access, advisor consultations, campus and virtual tours, and a scholarship finder.\n\n- **International student services:** BAC serves students from **90+ countries** across **200+ industry and university partners**, providing end-to-end application guidance, Malaysian student-visa assistance, accommodation support, and UK partner transfer coordination.\n\nThis guide provides general educational guidance, not Malaysian legal-qualification, UK Bar, or immigration advice — verify active entry qualifications, partner articulation rules, and tuition schedules directly on bac.edu.my.',
        sourceUrls: ['https://www.bac.edu.my/student-support/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which law qualifications can students study at Brickfields Asia College?',
        answerEn:
          'BAC’s Law page lists Cambridge A Levels, Foundation in Law, the UK Transfer Degree Programme (Law), LLB (Hons) University of London, Certificate in Legal Practice (CLP), CLP + LLM, UK Bar preparation, and ODL postgraduate law degrees.',
        sourceUrls: ['https://www.bac.edu.my/law/'],
      },
      {
        questionEn: 'Where is Brickfields Asia College’s Petaling Jaya campus located?',
        answerEn:
          'BAC lists its campus address at VSQ @ PJ City Centre, B-02-07, Jalan Utara, 46200 Petaling Jaya, Selangor, Malaysia.',
        sourceUrls: ['https://www.bac.edu.my/about-bac/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['brickfields-asia-college'],
    relatedGuideSlugs: ['first-city-university-college-admission-guide', 'university-malaysia-of-computer-science-and-engineering-admission-guide'],
    sources: [
      { label: 'BAC — About Brickfields Asia College (Est. 1979 & Address)', url: 'https://www.bac.edu.my/about-bac/' },
      { label: 'BAC — Law Programmes', url: 'https://www.bac.edu.my/law/' },
      { label: 'BAC — Business Programmes', url: 'https://www.bac.edu.my/business/' },
      { label: 'BAC — Student Support & Online Application', url: 'https://www.bac.edu.my/student-support/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Brickfields Asia College admission guide', 'BAC Malaysia Petaling Jaya UK Transfer Law CLP'],
  },
];
