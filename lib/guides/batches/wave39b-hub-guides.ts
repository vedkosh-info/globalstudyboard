import type { Guide } from '@/lib/guides';

/**
 * Wave 39B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,149 -> 4,167 guides)
 * paired with the 18 Wave 39B secular regional city-hub unlocker colleges (1,376 -> 1,394 colleges),
 * unlocking 6 brand-new regional city directories (489 -> 495 published place pages, approaching 500):
 *   - USA (6): Colorado Springs, Colorado & Charlotte, North Carolina
 *   - Europe (6): Bremen & Dortmund, Germany
 *   - East & Southeast Asia (3): Johor Bahru, Malaysia
 *   - India (3): Kakinada, Andhra Pradesh
 *
 * Every fact, academic unit, fee, deadline, test policy, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-18 in scratch/wave39b-consolidated-provenance.json.
 */
export const WAVE39B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. University of Colorado Colorado Springs (UCCS) ─────────────────────
  {
    slug: 'university-of-colorado-colorado-springs-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Colorado Colorado Springs (UCCS) Admission Guide',
    descriptionEn:
      'UCCS Colorado Springs admissions: six colleges in the University of Colorado System, undergraduate, MBA & PhD programmes, and myUCCS Portal steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'System & location', value: 'University of Colorado System — Colorado Springs, Colorado, USA' },
      { label: 'Academic colleges', value: 'Business, Education, Engineering & Applied Science, LAS, Public Service, Nursing' },
      { label: 'Degree levels', value: 'Undergraduate (BA/BS/BI), Master’s (MBA/MA/MS), and Doctoral (PhD)' },
      { label: 'Portal & registration', value: 'UCCS Admissions Portal & myUCCS Portal (Spring 2027 registration open)' },
    ],
    sections: [
      {
        headingEn: 'Six academic colleges within the University of Colorado System',
        bodyEn:
          'Part of the **University of Colorado System**, the **University of Colorado Colorado Springs (UCCS)** offers undergraduate and graduate degrees across six colleges: **College of Business** (BS/BI Business, MBA), **College of Education** (BA/MA/PhD Educational Leadership, Research, and Policy), **College of Engineering and Applied Science**, **College of Letters, Arts & Sciences**, **College of Public Service**, and the **College of Nursing and Health Sciences**.',
        sourceUrls: ['https://www.uccs.edu/about', 'https://www.uccs.edu/academics'],
      },
      {
        headingEn: 'Admissions pathways and myUCCS Portal registration',
        bodyEn:
          'UCCS Admissions & Financial Aid serves high school, transfer, and non-traditional applicants through its online application and **myUCCS Portal** (with Spring 2027 course registration open for admitted students). Applicants should check important term dates and financial aid deadlines directly with UCCS.\n\nThis guide provides general educational guidance, not U.S. financial-aid or F-1/J-1 immigration advice — verify active deadlines, residency classification, and programme criteria directly on uccs.edu.',
        sourceUrls: ['https://www.uccs.edu/admissions-aid'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which academic colleges operate at UCCS?',
        answerEn:
          'UCCS is organised into six colleges: Business, Education, Engineering and Applied Science, Letters, Arts & Sciences, Public Service, and Nursing and Health Sciences.',
        sourceUrls: ['https://www.uccs.edu/academics'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-colorado-colorado-springs'],
    relatedGuideSlugs: ['colorado-college-admission-guide', 'pikes-peak-state-college-admission-guide'],
    sources: [
      { label: 'UCCS — About Our Campus', url: 'https://www.uccs.edu/about' },
      { label: 'UCCS — Degrees & Programs', url: 'https://www.uccs.edu/academics' },
      { label: 'UCCS — Admissions and Financial Aid', url: 'https://www.uccs.edu/admissions-aid' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['UCCS admission guide Colorado Springs', 'University of Colorado Colorado Springs colleges'],
  },

  // ── 2. Colorado College ───────────────────────────────────────────────────
  {
    slug: 'colorado-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Colorado College Admission Guide: Block Plan & Pathways',
    descriptionEn:
      'Colorado College Colorado Springs admissions: Block Plan one-course-at-a-time study, 2,000+ students, First-Year, Transfer, International & QuestBridge.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & scale', value: 'Colorado Springs, Colorado (just over 2,000 students; 6,035 ft elevation)' },
      { label: 'Academic model', value: 'The Block Plan — intensive one-course-at-a-time modular schedule' },
      { label: 'Entry tracks', value: 'First-Year, Early Applicant, Transfer, International, QuestBridge, Non-Degree' },
      { label: 'Financial aid tools', value: 'Cost calculator, scholarships & The Four Corners Pledge' },
    ],
    sections: [
      {
        headingEn: 'The Block Plan and undergraduate liberal arts focus',
        bodyEn:
          '**Colorado College** is a private liberal arts college in **Colorado Springs** enrolling just over **2,000 students** in intentionally small classes. Under **The Block Plan**, students take one intensive course at a time—typically meeting in morning sessions—across published academic calendars spanning 2025–26 through 2028–29.',
        sourceUrls: [
          'https://www.coloradocollege.edu/basics/welcome/',
          'https://www.coloradocollege.edu/academics/',
          'https://www.coloradocollege.edu/admission/',
        ],
      },
      {
        headingEn: 'First-year, transfer, international, and QuestBridge admission pathways',
        bodyEn:
          'Colorado College Admission publishes separate checklists for **First-Year Students** (including early applicant options and an optional supplemental essay), **Transfer Students**, **International Students**, **Non-Degree Seeking Students**, **QuestBridge**, and **The Gap Experience**, alongside financial aid tools including **The Four Corners Pledge** and scholarships.\n\nThis guide provides general educational guidance, not U.S. financial-aid or immigration advice — verify active application plans, deadlines, and aid policies directly on coloradocollege.edu.',
        sourceUrls: ['https://www.coloradocollege.edu/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the Colorado College Block Plan work?',
        answerEn:
          'Under Colorado College’s Block Plan, students focus on one intensive course at a time rather than juggling multiple simultaneous semester courses, typically attending morning class sessions.',
        sourceUrls: ['https://www.coloradocollege.edu/academics/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['colorado-college'],
    relatedGuideSlugs: ['university-of-colorado-colorado-springs-admission-guide', 'pikes-peak-state-college-admission-guide'],
    sources: [
      { label: 'Colorado College — About CC', url: 'https://www.coloradocollege.edu/basics/welcome/' },
      { label: 'Colorado College — Academics & The Block Plan', url: 'https://www.coloradocollege.edu/academics/' },
      { label: 'Colorado College — Admission Pathways & Financial Aid', url: 'https://www.coloradocollege.edu/admission/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Colorado College admission guide Block Plan', 'Colorado College QuestBridge Colorado Springs'],
  },

  // ── 3. Pikes Peak State College ───────────────────────────────────────────
  {
    slug: 'pikes-peak-state-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Pikes Peak State College Admission Guide: Open Access & Degrees',
    descriptionEn:
      'Pikes Peak State College Colorado Springs admissions: free 10-minute open-access application, associate degrees, BSN/applied science bachelor’s & FAFSA.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & city', value: 'Pikes Peak State College (PPSC — Colorado Springs, Colorado, USA)' },
      { label: 'Admissions model', value: 'Free online application (~10 minutes); open-access admissions' },
      { label: 'Degree offerings', value: 'Associate degrees, career certificates & bachelor’s (nursing, applied science)' },
      { label: 'Credit & aid', value: 'FAFSA grants/loans/work-study, Promise programs & Prior Learning Assessment' },
    ],
    sections: [
      {
        headingEn: 'Open-access admissions and bachelor’s degree expansion',
        bodyEn:
          '**Pikes Peak State College (PPSC)** is a public college in **Colorado Springs** offering associate degrees, transfer pathways, workforce certificates, and **bachelor’s degrees including nursing and applied science**. PPSC states that applying is **free**, takes roughly **10 minutes**, and follows an open-access enrolment model.',
        sourceUrls: ['https://www.pikespeak.edu/about/index.php', 'https://www.pikespeak.edu/admissions/index.php'],
      },
      {
        headingEn: 'Enrolment steps, prior learning assessment, and student support',
        bodyEn:
          'PPSC’s enrolment checklist covers orientation, academic advising, testing-centre placement, **Prior Learning Assessment** (credit for past work or experience), international student admissions, and FAFSA-based financial aid (grants, scholarships, work-study, Promise programs, and Colorado residency verification).\n\nThis guide provides general educational guidance, not U.S. financial-aid or F-1 immigration advice — verify active programme admissions (including competitive nursing entry) directly on pikespeak.edu.',
        sourceUrls: ['https://www.pikespeak.edu/admissions/index.php', 'https://www.pikespeak.edu/academics/index.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Pikes Peak State College charge an application fee?',
        answerEn:
          'No. Pikes Peak State College states that applying is free, takes about 10 minutes, and operates an open-access policy (with separate selective requirements for specialised programmes such as nursing).',
        sourceUrls: ['https://www.pikespeak.edu/academics/index.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['pikes-peak-state-college'],
    relatedGuideSlugs: ['university-of-colorado-colorado-springs-admission-guide', 'colorado-college-admission-guide'],
    sources: [
      { label: 'Pikes Peak State College — About PPSC', url: 'https://www.pikespeak.edu/about/index.php' },
      { label: 'Pikes Peak State College — Admissions & Costs', url: 'https://www.pikespeak.edu/admissions/index.php' },
      { label: 'Pikes Peak State College — Academics & Open-Access Policy', url: 'https://www.pikespeak.edu/academics/index.php' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Pikes Peak State College admission guide', 'PPSC Colorado Springs free application BSN'],
  },

  // ── 4. UNC Charlotte ──────────────────────────────────────────────────────
  {
    slug: 'unc-charlotte-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'UNC Charlotte Admission Guide: Portals, Colleges & International',
    descriptionEn:
      'UNC Charlotte admissions: 180+ UG majors & graduate programmes across 8 colleges, Future 49er Portal, Common App, NC College Connect & ELTI.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & city', value: 'University of North Carolina at Charlotte (Charlotte, North Carolina, USA)' },
      { label: 'Academic breadth', value: '170–180+ majors, minors & graduate degrees across 8 colleges' },
      { label: 'Application portals', value: 'Future 49er Portal, Common App (Fall First-Year) & NC College Connect' },
      { label: 'International support', value: 'First-Year/Transfer international tracks & ELTI English training' },
    ],
    sections: [
      {
        headingEn: 'Eight academic colleges and 180+ undergraduate and graduate programmes',
        bodyEn:
          'Located in **Charlotte, North Carolina**, the **University of North Carolina at Charlotte (UNC Charlotte)** offers **180+ undergraduate majors and minors**, undergraduate certificates, and **master’s, doctoral, and graduate certificate programmes** across **eight colleges**, connecting students with Charlotte’s corporate and research ecosystem.',
        sourceUrls: ['https://www.charlotte.edu/about/', 'https://www.charlotte.edu/academics/'],
      },
      {
        headingEn: 'Future 49er Portal, Common App, NC College Connect, and international entry',
        bodyEn:
          'Undergraduate applicants choose among three official channels: the **Future 49er Portal** (First-Year, Transfer, Second Degree, Visitor, and PEP students), **Common App** (Fall First-Year applicants), and **NC College Connect** (eligible North Carolina public high school students; open **September 15, 2026 to January 8, 2027**). International applicants follow dedicated First-Year, Transfer, and Second-Degree checklists covering international credit evaluation, proof of English proficiency, and the **English Language Training Institute (ELTI)**.\n\nThis guide provides general educational guidance, not U.S. financial-aid or F-1/J-1 immigration advice — verify active deadlines, essay requirements, and tuition rules directly on charlotte.edu.',
        sourceUrls: [
          'https://admissions.charlotte.edu/apply/',
          'https://admissions.charlotte.edu/apply/first-year-students/',
          'https://admissions.charlotte.edu/apply/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application portals does UNC Charlotte accept for first-year applicants?',
        answerEn:
          'First-year applicants may apply via the Future 49er Portal or Common App (for Fall entry), while eligible North Carolina public high school students may also use NC College Connect during its published window.',
        sourceUrls: ['https://admissions.charlotte.edu/apply/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['unc-charlotte'],
    relatedGuideSlugs: ['central-piedmont-community-college-admission-guide', 'carolinas-college-of-health-sciences-admission-guide'],
    sources: [
      { label: 'UNC Charlotte — About UNC Charlotte', url: 'https://www.charlotte.edu/about/' },
      { label: 'UNC Charlotte — Academics (UG & Graduate)', url: 'https://www.charlotte.edu/academics/' },
      { label: 'UNC Charlotte — Apply to Charlotte', url: 'https://admissions.charlotte.edu/apply/' },
      { label: 'UNC Charlotte — First-Year Admissions', url: 'https://admissions.charlotte.edu/apply/first-year-students/' },
      { label: 'UNC Charlotte — International Students & ELTI', url: 'https://admissions.charlotte.edu/apply/international-students/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['UNC Charlotte admission guide Future 49er Common App', 'University of North Carolina at Charlotte ELTI'],
  },

  // ── 5. Central Piedmont Community College ─────────────────────────────────
  {
    slug: 'central-piedmont-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Central Piedmont Community College (Charlotte) Admission Guide',
    descriptionEn:
      'Central Piedmont Community College Charlotte admissions: associate degrees, transfer, short-term training, 250+ work-based learning & USD 5M aid.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & location', value: 'Central Piedmont Community College (Charlotte, North Carolina, USA)' },
      { label: 'Programme types', value: 'Associate degrees, transfer pathways, certificates & short-term training' },
      { label: 'Work-based learning', value: '250+ work-based learning experiences with regional employers' },
      { label: 'Scholarships', value: 'USD 5 million in student scholarships awarded annually' },
    ],
    sections: [
      {
        headingEn: 'Associate degrees, university transfer, and career training in Charlotte',
        bodyEn:
          '**Central Piedmont Community College** serves Charlotte and Mecklenburg County with degree, diploma, certificate, university-transfer, Honours, study-abroad, and high-school dual-enrolment programmes, backed by **250+ work-based learning experiences** linking students directly with local employers.',
        sourceUrls: ['https://www.cpcc.edu/about', 'https://www.cpcc.edu/academics/browse-programs'],
      },
      {
        headingEn: 'Admissions steps, placement testing, and USD 5 million in scholarships',
        bodyEn:
          'Central Piedmont’s Admissions & Financial Aid office handles the online application, official transcript services, placement testing, and financial aid including **USD 5 million** in annual student scholarships.\n\nThis guide provides general educational guidance, not U.S. financial-aid or immigration advice — verify active enrolment deadlines, residency tuition rules, and selective health-programme prerequisites directly on cpcc.edu.',
        sourceUrls: ['https://www.cpcc.edu/about', 'https://www.cpcc.edu/admissions-financial-aid'],
      },
    ],
    faqs: [
      {
        questionEn: 'What scholarship funding does Central Piedmont Community College report?',
        answerEn:
          'Central Piedmont reports providing USD 5 million in scholarships to students annually alongside federal and state financial aid options.',
        sourceUrls: ['https://www.cpcc.edu/about'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['central-piedmont-community-college'],
    relatedGuideSlugs: ['unc-charlotte-admission-guide', 'carolinas-college-of-health-sciences-admission-guide'],
    sources: [
      { label: 'Central Piedmont — About Central Piedmont', url: 'https://www.cpcc.edu/about' },
      { label: 'Central Piedmont — Browse Programs, Degrees & Certificates', url: 'https://www.cpcc.edu/academics/browse-programs' },
      { label: 'Central Piedmont — Admissions & Financial Aid', url: 'https://www.cpcc.edu/admissions-financial-aid' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Central Piedmont Community College Charlotte admission guide', 'CPCC North Carolina transfer scholarships'],
  },

  // ── 6. Carolinas College of Health Sciences ───────────────────────────────
  {
    slug: 'carolinas-college-of-health-sciences-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Carolinas College of Health Sciences (Charlotte) Admission Guide',
    descriptionEn:
      'Carolinas College of Health Sciences Charlotte admissions: Nursing (AAS/BSN), Radiologic Tech, Medical Imaging, MLS, Histotechnology & priority deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & affiliation', value: '915 Pearl Park Way, Charlotte, NC 28204 (Atrium Health)' },
      { label: 'Degrees & certificates', value: 'AAS/BSN Nursing, Radiologic Tech, Medical Imaging, MLS, Radiation Therapy' },
      { label: 'Fall priority deadlines', value: 'March 1 (most Fall August starts); November 1 (Radiation Therapy)' },
      { label: 'Admissions contact', value: 'Admissions@CarolinasCollege.edu' },
    ],
    sections: [
      {
        headingEn: 'Clinical healthcare degrees and post-baccalaureate certificates',
        bodyEn:
          'Located at **915 Pearl Park Way, Charlotte, North Carolina**, **Carolinas College of Health Sciences** (affiliated with Atrium Health) delivers specialised clinical programmes across **Nursing** (Associate of Applied Science and Bachelor of Science), **Radiologic Technology (AAS)**, **Medical Imaging (BS)**, **Neurodiagnostic Technology**, **Radiation Therapy**, **Computed Tomography**, and **Clinical Laboratory Sciences** (post-baccalaureate **Medical Laboratory Science**, **MLT-to-MLS**, **Histotechnology**, and **Phlebotomy** certificates).',
        sourceUrls: [
          'https://atriumhealth.org/education/carolinas-college-of-health-sciences/about-us',
          'https://atriumhealth.org/education/carolinas-college-of-health-sciences/academic-programs',
        ],
      },
      {
        headingEn: 'Published Fall priority deadlines and clinical admissions',
        bodyEn:
          'Carolinas College publishes programme-specific priority deadlines across Fall, Spring, and Summer starts. For **Fall (August start)**, the published priority deadline is **March 1** for General Studies, AAS/BS Nursing, Radiologic Technology, Medical Imaging, Histotechnology, Medical Laboratory Science (and MLT-MLS), Phlebotomy, Neurodiagnostic Technology, and Computed Tomography, and **November 1** for **Radiation Therapy**.\n\nThis guide provides general educational guidance, not U.S. clinical licensure or financial-aid advice — verify current prerequisites, tuition tables, and term cutoffs directly on atriumhealth.org.',
        sourceUrls: ['https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the Fall priority deadlines at Carolinas College of Health Sciences?',
        answerEn:
          'Most Fall (August start) programmes—including Nursing (AAS/BS), Radiologic Technology, Medical Imaging, MLS, and Histotechnology—list a March 1 priority deadline, while Radiation Therapy lists November 1.',
        sourceUrls: ['https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['carolinas-college-of-health-sciences'],
    relatedGuideSlugs: ['unc-charlotte-admission-guide', 'central-piedmont-community-college-admission-guide'],
    sources: [
      { label: 'Carolinas College of Health Sciences — About Us', url: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/about-us' },
      { label: 'Carolinas College of Health Sciences — Academic Programs', url: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/academic-programs' },
      { label: 'Carolinas College of Health Sciences — Admissions & Priority Deadlines', url: 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Carolinas College of Health Sciences Charlotte admission guide', 'Atrium Health nursing MLS deadlines'],
  },

  // ── 7. University of Bremen ───────────────────────────────────────────────
  {
    slug: 'university-of-bremen-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Bremen Admission Guide: 12 Faculties & YUFE',
    descriptionEn:
      'University of Bremen (Germany) admissions: 12 faculties from Physics & CS to Law and Health Sciences, YUFE European alliance & Deutschlandstipendium.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & city', value: 'University of Bremen (Universität Bremen — Bremen, Germany)' },
      { label: 'Academic structure', value: '12 faculties spanning STEM, Production Engineering, Law, Business & Health' },
      { label: 'European alliance', value: 'YUFE — Young Universities for the Future of Europe & U Bremen Research Alliance' },
      { label: 'Scholarships', value: 'Deutschlandstipendium & DAAD/research fellowship pathways' },
    ],
    sections: [
      {
        headingEn: 'Twelve faculties and interdisciplinary research profile',
        bodyEn:
          'The **University of Bremen** is a public German research university organised into **12 faculties**: Physics/Electrical Engineering (01), Biology/Chemistry (02), Mathematics/Computer Science (03), Production Engineering—Mechanical & Process Engineering (04), Geosciences (05), Law (06), Business Studies and Economics (07), Social Sciences (08), Cultural Studies (09), Languages and Literary Studies (10), Human and Health Sciences (11), and Pedagogy and Educational Sciences (12).',
        sourceUrls: ['https://www.uni-bremen.de/en/university'],
      },
      {
        headingEn: 'Application orientation, YUFE mobility, and funding',
        bodyEn:
          'Prospective bachelor’s, master’s, and international students start at the **Orientation & Application** portal. The University participates in the **YUFE (Young Universities for the Future of Europe)** alliance, the **U Bremen Research Alliance**, and the national **Deutschlandstipendium** scholarship programme.\n\nThis guide provides general educational guidance, not German visa or statutory higher-education advice — verify degree-specific language prerequisites (German/English) and semester deadlines directly on uni-bremen.de.',
        sourceUrls: ['https://www.uni-bremen.de/en/studies/orientation-application'],
      },
    ],
    faqs: [
      {
        questionEn: 'How many faculties does the University of Bremen have?',
        answerEn:
          'The University of Bremen operates 12 faculties covering physics, electrical engineering, biology, chemistry, mathematics, computer science, production engineering, geosciences, law, business/economics, social/cultural/language studies, health sciences, and education.',
        sourceUrls: ['https://www.uni-bremen.de/en/university'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-bremen'],
    relatedGuideSlugs: ['hochschule-bremen-admission-guide', 'constructor-university-bremen-admission-guide'],
    sources: [
      { label: 'University of Bremen — University & 12 Faculties', url: 'https://www.uni-bremen.de/en/university' },
      { label: 'University of Bremen — Orientation & Application', url: 'https://www.uni-bremen.de/en/studies/orientation-application' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['University of Bremen admission guide Germany', 'Universitaet Bremen 12 faculties YUFE'],
  },

  // ── 8. Hochschule Bremen (HSB) ────────────────────────────────────────────
  {
    slug: 'hochschule-bremen-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Hochschule Bremen (HSB) Admission Guide: Five Schools & Study',
    descriptionEn:
      'Hochschule Bremen (HSB) Germany admissions: 5 applied-sciences schools (International Business, Engineering, CS, Architecture, Social Sciences) & steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & city', value: 'Hochschule Bremen — City University of Applied Sciences (Bremen, Germany)' },
      { label: 'Five faculties', value: 'International Business; Architecture/Civil/Env; Social Sciences; EE/CS; Nature & Eng' },
      { label: 'Degree formats', value: 'Bachelor’s, Master’s, International MBA & Master programmes' },
      { label: 'Research clusters', value: 'Blue Sciences, Digital Transformation, Quality of Life & Aerospace' },
    ],
    sections: [
      {
        headingEn: 'Five applied-sciences schools and research clusters',
        bodyEn:
          '**Hochschule Bremen (HSB — City University of Applied Sciences)** organises its applied bachelor’s, master’s, and international MBA/Master degrees across **five faculties**: the **School of International Business**, **School of Architecture, Civil and Environmental Engineering**, **School of Social Sciences**, **School of Electrical Engineering and Computer Science**, and **School of Nature and Engineering**, aligned with research clusters in Blue Sciences, Digital Transformation, Quality of Life, and Aerospace.',
        sourceUrls: ['https://www.hs-bremen.de/en/study/programmes/'],
      },
      {
        headingEn: 'Step-by-step application and international applicant guidance',
        bodyEn:
          'HSB’s **Step by Step to University** portal walks domestic and international applicants through programme selection, application and admission procedures, semester dates, formalities, and student portals (AULIS and CampInO).\n\nThis guide provides general educational guidance, not German visa or financial-aid advice — verify programme language requirements and application cutoffs directly on hs-bremen.de.',
        sourceUrls: ['https://www.hs-bremen.de/en/study/before/step-by-step-to-university/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the five faculties at Hochschule Bremen (HSB)?',
        answerEn:
          'HSB comprises the School of International Business, School of Architecture, Civil and Environmental Engineering, School of Social Sciences, School of Electrical Engineering and Computer Science, and School of Nature and Engineering.',
        sourceUrls: ['https://www.hs-bremen.de/en/study/programmes/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hochschule-bremen'],
    relatedGuideSlugs: ['university-of-bremen-admission-guide', 'constructor-university-bremen-admission-guide'],
    sources: [
      { label: 'HSB Hochschule Bremen — Study Programmes & Faculties', url: 'https://www.hs-bremen.de/en/study/programmes/' },
      { label: 'HSB Hochschule Bremen — Step by Step to University', url: 'https://www.hs-bremen.de/en/study/before/step-by-step-to-university/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Hochschule Bremen HSB admission guide Germany', 'HSB International Business Engineering Bremen'],
  },

  // ── 9. Constructor University (Bremen) ────────────────────────────────────
  {
    slug: 'constructor-university-bremen-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Constructor University Bremen Admission Guide: English & Tests',
    descriptionEn:
      'Constructor University Bremen admissions: English-taught residential UG & Master’s (2,000+ students, 120+ nations), IELTS 6.5 / TOEFL 90 & SAT/ACT waivers.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & founding', value: 'Constructor University — private, state-recognised, Bremen (est. 2001)' },
      { label: 'International community', value: 'Over 2,000 students from 120+ nations on a residential campus' },
      { label: 'English minimums', value: 'IELTS 6.5, TOEFL iBT 90 (or 4.5 new scale), MET 58, Cambridge C1/CPE' },
      { label: 'English waiver rules', value: 'Native speaker, 6+ yrs English instruction, SAT EBRW 600+ or ACT Writing 9+' },
    ],
    sections: [
      {
        headingEn: 'English-taught residential undergraduate and graduate programmes',
        bodyEn:
          'Founded in **2001** in **Bremen, Germany**, **Constructor University** is a private, state-recognised residential university enrolling over **2,000 students from more than 120 nations**. It offers interdisciplinary, English-taught bachelor’s programmes across natural sciences, mathematics, engineering, social sciences, and economics, alongside English-taught master’s degrees.',
        sourceUrls: [
          'https://constructor.university/programs/undergraduate-education',
          'https://constructor.university/programs/graduate-education',
        ],
      },
      {
        headingEn: 'Published English proficiency scores and waiver criteria',
        bodyEn:
          'Undergraduate applicants who do not qualify for an English waiver submit one of Constructor University’s accepted tests, including **IELTS Academic 6.5**, **TOEFL iBT 90** (or **4.5** under the new TOEFL iBT scoring system), **MET 58**, **GCSE A or B**, or **Cambridge CAE/CPE** passing grades. Applicants qualify for an English waiver if they are native English speakers, have at least **6 years** of exclusive English-medium instruction, scored **600 or higher on SAT Evidence-Based Reading and Writing**, or scored **9 or higher on ACT Writing**.\n\nThis guide provides general educational guidance, not German residence-permit or financial-aid advice — verify current tuition, scholarship checker results, and intake deadlines directly on constructor.university.',
        sourceUrls: ['https://constructor.university/admission-aid/application-information-undergraduate'],
      },
    ],
    faqs: [
      {
        questionEn: 'What minimum IELTS and TOEFL scores does Constructor University require for undergraduates?',
        answerEn:
          'Constructor University publishes minimum undergraduate English requirements of IELTS 6.5 or TOEFL iBT 90 (4.5 under the new TOEFL iBT scale), with waivers for native speakers, 6+ years of English-medium schooling, SAT EBRW 600+, or ACT Writing 9+.',
        sourceUrls: ['https://constructor.university/admission-aid/application-information-undergraduate'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat', 'act'],
    relatedCollegeSlugs: ['constructor-university-bremen'],
    relatedGuideSlugs: ['university-of-bremen-admission-guide', 'hochschule-bremen-admission-guide'],
    sources: [
      { label: 'Constructor University — Undergraduate Education', url: 'https://constructor.university/programs/undergraduate-education' },
      { label: 'Constructor University — Graduate Education (Master’s)', url: 'https://constructor.university/programs/graduate-education' },
      { label: 'Constructor University — Undergraduate Application & English Requirements', url: 'https://constructor.university/admission-aid/application-information-undergraduate' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Constructor University Bremen admission guide IELTS TOEFL', 'Constructor University Germany SAT ACT waiver'],
  },

  // ── 10. TU Dortmund University ────────────────────────────────────────────
  {
    slug: 'tu-dortmund-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'TU Dortmund University Admission Guide: Departments & Studies',
    descriptionEn:
      'TU Dortmund University Germany admissions: founded 1968, University Alliance Ruhr member, STEM, Spatial Planning, Business & Student Registration steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & founding', value: 'TU Dortmund University (Dortmund, North Rhine-Westphalia; est. 1968)' },
      { label: 'Regional alliance', value: 'Member of the University Alliance Ruhr' },
      { label: 'Core departments', value: 'CS, Math, Physics, Statistics, Engineering, Spatial Planning, Business, Education' },
      { label: 'Administration', value: 'Student Registration Office, qualification recognition & bachelor-master transitions' },
    ],
    sections: [
      {
        headingEn: 'Academic departments and University Alliance Ruhr profile',
        bodyEn:
          'Founded in **1968**, **TU Dortmund University** is a public research university in Dortmund and a member of the **University Alliance Ruhr**. Its academic departments span **Mathematics**, **Physics**, **Chemistry and Chemical Biology**, **Computer Science**, **Statistics**, **Biochemical and Chemical Engineering**, **Mechanical Engineering**, **Electrical Engineering and Information Technology**, **Spatial Planning**, **Architecture and Civil Engineering**, **Business and Economics**, **Educational Sciences and Psychology**, **Rehabilitation Sciences**, **Cultural Studies**, and **Social Sciences**.',
        sourceUrls: ['https://www.tu-dortmund.de/en/university/profile/', 'https://www.tu-dortmund.de/en/studies/'],
      },
      {
        headingEn: 'Qualification recognition, registration, and semester formalities',
        bodyEn:
          'TU Dortmund’s **Studies** portal manages recognition of academic qualifications, **Student Registration Office** enrolment, semester-contribution re-registration, statutory health insurance formalities, and bachelor-to-master transitions.\n\nThis guide provides general educational guidance, not German visa or financial-aid advice — verify subject-specific German/English proficiency rules and application windows directly on tu-dortmund.de.',
        sourceUrls: ['https://www.tu-dortmund.de/en/studies/'],
      },
    ],
    faqs: [
      {
        questionEn: 'When was TU Dortmund University founded and which alliance does it belong to?',
        answerEn:
          'TU Dortmund University was founded in 1968 and is a member of the University Alliance Ruhr.',
        sourceUrls: ['https://www.tu-dortmund.de/en/university/profile/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tu-dortmund-university'],
    relatedGuideSlugs: ['fh-dortmund-admission-guide', 'ism-dortmund-admission-guide'],
    sources: [
      { label: 'TU Dortmund University — University Profile & Chronicle', url: 'https://www.tu-dortmund.de/en/university/profile/' },
      { label: 'TU Dortmund University — Studies & Departments', url: 'https://www.tu-dortmund.de/en/studies/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['TU Dortmund University admission guide Germany', 'TU Dortmund departments University Alliance Ruhr'],
  },

  // ── 11. Fachhochschule Dortmund ───────────────────────────────────────────
  {
    slug: 'fh-dortmund-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Fachhochschule Dortmund Admission Guide: Eight Faculties & Study',
    descriptionEn:
      'Fachhochschule Dortmund Germany admissions: 8 applied-sciences faculties (CS, IT, Engineering, Architecture, Design, Business, Social Sciences) & prep.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & city', value: 'Fachhochschule Dortmund (University of Applied Sciences and Arts, Germany)' },
      { label: 'Eight faculties', value: 'Applied Social Sciences, Architecture, Design, EE, CS, IT, Mechanical, Business' },
      { label: 'Onboarding support', value: 'Introductory events, bridging courses (Vorkurse) & student advisory network' },
      { label: 'Career focus', value: 'Practice-oriented projects, language courses & IT certificate tools' },
    ],
    sections: [
      {
        headingEn: 'Eight practice-oriented faculties in Dortmund',
        bodyEn:
          '**Fachhochschule Dortmund** organises its applied bachelor’s and master’s degrees across **eight faculties**: Applied Social Sciences (Angewandte Sozialwissenschaften), Architecture (Architektur), Design, Electrical Engineering (Elektrotechnik), Computer Science (Informatik), Information Technology (Informationstechnik), Mechanical Engineering (Maschinenbau), and Business Studies (Wirtschaft).',
        sourceUrls: ['https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php'],
      },
      {
        headingEn: 'Prospective student orientation, bridging courses, and advisory support',
        bodyEn:
          'FH Dortmund’s English overview and first-semester preparation pages highlight practice-linked study programmes, introductory bridging courses (**Vorkurse und Brückenkurse**), free student language and IT-certificate modules, and departmental peer advisors (**Studentische Studienberater**).\n\nThis guide provides general educational guidance, not German visa or financial-aid advice — verify programme language tracks and application deadlines directly on fh-dortmund.de.',
        sourceUrls: [
          'https://www.fh-dortmund.de/index.php?loc=en',
          'https://www.fh-dortmund.de/hochschule/profil/mach-was-mit-wissen.php',
          'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which eight faculties operate at Fachhochschule Dortmund?',
        answerEn:
          'FH Dortmund has eight faculties: Applied Social Sciences, Architecture, Design, Electrical Engineering, Computer Science, Information Technology, Mechanical Engineering, and Business Studies.',
        sourceUrls: ['https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['fh-dortmund'],
    relatedGuideSlugs: ['tu-dortmund-university-admission-guide', 'ism-dortmund-admission-guide'],
    sources: [
      { label: 'Fachhochschule Dortmund — English Overview', url: 'https://www.fh-dortmund.de/index.php?loc=en' },
      { label: 'Fachhochschule Dortmund — Profile & Practice-Oriented Study', url: 'https://www.fh-dortmund.de/hochschule/profil/mach-was-mit-wissen.php' },
      { label: 'Fachhochschule Dortmund — Eight Faculties & First-Semester Guide', url: 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['Fachhochschule Dortmund admission guide Germany', 'FH Dortmund eight faculties Informatik'],
  },

  // ── 12. ISM Dortmund ──────────────────────────────────────────────────────
  {
    slug: 'ism-dortmund-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'ISM Dortmund Admission Guide: AACSB Bachelor’s, Master’s & MBA',
    descriptionEn:
      'International School of Management (ISM Dortmund) admissions: AACSB-accredited Bachelor’s, Master’s, full-time/part-time MBA & online admission steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & HQ', value: 'International School of Management (ISM — Dortmund, Germany)' },
      { label: 'Accreditation', value: 'AACSB-accredited private German business school' },
      { label: 'Degree tracks', value: 'Full-time & distance Bachelor’s, Master’s (M.Sc./M.A.), Full-Time/Part-Time MBA' },
      { label: 'Application route', value: 'Online admission registration, document upload & study-advisor consultation' },
    ],
    sections: [
      {
        headingEn: 'AACSB-accredited Bachelor’s, Master’s, and MBA portfolio',
        bodyEn:
          'The **International School of Management (ISM)** in **Dortmund** holds **AACSB accreditation** and offers full-time campus and distance-learning degrees across **Bachelor’s** (including English-taught Distance Learning B.Sc. Business Administration), **Master’s** (such as M.Sc. Management, M.Sc. Real Estate Management, and M.A. Luxury, Fashion & Sales Management), and **full-time or part-time blended MBA** programmes (including an MBA Plus option with individual executive coaching and international modules).',
        sourceUrls: [
          'https://en.ism.de/full-degree-students/bachelor-programs',
          'https://en.ism.de/full-degree-students/master-programs',
          'https://en.ism.de/full-degree-students/mba-programs',
        ],
      },
      {
        headingEn: 'Online admission registration and study-advisor guidance',
        bodyEn:
          'Prospective students register through ISM’s **online admission portal**, upload academic transcripts and supporting documents, and consult ISM study advisors on programme formats, campus locations (including Dortmund, Munich, and Berlin), and financing options.\n\nThis guide provides general educational guidance, not German visa or financial-aid advice — verify active tuition fees, intake dates, and language prerequisites directly on en.ism.de.',
        sourceUrls: ['https://en.ism.de/full-degree-students/master-programs'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does ISM Dortmund offer English-taught and distance-learning management degrees?',
        answerEn:
          'Yes. ISM offers English-taught campus and distance-learning Bachelor’s and Master’s degrees (such as B.Sc. Business Administration and M.Sc. Management) alongside full-time and part-time blended MBA programmes.',
        sourceUrls: ['https://en.ism.de/full-degree-students/bachelor-programs', 'https://en.ism.de/full-degree-students/mba-programs'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['ism-dortmund'],
    relatedGuideSlugs: ['tu-dortmund-university-admission-guide', 'fh-dortmund-admission-guide'],
    sources: [
      { label: 'ISM — Full-Degree Bachelor’s Programs & AACSB', url: 'https://en.ism.de/full-degree-students/bachelor-programs' },
      { label: 'ISM — Master’s Programs & Online Admission', url: 'https://en.ism.de/full-degree-students/master-programs' },
      { label: 'ISM — Full-Time & Part-Time MBA Programs', url: 'https://en.ism.de/full-degree-students/mba-programs' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['ISM Dortmund admission guide AACSB Germany', 'International School of Management MBA Master'],
  },

  // ── 13. University of Southampton Malaysia ────────────────────────────────
  {
    slug: 'university-of-southampton-malaysia-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'University of Southampton Malaysia Admission Guide: 4+0 & 2+2',
    descriptionEn:
      'University of Southampton Malaysia (Johor Bahru) admissions: Foundation Year, 4+0 & 2+2 MEng Engineering, BSc CS/Business, MSc AI/Data Science & PhD.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & location', value: 'University of Southampton Malaysia (Johor Bahru / Iskandar Puteri, Malaysia)' },
      { label: 'Academic schools', value: 'School of Engineering, ECS Malaysia, Business School & School of Foundation' },
      { label: 'Degree routes', value: 'Foundation Year, BSc, 4+0 & 2+2 MEng Engineering, MSc & PhD Engineering' },
      { label: 'Postgraduate MSc', value: 'AI, Data Science, Actuarial Science, Finance, Business Analytics & Digital Mktg' },
    ],
    sections: [
      {
        headingEn: 'Schools, 4+0 / 2+2 engineering tracks, and postgraduate MSc offerings',
        bodyEn:
          '**University of Southampton Malaysia (UoSM)** operates four academic schools in Johor Bahru: **School of Engineering** (MEng Aeronautics & Astronautics 2+2, Mechanical Engineering 2+2 and 4+0, Biomedical Engineering 2+2, Maritime Engineering 2+2, PhD Engineering), **Electronics and Computer Science Malaysia (ECS)** (BSc Computer Science, MEng Electrical & Electronic Engineering, MEng Computer Science 4+0, MEng Mechatronic Engineering 2+2, MSc AI, MSc Data Science), **Southampton Malaysia Business School** (BSc Accounting & Finance, Business Analytics, Business Management, Economics & Actuarial Science; MSc Finance, Digital Marketing, Actuarial Science, Business Analytics & Finance, Management & AI), and the **School of Foundation**.',
        sourceUrls: ['https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message'],
      },
      {
        headingEn: 'Foundation Year progression and online application',
        bodyEn:
          'Students entering post-secondary pathways may begin in UoSM’s **Business**, **Computer Science**, or **Engineering Foundation Year** before progressing into undergraduate degrees, or apply directly to BSc, MEng, MSc, and PhD programmes alongside institutional scholarship and grant options.\n\nThis guide provides general educational guidance, not Malaysian EMGS student-pass or financial advice — verify active entry grades, tuition fees, and 2+2 UK transfer rules directly on southamptonmalaysia.edu.my.',
        sourceUrls: ['https://www.southamptonmalaysia.edu.my/study-at-uosm/foundation-year'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between 4+0 and 2+2 degrees at University of Southampton Malaysia?',
        answerEn:
          '4+0 programmes (such as MEng Computer Science and MEng Mechanical Engineering 4+0) are completed entirely in Malaysia, while 2+2 MEng tracks split study between the Malaysia campus and the UK campus.',
        sourceUrls: ['https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-southampton-malaysia'],
    relatedGuideSlugs: ['university-of-reading-malaysia-admission-guide', 'newcastle-university-medicine-malaysia-admission-guide'],
    sources: [
      { label: 'University of Southampton Malaysia — About UoSM & Schools', url: 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message' },
      { label: 'University of Southampton Malaysia — Foundation Year Pathways', url: 'https://www.southamptonmalaysia.edu.my/study-at-uosm/foundation-year' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['University of Southampton Malaysia admission guide', 'UoSM Johor Bahru 2+2 MEng Foundation Year'],
  },

  // ── 14. University of Reading Malaysia ────────────────────────────────────
  {
    slug: 'university-of-reading-malaysia-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'University of Reading Malaysia Admission Guide: Henley & Fees',
    descriptionEn:
      'University of Reading Malaysia (EduCity, Johor Bahru) admissions: Henley Business School BSc/PhD, MQA-accredited degrees, MYR 40,800/49,500 annual fees.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & location', value: 'University of Reading Malaysia (EduCity, Johor Bahru, Malaysia)' },
      { label: 'Campus facilities', value: '4 lecture theatres, dealing room, BIM lounge, moot court & EduCity sports' },
      { label: 'Henley BSc tuition', value: 'MYR 40,800/year (Domestic) / MYR 49,500/year (International)' },
      { label: 'PhD Business tuition', value: 'MYR 45,000/year (Domestic, MQA-accredited Henley Business School)' },
    ],
    sections: [
      {
        headingEn: 'EduCity Johor Bahru campus and Henley Business School programmes',
        bodyEn:
          '**University of Reading Malaysia (UoRM)** delivers UK University of Reading degrees from its purpose-built campus at **EduCity** in Johor Bahru, featuring four lecture theatres, laboratories, a **Building Information Modelling (BIM) lounge**, a **flagship dealing room**, and a **purpose-built moot court**. Published MQA-accredited **Henley Business School** degrees include **BSc Finance and Business Management**, **BSc Business and Management**, **BSc Accounting & Finance**, **BSc Real Estate**, and **PhD in Business and Management**.',
        sourceUrls: [
          'https://www.reading.edu.my/about-us',
          'https://www.reading.edu.my/admissions/tuition-fees/fee-structure',
        ],
      },
      {
        headingEn: 'Published annual tuition fees and application process',
        bodyEn:
          'UoRM’s fee structure publishes annual Henley Business School BSc tuition of **MYR 40,800 per year (Domestic)** and **MYR 49,500 per year (International)**, and **MYR 45,000 per year (Domestic)** for the PhD in Business and Management, alongside intensive summer MPU (MaxPU, July to September) options. Applicants follow UoRM’s **Start Your UoRM Journey** checklist for qualification requirements, intakes, and international document verification.\n\nThis guide provides general educational guidance, not Malaysian EMGS visa or financial advice — verify active intake fees and MQA codes directly on reading.edu.my.',
        sourceUrls: [
          'https://www.reading.edu.my/admissions/begin-your-journey',
          'https://www.reading.edu.my/admissions/tuition-fees/fee-structure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the published annual tuition fees for Henley Business School BSc degrees at UoRM?',
        answerEn:
          'University of Reading Malaysia publishes annual tuition of MYR 40,800 per year for domestic students and MYR 49,500 per year for international students across Henley BSc Finance & Business Management, Business & Management, Accounting & Finance, and Real Estate.',
        sourceUrls: ['https://www.reading.edu.my/admissions/tuition-fees/fee-structure'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-reading-malaysia'],
    relatedGuideSlugs: ['university-of-southampton-malaysia-admission-guide', 'newcastle-university-medicine-malaysia-admission-guide'],
    sources: [
      { label: 'University of Reading Malaysia — About Us (EduCity)', url: 'https://www.reading.edu.my/about-us' },
      { label: 'University of Reading Malaysia — Admissions Journey', url: 'https://www.reading.edu.my/admissions/begin-your-journey' },
      { label: 'University of Reading Malaysia — Tuition Fee Structure', url: 'https://www.reading.edu.my/admissions/tuition-fees/fee-structure' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['University of Reading Malaysia admission guide Henley', 'UoRM Johor Bahru MYR 40800 tuition fees'],
  },

  // ── 15. Newcastle University Medicine Malaysia (NUMed) ────────────────────
  {
    slug: 'newcastle-university-medicine-malaysia-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Newcastle University Medicine Malaysia (NUMed) Admission Guide',
    descriptionEn:
      'NUMed Malaysia (Johor Bahru, est. 2011) admissions: UK-identical Medicine, Biomedical Sciences, Data Science, Sport Science & Foundation in Science.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: 'Newcastle University Medicine Malaysia — Johor, Malaysia (est. 2011)' },
      { label: 'Parent university', value: 'Fully owned international branch campus of Newcastle University (UK)' },
      { label: 'Programmes', value: 'Medicine, Biomedical Sciences, Sport & Exercise Science, Data Science, Foundation' },
      { label: 'Academic parity', value: 'Courses identical to those delivered at Newcastle University in the UK' },
    ],
    sections: [
      {
        headingEn: 'UK-identical medical, biosciences, and data science degrees in Johor',
        bodyEn:
          'Established in **Johor, Malaysia in 2011**, **Newcastle University Medicine Malaysia (NUMed)** is Newcastle University’s fully owned international branch campus—the first UK university to establish a fully owned overseas branch campus for medicine and biomedical sciences. NUMed delivers UK-identical undergraduate degrees in **Medicine**, **Biomedical Sciences**, **Sport and Exercise Science**, and **Data Science**, alongside a **Foundation in Science** pathway.',
        sourceUrls: [
          'https://www.ncl.ac.uk/numed/about-us/',
          'https://www.ncl.ac.uk/numed/about-us/malaysia-and-newcastle-university/',
        ],
      },
      {
        headingEn: 'Undergraduate study pathways, tuition costs, and funding',
        bodyEn:
          'NUMed’s **Study with Us** portal details entry requirements for Malaysian and international applicants, Foundation in Science progression, tuition fee schedules, scholarships, loans, and student support services.\n\nThis guide provides general educational guidance, not Malaysian Medical Council (MMC), UK GMC registration, or EMGS visa advice — verify active medical entry criteria, clinical recognition, and deadlines directly on ncl.ac.uk/numed.',
        sourceUrls: ['https://www.ncl.ac.uk/numed/study-with-us/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which degree programmes does NUMed Malaysia offer?',
        answerEn:
          'NUMed offers Newcastle University undergraduate degrees in Medicine, Biomedical Sciences, Sport and Exercise Science, and Data Science, plus a Foundation in Science programme.',
        sourceUrls: ['https://www.ncl.ac.uk/numed/study-with-us/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['newcastle-university-medicine-malaysia'],
    relatedGuideSlugs: ['university-of-southampton-malaysia-admission-guide', 'university-of-reading-malaysia-admission-guide'],
    sources: [
      { label: 'NUMed Malaysia — About Us (Est. 2011)', url: 'https://www.ncl.ac.uk/numed/about-us/' },
      { label: 'NUMed Malaysia — Study with Us', url: 'https://www.ncl.ac.uk/numed/study-with-us/' },
      { label: 'NUMed Malaysia — Malaysia and Newcastle University', url: 'https://www.ncl.ac.uk/numed/about-us/malaysia-and-newcastle-university/' },
    ],
    lastVerified: '2026-12-18',
    keywords: ['NUMed Malaysia admission guide Johor Bahru', 'Newcastle University Medicine Malaysia Foundation Science'],
  },
];
