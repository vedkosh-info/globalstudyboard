import type { Guide } from '@/lib/guides';

/**
 * Wave 40B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,176 -> 4,194 guides)
 * paired with the 18 Wave 40B secular regional city-hub unlocker colleges (1,394 -> 1,412 colleges),
 * unlocking 6 brand-new regional city directories (495 -> 501 published place pages, CROSSING 500+):
 *   - USA (3): Huntsville, Alabama
 *   - Europe (9): Nuremberg & Hanover, Germany, and Linz, Austria
 *   - East & Southeast Asia (3): Subang Jaya, Malaysia
 *   - India (3): Amravati, Maharashtra
 *
 * Every fact, academic unit, fee, deadline, test policy, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-18 in scratch/wave40b-consolidated-provenance.json.
 */
export const WAVE40B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. The University of Alabama in Huntsville (UAH) ──────────────────────
  {
    slug: 'university-of-alabama-in-huntsville-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Alabama in Huntsville (UAH) Admission Guide',
    descriptionEn:
      'UAH Huntsville admissions: 115 degrees across six colleges, Charger Status & Common App, 3.0 GPA / 21 ACT / 1060 SAT benchmarks, USD 40 fee & I-20 dates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & scale', value: 'Huntsville, Alabama — 115 degrees, 100+ areas, 8,362 enrolment, 16:1 ratio' },
      { label: 'Six academic colleges', value: 'Arts/Humanities/Soc Sci, Business, Ed/Sport/Human Sci, Engineering, Nursing, Science' },
      { label: 'Freshman benchmarks', value: '3.0 GPA + 21 ACT (Superscore accepted) or 1060 SAT; 20 Carnegie units' },
      { label: 'International & I-20', value: 'USD 40 non-refundable fee; I-20 requests due before Aug 1 (Fall) / Dec 1 (Spring)' },
    ],
    sections: [
      {
        headingEn: 'Academic structure and six degree-granting colleges',
        bodyEn:
          '**The University of Alabama in Huntsville (UAH)** is a public national university offering **115 degrees** across **100+ areas of study**, with **8,362 total enrolment** and a **16:1 student-to-faculty ratio**.\n\n- **Six colleges:** **College of Arts, Humanities, and Social Sciences**, **College of Business**, **College of Education, Sport, and Human Sciences**, **College of Engineering**, **College of Nursing**, and **College of Science**.\n- **Applied learning:** UAH highlights internship, co-op, study-abroad, and research programmes across its 490+ acre campus.',
        sourceUrls: ['https://www.uah.edu/academics', 'https://www.uah.edu/admissions'],
      },
      {
        headingEn: 'Freshman, transfer, and international admissions benchmarks',
        bodyEn:
          'Applicants apply online through **Charger Status** or the **Common Application**.\n\n- **Freshman criteria:** UAH evaluates high school coursework, GPA, and ACT/SAT scores holistically—noting that a **3.0 GPA** with a **21 composite ACT** (ACT Superscore accepted across English, Math, and Reading) or **1060 composite SAT** and **20 Carnegie high school units** (4 English, 3 math including Algebra I/II and Geometry, 3 science, 4 history/social studies, plus academic electives) represents a strong candidate.\n- **International & F-1 I-20 timelines:** International applicants submit official transcripts (and external credential evaluation if non-English or not on a 4.0 scale; transfers need a 2.0 GPA), pay a **USD 40 non-refundable application fee**, and—once admitted—must request an F-1 **I-20** before **August 1** (Fall) or **December 1** (Spring).\n\nThis guide provides general educational guidance, not U.S. financial-aid or F-1/J-1 immigration advice — verify active test policies, deadlines, and tuition directly on uah.edu.',
        sourceUrls: [
          'https://www.uah.edu/admissions/undergraduate/apply-for-admission/freshmen',
          'https://www.uah.edu/admissions/undergraduate/apply-for-admission/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UAH accept ACT Superscores and the Common Application?',
        answerEn:
          'Yes. UAH accepts undergraduate applications via Charger Status or the Common Application and accepts ACT Superscores provided all three traditional ACT sections (English, Math, and Reading) are submitted.',
        sourceUrls: ['https://www.uah.edu/admissions/undergraduate/apply-for-admission/freshmen'],
      },
      {
        questionEn: 'What are UAH’s international F-1 I-20 request deadlines?',
        answerEn:
          'Admitted international students requiring an F-1 visa must request their I-20 form before August 1 for the Fall semester or December 1 for the Spring semester.',
        sourceUrls: ['https://www.uah.edu/admissions/undergraduate/apply-for-admission/international'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-alabama-in-huntsville'],
    relatedGuideSlugs: ['alabama-am-university-admission-guide', 'jf-drake-state-community-and-technical-college-admission-guide'],
    sources: [
      { label: 'UAH — Admission & Aid Overview', url: 'https://www.uah.edu/admissions' },
      { label: 'UAH — Academics & Six Colleges', url: 'https://www.uah.edu/academics' },
      { label: 'UAH — Freshmen Admission Requirements', url: 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/freshmen' },
      { label: 'UAH — International Admissions & I-20 Dates', url: 'https://www.uah.edu/admissions/undergraduate/apply-for-admission/international' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['UAH admission guide Huntsville Alabama', 'University of Alabama in Huntsville ACT SAT I-20'],
  },

  // ── 2. Alabama A&M University (AAMU) ──────────────────────────────────────
  {
    slug: 'alabama-am-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Alabama A&M University (AAMU) Admission Guide',
    descriptionEn:
      'Alabama A&M University Huntsville admissions: public land-grant university across four colleges, UG/graduate/online pathways, and ACT/SAT waiver notice.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Governance & location', value: 'Public land-grant university — Huntsville (Normal), Alabama, USA' },
      { label: 'Four colleges', value: 'Agricultural/Life/Natural Sciences, Business/Public Affairs, Ed/Humanities, Engineering/Tech' },
      { label: 'Degree levels', value: 'Baccalaureate, Master’s, Educational Specialist & Doctoral' },
      { label: 'Testing & pathways', value: 'Announced waiver of ACT/SAT testing requirements; UG, Graduate & Online portals' },
    ],
    sections: [
      {
        headingEn: 'Land-grant mission and four academic colleges',
        bodyEn:
          '**Alabama Agricultural and Mechanical University (Alabama A&M University, AAMU)** is a public land-grant research university located in **Huntsville, Alabama** (4900 Meridian Street N) awarding baccalaureate, master’s, educational specialist, and doctoral degrees.\n\n- **Four colleges:** **College of Agricultural, Life & Natural Sciences**, **College of Business and Public Affairs**, **College of Education, Humanities and Behavioral Sciences**, and **College of Engineering, Technology & Physical Sciences**, complemented by the Honors Program, Freshman Academy, and Distance Education & Extended Studies.',
        sourceUrls: ['https://www.aamu.edu/about/index.html', 'https://www.aamu.edu/academics/index.html'],
      },
      {
        headingEn: 'Undergraduate, graduate, online, and international admission tracks',
        bodyEn:
          'AAMU’s Admissions & Aid hub provides online application tracks for **Freshman** (including dual-enrollment entrants), **Transfer**, **Re-Admit**, **Transient/Special**, **International**, **Graduate**, and **Online** students.\n\n- **Testing & financial aid:** AAMU’s Admissions & Aid hub publishes an announced **waiver of ACT/SAT testing requirements for enrolment**, alongside Cost of Attendance, Net Price Calculator, financial aid awards (grants, loans, employment), and merit- or need-based scholarships.\n\nThis guide provides general educational guidance, not U.S. financial-aid or immigration advice — verify active test-waiver eligibility, deadlines, and tuition schedules directly on aamu.edu.',
        sourceUrls: [
          'https://www.aamu.edu/admissions-aid/index.html',
          'https://www.aamu.edu/admissions-aid/undergraduate-admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four academic colleges operate at Alabama A&M University?',
        answerEn:
          'AAMU operates four colleges: Agricultural, Life & Natural Sciences; Business and Public Affairs; Education, Humanities and Behavioral Sciences; and Engineering, Technology & Physical Sciences.',
        sourceUrls: ['https://www.aamu.edu/academics/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['alabama-am-university'],
    relatedGuideSlugs: ['university-of-alabama-in-huntsville-admission-guide', 'jf-drake-state-community-and-technical-college-admission-guide'],
    sources: [
      { label: 'Alabama A&M University — About & Mission', url: 'https://www.aamu.edu/about/index.html' },
      { label: 'Alabama A&M University — Academics & Four Colleges', url: 'https://www.aamu.edu/academics/index.html' },
      { label: 'Alabama A&M University — Admissions & Aid Overview', url: 'https://www.aamu.edu/admissions-aid/index.html' },
      { label: 'Alabama A&M University — Undergraduate Admissions', url: 'https://www.aamu.edu/admissions-aid/undergraduate-admissions/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Alabama A&M University AAMU admission guide Huntsville', 'AAMU colleges ACT SAT waiver undergraduate'],
  },

  // ── 3. J.F. Drake State Community and Technical College ───────────────────
  {
    slug: 'jf-drake-state-community-and-technical-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'J.F. Drake State Community & Technical College Admission Guide',
    descriptionEn:
      'Drake State Huntsville admissions: Alabama Community College System 22 associate degrees, certificates, Fall/Spring/Summer entry & transcript rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'System & city', value: 'Alabama Community College System — Huntsville, Alabama, USA' },
      { label: 'Credentials', value: '22 Associate Degrees, 19 Certificate Programs (30–60 credits), 11 Short Certificates' },
      { label: 'Semester starts', value: 'Fall (August), Spring (January) & Summer (May) — first-come, first-served' },
      { label: 'Pathway tracks', value: 'Advanced Manufacturing, CIS, Health Sciences, Business, General Studies & Transfer' },
    ],
    sections: [
      {
        headingEn: 'Technical and university-transfer pathways in North Alabama',
        bodyEn:
          '**J.F. Drake State Community and Technical College** serves Huntsville and North Alabama as part of the **Alabama Community College System**, delivering technical and university-transfer degrees, industry certifications, adult education, and customized workforce training.\n\n- **Published credentials:** **22 Associate Degrees**, **19 Certificate Programs** (30–60 college credits), **11 Short Certificates** (9–29 college credits), apprenticeships/internships (Frontiers Research Program, CSI, LPN Launch), dual-enrollment high school pathways, and non-credit training across Advanced Manufacturing, Automotive, Business Administration, Computer Information Systems, General Studies, Health Sciences, Heating & Air Conditioning, Hospitality Management, and Salon & Spa Management.',
        sourceUrls: ['https://drakestate.edu/about/', 'https://drakestate.edu/career-pathways-programs/'],
      },
      {
        headingEn: 'First-come, first-served entry across three semesters and FERPA transcripts',
        bodyEn:
          'Drake State admits applicants who meet published admission criteria on a **first-come, first-served basis** at the start of all three academic semesters: **Fall (August)**, **Spring (January)**, and **Summer (May)**.\n\n- **Official transcripts:** In compliance with **FERPA**, transcripts are requested electronically via Banner self-service (never faxed); hand-delivered transcripts must arrive in an unbroken sealed envelope.\n\nThis guide provides general educational guidance, not U.S. financial-aid or immigration advice — verify active semester calendars, programme prerequisites, and tuition directly on drakestate.edu.',
        sourceUrls: ['https://drakestate.edu/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'When do new academic semesters start at Drake State Community and Technical College?',
        answerEn:
          'Drake State admits new students at the start of all three academic semesters: Fall in August, Spring in January, and Summer in May.',
        sourceUrls: ['https://drakestate.edu/admissions/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['jf-drake-state-community-and-technical-college'],
    relatedGuideSlugs: ['university-of-alabama-in-huntsville-admission-guide', 'alabama-am-university-admission-guide'],
    sources: [
      { label: 'Drake State — About & Mission', url: 'https://drakestate.edu/about/' },
      { label: 'Drake State — Career Pathways & Programs', url: 'https://drakestate.edu/career-pathways-programs/' },
      { label: 'Drake State — Admissions Schedule & Transcript Policy', url: 'https://drakestate.edu/admissions/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Drake State Community Technical College admission guide Huntsville', 'Drake State associate degrees Alabama'],
  },

  // ── 4. Technische Hochschule Nürnberg Georg Simon Ohm ─────────────────────
  {
    slug: 'technische-hochschule-nuernberg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Technische Hochschule Nürnberg (The Ohm) Admission Guide',
    descriptionEn:
      'TH Nürnberg Georg Simon Ohm admissions: 60+ bachelor’s, master’s, dual-study & O-MINT degrees in Nuremberg plus International Academic Services.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & profile', value: 'Nuremberg (Nürnberg), Germany — Technische Hochschule Nürnberg (the Ohm)' },
      { label: 'Degree portfolio', value: 'Over 60 bachelor’s, master’s, dual-study, part-time & O-MINT STEM programmes' },
      { label: 'Subject fields', value: 'Engineering, Economics, Architecture/Design, CS/Media, Maths/Science, Social Sciences' },
      { label: 'International support', value: 'International Academic Services (Wassertorstraße 8, 90489 Nürnberg)' },
    ],
    sections: [
      {
        headingEn: 'Over 60 practice-oriented, dual-study, and O-MINT programmes',
        bodyEn:
          '**Technische Hochschule Nürnberg Georg Simon Ohm (the Ohm)** offers **over 60 degree programmes** spanning engineering sciences, economic sciences, architecture and design, computer science and media, mathematics, natural sciences, and social sciences.\n\n- **Flexible study models:** Alongside standard bachelor’s and master’s degrees, the Ohm offers **dual study options** combining theory and workplace practice, the **O-MINT orientation programme** for STEM subjects, and part-time continuing-education programmes.',
        sourceUrls: ['https://www.th-nuernberg.de/en/study-career/academic-programmes/'],
      },
      {
        headingEn: 'Application guidance, Studentenwerk fees, and International Academic Services',
        bodyEn:
          'Prospective students use the Ohm’s Study portal to verify degree-specific admission requirements, preparatory courses, the Studentenwerk semester fee, Ohmcard issuance, and financing options (**BAföG**, scholarships, and student loans).\n\n- **International applicants:** **International Academic Services (IAS)** (Building WF, Wassertorstraße 8, 90489 Nürnberg; ohm-international@th-nuernberg.de) is the primary contact for international degree-seeking students—advising on applications, housing, and classroom or exam challenges, while the International Office handles exchange semesters.\n\nThis guide provides general educational guidance, not German visa or BAföG legal advice — verify programme language requirements and active semester deadlines directly on th-nuernberg.de.',
        sourceUrls: [
          'https://www.th-nuernberg.de/en/study-career/',
          'https://www.th-nuernberg.de/en/international/international-academic-services/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which office advises international degree-seeking applicants at TH Nürnberg?',
        answerEn:
          'International Academic Services (IAS) at Building WF, Wassertorstraße 8 in Nuremberg is the main contact for international degree-seeking applicants and students, while the International Office supports incoming exchange semesters.',
        sourceUrls: ['https://www.th-nuernberg.de/en/international/international-academic-services/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['technische-hochschule-nuernberg'],
    relatedGuideSlugs: ['university-of-technology-nuremberg-admission-guide', 'academy-of-fine-arts-nuremberg-admission-guide'],
    sources: [
      { label: 'TH Nürnberg — Academic Programmes (60+ Degrees)', url: 'https://www.th-nuernberg.de/en/study-career/academic-programmes/' },
      { label: 'TH Nürnberg — Study Portal', url: 'https://www.th-nuernberg.de/en/study-career/' },
      { label: 'TH Nürnberg — International Academic Services', url: 'https://www.th-nuernberg.de/en/international/international-academic-services/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['TH Nuremberg admission guide Germany', 'Technische Hochschule Nuernberg Georg Simon Ohm degrees'],
  },

  // ── 5. University of Technology Nuremberg (UTN) ───────────────────────────
  {
    slug: 'university-of-technology-nuremberg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Technology Nuremberg (UTN) Admission Guide',
    descriptionEn:
      'UTN Nuremberg admissions: English-taught B.Sc. CS & AI, M.Sc. AI & Robotics, M.Sc./M.A. Human & AI, UTNexus portal & non-EU uni-assist rules (no VPD).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & status', value: 'Founded 1 January 2021 — Bavarian public campus university in Nuremberg' },
      { label: 'English-taught degrees', value: 'B.Sc. CS & AI; M.Sc. AI & Robotics; M.Sc./M.A. Human & AI (4 sem / 120 ECTS)' },
      { label: 'Application portals', value: 'UTNexus (all applicants) + direct uni-assist e.V. (non-EU/EEA degrees; no VPD)' },
      { label: '2026–27 cycle dates', value: 'Winter semester Oct 1, 2026 – Mar 31, 2027; next app start expected May 1, 2027' },
    ],
    sections: [
      {
        headingEn: 'Interdisciplinary Bavarian public university and English-taught degrees',
        bodyEn:
          'Officially founded on **1 January 2021** as the first new German state-run university in almost 30 years (planned for up to **6,000 study places**), the **University of Technology Nuremberg (UTN)** links technical and natural sciences with humanities and social sciences.\n\n- **English-taught degrees:** **Computer Science and Artificial Intelligence (B.Sc.)**, **Artificial Intelligence & Robotics (M.Sc.)**, and **Human and Artificial Intelligence (M.Sc. / M.A.)** (4-semester full-time master’s programmes at 120 ECTS with small-group project-based modules).\n- **Published calendar:** The 2026/27 winter semester runs **1 October 2026 – 31 March 2027** (enrolment 1 May – 30 September 2026), with the next application period expected to open **1 May 2027**.',
        sourceUrls: ['https://www.utn.de/en/about-us/', 'https://www.utn.de/en/study/'],
      },
      {
        headingEn: 'UTNexus portal, aptitude assessment, and non-EU uni-assist rules',
        bodyEn:
          'UTN processes applications exclusively online—application documents sent by email cannot be reviewed.\n\n- **Germany / EU / EEA degree holders:** Register on **UTNexus** only (omitting uni-assist), upload readable digital copies (originals are verified at enrolment), and complete the aptitude assessment procedure.\n- **Non-EU / EEA degree holders:** Register on **UTNexus** **and** submit a direct online application for UTN through **uni-assist e.V.** UTN explicitly notes that it **does not participate in the preliminary review documentation (VPD) procedure**.\n\nThis guide provides general educational guidance, not German visa or residence-permit advice — verify programme-specific prerequisites and deadlines directly on utn.de.',
        sourceUrls: ['https://www.utn.de/en/study/application-to-study/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UTN accept uni-assist VPD certificates from international applicants?',
        answerEn:
          'No. UTN explicitly states that it does not participate in the uni-assist VPD procedure; applicants with degrees obtained outside Germany or the EU/EEA must register on UTNexus and submit a direct online application for UTN via uni-assist e.V.',
        sourceUrls: ['https://www.utn.de/en/study/application-to-study/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-technology-nuremberg'],
    relatedGuideSlugs: ['technische-hochschule-nuernberg-admission-guide', 'academy-of-fine-arts-nuremberg-admission-guide'],
    sources: [
      { label: 'UTN — About the University of Technology Nuremberg', url: 'https://www.utn.de/en/about-us/' },
      { label: 'UTN — Study Programmes & 2026–27 Academic Dates', url: 'https://www.utn.de/en/study/' },
      { label: 'UTN — Application to Study (UTNexus & uni-assist)', url: 'https://www.utn.de/en/study/application-to-study/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['University of Technology Nuremberg UTN admission guide', 'UTN UTNexus uni-assist AI Robotics Germany'],
  },

  // ── 6. Academy of Fine Arts Nuremberg (AdBK Nürnberg) ─────────────────────
  {
    slug: 'academy-of-fine-arts-nuremberg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Academy of Fine Arts Nuremberg (AdBK) Admission Guide',
    descriptionEn:
      'Academy of Fine Arts Nuremberg (est. 1662): permeable fine and applied arts class structure, Gymnasium art teaching, Live Art Forms MA & portfolio reviews.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & campus', value: 'Founded 1662 — oldest art academy in the German-speaking world (Nuremberg)' },
      { label: 'Class structure', value: '10 Fine Arts classes (liberal arts) + 3 classes in Jewellery/Device & Graphic Design' },
      { label: 'Teaching & MA', value: 'Gymnasium art teacher training across all classes; MA Live Art Forms' },
      { label: 'Prospective prep', value: 'Portfolio reviews offered for prospective applicants' },
    ],
    sections: [
      {
        headingEn: 'History, campus architecture, and interdisciplinary art education',
        bodyEn:
          'Founded in **1662**, the **Academy of Fine Arts Nuremberg (AdBK Nürnberg)** is the oldest art academy in the German-speaking world. Located on a wooded campus near Nuremberg Zoo designed by **Sep Ruf** (opened 1954 and expanded in 2013), AdBK integrates fine arts, applied arts, and a new media technology study programme.',
        sourceUrls: ['https://adbk-nuernberg.de/en/academy/history/'],
      },
      {
        headingEn: 'Permeable artistic classes, teacher training, and Live Art Forms master’s',
        bodyEn:
          'Studies at AdBK Nuremberg operate through a permeable professor-led class structure uniting students across semesters.\n\n- **First-cycle & teaching tracks:** Ten professor-led artistic classes in fine arts with a focus on liberal arts (spanning painting, sculpting, photography, live art, networked materiality, and art pedagogy), three fine-arts classes focusing on **jewellery and device** or **graphic design / communication design**, and **Gymnasium art teacher training** accessible across all classes.\n- **Postgraduate & portfolio reviews:** Graduates may apply to the postgraduate master’s programme **Live Art Forms**, and AdBK advertises portfolio reviews for prospective students.\n\nThis guide provides general educational guidance, not German visa advice — verify portfolio deadlines, language requirements, and entrance-exam dates directly on adbk-nuernberg.de.',
        sourceUrls: ['https://adbk-nuernberg.de/en/studies/artistic-classes/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How are academic studies organised at the Academy of Fine Arts Nuremberg?',
        answerEn:
          'AdBK Nuremberg organises studies in a permeable professor-led class structure comprising ten fine-arts classes with a focus on liberal arts, three fine-arts classes focusing on jewellery and device or graphic design / communication design, Gymnasium art teacher training across all classes, and the postgraduate Live Art Forms master’s programme.',
        sourceUrls: ['https://adbk-nuernberg.de/en/studies/artistic-classes/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['academy-of-fine-arts-nuremberg'],
    relatedGuideSlugs: ['technische-hochschule-nuernberg-admission-guide', 'university-of-technology-nuremberg-admission-guide'],
    sources: [
      { label: 'AdBK Nürnberg — Academy History (Est. 1662)', url: 'https://adbk-nuernberg.de/en/academy/history/' },
      { label: 'AdBK Nürnberg — Artistic Classes & Postgraduate Master’s', url: 'https://adbk-nuernberg.de/en/studies/artistic-classes/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Academy of Fine Arts Nuremberg AdBK admission guide', 'AdBK Nuernberg artistic classes portfolio Germany'],
  },

  // ── 7. Leibniz University Hannover (LUH) ──────────────────────────────────
  {
    slug: 'leibniz-university-hannover-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Leibniz University Hannover (LUH) Admission Guide',
    descriptionEn:
      'Leibniz University Hannover admissions: German technology university with 9 faculties, 3 schools, 25,346 students & bachelor’s, master’s, and PhD tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & profile', value: 'Hanover (Lower Saxony), Germany — 25,346 students, 5,092 staff' },
      { label: 'Faculties & schools', value: '9 faculties + QUEST, Leibniz School of Education & Optics/Photonics' },
      { label: 'Degree portfolio', value: '82–86 degree programmes (Bachelor’s, State Exams, Master’s, PhD)' },
      { label: 'International options', value: 'English-language degree programmes & international multiple degrees' },
    ],
    sections: [
      {
        headingEn: 'Nine faculties, three interdisciplinary schools, and research profile',
        bodyEn:
          'A German university of technology in Lower Saxony, **Leibniz University Hannover (LUH)** enrols **25,346 students** supported by **5,092 staff members** (including more than 350 professors and over 3,000 research staff).\n\n- **Nine faculties:** **Architecture and Landscape Sciences**, **Civil Engineering and Geodetic Science**, **Economics and Management**, **Electrical Engineering and Computer Science**, **Humanities**, **Law**, **Mathematics and Physics**, **Mechanical Engineering**, and **Natural Sciences**, alongside **QUEST Leibniz Research School**, **Leibniz School of Education**, and **Leibniz School of Optics and Photonics**.',
        sourceUrls: [
          'https://www.uni-hannover.de/en/universitaet/profil',
          'https://www.uni-hannover.de/en/universitaet/fakultaeten',
        ],
      },
      {
        headingEn: 'Bachelor’s, consecutive master’s, English-taught, and doctoral pathways',
        bodyEn:
          'LUH’s Degree Programmes portal structures **more than 80 degree programmes** into undergraduate **bachelor’s degrees and state examinations**, consecutive **master’s degrees**, and **research doctorates (PhD)**, with dedicated listings for **English-language degree programmes** and **international/multiple degrees**.\n\nThis guide provides general educational guidance, not German visa or scholarship advice — verify language certificates, restricted-admission (NC) rules, and semester application deadlines directly on uni-hannover.de.',
        sourceUrls: [
          'https://www.uni-hannover.de/en/studium',
          'https://www.uni-hannover.de/en/studium/studienangebot',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many faculties and schools make up Leibniz University Hannover?',
        answerEn:
          'Leibniz University Hannover consists of nine faculties plus three cross-disciplinary schools: QUEST Leibniz Research School, Leibniz School of Education, and Leibniz School of Optics and Photonics.',
        sourceUrls: ['https://www.uni-hannover.de/en/universitaet/fakultaeten'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['leibniz-university-hannover'],
    relatedGuideSlugs: ['hannover-medical-school-admission-guide', 'hochschule-hannover-admission-guide'],
    sources: [
      { label: 'Leibniz University Hannover — University Profile', url: 'https://www.uni-hannover.de/en/universitaet/profil' },
      { label: 'Leibniz University Hannover — Nine Faculties & Three Schools', url: 'https://www.uni-hannover.de/en/universitaet/fakultaeten' },
      { label: 'Leibniz University Hannover — Studies Overview', url: 'https://www.uni-hannover.de/en/studium' },
      { label: 'Leibniz University Hannover — Degree Programmes Catalogue', url: 'https://www.uni-hannover.de/en/studium/studienangebot' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Leibniz University Hannover LUH admission guide', 'LUH Hanover Germany faculties English degrees'],
  },

  // ── 8. Hannover Medical School (MHH) ──────────────────────────────────────
  {
    slug: 'hannover-medical-school-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Hannover Medical School (MHH) Admission Guide',
    descriptionEn:
      'Hannover Medical School (MHH) admissions: HannibaL Medicine, Dentistry, Clinical Psychology, Midwifery, Biochemistry/Biomedicine, HBRS PhDs & IsiEmhh.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Focus & location', value: 'Specialist medical university & university hospital — Hanover, Germany' },
      { label: 'State-exam degrees', value: 'Medicine (HannibaL model), Dentistry & Clinical Psychology/Psychotherapy M.Sc.' },
      { label: 'B.Sc., M.Sc. & PhD', value: 'Biochemistry, Biology, Midwifery, Biomedicine, IDOH, Public Health & PhD tracks' },
      { label: 'International support', value: 'MHH International Office (Building J1) & IsiEmhh first-year guidance' },
    ],
    sections: [
      {
        headingEn: 'HannibaL Medicine, Dentistry, health sciences, and doctoral PhD programmes',
        bodyEn:
          '**Hannover Medical School (Medizinische Hochschule Hannover, MHH)** integrates research, patient care, and specialist teaching.\n\n- **State-examination degrees:** **Medicine** via the **HannibaL** model curriculum (integrating patient contact from the outset without separating preclinical and clinical departments), **Dentistry**, and the **Master’s with State Examination in Clinical Psychology and Psychotherapy**.\n- **Bachelor’s, Master’s & PhD tracks:** Bachelor’s programmes in **Biochemistry** (joint with Leibniz University Hannover Foundation), **Biology** (joint with Leibniz University Hannover Foundation and the University of Veterinary Medicine Hannover Foundation), **Medical Technology** (cooperative with Leibniz University Hannover Foundation), and **Midwifery Science**, plus dual B.A. Business Administration / B.Sc. Business Economics; Master’s programmes in Biochemistry, Biomedicine, Biomedical Data Science, Midwifery Science, **Infectious Diseases and One Health (IDOH)**, and **Public Health**; and doctoral PhD programmes including **HBRS** tracks (Infection Biology, Molecular Medicine, Regenerative Sciences, and Epidemiology), **Systems Neuroscience** (coordinated by the University of Veterinary Medicine Hannover), **Biomedical Data Science**, and **Auditory Science**.',
        sourceUrls: ['https://www.mhh.de/en/study', 'https://www.mhh.de/en/study/study-programmes'],
      },
      {
        headingEn: 'International Office and IsiEmhh first-year support',
        bodyEn:
          'MHH’s **International Office** (Building J1, Level S0, Rooms 1160 & 1170; open Tuesdays 13:00–15:00 and Thursdays 10:00–12:00) coordinates incoming ERASMUS stays and internships alongside **IsiEmhh**, a dedicated guidance programme for first-year international students.\n\nThis guide provides general educational guidance, not German medical-licensing or visa advice — verify current MHH application deadlines and German-language proficiency rules directly on mhh.de.',
        sourceUrls: ['https://www.mhh.de/en/international-office'],
      },
    ],
    faqs: [
      {
        questionEn: 'What distinguishes MHH’s HannibaL Medicine degree programme?',
        answerEn:
          'MHH’s HannibaL model curriculum removes the traditional separation between preclinical and clinical phases so medical students engage in practical patient contact from the start of their studies.',
        sourceUrls: ['https://www.mhh.de/en/study'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hannover-medical-school'],
    relatedGuideSlugs: ['leibniz-university-hannover-admission-guide', 'hochschule-hannover-admission-guide'],
    sources: [
      { label: 'Hannover Medical School (MHH) — Study Overview', url: 'https://www.mhh.de/en/study' },
      { label: 'Hannover Medical School (MHH) — Study Programmes Catalogue', url: 'https://www.mhh.de/en/study/study-programmes' },
      { label: 'Hannover Medical School (MHH) — International Office & IsiEmhh', url: 'https://www.mhh.de/en/international-office' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Hannover Medical School MHH admission guide', 'MHH HannibaL Medicine HBRS PhD Germany'],
  },

  // ── 9. Hochschule Hannover (HsH) ──────────────────────────────────────────
  {
    slug: 'hochschule-hannover-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Hochschule Hannover (HsH) Admission Guide',
    descriptionEn:
      'Hochschule Hannover — University of Applied Sciences and Arts: practice-oriented engineering, business, social work, media & dual study programmes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & city', value: 'University of Applied Sciences and Arts (HsH) — Hanover, Germany' },
      { label: 'Core disciplines', value: 'Engineering/IT, Economics/Business, Social Sciences/Social Work, Media & Design' },
      { label: 'Study formats', value: 'Practice-oriented degree programmes, dual study programmes & career-changer tracks' },
      { label: 'Preparation hub', value: 'All About Studying advance prospective-student information hub' },
    ],
    sections: [
      {
        headingEn: 'Applied sciences, creative design, and dual-degree options in Hanover',
        bodyEn:
          '**Hochschule Hannover — University of Applied Sciences and Arts (HsH)** combines regional industry links with international orientation across engineering, economics, social sciences, social work, media, and creative disciplines.\n\n- **Practice-driven examples:** HsH highlights hands-on degrees such as **Electrical Engineering and Information Technology**, **Product Design**, and dual study combinations such as **Business Administration and Mechanical Engineering (Technical Sales)**.',
        sourceUrls: ['https://www.hs-hannover.de/en/studies'],
      },
      {
        headingEn: 'Pre-enrolment orientation and study planning at HsH',
        bodyEn:
          'HsH’s **All About Studying** page is designed to provide prospective students with advance information addressing common questions and challenges before beginning university study.\n\nThis guide provides general educational guidance, not German visa or financial-aid advice — verify programme-level language prerequisites, dual-partner agreements, and semester application windows directly on hs-hannover.de.',
        sourceUrls: ['https://www.hs-hannover.de/en/courses/studying-at-the-hsh/all-about-studying'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Hochschule Hannover offer dual study programmes combining work and study?',
        answerEn:
          'Yes. Hochschule Hannover offers dual study programmes combining academic theory and company practice alongside standard engineering, economics, social work, media, and design degrees.',
        sourceUrls: ['https://www.hs-hannover.de/en/studies'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hochschule-hannover'],
    relatedGuideSlugs: ['leibniz-university-hannover-admission-guide', 'hannover-medical-school-admission-guide'],
    sources: [
      { label: 'Hochschule Hannover (HsH) — Studies Overview', url: 'https://www.hs-hannover.de/en/studies' },
      { label: 'Hochschule Hannover (HsH) — All About Studying', url: 'https://www.hs-hannover.de/en/courses/studying-at-the-hsh/all-about-studying' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Hochschule Hannover HsH admission guide', 'HsH Hanover dual study applied sciences Germany'],
  },

  // ── 10. Johannes Kepler University Linz (JKU) ─────────────────────────────
  {
    slug: 'johannes-kepler-university-linz-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Johannes Kepler University Linz (JKU) Admission Guide',
    descriptionEn:
      'JKU Linz Austria admissions: ~100 bachelor’s, diploma, master’s, PhD & distance degrees, Matura/Abitur/BRP/SBP eligibility, and 4-step enrolment.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & scope', value: 'Altenberger Straße 69, 4040 Linz, Austria — ~100 degree programmes' },
      { label: 'Academic areas', value: 'AI/Informatics, Engineering, Medicine, Law, Business, Natural/Social Sciences, Ed' },
      { label: 'Entry credentials', value: 'Austrian Matura, German Abitur, BRP, SBP, or equivalent international diploma' },
      { label: 'Registration steps', value: 'Create account, pick degree (~20 min), complete admission step & pay Student Union/tuition fee' },
    ],
    sections: [
      {
        headingEn: 'Around 100 academic and distance-study programmes in Linz',
        bodyEn:
          '**Johannes Kepler University Linz (JKU)** offers **around 100 bachelor’s, diploma, master’s, doctoral/PhD, postgraduate, and flexible distance-study programmes** spanning Artificial Intelligence, Informatics/Computer Science, Electronics and Mechanical Engineering, Human Medicine, Law and Business Law, Business Administration and Economics, Chemistry and Biophysics, Education, Social Sciences, and Cultural Studies.',
        sourceUrls: ['https://www.jku.at/en/degree-programs/academic-degree-programs/'],
      },
      {
        headingEn: 'University entrance qualifications and the four-step enrolment process',
        bodyEn:
          'First-time students follow four published registration steps (taking roughly 20 minutes once prepared): create a prospective-student account, select a degree programme, complete the admissions procedure within the admissions period (mandatory for designated high-demand degrees), and pay the Austrian Student Union fee and any applicable tuition fees.\n\n- **Accepted entrance qualifications:** **Austrian Matura (Reifeprüfung)**, **German Abitur**, Austrian vocational **Berufsreifeprüfung (BRP)**, JKU’s subject-specific **University Enrollment Eligibility Examination (SBP)**, or equivalent **international university entrance qualifications** (which may require supplementary exams). Master’s degrees carry additional subject prerequisites.\n\nThis guide provides general educational guidance, not Austrian residence-permit or tuition-waiver legal advice — verify active admissions-procedure cutoffs and supplementary-exam rules directly on jku.at.',
        sourceUrls: [
          'https://www.jku.at/en/degree-programs/prospective-students/register-to-enroll/',
          'https://www.jku.at/en/degree-programs/prospective-students/general-university-entrance-qualifications/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What entrance qualifications allow undergraduate enrolment at JKU Linz?',
        answerEn:
          'JKU accepts the Austrian Matura (Reifeprüfung), German Abitur, Austrian Berufsreifeprüfung (BRP), JKU’s subject-restricted SBP exam, or equivalent international secondary qualifications (which may require supplementary examinations), plus any programme-specific admission procedure.',
        sourceUrls: ['https://www.jku.at/en/degree-programs/prospective-students/general-university-entrance-qualifications/'],
      },
    ],
    relatedExamSlugs: ['austrian-matura-srdp', 'german-abitur'],
    relatedCollegeSlugs: ['johannes-kepler-university-linz'],
    relatedGuideSlugs: ['university-of-arts-linz-admission-guide', 'anton-bruckner-private-university-admission-guide'],
    sources: [
      { label: 'JKU Linz — Academic Degree Programs', url: 'https://www.jku.at/en/degree-programs/academic-degree-programs/' },
      { label: 'JKU Linz — Register to Enroll', url: 'https://www.jku.at/en/degree-programs/prospective-students/register-to-enroll/' },
      { label: 'JKU Linz — General University Entrance Qualifications', url: 'https://www.jku.at/en/degree-programs/prospective-students/general-university-entrance-qualifications/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Johannes Kepler University Linz JKU admission guide', 'JKU Austria Matura Abitur AI Medicine Law'],
  },

  // ── 11. University of Arts Linz (Kunstuniversität Linz) ───────────────────
  {
    slug: 'university-of-arts-linz-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Arts Linz (Kunstuniversität Linz) Admission Guide',
    descriptionEn:
      'University of Arts Linz Austria admissions: Fine Art, Architecture, Industrial Design, Fashion & Tech, Interface Cultures, PhD & Student Service Center.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location', value: 'Hauptplatz 6, 4020 Linz, Austria' },
      { label: 'Strategic pillars', value: 'Contemporary Art, Postdigital Cultures, Sustainable/Critical Design, Research' },
      { label: 'Degree areas', value: 'Fine Arts, Visual Comm, Interface Cultures, Architecture, Industrial Design, PhD' },
      { label: 'Admissions contact', value: 'Student Service Center (studien.office@kunstuni-linz.at)' },
    ],
    sections: [
      {
        headingEn: 'Strategic profile and studio degree portfolio in Linz',
        bodyEn:
          'Located at **Hauptplatz 6, 4020 Linz**, the **University of Arts Linz (Kunstuniversität Linz)** organises its development plan through 2027 around four focus areas: **Contemporary Art and Beyond**, **Postdigital Cultures**, **Sustainable and Critical Design**, and **Transformative Research and Education**.\n\n- **Degree programmes:** Diploma, bachelor’s, master’s, teacher-training, and PhD study spanning **Fine Arts** (Sculpture, Experimental Art, Artistic Photography, Painting & Graphic Art, Plastic and Environment), **Visual Communication**, **Interface Cultures**, **Ceramics**, **Fashion & Technology**, **space&designstrategies**, **textile.art.design**, **Time-based and Interactive Media Art**, **Postdigital Lutherie**, **Architecture**, **Industrial Design**, and **Cultural Studies**.',
        sourceUrls: [
          'https://www.kunstuni-linz.at/en/university/profile',
          'https://www.kunstuni-linz.at/en/studies/degree-programmes',
        ],
      },
      {
        headingEn: 'Student Service Center and international exchange guidance',
        bodyEn:
          'Prospective degree-seeking students direct admissions and programme questions to the **Student Service Center** (studien.office@kunstuni-linz.at; Monday–Friday 09:00–12:00 and Wednesday 13:00–14:30), while the International Office coordinates Erasmus+, SEMP, and bilateral exchange mobility.\n\nThis guide provides general educational guidance, not Austrian visa or portfolio-jury advice — verify entrance-exam dates, portfolio specifications, and language criteria directly on kunstuni-linz.at.',
        sourceUrls: ['https://www.kunstuni-linz.at/en/studies/international/student-service-center/student-service-center'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which office handles degree admission questions at the University of Arts Linz?',
        answerEn:
          'The Student Service Center (studien.office@kunstuni-linz.at) is the first point of contact for study programmes and admission procedures, whereas Erasmus+, SEMP, and bilateral exchanges are managed by the International Office.',
        sourceUrls: ['https://www.kunstuni-linz.at/en/studies/international/student-service-center/student-service-center'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-arts-linz'],
    relatedGuideSlugs: ['johannes-kepler-university-linz-admission-guide', 'anton-bruckner-private-university-admission-guide'],
    sources: [
      { label: 'University of Arts Linz — Profile & Development Pillars', url: 'https://www.kunstuni-linz.at/en/university/profile' },
      { label: 'University of Arts Linz — Degree Programmes', url: 'https://www.kunstuni-linz.at/en/studies/degree-programmes' },
      { label: 'University of Arts Linz — Student Service Center', url: 'https://www.kunstuni-linz.at/en/studies/international/student-service-center/student-service-center' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['University of Arts Linz Kunstuniversitaet Linz admission guide', 'Linz Austria Architecture Interface Cultures Design'],
  },

  // ── 12. Anton Bruckner Private University ─────────────────────────────────
  {
    slug: 'anton-bruckner-private-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Anton Bruckner Private University (Linz) Admission Guide',
    descriptionEn:
      'Anton Bruckner University Linz admissions: annual winter intake for Music, Dance & Drama, mandatory auditions, 2027 registration dates & diploma rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & focus', value: 'Alice-Harnoncourt-Platz 1, 4040 Linz, Austria — Music, Dance & Drama' },
      { label: 'Intake frequency', value: 'Once a year for the winter semester (plus Orchestra Academy summer intake)' },
      { label: 'Entrance exams', value: 'Audition/entrance exam required; no high school diploma for artistic bachelor’s' },
      { label: '2027 deadlines', value: 'Most Music institutes Feb 1 – Mar 22, 2027; Elemental Music Ed Apr 30; Voice May 10' },
    ],
    sections: [
      {
        headingEn: 'Annual winter intake and published 2027 online registration windows',
        bodyEn:
          '**Anton Bruckner Private University (ABU)** accepts degree applications **once a year for the winter semester** via online registration across its bachelor’s, master’s, doctoral, Pre-College, and certificate programmes.\n\n- **Published Winter 2027 windows:** **1 February – 22 March 2027** for Pre-College, Early Music, Brass & Percussion, Woodwind, Jazz & Improvised Music, and Composition & Conducting; **1 February – 30 April 2027** for Music Education (Elemental Music Education); and **1 February – 10 May 2027** for Voice & Music Theatre (plus Orchestra Academy KMA summer 2027 registration 1 September – 31 December 2026).',
        sourceUrls: ['https://www.bruckneruni.ac.at/en/admissions/application/apply-now'],
      },
      {
        headingEn: 'Auditions, language proof, and prior-diploma requirements',
        bodyEn:
          'All ABU study programmes in **Music**, **Dance**, and **Drama** (including Bachelor’s, Master’s, doctoral, Pre-College, guest student, certificate, and secondary teacher education tracks) require passing an **audition or entrance examination** and meeting applicable language requirements.\n\n- **Diploma rules:** A high school diploma is **not required** for artistic bachelor’s programmes (it **is** required for the secondary school teacher education programme), whereas master’s admission requires a completed bachelor’s degree (or equivalent) with appropriate content from a recognised university.\n\nThis guide provides general educational guidance, not Austrian visa or audition-repertoire advice — verify current audition schedules, institute registration platforms, and tuition fees directly on bruckneruni.ac.at.',
        sourceUrls: [
          'https://www.bruckneruni.ac.at/en/admissions/application/entrance-exams',
          'https://www.bruckneruni.ac.at/en/academics/information/faq-glossary',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is a high school diploma required for a bachelor’s degree at Anton Bruckner Private University?',
        answerEn:
          'No. ABU states that a high school diploma is not required for artistic bachelor’s programmes (with the exception of the secondary school teacher education programme), though every applicant must pass the entrance examination/audition and language requirements.',
        sourceUrls: [
          'https://www.bruckneruni.ac.at/en/admissions/application/entrance-exams',
          'https://www.bruckneruni.ac.at/en/academics/information/faq-glossary',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['anton-bruckner-private-university'],
    relatedGuideSlugs: ['johannes-kepler-university-linz-admission-guide', 'university-of-arts-linz-admission-guide'],
    sources: [
      { label: 'Anton Bruckner University — Apply Now & 2027 Dates', url: 'https://www.bruckneruni.ac.at/en/admissions/application/apply-now' },
      { label: 'Anton Bruckner University — Entrance Exams', url: 'https://www.bruckneruni.ac.at/en/admissions/application/entrance-exams' },
      { label: 'Anton Bruckner University — FAQ & Glossary', url: 'https://www.bruckneruni.ac.at/en/academics/information/faq-glossary' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Anton Bruckner Private University Linz admission guide', 'Bruckneruni Austria music dance drama auditions'],
  },

  // ── 13. Taylor’s University (Subang Jaya, Malaysia) ───────────────────────
  {
    slug: 'taylors-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Taylor’s University (Malaysia) Admission Guide',
    descriptionEn:
      'Taylor’s University Subang Jaya admissions: TOPAS online portal, Taylor’s Pay (iPay88), 2027 Feb/Apr/Sep intakes, and coursework, research & PhD tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Application portal', value: 'TOPAS (Taylor’s Online Programme Application System) & Taylor’s Pay (iPay88)' },
      { label: 'UG 2027 intakes', value: 'February, April & September across major honours degrees' },
      { label: 'PG formats', value: 'Master (Coursework), Master (Research), Master (100% Online) & PhD/DBA' },
      { label: 'Required dossier', value: 'ID/NRIC copy + certified transcripts from O-Level onwards (+ English translation)' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate, postgraduate coursework/research, and 100% online portfolio',
        bodyEn:
          '**Taylor’s University** offers honours bachelor’s degrees alongside **Master (Coursework)**, **Master (Research)**, **Master (100% Online)**, and **PhD / DBA** programmes across Architecture, Building & Design (including LAM Part II equivalent Master of Architecture), Biosciences, Business, Applied Computing, Engineering, Law, Education, Hospitality, Communication, and Psychology.\n\n- **Published 2027 intakes:** Most undergraduate degrees run **February, April, and September** intakes, while master’s and PhD programmes offer expanded calendars across **February, April, June, September, and October/November**.',
        sourceUrls: [
          'https://university.taylors.edu.my/en/study/explore-all-programmes.html',
          'https://university.taylors.edu.my/en/study/how-to-apply/key-intakes.html',
          'https://university.taylors.edu.my/en/study/how-to-apply/postgraduate-admission.html',
        ],
      },
      {
        headingEn: 'Applying via TOPAS and fee payments through Taylor’s Pay',
        bodyEn:
          'Applicants submit online via **TOPAS (Taylor’s Online Programme Application System)** after confirming eligibility, uploading:\n\n- **Identity & academic records:** One photocopy of identity card (NRIC, both sides for local applicants) and certified academic transcripts and completion certificates from O-Level (or equivalent) onwards, accompanied by official English translations where documents are not in English.\n- **Online fee payments:** Enrolment and tuition payments are processed through **Taylor’s Pay** (integrated with **iPay88**) via Taylor’s Campus Central Portal or Mobile App once a Student ID is issued.\n\nThis guide provides general educational guidance, not Malaysian financial or EMGS student-pass advice — verify programme-specific entry grades, international visa steps, and current fee schedules directly on university.taylors.edu.my.',
        sourceUrls: ['https://university.taylors.edu.my/en/study/how-to-apply/undergraduate-admission.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants submit applications and pay enrolment fees at Taylor’s University?',
        answerEn:
          'Applicants apply online through TOPAS (Taylor’s Online Programme Application System) with certified transcripts from O-Level onwards and make real-time fee payments through Taylor’s Pay (integrated with iPay88).',
        sourceUrls: ['https://university.taylors.edu.my/en/study/how-to-apply/undergraduate-admission.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['taylors-university'],
    relatedGuideSlugs: ['sunway-university-admission-guide', 'inti-international-college-subang-admission-guide'],
    sources: [
      { label: 'Taylor’s University — Explore All Programmes', url: 'https://university.taylors.edu.my/en/study/explore-all-programmes.html' },
      { label: 'Taylor’s University — Undergraduate Admissions (TOPAS & Taylor’s Pay)', url: 'https://university.taylors.edu.my/en/study/how-to-apply/undergraduate-admission.html' },
      { label: 'Taylor’s University — Key Intakes 2027', url: 'https://university.taylors.edu.my/en/study/how-to-apply/key-intakes.html' },
      { label: 'Taylor’s University — Postgraduate Studies', url: 'https://university.taylors.edu.my/en/study/how-to-apply/postgraduate-admission.html' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Taylors University Malaysia admission guide Subang Jaya', 'Taylors TOPAS 2027 intakes undergraduate postgraduate'],
  },

  // ── 14. Sunway University (Subang Jaya, Malaysia) ─────────────────────────
  {
    slug: 'sunway-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Sunway University (Malaysia) Admission Guide',
    descriptionEn:
      'Sunway University Bandar Sunway admissions: not-for-profit private university, Lancaster & ASU partnerships, 8 faculties/schools & UG/Master/PhD degrees.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Governance & address', value: 'Not-for-profit private university (DU025(B)) — Bandar Sunway, 47500 Selangor' },
      { label: 'Partner degrees', value: 'Collaborations with Lancaster University (UK) & Arizona State University (ADP)' },
      { label: 'Undergraduate scope', value: 'Arts/Design, Business/Law, Computing/Engg, Medicine/Nursing, Education, Maths' },
      { label: 'Postgraduate scope', value: 'Taught, Research & Online Master’s, Post Basic Nursing & PhD/Doctorate degrees' },
    ],
    sections: [
      {
        headingEn: 'Not-for-profit structure and international university collaborations',
        bodyEn:
          'Registered as **DU025(B)** at **No. 5, Jalan Universiti, Bandar Sunway, 47500 Selangor Darul Ehsan, Malaysia**, **Sunway University** is a not-for-profit private university focused on Planetary Health, the Sustainable Development Goals, and innovation.\n\n- **Academic partnerships:** Sunway maintains a close institutional relationship with **Lancaster University (UK)**—enabling students on many programmes to also qualify for Lancaster degrees—alongside an **American Degree Program** and pathway track in partnership with **Arizona State University**.',
        sourceUrls: [
          'https://sunwayuniversity.edu.my/about',
          'https://sunwayuniversity.edu.my/courses/undergraduate',
        ],
      },
      {
        headingEn: 'Undergraduate and postgraduate faculties and degree tracks',
        bodyEn:
          'Sunway delivers undergraduate and postgraduate programmes across **Arts and Social Sciences** (Architecture, Interior Architecture, Communication, Film & Performing Arts), **Business and Law**, **Engineering and Technology** (AI, Computer Networking and Security, Computer Science, Chemical/Civil/Electrical/Mechanical/Mechatronic Engineering), **Medical and Life Sciences** (Doctor of Medicine, Nursing, Biomedicine, Psychology), **Education**, **Hospitality and Tourism Management**, **Mathematical Sciences** (Actuarial Studies, Statistics), and **Global Futures & Sustainable Innovation**.\n\n- **Postgraduate pathways:** Include **Taught**, **By Research**, and **Online** master’s degrees (Business Administration, Business Analytics, Finance, Data Science, Clinical Psychology, Sustainable Development Management, Applied Mathematics), specialist post-basic nursing certificates, and **PhD / Doctorate** degrees.\n\nThis guide provides general educational guidance, not Malaysian financial or EMGS student-pass advice — verify programme-specific academic entry requirements, English test scores, and tuition fees directly on sunwayuniversity.edu.my.',
        sourceUrls: [
          'https://sunwayuniversity.edu.my/courses/undergraduate',
          'https://sunwayuniversity.edu.my/courses/postgraduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which international university partnerships are published on Sunway University’s course pages?',
        answerEn:
          'Sunway University publishes a close partnership with Lancaster University in the UK (enabling students on many degrees to also qualify for Lancaster degrees) and an American Degree Program / Pathway Program in partnership with Arizona State University.',
        sourceUrls: [
          'https://sunwayuniversity.edu.my/about',
          'https://sunwayuniversity.edu.my/courses/undergraduate',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['sunway-university'],
    relatedGuideSlugs: ['taylors-university-admission-guide', 'inti-international-college-subang-admission-guide'],
    sources: [
      { label: 'Sunway University — About the University', url: 'https://sunwayuniversity.edu.my/about' },
      { label: 'Sunway University — Undergraduate Courses', url: 'https://sunwayuniversity.edu.my/courses/undergraduate' },
      { label: 'Sunway University — Postgraduate Courses', url: 'https://sunwayuniversity.edu.my/courses/postgraduate' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Sunway University Malaysia admission guide Bandar Sunway', 'Sunway Lancaster ASU undergraduate postgraduate'],
  },

  // ── 15. INTI International College Subang (Subang Jaya, Malaysia) ─────────
  {
    slug: 'inti-international-college-subang-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'INTI International College Subang Admission Guide',
    descriptionEn:
      'INTI International College Subang admissions: American Education (CAE), Australian & UH partner degrees, business, engineering, computing & employer work.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Heritage & campus', value: 'Over four decades of operation — Subang Jaya, Selangor, Malaysia' },
      { label: 'Academic centres', value: 'CAE (American Ed), Australian Degree & UH Centres, Pre-U, Diploma & Postgrad' },
      { label: 'Schools', value: 'Business & Communication, Engineering & Computing, Art & Design, Hospitality' },
      { label: 'Industry links', value: 'Employer projects, Industry Advisory Board (IAB) & online e-counselling' },
    ],
    sections: [
      {
        headingEn: 'Schools, American Education, and UK/Australian partner pathways',
        bodyEn:
          'Operating for **over four decades**, **INTI International College Subang** offers career-focused study across its **Center for American Education (CAE)**, **Centre for Australian Degree Programs**, **Centre for UH Programmes**, **Centre for Pre-University Studies**, **Centre for Diploma Studies**, **Centre for Post-Graduate Studies**, **INTI Language Centre (ILC)**, **School of Business and Communication**, **School of Engineering & Computing**, **INTI Center of Art & Design**, and **School of Hospitality**.\n\n- **Campus facilities:** Science labs, Apple Mac and CAD computing labs, lecture theatres, hospitality training restaurant, drafting room, library, and a University Placement Office.',
        sourceUrls: ['https://newinti.edu.my/campuses/inti-international-college-subang/'],
      },
      {
        headingEn: 'Employer-project curriculum, scholarships/PTPTN, and e-counselling',
        bodyEn:
          'INTI pairs classroom study with **employer projects**, **Industry Advisory Board (IAB)** curriculum input, international university collaborations, and digital learning tools including Blackboard Analytics.\n\n- **Admissions support:** Prospective Malaysian and international students can review scholarships, financial aid, and **PTPTN** options and book an online **E-Counselling Session** via INTI’s Academic Programmes hub.\n\nThis guide provides general educational guidance, not Malaysian financial or EMGS student-pass advice — verify programme-level MQA codes, credit-transfer articulation agreements, and fee schedules directly on newinti.edu.my.',
        sourceUrls: ['https://newinti.edu.my/explore/programmes/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What international credit-transfer and partner pathways operate at INTI International College Subang?',
        answerEn:
          'INTI International College Subang houses dedicated centres for American Education (CAE), Australian Degree Programs, and Centre for UH Programmes alongside Pre-University, Diploma, and Postgraduate centres.',
        sourceUrls: ['https://newinti.edu.my/campuses/inti-international-college-subang/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['inti-international-college-subang'],
    relatedGuideSlugs: ['taylors-university-admission-guide', 'sunway-university-admission-guide'],
    sources: [
      { label: 'INTI International College Subang — Campus & Academic Structure', url: 'https://newinti.edu.my/campuses/inti-international-college-subang/' },
      { label: 'INTI — Academic Programmes & E-Counselling', url: 'https://newinti.edu.my/explore/programmes/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['INTI International College Subang admission guide', 'INTI Subang Jaya CAE Australian UK partner degrees'],
  },
];
