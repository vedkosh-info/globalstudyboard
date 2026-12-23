import type { Guide } from '@/lib/guides';

/**
 * Wave 45B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,311 -> 4,329 guides)
 * paired with the 18 Wave 45B secular first-order subdivision & regional city-hub unlocker colleges
 * (1,484 -> 1,502 colleges — crossing 1,500+ colleges!), unlocking 8 brand-new published place directories
 * (525 -> 533 — crossing 530+ place directories!) across 5 countries & 4 peer destinations:
 *   - UK — Northern Ireland (4: Belfast x3 + Londonderry x1 -> completes 4/4 UK nations AND unlocks Belfast!)
 *   - Canada — Prince Edward Island (2 joining UPEI -> completes 10/10 Canadian provinces!)
 *   - USA — Indianapolis, Indiana (3 -> unlocks Indianapolis!)
 *   - Europe — Lyon, France (3 -> unlocks Lyon!) & Valencia, Spain (3 -> unlocks Valencia!)
 *   - India — Bilaspur, Chhattisgarh (3 -> unlocks BOTH Raipur AND Bilaspur!)
 *
 * Every fact, academic unit, admission route, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-21 in scratch/wave45b-consolidated-provenance.json (69/69 PASS).
 */
export const WAVE45B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Queen’s University Belfast ─────────────────────────────────────────
  {
    slug: 'queens-university-belfast-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Queen’s University Belfast Admission Guide',
    descriptionEn:
      'Queen’s University Belfast admissions: founded 1845, Russell Group 3 faculties & 15 schools, UCAS vs direct international applications, and PG routes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & location', value: 'Public research university (Russell Group) in Belfast, Northern Ireland (founded 1845; independent 1908)' },
      { label: 'Academic structure', value: '3 Faculties and 15 Schools across Arts/Humanities/Law/Business, Engineering/Physical Sciences & Medicine/Health' },
      { label: 'Undergraduate entry', value: 'UCAS for full-time UK entry (up to 5 choices); direct route for part-time or single-choice international applicants' },
      { label: 'Postgraduate & skills', value: 'Full-time/part-time Master’s, PhD research degrees & 2026/27 Advance ME Higher funded microcredentials' },
    ],
    sections: [
      {
        headingEn: 'Russell Group heritage and three-faculty academic structure in Belfast',
        bodyEn:
          '**Queen’s University Belfast** was founded in **1845** as Queen’s College Belfast, became an independent university in **1908**, and is a member of the **Russell Group** of UK research-intensive universities.\n\n- **Three Faculties & fifteen Schools:** Academic delivery spans the **Faculty of Arts, Humanities and Social Sciences** (Schools of Arts, English and Languages; History, Anthropology, Philosophy and Politics; Law; Social Sciences, Education and Social Work; Queen’s Business School; plus the Institute of Irish Studies and Queen’s Institute for Peace, Security and Justice), the **Faculty of Engineering and Physical Sciences** (Schools of Chemistry and Chemical Engineering; Electronics, Electrical Engineering and Computer Science; Mathematics and Physics; Mechanical and Aerospace Engineering; Natural and Built Environment; Psychology), and the **Faculty of Medicine, Health and Life Sciences** (Schools of Biological Sciences; Medicine, Dentistry and Biomedical Sciences; Nursing and Midwifery; Pharmacy).',
        sourceUrls: [
          'https://www.qub.ac.uk/about/',
          'https://www.qub.ac.uk/about/Leadership-and-structure/Faculties-and-Schools/',
        ],
      },
      {
        headingEn: 'Undergraduate UCAS vs direct applications, postgraduate degrees, and international support',
        bodyEn:
          'Queen’s publishes clear routes for domestic, Republic of Ireland, Great Britain, and overseas applicants.\n\n- **Undergraduate applications:** Full-time UK undergraduate applications run through **UCAS** (opening in September for entry the following year; up to **5 course choices**, personal statement, and reference). Applicants may apply **directly to Queen’s** only if applying for **part-time** undergraduate study or if they are an **international applicant** applying exclusively to Queen’s (or asked to submit advance information). Non-native English speakers must meet course English requirements; students not meeting direct entry criteria may explore preparation pathways at the on-campus **Queen’s University Belfast International Study Centre**.\n- **Postgraduate study:** Queen’s offers full-time and part-time **Master’s degrees**, **PhD research degrees**, and 2026/27 **Advance ME Higher** funded microcredentials supporting Northern Ireland’s advanced manufacturing and digital skills sectors.\n\nThis guide provides general educational guidance, not UK immigration or admissions advice — verify course entry criteria, country equivalencies, and UK Student visa rules directly on qub.ac.uk.',
        sourceUrls: [
          'https://www.qub.ac.uk/Study/Undergraduate/How-to-apply/',
          'https://www.qub.ac.uk/Study/postgraduate/',
          'https://www.qub.ac.uk/Study/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students apply directly to Queen’s University Belfast instead of using UCAS?',
        answerEn:
          'Queen’s states that international undergraduate applicants may apply directly to the university if they wish to apply only for a course at Queen’s (or if asked for advance information); otherwise full-time undergraduate applications go through UCAS.',
        sourceUrls: ['https://www.qub.ac.uk/Study/Undergraduate/How-to-apply/'],
      },
      {
        questionEn: 'How many faculties and schools make up Queen’s University Belfast?',
        answerEn:
          'Queen’s University Belfast is organized into three Faculties (Arts, Humanities and Social Sciences; Engineering and Physical Sciences; Medicine, Health and Life Sciences) encompassing fifteen Schools.',
        sourceUrls: ['https://www.qub.ac.uk/about/Leadership-and-structure/Faculties-and-Schools/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['queens-university-belfast'],
    relatedGuideSlugs: ['belfast-metropolitan-college-admission-guide', 'stranmillis-university-college-admission-guide'],
    sources: [
      { label: 'Queen’s University Belfast — About Us', url: 'https://www.qub.ac.uk/about/' },
      { label: 'Queen’s University Belfast — Faculties and Schools', url: 'https://www.qub.ac.uk/about/Leadership-and-structure/Faculties-and-Schools/' },
      { label: 'Queen’s University Belfast — Undergraduate How to Apply', url: 'https://www.qub.ac.uk/Study/Undergraduate/How-to-apply/' },
      { label: 'Queen’s University Belfast — Postgraduate Study', url: 'https://www.qub.ac.uk/Study/postgraduate/' },
      { label: 'Queen’s University Belfast — International Students', url: 'https://www.qub.ac.uk/Study/international-students/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Queens University Belfast admission guide', 'QUB Northern Ireland UCAS international application'],
  },

  // ── 2. Belfast Metropolitan College ───────────────────────────────────────
  {
    slug: 'belfast-metropolitan-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Belfast Metropolitan College Admission Guide',
    descriptionEn:
      'Belfast Metropolitan College (Northern Ireland) Higher Education admissions: Degrees, Foundation Degrees, HNDs, QUB/Ulster/OU partners & UCAS criteria.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & location', value: 'Northern Ireland’s largest Further and Higher Education College (Belfast, UK)' },
      { label: 'Higher Education awards', value: 'Degrees, Foundation Degrees, HNDs, HNCs & Higher Level Apprenticeships (Sept 2027 open)' },
      { label: 'University partners', value: 'Queen’s University Belfast, Ulster University & The Open University' },
      { label: 'Application & English', value: 'Up to 5 courses online; programme UCAS points + GCSE English Grade C/4 or equivalent' },
    ],
    sections: [
      {
        headingEn: 'Higher Education qualifications and university degree partnerships',
        bodyEn:
          '**Belfast Metropolitan College (Belfast Met)** is the largest Further and Higher Education College in Northern Ireland, delivering courses from Level 1 and apprenticeships through **Degrees**, **Foundation Degrees**, **Higher National Diplomas (HNDs)**, **Higher National Certificates (HNCs)**, and **Higher Level Apprenticeships (HLAs)**.\n\n- **University partnerships & dual enrolment:** Belfast Met partners with **Queen’s University Belfast**, **Ulster University**, and **The Open University** to deliver Degree and Foundation Degree courses where enrolled students receive university entitlements alongside college teaching.\n- **Progression routes:** Level 5 **Foundation Degrees** and **HNDs** focus on practical industry skills and can lead to progression into the second or final year of a related full university degree subject to entry requirements.',
        sourceUrls: [
          'https://www.belfastmet.ac.uk/about-us',
          'https://www.belfastmet.ac.uk/full-time/higher-education',
        ],
      },
      {
        headingEn: 'Online application limit (up to 5 courses) and Higher Education entry criteria',
        bodyEn:
          'Applications for **September 2027** Higher Education courses open directly via Belfast Met’s course search and online portal.\n\n- **Five-course cap & paper option:** Applicants add desired programmes to their basket and submit up to **5 courses** online (applying to more than five may delay processing); paper applications can be requested via studentportal@belfastmet.ac.uk.\n- **UCAS points & GCSE English baseline:** Every Higher Education programme publishes minimum **UCAS points** (plus subject-specific prerequisites where applicable; qualifications must be completed and certified by the course start date). Full-time Higher Education courses also require a minimum **GCSE English Language Grade C/4** (or Level 2 Certificate in Essential Skills Literacy, or accepted equivalent/ESOL across Reading, Writing, Speaking, and Listening where permitted by the course).\n\nThis guide provides general educational guidance, not official UK admissions advice — verify individual course tariff points and fee-status rules directly on belfastmet.ac.uk.',
        sourceUrls: [
          'https://www.belfastmet.ac.uk/full-time/higher-education',
          'https://www.belfastmet.ac.uk/full-time/how-to-apply',
          'https://www.belfastmet.ac.uk/full-time/higher-education/entry-criteria-higher-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities partner with Belfast Metropolitan College for Higher Education degrees?',
        answerEn:
          'Belfast Met’s Higher Education page lists Queen’s University Belfast, Ulster University, and The Open University as Higher Education partners delivering Degree and Foundation Degree courses.',
        sourceUrls: ['https://www.belfastmet.ac.uk/full-time/higher-education'],
      },
      {
        questionEn: 'How many courses can an applicant apply for at Belfast Metropolitan College?',
        answerEn:
          'Belfast Met instructs applicants to apply for up to five courses through its online portal (applying for more than five courses can delay processing).',
        sourceUrls: ['https://www.belfastmet.ac.uk/full-time/how-to-apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['belfast-metropolitan-college'],
    relatedGuideSlugs: ['queens-university-belfast-admission-guide', 'north-west-regional-college-admission-guide'],
    sources: [
      { label: 'Belfast Metropolitan College — About Us', url: 'https://www.belfastmet.ac.uk/about-us' },
      { label: 'Belfast Metropolitan College — Higher Education', url: 'https://www.belfastmet.ac.uk/full-time/higher-education' },
      { label: 'Belfast Metropolitan College — How to Apply', url: 'https://www.belfastmet.ac.uk/full-time/how-to-apply' },
      { label: 'Belfast Metropolitan College — Higher Education Entry Criteria', url: 'https://www.belfastmet.ac.uk/full-time/higher-education/entry-criteria-higher-education' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Belfast Met Higher Education admissions', 'Belfast Metropolitan College Foundation Degree HND'],
  },

  // ── 3. Stranmillis University College ─────────────────────────────────────
  {
    slug: 'stranmillis-university-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Stranmillis University College (Belfast) Admission Guide',
    descriptionEn:
      'Stranmillis University College (Belfast) admissions: Queen’s University Belfast college offering BEd, Early Childhood, PE & Sport, MEd, PGCE & DProf.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Status & location', value: 'University college of Queen’s University Belfast in Belfast, Northern Ireland' },
      { label: 'Undergraduate tracks', value: 'BEd (Primary & Post-Primary), BA Early Childhood Studies, BSc PE & Sport, Foundation Degrees' },
      { label: 'Postgraduate & DProf', value: 'MEd, MTeach, MA Early Childhood Studies, PGCE & Doctorate in Educational Professional Practice (DProf)' },
      { label: 'Placements & exchange', value: '750+ school/education placement partners; 1- or 2-semester bilateral international exchange' },
    ],
    sections: [
      {
        headingEn: 'Specialist teacher education, early childhood, and sport degrees in Belfast',
        bodyEn:
          '**Stranmillis University College** is a university college of **Queen’s University Belfast** specializing in teacher education, early childhood studies, physical education, and educational research, supported by **over 750 school, education, and alternative placement partners** where **100% of undergraduate students** complete work-based professional placements.\n\n- **Undergraduate programmes:** Full-time and part-time **Foundation Degrees** in Early Childhood Studies and Physical Education and Sport, **BA (Hons) Early Childhood Studies**, **BSc (Hons) Physical Education and Sport**, and **BEd (Hons)** degrees in **Primary Education** and **Post-Primary** specialisms (including Business and Enterprise, Mathematics, and Technology and Design).\n- **Postgraduate & doctoral pathways:** Includes **Master of Education (MEd)** pathways (Learning Diversity and Inclusive Practices, Education Studies), **Master of Teaching (MTeach)**, **MA Early Childhood Studies**, **PGCE** options (Early Years, Autism Studies, Digital Skills, Leading Skills Development, STEM Education), and the **Doctorate in Educational Professional Practice (DProf)**.',
        sourceUrls: [
          'https://www.stran.ac.uk/about-us/',
          'https://www.stran.ac.uk/courses/',
          'https://www.stran.ac.uk/courses/undergraduate/',
          'https://www.stran.ac.uk/international-students/international-exchange/',
        ],
      },
      {
        headingEn: 'International exchange nominations and study-abroad mobility',
        bodyEn:
          'All Stranmillis undergraduates have access to study-abroad opportunities, and the college hosts incoming international students on semester-long and short-term programmes.\n\n- **Bilateral International Exchange Programme:** Open to student teachers, teaching assistants, and learners in community education, sport, health promotion, and youth work whose home university holds a bilateral **Inter-Institutional Agreement** with Stranmillis.\n- **Nomination requirement:** Incoming exchange candidates must first be nominated by their home institution’s International Office for a one- or two-semester stay and can direct inquiries to the International Team (International@Stran.ac.uk).\n\nThis guide provides general educational guidance, not UK admissions or visa advice — confirm current UCAS course codes, interview criteria, and partner agreements directly on stran.ac.uk.',
        sourceUrls: [
          'https://www.stran.ac.uk/about-us/',
          'https://www.stran.ac.uk/international-students/international-exchange/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree levels does Stranmillis University College offer?',
        answerEn:
          'Stranmillis University College offers Foundation Degrees, BA (Hons), BSc (Hons), and BEd (Hons) undergraduate degrees, postgraduate PGCE, MA, MEd, and MTeach qualifications, and the Doctorate in Educational Professional Practice (DProf).',
        sourceUrls: ['https://www.stran.ac.uk/courses/'],
      },
      {
        questionEn: 'How do international exchange students apply to Stranmillis University College?',
        answerEn:
          'Incoming exchange students must attend a partner university holding an Inter-Institutional Agreement with Stranmillis and be nominated first by their home institution’s International Office for a one- or two-semester exchange.',
        sourceUrls: ['https://www.stran.ac.uk/international-students/international-exchange/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['stranmillis-university-college'],
    relatedGuideSlugs: ['queens-university-belfast-admission-guide', 'belfast-metropolitan-college-admission-guide'],
    sources: [
      { label: 'Stranmillis University College — About Us', url: 'https://www.stran.ac.uk/about-us/' },
      { label: 'Stranmillis University College — Courses Directory', url: 'https://www.stran.ac.uk/courses/' },
      { label: 'Stranmillis University College — Undergraduate Courses', url: 'https://www.stran.ac.uk/courses/undergraduate/' },
      { label: 'Stranmillis University College — International Exchange Programme', url: 'https://www.stran.ac.uk/international-students/international-exchange/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Stranmillis University College Belfast admissions', 'Stranmillis BEd Early Childhood MEd DProf'],
  },

  // ── 4. North West Regional College (NWRC) ─────────────────────────────────
  {
    slug: 'north-west-regional-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'North West Regional College (NWRC) Admission Guide',
    descriptionEn:
      'North West Regional College (Londonderry/Derry, Northern Ireland) admissions: five campuses, Sept 2027 Foundation Degrees/HNDs, age 16+ & UKVI rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & campuses', value: 'Public FE & HE college in Northern Ireland (~10,000 students; Strand Road, Springtown, Limavady, Greystone, Strabane)' },
      { label: 'Higher Education', value: 'Foundation Degrees, HNDs, HNCs, Higher Level Apprenticeships & professional body courses (Sept 2027 open)' },
      { label: 'Domestic minimum age', value: 'Aged 16 or over on or before July 1 in the year of entry for full-time courses' },
      { label: 'International route', value: 'Separate international application form for Level 3+ Ofqual routes leading to Level 6 (ROI visa-exempt)' },
    ],
    sections: [
      {
        headingEn: 'Five Northern Ireland campuses and Higher Education qualification routes',
        bodyEn:
          '**North West Regional College (NWRC)** is a publicly funded Further and Higher Education College serving approximately **10,000 students** and **800 staff** across five campuses: **Strand Road** and **Springtown** in **Londonderry/Derry** (Strand Road, BT48 7AL, County Londonderry), **Limavady**, **Greystone**, and **Strabane**.\n\n- **Higher Education offerings (September 2027 open):** Across **over 500 courses in 18 subject areas**, NWRC’s Higher Education division awards **Foundation Degrees**, **HNDs**, **HNCs**, **Higher Level Apprenticeships**, and regulated professional development programmes in full-time and part-time modes, with progression routes to universities across Northern Ireland and the UK.\n- **Strand Road Campus facilities:** NWRC’s largest campus houses a 170-seat theatre, dance/media/TV/radio/photography studios, art and design studios, early years and practical healthcare training suites, computing suites, sports labs, and science laboratories.',
        sourceUrls: [
          'https://www.nwrc.ac.uk/about/the-college/about-nwrc',
          'https://www.nwrc.ac.uk/about/our-venues/campus-and-facilities/strand-road',
          'https://www.nwrc.ac.uk/study/higher-education',
          'https://www.nwrc.ac.uk/study/apply/how-to-apply',
          'https://www.nwrc.ac.uk/study/i-am/an-international-student',
        ],
      },
      {
        headingEn: 'Domestic applications vs separate international UKVI procedures',
        bodyEn:
          'Application channels at NWRC depend on residency status and qualification level.\n\n- **Domestic applicants:** Full-time applicants must be **over 16 years of age on or before July 1** in the year of entry and follow course-specific entry requirements listed on the NWRC website or Course Guide; selected programmes require an interview or audition.\n- **International applicants & UKVI:** International students must complete a **separate international application form** rather than the standard NWRC online application. NWRC accepts international applications for **Ofqual Level 3 or above courses leading to a Level 6 qualification** under UK Visas and Immigration (**UKVI**) Student Visa rules (age 16+, licensed sponsor offer, maintenance/tuition funds, English proficiency, and parental consent for 16–17 year olds); **citizens of the Republic of Ireland do not require a visa** to study at NWRC.\n\nThis guide provides general educational guidance, not UK immigration advice — verify active course availability and UKVI sponsorship rules directly on nwrc.ac.uk.',
        sourceUrls: [
          'https://www.nwrc.ac.uk/study/apply/how-to-apply',
          'https://www.nwrc.ac.uk/study/i-am/an-international-student',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should international students use North West Regional College’s standard online application?',
        answerEn:
          'No. NWRC’s How to Apply page states that international students must submit a separate international application form and should not use the standard NWRC online application process.',
        sourceUrls: ['https://www.nwrc.ac.uk/study/apply/how-to-apply'],
      },
      {
        questionEn: 'Do citizens of the Republic of Ireland need a UK visa to study at NWRC?',
        answerEn:
          'NWRC’s International Students page states that citizens of the Republic of Ireland do not require a visa to study at the college.',
        sourceUrls: ['https://www.nwrc.ac.uk/study/i-am/an-international-student'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['north-west-regional-college'],
    relatedGuideSlugs: ['belfast-metropolitan-college-admission-guide', 'queens-university-belfast-admission-guide'],
    sources: [
      { label: 'NWRC — About Us & Five Campuses', url: 'https://www.nwrc.ac.uk/about/the-college/about-nwrc' },
      { label: 'NWRC — Strand Road Campus (Londonderry/Derry)', url: 'https://www.nwrc.ac.uk/about/our-venues/campus-and-facilities/strand-road' },
      { label: 'NWRC — Higher Education', url: 'https://www.nwrc.ac.uk/study/higher-education' },
      { label: 'NWRC — How to Apply', url: 'https://www.nwrc.ac.uk/study/apply/how-to-apply' },
      { label: 'NWRC — International Students', url: 'https://www.nwrc.ac.uk/study/i-am/an-international-student' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['NWRC Londonderry Derry admissions', 'North West Regional College Higher Education Northern Ireland'],
  },

  // ── 5. Holland College (PEI, Canada) ──────────────────────────────────────
  {
    slug: 'holland-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Holland College (PEI, Canada) Admission Guide',
    descriptionEn:
      'Holland College (Charlottetown, PEI) admissions: founded 1969, 60+ full-time programs, MyDashboard Oct 15/Feb 28 dates, and DLI O19220082122.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & location', value: 'Public career-focused college founded 1969 in Charlottetown, Prince Edward Island' },
      { label: 'Program breadth', value: '60+ full-time programs across Prince of Wales Campus, Summerside Waterfront, West Prince & specialty centres' },
      { label: 'Application dates', value: 'MyDashboard portal: Oct 15 early review, Feb 28 competitive review, largest offer batch in March' },
      { label: 'International DLI', value: 'Designated Learning Institution O19220082122; English instruction & PGWP rule check' },
    ],
    sections: [
      {
        headingEn: '60+ hands-on full-time programs across Prince Edward Island',
        bodyEn:
          'Founded in **1969**, **Holland College** is a publicly funded post-secondary Designated Learning Institution in **Prince Edward Island** offering **more than 60 full-time programs** with practicums, internships, and applied training.\n\n- **Campuses & specialist centres:** Delivery spans **Prince of Wales Campus** (Charlottetown, including apartment-style residences), **Summerside Waterfront Campus**, **West Prince Campus**, **Tourism & Culinary Centre**, **Atlantic Police Academy**, **Marine Training Centre**, **Georgetown Centre**, **Cleantech Academy**, and Distance Learning.\n- **Published academic fields:** Full-time listings span business and hospitality (Business Administration, Accounting Technology, Culinary Arts, Human Resource Management), technology and trades (Artificial Intelligence and Data Analytics, Computer Information Systems, Cybersecurity, Electromechanical Technology, Construction Technology and Management), and health/science/education (Bioscience Joint Degree and Bioscience Technology, Dental Assisting, Advanced Care Paramedicine, Early Childhood Care and Education, Kinesiology).',
        sourceUrls: [
          'https://www.hollandcollege.com/about/index.html',
          'https://www.hollandcollege.com/academics/full-time-programs/index.html',
          'https://www.hollandcollege.com/admissions/international/index.html',
        ],
      },
      {
        headingEn: 'MyDashboard application timeline, required documents, and international rules',
        bodyEn:
          'Domestic and international candidates apply and track decisions online via **MyDashboard** (application fees are non-refundable).\n\n- **Core required documents:** All applicants must upload a **high school transcript** and a **resume** (plus post-secondary transcripts if previously enrolled, and program-specific items such as portfolios, certificates, or medical forms). International applicants may be asked to validate credentials through Holland College’s **TEC** partnership.\n- **Key review dates:** Early consideration begins **October 15**, the **competitive program review date is February 28**, and the largest wave of acceptance offers is sent in **March**, with late applications considered while seats remain.\n- **International students (DLI O19220082122):** Instruction is in **English**, and all applicants whose first language is not English must prove English proficiency. Holland College flags that Canadian **Post-Graduation Work Permit (PGWP)** eligibility guidelines changed on **November 1, 2024**, so international students should verify program-level PGWP status before enrolling.\n\nThis guide provides general educational guidance, not Canadian immigration advice — confirm program prerequisites, tuition breakdowns, and IRCC study-permit rules directly on hollandcollege.com.',
        sourceUrls: [
          'https://www.hollandcollege.com/admissions/how-to-apply.html',
          'https://www.hollandcollege.com/admissions/international/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Holland College’s key application review dates?',
        answerEn:
          'Holland College begins early application review on October 15, sets February 28 as its competitive program review date, sends its largest wave of offers in March, and continues accepting applications while seats remain.',
        sourceUrls: ['https://www.hollandcollege.com/admissions/how-to-apply.html'],
      },
      {
        questionEn: 'What is Holland College’s Designated Learning Institution (DLI) number?',
        answerEn:
          'Holland College’s International Student Hub lists Designated Learning Institution Number O19220082122.',
        sourceUrls: ['https://www.hollandcollege.com/admissions/international/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['holland-college'],
    relatedGuideSlugs: ['university-of-prince-edward-island-admission-guide', 'college-de-l-ile-admission-guide'],
    sources: [
      { label: 'Holland College — About Holland College', url: 'https://www.hollandcollege.com/about/index.html' },
      { label: 'Holland College — Full-Time Programs', url: 'https://www.hollandcollege.com/academics/full-time-programs/index.html' },
      { label: 'Holland College — How to Apply', url: 'https://www.hollandcollege.com/admissions/how-to-apply.html' },
      { label: 'Holland College — International Student Hub', url: 'https://www.hollandcollege.com/admissions/international/index.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Holland College PEI admission guide', 'Holland College Charlottetown DLI O19220082122 MyDashboard'],
  },

  // ── 6. Collège de l’Île (PEI, Canada) ─────────────────────────────────────
  {
    slug: 'college-de-l-ile-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Collège de l’Île (PEI, Canada) Admission Guide',
    descriptionEn:
      'Collège de l’Île (Prince Edward Island) admissions: French-language career programs, Charlottetown campuses, CCNB links & international student care.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & locations', value: 'Francophone college on Prince Edward Island (main campus on Kent Street & Carrefour satellite in Charlottetown)' },
      { label: 'Language & delivery', value: 'French-language labor-market programs (7 open programs); in-person, satellite & Moodle/Teams delivery' },
      { label: 'Institutional partner', value: 'Offers select collaborative programs with New Brunswick Community College (CCNB)' },
      { label: 'International support', value: 'Language services, mandatory international health insurance included in tuition, off-campus housing guidance' },
    ],
    sections: [
      {
        headingEn: 'French-language career programs and Charlottetown campuses',
        bodyEn:
          '**Collège de l’Île** delivers **French-language** post-secondary career programs in **Prince Edward Island** (**7 open programs** and **5 scholarships available** listed on its English home page, with a published 98% success rate), combining small-group personalized instruction with collaborations alongside institutions such as **New Brunswick Community College (CCNB)**.\n\n- **Campuses & flexible delivery:** Courses operate from the main **Kent Street** campus and the **Carrefour de l’Isle Saint-Jean** satellite site in **Charlottetown**, supported by classroom videoconferencing and the **Moodle/Teams** distance-learning platform (note that some courses and programs require physical presence with the instructor).\n- **Job-market alignment & scholarships:** The college emphasizes labor-market programs designed for local and Canadian career pathways—highlighting the advantage of bilingual French/English skills—backed by annual institutional scholarship listings.',
        sourceUrls: [
          'https://collegedelile.ca/en',
          'https://collegedelile.ca/en/admission/etudier-au-college-de-l-ile',
        ],
      },
      {
        headingEn: 'International student settlement, housing reality, and insurance rules',
        bodyEn:
          'Collège de l’Île publishes practical settlement guidance for international learners relocating to Prince Edward Island.\n\n- **Language support:** Students developing proficiency in French or English have access to institutional language-improvement services and dedicated student staff.\n- **Off-campus housing planning:** The college **does not operate student residences**. Students arrange private rentals or limited host-family placements (with support available from the Francophone Integration Cooperative), and the college explicitly advises planning early due to tight housing availability and high inflation on PEI.\n- **Health insurance:** International students are required to carry **international health insurance** alongside medical and dental coverage; Collège de l’Île provides this automatically within tuition.\n\nThis guide provides general educational guidance, not Canadian immigration advice — verify open-program intakes, French proficiency prerequisites, and federal study-permit requirements directly on collegedelile.ca.',
        sourceUrls: ['https://collegedelile.ca/en/admission/s-installer-au-canada'],
      },
    ],
    faqs: [
      {
        questionEn: 'What language are Collège de l’Île programs taught in?',
        answerEn:
          'Collège de l’Île offers French-language programs tailored to the Prince Edward Island and Canadian job market, including collaborative programs with New Brunswick Community College (CCNB).',
        sourceUrls: ['https://collegedelile.ca/en/admission/etudier-au-college-de-l-ile'],
      },
      {
        questionEn: 'Does Collège de l’Île provide on-campus student residences?',
        answerEn:
          'No. Collège de l’Île’s Moving to Canada page states that it does not offer student residences; students arrange private housing or limited host-family stays, with search support available via the Francophone Integration Cooperative.',
        sourceUrls: ['https://collegedelile.ca/en/admission/s-installer-au-canada'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['college-de-l-ile'],
    relatedGuideSlugs: ['holland-college-admission-guide', 'university-of-prince-edward-island-admission-guide'],
    sources: [
      { label: 'Collège de l’Île — English Home & Campuses', url: 'https://collegedelile.ca/en' },
      { label: 'Collège de l’Île — Study at Collège de l’Île', url: 'https://collegedelile.ca/en/admission/etudier-au-college-de-l-ile' },
      { label: 'Collège de l’Île — Moving to Canada', url: 'https://collegedelile.ca/en/admission/s-installer-au-canada' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['College de l Ile PEI admissions', 'Francophone college Prince Edward Island Canada'],
  },

  // ── 7. Indiana University Indianapolis (USA) ──────────────────────────────
  {
    slug: 'indiana-university-indianapolis-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Indiana University Indianapolis Admission Guide',
    descriptionEn:
      'IU Indianapolis admissions: R1 public research university launched July 2024, Kelley Business, Luddy Engineering, Medicine, Law & UG/Grad/Intl routes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & accreditation', value: 'Public R1 urban research university (HLC accredited); launched independently July 1, 2024' },
      { label: 'Scale & research', value: '55+ research centers and institutes; USD 80M+ research expenditures; students from 135 countries' },
      { label: 'Professional schools', value: 'Kelley Business, Luddy Informatics/Engineering, McKinney Law, Medicine, Dentistry, Nursing, Herron Art & Design' },
      { label: 'Application pathways', value: 'Separate routes for first-time UG, transfer, graduate, international (F-1/J-1), second bachelor’s & non-degree' },
    ],
    sections: [
      {
        headingEn: 'R1 research profile and professional schools in downtown Indianapolis',
        bodyEn:
          '**Indiana University Indianapolis (IU Indianapolis)** launched as an independent campus on **July 1, 2024** following a decades-long partnership with Purdue University, building on more than 50 years of urban higher education in Indiana’s capital. Classified as a **Carnegie Research 1 (R1)** university and accredited by the **Higher Learning Commission (HLC)**, it hosts **55+ research centers and institutes**, over **USD 80 million** in research expenditures, and students representing **135 countries**, 49 US states, and all 92 Indiana counties.\n\n- **Academic schools & colleges:** Degree homes include the **Kelley School of Business**, **Luddy School of Informatics, Computing, and Engineering**, **McKinney School of Law**, **School of Medicine**, **School of Dentistry**, **School of Nursing**, **Fairbanks School of Public Health**, **Herron School of Art and Design**, **O’Neill School of Public and Environmental Affairs**, **Lilly Family School of Philanthropy**, **School of Education**, **School of Health & Human Sciences**, **School of Liberal Arts**, **School of Science**, **School of Social Work**, **Graduate School Indianapolis**, **Honors College**, and **University College**.',
        sourceUrls: [
          'https://indianapolis.iu.edu/about/',
          'https://indianapolis.iu.edu/academics/schools/',
        ],
      },
      {
        headingEn: 'Applicant categories and international visa filing routes',
        bodyEn:
          'IU Indianapolis directs candidates into applicant-specific portals based on academic background and residency.\n\n- **Domestic undergraduate & graduate pathways:** Separate application tracks serve **first-time undergraduate students**, **undergraduate transfer students**, **returning undergraduate students**, **second bachelor’s** applicants, **graduate students** (master’s degrees, graduate certificates, and Ph.D. programs), and undergraduate or graduate **non-degree** students. IU Indianapolis also evaluates **Credit for Prior Learning** for eligible work experience, certifications, or licenses.\n- **International applicants:** Candidates who reside permanently outside the United States and require a nonimmigrant visa (such as **F-1**, **J-1**, **H-1B**, **H-4**, or **L-2**) apply through IU Indianapolis’s dedicated **international student** application route.\n\nThis guide provides general educational guidance, not US immigration or admissions advice — confirm programme prerequisites, deadlines, and F-1 I-20 steps directly on indianapolis.iu.edu.',
        sourceUrls: [
          'https://indianapolis.iu.edu/admissions/',
          'https://indianapolis.iu.edu/admissions/apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When did IU Indianapolis launch as an independent Indiana University campus?',
        answerEn:
          'IU Indianapolis’s About page states that it launched as an independent campus on July 1, 2024 following its prior decades-long partnership with Purdue University, and holds Carnegie R1 classification and Higher Learning Commission accreditation.',
        sourceUrls: ['https://indianapolis.iu.edu/about/'],
      },
      {
        questionEn: 'Who must apply through IU Indianapolis’s international student application?',
        answerEn:
          'Applicants who reside permanently outside the United States and require a nonimmigrant visa (such as F-1 or J-1) apply as international students on indianapolis.iu.edu/admissions/apply.',
        sourceUrls: ['https://indianapolis.iu.edu/admissions/apply/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['indiana-university-indianapolis'],
    relatedGuideSlugs: ['butler-university-admission-guide', 'purdue-university-in-indianapolis-admission-guide'],
    sources: [
      { label: 'IU Indianapolis — About Us', url: 'https://indianapolis.iu.edu/about/' },
      { label: 'IU Indianapolis — Academic Schools', url: 'https://indianapolis.iu.edu/academics/schools/' },
      { label: 'IU Indianapolis — Admissions', url: 'https://indianapolis.iu.edu/admissions/' },
      { label: 'IU Indianapolis — How to Apply', url: 'https://indianapolis.iu.edu/admissions/apply/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['IU Indianapolis admission guide', 'Indiana University Indianapolis schools R1 admissions'],
  },

  // ── 8. Butler University (USA) ────────────────────────────────────────────
  {
    slug: 'butler-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Butler University (Indianapolis) Admission Guide',
    descriptionEn:
      'Butler University (Indianapolis, Indiana) admissions: 7 colleges, 100+ majors, 3-year degree options, Common App Early Action, Nursing ED & transfers.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & scale', value: 'Private university in Indianapolis, Indiana; 5,746 total enrollment, average class size 21' },
      { label: 'Seven colleges', value: 'Lacy Business, Liberal Arts & Sciences, Communication, Education, Health Professions, Jordan Arts & Founder’s College' },
      { label: 'Degree breadth', value: '100+ academic majors, Exploratory Studies, selected 3-year degree programs & graduate/professional degrees' },
      { label: 'First-year plans', value: 'Common Application (2027 open): non-binding Early Action, Regular Decision & binding Early Decision for Nursing' },
    ],
    sections: [
      {
        headingEn: 'Seven academic colleges and 100+ majors in Indianapolis',
        bodyEn:
          '**Butler University** in Indianapolis, Indiana enrolls **5,746 students** with an **average class size of 21** and emphasizes career-connected experiential learning across internships, research, clinical experiences, creative projects, and study abroad (reporting **98% graduate employment or graduate-school placement within one year**).\n\n- **Seven academic colleges:** Butler’s **100+ majors** and graduate/professional degrees sit across the **Lacy School of Business**, **College of Liberal Arts and Sciences**, **College of Communication**, **College of Education and Human Development**, **College of Health Professions**, **Jordan College of the Arts**, and **Founder’s College**.\n- **Flexible pathways:** Undecided entrants can begin in **Exploratory Studies**, while accelerated learners can choose from **three-year degree programs** offered across multiple colleges.',
        sourceUrls: [
          'https://www.butler.edu/about-butler/',
          'https://www.butler.edu/academics/',
        ],
      },
      {
        headingEn: 'Common Application decision plans, scholarships, and transfer/international entry',
        bodyEn:
          'Butler’s **2027 application for admission** is open through the **Common Application**, with dedicated workflows across undergraduate and graduate cohorts.\n\n- **First-year decision plans:** First-year fall applicants may apply under **non-binding Early Action** or **Regular Decision**, while **first-year Nursing** applicants also have a **binding Early Decision** plan. Butler notes that **Early Action** and **Early Decision** applicants receive full consideration for academic scholarships.\n- **Transfer, international & graduate entry:** Butler welcomes **transfer students** year-round and publishes separate admission channels for **international students**, **graduate and professional** programmes, **Founder’s College**, and non-degree study.\n\nThis guide provides general educational guidance, not US visa or financial-aid advice — verify exact 2027 deadline dates, testing policies, and F-1 documentation requirements directly on butler.edu.',
        sourceUrls: [
          'https://www.butler.edu/admission-aid/',
          'https://www.butler.edu/admission-aid/first-year/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Butler University first-year applicants can use binding Early Decision?',
        answerEn:
          'Butler’s First-Year Admission page specifies a binding Early Decision plan for first-year Nursing applicants alongside non-binding Early Action and Regular Decision for general fall applicants.',
        sourceUrls: ['https://www.butler.edu/admission-aid/first-year/'],
      },
      {
        questionEn: 'How many academic colleges make up Butler University?',
        answerEn:
          'Butler University comprises seven colleges: College of Communication, College of Liberal Arts and Sciences, College of Education and Human Development, Founder’s College, Lacy School of Business, College of Health Professions, and Jordan College of the Arts.',
        sourceUrls: ['https://www.butler.edu/academics/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['butler-university'],
    relatedGuideSlugs: ['indiana-university-indianapolis-admission-guide', 'purdue-university-in-indianapolis-admission-guide'],
    sources: [
      { label: 'Butler University — About Butler', url: 'https://www.butler.edu/about-butler/' },
      { label: 'Butler University — Academics & Seven Colleges', url: 'https://www.butler.edu/academics/' },
      { label: 'Butler University — Admission & Aid', url: 'https://www.butler.edu/admission-aid/' },
      { label: 'Butler University — First-Year Admission', url: 'https://www.butler.edu/admission-aid/first-year/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Butler University Indianapolis admissions', 'Butler Common App Early Action Nursing Early Decision'],
  },

  // ── 9. Purdue University in Indianapolis (USA) ────────────────────────────
  {
    slug: 'purdue-university-in-indianapolis-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Purdue University in Indianapolis Admission Guide',
    descriptionEn:
      'Purdue University in Indianapolis admissions: urban flagship expansion across 5 colleges, direct engineering entry, STEM/PhD tracks & Purdue diplomas.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & status', value: 'Urban expansion of Purdue University’s main flagship campus in downtown Indianapolis, Indiana' },
      { label: 'Academic colleges', value: 'College of Engineering, College of Science, Daniels School of Business, Polytechnic Institute & Health and Human Sciences' },
      { label: 'Undergraduate focus', value: 'Direct admission to engineering plus AI, CS, Data Science, Cybersecurity, Actuarial Science, Business Analytics & Pre-Med' },
      { label: 'Diploma & transcripts', value: 'Same Purdue diploma (“Awarded at West Lafayette”); transcripts note “Campus: Indianapolis and W Lafayette”' },
    ],
    sections: [
      {
        headingEn: 'Flagship urban expansion, five academic colleges, and direct engineering majors',
        bodyEn:
          '**Purdue University in Indianapolis** operates as an urban expansion of Purdue’s main West Lafayette campus—connecting downtown Indianapolis to Purdue’s **Hard-Tech Corridor**, with a new **Academic Success Building** housing classrooms, laboratories, dining, and housing.\n\n- **Five academic colleges & direct engineering entry:** Undergraduate majors sit across the **College of Engineering**, **College of Science**, **Daniels School of Business**, **Purdue Polytechnic Institute**, and **Health and Human Sciences**, featuring **direct admission to engineering** from day one.\n- **Published undergraduate majors:** Offerings include **Biomedical, Computer, Electrical, Industrial, Mechanical, and Motorsports Engineering**, **Computer Science**, **Artificial Intelligence (Science)**, **Data Science**, **Cybersecurity**, **Computer and Information Technology**, **Actuarial Science**, **Business Analytics and Information Management**, **Integrated Business and Engineering**, **Integrated Science and Business — Applied Statistics**, **Construction Management**, **Exploratory Pre-medicine and Health**, **Hospitality and Tourism Management**, **Interior Architecture**, **Multidisciplinary Technology**, and **Themed Entertainment Design**.',
        sourceUrls: [
          'https://www.purdue.edu/indianapolis/',
          'https://www.purdue.edu/indianapolis/undergraduate-majors/',
          'https://www.purdue.edu/indianapolis/faq/',
        ],
      },
      {
        headingEn: 'Graduate STEM/doctoral tracks, diploma recognition, and career-readiness support',
        bodyEn:
          'Purdue University in Indianapolis combines graduate engineering and health-sciences research with main-campus credential recognition.\n\n- **Master’s & doctoral programmes:** Graduate offerings span **Biomedical Engineering** (industry-immersion AI/Digital Health and Biomedical Device tracks), **Civil Engineering** (Construction Engineering & Business; Smart Cities & Urban Informatics), **Computer and Information Technology**, **Cybersecurity and Trusted Systems**, **Electrical and Computer Engineering** (Master’s & Doctoral), **Engineering Management**, **Logistics Systems Engineering**, **Mechanical Engineering** (Master’s & Doctoral, including Motorsports and Sports Engineering), **Pharmaceutical Sciences** (Doctoral), **Software Engineering**, and **Sport Management**.\n- **Diplomas, transcripts & campus support:** Students admitted to Purdue University in Indianapolis receive the same Purdue diploma (**“Awarded at West Lafayette”**) and participate in West Lafayette commencement, while transcripts note **“Campus: Indianapolis and W Lafayette”** for financial aid and international student services (National Student Clearinghouse verifications confirm main-campus affiliation). On-campus support includes the **Career + Experience Hub** (Center for Career Opportunities and Office of Professional Practice), optional structured internship/co-op roadmaps in Science and Engineering, **70+ student organizations**, and free peer-led tutoring across 30+ courses at the **Helen Williams Academic Success Center**.\n\nThis guide provides general educational guidance, not US immigration or admissions advice — verify annual Purdue application deadlines, test requirements, and F-1 I-20 procedures directly on purdue.edu/indianapolis.',
        sourceUrls: [
          'https://www.purdue.edu/indianapolis/graduate-programs/',
          'https://www.purdue.edu/indianapolis/faq/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does a Purdue University in Indianapolis diploma state?',
        answerEn:
          'Purdue’s Indianapolis FAQ confirms that students at the Indianapolis and West Lafayette campuses receive the same diploma stating “Awarded at West Lafayette,” while transcripts note “Campus: Indianapolis and W Lafayette” for financial aid and international services.',
        sourceUrls: ['https://www.purdue.edu/indianapolis/faq/'],
      },
      {
        questionEn: 'Which graduate and doctoral programmes are offered at Purdue University in Indianapolis?',
        answerEn:
          'Purdue University in Indianapolis lists Master’s and Doctoral degrees across Biomedical Engineering, Civil Engineering, CIT, Cybersecurity and Trusted Systems, Electrical and Computer Engineering, Engineering Management, Logistics Systems Engineering, Mechanical Engineering, Pharmaceutical Sciences (Doctoral), Software Engineering, and Sport Management.',
        sourceUrls: ['https://www.purdue.edu/indianapolis/graduate-programs/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['purdue-university-in-indianapolis'],
    relatedGuideSlugs: ['indiana-university-indianapolis-admission-guide', 'butler-university-admission-guide'],
    sources: [
      { label: 'Purdue University in Indianapolis — Overview', url: 'https://www.purdue.edu/indianapolis/' },
      { label: 'Purdue University in Indianapolis — Undergraduate Majors', url: 'https://www.purdue.edu/indianapolis/undergraduate-majors/' },
      { label: 'Purdue University in Indianapolis — Graduate Programs', url: 'https://www.purdue.edu/indianapolis/graduate-programs/' },
      { label: 'Purdue University in Indianapolis — FAQ', url: 'https://www.purdue.edu/indianapolis/faq/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Purdue University in Indianapolis admissions', 'Purdue Indianapolis direct engineering STEM majors'],
  },

  // ── 10. Université Claude Bernard Lyon 1 (France) ─────────────────────────
  {
    slug: 'universite-claude-bernard-lyon-1-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Université Claude Bernard Lyon 1 Admission Guide',
    descriptionEn:
      'Université Claude Bernard Lyon 1 (France) admissions: 13 departments, 88 labs, health sciences, Polytech Lyon, ISFA, 111 master’s, Erasmus+ & DRI.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & focus', value: 'Public research university in Lyon specializing in science, technology, health, and sport' },
      { label: 'Academic & research scale', value: '13 departments, 88 research laboratories, 111 master’s degrees & 350 PhDs awarded per year' },
      { label: 'Specialist schools', value: 'Polytech’ Lyon (engineering), ISFA (actuarial sciences), plus medicine, pharmacy, dentistry & midwifery' },
      { label: 'International cohort', value: '10.5% foreign students (134 nationalities); 300 Erasmus+ & 145 non-Erasmus+ agreements; Arqus Alliance' },
    ],
    sections: [
      {
        headingEn: 'Science, technology, health sciences, Polytech’ Lyon, and ISFA',
        bodyEn:
          '**Université Claude Bernard Lyon 1** concentrates on **science, technology, health, and sport**, combining teaching across **13 academic departments** with research in **88 laboratories** producing over 7,600 publications annually.\n\n- **Health sciences:** Covers the full spectrum of medical professions (medicine, pharmacy, dentistry, and midwifery) alongside paramedical professions (audioprosthesis, occupational therapy, physiotherapy, speech therapy, orthoptics, and psychomotor integration).\n- **Science, engineering, actuarial & doctoral tracks:** Offerings include **111 master’s degrees** (vocational, research, or combined), 57 vocational bachelor’s degrees, **350 PhDs awarded per year**, specialized engineering training through **Polytech’ Lyon**, and actuarial science at **ISFA**.',
        sourceUrls: [
          'https://www.univ-lyon1.fr/en/university',
          'https://www.univ-lyon1.fr/en/education',
        ],
      },
      {
        headingEn: 'International degree pathways, Erasmus+, and DRI support',
        bodyEn:
          'Foreign students make up **10.5%** of Lyon 1’s student body across **134 nationalities**, coordinated by the **International Relations Department (DRI)** and Faculty International Offices.\n\n- **Exchange vs independent degree entry:** Lyon 1 separates incoming **exchange students** (supported by **300 Erasmus+ agreements**, **145 non-Erasmus+ agreements**, the **Arqus European University Alliance**, and OREGON/ORA exchanges) from **independent degree-seeking** international undergraduate, master’s, and doctoral applicants (linking to the **Campus France Agency** and a published list of English-taught degree programs).\n- **Settlement & language support:** Admitted foreign students receive a practical settlement guide with their acceptance letter alongside access to **French lessons** and housing referrals (including Studapart).\n\nThis guide provides general educational guidance, not French immigration advice — verify Campus France Études en France deadlines, French language requirements, and English-taught programme catalogues directly on univ-lyon1.fr.',
        sourceUrls: [
          'https://www.univ-lyon1.fr/en/foreign-student',
          'https://www.univ-lyon1.fr/en/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What specialized schools operate within Université Claude Bernard Lyon 1?',
        answerEn:
          'Lyon 1’s Studying at Lyon 1 page highlights specialized vocational training in engineering through Polytech’ Lyon and in actuarial sciences through ISFA, alongside its full health sciences sector and 111 master’s programmes.',
        sourceUrls: ['https://www.univ-lyon1.fr/en/education'],
      },
      {
        questionEn: 'How are international applications handled at Université Claude Bernard Lyon 1?',
        answerEn:
          'The International Relations Department (DRI) separates exchange students (via 300 Erasmus+ and 145 non-Erasmus+ agreements or the Arqus Alliance) from degree-seeking international students applying outside exchange frameworks alongside Campus France procedures.',
        sourceUrls: ['https://www.univ-lyon1.fr/en/foreign-student', 'https://www.univ-lyon1.fr/en/international'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['universite-claude-bernard-lyon-1'],
    relatedGuideSlugs: ['sciences-po-lyon-admission-guide', 'emlyon-business-school-admission-guide'],
    sources: [
      { label: 'Université Claude Bernard Lyon 1 — Discover Lyon 1', url: 'https://www.univ-lyon1.fr/en/university' },
      { label: 'Université Claude Bernard Lyon 1 — Studying at Lyon 1', url: 'https://www.univ-lyon1.fr/en/education' },
      { label: 'Université Claude Bernard Lyon 1 — Foreign Students', url: 'https://www.univ-lyon1.fr/en/foreign-student' },
      { label: 'Université Claude Bernard Lyon 1 — International Relations (DRI)', url: 'https://www.univ-lyon1.fr/en/international' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Universite Claude Bernard Lyon 1 admissions', 'Lyon 1 France international Campus France Polytech'],
  },

  // ── 11. Sciences Po Lyon (France) ─────────────────────────────────────────
  {
    slug: 'sciences-po-lyon-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Sciences Po Lyon Admission Guide',
    descriptionEn:
      'Sciences Po Lyon (France) admissions: founded 1948, 5-year Grade de Master, Réseau ScPo common exam, Parcoursup, Year 2/4 entry & international study.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & campuses', value: 'Public social sciences & public affairs institute founded 1948 (Lyon & Saint-Étienne campuses)' },
      { label: 'Degree structure', value: '5-year curriculum conferring Grade de Master (3-year 1st cycle + mandatory Year 3 abroad + 2-year 2nd cycle) & PhD' },
      { label: 'Entry points', value: 'Year 1 (Réseau ScPo 7-school common exam or specific Parcoursup path), Year 2 (60 ECTS), Year 4 (L3 / 180 ECTS)' },
      { label: 'International students', value: 'Nearly 300 international students/year from 30+ countries; Start’ Sciences Po Lyon pre-university module' },
    ],
    sections: [
      {
        headingEn: 'Five-year Grade de Master curriculum across Lyon and Saint-Étienne',
        bodyEn:
          'Founded in **1948**, **Sciences Po Lyon** is a public higher education institute specializing in **humanities and social sciences**, preparing graduates for public- and private-sector leadership across campuses in **Lyon** and **Saint-Étienne**.\n\n- **Two-cycle five-year diploma:** A 3-year multidisciplinary **first cycle** builds broad foundations and includes **mandatory international mobility in Year 3**, followed by a 2-year **second cycle** of specialization and professional internships conferring the nationally and internationally recognized **Grade de Master**.\n- **Additional pathways:** Sciences Po Lyon also offers partner **double degrees**, establishment diplomas, **Category A and A+ civil-service exam preparation**, continuing education, and a **Doctorate in Political Science**.',
        sourceUrls: ['https://www.sciencespo-lyon.fr/formations/'],
      },
      {
        headingEn: 'Réseau ScPo common competitive exam, Year 2/4 entry, and international mobility',
        bodyEn:
          'Sciences Po Lyon offers multiple admission stages tailored to secondary graduates, transfer students, and international applicants.\n\n- **First-year entry:** High school graduates (current or prior year) primarily sit the **concours commun** shared by the **7 Réseau ScPo schools** (Aix-en-Provence, Lille, Lyon, Rennes, Saint-Germain-en-Laye, Strasbourg, and Toulouse), alongside a specific **non-exam Parcoursup** first-year pathway for current-year baccalauréat candidates.\n- **Direct Year 2, Year 4 & continuing education entry:** Students with **Bac+1 (60 ECTS)** may apply for Year 2 entry; holders of a French **Licence (L3)** or **180 ECTS** international equivalent may apply for **direct Year 4 entry**; continuing-education candidates enter the second cycle via a specific entrance exam.\n- **International students:** Nearly **300 international students from 30+ countries** join each year via one- or two-semester university exchanges, direct applications, or competitive exams, with access to courses tailored for international students and the **Start’ Sciences Po Lyon** pre-university orientation module.\n\nThis guide provides general educational guidance, not French immigration advice — confirm Réseau ScPo exam dates, Parcoursup calendars, and French/English course factsheets directly on sciencespo-lyon.fr.',
        sourceUrls: [
          'https://www.sciencespo-lyon.fr/admission/',
          'https://www.sciencespo-lyon.fr/strategie-internationale/venir-etudier-a-spl/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants enter Year 1 or Year 4 of Sciences Po Lyon?',
        answerEn:
          'Year 1 entry runs primarily through the 7-school Réseau ScPo common competitive exam (plus a specific non-exam Parcoursup route for current-year baccalauréat candidates), while applicants holding a French L3 or 180 ECTS equivalent can apply directly for Year 4 entry.',
        sourceUrls: ['https://www.sciencespo-lyon.fr/admission/'],
      },
      {
        questionEn: 'Is international mobility mandatory during Sciences Po Lyon’s five-year diploma?',
        answerEn:
          'Yes. Sciences Po Lyon’s Formations overview states that the five-year curriculum conferring Grade de Master includes mandatory international mobility during the third year.',
        sourceUrls: ['https://www.sciencespo-lyon.fr/formations/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['sciences-po-lyon'],
    relatedGuideSlugs: ['universite-claude-bernard-lyon-1-admission-guide', 'emlyon-business-school-admission-guide'],
    sources: [
      { label: 'Sciences Po Lyon — Formations', url: 'https://www.sciencespo-lyon.fr/formations/' },
      { label: 'Sciences Po Lyon — Admission', url: 'https://www.sciencespo-lyon.fr/admission/' },
      { label: 'Sciences Po Lyon — Incoming International Students', url: 'https://www.sciencespo-lyon.fr/strategie-internationale/venir-etudier-a-spl/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Sciences Po Lyon admission guide', 'Reseau ScPo concours commun Year 4 180 ECTS'],
  },

  // ── 12. emlyon business school (France) ───────────────────────────────────
  {
    slug: 'emlyon-business-school-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'emlyon business school (Lyon) Admission Guide',
    descriptionEn:
      'emlyon business school (Lyon, France) admissions: founded 1872, EQUIS/AACSB/AMBA accredited, Global BBA, BSc Data Science, MiM Grande École & MSc.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & accreditation', value: 'Private business school founded 1872 in Lyon; triple accredited by EQUIS, AACSB, and AMBA' },
      { label: 'Campuses & cohort', value: '3 global campuses: 30,000 m2 main Lyon campus (opened 2024), Paris & Shanghai; 9,865 students (135 nationalities)' },
      { label: 'Undergraduate tracks', value: '4-yr Global BBA (French/English, Lyon), 4-yr BSc Data Science (with Centrale Lyon), 3-yr BSc Tech & AI (Paris)' },
      { label: 'Postgraduate tracks', value: 'Master in Management (Grande École), English Master/MSc (6 fields, Grade de Master), Advanced Masters & MBA' },
    ],
    sections: [
      {
        headingEn: 'Triple-accredited Grande École profile and 2024 Lyon main campus',
        bodyEn:
          'Founded in **1872** by the Lyon Chamber of Commerce, **emlyon business school** holds triple international accreditation (**EQUIS**, **AACSB**, and **AMBA**) and enrolls **9,865 students of 135 nationalities** alongside **190 international research professors** and **261 academic partners** worldwide.\n\n- **Global campus footprint:** emlyon’s **30,000 m2 main campus in central Lyon** opened in **2024**, complemented by its **Paris** campus (5,500 m2 near Gare de Lyon) and its **Shanghai** campus in China (emlyon’s About page also references London as a fourth global campus, while its Campuses page lists three).',
        sourceUrls: [
          'https://em-lyon.com/en/about-us',
          'https://em-lyon.com/en/campus',
        ],
      },
      {
        headingEn: 'Undergraduate Global BBA/BSc and postgraduate Master/MSc/MBA routes',
        bodyEn:
          'emlyon structures degree entry from post-baccalaureate undergraduate study through executive MBAs.\n\n- **Bachelor programmes:** Starting after the French Baccalaureate or international equivalent, Lyon-based 4-year programmes include the **Global BBA** (French or English tracks, academic exchanges, double-degree options, and 4th-year work-study option) and the English-taught **BSc in Data Science for Responsible Business** delivered jointly with **École Centrale de Lyon** (three tracks: Data Scientist, Research, or Entrepreneurship). A 3-year English **BSc in Tech & AI for Decision** is taught on the Paris tech-school campus.\n- **Master, MSc, Advanced Master & MBA programmes:** The **Master in Management – Grande École** (Bac+5) is accessible after French preparatory classes or through parallel admission. English-taught **Master and MSc** programmes confer the French **Grade de Master** across six domains: Management & Entrepreneurship, Digital/Data & AI, Energy Transition, Finance & Strategy, Specialized Industries, and Marketing/Sales & Communication. emlyon also offers 13-month French-taught **Advanced Masters** (post Bac+5) plus **International MBA** and **Executive MBA** pathways.\n\nThis guide provides general educational guidance, not French immigration advice — verify programme-specific intake rounds, test requirements, and tuition schedules directly on em-lyon.com.',
        sourceUrls: [
          'https://em-lyon.com/en/our-programs',
          'https://em-lyon.com/en/bachelor-programs',
          'https://em-lyon.com/en/masters-programs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate programmes does emlyon offer on its Lyon campus?',
        answerEn:
          'emlyon delivers the 4-year Global BBA (in French or English tracks) and the 4-year English-taught BSc in Data Science for Responsible Business (in partnership with École Centrale de Lyon) on its Lyon campus.',
        sourceUrls: ['https://em-lyon.com/en/bachelor-programs'],
      },
      {
        questionEn: 'Do emlyon’s Master and MSc degrees confer the French Grade de Master?',
        answerEn:
          'Yes. emlyon’s Master & MSc Programs page states that its Master’s degree programs lead to a nationally recognized Bac+5 qualification conferring the French Grade de Master.',
        sourceUrls: ['https://em-lyon.com/en/masters-programs'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['emlyon-business-school'],
    relatedGuideSlugs: ['universite-claude-bernard-lyon-1-admission-guide', 'sciences-po-lyon-admission-guide'],
    sources: [
      { label: 'emlyon business school — About Us', url: 'https://em-lyon.com/en/about-us' },
      { label: 'emlyon business school — Campuses', url: 'https://em-lyon.com/en/campus' },
      { label: 'emlyon business school — Our Programs', url: 'https://em-lyon.com/en/our-programs' },
      { label: 'emlyon business school — Bachelor Programs', url: 'https://em-lyon.com/en/bachelor-programs' },
      { label: 'emlyon business school — Master & MSc Programs', url: 'https://em-lyon.com/en/masters-programs' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['emlyon business school Lyon admissions', 'emlyon Global BBA BSc Data Science Master in Management'],
  },

  // ── 13. University of Valencia (Spain) ────────────────────────────────────
  {
    slug: 'university-of-valencia-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Valencia (Spain) Admission Guide',
    descriptionEn:
      'University of Valencia (Universitat de València) admissions: 18 faculties & schools across three campuses, 5 degree branches, Master’s & Doctoral School.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & location', value: 'Public research university in Valencia, Spain (member of the FORTHEM European alliance)' },
      { label: 'Three main campuses', value: 'Blasco Ibáñez (Health/Humanities), Tarongers (Law/Economics/Social Sciences) & Burjassot/Paterna (Science/Engineering)' },
      { label: 'Academic structure', value: '18 Faculties and Schools plus the Doctoral Studies School and affiliated private centres' },
      { label: 'Degree levels', value: 'Undergraduate degrees across 5 branches, Official Master’s Degrees, Doctoral Studies & UV-specific degrees' },
    ],
    sections: [
      {
        headingEn: 'Eighteen faculties and schools across Valencia’s three campuses',
        bodyEn:
          'The **University of Valencia (Universitat de València, UV)** organizes teaching and research across **18 own faculties and schools**, its **Doctoral Studies School**, and affiliated centres across three urban campuses in metropolitan Valencia.\n\n- **Blasco Ibáñez Campus:** Houses the Faculties of Medicine and Odontology, Nursing and Podiatry, Physiotherapy, Psychology and Speech Therapy, Geography and History, Philology, Translation and Communication, Philosophy and Educational Sciences, Physical Education and Sport Sciences, and the Doctoral Studies School.\n- **Tarongers Campus:** Houses the Faculties of Law, Economics, Social Sciences, and Teacher Training.\n- **Burjassot/Paterna Campus:** Houses the School of Engineering (ETSE) and the Faculties of Biological Sciences, Chemistry, Mathematics, Pharmacy and Food Sciences, and Physics.',
        sourceUrls: [
          'https://www.uv.es/uvweb/college/en/university/about-uv-1285845048380.html',
          'https://www.uv.es/uvweb/college/en/directory/faculties-schools-1285846794920.html',
        ],
      },
      {
        headingEn: 'Five undergraduate branches, official master’s, and doctoral studies',
        bodyEn:
          'UV’s undergraduate catalogue spans all five Spanish university branches, paired with official postgraduate and doctoral degrees.\n\n- **Undergraduate degree branches:** **Architecture and Engineering** (Chemical, Computer, Data Science, Industrial Electronic, Multimedia, Telecommunications Electronic, and Telematics Engineering), **Arts and Humanities** (Archaeology, Catalan, Classical/English/Hispanic/Modern Languages, History, History of Art, Philosophy, and Translation and Interlinguistic Mediation with English/French/German Language B tracks), **Sciences** (Biochemistry and Biomedical Sciences, Biology, Biotechnology, Chemistry, Environmental Sciences, Gastronomic Sciences, Mathematics, Physics), **Health Sciences** (Medicine, Dentistry, Nursing, Pharmacy, Physiotherapy, Podiatry, Psychology, Speech Therapy, Human Nutrition, Optics and Optometry, Food Science), and **Social and Legal Sciences**.\n- **Postgraduate & international links:** UV offers Official Master’s Degrees, Doctoral Studies, UV-specific degrees, and microcredentials, alongside European mobility through **FORTHEM** and internationalisation offices.\n\nThis guide provides general educational guidance, not Spanish university-admission or immigration advice — confirm Valencian pre-enrolment cutoffs, language of instruction (Spanish, Valencian, and selected English groups), and official admission/access rules directly on uv.es.',
        sourceUrls: [
          'https://www.uv.es/uvweb/college/en/university/about-uv-1285845048380.html',
          'https://www.uv.es/uvweb/college/en/undergraduate-studies/undergraduate-studies-1285846094474.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are University of Valencia faculties distributed across its campuses?',
        answerEn:
          'UV distributes its 18 faculties and schools across three campuses: Blasco Ibáñez (health sciences, psychology, humanities, and Doctoral Studies School), Tarongers (law, economics, social sciences, and teacher training), and Burjassot/Paterna (engineering, mathematics, physics, chemistry, biology, and pharmacy).',
        sourceUrls: ['https://www.uv.es/uvweb/college/en/directory/faculties-schools-1285846794920.html'],
      },
      {
        questionEn: 'What degree branches are included in UV’s undergraduate offer?',
        answerEn:
          'University of Valencia’s Undergraduate Studies directory lists degrees across five branches: Architecture and Engineering, Arts and Humanities, Sciences, Health Sciences, and Social and Legal Sciences.',
        sourceUrls: ['https://www.uv.es/uvweb/college/en/undergraduate-studies/undergraduate-studies-1285846094474.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-valencia'],
    relatedGuideSlugs: ['universitat-politecnica-de-valencia-admission-guide', 'edem-escuela-de-empresarios-admission-guide'],
    sources: [
      { label: 'University of Valencia — About UV', url: 'https://www.uv.es/uvweb/college/en/university/about-uv-1285845048380.html' },
      { label: 'University of Valencia — Faculties and Schools Directory', url: 'https://www.uv.es/uvweb/college/en/directory/faculties-schools-1285846794920.html' },
      { label: 'University of Valencia — Undergraduate Degree Programmes', url: 'https://www.uv.es/uvweb/college/en/undergraduate-studies/undergraduate-studies-1285846094474.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Valencia admission guide', 'Universitat de Valencia faculties campuses Spain'],
  },

  // ── 14. Universitat Politècnica de València (UPV, Spain) ──────────────────
  {
    slug: 'universitat-politecnica-de-valencia-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Universitat Politècnica de València (UPV) Admission Guide',
    descriptionEn:
      'Universitat Politècnica de València (UPV, Spain) admissions: 15 schools across 4 campuses, 40+ degrees, PARS, PAU test & 100+ Master’s programmes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & campuses', value: 'Public technological university with 15 schools/faculties across Valencia (Vera), Alcoy, Gandia & Hangzhou' },
      { label: 'Undergraduate offer', value: 'Over 40 bachelor’s degrees, 17 double degrees & Bachelor’s-plus-Master’s PARS pathways' },
      { label: 'Bachelor’s admission', value: 'Baccalaureate (PAU test), vocational training, university graduates, Over 25/40/45 & transfers' },
      { label: 'Postgraduate offer', value: '100+ Master’s and double Master’s degrees (including regulated-profession qualifying Master’s) & PhDs' },
    ],
    sections: [
      {
        headingEn: 'Fifteen schools and faculties across Valencia, Alcoy, Gandia, and Hangzhou',
        bodyEn:
          '**Universitat Politècnica de València (UPV)** is a public technological university organized into **15 schools and faculties** across **four campuses**.\n\n- **Valencia (Camino de Vera) Campus:** Pedestrianized main campus housing Schools of Architecture, Agricultural Engineering and Environment, Aerospace Engineering and Industrial Design, Building Engineering, Engineering in Geodesy/Cartography/Surveying, Informatics, Civil Engineering, Industrial Engineering, Telecommunications Engineering, Faculty of Business Administration and Management, Faculty of Fine Arts, and the Doctoral School.\n- **Regional & international campuses:** Includes the **Higher Polytechnic School of Alcoy**, the **Higher Polytechnic School of Gandia**, and the **Beihang Valencia Polytechnic Institute** in **Hangzhou, China** (a collaboration with Beihang University delivering 4 bachelor’s, 6 master’s, and 4 PhD degrees).',
        sourceUrls: [
          'https://www.upv.es/organizacion/la-institucion/index-en.html',
          'https://www.upv.es/organizacion/escuelas-facultades/index-en.html',
          'https://www.upv.es/admision/admision-master/index-en.html',
        ],
      },
      {
        headingEn: 'Bachelor’s PAU admission steps, PARS tracks, and 100+ Master’s degrees',
        bodyEn:
          'UPV outlines structured six-step admission paths for both undergraduate and postgraduate entrants.\n\n- **Undergraduate admission:** Entry channels cover **Baccalaureate** students (choosing studies, taking the **PAU test**, applying, and enrolling), **vocational training** graduates, existing **university graduates**, **Over 25/40/45** pathways, and inter-university transfers. Candidates choose from **over 40 bachelor’s degrees**, **17 double degrees**, and integrated **Academic Programs of Successive Route (PARS)** combining a bachelor’s and master’s degree.\n- **Master’s admission:** UPV’s postgraduate portal spans **more than 100 Master’s and double Master’s degrees**, including **Qualifying Master’s degrees** required to practice regulated professions in Spain, international double degrees, and doctoral progression.\n\nThis guide provides general educational guidance, not Spanish immigration or licensure advice — verify annual Valencian pre-enrolment calendars, foreign-credential accreditation, and programme language tracks directly on upv.es.',
        sourceUrls: [
          'https://www.upv.es/admision/admision-grado/bachillerato-en.html',
          'https://www.upv.es/admision/admision-master/index-en.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are UPV’s PARS pathways?',
        answerEn:
          'Academic Programs of Successive Route (PARS) at UPV are integrated Bachelor’s-plus-Master’s study packs listed alongside UPV’s 40+ bachelor’s degrees and 17 double degrees.',
        sourceUrls: ['https://www.upv.es/admision/admision-grado/bachillerato-en.html'],
      },
      {
        questionEn: 'Where are UPV’s campuses located?',
        answerEn:
          'UPV’s Schools and Faculties directory lists four campuses: the main Valencia (Camino de Vera) Campus, Alcoy Campus, Gandia Campus, and the Hangzhou Campus in China (Beihang Valencia Polytechnic Institute).',
        sourceUrls: ['https://www.upv.es/organizacion/escuelas-facultades/index-en.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['universitat-politecnica-de-valencia'],
    relatedGuideSlugs: ['university-of-valencia-admission-guide', 'edem-escuela-de-empresarios-admission-guide'],
    sources: [
      { label: 'UPV — About UPV', url: 'https://www.upv.es/organizacion/la-institucion/index-en.html' },
      { label: 'UPV — Schools and Faculties', url: 'https://www.upv.es/organizacion/escuelas-facultades/index-en.html' },
      { label: 'UPV — Bachelor’s Degree Admission', url: 'https://www.upv.es/admision/admision-grado/bachillerato-en.html' },
      { label: 'UPV — Master’s Admission', url: 'https://www.upv.es/admision/admision-master/index-en.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['UPV Valencia Spain admission guide', 'Universitat Politecnica de Valencia PAU PARS engineering'],
  },

  // ── 15. EDEM Escuela de Empresarios (Spain) ───────────────────────────────
  {
    slug: 'edem-escuela-de-empresarios-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'EDEM Escuela de Empresarios (Valencia) Admission Guide',
    descriptionEn:
      'EDEM Escuela de Empresarios (Valencia, Spain) admissions: founded 2002, official UV-affiliated BBA & UPV-affiliated BSc degrees, EUR 8,000 & Erasmus+.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & location', value: 'Non-profit foundation business school founded 2002 in Valencia’s Marina de Empresas ecosystem' },
      { label: 'University affiliations', value: 'Official centre attached to both University of Valencia (UV) and Universitat Politècnica de València (UPV)' },
      { label: 'Undergraduate degrees', value: '4-yr bilingual BBA in Entrepreneurship (UV) & 4-yr BSc in Engineering & Management (UPV, EUR 8,000)' },
      { label: 'Mobility & scholarships', value: '40+ partner universities (Erasmus+ & global); merit/need scholarships covering up to 100% of tuition' },
    ],
    sections: [
      {
        headingEn: 'Non-profit business school affiliated with both UV and UPV in Valencia',
        bodyEn:
          'Founded in **2002** in **Valencia, Spain** as a **non-profit foundation** supported by over **100 partner companies**, **EDEM Escuela de Empresarios** operates inside the **Marina de Empresas** ecosystem alongside the Lanzadera startup accelerator and holds formal attachment as an affiliated university centre to both the **University of Valencia (UV)** and the **Universitat Politècnica de València (UPV)**.\n\n- **BBA in Entrepreneurship (UV-affiliated):** A **4-year** on-campus **bilingual** official undergraduate degree conferred by the University of Valencia (accredited by Spain’s Ministry of Universities), running September–May with annual company internships.\n- **BSc in Engineering and Business Management (UPV-affiliated):** A **4-year** on-campus official degree conferred by UPV combining engineering/technology with business management (published September 2026 fee **EUR 8,000**, with access to both EDEM and UPV campus facilities and annual internships).',
        sourceUrls: [
          'https://edem.eu/en/get-to-know-edem/',
          'https://edem.eu/en/bba-in-business-administration/',
          'https://edem.eu/en/bsc-in-engineering-and-management/',
        ],
      },
      {
        headingEn: 'Merit/need scholarships and 40+ international exchange partnerships',
        bodyEn:
          'EDEM pairs practical entrepreneurship training with financial-aid support and structured global exchanges.\n\n- **Scholarships:** On both undergraduate degree pages, EDEM states that scholarships cover **up to 100% of tuition fees** based on academic excellence or financial need.\n- **International relations & Erasmus+:** EDEM maintains **over 40 inter-institutional partner agreements** across Europe, North America, Latin America, and Asia (including **Erasmus+**), welcoming **100+ incoming exchange students** and **30 classroom nationalities** annually, with **63%** of degree students completing international experience.\n\nThis guide provides general educational guidance, not Spanish immigration or financial-aid advice — verify official Spanish university access requirements, scholarship deadlines, and annual fee updates directly on edem.eu.',
        sourceUrls: [
          'https://edem.eu/en/bba-in-business-administration/',
          'https://edem.eu/en/bsc-in-engineering-and-management/',
          'https://edem.eu/en/internacional/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are EDEM’s undergraduate degrees officially accredited university titles in Spain?',
        answerEn:
          'Yes. EDEM is an affiliated centre of both public universities in Valencia: its BBA in Entrepreneurship confers an official degree from the University of Valencia and its BSc in Engineering and Business Management confers an official degree from UPV, both accredited by Spain’s Ministry of Universities.',
        sourceUrls: [
          'https://edem.eu/en/get-to-know-edem/',
          'https://edem.eu/en/bba-in-business-administration/',
          'https://edem.eu/en/bsc-in-engineering-and-management/',
        ],
      },
      {
        questionEn: 'What tuition fee and scholarship range does EDEM publish for the BSc in Engineering and Management?',
        answerEn:
          'EDEM’s BSc in Engineering and Management page lists EUR 8,000 for September 2026 entry alongside merit- and need-based scholarships covering up to 100% of tuition fees.',
        sourceUrls: ['https://edem.eu/en/bsc-in-engineering-and-management/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['edem-escuela-de-empresarios'],
    relatedGuideSlugs: ['university-of-valencia-admission-guide', 'universitat-politecnica-de-valencia-admission-guide'],
    sources: [
      { label: 'EDEM — Get to Know EDEM', url: 'https://edem.eu/en/get-to-know-edem/' },
      { label: 'EDEM — BBA in Entrepreneurship', url: 'https://edem.eu/en/bba-in-business-administration/' },
      { label: 'EDEM — BSc in Engineering and Management', url: 'https://edem.eu/en/bsc-in-engineering-and-management/' },
      { label: 'EDEM — International Relations', url: 'https://edem.eu/en/internacional/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['EDEM Valencia admission guide', 'EDEM Escuela de Empresarios BBA BSc UV UPV Spain'],
  },
];
