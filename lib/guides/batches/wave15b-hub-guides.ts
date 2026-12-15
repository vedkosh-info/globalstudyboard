import type { Guide } from '@/lib/guides';

/**
 * Wave 15B — Dedicated 1:1 University Admission Guides for all 16 Wave 15B
 * Regional City-Hub Unlockers across 7 peer destinations (unlocking 8 regional
 * city directories: York, Aarhus, Karlsruhe, Sherbrooke, Portland, Kobe,
 * Samara, and Dehradun).
 *
 * Every factual figure, campus location, programme track, deadline, fee, and
 * intake policy is verified directly against live HTTP 200 official pages on
 * 2026-12-13.
 */
export const WAVE15B_HUB_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — York, England (York College & University Centre) ────
  {
    slug: 'york-college-university-centre-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'York College & University Centre Admission Guide',
    descriptionEn:
      'How to apply to York College & University Centre in York, England: University Centre degrees, HNC/HNDs, Level 3 A-Levels/T-Levels, and 16–18 international rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus location', value: 'York, North Yorkshire, England, UK' },
      { label: 'University Centre awards', value: 'Foundation Degrees, Bachelor’s degrees, BA top-ups, HNC/HNDs, higher apprenticeships & professional awards' },
      { label: 'Academic areas', value: 'York School of Art, Institute of Technology, Business, Construction, Early Years & Education, Engineering & Science' },
      { label: 'International rules', value: 'Level 3 courses only for ages 16–18 (turning 16 by 1 June; September intake; no scholarships); York College cannot sponsor international students for higher education' },
    ],
    sections: [
      {
        headingEn: 'University Centre degrees, HNC/HNDs, and nine published subject areas in York',
        bodyEn:
          '**York College & University Centre** delivers both Level 3 post-16 study and full-time or part-time **University Centre** undergraduate programmes in York, North Yorkshire. Its higher-education portfolio spans **Foundation Degrees**, **Bachelor’s degrees**, **BA top-ups**, **Higher National Certificates and Diplomas (HNC/HND)**, **higher apprenticeships**, and professional qualifications designed for direct A-Level/Level 3 leavers as well as adult learners returning to study.\n\nPublished University Centre subject areas cover **York School of Art**, the **Institute of Technology**, **Business & Professional Studies**, **Construction**, **Esports**, **Early Years & Education**, **Engineering**, **Hair, Beauty & Media Make-up**, and **Science**.',
        sourceUrls: ['https://www.yorkcollege.ac.uk/university-centre'],
      },
      {
        headingEn: 'Online domestic filing and 16–18 international Level 3 sponsorship limits',
        bodyEn:
          'Domestic learners applying for **A-Levels**, **T-Levels**, vocational courses, or apprenticeships submit one live online application through **yorkcollege.ac.uk/apply** (using latest predicted grades or hoped-for grades if teacher assessments are not yet available; changes before enrolment are handled by the Admissions Team at info@yorkcollege.ac.uk or 01904 770397). Prospective University Centre undergraduate entrants verify exact full-time or part-time filing procedures directly on each degree or HNC/HND course page on yorkcollege.ac.uk.\n\nFor **international students**, York College’s published International Office track covers **Level 3 courses** studied alongside British peers for applicants aged **16 to 18** (having turned 16 by **1 June** before the September start). All courses begin in **September only** (no January intake; the published 2026/27 deadline was **31 March 2026**), and the college states it does **not** offer international scholarships or bursaries. Crucially, York College explicitly states that it is **unable to sponsor international students for higher education**, so its degrees, Access courses, and HNC/HNDs are not available to international applicants requiring Student Route sponsorship. This guide is general educational information, not financial or UK immigration advice — verify active 2027 deadlines, tuition fees, and UK Student Route rules on yorkcollege.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.yorkcollege.ac.uk/apply',
          'https://www.yorkcollege.ac.uk/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does York College offer a January intake or scholarships for international students?',
        answerEn:
          'No — York College’s international FAQ states that every international Level 3 course starts in September only to match external examination calendars, and that no international scholarships or bursaries are offered.',
        sourceUrls: ['https://www.yorkcollege.ac.uk/international'],
      },
      {
        questionEn: 'What undergraduate qualifications are taught at York College’s University Centre?',
        answerEn:
          'The University Centre awards Foundation Degrees, Bachelor’s degrees, BA top-ups, HNCs, HNDs, higher apprenticeships, and higher professional qualifications on both full-time and part-time schedules.',
        sourceUrls: ['https://www.yorkcollege.ac.uk/university-centre'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'btec-nationals'],
    relatedCollegeSlugs: ['york-college-university-centre', 'askham-bryan-college', 'university-of-york'],
    relatedGuideSlugs: ['askham-bryan-college-york-admission-guide', 'how-to-get-admission-in-university-of-york'],
    sources: [
      { label: 'York College & University Centre — Undergraduate & Higher Education Provision', url: 'https://www.yorkcollege.ac.uk/university-centre' },
      { label: 'York College — Online Application & Admissions Guidance', url: 'https://www.yorkcollege.ac.uk/apply' },
      { label: 'York College — International Students (Level 3 Courses, Intake & FAQs)', url: 'https://www.yorkcollege.ac.uk/international' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['York College University Centre admission', 'York College HNC HND degrees', 'York College international Level 3'],
  },

  // ── 2. UK & Ireland — York, England (Askham Bryan College) ────────────────
  {
    slug: 'askham-bryan-college-york-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Askham Bryan College & University Centre York Admission Guide',
    descriptionEn:
      'Guide to University Centre Askham Bryan (UCAB) near York and its Gateshead veterinary nursing centre: land-based degrees via UCAS, on-campus estates, and college entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus locations', value: 'Askham Bryan, York (YO23 3FR, 6 miles west of York) & Gateshead specialist veterinary nursing centre' },
      { label: 'Degree subject areas', value: 'Animal Science, Agriculture, Equine, Adventure Sport, and Veterinary Nursing (incl. FdSc Veterinary Nursing)' },
      { label: 'Degree filing portal', value: 'UCAS for University Centre Askham Bryan (UCAB) undergraduate degrees' },
      { label: 'On-site teaching estates', value: 'Wildlife & Conservation Park, Farming Estate, Science Centre, Equestrian Centre & Veterinary Nursing Suite' },
    ],
    sections: [
      {
        headingEn: 'Specialist land-based degrees across York and the Gateshead veterinary centre',
        bodyEn:
          '**Askham Bryan College and University Centre Askham Bryan (UCAB)** specialises in land-based higher education, Further Education, and industry apprenticeships from its main campus six miles west of York (**YO23 3FR**) and its dedicated **Gateshead Centre** for **FdSc Veterinary Nursing**. Undergraduate degrees span **Animal Science**, **Agriculture**, **Equine**, **Adventure Sport**, and **Veterinary Nursing**.\n\nPractical degree training integrates on-campus facilities including the **Wildlife and Conservation Park**, **Farming Estate**, **Science Centre**, **Equestrian Centre** (indoor and outdoor riding schools), **Veterinary Nursing Suite**, **AI Learn and Digital Skills Academy**, and **Heritage Farm**, alongside regional technical provision through the **Yorkshire & Humber Institute of Technology** consortium.',
        sourceUrls: [
          'https://www.askham-bryan.ac.uk/higher-education-landing/',
          'https://www.askham-bryan.ac.uk/about-us/welcome/',
        ],
      },
      {
        headingEn: 'UCAS degree filing versus direct college and apprenticeship applications',
        bodyEn:
          'Application pathways depend on study level:\n\n- **University Centre Askham Bryan (UCAB) Degrees:** External undergraduate degree applicants apply through **UCAS** (current Askham Bryan College students progressing internally consult the Employability team or their course manager).\n- **Further Education, Apprenticeships & 19+ Adult Courses:** Applicants apply directly through the online course pages on **askham-bryan.ac.uk/apply/** or by submitting the published **2026–2027 / 2027–2028 paper forms** to the Student Recruitment and Applications Team (**applications@askham-bryan.ac.uk** / 01904 772211).\n\nFull-time university students can also apply for on-campus residential accommodation at the York estate. This guide is general educational information, not financial or UK immigration advice — non-UK applicants should confirm fee status, international qualification equivalence, and Student Route sponsorship directly with Askham Bryan Admissions and gov.uk before filing.',
        sourceUrls: [
          'https://www.askham-bryan.ac.uk/apply/',
          'https://www.askham-bryan.ac.uk/higher-education-landing/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do students apply for an undergraduate degree at University Centre Askham Bryan?',
        answerEn:
          'Prospective degree students apply through UCAS, whereas Further Education, apprenticeship, and adult 19+ applicants apply directly through askham-bryan.ac.uk or paper forms sent to applications@askham-bryan.ac.uk.',
        sourceUrls: ['https://www.askham-bryan.ac.uk/apply/'],
      },
      {
        questionEn: 'Where is Askham Bryan’s specialist veterinary nursing centre located?',
        answerEn:
          'Alongside the main campus six miles west of York (YO23 3FR), University Centre Askham Bryan operates a dedicated veterinary nursing centre in Gateshead delivering FdSc Veterinary Nursing.',
        sourceUrls: ['https://www.askham-bryan.ac.uk/higher-education-landing/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'btec-nationals'],
    relatedCollegeSlugs: ['askham-bryan-college', 'york-college-university-centre', 'university-of-york'],
    relatedGuideSlugs: ['york-college-university-centre-admission-guide', 'how-to-get-admission-in-university-of-york'],
    sources: [
      { label: 'University Centre Askham Bryan — Higher Education in York & Gateshead', url: 'https://www.askham-bryan.ac.uk/higher-education-landing/' },
      { label: 'Askham Bryan College — About Us & Principal’s Welcome', url: 'https://www.askham-bryan.ac.uk/about-us/welcome/' },
      { label: 'Askham Bryan College — Apply for Degree (UCAS), College & Apprenticeship Courses', url: 'https://www.askham-bryan.ac.uk/apply/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Askham Bryan College York admission', 'University Centre Askham Bryan UCAS', 'Askham Bryan veterinary nursing Gateshead'],
  },

  // ── 3. Europe #1 — Aarhus, Denmark (VIA University College) ───────────────
  {
    slug: 'via-university-college-aarhus-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'VIA University College Aarhus Admission Guide',
    descriptionEn:
      'State-financed Danish professional bachelor’s degrees at VIA University College in Aarhus and Central Jutland: 8 campuses, 9 English-taught degrees, mandatory internships, and entry steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & founding', value: 'Public state-financed Danish university college (established 2008); regulated by the Danish Ministry of Higher Education and Science' },
      { label: 'Regional footprint', value: '8 campuses across Central Denmark (including Campus Aarhus C & Campus Aarhus N), 40+ programmes & 10 research centres' },
      { label: 'English-taught scope', value: '9 English-taught professional bachelor’s degrees & 800+ international students (Erasmus+ Charter holder)' },
      { label: 'Degree duration', value: 'Typically 3 years and 5 months (about 3.5 years) including mandatory internships; grants access to Master’s degree study' },
    ],
    sections: [
      {
        headingEn: 'Aarhus C, Aarhus N, and six further Central Denmark campuses for professional bachelor’s study',
        bodyEn:
          'Established in **2008** through the merger of regional higher education institutions, **VIA University College** is one of Denmark’s **six publicly recognised, state-financed university colleges** (universities of applied sciences) regulated by the **Danish Ministry of Higher Education and Science** and certified under the **Erasmus+ Charter**. Serving Central Denmark across **eight campuses** — including **Campus Aarhus C** in central Aarhus and **Campus Aarhus N** (housing seven health-profession programmes close to Aarhus University Hospital), alongside Herning (VIA Design), Holstebro, Horsens, and regional sites — VIA operates **10 research centres** and delivers more than **40 higher education programmes** across **Engineering**, **Technology and Construction** (XR, AI, modelling tools, Industry 4.0, and 3D printing), **Creative Programmes** (fashion, lifestyle, animation, and graphic arts), **Business**, **Teaching**, **Social and Early Childhood Education**, **Nursing**, and **Physiotherapy**.\n\nA Danish **professional bachelor’s degree** at VIA typically runs **3 years and 5 months** (about **3.5 years**), combining academic coursework with applied challenges and **mandatory internships**, and qualifies graduates to apply for subsequent **Master’s-level** university study.',
        sourceUrls: [
          'https://en.via.dk/about-via',
          'https://en.via.dk/programmes',
          'https://en.via.dk/study-environment/campuses',
        ],
      },
      {
        headingEn: 'Nine English-taught tracks, EU/EEA versus non-EU tuition rules, and official verification',
        bodyEn:
          'VIA hosts more than **800 international students** across **9 English-taught degree programmes**, short-term **exchange programmes**, and **summer schools**, governed by the binding **Code of Conduct** of the Danish Universities of Applied Sciences for recruitment, admission, and agents.\n\nPer VIA’s published programme FAQs on **en.via.dk/programmes**, students from **EU and EEA countries** are exempt from paying tuition fees in Denmark, while non-EU/EEA students pay tuition that varies by programme. Prospective applicants confirm exact upper-secondary prerequisites, English-language proof, per-programme tuition schedules, application deadlines, and Danish residence-permit financial documentation directly with VIA admissions counsellors on en.via.dk and official Danish portals before applying. This guide is general educational information, not financial or Danish immigration advice.',
        sourceUrls: [
          'https://en.via.dk/programmes',
          'https://en.via.dk/about-via',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long is a professional bachelor’s degree at VIA University College, and does it qualify for Master’s study?',
        answerEn:
          'VIA states that a professional bachelor’s degree typically takes 3 years and 5 months, includes mandatory internships, and provides academic access to further studies at the Master’s degree level.',
        sourceUrls: ['https://en.via.dk/programmes'],
      },
      {
        questionEn: 'How many campuses and English-taught degrees does VIA University College operate?',
        answerEn:
          'VIA operates eight campuses across Central Denmark with more than 40 higher education programmes overall, including 9 degree programmes taught in English and over 800 international students.',
        sourceUrls: ['https://en.via.dk/about-via'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['via-university-college', 'danish-school-of-media-and-journalism', 'aarhus-university'],
    relatedGuideSlugs: ['dmjx-aarhus-admission-guide', 'how-to-get-admission-in-aarhus-university', 'denmark-university-application-portal-and-admission-explained'],
    sources: [
      { label: 'VIA University College — About VIA (Established 2008, 8 Campuses, 9 English Programmes)', url: 'https://en.via.dk/about-via' },
      { label: 'VIA University College — Degree Programmes & Professional Bachelor’s FAQs', url: 'https://en.via.dk/programmes' },
      { label: 'VIA University College — Eight Campuses (Campus Aarhus C, Campus Aarhus N & Central Denmark)', url: 'https://en.via.dk/study-environment/campuses' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['VIA University College Aarhus admission', 'VIA Denmark English bachelor degrees', 'professional bachelor degree Denmark VIA'],
  },

  // ── 4. Europe #1 — Aarhus, Denmark (DMJX) ─────────────────────────────────
  {
    slug: 'dmjx-aarhus-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Danish School of Media and Journalism (DMJX) Aarhus Admission Guide',
    descriptionEn:
      'Admissions overview for DMJX in Aarhus and Copenhagen: 9 BA programmes, Erasmus Mundus Journalism MA, English exchange semesters (1 April / 1 October deadlines), and CPR/visa steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & scale', value: 'Aarhus & Copenhagen (~2,000 full-time students, ~2,000 part-time students annually, 160 teaching/research staff)' },
      { label: 'Degree portfolio', value: '9 BA programmes, diploma & continuing education, plus two-year Erasmus Mundus MA in Journalism, Media and Globalisation' },
      { label: 'Exchange intake', value: '60 incoming international exchange students per semester; Erasmus code DK ARHUS10 (OID E10082909)' },
      { label: 'Exchange deadlines', value: 'Fall semesters: 1 April; Spring semesters: 1 October (online application & supporting documents)' },
    ],
    sections: [
      {
        headingEn: 'Specialist journalism, photojournalism, and visual media training in Aarhus and Copenhagen',
        bodyEn:
          'Domiciled across **Aarhus** and **Copenhagen**, the **Danish School of Media and Journalism (Danmarks Medie- og Journalisthøjskole — DMJX)** enrols roughly **2,000 full-time students** and just under **2,000 part-time students** annually alongside **160 full-time teaching and research staff**. Its portfolio spans **nine BA programmes**, short courses, continuing education, graduate and diploma tracks, and the two-year English-taught **Erasmus Mundus MA in Journalism, Media and Globalisation**.\n\nDMJX divides its English-taught semester modules by campus: **Campus Aarhus** hosts **Video Journalism and Foreign Reporting**, **Corporate Communication (CSR)**, **Photojournalism 1**, and **Photojournalism 2**, while **Campus Copenhagen** delivers **Corporate Communication (CSR)**, **TV and Media Production**, **Media Production and Management**, **Creative Communication**, and **Interactive Design**.',
        sourceUrls: [
          'https://www.dmjx.dk/international/about/learn-discover-innovate',
          'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs',
        ],
      },
      {
        headingEn: '1 April and 1 October exchange deadlines, Mundus MA, and Danish arrival rules',
        bodyEn:
          'DMJX welcomes **60 international exchange students every semester** into small-group fixed semester packages alongside Danish and international peers under Erasmus code **DK ARHUS10** (**OID: E10082909**). Published online application and supporting-document deadlines are **1 April** for Fall semesters and **1 October** for Spring semesters.\n\nProspective full-degree applicants targeting DMJX’s nine Danish-taught BA tracks or the two-year **Erasmus Mundus Journalism MA** confirm specific degree deadlines, portfolio/entry tasks, and language prerequisites directly on dmjx.dk. Incoming international students also plan early for Danish **residence permits** and **CPR civil registration numbers** using the arrival resources and International Office contact directory published on **dmjx.dk/international/coming-denmark**. This guide is general educational information, not financial or Danish immigration advice — verify active degree portals and immigration rules on dmjx.dk and official Danish portals.',
        sourceUrls: [
          'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs',
          'https://www.dmjx.dk/international/coming-denmark',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are DMJX’s application deadlines for English-taught international exchange semesters?',
        answerEn:
          'DMJX publishes online application and supporting-document deadlines of 1 April for Fall semesters and 1 October for Spring semesters, welcoming 60 incoming exchange students each term.',
        sourceUrls: ['https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs'],
      },
      {
        questionEn: 'Which English-taught degree and semester tracks operate at DMJX’s Aarhus campus?',
        answerEn:
          'Campus Aarhus hosts DMJX’s international journalism, photojournalism, and corporate communication semester tracks alongside the two-year Erasmus Mundus MA in Journalism, Media and Globalisation.',
        sourceUrls: ['https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['danish-school-of-media-and-journalism', 'via-university-college', 'aarhus-university'],
    relatedGuideSlugs: ['via-university-college-aarhus-admission-guide', 'how-to-get-admission-in-aarhus-university'],
    sources: [
      { label: 'DMJX — About International Studies (9 BA Programmes, Aarhus & Copenhagen)', url: 'https://www.dmjx.dk/international/about/learn-discover-innovate' },
      { label: 'DMJX — English-Taught Exchange Semesters & Erasmus Mundus Journalism MA', url: 'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs' },
      { label: 'DMJX — Coming to Denmark (Residence Permit, CPR & International Contacts)', url: 'https://www.dmjx.dk/international/coming-denmark' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['DMJX Aarhus admission guide', 'Danish School of Media and Journalism English', 'Erasmus Mundus Journalism DMJX'],
  },

  // ── 5. Europe #2 — Karlsruhe, Germany (HKA) ───────────────────────────────
  {
    slug: 'karlsruhe-university-of-applied-sciences-hka-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Karlsruhe University of Applied Sciences (HKA) Admission Guide',
    descriptionEn:
      'Applying online to HKA (Die Hochschule Karlsruhe) in Baden-Württemberg: 6 applied faculties, 4 English-taught degrees, admission-restricted vs open deadlines, and EUR 194.70 semester fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & faculties', value: 'Moltkestraße 30, 76133 Karlsruhe; 6 faculties spanning engineering, computing, architecture, media & management' },
      { label: 'English-taught degrees', value: '1 Bachelor (Electrical Engineering & IT) + 3 Master’s (Geomatics, Sensor Systems Technology, Tricontinental Master in Global Studies)' },
      { label: 'Online application dates', value: 'HKA portal (open-admission & Master’s without Hochschulstart; restricted Bachelor’s use Hochschulstart + HKA); Winter cutoff 15 Jul 2026' },
      { label: 'Semester fees & grants', value: 'EUR 194.70/semester (EUR 108.70 student union + EUR 70 admin + EUR 16 AStA); EUR 650/sem second-degree fee; DAAD STIBET' },
    ],
    sections: [
      {
        headingEn: 'Six applied faculties and four entirely English-taught degree programmes',
        bodyEn:
          'Headquartered at **Moltkestraße 30, 76133 Karlsruhe**, **Karlsruhe University of Applied Sciences (Die HKA)** structures applied degree study across **six faculties**: **Architecture and Civil Engineering**, **Information Management and Media**, **Electrical Engineering and Information Technology**, **Mechanical Engineering and Mechatronics**, **Computer Science and Business Information Systems**, and **Management Science and Engineering**. Project-based coursework earns degree credit alongside dedicated Mathematics/Electrical Engineering Learning Centers and Studium Generale seminars.\n\nWhile most programmes are taught in German, HKA publishes **four entirely English-taught degrees**: the **Bachelor in Electrical Engineering and Information Technology**, plus **three Master’s degrees** — **Geomatics**, **Sensor Systems Technology**, and the **Tricontinental Master in Global Studies**.',
        sourceUrls: [
          'https://www.h-ka.de/en/study',
          'https://www.h-ka.de/en/study/study-in-english/degree-programs',
        ],
      },
      {
        headingEn: 'HKA portal versus Hochschulstart filing, restricted vs open tracks, and Karlsruhe semester fees',
        bodyEn:
          'First-semester applications are submitted online through the **HKA applicant portal**, with an important procedural distinction published on **h-ka.de**: applicants to **open-admission (non-selective) Bachelor’s programmes** (such as Data Science, Automotive/Aerospace Engineering, and English-taught Electrical Engineering & IT) and **Master’s programmes** file directly through HKA’s online portal **without Hochschulstart registration**, whereas **admission-restricted Bachelor’s programmes** (such as Computer Science, Business Information Systems, Civil Engineering, and Business Management) involve **Hochschulstart** registration alongside HKA’s portal. Winter 2026/27 admission-restricted deadlines closed **15 July 2026** ahead of the **28 September 2026** lecture start, with Summer 2027 portals scheduled to open in **November 2026** (Master’s tracks also open in early November for Summer 2027).\n\nAll enrolled students pay mandatory Karlsruhe semester contributions totalling **EUR 194.70 per semester** (**EUR 108.70** student union + **EUR 70** administrative + **EUR 16** AStA), and students taking a second degree after a first German degree pay Baden-Württemberg’s **EUR 650/semester** second-degree fee (consecutive Master’s degrees are generally exempt). HKA estimates monthly Karlsruhe living costs at **EUR 700–800** and participates in **DAAD STIBET** international scholarships. This guide is general educational information, not financial or German immigration advice — verify Baden-Württemberg non-EU tuition rules, language certificates, and visa steps on h-ka.de before applying.',
        sourceUrls: [
          'https://www.h-ka.de/en/discover/application/applying-for-bachelor/application',
          'https://www.h-ka.de/en/discover/application/applying-for-master/application',
          'https://www.h-ka.de/en/study/guidance-counseling/financing',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which degree programmes at HKA Karlsruhe are taught entirely in English?',
        answerEn:
          'HKA lists four entirely English-taught degrees: one Bachelor (Electrical Engineering and Information Technology) and three Master’s programmes (Geomatics, Sensor Systems Technology, and the Tricontinental Master in Global Studies).',
        sourceUrls: ['https://www.h-ka.de/en/study/study-in-english/degree-programs'],
      },
      {
        questionEn: 'What mandatory semester fees apply at Karlsruhe University of Applied Sciences?',
        answerEn:
          'HKA’s financing page lists three mandatory semester fees totalling EUR 194.70 per semester: EUR 108.70 student union fee, EUR 70 administrative fee, and EUR 16 Verfasste Studierendenschaft (AStA) contribution.',
        sourceUrls: ['https://www.h-ka.de/en/study/guidance-counseling/financing'],
      },
    ],
    relatedExamSlugs: ['german-abitur', 'testdaf', 'dsh', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['karlsruhe-university-of-applied-sciences', 'karlsruhe-university-of-education', 'karlsruhe-institute-of-technology'],
    relatedGuideSlugs: ['karlsruhe-university-of-education-ph-karlsruhe-admission-guide', 'karlsruhe-institute-of-technology-admission-guide'],
    sources: [
      { label: 'HKA — Study Overview & Six Faculties', url: 'https://www.h-ka.de/en/study' },
      { label: 'HKA — Applying for a Bachelor’s Program', url: 'https://www.h-ka.de/en/discover/application/applying-for-bachelor/application' },
      { label: 'HKA — Applying for a Master’s Program', url: 'https://www.h-ka.de/en/discover/application/applying-for-master/application' },
      { label: 'HKA — Study in English (Four Degree Programs)', url: 'https://www.h-ka.de/en/study/study-in-english/degree-programs' },
      { label: 'HKA — Financing, Semester Fees & DAAD STIBET', url: 'https://www.h-ka.de/en/study/guidance-counseling/financing' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['HKA Karlsruhe admission guide', 'Karlsruhe University of Applied Sciences English degrees', 'HKA semester fee Karlsruhe'],
  },

  // ── 6. Europe #2 — Karlsruhe, Germany (PH Karlsruhe) ──────────────────────
  {
    slug: 'karlsruhe-university-of-education-ph-karlsruhe-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Karlsruhe University of Education (PH Karlsruhe) Admission Guide',
    descriptionEn:
      'Guide to PH Karlsruhe in Baden-Württemberg: educational sciences with doctoral/habilitation rights, Faculties A and B, Karlsruhe School of Education links, and application workflow.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Academic profile', value: 'University specialising in educational sciences with full rights to award doctorates and habilitations (200+ year teacher-training heritage)' },
      { label: 'Scale & staffing', value: 'Approximately 3,400–3,500 students, 50 professors/lecturers, 170 academic/research staff & 140 administrative staff' },
      { label: 'Two faculties', value: 'Faculty of Arts and Humanities (Faculty A) and Faculty of Natural and Social Sciences (Faculty B)' },
      { label: 'City collaboration', value: 'Joint Karlsruhe School of Education & shared Master’s teacher-training programme for vocational schools' },
    ],
    sections: [
      {
        headingEn: 'Educational sciences, teacher training, and Faculties A and B in Karlsruhe',
        bodyEn:
          'Drawing on more than **200 years** of teacher-training tradition in Karlsruhe, **Karlsruhe University of Education (Pädagogische Hochschule / PH Karlsruhe)** is a specialist public university in Baden-Württemberg holding full statutory rights to award **doctorates and habilitations** in educational sciences. Its community comprises approximately **3,400 to 3,500 students**, **50 professors/university lecturers**, **170 academic and research staff**, and **140 administrative staff**.\n\nTeaching and research are organised across two faculties — the **Faculty of Arts and Humanities (Faculty A)** and the **Faculty of Natural and Social Sciences (Faculty B)** — paired with applied **teaching and learning labs** that connect academic research directly with school classes. PH Karlsruhe also collaborates closely with Karlsruhe’s other higher education institutions through the **Karlsruhe School of Education**, joint doctoral programmes, and a shared Master’s degree for vocational-school teacher training.',
        sourceUrls: [
          'https://www.ph-karlsruhe.de/en/university',
          'https://www.ph-karlsruhe.de/en/study',
        ],
      },
      {
        headingEn: 'Standardised application process, continuing education, and international office support',
        bodyEn:
          'PH Karlsruhe delivers traditional **teacher-training degrees** spanning early childhood through secondary and adult education, specialised **educational sciences Bachelor’s and Master’s programmes**, short **continuing professional development** courses, and doctoral studies. While each degree page specifies its exact subject combinations and selection rules, the university runs a **standardised three-step application and enrolment workflow** across programmes.\n\nIncoming international degree applicants and exchange students coordinate foreign-credential recognition, German-language proficiency benchmarks, and Baden-Württemberg enrolment rules through PH Karlsruhe’s **International Office** on **ph-karlsruhe.de/en/study**. This guide is general educational information, not financial or German immigration advice — verify active intake dates, subject prerequisites, and German visa/residence requirements on ph-karlsruhe.de and official German portals.',
        sourceUrls: ['https://www.ph-karlsruhe.de/en/study'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students earn a doctorate at Karlsruhe University of Education (PH Karlsruhe)?',
        answerEn:
          'Yes — PH Karlsruhe states that as a university specialising in educational sciences it holds full rights to award both doctorates and habilitations, including joint doctoral initiatives in Karlsruhe.',
        sourceUrls: ['https://www.ph-karlsruhe.de/en/university'],
      },
      {
        questionEn: 'How are academic departments organised at PH Karlsruhe?',
        answerEn:
          'Teaching and research sit within two faculties: the Faculty of Arts and Humanities (Faculty A) and the Faculty of Natural and Social Sciences (Faculty B), supported by teaching and learning labs.',
        sourceUrls: ['https://www.ph-karlsruhe.de/en/university'],
      },
    ],
    relatedExamSlugs: ['german-abitur', 'testdaf', 'dsh'],
    relatedCollegeSlugs: ['karlsruhe-university-of-education', 'karlsruhe-university-of-applied-sciences', 'karlsruhe-institute-of-technology'],
    relatedGuideSlugs: ['karlsruhe-university-of-applied-sciences-hka-admission-guide', 'karlsruhe-institute-of-technology-admission-guide'],
    sources: [
      { label: 'PH Karlsruhe — University Overview, Faculties A & B & Governance', url: 'https://www.ph-karlsruhe.de/en/university' },
      { label: 'PH Karlsruhe — For Prospective Students (Courses, Application & International Office)', url: 'https://www.ph-karlsruhe.de/en/study' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['PH Karlsruhe admission guide', 'Karlsruhe University of Education Faculties', 'Karlsruhe School of Education teacher training'],
  },

  // ── 7. Canada — Sherbrooke, Quebec (Champlain College Lennoxville) ────────
  {
    slug: 'champlain-college-lennoxville-sherbrooke-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Champlain College Lennoxville (Sherbrooke) Admission Guide',
    descriptionEn:
      'Public English-language CEGEP sharing the Lennoxville campus in Sherbrooke with Bishop’s University: Pre-University & Technical DEC tracks, admissions assessment, and Quebec Law 14.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & setting', value: 'Lennoxville borough of Sherbrooke, Quebec; shared university campus with Bishop’s University (~1,200 students)' },
      { label: 'Pre-University DEC', value: 'Arts, Literature & Communication; Liberal Arts; Science; Science, CS & Math (Fall 2027); Social Science; Visual Arts' },
      { label: 'Technical DEC tracks', value: 'Business, Computer Science Technology, Nursing, and Special Education Techniques (plus Springboard / DEC-BAC)' },
      { label: 'Quebec statutory note', value: 'Assessed on compulsory secondary credentials & course prerequisites; English-CEGEP rules under Quebec Law 14 (May 2022)' },
    ],
    sections: [
      {
        headingEn: 'Shared Sherbrooke university campus with Pre-University and Technical DEC tracks',
        bodyEn:
          'Located in **Lennoxville**, a borough of the City of **Sherbrooke** in Quebec’s Eastern Townships, **Champlain College Lennoxville** is a **public, English-language CEGEP** serving approximately **1,200 students** directly on a university campus shared with **Bishop’s University** — giving CEGEP students access to shared classrooms, library, laboratories, residences, sports complex, health clinic, and dining facilities. More than **50%** of Champlain Lennoxville’s student body comes from Francophone secondary schools seeking bilingual or English immersion.\n\nRegular Day offerings span **Pre-University Programs** (**Arts, Literature and Communication**, **Liberal Arts**, **Science**, **Social Science**, **Visual Arts**, and **Science, Computer Science, and Mathematics** launching Fall 2027), **Technical Programs** (**Business**, **Computer Science Technology**, **Nursing**, and **Special Education Techniques**), **Springboard to DCS/DEC-Tremplin**, **DEC-BAC** university-transfer pathways, and **Alternance travail-études (ATE)** work-study options.',
        sourceUrls: [
          'https://www.crc-lennox.qc.ca/about-us/',
          'https://www.crc-lennox.qc.ca/programs/',
        ],
      },
      {
        headingEn: 'Program-specific admissions assessment, Law 14, and Quebec CAQ checks',
        bodyEn:
          'Full-time applicants must apply to a specific Champlain Lennoxville programme through the admissions process managed by the **Registrar’s Office** (covering Admissions and Records). Applications are assessed on compulsory secondary school qualifications, overall academic performance for high-demand programmes, and required course prerequisites.\n\nChamplain College Lennoxville explicitly publishes a notice on **Quebec’s Law 14** (adopted by the National Assembly in May 2022 amending the Charter of the French Language), which directly affects admissions and graduation requirements across all English-language CEGEPs in Quebec. International applicants must also factor in Quebec **Temporary Selection for Studies (CAQ)** on quebec.ca and federal **IRCC Study Permit** rules on canada.ca. This guide is general educational information, not financial or Canadian immigration advice — verify current Law 14 eligibility rules, deadlines, and fees on crc-lennox.qc.ca before applying.',
        sourceUrls: ['https://www.crc-lennox.qc.ca/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What facilities does Champlain College Lennoxville share with Bishop’s University?',
        answerEn:
          'Located on a shared campus in Sherbrooke’s Lennoxville borough, Champlain Lennoxville students share classrooms, library, laboratories, residences, sports complex, health clinic, and dining facilities with Bishop’s University.',
        sourceUrls: ['https://www.crc-lennox.qc.ca/about-us/'],
      },
      {
        questionEn: 'Which career-oriented Technical DEC programmes does Champlain Lennoxville offer?',
        answerEn:
          'Champlain Lennoxville lists Technical Programs in Business, Computer Science Technology, Nursing, and Special Education Techniques alongside Pre-University DEC and Springboard to DCS tracks.',
        sourceUrls: ['https://www.crc-lennox.qc.ca/programs/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'tef-canada'],
    relatedCollegeSlugs: ['champlain-college-lennoxville', 'cegep-de-sherbrooke', 'bishops-university'],
    relatedGuideSlugs: ['cegep-de-sherbrooke-sram-admission-guide', 'bishops-university-admission-guide', 'english-vs-french-universities-in-quebec'],
    sources: [
      { label: 'Champlain College Lennoxville — About Us (Shared Campus in Sherbrooke)', url: 'https://www.crc-lennox.qc.ca/about-us/' },
      { label: 'Champlain College Lennoxville — Admission Information, Law 14 & Registrar', url: 'https://www.crc-lennox.qc.ca/admission/' },
      { label: 'Champlain College Lennoxville — Pre-University & Technical Programs', url: 'https://www.crc-lennox.qc.ca/programs/' },
      { label: 'Champlain College Lennoxville — How to Apply (SRAM Application Guide)', url: 'https://www.crc-lennox.qc.ca/how-to-apply/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Champlain College Lennoxville admission', 'Sherbrooke English CEGEP', 'Champlain Lennoxville Nursing Computer Science'],
  },

  // ── 8. Canada — Sherbrooke, Quebec (Cégep de Sherbrooke) ──────────────────
  {
    slug: 'cegep-de-sherbrooke-sram-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Cégep de Sherbrooke (SRAM) Admission Guide',
    descriptionEn:
      'French-language public CEGEP admissions in Sherbrooke, Quebec via SRAM: Autumn 2027 Round 1–3 dates (1 March, 21 April, 26 May), Pre-University/Technical DEC tracks, and AECs.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & language', value: 'Sherbrooke, Quebec, Canada — public French-language CEGEP' },
      { label: 'Regular filing portal', value: 'Service régional d’admission du Montréal métropolitain (SRAM) for Rounds 1, 2 & 3' },
      { label: 'Autumn 2027 SRAM dates', value: 'Opens 12 January 2027; Round 1: 1 March 2027, Round 2: 21 April 2027, Round 3: 26 May 2027 (23:59)' },
      { label: 'Program pathways', value: 'Pre-University DEC, Double DEC, Technical DEC (IT, Biomedical, Bioecology, Business, Industrial), Tremplin DEC, AEC & RAC' },
    ],
    sections: [
      {
        headingEn: 'French-language Pre-University, Technical DEC, AEC, and RAC pathways in Sherbrooke',
        bodyEn:
          '**Cégep de Sherbrooke** serves Quebec’s Eastern Townships in **French** across five distinct training pillars published on **cegepsherbrooke.qc.ca/formations/**:\n\n- **Pre-University DEC & Double DEC:** Including Sciences de la nature (200.B1), Sciences humaines (300.M0 / 300.M1 with advanced math), Arts visuels, Arts, lettres et communication, Danse, Musique (501.A0), and Double DEC combinations (Sciences de la nature et Musique 200.11; Sciences humaines et Musique 300.11).\n- **Technical DEC Programmes:** Career-ready diplomas including Administration et gestion (Accounting & Business Management 410.G0), Techniques de l’informatique (Programming & Network Management 420.B0), Analyses biomédicales, Bioécologie, Biotechnologies, and Technologie de maintenance industrielle (241.D0).\n- **Tremplin DEC (081.06), AEC & RAC:** Bridging pathways, short Attestations of College Studies (Cybersécurité et sécurité infonuagique, Développement Web en contexte d’IA, Comptabilité, Coordination du travail administratif), and Recognition of Acquired Competencies (RAC).',
        sourceUrls: [
          'https://cegepsherbrooke.qc.ca/formations/',
          'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/',
        ],
      },
      {
        headingEn: 'Three-round SRAM calendar for Autumn 2027 and late-admission procedures',
        bodyEn:
          'Regular-sector Quebec and Canadian-resident candidates apply for Rounds 1, 2, and 3 through the **Service régional d’admission du Montréal métropolitain (SRAM)**. Cégep de Sherbrooke’s published **Autumn 2027** SRAM timeline opens **12 January 2027**, with deadlines on **1 March 2027 (23:59)** for Round 1, **21 April 2027 (23:59)** for Round 2, and **26 May 2027 (23:59)** for Round 3.\n\nFor **Winter 2027**, Rounds 1 (1 November 2026) and 2 (25 November 2026) have closed, while direct late admission for open unrestricted programmes remains open until **8 January 2027 at noon** via email to **admission@cegepsherbrooke.qc.ca** (with programme changes accepted until 15 January 2027 at noon via Omnivox or the admissions counter). International applicants follow Cégep de Sherbrooke’s dedicated international admission pathway alongside Quebec **CAQ** (quebec.ca) and **IRCC Study Permit** (canada.ca) filings. This guide is general educational information, not financial or Canadian immigration advice — always confirm current SRAM programme availability and French-proficiency rules on cegepsherbrooke.qc.ca.',
        sourceUrls: ['https://cegepsherbrooke.qc.ca/admission-secteur-regulier/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the Autumn 2027 SRAM application deadlines for Cégep de Sherbrooke?',
        answerEn:
          'Cégep de Sherbrooke lists Autumn 2027 SRAM opening on 12 January 2027, with Round 1 due 1 March 2027, Round 2 due 21 April 2027, and Round 3 due 26 May 2027 (all at 23:59).',
        sourceUrls: ['https://cegepsherbrooke.qc.ca/admission-secteur-regulier/'],
      },
      {
        questionEn: 'How does late admission work at Cégep de Sherbrooke after SRAM rounds close?',
        answerEn:
          'For open unrestricted programmes (such as Tremplin DEC 081.06 or listed Winter 2027 tracks), applicants email admission@cegepsherbrooke.qc.ca with their name, permanent code, and desired programme by the published late-admission cutoff (8 January 2027 at noon for Winter 2027).',
        sourceUrls: ['https://cegepsherbrooke.qc.ca/admission-secteur-regulier/'],
      },
    ],
    relatedExamSlugs: ['tcf', 'tef-canada', 'delf-dalf'],
    relatedCollegeSlugs: ['cegep-de-sherbrooke', 'champlain-college-lennoxville', 'bishops-university'],
    relatedGuideSlugs: ['champlain-college-lennoxville-sherbrooke-admission-guide', 'bishops-university-admission-guide', 'studying-in-quebec-guide'],
    sources: [
      { label: 'Cégep de Sherbrooke — Formations (Pre-University, Technical, AEC & RAC)', url: 'https://cegepsherbrooke.qc.ca/formations/' },
      { label: 'Cégep de Sherbrooke — Admission Secteur Régulier (SRAM 2027 Dates)', url: 'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Cegep de Sherbrooke SRAM admission', 'Cegep de Sherbrooke Automne 2027 dates', 'French CEGEP Sherbrooke Quebec'],
  },

  // ── 9. USA — Portland, Oregon (OHSU) ──────────────────────────────────────
  {
    slug: 'oregon-health-and-science-university-ohsu-portland-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Oregon Health & Science University (OHSU) Portland Admission Guide',
    descriptionEn:
      'Admissions breakdown for Oregon’s only public academic health university in Portland: 5 schools (Medicine, Nursing, Dentistry, Public Health, Pharmacy), 55+ programs, and OHSU Tuition Promise.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Status & location', value: 'Oregon’s only public academic health center (hospital system DNV accredited), Portland, Oregon, USA' },
      { label: 'Five schools (55+ programs)', value: 'School of Medicine, School of Nursing (5 OR campuses + online), School of Dentistry, OHSU-PSU Public Health & OSU-OHSU Pharm.D.' },
      { label: 'Admissions structure', value: 'School-managed cycles; many annual deadlines fall between October and February (others rolling)' },
      { label: 'Tuition Promise', value: 'OHSU Tuition Promise locks first-year tuition rates for eligible new degree entrants (2014–15 through 2026–27) within normal timeline' },
    ],
    sections: [
      {
        headingEn: 'Five health-sciences schools and over 55 degree and clinical programs in Portland',
        bodyEn:
          '**Oregon Health & Science University (OHSU)** is **Oregon’s only public academic health center** and Portland’s largest employer, pairing a statewide clinical network with **five schools** and **more than 55 degree, certificate, and residency programs**:\n\n- **School of Medicine:** Oregon’s only **M.D.** program alongside **M.D./Ph.D.**, biomedical graduate studies, Graduate Medical Education (GME), and health professions degrees in **Human Nutrition**, **Medical Physics**, **Physician Assistant**, and **Radiation Therapy**.\n- **School of Nursing:** **Bachelor’s**, **Master’s**, **D.N.P.**, and **Ph.D.** pathways across **five Oregon campuses** plus online options.\n- **School of Dentistry:** Four-year **Doctor of Dental Medicine (D.M.D.)** and **six advanced dental education programs** (including Endodontics, Orthodontics, and Periodontics) based at 2730 S Moody Ave, Portland.\n- **Joint Oregon Public Schools:** The **OHSU-PSU School of Public Health** (Undergraduate, M.P.H., Dual Degrees, Ph.D.) and the **OSU-OHSU Doctor of Pharmacy (Pharm.D.)** program.',
        sourceUrls: [
          'https://www.ohsu.edu/about',
          'https://www.ohsu.edu/education',
          'https://www.ohsu.edu/education/ohsu-programs-and-schools',
          'https://www.ohsu.edu/school-of-dentistry/programs-and-admissions',
        ],
      },
      {
        headingEn: 'School-managed deadlines, M.D. residency preferences, and the OHSU Tuition Promise',
        bodyEn:
          'Unlike centralized general-university admissions, **each OHSU school manages its own application process**, prerequisites, and deadlines — with many annual cycles closing between **October and February** and select programs running on rolling schedules. In the **M.D. program**, applicants must be **U.S. citizens**, hold **DACA status**, or hold a **U.S. permanent resident green card** (OHSU notes its **M.D./Ph.D.** program does not currently accept DACA status), and OHSU states strong preference for **Oregon residents**, **nonresidents with Oregon heritage**, nonresidents with significant healthcare, leadership, or academic achievements, and applicants who have overcome adversity or healthcare inequities.\n\nUnder the published **2026–2027 Tuition & Fee Book** (covering Summer, Fall, Winter, and Spring quarterly terms), eligible new degree students admitted between **2014–15 and 2026–27** are covered by the **OHSU Tuition Promise**, under which tuition rates do not increase above first-year rates while completing the degree within its normal timeline. Prospective international applicants should verify per-school clinical/citizenship rules, English proficiency benchmarks, and U.S. F-1/J-1 sponsorship directly on ohsu.edu before applying. This guide is general educational information, not financial, medical, or U.S. immigration advice.',
        sourceUrls: [
          'https://www.ohsu.edu/education/academics-and-admissions',
          'https://www.ohsu.edu/school-of-medicine/md-program/admissions',
          'https://www.ohsu.edu/education/tuition-and-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the OHSU Tuition Promise cover for eligible degree students?',
        answerEn:
          'OHSU’s Tuition Promise states that eligible new students admitted into covered degree programs (2014–15 through 2026–27) will not incur a tuition rate increase above their first-year rate for the remaining years of normal degree completion.',
        sourceUrls: ['https://www.ohsu.edu/education/tuition-and-fees'],
      },
      {
        questionEn: 'Does OHSU have a single university-wide application portal for all five schools?',
        answerEn:
          'No — OHSU states that each of its five schools manages its own admissions process, prerequisites, and deadlines, with many annual deadlines falling between October and February.',
        sourceUrls: ['https://www.ohsu.edu/education/academics-and-admissions'],
      },
    ],
    relatedExamSlugs: ['mcat', 'dat', 'gre'],
    relatedCollegeSlugs: ['oregon-health-and-science-university', 'portland-community-college', 'portland-state-university'],
    relatedGuideSlugs: ['portland-community-college-pcc-admission-guide', 'portland-state-university-admission-guide'],
    sources: [
      { label: 'OHSU — About Oregon Health & Science University', url: 'https://www.ohsu.edu/about' },
      { label: 'OHSU — Education Overview (Five Schools & 55+ Programs)', url: 'https://www.ohsu.edu/education' },
      { label: 'OHSU — Programs and Schools Directory', url: 'https://www.ohsu.edu/education/ohsu-programs-and-schools' },
      { label: 'OHSU — How to Apply (School-Level Admissions & Deadlines)', url: 'https://www.ohsu.edu/education/academics-and-admissions' },
      { label: 'OHSU — 2026–2027 Tuition & Fee Book & Tuition Promise', url: 'https://www.ohsu.edu/education/tuition-and-fees' },
      { label: 'OHSU School of Medicine — M.D. Program Admissions', url: 'https://www.ohsu.edu/school-of-medicine/md-program/admissions' },
      { label: 'OHSU School of Dentistry — D.M.D. & Advanced Dental Programs', url: 'https://www.ohsu.edu/school-of-dentistry/programs-and-admissions' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['OHSU Portland admission guide', 'Oregon Health Science University MD DMD Nursing', 'OHSU Tuition Promise 2026 2027'],
  },

  // ── 10. USA — Portland, Oregon (Portland Community College) ───────────────
  {
    slug: 'portland-community-college-pcc-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Portland Community College (PCC) Admission Guide',
    descriptionEn:
      'Open-admission guide to Portland Community College in Oregon: 50,000+ students across 4 campuses, free domestic application, Panther Portal placement, dual credit, and OISS F-1 entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Scale & campuses', value: '50,000+ full-time & part-time students (Oregon’s largest post-secondary institution); 4 campuses (Cascade, Rock Creek, Southeast, Sylvania) & 10 centers' },
      { label: 'Domestic filing steps', value: 'Free online application → online orientation → MyPCC setup → Panther Portal placement → class registration' },
      { label: 'High school & prep', value: 'Dual Credit, Beaverton/Hillsboro Early College, Jefferson Middle College, ESOL, and GED test preparation' },
      { label: 'F-1 international unit', value: 'Office of International Student Services (OISS, international@pcc.edu) — separate international deadlines & F-1 advising' },
    ],
    sections: [
      {
        headingEn: 'Oregon’s largest public college across four Portland-area campuses',
        bodyEn:
          'Serving more than **50,000 full-time and part-time students**, **Portland Community College (PCC)** is Oregon’s largest post-secondary institution, operating **four comprehensive campuses** — **Cascade**, **Rock Creek**, **Southeast**, and **Sylvania** — alongside **ten community centers** and online learning. Credit programmes span career certificates, **associate’s degrees**, **university transfer degrees** (including dual enrollment combined with partner four-year universities), plus non-credit Community Education, professional training for healthcare and business, **ESOL**, and **GED** high school equivalency preparation.\n\nHigh-school students in the Portland metro area also access **Dual Credit**, **Beaverton Early College**, **Hillsboro Early College**, **Jefferson Middle College**, **Expanded Options**, and **Yes to College** pathways.',
        sourceUrls: [
          'https://www.pcc.edu/about/',
          'https://www.pcc.edu/enroll/',
        ],
      },
      {
        headingEn: 'Five-step free domestic enrolment and OISS F-1 international admission track',
        bodyEn:
          'New and returning domestic degree/credit students follow five published steps on **pcc.edu/enroll/**: (1) submit the **free online admission application** before the term deadline (e.g. **14 December** for Winter term); (2) complete the emailed **online orientation**; (3) activate **MyPCC** for registration, billing, and student email; (4) complete **academic placement in Panther Portal** using grades, transcripts, or test scores for reading, writing, and math recommendations; and (5) register for classes in MyPCC before classes begin (online learners also finish the Start Guide for Online Learning).\n\nProspective **F-1 international students** follow **separate application deadlines and procedures** managed by PCC’s **Office of International Student Services (OISS)** (**international@pcc.edu** / 971-722-7150), covering admissions, Orientation Week, housing, health insurance, tuition, and F-1 status maintenance. This guide is general educational information, not financial or U.S. immigration advice — verify active term cutoffs, quarterly tuition rates, and SEVP F-1 documentation on pcc.edu before enrolling.',
        sourceUrls: [
          'https://www.pcc.edu/enroll/',
          'https://www.pcc.edu/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there an application fee for domestic students applying to Portland Community College?',
        answerEn:
          'No — PCC’s enrolment page states that submitting the domestic admission application is free, followed by online orientation, MyPCC setup, Panther Portal placement, and registration.',
        sourceUrls: ['https://www.pcc.edu/enroll/'],
      },
      {
        questionEn: 'Do international students use the same deadlines as domestic PCC applicants?',
        answerEn:
          'No — PCC explicitly notes that application deadlines and admission procedures are different for international students, who apply through the Office of International Student Services (OISS) at international@pcc.edu.',
        sourceUrls: [
          'https://www.pcc.edu/enroll/',
          'https://www.pcc.edu/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['ged', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['portland-community-college', 'oregon-health-and-science-university', 'portland-state-university'],
    relatedGuideSlugs: ['oregon-health-and-science-university-ohsu-portland-admission-guide', 'portland-state-university-admission-guide'],
    sources: [
      { label: 'PCC — About Portland Community College (50,000+ Students & 4 Campuses)', url: 'https://www.pcc.edu/about/' },
      { label: 'PCC — Enroll at PCC (Free Application, Panther Portal Placement & Dual Credit)', url: 'https://www.pcc.edu/enroll/' },
      { label: 'PCC — Office of International Student Services (OISS F-1 Support)', url: 'https://www.pcc.edu/international-students/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Portland Community College PCC admission', 'PCC Panther Portal placement MyPCC', 'PCC OISS F-1 international students'],
  },

  // ── 11. East & SE Asia — Kobe, Japan (University of Hyogo) ────────────────
  {
    slug: 'university-of-hyogo-kobe-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'University of Hyogo (Kobe) Admission Guide',
    descriptionEn:
      'Public prefectural university in Kobe and Hyogo Prefecture (established 2004): 6 undergraduate schools, 9 graduate schools, 9 campuses, 6,635 students, and entrance selection tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & headquarters', value: 'Established 2004 (merger of 3 prefectural universities); HQ at 8-2-1 Gakuennishi-machi, Nishi-ku, Kobe, Hyogo' },
      { label: 'Scale & campuses', value: '6,635 students (2024), 9 campuses (Kobe Commerce, Port Island Information Science, Disaster Reduction, Awaji, Toyooka, etc.)' },
      { label: 'Academic structure', value: '6 Undergraduate Schools, 9 Graduate Schools, and 5 specialised research institutes' },
      { label: 'International footprint', value: '47 overseas university exchange agreements, international students from 24 countries (2024), JPY 19.24M tuition exemptions (2023)' },
    ],
    sections: [
      {
        headingEn: 'Six undergraduate schools, nine graduate schools, and nine campuses anchored in Kobe',
        bodyEn:
          'Established in **April 2004** by merging **Kobe University of Commerce**, **Himeji Institute of Technology**, and the **College of Nursing Art and Science**, the **University of Hyogo** is operated by **Hyogo Public University Corporation** with its administrative office at **8-2-1 Gakuennishi-machi, Nishi-ku, Kobe**. As of 2024, the university enrols **6,635 students** across **nine campuses** (including Kobe Campus for Commerce, Kobe Campus for Information Science on Port Island, Kobe Campus for Disaster Reduction, Awaji Campus for Landscape Design, and Toyooka Geo & Kounotori Campus).\n\nAcademic study spans **six undergraduate schools** (**Economics and Management**, **Social Information Science**, **Engineering**, **Science**, **Human Science and Environment**, and **College of Nursing Art and Science**) and **nine graduate schools** — adding **Information Science**, **Landscape Design and Management**, **Regional Resource Management**, and **Disaster Resilience and Governance** — plus five research institutes including the **Institute for Social Data Science** (established April 2025).',
        sourceUrls: [
          'https://www.u-hyogo.ac.jp/english/about/history/',
          'https://www.u-hyogo.ac.jp/english/academics/',
          'https://www.u-hyogo.ac.jp/english/about/keyfacts/',
        ],
      },
      {
        headingEn: 'School-level entrance selections, exchanges, and international tuition exemptions',
        bodyEn:
          'Admissions are administered separately across **Undergraduate School Entrance Selection**, **Graduate School Entrance Selection**, and incoming **Exchange Program** tracks (supported by **47 overseas university exchange agreements** and enrolling international students from **24 countries** as of 2024, with **JPY 19,244,000** disbursed in international student tuition exemptions in 2023).\n\nBecause most degree curricula operate in Japanese and each faculty sets its own screening schedule, entrance subjects, and language proofs, applicants must download the active official entrance guideline for their exact school on **u-hyogo.ac.jp/english/admissions/index.html** and plan lead time for Japanese **Certificate of Eligibility (CoE)** and Student Visa processing. This guide is general educational information, not financial or Japanese immigration advice.',
        sourceUrls: [
          'https://www.u-hyogo.ac.jp/english/admissions/index.html',
          'https://www.u-hyogo.ac.jp/english/about/keyfacts/',
          'https://www.u-hyogo.ac.jp/english/about/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many undergraduate and graduate schools does the University of Hyogo operate?',
        answerEn:
          'The University of Hyogo operates six undergraduate schools (Economics & Management, Social Information Science, Engineering, Science, Human Science & Environment, and Nursing Art & Science) and nine graduate schools across nine campuses.',
        sourceUrls: ['https://www.u-hyogo.ac.jp/english/academics/'],
      },
      {
        questionEn: 'Where is the University of Hyogo’s administrative headquarters located?',
        answerEn:
          'Its administrative headquarters sits at Kobe Campus for Commerce, 8-2-1 Gakuennishi-machi, Nishi-ku, Kobe, Hyogo.',
        sourceUrls: ['https://www.u-hyogo.ac.jp/english/about/index.html'],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'common-test-japan'],
    relatedCollegeSlugs: ['university-of-hyogo', 'kobe-city-university-of-foreign-studies', 'kobe-university'],
    relatedGuideSlugs: ['kobe-city-university-of-foreign-studies-kcufs-admission-guide', 'kobe-university-admission-guide'],
    sources: [
      { label: 'University of Hyogo — About Us & Kobe Administrative Headquarters', url: 'https://www.u-hyogo.ac.jp/english/about/index.html' },
      { label: 'University of Hyogo — History (2004 Merger & Nine Campuses)', url: 'https://www.u-hyogo.ac.jp/english/about/history/' },
      { label: 'University of Hyogo — Key Facts (6,635 Students & International Figures)', url: 'https://www.u-hyogo.ac.jp/english/about/keyfacts/' },
      { label: 'University of Hyogo — Academics (6 Undergraduate & 9 Graduate Schools)', url: 'https://www.u-hyogo.ac.jp/english/academics/' },
      { label: 'University of Hyogo — Admissions Portal', url: 'https://www.u-hyogo.ac.jp/english/admissions/index.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Hyogo Kobe admission', 'University of Hyogo 6 undergraduate schools', 'Hyogo Public University Corporation Japan'],
  },

  // ── 12. East & SE Asia — Kobe, Japan (KCUFS) ──────────────────────────────
  {
    slug: 'kobe-city-university-of-foreign-studies-kcufs-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Kobe City University of Foreign Studies (KCUFS) Admission Guide',
    descriptionEn:
      'Public municipal languages and international-relations university in Kobe (founded 1946): Day vs Evening tuition (JPY 535,800 vs JPY 267,900), Kobe resident entrance fee, and graduate/MEXT tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & campus', value: 'Founded 1946; 9 Chome-1 Gakuen Higashimachi, Nishi-ku, Kobe, Hyogo 651-2187 (~2,000 students; ~45 partner universities)' },
      { label: 'Undergraduate departments', value: 'English Studies (Day & Evening), Russian Studies, Chinese Studies, Spanish Studies, and International Relations' },
      { label: 'Published annual tuition', value: 'Day Course: JPY 535,800/year (JPY 267,900/sem); Evening Course: JPY 267,900/year (JPY 133,950/sem)' },
      { label: 'Published entrance fee', value: 'Day: JPY 282,000 (Kobe residents/family) / JPY 423,000 (non-Kobe); Evening: JPY 141,000 / JPY 211,500' },
    ],
    sections: [
      {
        headingEn: 'Five foreign-studies departments, graduate school, and Day versus Evening tracks',
        bodyEn:
          'Founded in **1946** in **Nishi-ku, Kobe** (9 Chome-1 Gakuen Higashimachi), **Kobe City University of Foreign Studies (KCUFS)** enrols approximately **2,000 students** in specialised foreign-language and international-affairs training aimed at mastering more than two foreign languages, supported by exchange agreements with roughly **45 overseas universities**.\n\nUndergraduate study is structured across **five departments**: **Department of English Studies** (offering both **Day and Evening Courses**), **Department of Russian Studies**, **Department of Chinese Studies**, **Department of Spanish Studies**, and **Department of International Relations**. At the postgraduate level, the **Graduate School of Foreign Studies** confers **Master’s and Doctoral degrees** (including **Japanese Studies**, added in 1991) alongside the **Research Institute of Foreign Studies** (established 1951) and **Japanese Government (MEXT) Scholarship / Research Student** pathways.',
        sourceUrls: [
          'https://www.kobe-cufs.ac.jp/english/about_kcufs/overview.html',
          'https://www.kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html',
          'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/index.html',
        ],
      },
      {
        headingEn: 'Published Day and Evening tuition, Kobe resident entrance fees, and verification',
        bodyEn:
          'KCUFS publishes clear municipal undergraduate tuition and first-year enrolment fees on **kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html**:\n\n- **Annual Tuition:** **JPY 535,800** (**JPY 267,900** per semester) for the **Day Course**, and **JPY 267,900** (**JPY 133,950** per semester) for the **Evening Course**.\n- **Entrance Fee (Municipal Residency Distinction):** **JPY 282,000** (Day) or **JPY 141,000** (Evening) for Kobe residents (continuously residing in Kobe for at least one year before enrolment) and their immediate spouses/second-degree family; **JPY 423,000** (Day) or **JPY 211,500** (Evening) for non-Kobe entrants.\n- **Ancillary Student Fees:** Four-year Gakkensai accident insurance (**JPY 3,300** Day / **JPY 1,400** Evening), Shinko-kai fee (**JPY 60,000**), Alumni Association Kusugaoka-kai (**JPY 30,000**), refundable Consumer Co-op capital (**JPY 20,000**), and Student Government (**JPY 5,000**).\n\nAll amounts are subject to change. This guide is general educational information, not financial or Japanese immigration advice — verify active entrance booklets, graduate tuition, MEXT deadlines, and CoE visa procedures on kobe-cufs.ac.jp.',
        sourceUrls: ['https://www.kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between KCUFS’s Day Course and Evening Course tuition?',
        answerEn:
          'KCUFS lists undergraduate annual tuition of JPY 535,800 (JPY 267,900 per semester) for the Day Course and JPY 267,900 (JPY 133,950 per semester) for the Evening Course, subject to revision.',
        sourceUrls: ['https://www.kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html'],
      },
      {
        questionEn: 'Who qualifies for KCUFS’s lower Kobe-resident entrance fee?',
        answerEn:
          'Students who have continuously resided in Kobe for one year or more prior to enrolment — or a spouse or relative within the second degree of relationship of such a Kobe resident — qualify for the lower entrance fee (JPY 282,000 Day / JPY 141,000 Evening vs JPY 423,000 / JPY 211,500).',
        sourceUrls: ['https://www.kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html'],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'common-test-japan'],
    relatedCollegeSlugs: ['kobe-city-university-of-foreign-studies', 'university-of-hyogo', 'kobe-university'],
    relatedGuideSlugs: ['university-of-hyogo-kobe-admission-guide', 'kobe-university-admission-guide', 'kobe-city-university-of-foreign-studies-mext-research-scholarship-guide'],
    sources: [
      { label: 'KCUFS — University Overview (Founded 1946, ~2,000 Students)', url: 'https://www.kobe-cufs.ac.jp/english/about_kcufs/overview.html' },
      { label: 'KCUFS — Undergraduate Departments (Day & Evening Courses)', url: 'https://www.kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html' },
      { label: 'KCUFS — Graduate School of Foreign Studies (Master’s & Doctoral)', url: 'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/index.html' },
      { label: 'KCUFS — Published Undergraduate Tuition & Entrance Fees', url: 'https://www.kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['KCUFS Kobe admission guide', 'Kobe City University of Foreign Studies tuition JPY 535800', 'Kobe foreign studies Day Evening course'],
  },

  // ── 13. Russia & CIS — Samara, Russia (SamGTU) ────────────────────────────
  {
    slug: 'samara-state-technical-university-samgtu-admission-guide',
    category: 'admissions',
    region: 'russia',
    audience: 'common',
    titleEn: 'Samara State Technical University (SamGTU) Admission Guide',
    descriptionEn:
      'Polytechnic engineering, oil and gas, architecture, and chemical technology study at Samara State Technical University (Samara Polytech, founded 1914): multi-site Samara campuses and accredited degree tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & identity', value: 'Samara Polytech (FGBOU VO SamGTU); created 3 July 1914 as a federal budgetary polytechnic university' },
      { label: 'Samara campus sites', value: 'Main building 244 Molodogvardeyskaya St.; ASA at 194 Molodogvardeyskaya / 4 Uliyanovskaya St.; Chemical Technology at 153 Kuybysheva St.' },
      { label: 'Core polytechnic units', value: 'Academy of Civil Engineering & Architecture (ASA), Oil & Gas Technologies, Automation & IT, Chemical Technology, Engineering-Economics & Higher School of Management' },
      { label: 'Official contacts', value: 'SamGTU register at samgtu.ru/sveden/common (rector@samgtu.ru; tel. +7 846 278-43-11; regional branches & offices)' },
    ],
    sections: [
      {
        headingEn: 'Samara Polytech’s 1914 heritage, multi-site Samara buildings, and applied engineering institutes',
        bodyEn:
          'Created on **3 July 1914**, **Samara State Technical University (FGBOU VO SamGTU — widely known as “Samara Polytech”)** operates as a federal state budgetary polytechnic university headquartered at **244 Molodogvardeyskaya Street, Samara 443100**, complemented by regional branches and representative offices.\n\nRather than housing every engineering school on one plot, SamGTU distributes its laboratories and faculties across central Samara sites documented in **samgtu.ru/sveden/struct**:\n\n- **Academy of Civil Engineering and Architecture (ASA):** Located at **194 Molodogvardeyskaya Street / 4 Uliyanovskaya Street**, uniting the **Faculty of Industrial and Civil Engineering** and the **Faculty of Architecture and Design**.\n- **Faculty of Chemical Technology:** Based at **153 Kuybysheva Street** (with the Department of General and Inorganic Chemistry at **18 Pervomayskaya Street** and Organic Chemistry at 153 Kuybysheva Street).\n- **Oil, Gas, Automation & Management Divisions:** Spanning the **Institute of Oil and Gas Technologies**, the **Institute of Automation and Information Technologies**, the **Institute of Engineering, Economics and Humanities Education**, the **Higher School of Management and Technologies**, and the **Institute of Continuing Education**.',
        sourceUrls: [
          'https://samgtu.ru/sveden/common',
          'https://samgtu.ru/sveden/struct',
        ],
      },
      {
        headingEn: 'Polytechnic degree ladder from pre-university vocational tracks to Spetsialitet and Aspirantura',
        bodyEn:
          'SamGTU’s accredited programme catalogue (**samgtu.ru/sveden/education**) spans general secondary, secondary vocational, four-year **Bakalavriat**, five-to-six-year engineering **Spetsialitet**, **Magistratura**, and doctoral **Aspirantura** curricula delivered primarily in **Russian**. Teaching staff work a six-day schedule (08:00 to 22:00 across lecture timetables), while administrative offices run Monday through Friday.\n\nRussian school leavers applying for polytechnic engineering, petrochemical, or architecture tracks check required **EGE** subject profiles and annual budget-seat allocations directly through SamGTU’s Admissions Commission, whereas foreign applicants verify Russian-language preparation, diploma recognition, federal scholarship quotas versus paid contracts, and student-visa invitations via **samgtu.ru/sveden/common** (rector@samgtu.ru). This guide is general educational information, not financial or Russian immigration advice.',
        sourceUrls: [
          'https://samgtu.ru/sveden/education',
          'https://samgtu.ru/sveden/common',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are SamGTU’s civil engineering and chemical technology buildings located in Samara?',
        answerEn:
          'While SamGTU’s main headquarters sits at 244 Molodogvardeyskaya Street, its Academy of Civil Engineering and Architecture (ASA) operates at 194 Molodogvardeyskaya / 4 Uliyanovskaya Street and its Faculty of Chemical Technology sits at 153 Kuybysheva Street.',
        sourceUrls: [
          'https://samgtu.ru/sveden/common',
          'https://samgtu.ru/sveden/struct',
        ],
      },
      {
        questionEn: 'Which technical disciplines distinguish Samara State Technical University?',
        answerEn:
          'Samara Polytech concentrates on civil engineering and architecture (ASA), oil and gas technologies, chemical technology, automation and information technologies, and engineering management across Bakalavriat, Spetsialitet, Magistratura, and Aspirantura levels.',
        sourceUrls: [
          'https://samgtu.ru/sveden/struct',
          'https://samgtu.ru/sveden/education',
        ],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['samara-state-technical-university', 'samara-state-university-of-economics', 'samara-university'],
    relatedGuideSlugs: ['samara-state-university-of-economics-sseu-admission-guide', 'samara-university-admission-guide', 'samara-state-technical-university-state-and-regional-scholarships-guide'],
    sources: [
      { label: 'SamGTU — Statutory Basic Information (Founded 03.07.1914, Samara)', url: 'https://samgtu.ru/sveden/common' },
      { label: 'SamGTU — Statutory Organisational Structure (Academies, Institutes & Chemical Technology)', url: 'https://samgtu.ru/sveden/struct' },
      { label: 'SamGTU — Statutory Educational Programmes Register', url: 'https://samgtu.ru/sveden/education' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['SamGTU Samara admission guide', 'Samara State Technical University Samara Polytech', 'SamGTU oil gas civil engineering Russia'],
  },

  // ── 14. Russia & CIS — Samara, Russia (SSEU) ──────────────────────────────
  {
    slug: 'samara-state-university-of-economics-sseu-admission-guide',
    category: 'admissions',
    region: 'russia',
    audience: 'common',
    titleEn: 'Samara State University of Economics (SSEU) Admission Guide',
    descriptionEn:
      'Economics, law, finance, management, and logistics degrees at Samara State University of Economics (origin 1931, FGAOU VO): five specialist institutes, Center for Humanities Education, and SPO routes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Origin & autonomous status', value: 'Founded 12 September 1931 (Middle Volga Planning Institute); converted to Federal Autonomous University (FGAOU VO) on 4 March 2021 (Order No. 159)' },
      { label: 'Single campus hub', value: '141 Sovetskoy Armii Street, Samara 443090 (Volga Federal District; tel. +7 846 933-88-88)' },
      { label: 'Five specialist institutes', value: 'National & World Economy; Law; Enterprise Economics; Management; Marketing, Logistics and Service (+ Center for Humanities Education)' },
      { label: 'Vocational & degree scope', value: 'Faculty of Secondary Vocational & Pre-Professional Education (SPO), Bakalavriat, Spetsialitet, Magistratura, Aspirantura & Continuing Education' },
    ],
    sections: [
      {
        headingEn: 'From the 1931 Middle Volga Planning Institute to five specialist economics and law institutes',
        bodyEn:
          'Tracing its history to **12 September 1931** (established by Decree No. 785 as the **Middle Volga Planning Institute**, later renamed Kuibyshev Planning Institute and granted autonomous federal university status **FGAOU VO** under Russian Ministry of Science and Higher Education Order No. 159 on **4 March 2021**), **Samara State University of Economics (SSEU)** consolidates its economics, legal, and business departments at **141 Sovetskoy Armii Street, Samara 443090**.\n\nSSEU’s departmental register (**sseu.ru/sveden/struct/**) groups degree chairs under five focused institutes plus dedicated humanities and vocational units:\n\n- **Institute of National and World Economy:** Departments of Regional Economy & Management, Finance, and Economic Theory.\n- **Institute of Law:** Departments of Civil & Arbitration Procedure, Economic Crime Prevention, Legal Support of Economic Activity, and Theory of Law & Public Law.\n- **Institute of Enterprise Economics:** Departments of Applied Informatics, Enterprise Strategy, Accounting/Analysis & Economic Security, and Statistics & Econometrics.\n- **Management, Marketing & Humanities Units:** The **Institute of Management**, the **Institute of Marketing, Logistics and Service**, the **Center for Humanities Education** (Linguistics & Foreign-Language Business Communication), the **Faculty of Secondary Vocational and Pre-Professional Education**, and the **Faculty of Continuing Education**.',
        sourceUrls: [
          'https://www.sseu.ru/sveden/common/',
          'https://www.sseu.ru/sveden/struct/',
        ],
      },
      {
        headingEn: 'Selecting economics, law, or SPO tracks and verifying international admission steps',
        bodyEn:
          'Prospective entrants compare accredited **SPO** college-level diplomas against full higher-education pathways (**Bakalavriat**, **Spetsialitet**, **Magistratura**, and **Aspirantura**) on **sseu.ru/sveden/education/**. Unlike general polytechnic campuses, SSEU concentrates on finance, economic security, commercial jurisprudence, business analytics, and logistics taught primarily in **Russian**.\n\nApplicants check annual competition thresholds, tuition-contract schedules, and intake calendars published directly by SSEU; non-Russian nationals should also confirm credential legalization, Russian-language benchmarks for economics and legal coursework, and official invitation/visa procedures directly through **sseu.ru/sveden/common/** (rector@sseu.ru / +7 846 933-88-88). This overview is informational only, not legal, financial, or immigration counsel.',
        sourceUrls: [
          'https://www.sseu.ru/sveden/education/',
          'https://www.sseu.ru/sveden/common/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five institutes house SSEU’s economics, business, and legal departments?',
        answerEn:
          'SSEU’s structural register lists the Institute of National and World Economy, Institute of Law, Institute of Enterprise Economics, Institute of Management, and Institute of Marketing, Logistics and Service, alongside the Center for Humanities Education and SPO/Continuing Education faculties.',
        sourceUrls: ['https://www.sseu.ru/sveden/struct/'],
      },
      {
        questionEn: 'How did Samara State University of Economics become a federal autonomous university?',
        answerEn:
          'Originally founded on 12 September 1931 as the Middle Volga Planning Institute, SSEU was reorganised into a Federal State Autonomous Educational Institution of Higher Education (FGAOU VO) by Ministry Order No. 159 on 4 March 2021.',
        sourceUrls: ['https://www.sseu.ru/sveden/common/'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['samara-state-university-of-economics', 'samara-state-technical-university', 'samara-university'],
    relatedGuideSlugs: ['samara-state-technical-university-samgtu-admission-guide', 'samara-university-admission-guide'],
    sources: [
      { label: 'SSEU — Statutory Basic Information (1931 Origin & 2021 FGAOU VO Status)', url: 'https://www.sseu.ru/sveden/common/' },
      { label: 'SSEU — Statutory Organisational Structure (Five Institutes, Humanities Center & SPO)', url: 'https://www.sseu.ru/sveden/struct/' },
      { label: 'SSEU — Statutory Educational Programmes Disclosure', url: 'https://www.sseu.ru/sveden/education/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['SSEU Samara admission guide', 'Samara State University of Economics Russia', 'SSEU Law Economics Management Logistics Samara'],
  },

  // ── 15. India — Dehradun, Uttarakhand (DIT University) ────────────────────
  {
    slug: 'dit-university-dehradun-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'DIT University Dehradun Admission Guide',
    descriptionEn:
      'Complete admission breakdown for DIT University in Doon Valley, Dehradun: B.Tech via JEE Main or Class XII merit, B.Arch (NATA/JEE), MBA (CAT/MAT/XAT/CMAT), M.Tech (GATE/DUET), and Ph.D.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & scale', value: '21-acre Doon Valley campus, Dehradun, Uttarakhand; 9 Schools & Colleges, 22 departments, 300+ faculty, 8,000+ students' },
      { label: 'B.Tech entry routes', value: 'JEE Main rank counselling, Class XII (PCM) merit counselling (JEE optional), 10% XII Board Topper seats & 10% NRI/Sponsored seats' },
      { label: 'PG & doctoral tests', value: 'B.Arch: NATA/JEE; MBA: CAT/MAT/XAT/CMAT/UKSEE/DUET + GD/PI (50% UG); M.Tech: GATE/UGC-NET or DUET + interview; Ph.D. in June & Dec' },
      { label: 'Scholarships & deposit', value: 'CUET accepted for scholarships across courses; JEE rank scholarships available; INR 10,000 admission confirmation fee' },
    ],
    sections: [
      {
        headingEn: '21-acre Dehradun campus across 9 Schools and 22 academic departments',
        bodyEn:
          'Situated on a **21-acre campus** in Dehradun’s Doon Valley, **DIT University** brings together **9 Schools and Colleges**, **22 academic departments**, **300+ faculty**, and **8,000+ students**, supported by a central library holding **1.20 lakh+ printed textbooks** and **18 computing laboratories**.\n\nDegree offerings span **B.Tech** (CSE tracks in Chip Design, AI/ML & Robotics, Data Science, IoT, Cybersecurity, Cloud/Blockchain, and Full Stack/DevOps, plus Civil, Electrical, ECE, IT, Mechanical, Petroleum, and Energy Engineering), **B.Arch**, **B.Des** (Interior, UX/UI, Animation, Product), **B.Pharm**, **BCA**, **B.Sc (Hons/Research)**, **BA (Hons)**, **B.Sc Nursing**, and **Allied Healthcare Professions** (BPT, Optometry, B.MLT, B.OT), alongside **M.Tech**, **MBA / MBA FinTech**, **MCA**, **M.Pharm**, **M.Sc**, **MA**, **M.Des UX**, **M.Plan**, and **Ph.D.** programmes.',
        sourceUrls: [
          'https://www.dituniversity.edu.in/about-us/',
          'https://www.dituniversity.edu.in/about-us/dit-at-a-glance',
          'https://www.dituniversity.edu.in/admissions/admission-procedure',
        ],
      },
      {
        headingEn: 'Multi-channel undergraduate, postgraduate, and Ph.D. counselling rules',
        bodyEn:
          'Applicants file online through **dituniversity.edu.in**, pay the registration fee, attend merit counselling and document verification, and confirm allotted seats with an **INR 10,000 admission fee**:\n\n- **B.Tech & Lateral Entry:** Merit counselling via **JEE Main** rank OR **Class XII aggregate marks** (DIT’s FAQ clarifies that JEE Main is **optional**, though JEE rank also unlocks merit scholarships), plus **10% Direct Admission seats for Class XII Board Toppers** and **10% NRI/Sponsored seats**. Lateral entry accepts Diploma/B.Sc percentage or **UKSEE**.\n- **B.Arch, Nursing & Other UG:** **B.Arch** requires a valid **NATA or JEE** aptitude score with 10+2 PCM or 10+3 Diploma with Mathematics; **B.Sc Nursing** uses the **DITU Nursing Entrance Test 2026**; B.Des, BCA, B.Sc, BA, and Allied Health use Class XII merit (B.Pharm accepts Class XII / UKSEE). **CUET** scores are accepted across courses for scholarships.\n- **PG & Doctoral:** **MBA / MBA FinTech** requires a 50% UG degree plus **CAT, MAT, XAT, CMAT, UKSEE, or DUET** and **GD/PI**; **M.Tech** admits **GATE (CS & IT) / UGC-NET** holders via interview (others via **DUET** + interview); **M.Pharm** uses **GPAT / DUET / UKSEE**; and **Ph.D.** intakes run **twice a year (June and December)** via GATE/SET/SLET interview or DUET + interview.\n\nThis guide is general educational information, not financial or legal advice — confirm active 2026–27 fee tables, scholarship slabs, and programme seat matrices on dituniversity.edu.in before paying fees.',
        sourceUrls: ['https://www.dituniversity.edu.in/admissions/admission-procedure'],
      },
    ],
    faqs: [
      {
        questionEn: 'Is JEE Main mandatory for B.Tech admission at DIT University?',
        answerEn:
          'No — DIT University’s admission FAQ explicitly states that while JEE Main rank is accepted for B.Tech counselling and scholarships, appearing for JEE is optional because students are also admitted through Class XII (PCM) merit counselling.',
        sourceUrls: ['https://www.dituniversity.edu.in/admissions/admission-procedure'],
      },
      {
        questionEn: 'Which entrance exams does DIT University accept for MBA and M.Tech?',
        answerEn:
          'MBA applicants with at least 50% undergraduate marks are shortlisted using CAT, MAT, XAT, CMAT, UKSEE, or DUET scores plus GD/PI; M.Tech applicants with valid GATE (CS & IT) or UGC-NET scores go directly to interview, while others take DUET plus interview.',
        sourceUrls: ['https://www.dituniversity.edu.in/admissions/admission-procedure'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'nata', 'gate', 'cat', 'mat', 'cmat', 'cuet-ug'],
    relatedCollegeSlugs: ['dit-university', 'graphic-era-university', 'upes-dehradun'],
    relatedGuideSlugs: ['graphic-era-university-dehradun-admission-guide', 'upes-dehradun-admission-guide'],
    sources: [
      { label: 'DIT University — About Us (21-Acre Campus, 9 Schools, 22 Departments)', url: 'https://www.dituniversity.edu.in/about-us/' },
      { label: 'DIT University — Admission Procedure & Entrance Exam FAQs', url: 'https://www.dituniversity.edu.in/admissions/admission-procedure' },
      { label: 'DIT University — DITU at a Glance', url: 'https://www.dituniversity.edu.in/about-us/dit-at-a-glance' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['DIT University Dehradun admission', 'DIT University BTech JEE Main Class 12', 'DIT University MBA MTech DUET'],
  },

  // ── 16. India — Dehradun, Uttarakhand (Graphic Era University) ────────────
  {
    slug: 'graphic-era-university-dehradun-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Graphic Era (Deemed to be University) Dehradun Admission Guide',
    descriptionEn:
      'Admissions and scholarship breakdown for Graphic Era (Deemed to be University) in Dehradun: 85+ programmes, INR 1,500 direct online filing, GECET 100-MCQ slabs, 7 SGPA rule, and 10% female / 5% defence waivers.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Programme breadth', value: '85+ UG, PG, Certificate & Ph.D. programmes across Engineering, Computing, Management, Law, Biosciences, Agriculture, Nursing & Design' },
      { label: 'Direct online filing', value: '6-step paperless process on geu.ac.in (INR 1,500 application fee across all courses; zero outsourced admission agents)' },
      { label: 'GECET exam & slabs', value: '2-hour online remote-proctored test (100 MCQs); tuition scholarships from 5% one-time up to 100% (97.5–100 marks)' },
      { label: 'Stackable concessions', value: 'Academic scholarship frozen for full course (requires 7 SGPA & zero backlogs/sem) + 10% additional female scholarship + 5% defence ward waiver' },
    ],
    sections: [
      {
        headingEn: 'Six-step direct online admission across 85+ programmes in Dehradun',
        bodyEn:
          '**Graphic Era (Deemed to be University)** in **Dehradun, Uttarakhand** offers **more than 85 undergraduate, postgraduate, certificate, and Ph.D. programmes** spanning **Aerospace, Civil, CSE, Electrical, ECE, Mechanical, and Petroleum Engineering**, **Computer Applications**, **Commerce and Management**, **Hospitality Management**, **Law**, **Biosciences, Biotechnology, Microbiology, Chemistry, Physics, and Mathematics**, **Agriculture and Food Science**, **Environmental Science**, **Nursing and Paramedical Sciences**, **Humanities and Social Sciences**, and the **School of Design**.\n\nGEU emphasises that it **does not outsource any admission activities** (official verification via **enquiry@geu.ac.in** or toll-free **1800 890 6027**). Applicants follow a six-step online workflow on **geu.ac.in/admissions/admissions-overview**: choose course, start online application, upload qualifying documents, review/submit, pay the **INR 1,500 application fee** (uniform across all courses), and remit the course fee to receive a digital allotment letter.',
        sourceUrls: ['https://geu.ac.in/admissions/admissions-overview'],
      },
      {
        headingEn: 'GECET remote-proctored exam slabs, 7 SGPA continuation rule, and additional concessions',
        bodyEn:
          'Alongside qualifying-examination merit, applicants can sit the **Graphic Era Common Entrance Test (GECET)** — an **online remote-proctored 2-hour exam** comprising **100 multiple-choice questions** across a **Domain-Specific Section** and a **General Aptitude Section** (Verbal Ability, Logical Reasoning, Quantitative Ability; published GECET 2026 Last Phase closed 22 July 2026 for the 25 July 2026 test). Published GECET tuition scholarship slabs award **100%** for **97.5–100 marks**, **50%** for **95–97.49**, **25%** for **90–94.99**, **20%** for **80–89.99**, **10%** for **70–79.99**, plus one-time **10%** (**50–69.99**) and one-time **5%** (**25–49.99**).\n\nUnder GEU’s **Academic Scholarship policy**, a student’s initial scholarship bracket is fixed for the entire course duration, provided they achieve at least **7 SGPA** each semester with **no subject backlogs** (missing either pauses that semester’s waiver, which reinstates once 7 SGPA and backlog-free status return). Two blanket net-tuition concessions apply on top: an **additional 10% scholarship for all female candidates** across all courses (stacking with Academic Scholarship) and a **5% concession for wards of Defence Personnel** (current and ex-servicemen across Indian Army, Air Force, Navy, and Paramilitary Forces). This guide is general educational information, not financial advice — confirm active 2027 course fees and GECET dates on geu.ac.in.',
        sourceUrls: [
          'https://geu.ac.in/admissions/gecet',
          'https://geu.ac.in/admissions/scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the renewal rules to keep an Academic Scholarship at Graphic Era University?',
        answerEn:
          'Students must maintain a minimum aggregate of 7 SGPA every semester with zero subject backlogs; falling below 7 SGPA or incurring a backlog suspends the scholarship for that semester, and it is reinstated in subsequent qualifying semesters.',
        sourceUrls: ['https://geu.ac.in/admissions/scholarship'],
      },
      {
        questionEn: 'Does Graphic Era’s 10% female scholarship stack with merit scholarships?',
        answerEn:
          'Yes — GEU states that the 10% Net Tuition Fee scholarship for female candidates is an additional waiver across all courses regardless of whether the student already holds an Academic Scholarship.',
        sourceUrls: ['https://geu.ac.in/admissions/scholarship'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'cuet-ug', 'cat'],
    relatedCollegeSlugs: ['graphic-era-university', 'dit-university', 'upes-dehradun'],
    relatedGuideSlugs: ['dit-university-dehradun-admission-guide', 'upes-dehradun-admission-guide', 'graphic-era-university-academic-merit-and-kaushal-jyoti-scholarships-guide'],
    sources: [
      { label: 'Graphic Era (Deemed to be University) — Admissions Overview (85+ Programmes & INR 1,500 Fee)', url: 'https://geu.ac.in/admissions/admissions-overview' },
      { label: 'Graphic Era (Deemed to be University) — GECET Pattern & Tuition Scholarship Slabs', url: 'https://geu.ac.in/admissions/gecet' },
      { label: 'Graphic Era (Deemed to be University) — Academic Scholarships, 7 SGPA, 10% Female & 5% Defence Concessions', url: 'https://geu.ac.in/admissions/scholarship' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Graphic Era University Dehradun admission', 'GECET Graphic Era scholarship slabs', 'Graphic Era 10 percent female scholarship 7 SGPA'],
  },
];
