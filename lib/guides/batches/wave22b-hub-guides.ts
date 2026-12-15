import type { Guide } from '@/lib/guides';

/**
 * Wave 22B — 15 Net-New Dedicated Admission Guides Paired 1:1 with Wave 22B Institutions
 * (+ canonical merge-first pairing of `southeast-university` with pre-existing
 * `southeast-university-nanjing-admission-for-international-students` per §11.1a).
 *
 * Every fact, date, fee, campus, academic division, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-14.
 */
export const WAVE22B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Canada — Saskatchewan Polytechnic – Regina Campus ──────────────────
  {
    slug: 'saskatchewan-polytechnic-regina-campus-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Saskatchewan Polytechnic Regina Campus Admission Guide',
    descriptionEn:
      'Saskatchewan Polytechnic Regina Campus: collaborative University of Regina BScN, FQFA vs Competitive dates (Oct 1–Feb 15 / Dec 31), and advising.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & Welcome Centre', value: 'Regina Campus, Saskatchewan Polytechnic (Regina Welcome Centre: 306-775-7395; province-wide toll-free 1-866-467-4278)' },
      { label: 'Regina university link', value: 'Saskatchewan Collaborative Bachelor of Science in Nursing delivered in partnership with the University of Regina' },
      { label: 'Competitive close dates', value: 'Opens Oct 1; Domestic closes Feb 15 (docs Mar 1, 4:30 p.m. CST); International closes Dec 31 (docs Jan 31)' },
      { label: 'Faculties & credential scale', value: '4 faculties and 150+ certificate, diploma, degree, and apprenticeship programs taught in English' },
    ],
    sections: [
      {
        headingEn: 'Regina campus role, four academic faculties, and University of Regina nursing link',
        bodyEn:
          '**Saskatchewan Polytechnic** delivers applied certificate, diploma, degree, and apprenticeship education across campuses in **Regina**, Moose Jaw, Prince Albert, and Saskatoon plus distance learning. Admission is always to a **specific program managed by a specific campus**, so applicants targeting Regina select the Regina offering directly during application.\n\n- **Four faculties & eleven schools:** Institutional delivery spans four faculties (**Faculty of Business and Management**, **Faculty of Digital Innovation, Arts and Sciences**, **Faculty of Nursing, Health Sciences and Community Services**, and **Faculty of Technology and Skilled Trades**) alongside specialised schools including the **Merlis Belsher School of Business and Entrepreneurship**, **School of Computing and Digital Innovation**, **School of Creative Media, Arts and Sciences**, **Leslie and Irene Dubé School of Nursing**, **School of Health Sciences**, **School of Education and Community Services**, **Nutrien School of Mining, Manufacturing and Engineering Technologies**, **School of Construction**, **School of Transportation**, **School of Hospitality, Tourism and Applied Aesthetics**, and **School of Agriculture, Natural Resources and Sustainability**.\n- **University of Regina partnership:** The **Saskatchewan Collaborative Bachelor of Science in Nursing** is jointly delivered with the **University of Regina** and is designated as a competitive-admission degree.\n- **Campus advising & tours:** Prospective students can book an in-person or virtual tour, join a Zoom **Become a Student Advising Session**, or contact the **Regina Welcome Centre** at **306-775-7395** (international enquiries: international@saskpolytech.ca).',
        sourceUrls: [
          'https://saskpolytech.ca/about/',
          'https://saskpolytech.ca/programs-and-courses/resources/visit-a-campus.aspx',
          'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx',
        ],
      },
      {
        headingEn: 'FQFA vs Competitive deadlines, ranking pools, and transcript dates',
        bodyEn:
          'Saskatchewan Polytechnic operates two admission methods: **First Qualified/First Admitted (FQFA)** for most programs and **Competitive** ranking for designated high-demand health and nursing programs (the collaborative BScN plus Combined Laboratory and X-Ray Technology, Dental Hygiene, Medical Laboratory Technology, Medical Radiologic Technology, Practical Nursing, Primary Care Paramedic, Psychiatric Nursing, and Respiratory Therapy).\n\n- **Competitive calendar:** Applications open **October 1**. Domestic applications close **February 15** with supporting documents due **March 1 (4:30 p.m. CST)**; international applications close **December 31** with supporting documents due **January 31 (4:30 p.m. CST)**. First-round competitive offer letters typically begin in **early April**, and final Grade 12 transcripts are due by **August 1**.\n- **Two separate ranking pools:** Admissions automatically assigns competitive applicants to **Category A** (high school applicants with fewer than 15 post-secondary credit units, ranked on four 20/30-level courses without predicted grades) or **Category B** (post-secondary applicants with 15–30 recent credits and at least a **60% average** in good standing). **CAEC** or **GED 12** satisfies grade-level standing where an overall average is not required, but cannot be converted into 20/30-level competitive subjects.\n- **Language & study-permit check:** English is the language of instruction and examination; study-permit applicants follow the International Student Application Guide.\n\nThis guide provides general educational information, not Canadian immigration advice — verify active Regina seat openings, English test scores, and IRCC study-permit requirements directly on saskpolytech.ca and canada.ca.',
        sourceUrls: [
          'https://saskpolytech.ca/admissions/admission-requirements/application-guide.aspx',
          'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx',
          'https://saskpolytech.ca/admissions/apply-and-register/apply-now.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the competitive admission deadlines at Saskatchewan Polytechnic Regina?',
        answerEn:
          'Competitive applications open October 1. Domestic applicants must apply by February 15 with documents submitted by March 1 (4:30 p.m. CST), while international applicants must apply by December 31 with documents submitted by January 31 (4:30 p.m. CST).',
        sourceUrls: [
          'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx',
        ],
      },
      {
        questionEn: 'Does Saskatchewan Polytechnic use predicted high school grades for competitive programs?',
        answerEn:
          'No. Saskatchewan Polytechnic states that it will not use projected or predicted marks where final marks are unavailable; it uses completed Grade 12 final marks (or Grade 11 final marks only where Grade 12 is not yet completed in the same subject).',
        sourceUrls: [
          'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'saskatchewan-polytechnic-regina',
      'university-of-regina',
      'first-nations-university-of-canada',
    ],
    relatedGuideSlugs: [
      'university-of-regina-admission-guide',
      'first-nations-university-of-canada-admission-guide',
      'applying-to-canadian-universities-as-a-domestic-student',
    ],
    sources: [
      { label: 'Saskatchewan Polytechnic — About Us & Faculties', url: 'https://saskpolytech.ca/about/' },
      { label: 'Saskatchewan Polytechnic — Visit a Campus & Regina Welcome Centre', url: 'https://saskpolytech.ca/programs-and-courses/resources/visit-a-campus.aspx' },
      { label: 'Saskatchewan Polytechnic — Application Guide', url: 'https://saskpolytech.ca/admissions/admission-requirements/application-guide.aspx' },
      { label: 'Saskatchewan Polytechnic — Admission Processes (FQFA & Competitive)', url: 'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx' },
      { label: 'Saskatchewan Polytechnic — Apply to Programs', url: 'https://saskpolytech.ca/admissions/apply-and-register/apply-now.aspx' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Saskatchewan Polytechnic Regina campus admission',
      'SaskPolytech Regina competitive deadlines February 15',
      'Saskatchewan Collaborative BScN University of Regina',
    ],
  },

  // ── 2. Australia & NZ — UOW College Australia (Wollongong) ────────────────
  {
    slug: 'uow-college-australia-wollongong-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'UOW College Australia Wollongong Admission Guide',
    descriptionEn:
      'UOW College Australia (Wollongong): ATAR, HSC/IB, VET & work-life pathways, UAC/direct entry, SSVF Genuine Student screening, and campus life.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & city', value: 'UOW College Australia — Wollongong, New South Wales, Australia' },
      { label: 'Domestic entry routes', value: 'Direct to UOW College or via UAC (selected courses); ATAR, individual HSC subjects, IB, VET, prior HE, or work/life experience' },
      { label: 'Alternative assessment', value: 'Basic online literacy and numeracy entrance test, UOW College preparation program, or hardship consideration' },
      { label: 'International screening', value: 'Via UOW College representative agent (or eligible direct route) with SSVF / Genuine Student (GS) & English checks' },
    ],
    sections: [
      {
        headingEn: 'Four domestic admission profiles, ATAR alternatives, and hardship review',
        bodyEn:
          '**UOW College Australia** operates in **Wollongong**, a coastal Illawarra city known for 17 beaches, an escarpment setting, and a diverse student community. Rather than relying exclusively on a single school rank, UOW College evaluates domestic applicants across four distinct background profiles.\n\n- **Recent secondary education (within two years):** Australian citizens, permanent residents, and New Zealand citizens completing the **NSW HSC** or **International Baccalaureate (IB)** may apply directly to UOW College or through the **Universities Admissions Centre (UAC)** for selected courses, using an **ATAR** or equivalent alongside any course-specific minimum age, English, or **Nursing Inherent Requirements**.\n- **Alternative & non-ATAR routes:** Applicants without an ATAR (or below a course threshold) may qualify through **individual HSC subject results**, a **UOW College preparation program**, prior complete or incomplete **VET** (including Certificate IV completed during high school) or higher education, a **basic online literacy and numeracy entrance test**, or **work and life experience** supported by a resume (for domestic applicants who left secondary school more than two years earlier).\n- **Hardship consideration:** Applicants whose schooling was affected by financial difficulty, interrupted study, home responsibilities, English-language barriers, illness, or disability can attach supporting documentation during application (or contact uowca-future@uow.edu.au).',
        sourceUrls: [
          'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
          'https://www.uowcollege.edu.au/student-life/life-in-wollongong/',
        ],
      },
      {
        headingEn: 'International applications, country equivalencies, and SSVF / Genuine Student screening',
        bodyEn:
          'International applicants follow a distinct assessment framework because work-and-life-experience admission routes available to domestic students may not apply to overseas student-visa candidates.\n\n- **Agent and direct submission:** Overseas students may apply through an authorised **UOW College representative agent** or, in selected cases, directly to UOW College Australia after checking **country qualification equivalencies**, **English language requirements**, and **credit transfer arrangements**.\n- **Australian visa compliance:** UOW College explicitly links international admissions to Australia’s **Simplified Student Visa Framework (SSVF)** and **Genuine Student (GS) Screening** requirements.\n\nThis guide provides general educational information, not financial or Australian migration advice — verify active course intakes, tuition fees, English thresholds, and Australian student visa rules directly on uowcollege.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can domestic students apply to UOW College Australia without an ATAR?',
        answerEn:
          'Yes. UOW College states that domestic applicants without an ATAR (or with an insufficient ATAR) may be assessed through individual HSC subject results, an online literacy and numeracy entrance test, a UOW College preparation program, prior VET or higher education study, or work and life experience.',
        sourceUrls: [
          'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        ],
      },
      {
        questionEn: 'Do international applicants use the same work-and-life-experience route as domestic students?',
        answerEn:
          'No. UOW College notes that while domestic students may be assessed on work and life experience, that option may not be available to international applicants, who are assessed against country qualification equivalencies, English language requirements, and SSVF / Genuine Student screening.',
        sourceUrls: [
          'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        ],
      },
    ],
    relatedExamSlugs: ['atar', 'nsw-hsc', 'international-baccalaureate'],
    relatedCollegeSlugs: [
      'uow-college-australia',
      'university-of-wollongong',
      'tafe-nsw-wollongong',
    ],
    relatedGuideSlugs: [
      'university-of-wollongong-admission-guide',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      { label: 'UOW College Australia — Admissions Information & Entry Pathways', url: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/' },
      { label: 'UOW College Australia — Life in Wollongong', url: 'https://www.uowcollege.edu.au/student-life/life-in-wollongong/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UOW College Australia Wollongong admission',
      'UOW College ATAR HSC IB pathway',
      'UOW College SSVF Genuine Student international',
    ],
  },

  // ── 3. Australia & NZ — TAFE NSW – Wollongong ─────────────────────────────
  {
    slug: 'tafe-nsw-wollongong-campus-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'TAFE NSW Wollongong Campus Admission Guide',
    descriptionEn:
      'TAFE NSW Wollongong (North Wollongong): Heavy Industry Manufacturing Centre of Excellence, trades & health workshops, RTO 90003 & CRICOS 00591E.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus address & rail', value: 'Foleys Lane, North Wollongong NSW 2500 — 900m from North Wollongong Station, 10-minute drive from city centre' },
      { label: 'Registration codes', value: 'RTO 90003 · Higher Education Provider PRV12049 · CRICOS Provider 00591E' },
      { label: 'Illawarra industry hub', value: 'TAFE NSW Heavy Industry Manufacturing Centre of Excellence (manufacturing, logistics, defence, renewables)' },
      { label: 'Specialised workshops', value: 'Engineering, carpentry, refrigeration, stonemasonry, simulated hospital, early childhood centre & training restaurant' },
    ],
    sections: [
      {
        headingEn: 'North Wollongong facilities, Heavy Industry Manufacturing Centre, and applied workshops',
        bodyEn:
          'Located at **Foleys Lane, North Wollongong NSW 2500** — roughly **900 metres from North Wollongong Station** and a 10-minute drive from central Wollongong — **TAFE NSW – Wollongong** serves as the Illawarra region’s flagship public technical training campus under **RTO 90003**, **Higher Education Provider PRV12049**, and **CRICOS Provider 00591E**.\n\n- **Heavy Industry Manufacturing Centre of Excellence:** Supports regional Illawarra skills training across advanced manufacturing, logistics and supply chain, defence, and renewable-energy industries.\n- **Trades & construction facilities:** Dedicated campus workshops cover **engineering**, **carpentry**, **air conditioning and refrigeration**, **shopfitting**, **painting and decorating**, **stonemasonry**, **signs and graphics**, and a **simulated rigging worksite**.\n- **Health, early childhood & hospitality training:** The campus also operates a **simulated hospital setting**, a **simulated early childhood practice centre**, and hospitality training facilities including a **commercial kitchen**, **bakery**, **training bar**, **training café**, and **training restaurant**, alongside a campus library, laptop borrowing, counselling, and accessibility support.',
        sourceUrls: [
          'https://www.tafensw.edu.au/locations/wollongong',
        ],
      },
      {
        headingEn: 'Domestic enrolment vs TAFE NSW International Wollongong pathways',
        bodyEn:
          'Course eligibility and application routes depend on whether a student enrols as a domestic learner in New South Wales or as an international student on an Australian student visa.\n\n- **Domestic applicants:** Domestic learners browse Wollongong-delivered courses on tafensw.edu.au, attend campus information sessions (for example, Engineering sessions in Building E), and contact customer service Monday to Friday (**131 601**; campus desk 8:30 a.m.–5:00 p.m.).\n- **International applicants:** **TAFE NSW International (CRICOS 00591E)** lists **Wollongong** among its approved international locations across **Certificates and Diplomas**, **Degree courses**, **University pathways**, and **English courses** (with midsemester intakes available on selected courses). Overseas candidates verify course-level academic and English entry requirements, **Overseas Student Health Cover (OSHC)**, non-tuition costs, and under-18 accommodation rules (if applicable), applying directly or via an authorised agent.\n\nThis guide provides general educational information, not financial or Australian migration advice — verify active Wollongong CRICOS course availability, tuition fees, and visa rules directly on tafensw.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.tafensw.edu.au/locations/wollongong',
          'https://www.tafensw.edu.au/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is TAFE NSW Wollongong located and how close is public transport?',
        answerEn:
          'TAFE NSW Wollongong is located at Foleys Lane, North Wollongong NSW 2500, approximately 900 metres from North Wollongong Station and a 10-minute drive from Wollongong city centre, with free on-site parking and bike racks.',
        sourceUrls: [
          'https://www.tafensw.edu.au/locations/wollongong',
        ],
      },
      {
        questionEn: 'Is TAFE NSW Wollongong registered for international students?',
        answerEn:
          'Yes. TAFE NSW operates under CRICOS Provider Number 00591E (alongside RTO 90003 and HEP PRV12049), and TAFE NSW International lists Wollongong as an international study location across eligible vocational, degree, university-pathway, and English courses.',
        sourceUrls: [
          'https://www.tafensw.edu.au/locations/wollongong',
          'https://www.tafensw.edu.au/international',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'tafe-nsw-wollongong',
      'university-of-wollongong',
      'uow-college-australia',
    ],
    relatedGuideSlugs: [
      'university-of-wollongong-admission-guide',
      'uow-college-australia-wollongong-admission-guide',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      { label: 'TAFE NSW — Wollongong Campus Facilities & Registration Codes', url: 'https://www.tafensw.edu.au/locations/wollongong' },
      { label: 'TAFE NSW International — Wollongong Study Pathways & Application Overview', url: 'https://www.tafensw.edu.au/international' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'TAFE NSW Wollongong campus admission',
      'TAFE NSW Heavy Industry Manufacturing Centre of Excellence',
      'TAFE NSW Wollongong CRICOS 00591E international',
    ],
  },

  // ── 4. Europe — Plovdiv University “Paisii Hilendarski” ───────────────────
  {
    slug: 'plovdiv-university-paisii-hilendarski-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Plovdiv University Paisii Hilendarski Admission Guide',
    descriptionEn:
      'Plovdiv University “Paisii Hilendarski” (Bulgaria): 9 faculties, 260+ disciplines, Plovdiv campuses, and international foreign-student language training.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Established & status', value: 'Founded 1961 (Higher Institute of Pedagogy); university status 1972 — largest university in southern Bulgaria' },
      { label: 'Scale & faculties', value: '9 faculties, 260+ disciplines, 8,000+ full-time and ~5,000 part-time students, 550 full-time academic staff' },
      { label: 'Plovdiv teaching sites', value: 'Rectorate (24 Tsar Assen Str.), New Campus (236 Bulgaria Blvd.), Centre of Technologies (21 Kostaki Peev Str.), Old Town' },
      { label: 'Foreign student support', value: 'Dedicated Department of Language and Specialized Training of Foreign Students' },
    ],
    sections: [
      {
        headingEn: 'Institutional profile, nine faculties, and Plovdiv campus footprint',
        bodyEn:
          'Founded in **1961** as a Higher Institute of Pedagogy for Natural Sciences and Mathematics and awarded university status in **1972**, **Plovdiv University “Paisii Hilendarski”** is the largest university in southern Bulgaria and the second-largest university in the Republic of Bulgaria.\n\n- **Academic breadth:** More than **8,000 full-time** and approximately **5,000 part-time** students study across **nine faculties** and over **260 disciplines** spanning natural sciences, mathematics, humanities, social sciences, economics, law (including a dedicated training court room at the Faculty of Economical and Social Studies), pedagogy, and technologies, supported by **550 full-time academic staff**.\n- **City campuses & affiliates:** Main teaching takes place at the historic **Rectorate (24 Tsar Assen Street)** in central Plovdiv, the **New Campus (236 Bulgaria Boulevard)**, the **Faculty of Biology (2 Todor Samodumov Street)**, the **Centre of Technologies (21 Kostaki Peev Street)**, the **Molecular Biology Education Centre (3 Architect Kamen Petkov Street)**, and a building in Plovdiv’s Old Town, alongside two affiliated colleges in **Smolyan** and **Kardzhali**.',
        sourceUrls: [
          'https://uni-plovdiv.bg/en/pages/index/2/',
          'https://uni-plovdiv.bg/en/pages/index/10/',
          'https://uni-plovdiv.bg/en/pages/index/237/',
        ],
      },
      {
        headingEn: 'Bulgarian Law of Higher Education admission & foreign-student language preparation',
        bodyEn:
          'Plovdiv University admits students to **Bachelor**, **Master**, and **PhD** programmes in compliance with Bulgaria’s **Law of Higher Education**, participating individually or jointly in scientific research programmes funded by the European Union, the United States, and Switzerland.\n\n- **International & preparatory pathway:** Prospective overseas students coordinate through the university’s **Admission / International Students** structure and can undertake language and subject preparation via the **Department of Language and Specialized Training of Foreign Students** before entering Bulgarian-taught degree programmes.\n- **Verify current cycle rules:** Entrance exam schedules, tuition rates by EU/EEA versus non-EU status, and foreign-diploma recognition steps change by annual academic calendar.\n\nThis guide provides general educational information, not legal or Bulgarian immigration advice — verify active degree intake calendars, language prerequisites, and Bulgarian Type D visa rules directly on uni-plovdiv.bg and official Ministry portals.',
        sourceUrls: [
          'https://uni-plovdiv.bg/en/pages/index/2/',
          'https://uni-plovdiv.bg/en/pages/index/8/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How large is Plovdiv University “Paisii Hilendarski” and how many faculties does it have?',
        answerEn:
          'Plovdiv University “Paisii Hilendarski” is the largest university in southern Bulgaria and second-largest nationwide, enrolling over 8,000 full-time and approximately 5,000 part-time students across nine faculties and more than 260 disciplines.',
        sourceUrls: [
          'https://uni-plovdiv.bg/en/pages/index/2/',
        ],
      },
      {
        questionEn: 'Does Plovdiv University provide language preparation for international students?',
        answerEn:
          'Yes. Its academic structure includes a dedicated Department of Language and Specialized Training of Foreign Students alongside its nine degree faculties.',
        sourceUrls: [
          'https://uni-plovdiv.bg/en/pages/index/2/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'plovdiv-university-paisii-hilendarski',
      'agricultural-university-plovdiv',
      'medical-university-of-plovdiv',
    ],
    relatedGuideSlugs: [
      'medical-university-of-plovdiv-admission-guide',
      'how-to-find-english-taught-programmes-in-europe',
    ],
    sources: [
      { label: 'Plovdiv University “Paisii Hilendarski” — University Overview', url: 'https://uni-plovdiv.bg/en/pages/index/2/' },
      { label: 'Plovdiv University “Paisii Hilendarski” — The University at a Glance', url: 'https://uni-plovdiv.bg/en/pages/index/8/' },
      { label: 'Plovdiv University “Paisii Hilendarski” — Campus Locations', url: 'https://uni-plovdiv.bg/en/pages/index/10/' },
      { label: 'Plovdiv University “Paisii Hilendarski” — Education & Administrative Complex', url: 'https://uni-plovdiv.bg/en/pages/index/237/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Plovdiv University Paisii Hilendarski admission',
      'study in Plovdiv Bulgaria university',
      'Plovdiv University 9 faculties international students',
    ],
  },

  // ── 5. Europe — Agricultural University – Plovdiv ─────────────────────────
  {
    slug: 'agricultural-university-plovdiv-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Agricultural University Plovdiv Admission Guide',
    descriptionEn:
      'Agricultural University – Plovdiv (Bulgaria): 20 Bachelor’s, 28 Master’s & 26 PhD programmes, 62% grade floor, apostille checklist, B2 prep & Type D visa.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & programmes', value: '12 Mendeleev Blvd., Plovdiv 4000 — 20 Bachelor’s, 28 Master’s, and 26 PhD programmes' },
      { label: 'Minimum international average', value: 'At least 62% of maximum grading scale in rank-forming secondary subjects (Bulgarian “Good 4” equivalent)' },
      { label: 'Language requirement', value: 'CEFR B2 Bulgarian certificate from a Bulgarian university, or 9-month preparatory course (max 10 students/group)' },
      { label: 'Non-EU visa process', value: 'Approved files sent to Bulgaria’s Ministry of Education and Science for admission certificate & Type D visa' },
    ],
    sections: [
      {
        headingEn: 'Specialist agricultural portfolio, EU/EEA tracks, and 62% academic floor',
        bodyEn:
          'Located at **12 Mendeleev Boulevard, Plovdiv 4000**, **Agricultural University – Plovdiv** is Bulgaria’s specialist public university for agriculture, food safety, biofuels, tourism, and regional development, delivering **20 Bachelor’s degree majors**, **28 Master’s programmes**, and **26 doctoral degree programmes**.\n\n- **Admission categories:** EU/EEA citizens, permanent residents of Bulgaria, refugees, and eligible candidates under **Ministerial Decree No. 103/1993** compete under Bulgarian domestic terms. Other foreign nationals apply for paid tuition under **Article 95(7) and (9)** of the Higher Education Act, through interstate exchange agreements, or under Council of Ministers acts.\n- **62% secondary grade threshold:** International Bachelor’s applicants must hold a completed secondary diploma with an average in the specialty’s rank-forming subjects of **not lower than 62%** of the maximum score in their home grading system (equivalent to Bulgarian **“Good 4”**); Master’s applicants must hold a completed higher-education diploma.',
        sourceUrls: [
          'https://www.au-plovdiv.bg/en/admission-agricultural-university',
          'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        ],
      },
      {
        headingEn: 'Apostilled document checklist, 9-month B2 preparatory course, and Type D visa',
        bodyEn:
          'AU Plovdiv publishes a detailed legalization and language pathway for overseas degree applicants:\n\n- **Required apostilled documents:** Application form specifying desired faculty/specialty and Bulgarian level; **secondary or higher-education diploma and grade supplement (APOSTILLE required)**; **official eligibility document** confirming the right to enter higher education (**APOSTILLE required**); academic transcript for partial-term transfer (**APOSTILLE required**); **medical certificate issued within one month prior to application (APOSTILLE required)**; apostilled photocopy of passport/ID (and citizenship document for dual nationals with Bulgarian citizenship); and two passport photographs. Academic diplomas, eligibility certificates, transcripts, and medical certificates must carry **legalized Bulgarian translations**.\n- **CEFR B2 language & preparatory year:** Direct degree entry requires a **CEFR B2 Bulgarian certificate** issued by a Bulgarian higher-education institution. Applicants without Bulgarian proficiency enrol in the **Department of Languages and Sports** preparatory course — lasting **at least 9 months** in small groups of **no more than 10 students** — covering language and specialized subjects (supporting Bulgarian or English medium of instruction) and concluding with written and oral examinations.\n- **Ministry visa certification:** For non-EU citizens, AU Plovdiv forwards approved files to the **Ministry of Education and Science**, which issues the national admission certificate and notifies the Ministry of Foreign Affairs and Migration Department for **long-stay Type D visa** processing.\n\nThis guide provides general educational information, not legal or Bulgarian immigration advice — verify active tuition fees, application windows, and consular Type D visa checklists directly on au-plovdiv.bg and official Bulgarian consular sites.',
        sourceUrls: [
          'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What minimum secondary grade average does Agricultural University – Plovdiv require for international applicants?',
        answerEn:
          'AU Plovdiv requires an international applicant’s minimum average score across rank-forming subjects for the chosen specialty to be at least 62% of the maximum grading scale in the country of diploma issue (equivalent to Bulgarian “Good 4”).',
        sourceUrls: [
          'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        ],
      },
      {
        questionEn: 'How long is AU Plovdiv’s preparatory language course for foreign students?',
        answerEn:
          'The preparatory language and specialized training course runs for no less than 9 months in groups of at most 10 students, finishing with written and oral examinations and a CEFR B2 Bulgarian language certificate.',
        sourceUrls: [
          'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'agricultural-university-plovdiv',
      'plovdiv-university-paisii-hilendarski',
      'medical-university-of-plovdiv',
    ],
    relatedGuideSlugs: [
      'plovdiv-university-paisii-hilendarski-admission-guide',
      'medical-university-of-plovdiv-admission-guide',
    ],
    sources: [
      { label: 'Agricultural University – Plovdiv — Admission Overview', url: 'https://www.au-plovdiv.bg/en/admission-agricultural-university' },
      { label: 'Agricultural University – Plovdiv — International Students Admission & Visa D Rules', url: 'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8' },
      { label: 'Agricultural University – Plovdiv — Official English Portal', url: 'https://www.au-plovdiv.bg/en/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Agricultural University Plovdiv admission',
      'AU Plovdiv international students apostille 62 percent',
      'Agricultural University Plovdiv B2 preparatory course Bulgaria',
    ],
  },

  // ── 6. Europe — UC Leuven-Limburg (UCLL) ──────────────────────────────────
  {
    slug: 'uc-leuven-limburg-ucll-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'UC Leuven-Limburg (UCLL) Admission & Tuition Guide',
    descriptionEn:
      'UCLL (Leuven & Limburg, Belgium): English Applied Computer Science & International Business Bachelor’s, 2027–28 fees (EUR 1,229.70 EEA / EUR 8,940 non-EEA).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses', value: '8 campuses between Leuven (Connect, Hertogstraat, Sociale School in Heverlee & Gasthuisberg) and Limburg (Diepenbeek, Diest, Genk, Hasselt)' },
      { label: 'English 3-year Bachelor’s', value: 'Applied Computer Science; International Business Management (Track in Belgium & Track Across Europe)' },
      { label: '2027–28 EEA Bachelor fee', value: 'EUR 1,229.70/year (60 credits: EUR 317.70 fixed + EUR 15.20/credit); Flemish scholarship EUR 145.00' },
      { label: '2027–28 Non-EEA fee', value: 'EUR 8,940.00/year (EUR 2,100.00 fixed + EUR 114.00/credit); full advance payment required before visa Admission Letter' },
    ],
    sections: [
      {
        headingEn: 'Eight Leuven & Limburg campuses and English-taught degree portfolio',
        bodyEn:
          '**UC Leuven-Limburg (UCLL)** operates **eight campuses** across Leuven and Limburg — including **Campus Connect**, **Campus Hertogstraat**, and **Campus Sociale School** in Heverlee (Leuven), **Campus Gasthuisberg** in Leuven, plus campuses in **Diepenbeek**, **Diest**, **Genk**, and **Hasselt**.\n\n- **3-year English profession-oriented Bachelor’s degrees:** UCLL teaches **Applied Computer Science** and **International Business Management** (offering both a Belgium track and a multi-country **Track Across Europe**). Applicants holding secondary diplomas outside Flanders and the Netherlands must submit a formal degree application on ucll.be.\n- **1-year / 1-semester English continuing education:** Graduates who already hold a Bachelor’s degree can apply to **Advanced Business Management**, **Global Citizenship and Development**, **International Management**, **Design Thinking & Innovation**, **ERP (SAP) Functional Consultant (online)**, **International Educating Class**, or **Content and Language Integrated Learning (CLIL)**.',
        sourceUrls: [
          'https://www.ucll.be/en/programmes/degree-programmes',
          'https://www.ucll.be/en/studying-ucll',
          'https://www.ucll.be/en/application-admissions',
          'https://www.ucll.be/en/tuitionfees',
        ],
      },
      {
        headingEn: '2027–2028 EEA vs Non-EEA tuition fees and advance payment before visa',
        bodyEn:
          'UCLL calculates annual tuition on a **60-credit academic year** split into a fixed base fee plus a per-credit variable component (excluding course materials, textbooks, and a separate **EUR 10** mandatory liability insurance invoiced after September registration).\n\n- **2027–2028 English Bachelor’s rates:** **EEA students** pay **EUR 1,229.70** (EUR 317.70 fixed + EUR 15.20/credit); **nearly-scholarship Flemish students** pay **EUR 647.70**; **Flemish study-scholarship students** pay **EUR 145.00**; and **non-EEA students** pay **EUR 8,940.00** (EUR 2,100.00 fixed + EUR 114.00/credit). Non-EEA citizens holding eligible Belgian residence titles under Higher Education Code Article II.215 (valid on 31 December of the academic year) or awaiting an international-protection decision qualify for EEA rates.\n- **2027–2028 Continuing Education rates:** **Advanced Bachelor in Advanced Business Management** costs **EUR 2,459.30** (EEA) or **EUR 8,940.00** (non-EEA); **Global Citizenship and Development** costs **EUR 1,229.70**; **International Educating Class** is **EUR 4,260.00**; **ERP (SAP) Online** is **EUR 2,800.00**; and **CLIL** is **EUR 1,020.00**.\n- **Mandatory advance tuition payment:** Non-EEA nationals requiring a Belgian student visa for **International Business Management (Marketing)**, **Applied Computer Science**, or **Advanced Business Management** must pay the **full tuition fee** before UCLL issues the Admission Letter. UCLL also warns applicants to verify bank account details directly on official UCLL channels to guard against invoice fraud.\n\nThis guide provides general educational information, not financial or Belgian immigration advice — confirm indexed tuition rates, application deadlines, and Belgian student visa requirements directly on ucll.be and dofi.ibz.be.',
        sourceUrls: [
          'https://www.ucll.be/en/tuitionfees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much are UCLL’s 2027–2028 tuition fees for English-taught Bachelor’s programmes?',
        answerEn:
          'Based on 60 credits per year for 2027–2028, EEA students pay EUR 1,229.70 (EUR 317.70 fixed + EUR 15.20/credit), Flemish scholarship students pay EUR 145.00, and non-EEA students pay EUR 8,940.00 (EUR 2,100.00 fixed + EUR 114.00/credit), subject to annual indexation.',
        sourceUrls: [
          'https://www.ucll.be/en/tuitionfees',
        ],
      },
      {
        questionEn: 'Do non-EEA students have to pay tuition before receiving a UCLL Admission Letter?',
        answerEn:
          'Yes. Non-EEA nationals requiring a Belgian student visa and admitted to International Business Management (Marketing), Applied Computer Science, or Advanced Business Management must pay the full tuition fee in advance before UCLL issues the Admission Letter.',
        sourceUrls: [
          'https://www.ucll.be/en/tuitionfees',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'uc-leuven-limburg',
      'ku-leuven',
      'vlerick-business-school-leuven',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ku-leuven',
      'belgium-master-mind-and-ares-government-scholarships-guide',
    ],
    sources: [
      { label: 'UCLL — Application & Admissions', url: 'https://www.ucll.be/en/application-admissions' },
      { label: 'UCLL — English-Taught Degree Programmes', url: 'https://www.ucll.be/en/programmes/degree-programmes' },
      { label: 'UCLL — 2027–2028 Tuition Fees & Advance Payment Rules', url: 'https://www.ucll.be/en/tuitionfees' },
      { label: 'UCLL — Studying at UCLL & 8 Campuses', url: 'https://www.ucll.be/en/studying-ucll' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UCLL Leuven admission guide',
      'UC Leuven-Limburg 2027 2028 tuition fees',
      'UCLL Applied Computer Science International Business Belgium',
    ],
  },

  // ── 7. Europe — Vlerick Business School – Leuven Campus ───────────────────
  {
    slug: 'vlerick-business-school-leuven-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Vlerick Business School Leuven Admission Guide',
    descriptionEn:
      'Vlerick Business School (Leuven, Brussels & Ghent): triple-accredited Masters & MBA, Vlerick test or GMAT 555 / GRE 157V-158Q, 30 April visa deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & accreditation', value: 'Leuven, Brussels, and Ghent campuses (plus online); triple-accredited by EQUIS, AMBA, and AACSB' },
      { label: 'Masters admissions steps', value: 'Online portal (EUR 100 fee, no waivers) -> Vlerick online test or GMAT (555+) / GRE (157V, 158Q) -> 30-min interview' },
      { label: 'English test policy', value: 'No standalone IELTS/TOEFL required upfront; English assessed during the online interview' },
      { label: 'Intake & non-EU deadline', value: 'Single September intake (applications open October); non-EU visa-requiring candidates apply by 30 April' },
    ],
    sections: [
      {
        headingEn: 'Triple-accredited Belgian campuses and degree structure',
        bodyEn:
          '**Vlerick Business School** holds triple international accreditation from **EQUIS**, **AMBA**, and **AACSB**, operating campuses in **Leuven**, **Brussels**, and **Ghent** alongside online delivery across **six one-year full-time Masters programmes**, **MBA programmes**, **Executive Education**, and **Doctoral programmes**.\n\n- **Student body & alumni:** Vlerick reports **590 MBA and Masters students from 49 countries** and **26,217 alumni across 99 countries**. Full-time Masters programmes run over **10 months (September to June)** primarily on the Ghent or Brussels campuses depending on specialisation, while Leuven provides a student-city campus setting within Vlerick’s three-campus Belgian network.\n- **Eligibility by background:** Belgian Masters candidates need a recognised Master’s degree, while international candidates need a Master’s degree or a **3–4-year Bachelor’s degree** (additional requirements may apply). Candidates can list a first and second Masters choice on a single application.',
        sourceUrls: [
          'https://www.vlerick.com/en/about-vlerick/',
          'https://www.vlerick.com/en/about-vlerick/our-campuses/',
          'https://www.vlerick.com/en/programmes/masters-programmes/',
          'https://www.vlerick.com/en/programmes/mba-programmes/',
        ],
      },
      {
        headingEn: 'Three-step application, analytical test options, scholarships, and post-study routes',
        bodyEn:
          'Vlerick runs a three-step Masters admission workflow opening each **October** for the following **September** intake:\n\n- **Step 1 — Online application:** Submit through Vlerick’s admissions portal with a **EUR 100 application fee (no waivers)**. Applicants tick the scholarship box directly in the main application form (no separate scholarship form is required), including automatic consideration for donor-funded full scholarships via financial need and the **EUR 4,000 European Talent Scholarship** for non-Belgian EEA and Swiss citizens applying before **30 April**.\n- **Step 2 — Analytical test:** Choose either the **free online Vlerick analytical test**, **GMAT** (minimum **555**, superscore accepted), or **GRE** (minimum **157 Verbal**, **158 Quantitative**). No upfront IELTS or TOEFL score is required because Vlerick assesses English during the interview (though it may request a score if needed).\n- **Step 3 — 30-minute online interview:** Conducted with the programme director. Most Masters admit rolling, whereas **Masters in International Management & Strategy** and **Masters in Financial Management** use four admission rounds; **non-EU applicants needing a Belgian visa must apply by 30 April**.\n- **Instalments & living costs:** Tuition may be paid in four instalments (October, November, January, March) for a **EUR 250** admin fee. Vlerick estimates living costs in Belgium at **EUR 1,050–1,400 per month** and notes post-study options including up to 6 months of internships (Career Acceleration Track) or Belgium’s **12-month Orientation Year** residence permit.\n\nThis guide provides general educational information, not financial or Belgian immigration advice — confirm exact programme tuition, round deadlines, and Orientation Year visa rules directly on vlerick.com and dofi.ibz.be.',
        sourceUrls: [
          'https://www.vlerick.com/en/programmes/masters-programmes/',
          'https://www.vlerick.com/en/programmes/studying-at-vlerick/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do applicants need GMAT, GRE, or IELTS for Vlerick Masters programmes?',
        answerEn:
          'No upfront GMAT/GRE or English test is mandatory. For the analytical requirement, applicants may take Vlerick’s free online analytical test or submit GMAT (minimum 555, superscore accepted) or GRE (minimum 157 Verbal, 158 Quantitative); English is assessed during the 30-minute online interview.',
        sourceUrls: [
          'https://www.vlerick.com/en/programmes/masters-programmes/',
        ],
      },
      {
        questionEn: 'What is the Masters application deadline for non-EU students at Vlerick Business School?',
        answerEn:
          'Applications open in October for a single September intake, and non-EU candidates requiring a Belgian student visa must apply by 30 April (with places and scholarships awarded first come, first served).',
        sourceUrls: [
          'https://www.vlerick.com/en/programmes/masters-programmes/',
        ],
      },
    ],
    relatedExamSlugs: ['gmat', 'gre'],
    relatedCollegeSlugs: [
      'vlerick-business-school-leuven',
      'ku-leuven',
      'uc-leuven-limburg',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ku-leuven',
      'uc-leuven-limburg-ucll-admission-guide',
    ],
    sources: [
      { label: 'Vlerick Business School — About Vlerick', url: 'https://www.vlerick.com/en/about-vlerick/' },
      { label: 'Vlerick Business School — Campuses (Leuven, Brussels, Ghent)', url: 'https://www.vlerick.com/en/about-vlerick/our-campuses/' },
      { label: 'Vlerick Business School — Masters Programmes & Admissions FAQ', url: 'https://www.vlerick.com/en/programmes/masters-programmes/' },
      { label: 'Vlerick Business School — MBA Programmes', url: 'https://www.vlerick.com/en/programmes/mba-programmes/' },
      { label: 'Vlerick Business School — Studying at Vlerick', url: 'https://www.vlerick.com/en/programmes/studying-at-vlerick/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Vlerick Business School Leuven admission',
      'Vlerick Masters GMAT 555 GRE 157 158',
      'Vlerick Business School April 30 non-EU deadline',
    ],
  },

  // ── 8. USA — Southern Connecticut State University (New Haven) ────────────
  {
    slug: 'southern-connecticut-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Southern Connecticut State University Admission Guide',
    descriptionEn:
      'Southern Connecticut State University (New Haven, CT): R2 public university, 200+ programs, CAAP automatic admission, and USD 13,438 in-state tuition & fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & classification', value: '501 Crescent Street, New Haven, CT 06515 (172 acres) — Connecticut’s R2-designated public university' },
      { label: 'Enrollment & ratio', value: '10,027 students (Fall 2025: 6,571 bachelor’s, 1,688 master’s, 127 doctoral); 11:1 student-to-faculty ratio' },
      { label: 'Academic structure', value: '5 schools/colleges spanning 180 undergraduate majors/minors and 105 graduate degree programs' },
      { label: 'Published in-state cost', value: 'USD 13,438 full-time in-state resident undergraduate tuition & fees (AY 2025–2026)' },
    ],
    sections: [
      {
        headingEn: 'New Haven R2 public profile, five academic colleges, and student outcomes',
        bodyEn:
          'Occupying a **172-acre campus** three miles from downtown New Haven (**501 Crescent Street, New Haven, CT 06515**), **Southern Connecticut State University (SCSU)** is Connecticut’s first and only **R2-designated** public research university.\n\n- **Five academic divisions:** Degree study spans **180 undergraduate majors and minors** and **105 graduate degree programs** across the **College of Arts and Sciences**, **School of Business**, **College of Education**, **College of Health and Human Services**, and **School of Graduate and Professional Studies** (leading entering first-year majors in Fall 2024 were Healthcare Studies, Nursing, Psychology, Computer Science, and Biology).\n- **Faculty & campus scale:** SCSU enrolled **10,027 undergraduate and graduate students** as of Fall 2025 (**6,571 bachelor’s**, **1,688 master’s**, and **127 doctoral**). As of Fall 2024, SCSU reported **404 full-time faculty** (92% holding a Ph.D. or terminal degree), an **11:1 student-to-faculty ratio**, and **40 countries** represented in the student body, alongside **9 residence halls** on campus as of Fall 2023. The university reports **87% of alumni** (Classes of 2020–2023) employed within six months of graduation.',
        sourceUrls: [
          'https://www.southernct.edu/about',
          'https://www.southernct.edu/about/facts',
          'https://www.southernct.edu/academics',
        ],
      },
      {
        headingEn: 'Admission pathways, Connecticut Automatic Admission Program (CAAP), and costs',
        bodyEn:
          'Southern organises admissions into dedicated tracks for **First-Year**, **Transfer**, **Connecticut Automatic Admission Program (CAAP)**, **Graduate**, **International**, **Early College**, **Readmission**, and **Visiting Students**.\n\n- **Connecticut Automatic Admission Program (CAAP):** Provides a streamlined admissions process for eligible high-achieving Connecticut high school seniors entering Southern directly.\n- **In-state cost & financial support:** SCSU’s Fast Facts publish **USD 13,438** for full-time, in-state resident undergraduate total tuition and fees (**AY 2025–2026**), alongside **USD 14.5 million** in institutional grants and scholarships (AY 2023–2024) and more than **300 scholarships** managed by the SCSU Foundation. Out-of-state, international, and graduate tuition schedules are published separately.\n- **International & transfer checks:** Overseas applicants apply through SCSU’s dedicated **International Admissions** portal and should confirm F-1 visa documentation, English proficiency, and credential evaluation requirements early.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active tuition rates, application deadlines, and F-1 student visa rules directly on southernct.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.southernct.edu/admissions',
          'https://www.southernct.edu/about/facts',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Connecticut Automatic Admission Program (CAAP) at Southern Connecticut State University?',
        answerEn:
          'CAAP is Connecticut’s streamlined automatic admissions pathway available to eligible high-achieving Connecticut high school seniors applying for first-year entry to Southern Connecticut State University.',
        sourceUrls: [
          'https://www.southernct.edu/admissions',
        ],
      },
      {
        questionEn: 'What is the published full-time in-state undergraduate cost at SCSU?',
        answerEn:
          'SCSU’s Fast Facts list USD 13,438 in total tuition and fees for a full-time, in-state Connecticut resident undergraduate student for Academic Year 2025–2026 (room, board, and out-of-state/international rates are separate).',
        sourceUrls: [
          'https://www.southernct.edu/about/facts',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'southern-connecticut-state-university',
      'yale-university',
      'ct-state-gateway',
    ],
    relatedGuideSlugs: [
      'yale-first-year-admissions',
      'financial-aid-at-us-public-universities-for-international-students',
    ],
    sources: [
      { label: 'Southern Connecticut State University — About', url: 'https://www.southernct.edu/about' },
      { label: 'Southern Connecticut State University — Fast Facts', url: 'https://www.southernct.edu/about/facts' },
      { label: 'Southern Connecticut State University — Admissions Pathways', url: 'https://www.southernct.edu/admissions' },
      { label: 'Southern Connecticut State University — Academic Schools & Departments', url: 'https://www.southernct.edu/academics' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Southern Connecticut State University New Haven admission',
      'SCSU CAAP Connecticut Automatic Admission Program',
      'SCSU tuition fees 13438 R2 university',
    ],
  },

  // ── 9. USA — CT State Community College Gateway (New Haven) ───────────────
  {
    slug: 'ct-state-gateway-new-haven-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'CT State Gateway New Haven Admission & Tuition Guide',
    descriptionEn:
      'CT State Gateway (New Haven, CT): 90+ Gateway / 300+ CT State programs, 9-step enrolment, F-1 track, and USD 5,218 in-state / USD 15,476 out-of-state rates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Downtown campus', value: '20 Church Street, New Haven, CT 06510 — 14,000+ learners annually across 90+ Gateway programs' },
      { label: 'System access', value: 'One CT State application unlocks courses across all 12 Connecticut community college campuses (300+ programs)' },
      { label: 'In-state & NEBHE rates', value: 'Annual full-time in-state: USD 5,218 (USD 4,608 tuition + USD 610 fees); NEBHE regional: USD 7,806' },
      { label: 'Out-of-state / F-1 rate', value: 'Annual full-time out-of-state: USD 15,476 (USD 13,872 tuition + USD 1,604 college services fee)' },
    ],
    sections: [
      {
        headingEn: 'Downtown New Haven campus, 90+ programs, and CT State’s 9-step enrolment',
        bodyEn:
          'Situated at **20 Church Street, New Haven, CT 06510**, **CT State Community College Gateway** serves more than **14,000 individuals** each year across **over 90 academic programs** within Connecticut’s unified 12-campus **CT State** system (**300+ degree and certificate programs** statewide).\n\n- **Transfer & career-track areas:** Gateway awards associate degrees and certificates designed for **transfer to four-year universities**, alongside applied career programmes in **engineering and automotive technologies**, **technical studies**, **health care**, and **business**.\n- **Nine-step enrolment flow:** Because CT State operates as a single multi-campus college, **one admission application** provides course access across all 12 campuses. Prospective students (1) explore areas of interest, (2) choose Gateway as their **home campus**, (3) submit the online application under **New**, **Transfer**, **Readmit** (after two or more years away), **High School**, **Health Career**, **Workforce**, or **International** tracks, (4) apply for financial aid or Connecticut’s **Free Tuition** gap-funding programme (for eligible residents), (5) complete **myCTState Online Orientation**, (6) meet a **Guided Pathways Advisor**, (7) register for classes, (8) attend home-campus in-person orientation, and (9) **pay for courses** (covering any remaining balance not covered by financial aid or grants).\n- **Health career note:** Nursing and health-career programmes carry separate competitive admission criteria that must be completed by programme-specific deadlines.',
        sourceUrls: [
          'https://ctstate.edu/locations/gateway',
          'https://ctstate.edu/admissions-registration/admissions',
          'https://ctstate.edu/admissions-registration/how-to-apply',
          'https://ctstate.edu/admissions-registration/tuition-fees',
        ],
      },
      {
        headingEn: 'Published in-state, NEBHE, and out-of-state/international tuition schedule',
        bodyEn:
          'CT State publishes transparent per-credit and annual full-time (12+ credits per semester) schedules across three residency tiers (subject to annual change):\n\n- **Connecticut in-state residents:** **USD 5,218** annual full-time (**USD 4,608** tuition + **USD 610** college services fee; USD 192 per credit tuition).\n- **NEBHE Tuition Break (ME, MA, NH, RI, VT residents):** **USD 7,806** annual full-time (**USD 6,936** tuition + **USD 870** college services fee; USD 289 per credit tuition).\n- **Out-of-state tuition rate:** **USD 15,476** annual full-time (**USD 13,872** tuition + **USD 1,604** college services fee; USD 578 per credit tuition). An **Excess Credits Tuition Fee of USD 100 per semester** applies above 17 credits, plus programme-specific lab/clinical fees, a **USD 20** full-time semester Student Activity Fee, and a **USD 40** semester UPass transportation fee where applicable. Students carrying a balance over **USD 500** cannot register for upcoming semesters.\n- **International F-1 pathway:** Non-citizens and non-permanent residents requiring an **F-1 student visa**, F-1 transfer from another U.S. college, or change of nonimmigrant status apply through CT State’s **International Students** category.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active semester tuition rates, clinical fees, and F-1 I-20 documentation directly on ctstate.edu and travel.state.gov.',
        sourceUrls: [
          'https://ctstate.edu/admissions-registration/tuition-fees',
          'https://ctstate.edu/admissions-registration/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the published annual full-time tuition and mandatory fees at CT State Gateway?',
        answerEn:
          'CT State publishes annual full-time (12+ credits/semester) tuition and college services fees of USD 5,218 for Connecticut in-state residents, USD 7,806 under the NEBHE regional rate (ME, MA, NH, RI, VT), and USD 15,476 for out-of-state students.',
        sourceUrls: [
          'https://ctstate.edu/admissions-registration/tuition-fees',
        ],
      },
      {
        questionEn: 'Does applying to CT State Gateway let students take classes at other Connecticut community college campuses?',
        answerEn:
          'Yes. CT State operates as a multi-campus institution where one application for admission provides access to course offerings across all 12 campuses after selecting a home campus such as Gateway.',
        sourceUrls: [
          'https://ctstate.edu/admissions-registration/admissions',
          'https://ctstate.edu/admissions-registration/how-to-apply',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'ct-state-gateway',
      'southern-connecticut-state-university',
      'yale-university',
    ],
    relatedGuideSlugs: [
      'southern-connecticut-state-university-admission-guide',
      'yale-first-year-admissions',
    ],
    sources: [
      { label: 'CT State — Gateway Campus (New Haven)', url: 'https://ctstate.edu/locations/gateway' },
      { label: 'CT State — Admissions and Registration', url: 'https://ctstate.edu/admissions-registration/admissions' },
      { label: 'CT State — How to Apply by Student Type', url: 'https://ctstate.edu/admissions-registration/how-to-apply' },
      { label: 'CT State — Tuition and Fees Schedule', url: 'https://ctstate.edu/admissions-registration/tuition-fees' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'CT State Gateway New Haven admission',
      'CT State Community College tuition 5218 15476',
      'Gateway Community College New Haven F-1 transfer',
    ],
  },

  // ── 10. USA — Irvine Valley College (Irvine, CA) ──────────────────────────
  {
    slug: 'irvine-valley-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Irvine Valley College Admission & Transfer Guide',
    descriptionEn:
      'Irvine Valley College (Irvine, CA): 160+ degrees & certificates, ACCJC/WASC accreditation, UC transfer pathways, SOCCCD single-college rule & F-1 ISP.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & history', value: '5500 Irvine Center Drive, Irvine, CA 92618 (60+ acres); satellite campus 1979, independent college 1985' },
      { label: 'Accreditation & district', value: 'ACCJC / WASC accredited; part of South Orange County Community College District (SOCCCD) with Saddleback College' },
      { label: 'Academic scale', value: '15,000+ credit/noncredit students (430+ international students); 80+ associate degrees & 60+ certificates (160+ types)' },
      { label: 'International support', value: 'International Student Program (CEC 7, iso@ivc.edu, +1-949-451-5414) for F-1, F-2 & change-of-status applicants' },
    ],
    sections: [
      {
        headingEn: 'Irvine campus, ACCJC/WASC accreditation, and UC transfer pathways',
        bodyEn:
          'Created as a satellite campus in **1979** and established as an independent institution in **1985**, **Irvine Valley College (IVC)** operates on more than **60 acres** at **5500 Irvine Center Drive, Irvine, CA 92618**, accredited by the **Accrediting Commission for Community and Junior Colleges (ACCJC)** of WASC.\n\n- **Degree & certificate breadth:** Serving **15,000+ students** across credit and noncredit courses, IVC offers **160+ degree and certificate types** (including **80+ Associate Degree** and **60+ career and technical certificate** programmes) across Business Sciences, Humanities & The Arts, Integrated Design, Engineering & Automation, Kinesiology & Health, Life & Physical Sciences, Mathematics & Computer Science, Social & Behavioral Sciences, Communication Studies, and Paralegal Studies.\n- **Four-year university transfer focus:** IVC reports leading Orange County transfers to the **University of California** system (including **UC Irvine**, UCLA, and UC Berkeley), backed by a dedicated **Transfer Center**, **Honors Program**, and **Irvine Valley Promise** resources.',
        sourceUrls: [
          'https://www.ivc.edu/about',
          'https://www.ivc.edu/academics/programs',
          'https://www.ivc.edu/international',
        ],
      },
      {
        headingEn: 'SOCCCD single-college application rule and International Student Program (F-1)',
        bodyEn:
          'Applicants should note a key district policy before submitting an application on ivc.edu:\n\n- **Single SOCCCD college rule:** Because IVC and **Saddleback College** belong to the **South Orange County Community College District (SOCCCD)**, applicants may **apply to only one college** — selecting the campus where they plan to complete their educational goal and receive financial aid and counselling.\n- **Five applicant categories:** IVC separates enrolment steps across **New IVC Students**, **Returning IVC Students** (more than one year since the last IVC class), **Dual Enrollment** (middle/high school special admissions), **California Virtual Campus (CVC)** cross-enrolment students, and **International Students**.\n- **International Student Program (ISP):** Students holding **F-1 or F-2 visas** — or pursuing a change of status from **J-1, B-1/B-2, or M-1 visas** — submit the dedicated **International Student Application**. IVC’s ISP office (CEC 7; iso@ivc.edu; in-person and virtual Cranium Cafe counselling) serves **over 430 international students**.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active nonresident per-unit tuition, F-1 application deadlines, and UC transfer agreements directly on ivc.edu and assist.org.',
        sourceUrls: [
          'https://www.ivc.edu/admissions',
          'https://www.ivc.edu/admissions/get-started',
          'https://www.ivc.edu/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a student apply to both Irvine Valley College and Saddleback College at the same time?',
        answerEn:
          'No. IVC’s Admissions and Records page states that because IVC and Saddleback College are both in the South Orange County Community College District (SOCCCD), you may only apply to one college where you plan to receive counselling, financial aid, and complete admission steps.',
        sourceUrls: [
          'https://www.ivc.edu/admissions',
        ],
      },
      {
        questionEn: 'Who must complete the IVC International Student Application?',
        answerEn:
          'Applicants who hold an F-1 or F-2 visa, or who are applying for a change of status while holding a J-1, B-1/B-2, or M-1 visa, must complete the dedicated International Student Application through IVC’s International Student Program.',
        sourceUrls: [
          'https://www.ivc.edu/admissions/get-started',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'irvine-valley-college',
      'uc-irvine',
      'westcliff-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-uc-irvine',
      'uc-transfer-admission-guarantee-tag-explained',
    ],
    sources: [
      { label: 'Irvine Valley College — About IVC & ACCJC/WASC Accreditation', url: 'https://www.ivc.edu/about' },
      { label: 'Irvine Valley College — Admissions & Records (SOCCCD Rule)', url: 'https://www.ivc.edu/admissions' },
      { label: 'Irvine Valley College — Steps to Start at IVC', url: 'https://www.ivc.edu/admissions/get-started' },
      { label: 'Irvine Valley College — International Student Program', url: 'https://www.ivc.edu/international' },
      { label: 'Irvine Valley College — Programs of Study', url: 'https://www.ivc.edu/academics/programs' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Irvine Valley College admission guide',
      'IVC Irvine UC transfer community college',
      'Irvine Valley College F-1 international students',
    ],
  },

  // ── 11. USA — Westcliff University (Irvine, CA) ───────────────────────────
  {
    slug: 'westcliff-university-irvine-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Westcliff University Irvine Admission Guide',
    descriptionEn:
      'Westcliff University (Irvine, CA): WSCUC & ACBSP accreditation, 5 colleges (Business, Education, Tech & Engineering, Law, Nursing), onsite & online routes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Main campus', value: '17877 Von Karman Ave, 4th Floor, Irvine, CA 92614 (plus onsite regional locations and 100% online delivery)' },
      { label: 'Accreditation', value: 'Institutionally accredited by WSCUC (WASC Senior College & University Commission); ACBSP for business administration' },
      { label: 'Academic colleges', value: 'College of Business, College of Education, College of Technology & Engineering, Western State College of Law, College of Nursing' },
      { label: 'Faculty & class ratio', value: '10:1 student-to-faculty ratio; BPPE initial approval in 1993' },
    ],
    sections: [
      {
        headingEn: 'Irvine headquarters, WSCUC & ACBSP accreditation, and five academic colleges',
        bodyEn:
          'Headquartered at **17877 Von Karman Ave, 4th Floor, Irvine, CA 92614**, **Westcliff University** received its initial approval from California’s Bureau for Private Postsecondary Education (BPPE) in **1993** and holds institutional accreditation from the **WASC Senior College and University Commission (WSCUC)** (a U.S. Department of Education–recognised accrediting agency), alongside **ACBSP** programmatic accreditation for its business administration degrees.\n\n- **Five academic colleges:** Westcliff’s portfolio spans the **College of Business**, **College of Education** (BAEd, MATESOL, M.S. in Education, EdD, and REAL EAL/ESL certificate), **College of Technology & Engineering** (B.S. in Cybersecurity, AI & Machine Learning, Software Engineering, and Technological Entrepreneurship; Doctor of Computer Science, IT, and Data Science), **Western State College of Law** (J.D., Master of Legal Studies, LL.M.), and **College of Nursing** (BSN and Entry-Level Master of Science in Nursing), plus **Westcliff University Canada**.\n- **Flexible study formats:** Designed for working professionals and full-time students alike, Westcliff pairs a **10:1 student-to-faculty ratio** with both **onsite Southern California** classes and **100% online** delivery.',
        sourceUrls: [
          'https://www.westcliff.edu/about-westcliff/',
          'https://www.westcliff.edu/about-westcliff/accreditation/',
        ],
      },
      {
        headingEn: 'Domestic, transfer, military, and international application routes',
        bodyEn:
          'Westcliff University divides admission workflows by residency and study status on westcliff.edu/admissions/apply/:\n\n- **U.S. Citizens, Permanent Residents, Transfer & Military/Veteran applicants:** Submit the online application form, then schedule an admissions appointment to review degree prerequisites, transfer-of-credit policies, financial aid, and net price estimates.\n- **International applicants:** Westcliff enrols onsite and online international students from countries including China, Germany, India, Nigeria, Peru, Thailand, and Vietnam. International candidates apply under the dedicated **International Students** category and are explicitly advised to begin the admission process as early as possible while reviewing **Duration of Status**, English/credential documentation, and current tuition schedules in the Westcliff Academic Catalog.\n\nThis guide provides general educational information, not financial, legal, or U.S. immigration advice — verify active tuition fees, program-level professional licensure eligibility (law/nursing), and F-1 visa requirements directly on westcliff.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.westcliff.edu/admissions/apply/',
          'https://www.westcliff.edu/about-westcliff/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What institutional and programmatic accreditations does Westcliff University hold?',
        answerEn:
          'Westcliff University is institutionally accredited by the WASC Senior College and University Commission (WSCUC), and its business administration degrees hold programmatic accreditation from the Accreditation Council for Business Schools and Programs (ACBSP).',
        sourceUrls: [
          'https://www.westcliff.edu/about-westcliff/',
          'https://www.westcliff.edu/about-westcliff/accreditation/',
        ],
      },
      {
        questionEn: 'Which academic colleges operate under Westcliff University in Irvine?',
        answerEn:
          'Westcliff comprises the College of Business, College of Education, College of Technology & Engineering, Western State College of Law, and College of Nursing (alongside Westcliff University Canada).',
        sourceUrls: [
          'https://www.westcliff.edu/about-westcliff/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'westcliff-university',
      'uc-irvine',
      'irvine-valley-college',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-uc-irvine',
      'irvine-valley-college-admission-guide',
    ],
    sources: [
      { label: 'Westcliff University — About Westcliff & Colleges', url: 'https://www.westcliff.edu/about-westcliff/' },
      { label: 'Westcliff University — WSCUC Institutional Accreditation', url: 'https://www.westcliff.edu/about-westcliff/accreditation/' },
      { label: 'Westcliff University — Submit Your Application', url: 'https://www.westcliff.edu/admissions/apply/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Westcliff University Irvine admission',
      'Westcliff University WSCUC ACBSP accreditation',
      'Westcliff University College of Technology Engineering Law Nursing',
    ],
  },

  // ── 12. Middle East — UTAS-Salalah (Salalah, Oman) ────────────────────────
  {
    slug: 'utas-salalah-branch-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'UTAS-Salalah Branch (Oman) Admission Guide',
    descriptionEn:
      'UTAS-Salalah (Dhofar, Oman): merged Salalah technological branch, 4,900+ students, 4 departments, Diploma to Bachelor’s levels & On-Job Training.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Branch location', value: 'Thumrait Rd., Salalah, Dhofar Governorate, Sultanate of Oman (P.O. Box 608, Postal Code 211)' },
      { label: 'Institutional merger', value: 'Merger of Salalah College of Technology and College of Applied Sciences-Salalah' },
      { label: 'Student & staff scale', value: 'Over 4,900 students (AY 2023–2024) and more than 570 staff' },
      { label: 'Departments & awards', value: 'Engineering & Technology, Economics & Business, Computing & IS, Mass Communication (Diploma, Advanced Diploma, Bachelor’s)' },
    ],
    sections: [
      {
        headingEn: 'Dhofar Governorate merger, four departments, and Diploma-to-Bachelor’s ladder',
        bodyEn:
          'Formed by merging the former **Salalah College of Technology** and **College of Applied Sciences-Salalah**, the **University of Technology and Applied Sciences – Salalah (UTAS-Salalah)** is the flagship public applied-technology campus in Oman’s **Dhofar Governorate**, serving **over 4,900 students** (AY 2023–2024) with **more than 570 staff** along **Thumrait Road** in Salalah.\n\n- **Four academic departments:** Study is organised under the **Department of Engineering & Technology**, **Department of Economics and Business Administration**, **Department of Computing & Information Systems**, and **Department of Mass Communication (Creative Industries)**.\n- **Progressive credentials:** UTAS-Salalah awards qualifications at the **Diploma**, **Advanced Diploma**, and **Bachelor’s degree** levels, pairing classroom theory with structured **On-Job Training** linked to regional employers.',
        sourceUrls: [
          'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
          'https://www.utas.edu.om/salalah/About/Academic-Affairs',
        ],
      },
      {
        headingEn: 'Preparatory Studies Center, Admission & Registration Section, and residency verification',
        bodyEn:
          'New students transition into UTAS-Salalah’s degree departments through structured academic and language onboarding:\n\n- **Preparatory Studies Center:** Houses the branch’s **English Language Center** alongside foundational study support before entering specialised Diploma or Bachelor’s modules, complemented by a dedicated **Continuous Education and Community Service Department** and **Training and Career Guidance Center**.\n- **Admission & Registration contact:** Branch admissions and student records are coordinated via the **Admission and Registration Section** at **Thumrait Rd., Salalah, Dhofar, P.O. Box 608, Postal Code 211** (telephone +968 232 24204 / +968 232 24288 / +968 232 24206). Prospective non-Omani students should confirm active seat availability, secondary equivalency rules, and Oman student-visa eligibility directly with the branch before applying.\n\nThis guide provides general educational information, not Omani immigration advice — verify active intake calendars, Oman HEAC placement rules, and visa requirements directly on utas.edu.om and official Omani ministry portals.',
        sourceUrls: [
          'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
          'https://www.utas.edu.om/salalah/About/Academic-Affairs',
          'https://www.utas.edu.om/salalah/About/-Electronic-Systems-and-Student-Services/Admission-and-Registration-Section',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which institutions merged to form UTAS-Salalah?',
        answerEn:
          'UTAS-Salalah was formed by merging the Salalah College of Technology and the College of Applied Sciences-Salalah into a unified branch of the University of Technology and Applied Sciences in Dhofar Governorate.',
        sourceUrls: [
          'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
        ],
      },
      {
        questionEn: 'What qualification levels and departments are offered at UTAS-Salalah?',
        answerEn:
          'UTAS-Salalah offers Diploma, Advanced Diploma, and Bachelor’s degrees across Engineering & Technology, Economics & Business Administration, Computing & Information Systems, and Mass Communication (Creative Industries), supported by a Preparatory Studies Center.',
        sourceUrls: [
          'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
          'https://www.utas.edu.om/salalah/About/Academic-Affairs',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'utas-salalah',
      'dhofar-university',
      'oman-college-of-health-sciences-dhofar',
    ],
    relatedGuideSlugs: [
      'dhofar-university-oman-admission-guide',
      'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
    ],
    sources: [
      { label: 'UTAS-Salalah — About UTAS-Salalah', url: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah' },
      { label: 'UTAS-Salalah — Academic Affairs & Preparatory Studies', url: 'https://www.utas.edu.om/salalah/About/Academic-Affairs' },
      { label: 'UTAS-Salalah — Admission and Registration Section', url: 'https://www.utas.edu.om/salalah/About/-Electronic-Systems-and-Student-Services/Admission-and-Registration-Section' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UTAS Salalah admission guide Oman',
      'University of Technology and Applied Sciences Salalah Dhofar',
      'UTAS Salalah departments Diploma Bachelor',
    ],
  },

  // ── 13. Middle East — Oman College of Health Sciences – Dhofar Branch ─────
  {
    slug: 'oman-college-of-health-sciences-dhofar-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Oman College of Health Sciences Dhofar Admission Guide',
    descriptionEn:
      'Oman College of Health Sciences – Dhofar Branch (Salalah): nursing education since 1991, clinical practice, 7 OCHS branches, and allied health tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Branch heritage', value: 'Dhofar Branch (Salalah, Oman) — operating since 1991 (1,020 graduates, 347 students, 43 staff)' },
      { label: 'Dhofar focus', value: 'Nursing education combining evidence-based coursework with hands-on clinical patient-care experience' },
      { label: 'OCHS national portfolio', value: '7 regional branches; college-wide programs in Nursing, Pharmacy, Physiotherapy, Medical Imaging, Medical Lab Sciences, HIM & Foundation' },
      { label: 'Branch contact', value: 'Dhofar Branch: +968 23216780 / 23216781, dhofar@ochs.edu.om (OCHS Muscat HQ: info@ochs.edu.om)' },
    ],
    sections: [
      {
        headingEn: 'Dhofar Branch nursing focus since 1991 and the seven-branch OCHS network',
        bodyEn:
          'Operating in **Dhofar Governorate (Salalah)** since **1991**, **Oman College of Health Sciences – Dhofar Branch** reports **1,020 graduates**, **347 current students**, and **43 staff**, delivering **nursing education** centred on hands-on clinical training and evidence-based patient care.\n\n- **Dhofar vs college-wide scope:** While the Dhofar Branch highlights nursing education in Salalah, **Oman College of Health Sciences (OCHS)** nationally operates **seven regional branches** (Dhofar, South Batinah, North Batinah, Al Dakhiliya, Al Dhahira, North Sharqiyah, and South Sharqiyah) alongside its Ruwi, Muscat headquarters (P.O. Box 3720, Postal Code 112).\n- **OCHS-wide academic portfolio:** Across the college system, OCHS lists seven academic programmes: **Nursing Program**, **Pharmacy Program**, **Physiotherapy Program**, **Medical Imaging Program**, **Medical Laboratory Sciences Program**, **Health Information Management Program**, and the **General Foundation Program**. Applicants targeting Salalah should confirm which allied-health tracks run locally at Dhofar versus Muscat or other regional branches.',
        sourceUrls: [
          'https://www.ochs.edu.om/dhofar',
          'https://www.ochs.edu.om/nursing',
          'https://www.ochs.edu.om/about',
          'https://www.ochs.edu.om/programs',
        ],
      },
      {
        headingEn: 'Foundation entry, Omani health-sector mission, and international eligibility check',
        bodyEn:
          'OCHS’s institutional mission centres on preparing qualified healthcare professionals through evidence-based practice, scientific research, and community health collaboration within the Sultanate of Oman and abroad; under Royal Decree 18/2018 (6 June 2018), the former nursing institutes were upgraded from diploma programmes to a **BSN** (bachelor’s degree) under the independent Oman College of Health Sciences.\n\n- **Entry & foundation progression:** Entering health-sciences students typically progress through the **General Foundation Program** (building English, Mathematics, Information Technology, and study skills) where required before advancing into clinical nursing coursework and supervised hospital placements.\n- **Verify branch seats & residency rules:** Because OCHS is a public Omani health-sciences college, seat allocation, secondary-certificate prerequisites, and whether non-Omani applicants are eligible in a given cycle must be confirmed directly with the Dhofar Branch (dhofar@ochs.edu.om, +968 23216780) or OCHS Muscat (info@ochs.edu.om).\n\nThis guide provides general educational information, not medical licensing or Omani immigration advice — verify active intake criteria, clinical training rules, and Omani healthcare registration directly on ochs.edu.om and official Ministry of Health portals.',
        sourceUrls: [
          'https://www.ochs.edu.om/about',
          'https://www.ochs.edu.om/dhofar',
          'https://www.ochs.edu.om/nursing',
          'https://www.ochs.edu.om/foundation',
          'https://www.ochs.edu.om/programs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What programme does Oman College of Health Sciences – Dhofar Branch specialise in?',
        answerEn:
          'Operating since 1991, the Dhofar Branch focuses on nursing education with hands-on clinical experience in Salalah, within the wider OCHS system that also offers Pharmacy, Physiotherapy, Medical Imaging, Medical Laboratory Sciences, Health Information Management, and a General Foundation Program.',
        sourceUrls: [
          'https://www.ochs.edu.om/dhofar',
          'https://www.ochs.edu.om/nursing',
          'https://www.ochs.edu.om/programs',
        ],
      },
      {
        questionEn: 'How many regional branches does Oman College of Health Sciences operate?',
        answerEn:
          'OCHS lists seven regional branches across Oman: Dhofar, South Batinah, North Batinah, Al Dakhiliya, Al Dhahira, North Sharqiyah, and South Sharqiyah, alongside its headquarters in Ruwi, Muscat.',
        sourceUrls: [
          'https://www.ochs.edu.om/about',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'oman-college-of-health-sciences-dhofar',
      'dhofar-university',
      'utas-salalah',
    ],
    relatedGuideSlugs: [
      'dhofar-university-oman-admission-guide',
      'utas-salalah-branch-admission-guide',
      'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
    ],
    sources: [
      { label: 'OCHS — Dhofar Branch (Since 1991, Nursing Education)', url: 'https://www.ochs.edu.om/dhofar' },
      { label: 'OCHS — Nursing Program (BSN Upgrade under Royal Decree 18/2018 & Salalah)', url: 'https://www.ochs.edu.om/nursing' },
      { label: 'OCHS — General Foundation Program (English, Mathematics & IT)', url: 'https://www.ochs.edu.om/foundation' },
      { label: 'OCHS — About OCHS & Regional Branches', url: 'https://www.ochs.edu.om/about' },
      { label: 'OCHS — Academic Programs', url: 'https://www.ochs.edu.om/programs' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Oman College of Health Sciences Dhofar Salalah admission',
      'OCHS Dhofar nursing education Oman',
      'Oman College of Health Sciences programs branches',
    ],
  },

  // ── 14. India — Dharmashastra National Law University (DNLU), Jabalpur ────
  {
    slug: 'dnlu-jabalpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'DNLU Jabalpur Admission, CLAT & Fee Guide',
    descriptionEn:
      'Dharmashastra National Law University (DNLU), Jabalpur: CLAT B.A.LL.B. (Hons.) & One-Year LL.M., INR 3,15,000 fee structure, and Ph.D. checklist.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus location', value: 'BRBRAITT Campus, South Civil Lines, Ridge Road, Jabalpur (M.P.) 482001' },
      { label: 'Degrees offered', value: '5-year integrated B.A.LL.B. (Hons.), One-Year LL.M., and Ph.D. in Law' },
      { label: 'UG & PG entrance', value: 'Common Law Admission Test (CLAT) under the CLAT Consortium (plus DNLU Vacant Seat Rounds)' },
      { label: 'Published 2026–27 fee', value: 'INR 3,15,000 total University fee (CLAT counselling/confirmation adjusted; Vacant Seat full INR 3,15,000)' },
    ],
    sections: [
      {
        headingEn: 'CLAT-based B.A.LL.B. (Hons.) & LL.M. curriculum at DNLU Jabalpur',
        bodyEn:
          'Operating from the **BRBRAITT Campus, South Civil Lines, Ridge Road, Jabalpur (M.P.) 482001**, **Dharmashastra National Law University (DNLU), Jabalpur** offers undergraduate, postgraduate, and doctoral legal education designed to train law graduates, researchers, and administrative professionals.\n\n- **5-Year Integrated B.A.LL.B. (Hons.):** Features **Political Science** as the major subject alongside Law Honors specialisations in **Business Law**, **Constitutional Law**, and **Criminal Law** (or **General Honors** for students choosing not to pursue a single specialisation). Admission is conducted through the **Common Law Admission Test (CLAT)** under the CLAT Consortium.\n- **One-Year LL.M. & Ph.D.:** DNLU offers a **One-Year LL.M.** (admitted through CLAT counselling) and a **Ph.D. programme** admitted via DNLU’s direct online application process requiring a **1,500–2,000-word research proposal** (excluding footnotes) detailing topic title, background research, statement of problem, objectives, hypothesis/central argument, methodology, and research questions, plus undergraduate/master’s marksheets, CGPA-to-percentage proof where applicable, M.P. domicile/category/PwD certificates if applicable, and **UGC JRF certificate** if applicable.',
        sourceUrls: [
          'https://www.mpdnlu.ac.in/about-dnlu.php',
          'https://www.mpdnlu.ac.in/academic-programs.php',
          'https://www.mpdnlu.ac.in/admission-process.php',
          'https://www.mpdnlu.ac.in/feestructure.php',
        ],
      },
      {
        headingEn: '2026–27 CLAT counselling fee adjustments, Freeze/Exit rules, and Vacant Seat Rounds',
        bodyEn:
          'DNLU publishes exact **2026–27** balance-fee instructions for both **B.A.LL.B. (Hons.)** and **One-Year LL.M.** candidates allotted seats through CLAT counselling:\n\n- **Total fee & CLAT adjustment:** The total University fee is **INR 3,15,000**. For **Unreserved** candidates, the CLAT **Counselling Fee (INR 30,000)** and **Confirmation Fee (INR 20,000)** paid to the CLAT Consortium are adjusted against the total, leaving a **balance payable of INR 2,65,000** directly to DNLU. For **SC/ST/OBC/PWD** candidates, the CLAT **Counselling Fee (INR 20,000)** and **Confirmation Fee (INR 20,000)** are adjusted, leaving a **balance payable of INR 2,75,000**.\n- **Freeze deadline & Vacant Seat Rounds:** Candidates exercising the CLAT **Freeze** option must deposit the balance University fee within the stipulated deadline; non-payment is treated as an **Exit**, cancelling allotment and forfeiting the confirmation fee under CLAT rules. Candidates admitted later via **Vacant Seat Rounds** pay the **full University fee of INR 3,15,000** directly to DNLU.\n- **Withdrawal refunds:** Refunds follow the **DNLU Refund Policy 2026–27** and are processed only from funds received in the University account (any CLAT-adjusted portion is refunded only after transfer from the CLAT Consortium).\n\nThis guide provides general educational information, not legal or financial advice — verify active CLAT counselling dates, Madhya Pradesh domicile seat-matrix rules, and prospectus updates directly on mpdnlu.ac.in and consortiumofnlus.ac.in.',
        sourceUrls: [
          'https://www.mpdnlu.ac.in/feestructure.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the balance University fee payable at DNLU Jabalpur after CLAT counselling?',
        answerEn:
          'Against the published total University fee of INR 3,15,000 for B.A.LL.B. (Hons.) and One-Year LL.M., Unreserved candidates pay a balance of INR 2,65,000 (after INR 30,000 counselling + INR 20,000 confirmation fees) and SC/ST/OBC/PWD candidates pay INR 2,75,000 (after INR 20,000 + INR 20,000). Vacant Seat Round admits pay the full INR 3,15,000 directly to DNLU.',
        sourceUrls: [
          'https://www.mpdnlu.ac.in/feestructure.php',
        ],
      },
      {
        questionEn: 'What Law Honors specialisations are available in DNLU Jabalpur’s B.A.LL.B. (Hons.)?',
        answerEn:
          'DNLU’s 5-year B.A.LL.B. (Hons.) pairs a Political Science major with Law Honors specialisations in Business Law, Constitutional Law, and Criminal Law, or a General Honors option.',
        sourceUrls: [
          'https://www.mpdnlu.ac.in/academic-programs.php',
        ],
      },
    ],
    relatedExamSlugs: ['clat'],
    relatedCollegeSlugs: [
      'dharmashastra-national-law-university-jabalpur',
      'iiitdm-jabalpur',
      'rani-durgavati-vishwavidyalaya-jabalpur',
    ],
    relatedGuideSlugs: [
      'clat-eligibility-and-exam-pattern',
      'clat-pg-exam-guide',
      'how-to-get-admission-in-iiitdm-jabalpur',
    ],
    sources: [
      { label: 'DNLU Jabalpur — About DNLU', url: 'https://www.mpdnlu.ac.in/about-dnlu.php' },
      { label: 'DNLU Jabalpur — Academic Programs & CLAT', url: 'https://www.mpdnlu.ac.in/academic-programs.php' },
      { label: 'DNLU Jabalpur — 2026–27 Fee Structure & CLAT Adjustment Rules', url: 'https://www.mpdnlu.ac.in/feestructure.php' },
      { label: 'DNLU Jabalpur — Ph.D. Admission Process & Proposal Checklist', url: 'https://www.mpdnlu.ac.in/admission-process.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'DNLU Jabalpur admission guide',
      'Dharmashastra National Law University CLAT fee 315000',
      'DNLU Jabalpur B.A.LL.B. LL.M. Ph.D.',
    ],
  },

  // ── 15. India — Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur ───────────
  {
    slug: 'rani-durgavati-vishwavidyalaya-jabalpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Rani Durgavati Vishwavidyalaya (RDVV) Admission Guide',
    descriptionEn:
      'Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur: established 1956, NAAC A Grade (CGPA 3.22), 24 UTD departments, CBCS/NEP & Doctoral Entrance Test (DET).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Established & accreditation', value: 'Established 12 June 1956 (Jabalpur University Act); NAAC “A” Grade (CGPA 3.22 awarded in 2024)' },
      { label: 'Campus academic scale', value: '24 University Teaching Departments (UTDs) plus affiliated colleges and sponsored research centres' },
      { label: 'Major faculties & institutes', value: 'Arts, Science, Life Science, Mathematical Science (UICSA), Management (UIM), Law, Social Science, Education, Vocational/Agriculture' },
      { label: 'Doctoral & credit systems', value: 'UTD-CBCS & NEP semester programmes, NAD/ABC DigiLocker credit uploads, and Doctoral Entrance Test (DET)' },
    ],
    sections: [
      {
        headingEn: '1956 heritage, NAAC “A” Grade (3.22), and 24 University Teaching Departments',
        bodyEn:
          'Established under the **Jabalpur University Act** on **12 June 1956**, **Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur** is a public state university in Madhya Pradesh accredited by the **National Assessment and Accreditation Council (NAAC)** in **2024** with an **“A” Grade (CGPA 3.22)**.\n\n- **24 Teaching & Research Departments (UTDs):** On-campus departments span **Arts** (English, Hindi & Linguistics, Journalism & Mass Communication, Library & Information Science, Music, Philosophy, Sanskrit/Pali/Prakrit, Yoga), **Education** (School of Education, Physical Education, Lifelong Learning), **Life Science** (Biological Science), **Law**, **Management** (**University Institute of Management — UIM**), **Mathematical Science** (Mathematics & Computer Science, **University Institute of Computer Science and Applications — UICSA**, System Science), **Science** (Chemistry & Pharmacy, Macromolecular Research Centre, Physics & Electronics), **Social Science** (Ancient Indian History, Economics, Geography, History, Political Science, Sociology & Social Work, Tribal Study Centre), and **Vocational Studies** (**Department of Agriculture Sciences** and Skill Development Centre), alongside a Bio Design Innovation Centre, Women Study and Research Centre, and Community College.',
        sourceUrls: [
          'https://www.rdunijbpin.org/1068/Home',
          'https://www.rdunijbpin.org/1431/Faculty-and-Dean',
        ],
      },
      {
        headingEn: 'UTD admission notices, CBCS/NEP courses, APAAR/NAD credits, and DET for Ph.D.',
        bodyEn:
          'RDVV publishes annual admissions, academic calendars (such as **Academic Calendar 2026–27**), and examination timetables directly on rdunijbpin.org.\n\n- **UTD UG, PG & integrated programmes:** Campus departments run semester-based **CBCS** and **NEP** programmes (for example, the portal notes **10+2 with 50% in any stream** as eligibility for **MBA Finance Integrated in UIM**), with official UTD Admission notifications and application forms posted under the UTD Admission section.\n- **Doctoral Entrance Test (DET):** Candidates pursuing doctoral research apply under **DET Entrance Notices** and **Pre-Ph.D. Course Work** schedules published by RDVV’s examination and research sections.\n- **Academic credit & student services:** RDVV integrates **APAAR ID** and **NAD–ABC (Academic Bank of Credits) / DigiLocker** credit-data uploads alongside MP State Scholarship Portal links, central library, hostels, placement cell, and SC/ST/OBC remedial coaching.\n\nThis guide provides general educational information — verify active course-wise eligibility, fee notices, and Madhya Pradesh Higher Education counselling timelines directly on rdunijbpin.org.',
        sourceUrls: [
          'https://www.rdunijbpin.org/1068/Home',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Rani Durgavati Vishwavidyalaya’s NAAC accreditation grade?',
        answerEn:
          'Rani Durgavati Vishwavidyalaya, Jabalpur was accredited by NAAC in 2024 with an “A” Grade and a CGPA score of 3.22.',
        sourceUrls: [
          'https://www.rdunijbpin.org/1068/Home',
        ],
      },
      {
        questionEn: 'How are Ph.D. admissions conducted at RDVV Jabalpur?',
        answerEn:
          'RDVV publishes Doctoral Entrance Test (DET) notifications and Pre-Ph.D. Course Work notices directly on rdunijbpin.org for admission to its University Teaching Departments.',
        sourceUrls: [
          'https://www.rdunijbpin.org/1068/Home',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'rani-durgavati-vishwavidyalaya-jabalpur',
      'iiitdm-jabalpur',
      'dharmashastra-national-law-university-jabalpur',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiitdm-jabalpur',
      'dnlu-jabalpur-admission-guide',
    ],
    sources: [
      { label: 'RDVV Jabalpur — Official Portal, 1956 Charter, NAAC A (3.22) & UTDs', url: 'https://www.rdunijbpin.org/1068/Home' },
      { label: 'RDVV Jabalpur — Academic Faculties Directory', url: 'https://www.rdunijbpin.org/1431/Faculty-and-Dean' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Rani Durgavati Vishwavidyalaya Jabalpur admission',
      'RDVV Jabalpur NAAC A 3.22 UTD DET',
      'RDVV UIM UICSA CBCS NEP admission Madhya Pradesh',
    ],
  },
];

/**
 * Merge-first (§11.1a) hook pairing newly added `southeast-university`
 * 1:1 with the pre-existing canonical Southeast University international admission guide
 * without creating a duplicate. Preserves the guide's original `lastVerified` ('2026-07-15')
 * and stamps `contentUpdated: '2026-12-14'`.
 */
export function applyWave22BExistingGuideLinks(guide: Guide): Guide {
  if (guide.slug !== 'southeast-university-nanjing-admission-for-international-students') {
    return guide;
  }
  const mergedColleges = Array.from(
    new Set(['southeast-university', ...guide.relatedCollegeSlugs]),
  );
  const mergedGuides = Array.from(
    new Set([
      ...guide.relatedGuideSlugs,
      'nanjing-university-admission-for-international-students',
    ]),
  );
  return {
    ...guide,
    relatedCollegeSlugs: mergedColleges,
    relatedGuideSlugs: mergedGuides,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
