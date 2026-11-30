import type { Guide } from '@/lib/guides';

export const INDIA_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'how-to-get-admission-in-iit-bombay',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Bombay: JEE, GATE, UCEED & Foreign',
    descriptionEn:
      'Step-by-step guide to IIT Bombay undergraduate (B.Tech., B.S., Dual Degree, B.Des.), postgraduate (M.Tech., M.Sc., MBA, M.Des.) and foreign-national admission routes.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Academic divisions and degree tracks at Powai',
        bodyEn:
          'Indian Institute of Technology Bombay’s Academic Office administers admissions across engineering departments, pure science departments, the Industrial Design Centre (IDC School of Design), the Shailesh J. Mehta School of Management (SJMSOM), and interdisciplinary centres. Every programme has its own national entrance examination — IIT Bombay does not offer direct management-quota or merit-without-exam undergraduate entry.',
        sourceUrls: ['https://www.iitb.ac.in/divisions', 'https://acad.iitb.ac.in/admissions/bachelors'],
      },
      {
        headingEn: 'Undergraduate admission: B.Tech., B.S., Dual Degree and B.Des.',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates enter IIT Bombay’s four-year B.Tech. programmes (including Aerospace, Chemical, Civil, Computer Science & Engineering, Electrical, Energy, Environmental, Industrial Engineering & Operations Research, Mechanical, Metallurgical & Materials, and Engineering Physics), four-year B.S. degrees, and five-year B.Tech. + M.Tech. Dual Degree tracks by qualifying JEE (Main), securing an All-India Rank in JEE (Advanced), and participating in JoSAA seat allocation.\n\nAdmission to the Bachelor of Design (B.Des.) at IDC runs separately through the Undergraduate Common Entrance Examination for Design (UCEED) administered by IIT Bombay itself. IIT Bombay’s updated undergraduate curriculum integrates maker-space hands-on labs, early data science and AI coursework, and optional inter-departmental minors.',
        sourceUrls: ['https://acad.iitb.ac.in/admissions/bachelors'],
      },
      {
        headingEn: 'Postgraduate and doctoral routes: TA, TAP, RA, JAM, CEED and CAT',
        audience: 'domestic',
        bodyEn:
          'Full-time two-year M.Tech. entrants are admitted through GATE (coordinated via COAP and IIT Bombay’s portal) under four categories: Teaching Assistantship (TA), Teaching Assistantship through Project (TAP), Fellowship Award (FA), and Sponsored (SW). IIT Bombay also runs a three-year M.Tech. stream for Research Assistantship (RA), Research Assistantship through Project (RAP), Sponsored, and institute staff categories.\n\nTwo-year M.Sc. admissions use IIT JAM; M.Des. admissions use CEED plus IDC’s departmental tests/interviews; two-year MBA admissions at SJMSOM shortlist domestic applicants on CAT scores followed by interviews; and Ph.D. admissions run twice a year.',
        sourceUrls: ['https://acad.iitb.ac.in/admissions/masters'],
      },
      {
        headingEn: 'Foreign nationals and post-March 2021 OCI/PIO rules',
        audience: 'international',
        bodyEn:
          'IIT Bombay’s Academic Office specifies that candidates who are not citizens of India (by birth or naturalisation) — excluding OCI/PIO cardholders who obtained their card before 4 March 2021 — are treated under the Foreign Nationals category.\n\nForeign-national undergraduate entry is offered once a year directly through JEE (Advanced) without needing JEE (Main). Postgraduate foreign-national admission is offered once a year, Ph.D. admission twice a year, semester exchange through partner nominations, and short-term project work year-round (submit project applications at least two months before the planned start date). Confirm current fee schedules and Indian Student Visa rules before applying.',
        sourceUrls: ['https://acad.iitb.ac.in/admissions/international'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance exam is required for B.Des. at IIT Bombay?',
        answerEn:
          'B.Des. admission is based on UCEED rather than JEE (Advanced), whereas B.Tech., B.S. and Dual Degree engineering/science programmes require JEE (Advanced) via JoSAA.',
        sourceUrls: ['https://acad.iitb.ac.in/admissions/bachelors'],
      },
      {
        questionEn: 'How does IIT Bombay classify OCI/PIO cardholders for foreign-national seats?',
        answerEn:
          'Per IIT Bombay’s International Students page, non-citizens are treated as foreign nationals except OCI/PIO candidates who secured their OCI/PIO card before 04.03.2021. Always check the latest JEE (Advanced) and institute brochure for any statutory updates.',
        sourceUrls: ['https://acad.iitb.ac.in/admissions/international'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['iit-bombay', 'iit-delhi', 'iit-madras'],
    relatedGuideSlugs: ['how-to-get-into-iit', 'iit-vs-nit-which-is-better'],
    sources: [
      { label: 'IIT Bombay Academic Office — Bachelors’ Programmes', url: 'https://acad.iitb.ac.in/admissions/bachelors' },
      { label: 'IIT Bombay Academic Office — Master Programmes (TA, TAP, RA categories)', url: 'https://acad.iitb.ac.in/admissions/masters' },
      { label: 'IIT Bombay Academic Office — International Students', url: 'https://acad.iitb.ac.in/admissions/international' },
      { label: 'IIT Bombay — Academic Divisions', url: 'https://www.iitb.ac.in/divisions' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IIT Bombay admission', 'IIT Bombay JEE Advanced', 'IIT Bombay M.Tech TA RA', 'IIT Bombay foreign nationals'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iit-delhi',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Delhi: UG, PG & Foreign Nationals',
    descriptionEn:
      'Official routes into IIT Delhi across B.Tech., Dual Degree, B.S., B.Des., M.Tech., M.S.(R), M.Sc., MBA, Joint Ph.D. and foreign-national portals.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Departments and interdisciplinary schools at Hauz Khas',
        bodyEn:
          'IIT Delhi organises degree programmes across 16 departments — including Computer Science & Engineering, Electrical, Mechanical, Chemical, Civil, Textile & Fibre Engineering, Applied Mechanics, Biochemical Engineering & Biotechnology, Design, and Management Studies — alongside dedicated Schools in Artificial Intelligence, Public Policy, Biological Sciences, Information Technology, Telecommunication Technology & Management, and Interdisciplinary Research.',
        sourceUrls: ['https://home.iitd.ac.in/departments.php', 'https://home.iitd.ac.in/schools.php'],
      },
      {
        headingEn: 'Undergraduate admission: JEE (Advanced), Preparatory and UCEED',
        audience: 'domestic',
        bodyEn:
          'IIT Delhi admits domestic undergraduate entrants across four degree formats: four-year B.Tech., five-year B.Tech. + M.Tech. Dual Degree, four-year B.S., and four-year Bachelor of Design (B.Des.). Engineering, technology and B.S. seats are allocated through JoSAA based on JEE (Advanced) ranks (including eligible candidates completing the one-year IIT Preparatory Course), while B.Des. seats in the Department of Design are filled through UCEED.',
        sourceUrls: ['https://academics.iitd.ac.in/ug-admissions/'],
      },
      {
        headingEn: 'Postgraduate, MBA and doctoral admissions',
        audience: 'domestic',
        bodyEn:
          'Postgraduate applications run through IIT Delhi’s central PG admissions portal. M.Tech. and M.S. (Research) programmes primarily require valid GATE scores (with CFTI-graduate exemptions and departmental interviews/tests where notified, plus COAP registration for M.Tech. offers); M.Sc. programmes admit via IIT JAM; M.Des. uses CEED; and MBA programmes in the Department of Management Studies shortlist via CAT.\n\nIIT Delhi also offers QIP/CEP sponsored pathways, offline MS(R)/Ph.D. options for eligible working professionals, and Joint Ph.D. programmes with partner universities.',
        sourceUrls: ['https://home.iitd.ac.in/pg-admissions.php'],
      },
      {
        headingEn: 'International Ph.D., PG and JEE (Advanced) foreign-national routes',
        audience: 'international',
        bodyEn:
          'Foreign nationals seeking undergraduate engineering or science degrees at IIT Delhi register directly for JEE (Advanced) under the foreign-national supernumerary rules. For M.Tech., M.S. (Research) and Ph.D. programmes, IIT Delhi operates a dedicated International Ph.D. and PG Programmes admission portal linked from its PG admissions page, alongside ICCR, Study in India and international fellowship schemes. Verify current eligibility, tuition and Student Visa / FRRO registration rules on the official portal.',
        sourceUrls: ['https://home.iitd.ac.in/pg-admissions.php', 'https://jeeadv.ac.in/archive.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate degrees does IIT Delhi offer beyond B.Tech.?',
        answerEn:
          'IIT Delhi’s UG Admissions portal lists B.Tech., five-year B.Tech. + M.Tech. Dual Degree, B.S., and B.Des. (via UCEED) programmes.',
        sourceUrls: ['https://academics.iitd.ac.in/ug-admissions/'],
      },
      {
        questionEn: 'Where do foreign nationals apply for MS(R) or Ph.D. at IIT Delhi?',
        answerEn:
          'Foreign passport holders apply through the International Ph.D. and PG Programmes admission portal linked on home.iitd.ac.in/pg-admissions.php.',
        sourceUrls: ['https://home.iitd.ac.in/pg-admissions.php'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['iit-delhi', 'iit-bombay', 'iit-kanpur'],
    relatedGuideSlugs: ['how-to-get-into-iit', 'how-to-get-admission-in-delhi-university'],
    sources: [
      { label: 'IIT Delhi Academics — UG Admissions', url: 'https://academics.iitd.ac.in/ug-admissions/' },
      { label: 'IIT Delhi — PG and International Admissions Portal', url: 'https://home.iitd.ac.in/pg-admissions.php' },
      { label: 'IIT Delhi — Academic Departments', url: 'https://home.iitd.ac.in/departments.php' },
      { label: 'IIT Delhi — Schools', url: 'https://home.iitd.ac.in/schools.php' },
      { label: 'JEE (Advanced) — Official Archive and Brochures', url: 'https://jeeadv.ac.in/archive.html' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IIT Delhi admission', 'IIT Delhi B.Des UCEED', 'IIT Delhi PG admissions', 'IIT Delhi foreign nationals'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iit-madras',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Madras: B.Tech, BS, GATE & Global',
    descriptionEn:
      'On-campus JEE Advanced and GATE/JAM entry at IIT Madras, the non-campus BS in Data Science qualifier route, and Office of Global Engagement international admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'On-campus vs non-campus degree tracks at IIT Madras',
        bodyEn:
          'IIT Madras offers traditional residential degrees across 18 departments on its Chennai campus — spanning Aerospace, Data Science & Artificial Intelligence, Computer Science, Electrical, Engineering Design, Medical Science & Technology, Naval/Ocean Engineering, Sciences and Humanities — as well as non-campus four-year Bachelor of Science degrees delivered through its Centre for Outreach and Digital Education (CODE) and separate international programmes at IITM Zanzibar.',
        sourceUrls: ['https://www.iitm.ac.in/academics/study-at-iitm/undergraduate-programmes', 'https://study.iitm.ac.in/ds/admissions.html'],
      },
      {
        headingEn: 'Residential undergraduate & non-campus BS qualifier routes',
        audience: 'domestic',
        bodyEn:
          'Admission to residential four-year B.Tech. and five-year Dual Degree programmes on the Chennai campus requires qualifying JEE (Main) and JEE (Advanced) followed by JoSAA counselling.\n\nSeparately, IIT Madras’s non-campus BS in Data Science and Applications admits applicants without requiring JEE: anyone who has passed Class 12 (or equivalent) with Class 10 English and Mathematics can enter via the four-week Qualifier Process and in-person Qualifier Exam, or bypass the qualifier exam with a current-cycle JEE (Advanced) qualification.',
        sourceUrls: ['https://www.iitm.ac.in/academics/study-at-iitm/undergraduate-programmes', 'https://study.iitm.ac.in/ds/admissions.html'],
      },
      {
        headingEn: 'Postgraduate and research admissions: GATE, JAM, CAT and MS/Ph.D.',
        audience: 'domestic',
        bodyEn:
          'Residential M.Tech. and two-year M.A. admissions at IIT Madras use valid GATE scores (with COAP offer rounds for M.Tech.); two-year M.Sc. programmes admit via IIT JAM; MBA admissions at the Department of Management Studies use CAT; and MS (by Research) and Ph.D. programmes conduct departmental shortlisting and interviews across two admission cycles a year.',
        sourceUrls: ['https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf', 'https://www.iitm.ac.in/the-institute/about-iit-madras/overview'],
      },
      {
        headingEn: 'International students: Office of Global Engagement & I2MP',
        audience: 'international',
        bodyEn:
          'Foreign nationals applying for postgraduate or research degrees on the Chennai campus apply through IIT Madras’s Office of Global Engagement (OGE) inbound student portal (`ge.iitm.ac.in`). Alongside standard M.Tech., M.A., M.Sc., MS and Ph.D. tracks, OGE runs the International Interdisciplinary Masters Program (I2MP) — a two-year interdisciplinary M.Tech. designed specifically for international students — plus joint master’s/doctoral degrees and semester exchanges.\n\nForeign-national candidates can also apply to residential B.Tech. via JEE (Advanced) or take the non-campus BS in Data Science from outside India where proctored exam centres operate. Verify current application windows, scholarships and FRRO/visa steps on OGE’s portal.',
        sourceUrls: ['https://ge.iitm.ac.in/programs/student-inbound', 'https://study.iitm.ac.in/ds/admissions.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I join IIT Madras’s BS in Data Science without taking JEE?',
        answerEn:
          'Yes. IIT Madras’s BS in Data Science and Applications is a non-campus degree with its own four-week Qualifier Process and in-person Qualifier Exam; JEE (Advanced) qualifiers get direct entry to the Foundation Level.',
        sourceUrls: ['https://study.iitm.ac.in/ds/admissions.html'],
      },
      {
        questionEn: 'What is IIT Madras’s I2MP programme?',
        answerEn:
          'I2MP (International Interdisciplinary Masters Program) is an interdisciplinary M.Tech. offered to international students through IIT Madras’s Office of Global Engagement.',
        sourceUrls: ['https://ge.iitm.ac.in/programs/student-inbound'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['iit-madras', 'iit-bombay', 'iisc-bangalore'],
    relatedGuideSlugs: ['how-to-get-into-iit', 'how-to-prepare-for-gate'],
    sources: [
      { label: 'IIT Madras — Undergraduate Programmes', url: 'https://www.iitm.ac.in/academics/study-at-iitm/undergraduate-programmes' },
      { label: 'IIT Madras — BS in Data Science & Applications Admissions', url: 'https://study.iitm.ac.in/ds/admissions.html' },
      { label: 'IIT Madras Office of Global Engagement — Inbound Student Programs', url: 'https://ge.iitm.ac.in/programs/student-inbound' },
      { label: 'GATE 2027 Information Brochure (IIT Madras)', url: 'https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf' },
      { label: 'IIT Madras — Institute Overview', url: 'https://www.iitm.ac.in/the-institute/about-iit-madras/overview' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IIT Madras admission', 'IIT Madras BS Data Science', 'IIT Madras I2MP international', 'IIT Madras GATE M.Tech'],
    tags: ['jee', 'gate', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iit-kanpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Kanpur: JEE, PG & International',
    descriptionEn:
      'Guide to IIT Kanpur B.Tech., four-year B.S. and Dual Degree entry via JEE Advanced, DOAA postgraduate/doctoral sessions, and Office of International Relations routes.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'B.Tech., four-year B.S. and Dual Degree admissions',
        audience: 'domestic',
        bodyEn:
          'IIT Kanpur admits undergraduate students once a year in July to its four-year B.Tech., four-year Bachelor of Science (B.S. — offered in sciences, economics and statistics/data science), and five-year B.Tech.–M.Tech. Dual Degree programmes exclusively through JEE (Advanced) and JoSAA seat allocation after passing 10+2 or equivalent.\n\nIIT Kanpur’s credit-based academic system allows admitted undergraduates to apply for branch change under institute rules, add minors, or convert a four-year B.Tech./B.S. into a five-year Dual Degree during their programme.',
        sourceUrls: ['https://www.iitk.ac.in/admissions', 'https://www.iitk.ac.in/department'],
      },
      {
        headingEn: 'DOAA postgraduate and mid-year research admissions',
        audience: 'domestic',
        bodyEn:
          'Postgraduate and doctoral admissions are run by the Dean of Academic Affairs (DOAA) across July and January semesters. Depending on the session and department, programmes include M.Tech., M.Des., MBA, M.Sc. (via JAM), MS (by Research) — including Intelligent Systems, Photonics Science & Engineering, and sponsored/external Cybersecurity — and Ph.D. tracks spanning engineering, sciences, Humanities & Social Sciences, Space/Planetary/Astronomical Sciences, and the Kotak School of Sustainability.\n\nNote DOAA’s housing advisory on its PG admissions portal: on-campus hostel rooms may not immediately be available for newly admitted PG students at offer acceptance, in which case House Rent Allowance (HRA) is provided per institute rules.',
        sourceUrls: ['https://www.iitk.ac.in/doaa/pgadmission/'],
      },
      {
        headingEn: 'Foreign nationals and OCI/PIO candidates via OIR',
        audience: 'international',
        bodyEn:
          'IIT Kanpur’s Office of International Relations (OIR) portal (`iitk.ac.in/oir/how-to-apply`) manages postgraduate and doctoral applications from candidates who are not citizens of India as well as qualifying OCI/PIO applicants under foreign-national rules, alongside international research internships such as the RISE programme. Undergraduate foreign nationals apply via JEE (Advanced). Confirm current semester deadlines, fellowship schemes and visa/FRRO steps on OIR’s website.',
        sourceUrls: ['https://www.iitk.ac.in/oir/how-to-apply', 'https://www.iitk.ac.in/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIT Kanpur hold winter/January admissions for MS by Research and Ph.D.?',
        answerEn:
          'Yes. IIT Kanpur’s DOAA PG Admissions portal opens an autumn application window (October–November) for January-semester MS (by Research) and Ph.D. entry alongside the main July-semester cycle.',
        sourceUrls: ['https://www.iitk.ac.in/doaa/pgadmission/'],
      },
      {
        questionEn: 'How do foreign nationals apply for M.Tech. or Ph.D. at IIT Kanpur?',
        answerEn:
          'Non-Indian citizens apply online through IIT Kanpur’s Office of International Relations (OIR) portal rather than the domestic GATE/COAP channel.',
        sourceUrls: ['https://www.iitk.ac.in/oir/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['iit-kanpur', 'iit-delhi', 'iit-kharagpur'],
    relatedGuideSlugs: ['how-to-get-into-iit', 'career-options-after-gate'],
    sources: [
      { label: 'IIT Kanpur — Undergraduate & General Admissions', url: 'https://www.iitk.ac.in/admissions' },
      { label: 'IIT Kanpur DOAA — PG Admissions (MS by Research & Ph.D.)', url: 'https://www.iitk.ac.in/doaa/pgadmission/' },
      { label: 'IIT Kanpur Office of International Relations — How to Apply', url: 'https://www.iitk.ac.in/oir/how-to-apply' },
      { label: 'IIT Kanpur — Departments and Schools', url: 'https://www.iitk.ac.in/department' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IIT Kanpur admission', 'IIT Kanpur BS programmes', 'IIT Kanpur DOAA PG admission', 'IIT Kanpur OIR international'],
    tags: ['jee', 'gate', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iit-kharagpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Kharagpur: JEE, JAM, GATE & Law',
    descriptionEn:
      'How to enter IIT Kharagpur across B.Tech., B.Arch., Dual Degree, M.Tech., Master of City Planning, M.Sc., MBA/MHRM, Rajiv Gandhi School of IP Law, MMST and Ph.D.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Why IIT Kharagpur’s degree portfolio is broader than a typical tech institute',
        bodyEn:
          'Founded in 1951 as the first IIT, IIT Kharagpur combines core engineering and science departments with specialist professional schools rarely found inside an IIT: Architecture & Regional Planning, the Vinod Gupta School of Management (VGSoM), the Rajiv Gandhi School of Intellectual Property Law (RGSOIPL), and the School of Medical Science & Technology.',
        sourceUrls: ['https://www.iitkgp.ac.in/about-iitkgp'],
      },
      {
        headingEn: 'Undergraduate routes: B.Tech., B.S., Dual Degree and B.Arch.',
        audience: 'domestic',
        bodyEn:
          'Undergraduate admission to four-year B.Tech., four-year B.S., five-year Dual Degree and five-year Bachelor of Architecture (B.Arch.) programmes runs through JEE (Main) followed by JEE (Advanced) and JoSAA seat allocation. Candidates targeting B.Arch. at IIT Kharagpur must also qualify the Architecture Aptitude Test (AAT) conducted immediately after JEE (Advanced) results.',
        sourceUrls: ['https://jeeadv.ac.in/archive.html', 'https://www.iitkgp.ac.in/about-iitkgp'],
      },
      {
        headingEn: 'Postgraduate & professional routes: GATE, JAM, Law, Management and MMST',
        audience: 'domestic',
        bodyEn:
          'IIT Kharagpur’s postgraduate channels vary by school: M.Tech. and the two-year Master of City Planning (MCP) admit via GATE and COAP; two-year M.Sc. / Joint M.Sc.-Ph.D. programmes admit through IIT JAM (for which IIT Kharagpur serves as an organizing institute, including JAM 2027); MBA and Master of Human Resource Management (MHRM) shortlist via CAT; RGSOIPL’s three-year LL.B. (Hons. in Intellectual Property Law, for STEM/allied graduates) and LL.M. run dedicated institute entrance tests/interviews; and MBBS graduates enter Masters in Medical Science & Technology (MMST) through IIT Kharagpur’s dedicated entrance test.',
        sourceUrls: ['https://jam.iitkgp.ac.in/docs/Info_Brochure_v2.pdf', 'https://www.iitkgp.ac.in/about-iitkgp'],
      },
      {
        headingEn: 'International applicants: JEE (Advanced), ICCR and Study in India',
        audience: 'international',
        bodyEn:
          'Foreign nationals can apply for undergraduate engineering, science and architecture seats through the JEE (Advanced) foreign-national channel, and for postgraduate or doctoral degrees through IIT Kharagpur’s international relations channels, ICCR scholarships, ASEAN doctoral fellowships or Study in India (SII). Verify current intake notifications and visa requirements on IIT Kharagpur’s official website.',
        sourceUrls: ['https://jeeadv.ac.in/archive.html', 'https://www.iitkgp.ac.in/about-iitkgp'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does B.Arch. at IIT Kharagpur use JEE Main Paper 2 or JEE Advanced + AAT?',
        answerEn:
          'Admission to B.Arch. at IITs requires qualifying JEE (Main) Paper 1, qualifying JEE (Advanced), and passing the Architecture Aptitude Test (AAT), rather than JEE (Main) Paper 2A.',
        sourceUrls: ['https://jeeadv.ac.in/archive.html'],
      },
      {
        questionEn: 'Can engineering graduates study law at IIT Kharagpur?',
        answerEn:
          'Yes. IIT Kharagpur’s Rajiv Gandhi School of Intellectual Property Law offers a three-year LL.B. (Hons.) in Intellectual Property Law specifically structured for engineering, science and allied degree holders.',
        sourceUrls: ['https://www.iitkgp.ac.in/about-iitkgp'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['iit-kharagpur', 'iit-kanpur', 'iit-madras'],
    relatedGuideSlugs: ['how-to-get-into-iit', 'iit-jam-exam-guide'],
    sources: [
      { label: 'IIT Kharagpur — About IIT Kharagpur', url: 'https://www.iitkgp.ac.in/about-iitkgp' },
      { label: 'JAM 2027 Information Brochure (IIT Kharagpur)', url: 'https://jam.iitkgp.ac.in/docs/Info_Brochure_v2.pdf' },
      { label: 'JEE (Advanced) — Official Archive and Brochures', url: 'https://jeeadv.ac.in/archive.html' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IIT Kharagpur admission', 'IIT Kharagpur B.Arch AAT', 'Rajiv Gandhi School of IP Law', 'IIT Kharagpur JAM M.Sc'],
    tags: ['jee', 'gate', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iisc-bangalore',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IISc Bangalore: BS, B.Tech, PG & OIR',
    descriptionEn:
      'Complete admission routes for the Indian Institute of Science: four-year B.S. (Research), B.Tech. in Mathematics & Computing, M.Tech./M.Des./M.Mgt./M.Sc., Ph.D. and OIR international entry.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Two distinct undergraduate degrees: B.S. (Research) and B.Tech.',
        audience: 'domestic',
        bodyEn:
          'Indian Institute of Science (IISc) Bangalore runs two separate undergraduate entry tracks. For the four-year Bachelor of Science (Research) — which shares three common foundation semesters across Biology, Chemistry, Earth & Environmental Science, Materials, Mathematics and Physics before students choose a major — IISc’s 2026 domestic/OCI(I) approved intake is 100 gender-neutral seats plus 20% (20) supernumerary seats for female candidates, selected via a separate IISc online application using JEE (Advanced) or the IISER Aptitude Test (IAT) with Physics, Chemistry and Mathematics in 10+2.\n\nSeparately, IISc’s four-year B.Tech. in Mathematics and Computing admits through JoSAA counselling on JEE (Advanced) ranks rather than through the B.S. (Research) portal.',
        sourceUrls: [
          'https://bs-ug.iisc.ac.in/admissions/selection-process',
          'https://btech-ug.iisc.ac.in/admissions/selection-process',
        ],
      },
      {
        headingEn: 'Postgraduate course programmes: M.Tech., M.Des., M.Mgt. and M.Sc.',
        audience: 'domestic',
        bodyEn:
          'On IISc’s Online Admissions Portal (`iisc.ac.in/admissions/`), postgraduate coursework covers M.Tech. (via GATE + COAP, plus a dedicated CFTI graduate mode and Joint M.Tech. in Semiconductor Technology), M.Des. (via GATE or CEED + design aptitude test/interview), Master of Management (M.Mgt., restricted to B.E./B.Tech. graduates applying with valid GATE, CAT or GMAT scores), and two-year M.Sc. programmes in Life Sciences and Chemical Sciences (via JAM/GATE per programme notice).',
        sourceUrls: ['https://www.iisc.ac.in/admissions/'],
      },
      {
        headingEn: 'Integrated Ph.D., M.Tech. (Research) and Ph.D. admissions',
        audience: 'domestic',
        bodyEn:
          'Research-track applicants apply for Integrated Ph.D. (after a bachelor’s degree in Biological, Chemical, Mathematical or Physical Sciences via JAM/JEST), or M.Tech. (Research) and Ph.D. across August and mid-year (January) cycles using qualifying national scores (GATE, CSIR-UGC NET JRF, UGC-NET JRF, DBT/ICMR/INSPIRE, or CFTI eligibility) followed by rigorous departmental interviews.',
        sourceUrls: ['https://www.iisc.ac.in/admissions/'],
      },
      {
        headingEn: 'Foreign nationals and OCI(F) candidates via IISc OIR',
        audience: 'international',
        bodyEn:
          'IISc’s Office of International Relations (OIR) provides dedicated international channels at every degree level. For the four-year B.S. (Research), 5 supernumerary seats are earmarked for Foreign Nationals / OCI(F), who can apply using SAT or ACT scores (followed by an interview for shortlisted applicants), IAT, or JEE (Advanced).\n\nFor August-session M.Tech., M.Des., M.Mgt. and M.Sc. course programmes, and August/January Ph.D. research intakes, foreign nationals and OCI(F) candidates apply through OIR (`oir.iisc.ac.in`); IISc notes that admitted international course-programme students are eligible for fee and scholarship structures comparable to General category students. Always verify the active session notice on OIR’s website.',
        sourceUrls: [
          'https://bs-ug.iisc.ac.in/admissions/selection-process',
          'https://oir.iisc.ac.in/index.php/m-tech-course-program-admission/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I apply through JoSAA for IISc’s four-year B.S. (Research) degree?',
        answerEn:
          'No. B.S. (Research) requires a separate online application directly on IISc’s portal (using JEE Advanced or IAT for domestic candidates), whereas IISc’s B.Tech. in Mathematics and Computing is allotted through JoSAA.',
        sourceUrls: [
          'https://bs-ug.iisc.ac.in/admissions/selection-process',
          'https://btech-ug.iisc.ac.in/admissions/selection-process',
        ],
      },
      {
        questionEn: 'Can foreign nationals use SAT or ACT scores to apply to IISc B.S. (Research)?',
        answerEn:
          'Yes. For the 2026 B.S. (Research) intake, IISc accepted SAT or ACT (with interview shortlisting), IAT or JEE (Advanced) for Foreign National / OCI(F) applicants.',
        sourceUrls: ['https://bs-ug.iisc.ac.in/admissions/selection-process'],
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'gate', 'iit-jam', 'csir-net', 'sat', 'act'],
    relatedCollegeSlugs: ['iisc-bangalore', 'iit-madras', 'iit-bombay'],
    relatedGuideSlugs: ['how-to-get-into-iit', 'iit-jam-exam-guide'],
    sources: [
      { label: 'IISc Bangalore — Admissions Portal Overview', url: 'https://www.iisc.ac.in/admissions/' },
      { label: 'IISc B.S. (Research) — Intake & Selection Process', url: 'https://bs-ug.iisc.ac.in/admissions/selection-process' },
      { label: 'IISc B.Tech. — Selection Process through JoSAA', url: 'https://btech-ug.iisc.ac.in/admissions/selection-process' },
      { label: 'IISc Office of International Relations — Course Programme Admission', url: 'https://oir.iisc.ac.in/index.php/m-tech-course-program-admission/' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IISc Bangalore admission', 'IISc BS Research IAT JEE Advanced', 'IISc B.Tech Mathematics and Computing', 'IISc international admission SAT'],
    tags: ['science-and-research-entrances', 'jee', 'gate', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-ahmedabad',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIM Ahmedabad: CAT, PGPX & GMAT Quota',
    descriptionEn:
      'How IIM Ahmedabad shortlists and admits candidates for its flagship two-year MBA (PGP), MBA-FABM, one-year MBA-PGPX, Ph.D., and overseas GMAT supernumerary quota.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Degree programmes at IIM Ahmedabad',
        bodyEn:
          'Indian Institute of Management Ahmedabad (IIMA) teaches through its signature case-method pedagogy across its two-year flagship MBA (Post Graduate Programme in Management), the two-year MBA in Food and Agribusiness Management (MBA-FABM), the one-year full-time residential MBA for Experienced Professionals (MBA-PGPX), the ePost Graduate Diploma in Advanced Business Analytics (ePGD-ABA), and the full-time Ph.D. in Management.',
        sourceUrls: ['https://www.iima.ac.in/academics/mba/admissions', 'https://www.iima.ac.in/the-institute/about-iima'],
      },
      {
        headingEn: 'Domestic two-year MBA & MBA-FABM: CAT, composite score, AWT and PI',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates for the two-year MBA and MBA-FABM must appear for the Common Admission Test (CAT) and clear both sectional and overall percentile minimums published in IIMA’s annual admission policy.\n\nStage 1 shortlisting combines CAT performance with an Application Rating score (reflecting Class X, Class XII, bachelor’s marks by academic discipline category, and work experience) to ensure academic diversity across engineering and non-engineering backgrounds. Shortlisted candidates attend Stage 2 in person: the Analytical Writing Test (AWT) and Personal Interview (PI), which carry heavy weight in the final composite selection list.',
        sourceUrls: ['https://www.iima.ac.in/academics/mba/admissions'],
      },
      {
        headingEn: 'Experienced executives (MBA-PGPX) and Ph.D. admissions',
        audience: 'domestic',
        bodyEn:
          'Professionals with substantial full-time post-qualification work experience apply directly to IIMA’s one-year residential MBA-PGPX in multiple rounds using a valid GMAT or GRE score, essays and panel interviews rather than CAT. Doctoral applicants apply directly to specific academic areas (such as Economics, Finance & Accounting, Strategy, Marketing or Operations & Decision Sciences) using CAT, GATE, GRE, GMAT or JRF scores as permitted by each area.',
        sourceUrls: ['https://www.iima.ac.in/academics/mba/admissions', 'https://www.iima.ac.in/faculty-research/areas'],
      },
      {
        headingEn: 'Overseas Indians and foreign nationals (GMAT supernumerary route)',
        audience: 'international',
        bodyEn:
          'Foreign nationals and qualifying overseas Indian applicants residing outside India during the CAT window can apply to IIMA’s two-year MBA under the overseas / supernumerary quota using a valid GMAT score, followed by the Analytical Writing Test (AWT) and Personal Interview (PI). Check IIMA’s MBA Admissions portal each autumn for qualifying residency dates, minimum GMAT thresholds and differential tuition schedules.',
        sourceUrls: ['https://www.iima.ac.in/academics/mba/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIM Ahmedabad conduct a Group Discussion or an Analytical Writing Test?',
        answerEn:
          'Shortlisted two-year MBA candidates at IIM Ahmedabad complete an Analytical Writing Test (AWT) and a Personal Interview (PI).',
        sourceUrls: ['https://www.iima.ac.in/academics/mba/admissions'],
      },
      {
        questionEn: 'Can foreign nationals apply to IIM Ahmedabad’s two-year MBA with GMAT?',
        answerEn:
          'Yes. Foreign nationals and eligible overseas Indian candidates apply under IIMA’s overseas/supernumerary admission rules using GMAT scores followed by AWT and PI.',
        sourceUrls: ['https://www.iima.ac.in/academics/mba/admissions'],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat', 'gre'],
    relatedCollegeSlugs: ['iim-ahmedabad', 'iim-bangalore', 'iim-calcutta'],
    relatedGuideSlugs: ['cat-percentile-vs-marks-explained', 'mba-in-finance-specialisation'],
    sources: [
      { label: 'IIM Ahmedabad — MBA Admissions (Domestic, Overseas & Supernumerary)', url: 'https://www.iima.ac.in/academics/mba/admissions' },
      { label: 'IIM Ahmedabad — About IIMA', url: 'https://www.iima.ac.in/the-institute/about-iima' },
      { label: 'IIM Ahmedabad — Academic Areas', url: 'https://www.iima.ac.in/faculty-research/areas' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IIM Ahmedabad admission', 'IIMA CAT shortlist AWT PI', 'IIM Ahmedabad MBA PGPX', 'IIMA GMAT international quota'],
    tags: ['mba', 'mba-specialisations-and-schools', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-bangalore',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIM Bangalore: PGP, EPGP & Global MBA',
    descriptionEn:
      'Admission guide to IIM Bangalore’s two-year MBA (PGP) & MBA (Business Analytics), one-year EPGP, public policy & executive degrees, new UG degrees and international GMAT/GRE entry.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Full programme portfolio at IIM Bangalore',
        bodyEn:
          'IIM Bangalore grants degrees across two-year full-time MBA (PGP), two-year full-time MBA in Business Analytics (PGPBA), one-year full-time residential MBA for Experienced Professionals (EPGP), two-year weekend MBA for Working Professionals (PGPEM), Master of Management Studies in Public Policy (PGPPM), five-year full-time Ph.D., and undergraduate offerings including the digital BBA in Digital Business and Entrepreneurship (BBA DBE) and four-year B.Sc. Honours in Economics and Data Sciences.',
        sourceUrls: ['https://www.iimb.ac.in/programmes/pgp/admissions-domestic'],
      },
      {
        headingEn: 'Domestic PGP and PGPBA: CAT, WAT, PI and two reference letters',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants for the two-year PGP and PGPBA apply through CAT (selecting IIMB on the CAT form; PGPBA requires an additional application step after CAT shortlisting). IIM Bangalore’s composite shortlisting formula weighs CAT sectional scores alongside Class 10, Class 12, bachelor’s marks, professional qualifications (CA/ICWA/CS) and full-time work experience.\n\nA distinctive requirement at IIM Bangalore is that shortlisted Stage 2 candidates must submit two confidential reference letters (from employers or teachers) alongside completing the in-person Writing Ability Test (WAT) and Personal Interview (PI).',
        sourceUrls: ['https://www.iimb.ac.in/programmes/pgp/admissions-domestic'],
      },
      {
        headingEn: 'One-year EPGP for experienced professionals (5+ years’ experience)',
        audience: 'common',
        bodyEn:
          'Candidates with a bachelor’s degree (minimum 50% marks or equivalent CGPA; 45% for SC, ST and PwD) and at least five years of full-time post-graduation work experience apply across multiple rounds directly to IIMB’s one-year EPGP using a valid test-centre GMAT or GRE score (online at-home GMAT/GRE scores are not accepted for EPGP), statement of purpose, two references, WAT and panel interview.',
        sourceUrls: ['https://www.iimb.ac.in/epgp-admissions'],
      },
      {
        headingEn: 'International category for the two-year PGP',
        audience: 'international',
        bodyEn:
          'Foreign passport holders and qualifying overseas Indian applicants apply directly to IIM Bangalore’s International PGP category using a valid GMAT or GRE score (plus TOEFL/IELTS where undergraduate instruction was not in English). Shortlisted international candidates complete a Writing Ability Test and a remote video interview. Verify application round deadlines and international tuition on IIMB’s portal.',
        sourceUrls: ['https://www.iimb.ac.in/programmes/pgp/admissions-international'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIM Bangalore require recommendation letters for two-year MBA (PGP) applicants?',
        answerEn:
          'Yes. Candidates shortlisted after CAT for the WAT and Personal Interview stage at IIM Bangalore must provide two confidential reference letters.',
        sourceUrls: ['https://www.iimb.ac.in/programmes/pgp/admissions-domestic'],
      },
      {
        questionEn: 'Are online at-home GMAT or GRE scores accepted for IIM Bangalore EPGP?',
        answerEn:
          'No. IIM Bangalore’s EPGP admissions page states that online (at-home) GMAT or GRE scores are not valid for EPGP admission; candidates must submit scores from test-centre sittings.',
        sourceUrls: ['https://www.iimb.ac.in/epgp-admissions'],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat', 'gre'],
    relatedCollegeSlugs: ['iim-bangalore', 'iim-ahmedabad', 'iim-calcutta'],
    relatedGuideSlugs: ['cat-percentile-vs-marks-explained', 'mba-in-business-analytics'],
    sources: [
      { label: 'IIM Bangalore — PGP Domestic Admissions', url: 'https://www.iimb.ac.in/programmes/pgp/admissions-domestic' },
      { label: 'IIM Bangalore — PGP International Admissions', url: 'https://www.iimb.ac.in/programmes/pgp/admissions-international' },
      { label: 'IIM Bangalore — One-Year EPGP Admissions', url: 'https://www.iimb.ac.in/epgp-admissions' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['IIM Bangalore admission', 'IIMB PGP WAT PI references', 'IIMB EPGP GMAT GRE', 'IIM Bangalore international MBA'],
    tags: ['mba', 'mba-specialisations-and-schools', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-delhi',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in AIIMS New Delhi: NEET-UG & INI-CET',
    descriptionEn:
      'Official entry pathways to AIIMS New Delhi for MBBS (via NEET-UG and MCC), B.Sc. Nursing & paramedical degrees, MD/MS/DM/MCh (via INI-CET), Ph.D. and foreign nationals.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'MBBS admission: NEET-UG and MCC All-India Counselling',
        audience: 'domestic',
        bodyEn:
          'All India Institute of Medical Sciences (AIIMS), New Delhi no longer conducts a separate MBBS entrance test. Indian nationals and eligible OCI candidates enter AIIMS New Delhi’s MBBS programme purely on merit through the National Eligibility cum Entrance Test (NEET-UG) conducted by the National Testing Agency (NTA), followed by centralised All-India seat allotment run by the Medical Counselling Committee (MCC). Because AIIMS New Delhi is an Institution of National Importance with highly subsidized statutory fees, MBBS seats typically close within the top All-India NEET-UG ranks.',
        sourceUrls: ['https://www.aiims.edu/index.php/en/about-us/teaching', 'https://www.aiims.edu/index.php/en/about-us'],
      },
      {
        headingEn: 'B.Sc. (Hons.) Nursing and paramedical undergraduate courses',
        audience: 'domestic',
        bodyEn:
          'Unlike MBBS, admission to B.Sc. (Hons.) Nursing, B.Sc. Nursing (Post-Basic) and bachelor’s paramedical courses (such as Optometry and Medical Technology in Radiography) is conducted directly by the AIIMS Examination Section (`aiimsexams.ac.in`) through AIIMS’s own computer-based entrance examinations and online seat allocation.',
        sourceUrls: ['https://www.aiims.edu/index.php/en/about-us/teaching'],
      },
      {
        headingEn: 'Postgraduate & super-specialty medical seats: INI-CET and INI-SS',
        audience: 'domestic',
        bodyEn:
          'AIIMS New Delhi admits doctors to postgraduate clinical and basic-science degrees (MD, MS, M.Ch. 6-year, DM 6-year and MDS) twice a year (January and July sessions) through the Institute of National Importance Combined Entrance Test (INI-CET), rather than NEET-PG. Three-year post-MD/MS super-specialty DM and MCh seats use INI-SS, while M.Sc., M.Biotech and Ph.D. admissions run via dedicated AIIMS Examination Section tests and departmental assessments.',
        sourceUrls: ['https://www.aiims.edu/index.php/en/about-us/teaching', 'https://www.aiims.edu/index.php/en/departments-and-centers/departments'],
      },
      {
        headingEn: 'Foreign-national MBBS and sponsored postgraduate seats',
        audience: 'international',
        bodyEn:
          'AIIMS New Delhi allocates specific foreign-national seats in MBBS and B.Sc. Nursing nominated/routed in accordance with Government of India (Ministry of External Affairs / Ministry of Health) guidelines and NEET-UG rules as notified in the annual prospectus. Foreign nationals applying for MD/MS/DM/MCh or Ph.D. courses apply under the Foreign National / Sponsored category through AIIMS’s All-India Entrance Examination portal with No-Objection Certificates from their home ministry and the Ministry of Health & Family Welfare, plus temporary registration clearance from the National Medical Commission (NMC). Verify exact rules in the current session prospectus.',
        sourceUrls: ['https://www.aiims.edu/index.php/en/about-us/teaching'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does AIIMS New Delhi accept NEET-PG for MD/MS admission?',
        answerEn:
          'No. AIIMS New Delhi (along with other AIIMS campuses, JIPMER, PGIMER and NIMHANS) admits to MD, MS, MDS and 6-year DM/MCh courses twice a year through INI-CET rather than NEET-PG.',
        sourceUrls: ['https://www.aiims.edu/index.php/en/about-us/teaching'],
      },
      {
        questionEn: 'How are MBBS seats at AIIMS New Delhi allotted after NEET-UG?',
        answerEn:
          'Qualified NEET-UG candidates register for All-India Quota / Central Institutes counselling on the Medical Counselling Committee (MCC) portal and lock AIIMS New Delhi among their choices.',
        sourceUrls: ['https://www.aiims.edu/index.php/en/about-us/teaching'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-delhi', 'aiims-jodhpur', 'jipmer-puducherry'],
    relatedGuideSlugs: ['ini-cet-exam-guide', 'neet-counselling-process-mcc'],
    sources: [
      { label: 'AIIMS New Delhi — Teaching (Undergraduate, Postgraduate & Foreign Nationals)', url: 'https://www.aiims.edu/index.php/en/about-us/teaching' },
      { label: 'AIIMS New Delhi — About AIIMS', url: 'https://www.aiims.edu/index.php/en/about-us' },
      { label: 'AIIMS New Delhi — Departments and Specialty Centers', url: 'https://www.aiims.edu/index.php/en/departments-and-centers/departments' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['AIIMS Delhi admission', 'AIIMS Delhi MBBS NEET cutoff', 'INI-CET AIIMS Delhi PG', 'AIIMS B.Sc Nursing exam'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nlsiu-bengaluru',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in NLSIU Bengaluru: CLAT & NLSAT Guide',
    descriptionEn:
      'Which NLSIU Bengaluru degrees use CLAT (5-year B.A., LL.B. Hons. and LL.M.) vs NLSIU’s own NLSAT (3-year LL.B. Hons., B.A. Hons., Public Policy and Ph.D.), plus international seats.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Two separate entrance systems at NLSIU: CLAT vs NLSAT',
        bodyEn:
          'National Law School of India University (NLSIU), Bengaluru pioneered the five-year integrated law degree in India (admitting its first cohort in 1988) and today runs two completely separate national entrance pathways. Confirm which exam governs your target degree before registering: CLAT covers only the five-year integrated B.A., LL.B. (Hons.) and one-year LL.M., whereas NLSIU’s own National Law School Admission Test (NLSAT) governs the three-year LL.B. (Hons.), the undergraduate B.A. (Hons.), the two-year Master’s Programme in Public Policy (MPP), and Ph.D. programmes.',
        sourceUrls: ['https://www.nls.ac.in/admissions/', 'https://www.nls.ac.in/programme/ba-llb-hons/'],
      },
      {
        headingEn: '5-Year B.A., LL.B. (Hons.) and 1-Year LL.M. through CLAT',
        audience: 'domestic',
        bodyEn:
          'Candidates who have passed (or are appearing in) 10+2 or equivalent with at least 45% aggregate marks (40% for SC and ST candidates) apply for NLSIU’s five-year B.A., LL.B. (Hons.) solely through the Common Law Admission Test (CLAT) conducted in December by the Consortium of National Law Universities, with classes beginning around 1 July. Law graduates seeking the one-year LL.M. take CLAT (PG).\n\nDomestic applicants who have studied for not less than seven years in recognised educational institutions in Karnataka (or who qualify under a published exemption) should also review NLSIU’s compartmentalised horizontal Karnataka Students reservation rules and supporting study-certificate formats on `nls.ac.in/admissions/`.',
        sourceUrls: ['https://www.nls.ac.in/programme/ba-llb-hons/', 'https://www.nls.ac.in/admissions/'],
      },
      {
        headingEn: '3-Year LL.B. (Hons.), B.A. (Hons.), MPP and Ph.D. through NLSAT',
        audience: 'domestic',
        bodyEn:
          'Graduates in any discipline with at least 45% marks (40% for SC/ST/OBC-NCL/PwD per NLSIU rules) can pursue a qualifying law degree through NLSIU’s three-year LL.B. (Hons.) by sitting NLSAT, which combines multiple-choice comprehension/reasoning (Part A) with subjective legal/analytical writing (Part B). Class 12 leavers interested in humanities and social sciences (History, Sociology & Anthropology, Politics & Philosophy, or Economics, with an optional fourth year) sit `NLSAT-BA`, while MPP and Ph.D. applicants sit their respective NLSAT tracks.',
        sourceUrls: ['https://www.nls.ac.in/admissions/'],
      },
      {
        headingEn: 'International Students category at NLSIU',
        audience: 'international',
        bodyEn:
          'NLSIU publishes dedicated International Admission seats and notifications across its 5-year B.A., LL.B. (Hons.), 3-year LL.B. (Hons.), B.A. (Hons.), LL.M. and MPP programmes for candidates holding foreign citizenship. Check the "International Admission" tab on the respective NLSIU programme page for qualification equivalency, test requirements (CLAT or NLSAT-International as notified for the intake year) and international fee schedules.',
        sourceUrls: ['https://www.nls.ac.in/programme/ba-llb-hons/', 'https://www.nls.ac.in/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NLSIU’s three-year LL.B. (Hons.) accept CLAT scores?',
        answerEn:
          'No. CLAT is used only for the five-year integrated B.A., LL.B. (Hons.) and one-year LL.M. at NLSIU; the three-year LL.B. (Hons.) requires NLSIU’s own NLSAT.',
        sourceUrls: ['https://www.nls.ac.in/admissions/'],
      },
      {
        questionEn: 'Is there an upper age limit to apply for NLSIU’s 5-year B.A., LL.B. (Hons.)?',
        answerEn:
          'No upper age limit applies under CLAT rules; candidates must meet the 10+2 minimum percentage (45% General/OBC/PwD; 40% SC/ST) and obtain a qualifying CLAT rank.',
        sourceUrls: ['https://www.nls.ac.in/programme/ba-llb-hons/'],
      },
    ],
    relatedExamSlugs: ['clat'],
    relatedCollegeSlugs: ['nlsiu-bengaluru', 'nalsar-hyderabad', 'nlu-delhi'],
    relatedGuideSlugs: ['clat-eligibility-and-exam-pattern', '5-year-vs-3-year-llb-which-to-choose'],
    sources: [
      { label: 'NLSIU Bengaluru — Admissions (CLAT & NLSAT 2027–28)', url: 'https://www.nls.ac.in/admissions/' },
      { label: 'NLSIU Bengaluru — 5-Year B.A., LL.B. (Hons.) Admission & International Tab', url: 'https://www.nls.ac.in/programme/ba-llb-hons/' },
      { label: 'NLSIU Bengaluru — About NLSIU', url: 'https://www.nls.ac.in/about/about-nlsiu/' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['NLSIU Bengaluru admission', 'CLAT NLSIU cutoff rules', 'NLSAT 3 year LLB NLSIU', 'NLSIU Karnataka domicile'],
    tags: ['law', 'law-entrance-preparation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-bits-pilani',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in BITS Pilani: BITSAT, PG & ISA Route',
    descriptionEn:
      'Merit-only admission to BITS Pilani’s Pilani, Goa and Hyderabad campuses via BITSAT, Direct Admission for Board Toppers, Higher Degree GATE/BITS HD, and SAT-based International Admission.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Three Indian campuses under one unified admission system',
        bodyEn:
          'Birla Institute of Technology and Science (BITS), Pilani — a Deemed to be University and Institution of Eminence — runs unified admissions across its Pilani, K. K. Birla Goa and Hyderabad campuses (its Dubai campus operates a separate non-BITSAT admission process). BITS Pilani enforces a strict merit-only admission policy with no caste-based or management quotas.',
        sourceUrls: ['https://www.bits-pilani.ac.in/bitsat', 'https://www.bits-pilani.ac.in/about/bits-foundation/'],
      },
      {
        headingEn: 'Integrated First Degrees (B.E., B.Pharm. and M.Sc.) via BITSAT',
        audience: 'domestic',
        bodyEn:
          'Domestic students apply to four-year B.E. (including Computer Science, Mathematics & Computing, Electronics, Mechanical, Chemical and Civil), B.Pharm., and Integrated M.Sc. degrees (which allow dual-degree B.E. allotment after first-year CGPA) by taking the computer-based BITSAT test across up to two sessions.\n\nAlongside a competitive BITSAT score, BITS Pilani enforces strict 10+2 board marks eligibility in Physics, Chemistry and Mathematics/Biology (verify the exact aggregate and per-subject minimums in the current BITSAT brochure). Central and state board first-rank holders also qualify under BITS Pilani’s Direct Admission to Board Toppers scheme.',
        sourceUrls: ['https://www.bits-pilani.ac.in/bitsat', 'https://www.bits-pilani.ac.in/academics/integrated-first-degree/'],
      },
      {
        headingEn: 'Higher Degree (M.E., M.Pharm., MPH, MBA) and Ph.D. admissions',
        audience: 'domestic',
        bodyEn:
          'Admission to M.E. and M.Pharm. Higher Degree programmes uses valid GATE / GPAT scores alongside BITS Pilani’s own online Higher Degree (BITS HD) test in two separate merit lists. MBA (including Business Analytics) uses CAT/XAT/GMAT plus BITS’s business analytics aptitude/interview stages, while full-time and part-time Ph.D. cohorts are admitted twice a year.',
        sourceUrls: ['https://www.bits-pilani.ac.in/academics/higher-degree/'],
      },
      {
        headingEn: 'International Students’ Admission (ISA) via SAT',
        audience: 'international',
        bodyEn:
          'Candidates who hold a passport of a country other than India (including OCI/foreign passport holders meeting the ISA brochure rules) can apply to Integrated First Degrees at Pilani, Goa and Hyderabad without sitting BITSAT under BITS Pilani’s International Students’ Admission (ISA) scheme, which evaluates valid Digital SAT scores alongside 10+2 Physics, Chemistry and Mathematics marks. Confirm minimum SAT thresholds, sliding-scale tuition waivers and deadlines in the current ISA modality document.',
        sourceUrls: ['https://admissions.bits-pilani.ac.in/FD/downloads/Admission_Modality_FD.pdf'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does JEE Main rank get you into BITS Pilani’s Indian campuses?',
        answerEn:
          'No. Integrated First Degree admissions at Pilani, Goa and Hyderabad are based on BITSAT scores (plus 10+2 board eligibility), the Board Toppers scheme, or the SAT-based International Students’ Admission scheme for non-Indian passport holders.',
        sourceUrls: ['https://www.bits-pilani.ac.in/bitsat', 'https://admissions.bits-pilani.ac.in/FD/downloads/Admission_Modality_FD.pdf'],
      },
      {
        questionEn: 'How does BITS Pilani’s M.Sc. dual-degree scheme work?',
        answerEn:
          'Students admitted to an Integrated M.Sc. (such as Economics, Physics, Mathematics, Chemistry or Biological Sciences) can apply for a second B.E. degree at the end of their first year based on first-year CGPA at BITS, completing both degrees in five years.',
        sourceUrls: ['https://www.bits-pilani.ac.in/academics/integrated-first-degree/'],
      },
    ],
    relatedExamSlugs: ['bitsat', 'gate', 'sat', 'cat'],
    relatedCollegeSlugs: ['bits-pilani', 'bits-pilani-dubai', 'iiit-hyderabad'],
    relatedGuideSlugs: ['bitsat-exam-guide', 'how-to-get-admission-in-bits-pilani-dubai'],
    sources: [
      { label: 'BITS Pilani — BITSAT Overview', url: 'https://www.bits-pilani.ac.in/bitsat' },
      { label: 'BITS Pilani — Integrated First Degree Programmes', url: 'https://www.bits-pilani.ac.in/academics/integrated-first-degree/' },
      { label: 'BITS Pilani — Higher Degree Programmes', url: 'https://www.bits-pilani.ac.in/academics/higher-degree/' },
      { label: 'BITS Pilani — Integrated First-Degree Admission Modalities (2026–27)', url: 'https://admissions.bits-pilani.ac.in/FD/downloads/Admission_Modality_FD.pdf' },
      { label: 'BITS Pilani — BITS Foundation', url: 'https://www.bits-pilani.ac.in/about/bits-foundation/' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['BITS Pilani admission', 'BITSAT Pilani Goa Hyderabad', 'BITS Pilani ISA SAT admission', 'BITS HD M.E. admission'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-nit-trichy',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in NIT Trichy: JoSAA, CCMT, DASA & SII',
    descriptionEn:
      'Complete admission routes into National Institute of Technology Tiruchirappalli across B.Tech., B.Arch., B.Sc. B.Ed., M.Tech./M.Arch. (CCMT), M.Sc., MCA, MBA and DASA/ICCR/SII.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Undergraduate B.Tech., B.Arch. and Integrated B.Sc. B.Ed.',
        audience: 'domestic',
        bodyEn:
          'National Institute of Technology Tiruchirappalli (NIT Trichy / NITT) offers nine four-year B.Tech. programmes (Chemical, Civil, Computer Science & Engineering, Electrical & Electronics, Electronics & Communication, Instrumentation & Control, Mechanical, Metallurgical & Materials, and Production Engineering) and a five-year B.Arch. programme.\n\nDomestic seat allocation runs through JoSAA (followed by CSAB special rounds for any vacant seats) based on JEE (Main) Paper 1 ranks for B.Tech. and JEE (Main) Paper 2A ranks for B.Arch., split 50% for Tamil Nadu Home State quota (candidates who completed Class XII in Tamil Nadu) and 50% for Other State quota. Separately, NIT Trichy’s four-year Integrated Teacher Education Programme (`B.Sc. B.Ed.`) admits through NTA’s National Common Entrance Test (NCET).',
        sourceUrls: ['https://www.nitt.edu/home/about/ataglance/', 'https://www.nitt.edu/home/admissions/btech/'],
      },
      {
        headingEn: 'Postgraduate admissions: CCMT, CCMN, NIMCET, CAT and Ph.D.',
        audience: 'domestic',
        bodyEn:
          'NIT Trichy’s postgraduate admissions follow national centralised NIT counselling portals: 26+ M.Tech. specialisations along with M.Arch. and M.Plan. admit on GATE scores via CCMT (`ccmt.admissions.nic.in`); four M.Sc. programmes (Chemistry, Computer Science, Mathematics and Physics) admit on IIT JAM scores via CCMN; the three-year MCA admits via NIMCET; MBA at the Department of Management Studies uses CAT + group discussion/personal interview; and MS (by Research) and Ph.D. run twice yearly across 17 departments.',
        sourceUrls: ['https://www.nitt.edu/home/about/ataglance/'],
      },
      {
        headingEn: 'International, PIO/OCI and NRI undergraduate routes: DASA, ICCR and SII',
        audience: 'international',
        bodyEn:
          'Foreign nationals, Persons of Indian Origin (PIOs), Overseas Citizens of India (OCIs) and eligible Non-Resident Indians (NRIs, including the CIWG Children of Indian Workers in Gulf Countries sub-quota with domestic-equivalent tuition) apply for undergraduate B.Tech. and B.Arch. seats at NIT Trichy through Direct Admission of Students Abroad (DASA), the Indian Council for Cultural Relations (ICCR) scholarship portal, or the Ministry of Education’s Study in India (SII) channel.\n\nVerify current DASA JEE (Main) rank requirements, CIWG documentation checklists and physical reporting dates on `dasanit.org` and `nitt.edu/home/admissions/btech/`.',
        sourceUrls: ['https://www.nitt.edu/home/admissions/btech/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the 50% Home State quota work at NIT Trichy?',
        answerEn:
          'Under JoSAA NIT seat-allocation rules, 50% of domestic undergraduate seats at NIT Trichy belong to the Tamil Nadu Home State quota (determined by the state where you passed Class XII) and 50% to the Other State quota.',
        sourceUrls: ['https://www.nitt.edu/home/admissions/btech/'],
      },
      {
        questionEn: 'Which channels admit NRI and foreign students to NIT Trichy B.Tech.?',
        answerEn:
          'NIT Trichy’s B.Tech./B.Arch. admissions page lists DASA (including CIWG for eligible Gulf NRI applicants), ICCR and Study in India (SII).',
        sourceUrls: ['https://www.nitt.edu/home/admissions/btech/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['nit-trichy', 'nit-surathkal', 'nit-rourkela', 'iit-madras'],
    relatedGuideSlugs: ['iit-vs-nit-which-is-better', 'josaa-counselling-process-explained', 'dasa-scheme-for-foreign-and-nri-students'],
    sources: [
      { label: 'NIT Tiruchirappalli — NITT at a Glance (Programmes & Admissions)', url: 'https://www.nitt.edu/home/about/ataglance/' },
      { label: 'NIT Tiruchirappalli — B.Tech. / B.Arch. Admissions (JoSAA, CSAB, DASA, SII)', url: 'https://www.nitt.edu/home/admissions/btech/' },
      { label: 'NIT Tiruchirappalli — Academic Departments', url: 'https://www.nitt.edu/home/academics/departments/' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['NIT Trichy admission', 'NIT Trichy JEE Main Home State', 'NIT Trichy DASA CIWG', 'NIT Trichy M.Tech CCMT'],
    tags: ['jee', 'counselling-and-seat-allotment', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
];
